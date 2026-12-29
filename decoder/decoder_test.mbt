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

///|
test "decode real DO-260B DF17 TC 29 subtype 1 target state & status (pyModeS golden)" {
  // Real aircraft capture (A05629): MCP 16992 ft, QNH 1012.8 hPa, HDG ~66.8 deg,
  // NACp=9, NICbaro=1, SIL=3, mode_status=1, AP=1, VNAV=1, ALT_HOLD=0, APP=0, TCAS=1, LNAV=1
  let f = @decoder.decode_hex("8DA05629EA21485CBF3F8CADAEEB").unwrap()
  assert_eq(f.icao24_hex, "A05629")
  assert_true(f.crc_valid)
  match f.payload {
    ExtendedSquitter(
      message=TargetStateStatus(
        subtype=1,
        selected_alt_ft=Some(16992),
        qnh_hpa=Some(qnh),
        selected_heading_deg=Some(hdg),
        autopilot=true,
        vnav=true,
        alt_hold=false,
        approach=false,
        lnav=true,
        tcas_operational=true,
      ),
      ..
    ) => {
      assert_true((qnh - 1012.8).abs() < 0.05)
      assert_true((hdg - 66.8).abs() < 0.1)
    }
    _ => fail("unexpected TC 29 subtype 1 golden decode")
  }

  // Heading sign bit = 1 (~246.80 deg) with same payload layout (re-stamped CRC)
  let raw = @crc24.hex_to_bytes("8DA05629EA21485EBF3F8C000000").unwrap()
  let stamped = @crc24.crc24_stamp(raw)
  let f2 = @decoder.decode_bytes(stamped, enable_fec=false).unwrap()
  match f2.payload {
    ExtendedSquitter(
      message=TargetStateStatus(selected_heading_deg=Some(hdg2), ..),
      ..
    ) => assert_true((hdg2 - 246.796875).abs() < 0.01)
    _ => fail("unexpected TC 29 heading sign bit decode")
  }

  // When mode_status (b9 bit 1) = 0, AP/VNAV/LNAV must be gated false while TCAS (b10 bit 3) stays true
  let raw3 = @crc24.hex_to_bytes("8DA05629EA21485CBF3D8C000000").unwrap()
  let stamped3 = @crc24.crc24_stamp(raw3)
  let f3 = @decoder.decode_bytes(stamped3, enable_fec=false).unwrap()
  match f3.payload {
    ExtendedSquitter(
      message=TargetStateStatus(
        autopilot=false,
        vnav=false,
        alt_hold=false,
        approach=false,
        lnav=false,
        tcas_operational=true,
        ..
      ),
      ..
    ) => ()
    _ =>
      fail(
        "mode_status=0 must gate autopilot/nav bits without clearing tcas_operational",
      )
  }
}

///|
test "DF11 accepts non-zero interrogator IDs, runs 1-bit FEC on II=0, and enforces 7-byte length" {
  // Acquisition squitter (II=0): CA=5, ICAO=4CA2D4
  let base = @crc24.crc24_stamp(@crc24.hex_to_bytes("5D4CA2D4000000").unwrap())
  let ok0 = @decoder.decode_bytes(base, enable_fec=false).unwrap()
  assert_eq(ok0.downlink_format, 11)
  assert_eq(ok0.icao24_hex, "4CA2D4")
  assert_eq(ok0.fec_corrected_bit, None)
  assert_eq(ok0.payload, @decoder.AllCallReply(capability=5))

  // Interrogated reply with II=7 (syndrome 0x000007) and SI=42 (syndrome 0x00002A)
  let with_ii = base.copy()
  with_ii[6] = with_ii[6] ^ 0x07
  let ok_ii = @decoder.decode_bytes(with_ii, enable_fec=false).unwrap()
  assert_eq(ok_ii.icao24_hex, "4CA2D4")

  let with_si = base.copy()
  with_si[6] = with_si[6] ^ 0x2A
  let ok_si = @decoder.decode_bytes(with_si, enable_fec=false).unwrap()
  assert_eq(ok_si.icao24_hex, "4CA2D4")

  // Corrupt bit 20 on II=0 frame -> rejected without FEC, recovered with FEC
  let bad = @crc24.flip_bit(base, 20)
  assert_true(@decoder.decode_bytes(bad, enable_fec=false) is Err(_))
  let fixed = @decoder.decode_bytes(bad, enable_fec=true).unwrap()
  assert_eq(fixed.fec_corrected_bit, Some(20))
  assert_eq(fixed.icao24_hex, "4CA2D4")

  // Short DFs reject 14-byte frames; long DFs reject 7-byte frames
  let bad_df11_14 = @crc24.hex_to_bytes("5D4CA2D400000000000000000000").unwrap()
  assert_eq(@decoder.decode_bytes(bad_df11_14), Err(@decoder.InvalidLength(14)))
  let bad_df4_14 = @crc24.hex_to_bytes("2000000000000000000000000000").unwrap()
  assert_eq(@decoder.decode_bytes(bad_df4_14), Err(@decoder.InvalidLength(14)))
  let bad_df16_7 = @crc24.hex_to_bytes("80000000000000").unwrap()
  assert_eq(@decoder.decode_bytes(bad_df16_7), Err(@decoder.InvalidLength(7)))
  let bad_df17_7 = @crc24.hex_to_bytes("8D4840D6000000").unwrap()
  assert_eq(@decoder.decode_bytes(bad_df17_7), Err(@decoder.InvalidLength(7)))
}

///|
test "DF18 routes ADS-B/Fine TIS-B/ADS-R payloads and skips Coarse/Mgmt control fields" {
  // Base TC 4 identification payload from 406B90 (EZY85MH)
  let mk_df18 = fn(cf : Int32) {
    let b = @crc24.hex_to_bytes("90406B902015A678D4D220000000").unwrap()
    b[0] = (18 << 3) | (cf & 0x07)
    @crc24.crc24_stamp(b)
  }

  // CF=0: ES/NT with ICAO address
  let f0 = @decoder.decode_bytes(mk_df18(0), enable_fec=false).unwrap()
  assert_eq(f0.country, "United Kingdom")
  match f0.payload {
    TisbAdsr(control_field=0, message=Identification(callsign="EZY85MH", ..)) =>
      ()
    _ => fail("expected CF=0 identification")
  }

  // CF=1: ES/NT with non-ICAO address
  let f1 = @decoder.decode_bytes(mk_df18(1), enable_fec=false).unwrap()
  assert_eq(f1.country, "Non-ICAO")
  match f1.payload {
    TisbAdsr(control_field=1, message=Identification(callsign="EZY85MH", ..)) =>
      ()
    _ => fail("expected CF=1 identification")
  }

  // CF=6: ADS-R rebroadcast
  let f6 = @decoder.decode_bytes(mk_df18(6), enable_fec=false).unwrap()
  match f6.payload {
    TisbAdsr(control_field=6, message=Identification(callsign="EZY85MH", ..)) =>
      ()
    _ => fail("expected CF=6 ADS-R identification")
  }

  // CF=3 (Coarse TIS-B) and CF=4 (TIS-B Management) must not be mis-parsed as ADS-B ME
  let f3 = @decoder.decode_bytes(mk_df18(3), enable_fec=false).unwrap()
  match f3.payload {
    TisbAdsr(control_field=3, message=UnknownAdsb(..)) => ()
    _ => fail("CF=3 Coarse TIS-B must not decode as ADS-B ME")
  }
  let f4 = @decoder.decode_bytes(mk_df18(4), enable_fec=false).unwrap()
  assert_eq(f4.country, "Non-ICAO")
  match f4.payload {
    TisbAdsr(control_field=4, message=UnknownAdsb(..)) => ()
    _ => fail("CF=4 TIS-B Management must not decode as ADS-B ME")
  }
}

///|
test "TC 28 Subtype 2 decodes 1090ES ACAS RA broadcast via BDS 3,0 layout" {
  // DF17 TC=28 Subtype=2 (0xE2) + BDS 3,0 active INCREASE_CLIMB RA against ICAO 0x781B2C
  let raw = @crc24.hex_to_bytes("8D780A12E2A40205E06CB0000000").unwrap()
  let frame = @decoder.decode_bytes(@crc24.crc24_stamp(raw), enable_fec=false).unwrap()
  match frame.payload {
    ExtendedSquitter(
      message=AcasRaBroadcast(
        subtype=2,
        advisory=Bds30(
          advisory_summary="INCREASE_CLIMB",
          threat_type=1,
          threat_icao24=Some(0x781B2C),
          rac_bits=8,
          ra_terminated=false,
          ..
        ),
      ),
      ..
    ) => ()
    _ => fail("expected TC 28 Subtype 2 ACAS RA broadcast")
  }

  // Clear-of-conflict (RAT=1, TTI=0, bits 31..56 zero)
  let coc = @crc24.hex_to_bytes("8D780A12E2000020000000000000").unwrap()
  let f_coc = @decoder.decode_bytes(@crc24.crc24_stamp(coc), enable_fec=false).unwrap()
  match f_coc.payload {
    ExtendedSquitter(
      message=AcasRaBroadcast(
        subtype=2,
        advisory=Bds30(
          advisory_summary="CLEAR_OF_CONFLICT",
          ra_terminated=true,
          threat_type=0,
          ..
        ),
      ),
      ..
    ) => ()
    _ => fail("expected CLEAR_OF_CONFLICT TC 28 Subtype 2")
  }

  // Invalid TTI=3 must be rejected instead of emitting bogus RA
  let bad = @crc24.hex_to_bytes("8D780A12E2A4020C000000000000").unwrap()
  let f_bad = @decoder.decode_bytes(@crc24.crc24_stamp(bad), enable_fec=false).unwrap()
  match f_bad.payload {
    ExtendedSquitter(message=UnknownAdsb(type_code=28), ..) => ()
    _ => fail("invalid TTI=3 must fall back to UnknownAdsb(28)")
  }
}

///|
test "TC 19 treats GNSS-baro diff 127 as out-of-range sentinel" {
  // Base TC 19/1 velocity frame (8D485020994409940838175B284F) with b10 overridden
  let sat_pos = @crc24.hex_to_bytes("8D4850209944099408387F000000").unwrap()
  let f_sat = @decoder.decode_bytes(
    @crc24.crc24_stamp(sat_pos),
    enable_fec=false,
  ).unwrap()
  match f_sat.payload {
    ExtendedSquitter(message=AirborneVelocity(gnss_baro_diff_ft=None, ..), ..) =>
      ()
    _ => fail("diff_raw=127 must decode as None (saturated)")
  }

  let sat_neg = @crc24.hex_to_bytes("8D485020994409940838FF000000").unwrap()
  let f_sat_neg = @decoder.decode_bytes(
    @crc24.crc24_stamp(sat_neg),
    enable_fec=false,
  ).unwrap()
  match f_sat_neg.payload {
    ExtendedSquitter(message=AirborneVelocity(gnss_baro_diff_ft=None, ..), ..) =>
      ()
    _ => fail("negative diff_raw=127 must decode as None (saturated)")
  }

  // diff_raw=126 is the max finite reading: (126-1)*25 = 3125 ft
  let finite = @crc24.hex_to_bytes("8D485020994409940838FE000000").unwrap()
  let f_fin = @decoder.decode_bytes(
    @crc24.crc24_stamp(finite),
    enable_fec=false,
  ).unwrap()
  match f_fin.payload {
    ExtendedSquitter(
      message=AirborneVelocity(gnss_baro_diff_ft=Some(-3125), ..),
      ..
    ) => ()
    _ => fail("expected -3125 ft for negative diff_raw=126")
  }
}

///|
test "TC 31 decodes version-gated HRD, NICbaro, and SIL supplement" {
  // Airborne (subtype=0), ADS-B v2 (b9=0x5A -> ver=2, nic_sup=1, nac_p=10),
  // b10=0x3E -> gva=0, sil=3, nic_baro=1, hrd=1 (Magnetic), sil_sup=1
  let air_v2 = @crc24.hex_to_bytes("8D4840D6F8230002005A3E000000").unwrap()
  let f_v2 = @decoder.decode_bytes(@crc24.crc24_stamp(air_v2), enable_fec=false).unwrap()
  match f_v2.payload {
    ExtendedSquitter(
      message=OperationalStatus(
        subtype=0,
        adsb_version=2,
        nac_p=10,
        sil=3,
        nic_supplement=1,
        hrd_magnetic=true,
        nic_baro=Some(1),
        sil_supplement=Some(1),
      ),
      ..
    ) => ()
    _ => fail("expected full Airborne v2 OperationalStatus fields")
  }

  // Surface (subtype=1), ADS-B v2 -> nic_baro must be None, sil_supplement kept
  let surf_v2 = @crc24.hex_to_bytes("8D4840D6F9230002004938000000").unwrap()
  let f_s2 = @decoder.decode_bytes(
    @crc24.crc24_stamp(surf_v2),
    enable_fec=false,
  ).unwrap()
  match f_s2.payload {
    ExtendedSquitter(
      message=OperationalStatus(
        subtype=1,
        adsb_version=2,
        nac_p=9,
        sil=3,
        nic_supplement=0,
        hrd_magnetic=false,
        nic_baro=None,
        sil_supplement=Some(0),
      ),
      ..
    ) => ()
    _ => fail("surface TC 31 must omit nic_baro")
  }

  // Airborne v0 (b9=0x08 -> ver=0) -> both nic_baro and sil_supplement must be None
  let air_v0 = @crc24.hex_to_bytes("8D4840D6F800000000081E000000").unwrap()
  let f_v0 = @decoder.decode_bytes(@crc24.crc24_stamp(air_v0), enable_fec=false).unwrap()
  match f_v0.payload {
    ExtendedSquitter(
      message=OperationalStatus(
        subtype=0,
        adsb_version=0,
        hrd_magnetic=true,
        nic_baro=None,
        sil_supplement=None,
        ..
      ),
      ..
    ) => ()
    _ => fail("ADS-B v0 TC 31 must omit nic_baro and sil_supplement")
  }

  // Reserved subtype=2 must be rejected
  let res = @crc24.hex_to_bytes("8D4840D6FA000000004938000000").unwrap()
  let f_res = @decoder.decode_bytes(@crc24.crc24_stamp(res), enable_fec=false).unwrap()
  match f_res.payload {
    ExtendedSquitter(message=UnknownAdsb(type_code=31), ..) => ()
    _ => fail("reserved TC 31 subtype 2 must fall back to UnknownAdsb(31)")
  }
}

///|
test "TC 19 zero groundspeed omits track, TC 28 id13=0 omits squawk, and AC13 M=1 returns None" {
  // TC 19/1 with ew_raw=1, ns_raw=1 (v_we=0, v_sn=0) -> speed=0.0, track=None
  // b4=0x99 (TC=19 sub=1), b5=0x00, b6=0x01 (ew_raw=1), b7=0x00, b8=0x20 (ns_raw=1)
  let hover = @crc24.hex_to_bytes("8D4840D699000100200000000000").unwrap()
  let f_hov = @decoder.decode_bytes(@crc24.crc24_stamp(hover), enable_fec=false).unwrap()
  match f_hov.payload {
    ExtendedSquitter(
      message=AirborneVelocity(speed_kt=Some(spd), heading_deg=None, ..),
      ..
    ) => assert_eq(spd, 0.0)
    _ => fail("zero groundspeed TC 19 must yield speed=0.0 and heading=None")
  }

  // TC 28/1 with emergency=2 (LifeguardMedical) and id13=0 -> squawk=None
  let no_sq = @crc24.hex_to_bytes("8D4840D6E1400000000000000000").unwrap()
  let f_nsq = @decoder.decode_bytes(@crc24.crc24_stamp(no_sq), enable_fec=false).unwrap()
  match f_nsq.payload {
    ExtendedSquitter(
      message=AircraftStatus(subtype=1, emergency=LifeguardMedical, squawk=None),
      ..
    ) => ()
    _ => fail("TC 28/1 with id13=0 must decode squawk as None")
  }

  // AC13 with M=1 (bit 6 set) must return None instead of bogus metric conversion
  assert_eq(@decoder.decode_ac13_altitude(0x0140), None)
}

///|
test "TC 23 Subtype 7 decodes 13-bit squawk and skips non-7 subtypes" {
  // Build TC=23 Subtype=7 (0xBF) with ID13 for squawk "7700" in ME bits 9..21
  let id13 = @icao.encode_id13_squawk("7700").unwrap()
  let raw = @crc24.hex_to_bytes("8D4840D6BF000000000000000000").unwrap()
  raw[5] = (id13 >> 5) & 0xFF
  raw[6] = (id13 & 0x1F) << 3
  let frame = @decoder.decode_bytes(@crc24.crc24_stamp(raw), enable_fec=false).unwrap()
  match frame.payload {
    ExtendedSquitter(message=TestMessage(subtype=7, squawk=Some("7700")), ..) =>
      ()
    _ => fail("expected TC 23/7 squawk 7700")
  }

  // id13 == 0 yields squawk=None
  let zero_sq = @crc24.hex_to_bytes("8D4840D6BF000000000000000000").unwrap()
  let f0 = @decoder.decode_bytes(@crc24.crc24_stamp(zero_sq), enable_fec=false).unwrap()
  match f0.payload {
    ExtendedSquitter(message=TestMessage(subtype=7, squawk=None), ..) => ()
    _ => fail("expected TC 23/7 with id13=0 to decode squawk=None")
  }

  // Other TC 23 subtypes (e.g. subtype 0) fall back to UnknownAdsb(23)
  let sub0 = @crc24.hex_to_bytes("8D4840D6B8000000000000000000").unwrap()
  let f_sub0 = @decoder.decode_bytes(@crc24.crc24_stamp(sub0), enable_fec=false).unwrap()
  match f_sub0.payload {
    ExtendedSquitter(message=UnknownAdsb(type_code=23), ..) => ()
    _ => fail("TC 23 subtype 0 must fall back to UnknownAdsb(23)")
  }
}

///|
test "decode_bytes recovers all 112 single-bit errors on DF17, DF18 header flips, and all 56 on DF11" {
  // Exhaustive 0..111 bit-flip test on DF17 KLM1023 (including DF header bits 0..4, e.g. bit 2 -> DF21, bit 4 -> DF16)
  let df17 = @crc24.hex_to_bytes("8D4840D6202CC371C32CE0576098").unwrap()
  for bit = 0; bit < 112; bit = bit + 1 {
    let corrupted = @crc24.flip_bit(df17, bit)
    let f = @decoder.decode_bytes(corrupted, enable_fec=true).unwrap()
    assert_eq(f.downlink_format, 17)
    assert_eq(f.icao24_hex, "4840D6")
    assert_eq(f.fec_corrected_bit, Some(bit))
    match f.payload {
      ExtendedSquitter(message=Identification(callsign="KLM1023", ..), ..) => ()
      _ => fail("expected recovered DF17 KLM1023 for flipped bit")
    }
  }

  // With enable_fec=false, bit 2 flip (DF17 -> DF21) must not run FEC silently
  let bit2_bad = @crc24.flip_bit(df17, 2)
  let f_nofec = @decoder.decode_bytes(bit2_bad, enable_fec=false).unwrap()
  assert_eq(f_nofec.downlink_format, 21)
  assert_eq(f_nofec.fec_corrected_bit, None)

  // DF18 header bits 0..4 (CF=0 ES/NT) also recover back to DF18
  let df18_raw = @crc24.hex_to_bytes("904840D6202CC371C32CE0000000").unwrap()
  let df18 = @crc24.crc24_stamp(df18_raw)
  for bit = 0; bit < 5; bit = bit + 1 {
    let corrupted = @crc24.flip_bit(df18, bit)
    let f = @decoder.decode_bytes(corrupted, enable_fec=true).unwrap()
    assert_eq(f.downlink_format, 18)
    assert_eq(f.icao24_hex, "4840D6")
    assert_eq(f.fec_corrected_bit, Some(bit))
  }

  // Exhaustive bit-flip test on 56-bit DF11 (II=0):
  // - Bits 0..48 (entire payload incl. DF header bits 0..4 + upper 17 PI bits) recover with exact bit index.
  // - Bits 49..55 overlap the 7-bit II/SI interrogator ID mask, so DF11 accepts them as a valid II/SI reply.
  let df11 = @crc24.hex_to_bytes("5D4CA2D468FE2F").unwrap()
  for bit = 0; bit < 56; bit = bit + 1 {
    let corrupted = @crc24.flip_bit(df11, bit)
    let f = @decoder.decode_bytes(corrupted, enable_fec=true).unwrap()
    assert_eq(f.downlink_format, 11)
    assert_eq(f.icao24_hex, "4CA2D4")
    if bit < 49 {
      assert_eq(f.fec_corrected_bit, Some(bit))
    } else {
      assert_eq(f.fec_corrected_bit, None)
    }
  }
}

///|
test "DF header FEC preserves genuine AP frames and rejects DF17 corruption mutating into AP" {
  // Genuine DF20, DF21, and DF16 frames must stay AP frames with fec_corrected_bit=None
  let df20 = @decoder.decode_hex(
    "A0001838CA380031440000F40D53",
    enable_fec=true,
  ).unwrap()
  assert_eq(df20.downlink_format, 20)
  assert_eq(df20.fec_corrected_bit, None)

  let df21 = @decoder.decode_hex(
    "A800178D10010080F50000D5893C",
    enable_fec=true,
  ).unwrap()
  assert_eq(df21.downlink_format, 21)
  assert_eq(df21.fec_corrected_bit, None)

  // Construct a genuine DF16 frame with ICAO24 = 0x780A12 in AP parity
  let df16_base = @crc24.hex_to_bytes("8000083800000000000000000000").unwrap()
  let df16_crc = @crc24.crc24_payload(df16_base) ^ 0x780A12
  df16_base[11] = (df16_crc >> 16) & 0xFF
  df16_base[12] = (df16_crc >> 8) & 0xFF
  df16_base[13] = df16_crc & 0xFF
  let df16 = @decoder.decode_bytes(df16_base, enable_fec=true).unwrap()
  assert_eq(df16.downlink_format, 16)
  assert_eq(df16.icao24_hex, "780A12")
  assert_eq(df16.fec_corrected_bit, None)

  // A corrupted DF17 frame whose syndrome matches bit 2 (flipping DF17 -> DF21) must be rejected
  let zero_df21 = @crc24.crc24_stamp(
    @crc24.hex_to_bytes("A800178D10010080F50000000000").unwrap(),
  )
  let forged_bad_df17 = @crc24.flip_bit(zero_df21, 2)
  assert_eq((forged_bad_df17[0] >> 3) & 0x1F, 17)
  match @decoder.decode_bytes(forged_bad_df17, enable_fec=true) {
    Err(InvalidCrc(_)) => ()
    _ => fail("noisy DF17 must never mutate into DF21 via FEC")
  }
}
