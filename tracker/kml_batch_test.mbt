///|
test "tracker batch capture ingestion and 3D KML export" {
  let tr = @tracker.AirspaceTracker::new(
    receiver_pos=Some({ lat: 52.3, lon: 4.0 }),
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
  let pkt = @crc24.encode_beast_frame(f_id, timestamp_us=500000L, signal_level=0xA5).unwrap()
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
