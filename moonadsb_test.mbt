///|
test "end-to-end ICAO Doc 9871 reference frame suite" {
  // 1. KLM1023 callsign dissection
  let klm = @moonadsb.dissect_frame_json("8D4840D6202CC371C32CE0576098")
  assert_true(klm.contains("\"ok\":true"))
  assert_true(klm.contains("\"KLM1023\""))
  assert_true(klm.contains("\"Netherlands\""))

  // 2. Global CPR pair resolution (52.25720N, 3.91937E)
  let pt = @moonadsb.resolve_cpr_pair(
    "8D40621D58C382D690C8AC2863A7", "8D40621D58C386435CC412692AD6",
  ).unwrap()
  assert_true((pt.lat - 52.25720).abs() < 0.0005)
  assert_true((pt.lon - 3.91937).abs() < 0.0005)

  // 3. Corrupt bit 77 and verify automatic FEC recovery via facade
  let corrupted = @moonadsb.corrupt_single_bit_hex(
    "8D485020994409940838175B284F", 77,
  ).unwrap()
  let fixed_json = @moonadsb.dissect_frame_json(corrupted, enable_fec=true)
  assert_true(fixed_json.contains("\"fec_corrected_bit\":77"))
  assert_true(fixed_json.contains("\"speed_kt\":159.2"))
  let strict_json = @moonadsb.dissect_frame_json(corrupted, enable_fec=false)
  assert_true(strict_json.contains("\"ok\":false"))
  assert_true(strict_json.contains("\"InvalidCrc\""))
}

///|
test "full PRD airspace simulation tracks 6 aircraft with trails and detects TCAS conflict" {
  let tr = @moonadsb.simulate_prd_airspace(5, step_sec=5.0)
  assert_eq(tr.aircraft_count(), 6)
  assert_eq(tr.stats.invalid_frames, 0)
  assert_true(tr.stats.cpr_global_fixes >= 20)
  let conflicts = tr.detect_conflicts()
  assert_true(conflicts.length() >= 1)
  assert_eq(conflicts[0].callsign_a, "CSN301")
  assert_eq(conflicts[0].callsign_b, "CCA981")
  assert_eq(@moonadsb.lookup_country_hex("780A12"), "China")
  assert_eq(@moonadsb.lookup_country_hex("76CD05"), "Singapore")
  assert_eq(@moonadsb.lookup_country_hex("841A2C"), "Japan")
}

///|
test "property test: global CPR round-trip across 40 global latitude/longitude grid points" {
  let lats = [-75.0, -45.123, -12.345, 0.0, 22.639, 39.904, 51.47, 72.5]
  let lons = [-170.25, -73.778, 0.0, 113.811, 179.4]
  for lat in lats {
    for lon in lons {
      let f_ev = @encoder.encode_airborne_position(
        0x780100, lat, lon, 33000, false,
      )
      let f_od = @encoder.encode_airborne_position(
        0x780100, lat, lon, 33000, true,
      )
      let hex_ev = @crc24.bytes_to_hex(f_ev)
      let hex_od = @crc24.bytes_to_hex(f_od)
      match @moonadsb.resolve_cpr_pair(hex_ev, hex_od, even_newer=true) {
        Some(pt) => {
          assert_true((pt.lat - lat).abs() < 0.001)
          assert_true((pt.lon - lon).abs() < 0.002)
        }
        None => fail("CPR failed at (\{lat}, \{lon})")
      }
    }
  }
}

///|
test "double-bit error is safely rejected as uncorrectable InvalidCrc" {
  let orig = @crc24.hex_to_bytes("8D4840D6202CC371C32CE0576098").unwrap()
  let two_err = @crc24.flip_bit(@crc24.flip_bit(orig, 12), 68)
  assert_true(@decoder.decode_bytes(two_err, enable_fec=true) is Err(_))
}

///|
test "examples/sample_capture.avr lines decode cleanly with FEC and Comm-B BDS 4,0" {
  let avr_lines = [
    "*8D4840D6202CC371C32CE0576098;", "*8D40621D58C382D690C8AC2863A7;", "*8D40621D58C386435CC412692AD6;",
    "*8D485020994409940838175B284F;", "*8DA05F219B06B6AF189400CBC33F;", "*8D4840D6202CC375C32CE0576098;",
    "*A0001838CA380031440000F40D53;", "@000000B71B008D4840D6202CC371C32CE0576098;",
  ]
  let tr = @moonadsb.create_tracker()
  let mut t : Int64 = 1000L
  for line in avr_lines {
    let _ = tr.ingest_hex(line, t, enable_fec=true).unwrap()
    t += 200L
  }
  assert_eq(tr.stats.total_frames, 8)
  assert_eq(tr.stats.invalid_frames, 0)
  assert_eq(tr.stats.fec_recovered_frames, 1)
  assert_eq(tr.stats.cpr_global_fixes, 1)
  // Verify Comm-B BDS 4,0 metadata was fused onto 3A21F4
  let commb_ac = tr.get_aircraft(0x3A21F4).unwrap()
  assert_eq(commb_ac.altitude_ft, Some(38000))
  assert_eq(commb_ac.selected_alt_ft, Some(38000))
  match commb_ac.qnh_hpa {
    Some(q) => assert_true((q - 1021.0).abs() < 0.05)
    None => fail("expected QNH from Comm-B BDS 4,0")
  }
  // Verify explicit Comm-B facade helper (BDS 4,0 and BDS 4,4 MRAR)
  match @moonadsb.decode_commb_hex("A0001838CA380031440000F40D53", "4,0") {
    Some(Bds40(mcp_alt_ft=Some(38000), ..)) => ()
    _ => fail("decode_commb_hex failed for BDS 4,0")
  }
  match @moonadsb.decode_commb_hex("A0001692185BD5CF400000DFC696", "4,4") {
    Some(msg) => {
      let js = @tracker.commb_to_json(msg)
      assert_true(js.contains("\"bds\":\"4,4\""))
      assert_true(js.contains("\"wind_speed_kt\":22"))
      assert_true(js.contains("\"static_air_temp_c\":-48.75"))
    }
    None => fail("decode_commb_hex failed for BDS 4,4 MRAR")
  }
  match @moonadsb.decode_commb_hex("A00004190001FB80000000000000", "4,5") {
    Some(msg) => {
      let js = @tracker.commb_to_json(msg)
      assert_true(js.contains("\"bds\":\"4,5\""))
      assert_true(js.contains("\"static_air_temp_c\":-4.50"))
    }
    None => fail("decode_commb_hex failed for BDS 4,5 MHR")
  }
  match @moonadsb.decode_commb_hex("A0000638FA81C10000000081A92F", "1,7") {
    Some(msg) => {
      let js = @tracker.commb_to_json(msg)
      assert_true(js.contains("\"bds\":\"1,7\""))
      assert_true(js.contains("\"2,0\""))
      assert_true(js.contains("\"6,0\""))
    }
    None => fail("decode_commb_hex failed for BDS 1,7 GICB")
  }
  match @moonadsb.decode_commb_hex("A800178D10010080F50000D5893C", "1,0") {
    Some(msg) => {
      let js = @tracker.commb_to_json(msg)
      assert_true(js.contains("\"bds\":\"1,0\""))
      assert_true(js.contains("\"acas_operational\":true"))
      assert_true(js.contains("\"acas_rtca_version\":1"))
    }
    None => fail("decode_commb_hex failed for BDS 1,0 Data Link")
  }
}

///|
test "examples/sample_sbs1.csv multi-aircraft feed triggers CSN301 vs CCA981 conflict" {
  let sbs1_lines = [
    "MSG,3,1,1,780A12,1,2026/12/23,04:00:00.000,2026/12/23,04:00:00.000,CSN301,24000,430,90,22.6100,113.7200,0,2145,0,0,0,0",
    "MSG,3,1,1,780B44,1,2026/12/23,04:00:00.000,2026/12/23,04:00:00.000,CCA981,24150,420,266,22.6260,113.8600,-128,3210,0,0,0,0",
    "MSG,3,1,1,780291,1,2026/12/23,04:00:00.000,2026/12/23,04:00:00.000,CSZ9108,11800,285,195,22.7450,113.8600,-1408,4512,0,0,0,0",
    "MSG,3,1,1,76CD05,1,2026/12/23,04:00:00.000,2026/12/23,04:00:00.000,SIA856,35000,472,315,22.4200,114.2100,0,5071,0,0,0,0",
    "MSG,3,1,1,841A2C,1,2026/12/23,04:00:00.000,2026/12/23,04:00:00.000,ANA811,29000,455,225,22.8800,114.1800,-896,7700,0,0,0,0",
  ]
  let tr = @moonadsb.create_tracker(
    receiver_lat=Some(22.6393),
    receiver_lon=Some(113.8107),
  )
  for line in sbs1_lines {
    assert_true(tr.ingest_sbs1_line(line, 1000L))
  }
  assert_eq(tr.aircraft_count(), 5)
  assert_eq(tr.stats.sbs1_messages, 5)
  let conflicts = tr.detect_conflicts()
  assert_eq(conflicts.length(), 1)
  assert_eq(conflicts[0].callsign_a, "CSN301")
  assert_eq(conflicts[0].callsign_b, "CCA981")
}

///|
test "top-level facade demodulate_cu8_2400 and resolve_surface_cpr_pair" {
  let raw_klm = @crc24.hex_to_bytes("8D4840D6202CC371C32CE0576098").unwrap()
  let iq24 = @demod.modulate_frame_cu8(
    raw_klm,
    snr_db=28.0,
    sample_rate_hz=2400000,
    noise_seed=8801L,
    burst_corrupt_bits=[24, 71],
  )
  let (frames, stats) = @moonadsb.demodulate_cu8_2400(iq24)
  assert_eq(frames.length(), 1)
  assert_eq(frames[0].hex, "8D4840D6202CC371C32CE0576098")
  assert_eq(stats.frames_soft_2bit, 1)

  // Real DF18 Toulouse-Blagnac (LFBO) taxiway surface CPR pair
  let pt = @moonadsb.resolve_surface_cpr_pair(
    "903a23ff426a38565950432ebf95",
    "903a23ff426a4e65f7487a775d17",
    43.63,
    1.37,
    even_newer=false,
  ).unwrap()
  assert_true((pt.lat - 43.62646).abs() < 0.001)
  assert_true((pt.lon - 1.37476).abs() < 0.001)
}
