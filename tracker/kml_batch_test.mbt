///|
test "tracker batch capture ingestion and 3D KML export" {
  let tr = @tracker.AirspaceTracker::new(
    receiver_pos=Some({ lat: 52.3, lon: 4.0, }),
    receiver_alt_ft=50.0,
  )
  let sample =
    #|# Mixed AVR + SBS-1 capture sample
    #|*8D4840D6202CC371C32CE0576098;
    #|*8D40621D58C382D690C8AC2863A7;
    #|*8D40621D58C386435CC412692AD6;
    #|MSG,3,1,1,780A12,1,2026/12/24,10:00:00.000,2026/12/24,10:00:00.000,,31000,,,22.6393,113.8107,,,0,0,0,0
    #|MSG,3,1,1,780A12,1,2026/12/24,10:00:05.000,2026/12/24,10:00:05.000,,31200,,,22.6510,113.8220,,,0,0,0,0
  let report = tr.ingest_capture_text(sample, base_ms=1000L, step_ms=200L)
  assert_eq(report.frames_ingested, 3)
  assert_eq(report.sbs1_ingested, 2)
  assert_eq(report.skipped_lines, 1)

  let kml = tr.to_kml(document_name="MoonADSB Test Export")
  assert_true(kml.contains("<kml xmlns=\"http://www.opengis.net/kml/2.2\">"))
  assert_true(kml.contains("<altitudeMode>absolute</altitudeMode>"))
  assert_true(kml.contains("<LineString>"))
  assert_true(kml.contains("780A12"))
  assert_true(kml.contains("40621D"))
}

///|
test "tracker ingests chunked binary beast stream end to end" {
  let tr = @tracker.AirspaceTracker::new()
  let bdec = @crc24.BeastStreamDecoder::new()
  let f_id = @crc24.hex_to_bytes("8D4840D6202CC371C32CE0576098").unwrap()
  let pkt = @crc24.encode_beast_frame(
    f_id,
    timestamp_us=500000L,
    signal_level=0xA5,
  ).unwrap()
  // Split packet right down the middle
  let mid = pkt.length() / 2
  let c1 : Array[Int32] = []
  let c2 : Array[Int32] = []
  for i = 0; i < pkt.length(); i = i + 1 {
    if i < mid {
      c1.push(pkt[i])
    } else {
      c2.push(pkt[i])
    }
  }
  assert_eq(tr.ingest_beast_chunk(bdec, c1), 0)
  assert_eq(tr.ingest_beast_chunk(bdec, c2), 1)
  let ac = tr.list_aircraft()
  assert_eq(ac.length(), 1)
  assert_eq(ac[0].callsign, Some("KLM1023"))
}

///|
test "sbs1 parses emergency squawks, emergency flag, and ground state" {
  let tr = @tracker.AirspaceTracker::new()

  // Squawk 7700 sets GeneralEmergency even when field 20 is 0
  assert_true(
    tr.ingest_sbs1_line(
      "MSG,3,1,1,841A2C,1,2026/12/23,04:00:00.000,2026/12/23,04:00:00.000,ANA811,29000,455,225,22.8800,114.1800,-896,7700,0,0,0,0",
      1000L,
    ),
  )
  let ana = tr.get_aircraft(0x841A2C).unwrap()
  assert_eq(ana.squawk, Some("7700"))
  assert_eq(ana.emergency, @decoder.EmergencyState::GeneralEmergency)
  assert_eq(ana.on_ground, false)

  // Squawk 7500 + Emergency=-1 preserves UnlawfulInterference
  assert_true(
    tr.ingest_sbs1_line(
      "MSG,6,1,1,780B44,1,2026/12/23,04:00:01.000,2026/12/23,04:00:01.000,,,,,,,,7500,0,-1,0,0",
      2000L,
    ),
  )
  assert_eq(
    tr.get_aircraft(0x780B44).unwrap().emergency,
    @decoder.EmergencyState::UnlawfulInterference,
  )

  // Field 20 Emergency=1 without squawk still flags GeneralEmergency
  assert_true(
    tr.ingest_sbs1_line(
      "MSG,5,1,1,780291,1,2026/12/23,04:00:02.000,2026/12/23,04:00:02.000,,18000,,,,,,,0,1,0,0",
      3000L,
    ),
  )
  assert_eq(
    tr.get_aircraft(0x780291).unwrap().emergency,
    @decoder.EmergencyState::GeneralEmergency,
  )

  // Two close ground aircraft via MSG,2 / IsOnGround=-1 must not trigger airborne CPA alerts
  assert_true(
    tr.ingest_sbs1_line(
      "MSG,2,1,1,780001,1,2026/12/23,04:00:03.000,2026/12/23,04:00:03.000,,0,12,90,22.6393,113.8107,,,,,0,-1",
      4000L,
    ),
  )
  assert_true(
    tr.ingest_sbs1_line(
      "MSG,3,1,1,780002,1,2026/12/23,04:00:03.000,2026/12/23,04:00:03.000,,0,10,270,22.6395,113.8110,,,0,0,0,1",
      4000L,
    ),
  )
  assert_eq(tr.get_aircraft(0x780001).unwrap().on_ground, true)
  assert_eq(tr.get_aircraft(0x780002).unwrap().on_ground, true)
  assert_eq(tr.detect_conflicts().length(), 0)

  // Takeoff updates IsOnGround back to false
  assert_true(
    tr.ingest_sbs1_line(
      "MSG,3,1,1,780001,1,2026/12/23,04:01:00.000,2026/12/23,04:01:00.000,,1200,,,22.6500,113.8200,,,0,0,0,0",
      61000L,
    ),
  )
  assert_eq(tr.get_aircraft(0x780001).unwrap().on_ground, false)
}

///|
test "kml clamps ground tracks, exports conflict links, and escapes xml" {
  let tr = @tracker.AirspaceTracker::new()

  // Taxiing aircraft with 2 surface points should clamp to ground instead of extruding at 0m MSL
  assert_true(
    tr.ingest_sbs1_line(
      "MSG,2,1,1,780100,1,2026/12/26,07:00:00.000,2026/12/26,07:00:00.000,GND01,0,14,90,39.9000,116.4000,,,,,0,-1",
      1000L,
    ),
  )
  assert_true(
    tr.ingest_sbs1_line(
      "MSG,2,1,1,780100,1,2026/12/26,07:00:05.000,2026/12/26,07:00:05.000,GND01,0,15,90,39.9005,116.4020,,,,,0,-1",
      6000L,
    ),
  )

  // Two airborne aircraft within 3 NM / 200 ft trigger LossOfSeparation + squawk 7700
  assert_true(
    tr.ingest_sbs1_line(
      "MSG,3,1,1,780201,1,2026/12/26,07:00:05.000,2026/12/26,07:00:05.000,CCA101,31000,450,90,22.6000,113.8000,0,7700,0,0,0,0",
      6000L,
    ),
  )
  assert_true(
    tr.ingest_sbs1_line(
      "MSG,3,1,1,780202,1,2026/12/26,07:00:05.000,2026/12/26,07:00:05.000,CSN202,31200,450,270,22.6000,113.8400,0,2000,0,0,0,0",
      6000L,
    ),
  )

  let kml = tr.to_kml(document_name="A & B <Live> \"Test\" 'Airspace'")
  assert_true(
    kml.contains("A &amp; B &lt;Live&gt; &quot;Test&quot; &apos;Airspace&apos;"),
  )
  assert_true(kml.contains("<altitudeMode>clampToGround</altitudeMode>"))
  assert_true(kml.contains("Alt: GND"))
  assert_true(kml.contains("<styleUrl>#trackGround</styleUrl>"))
  assert_true(kml.contains("Squawk: 7700"))
  assert_true(kml.contains("Emergency: GeneralEmergency"))
  assert_true(kml.contains("<styleUrl>#trackAlert</styleUrl>"))
  assert_true(kml.contains("<styleUrl>#conflictLink</styleUrl>"))
  assert_true(kml.contains("LOSS_OF_SEPARATION: CCA101 vs CSN202"))
}

///|
test "batch capture syncs clock across mixed MLAT-AVR and plain AVR lines" {
  let tr = @tracker.AirspaceTracker::new()
  // 15,000 ms * 12,000 ticks/ms = 180,000,000 ticks = 0x00000ABA9500
  // Delayed 14,000 ms = 168,000,000 ticks = 0x00000A037A00
  let mixed =
    #|@00000ABA95008D40621D58C382D690C8AC2863A7;
    #|*8D40621D58C386435CC412692AD6;
    #|@00000A037A008D40621D58C382D690C8AC2863A7;
  let rep = tr.ingest_capture_text(mixed, base_ms=0L, step_ms=100L)
  assert_eq(rep.frames_ingested, 3)
  assert_eq(rep.skipped_lines, 0)
  // Stale delayed even frame at 14,000 ms must not overwrite the 15,000 ms slot or re-solve
  assert_eq(tr.stats.cpr_global_fixes, 1)

  let ac = tr.get_aircraft(0x40621D).unwrap()
  assert_eq(ac.last_seen_ms, 15100L)
  let pos = ac.position.unwrap()
  assert_true((pos.lat - 52.2657).abs() < 0.01)
  assert_true((pos.lon - 3.919).abs() < 0.02)
}

///|
test "kml resolves missing airborne trail altitudes and sbs1 clears cancelled emergency" {
  let tr = @tracker.AirspaceTracker::new()

  // Points 0 & 1 arrive before baro altitude is known; Point 2 arrives at 30,000 ft
  assert_true(
    tr.ingest_sbs1_line(
      "MSG,3,1,1,780999,1,2026/12/29,11:00:00.000,2026/12/29,11:00:00.000,CSN999,,,,23.1000,113.3000,,7700,0,0,0,0",
      1000L,
    ),
  )
  assert_eq(
    tr.get_aircraft(0x780999).unwrap().emergency,
    @decoder.EmergencyState::GeneralEmergency,
  )
  assert_true(
    tr.ingest_sbs1_line(
      "MSG,3,1,1,780999,1,2026/12/29,11:00:05.000,2026/12/29,11:00:05.000,,,,,23.1200,113.3200,,,0,0,0,0",
      6000L,
    ),
  )
  assert_true(
    tr.ingest_sbs1_line(
      "MSG,3,1,1,780999,1,2026/12/29,11:00:10.000,2026/12/29,11:00:10.000,,30000,,,23.1400,113.3400,,2301,0,0,0,0",
      11000L,
    ),
  )

  let ac = tr.get_aircraft(0x780999).unwrap()
  assert_eq(ac.squawk, Some("2301"))
  assert_eq(ac.emergency, @decoder.EmergencyState::NoEmergency)

  let kml = tr.to_kml()
  // No sea-level 0.0m dive in cruise track: points 0 & 1 resolve to 30,000 ft (9144.0 m)
  assert_true(kml.contains("113.30000,23.10000,9144.0"))
  assert_true(kml.contains("113.32000,23.12000,9144.0"))
  assert_true(kml.contains("113.34000,23.14000,9144.0"))
  assert_eq(kml.contains(",0.0"), false)

  // Ground roll (0 ft) -> liftoff fix without baro alt (None) -> 3,000 ft climb interpolates middle fix to 1,500 ft (457.2 m)
  let tr_dep = @tracker.AirspaceTracker::new()
  assert_true(
    tr_dep.ingest_sbs1_line(
      "MSG,2,1,1,780888,1,2026/12/29,11:05:00.000,2026/12/29,11:05:00.000,CCA888,0,140,90,22.6300,113.8100,,,,,0,-1",
      1000L,
    ),
  )
  assert_true(
    tr_dep.ingest_sbs1_line(
      "MSG,3,1,1,780888,1,2026/12/29,11:05:08.000,2026/12/29,11:05:08.000,,,,,22.6350,113.8200,,,0,0,0,0",
      9000L,
    ),
  )
  assert_true(
    tr_dep.ingest_sbs1_line(
      "MSG,3,1,1,780888,1,2026/12/29,11:05:16.000,2026/12/29,11:05:16.000,,3000,,,22.6400,113.8300,,,0,0,0,0",
      17000L,
    ),
  )
  let dep_kml = tr_dep.to_kml()
  assert_true(dep_kml.contains("113.81000,22.63000,0.0"))
  assert_true(dep_kml.contains("113.82000,22.63500,457.2"))
  assert_true(dep_kml.contains("113.83000,22.64000,914.4"))
}
