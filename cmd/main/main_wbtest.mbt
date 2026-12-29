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
  assert_true(out_help.contains("moonadsb rf"))

  let (c_rf, out_rf) = run_cli(["rf", "--snr", "20", "--errors", "3"])
  assert_eq(c_rf, 0)
  assert_true(out_rf.contains("\"total_full\":3"))
  assert_true(out_rf.contains("\"soft_3bit\":1"))
  assert_true(out_rf.contains("\"gain_over_hard\":1"))

  let (c_bad, _) = run_cli(["nonexistent"])
  assert_eq(c_bad, 1)
}
