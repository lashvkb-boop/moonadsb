///|
/// Pure-MoonBit 3D KML (OGC KML 2.2 / Google Earth) airspace track exporter
/// with barometric altitude extrusion, terrain-clamped surface tracks, and TCAS conflict links.

///|
fn xml_escape(s : String) -> String {
  let sb = StringBuilder()
  for ch in s {
    if ch == '&' {
      sb.write_string("&amp;")
    } else if ch == '<' {
      sb.write_string("&lt;")
    } else if ch == '>' {
      sb.write_string("&gt;")
    } else if ch == '"' {
      sb.write_string("&quot;")
    } else if ch == '\'' {
      sb.write_string("&apos;")
    } else {
      sb.write_char(ch)
    }
  }
  sb.to_string()
}

///|
fn ft_to_meters_str(alt_ft : Int32?) -> String {
  match alt_ft {
    Some(ft) => {
      let m = ft.to_double() * 0.3048
      fmt_num(if m < 0.0 { 0.0 } else { m }, 1)
    }
    None => "0.0"
  }
}

///|
/// Resolve missing `None` altitude samples along an airborne trail via bracketed linear
/// interpolation or nearest known trail/aircraft altitude so 3D KML extrusion never dives to 0.0 m MSL.
fn resolve_trail_altitude_ft(
  trail : Array[TrailPoint],
  idx : Int32,
  fallback : Int32?,
) -> Int32? {
  match trail[idx].altitude_ft {
    Some(a) => Some(a)
    None => {
      let mut prev_idx = -1
      let mut prev_alt = 0
      let mut j = idx - 1
      while j >= 0 {
        match trail[j].altitude_ft {
          Some(a) => {
            prev_idx = j
            prev_alt = a
            break
          }
          None => j -= 1
        }
      }
      let mut next_idx = -1
      let mut next_alt = 0
      let mut k = idx + 1
      while k < trail.length() {
        match trail[k].altitude_ft {
          Some(a) => {
            next_idx = k
            next_alt = a
            break
          }
          None => k += 1
        }
      }
      if prev_idx >= 0 && next_idx >= 0 {
        let frac = (idx - prev_idx).to_double() /
          (next_idx - prev_idx).to_double()
        let interp = prev_alt.to_double() +
          (next_alt - prev_alt).to_double() * frac
        let rounded = if interp >= 0.0 {
          (interp + 0.5).to_int()
        } else {
          (interp - 0.5).to_int()
        }
        Some(rounded)
      } else if prev_idx >= 0 {
        Some(prev_alt)
      } else if next_idx >= 0 {
        Some(next_alt)
      } else {
        fallback
      }
    }
  }
}

///|
/// Export all tracked aircraft positions, 3D extruded flight trails, and active TCAS conflict
/// zones as an OGC KML 2.2 document suitable for direct import into Google Earth or QGIS.
pub fn AirspaceTracker::to_kml(
  self : AirspaceTracker,
  document_name~ : String = "MoonADSB Live 3D Airspace",
) -> String {
  let sb = StringBuilder()
  sb.write_string("<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n")
  sb.write_string("<kml xmlns=\"http://www.opengis.net/kml/2.2\">\n")
  sb.write_string("  <Document>\n")
  sb.write_string("    <name>")
  sb.write_string(xml_escape(document_name))
  sb.write_string("</name>\n")
  sb.write_string(
    "    <Style id=\"trackNormal\"><LineStyle><color>ffeb9b25</color><width>3</width></LineStyle><PolyStyle><color>44eb9b25</color></PolyStyle></Style>\n",
  )
  sb.write_string(
    "    <Style id=\"trackGround\"><LineStyle><color>ff94b822</color><width>3</width></LineStyle></Style>\n",
  )
  sb.write_string(
    "    <Style id=\"trackAlert\"><LineStyle><color>ff4444ef</color><width>4</width></LineStyle><PolyStyle><color>554444ef</color></PolyStyle></Style>\n",
  )
  sb.write_string(
    "    <Style id=\"conflictLink\"><LineStyle><color>ff0055ff</color><width>4</width></LineStyle></Style>\n",
  )

  let conflicts = self.detect_conflicts()
  let conflict_icaos : Map[String, Bool] = Map(
    [],
    capacity=conflicts.length() * 2,
  )
  for c in conflicts {
    conflict_icaos.set(c.icao_a, true)
    conflict_icaos.set(c.icao_b, true)
  }

  let list = self.list_aircraft()
  let pos_index : Map[String, (Double, Double, String)] = Map(
    [],
    capacity=list.length(),
  )

  for ac in list {
    let label = match ac.callsign {
      Some(cs) => cs + " (" + ac.icao24_hex + ")"
      None => ac.icao24_hex
    }
    let has_emergency = ac.emergency != @decoder.EmergencyState::NoEmergency
    let in_conflict = conflict_icaos.get(ac.icao24_hex).unwrap_or(false)
    let style_id = if has_emergency || in_conflict {
      "#trackAlert"
    } else if ac.on_ground {
      "#trackGround"
    } else {
      "#trackNormal"
    }
    match ac.position {
      Some(pt) => {
        let alt_m = if ac.on_ground {
          "0.0"
        } else {
          ft_to_meters_str(ac.altitude_ft)
        }
        pos_index.set(ac.icao24_hex, (pt.lon, pt.lat, alt_m))
        let clamp = ac.on_ground || ac.altitude_ft is None

        sb.write_string("    <Placemark>\n")
        sb.write_string("      <name>")
        sb.write_string(xml_escape(label))
        sb.write_string("</name>\n")
        sb.write_string("      <description>")
        sb.write_string("ICAO24: ")
        sb.write_string(ac.icao24_hex)
        sb.write_string(" | Country: ")
        sb.write_string(xml_escape(ac.country))
        if ac.on_ground {
          sb.write_string(" | Alt: GND")
        } else {
          match ac.altitude_ft {
            Some(a) => {
              sb.write_string(" | Alt: ")
              sb.write_string(a.to_string())
              sb.write_string(" ft")
            }
            None => ()
          }
        }
        match ac.speed_kt {
          Some(s) => {
            sb.write_string(" | GS: ")
            sb.write_string(fmt_num(s, 1))
            sb.write_string(" kt")
          }
          None => ()
        }
        match ac.squawk {
          Some(sq) => {
            sb.write_string(" | Squawk: ")
            sb.write_string(xml_escape(sq))
          }
          None => ()
        }
        if has_emergency {
          sb.write_string(" | Emergency: ")
          sb.write_string(emergency_label(ac.emergency))
        }
        sb.write_string("</description>\n")
        sb.write_string("      <styleUrl>")
        sb.write_string(style_id)
        sb.write_string("</styleUrl>\n")
        if ac.trail.length() >= 2 {
          sb.write_string("      <LineString>\n")
          if clamp {
            // Surface tracks drape onto terrain instead of sinking under MSL at high-elevation airports.
            sb.write_string("        <tessellate>1</tessellate>\n")
            sb.write_string(
              "        <altitudeMode>clampToGround</altitudeMode>\n",
            )
          } else {
            sb.write_string("        <extrude>1</extrude>\n")
            sb.write_string("        <tessellate>1</tessellate>\n")
            sb.write_string("        <altitudeMode>absolute</altitudeMode>\n")
          }
          sb.write_string("        <coordinates>")
          for k = 0; k < ac.trail.length(); k = k + 1 {
            if k > 0 {
              sb.write_char(' ')
            }
            let tp = ac.trail[k]
            sb.write_string(fmt_num(tp.lon, 5))
            sb.write_char(',')
            sb.write_string(fmt_num(tp.lat, 5))
            sb.write_char(',')
            sb.write_string(
              if clamp {
                "0.0"
              } else {
                ft_to_meters_str(
                  resolve_trail_altitude_ft(ac.trail, k, ac.altitude_ft),
                )
              },
            )
          }
          sb.write_string("</coordinates>\n")
          sb.write_string("      </LineString>\n")
        } else {
          sb.write_string("      <Point>\n")
          sb.write_string(
            if clamp {
              "        <altitudeMode>clampToGround</altitudeMode>\n"
            } else {
              "        <altitudeMode>absolute</altitudeMode>\n"
            },
          )
          sb.write_string("        <coordinates>")
          sb.write_string(fmt_num(pt.lon, 5))
          sb.write_char(',')
          sb.write_string(fmt_num(pt.lat, 5))
          sb.write_char(',')
          sb.write_string(if clamp { "0.0" } else { alt_m })
          sb.write_string("</coordinates>\n")
          sb.write_string("      </Point>\n")
        }
        sb.write_string("    </Placemark>\n")
      }
      None => ()
    }
  }

  for c in conflicts {
    match (pos_index.get(c.icao_a), pos_index.get(c.icao_b)) {
      (Some((lon_a, lat_a, alt_a)), Some((lon_b, lat_b, alt_b))) => {
        let title = severity_label(c.severity) +
          ": " +
          c.callsign_a +
          " vs " +
          c.callsign_b
        sb.write_string("    <Placemark>\n")
        sb.write_string("      <name>")
        sb.write_string(xml_escape(title))
        sb.write_string("</name>\n")
        sb.write_string("      <description>")
        sb.write_string("Sep: ")
        sb.write_string(fmt_num(c.current_horizontal_nm, 2))
        sb.write_string(" NM / ")
        sb.write_string(fmt_num(c.current_vertical_ft, 0))
        sb.write_string(" ft | CPA: ")
        sb.write_string(fmt_num(c.cpa_horizontal_nm, 2))
        sb.write_string(" NM in ")
        sb.write_string(fmt_num(c.time_to_cpa_sec, 1))
        sb.write_string(" s | Closing: ")
        sb.write_string(fmt_num(c.closing_speed_kt, 0))
        sb.write_string(" kt")
        sb.write_string("</description>\n")
        sb.write_string("      <styleUrl>#conflictLink</styleUrl>\n")
        sb.write_string("      <LineString>\n")
        sb.write_string("        <altitudeMode>absolute</altitudeMode>\n")
        sb.write_string("        <coordinates>")
        sb.write_string(fmt_num(lon_a, 5))
        sb.write_char(',')
        sb.write_string(fmt_num(lat_a, 5))
        sb.write_char(',')
        sb.write_string(alt_a)
        sb.write_char(' ')
        sb.write_string(fmt_num(lon_b, 5))
        sb.write_char(',')
        sb.write_string(fmt_num(lat_b, 5))
        sb.write_char(',')
        sb.write_string(alt_b)
        sb.write_string("</coordinates>\n")
        sb.write_string("      </LineString>\n")
        sb.write_string("    </Placemark>\n")
      }
      _ => ()
    }
  }

  sb.write_string("  </Document>\n</kml>\n")
  sb.to_string()
}
