///|
let live_tracker : Ref[@tracker.AirspaceTracker] = {
  val: @tracker.AirspaceTracker::new(
    receiver_pos=Some({ lat: 22.6393, lon: 113.8107, }),
    receiver_alt_ft=120.0,
  ),
}

///|
#export_name("dissect_hex")
pub fn dissect_hex(hex : String, enable_fec : Bool) -> String {
  @moonadsb.dissect_frame_json(hex, enable_fec~)
}

///|
#export_name("corrupt_bit_hex")
pub fn corrupt_bit_hex(hex : String, bit_pos : Int32) -> String {
  match @moonadsb.corrupt_single_bit_hex(hex, bit_pos) {
    Some(h) => h
    None => ""
  }
}

///|
#export_name("decode_cpr_pair_json")
pub fn decode_cpr_pair_json(
  even_hex : String,
  odd_hex : String,
  even_newer : Bool,
) -> String {
  match @moonadsb.resolve_cpr_pair(even_hex, odd_hex, even_newer~) {
    Some(pt) => {
      let nl_val = @cpr.nl(pt.lat)
      let rx : @cpr.GeoPoint = { lat: 22.6393, lon: 113.8107, }
      let dist_szx = @cpr.distance_nm(rx, pt)
      "{\"ok\":true,\"lat\":" +
      pt.lat.to_string() +
      ",\"lon\":" +
      pt.lon.to_string() +
      ",\"nl_zones\":" +
      nl_val.to_string() +
      ",\"distance_from_szx_nm\":" +
      dist_szx.to_string() +
      "}"
    }
    None =>
      "{\"ok\":false,\"error\":\"Invalid CPR pair or latitude zone transition boundary\"}"
  }
}

///|
#export_name("encode_custom_frames_json")
pub fn encode_custom_frames_json(
  icao_hex : String,
  callsign : String,
  lat : Double,
  lon : Double,
  alt_ft : Int32,
  speed_kt : Double,
  heading_deg : Double,
  vr_fpm : Int32,
) -> String {
  let addr = match @icao.parse_icao24(icao_hex) {
    Some(v) => v
    None => 0x780A12
  }
  let f_id = @crc24.bytes_to_hex(@encoder.encode_identification(addr, callsign))
  let f_ev = @crc24.bytes_to_hex(
    @encoder.encode_airborne_position(addr, lat, lon, alt_ft, false),
  )
  let f_od = @crc24.bytes_to_hex(
    @encoder.encode_airborne_position(addr, lat, lon, alt_ft, true),
  )
  let f_vel = @crc24.bytes_to_hex(
    @encoder.encode_airborne_velocity(addr, speed_kt, heading_deg, vr_fpm),
  )
  "{\"id\":\"" +
  f_id +
  "\",\"pos_even\":\"" +
  f_ev +
  "\",\"pos_odd\":\"" +
  f_od +
  "\",\"velocity\":\"" +
  f_vel +
  "\"}"
}

///|
#export_name("radar_reset")
pub fn radar_reset(rx_lat : Double, rx_lon : Double) -> String {
  live_tracker.val = @tracker.AirspaceTracker::new(
    receiver_pos=Some({ lat: rx_lat, lon: rx_lon, }),
    receiver_alt_ft=120.0,
  )
  live_tracker.val.to_snapshot_json()
}

///|
#export_name("radar_reset_unanchored")
pub fn radar_reset_unanchored() -> String {
  live_tracker.val = @tracker.AirspaceTracker::new(
    receiver_pos=None,
    receiver_alt_ft=100.0,
  )
  live_tracker.val.to_snapshot_json()
}

///|
#export_name("radar_step_prd")
pub fn radar_step_prd(dt_sec : Double, inject_bit_error : Bool) -> String {
  let tr = live_tracker.val
  let fleet = @encoder.default_prd_fleet()
  let base_ms = (dt_sec * 1000.0).to_int64()
  let emitted : Array[String] = []
  let mut idx = 0
  for ac in fleet {
    let burst = @encoder.emit_aircraft_burst_hex(ac, dt_sec)
    for k = 0; k < burst.length(); k = k + 1 {
      let mut h = burst[k]
      if inject_bit_error && idx == 0 && k == 1 {
        match @moonadsb.corrupt_single_bit_hex(h, 47) {
          Some(bad) => h = bad
          None => ()
        }
      }
      let _ = tr.ingest_hex(h, base_ms + k.to_int64() * 20L, enable_fec=true)
      if k <= 1 {
        emitted.push(h)
      }
    }
    idx += 1
  }
  let sb = StringBuilder()
  sb.write_string("{\"snapshot\":")
  sb.write_string(tr.to_snapshot_json())
  sb.write_string(",\"sample_hex\":[")
  for i = 0; i < emitted.length(); i = i + 1 {
    if i > 0 {
      sb.write_char(',')
    }
    sb.write_char('"')
    sb.write_string(emitted[i])
    sb.write_char('"')
  }
  sb.write_string("]}")
  sb.to_string()
}

///|
#export_name("radar_ingest_hex")
pub fn radar_ingest_hex(
  hex : String,
  now_ms_f : Double,
  enable_fec : Bool,
) -> String {
  let tr = live_tracker.val
  let now_ms = now_ms_f.to_int64()
  let frame_json = match tr.ingest_hex(hex, now_ms, enable_fec~) {
    Ok(f) => @tracker.frame_to_json(f)
    Err(e) => @tracker.decode_error_to_json(e)
  }
  "{\"frame\":" + frame_json + ",\"snapshot\":" + tr.to_snapshot_json() + "}"
}

///|
#export_name("radar_ingest_sbs1")
pub fn radar_ingest_sbs1(line : String, now_ms_f : Double) -> String {
  let tr = live_tracker.val
  let ok = tr.ingest_sbs1_line(line, now_ms_f.to_int64())
  "{\"ok\":" +
  (if ok { "true" } else { "false" }) +
  ",\"snapshot\":" +
  tr.to_snapshot_json() +
  "}"
}

///|
#export_name("radar_snapshot_json")
pub fn radar_snapshot_json() -> String {
  live_tracker.val.to_snapshot_json()
}

///|
#export_name("radar_geojson")
pub fn radar_geojson() -> String {
  live_tracker.val.to_geojson()
}

///|
#export_name("radar_kml")
pub fn radar_kml() -> String {
  live_tracker.val.to_kml()
}

///|
#export_name("radar_ingest_batch")
pub fn radar_ingest_batch(text : String, enable_fec : Bool) -> String {
  let tr = live_tracker.val
  let rep = tr.ingest_capture_text(
    text,
    base_ms=1000L,
    step_ms=200L,
    enable_fec~,
  )
  "{\"lines_processed\":" +
  rep.lines_processed.to_string() +
  ",\"frames_ingested\":" +
  rep.frames_ingested.to_string() +
  ",\"sbs1_ingested\":" +
  rep.sbs1_ingested.to_string() +
  ",\"fec_recovered\":" +
  rep.fec_recovered.to_string() +
  ",\"skipped_lines\":" +
  rep.skipped_lines.to_string() +
  ",\"snapshot\":" +
  tr.to_snapshot_json() +
  "}"
}

///|
#export_name("dissect_commb_hex")
pub fn dissect_commb_hex(hex : String, bds : String) -> String {
  match @moonadsb.decode_commb_hex(hex, bds) {
    Some(msg) => @tracker.commb_to_json(msg)
    None =>
      "{\"ok\":false,\"error\":\"Invalid DF20/DF21 Comm-B frame or BDS guard mismatch\"}"
  }
}

///|
#export_name("run_bench_frames")
pub fn run_bench_frames(iterations : Int32) -> Int32 {
  let vectors = [
    "8D4840D6202CC371C32CE0576098", "8D40621D58C382D690C8AC2863A7", "8D40621D58C386435CC412692AD6",
    "8D485020994409940838175B284F", "8DA05F219B06B6AF189400CBC33F",
  ]
  let raw : Array[Array[Int32]] = []
  for v in vectors {
    raw.push(@crc24.hex_to_bytes(v).unwrap())
  }
  let mut ok_count = 0
  let n = if iterations < 1 { 1 } else { iterations }
  for i = 0; i < n; i = i + 1 {
    if @decoder.decode_bytes(raw[i % raw.length()], enable_fec=false) is Ok(_) {
      ok_count += 1
    }
  }
  ok_count
}

///|
/// Demodulate a raw 2.0 MSPS RTL-SDR `cu8` (`Uint8Array` in JS / `Bytes` in MoonBit) buffer
/// and return side-by-side Hard-only vs Soft-FEC+Phase statistics, decoded frames, and the
/// 240-sample magnitude envelope + per-bit soft confidence margins for the spotlight frame.
#export_name("demod_cu8_inspect_json")
pub fn demod_cu8_inspect_json(
  iq_bytes : Bytes,
  spotlight_index : Int32,
) -> String {
  @demod.inspect_rf_cu8_json(iq_bytes, spotlight_index~)
}

///|
/// Sample-rate-aware (`2000000` or `2400000` Hz) RF `cu8` inspector.
#export_name("demod_cu8_rate_inspect_json")
pub fn demod_cu8_rate_inspect_json(
  iq_bytes : Bytes,
  spotlight_index : Int32,
  sample_rate_hz : Int32,
) -> String {
  @demod.inspect_rf_cu8_json(iq_bytes, spotlight_index~, sample_rate_hz~)
}

///|
/// End-to-end RF-to-Radar bridge: demodulate a `2.0 MSPS` or `2.4 MSPS` RTL-SDR `cu8` buffer
/// and fuse all recovered aircraft frames directly into the live `AirspaceTracker`.
/// When `reset_unanchored` is `true`, resets the tracker without a fixed Shenzhen receiver pin
/// so global over-the-air captures from anywhere on Earth resolve cleanly via Global CPR.
#export_name("radar_ingest_cu8")
pub fn radar_ingest_cu8(
  iq_bytes : Bytes,
  sample_rate_hz : Int32,
  reset_unanchored : Bool,
) -> String {
  if reset_unanchored {
    live_tracker.val = @tracker.AirspaceTracker::new(
      receiver_pos=None,
      receiver_alt_ft=100.0,
    )
  }
  let tr = live_tracker.val
  let (ingested, st) = tr.ingest_cu8_buffer(iq_bytes, sample_rate_hz~)
  "{\"frames_ingested\":" +
  ingested.to_string() +
  ",\"rf_total\":" +
  st.total_frames().to_string() +
  ",\"soft_recovered\":" +
  (st.frames_soft_2bit + st.frames_soft_3bit).to_string() +
  ",\"snapshot\":" +
  tr.to_snapshot_json() +
  "}"
}

///|
/// Ingest a raw binary Mode-S Beast (`0x1A 0x32 / 0x33`) capture file directly into the live tracker.
#export_name("radar_ingest_beast_bytes")
pub fn radar_ingest_beast_bytes(
  beast_bytes : Bytes,
  reset_unanchored : Bool,
) -> String {
  if reset_unanchored {
    live_tracker.val = @tracker.AirspaceTracker::new(
      receiver_pos=None,
      receiver_alt_ft=100.0,
    )
  }
  let tr = live_tracker.val
  let dec = @crc24.BeastStreamDecoder::new()
  let arr : Array[Int32] = Array(capacity=beast_bytes.length())
  for i = 0; i < beast_bytes.length(); i = i + 1 {
    arr.push(beast_bytes[i].to_int())
  }
  let count = tr.ingest_beast_chunk(dec, arr, fallback_ms=1000L)
  "{\"frames_ingested\":" +
  count.to_string() +
  ",\"dropped_bytes\":" +
  dec.dropped_bytes().to_string() +
  ",\"snapshot\":" +
  tr.to_snapshot_json() +
  "}"
}

///|
/// Synthesize a realistic 2.0 MSPS multi-frame 1090MHz RF I/Q burst (identification, even/odd
/// position, velocity, and DF11 all-call) with configurable SNR (dB), fractional timing phase
/// offset, and localized weak-pulse interference count (0..3 bits), then inspect it through
/// both Hard-only and Soft-Decision+Phase demodulators.
#export_name("rf_synth_inspect_json")
pub fn rf_synth_inspect_json(
  snr_db : Double,
  timing_phase : Double,
  burst_errors : Int32,
  spotlight_index : Int32,
) -> String {
  let f_id = @crc24.hex_to_bytes("8D4840D6202CC371C32CE0576098").unwrap()
  let f_ev = @crc24.hex_to_bytes("8D40621D58C382D690C8AC2863A7").unwrap()
  let f_od = @crc24.hex_to_bytes("8D40621D58C386435CC412692AD6").unwrap()
  let f_vel = @crc24.hex_to_bytes("8D485020994409940838175B284F").unwrap()
  let f_df11 = @crc24.hex_to_bytes("5D4CA2D468FE2F").unwrap()
  let corrupt : Array[Int32] = if burst_errors >= 3 {
    [19, 63, 97]
  } else if burst_errors == 2 {
    [27, 84]
  } else if burst_errors == 1 {
    [2]
  } else {
    []
  }
  let iq = @demod.concat_bytes([
    @demod.modulate_frame_cu8(
      f_id,
      snr_db~,
      freq_offset_hz=14200.0,
      timing_phase~,
      noise_seed=10901L,
      burst_corrupt_bits=corrupt,
    ),
    @demod.modulate_frame_cu8(
      f_ev,
      snr_db~,
      freq_offset_hz=-22400.0,
      timing_phase~,
      noise_seed=10902L,
    ),
    @demod.modulate_frame_cu8(
      f_od,
      snr_db~,
      freq_offset_hz=8700.0,
      timing_phase~,
      noise_seed=10903L,
      burst_corrupt_bits=if burst_errors >= 2 { [41, 78] } else { [] },
    ),
    @demod.modulate_frame_cu8(
      f_vel,
      snr_db~,
      freq_offset_hz=-31100.0,
      timing_phase~,
      noise_seed=10904L,
    ),
    @demod.modulate_frame_cu8(
      f_df11,
      snr_db~,
      freq_offset_hz=19500.0,
      timing_phase~,
      noise_seed=10905L,
    ),
  ])
  @demod.inspect_rf_cu8_json(iq, spotlight_index~)
}

///|
/// Benchmark raw 2.0 MSPS `cu8` RF I/Q demodulation throughput in-browser / Node.js;
/// returns total frames recovered across `rounds` passes over a 10,000-sample RF burst.
#export_name("run_bench_rf_samples")
pub fn run_bench_rf_samples(rounds : Int32) -> Int32 {
  let f_id = @crc24.hex_to_bytes("8D4840D6202CC371C32CE0576098").unwrap()
  let f_ev = @crc24.hex_to_bytes("8D40621D58C382D690C8AC2863A7").unwrap()
  let burst = @demod.concat_bytes([
    @demod.modulate_frame_cu8(
      f_id,
      snr_db=20.0,
      noise_seed=4201L,
      pre_pad_samples=2000,
      post_pad_samples=2760,
    ),
    @demod.modulate_frame_cu8(
      f_ev,
      snr_db=18.0,
      noise_seed=4202L,
      pre_pad_samples=2000,
      post_pad_samples=2760,
    ),
  ])
  let n = if rounds < 1 { 1 } else { rounds }
  let mut total = 0
  for _r = 0; _r < n; _r = _r + 1 {
    let (frames, _) = @demod.demodulate_cu8(burst)
    total += frames.length()
  }
  total
}
