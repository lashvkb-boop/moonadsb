///|
test "decode real ICAO DF17 TC 4 aircraft identification (KLM1023)" {
  let res = @decoder.decode_hex("8D4840D6202CC371C32CE0576098").unwrap()
  assert_eq(res.downlink_format, 17)
  assert_eq(res.icao24_hex, "4840D6")
  assert_eq(res.country, "Netherlands")
  assert_true(res.crc_valid)
  assert_eq(res.fec_corrected_bit, None)
  match res.payload {
    ExtendedSquitter(
      capability=5,
      message=Identification(type_code=4, category=NoInfo, callsign="KLM1023"),
    ) => ()
    _ => fail("unexpected payload")
  }
}

///|
test "decode real ICAO DF17 TC 11 airborne position even & odd frames (38,000 ft)" {
  let ev = @decoder.decode_hex("8D40621D58C382D690C8AC2863A7").unwrap()
  assert_eq(ev.icao24_hex, "40621D")
  assert_eq(ev.country, "United Kingdom")
  match ev.payload {
    ExtendedSquitter(
      message=AirbornePosition(
        type_code=11,
        altitude_ft=Some(38000),
        altitude_kind=Barometric,
        odd=false,
        lat_cpr=93000,
        lon_cpr=51372,
        ..
      ),
      ..
    ) => ()
    _ => fail("unexpected even payload")
  }

  let od = @decoder.decode_hex("8D40621D58C386435CC412692AD6").unwrap()
  match od.payload {
    ExtendedSquitter(
      message=AirbornePosition(
        type_code=11,
        altitude_ft=Some(38000),
        odd=true,
        lat_cpr=74158,
        lon_cpr=50194,
        ..
      ),
      ..
    ) => ()
    _ => fail("unexpected odd payload")
  }
}

///|
test "decode real ICAO DF17 TC 19 subtype 1 ground speed velocity" {
  // 8D485020994409940838175B284F -> 159.2 kt, 182.88 deg, -832 ft/min
  let v = @decoder.decode_hex("8D485020994409940838175B284F").unwrap()
  assert_eq(v.icao24_hex, "485020")
  match v.payload {
    ExtendedSquitter(
      message=AirborneVelocity(
        subtype=1,
        kind=GroundSpeed,
        speed_kt=Some(spd),
        heading_deg=Some(hdg),
        vertical_rate_fpm=Some(-832),
        ..
      ),
      ..
    ) => {
      assert_true((spd - 159.20).abs() < 0.1)
      assert_true((hdg - 182.88).abs() < 0.1)
    }
    _ => fail("unexpected velocity payload")
  }
}

///|
test "decode real ICAO DF17 TC 19 subtype 3 airspeed velocity" {
  // 8DA05F219B06B6AF189400CBC33F -> 375 kt TAS, 243.98 deg, -2304 ft/min
  let v = @decoder.decode_hex("8DA05F219B06B6AF189400CBC33F").unwrap()
  assert_eq(v.icao24_hex, "A05F21")
  assert_eq(v.country, "United States")
  match v.payload {
    ExtendedSquitter(
      message=AirborneVelocity(
        subtype=3,
        kind=TrueAirspeed,
        speed_kt=Some(spd),
        heading_deg=Some(hdg),
        vertical_rate_fpm=Some(-2304),
        ..
      ),
      ..
    ) => {
      assert_true((spd - 375.0).abs() < 0.01)
      assert_true((hdg - 243.98).abs() < 0.1)
    }
    _ => fail("unexpected airspeed payload")
  }
}

///|
test "1-bit FEC recovers corrupted DF17 frame transparently during decode" {
  let raw = @crc24.hex_to_bytes("8D4840D6202CC371C32CE0576098").unwrap()
  let corrupted = @crc24.flip_bit(raw, 43)
  // Without FEC: must reject with InvalidCrc
  assert_true(@decoder.decode_bytes(corrupted, enable_fec=false) is Err(_))
  // With FEC: automatically fixes bit 43 and recovers KLM1023
  let ok = @decoder.decode_bytes(corrupted, enable_fec=true).unwrap()
  assert_eq(ok.fec_corrected_bit, Some(43))
  match ok.payload {
    ExtendedSquitter(message=Identification(callsign="KLM1023", ..), ..) => ()
    _ => fail("FEC recovery failed")
  }
}

///|
test "Gillham Gray-code Q=0 barometric altitude decoding" {
  // Construct Gillham 100-ft code for 0 ft: n500=2 (Gray 0b00000011 -> b2=1,b4=1), n100=3 (Gray 0b010 -> c2=1)
  // Layout: C1(11) A1(10) C2(9) A2(8) C4(7) A4(6) B1(5) Q(4=0) B2(3) D2(2) B4(1) D4(0)
  let alt12_zero = (1 << 9) | (1 << 3) | (1 << 1)
  assert_eq(@decoder.decode_ac12_altitude(alt12_zero), Some(0))
  // n500=2, n100=4 (Gray 0b110 -> c1=1,c2=1) => +100 ft
  let alt12_100 = (1 << 11) | (1 << 9) | (1 << 3) | (1 << 1)
  assert_eq(@decoder.decode_ac12_altitude(alt12_100), Some(100))
}
