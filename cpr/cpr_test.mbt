///|
test "ICAO NL(lat) transition table boundary checks" {
  assert_eq(@cpr.nl(0.0), 59)
  assert_eq(@cpr.nl(10.0), 59)
  assert_eq(@cpr.nl(52.2572), 36)
  assert_eq(@cpr.nl(-52.2572), 36)
  assert_eq(@cpr.nl(87.0), 1)
  assert_eq(@cpr.nl(89.5), 1)
}

///|
test "Global Airborne CPR decodes ICAO reference pair to 52.25720N 3.91937E" {
  // Real frames:
  // Even: 8D40621D58C382D690C8AC2863A7 -> lat_cpr=93000, lon_cpr=51372
  // Odd : 8D40621D58C386435CC412692AD6 -> lat_cpr=74158, lon_cpr=50194
  let pt = @cpr.decode_global_airborne(93000, 51372, 74158, 50194, true).unwrap()
  assert_true((pt.lat - 52.25720).abs() < 0.0005)
  assert_true((pt.lon - 3.91937).abs() < 0.0005)
}

///|
test "Local Airborne CPR single-frame decode matches global decode" {
  let pt = @cpr.decode_local_airborne(52.3, 4.0, 93000, 51372, false)
  assert_true((pt.lat - 52.25720).abs() < 0.0005)
  assert_true((pt.lon - 3.91937).abs() < 0.0005)
}

///|
test "Global CPR encode/decode round-trip across all four hemispheres" {
  let cities : Array[@cpr.GeoPoint] = [
    { lat: 40.0799, lon: 116.6031, }, // Beijing PEK (NE)
    { lat: 22.6393, lon: 113.8107, }, // Shenzhen SZX (NE)
    { lat: 31.1443, lon: 121.8083, }, // Shanghai PVG (NE)
    { lat: 37.6213, lon: -122.3790, }, // San Francisco SFO (NW)
    { lat: -33.9461, lon: 151.1772, }, // Sydney SYD (SE)
    { lat: -23.4356, lon: -46.4731, }, // Sao Paulo GRU (SW)
  ]
  for pt in cities {
    let ev = @cpr.encode_airborne(pt.lat, pt.lon, false)
    let od = @cpr.encode_airborne(pt.lat, pt.lon, true)
    let dec = @cpr.decode_global_airborne(
      ev.lat_cpr,
      ev.lon_cpr,
      od.lat_cpr,
      od.lon_cpr,
      true,
    ).unwrap()
    // 17-bit airborne CPR quantization resolution is ~5 meters (~0.00005 deg)
    assert_true((dec.lat - pt.lat).abs() < 0.0003)
    assert_true((dec.lon - pt.lon).abs() < 0.0005)
  }
}

///|
test "WGS-84 Haversine distance, bearing, destination projection, and radio horizon" {
  let pek : @cpr.GeoPoint = { lat: 40.0799, lon: 116.6031, }
  let pvg : @cpr.GeoPoint = { lat: 31.1443, lon: 121.8083, }
  let dist_km = @cpr.distance_km(pek, pvg)
  // Beijing PEK to Shanghai PVG is ~1090 km
  assert_true(dist_km > 1070.0 && dist_km < 1110.0)
  let brng = @cpr.bearing_deg(pek, pvg)
  assert_true(brng > 145.0 && brng < 165.0)
  // Project 60 NM due East from Shenzhen and verify inverse distance
  let szx : @cpr.GeoPoint = { lat: 22.6393, lon: 113.8107, }
  let east = @cpr.destination_point(szx, 90.0, 60.0)
  assert_true((@cpr.distance_nm(szx, east) - 60.0).abs() < 0.05)
  // Radio horizon at FL350 (35,000 ft) from 100 ft antenna is ~242 NM
  let hor = @cpr.radio_horizon_nm(100.0, 35000.0)
  assert_true(hor > 235.0 && hor < 250.0)
}

///|
test "Global Surface CPR resolves southern hemisphere, dateline wrap, and zone mismatch" {
  // Dateline: -180 deg is 1 deg from +179 ref
  let dl = @cpr.decode_global_surface(0, 0, 0, 0, 1.0, 179.0, true).unwrap()
  assert_true(dl.lat.abs() < 0.001)
  assert_true((dl.lon + 180.0).abs() < 0.001)

  // Cross-equator ref (+0.1 N) should still resolve a -0.1 S surface frame to southern zone
  let even_lat = ((89.9 / 1.5 - 59.0) * 131072.0).round().to_int()
  let odd_lat = ((89.9 / (90.0 / 59.0) - 58.0) * 131072.0).round().to_int()
  let eq = @cpr.decode_global_surface(even_lat, 0, odd_lat, 0, 0.1, 0.0, true).unwrap()
  assert_true(eq.lat < 0.0 && eq.lat > -0.2)

  // Straddling NL boundary must return None
  assert_eq(
    @cpr.decode_global_surface(28672, 0, 122880, 0, 50.0, 0.0, true),
    None,
  )
}
