///|
/// TCAS / ATC separation conflict severity level.
#derive(Eq, Debug)
pub(all) enum ConflictSeverity {
  /// Immediate violation of standard radar separation (< 5 NM horizontal & < 1,000 ft vertical).
  LossOfSeparation
  /// TCAS Resolution Advisory threshold (imminent close encounter within 45s, < 2.0 NM, < 600 ft).
  ResolutionAdvisory
  /// TCAS Traffic Advisory threshold (converging within 90s, < 5.0 NM, < 1,000 ft).
  TrafficAdvisory
}

///|
/// 3D Closest Point of Approach (CPA) conflict report between two tracked aircraft.
#derive(Eq, Debug)
pub(all) struct ConflictAlert {
  icao_a : String
  callsign_a : String
  icao_b : String
  callsign_b : String
  severity : ConflictSeverity
  current_horizontal_nm : Double
  current_vertical_ft : Double
  cpa_horizontal_nm : Double
  cpa_vertical_ft : Double
  time_to_cpa_sec : Double
  closing_speed_kt : Double
}

///|
/// Compute the future time interval `[t_enter, t_exit]` within `[0, max_t]` where two aircraft
/// simultaneously breach both horizontal cylinder `rad_h_nm` and vertical slab `rad_v_ft`.
/// Handles pure vertical convergence (`rvx == 0, rvy == 0`) as well as crossing/climbing geometry.
fn breach_window_3d(
  dx_nm : Double,
  dy_nm : Double,
  dz_ft : Double,
  rvx : Double,
  rvy : Double,
  rvz_fps : Double,
  rad_h_nm : Double,
  rad_v_ft : Double,
  max_t : Double,
) -> (Double, Double)? {
  // 1. Horizontal quadratic inequality: (dx + rvx*t)^2 + (dy + rvy*t)^2 <= rad_h^2
  let a = rvx * rvx + rvy * rvy
  let c = dx_nm * dx_nm + dy_nm * dy_nm - rad_h_nm * rad_h_nm
  let (h_lo, h_hi) = if a < 1.0e-12 {
    if c <= 0.0 {
      (0.0, max_t)
    } else {
      return None
    }
  } else {
    let b = 2.0 * (dx_nm * rvx + dy_nm * rvy)
    let disc = b * b - 4.0 * a * c
    if disc < 0.0 {
      return None
    }
    let root = disc.sqrt()
    let t1 = (-b - root) / (2.0 * a)
    let t2 = (-b + root) / (2.0 * a)
    let lo = if t1 > 0.0 { t1 } else { 0.0 }
    let hi = if t2 < max_t { t2 } else { max_t }
    if lo > hi {
      return None
    }
    (lo, hi)
  }

  // 2. Vertical linear inequality: |dz + rvz*t| <= rad_v
  let (v_lo, v_hi) = if rvz_fps.abs() < 1.0e-9 {
    if dz_ft.abs() <= rad_v_ft {
      (0.0, max_t)
    } else {
      return None
    }
  } else {
    let u1 = (-rad_v_ft - dz_ft) / rvz_fps
    let u2 = (rad_v_ft - dz_ft) / rvz_fps
    let raw_lo = if u1 < u2 { u1 } else { u2 }
    let raw_hi = if u1 > u2 { u1 } else { u2 }
    let lo = if raw_lo > 0.0 { raw_lo } else { 0.0 }
    let hi = if raw_hi < max_t { raw_hi } else { max_t }
    if lo > hi {
      return None
    }
    (lo, hi)
  }

  let enter = if h_lo > v_lo { h_lo } else { v_lo }
  let leave = if h_hi < v_hi { h_hi } else { v_hi }
  if enter <= leave {
    Some((enter, leave))
  } else {
    None
  }
}

///|
/// Minimize normalized 3D RVSM separation `(H(t)/5 NM)^2 + (V(t)/1000 ft)^2` over `[t_min, t_max]`.
fn optimal_3d_tcpa(
  dx_nm : Double,
  dy_nm : Double,
  dz_ft : Double,
  rvx : Double,
  rvy : Double,
  rvz_fps : Double,
  t_min : Double,
  t_max : Double,
) -> Double {
  let inv_h2 = 1.0 / 25.0
  let inv_v2 = 1.0 / 1000000.0
  let denom = (rvx * rvx + rvy * rvy) * inv_h2 + rvz_fps * rvz_fps * inv_v2
  if denom < 1.0e-15 {
    t_min
  } else {
    let numer = (dx_nm * rvx + dy_nm * rvy) * inv_h2 + dz_ft * rvz_fps * inv_v2
    let t_star = -numer / denom
    if t_star < t_min {
      t_min
    } else if t_star > t_max {
      t_max
    } else {
      t_star
    }
  }
}

///|
/// Compute exact 3D linear-kinematic Closest Point of Approach (CPA) and Time to CPA (TCPA)
/// between two aircraft states using a local East-North-Up (ENU) nautical-mile tangent plane
/// and exact 3D cylinder-slab breach window intersection.
pub fn compute_pair_cpa(
  a : AircraftState,
  b : AircraftState,
  lookahead_sec~ : Double = 180.0,
) -> ConflictAlert? {
  let (pos_a, pos_b) = match (a.position, b.position) {
    (Some(pa), Some(pb)) => (pa, pb)
    _ => return None
  }
  let (alt_a, alt_b) = match (a.altitude_ft, b.altitude_ft) {
    (Some(aa), Some(ab)) => (aa.to_double(), ab.to_double())
    _ => return None
  }
  let cur_horiz = @cpr.distance_nm(pos_a, pos_b)
  let cur_vert = (alt_b - alt_a).abs()

  // Local ENU tangent-plane relative position (NM) from A to B (wrap longitude across +-180)
  let mid_lat_rad = (pos_a.lat + pos_b.lat) * 0.5 * @math.PI / 180.0
  let cos_lat = @math.cos(mid_lat_rad)
  let mut dlon = pos_b.lon - pos_a.lon
  if dlon > 180.0 {
    dlon -= 360.0
  } else if dlon < -180.0 {
    dlon += 360.0
  }
  let dx_nm = dlon * 60.0 * cos_lat
  let dy_nm = (pos_b.lat - pos_a.lat) * 60.0
  let dz_ft = alt_b - alt_a

  // Velocity vectors in NM/sec (horizontal) and ft/sec (vertical)
  let (vax, vay) = match (a.speed_kt, a.heading_deg) {
    (Some(s), Some(h)) => {
      let rad = h * @math.PI / 180.0
      (s / 3600.0 * @math.sin(rad), s / 3600.0 * @math.cos(rad))
    }
    _ => (0.0, 0.0)
  }
  let (vbx, vby) = match (b.speed_kt, b.heading_deg) {
    (Some(s), Some(h)) => {
      let rad = h * @math.PI / 180.0
      (s / 3600.0 * @math.sin(rad), s / 3600.0 * @math.cos(rad))
    }
    _ => (0.0, 0.0)
  }
  let rvx = vbx - vax
  let rvy = vby - vay
  let rvz_fps = (b.vertical_rate_fpm.unwrap_or(0) -
    a.vertical_rate_fpm.unwrap_or(0)).to_double() /
    60.0

  let ra_horizon = if lookahead_sec < 45.0 { lookahead_sec } else { 45.0 }
  let ta_horizon = if lookahead_sec < 90.0 { lookahead_sec } else { 90.0 }

  let hit : (ConflictSeverity, Double, Double)? = if cur_horiz < 5.0 &&
    cur_vert < 1000.0 {
    Some((LossOfSeparation, 0.0, lookahead_sec))
  } else {
    match
      breach_window_3d(
        dx_nm, dy_nm, dz_ft, rvx, rvy, rvz_fps, 2.0, 600.0, ra_horizon,
      ) {
      Some((lo, hi)) => Some((ResolutionAdvisory, lo, hi))
      None =>
        match
          breach_window_3d(
            dx_nm, dy_nm, dz_ft, rvx, rvy, rvz_fps, 5.0, 1000.0, ta_horizon,
          ) {
          Some((lo, hi)) => Some((TrafficAdvisory, lo, hi))
          None => None
        }
    }
  }

  match hit {
    Some((sev, t_lo, t_hi)) => {
      let tcpa = optimal_3d_tcpa(
        dx_nm, dy_nm, dz_ft, rvx, rvy, rvz_fps, t_lo, t_hi,
      )
      let cpa_x = dx_nm + rvx * tcpa
      let cpa_y = dy_nm + rvy * tcpa
      let cpa_horiz = (cpa_x * cpa_x + cpa_y * cpa_y).sqrt()
      let cpa_vert = (dz_ft + rvz_fps * tcpa).abs()
      let closing_kt = if cur_horiz < 1.0e-6 {
        0.0
      } else {
        -(dx_nm * rvx + dy_nm * rvy) / cur_horiz * 3600.0
      }
      Some({
        icao_a: a.icao24_hex,
        callsign_a: a.callsign.unwrap_or(a.icao24_hex),
        icao_b: b.icao24_hex,
        callsign_b: b.callsign.unwrap_or(b.icao24_hex),
        severity: sev,
        current_horizontal_nm: cur_horiz,
        current_vertical_ft: cur_vert,
        cpa_horizontal_nm: cpa_horiz,
        cpa_vertical_ft: cpa_vert,
        time_to_cpa_sec: tcpa,
        closing_speed_kt: closing_kt,
      })
    }
    None => None
  }
}

///|
/// Scan all pairwise combinations of active airborne aircraft in `AirspaceTracker`
/// and return all active Loss of Separation, TCAS RA, and TCAS TA conflict alerts,
/// sorted by severity and shortest time-to-CPA.
pub fn AirspaceTracker::detect_conflicts(
  self : AirspaceTracker,
  lookahead_sec~ : Double = 180.0,
) -> Array[ConflictAlert] {
  let list = self.list_aircraft()
  let alerts : Array[ConflictAlert] = []
  let n = list.length()
  for i = 0; i < n; i = i + 1 {
    if list[i].on_ground {
      continue
    }
    for j = i + 1; j < n; j = j + 1 {
      if list[j].on_ground {
        continue
      }
      match compute_pair_cpa(list[i], list[j], lookahead_sec~) {
        Some(alert) => alerts.push(alert)
        None => ()
      }
    }
  }
  alerts.sort_by(fn(x, y) {
    let rx = match x.severity {
      LossOfSeparation => 0
      ResolutionAdvisory => 1
      TrafficAdvisory => 2
    }
    let ry = match y.severity {
      LossOfSeparation => 0
      ResolutionAdvisory => 1
      TrafficAdvisory => 2
    }
    if rx != ry {
      rx.compare(ry)
    } else {
      x.time_to_cpa_sec.compare(y.time_to_cpa_sec)
    }
  })
  alerts
}
