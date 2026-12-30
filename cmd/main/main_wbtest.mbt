///|
test "extract_user_args strips executable prefix on native and node" {
  assert_eq(
    extract_user_args([
      "node", "main.js", "decode", "8D4840D6202CC371C32CE0576098",
    ]),
    ["decode", "8D4840D6202CC371C32CE0576098"],
  )
  assert_eq(extract_user_args(["moonadsb.exe", "country", "780A12"]), [
    "country", "780A12",
  ])
  assert_eq(extract_user_args(["moonadsb"]), [])
  assert_eq(extract_user_args([]), [])
}

///|
test "cli decode handles DF17, 1-bit FEC toggle, and explicit Comm-B BDS" {
  let (c1, out1) = run_cli(["decode", "8D4840D6202CC371C32CE0576098"])
  assert_eq(c1, 0)
  assert_true(out1.contains("\"KLM1023\""))
  assert_true(out1.contains("\"Netherlands\""))

  // Flip bit 61 via corrupt subcommand, then verify FEC recovery vs --no-fec rejection
  let (cc, bad_hex) = run_cli(["corrupt", "8D4840D6202CC371C32CE0576098", "61"])
  assert_eq(cc, 0)
  let (c_fix, out_fix) = run_cli(["decode", bad_hex])
  assert_eq(c_fix, 0)
  assert_true(out_fix.contains("\"fec_corrected_bit\":61"))
  let (c_nofec, out_nofec) = run_cli(["decode", bad_hex, "--no-fec"])
  assert_eq(c_nofec, 1)
  assert_true(out_nofec.contains("\"InvalidCrc\""))

  // Explicit Comm-B BDS 4,4 and BDS 1,0
  let (c44, out44) = run_cli([
    "decode", "A0001692185BD5CF400000DFC696", "--bds", "4,4",
  ])
  assert_eq(c44, 0)
  assert_true(out44.contains("\"bds\":\"4,4\""))
  assert_true(out44.contains("\"wind_speed_kt\":22"))

  let (c10, out10) = run_cli(["decode", "A800178D10010080F50000D5893C"])
  assert_eq(c10, 0)
  assert_true(out10.contains("\"bds\":\"1,0\""))
}

///|
test "cli cpr, country, sim exports, and error exit codes" {
  let (ccpr, out_cpr) = run_cli([
    "cpr", "8D40621D58C382D690C8AC2863A7", "8D40621D58C386435CC412692AD6",
  ])
  assert_eq(ccpr, 0)
  assert_true(out_cpr.contains("\"ok\":true"))
  assert_true(out_cpr.contains("52.2572"))

  let (c_cn, out_cn) = run_cli(["country", "780A12"])
  assert_eq(c_cn, 0)
  assert_eq(out_cn, "China")

  let (c_gj, out_gj) = run_cli(["sim", "--steps", "3", "--format", "geojson"])
  assert_eq(c_gj, 0)
  assert_true(out_gj.contains("\"FeatureCollection\""))

  let (c_kml, out_kml) = run_cli(["sim", "--steps", "3", "--format", "kml"])
  assert_eq(c_kml, 0)
  assert_true(out_kml.contains("<kml"))

  let (c_help, out_help) = run_cli(["--help"])
  assert_eq(c_help, 0)
  assert_true(out_help.contains("moonadsb decode"))
  assert_true(out_help.contains("moonadsb replay"))
  assert_true(out_help.contains("moonadsb rf"))

  let (c_ver, out_ver) = run_cli(["--version"])
  assert_eq(c_ver, 0)
  assert_eq(out_ver, "moonadsb 0.3.0")

  let (c_rf, out_rf) = run_cli(["rf", "--snr", "20", "--errors", "3"])
  assert_eq(c_rf, 0)
  assert_true(out_rf.contains("\"total_full\":3"))
  assert_true(out_rf.contains("\"soft_3bit\":1"))
  assert_true(out_rf.contains("\"gain_over_hard\":1"))

  let (c_bad, _) = run_cli(["nonexistent"])
  assert_eq(c_bad, 1)
}

///|
test "replay_capture_bytes auto-detects cu8, beast, and text across all targets" {
  // 1. cu8 RF replay at 2.4 MSPS
  let raw_klm = @crc24.hex_to_bytes("8D4840D6202CC371C32CE0576098").unwrap()
  let iq = @demod.modulate_frame_cu8(
    raw_klm,
    snr_db=22.0,
    sample_rate_hz=2400000,
    noise_seed=3101L,
  )
  let (c_cu8, out_cu8) = replay_capture_bytes(
    "capture.cu8",
    iq,
    "auto",
    2400000,
    None,
    "summary",
  )
  assert_eq(c_cu8, 0)
  assert_true(out_cu8.contains("2.4 MSPS"))
  assert_true(out_cu8.contains("KLM1023"))

  // 2. Binary Mode-S Beast replay -> JSON
  let pkt = @crc24.encode_beast_frame(
    raw_klm,
    timestamp_us=250000L,
    signal_level=0xB0,
  ).unwrap()
  let beast_buf : FixedArray[Byte] = FixedArray::make(pkt.length(), b'\x00')
  for i = 0; i < pkt.length(); i = i + 1 {
    beast_buf[i] = (pkt[i] & 0xFF).to_byte()
  }
  let (c_beast, out_beast) = replay_capture_bytes(
    "feed.bin_unknown",
    Bytes::from_array(beast_buf),
    "auto",
    2000000,
    None,
    "json",
  )
  assert_eq(c_beast, 0)
  assert_true(out_beast.contains("\"callsign\":\"KLM1023\""))

  // 3. Mixed AVR text replay -> KML
  let avr_text = "*8D40621D58C382D690C8AC2863A7;\n*8D40621D58C386435CC412692AD6;\n"
  let (c_avr, out_avr) = replay_capture_bytes(
    "sample.avr",
    @utf8.encode(avr_text[:]),
    "auto",
    2000000,
    None,
    "kml",
  )
  assert_eq(c_avr, 0)
  assert_true(out_avr.contains("<kml"))
  assert_true(out_avr.contains("40621D"))
}

///|
#cfg(any(target="js", target="native"))
test "cli replay and rf --file read real sample captures on js and native" {
  let (c_avr, out_avr) = run_cli(["replay", "examples/sample_capture.avr"])
  assert_eq(c_avr, 0)
  assert_true(out_avr.contains("KLM1023"))
  assert_true(out_avr.contains("fec=1"))

  let (c_sbs, out_sbs) = run_cli(["replay", "examples/sample_sbs1.csv"])
  assert_eq(c_sbs, 0)
  assert_true(out_sbs.contains("CSN301"))
  assert_true(out_sbs.contains("CCA981"))

  // Real RTL-SDR 1090MHz excerpt (present in git checkout; excluded from mooncakes tarball via .moonignore)
  match read_file_bytes("examples/real_modes1_excerpt.cu8") {
    Ok(_) => {
      let (c_rf, out_rf) = run_cli([
        "replay", "examples/real_modes1_excerpt.cu8",
      ])
      assert_eq(c_rf, 0)
      assert_true(out_rf.contains("AMC421"))
      assert_true(out_rf.contains("Malta"))
      assert_true(out_rf.contains("soft_3bit=2"))

      let (c_insp, out_insp) = run_cli([
        "rf", "--file", "examples/real_modes1_excerpt.cu8",
      ])
      assert_eq(c_insp, 0)
      assert_true(out_insp.contains("\"total_full\":12"))
    }
    Err(_) => ()
  }

  let (c_miss, out_miss) = run_cli(["replay", "examples/does_not_exist.cu8"])
  assert_eq(c_miss, 1)
  assert_true(out_miss.contains("cannot open file"))
}
