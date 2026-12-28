///|
fn make_df20_mb_frame(icao24 : Int32, mb : Array[Int32]) -> Array[Int32] {
  // DF20 (0xA0), FS=0, AC=38000ft (0x001838)
  let raw : Array[Int32] = [
    0xA0,
    0x00,
    0x18,
    0x38,
    mb[0],
    mb[1],
    mb[2],
    mb[3],
    mb[4],
    mb[5],
    mb[6],
    0,
    0,
    0,
  ]
  let crc = @crc24.crc24_payload(raw)
  let ap = crc ^ (icao24 & 0xFFFFFF)
  raw[11] = (ap >> 16) & 0xFF
  raw[12] = (ap >> 8) & 0xFF
  raw[13] = ap & 0xFF
  raw
}

///|
test "comm-b bds 2,0 aircraft identification decode and inference" {
  let cs_bytes = @icao.encode_callsign("CCA981")
  let mb = [
    0x20,
    cs_bytes[0],
    cs_bytes[1],
    cs_bytes[2],
    cs_bytes[3],
    cs_bytes[4],
    cs_bytes[5],
  ]
  let frame = make_df20_mb_frame(0x780A12, mb)
  let decoded = @decoder.decode_bytes(frame, enable_fec=false).unwrap()
  assert_eq(decoded.downlink_format, 20)
  assert_eq(decoded.icao24_hex, "780A12")
  match decoded.payload {
    CommBAltitude(comm_b=Bds20(callsign~), ..) => assert_eq(callsign, "CCA981")
    _ => fail("expected CommBAltitude with Bds20")
  }
  match @decoder.decode_commb_with_bds(frame, "2,0") {
    Some(Bds20(callsign~)) => assert_eq(callsign, "CCA981")
    _ => fail("expected explicit Bds20")
  }
}

///|
test "comm-b bds 3,0 acas active resolution advisory climb with threat icao" {
  // MB bits:
  // 1..8   = 0x30
  // 9..22  = ARA: bit9=1(corrective), bit10=0(upward), bit11=1(increased rate), bit14=1(positive) -> 0b101001_00000000 = 0x2900
  // 23..26 = RAC: 0b1000 (do not pass below)
  // 27     = RAT=0, 28 = MTE=0
  // 29..30 = TTI=1 (24-bit ICAO threat address)
  // 31..54 = Threat ICAO24 = 0x781B2C
  // 55..56 = 00 (reserved)
  // Pack 56 bits into 7 bytes:
  // byte4 (1..8):   0x30
  // byte5 (9..16):  1010_0100 = 0xA4
  // byte6 (17..24): 0000_0010 = 0x02 (bits 17..22=000000, bits 23..24=10)
  // byte7 (25..32): 00_0_0_01_01 = 0x05 (bits 25..26=00, bit27=0, bit28=0, bits 29..30=01, bits 31..32=01 from 0x78=0111_1000)
  // Let's pack cleanly via bit helper:
  let bits : Array[Int32] = Array::make(56, 0)
  let set_bits = fn(start1 : Int32, width : Int32, val : Int32) {
    for k = 0; k < width; k = k + 1 {
      let shift = width - 1 - k
      bits[start1 - 1 + k] = (val >> shift) & 1
    }
  }
  set_bits(1, 8, 0x30)
  set_bits(9, 1, 1) // ARA bit 1: corrective
  set_bits(10, 1, 0) // upward (climb)
  set_bits(11, 1, 1) // increased rate
  set_bits(14, 1, 1) // positive
  set_bits(23, 4, 0x8) // RAC: do not pass below
  set_bits(27, 1, 0) // RAT = 0
  set_bits(28, 1, 0) // MTE = 0
  set_bits(29, 2, 1) // TTI = 1 (ICAO24)
  set_bits(31, 24, 0x781B2C)
  set_bits(55, 2, 0)

  let mb : Array[Int32] = Array::make(7, 0)
  for bi = 0; bi < 7; bi = bi + 1 {
    let mut v = 0
    for k = 0; k < 8; k = k + 1 {
      v = (v << 1) | bits[bi * 8 + k]
    }
    mb[bi] = v
  }
  let frame = make_df20_mb_frame(0x780A12, mb)
  match @decoder.decode_commb_with_bds(frame, "3,0") {
    Some(
      Bds30(
        corrective~,
        downward_sense~,
        increased_rate~,
        positive~,
        rac_bits~,
        ra_terminated~,
        threat_type~,
        threat_icao24~,
        advisory_summary~,
        ..
      ),
    ) => {
      assert_eq(corrective, true)
      assert_eq(downward_sense, false)
      assert_eq(increased_rate, true)
      assert_eq(positive, true)
      assert_eq(rac_bits, 8)
      assert_eq(ra_terminated, false)
      assert_eq(threat_type, 1)
      assert_eq(threat_icao24, Some(0x781B2C))
      assert_eq(advisory_summary, "INCREASE_CLIMB")
    }
    _ => fail("expected Bds30")
  }
}

///|
test "comm-b bds 3,0 rejects reserved TTI=3" {
  let mb = [0x30, 0x84, 0x00, 0x0C, 0x00, 0x00, 0x00] // TTI bits 29..30 = 11
  let frame = make_df20_mb_frame(0x780A12, mb)
  assert_eq(@decoder.decode_bds30(frame), None)
}

///|
fn pack_mb_bits(
  set_fn : ((Int32, Int32, Int32) -> Unit) -> Unit,
) -> Array[Int32] {
  let bits : Array[Int32] = Array::make(56, 0)
  let set_bits = fn(start1 : Int32, width : Int32, val : Int32) {
    for k = 0; k < width; k = k + 1 {
      let shift = width - 1 - k
      bits[start1 - 1 + k] = (val >> shift) & 1
    }
  }
  set_fn(set_bits)
  let mb : Array[Int32] = Array::make(7, 0)
  for bi = 0; bi < 7; bi = bi + 1 {
    let mut v = 0
    for k = 0; k < 8; k = k + 1 {
      v = (v << 1) | bits[bi * 8 + k]
    }
    mb[bi] = v
  }
  mb
}

///|
test "comm-b bds 4,4 golden mrar capture vector and explicit opt-in" {
  // Real ICAO DF20 Comm-B MRAR vector verified against pyModeS TestBds44Decoder.
  let bytes = @crc24.hex_to_bytes("A0001692185BD5CF400000DFC696").unwrap()
  match @decoder.decode_commb_with_bds(bytes, "4,4") {
    Some(
      Bds44(
        figure_of_merit~,
        wind_speed_kt~,
        wind_direction_deg~,
        static_air_temp_c~,
        static_pressure_hpa~,
        turbulence~,
        humidity_pct~,
      ),
    ) => {
      assert_eq(figure_of_merit, 1)
      assert_eq(wind_speed_kt, Some(22))
      assert_true((wind_direction_deg.unwrap() - 344.53125).abs() < 0.05)
      assert_true((static_air_temp_c - -48.75).abs() < 0.01)
      assert_eq(static_pressure_hpa, None)
      assert_eq(turbulence, None)
      assert_eq(humidity_pct, None)
    }
    _ => fail("expected explicit Bds44 decode for golden MRAR vector")
  }
  // Unlabeled infer_commb keeps optional meteorological BDS 4,4 opt-in so it never hijacks BDS 4,0/5,0/6,0.
  match @decoder.infer_commb(bytes) {
    Bds44(..) => fail("default infer_commb must not auto-return Bds44")
    _ => ()
  }
}

///|
test "comm-b bds 4,4 decodes pressure turbulence and humidity fields" {
  let mb = pack_mb_bits(fn(set) {
    set(1, 4, 1) // FOM = 1
    set(5, 1, 1) // wind status
    set(6, 9, 50) // wind speed = 50 kt
    set(15, 9, 256) // wind direction = 256 * 180 / 256 = 180.0 deg
    set(24, 1, 0) // temp sign +
    set(25, 10, 48) // temp = +12.0 C
    set(35, 1, 1) // static pressure status
    set(36, 11, 1013) // 1013 hPa
    set(47, 1, 1) // turbulence status
    set(48, 2, 2) // moderate turbulence
    set(50, 1, 1) // humidity status
    set(51, 6, 32) // 32 * 100 / 64 = 50.0%
  })
  let frame = make_df20_mb_frame(0x780A12, mb)
  match @decoder.decode_bds44(frame) {
    Some(
      Bds44(
        figure_of_merit~,
        wind_speed_kt~,
        wind_direction_deg~,
        static_air_temp_c~,
        static_pressure_hpa~,
        turbulence~,
        humidity_pct~,
      ),
    ) => {
      assert_eq(figure_of_merit, 1)
      assert_eq(wind_speed_kt, Some(50))
      assert_true((wind_direction_deg.unwrap() - 180.0).abs() < 0.01)
      assert_true((static_air_temp_c - 12.0).abs() < 0.01)
      assert_eq(static_pressure_hpa, Some(1013))
      assert_eq(turbulence, Some(2))
      assert_true((humidity_pct.unwrap() - 50.0).abs() < 0.01)
    }
    _ => fail("expected multi-field Bds44 decode")
  }
}

///|
test "comm-b bds 4,4 validator rejects out-of-range and status-mismatch frames" {
  // FOM = 5 (> 4)
  let bad_fom = make_df20_mb_frame(
    0x780A12,
    pack_mb_bits(fn(set) {
      set(1, 4, 5)
      set(5, 1, 1)
      set(6, 9, 40)
    }),
  )
  assert_eq(@decoder.decode_bds44(bad_fom), None)

  // Wind speed = 251 (> 250 kt)
  let bad_wind = make_df20_mb_frame(
    0x780A12,
    pack_mb_bits(fn(set) {
      set(1, 4, 1)
      set(5, 1, 1)
      set(6, 9, 251)
    }),
  )
  assert_eq(@decoder.decode_bds44(bad_wind), None)

  // Temperature = +60.25 C (> 60 C) and -80.25 C (< -80 C)
  let bad_hot = make_df20_mb_frame(
    0x780A12,
    pack_mb_bits(fn(set) {
      set(1, 4, 1)
      set(5, 1, 1)
      set(6, 9, 50)
      set(24, 1, 0)
      set(25, 10, 241)
    }),
  )
  assert_eq(@decoder.decode_bds44(bad_hot), None)

  let bad_cold = make_df20_mb_frame(
    0x780A12,
    pack_mb_bits(fn(set) {
      set(1, 4, 1)
      set(5, 1, 1)
      set(6, 9, 50)
      set(24, 1, 1)
      set(25, 10, 703)
    }),
  )
  assert_eq(@decoder.decode_bds44(bad_cold), None)

  // Pressure status = 0 with non-zero pressure bits
  let bad_press = make_df20_mb_frame(
    0x780A12,
    pack_mb_bits(fn(set) {
      set(1, 4, 1)
      set(5, 1, 1)
      set(6, 9, 50)
      set(25, 10, 100)
      set(36, 11, 1)
    }),
  )
  assert_eq(@decoder.decode_bds44(bad_press), None)

  // All-zero meteorological values despite FOM=1 and wind_status=1
  let zero_meteo = make_df20_mb_frame(
    0x780A12,
    pack_mb_bits(fn(set) {
      set(1, 4, 1)
      set(5, 1, 1)
    }),
  )
  assert_eq(@decoder.decode_bds44(zero_meteo), None)
}

///|
test "comm-b bds 1,7 capability report decode and inference" {
  // Real GICB capability bitmap 0xFF81C300000000: bits 0..7, 8, 15, 16, 17, 22, 23 set (includes 2,0, 4,0, 5,0, 6,0).
  let frame = make_df20_mb_frame(0x780A12, [
    0xFF, 0x81, 0xC3, 0x00, 0x00, 0x00, 0x00,
  ])
  match @decoder.infer_commb(frame) {
    Bds17(supported_bds~) => {
      assert_true(supported_bds.contains("0,5"))
      assert_true(supported_bds.contains("2,0"))
      assert_true(supported_bds.contains("4,0"))
      assert_true(supported_bds.contains("5,0"))
      assert_true(supported_bds.contains("6,0"))
      assert_eq(supported_bds.length(), 14)
    }
    _ => fail("expected infer_commb to identify BDS 1,7 capability report")
  }
  // Missing mandatory BDS 2,0 bit (bit 7) or non-zero trailing 32 bits must be rejected.
  let no_bds20 = make_df20_mb_frame(0x780A12, [
    0xFD, 0x81, 0xC3, 0x00, 0x00, 0x00, 0x00,
  ])
  assert_eq(@decoder.decode_bds17(no_bds20), None)
  let dirty_tail = make_df20_mb_frame(0x780A12, [
    0xFF, 0x81, 0xC3, 0x00, 0x00, 0x00, 0x01,
  ])
  assert_eq(@decoder.decode_bds17(dirty_tail), None)
}

///|
test "comm-b bds 4,5 golden mhr capture vector and bds 1,7 rejection" {
  // Real ICAO DF20 Comm-B MHR vector verified against pyModeS TestBds45Decoder (SAT = -4.5 C).
  let bytes = @crc24.hex_to_bytes("A00004190001FB80000000000000").unwrap()
  match @decoder.decode_commb_with_bds(bytes, "4,5") {
    Some(
      Bds45(
        turbulence=None,
        wind_shear=None,
        microburst=None,
        icing=None,
        wake_vortex=None,
        static_air_temp_c=Some(temp_c),
        static_pressure_hpa=None,
        radio_height_ft=None,
      ),
    ) => assert_true((temp_c - -4.5).abs() < 0.01)
    _ => fail("expected explicit Bds45 decode for golden MHR vector")
  }
  // BDS 1,7 capability report must not be misclassified as BDS 4,5.
  let bds17_frame = make_df20_mb_frame(0x780A12, [
    0xFF, 0x81, 0xC3, 0x00, 0x00, 0x00, 0x00,
  ])
  assert_eq(@decoder.decode_bds45(bds17_frame), None)
  // Default infer_commb keeps optional meteorological BDS 4,5 opt-in.
  match @decoder.infer_commb(bytes) {
    Bds45(..) => fail("default infer_commb must not auto-return Bds45")
    _ => ()
  }
}

///|
test "comm-b bds 4,5 multi-hazard decode and validator guards" {
  let mb = pack_mb_bits(fn(set) {
    set(1, 1, 1) // turbulence status
    set(2, 2, 2) // moderate turbulence
    set(4, 1, 1) // wind shear status
    set(5, 2, 1) // light wind shear
    set(7, 1, 1) // microburst status
    set(8, 2, 3) // severe microburst
    set(10, 1, 1) // icing status
    set(11, 2, 2) // moderate icing
    set(13, 1, 1) // wake vortex status
    set(14, 2, 1) // light wake vortex
    set(27, 1, 1) // pressure status
    set(28, 11, 1013) // 1013 hPa
    set(39, 1, 1) // radio height status
    set(40, 12, 500) // 500 * 16 = 8000 ft
  })
  let frame = make_df20_mb_frame(0x780A12, mb)
  match @decoder.decode_bds45(frame) {
    Some(
      Bds45(
        turbulence=Some(2),
        wind_shear=Some(1),
        microburst=Some(3),
        icing=Some(2),
        wake_vortex=Some(1),
        static_air_temp_c=None,
        static_pressure_hpa=Some(1013),
        radio_height_ft=Some(8000),
      ),
    ) => ()
    _ => fail("expected full multi-hazard Bds45 decode")
  }

  // Non-zero reserved tail bit 56 rejected
  let bad_tail = make_df20_mb_frame(
    0x780A12,
    pack_mb_bits(fn(set) {
      set(16, 1, 1)
      set(56, 1, 1)
    }),
  )
  assert_eq(@decoder.decode_bds45(bad_tail), None)

  // Temperature > +60 C (raw 241 -> +60.25 C) and < -80 C (sign=1, mag=191 -> -80.25 C) rejected
  let bad_hot = make_df20_mb_frame(
    0x780A12,
    pack_mb_bits(fn(set) {
      set(16, 1, 1)
      set(18, 9, 241)
    }),
  )
  assert_eq(@decoder.decode_bds45(bad_hot), None)

  let bad_cold = make_df20_mb_frame(
    0x780A12,
    pack_mb_bits(fn(set) {
      set(16, 1, 1)
      set(17, 1, 1)
      set(18, 9, 191)
    }),
  )
  assert_eq(@decoder.decode_bds45(bad_cold), None)

  // Status bit clear with non-zero payload bits rejected (turbulence & temp)
  let bad_turb = make_df20_mb_frame(
    0x780A12,
    pack_mb_bits(fn(set) { set(2, 2, 1) }),
  )
  assert_eq(@decoder.decode_bds45(bad_turb), None)

  let bad_temp_gate = make_df20_mb_frame(
    0x780A12,
    pack_mb_bits(fn(set) { set(18, 9, 100) }),
  )
  assert_eq(@decoder.decode_bds45(bad_temp_gate), None)
}

///|
test "comm-b bds 1,0 golden df21 capture decode and validator guards" {
  // Real ICAO DF21 Comm-B Data Link Capability Report verified against pyModeS TestBds10Decoder.
  let frame = @decoder.decode_hex(
    "A800178D10010080F50000D5893C",
    enable_fec=false,
  ).unwrap()
  assert_eq(frame.downlink_format, 21)
  match frame.payload {
    CommBIdentity(
      comm_b=Bds10(
        continuation_flag=false,
        overlay_command_capability=false,
        acas_operational=true,
        mode_s_subnetwork_version=0,
        transponder_level5=false,
        mode_s_specific_services=true,
        uplink_elm_throughput=0,
        downlink_elm_throughput=0,
        aircraft_id_capability=true,
        squitter_capability=true,
        surveillance_id_code=true,
        common_usage_gicb_capability=true,
        acas_hybrid_surveillance=false,
        acas_ra_active=true,
        acas_rtca_version=1,
        dte_status=0,
      ),
      ..
    ) => ()
    _ => fail("expected DF21 CommBIdentity with Bds10")
  }

  // Non-zero reserved bit 10 (0-based bit 9) must be rejected
  let bad_res = make_df20_mb_frame(0x780A12, [
    0x10, 0x41, 0x00, 0x80, 0xF5, 0x00, 0x00,
  ])
  assert_eq(@decoder.decode_bds10(bad_res), None)

  // OVC=1 with subnetwork version < 5 must be rejected
  let bad_ovc = make_df20_mb_frame(0x780A12, [
    0x10, 0x03, 0x04, 0x80, 0xF5, 0x00, 0x00,
  ])
  assert_eq(@decoder.decode_bds10(bad_ovc), None)

  // OVC=0 with subnetwork version > 4 must be rejected
  let bad_sub = make_df20_mb_frame(0x780A12, [
    0x10, 0x01, 0x0A, 0x80, 0xF5, 0x00, 0x00,
  ])
  assert_eq(@decoder.decode_bds10(bad_sub), None)
}

///|
test "comm-b bds 1,7 real live df20 capture vector" {
  // Real DF20 GICB capture verified against pyModeS TestBds17Decoder.
  let frame = @decoder.decode_hex(
    "A0000638FA81C10000000081A92F",
    enable_fec=false,
  ).unwrap()
  assert_eq(frame.downlink_format, 20)
  match frame.payload {
    CommBAltitude(comm_b=Bds17(supported_bds~), ..) => {
      assert_true(supported_bds.contains("0,5"))
      assert_true(supported_bds.contains("2,0"))
      assert_true(supported_bds.contains("4,0"))
      assert_true(supported_bds.contains("5,0"))
      assert_true(supported_bds.contains("6,0"))
      assert_false(supported_bds.contains("0,A"))
    }
    _ => fail("expected CommBAltitude with Bds17")
  }
}
