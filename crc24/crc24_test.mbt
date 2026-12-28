///|
test "hex round-trip and AVR framing" {
  let raw = "*8D4840D6202CC371C32CE0576098;"
  let frame = @crc24.parse_avr_line(raw).unwrap()
  assert_eq(frame.bytes.length(), 14)
  assert_eq(@crc24.bytes_to_hex(frame.bytes), "8D4840D6202CC371C32CE0576098")
  assert_eq(frame.timestamp_us, None)
}

///|
test "MLAT timestamped AVR parsing" {
  // 12,000,000 ticks at 12MHz = 1,000,000 us = 1s -> 0x000000B71B00
  let line = "@000000B71B008D4840D6202CC371C32CE0576098;"
  let frame = @crc24.parse_avr_line(line).unwrap()
  assert_eq(frame.timestamp_us, Some(1000000L))
  assert_eq(@crc24.bytes_to_hex(frame.bytes), "8D4840D6202CC371C32CE0576098")
}

///|
test "ICAO CRC-24 verifies real DF17 reference vectors" {
  let vectors = [
    "8D4840D6202CC371C32CE0576098", // KLM1023 ID
     "8D40621D58C382D690C8AC2863A7", // Airborne Pos Even
     "8D40621D58C386435CC412692AD6", // Airborne Pos Odd
     "8D485020994409940838175B284F", // Ground Velocity
     "8DA05F219B06B6AF189400CBC33F", // Airspeed Velocity
  ]
  for v in vectors {
    let bytes = @crc24.hex_to_bytes(v).unwrap()
    assert_eq(@crc24.crc24_syndrome(bytes), 0)
    assert_true(@crc24.crc24_check(bytes))
  }
}

///|
test "CRC-24 AP recovery for short DF4 altitude reply" {
  let payload = [0x20, 0x00, 0x15, 0xB2, 0x00, 0x00, 0x00]
  let stamped = @crc24.crc24_stamp(payload)
  assert_eq(@crc24.crc24_syndrome(stamped), 0)
  // XOR ICAO 0x780A12 into parity (AP field)
  stamped[4] = stamped[4] ^ 0x78
  stamped[5] = stamped[5] ^ 0x0A
  stamped[6] = stamped[6] ^ 0x12
  assert_eq(@crc24.crc24_syndrome(stamped), 0x780A12)
}

///|
test "1-bit FEC recovers every single-bit flip across all 112 bit positions" {
  let orig = @crc24.hex_to_bytes("8D4840D6202CC371C32CE0576098").unwrap()
  for bit = 0; bit < 112; bit = bit + 1 {
    let corrupted = @crc24.flip_bit(orig, bit)
    assert_false(@crc24.crc24_check(corrupted))
    let res = @crc24.crc24_fix_single_bit(corrupted)
    assert_true(res.valid)
    assert_eq(res.corrected_bit, Some(bit))
    assert_eq(res.bytes, orig)
  }
}

///|
test "Beast binary stream parser handles 0x1A escaping" {
  let payload = @crc24.hex_to_bytes("8D4840D6202CC371C32CE0576098").unwrap()
  let stream : Array[Int32] = [
    0x1A, 0x33, // Esc + '3' (14-byte Mode-S long)
     0x00, 0x00, 0x00, 0x1A, 0x1A, 0x00, 0x0C, // 6-byte ts (0x1A escaped)
     0xA5, // signal level
  ]
  for b in payload {
    stream.push(b)
    if b == 0x1A {
      stream.push(0x1A)
    }
  }
  let frames = @crc24.parse_beast_stream(stream)
  assert_eq(frames.length(), 1)
  assert_eq(frames[0].bytes, payload)
  assert_eq(frames[0].signal_level, Some(0xA5))
}

///|
test "1-bit FEC recovers every single-bit flip across all 56-bit short frame positions" {
  let orig = @crc24.hex_to_bytes("5D4CA2D468FE2F").unwrap()
  assert_eq(@crc24.crc24_syndrome(orig), 0)
  for bit = 0; bit < 56; bit = bit + 1 {
    let corrupted = @crc24.flip_bit(orig, bit)
    let res = @crc24.crc24_fix_single_bit(corrupted)
    assert_true(res.valid)
    assert_eq(res.corrected_bit, Some(bit))
    assert_eq(res.bytes, orig)
  }
}

///|
test "parse_beast_stream skips Mode-A/C packet containing escaped 0x1A before 0x32" {
  let payload = @crc24.hex_to_bytes("8D4840D6202CC371C32CE0576098").unwrap()
  // Mode-A/C (0x31) whose 6th timestamp byte is 0x1A (escaped 0x1A 0x1A) followed by signal=0x32
  let stream : Array[Int32] = [
    0x1A, 0x31, 0x00, 0x00, 0x00, 0x00, 0x00, 0x1A, 0x1A, 0x32, 0x12, 0x34,
  ]
  let pkt = @crc24.encode_beast_frame(
    payload,
    timestamp_us=42L,
    signal_level=0x88,
  ).unwrap()
  for b in pkt {
    stream.push(b)
  }
  let frames = @crc24.parse_beast_stream(stream)
  assert_eq(frames.length(), 1)
  assert_eq(frames[0].bytes, payload)
  assert_eq(frames[0].timestamp_us, Some(42L))
  assert_eq(frames[0].signal_level, Some(0x88))
}
