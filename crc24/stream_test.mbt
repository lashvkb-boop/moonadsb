///|
test "beast stream encoder and byte-by-byte chunked decoding with 0x1A escape" {
  let f1 = @crc24.hex_to_bytes("8D4840D6202CC371C32CE0576098").unwrap()
  let f2 = [
    0x8D, 0x1A, 0x1A, 0x40, 0x20, 0x2C, 0xC3, 0x71, 0xC3, 0x2C, 0xE0, 0x57, 0x60,
    0x1A,
  ]
  let f3_short = [0x5D, 0x48, 0x40, 0x1A, 0x12, 0x34, 0x56]

  let ts1 : Int64 = 14887074432L
  let p1 = @crc24.encode_beast_frame(f1, timestamp_us=ts1, signal_level=0x1A).unwrap()
  let p2 = @crc24.encode_beast_frame(f2, timestamp_us=2500L, signal_level=0xB4).unwrap()
  let p3 = @crc24.encode_beast_frame(
    f3_short,
    timestamp_us=5000L,
    signal_level=0x90,
  ).unwrap()

  let wire : Array[Int32] = [0xDE, 0xAD, 0xBE, 0xEF]
  wire.push(0x1A)
  wire.push(0x31)
  for _k = 0; _k < 9; _k = _k + 1 {
    wire.push(0x05)
  }
  for b in p1 {
    wire.push(b)
  }
  for b in p2 {
    wire.push(b)
  }
  for b in p3 {
    wire.push(b)
  }

  let dec = @crc24.BeastStreamDecoder::new()
  let collected : Array[@crc24.RawFrame] = []
  for b in wire {
    let out = dec.push_chunk([b])
    for f in out {
      collected.push(f)
    }
  }
  assert_eq(collected.length(), 3)
  assert_eq(dec.frames_decoded(), 3)
  assert_eq(dec.mode_ac_skipped(), 1)
  assert_eq(dec.dropped_bytes(), 4)
  assert_eq(collected[0].bytes, f1)
  assert_eq(collected[0].signal_level, Some(0x1A))
  assert_eq(collected[0].timestamp_us, Some(ts1))
  assert_eq(collected[1].bytes, f2)
  assert_eq(collected[1].signal_level, Some(0xB4))
  assert_eq(collected[2].bytes, f3_short)
  assert_eq(collected[2].bytes.length(), 7)
}

///|
test "beast stream resyncs cleanly after truncated frame" {
  let valid = @crc24.hex_to_bytes("8D4840D6202CC371C32CE0576098").unwrap()
  let good_pkt = @crc24.encode_beast_frame(
    valid,
    timestamp_us=100L,
    signal_level=0x77,
  ).unwrap()
  let wire : Array[Int32] = [0x1A, 0x33, 0x00, 0x01, 0x02, 0x03]
  for b in good_pkt {
    wire.push(b)
  }
  let dec = @crc24.BeastStreamDecoder::new()
  let out = dec.push_chunk(wire)
  assert_eq(out.length(), 1)
  assert_eq(out[0].bytes, valid)
  assert_true(dec.dropped_bytes() >= 5)
}

///|
test "avr incremental stream handles split lines comments and mlat" {
  let dec = @crc24.AvrStreamDecoder::new()
  let r1 = dec.push_chunk("# capture header\n*8D4840D6202CC37")
  assert_eq(r1.length(), 0)
  let r2 = dec.push_chunk(
    "1C32CE0576098;\r\n@0000000000788D40621D58C382D690C8AC2863A7;*8D40621D58C386435CC412692AD6;",
  )
  assert_eq(r2.length(), 3)
  assert_eq(@crc24.bytes_to_hex(r2[0].bytes), "8D4840D6202CC371C32CE0576098")
  assert_eq(r2[1].timestamp_us, Some(10L))
  assert_eq(@crc24.bytes_to_hex(r2[2].bytes), "8D40621D58C386435CC412692AD6")
  let r3 = dec.push_chunk("8D485020994409940838175B284F")
  assert_eq(r3.length(), 0)
  let r4 = dec.flush()
  assert_eq(r4.length(), 1)
  assert_eq(dec.frames_decoded(), 4)
}

///|
test "avr stream ignores semicolons inside comment lines across chunks" {
  let dec = @crc24.AvrStreamDecoder::new()
  let r1 = dec.push_chunk("  # example frame; *8D4840D6202CC371C32CE0576098;")
  assert_eq(r1.length(), 0)
  let r2 = dec.push_chunk(
    " trailing note;\n*8D4840D6202CC371C32CE0576098;\n# eof comment;",
  )
  assert_eq(r2.length(), 1)
  assert_eq(@crc24.bytes_to_hex(r2[0].bytes), "8D4840D6202CC371C32CE0576098")
  let r3 = dec.flush()
  assert_eq(r3.length(), 0)
  assert_eq(dec.frames_decoded(), 1)
  assert_eq(dec.ignored_lines(), 2)
}
