///|
fn hex_to_raw_bytes(hex : String) -> Bytes {
  let arr = @crc24.hex_to_bytes(hex).unwrap()
  let out : FixedArray[Byte] = FixedArray::make(arr.length(), b'\x00')
  for i = 0; i < arr.length(); i = i + 1 {
    out[i] = (arr[i] & 0xFF).to_byte()
  }
  Bytes::from_array(out)
}

// Four unmodified 248-sample (496-byte) real over-the-air 2.0 MSPS RTL-SDR cu8 bursts
// captured from Air Malta flight AMC421 (ICAO24 4D2023) over Sicily, Italy
// (from antirez/dump1090 testfiles/modes1.bin, BSD-3-Clause license):

///|
let real_rf_ident_amc421_hex : String = "8080807F807F807E6192778B6AA082807E827C7E858E919F88869E987F7F80818081827D7D8389799B607D818472865C7D72755A7B775B536169727B59747080598473855C98817E79866DB57EAA7E7C848D93A28586AEA0A28C8B7FAA7E7F80897CAD5D995F7E84857281577F776C4C655C828272775D71727F5A8172875D8F758B679D7B8D74A5818D88A58389A0AEA49A7C7E8E85A7848C7BA473887BA957935F8373855481827C726B5D7A77545D576F847F717E5A8674886095778A6C9F7D8D7AA5838D8BA2898B979D8B87A28D8E7FA57F8C7BA36D8779A35591588084817078577B775E536365757A57718080767F4B915C9A837C778B70A27F8D81A6868C91A28687ADA1A18F8D82A6828D7BA37089769E5F7F7F8477854777548083777464637A7A4A6E587B7480558C7F7E748869A07C8774B482AC7F7D8288A2AD9F978A83A8897D7F8D7DA2738A759A63837A914A83577E7372557F8175746169727C5B7972825A86738662977A8567B078AC807D828C8DA4898A9B988C85A48C8D7EA67B8D799F6C887394608273855B7C71765B7572686274795E6E717D5C7F72855D8E7589679C7B8D75A3808F85A5878C95A28686B19EA68C8B80A97C807E887CA759935A7D8481727F59807A6950615E7F817578597477804B8B5693837E76896AA07E897DA77F817D807E817E80"

///|
let real_rf_df_header_bit1_hex : String = "7D7E81807C7D7D7A6F656B765E6985807C7E857B678F638E7591679E827980817D807F807A7C91919D9A767BA0859F889878A47C8C76B854956E87698F577F897D696B406F6185866D7344605B76897D6389608A74894BAE6F937A9773A97F75839497BF939D777A9B8D9E8F8F81C47FA1777785966C986D856892627C68815E736B745D6D726A64687A5D7271803A885E8B87796B966A977D9772A27F8E8DC6879B8D919C9E78789488C08BA27B77829176B555946C886A8E58808C79617B606E716D636B75616C707D387B617F6B8A5A93877A739265C0789A849586A97D758C90B1A9A091777E9482C3789B7991709D6F876D955B7E88826C773E735C85876A6D6669697D5D7370813C8D5E8B87786C9769987E9676A1899584A29091939D8A86BD9FA28775819B779F798D6E9C6C856B915E81717C397D64716C70616B76646A697D5D786D85568989796C9668967D9573A3818E8BC48DA3797897909B968C81C38BA57E79819476B35593637E888463865F776B785B7773504E626986846A7D3E7F5C89857C708A51B16C9E82777D9287C2849D8E8F99A079789289C2909B849678A27A8F6E9E6C886D91617E6D81568189776E584B626A8782637A5D7A72833F945E92867871996BA07E8E7BC585A47B779194909D94859E91967DA67E8C7BBE609C697C83827F7E827E818080"

///|
let real_rf_soft3_pos_hex : String = "7E817F80807F7E80A0A99293A692A38A787D867F7B85AE61946C975B8F5E7D88827C80807B7D86825A5D5C708E83477863805390628F619543CD779573AC80A980738CB1B5CB9D90797BAE94DC8B9E747586B16499699A60A928826980507758848B68533D3D6074898147775F82588A29AD6D9A847667B2779B82AF82A095A9909DA39B9994AC8C9F87AD79A276A46FCA448D627D8B8E4881607151725F6E5F393B69745270557B8B7F4C882EAC6D9B847864A96DDE809888AD93A47675ABA79890AD89A086AC77A376A26DC83D8C6B9151895F7C537457838A69543A415E7588815174238A6193887B589B4ACA7AA1827579AE96DB979C7A799FA2D2AAA2817581B7799F75A3609866975FA1277B60848B724A706369622E476977537455808C7F568D37B770936AA8719C7DAC80A08DA796A47575ADA19E8DA389E0809D717684A969BD378A698C538155828B6A4A71645C61656B56715D795A7F209A6B8C5D9B65A284756DAB7CDC8C9F7D7795A9C7C0968AAD8D9F88AA78A079A3699E62788A954E876179527B5E6A596B6366652952697B507E5E805892609163A26A9A71A87CA8817385ADA8D19A95757AAF99A086A483DF709474A4639969955A8D577E8D7C497560715E423961738C824A745E805B872AA76998847564AF749D80AE82A38AA1B0D197927C7B828280808180"

///|
let real_rf_phase_soft3_hex : String = "817D7D8280808180A283917D9A7598717A82837D7E85855C826B7863736682867E7C80807D80857C5E85678C887A629A7291759C7A977F968CC0868D94998E909A8D94889C819E7B74829E74AE55896A7D89865A7F697D6865437375696A65738783607641886C8B867963997492759371C086957D778FA18B909891928E9D8597839D78977A966E92718E668A6784697E3E766C858669656F7364756579677E3D8C738766916B968579719C79BD86967D788C9CACB18E89998B9D837380A2789377966C91708B6587678269773C79726F64706D6771637587835F7B4192728968946E937497789D7F7385A6869590978F929A8B958A9B80987F957BBA618D6B7B878D5D846A7E637A67766B584B6976868263743F7D6A88867A61957190729975957E9D7F978A99899794939590938AC2909A7A76819A76B4568A748A6685697D627F697665746A6B6E636D898558796C82648C69896C976F9277916FC1818E869E8E9B78769A99938A9588C083957679859F6B90708D668967846A7A3A787172666A688686676F40746E8062876B886A906C97857574A27D94859B88988A92ACAE9688767EA385947E9A7596748F71A848846E855F816678667363868964666C7463786878638767896D8850AC789680767BA3829589998A979493948F9289C28B907D9B7B9972798282807F808181"

///|
test "iq_magnitude LUT preserves 4-quadrant symmetry and full-scale dynamic range" {
  // Center DC offset (127/128, 127/128) -> ~255
  let center = @demod.iq_magnitude(127, 127)
  assert_eq(center, @demod.iq_magnitude(128, 127))
  assert_eq(center, @demod.iq_magnitude(127, 128))
  assert_eq(center, @demod.iq_magnitude(128, 128))
  assert_true(center > 200 && center < 300)

  // Corners (0,0), (255,0), (0,255), (255,255) -> 64912
  let peak = @demod.iq_magnitude(0, 0)
  assert_eq(peak, @demod.iq_magnitude(255, 0))
  assert_eq(peak, @demod.iq_magnitude(0, 255))
  assert_eq(peak, @demod.iq_magnitude(255, 255))
  assert_eq(peak, 64912)
}

///|
test "demodulates real over-the-air RTL-SDR 1090MHz RF bursts (Clean, DF-Header Bit-1, Soft 3-Bit, Phase+Soft3)" {
  // 1. Clean over-the-air DF17 TC 4 -> Air Malta AMC421 (4D2023, Malta)
  let (f1, _) = @demod.demodulate_cu8(
    hex_to_raw_bytes(real_rf_ident_amc421_hex),
  )
  assert_eq(f1.length(), 1)
  assert_eq(f1[0].hex, "8F4D20232004D0F4CB1820000D24")
  assert_eq(f1[0].recovery, @demod.DemodRecovery::Clean)
  assert_eq(f1[0].downlink_format, 17)
  assert_eq(f1[0].icao24, 0x4D2023)
  assert_true(f1[0].snr_db > 18.0)
  let dec1 = @decoder.decode_bytes(f1[0].bytes, enable_fec=false).unwrap()
  assert_eq(dec1.country, "Malta")
  match dec1.payload {
    ExtendedSquitter(message=Identification(callsign="AMC421", ..), ..) => ()
    _ => fail("expected real over-the-air AMC421 identification")
  }

  // 2. Real over-the-air RF DF-header bit-1 flip (DF25 -> DF17) recovered via Hard1Bit FEC
  let (f2, _) = @demod.demodulate_cu8(
    hex_to_raw_bytes(real_rf_df_header_bit1_hex),
  )
  assert_eq(f2.length(), 1)
  assert_eq(f2[0].hex, "8D4D2023586D74410F89455BE921")
  assert_eq(f2[0].recovery, @demod.DemodRecovery::Hard1Bit)
  assert_eq(f2[0].corrected_bits, [1])
  assert_eq(f2[0].downlink_format, 17)

  // 3. Real over-the-air 3-bit burst error: Hard-only FAILS (0), Soft-Decision 3-bit RECOVERS!
  let soft3_iq = hex_to_raw_bytes(real_rf_soft3_pos_hex)
  let (f3_hard, _) = @demod.demodulate_cu8(
    soft3_iq,
    config=@demod.hard_only_config(),
  )
  assert_eq(f3_hard.length(), 0)
  let (f3_soft, _) = @demod.demodulate_cu8(soft3_iq)
  assert_eq(f3_soft.length(), 1)
  assert_eq(f3_soft[0].hex, "8D4D20235875544DE586BC3E9C91")
  assert_eq(f3_soft[0].recovery, @demod.DemodRecovery::Soft3Bit)
  assert_eq(f3_soft[0].corrected_bits, [66, 85, 110])
  assert_eq(f3_soft[0].icao24, 0x4D2023)

  // 4. Real over-the-air Phase-Enhanced + Soft 3-bit recovery (bits 72, 76, 104 -> 22600 ft)
  let ph_iq = hex_to_raw_bytes(real_rf_phase_soft3_hex)
  let (f4_hard, _) = @demod.demodulate_cu8(
    ph_iq,
    config=@demod.hard_only_config(),
  )
  assert_eq(f4_hard.length(), 0)
  let (f4_full, _) = @demod.demodulate_cu8(ph_iq)
  assert_eq(f4_full.length(), 1)
  assert_eq(f4_full[0].hex, "8F4D2023587704502F8646E23843")
  assert_eq(f4_full[0].recovery, @demod.DemodRecovery::Soft3Bit)
  assert_eq(f4_full[0].phase_enhanced, true)
  assert_eq(f4_full[0].corrected_bits, [72, 76, 104])
}

///|
test "IqStreamDemodulator matches one-shot demodulate_cu8 across odd-byte and mid-frame chunk splits" {
  let combined = @demod.concat_bytes([
    hex_to_raw_bytes(real_rf_ident_amc421_hex),
    hex_to_raw_bytes(real_rf_soft3_pos_hex),
    hex_to_raw_bytes(real_rf_df_header_bit1_hex),
    @demod.modulate_frame_cu8(
      @crc24.hex_to_bytes("5D4CA2D468FE2F").unwrap(),
      snr_db=24.0,
      noise_seed=99L,
      pre_pad_samples=20,
      post_pad_samples=10,
    ),
  ])
  let (oneshot, _) = @demod.demodulate_cu8(combined)
  assert_eq(oneshot.length(), 4)

  // Feed the exact same byte stream in awkward odd-sized chunks (101 bytes each -> splits I/Q pairs & preambles!)
  let stream = @demod.IqStreamDemodulator::new()
  let streamed : Array[@demod.DemodFrame] = []
  let total_len = combined.length()
  let mut pos = 0
  while pos < total_len {
    let end = if pos + 101 < total_len { pos + 101 } else { total_len }
    let chunk : FixedArray[Byte] = FixedArray::make(end - pos, b'\x00')
    for i = 0; i < end - pos; i = i + 1 {
      chunk[i] = combined[pos + i]
    }
    for f in stream.push_cu8(Bytes::from_array(chunk)) {
      streamed.push(f)
    }
    pos = end
  }
  for f in stream.flush() {
    streamed.push(f)
  }

  assert_eq(streamed.length(), oneshot.length())
  for i = 0; i < oneshot.length(); i = i + 1 {
    assert_eq(streamed[i].hex, oneshot[i].hex)
    assert_eq(streamed[i].sample_offset, oneshot[i].sample_offset)
    assert_eq(streamed[i].timestamp_us, oneshot[i].timestamp_us)
    assert_eq(streamed[i].recovery, oneshot[i].recovery)
  }
}

///|
test "RF channel modulator tests carrier offset invariance and Soft 2-bit / 3-bit FEC gain over Hard FEC" {
  let klm = @crc24.hex_to_bytes("8D4840D6202CC371C32CE0576098").unwrap()

  // Carrier offset +42 kHz (Doppler + RTL-SDR LO drift) must decode cleanly with zero errors
  let iq_doppler = @demod.modulate_frame_cu8(
    klm,
    snr_db=22.0,
    freq_offset_hz=42000.0,
    noise_seed=777L,
  )
  let (fd, _) = @demod.demodulate_cu8(iq_doppler)
  assert_eq(fd.length(), 1)
  assert_eq(fd[0].hex, "8D4840D6202CC371C32CE0576098")
  assert_eq(fd[0].recovery, @demod.DemodRecovery::Clean)

  // 2-bit weak-pulse burst interference: Hard-only fails, Soft2Bit recovers exact bits [27, 84]
  let iq_2bit = @demod.modulate_frame_cu8(klm, snr_db=22.0, noise_seed=888L, burst_corrupt_bits=[
    27, 84,
  ])
  let (h2, _) = @demod.demodulate_cu8(iq_2bit, config=@demod.hard_only_config())
  assert_eq(h2.length(), 0)
  let (s2, _) = @demod.demodulate_cu8(iq_2bit)
  assert_eq(s2.length(), 1)
  assert_eq(s2[0].hex, "8D4840D6202CC371C32CE0576098")
  assert_eq(s2[0].recovery, @demod.DemodRecovery::Soft2Bit)
  assert_eq(s2[0].corrected_bits, [27, 84])

  // 3-bit weak-pulse burst interference: Hard-only fails, Soft3Bit recovers exact bits [19, 63, 97]
  let iq_3bit = @demod.modulate_frame_cu8(klm, snr_db=22.0, noise_seed=999L, burst_corrupt_bits=[
    19, 63, 97,
  ])
  let (h3, _) = @demod.demodulate_cu8(iq_3bit, config=@demod.hard_only_config())
  assert_eq(h3.length(), 0)
  let (s3, _) = @demod.demodulate_cu8(iq_3bit)
  assert_eq(s3.length(), 1)
  assert_eq(s3[0].hex, "8D4840D6202CC371C32CE0576098")
  assert_eq(s3[0].recovery, @demod.DemodRecovery::Soft3Bit)
  assert_eq(s3[0].corrected_bits, [19, 63, 97])
}

///|
test "active ICAO24 AP whitelist blocks unknown DF20/DF21 until PI frame confirms the aircraft" {
  // Real AMC421 DF20 Comm-B BDS 4,0 frame (ICAO24 = 4D2023)
  let df20 = @crc24.hex_to_bytes("A0200E999D500031E40000C661EC").unwrap()
  let iq_df20_only = @demod.modulate_frame_cu8(
    df20,
    snr_db=24.0,
    noise_seed=301L,
  )
  // Without any prior PI frame from 4D2023, AP frame must be rejected to prevent noise ghosts
  let (unverified, _) = @demod.demodulate_cu8(iq_df20_only)
  assert_eq(unverified.length(), 0)

  // Once a real PI frame from 4D2023 arrives first, the subsequent DF20 Comm-B frame passes!
  let iq_seq = @demod.concat_bytes([
    hex_to_raw_bytes(real_rf_ident_amc421_hex),
    iq_df20_only,
  ])
  let (verified, stats) = @demod.demodulate_cu8(iq_seq)
  assert_eq(verified.length(), 2)
  assert_eq(verified[0].downlink_format, 17)
  assert_eq(verified[1].downlink_format, 20)
  assert_eq(verified[1].icao24, 0x4D2023)
  assert_eq(verified[1].recovery, @demod.DemodRecovery::ApWhitelisted)
  assert_eq(stats.frames_ap_whitelisted, 1)
}

///|
test "pure AWGN RF noise produces zero false-positive frames across 100,000 samples" {
  // Modulate a zero-amplitude signal (pure Gaussian RF noise floor) for 100,000 samples
  let dummy = @crc24.hex_to_bytes("8D4840D6202CC371C32CE0576098").unwrap()
  let pure_noise = @demod.modulate_frame_cu8(
    dummy,
    snr_db=0.0,
    signal_amp=0.0,
    noise_seed=20261229L,
    pre_pad_samples=50000,
    post_pad_samples=49760,
  )
  // Note: signal_amp=0.0 makes sigma=0, so construct explicit Gaussian noise via SNR=-20dB with tiny amp=0.5 -> sigma=4.0 -> wait:
  // Actually inject non-trivial noise floor by modulating with snr_db=-40dB, signal_amp=0.1 -> sigma=7.98 counts!
  let _ = pure_noise
  let real_noise = @demod.modulate_frame_cu8(
    dummy,
    snr_db=-40.0,
    signal_amp=0.1,
    noise_seed=20261229L,
    pre_pad_samples=50000,
    post_pad_samples=49760,
  )
  let (frames, stats) = @demod.demodulate_cu8(real_noise)
  assert_eq(frames.length(), 0)
  assert_eq(stats.total_frames(), 0)
  assert_true(stats.samples_processed == 100000L)
}

///|
test "inspect_rf_cu8_json emits hard-vs-soft comparison, spotlight metadata, and 240-sample waveform" {
  let iq = @demod.concat_bytes([
    hex_to_raw_bytes(real_rf_ident_amc421_hex),
    hex_to_raw_bytes(real_rf_soft3_pos_hex),
  ])
  let json = @demod.inspect_rf_cu8_json(iq)
  assert_true(json.contains("\"total_full\":2"))
  assert_true(json.contains("\"total_hard_only\":1"))
  assert_true(json.contains("\"gain_over_hard\":1"))
  assert_true(json.contains("\"soft_3bit\":1"))
  assert_true(json.contains("\"spotlight_frame\":{"))
  assert_true(json.contains("\"corrected_bits\":[66,85,110]"))
  assert_true(json.contains("\"bit_conf\":["))
}

///|
test "2.4 MSPS cu8 streaming resampler decodes multi-frame bursts and Soft3Bit does not pollute AP whitelist" {
  // 1. Soft3Bit alone must NOT seed the AP whitelist (prevents rare soft false-alarm cascade)
  let dec_guard = @demod.IqStreamDemodulator::new()
  let s3_out = dec_guard.push_cu8(hex_to_raw_bytes(real_rf_soft3_pos_hex))
  assert_eq(s3_out.length(), 1)
  assert_eq(s3_out[0].recovery, @demod.DemodRecovery::Soft3Bit)
  assert_eq(dec_guard.whitelist_size(), 0)

  // Clean PI frame immediately seeds whitelist
  let c_out = dec_guard.push_cu8(hex_to_raw_bytes(real_rf_ident_amc421_hex))
  assert_eq(c_out.length(), 1)
  assert_eq(dec_guard.whitelist_size(), 1)

  // 2. 2.4 MSPS (readsb / dump1090-fa rate) modulation -> chunked 113-byte push_cu8_2400 -> 100% recovery
  let klm = @crc24.hex_to_bytes("8D4840D6202CC371C32CE0576098").unwrap()
  let df11 = @crc24.hex_to_bytes("5D4CA2D468FE2F").unwrap()
  let iq24 = @demod.concat_bytes([
    @demod.modulate_frame_cu8(
      klm,
      snr_db=26.0,
      noise_seed=2401L,
      burst_corrupt_bits=[27, 84],
      sample_rate_hz=2400000,
    ),
    @demod.modulate_frame_cu8(
      df11,
      snr_db=22.0,
      noise_seed=2402L,
      sample_rate_hz=2400000,
    ),
  ])
  let stream24 = @demod.IqStreamDemodulator::new()
  let got : Array[@demod.DemodFrame] = []
  let mut p = 0
  while p < iq24.length() {
    let e = if p + 113 < iq24.length() { p + 113 } else { iq24.length() }
    let slice : FixedArray[Byte] = FixedArray::make(e - p, b'\x00')
    for i = 0; i < e - p; i = i + 1 {
      slice[i] = iq24[p + i]
    }
    for f in stream24.push_cu8_2400(Bytes::from_array(slice)) {
      got.push(f)
    }
    p = e
  }
  for f in stream24.flush() {
    got.push(f)
  }
  assert_eq(got.length(), 2)
  assert_eq(got[0].hex, "8D4840D6202CC371C32CE0576098")
  assert_true(
    got[0].recovery == @demod.DemodRecovery::Soft2Bit ||
    got[0].recovery == @demod.DemodRecovery::Hard1Bit,
  )
  assert_eq(got[1].hex, "5D4CA2D468FE2F")
}
