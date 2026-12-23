///|
/// Extract a 1-based bit (1..56) from the 56-bit Comm-B MB field (bytes 4..10 of a 14-byte frame).
fn mb_bit(bytes : Array[Int32], bit_1based : Int32) -> Int32 {
  @crc24.bit_get(bytes, 31 + bit_1based)
}

///|
/// Extract an unsigned integer of `width` bits starting at 1-based MB bit `start_1based`.
fn mb_bits(bytes : Array[Int32], start_1based : Int32, width : Int32) -> Int32 {
  @crc24.bits_extract(bytes, 31 + start_1based, width)
}

///|
/// Decode a signed two's-complement field where `sign_bit` is 1 for negative
/// and `mag_bits` holds the lower `mag_width` bits.
fn twos_complement(
  sign_bit : Int32,
  mag_bits : Int32,
  mag_width : Int32,
) -> Int32 {
  if sign_bit == 1 {
    mag_bits - (1 << mag_width)
  } else {
    mag_bits
  }
}

///|
fn is_mb_all_zero(bytes : Array[Int32]) -> Bool {
  for i = 4; i <= 10; i = i + 1 {
    if (bytes[i] & 0xFF) != 0 {
      return false
    }
  }
  true
}

///|
/// Decode Mode-S Comm-B register BDS 4,0 (Selected Vertical Intention, ICAO Doc 9871 Table A-2-64)
/// from a 14-byte DF20/DF21 frame. Enforces reserved-zero bits (40..47, 52..53) and
/// status/payload consistency guards.
pub fn decode_bds40(bytes : Array[Int32]) -> CommBMessage? {
  if bytes.length() != 14 || is_mb_all_zero(bytes) {
    return None
  }
  // Reserved bits 40..47 (8 bits) and 52..53 (2 bits) must be zero.
  if mb_bits(bytes, 40, 8) != 0 || mb_bits(bytes, 52, 2) != 0 {
    return None
  }
  let mcp_status = mb_bit(bytes, 1)
  let mcp_raw = mb_bits(bytes, 2, 12)
  if mcp_status == 0 && mcp_raw != 0 {
    return None
  }
  let fms_status = mb_bit(bytes, 14)
  let fms_raw = mb_bits(bytes, 15, 12)
  if fms_status == 0 && fms_raw != 0 {
    return None
  }
  let baro_status = mb_bit(bytes, 27)
  let baro_raw = mb_bits(bytes, 28, 12)
  if baro_status == 0 && baro_raw != 0 {
    return None
  }
  let mode_status = mb_bit(bytes, 48)
  let mode_bits = mb_bits(bytes, 49, 3)
  if mode_status == 0 && mode_bits != 0 {
    return None
  }
  let src_status = mb_bit(bytes, 54)
  let src_raw = mb_bits(bytes, 55, 2)
  if src_status == 0 && src_raw != 0 {
    return None
  }
  if mcp_status == 0 &&
    fms_status == 0 &&
    baro_status == 0 &&
    mode_status == 0 &&
    src_status == 0 {
    return None
  }

  let mcp_alt_ft = if mcp_status == 1 { Some(mcp_raw * 16) } else { None }
  let fms_alt_ft = if fms_status == 1 { Some(fms_raw * 16) } else { None }
  let qnh_hpa = if baro_status == 1 {
    Some(800.0 + baro_raw.to_double() * 0.1)
  } else {
    None
  }
  let vnav = mode_status == 1 && mb_bit(bytes, 49) == 1
  let alt_hold = mode_status == 1 && mb_bit(bytes, 50) == 1
  let approach = mode_status == 1 && mb_bit(bytes, 51) == 1
  let target_alt_source : TargetAltSource? = if src_status == 1 {
    Some(
      match src_raw {
        1 => TargetAltSource::AircraftAltitude
        2 => TargetAltSource::FcuMcpSelected
        3 => TargetAltSource::FmsSelected
        _ => TargetAltSource::Unknown
      },
    )
  } else {
    None
  }

  Some(
    Bds40(
      mcp_alt_ft~,
      fms_alt_ft~,
      qnh_hpa~,
      vnav~,
      alt_hold~,
      approach~,
      target_alt_source~,
    ),
  )
}

///|
/// Decode Mode-S Comm-B register BDS 5,0 (Track and Turn Report, ICAO Doc 9871 Table A-2-80)
/// from a 14-byte DF20/DF21 frame. Enforces status-bit consistency guards.
pub fn decode_bds50(bytes : Array[Int32]) -> CommBMessage? {
  if bytes.length() != 14 || is_mb_all_zero(bytes) {
    return None
  }
  let roll_status = mb_bit(bytes, 1)
  let roll_sign = mb_bit(bytes, 2)
  let roll_raw = mb_bits(bytes, 3, 9)
  if roll_status == 0 && (roll_sign != 0 || roll_raw != 0) {
    return None
  }

  let trk_status = mb_bit(bytes, 12)
  let trk_sign = mb_bit(bytes, 13)
  let trk_raw = mb_bits(bytes, 14, 10)
  if trk_status == 0 && (trk_sign != 0 || trk_raw != 0) {
    return None
  }

  let gs_status = mb_bit(bytes, 24)
  let gs_raw = mb_bits(bytes, 25, 10)
  if gs_status == 0 && gs_raw != 0 {
    return None
  }

  let tar_status = mb_bit(bytes, 35)
  let tar_sign = mb_bit(bytes, 36)
  let tar_raw = mb_bits(bytes, 37, 9)
  if tar_status == 0 && (tar_sign != 0 || tar_raw != 0) {
    return None
  }

  let tas_status = mb_bit(bytes, 46)
  let tas_raw = mb_bits(bytes, 47, 10)
  if tas_status == 0 && tas_raw != 0 {
    return None
  }

  if roll_status == 0 &&
    trk_status == 0 &&
    gs_status == 0 &&
    tar_status == 0 &&
    tas_status == 0 {
    return None
  }

  let roll_deg = if roll_status == 1 {
    Some(twos_complement(roll_sign, roll_raw, 9).to_double() * 45.0 / 256.0)
  } else {
    None
  }
  let true_track_deg = if trk_status == 1 {
    let base = if trk_sign == 1 { 180.0 } else { 0.0 }
    Some(base + trk_raw.to_double() * 90.0 / 512.0)
  } else {
    None
  }
  let ground_speed_kt = if gs_status == 1 {
    Some(gs_raw.to_double() * 2.0)
  } else {
    None
  }
  let track_angle_rate_dps = if tar_status == 1 {
    Some(twos_complement(tar_sign, tar_raw, 9).to_double() * 8.0 / 256.0)
  } else {
    None
  }
  let true_airspeed_kt = if tas_status == 1 {
    Some(tas_raw.to_double() * 2.0)
  } else {
    None
  }

  Some(
    Bds50(
      roll_deg~,
      true_track_deg~,
      ground_speed_kt~,
      track_angle_rate_dps~,
      true_airspeed_kt~,
    ),
  )
}

///|
/// Decode Mode-S Comm-B register BDS 6,0 (Heading and Speed Report, ICAO Doc 9871 Table A-2-96)
/// from a 14-byte DF20/DF21 frame. Enforces status-bit consistency guards.
pub fn decode_bds60(bytes : Array[Int32]) -> CommBMessage? {
  if bytes.length() != 14 || is_mb_all_zero(bytes) {
    return None
  }
  let hdg_status = mb_bit(bytes, 1)
  let hdg_sign = mb_bit(bytes, 2)
  let hdg_raw = mb_bits(bytes, 3, 10)
  if hdg_status == 0 && (hdg_sign != 0 || hdg_raw != 0) {
    return None
  }

  let ias_status = mb_bit(bytes, 13)
  let ias_raw = mb_bits(bytes, 14, 10)
  if ias_status == 0 && ias_raw != 0 {
    return None
  }

  let mach_status = mb_bit(bytes, 24)
  let mach_raw = mb_bits(bytes, 25, 10)
  if mach_status == 0 && mach_raw != 0 {
    return None
  }

  let bvr_status = mb_bit(bytes, 35)
  let bvr_sign = mb_bit(bytes, 36)
  let bvr_raw = mb_bits(bytes, 37, 9)
  if bvr_status == 0 && (bvr_sign != 0 || bvr_raw != 0) {
    return None
  }

  let ivr_status = mb_bit(bytes, 46)
  let ivr_sign = mb_bit(bytes, 47)
  let ivr_raw = mb_bits(bytes, 48, 9)
  if ivr_status == 0 && (ivr_sign != 0 || ivr_raw != 0) {
    return None
  }

  if hdg_status == 0 &&
    ias_status == 0 &&
    mach_status == 0 &&
    bvr_status == 0 &&
    ivr_status == 0 {
    return None
  }

  let mag_heading_deg = if hdg_status == 1 {
    let base = if hdg_sign == 1 { 180.0 } else { 0.0 }
    Some(base + hdg_raw.to_double() * 90.0 / 512.0)
  } else {
    None
  }
  let ias_kt = if ias_status == 1 { Some(ias_raw) } else { None }
  let mach = if mach_status == 1 {
    Some(mach_raw.to_double() * 0.004)
  } else {
    None
  }
  let baro_vr_fpm = if bvr_status == 1 {
    Some(twos_complement(bvr_sign, bvr_raw, 9) * 32)
  } else {
    None
  }
  let inertial_vr_fpm = if ivr_status == 1 {
    Some(twos_complement(ivr_sign, ivr_raw, 9) * 32)
  } else {
    None
  }

  Some(Bds60(mag_heading_deg~, ias_kt~, mach~, baro_vr_fpm~, inertial_vr_fpm~))
}

///|
/// Decode a Comm-B MB payload using an explicitly specified BDS code (`"4,0"`, `"5,0"`, or `"6,0"`).
pub fn decode_commb_with_bds(
  bytes : Array[Int32],
  bds : String,
) -> CommBMessage? {
  match bds.trim().to_owned() {
    "4,0" | "40" | "BDS40" => decode_bds40(bytes)
    "5,0" | "50" | "BDS50" => decode_bds50(bytes)
    "6,0" | "60" | "BDS60" => decode_bds60(bytes)
    _ => None
  }
}

///|
fn bds40_plausible(msg : CommBMessage) -> Bool {
  match msg {
    Bds40(mcp_alt_ft~, fms_alt_ft~, qnh_hpa~, ..) => {
      match mcp_alt_ft {
        Some(a) => if a < 0 || a > 60000 { return false }
        None => ()
      }
      match fms_alt_ft {
        Some(a) => if a < 0 || a > 60000 { return false }
        None => ()
      }
      match qnh_hpa {
        Some(q) => if q < 850.0 || q > 1085.0 { return false }
        None => ()
      }
      mcp_alt_ft is Some(_) || fms_alt_ft is Some(_) || qnh_hpa is Some(_)
    }
    _ => false
  }
}

///|
fn bds50_plausible(msg : CommBMessage) -> Bool {
  match msg {
    Bds50(
      roll_deg~,
      true_track_deg~,
      ground_speed_kt~,
      track_angle_rate_dps~,
      true_airspeed_kt~,
    ) => {
      match roll_deg {
        Some(r) => if r.abs() > 60.0 { return false }
        None => ()
      }
      match ground_speed_kt {
        Some(gs) => if gs > 700.0 { return false }
        None => ()
      }
      match track_angle_rate_dps {
        Some(tar) => if tar.abs() > 10.0 { return false }
        None => ()
      }
      match true_airspeed_kt {
        Some(tas) => if tas > 700.0 { return false }
        None => ()
      }
      match (ground_speed_kt, true_airspeed_kt) {
        (Some(gs), Some(tas)) => if (gs - tas).abs() > 200.0 { return false }
        _ => ()
      }
      let mut present = 0
      if roll_deg is Some(_) {
        present += 1
      }
      if true_track_deg is Some(_) {
        present += 1
      }
      if ground_speed_kt is Some(_) {
        present += 1
      }
      if true_airspeed_kt is Some(_) {
        present += 1
      }
      present >= 2
    }
    _ => false
  }
}

///|
fn bds60_plausible(msg : CommBMessage) -> Bool {
  match msg {
    Bds60(mag_heading_deg~, ias_kt~, mach~, baro_vr_fpm~, inertial_vr_fpm~) => {
      match ias_kt {
        Some(v) => if v > 500 { return false }
        None => ()
      }
      match mach {
        Some(m) => if m > 1.2 { return false }
        None => ()
      }
      match baro_vr_fpm {
        Some(vr) => if vr.abs() > 8000 { return false }
        None => ()
      }
      match inertial_vr_fpm {
        Some(vr) => if vr.abs() > 8000 { return false }
        None => ()
      }
      let mut present = 0
      if mag_heading_deg is Some(_) {
        present += 1
      }
      if ias_kt is Some(_) {
        present += 1
      }
      if mach is Some(_) {
        present += 1
      }
      if baro_vr_fpm is Some(_) || inertial_vr_fpm is Some(_) {
        present += 1
      }
      present >= 2
    }
    _ => false
  }
}

///|
/// Heuristically identify and decode an unlabeled DF20/DF21 Comm-B MB register
/// (BDS 4,0 -> BDS 5,0 -> BDS 6,0) using ICAO reserved-bit guards and physical bounds.
pub fn infer_commb(bytes : Array[Int32]) -> CommBMessage {
  if bytes.length() != 14 || is_mb_all_zero(bytes) {
    return UnknownCommB
  }
  match decode_bds40(bytes) {
    Some(m) => if bds40_plausible(m) { return m }
    None => ()
  }
  let c50 = match decode_bds50(bytes) {
    Some(m) => if bds50_plausible(m) { Some(m) } else { None }
    None => None
  }
  let c60 = match decode_bds60(bytes) {
    Some(m) => if bds60_plausible(m) { Some(m) } else { None }
    None => None
  }
  match (c50, c60) {
    (Some(m50), None) => m50
    (None, Some(m60)) => m60
    (Some(m50), Some(_)) =>
      // Tie-break: if BDS 6,0 Mach is in typical cruise/climb range (0.20..0.95) and IAS > 80, prefer BDS 6,0; else BDS 5,0
      match c60 {
        Some(Bds60(ias_kt=Some(ias), mach=Some(mach), ..)) =>
          if ias >= 80 && mach >= 0.2 && mach <= 0.95 {
            c60.unwrap()
          } else {
            m50
          }
        _ => m50
      }
    (None, None) => UnknownCommB
  }
}
