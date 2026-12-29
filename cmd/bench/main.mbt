///|
fn main {
  let vectors = [
    "8D4840D6202CC371C32CE0576098", "8D40621D58C382D690C8AC2863A7", "8D40621D58C386435CC412692AD6",
    "8D485020994409940838175B284F", "8DA05F219B06B6AF189400CBC33F",
  ]
  let raw_frames : Array[Array[Int32]] = []
  for v in vectors {
    raw_frames.push(@crc24.hex_to_bytes(v).unwrap())
  }

  let iters = 20000
  let mut decoded_ok = 0
  for i = 0; i < iters; i = i + 1 {
    let f = raw_frames[i % raw_frames.length()]
    if @decoder.decode_bytes(f, enable_fec=false) is Ok(_) {
      decoded_ok += 1
    }
  }

  let mut cpr_ok = 0
  for _i = 0; _i < 10000; _i = _i + 1 {
    if @cpr.decode_global_airborne(93000, 51372, 74158, 50194, true) is Some(_) {
      cpr_ok += 1
    }
  }

  let mut fec_ok = 0
  let corrupted = @crc24.flip_bit(raw_frames[0], 42)
  for _i = 0; _i < 500; _i = _i + 1 {
    if @crc24.crc24_fix_single_bit(corrupted).valid {
      fec_ok += 1
    }
  }

  // Full tracker pipeline workload
  let tr = @tracker.AirspaceTracker::new(
    receiver_pos=Some({ lat: 22.6393, lon: 113.8107, }),
  )
  let fleet = @encoder.default_prd_fleet()
  for step = 0; step < 20; step = step + 1 {
    let dt = step.to_double() * 2.0
    for ac in fleet {
      let burst = @encoder.emit_aircraft_burst_hex(ac, dt)
      for h in burst {
        let _ = tr.ingest_hex(h, (step * 2000).to_int64())
      }
    }
  }

  // 2.0 MSPS cu8 RF I/Q physical-layer demodulation workload (500,000 complex samples = 1 MB raw RF)
  let rf_burst = @demod.concat_bytes([
    @demod.modulate_frame_cu8(
      raw_frames[0],
      snr_db=20.0,
      noise_seed=5101L,
      pre_pad_samples=2000,
      post_pad_samples=2760,
    ),
    @demod.modulate_frame_cu8(
      raw_frames[1],
      snr_db=18.0,
      noise_seed=5102L,
      pre_pad_samples=2000,
      post_pad_samples=2760,
      burst_corrupt_bits=[27, 84],
    ),
  ])
  let mut rf_frames_ok = 0
  let mut rf_samples_total : Int64 = 0L
  for _r = 0; _r < 50; _r = _r + 1 {
    let (rf_out, rf_st) = @demod.demodulate_cu8(rf_burst)
    rf_frames_ok += rf_out.length()
    rf_samples_total += rf_st.samples_processed
  }

  println("MoonADSB Benchmark Workload Complete:")
  println("  - Mode-S DF17 decode_bytes: \{decoded_ok} frames OK")
  println("  - Global Airborne CPR solves: \{cpr_ok} fixes OK")
  println("  - CRC-24 1-bit FEC repairs: \{fec_ok} frames OK")
  println(
    "  - RF I/Q 2.0 MSPS cu8 demod + Soft FEC: \{rf_samples_total} complex samples, \{rf_frames_ok} frames OK",
  )
  println(
    "  - Full AirspaceTracker pipeline: \{tr.stats.total_frames} frames, \{tr.stats.cpr_global_fixes} CPR fixes, \{tr.detect_conflicts().length()} conflicts",
  )
}
