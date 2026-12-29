///|
/// A timestamped geographic + barometric trail sample for an aircraft trajectory.
#derive(Eq, Debug)
pub(all) struct TrailPoint {
  lat : Double
  lon : Double
  altitude_ft : Int32?
  timestamp_ms : Int64
}

///|
/// Pending 17-bit CPR frame cached awaiting its complementary even/odd partner.
#derive(Eq, Debug)
pub(all) struct CprSlot {
  lat_cpr : Int32
  lon_cpr : Int32
  timestamp_ms : Int64
  surface : Bool
}

///|
/// Live fused state of a tracked aircraft inside `AirspaceTracker`.
#derive(Eq, Debug)
pub(all) struct AircraftState {
  icao24 : Int32
  icao24_hex : String
  country : String
  mut callsign : String?
  mut category : @decoder.AircraftCategory
  mut position : @cpr.GeoPoint?
  mut altitude_ft : Int32?
  mut selected_alt_ft : Int32?
  mut qnh_hpa : Double?
  mut speed_kt : Double?
  mut heading_deg : Double?
  mut vertical_rate_fpm : Int32?
  mut squawk : String?
  mut emergency : @decoder.EmergencyState
  mut on_ground : Bool
  mut adsb_version : Int32?
  mut nic_radius_nm : Double?
  mut last_snr_db : Double?
  mut last_rssi_dbfs : Double?
  mut last_seen_ms : Int64
  mut message_count : Int32
  mut cpr_even : CprSlot?
  mut cpr_odd : CprSlot?
  trail : Array[TrailPoint]
}

///|
/// Receiver ingestion & error-correction telemetry counters.
#derive(Eq, Debug)
pub(all) struct TrackerStats {
  mut total_frames : Int32
  mut valid_frames : Int32
  mut fec_recovered_frames : Int32
  mut invalid_frames : Int32
  mut cpr_global_fixes : Int32
  mut cpr_local_fixes : Int32
  mut sbs1_messages : Int32
}

///|
/// Stateful multi-aircraft 1090MHz Mode-S / ADS-B airspace tracker.
pub struct AirspaceTracker {
  receiver_pos : @cpr.GeoPoint?
  receiver_alt_ft : Double
  max_trail_points : Int32
  cpr_pair_window_ms : Int64
  aircraft : Map[Int32, AircraftState]
  stats : TrackerStats
}

///|
/// Create a new `AirspaceTracker` with an optional ground receiver coordinate
/// (enabling single-frame Local CPR decoding and slant-range metrics).
pub fn AirspaceTracker::new(
  receiver_pos~ : @cpr.GeoPoint? = None,
  receiver_alt_ft~ : Double = 100.0,
  max_trail_points~ : Int32 = 64,
  cpr_pair_window_ms~ : Int64 = 10000L,
) -> AirspaceTracker {
  {
    receiver_pos,
    receiver_alt_ft,
    max_trail_points,
    cpr_pair_window_ms,
    aircraft: Map([], capacity=32),
    stats: {
      total_frames: 0,
      valid_frames: 0,
      fec_recovered_frames: 0,
      invalid_frames: 0,
      cpr_global_fixes: 0,
      cpr_local_fixes: 0,
      sbs1_messages: 0,
    },
  }
}

///|
fn AirspaceTracker::get_or_create(
  self : AirspaceTracker,
  icao24 : Int32,
  now_ms : Int64,
  country~ : String = "",
) -> AircraftState {
  match self.aircraft.get(icao24) {
    Some(st) => st
    None => {
      let resolved_country = if country.length() > 0 {
        country
      } else {
        @icao.country_name(icao24)
      }
      let st : AircraftState = {
        icao24,
        icao24_hex: @icao.format_icao24(icao24),
        country: resolved_country,
        callsign: None,
        category: @decoder.AircraftCategory::NoInfo,
        position: None,
        altitude_ft: None,
        selected_alt_ft: None,
        qnh_hpa: None,
        speed_kt: None,
        heading_deg: None,
        vertical_rate_fpm: None,
        squawk: None,
        emergency: @decoder.EmergencyState::NoEmergency,
        on_ground: false,
        adsb_version: None,
        nic_radius_nm: None,
        last_snr_db: None,
        last_rssi_dbfs: None,
        last_seen_ms: now_ms,
        message_count: 0,
        cpr_even: None,
        cpr_odd: None,
        trail: [],
      }
      self.aircraft.set(icao24, st)
      st
    }
  }
}

///|
fn AirspaceTracker::record_position(
  self : AirspaceTracker,
  st : AircraftState,
  pt : @cpr.GeoPoint,
  now_ms : Int64,
) -> Unit {
  // Reject unphysical CPR jumps using the previous POSITION timestamp (not last_seen_ms,
  // which can be refreshed by intervening non-position velocity/ident/Comm-B frames).
  match st.position {
    Some(prev) => {
      let prev_pos_ms = if st.trail.length() > 0 {
        st.trail[st.trail.length() - 1].timestamp_ms
      } else {
        st.last_seen_ms
      }
      let dt_s = (now_ms - prev_pos_ms).to_double() / 1000.0
      let jump_nm = @cpr.distance_nm(prev, pt)
      if dt_s <= 0.0 {
        if jump_nm > 50.0 {
          return
        }
      } else if dt_s < 30.0 && jump_nm > 10.0 {
        let implied_kt = jump_nm / (dt_s / 3600.0)
        if implied_kt > 1500.0 {
          return
        }
      }
    }
    None => ()
  }
  st.position = Some(pt)
  st.trail.push({
    lat: pt.lat,
    lon: pt.lon,
    altitude_ft: st.altitude_ft,
    timestamp_ms: now_ms,
  })
  if st.trail.length() > self.max_trail_points {
    let _ = st.trail.remove(0)
  }
}

///|
fn AirspaceTracker::update_cpr(
  self : AirspaceTracker,
  st : AircraftState,
  odd : Bool,
  lat_cpr : Int32,
  lon_cpr : Int32,
  surface : Bool,
  now_ms : Int64,
) -> Unit {
  // Ignore stale out-of-order CPR frames older than the cached slot of the same parity
  let existing = if odd { st.cpr_odd } else { st.cpr_even }
  match existing {
    Some(prev) => if now_ms < prev.timestamp_ms { return }
    None => ()
  }
  let slot : CprSlot = { lat_cpr, lon_cpr, timestamp_ms: now_ms, surface, }
  if odd {
    st.cpr_odd = Some(slot)
  } else {
    st.cpr_even = Some(slot)
  }
  let ref_pt = match st.position {
    Some(p) => Some(p)
    None => self.receiver_pos
  }
  // 1. Try Global CPR pair when both even and odd slots exist within pairing window
  match (st.cpr_even, st.cpr_odd) {
    (Some(ev), Some(od)) => {
      let delta = if ev.timestamp_ms >= od.timestamp_ms {
        ev.timestamp_ms - od.timestamp_ms
      } else {
        od.timestamp_ms - ev.timestamp_ms
      }
      if delta <= self.cpr_pair_window_ms &&
        ev.surface == surface &&
        od.surface == surface {
        let even_newer = ev.timestamp_ms >= od.timestamp_ms
        let solved = if !surface {
          @cpr.decode_global_airborne(
            ev.lat_cpr,
            ev.lon_cpr,
            od.lat_cpr,
            od.lon_cpr,
            even_newer,
          )
        } else {
          match ref_pt {
            Some(rp) =>
              @cpr.decode_global_surface(
                ev.lat_cpr,
                ev.lon_cpr,
                od.lat_cpr,
                od.lon_cpr,
                rp.lat,
                rp.lon,
                even_newer,
              )
            None => None
          }
        }
        match solved {
          Some(pt) => {
            self.stats.cpr_global_fixes += 1
            self.record_position(st, pt, now_ms)
            return
          }
          None => ()
        }
      }
    }
    _ => ()
  }
  // 2. Fallback to Local CPR using aircraft's previous fix or ground receiver position
  match ref_pt {
    Some(rp) => {
      let pt = if surface {
        @cpr.decode_local_surface(rp.lat, rp.lon, lat_cpr, lon_cpr, odd)
      } else {
        @cpr.decode_local_airborne(rp.lat, rp.lon, lat_cpr, lon_cpr, odd)
      }
      self.stats.cpr_local_fixes += 1
      self.record_position(st, pt, now_ms)
    }
    None => ()
  }
}

///|
fn AirspaceTracker::apply_adsb_message(
  self : AirspaceTracker,
  st : AircraftState,
  msg : @decoder.AdsbMessage,
  now_ms : Int64,
) -> Unit {
  match msg {
    Identification(category~, callsign~, ..) => {
      if callsign.length() > 0 {
        st.callsign = Some(callsign)
      }
      if category != @decoder.AircraftCategory::NoInfo {
        st.category = category
      }
    }
    SurfacePosition(ground_speed_kt~, track_deg~, odd~, lat_cpr~, lon_cpr~, ..) => {
      set_on_ground(st, true)
      st.altitude_ft = Some(0)
      match ground_speed_kt {
        Some(s) => st.speed_kt = Some(s)
        None => ()
      }
      match track_deg {
        Some(t) => st.heading_deg = Some(t)
        None => ()
      }
      self.update_cpr(st, odd, lat_cpr, lon_cpr, true, now_ms)
    }
    AirbornePosition(
      type_code~,
      altitude_ft~,
      odd~,
      lat_cpr~,
      lon_cpr~,
      nic_radius_nm~,
      ..
    ) => {
      set_on_ground(st, false)
      match altitude_ft {
        Some(a) => st.altitude_ft = Some(a)
        None => ()
      }
      match nic_radius_nm {
        Some(r) => st.nic_radius_nm = Some(r)
        None => ()
      }
      // Filter faulty TC 15 reports (zero alt, zero lon, zero lat LSB) seen on some transponders
      let faulty_tc15 = type_code == 15 &&
        altitude_ft is None &&
        lon_cpr == 0 &&
        (lat_cpr & 0x0FFF) == 0
      if !faulty_tc15 {
        self.update_cpr(st, odd, lat_cpr, lon_cpr, false, now_ms)
      }
    }
    AirborneVelocity(speed_kt~, heading_deg~, vertical_rate_fpm~, ..) => {
      set_on_ground(st, false)
      match speed_kt {
        Some(s) => st.speed_kt = Some(s)
        None => ()
      }
      match heading_deg {
        Some(h) => st.heading_deg = Some(h)
        None => ()
      }
      match vertical_rate_fpm {
        Some(vr) => st.vertical_rate_fpm = Some(vr)
        None => ()
      }
    }
    TestMessage(squawk~, ..) =>
      match squawk {
        Some(sq) => apply_squawk(st, sq)
        None => ()
      }
    AircraftStatus(emergency~, squawk~, ..) => {
      match squawk {
        Some(sq) => apply_squawk(st, sq)
        None => ()
      }
      if emergency != @decoder.EmergencyState::NoEmergency ||
        (match squawk {
          Some(sq) => @icao.classify_squawk(sq) == @icao.Normal
          None => true
        }) {
        st.emergency = emergency
      }
    }
    AcasRaBroadcast(..) => ()
    TargetStateStatus(selected_alt_ft~, qnh_hpa~, ..) => {
      match selected_alt_ft {
        Some(a) => st.selected_alt_ft = Some(a)
        None => ()
      }
      match qnh_hpa {
        Some(q) => st.qnh_hpa = Some(q)
        None => ()
      }
    }
    OperationalStatus(adsb_version~, ..) => st.adsb_version = Some(adsb_version)
    UnknownAdsb(..) => ()
  }
}

///|
fn apply_commb_message(st : AircraftState, msg : @decoder.CommBMessage) -> Unit {
  match msg {
    Bds10(..) => ()
    Bds17(..) => ()
    Bds20(callsign~) => st.callsign = Some(callsign)
    Bds30(..) => ()
    Bds44(..) => ()
    Bds45(..) => ()
    Bds40(mcp_alt_ft~, fms_alt_ft~, qnh_hpa~, ..) => {
      match mcp_alt_ft {
        Some(a) => st.selected_alt_ft = Some(a)
        None =>
          match fms_alt_ft {
            Some(a) => st.selected_alt_ft = Some(a)
            None => ()
          }
      }
      match qnh_hpa {
        Some(q) => st.qnh_hpa = Some(q)
        None => ()
      }
    }
    Bds50(true_track_deg~, ground_speed_kt~, ..) => {
      match true_track_deg {
        Some(trk) => st.heading_deg = Some(trk)
        None => ()
      }
      match ground_speed_kt {
        Some(gs) => st.speed_kt = Some(gs)
        None => ()
      }
    }
    Bds60(mag_heading_deg~, baro_vr_fpm~, inertial_vr_fpm~, ..) => {
      match mag_heading_deg {
        Some(h) => if st.heading_deg is None { st.heading_deg = Some(h) }
        None => ()
      }
      match inertial_vr_fpm {
        Some(vr) => st.vertical_rate_fpm = Some(vr)
        None =>
          match baro_vr_fpm {
            Some(vr) => st.vertical_rate_fpm = Some(vr)
            None => ()
          }
      }
    }
    UnknownCommB => ()
  }
}

///|
fn set_on_ground(st : AircraftState, on_ground : Bool) -> Unit {
  // Clear synthetic 0 ft taxi altitude on ground-to-air transition until real baro/GNSS alt arrives.
  if st.on_ground && !on_ground && st.altitude_ft == Some(0) {
    st.altitude_ft = None
  }
  st.on_ground = on_ground
}

///|
fn apply_squawk(st : AircraftState, squawk : String) -> Unit {
  st.squawk = Some(squawk)
  match @icao.classify_squawk(squawk) {
    @icao.GeneralEmergency =>
      st.emergency = @decoder.EmergencyState::GeneralEmergency
    @icao.RadioFailure =>
      st.emergency = @decoder.EmergencyState::NoCommunications
    @icao.Hijack => st.emergency = @decoder.EmergencyState::UnlawfulInterference
    @icao.Normal =>
      match st.emergency {
        @decoder.EmergencyState::GeneralEmergency
        | @decoder.EmergencyState::NoCommunications
        | @decoder.EmergencyState::UnlawfulInterference =>
          st.emergency = @decoder.EmergencyState::NoEmergency
        _ => ()
      }
  }
}

///|
fn parse_sbs_flag(s : String) -> Bool? {
  match s {
    "1" | "-1" | "true" | "True" | "TRUE" => Some(true)
    "0" | "false" | "False" | "FALSE" => Some(false)
    _ => None
  }
}

///|
/// Update `on_ground` from Mode-S Capability (DF11/DF17 CA): 4 = ground, 5 = airborne.
fn apply_capability(st : AircraftState, ca : Int32) -> Unit {
  if ca == 4 {
    set_on_ground(st, true)
  } else if ca == 5 {
    set_on_ground(st, false)
  }
}

///|
/// Update `on_ground` from Mode-S Flight Status (DF4/5/20/21 FS): 0/2 = airborne, 1/3 = ground.
fn apply_flight_status(st : AircraftState, fs : Int32) -> Unit {
  if fs == 1 || fs == 3 {
    set_on_ground(st, true)
  } else if fs == 0 || fs == 2 {
    set_on_ground(st, false)
  }
}

///|
fn resolve_commb_with_track(
  st : AircraftState,
  frame : @decoder.DecodedFrame,
  fallback : @decoder.CommBMessage,
) -> @decoder.CommBMessage {
  // Deterministic header/bitmap registers (BDS 1,0 / 1,7 / 2,0 / 3,0 / 4,0) need no track re-scoring.
  match fallback {
    Bds50(..) | Bds60(..) => ()
    _ => return fallback
  }
  if st.speed_kt is None &&
    st.heading_deg is None &&
    st.vertical_rate_fpm is None {
    return fallback
  }
  match @crc24.hex_to_bytes(frame.raw_hex) {
    Some(bytes) =>
      @decoder.infer_commb_with_state(
        bytes,
        known_speed_kt=st.speed_kt,
        known_heading_deg=st.heading_deg,
        known_vr_fpm=st.vertical_rate_fpm,
      )
    None => fallback
  }
}

///|
/// Ingest a decoded Mode-S / ADS-B frame at timestamp `now_ms`.
pub fn AirspaceTracker::ingest_decoded(
  self : AirspaceTracker,
  frame : @decoder.DecodedFrame,
  now_ms : Int64,
) -> AircraftState {
  self.stats.valid_frames += 1
  if frame.fec_corrected_bit is Some(_) {
    self.stats.fec_recovered_frames += 1
  }
  let st = self.get_or_create(frame.icao24, now_ms, country=frame.country)
  st.message_count += 1
  match frame.payload {
    ExtendedSquitter(capability~, message~) => {
      apply_capability(st, capability)
      self.apply_adsb_message(st, message, now_ms)
    }
    TisbAdsr(message~, ..) => self.apply_adsb_message(st, message, now_ms)
    ShortAcas(vertical_status_ground~, altitude_ft~)
    | LongAcas(vertical_status_ground~, altitude_ft~) => {
      set_on_ground(st, vertical_status_ground)
      match altitude_ft {
        Some(a) => st.altitude_ft = Some(a)
        None => ()
      }
    }
    SurveillanceAltitude(flight_status~, altitude_ft~) => {
      apply_flight_status(st, flight_status)
      match altitude_ft {
        Some(a) => st.altitude_ft = Some(a)
        None => ()
      }
    }
    CommBAltitude(flight_status~, altitude_ft~, comm_b~) => {
      apply_flight_status(st, flight_status)
      match altitude_ft {
        Some(a) => st.altitude_ft = Some(a)
        None => ()
      }
      apply_commb_message(st, resolve_commb_with_track(st, frame, comm_b))
    }
    SurveillanceIdentity(flight_status~, squawk~) => {
      apply_flight_status(st, flight_status)
      apply_squawk(st, squawk)
    }
    CommBIdentity(flight_status~, squawk~, comm_b~) => {
      apply_flight_status(st, flight_status)
      apply_squawk(st, squawk)
      apply_commb_message(st, resolve_commb_with_track(st, frame, comm_b))
    }
    AllCallReply(capability~) => apply_capability(st, capability)
    OtherDownlink(..) => ()
  }
  if now_ms > st.last_seen_ms {
    st.last_seen_ms = now_ms
  }
  st
}

///|
/// Decode and ingest a raw hex / AVR Mode-S frame line at timestamp `now_ms`.
pub fn AirspaceTracker::ingest_hex(
  self : AirspaceTracker,
  hex : String,
  now_ms : Int64,
  enable_fec~ : Bool = true,
) -> Result[@decoder.DecodedFrame, @decoder.DecodeError] {
  self.stats.total_frames += 1
  match @decoder.decode_hex(hex, enable_fec~) {
    Ok(frame) => {
      let _ = self.ingest_decoded(frame, now_ms)
      Ok(frame)
    }
    Err(e) => {
      self.stats.invalid_frames += 1
      Err(e)
    }
  }
}

///|
/// Parse an integer from an ASCII decimal string (returns `None` if empty or invalid).
fn parse_int_simple(s : String) -> Int32? {
  let t = s.trim().to_owned()
  if t.length() == 0 {
    return None
  }
  let mut i = 0
  let mut sign = 1
  if t[0].to_int() == 45 {
    sign = -1
    i = 1
  } else if t[0].to_int() == 43 {
    i = 1
  }
  if i >= t.length() {
    return None
  }
  let mut acc = 0
  while i < t.length() {
    let c = t[i].to_int()
    if c < 48 || c > 57 {
      return None
    }
    acc = acc * 10 + (c - 48)
    i += 1
  }
  Some(acc * sign)
}

///|
/// Parse a floating-point decimal string (e.g. `22.6393`, `-122.379`).
fn parse_double_simple(s : String) -> Double? {
  let t = s.trim().to_owned()
  if t.length() == 0 {
    return None
  }
  let mut i = 0
  let mut sign = 1.0
  if t[0].to_int() == 45 {
    sign = -1.0
    i = 1
  } else if t[0].to_int() == 43 {
    i = 1
  }
  let mut whole = 0.0
  let mut frac = 0.0
  let mut div = 1.0
  let mut in_frac = false
  let mut saw_digit = false
  while i < t.length() {
    let c = t[i].to_int()
    if c == 46 && !in_frac {
      in_frac = true
    } else if c >= 48 && c <= 57 {
      saw_digit = true
      let d = (c - 48).to_double()
      if in_frac {
        div *= 10.0
        frac += d / div
      } else {
        whole = whole * 10.0 + d
      }
    } else {
      return None
    }
    i += 1
  }
  if !saw_digit {
    None
  } else {
    Some(sign * (whole + frac))
  }
}

///|
/// Ingest a BaseStation / SBS-1 CSV line (port 30003 standard format):
/// `MSG,<type>,<sess>,<ac>,<icao24>,<flt>,<dateG>,<timeG>,<dateL>,<timeL>,<callsign>,<alt>,<gs>,<trk>,<lat>,<lon>,<vr>,<squawk>,...`
pub fn AirspaceTracker::ingest_sbs1_line(
  self : AirspaceTracker,
  line : String,
  now_ms : Int64,
) -> Bool {
  let parts : Array[String] = []
  for sv in line.split(",") {
    parts.push(sv.trim().to_owned())
  }
  if parts.length() < 18 || parts[0] != "MSG" {
    return false
  }
  let icao24 = match @icao.parse_icao24(parts[4]) {
    Some(v) => v
    None => return false
  }
  let st = self.get_or_create(icao24, now_ms)
  st.message_count += 1
  self.stats.sbs1_messages += 1
  if parts[10].length() > 0 {
    st.callsign = Some(parts[10])
  }
  // Resolve ground state before altitude & trail recording so takeoff clears synthetic 0 ft taxi altitude
  if parts[1] == "2" {
    set_on_ground(st, true)
  }
  if parts.length() > 21 {
    match parse_sbs_flag(parts[21]) {
      Some(g) => set_on_ground(st, g)
      None => ()
    }
  }
  match parse_int_simple(parts[11]) {
    Some(a) => st.altitude_ft = Some(a)
    None => ()
  }
  match parse_double_simple(parts[12]) {
    Some(gs) => st.speed_kt = Some(gs)
    None => ()
  }
  match parse_double_simple(parts[13]) {
    Some(trk) => st.heading_deg = Some(trk)
    None => ()
  }
  match (parse_double_simple(parts[14]), parse_double_simple(parts[15])) {
    (Some(lat), Some(lon)) => self.record_position(st, { lat, lon, }, now_ms)
    _ => ()
  }
  match parse_int_simple(parts[16]) {
    Some(vr) => st.vertical_rate_fpm = Some(vr)
    None => ()
  }
  let mut sbs_normal_squawk = false
  if parts[17].length() == 4 {
    apply_squawk(st, parts[17])
    sbs_normal_squawk = @icao.classify_squawk(parts[17]) == @icao.Normal
  }
  // Field 20 (Emergency flag): BaseStation uses -1, dump1090/readsb uses 1; 0 clears when squawk is normal
  if parts.length() > 19 {
    match parse_sbs_flag(parts[19]) {
      Some(true) =>
        if st.emergency == @decoder.EmergencyState::NoEmergency {
          st.emergency = @decoder.EmergencyState::GeneralEmergency
        }
      Some(false) => {
        let cur_sq_emergency = match st.squawk {
          Some(sq) => @icao.classify_squawk(sq) != @icao.Normal
          None => false
        }
        if !cur_sq_emergency || sbs_normal_squawk {
          st.emergency = @decoder.EmergencyState::NoEmergency
        }
      }
      None => ()
    }
  }
  if now_ms > st.last_seen_ms {
    st.last_seen_ms = now_ms
  }
  true
}

///|
/// Evict aircraft that have not transmitted within `timeout_ms` relative to `now_ms`.
/// Returns the number of evicted aircraft.
pub fn AirspaceTracker::prune_stale(
  self : AirspaceTracker,
  now_ms : Int64,
  timeout_ms : Int64,
) -> Int32 {
  let stale : Array[Int32] = []
  for k, v in self.aircraft {
    if now_ms - v.last_seen_ms > timeout_ms {
      stale.push(k)
    }
  }
  for k in stale {
    self.aircraft.remove(k)
  }
  stale.length()
}

///|
/// Return all currently tracked aircraft sorted deterministically by ICAO24 address.
pub fn AirspaceTracker::list_aircraft(
  self : AirspaceTracker,
) -> Array[AircraftState] {
  let out : Array[AircraftState] = []
  for _, v in self.aircraft {
    out.push(v)
  }
  out.sort_by(fn(a, b) { a.icao24.compare(b.icao24) })
  out
}

///|
/// Look up a single tracked aircraft by its 24-bit ICAO address.
pub fn AirspaceTracker::get_aircraft(
  self : AirspaceTracker,
  icao24 : Int32,
) -> AircraftState? {
  self.aircraft.get(icao24)
}

///|
/// Return the current count of tracked aircraft.
pub fn AirspaceTracker::aircraft_count(self : AirspaceTracker) -> Int32 {
  self.aircraft.length()
}
