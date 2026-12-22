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
