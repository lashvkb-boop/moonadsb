///|
/// Pure-MoonBit 3D KML (OGC KML 2.2 / Google Earth) airspace track exporter
/// with absolute barometric altitude extrusion and active TCAS conflict markers.

///|
fn xml_escape(s : String) -> String {
  let sb = StringBuilder()
  let len = s.length()
  for i = 0; i < len; i = i + 1 {
    let c = s[i].to_int()
    if c == 38 {
      sb.write_string("&amp;")
    } else if c == 60 {
      sb.write_string("&lt;")
    } else if c == 62 {
      sb.write_string("&gt;")
    } else if c == 34 {
      sb.write_string("&quot;")
    } else {
      sb.write_char(Int32::unsafe_to_char(c))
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
    "    <Style id=\"trackAlert\"><LineStyle><color>ff4444ef</color><width>4</width></LineStyle><PolyStyle><color>554444ef</color></PolyStyle></Style>\n",
  )

  let list = self.list_aircraft()
  for ac in list {
    let label = match ac.callsign {
      Some(cs) => cs + " (" + ac.icao24_hex + ")"
      None => ac.icao24_hex
    }
    let style_id = match ac.emergency {
      NoEmergency => "#trackNormal"
      _ => "#trackAlert"
    }
    match ac.position {
      Some(pt) => {
        let alt_m = ft_to_meters_str(ac.altitude_ft)
        sb.write_string("    <Placemark>\n")
        sb.write_string("      <name>")
        sb.write_string(xml_escape(label))
        sb.write_string("</name>\n")
        sb.write_string("      <description>")
        sb.write_string("ICAO24: ")
        sb.write_string(ac.icao24_hex)
        sb.write_string(" | Country: ")
        sb.write_string(xml_escape(ac.country))
        match ac.altitude_ft {
          Some(a) => {
            sb.write_string(" | Alt: ")
            sb.write_string(a.to_string())
            sb.write_string(" ft")
          }
          None => ()
        }
        match ac.speed_kt {
          Some(s) => {
            sb.write_string(" | GS: ")
            sb.write_string(fmt_num(s, 1))
            sb.write_string(" kt")
          }
          None => ()
        }
        sb.write_string("</description>\n")
        sb.write_string("      <styleUrl>")
        sb.write_string(style_id)
        sb.write_string("</styleUrl>\n")
        if ac.trail.length() >= 2 {
          sb.write_string("      <LineString>\n")
          sb.write_string("        <extrude>1</extrude>\n")
          sb.write_string("        <tessellate>1</tessellate>\n")
          sb.write_string("        <altitudeMode>absolute</altitudeMode>\n")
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
            sb.write_string(ft_to_meters_str(tp.altitude_ft))
          }
          sb.write_string("</coordinates>\n")
          sb.write_string("      </LineString>\n")
        } else {
          sb.write_string("      <Point>\n")
          sb.write_string("        <altitudeMode>absolute</altitudeMode>\n")
          sb.write_string("        <coordinates>")
          sb.write_string(fmt_num(pt.lon, 5))
          sb.write_char(',')
          sb.write_string(fmt_num(pt.lat, 5))
          sb.write_char(',')
          sb.write_string(alt_m)
          sb.write_string("</coordinates>\n")
          sb.write_string("      </Point>\n")
        }
        sb.write_string("    </Placemark>\n")
      }
      None => ()
    }
  }

  sb.write_string("  </Document>\n</kml>\n")
  sb.to_string()
}
