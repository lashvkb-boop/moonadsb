///|
test "round-trip encode -> CRC24 -> decode for TC4, TC11, TC19, TC28, TC29" {
  let icao = 0x780A12
  // 1. Identification
  let f_id = @encoder.encode_identification(icao, "CSN301", category_code=5)
  let d_id = @decoder.decode_bytes(f_id).unwrap()
  assert_eq(d_id.icao24_hex, "780A12")
  assert_eq(d_id.country, "China")
  match d_id.payload {
    ExtendedSquitter(
      message=Identification(callsign="CSN301", category=Heavy, ..),
      ..
    ) => ()
    _ => fail("id mismatch")
  }

  // 2. Even + Odd Airborne Position -> Global CPR round-trip
  let f_ev = @encoder.encode_airborne_position(
    icao, 22.6393, 113.8107, 24000, false,
  )
  let f_od = @encoder.encode_airborne_position(
    icao, 22.6393, 113.8107, 24000, true,
  )
  let d_ev = @decoder.decode_bytes(f_ev).unwrap()
  let d_od = @decoder.decode_bytes(f_od).unwrap()
  match (d_ev.payload, d_od.payload) {
    (
      ExtendedSquitter(
        message=AirbornePosition(
          altitude_ft=Some(24000),
          odd=false,
          lat_cpr=le,
          lon_cpr=loe,
          ..
        ),
        ..
      ),
      ExtendedSquitter(
        message=AirbornePosition(
          altitude_ft=Some(24000),
          odd=true,
          lat_cpr=lo,
          lon_cpr=loo,
          ..
        ),
        ..
      ),
    ) => {
      let pt = @cpr.decode_global_airborne(le, loe, lo, loo, true).unwrap()
      assert_true((pt.lat - 22.6393).abs() < 0.0005)
      assert_true((pt.lon - 113.8107).abs() < 0.0005)
    }
    _ => fail("position decode mismatch")
  }

  // 3. Airborne Velocity
  let f_vel = @encoder.encode_airborne_velocity(icao, 430.0, 90.0, -768)
  let d_vel = @decoder.decode_bytes(f_vel).unwrap()
  match d_vel.payload {
    ExtendedSquitter(
      message=AirborneVelocity(
        speed_kt=Some(spd),
        heading_deg=Some(hdg),
        vertical_rate_fpm=Some(-768),
        ..
      ),
      ..
    ) => {
      assert_true((spd - 430.0).abs() < 1.5)
      assert_true((hdg - 90.0).abs() < 1.0)
    }
    _ => fail("vel mismatch")
  }

  // 4. Emergency Status + Squawk
  let f_emg = @encoder.encode_emergency_status(icao, 1, "7700").unwrap()
  let d_emg = @decoder.decode_bytes(f_emg).unwrap()
  match d_emg.payload {
    ExtendedSquitter(
      message=AircraftStatus(
        emergency=GeneralEmergency,
        squawk=Some("7700"),
        ..
      ),
      ..
    ) => ()
    _ => fail("emg mismatch")
  }

  // 5. Target State & Status
  let f_tss = @encoder.encode_target_state(icao, 32000, 1013.2, Some(270.0))
  let d_tss = @decoder.decode_bytes(f_tss).unwrap()
  match d_tss.payload {
    ExtendedSquitter(
      message=TargetStateStatus(
        selected_alt_ft=Some(32000),
        qnh_hpa=Some(qnh),
        selected_heading_deg=Some(shdg),
        autopilot=true,
        tcas_operational=true,
        ..
      ),
      ..
    ) => {
      assert_true((qnh - 1013.2).abs() < 1.0)
      assert_true((shdg - 270.0).abs() < 1.0)
    }
    _ => fail("tss mismatch")
  }
}

///|
test "PRD synthetic fleet emits valid CRC-24 DF17 frames" {
  let fleet = @encoder.default_prd_fleet()
  assert_eq(fleet.length(), 6)
  for ac in fleet {
    let burst = @encoder.emit_aircraft_burst_hex(ac, 0.0)
    assert_eq(burst.length(), 6)
    for h in burst {
      let decoded = @decoder.decode_hex(h, enable_fec=false).unwrap()
      assert_eq(decoded.icao24, ac.icao24)
      assert_true(decoded.crc_valid)
    }
  }
}

///|
test "TC 19 gnss_baro_diff_ft encodes None, 0 ft, max 3125 ft, and DO-260B saturation sentinel" {
  let f_none = @encoder.encode_airborne_velocity(0x780A12, 420.0, 90.0, 0)
  match @decoder.decode_bytes(f_none).unwrap().payload {
    ExtendedSquitter(message=AirborneVelocity(gnss_baro_diff_ft=None, ..), ..) =>
      ()
    _ => fail("expected None gnss_baro_diff_ft by default")
  }

  let f_zero = @encoder.encode_airborne_velocity(
    0x780A12,
    420.0,
    90.0,
    0,
    gnss_baro_diff_ft=Some(0),
  )
  match @decoder.decode_bytes(f_zero).unwrap().payload {
    ExtendedSquitter(
      message=AirborneVelocity(gnss_baro_diff_ft=Some(0), ..),
      ..
    ) => ()
    _ => fail("expected exact Some(0) gnss_baro_diff_ft roundtrip")
  }

  let f_max = @encoder.encode_airborne_velocity(
    0x780A12,
    420.0,
    90.0,
    0,
    gnss_baro_diff_ft=Some(-3125),
  )
  match @decoder.decode_bytes(f_max).unwrap().payload {
    ExtendedSquitter(
      message=AirborneVelocity(gnss_baro_diff_ft=Some(-3125), ..),
      ..
    ) => ()
    _ => fail("expected Some(-3125) at diff_raw=126")
  }

  let f_sat = @encoder.encode_airborne_velocity(
    0x780A12,
    420.0,
    90.0,
    0,
    gnss_baro_diff_ft=Some(4000),
  )
  match @decoder.decode_bytes(f_sat).unwrap().payload {
    ExtendedSquitter(message=AirborneVelocity(gnss_baro_diff_ft=None, ..), ..) =>
      ()
    _ => fail("expected DO-260B saturated >3137.5 ft to decode as None")
  }
}
