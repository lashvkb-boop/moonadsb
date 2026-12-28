///|
/// Aircraft emitter wake-vortex category (TC 1-4).
#derive(Eq, Debug)
pub(all) enum AircraftCategory {
  NoInfo
  Light // < 15,500 lbs
  Small // 15,500 to 75,000 lbs
  Large // 75,000 to 300,000 lbs
  HighVortexLarge // B757
  Heavy // > 300,000 lbs
  HighPerformance // > 5g, > 400 kt
  Rotorcraft
  GliderSailplane
  LighterThanAir
  Parachutist
  Ultralight
  UnmannedAerialVehicle
  SpaceVehicle
  SurfaceEmergencyVehicle
  SurfaceServiceVehicle
  PointObstacle
  Reserved(Int32, Int32)
}

///|
/// Altitude reference source (Barometric vs GNSS geometric height).
#derive(Eq, Debug)
pub(all) enum AltitudeKind {
  Barometric
  Gnss
}

///|
/// Surveillance status bits in ADS-B airborne position messages.
#derive(Eq, Debug)
pub(all) enum SurveillanceStatus {
  NoCondition
  PermanentAlert
  TemporaryAlert
  SpiCondition
}

///|
/// Airborne velocity kind (ground speed vector vs heading + IAS/TAS).
#derive(Eq, Debug)
pub(all) enum VelocityKind {
  GroundSpeed
  IndicatedAirspeed
  TrueAirspeed
}

///|
/// Vertical rate measurement source.
#derive(Eq, Debug)
pub(all) enum VerticalRateSource {
  Gnss
  Barometric
}

///|
/// TC 28 Aircraft Emergency / Priority status codes.
#derive(Eq, Debug)
pub(all) enum EmergencyState {
  NoEmergency
  GeneralEmergency
  LifeguardMedical
  MinimumFuel
  NoCommunications
  UnlawfulInterference
  DownedAircraft
  Reserved(Int32)
}

///|
/// Decoded ADS-B Extended Squitter (DF17 / DF18) payload variants.
#derive(Eq, Debug)
pub(all) enum AdsbMessage {
  /// TC 1-4: Aircraft identification & wake-vortex category.
  Identification(
    type_code~ : Int32,
    category~ : AircraftCategory,
    callsign~ : String,
  )
  /// TC 5-8: Surface position with non-linear movement speed, track, and CPR.
  SurfacePosition(
    type_code~ : Int32,
    ground_speed_kt~ : Double?,
    track_deg~ : Double?,
    odd~ : Bool,
    lat_cpr~ : Int32,
    lon_cpr~ : Int32,
  )
  /// TC 9-18 (Baro) & TC 20-22 (GNSS): Airborne position with altitude and 17-bit CPR.
  AirbornePosition(
    type_code~ : Int32,
    surveillance~ : SurveillanceStatus,
    altitude_ft~ : Int32?,
    altitude_kind~ : AltitudeKind,
    odd~ : Bool,
    lat_cpr~ : Int32,
    lon_cpr~ : Int32,
    nic_radius_nm~ : Double?,
  )
  /// TC 19: Airborne velocity (groundspeed or airspeed), track/heading, vertical rate.
  AirborneVelocity(
    subtype~ : Int32,
    kind~ : VelocityKind,
    speed_kt~ : Double?,
    heading_deg~ : Double?,
    vertical_rate_fpm~ : Int32?,
    vr_source~ : VerticalRateSource,
    gnss_baro_diff_ft~ : Int32?,
  )
  /// TC 23 Subtype 7: Test message carrying Mode-A squawk (1090-WP-15-20).
  TestMessage(subtype~ : Int32, squawk~ : String?)
  /// TC 28 Subtype 1: Aircraft emergency / priority status & Mode-A squawk (`None` when ID13 is 0).
  AircraftStatus(
    subtype~ : Int32,
    emergency~ : EmergencyState,
    squawk~ : String?,
  )
  /// TC 28 Subtype 2: 1090ES ACAS/TCAS Resolution Advisory broadcast (BDS 6,1 -> BDS 3,0 layout).
  AcasRaBroadcast(subtype~ : Int32, advisory~ : CommBMessage)
  /// TC 29: Target State & Status (MCP/FCU selected altitude, QNH hPa, autopilot flags).
  TargetStateStatus(
    subtype~ : Int32,
    selected_alt_ft~ : Int32?,
    qnh_hpa~ : Double?,
    selected_heading_deg~ : Double?,
    autopilot~ : Bool,
    vnav~ : Bool,
    alt_hold~ : Bool,
    approach~ : Bool,
    lnav~ : Bool,
    tcas_operational~ : Bool,
  )
  /// TC 31: Aircraft operational status (ADS-B version 0/1/2, NACp, SIL, NIC, HRD).
  OperationalStatus(
    subtype~ : Int32,
    adsb_version~ : Int32,
    nac_p~ : Int32,
    sil~ : Int32,
    nic_supplement~ : Int32,
    hrd_magnetic~ : Bool,
    nic_baro~ : Int32?,
    sil_supplement~ : Int32?,
  )
  /// Unsupported or reserved Type Code.
  UnknownAdsb(type_code~ : Int32)
}

///|
/// Target altitude source reported in Mode-S Comm-B BDS 4,0.
#derive(Eq, Debug)
pub(all) enum TargetAltSource {
  Unknown
  AircraftAltitude
  FcuMcpSelected
  FmsSelected
}

///|
/// Decoded Mode-S Comm-B (DF20 / DF21) 56-bit MB register payload.
#derive(Eq, Debug)
pub(all) enum CommBMessage {
  /// BDS 1,0: Data Link Capability Report (ICAO Doc 9871 Table A-2-16).
  Bds10(
    continuation_flag~ : Bool,
    overlay_command_capability~ : Bool,
    acas_operational~ : Bool,
    mode_s_subnetwork_version~ : Int32,
    transponder_level5~ : Bool,
    mode_s_specific_services~ : Bool,
    uplink_elm_throughput~ : Int32,
    downlink_elm_throughput~ : Int32,
    aircraft_id_capability~ : Bool,
    squitter_capability~ : Bool,
    surveillance_id_code~ : Bool,
    common_usage_gicb_capability~ : Bool,
    acas_hybrid_surveillance~ : Bool,
    acas_ra_active~ : Bool,
    acas_rtca_version~ : Int32,
    dte_status~ : Int32,
  )
  /// BDS 1,7: Common Usage GICB Capability Report (ICAO Doc 9871 Table A-2-25).
  Bds17(supported_bds~ : Array[String])
  /// BDS 2,0: Aircraft Identification (8-character ICAO callsign, Doc 9871 Table A-2-32).
  Bds20(callsign~ : String)
  /// BDS 3,0: ACAS Active Resolution Advisory (TCAS RA maneuver & threat report, Table A-2-48).
  Bds30(
    ara_bits~ : Int32,
    corrective~ : Bool,
    downward_sense~ : Bool,
    increased_rate~ : Bool,
    sense_reversal~ : Bool,
    altitude_crossing~ : Bool,
    positive~ : Bool,
    rac_bits~ : Int32,
    ra_terminated~ : Bool,
    multiple_threat~ : Bool,
    threat_type~ : Int32,
    threat_icao24~ : Int32?,
    threat_range_nm~ : Double?,
    threat_bearing_deg~ : Int32?,
    advisory_summary~ : String,
  )
  /// BDS 4,0: Selected Vertical Intention (MCP/FCU altitude, FMS altitude, QNH, modes).
  Bds40(
    mcp_alt_ft~ : Int32?,
    fms_alt_ft~ : Int32?,
    qnh_hpa~ : Double?,
    vnav~ : Bool,
    alt_hold~ : Bool,
    approach~ : Bool,
    target_alt_source~ : TargetAltSource?,
  )
  /// BDS 4,4: Meteorological Routine Air Report (MRAR, ICAO Doc 9871 Table A-2-33).
  Bds44(
    figure_of_merit~ : Int32,
    wind_speed_kt~ : Int32?,
    wind_direction_deg~ : Double?,
    static_air_temp_c~ : Double,
    static_pressure_hpa~ : Int32?,
    turbulence~ : Int32?,
    humidity_pct~ : Double?,
  )
  /// BDS 4,5: Meteorological Hazard Report (MHR, ICAO Doc 9871 Table A-2-32).
  Bds45(
    turbulence~ : Int32?,
    wind_shear~ : Int32?,
    microburst~ : Int32?,
    icing~ : Int32?,
    wake_vortex~ : Int32?,
    static_air_temp_c~ : Double?,
    static_pressure_hpa~ : Int32?,
    radio_height_ft~ : Int32?,
  )
  /// BDS 5,0: Track and Turn Report (roll, true track, ground speed, track rate, TAS).
  Bds50(
    roll_deg~ : Double?,
    true_track_deg~ : Double?,
    ground_speed_kt~ : Double?,
    track_angle_rate_dps~ : Double?,
    true_airspeed_kt~ : Double?,
  )
  /// BDS 6,0: Heading and Speed Report (magnetic heading, IAS, Mach, baro/inertial VR).
  Bds60(
    mag_heading_deg~ : Double?,
    ias_kt~ : Int32?,
    mach~ : Double?,
    baro_vr_fpm~ : Int32?,
    inertial_vr_fpm~ : Int32?,
  )
  /// Unrecognized or empty Comm-B MB payload.
  UnknownCommB
}

///|
/// Decoded Mode-S frame envelope (DF0..DF21).
#derive(Eq, Debug)
pub(all) enum ModeSPayload {
  /// DF0: Short air-to-air surveillance (ACAS/TCAS).
  ShortAcas(vertical_status_ground~ : Bool, altitude_ft~ : Int32?)
  /// DF4: Surveillance altitude reply.
  SurveillanceAltitude(flight_status~ : Int32, altitude_ft~ : Int32?)
  /// DF5: Surveillance identity (squawk) reply.
  SurveillanceIdentity(flight_status~ : Int32, squawk~ : String)
  /// DF11: All-call reply.
  AllCallReply(capability~ : Int32)
  /// DF16: Long air-to-air surveillance (ACAS).
  LongAcas(vertical_status_ground~ : Bool, altitude_ft~ : Int32?)
  /// DF17: Extended Squitter (ADS-B).
  ExtendedSquitter(capability~ : Int32, message~ : AdsbMessage)
  /// DF18: Extended Squitter non-transponder (TIS-B / ADS-R).
  TisbAdsr(control_field~ : Int32, message~ : AdsbMessage)
  /// DF20: Comm-B altitude reply.
  CommBAltitude(
    flight_status~ : Int32,
    altitude_ft~ : Int32?,
    comm_b~ : CommBMessage,
  )
  /// DF21: Comm-B identity reply.
  CommBIdentity(
    flight_status~ : Int32,
    squawk~ : String,
    comm_b~ : CommBMessage,
  )
  /// Any other downlink format.
  OtherDownlink(df~ : Int32)
}

///|
/// Top-level decoded Mode-S / ADS-B frame with metadata and CRC/FEC status.
#derive(Eq, Debug)
pub(all) struct DecodedFrame {
  downlink_format : Int32
  icao24 : Int32
  icao24_hex : String
  country : String
  crc_valid : Bool
  fec_corrected_bit : Int32?
  payload : ModeSPayload
  raw_hex : String
}

///|
/// Errors encountered while decoding a Mode-S / ADS-B frame.
#derive(Eq, Debug)
pub(all) enum DecodeError {
  InvalidHex
  InvalidLength(Int32)
  InvalidCrc(Int32)
}
