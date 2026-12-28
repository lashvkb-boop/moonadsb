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
fn is_valid_bds20_char_code(code : Int32) -> Bool {
  // ICAO 6-bit AIS valid values: A-Z (1..26), space (32), 0-9 (48..57)
  (code >= 1 && code <= 26) || code == 32 || (code >= 48 && code <= 57)
}

///|
/// Decode Mode-S Comm-B register BDS 1,0 (Data Link Capability Report,
/// ICAO Doc 9871 Table A-2-16) from a 14-byte DF20/DF21 frame.
/// Requires BDS ID byte `0x10`, reserved bits 10..14 zero, and OVC/subnetwork consistency.
pub fn decode_bds10(bytes : Array[Int32]) -> CommBMessage? {
  if bytes.length() != 14 || is_mb_all_zero(bytes) {
    return None
  }
  if (bytes[4] & 0xFF) != 0x10 {
    return None
  }
  // Reserved bits 10..14 (1-based) must be zero.
  if mb_bits(bytes, 10, 5) != 0 {
    return None
  }
  let ovc = mb_bit(bytes, 15)
  let subnet = mb_bits(bytes, 17, 7)
  if (ovc == 1 && subnet < 5) || (ovc == 0 && subnet > 4) {
    return None
  }
  Some(
    Bds10(
      continuation_flag=mb_bit(bytes, 9) == 1,
      overlay_command_capability=ovc == 1,
      acas_operational=mb_bit(bytes, 16) == 1,
      mode_s_subnetwork_version=subnet,
      transponder_level5=mb_bit(bytes, 24) == 1,
      mode_s_specific_services=mb_bit(bytes, 25) == 1,
      uplink_elm_throughput=mb_bits(bytes, 26, 3),
      downlink_elm_throughput=mb_bits(bytes, 29, 4),
      aircraft_id_capability=mb_bit(bytes, 33) == 1,
      squitter_capability=mb_bit(bytes, 34) == 1,
      surveillance_id_code=mb_bit(bytes, 35) == 1,
      common_usage_gicb_capability=mb_bit(bytes, 36) == 1,
      acas_hybrid_surveillance=mb_bit(bytes, 37) == 1,
      acas_ra_active=mb_bit(bytes, 38) == 1,
      acas_rtca_version=mb_bits(bytes, 39, 2),
      dte_status=mb_bits(bytes, 41, 16),
    ),
  )
}

///|
/// ICAO Doc 9871 Table A-2-25: 24-bit Common Usage GICB capability bitmap for BDS 1,7.
let bds17_capability_codes : Array[String] = [
  "0,5", "0,6", "0,7", "0,8", "0,9", "0,A", "2,0", "2,1", "4,0", "4,1", "4,2", "4,3",
  "4,4", "4,5", "4,8", "5,0", "5,1", "5,2", "5,3", "5,4", "5,5", "5,6", "5,F", "6,0",
]

///|
fn is_bds17_shape(bytes : Array[Int32]) -> Bool {
  if bytes.length() != 14 || is_mb_all_zero(bytes) {
    return false
  }
  // Mandatory BDS 2,0 capability bit (MB bit 7, 1-based) must be set,
  // and trailing 32 bits (MB bits 25..56 -> bytes 7..10) must be zero.
  mb_bit(bytes, 7) == 1 &&
  (bytes[7] & 0xFF) == 0 &&
  (bytes[8] & 0xFF) == 0 &&
  (bytes[9] & 0xFF) == 0 &&
  (bytes[10] & 0xFF) == 0
}

///|
/// Decode Mode-S Comm-B register BDS 1,7 (Common Usage GICB Capability Report,
/// ICAO Doc 9871 Table A-2-25) from a 14-byte DF20/DF21 frame.
pub fn decode_bds17(bytes : Array[Int32]) -> CommBMessage? {
  if !is_bds17_shape(bytes) {
    return None
  }
  let supported_bds : Array[String] = []
  for i = 0; i < bds17_capability_codes.length(); i = i + 1 {
    if mb_bit(bytes, i + 1) == 1 {
      supported_bds.push(bds17_capability_codes[i])
    }
  }
  Some(Bds17(supported_bds~))
}

///|
/// Decode Mode-S Comm-B register BDS 2,0 (Aircraft Identification, ICAO Doc 9871 Table A-2-32)
/// from a 14-byte DF20/DF21 frame. MB bits 1..8 must equal `0x20` and all 8 6-bit chars must be valid.
pub fn decode_bds20(bytes : Array[Int32]) -> CommBMessage? {
  if bytes.length() != 14 || (bytes[4] & 0xFF) != 0x20 {
    return None
  }
  let b5 = bytes[5] & 0xFF
  let b6 = bytes[6] & 0xFF
  let b7 = bytes[7] & 0xFF
  let b8 = bytes[8] & 0xFF
  let b9 = bytes[9] & 0xFF
  let b10 = bytes[10] & 0xFF
  let codes = [
    (b5 >> 2) & 0x3F,
    ((b5 & 0x03) << 4) | ((b6 >> 4) & 0x0F),
    ((b6 & 0x0F) << 2) | ((b7 >> 6) & 0x03),
    b7 & 0x3F,
    (b8 >> 2) & 0x3F,
    ((b8 & 0x03) << 4) | ((b9 >> 4) & 0x0F),
    ((b9 & 0x0F) << 2) | ((b10 >> 6) & 0x03),
    b10 & 0x3F,
  ]
  for c in codes {
    if !is_valid_bds20_char_code(c) {
      return None
    }
  }
  let callsign = @icao.decode_callsign(b5, b6, b7, b8, b9, b10)
  if callsign.length() < 2 {
    return None
  }
  Some(Bds20(callsign~))
}

///|
/// Decode Mode-S Comm-B register BDS 3,0 (ACAS Active Resolution Advisory, ICAO Doc 9871 Table A-2-48)
/// from a 14-byte DF20/DF21 frame. MB bits 1..8 must equal `0x30`, TTI != 3, and reserved bits zero.
pub fn decode_bds30(bytes : Array[Int32]) -> CommBMessage? {
  if bytes.length() != 14 || (bytes[4] & 0xFF) != 0x30 {
    return None
  }
  let ara_bits = mb_bits(bytes, 9, 14)
  let rac_bits = mb_bits(bytes, 23, 4)
  let ra_terminated = mb_bit(bytes, 27) == 1
  let multiple_threat = mb_bit(bytes, 28) == 1
  let threat_type = mb_bits(bytes, 29, 2)
  if threat_type == 3 {
    return None
  }
  let mut threat_icao24 : Int32? = None
  let mut threat_range_nm : Double? = None
  let mut threat_bearing_deg : Int32? = None

  if threat_type == 0 {
    // TTI=0: no threat identity data, bits 31..56 must be zero
    if mb_bits(bytes, 31, 26) != 0 {
      return None
    }
  } else if threat_type == 1 {
    // TTI=1: 24-bit ICAO address in bits 31..54, reserved bits 55..56 must be zero
    if mb_bits(bytes, 55, 2) != 0 {
      return None
    }
    let tid = mb_bits(bytes, 31, 24)
    if tid == 0 {
      return None
    }
    threat_icao24 = Some(tid)
  } else if threat_type == 2 {
    // TTI=2: altitude (31..43), range (44..50), bearing (51..56)
    let r_raw = mb_bits(bytes, 44, 7)
    let b_raw = mb_bits(bytes, 51, 6)
    if b_raw > 60 {
      return None
    }
    threat_range_nm = if r_raw == 0 {
      None
    } else if r_raw == 1 {
      Some(0.05)
    } else if r_raw == 127 {
      Some(12.6)
    } else {
      Some((r_raw - 1).to_double() * 0.1)
    }
    threat_bearing_deg = if b_raw == 0 { None } else { Some((b_raw - 1) * 6) }
  }

  let ara_bit1 = mb_bit(bytes, 9) == 1
  let corrective = ara_bit1
  let downward_sense = ara_bit1 && mb_bit(bytes, 10) == 1
  let increased_rate = ara_bit1 && mb_bit(bytes, 11) == 1
  let sense_reversal = ara_bit1 && mb_bit(bytes, 12) == 1
  let altitude_crossing = ara_bit1 && mb_bit(bytes, 13) == 1
  let positive = ara_bit1 && mb_bit(bytes, 14) == 1

  let advisory_summary = if ra_terminated {
    "CLEAR_OF_CONFLICT"
  } else if multiple_threat && !ara_bit1 {
    "MULTI_THREAT_RA"
  } else if !ara_bit1 {
    if ara_bits == 0 {
      "NO_ACTIVE_RA"
    } else {
      "PREVENTIVE_RA"
    }
  } else if positive {
    if downward_sense {
      if increased_rate {
        "INCREASE_DESCENT"
      } else if sense_reversal {
        "DESCEND_REVERSAL"
      } else if altitude_crossing {
        "DESCEND_CROSSING"
      } else {
        "DESCEND"
      }
    } else if increased_rate {
      "INCREASE_CLIMB"
    } else if sense_reversal {
      "CLIMB_REVERSAL"
    } else if altitude_crossing {
      "CLIMB_CROSSING"
    } else {
      "CLIMB"
    }
  } else if downward_sense {
    "LIMIT_CLIMB_RATE"
  } else {
    "LIMIT_DESCENT_RATE"
  }

  Some(
    Bds30(
      ara_bits~,
      corrective~,
      downward_sense~,
      increased_rate~,
      sense_reversal~,
      altitude_crossing~,
      positive~,
      rac_bits~,
      ra_terminated~,
      multiple_threat~,
      threat_type~,
      threat_icao24~,
      threat_range_nm~,
      threat_bearing_deg~,
      advisory_summary~,
    ),
  )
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
/// Decode Mode-S Comm-B register BDS 4,4 (Meteorological Routine Air Report / MRAR,
/// ICAO Doc 9871 Table A-2-33) from a 14-byte DF20/DF21 frame.
/// Enforces FOM (0..4), wind presence & <= 250 kt bound, static air temperature
/// [-80, 60] C bound, and status/payload zero consistency for pressure, turbulence, and humidity.
pub fn decode_bds44(bytes : Array[Int32]) -> CommBMessage? {
  if bytes.length() != 14 || is_mb_all_zero(bytes) {
    return None
  }
  let figure_of_merit = mb_bits(bytes, 1, 4)
  if figure_of_merit > 4 {
    return None
  }
  let wind_status = mb_bit(bytes, 5)
  if wind_status == 0 {
    return None
  }
  let wind_speed = mb_bits(bytes, 6, 9)
  let wind_dir_raw = mb_bits(bytes, 15, 9)
  if wind_speed > 250 {
    return None
  }

  let temp_sign = mb_bit(bytes, 24)
  let temp_raw = mb_bits(bytes, 25, 10)
  let static_air_temp_c = twos_complement(temp_sign, temp_raw, 10).to_double() *
    0.25
  if static_air_temp_c < -80.0 || static_air_temp_c > 60.0 {
    return None
  }

  let press_status = mb_bit(bytes, 35)
  let press_raw = mb_bits(bytes, 36, 11)
  if press_status == 0 && press_raw != 0 {
    return None
  }

  let turb_status = mb_bit(bytes, 47)
  let turb_raw = mb_bits(bytes, 48, 2)
  if turb_status == 0 && turb_raw != 0 {
    return None
  }

  let hum_status = mb_bit(bytes, 50)
  let hum_raw = mb_bits(bytes, 51, 6)
  if hum_status == 0 && hum_raw != 0 {
    return None
  }

  // Reject degenerate all-zero meteorological payload even when FOM/status bits are set.
  if wind_speed == 0 && wind_dir_raw == 0 && temp_raw == 0 {
    return None
  }

  let wind_speed_kt : Int32? = Some(wind_speed)
  let wind_direction_deg : Double? = Some(
    wind_dir_raw.to_double() * 180.0 / 256.0,
  )
  let static_pressure_hpa : Int32? = if press_status == 1 {
    Some(press_raw)
  } else {
    None
  }
  let turbulence : Int32? = if turb_status == 1 { Some(turb_raw) } else { None }
  let humidity_pct : Double? = if hum_status == 1 {
    Some(hum_raw.to_double() * 100.0 / 64.0)
  } else {
    None
  }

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
  )
}

///|
/// Decode Mode-S Comm-B register BDS 4,5 (Meteorological Hazard Report / MHR,
/// ICAO Doc 9871 Table A-2-32) from a 14-byte DF20/DF21 frame.
/// Rejects BDS 1,7 capability-shaped payloads, enforces reserved tail zero bits (52..56),
/// status/payload consistency for all 8 fields, and static air temperature [-80, 60] C.
pub fn decode_bds45(bytes : Array[Int32]) -> CommBMessage? {
  if bytes.length() != 14 || is_mb_all_zero(bytes) || is_bds17_shape(bytes) {
    return None
  }
  // Reserved bits 52..56 (1-based) must be zero.
  if mb_bits(bytes, 52, 5) != 0 {
    return None
  }

  let turb_status = mb_bit(bytes, 1)
  let turb_raw = mb_bits(bytes, 2, 2)
  if turb_status == 0 && turb_raw != 0 {
    return None
  }

  let shear_status = mb_bit(bytes, 4)
  let shear_raw = mb_bits(bytes, 5, 2)
  if shear_status == 0 && shear_raw != 0 {
    return None
  }

  let micro_status = mb_bit(bytes, 7)
  let micro_raw = mb_bits(bytes, 8, 2)
  if micro_status == 0 && micro_raw != 0 {
    return None
  }

  let icing_status = mb_bit(bytes, 10)
  let icing_raw = mb_bits(bytes, 11, 2)
  if icing_status == 0 && icing_raw != 0 {
    return None
  }

  let wake_status = mb_bit(bytes, 13)
  let wake_raw = mb_bits(bytes, 14, 2)
  if wake_status == 0 && wake_raw != 0 {
    return None
  }

  let temp_status = mb_bit(bytes, 16)
  let temp_sign = mb_bit(bytes, 17)
  let temp_mag = mb_bits(bytes, 18, 9)
  if temp_status == 0 && (temp_sign != 0 || temp_mag != 0) {
    return None
  }
  let static_air_temp_c : Double? = if temp_status == 1 {
    let t = twos_complement(temp_sign, temp_mag, 9).to_double() * 0.25
    if t < -80.0 || t > 60.0 {
      return None
    }
    Some(t)
  } else {
    None
  }

  let press_status = mb_bit(bytes, 27)
  let press_raw = mb_bits(bytes, 28, 11)
  if press_status == 0 && press_raw != 0 {
    return None
  }

  let rh_status = mb_bit(bytes, 39)
  let rh_raw = mb_bits(bytes, 40, 12)
  if rh_status == 0 && rh_raw != 0 {
    return None
  }

  Some(
    Bds45(
      turbulence=if turb_status == 1 { Some(turb_raw) } else { None },
      wind_shear=if shear_status == 1 { Some(shear_raw) } else { None },
      microburst=if micro_status == 1 { Some(micro_raw) } else { None },
      icing=if icing_status == 1 { Some(icing_raw) } else { None },
      wake_vortex=if wake_status == 1 { Some(wake_raw) } else { None },
      static_air_temp_c~,
      static_pressure_hpa=if press_status == 1 { Some(press_raw) } else { None },
      radio_height_ft=if rh_status == 1 { Some(rh_raw * 16) } else { None },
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
/// Decode a Comm-B MB payload using an explicitly specified BDS code
/// (`"1,0"`, `"1,7"`, `"2,0"`, `"3,0"`, `"4,0"`, `"4,4"`, `"4,5"`, `"5,0"`, or `"6,0"`).
pub fn decode_commb_with_bds(
  bytes : Array[Int32],
  bds : String,
) -> CommBMessage? {
  match bds.trim().to_owned() {
    "1,0" | "10" | "BDS10" => decode_bds10(bytes)
    "1,7" | "17" | "BDS17" => decode_bds17(bytes)
    "2,0" | "20" | "BDS20" => decode_bds20(bytes)
    "3,0" | "30" | "BDS30" => decode_bds30(bytes)
    "4,0" | "40" | "BDS40" => decode_bds40(bytes)
    "4,4" | "44" | "BDS44" => decode_bds44(bytes)
    "4,5" | "45" | "BDS45" => decode_bds45(bytes)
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
        Some(r) => if r.abs() > 40.0 { return false }
        None => ()
      }
      match ground_speed_kt {
        Some(gs) => if gs > 650.0 { return false }
        None => ()
      }
      match track_angle_rate_dps {
        Some(tar) => if tar.abs() > 10.0 { return false }
        None => ()
      }
      match true_airspeed_kt {
        Some(tas) => if tas > 650.0 { return false }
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
        Some(m) => if m > 1.0 { return false }
        None => ()
      }
      match baro_vr_fpm {
        Some(vr) => if vr.abs() > 6000 { return false }
        None => ()
      }
      match inertial_vr_fpm {
        Some(vr) => if vr.abs() > 6000 { return false }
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
fn angular_diff_deg(a : Double, b : Double) -> Double {
  let mut d = (a - b).abs()
  while d >= 360.0 {
    d -= 360.0
  }
  if d > 180.0 {
    360.0 - d
  } else {
    d
  }
}

///|
/// Score how well a BDS 5,0 or BDS 6,0 candidate matches known aircraft kinematics.
/// Lower mean normalized distance is better; returns `None` if no fields overlap.
fn score_commb_candidate(
  msg : CommBMessage,
  known_speed_kt : Double?,
  known_heading_deg : Double?,
  known_vr_fpm : Int32?,
) -> Double? {
  let mut sum = 0.0
  let mut count = 0
  match msg {
    Bds50(true_track_deg~, ground_speed_kt~, ..) => {
      match (true_track_deg, known_heading_deg) {
        (Some(trk), Some(kh)) => {
          sum += angular_diff_deg(trk, kh) / 30.0
          count += 1
        }
        _ => ()
      }
      match (ground_speed_kt, known_speed_kt) {
        (Some(gs), Some(ks)) => {
          sum += (gs - ks).abs() / 50.0
          count += 1
        }
        _ => ()
      }
    }
    Bds60(mag_heading_deg~, baro_vr_fpm~, inertial_vr_fpm~, ..) => {
      match (mag_heading_deg, known_heading_deg) {
        (Some(hdg), Some(kh)) => {
          sum += angular_diff_deg(hdg, kh) / 30.0
          count += 1
        }
        _ => ()
      }
      let vr_cand = match inertial_vr_fpm {
        Some(v) => Some(v)
        None => baro_vr_fpm
      }
      match (vr_cand, known_vr_fpm) {
        (Some(vr), Some(kvr)) => {
          sum += (vr - kvr).abs().to_double() / 500.0
          count += 1
        }
        _ => ()
      }
    }
    _ => ()
  }
  if count > 0 {
    Some(sum / count.to_double())
  } else {
    None
  }
}

///|
/// Identify and decode an unlabeled DF20/DF21 Comm-B MB register, using optional
/// known aircraft kinematics to disambiguate overlapping BDS 5,0 / 6,0 payloads.
pub fn infer_commb_with_state(
  bytes : Array[Int32],
  known_speed_kt~ : Double? = None,
  known_heading_deg~ : Double? = None,
  known_vr_fpm~ : Int32? = None,
) -> CommBMessage {
  if bytes.length() != 14 || is_mb_all_zero(bytes) {
    return UnknownCommB
  }
  match decode_bds10(bytes) {
    Some(m) => return m
    None => ()
  }
  match decode_bds20(bytes) {
    Some(m) => return m
    None => ()
  }
  match decode_bds30(bytes) {
    Some(m) => return m
    None => ()
  }
  match decode_bds17(bytes) {
    Some(m) => return m
    None => ()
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
    (Some(m50), Some(m60)) => {
      match
        (
          score_commb_candidate(
            m50, known_speed_kt, known_heading_deg, known_vr_fpm,
          ),
          score_commb_candidate(
            m60, known_speed_kt, known_heading_deg, known_vr_fpm,
          ),
        ) {
        (Some(s50), Some(s60)) =>
          if s50 <= s60 {
            return m50
          } else {
            return m60
          }
        _ => ()
      }
      // Stateless fallback when no reference kinematics are available
      match m60 {
        Bds60(ias_kt=Some(ias), mach=Some(mach), ..) =>
          if ias >= 80 && mach >= 0.2 && mach <= 0.95 {
            m60
          } else {
            m50
          }
        _ => m50
      }
    }
    (None, None) => UnknownCommB
  }
}

///|
/// Heuristically identify and decode an unlabeled DF20/DF21 Comm-B MB register
/// (BDS 2,0 / 3,0 header-tagged -> BDS 4,0 -> BDS 5,0 -> BDS 6,0) using ICAO guards and physical bounds.
pub fn infer_commb(bytes : Array[Int32]) -> CommBMessage {
  infer_commb_with_state(bytes)
}
