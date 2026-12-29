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

///|
test "3D CPA/TCPA conflict detector flags converging PRD aircraft CSN301 vs CCA981" {
  let tr = @tracker.AirspaceTracker::new(
    receiver_pos=Some({ lat: 22.6393, lon: 113.8107, }),
  )
  let fleet = @encoder.default_prd_fleet()
  // Advance 15 seconds so CSN301 (Eastbound FL240) and CCA981 (Westbound FL242) converge
  for ac in fleet {
    let burst = @encoder.emit_aircraft_burst_hex(ac, 15.0)
    for i = 0; i < burst.length(); i = i + 1 {
      let _ = tr.ingest_hex(burst[i], 15000L + i.to_int64() * 50L).unwrap()
    }
  }
  let conflicts = tr.detect_conflicts()
  assert_true(conflicts.length() >= 1)
  let top = conflicts[0]
  assert_eq(top.callsign_a, "CSN301")
  assert_eq(top.callsign_b, "CCA981")
  assert_true(top.cpa_horizontal_nm < 2.0)
  assert_true(top.cpa_vertical_ft < 600.0)
  assert_true(top.closing_speed_kt > 750.0)
  assert_true(
    top.severity == @tracker.ResolutionAdvisory ||
    top.severity == @tracker.LossOfSeparation ||
    top.severity == @tracker.TrafficAdvisory,
  )
}

///|
test "3D CPA/TCPA returns no alert when vertical separation exceeds 1000 ft" {
  let tr = @tracker.AirspaceTracker::new()
  // Same position, 2000 ft apart vertically -> safe RVSM separation
  let _ = tr.ingest_sbs1_line(
    "MSG,3,1,1,780001,1,2026/12/22,12:00:00,2026/12/22,12:00:00,FLT1,30000,450,90,22.5,113.8,0,1000,0,0,0,0",
    1000L,
  )
  let _ = tr.ingest_sbs1_line(
    "MSG,3,1,1,780002,1,2026/12/22,12:00:00,2026/12/22,12:00:00,FLT2,32000,450,270,22.5,113.9,0,1001,0,0,0,0",
    1000L,
  )
  assert_eq(tr.detect_conflicts().length(), 0)
}

///|
test "JSON snapshot, frame dissection, and GeoJSON export produce valid structured output" {
  let tr = @tracker.AirspaceTracker::new(
    receiver_pos=Some({ lat: 22.6393, lon: 113.8107, }),
  )
  let fleet = @encoder.default_prd_fleet()
  for step = 0; step < 2; step = step + 1 {
    let dt = step.to_double() * 15.0
    for ac in fleet {
      let burst = @encoder.emit_aircraft_burst_hex(ac, dt)
      for h in burst {
        let _ = tr.ingest_hex(h, (step * 15000).to_int64()).unwrap()
      }
    }
  }
  let snap = tr.to_snapshot_json()
  assert_true(snap.contains("\"CSN301\""))
  assert_true(snap.contains("\"CCA981\""))
  assert_true(snap.contains("\"conflicts\":[{"))

  let gj = tr.to_geojson()
  assert_true(gj.contains("\"FeatureCollection\""))
  assert_true(gj.contains("\"LineString\""))
  assert_true(gj.contains("\"Point\""))

  let f = @decoder.decode_hex("8D4840D6202CC371C32CE0576098").unwrap()
  let fj = @tracker.frame_to_json(f)
  assert_true(fj.contains("\"KLM1023\""))
  assert_true(fj.contains("\"Netherlands\""))
}

///|
test "record_position jump filter uses last position timestamp rather than last_seen_ms" {
  let tr = @tracker.AirspaceTracker::new()
  // Initial position fix at t = 0s
  assert_true(
    tr.ingest_sbs1_line(
      "MSG,3,1,1,780999,1,2026/12/25,12:00:00,2026/12/25,12:00:00,CSN999,30000,450,90,22.6000,113.8000,0,2000,0,0,0,0",
      0L,
    ),
  )
  // 1. Unphysical ghost jump (> 100 NM in 2s) must be rejected
  assert_true(
    tr.ingest_sbs1_line(
      "MSG,3,1,1,780999,1,2026/12/25,12:00:02,2026/12/25,12:00:02,CSN999,30000,450,90,24.6000,113.8000,0,2000,0,0,0,0",
      2000L,
    ),
  )
  let p_after_ghost = tr.get_aircraft(0x780999).unwrap().position.unwrap()
  assert_true((p_after_ghost.lat - 22.6).abs() < 0.001)

  // 2. Intervening non-position velocity frame at t = 420s updates last_seen_ms without moving position
  let vel_hex = @crc24.bytes_to_hex(
    @encoder.encode_airborne_velocity(0x780999, 450.0, 0.0, 0),
  )
  let _ = tr.ingest_hex(vel_hex, 420000L).unwrap()

  // 3. Legitimate new position fix 1 second later (t = 421s), ~60 NM north (~513 kt over 421s) MUST be accepted
  assert_true(
    tr.ingest_sbs1_line(
      "MSG,3,1,1,780999,1,2026/12/25,12:07:01,2026/12/25,12:07:01,CSN999,30000,450,0,23.6000,113.8000,0,2000,0,0,0,0",
      421000L,
    ),
  )
  let p_after_reacq = tr.get_aircraft(0x780999).unwrap().position.unwrap()
  assert_true((p_after_reacq.lat - 23.6).abs() < 0.001)
}

///|
test "tracker global surface CPR resolves real Sao Paulo pair and CPA wraps across dateline" {
  // Real surface pair near Sao Paulo GRU (-23.4265, -46.4816)
  let tr = @tracker.AirspaceTracker::new(
    receiver_pos=Some({ lat: -23.43, lon: -46.48, }),
  )
  let _ = tr.ingest_hex("8FE48C033A9FA184B934E744C6FD", 1000L).unwrap()
  let _ = tr.ingest_hex("8FE48C033A9FA68F7C3D39B1C2F0", 4000L).unwrap()
  let ac = tr.get_aircraft(0xE48C03).unwrap()
  assert_true(ac.on_ground)
  let pos = ac.position.unwrap()
  assert_true((pos.lat - -23.4265).abs() < 0.05)
  assert_true((pos.lon - -46.4816).abs() < 0.05)
  assert_eq(tr.stats.cpr_global_fixes, 1)

  // Converging head-on pair straddling +-180 dateline (~7.8 NM apart at 35N)
  let pac = @tracker.AirspaceTracker::new()
  assert_true(
    pac.ingest_sbs1_line(
      "MSG,3,1,1,A00001,1,2026/12/25,12:00:00,2026/12/25,12:00:00,PAC1,35000,450,90,35.0,179.92,0,2001,0,0,0,0",
      1000L,
    ),
  )
  assert_true(
    pac.ingest_sbs1_line(
      "MSG,3,1,1,A00002,1,2026/12/25,12:00:00,2026/12/25,12:00:00,PAC2,35000,450,270,35.0,-179.92,0,2002,0,0,0,0",
      1000L,
    ),
  )
  let alerts = pac.detect_conflicts()
  assert_eq(alerts.length(), 1)
  assert_eq(alerts[0].severity, @tracker.ResolutionAdvisory)
  assert_true(alerts[0].closing_speed_kt > 850.0)
  assert_true(alerts[0].cpa_horizontal_nm < 0.5)
}

///|
test "tracker applies DF11/DF4 ground status and uses track context to disambiguate Comm-B" {
  let tr = @tracker.AirspaceTracker::new()

  // DF11 CA=4 (on-ground) -> on_ground=true; DF4 FS=0 (airborne) -> on_ground=false
  let df11_gnd = @crc24.crc24_stamp(
    @crc24.hex_to_bytes("5C780B44000000").unwrap(),
  )
  let _ = tr.ingest_hex(@crc24.bytes_to_hex(df11_gnd), 1000L).unwrap()
  assert_true(tr.get_aircraft(0x780B44).unwrap().on_ground)

  // Seed level SW-bound kinematics (380 kt, 225 deg, 0 fpm) via DF17 velocity
  let vel_hex = @crc24.bytes_to_hex(
    @encoder.encode_airborne_velocity(0x780B44, 380.0, 225.0, 0),
  )
  let _ = tr.ingest_hex(vel_hex, 2000L).unwrap()

  // Ambiguous DF20 (FS=0 airborne, AC13=38000 ft, MB=817A012FA004B4 = BDS 5,0 / 6,0 overlap)
  // Compute AP = CRC24 ^ 0x780B44
  let raw = @crc24.hex_to_bytes("A0001838817A012FA004B4000000").unwrap()
  let crc = @crc24.crc24_payload(raw)
  let ap = crc ^ 0x780B44
  raw[11] = (ap >> 16) & 0xFF
  raw[12] = (ap >> 8) & 0xFF
  raw[13] = ap & 0xFF
  let _ = tr.ingest_hex(@crc24.bytes_to_hex(raw), 3000L).unwrap()

  let ac = tr.get_aircraft(0x780B44).unwrap()
  assert_eq(ac.on_ground, false)
  assert_eq(ac.altitude_ft, Some(38000))
  // If misclassified as BDS 6,0, vertical_rate_fpm would be overwritten with +5760 fpm!
  assert_eq(ac.vertical_rate_fpm, Some(0))
  assert_true((ac.speed_kt.unwrap() - 380.0).abs() < 0.5)
  assert_true((ac.heading_deg.unwrap() - 225.0).abs() < 0.5)
}

///|
test "tracker keeps squawk when TC 28 id13 is zero and clears on_ground on DF18 velocity" {
  let tr = @tracker.AirspaceTracker::new()

  // Seed aircraft with valid squawk 2145 via TC 28/1
  let sq_frame = @encoder.encode_emergency_status(0x780C11, 0, "2145").unwrap()
  let _ = tr.ingest_hex(@crc24.bytes_to_hex(sq_frame), 1000L).unwrap()
  assert_eq(tr.get_aircraft(0x780C11).unwrap().squawk, Some("2145"))

  // Follow-up TC 28/1 with emergency=3 (MinimumFuel) and id13=0 must NOT wipe squawk to "0000"
  let no_sq = @crc24.crc24_stamp(
    @crc24.hex_to_bytes("8D780C11E1600000000000000000").unwrap(),
  )
  let _ = tr.ingest_hex(@crc24.bytes_to_hex(no_sq), 2000L).unwrap()
  let ac = tr.get_aircraft(0x780C11).unwrap()
  assert_eq(ac.squawk, Some("2145"))
  assert_eq(ac.emergency, @decoder.EmergencyState::MinimumFuel)

  // DF18 CF=0 (no CA field) surface position followed by DF18 airborne velocity clears on_ground
  let surf = @crc24.crc24_stamp(
    @crc24.hex_to_bytes("90E48C033A9FA184B934E7000000").unwrap(),
  )
  let _ = tr.ingest_hex(@crc24.bytes_to_hex(surf), 3000L).unwrap()
  assert_true(tr.get_aircraft(0xE48C03).unwrap().on_ground)

  let df18_vel = @crc24.crc24_stamp(
    @crc24.hex_to_bytes("90E48C0399440994083817000000").unwrap(),
  )
  let _ = tr.ingest_hex(@crc24.bytes_to_hex(df18_vel), 4000L).unwrap()
  assert_eq(tr.get_aircraft(0xE48C03).unwrap().on_ground, false)
}

///|
test "tracker ignores faulty TC 15 zero-alt zero-lon CPR reports" {
  let tr = @tracker.AirspaceTracker::new()
  // Seed valid even + odd airborne position pair for 40621D
  let _ = tr.ingest_hex("8D40621D58C382D690C8AC2863A7", 1000L).unwrap()
  let _ = tr.ingest_hex("8D40621D58C386435CC412692AD6", 2000L).unwrap()
  let before = tr.get_aircraft(0x40621D).unwrap().position.unwrap()

  // Inject faulty TC 15 frame: TC=15 (0x78), alt12=0, odd=0, lat_cpr=0x10000 (LSB 12 bits 0), lon_cpr=0
  let faulty = @crc24.crc24_stamp(
    @crc24.hex_to_bytes("8D40621D78000200000000000000").unwrap(),
  )
  let _ = tr.ingest_hex(@crc24.bytes_to_hex(faulty), 3000L).unwrap()
  let ac = tr.get_aircraft(0x40621D).unwrap()
  let after = ac.position.unwrap()
  assert_eq(ac.trail.length(), 1)
  assert_true((after.lat - before.lat).abs() < 1.0e-6)
  assert_true((after.lon - before.lon).abs() < 1.0e-6)
}

///|
test "tracker ingests TC 23 Subtype 7 squawk and preserves squawk when empty" {
  let tr = @tracker.AirspaceTracker::new()
  let id13 = @icao.encode_id13_squawk("7600").unwrap()
  let raw = @crc24.hex_to_bytes("8D780D22BF000000000000000000").unwrap()
  raw[5] = (id13 >> 5) & 0xFF
  raw[6] = (id13 & 0x1F) << 3
  let stamped = @crc24.crc24_stamp(raw)
  let _ = tr.ingest_hex(@crc24.bytes_to_hex(stamped), 1000L).unwrap()

  let ac = tr.get_aircraft(0x780D22).unwrap()
  assert_eq(ac.squawk, Some("7600"))
  assert_eq(ac.emergency, @decoder.EmergencyState::NoCommunications)

  // Empty TC 23/7 (id13 == 0) must keep existing squawk intact
  let empty = @crc24.crc24_stamp(
    @crc24.hex_to_bytes("8D780D22BF000000000000000000").unwrap(),
  )
  let _ = tr.ingest_hex(@crc24.bytes_to_hex(empty), 2000L).unwrap()
  assert_eq(tr.get_aircraft(0x780D22).unwrap().squawk, Some("7600"))
}

///|
test "tracker preserves DF18 Non-ICAO country and monotonic last_seen_ms" {
  let tr = @tracker.AirspaceTracker::new()

  // DF18 CF=5 (TIS-B non-ICAO track address 0x780123 would otherwise map to China)
  let df18_non_icao = @crc24.crc24_stamp(
    @crc24.hex_to_bytes("95780123202CC371C32CE0000000").unwrap(),
  )
  let _ = tr.ingest_hex(@crc24.bytes_to_hex(df18_non_icao), 50000L).unwrap()
  let ac = tr.get_aircraft(0x780123).unwrap()
  assert_eq(ac.country, "Non-ICAO")
  assert_eq(ac.last_seen_ms, 50000L)

  // Delayed out-of-order frame at t=5000ms must not roll last_seen_ms backwards
  let _ = tr.ingest_hex(@crc24.bytes_to_hex(df18_non_icao), 5000L).unwrap()
  assert_eq(tr.get_aircraft(0x780123).unwrap().last_seen_ms, 50000L)
  assert_eq(tr.prune_stale(70000L, 30000L), 0)
  assert_eq(tr.aircraft_count(), 1)
}

///|
test "3D CPA detects pure vertical convergence between co-track aircraft (zero horizontal relative speed)" {
  let tr = @tracker.AirspaceTracker::new()
  // Aircraft A at 24,000 ft level, 420 kt eastbound; Aircraft B 0.8 NM north at 25,200 ft descending -2,400 fpm
  let _ = tr.ingest_sbs1_line(
    "MSG,3,1,1,780101,1,2026/12/29,12:00:00.000,2026/12/29,12:00:00.000,,24000,,,22.6000,113.8000,,,,,,0",
    1000L,
  )
  let _ = tr.ingest_sbs1_line(
    "MSG,4,1,1,780101,1,2026/12/29,12:00:00.000,2026/12/29,12:00:00.000,,,420,90,,,0,,,,,0",
    1050L,
  )
  let _ = tr.ingest_sbs1_line(
    "MSG,3,1,1,780202,1,2026/12/29,12:00:00.000,2026/12/29,12:00:00.000,,25200,,,22.6133,113.8000,,,,,,0",
    1100L,
  )
  let _ = tr.ingest_sbs1_line(
    "MSG,4,1,1,780202,1,2026/12/29,12:00:00.000,2026/12/29,12:00:00.000,,,420,90,,,-2400,,,,,0",
    1150L,
  )
  let alerts = tr.detect_conflicts()
  assert_eq(alerts.length(), 1)
  assert_eq(alerts[0].severity, @tracker.ConflictSeverity::ResolutionAdvisory)
  assert_true((alerts[0].time_to_cpa_sec - 30.0).abs() < 1.0)
  assert_true(alerts[0].cpa_vertical_ft < 50.0)
}

///|
test "end-to-end RF cu8 demodulation fuses trajectory, SNR/RSSI, and 3D KML in AirspaceTracker" {
  let tr = @tracker.AirspaceTracker::new()
  let iq = @demod.concat_bytes([
    @demod.modulate_frame_cu8(
      @crc24.hex_to_bytes("8D4840D6202CC371C32CE0576098").unwrap(),
      snr_db=22.0,
      noise_seed=7101L,
    ),
    @demod.modulate_frame_cu8(
      @crc24.hex_to_bytes("8D4840D658C382D690C8AC000000")
      .map(fn(b) { @crc24.crc24_stamp(b) })
      .unwrap(),
      snr_db=20.0,
      noise_seed=7102L,
      burst_corrupt_bits=[27, 84],
    ),
    @demod.modulate_frame_cu8(
      @crc24.hex_to_bytes("8D4840D658C386435CC412000000")
      .map(fn(b) { @crc24.crc24_stamp(b) })
      .unwrap(),
      snr_db=21.0,
      noise_seed=7103L,
    ),
  ])
  let (ingested, dstats) = tr.ingest_cu8_buffer(iq)
  assert_eq(ingested, 3)
  assert_eq(dstats.frames_soft_2bit, 1)
  assert_eq(tr.stats.fec_recovered_frames, 1)

  let ac = tr.get_aircraft(0x4840D6).unwrap()
  assert_eq(ac.callsign, Some("KLM1023"))
  assert_true(ac.position is Some(_))
  assert_true(ac.last_snr_db is Some(_))
  assert_true(ac.last_rssi_dbfs is Some(_))
  let kml = tr.to_kml()
  assert_true(kml.contains("KLM1023"))
}

///|
test "tracker clears squawk-derived emergency on normal squawk and clears synthetic 0 ft on takeoff" {
  let tr = @tracker.AirspaceTracker::new()

  // 1. TC 23/7 sets 7700 -> GeneralEmergency, then returning to discrete 2145 clears emergency
  let sq_7700 = @icao.encode_id13_squawk("7700").unwrap()
  let f_7700 = @crc24.hex_to_bytes("8D780D22BF000000000000000000").unwrap()
  f_7700[5] = (sq_7700 >> 5) & 0xFF
  f_7700[6] = (sq_7700 & 0x1F) << 3
  let _ = tr
    .ingest_hex(@crc24.bytes_to_hex(@crc24.crc24_stamp(f_7700)), 1000L)
    .unwrap()
  assert_eq(
    tr.get_aircraft(0x780D22).unwrap().emergency,
    @decoder.EmergencyState::GeneralEmergency,
  )

  let sq_2145 = @icao.encode_id13_squawk("2145").unwrap()
  let f_2145 = @crc24.hex_to_bytes("8D780D22BF000000000000000000").unwrap()
  f_2145[5] = (sq_2145 >> 5) & 0xFF
  f_2145[6] = (sq_2145 & 0x1F) << 3
  let _ = tr
    .ingest_hex(@crc24.bytes_to_hex(@crc24.crc24_stamp(f_2145)), 2000L)
    .unwrap()
  let cleared = tr.get_aircraft(0x780D22).unwrap()
  assert_eq(cleared.squawk, Some("2145"))
  assert_eq(cleared.emergency, @decoder.EmergencyState::NoEmergency)

  // Explicit TC 28/1 MinimumFuel (emergency=3) with normal squawk 1200 must stay MinimumFuel
  let sq_1200 = @icao.encode_id13_squawk("1200").unwrap()
  let tc28 = @crc24.hex_to_bytes("8D780D22E1000000000000000000").unwrap()
  // ME byte 1: subtype=1 (bits 5..7) -> 0xE1; ME byte 2: emergency=3 in upper 3 bits (0x60) | upper 5 bits of id13
  tc28[5] = 0x60 | ((sq_1200 >> 8) & 0x1F)
  tc28[6] = sq_1200 & 0xFF
  let _ = tr
    .ingest_hex(@crc24.bytes_to_hex(@crc24.crc24_stamp(tc28)), 3000L)
    .unwrap()
  let fuel = tr.get_aircraft(0x780D22).unwrap()
  assert_eq(fuel.squawk, Some("1200"))
  assert_eq(fuel.emergency, @decoder.EmergencyState::MinimumFuel)

  // 2. SurfacePosition sets synthetic Some(0); takeoff AirborneVelocity clears stale 0 ft to None
  let surf = @crc24.crc24_stamp(
    @crc24.hex_to_bytes("8CE48C033A9FA184B934E7000000").unwrap(),
  )
  let _ = tr.ingest_hex(@crc24.bytes_to_hex(surf), 4000L).unwrap()
  let on_gnd = tr.get_aircraft(0xE48C03).unwrap()
  assert_true(on_gnd.on_ground)
  assert_eq(on_gnd.altitude_ft, Some(0))

  let takeoff_vel = @crc24.crc24_stamp(
    @crc24.hex_to_bytes("8DE48C0399440994083817000000").unwrap(),
  )
  let _ = tr.ingest_hex(@crc24.bytes_to_hex(takeoff_vel), 5000L).unwrap()
  let airborne = tr.get_aircraft(0xE48C03).unwrap()
  assert_eq(airborne.on_ground, false)
  assert_eq(airborne.altitude_ft, None)
}
