///|
fn usage_text() -> String {
  let sb = StringBuilder()
  sb.write_string("MoonADSB v0.2.0 — 1090MHz Mode-S & ADS-B CLI\n\n")
  sb.write_string("Usage:\n")
  sb.write_string(
    "  moonadsb [demo]                                 Run built-in ICAO/CPR/FEC/PRD demo\n",
  )
  sb.write_string(
    "  moonadsb decode <HEX> [--no-fec] [--bds <CODE>] Dissect Mode-S/ADS-B/Comm-B frame as JSON\n",
  )
  sb.write_string(
    "  moonadsb cpr <EVEN_HEX> <ODD_HEX> [--odd-newer] Resolve Global Airborne CPR pair to WGS-84\n",
  )
  sb.write_string(
    "  moonadsb country <ICAO24>                       Look up ICAO Annex 7 nationality\n",
  )
  sb.write_string(
    "  moonadsb corrupt <HEX> <BIT>                    Flip one bit (0..55 / 0..111) to test FEC\n",
  )
  sb.write_string(
    "  moonadsb sim [--steps N] [--format summary|json|geojson|kml]\n",
  )
  sb.write_string(
    "                                                  Simulate PRD airspace and export telemetry\n",
  )
  sb.write_string(
    "  moonadsb replay <FILE> [--input auto|cu8|beast|text] [--rate 2000000|2400000]\n",
  )
  sb.write_string(
    "                  [--lat LAT --lon LON] [--format summary|json|geojson|kml]\n",
  )
  sb.write_string(
    "                                                  Replay real .cu8 / .beast / .avr / .sbs capture\n",
  )
  sb.write_string(
    "  moonadsb rf [--file PATH] [--rate 2000000|2400000] [--snr DB] [--errors 0|1|2|3]\n",
  )
  sb.write_string(
    "                                                  Inspect real .cu8 RF file or synthetic I/Q burst\n",
  )
  sb.write_string(
    "  moonadsb --help                                 Show this help message\n\n",
  )
  sb.write_string(
    "Supported explicit --bds registers: 1,0 | 1,7 | 2,0 | 3,0 | 4,0 | 4,4 | 4,5 | 5,0 | 6,0",
  )
  sb.to_string()
}

///|
/// Strip the runtime executable prefix from `@env.args()` across native/Wasm (`[exe, ...]`)
/// and Node.js (`[node, script.js, ...]`) targets.
fn extract_user_args(raw : Array[String]) -> Array[String] {
  let len = raw.length()
  if len == 0 {
    return []
  }
  let start = if len >= 2 &&
    (
      raw[1].has_suffix(".js") ||
      raw[1].has_suffix(".mjs") ||
      raw[1].has_suffix(".cjs")
    ) {
    2
  } else {
    1
  }
  let out : Array[String] = []
  for i = start; i < len; i = i + 1 {
    out.push(raw[i])
  }
  out
}

///|
fn parse_int_arg(raw : String) -> Int32? {
  let trimmed = raw.trim()
  let v = @string.parse_int(trimmed) catch { _ => return None }
  Some(v)
}

///|
fn parse_double_arg(raw : String) -> Double? {
  let trimmed = raw.trim()
  let v = @string.parse_double(trimmed) catch { _ => return None }
  if v.is_nan() || v.is_inf() {
    None
  } else {
    Some(v)
  }
}

///|
fn round2(v : Double) -> Double {
  (v * 100.0).round() / 100.0
}

///|
fn round1(v : Double) -> Double {
  (v * 10.0).round() / 10.0
}

///|
fn run_demo_text() -> String {
  let sb = StringBuilder()
  sb.write_string("MoonADSB v0.2.0 — 1090MHz Mode-S & ADS-B CLI Demo\n")
  sb.write_string("---------------------------------------------------\n\n")

  sb.write_string("[1] Real ICAO Doc 9871 DF17 Reference Frame Dissection:\n")
  let samples = [
    ("KLM1023 Identification (TC 4)", "8D4840D6202CC371C32CE0576098"),
    ("UK 40621D Airborne Pos Even (TC 11)", "8D40621D58C382D690C8AC2863A7"),
    ("UK 40621D Airborne Pos Odd  (TC 11)", "8D40621D58C386435CC412692AD6"),
    ("NL 485020 Ground Velocity   (TC 19/1)", "8D485020994409940838175B284F"),
    ("US A05F21 True Airspeed     (TC 19/3)", "8DA05F219B06B6AF189400CBC33F"),
  ]
  for pair in samples {
    let (label, hex) = pair
    sb.write_string("  > \{label}\n")
    sb.write_string("    " + @moonadsb.dissect_frame_json(hex) + "\n")
  }
  sb.write_string("\n")

  sb.write_string("[2] Global CPR Geodesic Resolution (Even + Odd Pair):\n")
  match
    @moonadsb.resolve_cpr_pair(
      "8D40621D58C382D690C8AC2863A7", "8D40621D58C386435CC412692AD6",
    ) {
    Some(pt) => {
      let ams : @cpr.GeoPoint = { lat: 52.3105, lon: 4.7683, }
      let dist = round2(@cpr.distance_nm(ams, pt))
      let brng = round1(@cpr.bearing_deg(ams, pt))
      let la = (pt.lat * 100000.0).round() / 100000.0
      let lo = (pt.lon * 100000.0).round() / 100000.0
      sb.write_string(
        "  > Decoded WGS-84: lat=\{la}, lon=\{lo} (from EHAM Schiphol: \{dist} NM, brg \{brng} deg)\n",
      )
    }
    None => sb.write_string("  > CPR resolution failed\n")
  }
  sb.write_string("\n")

  sb.write_string(
    "[3] ICAO CRC-24 1-Bit Forward Error Correction (FEC) Recovery Demo:\n",
  )
  let corrupted = @moonadsb.corrupt_single_bit_hex(
    "8D4840D6202CC371C32CE0576098", 61,
  ).unwrap()
  sb.write_string("  > Corrupted (bit 61 flipped): \{corrupted}\n")
  sb.write_string(
    "  > Recovered JSON: " +
    @moonadsb.dissect_frame_json(corrupted, enable_fec=true) +
    "\n\n",
  )

  sb.write_string(
    "[4] Pearl River Delta Airspace Simulation & 3D CPA/TCPA Conflict Radar:\n",
  )
  sb.write_string(
    format_sim_summary(@moonadsb.simulate_prd_airspace(5, step_sec=5.0)),
  )
  sb.write_string("\n")

  sb.write_string("[5] Mode-S Comm-B BDS 3,0 (ACAS RA) & Beast Stream Check:\n")
  match @moonadsb.decode_commb_hex("A000183830A40205E06CB0000000", "3,0") {
    Some(Bds30(advisory_summary~, threat_icao24~, ..)) => {
      let tid = match threat_icao24 {
        Some(v) => v.to_string()
        None => "none"
      }
      sb.write_string(
        "  > BDS 3,0 ACAS RA: \{advisory_summary} (threat_id=\{tid})\n",
      )
    }
    _ => sb.write_string("  > BDS 3,0 decode failed\n")
  }
  let raw_klm = @crc24.hex_to_bytes("8D4840D6202CC371C32CE0576098").unwrap()
  let beast_pkt = @crc24.encode_beast_frame(
    raw_klm,
    timestamp_us=12000L,
    signal_level=0x9A,
  ).unwrap()
  let bdec = @moonadsb.create_beast_stream()
  let decoded_stream = bdec.push_chunk(beast_pkt)
  let sig = decoded_stream[0].signal_level.unwrap_or(0)
  sb.write_string(
    "  > Beast stream roundtrip: \{decoded_stream.length()} frame(s), signal=\{sig}",
  )
  sb.to_string()
}

///|
fn format_sim_summary(tr : @tracker.AirspaceTracker) -> String {
  let sb = StringBuilder()
  sb.write_string(
    "  > Tracked aircraft: \{tr.aircraft_count()} | Frames: \{tr.stats.total_frames} | Global CPR fixes: \{tr.stats.cpr_global_fixes}\n",
  )
  for ac in tr.list_aircraft() {
    let cs = ac.callsign.unwrap_or("------")
    let alt = match ac.altitude_ft {
      Some(a) => a.to_string() + " ft"
      None => "---"
    }
    let spd = match ac.speed_kt {
      Some(s) => s.round().to_int().to_string() + " kt"
      None => "---"
    }
    let sq = ac.squawk.unwrap_or("----")
    let pos_tag = match ac.position {
      Some(p) => {
        let la = (p.lat * 10000.0).round() / 10000.0
        let lo = (p.lon * 10000.0).round() / 10000.0
        " | Pos: \{la}, \{lo}"
      }
      None => ""
    }
    let snr_tag = match ac.last_snr_db {
      Some(snr) => {
        let r = (snr * 10.0).round() / 10.0
        " | SNR: \{r} dB"
      }
      None => ""
    }
    sb.write_string(
      "    - \{ac.icao24_hex} [\{ac.country}] \{cs} | Alt: \{alt} | GS: \{spd} | Squawk: \{sq}\{pos_tag}\{snr_tag}\n",
    )
  }
  let conflicts = tr.detect_conflicts()
  sb.write_string(
    "  > Active TCAS / Separation Alerts: \{conflicts.length()}\n",
  )
  for c in conflicts {
    let cur_h = round2(c.current_horizontal_nm)
    let cur_v = c.current_vertical_ft.round().to_int()
    let cpa_h = round2(c.cpa_horizontal_nm)
    let cpa_v = c.cpa_vertical_ft.round().to_int()
    let tcpa = round1(c.time_to_cpa_sec)
    let cls = c.closing_speed_kt.round().to_int()
    sb.write_string(
      "    ! \{c.callsign_a} <-> \{c.callsign_b} | Now: \{cur_h} NM / \{cur_v} ft | CPA: \{cpa_h} NM / \{cpa_v} ft in \{tcpa} s (closing \{cls} kt)\n",
    )
  }
  sb.to_string()
}

///|
fn run_decode_cmd(args : Array[String]) -> (Int32, String) {
  let mut hex : String? = None
  let mut enable_fec = true
  let mut bds : String? = None
  let mut i = 1
  while i < args.length() {
    let tok = args[i]
    if tok == "--no-fec" {
      enable_fec = false
    } else if tok == "--bds" {
      if i + 1 >= args.length() {
        return (1, "Error: --bds requires a register code (e.g. 4,4)")
      }
      i += 1
      bds = Some(args[i])
    } else if tok == "--help" || tok == "-h" {
      return (0, usage_text())
    } else if tok.has_prefix("-") {
      return (1, "Error: unknown decode option '\{tok}'")
    } else if hex is None {
      hex = Some(tok)
    } else {
      return (1, "Error: unexpected extra argument '\{tok}'")
    }
    i += 1
  }
  match hex {
    None => (1, "Error: decode requires a hex or AVR frame\n\n" + usage_text())
    Some(h) =>
      match bds {
        Some(code) =>
          match @moonadsb.decode_commb_hex(h, code) {
            Some(msg) => (0, @tracker.commb_to_json(msg))
            None =>
              (
                1,
                "{\"ok\":false,\"error\":\"CommBDecodeFailed\",\"bds\":\"" +
                code +
                "\"}",
              )
          }
        None => {
          let js = @moonadsb.dissect_frame_json(h, enable_fec~)
          let ok = js.contains("\"ok\":true")
          (if ok { 0 } else { 1 }, js)
        }
      }
  }
}

///|
fn run_cpr_cmd(args : Array[String]) -> (Int32, String) {
  let mut even_hex : String? = None
  let mut odd_hex : String? = None
  let mut even_newer = true
  for i = 1; i < args.length(); i = i + 1 {
    let tok = args[i]
    if tok == "--odd-newer" {
      even_newer = false
    } else if tok == "--even-newer" {
      even_newer = true
    } else if tok.has_prefix("-") {
      return (1, "Error: unknown cpr option '\{tok}'")
    } else if even_hex is None {
      even_hex = Some(tok)
    } else if odd_hex is None {
      odd_hex = Some(tok)
    } else {
      return (1, "Error: unexpected extra argument '\{tok}'")
    }
  }
  match (even_hex, odd_hex) {
    (Some(ev), Some(od)) =>
      match @moonadsb.resolve_cpr_pair(ev, od, even_newer~) {
        Some(pt) => {
          let nl = @cpr.nl(pt.lat)
          (
            0,
            "{\"ok\":true,\"lat\":\{pt.lat},\"lon\":\{pt.lon},\"nl_zones\":\{nl}}",
          )
        }
        None =>
          (
            1, "{\"ok\":false,\"error\":\"CprResolutionFailed\",\"detail\":\"Invalid CPR pair or NL latitude zone boundary crossing\"}",
          )
      }
    _ => (1, "Error: cpr requires <EVEN_HEX> <ODD_HEX>")
  }
}

///|
fn run_sim_cmd(args : Array[String]) -> (Int32, String) {
  let mut steps : Int32 = 5
  let mut format = "summary"
  let mut i = 1
  while i < args.length() {
    let tok = args[i]
    if tok == "--steps" {
      if i + 1 >= args.length() {
        return (1, "Error: --steps requires an integer")
      }
      i += 1
      match parse_int_arg(args[i]) {
        Some(n) =>
          if n < 1 || n > 120 {
            return (1, "Error: --steps must be between 1 and 120")
          } else {
            steps = n
          }
        None => return (1, "Error: invalid --steps integer '\{args[i]}'")
      }
    } else if tok == "--format" {
      if i + 1 >= args.length() {
        return (1, "Error: --format requires summary|json|geojson|kml")
      }
      i += 1
      format = args[i]
    } else {
      return (1, "Error: unknown sim option '\{tok}'")
    }
    i += 1
  }
  let tr = @moonadsb.simulate_prd_airspace(steps, step_sec=5.0)
  match format {
    "summary" => (0, format_sim_summary(tr))
    "json" => (0, tr.to_snapshot_json())
    "geojson" => (0, tr.to_geojson())
    "kml" => (0, tr.to_kml())
    _ =>
      (
        1,
        "Error: unsupported --format '\{format}' (expected summary, json, geojson, or kml)",
      )
  }
}

///|
fn detect_capture_kind(path : String, raw : Bytes) -> String {
  let lower = path.to_lower()
  if lower.has_suffix(".cu8") ||
    lower.has_suffix(".iq") ||
    lower.has_suffix(".bin") {
    return "cu8"
  }
  if lower.has_suffix(".beast") {
    return "beast"
  }
  if lower.has_suffix(".avr") ||
    lower.has_suffix(".mlat") ||
    lower.has_suffix(".sbs") ||
    lower.has_suffix(".csv") ||
    lower.has_suffix(".txt") ||
    lower.has_suffix(".log") {
    return "text"
  }
  if raw.length() >= 2 &&
    raw[0].to_int() == 0x1A &&
    (
      raw[1].to_int() == 0x31 ||
      raw[1].to_int() == 0x32 ||
      raw[1].to_int() == 0x33
    ) {
    return "beast"
  }
  if raw.length() > 0 {
    let b0 = raw[0].to_int()
    if b0 == 35 || b0 == 42 || b0 == 64 || b0 == 77 {
      // '#', '*', '@', 'M' (MSG,...)
      return "text"
    }
  }
  "cu8"
}

///|
fn replay_capture_bytes(
  label : String,
  raw : Bytes,
  input_kind : String,
  sample_rate_hz : Int32,
  receiver_pos : @cpr.GeoPoint?,
  format : String,
) -> (Int32, String) {
  let kind = if input_kind == "auto" {
    detect_capture_kind(label, raw)
  } else {
    input_kind
  }
  let tr = @tracker.AirspaceTracker::new(receiver_pos~)
  let mut header_extra = ""
  match kind {
    "cu8" => {
      let (ingested, dstats) = tr.ingest_cu8_buffer(raw, sample_rate_hz~)
      let rate_label = if sample_rate_hz == 2400000 {
        "2.4 MSPS"
      } else {
        "2.0 MSPS"
      }
      header_extra = "MoonADSB Replay — \{label} (cu8 @ \{rate_label}, \{raw.length()} bytes)\n" +
        "  > RF Demod: \{ingested} frames (clean=\{dstats.frames_clean}, hard_1bit=\{dstats.frames_hard_fec}, soft_2bit=\{dstats.frames_soft_2bit}, soft_3bit=\{dstats.frames_soft_3bit}, phase=\{dstats.frames_phase_enhanced}, ap_whitelist=\{dstats.frames_ap_whitelisted})\n"
    }
    "beast" => {
      let bdec = @crc24.BeastStreamDecoder::new()
      let chunk : Array[Int32] = Array(capacity=raw.length())
      for i = 0; i < raw.length(); i = i + 1 {
        chunk.push(raw[i].to_int())
      }
      let ingested = tr.ingest_beast_chunk(bdec, chunk)
      header_extra = "MoonADSB Replay — \{label} (Mode-S Beast binary, \{raw.length()} bytes, \{ingested} frames)\n"
    }
    "text" => {
      let text = @utf8.decode_lossy(raw[:], ignore_bom=true)
      let rep = tr.ingest_capture_text(text)
      header_extra = "MoonADSB Replay — \{label} (AVR/SBS-1 text, lines=\{rep.lines_processed}, mode_s=\{rep.frames_ingested}, sbs1=\{rep.sbs1_ingested}, fec=\{rep.fec_recovered})\n"
    }
    _ =>
      return (
        1,
        "Error: unsupported --input '\{kind}' (expected auto, cu8, beast, or text)",
      )
  }
  match format {
    "summary" => (0, header_extra + format_sim_summary(tr))
    "json" => (0, tr.to_snapshot_json())
    "geojson" => (0, tr.to_geojson())
    "kml" => (0, tr.to_kml())
    _ =>
      (
        1,
        "Error: unsupported --format '\{format}' (expected summary, json, geojson, or kml)",
      )
  }
}

///|
fn run_replay_cmd(args : Array[String]) -> (Int32, String) {
  let mut file_path : String? = None
  let mut input_kind = "auto"
  let mut rate_hz : Int32 = 2000000
  let mut format = "summary"
  let mut rx_lat : Double? = None
  let mut rx_lon : Double? = None
  let mut i = 1
  while i < args.length() {
    let tok = args[i]
    if tok == "--input" {
      if i + 1 >= args.length() {
        return (1, "Error: --input requires auto|cu8|beast|text")
      }
      i += 1
      input_kind = args[i]
    } else if tok == "--rate" {
      if i + 1 >= args.length() {
        return (1, "Error: --rate requires 2000000 or 2400000")
      }
      i += 1
      match parse_int_arg(args[i]) {
        Some(r) if r == 2000000 || r == 2400000 => rate_hz = r
        _ =>
          return (
            1, "Error: --rate must be 2000000 (2.0 MSPS) or 2400000 (2.4 MSPS)",
          )
      }
    } else if tok == "--lat" {
      if i + 1 >= args.length() {
        return (1, "Error: --lat requires decimal degrees")
      }
      i += 1
      match parse_double_arg(args[i]) {
        Some(v) if v >= -90.0 && v <= 90.0 => rx_lat = Some(v)
        _ => return (1, "Error: --lat must be between -90 and 90")
      }
    } else if tok == "--lon" {
      if i + 1 >= args.length() {
        return (1, "Error: --lon requires decimal degrees")
      }
      i += 1
      match parse_double_arg(args[i]) {
        Some(v) if v >= -180.0 && v <= 180.0 => rx_lon = Some(v)
        _ => return (1, "Error: --lon must be between -180 and 180")
      }
    } else if tok == "--format" {
      if i + 1 >= args.length() {
        return (1, "Error: --format requires summary|json|geojson|kml")
      }
      i += 1
      format = args[i]
    } else if tok == "--help" || tok == "-h" {
      return (0, usage_text())
    } else if tok.has_prefix("-") {
      return (1, "Error: unknown replay option '\{tok}'")
    } else if file_path is None {
      file_path = Some(tok)
    } else {
      return (1, "Error: unexpected extra argument '\{tok}'")
    }
    i += 1
  }
  let receiver_pos : @cpr.GeoPoint? = match (rx_lat, rx_lon) {
    (Some(lat), Some(lon)) => Some({ lat, lon, })
    (None, None) => None
    _ => return (1, "Error: --lat and --lon must be provided together")
  }
  match file_path {
    None =>
      (
        1,
        "Error: replay requires a capture <FILE> (.cu8, .beast, .avr, .sbs)\n\n" +
        usage_text(),
      )
    Some(path) =>
      match read_file_bytes(path) {
        Ok(raw) =>
          replay_capture_bytes(
            path, raw, input_kind, rate_hz, receiver_pos, format,
          )
        Err(msg) => (1, "Error: " + msg)
      }
  }
}

///|
fn run_rf_cmd(args : Array[String]) -> (Int32, String) {
  let mut snr_db : Double = 20.0
  let mut errors : Int32 = 2
  let mut rate_hz : Int32 = 2000000
  let mut file_path : String? = None
  let mut i = 1
  while i < args.length() {
    let tok = args[i]
    if tok == "--file" {
      if i + 1 >= args.length() {
        return (1, "Error: --file requires a .cu8 / .bin path")
      }
      i += 1
      file_path = Some(args[i])
    } else if tok == "--rate" {
      if i + 1 >= args.length() {
        return (1, "Error: --rate requires 2000000 or 2400000")
      }
      i += 1
      match parse_int_arg(args[i]) {
        Some(r) if r == 2000000 || r == 2400000 => rate_hz = r
        _ =>
          return (
            1, "Error: --rate must be 2000000 (2.0 MSPS) or 2400000 (2.4 MSPS)",
          )
      }
    } else if tok == "--snr" {
      if i + 1 >= args.length() {
        return (1, "Error: --snr requires an integer dB value (e.g. 18)")
      }
      i += 1
      match parse_int_arg(args[i]) {
        Some(v) =>
          if v < 6 || v > 40 {
            return (1, "Error: --snr must be between 6 and 40 dB")
          } else {
            snr_db = v.to_double()
          }
        None => return (1, "Error: invalid --snr value '\{args[i]}'")
      }
    } else if tok == "--errors" {
      if i + 1 >= args.length() {
        return (1, "Error: --errors requires 0, 1, 2, or 3")
      }
      i += 1
      match parse_int_arg(args[i]) {
        Some(v) =>
          if v < 0 || v > 3 {
            return (1, "Error: --errors must be between 0 and 3")
          } else {
            errors = v
          }
        None => return (1, "Error: invalid --errors value '\{args[i]}'")
      }
    } else {
      return (1, "Error: unknown rf option '\{tok}'")
    }
    i += 1
  }
  match file_path {
    Some(path) =>
      match read_file_bytes(path) {
        Ok(raw) => (0, @demod.inspect_rf_cu8_json(raw, sample_rate_hz=rate_hz))
        Err(msg) => (1, "Error: " + msg)
      }
    None => {
      let f_id = @crc24.hex_to_bytes("8D4840D6202CC371C32CE0576098").unwrap()
      let f_ev = @crc24.hex_to_bytes("8D40621D58C382D690C8AC2863A7").unwrap()
      let f_od = @crc24.hex_to_bytes("8D40621D58C386435CC412692AD6").unwrap()
      let corrupt : Array[Int32] = if errors >= 3 {
        [19, 63, 97]
      } else if errors == 2 {
        [27, 84]
      } else if errors == 1 {
        [2]
      } else {
        []
      }
      let iq = @demod.concat_bytes([
        @demod.modulate_frame_cu8(
          f_id,
          snr_db~,
          freq_offset_hz=18500.0,
          sample_rate_hz=rate_hz,
          noise_seed=10901L,
          burst_corrupt_bits=corrupt,
        ),
        @demod.modulate_frame_cu8(
          f_ev,
          snr_db~,
          freq_offset_hz=-14200.0,
          sample_rate_hz=rate_hz,
          noise_seed=10902L,
        ),
        @demod.modulate_frame_cu8(
          f_od,
          snr_db~,
          freq_offset_hz=9400.0,
          sample_rate_hz=rate_hz,
          noise_seed=10903L,
        ),
      ])
      (0, @demod.inspect_rf_cu8_json(iq, sample_rate_hz=rate_hz))
    }
  }
}

///|
/// Execute the CLI dispatcher on parsed user arguments (without executable prefix).
/// Returns `(exit_code, stdout_text)`.
fn run_cli(args : Array[String]) -> (Int32, String) {
  if args.length() == 0 {
    return (0, run_demo_text())
  }
  match args[0] {
    "demo" => (0, run_demo_text())
    "help" | "--help" | "-h" => (0, usage_text())
    "--version" | "-V" => (0, "moonadsb 0.2.0")
    "decode" => run_decode_cmd(args)
    "cpr" => run_cpr_cmd(args)
    "country" =>
      if args.length() != 2 {
        (1, "Error: country requires a single 6-hex <ICAO24> argument")
      } else {
        (0, @moonadsb.lookup_country_hex(args[1]))
      }
    "corrupt" =>
      if args.length() != 3 {
        (1, "Error: corrupt requires <HEX> <BIT_INDEX>")
      } else {
        match parse_int_arg(args[2]) {
          Some(bit) =>
            match @moonadsb.corrupt_single_bit_hex(args[1], bit) {
              Some(out) => (0, out)
              None => (1, "Error: invalid hex frame '\{args[1]}'")
            }
          None => (1, "Error: invalid bit index '\{args[2]}'")
        }
      }
    "sim" => run_sim_cmd(args)
    "replay" => run_replay_cmd(args)
    "rf" => run_rf_cmd(args)
    other => (1, "Error: unknown command '\{other}'\n\n" + usage_text())
  }
}

///|
fn main {
  let user_args = extract_user_args(@env.args())
  let (code, output) = run_cli(user_args)
  println(output)
  if code != 0 {
    @env.exit(code)
  }
}
