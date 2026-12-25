///|
/// Helper: build a 14-byte DF20 Comm-B frame from a 7-byte MB payload and an ICAO24 address
/// with valid AP = CRC24 ^ ICAO24 parity.
fn build_df20_frame(
  icao24 : Int32,
  alt_ac13 : Int32,
  mb : Array[Int32],
) -> Array[Int32] {
  let bytes : Array[Int32] = Array::make(14, 0)
  bytes[0] = (20 << 3) | 0 // DF=20, FS=0
  bytes[1] = 0
  bytes[2] = (alt_ac13 >> 8) & 0x1F
  bytes[3] = alt_ac13 & 0xFF
  for i = 0; i < 7; i = i + 1 {
    bytes[4 + i] = mb[i] & 0xFF
  }
  let stamped = @crc24.crc24_stamp(bytes)
  // XOR ICAO24 into parity bytes (AP field)
  stamped[11] = stamped[11] ^ ((icao24 >> 16) & 0xFF)
  stamped[12] = stamped[12] ^ ((icao24 >> 8) & 0xFF)
  stamped[13] = stamped[13] ^ (icao24 & 0xFF)
  stamped
}

///|
/// Helper: set a 1-based bit (1..56) inside a 7-byte MB array.
fn set_mb_bits(
  mb : Array[Int32],
  start_1based : Int32,
  width : Int32,
  value : Int32,
) -> Unit {
  for i = 0; i < width; i = i + 1 {
    let shift = width - 1 - i
    let bit = (value >> shift) & 1
    let pos = start_1based - 1 + i
    let byte_idx = pos >> 3
    let bit_in_byte = 7 - (pos & 7)
    if bit == 1 {
      mb[byte_idx] = mb[byte_idx] | (1 << bit_in_byte)
    }
  }
}

///|
test "decode real-world Comm-B BDS 4,0 frame (MCP 38,000 ft, QNH 1021.0 hPa)" {
  // Real BDS 4,0 MB bytes: CA 38 00 31 44 00 00 -> MCP=2375*16=38000 ft, QNH=800+2210*0.1=1021.0 hPa
  let mb = [0xCA, 0x38, 0x00, 0x31, 0x44, 0x00, 0x00]
  // AC13 for 38,000 ft: n=1560 (0x618), Q=1 -> alt12=0xC38 -> insert M=0 at bit 6 -> ac13=0x1838
  let frame = build_df20_frame(0x780A12, 0x1838, mb)
  let decoded = @decoder.decode_bytes(frame).unwrap()
  assert_eq(decoded.downlink_format, 20)
  assert_eq(decoded.icao24_hex, "780A12")
  assert_eq(decoded.country, "China")
  match decoded.payload {
    CommBAltitude(
      altitude_ft=Some(38000),
      comm_b=Bds40(
        mcp_alt_ft=Some(38000),
        fms_alt_ft=None,
        qnh_hpa=Some(qnh),
        vnav=false,
        alt_hold=false,
        approach=false,
        target_alt_source=None,
      ),
      ..
    ) => assert_true((qnh - 1021.0).abs() < 0.01)
    _ => fail("expected BDS 4,0 payload")
  }
}

///|
test "decode BDS 4,0 with FMS altitude, modes, and target altitude source" {
  let mb = Array::make(7, 0)
  set_mb_bits(mb, 1, 1, 1) // mcp_status = 1
  set_mb_bits(mb, 2, 12, 1500) // 24000 ft
  set_mb_bits(mb, 14, 1, 1) // fms_status = 1
  set_mb_bits(mb, 15, 12, 1000) // 16000 ft
  set_mb_bits(mb, 27, 1, 1) // baro_status = 1
  set_mb_bits(mb, 28, 12, 2132) // 1013.2 hPa
  set_mb_bits(mb, 48, 1, 1) // mode_status = 1
  set_mb_bits(mb, 49, 1, 1) // vnav
  set_mb_bits(mb, 50, 1, 1) // alt_hold
  set_mb_bits(mb, 54, 1, 1) // target_alt_source_status = 1
  set_mb_bits(mb, 55, 2, 2) // FcuMcpSelected
  let frame = build_df20_frame(0x4840D6, 0x1838, mb)
  match @decoder.decode_bds40(frame) {
    Some(
      Bds40(
        mcp_alt_ft=Some(24000),
        fms_alt_ft=Some(16000),
        qnh_hpa=Some(qnh),
        vnav=true,
        alt_hold=true,
        approach=false,
        target_alt_source=Some(FcuMcpSelected),
      ),
    ) => assert_true((qnh - 1013.2).abs() < 0.05)
    _ => fail("BDS 4,0 full decode mismatch")
  }
}

///|
test "BDS 4,0 rejects non-zero reserved bits and invalid status/payload mismatch" {
  let mb = [0xCA, 0x38, 0x00, 0x31, 0x44, 0x00, 0x00]
  // Set reserved bit 42 to 1 -> must reject!
  set_mb_bits(mb, 42, 1, 1)
  let frame = build_df20_frame(0x780A12, 0x1838, mb)
  assert_eq(@decoder.decode_bds40(frame), None)

  // Set fms_status=0 while fms_raw != 0 -> must reject!
  let mb2 = [0xCA, 0x38, 0x10, 0x31, 0x44, 0x00, 0x00]
  let frame2 = build_df20_frame(0x780A12, 0x1838, mb2)
  assert_eq(@decoder.decode_bds40(frame2), None)
}

///|
test "decode Comm-B BDS 5,0 negative roll, west track, ground speed, turn rate, TAS" {
  let mb = Array::make(7, 0)
  // Roll: -10.0195 deg => two's complement 10-bit = -57 => sign=1, mag=512-57=455
  set_mb_bits(mb, 1, 1, 1)
  set_mb_bits(mb, 2, 1, 1)
  set_mb_bits(mb, 3, 9, 455)
  // True track: 270.0 deg => sign=1 (180+), raw=512 (512 * 90/512 = 90)
  set_mb_bits(mb, 12, 1, 1)
  set_mb_bits(mb, 13, 1, 1)
  set_mb_bits(mb, 14, 10, 512)
  // Ground speed: 440 kt => raw=220
  set_mb_bits(mb, 24, 1, 1)
  set_mb_bits(mb, 25, 10, 220)
  // Track angle rate: -1.5 deg/s => -48 * (8/256) => sign=1, mag=512-48=464
  set_mb_bits(mb, 35, 1, 1)
  set_mb_bits(mb, 36, 1, 1)
  set_mb_bits(mb, 37, 9, 464)
  // TAS: 460 kt => raw=230
  set_mb_bits(mb, 46, 1, 1)
  set_mb_bits(mb, 47, 10, 230)

  let frame = build_df20_frame(0x780B44, 0x1838, mb)
  match @decoder.decode_bds50(frame) {
    Some(
      Bds50(
        roll_deg=Some(roll),
        true_track_deg=Some(trk),
        ground_speed_kt=Some(gs),
        track_angle_rate_dps=Some(tar),
        true_airspeed_kt=Some(tas),
      ),
    ) => {
      assert_true((roll - -10.0195).abs() < 0.01)
      assert_true((trk - 270.0).abs() < 0.01)
      assert_true((gs - 440.0).abs() < 0.01)
      assert_true((tar - -1.5).abs() < 0.01)
      assert_true((tas - 460.0).abs() < 0.01)
    }
    _ => fail("BDS 5,0 decode mismatch")
  }
  // Heuristic inference on DF20 frame should also identify BDS 5,0
  let decoded = @decoder.decode_bytes(frame).unwrap()
  match decoded.payload {
    CommBAltitude(comm_b=Bds50(ground_speed_kt=Some(gs), ..), ..) =>
      assert_true((gs - 440.0).abs() < 0.01)
    _ => fail("expected infer_commb to pick BDS 5,0")
  }
}

///|
test "decode Comm-B BDS 6,0 magnetic heading, IAS, Mach, and signed vertical rates" {
  let mb = Array::make(7, 0)
  // Magnetic heading: 90.0 deg => sign=0, raw=512
  set_mb_bits(mb, 1, 1, 1)
  set_mb_bits(mb, 2, 1, 0)
  set_mb_bits(mb, 3, 10, 512)
  // IAS: 280 kt
  set_mb_bits(mb, 13, 1, 1)
  set_mb_bits(mb, 14, 10, 280)
  // Mach: 0.780 => raw=195 (195 * 0.004 = 0.780)
  set_mb_bits(mb, 24, 1, 1)
  set_mb_bits(mb, 25, 10, 195)
  // Barometric VR: -1600 fpm => -50 * 32 => sign=1, mag=512-50=462
  set_mb_bits(mb, 35, 1, 1)
  set_mb_bits(mb, 36, 1, 1)
  set_mb_bits(mb, 37, 9, 462)
  // Inertial VR: +640 fpm => +20 * 32 => sign=0, mag=20
  set_mb_bits(mb, 46, 1, 1)
  set_mb_bits(mb, 47, 1, 0)
  set_mb_bits(mb, 48, 9, 20)

  let frame = build_df20_frame(0x40621D, 0x1838, mb)
  match @decoder.decode_commb_with_bds(frame, "6,0") {
    Some(
      Bds60(
        mag_heading_deg=Some(hdg),
        ias_kt=Some(280),
        mach=Some(m),
        baro_vr_fpm=Some(-1600),
        inertial_vr_fpm=Some(640),
      ),
    ) => {
      assert_true((hdg - 90.0).abs() < 0.01)
      assert_true((m - 0.78).abs() < 0.001)
    }
    _ => fail("BDS 6,0 decode mismatch")
  }
  // Heuristic inference should classify as BDS 6,0
  let decoded = @decoder.decode_bytes(frame).unwrap()
  match decoded.payload {
    CommBAltitude(comm_b=Bds60(ias_kt=Some(280), ..), ..) => ()
    _ => fail("expected infer_commb to pick BDS 6,0")
  }
}

///|
test "empty Comm-B MB payload yields UnknownCommB cleanly" {
  let mb = Array::make(7, 0)
  let frame = build_df20_frame(0x780111, 0x1838, mb)
  let decoded = @decoder.decode_bytes(frame).unwrap()
  match decoded.payload {
    CommBAltitude(comm_b=UnknownCommB, ..) => ()
    _ => fail("expected UnknownCommB for zero MB")
  }
}

///|
test "infer_commb_with_state disambiguates overlapping BDS 5,0 and BDS 6,0 payloads" {
  // Construct a real BDS 5,0 report (roll=+2 deg, track=225 deg, GS=380 kt, TAR=0, TAS=360 kt)
  // whose bits also decode as a plausible BDS 6,0 (hdg=4.0 deg, IAS=256 kt, Mach=0.76, IVR=+5760 fpm).
  let mb = Array::make(7, 0)
  set_mb_bits(mb, 1, 1, 1)
  set_mb_bits(mb, 2, 1, 0)
  set_mb_bits(mb, 3, 9, 11) // ~+1.93 deg roll
  set_mb_bits(mb, 12, 1, 1)
  set_mb_bits(mb, 13, 1, 1)
  set_mb_bits(mb, 14, 10, 256) // 225.0 deg true track
  set_mb_bits(mb, 24, 1, 1)
  set_mb_bits(mb, 25, 10, 190) // 380 kt GS
  set_mb_bits(mb, 35, 1, 1)
  set_mb_bits(mb, 36, 1, 0)
  set_mb_bits(mb, 37, 9, 0) // 0 deg/s TAR
  set_mb_bits(mb, 46, 1, 1)
  set_mb_bits(mb, 47, 10, 180) // 360 kt TAS
  let frame = build_df20_frame(0x780B44, 0x1838, mb)

  // Stateless inference prefers BDS 6,0 due to cruise IAS/Mach tie-break
  match @decoder.infer_commb(frame) {
    Bds60(ias_kt=Some(256), ..) => ()
    _ => fail("expected stateless tie-break to pick BDS 6,0")
  }

  // With SW-bound aircraft state (225 deg, 380 kt, level flight), contextual scoring picks BDS 5,0
  match
    @decoder.infer_commb_with_state(
      frame,
      known_speed_kt=Some(380.0),
      known_heading_deg=Some(225.0),
      known_vr_fpm=Some(0),
    ) {
    Bds50(true_track_deg=Some(trk), ground_speed_kt=Some(gs), ..) => {
      assert_true((trk - 225.0).abs() < 0.2)
      assert_true((gs - 380.0).abs() < 0.1)
    }
    _ => fail("expected contextual disambiguation to pick BDS 5,0")
  }

  // With N-bound climbing state matching BDS 6,0, contextual scoring picks BDS 6,0
  match
    @decoder.infer_commb_with_state(
      frame,
      known_heading_deg=Some(5.0),
      known_vr_fpm=Some(5600),
    ) {
    Bds60(ias_kt=Some(256), ..) => ()
    _ => fail("expected contextual disambiguation to pick BDS 6,0")
  }
}
