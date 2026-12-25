///|
/// ICAO Compact Position Reporting (CPR) constant NZ = 15 latitude zones per hemisphere.
pub const CPR_NZ : Double = 15.0

///|
/// Number of quantization steps in 17-bit CPR encoding (2^17 = 131072).
pub const CPR_MAX : Double = 131072.0

///|
/// Mean WGS-84 Earth radius in meters.
pub const EARTH_RADIUS_M : Double = 6371008.8

///|
/// Meters per international nautical mile.
pub const METERS_PER_NM : Double = 1852.0

///|
/// Meters per international foot.
pub const METERS_PER_FT : Double = 0.3048

///|
/// Decoded WGS-84 geographic coordinate in decimal degrees.
#derive(Eq, Debug)
pub(all) struct GeoPoint {
  lat : Double
  lon : Double
}

///|
/// Pair of 17-bit CPR encoded coordinates (even or odd).
#derive(Eq, Debug)
pub(all) struct CprEncoded {
  lat_cpr : Int32
  lon_cpr : Int32
  odd : Bool
}

///|
/// Mathematical Euclidean modulo returning a value in `[0, m)`.
fn mod_pos(x : Double, m : Double) -> Double {
  let r = x - (x / m).floor() * m
  if r < 0.0 {
    r + m
  } else {
    r
  }
}

///|
/// DO-260B §A.1.7.2 transition latitudes where `NL(lat)` steps down from 59 to 1.
let nl_boundaries : Array[Double] = [
  10.47047129996848, 14.828174368686794, 18.186263570713354, 21.029394926028463,
  23.545044865570706, 25.829247070587755, 27.938987101219045, 29.911356857318083,
  31.77209707681077, 33.53993436298484, 35.22899597796385, 36.85025107593526,
  38.41241892412256, 39.922566843338615, 41.38651832260239, 42.80914012243555,
  44.194549514192744, 45.546267226602346, 46.867332524987454, 48.160391280966216,
  49.42776439255687, 50.67150165553835, 51.893424691687684, 53.09516152796003,
  54.278174722729, 55.44378444495043, 56.59318756205918, 57.72747353866114,
  58.84763776148457, 59.954592766940294, 61.04917774246351, 62.13216659210329,
  63.20427479381928, 64.2661652256744, 65.31845309682089, 66.36171008382617,
  67.39646774084667, 68.4232202208333, 69.44242631144024, 70.454510749876,
  71.45986473028982, 72.45884544728945, 73.45177441667865, 74.43893415725137,
  75.42056256653356, 76.39684390794469, 77.36789461328188, 78.33374082922747,
  79.29428225456925, 80.24923213280512, 81.19801349271948, 82.13956980510606,
  83.07199444719814, 83.99173562980565, 84.89166190702085, 85.75541620944418,
  86.535369975121, 87.0,
]

///|
/// Compute the ICAO Doc 9871 `NL(lat)` number of longitude zones (1..59)
/// at a given latitude in degrees via binary search on the DO-260B table.
pub fn nl(lat : Double) -> Int32 {
  let abs_lat = lat.abs()
  if abs_lat < nl_boundaries[0] {
    return 59
  }
  if abs_lat > 87.0 {
    return 1
  }
  // Find first index i where abs_lat <= nl_boundaries[i] (so exactly 87.0 yields NL = 2)
  let mut lo = 0
  let mut hi = nl_boundaries.length()
  while lo < hi {
    let mid = (lo + hi) / 2
    if nl_boundaries[mid] < abs_lat {
      lo = mid + 1
    } else {
      hi = mid
    }
  }
  59 - lo
}

///|
/// Global Airborne CPR Decoding using an even frame (`F = 0`) and an odd frame (`F = 1`).
/// `even_newer`: `true` if the even frame arrived later (or at the same timestamp) than odd.
/// Returns `None` if the two frames straddle a latitude zone boundary (`NL(lat_e) != NL(lat_o)`)
/// or produce out-of-range coordinates.
pub fn decode_global_airborne(
  even_lat_cpr : Int32,
  even_lon_cpr : Int32,
  odd_lat_cpr : Int32,
  odd_lon_cpr : Int32,
  even_newer : Bool,
) -> GeoPoint? {
  let d_lat_e = 360.0 / (4.0 * CPR_NZ) // 6.0 deg
  let d_lat_o = 360.0 / (4.0 * CPR_NZ - 1.0) // 6.1016949... deg
  let lat_e_norm = even_lat_cpr.to_double() / CPR_MAX
  let lon_e_norm = even_lon_cpr.to_double() / CPR_MAX
  let lat_o_norm = odd_lat_cpr.to_double() / CPR_MAX
  let lon_o_norm = odd_lon_cpr.to_double() / CPR_MAX

  let j = (59.0 * lat_e_norm - 60.0 * lat_o_norm + 0.5).floor()
  let mut lat_e = d_lat_e * (mod_pos(j, 60.0) + lat_e_norm)
  let mut lat_o = d_lat_o * (mod_pos(j, 59.0) + lat_o_norm)
  if lat_e >= 270.0 {
    lat_e -= 360.0
  }
  if lat_o >= 270.0 {
    lat_o -= 360.0
  }
  if lat_e < -90.0 || lat_e > 90.0 || lat_o < -90.0 || lat_o > 90.0 {
    return None
  }

  let nl_e = nl(lat_e)
  let nl_o = nl(lat_o)
  if nl_e != nl_o {
    // Straddles a latitude transition boundary; cannot globally resolve longitude safely
    return None
  }

  let lat = if even_newer { lat_e } else { lat_o }
  let nl_val = nl_e
  let ni = if even_newer {
    if nl_val > 1 {
      nl_val
    } else {
      1
    }
  } else if nl_val - 1 > 1 {
    nl_val - 1
  } else {
    1
  }
  let d_lon = 360.0 / ni.to_double()
  let m = (lon_e_norm * (nl_val - 1).to_double() -
  lon_o_norm * nl_val.to_double() +
  0.5).floor()
  let lon_norm = if even_newer { lon_e_norm } else { lon_o_norm }
  let mut lon = d_lon * (mod_pos(m, ni.to_double()) + lon_norm)
  if lon >= 180.0 {
    lon -= 360.0
  }
  if lon < -180.0 {
    lon += 360.0
  }
  Some({ lat, lon, })
}

///|
/// Local Airborne CPR Decoding using a single frame (even or odd) and a reference point
/// within 180 NM (either the receiver location or the aircraft's previous known position).
pub fn decode_local_airborne(
  ref_lat : Double,
  ref_lon : Double,
  lat_cpr : Int32,
  lon_cpr : Int32,
  odd : Bool,
) -> GeoPoint {
  let d_lat = if odd {
    360.0 / (4.0 * CPR_NZ - 1.0)
  } else {
    360.0 / (4.0 * CPR_NZ)
  }
  let lat_norm = lat_cpr.to_double() / CPR_MAX
  let lon_norm = lon_cpr.to_double() / CPR_MAX

  let j = (ref_lat / d_lat).floor() +
    (mod_pos(ref_lat, d_lat) / d_lat - lat_norm + 0.5).floor()
  let lat = d_lat * (j + lat_norm)

  let nl_lat = nl(lat)
  let ni = if odd {
    if nl_lat - 1 > 1 {
      nl_lat - 1
    } else {
      1
    }
  } else if nl_lat > 1 {
    nl_lat
  } else {
    1
  }
  let d_lon = 360.0 / ni.to_double()
  let m = (ref_lon / d_lon).floor() +
    (mod_pos(ref_lon, d_lon) / d_lon - lon_norm + 0.5).floor()
  let mut lon = d_lon * (m + lon_norm)
  if lon >= 180.0 {
    lon -= 360.0
  }
  if lon < -180.0 {
    lon += 360.0
  }
  { lat, lon, }
}

///|
/// Global Surface CPR decoding from an even/odd pair plus a receiver reference.
/// Resolves the 90-degree latitude ambiguity and 4 longitude quadrants by nearest
/// circular distance to `(ref_lat, ref_lon)`. Returns `None` if `NL` zones mismatch.
pub fn decode_global_surface(
  even_lat_cpr : Int32,
  even_lon_cpr : Int32,
  odd_lat_cpr : Int32,
  odd_lon_cpr : Int32,
  ref_lat : Double,
  ref_lon : Double,
  even_newer : Bool,
) -> GeoPoint? {
  let d_lat_e = 90.0 / (4.0 * CPR_NZ)
  let d_lat_o = 90.0 / (4.0 * CPR_NZ - 1.0)
  let lat_e_norm = even_lat_cpr.to_double() / CPR_MAX
  let lon_e_norm = even_lon_cpr.to_double() / CPR_MAX
  let lat_o_norm = odd_lat_cpr.to_double() / CPR_MAX
  let lon_o_norm = odd_lon_cpr.to_double() / CPR_MAX

  let j = (59.0 * lat_e_norm - 60.0 * lat_o_norm + 0.5).floor()
  let lat_e_n = d_lat_e * (mod_pos(j, 60.0) + lat_e_norm)
  let lat_o_n = d_lat_o * (mod_pos(j, 59.0) + lat_o_norm)
  let lat_e_s = lat_e_n - 90.0
  let lat_o_s = lat_o_n - 90.0

  // Pick northern vs southern 90-deg zone by proximity to ref_lat (handles cross-equator refs)
  let dist_n = (ref_lat - (if even_newer { lat_e_n } else { lat_o_n })).abs()
  let dist_s = (ref_lat - (if even_newer { lat_e_s } else { lat_o_s })).abs()
  let (lat_e, lat_o) = if dist_s < dist_n {
    (lat_e_s, lat_o_s)
  } else {
    (lat_e_n, lat_o_n)
  }

  let nl_e = nl(lat_e)
  let nl_o = nl(lat_o)
  if nl_e != nl_o {
    return None
  }

  let lat = if even_newer { lat_e } else { lat_o }
  let ni = if even_newer {
    if nl_e > 1 {
      nl_e
    } else {
      1
    }
  } else if nl_e - 1 > 1 {
    nl_e - 1
  } else {
    1
  }
  let m = (lon_e_norm * (nl_e - 1).to_double() -
  lon_o_norm * nl_e.to_double() +
  0.5).floor()
  let lon_norm = if even_newer { lon_e_norm } else { lon_o_norm }
  let lon_base = 90.0 / ni.to_double() * (mod_pos(m, ni.to_double()) + lon_norm)

  // Pick the closest of the 4 90-degree longitude quadrants using circular wrap around +-180
  let mut best_lon = mod_pos(lon_base + 180.0, 360.0) - 180.0
  let mut best_dist = (mod_pos(best_lon - ref_lon + 180.0, 360.0) - 180.0).abs()
  let offsets : Array[Double] = [90.0, 180.0, 270.0]
  for q in offsets {
    let cand = mod_pos(lon_base + q + 180.0, 360.0) - 180.0
    let d = (mod_pos(cand - ref_lon + 180.0, 360.0) - 180.0).abs()
    if d < best_dist {
      best_dist = d
      best_lon = cand
    }
  }
  Some({ lat, lon: best_lon, })
}

///|
/// Local Surface CPR Decoding (valid within 45 NM of the airport/receiver reference point).
pub fn decode_local_surface(
  ref_lat : Double,
  ref_lon : Double,
  lat_cpr : Int32,
  lon_cpr : Int32,
  odd : Bool,
) -> GeoPoint {
  let d_lat = if odd {
    90.0 / (4.0 * CPR_NZ - 1.0)
  } else {
    90.0 / (4.0 * CPR_NZ)
  }
  let lat_norm = lat_cpr.to_double() / CPR_MAX
  let lon_norm = lon_cpr.to_double() / CPR_MAX

  let j = (ref_lat / d_lat).floor() +
    (mod_pos(ref_lat, d_lat) / d_lat - lat_norm + 0.5).floor()
  let lat = d_lat * (j + lat_norm)

  let nl_lat = nl(lat)
  let ni = if odd {
    if nl_lat - 1 > 1 {
      nl_lat - 1
    } else {
      1
    }
  } else if nl_lat > 1 {
    nl_lat
  } else {
    1
  }
  let d_lon = 90.0 / ni.to_double()
  let m = (ref_lon / d_lon).floor() +
    (mod_pos(ref_lon, d_lon) / d_lon - lon_norm + 0.5).floor()
  let mut lon = d_lon * (m + lon_norm)
  if lon >= 180.0 {
    lon -= 360.0
  }
  if lon < -180.0 {
    lon += 360.0
  }
  { lat, lon, }
}

///|
/// Encode a WGS-84 coordinate `(lat, lon)` into 17-bit Airborne CPR integers
/// for either even (`odd = false`) or odd (`odd = true`) transmission.
pub fn encode_airborne(lat : Double, lon : Double, odd : Bool) -> CprEncoded {
  let d_lat = if odd {
    360.0 / (4.0 * CPR_NZ - 1.0)
  } else {
    360.0 / (4.0 * CPR_NZ)
  }
  let yz = (CPR_MAX * (mod_pos(lat, d_lat) / d_lat) + 0.5).floor()
  let r_lat = d_lat * (yz / CPR_MAX + (lat / d_lat).floor())
  let nl_r = nl(r_lat)
  let ni = if odd {
    if nl_r - 1 > 1 {
      nl_r - 1
    } else {
      1
    }
  } else if nl_r > 1 {
    nl_r
  } else {
    1
  }
  let d_lon = 360.0 / ni.to_double()
  let xz = (CPR_MAX * (mod_pos(lon, d_lon) / d_lon) + 0.5).floor()
  let lat_cpr = yz.to_int() & 0x1FFFF
  let lon_cpr = xz.to_int() & 0x1FFFF
  { lat_cpr, lon_cpr, odd, }
}

///|
/// Great-circle Haversine distance between two WGS-84 points in nautical miles (NM).
pub fn distance_nm(a : GeoPoint, b : GeoPoint) -> Double {
  let deg2rad = @math.PI / 180.0
  let d_lat = (b.lat - a.lat) * deg2rad
  let d_lon = (b.lon - a.lon) * deg2rad
  let lat1 = a.lat * deg2rad
  let lat2 = b.lat * deg2rad
  let sin_dlat = @math.sin(d_lat / 2.0)
  let sin_dlon = @math.sin(d_lon / 2.0)
  let h = sin_dlat * sin_dlat +
    @math.cos(lat1) * @math.cos(lat2) * sin_dlon * sin_dlon
  let clamped = if h > 1.0 { 1.0 } else if h < 0.0 { 0.0 } else { h }
  let c = 2.0 * @math.atan2(clamped.sqrt(), (1.0 - clamped).sqrt())
  EARTH_RADIUS_M * c / METERS_PER_NM
}

///|
/// Great-circle Haversine distance in kilometers.
pub fn distance_km(a : GeoPoint, b : GeoPoint) -> Double {
  distance_nm(a, b) * 1.852
}

///|
/// Initial great-circle bearing from point `a` to point `b` in degrees `[0, 360)`.
pub fn bearing_deg(a : GeoPoint, b : GeoPoint) -> Double {
  let deg2rad = @math.PI / 180.0
  let lat1 = a.lat * deg2rad
  let lat2 = b.lat * deg2rad
  let d_lon = (b.lon - a.lon) * deg2rad
  let y = @math.sin(d_lon) * @math.cos(lat2)
  let x = @math.cos(lat1) * @math.sin(lat2) -
    @math.sin(lat1) * @math.cos(lat2) * @math.cos(d_lon)
  let brng = @math.atan2(y, x) * 180.0 / @math.PI
  mod_pos(brng, 360.0)
}

///|
/// Project a new WGS-84 point from `origin` along `bearing_deg` by `dist_nm` nautical miles.
pub fn destination_point(
  origin : GeoPoint,
  bearing_degrees : Double,
  dist_nm : Double,
) -> GeoPoint {
  let deg2rad = @math.PI / 180.0
  let rad2deg = 180.0 / @math.PI
  let angular = dist_nm * METERS_PER_NM / EARTH_RADIUS_M
  let brng = bearing_degrees * deg2rad
  let lat1 = origin.lat * deg2rad
  let lon1 = origin.lon * deg2rad
  let sin_lat2 = @math.sin(lat1) * @math.cos(angular) +
    @math.cos(lat1) * @math.sin(angular) * @math.cos(brng)
  let clamped = if sin_lat2 > 1.0 {
    1.0
  } else if sin_lat2 < -1.0 {
    -1.0
  } else {
    sin_lat2
  }
  let lat2 = @math.asin(clamped)
  let lon2 = lon1 +
    @math.atan2(
      @math.sin(brng) * @math.sin(angular) * @math.cos(lat1),
      @math.cos(angular) - @math.sin(lat1) * @math.sin(lat2),
    )
  let mut lon_deg = lon2 * rad2deg
  while lon_deg >= 180.0 {
    lon_deg -= 360.0
  }
  while lon_deg < -180.0 {
    lon_deg += 360.0
  }
  { lat: lat2 * rad2deg, lon: lon_deg, }
}

///|
/// 3D slant range (in NM) between receiver `(rx_pt, rx_alt_ft)` and aircraft `(ac_pt, ac_alt_ft)`.
pub fn slant_range_nm(
  rx_pt : GeoPoint,
  rx_alt_ft : Double,
  ac_pt : GeoPoint,
  ac_alt_ft : Double,
) -> Double {
  let horiz_nm = distance_nm(rx_pt, ac_pt)
  let vert_nm = (ac_alt_ft - rx_alt_ft) * METERS_PER_FT / METERS_PER_NM
  (horiz_nm * horiz_nm + vert_nm * vert_nm).sqrt()
}

///|
/// Theoretical 1090 MHz line-of-sight radio horizon in nautical miles
/// given receiver altitude `rx_alt_ft` and aircraft altitude `ac_alt_ft` (standard 4/3 Earth refraction).
pub fn radio_horizon_nm(rx_alt_ft : Double, ac_alt_ft : Double) -> Double {
  let h1 = if rx_alt_ft > 0.0 { rx_alt_ft } else { 0.0 }
  let h2 = if ac_alt_ft > 0.0 { ac_alt_ft } else { 0.0 }
  1.23 * (h1.sqrt() + h2.sqrt())
}
