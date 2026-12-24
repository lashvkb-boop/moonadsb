///|
fn main {
  println("MoonADSB v0.2.0 — 1090MHz Mode-S & ADS-B CLI Demo")
  println("---------------------------------------------------")
  println("")

  println("[1] Real ICAO Doc 9871 DF17 Reference Frame Dissection:")
  let samples = [
    ("KLM1023 Identification (TC 4)", "8D4840D6202CC371C32CE0576098"),
    ("UK 40621D Airborne Pos Even (TC 11)", "8D40621D58C382D690C8AC2863A7"),
    ("UK 40621D Airborne Pos Odd  (TC 11)", "8D40621D58C386435CC412692AD6"),
    ("NL 485020 Ground Velocity   (TC 19/1)", "8D485020994409940838175B284F"),
    ("US A05F21 True Airspeed     (TC 19/3)", "8DA05F219B06B6AF189400CBC33F"),
  ]
  for pair in samples {
    let (label, hex) = pair
    println("  > \{label}")
    println("    " + @moonadsb.dissect_frame_json(hex))
  }
  println("")

  println("[2] Global CPR Geodesic Resolution (Even + Odd Pair):")
  match
    @moonadsb.resolve_cpr_pair(
      "8D40621D58C382D690C8AC2863A7", "8D40621D58C386435CC412692AD6",
    ) {
    Some(pt) => {
      let ams : @cpr.GeoPoint = { lat: 52.3105, lon: 4.7683, }
      let dist = @cpr.distance_nm(ams, pt)
      let brng = @cpr.bearing_deg(ams, pt)
      println(
        "  > Decoded WGS-84: lat=\{pt.lat}, lon=\{pt.lon} (from EHAM Schiphol: \{dist} NM, brg \{brng} deg)",
      )
    }
    None => println("  > CPR resolution failed")
  }
  println("")

  println("[3] ICAO CRC-24 1-Bit Forward Error Correction (FEC) Recovery Demo:")
  let corrupted = @moonadsb.corrupt_single_bit_hex(
    "8D4840D6202CC371C32CE0576098", 61,
  ).unwrap()
  println("  > Corrupted (bit 61 flipped): \{corrupted}")
  println(
    "  > Recovered JSON: " +
    @moonadsb.dissect_frame_json(corrupted, enable_fec=true),
  )
  println("")

  println(
    "[4] Pearl River Delta Airspace Simulation & 3D CPA/TCPA Conflict Radar:",
  )
  let tr = @moonadsb.simulate_prd_airspace(5, step_sec=5.0)
  println(
    "  > Tracked aircraft: \{tr.aircraft_count()} | Frames: \{tr.stats.total_frames} | Global CPR fixes: \{tr.stats.cpr_global_fixes}",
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
    println(
      "    - \{ac.icao24_hex} [\{ac.country}] \{cs} | Alt: \{alt} | GS: \{spd} | Squawk: \{sq}",
    )
  }
  let conflicts = tr.detect_conflicts()
  println("  > Active TCAS / Separation Alerts: \{conflicts.length()}")
  for c in conflicts {
    println(
      "    ! \{c.callsign_a} <-> \{c.callsign_b} | Now: \{c.current_horizontal_nm} NM / \{c.current_vertical_ft} ft | CPA: \{c.cpa_horizontal_nm} NM / \{c.cpa_vertical_ft} ft in \{c.time_to_cpa_sec} s (closing \{c.closing_speed_kt} kt)",
    )
  }
  println("")

  println("[5] Mode-S Comm-B BDS 3,0 (ACAS RA) & Beast Stream Check:")
  match @moonadsb.decode_commb_hex("A000183830A40205E06CB0000000", "3,0") {
    Some(Bds30(advisory_summary~, threat_icao24~, ..)) => {
      let tid = match threat_icao24 {
        Some(v) => v.to_string()
        None => "none"
      }
      println("  > BDS 3,0 ACAS RA: \{advisory_summary} (threat_id=\{tid})")
    }
    _ => println("  > BDS 3,0 decode failed")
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
  println(
    "  > Beast stream roundtrip: \{decoded_stream.length()} frame(s), signal=\{sig}",
  )
}
