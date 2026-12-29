///|
/// Encode a 25-ft resolution barometric altitude (`-1000..50175 ft`) into the 12-bit ADS-B AC12 field (Q=1).
pub fn encode_ac12_altitude(altitude_ft : Int32) -> Int32 {
  let clamped = if altitude_ft < -1000 {
    -1000
  } else if altitude_ft > 50175 {
    50175
  } else {
    altitude_ft
  }
  let n = (clamped + 1000 + 12) / 25
  let hi = (n >> 4) & 0x7F
  let lo = n & 0x0F
  (hi << 5) | 0x10 | lo
}

///|
fn make_df17_header(icao24 : Int32, capability : Int32) -> Array[Int32] {
  let bytes : Array[Int32] = Array::make(14, 0)
  bytes[0] = (17 << 3) | (capability & 0x07)
  bytes[1] = (icao24 >> 16) & 0xFF
  bytes[2] = (icao24 >> 8) & 0xFF
  bytes[3] = icao24 & 0xFF
  bytes
}

///|
/// Encode a DF17 TC 4 Aircraft Identification frame (112 bits with valid ICAO CRC-24).
pub fn encode_identification(
  icao24 : Int32,
  callsign : String,
  category_code~ : Int32 = 3,
  capability~ : Int32 = 5,
) -> Array[Int32] {
  let bytes = make_df17_header(icao24, capability)
  bytes[4] = (4 << 3) | (category_code & 0x07)
  let cs_bytes = @icao.encode_callsign(callsign)
  for i = 0; i < 6; i = i + 1 {
    bytes[5 + i] = cs_bytes[i]
  }
  @crc24.crc24_stamp(bytes)
}

///|
/// Encode a DF17 TC 11 Airborne Position frame with Barometric Altitude and 17-bit CPR
/// (even when `odd = false`, odd when `odd = true`), stamped with valid ICAO CRC-24.
pub fn encode_airborne_position(
  icao24 : Int32,
  lat : Double,
  lon : Double,
  altitude_ft : Int32,
  odd : Bool,
  type_code~ : Int32 = 11,
  surveillance~ : Int32 = 0,
  capability~ : Int32 = 5,
) -> Array[Int32] {
  let bytes = make_df17_header(icao24, capability)
  let enc = @cpr.encode_airborne(lat, lon, odd)
  let alt12 = encode_ac12_altitude(altitude_ft)
  let f_bit = if odd { 1 } else { 0 }
  bytes[4] = ((type_code & 0x1F) << 3) | ((surveillance & 0x03) << 1)
  bytes[5] = (alt12 >> 4) & 0xFF
  bytes[6] = ((alt12 & 0x0F) << 4) | (f_bit << 2) | ((enc.lat_cpr >> 15) & 0x03)
  bytes[7] = (enc.lat_cpr >> 7) & 0xFF
  bytes[8] = ((enc.lat_cpr & 0x7F) << 1) | ((enc.lon_cpr >> 16) & 0x01)
  bytes[9] = (enc.lon_cpr >> 8) & 0xFF
  bytes[10] = enc.lon_cpr & 0xFF
  @crc24.crc24_stamp(bytes)
}

///|
/// Encode a DF17 TC 19 Subtype 1 Ground Speed Airborne Velocity frame
/// from speed (knots), heading (degrees `[0, 360)`), and vertical rate (ft/min).
pub fn encode_airborne_velocity(
  icao24 : Int32,
  speed_kt : Double,
  heading_deg : Double,
  vertical_rate_fpm : Int32,
  gnss_baro_diff_ft~ : Int32? = None,
  capability~ : Int32 = 5,
) -> Array[Int32] {
  let bytes = make_df17_header(icao24, capability)
  let rad = heading_deg * @math.PI / 180.0
  let v_we = speed_kt * @math.sin(rad)
  let v_sn = speed_kt * @math.cos(rad)

  let ew_dir = if v_we < 0.0 { 1 } else { 0 }
  let ew_mag = v_we.abs().round().to_int()
  let ew_raw = if ew_mag > 1022 { 1023 } else { ew_mag + 1 }

  let ns_dir = if v_sn < 0.0 { 1 } else { 0 }
  let ns_mag = v_sn.abs().round().to_int()
  let ns_raw = if ns_mag > 1022 { 1023 } else { ns_mag + 1 }

  let vr_sign = if vertical_rate_fpm < 0 { 1 } else { 0 }
  let vr_abs = if vertical_rate_fpm < 0 {
    -vertical_rate_fpm
  } else {
    vertical_rate_fpm
  }
  let vr_steps = (vr_abs + 32) / 64
  let vr_raw = if vr_steps > 510 { 511 } else { vr_steps + 1 }

  // RTCA DO-260B Table 2-88: 0 = unavailable (None), 1 = 0 ft, 126 = 3125 ft, 127 = >3137.5 ft saturated.
  let (diff_sign, diff_raw) = match gnss_baro_diff_ft {
    None => (0, 0)
    Some(diff) => {
      let sign = if diff < 0 { 1 } else { 0 }
      let abs_ft = if diff < 0 { -diff } else { diff }
      if abs_ft > 3137 {
        (sign, 127)
      } else {
        let steps = (abs_ft + 12) / 25 + 1
        (sign, if steps > 126 { 126 } else { steps })
      }
    }
  }

  bytes[4] = (19 << 3) | 1 // TC=19, Subtype=1
  bytes[5] = (ew_dir << 2) | ((ew_raw >> 8) & 0x03)
  bytes[6] = ew_raw & 0xFF
  bytes[7] = (ns_dir << 7) | ((ns_raw >> 3) & 0x7F)
  bytes[8] = ((ns_raw & 0x07) << 5) |
    (1 << 4) | // Barometric VR source
    (vr_sign << 3) |
    ((vr_raw >> 6) & 0x07)
  bytes[9] = (vr_raw & 0x3F) << 2
  bytes[10] = (diff_sign << 7) | (diff_raw & 0x7F)
  @crc24.crc24_stamp(bytes)
}

///|
/// Encode a DF17 TC 28 Subtype 1 Aircraft Emergency / Priority Status + Mode-A Squawk frame.
pub fn encode_emergency_status(
  icao24 : Int32,
  emergency_code : Int32,
  squawk : String,
  capability~ : Int32 = 5,
) -> Array[Int32]? {
  match @icao.encode_id13_squawk(squawk) {
    None => None
    Some(id13) => {
      let bytes = make_df17_header(icao24, capability)
      bytes[4] = (28 << 3) | 1
      bytes[5] = ((emergency_code & 0x07) << 5) | ((id13 >> 8) & 0x1F)
      bytes[6] = id13 & 0xFF
      Some(@crc24.crc24_stamp(bytes))
    }
  }
}

///|
/// Encode a DF17 TC 29 Subtype 1 Target State & Status frame (MCP/FCU altitude, QNH hPa, autopilot).
pub fn encode_target_state(
  icao24 : Int32,
  selected_alt_ft : Int32,
  qnh_hpa : Double,
  selected_heading_deg : Double?,
  autopilot~ : Bool = true,
  vnav~ : Bool = true,
  alt_hold~ : Bool = false,
  approach~ : Bool = false,
  lnav~ : Bool = true,
  tcas_operational~ : Bool = true,
  capability~ : Int32 = 5,
) -> Array[Int32] {
  let bytes = make_df17_header(icao24, capability)
  let alt_raw = if selected_alt_ft <= 0 {
    1
  } else {
    let v = (selected_alt_ft + 16) / 32 + 1
    if v > 2047 {
      2047
    } else {
      v
    }
  }
  let baro_raw = {
    let v = ((qnh_hpa - 800.0) / 0.8).round().to_int() + 1
    if v < 1 {
      1
    } else if v > 511 {
      511
    } else {
      v
    }
  }
  let (hdg_status, hdg_raw) = match selected_heading_deg {
    Some(h) => {
      let norm = if h < 0.0 {
        h + 360.0
      } else if h >= 360.0 {
        h - 360.0
      } else {
        h
      }
      let v = (norm * 256.0 / 180.0).round().to_int() & 0x1FF
      (1, v)
    }
    None => (0, 0)
  }
  // RTCA DO-260B §2.2.3.2.7.1 (BDS 6,2):
  // Default integrity fields: NACp = 10 (0b1010), NIC_baro = 1, SIL = 3 (0b11).
  let nac_p = 10
  let nic_baro = 1
  let sil = 3
  let mut b9 = ((nac_p & 0x07) << 5) |
    (nic_baro << 4) |
    ((sil & 0x03) << 2) |
    0x02 // bit 1 = mode status valid
  if autopilot {
    b9 = b9 | 0x01
  }
  let mut b10 = 0
  if vnav {
    b10 = b10 | 0x80
  }
  if alt_hold {
    b10 = b10 | 0x40
  }
  if approach {
    b10 = b10 | 0x10
  }
  if tcas_operational {
    b10 = b10 | 0x08
  }
  if lnav {
    b10 = b10 | 0x04
  }

  bytes[4] = (29 << 3) | (1 << 1) // TC=29, subtype=1
  bytes[5] = (alt_raw >> 4) & 0x7F
  bytes[6] = ((alt_raw & 0x0F) << 4) | ((baro_raw >> 5) & 0x0F)
  bytes[7] = ((baro_raw & 0x1F) << 3) |
    (hdg_status << 2) |
    ((hdg_raw >> 7) & 0x03)
  bytes[8] = ((hdg_raw & 0x7F) << 1) | ((nac_p >> 3) & 0x01)
  bytes[9] = b9
  bytes[10] = b10
  @crc24.crc24_stamp(bytes)
}

///|
/// Simulated aircraft profile used to generate realistic multi-aircraft DF17 hex streams.
#derive(Eq, Debug)
pub(all) struct SimAircraft {
  icao24 : Int32
  callsign : String
  category : Int32
  lat : Double
  lon : Double
  altitude_ft : Int32
  speed_kt : Double
  heading_deg : Double
  vertical_rate_fpm : Int32
  squawk : String
  emergency_code : Int32
  selected_alt_ft : Int32
}

///|
/// Generate a realistic Pearl River Delta (Shenzhen SZX / Hong Kong HKG / Guangzhou CAN)
/// airspace fleet snapshot, including two converging aircraft that trigger TCAS CPA/TCPA alerts!
pub fn default_prd_fleet() -> Array[SimAircraft] {
  [
    {
      icao24: 0x780A12, // China Southern (B-)
      callsign: "CSN301",
      category: 5, // Heavy
      lat: 22.610,
      lon: 113.720,
      altitude_ft: 24000,
      speed_kt: 430.0,
      heading_deg: 90.0, // Eastbound
      vertical_rate_fpm: 0,
      squawk: "2145",
      emergency_code: 0,
      selected_alt_ft: 24000,
    },
    {
      icao24: 0x780B44, // Air China (B-) — converging with CSN301!
      callsign: "CCA981",
      category: 5, // Heavy
      lat: 22.628,
      lon: 113.940,
      altitude_ft: 24200,
      speed_kt: 420.0,
      heading_deg: 266.0, // Westbound
      vertical_rate_fpm: -128,
      squawk: "3210",
      emergency_code: 0,
      selected_alt_ft: 24000,
    },
    {
      icao24: 0x780291, // Shenzhen Airlines
      callsign: "CSZ9108",
      category: 3, // Large
      lat: 22.745,
      lon: 113.860,
      altitude_ft: 11800,
      speed_kt: 285.0,
      heading_deg: 195.0,
      vertical_rate_fpm: -1408,
      squawk: "4512",
      emergency_code: 0,
      selected_alt_ft: 6000,
    },
    {
      icao24: 0x780E88, // Cathay Pacific (Hong Kong)
      callsign: "CPA882",
      category: 5,
      lat: 22.330,
      lon: 113.915,
      altitude_ft: 8400,
      speed_kt: 260.0,
      heading_deg: 42.0,
      vertical_rate_fpm: 1920,
      squawk: "1402",
      emergency_code: 0,
      selected_alt_ft: 32000,
    },
    {
      icao24: 0x76CD05, // Singapore Airlines
      callsign: "SIA856",
      category: 5,
      lat: 22.420,
      lon: 114.210,
      altitude_ft: 35000,
      speed_kt: 472.0,
      heading_deg: 315.0,
      vertical_rate_fpm: 0,
      squawk: "5071",
      emergency_code: 0,
      selected_alt_ft: 35000,
    },
    {
      icao24: 0x841A2C, // ANA Japan — medical priority flight
      callsign: "ANA811",
      category: 5,
      lat: 22.880,
      lon: 114.180,
      altitude_ft: 29000,
      speed_kt: 455.0,
      heading_deg: 225.0,
      vertical_rate_fpm: -896,
      squawk: "7700",
      emergency_code: 1,
      selected_alt_ft: 10000,
    },
  ]
}

///|
/// Emit a complete burst of authentic CRC-24-valid DF17 hex frames (ID, Even Pos, Odd Pos,
/// Velocity, Emergency/Squawk, Target State) for a simulated aircraft at time offset `dt_sec`.
pub fn emit_aircraft_burst_hex(
  ac : SimAircraft,
  dt_sec : Double,
) -> Array[String] {
  let dist_nm = ac.speed_kt * (dt_sec / 3600.0)
  let pos = @cpr.destination_point(
    { lat: ac.lat, lon: ac.lon, },
    ac.heading_deg,
    dist_nm,
  )
  let alt = ac.altitude_ft +
    (ac.vertical_rate_fpm.to_double() * (dt_sec / 60.0)).to_int()
  let alt_clamped = if alt < 1000 { 1000 } else { alt }

  let f_id = encode_identification(
    ac.icao24,
    ac.callsign,
    category_code=ac.category,
  )
  let f_even = encode_airborne_position(
    ac.icao24,
    pos.lat,
    pos.lon,
    alt_clamped,
    false,
  )
  let f_odd = encode_airborne_position(
    ac.icao24,
    pos.lat,
    pos.lon,
    alt_clamped,
    true,
  )
  let f_vel = encode_airborne_velocity(
    ac.icao24,
    ac.speed_kt,
    ac.heading_deg,
    ac.vertical_rate_fpm,
  )
  let f_tss = encode_target_state(
    ac.icao24,
    ac.selected_alt_ft,
    1013.2,
    Some(ac.heading_deg),
  )

  let out : Array[String] = [
    @crc24.bytes_to_hex(f_id),
    @crc24.bytes_to_hex(f_even),
    @crc24.bytes_to_hex(f_odd),
    @crc24.bytes_to_hex(f_vel),
    @crc24.bytes_to_hex(f_tss),
  ]
  match encode_emergency_status(ac.icao24, ac.emergency_code, ac.squawk) {
    Some(f_emg) => out.push(@crc24.bytes_to_hex(f_emg))
    None => ()
  }
  out
}
