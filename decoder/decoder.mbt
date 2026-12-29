///|
fn gray_to_bin(g : Int32) -> Int32 {
  let mut num = g
  let mut mask = num >> 1
  while mask != 0 {
    num = num ^ mask
    mask = mask >> 1
  }
  num
}

///|
/// Decode 12-bit ADS-B airborne barometric altitude field (`bits 40..51`).
/// Supports both Q=1 (25-ft resolution, -1000 to 50,175 ft) and
/// Q=0 (Gillham Gray-code 100-ft resolution up to 126,700 ft).
pub fn decode_ac12_altitude(alt12 : Int32) -> Int32? {
  if alt12 == 0 {
    return None
  }
  let q_bit = (alt12 >> 4) & 1
  if q_bit == 1 {
    let n = (alt12 >> 5 << 4) | (alt12 & 0x0F)
    Some(n * 25 - 1000)
  } else {
    // Bit layout: C1(11) A1(10) C2(9) A2(8) C4(7) A4(6) B1(5) Q(4=0) B2(3) D2(2) B4(1) D4(0)
    let c1 = (alt12 >> 11) & 1
    let a1 = (alt12 >> 10) & 1
    let c2 = (alt12 >> 9) & 1
    let a2 = (alt12 >> 8) & 1
    let c4 = (alt12 >> 7) & 1
    let a4 = (alt12 >> 6) & 1
    let b1 = (alt12 >> 5) & 1
    let b2 = (alt12 >> 3) & 1
    let d2 = (alt12 >> 2) & 1
    let b4 = (alt12 >> 1) & 1
    let d4 = alt12 & 1
    let gray500 = (d2 << 7) |
      (d4 << 6) |
      (a1 << 5) |
      (a2 << 4) |
      (a4 << 3) |
      (b1 << 2) |
      (b2 << 1) |
      b4
    let n500 = gray_to_bin(gray500)
    let gray100 = (c1 << 2) | (c2 << 1) | c4
    let mut n100 = gray_to_bin(gray100)
    if n100 == 0 || n100 == 5 || n100 == 6 {
      return None
    }
    if n100 == 7 {
      n100 = 5
    }
    if n500 % 2 == 1 {
      n100 = 6 - n100
    }
    Some(n500 * 500 + n100 * 100 - 1300)
  }
}

///|
/// Decode 13-bit Mode-S AC field (used in DF0, DF4, DF16, DF20).
/// Layout: `C1(12) A1(11) C2(10) A2(9) C4(8) A4(7) M(6) B1(5) Q(4) B2(3) D2(2) B4(1) D4(0)`.
pub fn decode_ac13_altitude(ac13 : Int32) -> Int32? {
  if ac13 == 0 {
    return None
  }
  let m_bit = (ac13 >> 6) & 1
  if m_bit == 1 {
    // Metric altitude (M=1) is unused operationally and shows up in noise frames
    return None
  }
  // Remove M-bit (bit 6) to obtain standard 12-bit ADS-B altitude layout
  let alt12 = (ac13 >> 7 << 6) | (ac13 & 0x3F)
  decode_ac12_altitude(alt12)
}

///|
fn decode_category(tc : Int32, ca : Int32) -> AircraftCategory {
  match (tc, ca) {
    (_, 0) => NoInfo
    (4, 1) => Light
    (4, 2) => Small
    (4, 3) => Large
    (4, 4) => HighVortexLarge
    (4, 5) => Heavy
    (4, 6) => HighPerformance
    (4, 7) => Rotorcraft
    (3, 1) => GliderSailplane
    (3, 2) => LighterThanAir
    (3, 3) => Parachutist
    (3, 4) => Ultralight
    (3, 6) => UnmannedAerialVehicle
    (3, 7) => SpaceVehicle
    (2, 1) => SurfaceEmergencyVehicle
    (2, 3) => SurfaceServiceVehicle
    (2, 4) => PointObstacle
    _ => Reserved(tc, ca)
  }
}

///|
fn decode_surveillance(ss : Int32) -> SurveillanceStatus {
  match ss {
    1 => PermanentAlert
    2 => TemporaryAlert
    3 => SpiCondition
    _ => NoCondition
  }
}

///|
/// Map ADS-B airborne position Type Code to ICAO horizontal containment radius Rc (NM).
fn nic_radius_for_tc(tc : Int32) -> Double? {
  match tc {
    9 | 20 => Some(0.004) // < 7.5 m
    10 | 21 => Some(0.013) // < 25 m
    11 => Some(0.1) // < 0.1 NM
    12 => Some(0.2)
    13 => Some(0.6)
    14 => Some(1.0)
    15 => Some(2.0)
    16 => Some(4.0)
    17 => Some(8.0)
    18 => Some(20.0)
    _ => None
  }
}

///|
/// Decode ICAO Doc 9871 non-linear surface movement field (7 bits -> knots).
fn decode_surface_speed(mov : Int32) -> Double? {
  if mov <= 0 || mov >= 125 {
    None
  } else if mov == 1 {
    Some(0.0)
  } else if mov <= 8 {
    Some(0.125 + (mov - 2).to_double() * 0.125)
  } else if mov <= 12 {
    Some(1.0 + (mov - 9).to_double() * 0.25)
  } else if mov <= 38 {
    Some(2.0 + (mov - 13).to_double() * 0.5)
  } else if mov <= 93 {
    Some(15.0 + (mov - 39).to_double() * 1.0)
  } else if mov <= 108 {
    Some(70.0 + (mov - 94).to_double() * 2.0)
  } else if mov <= 123 {
    Some(100.0 + (mov - 109).to_double() * 5.0)
  } else {
    Some(175.0)
  }
}

///|
fn decode_emergency(code : Int32) -> EmergencyState {
  match code {
    0 => NoEmergency
    1 => GeneralEmergency
    2 => LifeguardMedical
    3 => MinimumFuel
    4 => NoCommunications
    5 => UnlawfulInterference
    6 => DownedAircraft
    _ => Reserved(code)
  }
}

///|
/// Decode the 56-bit ADS-B Extended Squitter message (bytes 4..10 of a 14-byte DF17/DF18 frame).
pub fn decode_adsb_me(bytes : Array[Int32]) -> AdsbMessage {
  let b4 = bytes[4] & 0xFF
  let b5 = bytes[5] & 0xFF
  let b6 = bytes[6] & 0xFF
  let b7 = bytes[7] & 0xFF
  let b8 = bytes[8] & 0xFF
  let b9 = bytes[9] & 0xFF
  let b10 = bytes[10] & 0xFF
  let tc = (b4 >> 3) & 0x1F

  if tc >= 1 && tc <= 4 {
    let ca = b4 & 0x07
    let cs = @icao.decode_callsign(b5, b6, b7, b8, b9, b10)
    Identification(type_code=tc, category=decode_category(tc, ca), callsign=cs)
  } else if tc >= 5 && tc <= 8 {
    // Surface position
    let mov = ((b4 & 0x07) << 4) | ((b5 >> 4) & 0x0F)
    let trk_valid = ((b5 >> 3) & 1) == 1
    let trk_raw = ((b5 & 0x07) << 4) | ((b6 >> 4) & 0x0F)
    let odd = ((b6 >> 2) & 1) == 1
    let lat_cpr = ((b6 & 0x03) << 15) | (b7 << 7) | ((b8 >> 1) & 0x7F)
    let lon_cpr = ((b8 & 0x01) << 16) | (b9 << 8) | b10
    let trk = if trk_valid {
      Some(trk_raw.to_double() * 360.0 / 128.0)
    } else {
      None
    }
    SurfacePosition(
      type_code=tc,
      ground_speed_kt=decode_surface_speed(mov),
      track_deg=trk,
      odd~,
      lat_cpr~,
      lon_cpr~,
    )
  } else if (tc >= 9 && tc <= 18) || (tc >= 20 && tc <= 22) {
    let ss = decode_surveillance((b4 >> 1) & 0x03)
    let alt12 = (b5 << 4) | ((b6 >> 4) & 0x0F)
    let odd = ((b6 >> 2) & 1) == 1
    let lat_cpr = ((b6 & 0x03) << 15) | (b7 << 7) | ((b8 >> 1) & 0x7F)
    let lon_cpr = ((b8 & 0x01) << 16) | (b9 << 8) | b10
    let (alt_kind, alt_ft) = if tc <= 18 {
      (AltitudeKind::Barometric, decode_ac12_altitude(alt12))
    } else {
      // GNSS altitude in meters (12-bit integer meters -> feet)
      let ft = if alt12 == 0 {
        None
      } else {
        Some((alt12.to_double() * 3.28084).to_int())
      }
      (AltitudeKind::Gnss, ft)
    }
    AirbornePosition(
      type_code=tc,
      surveillance=ss,
      altitude_ft=alt_ft,
      altitude_kind=alt_kind,
      odd~,
      lat_cpr~,
      lon_cpr~,
      nic_radius_nm=nic_radius_for_tc(tc),
    )
  } else if tc == 19 {
    let subtype = b4 & 0x07
    // Vertical rate: bits 68..77 (b8 bit 4 = VrSrc, b8 bit 3 = Svr, b8[2:0]+b9[7:2] = 9-bit Vr)
    let vr_src = if ((b8 >> 4) & 1) == 0 {
      VerticalRateSource::Gnss
    } else {
      VerticalRateSource::Barometric
    }
    let vr_sign = (b8 >> 3) & 1
    let vr_raw = ((b8 & 0x07) << 6) | ((b9 >> 2) & 0x3F)
    let vertical_rate_fpm = if vr_raw == 0 {
      None
    } else {
      let mag = (vr_raw - 1) * 64
      Some(if vr_sign == 1 { -mag } else { mag })
    }
    // GNSS - Baro altitude difference: b10 bit 7 = sign, b10[6:0] = value (25 ft steps).
    // 0 = unavailable, 127 = saturated (>3137.5 ft) per DO-260B Table 2-88.
    let diff_sign = (b10 >> 7) & 1
    let diff_raw = b10 & 0x7F
    let gnss_baro_diff_ft = if diff_raw == 0 || diff_raw == 127 {
      None
    } else {
      let mag = (diff_raw - 1) * 25
      Some(if diff_sign == 1 { -mag } else { mag })
    }

    if subtype == 1 || subtype == 2 {
      let mult = if subtype == 2 { 4.0 } else { 1.0 }
      let ew_dir = (b5 >> 2) & 1 // 0 = East, 1 = West
      let ew_raw = ((b5 & 0x03) << 8) | b6
      let ns_dir = (b7 >> 7) & 1 // 0 = North, 1 = South
      let ns_raw = ((b7 & 0x7F) << 3) | ((b8 >> 5) & 0x07)
      let (speed_kt, heading_deg) = if ew_raw == 0 || ns_raw == 0 {
        (None, None)
      } else {
        let v_we = (ew_raw - 1).to_double() *
          mult *
          (if ew_dir == 1 { -1.0 } else { 1.0 })
        let v_sn = (ns_raw - 1).to_double() *
          mult *
          (if ns_dir == 1 { -1.0 } else { 1.0 })
        let spd = (v_we * v_we + v_sn * v_sn).sqrt()
        if spd == 0.0 {
          (Some(0.0), None)
        } else {
          let mut hdg = @math.atan2(v_we, v_sn) * 180.0 / @math.PI
          if hdg < 0.0 {
            hdg += 360.0
          }
          (Some(spd), Some(hdg))
        }
      }
      AirborneVelocity(
        subtype~,
        kind=GroundSpeed,
        speed_kt~,
        heading_deg~,
        vertical_rate_fpm~,
        vr_source=vr_src,
        gnss_baro_diff_ft~,
      )
    } else if subtype == 3 || subtype == 4 {
      let mult = if subtype == 4 { 4.0 } else { 1.0 }
      let hdg_avail = ((b5 >> 2) & 1) == 1
      let hdg_raw = ((b5 & 0x03) << 8) | b6
      let heading_deg = if hdg_avail {
        Some(hdg_raw.to_double() * 360.0 / 1024.0)
      } else {
        None
      }
      let as_type = (b7 >> 7) & 1 // 0 = IAS, 1 = TAS
      let as_raw = ((b7 & 0x7F) << 3) | ((b8 >> 5) & 0x07)
      let speed_kt = if as_raw == 0 {
        None
      } else {
        Some((as_raw - 1).to_double() * mult)
      }
      let kind = if as_type == 1 { TrueAirspeed } else { IndicatedAirspeed }
      AirborneVelocity(
        subtype~,
        kind~,
        speed_kt~,
        heading_deg~,
        vertical_rate_fpm~,
        vr_source=vr_src,
        gnss_baro_diff_ft~,
      )
    } else {
      UnknownAdsb(type_code=tc)
    }
  } else if tc == 23 {
    let subtype = b4 & 0x07
    if subtype == 7 {
      // 1090-WP-15-20: ME bits 9..21 carry 13-bit Mode-A squawk
      let id13 = (b5 << 5) | ((b6 >> 3) & 0x1F)
      let sq = if id13 == 0 {
        None
      } else {
        Some(@icao.decode_id13_squawk(id13))
      }
      TestMessage(subtype~, squawk=sq)
    } else {
      UnknownAdsb(type_code=tc)
    }
  } else if tc == 28 {
    let subtype = b4 & 0x07
    if subtype == 1 {
      let emg_code = (b5 >> 5) & 0x07
      let id13 = ((b5 & 0x1F) << 8) | b6
      let sq = if id13 == 0 {
        None
      } else {
        Some(@icao.decode_id13_squawk(id13))
      }
      AircraftStatus(subtype~, emergency=decode_emergency(emg_code), squawk=sq)
    } else if subtype == 2 {
      // TC 28 Subtype 2 carries the exact 48-bit ACAS RA payload of Comm-B BDS 3,0 in bytes 5..10.
      let syn = bytes.copy()
      syn[4] = 0x30
      match decode_bds30(syn) {
        Some(advisory) => AcasRaBroadcast(subtype~, advisory~)
        None => UnknownAdsb(type_code=tc)
      }
    } else {
      UnknownAdsb(type_code=tc)
    }
  } else if tc == 29 {
    let subtype = (b4 >> 1) & 0x03
    if subtype == 1 {
      // DO-260B Target State & Status (Subtype 1)
      let alt_raw = ((b5 & 0x7F) << 4) | ((b6 >> 4) & 0x0F)
      let selected_alt_ft = if alt_raw == 0 {
        None
      } else {
        Some((alt_raw - 1) * 32)
      }
      let baro_raw = ((b6 & 0x0F) << 5) | ((b7 >> 3) & 0x1F)
      let qnh_hpa = if baro_raw == 0 {
        None
      } else {
        Some(800.0 + (baro_raw - 1).to_double() * 0.8)
      }
      let hdg_status = ((b7 >> 2) & 1) == 1
      let hdg_raw = ((b7 & 0x03) << 7) | ((b8 >> 1) & 0x7F)
      let selected_heading_deg = if hdg_status {
        Some(hdg_raw.to_double() * 180.0 / 256.0)
      } else {
        None
      }
      // DO-260B §2.2.3.2.7.1 Target State & Status (Subtype 1 / BDS 6,2):
      // ME bits 39..42 (b8[0] + b9[7:5]) = NACp, bit 43 (b9[4]) = NICbaro, bits 44..45 (b9[3:2]) = SIL.
      // ME bit 46 (b9[1]) = mode status (gates autopilot/vnav/alt_hold/approach/lnav).
      // ME bit 47 (b9[0]) = autopilot; b10[7]=vnav, b10[6]=alt_hold, b10[5]=IMF,
      // b10[4]=approach, b10[3]=tcas_operational (always valid), b10[2]=lnav.
      let mode_valid = ((b9 >> 1) & 1) == 1
      let autopilot = mode_valid && (b9 & 1) == 1
      let vnav = mode_valid && ((b10 >> 7) & 1) == 1
      let alt_hold = mode_valid && ((b10 >> 6) & 1) == 1
      let approach = mode_valid && ((b10 >> 4) & 1) == 1
      let tcas_operational = ((b10 >> 3) & 1) == 1
      let lnav = mode_valid && ((b10 >> 2) & 1) == 1
      TargetStateStatus(
        subtype~,
        selected_alt_ft~,
        qnh_hpa~,
        selected_heading_deg~,
        autopilot~,
        vnav~,
        alt_hold~,
        approach~,
        lnav~,
        tcas_operational~,
      )
    } else {
      UnknownAdsb(type_code=tc)
    }
  } else if tc == 31 {
    let subtype = b4 & 0x07
    if subtype != 0 && subtype != 1 {
      return UnknownAdsb(type_code=tc)
    }
    let adsb_version = (b9 >> 5) & 0x07
    let nic_supplement = (b9 >> 4) & 1
    let nac_p = b9 & 0x0F
    let sil = (b10 >> 4) & 0x03
    let nic_baro = if subtype == 0 && adsb_version >= 1 {
      Some((b10 >> 3) & 1)
    } else {
      None
    }
    let hrd_magnetic = ((b10 >> 2) & 1) == 1
    let sil_supplement = if adsb_version == 2 {
      Some((b10 >> 1) & 1)
    } else {
      None
    }
    OperationalStatus(
      subtype~,
      adsb_version~,
      nac_p~,
      sil~,
      nic_supplement~,
      hrd_magnetic~,
      nic_baro~,
      sil_supplement~,
    )
  } else {
    UnknownAdsb(type_code=tc)
  }
}

///|
fn expected_frame_len(df : Int32) -> Int32? {
  match df {
    0 | 4 | 5 | 11 => Some(7)
    16 | 17 | 18 | 20 | 21 => Some(14)
    _ => None
  }
}

///|
/// 5-bit DF values at Hamming distance 1 from DF17 (10001) or DF18 (10010).
fn is_df17_or_18_single_bit_neighbor(df : Int32) -> Bool {
  match df {
    1 | 2 | 16 | 19 | 21 | 22 | 25 | 26 => true
    _ => false
  }
}

///|
/// 5-bit DF values at Hamming distance 1 from DF11 (01011).
fn is_df11_single_bit_neighbor(df : Int32) -> Bool {
  match df {
    3 | 9 | 10 | 15 | 27 => true
    _ => false
  }
}

///|
/// Decode a raw Mode-S / ADS-B frame byte array (7 bytes or 14 bytes).
/// If `enable_fec` is `true`, performs automatic ICAO CRC-24 1-bit Forward Error Correction
/// on DF11 (II=0), DF17, and DF18 frames (including single-bit flips in DF header bits 0..4)
/// before decoding.
pub fn decode_bytes(
  raw : Array[Int32],
  enable_fec~ : Bool = true,
) -> Result[DecodedFrame, DecodeError] {
  let len = raw.length()
  if len != 7 && len != 14 {
    return Err(InvalidLength(len))
  }
  let mut bytes = raw.copy()
  let mut df = (bytes[0] >> 3) & 0x1F
  let mut crc_valid = true
  let mut fec_bit : Int32? = None

  // Recover single-bit flips in the 5-bit DF header itself (bits 0..4) on PI frames
  // before frame-length / AP fallback routing can misclassify them as DF16/21 or OtherDownlink.
  if enable_fec {
    if len == 14 && is_df17_or_18_single_bit_neighbor(df) {
      let fec = @crc24.crc24_fix_single_bit(bytes)
      match fec.corrected_bit {
        Some(bit) if fec.valid && bit >= 0 && bit <= 4 => {
          let repaired_df = (fec.bytes[0] >> 3) & 0x1F
          if repaired_df == 17 || repaired_df == 18 {
            bytes = fec.bytes
            df = repaired_df
            fec_bit = Some(bit)
          }
        }
        _ => ()
      }
    } else if len == 7 && is_df11_single_bit_neighbor(df) {
      let fec = @crc24.crc24_fix_single_bit(bytes)
      match fec.corrected_bit {
        Some(bit) if fec.valid && bit >= 0 && bit <= 4 => {
          let repaired_df = (fec.bytes[0] >> 3) & 0x1F
          if repaired_df == 11 {
            bytes = fec.bytes
            df = 11
            fec_bit = Some(bit)
          }
        }
        _ => ()
      }
    }
  }

  match expected_frame_len(df) {
    Some(want) => if len != want { return Err(InvalidLength(len)) }
    None => ()
  }

  if df == 11 {
    // DF11 parity is CRC24 XOR 7-bit interrogator ID (II/SI in low 7 bits),
    // so only the upper 17 bits must be zero on an error-free reply.
    let syn = @crc24.crc24_syndrome(bytes)
    if (syn & 0xFFFF80) != 0 {
      if enable_fec {
        let fec = @crc24.crc24_fix_single_bit(bytes)
        if fec.valid && ((fec.bytes[0] >> 3) & 0x1F) == 11 {
          bytes = fec.bytes
          fec_bit = fec.corrected_bit
        } else {
          return Err(InvalidCrc(syn))
        }
      } else {
        return Err(InvalidCrc(syn))
      }
    }
  } else if df == 17 || df == 18 {
    let syn = @crc24.crc24_syndrome(bytes)
    if syn != 0 {
      if enable_fec {
        let fec = @crc24.crc24_fix_single_bit(bytes)
        let repaired_df = (fec.bytes[0] >> 3) & 0x1F
        if fec.valid && (repaired_df == 17 || repaired_df == 18) {
          bytes = fec.bytes
          df = repaired_df
          fec_bit = fec.corrected_bit
          crc_valid = true
        } else {
          return Err(InvalidCrc(syn))
        }
      } else {
        return Err(InvalidCrc(syn))
      }
    }
  }

  let icao24 = if df == 11 || df == 17 || df == 18 {
    ((bytes[1] & 0xFF) << 16) | ((bytes[2] & 0xFF) << 8) | (bytes[3] & 0xFF)
  } else {
    // DF0/4/5/16/20/21 carry AP = CRC ^ ICAO24 in the parity field; syndrome recovers ICAO24!
    @crc24.crc24_syndrome(bytes)
  }

  let payload : ModeSPayload = match df {
    0 => {
      let vs = ((bytes[0] >> 2) & 1) == 1
      let ac13 = ((bytes[2] & 0x1F) << 8) | (bytes[3] & 0xFF)
      ShortAcas(
        vertical_status_ground=vs,
        altitude_ft=decode_ac13_altitude(ac13),
      )
    }
    4 => {
      let fs = bytes[0] & 0x07
      let ac13 = ((bytes[2] & 0x1F) << 8) | (bytes[3] & 0xFF)
      SurveillanceAltitude(
        flight_status=fs,
        altitude_ft=decode_ac13_altitude(ac13),
      )
    }
    5 => {
      let fs = bytes[0] & 0x07
      let id13 = ((bytes[2] & 0x1F) << 8) | (bytes[3] & 0xFF)
      SurveillanceIdentity(
        flight_status=fs,
        squawk=@icao.decode_id13_squawk(id13),
      )
    }
    11 => AllCallReply(capability=bytes[0] & 0x07)
    16 => {
      let vs = ((bytes[0] >> 2) & 1) == 1
      let ac13 = ((bytes[2] & 0x1F) << 8) | (bytes[3] & 0xFF)
      LongAcas(
        vertical_status_ground=vs,
        altitude_ft=decode_ac13_altitude(ac13),
      )
    }
    17 =>
      ExtendedSquitter(
        capability=bytes[0] & 0x07,
        message=decode_adsb_me(bytes),
      )
    18 => {
      let cf = bytes[0] & 0x07
      // Only CF 0/1 (ES/NT), 2/5 (Fine TIS-B), and 6 (ADS-R) use standard ADS-B ME layout.
      // CF 3 (Coarse TIS-B), 4 (TIS-B Management), and 7 (Reserved) have different bit layouts.
      let msg = if cf == 0 || cf == 1 || cf == 2 || cf == 5 || cf == 6 {
        decode_adsb_me(bytes)
      } else {
        UnknownAdsb(type_code=(bytes[4] >> 3) & 0x1F)
      }
      TisbAdsr(control_field=cf, message=msg)
    }
    20 => {
      let fs = bytes[0] & 0x07
      let ac13 = ((bytes[2] & 0x1F) << 8) | (bytes[3] & 0xFF)
      CommBAltitude(
        flight_status=fs,
        altitude_ft=decode_ac13_altitude(ac13),
        comm_b=infer_commb(bytes),
      )
    }
    21 => {
      let fs = bytes[0] & 0x07
      let id13 = ((bytes[2] & 0x1F) << 8) | (bytes[3] & 0xFF)
      CommBIdentity(
        flight_status=fs,
        squawk=@icao.decode_id13_squawk(id13),
        comm_b=infer_commb(bytes),
      )
    }
    _ => OtherDownlink(df~)
  }

  let icao_hex = @icao.format_icao24(icao24)
  let non_icao = df == 18 &&
    ({
      let cf = bytes[0] & 0x07
      cf == 1 || cf == 4 || cf == 5 || cf == 7
    })
  let country = if non_icao { "Non-ICAO" } else { @icao.country_name(icao24) }
  Ok({
    downlink_format: df,
    icao24,
    icao24_hex: icao_hex,
    country,
    crc_valid,
    fec_corrected_bit: fec_bit,
    payload,
    raw_hex: @crc24.bytes_to_hex(bytes),
  })
}

///|
/// Decode a Mode-S / ADS-B hexadecimal or AVR line (e.g. `*8D4840D6202CC371C32CE0576098;`).
pub fn decode_hex(
  hex : String,
  enable_fec~ : Bool = true,
) -> Result[DecodedFrame, DecodeError] {
  match @crc24.parse_avr_line(hex) {
    Some(rf) => decode_bytes(rf.bytes, enable_fec~)
    None =>
      match @crc24.hex_to_bytes(hex) {
        Some(b) => decode_bytes(b, enable_fec~)
        None => Err(InvalidHex)
      }
  }
}
