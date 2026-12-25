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
/// Compute exact 3D linear-kinematic Closest Point of Approach (CPA) and Time to CPA (TCPA)
/// between two aircraft states using a local East-North-Up (ENU) nautical-mile tangent plane.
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

  // Time to horizontal CPA: t* = - (r . v) / (v . v)
  let v_sq = rvx * rvx + rvy * rvy
  let tcpa = if v_sq < 1.0e-12 {
    0.0
  } else {
    let raw_t = -(dx_nm * rvx + dy_nm * rvy) / v_sq
    if raw_t < 0.0 {
      0.0
    } else if raw_t > lookahead_sec {
      lookahead_sec
    } else {
      raw_t
    }
  }

  let cpa_x = dx_nm + rvx * tcpa
  let cpa_y = dy_nm + rvy * tcpa
  let cpa_horiz = (cpa_x * cpa_x + cpa_y * cpa_y).sqrt()
  let cpa_vert = (dz_ft + rvz_fps * tcpa).abs()

  // Instantaneous horizontal closing speed in knots (positive when converging)
  let closing_kt = if cur_horiz < 1.0e-6 {
    0.0
  } else {
    -(dx_nm * rvx + dy_nm * rvy) / cur_horiz * 3600.0
  }

  let severity : ConflictSeverity? = if cur_horiz < 5.0 && cur_vert < 1000.0 {
    Some(LossOfSeparation)
  } else if tcpa <= 45.0 && cpa_horiz < 2.0 && cpa_vert < 600.0 {
    Some(ResolutionAdvisory)
  } else if tcpa <= 90.0 && cpa_horiz < 5.0 && cpa_vert < 1000.0 {
    Some(TrafficAdvisory)
  } else {
    None
  }

  match severity {
    Some(sev) =>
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
