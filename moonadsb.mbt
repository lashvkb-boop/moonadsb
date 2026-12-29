///|
/// High-level facade for the `moonadsb` 1090MHz Mode-S & ADS-B protocol engine.
///
/// Decode a single Mode-S / ADS-B hexadecimal or AVR line (`*8D4840D6...;`)
/// with optional ICAO CRC-24 1-bit Forward Error Correction.
pub fn decode_frame(
  hex : String,
  enable_fec~ : Bool = true,
) -> Result[@decoder.DecodedFrame, @decoder.DecodeError] {
  @decoder.decode_hex(hex, enable_fec~)
}

///|
/// Decode a single Mode-S / ADS-B hex frame directly to a structured JSON dissection string.
pub fn dissect_frame_json(hex : String, enable_fec~ : Bool = true) -> String {
  match @decoder.decode_hex(hex, enable_fec~) {
    Ok(frame) => @tracker.frame_to_json(frame)
    Err(err) => @tracker.decode_error_to_json(err)
  }
}

///|
/// Decode an explicit Mode-S Comm-B BDS register
/// (`"1,0"`, `"1,7"`, `"2,0"`, `"3,0"`, `"4,0"`, `"4,4"`, `"4,5"`, `"5,0"`, or `"6,0"`)
/// from a 14-byte DF20/DF21 hexadecimal or AVR line.
pub fn decode_commb_hex(hex : String, bds : String) -> @decoder.CommBMessage? {
  match @crc24.hex_to_bytes(hex) {
    Some(bytes) => @decoder.decode_commb_with_bds(bytes, bds)
    None => None
  }
}

///|
/// Create a stateful incremental binary Mode-S Beast TCP stream decoder (port 30005).
pub fn create_beast_stream() -> @crc24.BeastStreamDecoder {
  @crc24.BeastStreamDecoder::new()
}

///|
/// Create a stateful incremental AVR / MLAT-AVR text stream decoder (port 30002).
pub fn create_avr_stream() -> @crc24.AvrStreamDecoder {
  @crc24.AvrStreamDecoder::new()
}

///|
/// Create a stateful streaming 2.0 MSPS Mode-S / ADS-B RF I/Q (`cu8`) demodulator.
pub fn create_iq_demodulator(
  config~ : @demod.DemodConfig = @demod.default_config(),
) -> @demod.IqStreamDemodulator {
  @demod.IqStreamDemodulator::new(config~)
}

///|
/// Demodulate a complete 2.0 MSPS RTL-SDR `cu8` (unsigned 8-bit interleaved I/Q) buffer
/// directly from raw complex radio samples into verified Mode-S / ADS-B frames.
pub fn demodulate_cu8(
  iq_bytes : Bytes,
  config~ : @demod.DemodConfig = @demod.default_config(),
) -> (Array[@demod.DemodFrame], @demod.DemodStats) {
  @demod.demodulate_cu8(iq_bytes, config~)
}

///|
/// Resolve global WGS-84 `(lat, lon)` coordinates directly from an even and an odd
/// DF17 Airborne Position hex frame pair.
pub fn resolve_cpr_pair(
  even_hex : String,
  odd_hex : String,
  even_newer~ : Bool = true,
) -> @cpr.GeoPoint? {
  match (@decoder.decode_hex(even_hex), @decoder.decode_hex(odd_hex)) {
    (
      Ok(
        {
          payload: ExtendedSquitter(
            message=AirbornePosition(odd=false, lat_cpr=le, lon_cpr=loe, ..),
            ..
          ),
          ..
        },
      ),
      Ok(
        {
          payload: ExtendedSquitter(
            message=AirbornePosition(odd=true, lat_cpr=lo, lon_cpr=loo, ..),
            ..
          ),
          ..
        },
      ),
    ) => @cpr.decode_global_airborne(le, loe, lo, loo, even_newer)
    _ => None
  }
}

///|
/// Create a stateful `AirspaceTracker` centered around an optional receiver position.
pub fn create_tracker(
  receiver_lat~ : Double? = None,
  receiver_lon~ : Double? = None,
  receiver_alt_ft~ : Double = 100.0,
) -> @tracker.AirspaceTracker {
  let pos : @cpr.GeoPoint? = match (receiver_lat, receiver_lon) {
    (Some(lat), Some(lon)) => Some({ lat, lon, })
    _ => None
  }
  @tracker.AirspaceTracker::new(receiver_pos=pos, receiver_alt_ft~)
}

///|
/// Flip a single bit (0..111) of a Mode-S hex frame to test 1-bit FEC recovery.
pub fn corrupt_single_bit_hex(hex : String, bit_pos : Int32) -> String? {
  match @crc24.hex_to_bytes(hex) {
    Some(b) => Some(@crc24.bytes_to_hex(@crc24.flip_bit(b, bit_pos)))
    None => None
  }
}

///|
/// Look up the ICAO Annex 7 nationality name for a 6-character ICAO24 hex address.
pub fn lookup_country_hex(icao24_hex : String) -> String {
  match @icao.parse_icao24(icao24_hex) {
    Some(addr) => @icao.country_name(addr)
    None => "Unknown"
  }
}

///|
/// Build a demo Pearl River Delta airspace snapshot (Shenzhen/Hong Kong) at simulation time `t_sec`
/// by emitting real CRC-24 DF17 frames from `@encoder.default_prd_fleet()` and feeding them
/// through the full decode -> CPR -> tracker -> 3D CPA conflict pipeline.
pub fn simulate_prd_airspace(
  steps : Int32,
  step_sec~ : Double = 5.0,
) -> @tracker.AirspaceTracker {
  let tr = @tracker.AirspaceTracker::new(
    receiver_pos=Some({ lat: 22.6393, lon: 113.8107, }),
    receiver_alt_ft=120.0,
  )
  let fleet = @encoder.default_prd_fleet()
  let n = if steps < 1 { 1 } else { steps }
  for s = 0; s < n; s = s + 1 {
    let dt = s.to_double() * step_sec
    let base_ms = (dt * 1000.0).to_int64()
    for ac in fleet {
      let burst = @encoder.emit_aircraft_burst_hex(ac, dt)
      for k = 0; k < burst.length(); k = k + 1 {
        let _ = tr.ingest_hex(burst[k], base_ms + k.to_int64() * 25L)
      }
    }
  }
  tr
}
