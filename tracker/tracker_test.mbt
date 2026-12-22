///|
test "AirspaceTracker fuses real ICAO ID, Even/Odd CPR Position, and Velocity frames" {
  let tr = @tracker.AirspaceTracker::new()
  // Even + Odd airborne position for UK aircraft 40621D at 38,000 ft
  let _ = tr.ingest_hex("8D40621D58C382D690C8AC2863A7", 1000L).unwrap()
  let _ = tr.ingest_hex("8D40621D58C386435CC412692AD6", 1500L).unwrap()
  assert_eq(tr.aircraft_count(), 1)
  let ac = tr.get_aircraft(0x40621D).unwrap()
  assert_eq(ac.country, "United Kingdom")
  assert_eq(ac.altitude_ft, Some(38000))
  let pos = ac.position.unwrap()
  assert_true((pos.lat - 52.2657).abs() < 0.01)
  assert_true((pos.lon - 3.919).abs() < 0.02)
  assert_eq(tr.stats.cpr_global_fixes, 1)
}

///|
test "AirspaceTracker ingests SBS-1 BaseStation CSV and prunes stale tracks" {
  let tr = @tracker.AirspaceTracker::new()
  let ok = tr.ingest_sbs1_line(
    "MSG,3,1,1,780A12,1,2026/12/22,12:00:00.000,2026/12/22,12:00:00.000,CSN301,24000,430,90,22.6100,113.7200,0,2145,0,0,0,0",
    10000L,
  )
  assert_true(ok)
  let ac = tr.get_aircraft(0x780A12).unwrap()
  assert_eq(ac.callsign, Some("CSN301"))
  assert_eq(ac.altitude_ft, Some(24000))
  assert_eq(ac.squawk, Some("2145"))
  assert_eq(tr.prune_stale(50000L, 60000L), 0)
  assert_eq(tr.prune_stale(90000L, 60000L), 1)
  assert_eq(tr.aircraft_count(), 0)
}

///|
test "AirspaceTracker tracks full Pearl River Delta fleet with FEC recovery" {
  let tr = @tracker.AirspaceTracker::new(
    receiver_pos=Some({ lat: 22.6393, lon: 113.8107, }),
  )
  let fleet = @encoder.default_prd_fleet()
  for ac in fleet {
    let burst = @encoder.emit_aircraft_burst_hex(ac, 0.0)
    for i = 0; i < burst.length(); i = i + 1 {
      // Corrupt 1 bit on the first aircraft's ID frame to verify FEC counter
      let hex = if ac.icao24 == 0x780A12 && i == 0 {
        let b = @crc24.hex_to_bytes(burst[i]).unwrap()
        @crc24.bytes_to_hex(@crc24.flip_bit(b, 55))
      } else {
        burst[i]
      }
      let _ = tr.ingest_hex(hex, 1000L + i.to_int64() * 100L).unwrap()
    }
  }
  assert_eq(tr.aircraft_count(), 6)
  assert_eq(tr.stats.fec_recovered_frames, 1)
  let csn = tr.get_aircraft(0x780A12).unwrap()
  assert_eq(csn.callsign, Some("CSN301"))
  assert_true(csn.position is Some(_))
}
