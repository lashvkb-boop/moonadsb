///|
/// Realistic 2.0 MSPS Mode-S / ADS-B RF Baseband Modulator (`cu8` I/Q Channel Simulator)
/// and Live RF Waveform / Hard-vs-Soft Inspector for browser & CLI diagnostics.

///|
/// Deterministic xorshift64* PRNG for reproducible AWGN RF channel simulation across all targets.
priv struct Rng64 {
  mut state : Int64
}

///|
fn Rng64::new(seed : Int64) -> Rng64 {
  let s = if seed == 0L { 0x9E3779B97F4A7C15L } else { seed }
  { state: s, }
}

///|
fn Rng64::next_u64(self : Rng64) -> Int64 {
  let mut x = self.state
  x = x ^ (x.reinterpret_as_uint64() >> 12).reinterpret_as_int64()
  x = x ^ (x << 25)
  x = x ^ (x.reinterpret_as_uint64() >> 27).reinterpret_as_int64()
  self.state = x
  x * 0x2545F4914F6CDD1DL
}

///|
/// Uniform double in `(1e-9, 1.0)`.
fn Rng64::next_uniform(self : Rng64) -> Double {
  let bits = (self.next_u64().reinterpret_as_uint64() >> 11).to_double()
  let u = bits / 9007199254740992.0
  if u <= 0.000000001 {
    0.000000001
  } else if u >= 0.999999999 {
    0.999999999
  } else {
    u
  }
}

///|
/// Standard normal `(z0, z1) ~ N(0, 1)` via Box-Muller transform.
fn Rng64::next_gaussian_pair(self : Rng64) -> (Double, Double) {
  let u1 = self.next_uniform()
  let u2 = self.next_uniform()
  let r = (-2.0 * @math.ln(u1)).sqrt()
  let theta = 2.0 * @math.PI * u2
  (r * @math.cos(theta), r * @math.sin(theta))
}

///|
fn clamp_u8(v : Double) -> Byte {
  let iv = (v + 0.5).to_int()
  let clamped = if iv < 0 { 0 } else if iv > 255 { 255 } else { iv }
  clamped.to_byte()
}

///|
fn contains_bit(bits : Array[Int32], target : Int32) -> Bool {
  for b in bits {
    if b == target {
      return true
    }
  }
  false
}

///|
/// Modulate a raw 7-byte (56-bit) or 14-byte (112-bit) Mode-S frame into realistic
/// 2.0 MSPS interleaved unsigned 8-bit I/Q (`cu8`) baseband radio samples.
///
/// Supports:
/// - Exact 8 µs Mode-S preamble + 1 Mbps Manchester PPM pulse shaping.
/// - Carrier frequency offset / Doppler rotation (`freq_offset_hz`).
/// - Sub-sample fractional timing offset / pulse smearing (`timing_phase` in `-0.45..0.45`).
/// - Calibrated complex AWGN noise floor (`snr_db`) using a deterministic `noise_seed`.
/// - Optional localized weak-pulse RF interference (`burst_corrupt_bits`) that flips specific
///   bit positions with small margin to exercise confidence-guided Soft-Decision FEC.
pub fn modulate_frame_cu8(
  frame_bytes : Array[Int32],
  snr_db~ : Double = 22.0,
  signal_amp~ : Double = 64.0,
  freq_offset_hz~ : Double = 18500.0,
  timing_phase~ : Double = 0.0,
  noise_seed~ : Int64 = 1090L,
  pre_pad_samples~ : Int32 = 32,
  post_pad_samples~ : Int32 = 48,
  burst_corrupt_bits~ : Array[Int32] = [],
  sample_rate_hz~ : Int32 = 2000000,
) -> Bytes {
  let n_bits = frame_bytes.length() * 8
  let rate_hz = if sample_rate_hz == SAMPLE_RATE_2400_HZ {
    SAMPLE_RATE_2400_HZ
  } else {
    SAMPLE_RATE_HZ
  }
  let frame_chips = 16 + n_bits * 2
  let pre_chips = if pre_pad_samples < 0 { 0 } else { pre_pad_samples }
  let post_chips = if post_pad_samples < 0 { 0 } else { post_pad_samples }
  let total_chips = pre_chips + frame_chips + post_chips

  // Build ideal 2.0 MSPS chip envelope (0.5 µs per chip).
  let env : Array[Double] = Array::make(total_chips, 0.0)
  // 8 µs Mode-S preamble pulses at 0.0, 1.0, 3.5, 4.5 µs -> chip indices 0, 2, 7, 9
  env[pre_chips + 0] = 1.0
  env[pre_chips + 2] = 1.0
  env[pre_chips + 7] = 1.0
  env[pre_chips + 9] = 1.0

  // 1 Mbps Manchester PPM chips
  for b = 0; b < n_bits; b = b + 1 {
    let bit = @crc24.bit_get(frame_bytes, b)
    let p = pre_chips + 16 + b * 2
    if contains_bit(burst_corrupt_bits, b) {
      // Simulate localized co-channel interference / deep fade flipping the bit with weak margin (~18%)
      if bit == 1 {
        env[p] = 0.36
        env[p + 1] = 0.54
      } else {
        env[p] = 0.54
        env[p + 1] = 0.36
      }
    } else if bit == 1 {
      env[p] = 1.0
      env[p + 1] = 0.0
    } else {
      env[p] = 0.0
      env[p + 1] = 1.0
    }
  }

  let total_samples = if rate_hz == SAMPLE_RATE_2400_HZ {
    total_chips * 6 / 5
  } else {
    total_chips
  }
  let resampled : Array[Double] = if rate_hz == SAMPLE_RATE_2400_HZ {
    let out : Array[Double] = Array::make(total_samples, 0.0)
    for k = 0; k < total_samples; k = k + 1 {
      // Integrate chip envelope across 2.4 MSPS sample interval [k*5/6, (k+1)*5/6]
      let t0 = k.to_double() * 5.0 / 6.0
      let t1 = (k + 1).to_double() * 5.0 / 6.0
      let c0 = t0.floor().to_int()
      let c1 = t1.floor().to_int()
      let mut acc = 0.0
      if c0 == c1 || c1 >= total_chips {
        if c0 >= 0 && c0 < total_chips {
          acc = env[c0] * (t1 - t0)
        }
      } else {
        let split = c1.to_double()
        if c0 >= 0 && c0 < total_chips {
          acc += env[c0] * (split - t0)
        }
        if c1 >= 0 && c1 < total_chips {
          acc += env[c1] * (t1 - split)
        }
      }
      out[k] = acc * 6.0 / 5.0
    }
    out
  } else {
    env
  }

  // Optional fractional sample-clock phase smearing (models unsynchronized transmitter clock)
  let phase_clamped = if timing_phase > 0.45 {
    0.45
  } else if timing_phase < -0.45 {
    -0.45
  } else {
    timing_phase
  }
  let shaped : Array[Double] = if phase_clamped == 0.0 {
    resampled
  } else {
    let out : Array[Double] = Array::make(total_samples, 0.0)
    let alpha = if phase_clamped >= 0.0 {
      phase_clamped
    } else {
      -phase_clamped
    }
    let keep = 1.0 - alpha
    for k = 0; k < total_samples; k = k + 1 {
      let neighbor = if phase_clamped > 0.0 {
        if k > 0 {
          resampled[k - 1]
        } else {
          0.0
        }
      } else if k + 1 < total_samples {
        resampled[k + 1]
      } else {
        0.0
      }
      out[k] = resampled[k] * keep + neighbor * alpha
    }
    out
  }

  // Convert SNR (dB) to per-component I/Q Gaussian standard deviation:
  // E[|n_I + j n_Q|] = sigma * sqrt(pi/2), so sigma = signal_amp / (10^(snr/20) * sqrt(pi/2)).
  let lin_snr = @math.pow(10.0, snr_db / 20.0)
  let sigma = if lin_snr > 0.001 {
    signal_amp / (lin_snr * 1.2533141373155001)
  } else {
    signal_amp
  }

  let rng = Rng64::new(noise_seed)
  let omega = 2.0 * @math.PI * freq_offset_hz / rate_hz.to_double()
  let raw : FixedArray[Byte] = FixedArray::make(total_samples * 2, b'\x80')
  for k = 0; k < total_samples; k = k + 1 {
    let amp = shaped[k] * signal_amp
    let ph = omega * k.to_double()
    let (ni, nq) = rng.next_gaussian_pair()
    let i_val = 127.5 + amp * @math.cos(ph) + ni * sigma
    let q_val = 127.5 + amp * @math.sin(ph) + nq * sigma
    raw[k * 2] = clamp_u8(i_val)
    raw[k * 2 + 1] = clamp_u8(q_val)
  }
  Bytes::from_array(raw)
}

///|
/// Concatenate multiple `Bytes` chunks into a single contiguous `Bytes` buffer
/// (useful for building multi-aircraft RF I/Q test bursts).
pub fn concat_bytes(chunks : Array[Bytes]) -> Bytes {
  let mut total = 0
  for c in chunks {
    total += c.length()
  }
  let out : FixedArray[Byte] = FixedArray::make(total, b'\x00')
  let mut pos = 0
  for c in chunks {
    for i = 0; i < c.length(); i = i + 1 {
      out[pos] = c[i]
      pos += 1
    }
  }
  Bytes::from_array(out)
}

///|
fn recovery_label(r : DemodRecovery) -> String {
  match r {
    Clean => "Clean"
    Hard1Bit => "Hard1Bit"
    Soft2Bit => "Soft2Bit"
    Soft3Bit => "Soft3Bit"
    ApWhitelisted => "ApWhitelisted"
  }
}

///|
fn round2(v : Double) -> String {
  let scaled = (v * 100.0).round().to_int()
  let neg = scaled < 0
  let abs_v = if neg { -scaled } else { scaled }
  let whole = abs_v / 100
  let frac = abs_v % 100
  let frac_str = if frac < 10 {
    "0" + frac.to_string()
  } else {
    frac.to_string()
  }
  if neg {
    "-" + whole.to_string() + "." + frac_str
  } else {
    whole.to_string() + "." + frac_str
  }
}

///|
fn json_escape_str(s : String) -> String {
  let sb = StringBuilder()
  for i = 0; i < s.length(); i = i + 1 {
    let ch = s[i].to_int()
    if ch == 34 {
      sb.write_string("\\\"")
    } else if ch == 92 {
      sb.write_string("\\\\")
    } else if ch >= 32 {
      sb.write_char(Int32::unsafe_to_char(ch))
    }
  }
  sb.to_string()
}

///|
fn summarize_decoded(hex : String) -> String {
  match @decoder.decode_hex(hex, enable_fec=false) {
    Ok(f) =>
      match f.payload {
        ExtendedSquitter(message=Identification(callsign~, ..), ..) =>
          "ID " + callsign
        ExtendedSquitter(message=AirbornePosition(altitude_ft~, odd~, ..), ..) => {
          let alt = match altitude_ft {
            Some(a) => a.to_string() + " ft"
            None => "alt N/A"
          }
          let parity = if odd { "Odd" } else { "Even" }
          "Pos (" + parity + ") " + alt
        }
        ExtendedSquitter(
          message=AirborneVelocity(
            speed_kt~,
            heading_deg~,
            vertical_rate_fpm~,
            ..
          ),
          ..
        ) => {
          let spd = match speed_kt {
            Some(s) => s.round().to_int().to_string() + " kt"
            None => "-- kt"
          }
          let hdg = match heading_deg {
            Some(h) => h.round().to_int().to_string() + "°"
            None => "--°"
          }
          let vr = match vertical_rate_fpm {
            Some(v) =>
              if v >= 0 {
                "+" + v.to_string() + " fpm"
              } else {
                v.to_string() + " fpm"
              }
            None => ""
          }
          "Vel " +
          spd +
          " " +
          hdg +
          (if vr.length() > 0 { " " + vr } else { "" })
        }
        AllCallReply(capability~) =>
          "DF11 All-Call CA=" + capability.to_string()
        CommBAltitude(altitude_ft~, comm_b~, ..) => {
          let alt = match altitude_ft {
            Some(a) => a.to_string() + " ft"
            None => "N/A"
          }
          let bds = match comm_b {
            Bds10(..) => "BDS 1,0"
            Bds17(..) => "BDS 1,7"
            Bds20(callsign~) => "BDS 2,0 " + callsign
            Bds30(advisory_summary~, ..) => "BDS 3,0 " + advisory_summary
            Bds40(..) => "BDS 4,0"
            Bds44(..) => "BDS 4,4"
            Bds45(..) => "BDS 4,5"
            Bds50(..) => "BDS 5,0"
            Bds60(..) => "BDS 6,0"
            UnknownCommB => "Comm-B"
          }
          "DF20 " + alt + " · " + bds
        }
        CommBIdentity(squawk~, comm_b~, ..) => {
          let bds = match comm_b {
            Bds10(..) => "BDS 1,0"
            Bds17(..) => "BDS 1,7"
            Bds20(callsign~) => "BDS 2,0 " + callsign
            Bds30(advisory_summary~, ..) => "BDS 3,0 " + advisory_summary
            Bds40(..) => "BDS 4,0"
            Bds44(..) => "BDS 4,4"
            Bds45(..) => "BDS 4,5"
            Bds50(..) => "BDS 5,0"
            Bds60(..) => "BDS 6,0"
            UnknownCommB => "Comm-B"
          }
          "DF21 SQ " + squawk + " · " + bds
        }
        SurveillanceAltitude(altitude_ft~, ..) =>
          match altitude_ft {
            Some(a) => "DF4 " + a.to_string() + " ft"
            None => "DF4 Altitude"
          }
        SurveillanceIdentity(squawk~, ..) => "DF5 SQ " + squawk
        ShortAcas(altitude_ft~, ..) =>
          match altitude_ft {
            Some(a) => "DF0 ACAS " + a.to_string() + " ft"
            None => "DF0 ACAS"
          }
        _ => "DF" + f.downlink_format.to_string()
      }
    Err(_) => "Raw Mode-S"
  }
}

///|
fn write_demod_frame_json(
  sb : StringBuilder,
  idx : Int32,
  f : DemodFrame,
) -> Unit {
  let icao_hex = @icao.format_icao24(f.icao24)
  let country = @icao.country_name(f.icao24)
  let summary = summarize_decoded(f.hex)
  sb.write_string("{\"index\":")
  sb.write_string(idx.to_string())
  sb.write_string(",\"hex\":\"")
  sb.write_string(f.hex)
  sb.write_string("\",\"df\":")
  sb.write_string(f.downlink_format.to_string())
  sb.write_string(",\"icao24\":\"")
  sb.write_string(icao_hex)
  sb.write_string("\",\"country\":\"")
  sb.write_string(json_escape_str(country))
  sb.write_string("\",\"summary\":\"")
  sb.write_string(json_escape_str(summary))
  sb.write_string("\",\"sample_offset\":")
  sb.write_string(f.sample_offset.to_string())
  sb.write_string(",\"timestamp_us\":")
  sb.write_string(f.timestamp_us.to_string())
  sb.write_string(",\"snr_db\":")
  sb.write_string(round2(f.snr_db))
  sb.write_string(",\"signal_dbfs\":")
  sb.write_string(round2(f.signal_dbfs))
  sb.write_string(",\"mean_conf\":")
  sb.write_string(round2(f.mean_confidence))
  sb.write_string(",\"min_conf\":")
  sb.write_string(round2(f.min_confidence))
  sb.write_string(",\"phase_enhanced\":")
  sb.write_string(if f.phase_enhanced { "true" } else { "false" })
  sb.write_string(",\"recovery\":\"")
  sb.write_string(recovery_label(f.recovery))
  sb.write_string("\",\"corrected_bits\":[")
  for k = 0; k < f.corrected_bits.length(); k = k + 1 {
    if k > 0 {
      sb.write_char(',')
    }
    sb.write_string(f.corrected_bits[k].to_string())
  }
  sb.write_string("]}")
}

///|
/// Resample a 2.4 MSPS magnitude array into the 2.0 MSPS Mode-S chip grid (6:5 linear interpolation).
pub fn resample_2400_to_2000_magnitudes(m24 : Array[Int32]) -> Array[Int32] {
  let count_24 = m24.length()
  if count_24 < 2 {
    return []
  }
  let out : Array[Int32] = Array(capacity=count_24 * 5 / 6 + 2)
  let mut pos_fifths = 0
  while true {
    let i0 = pos_fifths / 5
    let rem = pos_fifths % 5
    if i0 + 1 >= count_24 {
      break
    }
    out.push(((5 - rem) * m24[i0] + (1 + rem) * m24[i0 + 1] + 3) / 6)
    pos_fifths += 6
  }
  out
}

///|
/// Run both the full Soft-FEC + Phase-Enhanced demodulator and the Hard-only baseline on a
/// `2.0 MSPS` or `2.4 MSPS` `cu8` buffer, returning a structured JSON report including:
/// - Side-by-side Hard-only vs Soft+Phase recovery statistics;
/// - All recovered frames (up to `max_frames_out`);
/// - Exact 240-sample magnitude envelope (`mag`) and 112 per-bit soft confidence margins
///   (`bit_conf`) plus `spotlight_frame` metadata for live browser RF oscilloscope rendering.
pub fn inspect_rf_cu8_json(
  iq_bytes : Bytes,
  spotlight_index~ : Int32 = -1,
  max_frames_out~ : Int32 = 80,
  sample_rate_hz~ : Int32 = 2000000,
) -> String {
  let raw_mags = cu8_to_magnitudes(iq_bytes)
  let rate_hz = if sample_rate_hz == SAMPLE_RATE_2400_HZ {
    SAMPLE_RATE_2400_HZ
  } else {
    SAMPLE_RATE_HZ
  }
  let mags = if rate_hz == SAMPLE_RATE_2400_HZ {
    resample_2400_to_2000_magnitudes(raw_mags)
  } else {
    raw_mags
  }
  let full_dec = IqStreamDemodulator::new(config=default_config())
  let full_frames = full_dec.push_magnitudes(mags)
  for f in full_dec.flush() {
    full_frames.push(f)
  }

  let hard_dec = IqStreamDemodulator::new(config=hard_only_config())
  let hard_frames = hard_dec.push_magnitudes(mags)
  for f in hard_dec.flush() {
    hard_frames.push(f)
  }

  // Pick spotlight frame: explicit index, or highest-interest Soft3/Soft2/Phase/Hard1 frame, else 0.
  let n_full = full_frames.length()
  let spot_idx = if n_full == 0 {
    -1
  } else if spotlight_index >= 0 && spotlight_index < n_full {
    spotlight_index
  } else {
    let mut best = 0
    let mut best_rank = 0
    for i = 0; i < n_full; i = i + 1 {
      let f = full_frames[i]
      let rank = match f.recovery {
        Soft3Bit => 5
        Soft2Bit => 4
        Hard1Bit => if f.phase_enhanced { 3 } else { 2 }
        Clean => if f.phase_enhanced { 2 } else { 1 }
        ApWhitelisted => 0
      }
      if rank > best_rank {
        best_rank = rank
        best = i
      }
    }
    best
  }

  let sb = StringBuilder()
  sb.write_string("{\"ok\":true,\"sample_rate_hz\":")
  sb.write_string(rate_hz.to_string())
  sb.write_string(",\"samples\":")
  sb.write_string(raw_mags.length().to_string())
  sb.write_string(",\"duration_ms\":")
  sb.write_string(
    round2(raw_mags.length().to_double() * 1000.0 / rate_hz.to_double()),
  )
  sb.write_string(",\"stats\":{\"preambles_tested\":")
  sb.write_string(full_dec.stats.preambles_tested.to_string())
  sb.write_string(",\"total_full\":")
  sb.write_string(n_full.to_string())
  sb.write_string(",\"total_hard_only\":")
  sb.write_string(hard_frames.length().to_string())
  sb.write_string(",\"gain_over_hard\":")
  sb.write_string((n_full - hard_frames.length()).to_string())
  sb.write_string(",\"clean\":")
  sb.write_string(full_dec.stats.frames_clean.to_string())
  sb.write_string(",\"hard_1bit\":")
  sb.write_string(full_dec.stats.frames_hard_fec.to_string())
  sb.write_string(",\"soft_2bit\":")
  sb.write_string(full_dec.stats.frames_soft_2bit.to_string())
  sb.write_string(",\"soft_3bit\":")
  sb.write_string(full_dec.stats.frames_soft_3bit.to_string())
  sb.write_string(",\"phase_enhanced\":")
  sb.write_string(full_dec.stats.frames_phase_enhanced.to_string())
  sb.write_string(",\"ap_whitelisted\":")
  sb.write_string(full_dec.stats.frames_ap_whitelisted.to_string())
  sb.write_string(",\"unique_icao\":")
  sb.write_string(full_dec.whitelist_size().to_string())
  sb.write_string(",\"avg_noise_mag\":")
  sb.write_string(round2(full_dec.stats.avg_noise_mag))
  sb.write_string("},\"spotlight_index\":")
  sb.write_string(spot_idx.to_string())
  sb.write_string(",\"spotlight_frame\":")
  if spot_idx >= 0 {
    write_demod_frame_json(sb, spot_idx, full_frames[spot_idx])
  } else {
    sb.write_string("null")
  }

  // Emit waveform envelope & per-bit confidence for the spotlight frame
  sb.write_string(",\"waveform\":{")
  if spot_idx >= 0 {
    let sf = full_frames[spot_idx]
    let start = sf.sample_offset.to_int()
    let win_len = if sf.bytes.length() == 14 { 240 } else { 128 }
    let n_bits = sf.bytes.length() * 8
    let pre_ctx = if start >= 8 { 8 } else { start }
    let high = if start + 9 < mags.length() {
      (mags[start] + mags[start + 2] + mags[start + 7] + mags[start + 9]) / 4
    } else {
      1
    }
    let high_d = if high > 0 { high.to_double() } else { 1.0 }
    sb.write_string("\"pre_context\":")
    sb.write_string(pre_ctx.to_string())
    sb.write_string(",\"frame_samples\":")
    sb.write_string(win_len.to_string())
    sb.write_string(",\"preamble_high\":")
    sb.write_string(high.to_string())
    sb.write_string(",\"mag\":[")
    let end_s = if start + win_len + 8 <= mags.length() {
      start + win_len + 8
    } else {
      mags.length()
    }
    for s = start - pre_ctx; s < end_s; s = s + 1 {
      if s > start - pre_ctx {
        sb.write_char(',')
      }
      sb.write_string(mags[s].to_string())
    }
    sb.write_string("],\"bit_conf\":[")
    for b = 0; b < n_bits; b = b + 1 {
      if b > 0 {
        sb.write_char(',')
      }
      let p = start + 16 + b * 2
      let conf = if p + 1 < mags.length() {
        let a = mags[p]
        let c = mags[p + 1]
        let d = if a >= c { a - c } else { c - a }
        clamp01(d.to_double() / high_d)
      } else {
        0.0
      }
      sb.write_string(round2(conf))
    }
    sb.write_string("]}")
  } else {
    sb.write_string(
      "\"pre_context\":0,\"frame_samples\":0,\"preamble_high\":0,\"mag\":[",
    )
    let lim = if mags.length() < 240 { mags.length() } else { 240 }
    for s = 0; s < lim; s = s + 1 {
      if s > 0 {
        sb.write_char(',')
      }
      sb.write_string(mags[s].to_string())
    }
    sb.write_string("],\"bit_conf\":[]}")
  }

  // Emit decoded frames table (up to max_frames_out)
  sb.write_string(",\"frames\":[")
  let emit_n = if n_full < max_frames_out { n_full } else { max_frames_out }
  for i = 0; i < emit_n; i = i + 1 {
    if i > 0 {
      sb.write_char(',')
    }
    write_demod_frame_json(sb, i, full_frames[i])
  }
  sb.write_string("]}")
  sb.to_string()
}
