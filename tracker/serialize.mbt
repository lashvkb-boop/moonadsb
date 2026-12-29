///|
fn json_escape(s : String) -> String {
  let sb = StringBuilder()
  sb.write_char('"')
  let len = s.length()
  for i = 0; i < len; i = i + 1 {
    let c = s[i].to_int()
    if c == 34 {
      sb.write_string("\\\"")
    } else if c == 92 {
      sb.write_string("\\\\")
    } else if c == 10 {
      sb.write_string("\\n")
    } else if c == 13 {
      sb.write_string("\\r")
    } else if c == 9 {
      sb.write_string("\\t")
    } else {
      sb.write_char(Int32::unsafe_to_char(c))
    }
  }
  sb.write_char('"')
  sb.to_string()
}

///|
fn fmt_num(v : Double, decimals : Int32) -> String {
  if v.is_nan() || v.is_inf() {
    return "0"
  }
  let scale = match decimals {
    1 => 10.0
    2 => 100.0
    3 => 1000.0
    4 => 10000.0
    5 => 100000.0
    _ => 100.0
  }
  let rounded = (v * scale).round() / scale
  let neg = rounded < 0.0
  let abs_v = rounded.abs()
  let scaled_int = (abs_v * scale + 0.5).floor().to_int64()
  let scale_i = scale.to_int64()
  let whole = scaled_int / scale_i
  let frac = scaled_int % scale_i
  let sb = StringBuilder()
  if neg && (whole != 0L || frac != 0L) {
    sb.write_char('-')
  }
  sb.write_string(whole.to_string())
  sb.write_char('.')
  let frac_str = frac.to_string()
  for _p = frac_str.length(); _p < decimals; _p = _p + 1 {
    sb.write_char('0')
  }
  sb.write_string(frac_str)
  sb.to_string()
}

///|
fn opt_int_json(v : Int32?) -> String {
  match v {
    Some(x) => x.to_string()
    None => "null"
  }
}

///|
fn opt_double_json(v : Double?, decimals : Int32) -> String {
  match v {
    Some(x) => fmt_num(x, decimals)
    None => "null"
  }
}

///|
fn opt_str_json(v : String?) -> String {
  match v {
    Some(s) => json_escape(s)
    None => "null"
  }
}

///|
fn category_label(c : @decoder.AircraftCategory) -> String {
  match c {
    NoInfo => "NoInfo"
    Light => "Light"
    Small => "Small"
    Large => "Large"
    HighVortexLarge => "HighVortexLarge"
    Heavy => "Heavy"
    HighPerformance => "HighPerformance"
    Rotorcraft => "Rotorcraft"
    GliderSailplane => "Glider"
    LighterThanAir => "LighterThanAir"
    Parachutist => "Parachutist"
    Ultralight => "Ultralight"
    UnmannedAerialVehicle => "UAV"
    SpaceVehicle => "SpaceVehicle"
    SurfaceEmergencyVehicle => "SurfaceEmergency"
    SurfaceServiceVehicle => "SurfaceService"
    PointObstacle => "PointObstacle"
    Reserved(_, _) => "Reserved"
  }
}

///|
fn emergency_label(e : @decoder.EmergencyState) -> String {
  match e {
    NoEmergency => "None"
    GeneralEmergency => "GeneralEmergency"
    LifeguardMedical => "Medical"
    MinimumFuel => "MinimumFuel"
    NoCommunications => "RadioFailure"
    UnlawfulInterference => "Hijack"
    DownedAircraft => "Downed"
    Reserved(_) => "Reserved"
  }
}

///|
fn severity_label(s : ConflictSeverity) -> String {
  match s {
    LossOfSeparation => "LOSS_OF_SEPARATION"
    ResolutionAdvisory => "TCAS_RA"
    TrafficAdvisory => "TCAS_TA"
  }
}

///|
fn adsb_message_json(msg : @decoder.AdsbMessage) -> String {
  let sb = StringBuilder()
  sb.write_char('{')
  match msg {
    Identification(type_code~, category~, callsign~) => {
      sb.write_string("\"kind\":\"Identification\"")
      sb.write_string(",\"type_code\":")
      sb.write_string(type_code.to_string())
      sb.write_string(",\"category\":")
      sb.write_string(json_escape(category_label(category)))
      sb.write_string(",\"callsign\":")
      sb.write_string(json_escape(callsign))
    }
    SurfacePosition(
      type_code~,
      ground_speed_kt~,
      track_deg~,
      odd~,
      lat_cpr~,
      lon_cpr~,
    ) => {
      sb.write_string("\"kind\":\"SurfacePosition\"")
      sb.write_string(",\"type_code\":")
      sb.write_string(type_code.to_string())
      sb.write_string(",\"ground_speed_kt\":")
      sb.write_string(opt_double_json(ground_speed_kt, 1))
      sb.write_string(",\"track_deg\":")
      sb.write_string(opt_double_json(track_deg, 1))
      sb.write_string(",\"cpr_odd\":")
      sb.write_string(if odd { "true" } else { "false" })
      sb.write_string(",\"lat_cpr\":")
      sb.write_string(lat_cpr.to_string())
      sb.write_string(",\"lon_cpr\":")
      sb.write_string(lon_cpr.to_string())
    }
    AirbornePosition(
      type_code~,
      altitude_ft~,
      altitude_kind~,
      odd~,
      lat_cpr~,
      lon_cpr~,
      nic_radius_nm~,
      ..
    ) => {
      let ak = match altitude_kind {
        Barometric => "Barometric"
        Gnss => "GNSS"
      }
      sb.write_string("\"kind\":\"AirbornePosition\"")
      sb.write_string(",\"type_code\":")
      sb.write_string(type_code.to_string())
      sb.write_string(",\"altitude_ft\":")
      sb.write_string(opt_int_json(altitude_ft))
      sb.write_string(",\"altitude_kind\":")
      sb.write_string(json_escape(ak))
      sb.write_string(",\"cpr_odd\":")
      sb.write_string(if odd { "true" } else { "false" })
      sb.write_string(",\"lat_cpr\":")
      sb.write_string(lat_cpr.to_string())
      sb.write_string(",\"lon_cpr\":")
      sb.write_string(lon_cpr.to_string())
      sb.write_string(",\"nic_radius_nm\":")
      sb.write_string(opt_double_json(nic_radius_nm, 3))
    }
    AirborneVelocity(
      subtype~,
      kind~,
      speed_kt~,
      heading_deg~,
      vertical_rate_fpm~,
      gnss_baro_diff_ft~,
      ..
    ) => {
      let vk = match kind {
        GroundSpeed => "GroundSpeed"
        IndicatedAirspeed => "IAS"
        TrueAirspeed => "TAS"
      }
      sb.write_string("\"kind\":\"AirborneVelocity\"")
      sb.write_string(",\"subtype\":")
      sb.write_string(subtype.to_string())
      sb.write_string(",\"velocity_kind\":")
      sb.write_string(json_escape(vk))
      sb.write_string(",\"speed_kt\":")
      sb.write_string(opt_double_json(speed_kt, 1))
      sb.write_string(",\"heading_deg\":")
      sb.write_string(opt_double_json(heading_deg, 2))
      sb.write_string(",\"vertical_rate_fpm\":")
      sb.write_string(opt_int_json(vertical_rate_fpm))
      sb.write_string(",\"gnss_baro_diff_ft\":")
      sb.write_string(opt_int_json(gnss_baro_diff_ft))
    }
    TestMessage(subtype~, squawk~) => {
      sb.write_string("\"kind\":\"TestMessage\"")
      sb.write_string(",\"subtype\":")
      sb.write_string(subtype.to_string())
      sb.write_string(",\"squawk\":")
      sb.write_string(opt_str_json(squawk))
    }
    AircraftStatus(subtype~, emergency~, squawk~) => {
      sb.write_string("\"kind\":\"AircraftStatus\"")
      sb.write_string(",\"subtype\":")
      sb.write_string(subtype.to_string())
      sb.write_string(",\"emergency\":")
      sb.write_string(json_escape(emergency_label(emergency)))
      sb.write_string(",\"squawk\":")
      sb.write_string(opt_str_json(squawk))
    }
    AcasRaBroadcast(subtype~, advisory~) => {
      sb.write_string("\"kind\":\"AcasRaBroadcast\"")
      sb.write_string(",\"subtype\":")
      sb.write_string(subtype.to_string())
      sb.write_string(",\"advisory\":")
      sb.write_string(commb_message_json(advisory))
    }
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
    ) => {
      sb.write_string("\"kind\":\"TargetStateStatus\"")
      sb.write_string(",\"subtype\":")
      sb.write_string(subtype.to_string())
      sb.write_string(",\"selected_alt_ft\":")
      sb.write_string(opt_int_json(selected_alt_ft))
      sb.write_string(",\"qnh_hpa\":")
      sb.write_string(opt_double_json(qnh_hpa, 1))
      sb.write_string(",\"selected_heading_deg\":")
      sb.write_string(opt_double_json(selected_heading_deg, 1))
      sb.write_string(",\"autopilot\":")
      sb.write_string(if autopilot { "true" } else { "false" })
      sb.write_string(",\"vnav\":")
      sb.write_string(if vnav { "true" } else { "false" })
      sb.write_string(",\"alt_hold\":")
      sb.write_string(if alt_hold { "true" } else { "false" })
      sb.write_string(",\"approach\":")
      sb.write_string(if approach { "true" } else { "false" })
      sb.write_string(",\"lnav\":")
      sb.write_string(if lnav { "true" } else { "false" })
      sb.write_string(",\"tcas_operational\":")
      sb.write_string(if tcas_operational { "true" } else { "false" })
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
    ) => {
      sb.write_string("\"kind\":\"OperationalStatus\"")
      sb.write_string(",\"subtype\":")
      sb.write_string(subtype.to_string())
      sb.write_string(",\"adsb_version\":")
      sb.write_string(adsb_version.to_string())
      sb.write_string(",\"nac_p\":")
      sb.write_string(nac_p.to_string())
      sb.write_string(",\"sil\":")
      sb.write_string(sil.to_string())
      sb.write_string(",\"nic_supplement\":")
      sb.write_string(nic_supplement.to_string())
      sb.write_string(",\"hrd\":")
      sb.write_string(if hrd_magnetic { "\"Magnetic\"" } else { "\"True\"" })
      sb.write_string(",\"nic_baro\":")
      sb.write_string(opt_int_json(nic_baro))
      sb.write_string(",\"sil_supplement\":")
      sb.write_string(opt_int_json(sil_supplement))
    }
    UnknownAdsb(type_code~) => {
      sb.write_string("\"kind\":\"UnknownAdsb\",\"type_code\":")
      sb.write_string(type_code.to_string())
    }
  }
  sb.write_char('}')
  sb.to_string()
}

///|
fn commb_message_json(msg : @decoder.CommBMessage) -> String {
  let sb = StringBuilder()
  sb.write_char('{')
  match msg {
    Bds10(
      continuation_flag~,
      overlay_command_capability~,
      acas_operational~,
      mode_s_subnetwork_version~,
      transponder_level5~,
      mode_s_specific_services~,
      uplink_elm_throughput~,
      downlink_elm_throughput~,
      aircraft_id_capability~,
      squitter_capability~,
      surveillance_id_code~,
      common_usage_gicb_capability~,
      acas_hybrid_surveillance~,
      acas_ra_active~,
      acas_rtca_version~,
      dte_status~,
    ) => {
      sb.write_string("\"bds\":\"1,0\"")
      sb.write_string(",\"continuation_flag\":")
      sb.write_string(if continuation_flag { "true" } else { "false" })
      sb.write_string(",\"overlay_command_capability\":")
      sb.write_string(if overlay_command_capability { "true" } else { "false" })
      sb.write_string(",\"acas_operational\":")
      sb.write_string(if acas_operational { "true" } else { "false" })
      sb.write_string(",\"mode_s_subnetwork_version\":")
      sb.write_string(mode_s_subnetwork_version.to_string())
      sb.write_string(",\"transponder_level5\":")
      sb.write_string(if transponder_level5 { "true" } else { "false" })
      sb.write_string(",\"mode_s_specific_services\":")
      sb.write_string(if mode_s_specific_services { "true" } else { "false" })
      sb.write_string(",\"uplink_elm_throughput\":")
      sb.write_string(uplink_elm_throughput.to_string())
      sb.write_string(",\"downlink_elm_throughput\":")
      sb.write_string(downlink_elm_throughput.to_string())
      sb.write_string(",\"aircraft_id_capability\":")
      sb.write_string(if aircraft_id_capability { "true" } else { "false" })
      sb.write_string(",\"squitter_capability\":")
      sb.write_string(if squitter_capability { "true" } else { "false" })
      sb.write_string(",\"surveillance_id_code\":")
      sb.write_string(if surveillance_id_code { "true" } else { "false" })
      sb.write_string(",\"common_usage_gicb_capability\":")
      sb.write_string(
        if common_usage_gicb_capability {
          "true"
        } else {
          "false"
        },
      )
      sb.write_string(",\"acas_hybrid_surveillance\":")
      sb.write_string(if acas_hybrid_surveillance { "true" } else { "false" })
      sb.write_string(",\"acas_ra_active\":")
      sb.write_string(if acas_ra_active { "true" } else { "false" })
      sb.write_string(",\"acas_rtca_version\":")
      sb.write_string(acas_rtca_version.to_string())
      sb.write_string(",\"dte_status\":")
      sb.write_string(dte_status.to_string())
    }
    Bds17(supported_bds~) => {
      sb.write_string("\"bds\":\"1,7\",\"supported_bds\":[")
      for i = 0; i < supported_bds.length(); i = i + 1 {
        if i > 0 {
          sb.write_char(',')
        }
        sb.write_string(json_escape(supported_bds[i]))
      }
      sb.write_char(']')
    }
    Bds20(callsign~) => {
      sb.write_string("\"bds\":\"2,0\"")
      sb.write_string(",\"callsign\":")
      sb.write_string(json_escape(callsign))
    }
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
    ) => {
      sb.write_string("\"bds\":\"3,0\"")
      sb.write_string(",\"advisory_summary\":")
      sb.write_string(json_escape(advisory_summary))
      sb.write_string(",\"ara_bits\":")
      sb.write_string(ara_bits.to_string())
      sb.write_string(",\"corrective\":")
      sb.write_string(if corrective { "true" } else { "false" })
      sb.write_string(",\"downward_sense\":")
      sb.write_string(if downward_sense { "true" } else { "false" })
      sb.write_string(",\"increased_rate\":")
      sb.write_string(if increased_rate { "true" } else { "false" })
      sb.write_string(",\"sense_reversal\":")
      sb.write_string(if sense_reversal { "true" } else { "false" })
      sb.write_string(",\"altitude_crossing\":")
      sb.write_string(if altitude_crossing { "true" } else { "false" })
      sb.write_string(",\"positive\":")
      sb.write_string(if positive { "true" } else { "false" })
      sb.write_string(",\"rac_bits\":")
      sb.write_string(rac_bits.to_string())
      sb.write_string(",\"ra_terminated\":")
      sb.write_string(if ra_terminated { "true" } else { "false" })
      sb.write_string(",\"multiple_threat\":")
      sb.write_string(if multiple_threat { "true" } else { "false" })
      sb.write_string(",\"threat_type\":")
      sb.write_string(threat_type.to_string())
      sb.write_string(",\"threat_icao24\":")
      sb.write_string(
        match threat_icao24 {
          Some(tid) => json_escape(@icao.format_icao24(tid))
          None => "null"
        },
      )
      sb.write_string(",\"threat_range_nm\":")
      sb.write_string(opt_double_json(threat_range_nm, 2))
      sb.write_string(",\"threat_bearing_deg\":")
      sb.write_string(opt_int_json(threat_bearing_deg))
    }
    Bds40(
      mcp_alt_ft~,
      fms_alt_ft~,
      qnh_hpa~,
      vnav~,
      alt_hold~,
      approach~,
      target_alt_source~,
    ) => {
      sb.write_string("\"bds\":\"4,0\"")
      sb.write_string(",\"mcp_alt_ft\":")
      sb.write_string(opt_int_json(mcp_alt_ft))
      sb.write_string(",\"fms_alt_ft\":")
      sb.write_string(opt_int_json(fms_alt_ft))
      sb.write_string(",\"qnh_hpa\":")
      sb.write_string(opt_double_json(qnh_hpa, 1))
      sb.write_string(",\"vnav\":")
      sb.write_string(if vnav { "true" } else { "false" })
      sb.write_string(",\"alt_hold\":")
      sb.write_string(if alt_hold { "true" } else { "false" })
      sb.write_string(",\"approach\":")
      sb.write_string(if approach { "true" } else { "false" })
      sb.write_string(",\"target_alt_source\":")
      sb.write_string(
        match target_alt_source {
          Some(Unknown) => "\"Unknown\""
          Some(AircraftAltitude) => "\"AircraftAltitude\""
          Some(FcuMcpSelected) => "\"FcuMcpSelected\""
          Some(FmsSelected) => "\"FmsSelected\""
          None => "null"
        },
      )
    }
    Bds44(
      figure_of_merit~,
      wind_speed_kt~,
      wind_direction_deg~,
      static_air_temp_c~,
      static_pressure_hpa~,
      turbulence~,
      humidity_pct~,
    ) => {
      sb.write_string("\"bds\":\"4,4\"")
      sb.write_string(",\"figure_of_merit\":")
      sb.write_string(figure_of_merit.to_string())
      sb.write_string(",\"wind_speed_kt\":")
      sb.write_string(opt_int_json(wind_speed_kt))
      sb.write_string(",\"wind_direction_deg\":")
      sb.write_string(opt_double_json(wind_direction_deg, 2))
      sb.write_string(",\"static_air_temp_c\":")
      sb.write_string(fmt_num(static_air_temp_c, 2))
      sb.write_string(",\"static_pressure_hpa\":")
      sb.write_string(opt_int_json(static_pressure_hpa))
      sb.write_string(",\"turbulence\":")
      sb.write_string(opt_int_json(turbulence))
      sb.write_string(",\"humidity_pct\":")
      sb.write_string(opt_double_json(humidity_pct, 2))
    }
    Bds45(
      turbulence~,
      wind_shear~,
      microburst~,
      icing~,
      wake_vortex~,
      static_air_temp_c~,
      static_pressure_hpa~,
      radio_height_ft~,
    ) => {
      sb.write_string("\"bds\":\"4,5\"")
      sb.write_string(",\"turbulence\":")
      sb.write_string(opt_int_json(turbulence))
      sb.write_string(",\"wind_shear\":")
      sb.write_string(opt_int_json(wind_shear))
      sb.write_string(",\"microburst\":")
      sb.write_string(opt_int_json(microburst))
      sb.write_string(",\"icing\":")
      sb.write_string(opt_int_json(icing))
      sb.write_string(",\"wake_vortex\":")
      sb.write_string(opt_int_json(wake_vortex))
      sb.write_string(",\"static_air_temp_c\":")
      sb.write_string(opt_double_json(static_air_temp_c, 2))
      sb.write_string(",\"static_pressure_hpa\":")
      sb.write_string(opt_int_json(static_pressure_hpa))
      sb.write_string(",\"radio_height_ft\":")
      sb.write_string(opt_int_json(radio_height_ft))
    }
    Bds50(
      roll_deg~,
      true_track_deg~,
      ground_speed_kt~,
      track_angle_rate_dps~,
      true_airspeed_kt~,
    ) => {
      sb.write_string("\"bds\":\"5,0\"")
      sb.write_string(",\"roll_deg\":")
      sb.write_string(opt_double_json(roll_deg, 2))
      sb.write_string(",\"true_track_deg\":")
      sb.write_string(opt_double_json(true_track_deg, 2))
      sb.write_string(",\"ground_speed_kt\":")
      sb.write_string(opt_double_json(ground_speed_kt, 1))
      sb.write_string(",\"track_angle_rate_dps\":")
      sb.write_string(opt_double_json(track_angle_rate_dps, 3))
      sb.write_string(",\"true_airspeed_kt\":")
      sb.write_string(opt_double_json(true_airspeed_kt, 1))
    }
    Bds60(mag_heading_deg~, ias_kt~, mach~, baro_vr_fpm~, inertial_vr_fpm~) => {
      sb.write_string("\"bds\":\"6,0\"")
      sb.write_string(",\"mag_heading_deg\":")
      sb.write_string(opt_double_json(mag_heading_deg, 2))
      sb.write_string(",\"ias_kt\":")
      sb.write_string(opt_int_json(ias_kt))
      sb.write_string(",\"mach\":")
      sb.write_string(opt_double_json(mach, 3))
      sb.write_string(",\"baro_vr_fpm\":")
      sb.write_string(opt_int_json(baro_vr_fpm))
      sb.write_string(",\"inertial_vr_fpm\":")
      sb.write_string(opt_int_json(inertial_vr_fpm))
    }
    UnknownCommB => sb.write_string("\"bds\":\"unknown\"")
  }
  sb.write_char('}')
  sb.to_string()
}

///|
/// Serialize a decoded Mode-S Comm-B register payload (`BDS 1,0 / 1,7 / 2,0 / 3,0 / 4,0 / 4,4 / 4,5 / 5,0 / 6,0`) to JSON.
pub fn commb_to_json(msg : @decoder.CommBMessage) -> String {
  commb_message_json(msg)
}

///|
/// Serialize a decoded Mode-S / ADS-B frame into a structured JSON object string.
pub fn frame_to_json(frame : @decoder.DecodedFrame) -> String {
  let sb = StringBuilder()
  sb.write_string("{\"ok\":true")
  sb.write_string(",\"df\":")
  sb.write_string(frame.downlink_format.to_string())
  sb.write_string(",\"icao24\":")
  sb.write_string(json_escape(frame.icao24_hex))
  sb.write_string(",\"country\":")
  sb.write_string(json_escape(frame.country))
  sb.write_string(",\"crc_valid\":")
  sb.write_string(if frame.crc_valid { "true" } else { "false" })
  sb.write_string(",\"fec_corrected_bit\":")
  sb.write_string(opt_int_json(frame.fec_corrected_bit))
  sb.write_string(",\"raw_hex\":")
  sb.write_string(json_escape(frame.raw_hex))
  sb.write_string(",\"payload\":")
  match frame.payload {
    ExtendedSquitter(capability~, message~) => {
      sb.write_string("{\"type\":\"DF17_ADS_B\",\"capability\":")
      sb.write_string(capability.to_string())
      sb.write_string(",\"message\":")
      sb.write_string(adsb_message_json(message))
      sb.write_char('}')
    }
    TisbAdsr(control_field~, message~) => {
      sb.write_string("{\"type\":\"DF18_TIS_B\",\"control_field\":")
      sb.write_string(control_field.to_string())
      sb.write_string(",\"message\":")
      sb.write_string(adsb_message_json(message))
      sb.write_char('}')
    }
    SurveillanceAltitude(flight_status~, altitude_ft~) => {
      sb.write_string("{\"type\":\"DF4_ALTITUDE\",\"flight_status\":")
      sb.write_string(flight_status.to_string())
      sb.write_string(",\"altitude_ft\":")
      sb.write_string(opt_int_json(altitude_ft))
      sb.write_char('}')
    }
    SurveillanceIdentity(flight_status~, squawk~) => {
      sb.write_string("{\"type\":\"DF5_IDENTITY\",\"flight_status\":")
      sb.write_string(flight_status.to_string())
      sb.write_string(",\"squawk\":")
      sb.write_string(json_escape(squawk))
      sb.write_char('}')
    }
    AllCallReply(capability~) => {
      sb.write_string("{\"type\":\"DF11_ALL_CALL\",\"capability\":")
      sb.write_string(capability.to_string())
      sb.write_char('}')
    }
    ShortAcas(vertical_status_ground~, altitude_ft~) => {
      sb.write_string("{\"type\":\"DF0_ACAS\",\"on_ground\":")
      sb.write_string(if vertical_status_ground { "true" } else { "false" })
      sb.write_string(",\"altitude_ft\":")
      sb.write_string(opt_int_json(altitude_ft))
      sb.write_char('}')
    }
    LongAcas(vertical_status_ground~, altitude_ft~) => {
      sb.write_string("{\"type\":\"DF16_ACAS\",\"on_ground\":")
      sb.write_string(if vertical_status_ground { "true" } else { "false" })
      sb.write_string(",\"altitude_ft\":")
      sb.write_string(opt_int_json(altitude_ft))
      sb.write_char('}')
    }
    CommBAltitude(flight_status~, altitude_ft~, comm_b~) => {
      sb.write_string("{\"type\":\"DF20_COMMB_ALT\",\"flight_status\":")
      sb.write_string(flight_status.to_string())
      sb.write_string(",\"altitude_ft\":")
      sb.write_string(opt_int_json(altitude_ft))
      sb.write_string(",\"comm_b\":")
      sb.write_string(commb_message_json(comm_b))
      sb.write_char('}')
    }
    CommBIdentity(flight_status~, squawk~, comm_b~) => {
      sb.write_string("{\"type\":\"DF21_COMMB_ID\",\"flight_status\":")
      sb.write_string(flight_status.to_string())
      sb.write_string(",\"squawk\":")
      sb.write_string(json_escape(squawk))
      sb.write_string(",\"comm_b\":")
      sb.write_string(commb_message_json(comm_b))
      sb.write_char('}')
    }
    OtherDownlink(df~) => {
      sb.write_string("{\"type\":\"OTHER\",\"df\":")
      sb.write_string(df.to_string())
      sb.write_char('}')
    }
  }
  sb.write_char('}')
  sb.to_string()
}

///|
/// Serialize a `DecodeError` into a JSON error payload.
pub fn decode_error_to_json(err : @decoder.DecodeError) -> String {
  match err {
    InvalidHex =>
      "{\"ok\":false,\"error\":\"InvalidHex\",\"detail\":\"Input contains non-hex characters or odd nibble count\"}"
    InvalidLength(n) =>
      "{\"ok\":false,\"error\":\"InvalidLength\",\"detail\":\"Expected 7 or 14 bytes, got " +
      n.to_string() +
      "\"}"
    InvalidCrc(syn) =>
      "{\"ok\":false,\"error\":\"InvalidCrc\",\"syndrome\":" +
      syn.to_string() +
      ",\"detail\":\"ICAO CRC-24 verification failed (uncorrectable multi-bit error)\"}"
  }
}

///|
/// Export the complete live airspace state (stats, aircraft with trails, and 3D CPA conflicts) as JSON.
pub fn AirspaceTracker::to_snapshot_json(self : AirspaceTracker) -> String {
  let sb = StringBuilder()
  sb.write_string("{\"stats\":{")
  sb.write_string("\"total_frames\":")
  sb.write_string(self.stats.total_frames.to_string())
  sb.write_string(",\"valid_frames\":")
  sb.write_string(self.stats.valid_frames.to_string())
  sb.write_string(",\"fec_recovered_frames\":")
  sb.write_string(self.stats.fec_recovered_frames.to_string())
  sb.write_string(",\"invalid_frames\":")
  sb.write_string(self.stats.invalid_frames.to_string())
  sb.write_string(",\"cpr_global_fixes\":")
  sb.write_string(self.stats.cpr_global_fixes.to_string())
  sb.write_string(",\"cpr_local_fixes\":")
  sb.write_string(self.stats.cpr_local_fixes.to_string())
  sb.write_string(",\"sbs1_messages\":")
  sb.write_string(self.stats.sbs1_messages.to_string())
  sb.write_string("},\"receiver\":")
  match self.receiver_pos {
    Some(rp) => {
      sb.write_string("{\"lat\":")
      sb.write_string(fmt_num(rp.lat, 5))
      sb.write_string(",\"lon\":")
      sb.write_string(fmt_num(rp.lon, 5))
      sb.write_char('}')
    }
    None => sb.write_string("null")
  }
  sb.write_string(",\"aircraft\":[")
  let list = self.list_aircraft()
  for i = 0; i < list.length(); i = i + 1 {
    if i > 0 {
      sb.write_char(',')
    }
    let ac = list[i]
    sb.write_string("{\"icao24\":")
    sb.write_string(json_escape(ac.icao24_hex))
    sb.write_string(",\"country\":")
    sb.write_string(json_escape(ac.country))
    sb.write_string(",\"callsign\":")
    sb.write_string(opt_str_json(ac.callsign))
    sb.write_string(",\"category\":")
    sb.write_string(json_escape(category_label(ac.category)))
    sb.write_string(",\"lat\":")
    sb.write_string(
      match ac.position {
        Some(p) => fmt_num(p.lat, 5)
        None => "null"
      },
    )
    sb.write_string(",\"lon\":")
    sb.write_string(
      match ac.position {
        Some(p) => fmt_num(p.lon, 5)
        None => "null"
      },
    )
    sb.write_string(",\"altitude_ft\":")
    sb.write_string(opt_int_json(ac.altitude_ft))
    sb.write_string(",\"selected_alt_ft\":")
    sb.write_string(opt_int_json(ac.selected_alt_ft))
    sb.write_string(",\"speed_kt\":")
    sb.write_string(opt_double_json(ac.speed_kt, 1))
    sb.write_string(",\"heading_deg\":")
    sb.write_string(opt_double_json(ac.heading_deg, 1))
    sb.write_string(",\"vertical_rate_fpm\":")
    sb.write_string(opt_int_json(ac.vertical_rate_fpm))
    sb.write_string(",\"squawk\":")
    sb.write_string(opt_str_json(ac.squawk))
    sb.write_string(",\"emergency\":")
    sb.write_string(json_escape(emergency_label(ac.emergency)))
    sb.write_string(",\"on_ground\":")
    sb.write_string(if ac.on_ground { "true" } else { "false" })
    sb.write_string(",\"snr_db\":")
    sb.write_string(opt_double_json(ac.last_snr_db, 1))
    sb.write_string(",\"rssi_dbfs\":")
    sb.write_string(opt_double_json(ac.last_rssi_dbfs, 1))
    sb.write_string(",\"messages\":")
    sb.write_string(ac.message_count.to_string())
    sb.write_string(",\"trail\":[")
    for k = 0; k < ac.trail.length(); k = k + 1 {
      if k > 0 {
        sb.write_char(',')
      }
      sb.write_char('[')
      sb.write_string(fmt_num(ac.trail[k].lat, 5))
      sb.write_char(',')
      sb.write_string(fmt_num(ac.trail[k].lon, 5))
      sb.write_char(']')
    }
    sb.write_string("]}")
  }
  sb.write_string("],\"conflicts\":[")
  let conflicts = self.detect_conflicts()
  for i = 0; i < conflicts.length(); i = i + 1 {
    if i > 0 {
      sb.write_char(',')
    }
    let c = conflicts[i]
    sb.write_string("{\"icao_a\":")
    sb.write_string(json_escape(c.icao_a))
    sb.write_string(",\"callsign_a\":")
    sb.write_string(json_escape(c.callsign_a))
    sb.write_string(",\"icao_b\":")
    sb.write_string(json_escape(c.icao_b))
    sb.write_string(",\"callsign_b\":")
    sb.write_string(json_escape(c.callsign_b))
    sb.write_string(",\"severity\":")
    sb.write_string(json_escape(severity_label(c.severity)))
    sb.write_string(",\"current_horizontal_nm\":")
    sb.write_string(fmt_num(c.current_horizontal_nm, 2))
    sb.write_string(",\"current_vertical_ft\":")
    sb.write_string(fmt_num(c.current_vertical_ft, 1))
    sb.write_string(",\"cpa_horizontal_nm\":")
    sb.write_string(fmt_num(c.cpa_horizontal_nm, 2))
    sb.write_string(",\"cpa_vertical_ft\":")
    sb.write_string(fmt_num(c.cpa_vertical_ft, 1))
    sb.write_string(",\"time_to_cpa_sec\":")
    sb.write_string(fmt_num(c.time_to_cpa_sec, 1))
    sb.write_string(",\"closing_speed_kt\":")
    sb.write_string(fmt_num(c.closing_speed_kt, 1))
    sb.write_char('}')
  }
  sb.write_string("]}")
  sb.to_string()
}

///|
/// Export active aircraft positions and flight trails as an RFC 7946 GeoJSON `FeatureCollection`.
pub fn AirspaceTracker::to_geojson(self : AirspaceTracker) -> String {
  let sb = StringBuilder()
  sb.write_string("{\"type\":\"FeatureCollection\",\"features\":[")
  let list = self.list_aircraft()
  let mut first = true
  for ac in list {
    match ac.position {
      Some(p) => {
        if !first {
          sb.write_char(',')
        }
        first = false
        sb.write_string(
          "{\"type\":\"Feature\",\"geometry\":{\"type\":\"Point\",\"coordinates\":[",
        )
        sb.write_string(fmt_num(p.lon, 5))
        sb.write_char(',')
        sb.write_string(fmt_num(p.lat, 5))
        sb.write_string("]},\"properties\":{\"icao24\":")
        sb.write_string(json_escape(ac.icao24_hex))
        sb.write_string(",\"callsign\":")
        sb.write_string(opt_str_json(ac.callsign))
        sb.write_string(",\"country\":")
        sb.write_string(json_escape(ac.country))
        sb.write_string(",\"altitude_ft\":")
        sb.write_string(opt_int_json(ac.altitude_ft))
        sb.write_string(",\"speed_kt\":")
        sb.write_string(opt_double_json(ac.speed_kt, 1))
        sb.write_string(",\"heading_deg\":")
        sb.write_string(opt_double_json(ac.heading_deg, 1))
        sb.write_string(",\"emergency\":")
        sb.write_string(json_escape(emergency_label(ac.emergency)))
        sb.write_string("}}")
      }
      None => ()
    }
    if ac.trail.length() >= 2 {
      if !first {
        sb.write_char(',')
      }
      first = false
      sb.write_string(
        "{\"type\":\"Feature\",\"geometry\":{\"type\":\"LineString\",\"coordinates\":[",
      )
      for k = 0; k < ac.trail.length(); k = k + 1 {
        if k > 0 {
          sb.write_char(',')
        }
        sb.write_char('[')
        sb.write_string(fmt_num(ac.trail[k].lon, 5))
        sb.write_char(',')
        sb.write_string(fmt_num(ac.trail[k].lat, 5))
        sb.write_char(']')
      }
      sb.write_string("]},\"properties\":{\"kind\":\"trail\",\"icao24\":")
      sb.write_string(json_escape(ac.icao24_hex))
      sb.write_string("}}")
    }
  }
  sb.write_string("]}")
  sb.to_string()
}
