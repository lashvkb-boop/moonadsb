///|
/// Pure-MoonBit 1090MHz Mode-S / ADS-B Physical-Layer RF I/Q Demodulator (`2.0 MSPS cu8`).
///
/// Decodes raw unsigned 8-bit interleaved I/Q baseband samples (RTL-SDR `cu8` / `.bin` format)
/// all the way from complex radio samples to CRC-24 verified Mode-S frames:
/// 1. 65,536-entry symmetric integer magnitude LUT (zero per-sample `sqrt`).
/// 2. 8 µs Mode-S preamble correlation with real-time SNR (dB) and signal level (dBFS).
/// 3. 1 Mbps Manchester PPM bit slicing with per-bit soft confidence margins.
/// 4. Multi-stage recovery: Clean CRC -> Hard 1-bit FEC (incl. DF header bits 0..4)
///    -> Confidence-guided Soft-Decision 2-bit & 3-bit erasure FEC -> Sub-sample phase enhancement.
/// 5. Active PI-verified ICAO24 whitelist gating for AP frames (DF0/4/5/16/20/21).

///|
/// Standard 2.0 MSPS RTL-SDR sample rate (0.5 µs per complex I/Q sample = 1 PPM chip).
pub const SAMPLE_RATE_HZ : Int32 = 2000000

///|
/// Alternate 2.4 MSPS `readsb` / `dump1090-fa` sample rate (6:5 resampled to 2.0 MSPS).
pub const SAMPLE_RATE_2400_HZ : Int32 = 2400000

///|
/// Active ICAO24 AP-whitelist time-to-live in 2.0 MSPS samples (60 seconds = 120,000,000 samples).
pub const WHITELIST_TTL_SAMPLES : Int64 = 120000000L

///|
/// Number of magnitude samples required for an 8 µs preamble + 112 µs Extended Squitter frame.
pub const LONG_FRAME_SAMPLES : Int32 = 240

///|
/// Number of magnitude samples required for an 8 µs preamble + 56 µs Short Mode-S frame.
pub const SHORT_FRAME_SAMPLES : Int32 = 128

///|
/// How a demodulated Mode-S frame passed ICAO CRC-24 / AP verification.
#derive(Eq, Debug)
pub(all) enum DemodRecovery {
  Clean
  Hard1Bit
  Soft2Bit
  Soft3Bit
  ApWhitelisted
}

///|
/// Configuration parameters for the 2.0 MSPS Mode-S / ADS-B RF I/Q demodulator.
#derive(Eq, Debug)
pub(all) struct DemodConfig {
  /// Minimum preamble pulse amplitude on the 0..64912 magnitude scale (default 900).
  min_preamble_mag : Int32
  /// Minimum preamble-to-quiet-slot amplitude ratio (default 1.5, ~3.5 dB).
  min_snr_ratio : Double
  /// Enable sub-sample phase-enhanced re-slicing when direct slicing fails CRC.
  phase_enhance : Bool
  /// Enable hard 1-bit CRC-24 FEC (including DF header bits 0..4).
  enable_hard_fec : Bool
  /// Enable confidence-guided soft-decision 2-bit and 3-bit erasure FEC on weakest pulses.
  enable_soft_fec : Bool
  /// Max weakest-margin bit positions checked for soft 2-bit pairs (default 10 -> 45 pairs).
  soft_max_2bit_candidates : Int32
  /// Max weakest-margin bit positions checked for soft 3-bit triples (default 6 -> 20 triples).
  soft_max_3bit_candidates : Int32
  /// Emit AP frames (DF0/4/5/16/20/21) whose recovered ICAO24 matches the active PI whitelist.
  enable_ap_whitelist : Bool
}

///|
/// Default production RF demodulator configuration (phase-enhanced + hard & soft FEC + AP whitelist).
pub fn default_config() -> DemodConfig {
  {
    min_preamble_mag: 900,
    min_snr_ratio: 1.5,
    phase_enhance: true,
    enable_hard_fec: true,
    enable_soft_fec: true,
    soft_max_2bit_candidates: 10,
    soft_max_3bit_candidates: 6,
    enable_ap_whitelist: true,
  }
}

///|
/// Hard-decision-only baseline configuration (disables soft multi-bit FEC and phase enhancement)
/// for direct A/B sensitivity comparison against `default_config()`.
pub fn hard_only_config() -> DemodConfig {
  {
    min_preamble_mag: 900,
    min_snr_ratio: 1.5,
    phase_enhance: false,
    enable_hard_fec: true,
    enable_soft_fec: false,
    soft_max_2bit_candidates: 0,
    soft_max_3bit_candidates: 0,
    enable_ap_whitelist: true,
  }
}

///|
/// Single Mode-S / ADS-B frame recovered directly from 2.0 MSPS RF I/Q baseband samples.
#derive(Eq, Debug)
pub(all) struct DemodFrame {
  /// Raw recovered Mode-S frame bytes (7 bytes for short, 14 bytes for extended).
  bytes : Array[Int32]
  /// Uppercase hexadecimal representation of `bytes`.
  hex : String
  /// 5-bit Mode-S Downlink Format (0..21).
  downlink_format : Int32
  /// 24-bit ICAO aircraft address (from PI payload or AP parity syndrome).
  icao24 : Int32
  /// 0-based complex sample offset where the 8 µs preamble began in the stream.
  sample_offset : Int64
  /// Arrival timestamp in microseconds (`sample_offset / 2` at 2.0 MSPS).
  timestamp_us : Int64
  /// Peak preamble amplitude in dBFS relative to full-scale 8-bit I/Q (`<= 0.0`).
  signal_dbfs : Double
  /// Estimated preamble Signal-to-Noise Ratio in dB.
  snr_db : Double
  /// Mean bit-slice confidence margin (`|a - b| / preamble_high`, clamped to `0.0..1.0`).
  mean_confidence : Double
  /// Minimum bit-slice confidence margin across all frame bits (`0.0..1.0`).
  min_confidence : Double
  /// Whether sub-sample phase enhancement was needed to lock this frame.
  phase_enhanced : Bool
  /// Recovery stage that accepted this frame.
  recovery : DemodRecovery
  /// 0-based bit indices repaired by hard or soft FEC (sorted ascending; empty if clean/AP).
  corrected_bits : Array[Int32]
}

///|
/// Aggregate RF physical-layer demodulation telemetry counters.
#derive(Eq, Debug)
pub(all) struct DemodStats {
  mut samples_processed : Int64
  mut preambles_tested : Int32
  mut frames_clean : Int32
  mut frames_hard_fec : Int32
  mut frames_soft_2bit : Int32
  mut frames_soft_3bit : Int32
  mut frames_phase_enhanced : Int32
  mut frames_ap_whitelisted : Int32
  mut avg_noise_mag : Double
}

///|
/// Total frames recovered across all stages (Clean + Hard FEC + Soft FEC + AP Whitelisted).
pub fn DemodStats::total_frames(self : DemodStats) -> Int32 {
  self.frames_clean +
  self.frames_hard_fec +
  self.frames_soft_2bit +
  self.frames_soft_3bit +
  self.frames_ap_whitelisted
}

///|
fn build_mag_lut() -> FixedArray[Int32] {
  let lut : FixedArray[Int32] = FixedArray::make(65536, 0)
  // Exploit 4-quadrant symmetry around 127.5 to compute only 128x128 square roots.
  for i = 0; i < 128; i = i + 1 {
    let di = i.to_double() - 127.5
    let di2 = di * di
    let ri = 255 - i
    for q = 0; q < 128; q = q + 1 {
      let dq = q.to_double() - 127.5
      let v = ((di2 + dq * dq).sqrt() * 360.0 + 0.5).to_int()
      let rq = 255 - q
      lut[(i << 8) | q] = v
      lut[(ri << 8) | q] = v
      lut[(i << 8) | rq] = v
      lut[(ri << 8) | rq] = v
    }
  }
  lut
}

///|
let mag_lut : FixedArray[Int32] = build_mag_lut()

///|
fn build_syn_fixed(nbytes : Int32) -> FixedArray[Int32] {
  let nbits = nbytes * 8
  let arr : FixedArray[Int32] = FixedArray::make(nbits, 0)
  for bit = 0; bit < nbits; bit = bit + 1 {
    arr[bit] = @crc24.single_bit_syndrome(nbytes, bit)
  }
  arr
}

///|
fn build_syn_map(tbl : FixedArray[Int32]) -> Map[Int32, Int32] {
  let m : Map[Int32, Int32] = Map([], capacity=tbl.length() * 2)
  for i = 0; i < tbl.length(); i = i + 1 {
    m.set(tbl[i], i)
  }
  m
}

///|
let syn112 : FixedArray[Int32] = build_syn_fixed(14)

///|
let syn56 : FixedArray[Int32] = build_syn_fixed(7)

///|
let syn112_map : Map[Int32, Int32] = build_syn_map(syn112)

///|
let syn56_map : Map[Int32, Int32] = build_syn_map(syn56)

///|
/// Convert a single unsigned 8-bit `(I, Q)` pair (`0..255` each) to its 16-bit magnitude (`0..64912`).
pub fn iq_magnitude(i_byte : Int32, q_byte : Int32) -> Int32 {
  mag_lut[((i_byte & 0xFF) << 8) | (q_byte & 0xFF)]
}

///|
/// Convert a raw 2.0 MSPS `cu8` (interleaved unsigned 8-bit I/Q) `Bytes` buffer into magnitudes.
pub fn cu8_to_magnitudes(iq_bytes : Bytes) -> Array[Int32] {
  let n_samples = iq_bytes.length() / 2
  let out : Array[Int32] = Array::make(n_samples, 0)
  for k = 0; k < n_samples; k = k + 1 {
    let i_b = iq_bytes[k * 2].to_int()
    let q_b = iq_bytes[k * 2 + 1].to_int()
    out[k] = mag_lut[(i_b << 8) | q_b]
  }
  out
}

///|
priv struct SliceCandidate {
  bytes : Array[Int32]
  downlink_format : Int32
  icao24 : Int32
  recovery : DemodRecovery
  corrected_bits : Array[Int32]
  mean_confidence : Double
  min_confidence : Double
}

///|
/// Stateful streaming 2.0 MSPS Mode-S / ADS-B RF I/Q demodulator.
///
/// Retains trailing overlap samples and any unpaired odd trailing I-byte across
/// arbitrary chunk sizes so Mode-S bursts straddling USB/file boundaries are never lost.
/// Pre-allocates internal scratch buffers so rejected noise preambles allocate nothing.
pub struct IqStreamDemodulator {
  config : DemodConfig
  stats : DemodStats
  priv known_icao : Map[Int32, Int64]
  priv mut carry : Array[Int32]
  priv mut carry_odd_byte : Int32?
  priv mut rs24_prev_mag : Int32?
  priv mut rs24_phase_fifths : Int32
  priv mut stream_base_sample : Int64
  priv mut noise_accum : Double
  priv mut noise_samples : Int64
  // Reusable zero-allocation hot-path scratch buffers
  priv deltas : FixedArray[Int32]
  priv weak_idx : FixedArray[Int32]
  priv weak_val : FixedArray[Int32]
  priv phase_win : FixedArray[Int32]
  priv bs14 : Array[Int32]
  priv bs7 : Array[Int32]
}

///|
/// Create a new streaming 2.0 MSPS / 2.4 MSPS Mode-S / ADS-B RF I/Q demodulator.
pub fn IqStreamDemodulator::new(
  config~ : DemodConfig = default_config(),
) -> IqStreamDemodulator {
  {
    config,
    stats: {
      samples_processed: 0L,
      preambles_tested: 0,
      frames_clean: 0,
      frames_hard_fec: 0,
      frames_soft_2bit: 0,
      frames_soft_3bit: 0,
      frames_phase_enhanced: 0,
      frames_ap_whitelisted: 0,
      avg_noise_mag: 0.0,
    },
    known_icao: Map([], capacity=64),
    carry: [],
    carry_odd_byte: None,
    rs24_prev_mag: None,
    rs24_phase_fifths: 0,
    stream_base_sample: 0L,
    noise_accum: 0.0,
    noise_samples: 0L,
    deltas: FixedArray::make(112, 0),
    weak_idx: FixedArray::make(16, 0),
    weak_val: FixedArray::make(16, 0),
    phase_win: FixedArray::make(240, 0),
    bs14: Array::make(14, 0),
    bs7: Array::make(7, 0),
  }
}

///|
/// Number of active (non-expired) aircraft ICAO24 addresses in the PI whitelist.
pub fn IqStreamDemodulator::whitelist_size(self : IqStreamDemodulator) -> Int32 {
  self.known_icao.length()
}

///|
fn IqStreamDemodulator::is_icao_whitelisted(
  self : IqStreamDemodulator,
  icao24 : Int32,
  cur_sample : Int64,
) -> Bool {
  match self.known_icao.get(icao24) {
    Some(seen_at) =>
      if cur_sample - seen_at <= WHITELIST_TTL_SAMPLES {
        true
      } else {
        self.known_icao.remove(icao24)
        false
      }
    None => false
  }
}

///|
/// Pre-seed an ICAO24 address into the active AP whitelist (useful when combining
/// RF demodulation with external track feeds).
pub fn IqStreamDemodulator::seed_icao(
  self : IqStreamDemodulator,
  icao24 : Int32,
) -> Unit {
  if icao24 > 0 && icao24 <= 0xFFFFFF {
    self.known_icao.set(icao24, self.stream_base_sample)
  }
}

///|
fn extract_pi_icao24(bs : Array[Int32]) -> Int32 {
  ((bs[1] & 0xFF) << 16) | ((bs[2] & 0xFF) << 8) | (bs[3] & 0xFF)
}

///|
fn sort_small_bits(bits : Array[Int32]) -> Array[Int32] {
  let out = bits.copy()
  let n = out.length()
  for i = 1; i < n; i = i + 1 {
    let key = out[i]
    let mut j = i - 1
    while j >= 0 && out[j] > key {
      out[j + 1] = out[j]
      j -= 1
    }
    out[j + 1] = key
  }
  out
}

///|
/// Populate `self.weak_idx[0..count]` with up to `max_k` bit indices in `0..111`
/// having the smallest physical margin `deltas[b] < max_delta`, sorted weakest-first.
fn IqStreamDemodulator::collect_weak_bits(
  self : IqStreamDemodulator,
  max_k : Int32,
  max_delta : Int32,
) -> Int32 {
  let limit = if max_k > 16 { 16 } else if max_k < 0 { 0 } else { max_k }
  if limit == 0 {
    return 0
  }
  let mut count = 0
  for b = 0; b < 112; b = b + 1 {
    let d = self.deltas[b]
    if d >= max_delta {
      continue
    }
    if count < limit {
      let mut pos = count
      while pos > 0 && self.weak_val[pos - 1] > d {
        self.weak_val[pos] = self.weak_val[pos - 1]
        self.weak_idx[pos] = self.weak_idx[pos - 1]
        pos -= 1
      }
      self.weak_val[pos] = d
      self.weak_idx[pos] = b
      count += 1
    } else if d < self.weak_val[limit - 1] {
      let mut pos = limit - 1
      while pos > 0 && self.weak_val[pos - 1] > d {
        self.weak_val[pos] = self.weak_val[pos - 1]
        self.weak_idx[pos] = self.weak_idx[pos - 1]
        pos -= 1
      }
      self.weak_val[pos] = d
      self.weak_idx[pos] = b
    }
  }
  count
}

///|
fn clamp01(v : Double) -> Double {
  if v < 0.0 {
    0.0
  } else if v > 1.0 {
    1.0
  } else {
    v
  }
}

///|
/// Slice 112 PPM bits from `mags[start + 16 .. start + 240]` (or `phase_win[16 .. 240]`)
/// and run the multi-stage verification & recovery ladder.
fn IqStreamDemodulator::try_decode_slice(
  self : IqStreamDemodulator,
  use_phase_buf : Bool,
  mags : Array[Int32],
  start : Int32,
  high : Int32,
  allow_long : Bool,
  cur_sample : Int64,
) -> SliceCandidate? {
  let cfg = self.config
  let high_d = if high > 0 { high.to_double() } else { 1.0 }
  let max_bits = if allow_long { 112 } else { 56 }
  let mut delta_sum_56 = 0
  let mut delta_min_56 = high
  let mut delta_sum_112 = 0
  let mut delta_min_112 = high

  // Slice Manchester PPM chips into packed bytes + per-bit confidence margins.
  let n_bytes = max_bits / 8
  for byte_i = 0; byte_i < n_bytes; byte_i = byte_i + 1 {
    let mut acc = 0
    for bit_in_byte = 0; bit_in_byte < 8; bit_in_byte = bit_in_byte + 1 {
      let b = byte_i * 8 + bit_in_byte
      let p = 16 + b * 2
      let a = if use_phase_buf { self.phase_win[p] } else { mags[start + p] }
      let c = if use_phase_buf {
        self.phase_win[p + 1]
      } else {
        mags[start + p + 1]
      }
      let bit = if a > c { 1 } else { 0 }
      acc = (acc << 1) | bit
      let d = if a >= c { a - c } else { c - a }
      self.deltas[b] = d
      delta_sum_112 += d
      if d < delta_min_112 {
        delta_min_112 = d
      }
      if b < 56 {
        delta_sum_56 += d
        if d < delta_min_56 {
          delta_min_56 = d
        }
      }
    }
    self.bs14[byte_i] = acc
    if byte_i < 7 {
      self.bs7[byte_i] = acc
    }
  }

  let df = (self.bs14[0] >> 3) & 0x1F
  let syn7 = @crc24.crc24_syndrome(self.bs7)
  let syn14 = if allow_long { @crc24.crc24_syndrome(self.bs14) } else { -1 }

  let mean56 = clamp01(delta_sum_56.to_double() / (56.0 * high_d))
  let min56 = clamp01(delta_min_56.to_double() / high_d)
  let mean112 = clamp01(delta_sum_112.to_double() / (112.0 * high_d))
  let min112 = clamp01(delta_min_112.to_double() / high_d)

  // Stage 0: Clean zero-error PI frames (DF17 / DF18 112-bit, DF11 56-bit incl. II/SI).
  if allow_long && (df == 17 || df == 18) && syn14 == 0 {
    let icao = extract_pi_icao24(self.bs14)
    if icao != 0 {
      return Some({
        bytes: self.bs14.copy(),
        downlink_format: df,
        icao24: icao,
        recovery: Clean,
        corrected_bits: [],
        mean_confidence: mean112,
        min_confidence: min112,
      })
    }
  }
  if df == 11 && (syn7 & 0xFFFF80) == 0 {
    let icao = extract_pi_icao24(self.bs7)
    if icao != 0 {
      return Some({
        bytes: self.bs7.copy(),
        downlink_format: 11,
        icao24: icao,
        recovery: Clean,
        corrected_bits: [],
        mean_confidence: mean56,
        min_confidence: min56,
      })
    }
  }

  // Stage 1: Hard 1-bit CRC-24 FEC (including DF header bits 0..4).
  if cfg.enable_hard_fec {
    if allow_long {
      match syn112_map.get(syn14) {
        Some(bit) => {
          let fixed = @crc24.flip_bit(self.bs14, bit)
          let fdf = (fixed[0] >> 3) & 0x1F
          let icao = extract_pi_icao24(fixed)
          if (fdf == 17 || fdf == 18) &&
            icao != 0 &&
            @crc24.crc24_syndrome(fixed) == 0 {
            return Some({
              bytes: fixed,
              downlink_format: fdf,
              icao24: icao,
              recovery: Hard1Bit,
              corrected_bits: [bit],
              mean_confidence: mean112,
              min_confidence: min112,
            })
          }
        }
        None => ()
      }
    }
    match syn56_map.get(syn7) {
      Some(bit) => {
        let fixed = @crc24.flip_bit(self.bs7, bit)
        let fdf = (fixed[0] >> 3) & 0x1F
        let icao = extract_pi_icao24(fixed)
        if fdf == 11 && icao != 0 && @crc24.crc24_syndrome(fixed) == 0 {
          return Some({
            bytes: fixed,
            downlink_format: 11,
            icao24: icao,
            recovery: Hard1Bit,
            corrected_bits: [bit],
            mean_confidence: mean56,
            min_confidence: min56,
          })
        }
      }
      None => ()
    }
  }

  // Stage 2: Confidence-guided Soft-Decision 2-bit & 3-bit Erasure FEC (112-bit PI frames).
  // Only tests bit combinations among the K weakest physical pulses (delta < preamble high),
  // cutting false-alarm space by >130x compared to blind 2-bit table search.
  if allow_long && cfg.enable_soft_fec {
    let k2 = cfg.soft_max_2bit_candidates
    let k3 = cfg.soft_max_3bit_candidates
    let max_k = if k2 >= k3 { k2 } else { k3 }
    let n_weak = self.collect_weak_bits(max_k, high)
    let lim2 = if n_weak < k2 { n_weak } else { k2 }
    for a = 0; a < lim2; a = a + 1 {
      let u = self.weak_idx[a]
      let target = syn14 ^ syn112[u]
      for b = a + 1; b < lim2; b = b + 1 {
        let v = self.weak_idx[b]
        if target == syn112[v] {
          let fixed = @crc24.flip_bit(@crc24.flip_bit(self.bs14, u), v)
          let fdf = (fixed[0] >> 3) & 0x1F
          let icao = extract_pi_icao24(fixed)
          if (fdf == 17 || fdf == 18) &&
            icao != 0 &&
            @crc24.crc24_syndrome(fixed) == 0 {
            return Some({
              bytes: fixed,
              downlink_format: fdf,
              icao24: icao,
              recovery: Soft2Bit,
              corrected_bits: sort_small_bits([u, v]),
              mean_confidence: mean112,
              min_confidence: min112,
            })
          }
        }
      }
    }
    let lim3 = if n_weak < k3 { n_weak } else { k3 }
    for a = 0; a < lim3; a = a + 1 {
      let u = self.weak_idx[a]
      let s_u = syn14 ^ syn112[u]
      for b = a + 1; b < lim3; b = b + 1 {
        let v = self.weak_idx[b]
        let s_uv = s_u ^ syn112[v]
        for c = b + 1; c < lim3; c = c + 1 {
          let w = self.weak_idx[c]
          if s_uv == syn112[w] {
            let fixed = @crc24.flip_bit(
              @crc24.flip_bit(@crc24.flip_bit(self.bs14, u), v),
              w,
            )
            let fdf = (fixed[0] >> 3) & 0x1F
            let icao = extract_pi_icao24(fixed)
            if (fdf == 17 || fdf == 18) &&
              icao != 0 &&
              @crc24.crc24_syndrome(fixed) == 0 {
              return Some({
                bytes: fixed,
                downlink_format: fdf,
                icao24: icao,
                recovery: Soft3Bit,
                corrected_bits: sort_small_bits([u, v, w]),
                mean_confidence: mean112,
                min_confidence: min112,
              })
            }
          }
        }
      }
    }
  }

  // Stage 3: AP frames (DF0/4/5/16/20/21) gated by active TTL-bounded PI whitelist.
  if cfg.enable_ap_whitelist {
    if (df == 0 || df == 4 || df == 5) &&
      self.is_icao_whitelisted(syn7, cur_sample) {
      return Some({
        bytes: self.bs7.copy(),
        downlink_format: df,
        icao24: syn7,
        recovery: ApWhitelisted,
        corrected_bits: [],
        mean_confidence: mean56,
        min_confidence: min56,
      })
    }
    if allow_long &&
      (df == 16 || df == 20 || df == 21) &&
      self.is_icao_whitelisted(syn14, cur_sample) {
      return Some({
        bytes: self.bs14.copy(),
        downlink_format: df,
        icao24: syn14,
        recovery: ApWhitelisted,
        corrected_bits: [],
        mean_confidence: mean112,
        min_confidence: min112,
      })
    }
  }
  None
}

///|
/// Apply 1-pass Mode-S sub-sample out-of-phase pulse energy compensation
/// into `self.phase_win[0..win_len]`. Compensates for fractional sample-clock misalignment
/// leaking energy from the trailing chip of bit `k` into the leading chip of bit `k+1`.
fn IqStreamDemodulator::fill_phase_corrected(
  self : IqStreamDemodulator,
  mags : Array[Int32],
  start : Int32,
  win_len : Int32,
) -> Unit {
  for i = 0; i < win_len; i = i + 1 {
    self.phase_win[i] = mags[start + i]
  }
  let n_bits = (win_len - 16) / 2
  for b = 0; b < n_bits; b = b + 1 {
    let p = 16 + b * 2
    if p + 2 < win_len {
      if self.phase_win[p] > self.phase_win[p + 1] {
        // Bit was '1' (high-low): next bit's first chip lost a fraction of energy -> boost slightly.
        self.phase_win[p + 2] = self.phase_win[p + 2] * 5 / 4
      } else {
        // Bit was '0' (low-high): trailing pulse bled into next bit's first chip -> attenuate slightly.
        self.phase_win[p + 2] = self.phase_win[p + 2] * 4 / 5
      }
    }
  }
}

///|
fn IqStreamDemodulator::scan_buffer(
  self : IqStreamDemodulator,
  buf : Array[Int32],
  start_idx : Int32,
  stop_limit : Int32,
  buf_base_sample : Int64,
  allow_partial_tail : Bool,
) -> (Array[DemodFrame], Int32) {
  let out : Array[DemodFrame] = []
  let cfg = self.config
  let n = buf.length()
  let mut j = start_idx
  while j < stop_limit {
    let m0 = buf[j]
    let m1 = buf[j + 1]
    let m2 = buf[j + 2]
    let m3 = buf[j + 3]
    let m4 = buf[j + 4]
    let m5 = buf[j + 5]
    let m6 = buf[j + 6]
    let m7 = buf[j + 7]
    let m8 = buf[j + 8]
    let m9 = buf[j + 9]
    let m10 = buf[j + 10]
    if m0 > m1 &&
      m1 < m2 &&
      m2 > m3 &&
      m3 < m0 &&
      m4 < m0 &&
      m5 < m0 &&
      m6 < m0 &&
      m7 > m6 &&
      m7 > m8 &&
      m9 > m8 &&
      m9 > m10 {
      let high = (m0 + m2 + m7 + m9) / 4
      let m11 = buf[j + 11]
      let m12 = buf[j + 12]
      let m13 = buf[j + 13]
      let m14 = buf[j + 14]
      if high >= cfg.min_preamble_mag &&
        m4 < high &&
        m5 < high &&
        m11 < high &&
        m12 < high &&
        m13 < high &&
        m14 < high {
        let low_avg = (m4 + m5 + m11 + m12 + m13 + m14) / 6
        let low_d = if low_avg > 1 { low_avg.to_double() } else { 1.0 }
        let high_d = high.to_double()
        if high_d >= low_d * cfg.min_snr_ratio {
          self.stats.preambles_tested += 1
          let sample_off = buf_base_sample + j.to_int64()
          let allow_long = j + LONG_FRAME_SAMPLES <= n
          let mut hit = self.try_decode_slice(
            false, buf, j, high, allow_long, sample_off,
          )
          let mut used_phase = false
          if hit is None && cfg.phase_enhance {
            let win_len = if allow_long {
              LONG_FRAME_SAMPLES
            } else if allow_partial_tail && j + SHORT_FRAME_SAMPLES <= n {
              SHORT_FRAME_SAMPLES
            } else {
              0
            }
            if win_len > 0 {
              self.fill_phase_corrected(buf, j, win_len)
              hit = self.try_decode_slice(
                true,
                buf,
                j,
                high,
                win_len == LONG_FRAME_SAMPLES,
                sample_off,
              )
              if hit is Some(_) {
                used_phase = true
              }
            }
          }
          match hit {
            Some(cand) => {
              // Only high-confidence Clean or Hard 1-bit PI frames may seed/refresh the AP whitelist
              // so a rare multi-bit soft match can never open the door to ghost AP frames.
              if (
                  cand.downlink_format == 11 ||
                  cand.downlink_format == 17 ||
                  cand.downlink_format == 18
                ) &&
                (cand.recovery == Clean || cand.recovery == Hard1Bit) {
                self.known_icao.set(cand.icao24, sample_off)
              }
              match cand.recovery {
                Clean => self.stats.frames_clean += 1
                Hard1Bit => self.stats.frames_hard_fec += 1
                Soft2Bit => self.stats.frames_soft_2bit += 1
                Soft3Bit => self.stats.frames_soft_3bit += 1
                ApWhitelisted => self.stats.frames_ap_whitelisted += 1
              }
              if used_phase {
                self.stats.frames_phase_enhanced += 1
              }
              let snr_db = 20.0 * @math.log10(high_d / low_d)
              let signal_dbfs = 20.0 * @math.log10(high_d / 65535.0)
              out.push({
                bytes: cand.bytes,
                hex: @crc24.bytes_to_hex(cand.bytes),
                downlink_format: cand.downlink_format,
                icao24: cand.icao24,
                sample_offset: sample_off,
                timestamp_us: sample_off / 2L,
                signal_dbfs,
                snr_db,
                mean_confidence: cand.mean_confidence,
                min_confidence: cand.min_confidence,
                phase_enhanced: used_phase,
                recovery: cand.recovery,
                corrected_bits: cand.corrected_bits,
              })
              let step = 16 + cand.bytes.length() * 16
              j += step
              continue
            }
            None => ()
          }
        }
      }
    }
    j += 1
  }
  (out, j)
}

///|
/// Push a chunk of precomputed 2.0 MSPS magnitude samples (`0..64912`) into the streaming demodulator.
/// Uses a bounded cross-chunk seam window (`< 480` samples) and scans `mags` directly in-place
/// so large streaming SDR buffers incur zero full-chunk array copies.
pub fn IqStreamDemodulator::push_magnitudes(
  self : IqStreamDemodulator,
  mags : Array[Int32],
) -> Array[DemodFrame] {
  let new_len = mags.length()
  if new_len == 0 {
    return []
  }
  self.stats.samples_processed += new_len.to_int64()
  let mut k = 0
  while k < new_len {
    self.noise_accum += mags[k].to_double()
    self.noise_samples += 1L
    k += 16
  }
  if self.noise_samples > 0L {
    self.stats.avg_noise_mag = self.noise_accum / self.noise_samples.to_double()
  }

  let old_base = self.stream_base_sample
  let carry_len = self.carry.length()
  if carry_len + new_len < LONG_FRAME_SAMPLES {
    let acc : Array[Int32] = Array::make(carry_len + new_len, 0)
    for i = 0; i < carry_len; i = i + 1 {
      acc[i] = self.carry[i]
    }
    for i = 0; i < new_len; i = i + 1 {
      acc[carry_len + i] = mags[i]
    }
    self.carry = acc
    return []
  }

  if carry_len == 0 {
    let stop_limit = new_len - LONG_FRAME_SAMPLES + 1
    let (frames, consumed) = self.scan_buffer(
      mags, 0, stop_limit, old_base, false,
    )
    let rem_len = new_len - consumed
    let next_carry : Array[Int32] = Array::make(rem_len, 0)
    for i = 0; i < rem_len; i = i + 1 {
      next_carry[i] = mags[consumed + i]
    }
    self.carry = next_carry
    self.stream_base_sample = old_base + consumed.to_int64()
    return frames
  }

  if new_len < LONG_FRAME_SAMPLES - 1 {
    let seam_len = carry_len + new_len
    let seam : Array[Int32] = Array::make(seam_len, 0)
    for i = 0; i < carry_len; i = i + 1 {
      seam[i] = self.carry[i]
    }
    for i = 0; i < new_len; i = i + 1 {
      seam[carry_len + i] = mags[i]
    }
    let stop_limit = seam_len - LONG_FRAME_SAMPLES + 1
    let (frames, consumed) = self.scan_buffer(
      seam, 0, stop_limit, old_base, false,
    )
    let rem_len = seam_len - consumed
    let next_carry : Array[Int32] = Array::make(rem_len, 0)
    for i = 0; i < rem_len; i = i + 1 {
      next_carry[i] = seam[consumed + i]
    }
    self.carry = next_carry
    self.stream_base_sample = old_base + consumed.to_int64()
    return frames
  }

  // Fast zero-copy path: scan small boundary seam (carry_len + 239 <= 478 samples),
  // then scan the rest of `mags` directly in-place without copying `mags`.
  let take = LONG_FRAME_SAMPLES - 1
  let seam_len = carry_len + take
  let seam : Array[Int32] = Array::make(seam_len, 0)
  for i = 0; i < carry_len; i = i + 1 {
    seam[i] = self.carry[i]
  }
  for i = 0; i < take; i = i + 1 {
    seam[carry_len + i] = mags[i]
  }
  let (out, consumed_seam) = self.scan_buffer(
    seam, 0, carry_len, old_base, false,
  )
  let mags_start = consumed_seam - carry_len
  let mags_base = old_base + carry_len.to_int64()
  if new_len - mags_start >= LONG_FRAME_SAMPLES {
    let stop_limit = new_len - LONG_FRAME_SAMPLES + 1
    let (more, consumed_mags) = self.scan_buffer(
      mags, mags_start, stop_limit, mags_base, false,
    )
    for f in more {
      out.push(f)
    }
    let rem_len = new_len - consumed_mags
    let next_carry : Array[Int32] = Array::make(rem_len, 0)
    for i = 0; i < rem_len; i = i + 1 {
      next_carry[i] = mags[consumed_mags + i]
    }
    self.carry = next_carry
    self.stream_base_sample = mags_base + consumed_mags.to_int64()
  } else {
    let rem_len = new_len - mags_start
    let next_carry : Array[Int32] = Array::make(rem_len, 0)
    for i = 0; i < rem_len; i = i + 1 {
      next_carry[i] = mags[mags_start + i]
    }
    self.carry = next_carry
    self.stream_base_sample = mags_base + mags_start.to_int64()
  }
  out
}

///|
/// Push a chunk of raw 2.0 MSPS RTL-SDR `cu8` (unsigned 8-bit interleaved I/Q) `Bytes`.
pub fn IqStreamDemodulator::push_cu8(
  self : IqStreamDemodulator,
  iq_bytes : Bytes,
) -> Array[DemodFrame] {
  let blen = iq_bytes.length()
  if blen == 0 {
    return []
  }
  let mut offset = 0
  let mags : Array[Int32] = Array(capacity=(blen + 1) / 2)
  match self.carry_odd_byte {
    Some(prev_i) => {
      let q_b = iq_bytes[0].to_int()
      mags.push(mag_lut[((prev_i & 0xFF) << 8) | (q_b & 0xFF)])
      self.carry_odd_byte = None
      offset = 1
    }
    None => ()
  }
  while offset + 1 < blen {
    let i_b = iq_bytes[offset].to_int()
    let q_b = iq_bytes[offset + 1].to_int()
    mags.push(mag_lut[(i_b << 8) | q_b])
    offset += 2
  }
  if offset < blen {
    self.carry_odd_byte = Some(iq_bytes[offset].to_int())
  }
  self.push_magnitudes(mags)
}

///|
/// Push a chunk of raw 2.0 MSPS `cu8` bytes stored as an `Array[Int32]` (`0..255`).
pub fn IqStreamDemodulator::push_cu8_array(
  self : IqStreamDemodulator,
  iq_bytes : Array[Int32],
) -> Array[DemodFrame] {
  let blen = iq_bytes.length()
  if blen == 0 {
    return []
  }
  let mut offset = 0
  let mags : Array[Int32] = Array(capacity=(blen + 1) / 2)
  match self.carry_odd_byte {
    Some(prev_i) => {
      let q_b = iq_bytes[0] & 0xFF
      mags.push(mag_lut[((prev_i & 0xFF) << 8) | q_b])
      self.carry_odd_byte = None
      offset = 1
    }
    None => ()
  }
  while offset + 1 < blen {
    let i_b = iq_bytes[offset] & 0xFF
    let q_b = iq_bytes[offset + 1] & 0xFF
    mags.push(mag_lut[(i_b << 8) | q_b])
    offset += 2
  }
  if offset < blen {
    self.carry_odd_byte = Some(iq_bytes[offset] & 0xFF)
  }
  self.push_magnitudes(mags)
}

///|
/// Flush remaining carry-over samples at end-of-stream so short 56-bit frames
/// near the tail of a `.cu8` file are still decoded.
pub fn IqStreamDemodulator::flush(
  self : IqStreamDemodulator,
) -> Array[DemodFrame] {
  let rem = self.carry.length()
  if rem < SHORT_FRAME_SAMPLES {
    self.stream_base_sample += rem.to_int64()
    self.carry = []
    self.carry_odd_byte = None
    self.rs24_prev_mag = None
    self.rs24_phase_fifths = 0
    return []
  }
  let stop_limit = rem - SHORT_FRAME_SAMPLES + 1
  let (frames, _) = self.scan_buffer(
    self.carry,
    0,
    stop_limit,
    self.stream_base_sample,
    true,
  )
  self.stream_base_sample += rem.to_int64()
  self.carry = []
  self.carry_odd_byte = None
  self.rs24_prev_mag = None
  self.rs24_phase_fifths = 0
  frames
}

///|
/// Push a chunk of raw `2.4 MSPS` (`2,400,000 Hz`, `readsb` / `dump1090-fa` standard)
/// unsigned 8-bit interleaved I/Q (`cu8`) `Bytes`. Performs exact stateful 6:5 integer
/// linear resampling into the 2.0 MSPS Mode-S chip grid across arbitrary chunk boundaries.
pub fn IqStreamDemodulator::push_cu8_2400(
  self : IqStreamDemodulator,
  iq_bytes : Bytes,
) -> Array[DemodFrame] {
  let blen = iq_bytes.length()
  if blen == 0 {
    return []
  }
  let mut offset = 0
  let m24 : Array[Int32] = Array(capacity=(blen + 1) / 2 + 1)
  match self.rs24_prev_mag {
    Some(prev) => m24.push(prev)
    None => ()
  }
  match self.carry_odd_byte {
    Some(prev_i) => {
      let q_b = iq_bytes[0].to_int()
      m24.push(mag_lut[((prev_i & 0xFF) << 8) | (q_b & 0xFF)])
      self.carry_odd_byte = None
      offset = 1
    }
    None => ()
  }
  while offset + 1 < blen {
    let i_b = iq_bytes[offset].to_int()
    let q_b = iq_bytes[offset + 1].to_int()
    m24.push(mag_lut[(i_b << 8) | q_b])
    offset += 2
  }
  if offset < blen {
    self.carry_odd_byte = Some(iq_bytes[offset].to_int())
  }
  let count_24 = m24.length()
  if count_24 == 0 {
    return []
  }
  let mut pos_fifths = if self.rs24_prev_mag is Some(_) {
    self.rs24_phase_fifths
  } else {
    0
  }
  let out_2000 : Array[Int32] = Array(capacity=count_24 * 5 / 6 + 2)
  while true {
    let i0 = pos_fifths / 5
    let rem = pos_fifths % 5
    if i0 + 1 >= count_24 {
      break
    }
    // Exact 1.2-sample (6-fifths) boxcar matched-filter integration: weights (5-rem) + (1+rem) = 6
    out_2000.push(((5 - rem) * m24[i0] + (1 + rem) * m24[i0 + 1] + 3) / 6)
    pos_fifths += 6
  }
  let last_idx = count_24 - 1
  self.rs24_prev_mag = Some(m24[last_idx])
  self.rs24_phase_fifths = pos_fifths - last_idx * 5
  self.push_magnitudes(out_2000)
}

///|
/// One-shot convenience demodulator for a `2.4 MSPS` (`readsb` / `dump1090-fa`) `cu8` `Bytes` buffer.
pub fn demodulate_cu8_2400(
  iq_bytes : Bytes,
  config~ : DemodConfig = default_config(),
) -> (Array[DemodFrame], DemodStats) {
  let dec = IqStreamDemodulator::new(config~)
  let frames = dec.push_cu8_2400(iq_bytes)
  let tail = dec.flush()
  for f in tail {
    frames.push(f)
  }
  (frames, dec.stats)
}

///|
/// One-shot convenience demodulator for a complete 2.0 MSPS `cu8` `Bytes` buffer.
pub fn demodulate_cu8(
  iq_bytes : Bytes,
  config~ : DemodConfig = default_config(),
) -> (Array[DemodFrame], DemodStats) {
  let dec = IqStreamDemodulator::new(config~)
  let frames = dec.push_cu8(iq_bytes)
  let tail = dec.flush()
  for f in tail {
    frames.push(f)
  }
  (frames, dec.stats)
}

///|
/// One-shot convenience demodulator for a `cu8` `Array[Int32]` buffer.
pub fn demodulate_cu8_array(
  iq_bytes : Array[Int32],
  config~ : DemodConfig = default_config(),
) -> (Array[DemodFrame], DemodStats) {
  let dec = IqStreamDemodulator::new(config~)
  let frames = dec.push_cu8_array(iq_bytes)
  let tail = dec.flush()
  for f in tail {
    frames.push(f)
  }
  (frames, dec.stats)
}
