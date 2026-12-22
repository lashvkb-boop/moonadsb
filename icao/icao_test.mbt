///|
test "ICAO24 formatting and parsing" {
  assert_eq(@icao.format_icao24(0x4840D6), "4840D6")
  assert_eq(@icao.format_icao24(0x0000AB), "0000AB")
  assert_eq(@icao.parse_icao24("780A12"), Some(0x780A12))
  assert_eq(@icao.parse_icao24("a05f21"), Some(0xA05F21))
  assert_eq(@icao.parse_icao24("ZZZZZZ"), None)
}

///|
test "ICAO Annex 7 country lookup" {
  assert_eq(@icao.country_name(0x780123), "China")
  assert_eq(@icao.country_name(0x4840D6), "Netherlands")
  assert_eq(@icao.country_name(0x40621D), "United Kingdom")
  assert_eq(@icao.country_name(0xA05F21), "United States")
  assert_eq(@icao.country_name(0x841234), "Japan")
  assert_eq(@icao.country_name(0x76CD01), "Singapore")
  assert_eq(@icao.lookup_country(0x780123).unwrap().reg_prefix, "B-")
}

///|
test "Callsign encode/decode round-trip matches KLM1023 reference frame" {
  let decoded = @icao.decode_callsign(0x2C, 0xC3, 0x71, 0xC3, 0x2C, 0xE0)
  assert_eq(decoded, "KLM1023")
  let enc = @icao.encode_callsign("CCA981")
  assert_eq(
    @icao.decode_callsign(enc[0], enc[1], enc[2], enc[3], enc[4], enc[5]),
    "CCA981",
  )
}

///|
test "Mode-A ID13 squawk round-trip and emergency classification" {
  for sq in ["1200", "2000", "7500", "7600", "7700", "0427"] {
    let id13 = @icao.encode_id13_squawk(sq).unwrap()
    assert_eq(@icao.decode_id13_squawk(id13), sq)
  }
  assert_eq(@icao.classify_squawk("7500"), @icao.Hijack)
  assert_eq(@icao.classify_squawk("7600"), @icao.RadioFailure)
  assert_eq(@icao.classify_squawk("7700"), @icao.GeneralEmergency)
  assert_eq(@icao.classify_squawk("1200"), @icao.Normal)
}
