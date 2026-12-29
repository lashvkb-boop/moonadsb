///|
/// ICAO Annex 7 Nationality & Registration Block record.
#derive(Eq, Debug)
pub(all) struct CountryAllocation {
  start : Int32
  end : Int32
  country : String
  iso2 : String
  reg_prefix : String
}

///|
/// Mode-A Squawk emergency classification.
#derive(Eq, Debug)
pub(all) enum SquawkAlert {
  Normal
  Hijack // 7500
  RadioFailure // 7600
  GeneralEmergency // 7700
}

///|
/// ICAO 6-bit character lookup table for ADS-B Aircraft Identification (TC 1-4).
/// Index 0..63 maps to `#ABCDEFGHIJKLMNOPQRSTUVWXYZ##### ###############0123456789######`.
const ICAO_CHARSET : String = "#ABCDEFGHIJKLMNOPQRSTUVWXYZ##### ###############0123456789######"

///|
/// Format a 24-bit ICAO address as a 6-character uppercase hex string (e.g. `4840D6`).
pub fn format_icao24(addr : Int32) -> String {
  let sb = StringBuilder()
  for shift = 20; shift >= 0; shift = shift - 4 {
    let d = (addr >> shift) & 0x0F
    if d < 10 {
      sb.write_char(Int32::unsafe_to_char(48 + d))
    } else {
      sb.write_char(Int32::unsafe_to_char(55 + d))
    }
  }
  sb.to_string()
}

///|
/// Parse a 6-hex-character ICAO24 address string into an Int (`0x000000..0xFFFFFF`).
pub fn parse_icao24(hex : String) -> Int32? {
  let s = hex.trim().to_owned()
  if s.length() != 6 {
    return None
  }
  let mut acc = 0
  for i = 0; i < 6; i = i + 1 {
    let c = s[i].to_int()
    let d = if c >= 48 && c <= 57 {
      c - 48
    } else if c >= 65 && c <= 70 {
      c - 55
    } else if c >= 97 && c <= 102 {
      c - 87
    } else {
      return None
    }
    acc = (acc << 4) | d
  }
  Some(acc)
}

///|
/// Decode 8 six-bit ICAO characters (48 bits from bytes 5..10 of a DF17 TC 1-4 frame)
/// into a trimmed callsign string (e.g. `"KLM1023"`, `"CCA981"`).
pub fn decode_callsign(
  b5 : Int32,
  b6 : Int32,
  b7 : Int32,
  b8 : Int32,
  b9 : Int32,
  b10 : Int32,
) -> String {
  let c0 = (b5 >> 2) & 0x3F
  let c1 = ((b5 & 0x03) << 4) | ((b6 >> 4) & 0x0F)
  let c2 = ((b6 & 0x0F) << 2) | ((b7 >> 6) & 0x03)
  let c3 = b7 & 0x3F
  let c4 = (b8 >> 2) & 0x3F
  let c5 = ((b8 & 0x03) << 4) | ((b9 >> 4) & 0x0F)
  let c6 = ((b9 & 0x0F) << 2) | ((b10 >> 6) & 0x03)
  let c7 = b10 & 0x3F
  let codes = [c0, c1, c2, c3, c4, c5, c6, c7]
  let sb = StringBuilder()
  for code in codes {
    let ch = ICAO_CHARSET[code].to_int()
    if ch != 35 {
      // skip '#' reserved/invalid padding
      sb.write_char(Int32::unsafe_to_char(ch))
    }
  }
  sb.to_string().trim().to_owned()
}

///|
/// Encode a callsign (up to 8 ASCII chars `[A-Z0-9 ]`) into 6 bytes (48 bits)
/// for ADS-B TC 1-4 Aircraft Identification messages.
pub fn encode_callsign(callsign : String) -> Array[Int32] {
  let vals : Array[Int32] = Array::make(8, 32) // space = 32
  let s = callsign.trim().to_owned()
  let n = if s.length() < 8 { s.length() } else { 8 }
  for i = 0; i < n; i = i + 1 {
    let c = s[i].to_int()
    let code = if c >= 65 && c <= 90 {
      c - 64 // 'A'..'Z' -> 1..26
    } else if c >= 97 && c <= 122 {
      c - 96 // 'a'..'z' -> 1..26
    } else if c >= 48 && c <= 57 {
      c // '0'..'9' -> 48..57
    } else {
      32 // space
    }
    vals[i] = code
  }
  let b5 = ((vals[0] & 0x3F) << 2) | ((vals[1] >> 4) & 0x03)
  let b6 = ((vals[1] & 0x0F) << 4) | ((vals[2] >> 2) & 0x0F)
  let b7 = ((vals[2] & 0x03) << 6) | (vals[3] & 0x3F)
  let b8 = ((vals[4] & 0x3F) << 2) | ((vals[5] >> 4) & 0x03)
  let b9 = ((vals[5] & 0x0F) << 4) | ((vals[6] >> 2) & 0x0F)
  let b10 = ((vals[6] & 0x03) << 6) | (vals[7] & 0x3F)
  [b5, b6, b7, b8, b9, b10]
}

///|
/// Decode a 13-bit Mode-S Identity (ID13) field into a 4-digit octal squawk code string.
/// Standard ICAO Mode-S ID13 bit layout (MSB bit 12 down to LSB bit 0):
/// `C1 A1 C2 A2 C4 A4 0 B1 D1 B2 D2 B4 D4`.
pub fn decode_id13_squawk(id13 : Int32) -> String {
  let c1 = (id13 >> 12) & 1
  let a1 = (id13 >> 11) & 1
  let c2 = (id13 >> 10) & 1
  let a2 = (id13 >> 9) & 1
  let c4 = (id13 >> 8) & 1
  let a4 = (id13 >> 7) & 1
  let b1 = (id13 >> 5) & 1
  let d1 = (id13 >> 4) & 1
  let b2 = (id13 >> 3) & 1
  let d2 = (id13 >> 2) & 1
  let b4 = (id13 >> 1) & 1
  let d4 = id13 & 1
  let a = (a4 << 2) | (a2 << 1) | a1
  let b = (b4 << 2) | (b2 << 1) | b1
  let c = (c4 << 2) | (c2 << 1) | c1
  let d = (d4 << 2) | (d2 << 1) | d1
  let sb = StringBuilder()
  sb.write_char(Int32::unsafe_to_char(48 + a))
  sb.write_char(Int32::unsafe_to_char(48 + b))
  sb.write_char(Int32::unsafe_to_char(48 + c))
  sb.write_char(Int32::unsafe_to_char(48 + d))
  sb.to_string()
}

///|
/// Encode a 4-digit octal squawk string (e.g. `"7700"`, `"1200"`) into the 13-bit Mode-S ID13 layout.
pub fn encode_id13_squawk(squawk : String) -> Int32? {
  if squawk.length() != 4 {
    return None
  }
  let a = squawk[0].to_int() - 48
  let b = squawk[1].to_int() - 48
  let c = squawk[2].to_int() - 48
  let d = squawk[3].to_int() - 48
  if a < 0 || a > 7 || b < 0 || b > 7 || c < 0 || c > 7 || d < 0 || d > 7 {
    return None
  }
  let a1 = a & 1
  let a2 = (a >> 1) & 1
  let a4 = (a >> 2) & 1
  let b1 = b & 1
  let b2 = (b >> 1) & 1
  let b4 = (b >> 2) & 1
  let c1 = c & 1
  let c2 = (c >> 1) & 1
  let c4 = (c >> 2) & 1
  let d1 = d & 1
  let d2 = (d >> 1) & 1
  let d4 = (d >> 2) & 1
  let id13 = (c1 << 12) |
    (a1 << 11) |
    (c2 << 10) |
    (a2 << 9) |
    (c4 << 8) |
    (a4 << 7) |
    (b1 << 5) |
    (d1 << 4) |
    (b2 << 3) |
    (d2 << 2) |
    (b4 << 1) |
    d4
  Some(id13)
}

///|
/// Classify a 4-digit squawk code for ICAO international emergency alerts.
pub fn classify_squawk(squawk : String) -> SquawkAlert {
  match squawk {
    "7500" => Hijack
    "7600" => RadioFailure
    "7700" => GeneralEmergency
    _ => Normal
  }
}

///|
/// Major ICAO Annex 10 Volume III Table 9-1 24-bit Aircraft Address Allocations.
let allocations : Array[CountryAllocation] = [
  {
    start: 0x004000,
    end: 0x0043FF,
    country: "Zimbabwe",
    iso2: "ZW",
    reg_prefix: "Z-",
  },
  {
    start: 0x008000,
    end: 0x00FFFF,
    country: "South Africa",
    iso2: "ZA",
    reg_prefix: "ZS-",
  },
  {
    start: 0x010000,
    end: 0x017FFF,
    country: "Egypt",
    iso2: "EG",
    reg_prefix: "SU-",
  },
  {
    start: 0x040000,
    end: 0x040FFF,
    country: "Ethiopia",
    iso2: "ET",
    reg_prefix: "ET-",
  },
  {
    start: 0x06A000,
    end: 0x06A3FF,
    country: "Qatar",
    iso2: "QA",
    reg_prefix: "A7-",
  },
  {
    start: 0x0C0000,
    end: 0x0C0FFF,
    country: "Panama",
    iso2: "PA",
    reg_prefix: "HP-",
  },
  {
    start: 0x0D0000,
    end: 0x0D7FFF,
    country: "Mexico",
    iso2: "MX",
    reg_prefix: "XA-",
  },
  {
    start: 0x100000,
    end: 0x1FFFFF,
    country: "Russia",
    iso2: "RU",
    reg_prefix: "RA-",
  },
  {
    start: 0x300000,
    end: 0x33FFFF,
    country: "Italy",
    iso2: "IT",
    reg_prefix: "I-",
  },
  {
    start: 0x340000,
    end: 0x37FFFF,
    country: "Spain",
    iso2: "ES",
    reg_prefix: "EC-",
  },
  {
    start: 0x380000,
    end: 0x3BFFFF,
    country: "France",
    iso2: "FR",
    reg_prefix: "F-",
  },
  {
    start: 0x3C0000,
    end: 0x3FFFFF,
    country: "Germany",
    iso2: "DE",
    reg_prefix: "D-",
  },
  {
    start: 0x400000,
    end: 0x43FFFF,
    country: "United Kingdom",
    iso2: "GB",
    reg_prefix: "G-",
  },
  {
    start: 0x440000,
    end: 0x447FFF,
    country: "Austria",
    iso2: "AT",
    reg_prefix: "OE-",
  },
  {
    start: 0x448000,
    end: 0x44FFFF,
    country: "Belgium",
    iso2: "BE",
    reg_prefix: "OO-",
  },
  {
    start: 0x458000,
    end: 0x45FFFF,
    country: "Denmark",
    iso2: "DK",
    reg_prefix: "OY-",
  },
  {
    start: 0x460000,
    end: 0x467FFF,
    country: "Finland",
    iso2: "FI",
    reg_prefix: "OH-",
  },
  {
    start: 0x468000,
    end: 0x46FFFF,
    country: "Greece",
    iso2: "GR",
    reg_prefix: "SX-",
  },
  {
    start: 0x478000,
    end: 0x47FFFF,
    country: "Norway",
    iso2: "NO",
    reg_prefix: "LN-",
  },
  {
    start: 0x480000,
    end: 0x487FFF,
    country: "Netherlands",
    iso2: "NL",
    reg_prefix: "PH-",
  },
  {
    start: 0x488000,
    end: 0x48FFFF,
    country: "Poland",
    iso2: "PL",
    reg_prefix: "SP-",
  },
  {
    start: 0x490000,
    end: 0x497FFF,
    country: "Portugal",
    iso2: "PT",
    reg_prefix: "CS-",
  },
  {
    start: 0x4A8000,
    end: 0x4AFFFF,
    country: "Sweden",
    iso2: "SE",
    reg_prefix: "SE-",
  },
  {
    start: 0x4B0000,
    end: 0x4B7FFF,
    country: "Switzerland",
    iso2: "CH",
    reg_prefix: "HB-",
  },
  {
    start: 0x4B8000,
    end: 0x4BFFFF,
    country: "Turkey",
    iso2: "TR",
    reg_prefix: "TC-",
  },
  {
    start: 0x4CA000,
    end: 0x4CAFFF,
    country: "Ireland",
    iso2: "IE",
    reg_prefix: "EI-",
  },
  {
    start: 0x4D0000,
    end: 0x4D03FF,
    country: "Luxembourg",
    iso2: "LU",
    reg_prefix: "LX-",
  },
  {
    start: 0x4D2000,
    end: 0x4D23FF,
    country: "Malta",
    iso2: "MT",
    reg_prefix: "9H-",
  },
  {
    start: 0x508000,
    end: 0x50FFFF,
    country: "Ukraine",
    iso2: "UA",
    reg_prefix: "UR-",
  },
  {
    start: 0x683000,
    end: 0x6833FF,
    country: "Kazakhstan",
    iso2: "KZ",
    reg_prefix: "UP-",
  },
  {
    start: 0x710000,
    end: 0x717FFF,
    country: "Saudi Arabia",
    iso2: "SA",
    reg_prefix: "HZ-",
  },
  {
    start: 0x718000,
    end: 0x71FFFF,
    country: "South Korea",
    iso2: "KR",
    reg_prefix: "HL",
  },
  {
    start: 0x738000,
    end: 0x73FFFF,
    country: "Israel",
    iso2: "IL",
    reg_prefix: "4X-",
  },
  {
    start: 0x750000,
    end: 0x757FFF,
    country: "Malaysia",
    iso2: "MY",
    reg_prefix: "9M-",
  },
  {
    start: 0x758000,
    end: 0x75FFFF,
    country: "Philippines",
    iso2: "PH",
    reg_prefix: "RP-",
  },
  {
    start: 0x768000,
    end: 0x76FFFF,
    country: "Singapore",
    iso2: "SG",
    reg_prefix: "9V-",
  },
  {
    start: 0x780000,
    end: 0x7BFFFF,
    country: "China",
    iso2: "CN",
    reg_prefix: "B-",
  },
  {
    start: 0x7C0000,
    end: 0x7FFFFF,
    country: "Australia",
    iso2: "AU",
    reg_prefix: "VH-",
  },
  {
    start: 0x800000,
    end: 0x83FFFF,
    country: "India",
    iso2: "IN",
    reg_prefix: "VT-",
  },
  {
    start: 0x840000,
    end: 0x87FFFF,
    country: "Japan",
    iso2: "JP",
    reg_prefix: "JA",
  },
  {
    start: 0x880000,
    end: 0x887FFF,
    country: "Thailand",
    iso2: "TH",
    reg_prefix: "HS-",
  },
  {
    start: 0x888000,
    end: 0x88FFFF,
    country: "Vietnam",
    iso2: "VN",
    reg_prefix: "VN-",
  },
  {
    start: 0x896000,
    end: 0x896FFF,
    country: "United Arab Emirates",
    iso2: "AE",
    reg_prefix: "A6-",
  },
  {
    start: 0x899000,
    end: 0x8993FF,
    country: "Taiwan, China",
    iso2: "TW",
    reg_prefix: "B-",
  },
  {
    start: 0x8A0000,
    end: 0x8A7FFF,
    country: "Indonesia",
    iso2: "ID",
    reg_prefix: "PK-",
  },
  {
    start: 0xA00000,
    end: 0xAFFFFF,
    country: "United States",
    iso2: "US",
    reg_prefix: "N",
  },
  {
    start: 0xC00000,
    end: 0xC3FFFF,
    country: "Canada",
    iso2: "CA",
    reg_prefix: "C-",
  },
  {
    start: 0xC80000,
    end: 0xC87FFF,
    country: "New Zealand",
    iso2: "NZ",
    reg_prefix: "ZK-",
  },
  {
    start: 0xE00000,
    end: 0xE3FFFF,
    country: "Argentina",
    iso2: "AR",
    reg_prefix: "LV-",
  },
  {
    start: 0xE40000,
    end: 0xE7FFFF,
    country: "Brazil",
    iso2: "BR",
    reg_prefix: "PP-",
  },
  {
    start: 0xE80000,
    end: 0xE80FFF,
    country: "Chile",
    iso2: "CL",
    reg_prefix: "CC-",
  },
]

///|
/// Look up the ICAO Annex 7 nationality allocation for a 24-bit aircraft address
/// using binary search over the sorted allocation table.
pub fn lookup_country(icao24 : Int32) -> CountryAllocation? {
  let addr = icao24 & 0xFFFFFF
  // Special sub-block check for Hong Kong (0x780000-0x7BFFFF includes China; HK uses 0x780A00-0x780BFF etc.)
  let mut lo = 0
  let mut hi = allocations.length() - 1
  while lo <= hi {
    let mid = (lo + hi) >> 1
    let item = allocations[mid]
    if addr < item.start {
      if mid == 0 {
        return None
      }
      hi = mid - 1
    } else if addr > item.end {
      lo = mid + 1
    } else {
      return Some(item)
    }
  }
  None
}

///|
/// Convenience helper returning the country name or `"Unknown"`.
pub fn country_name(icao24 : Int32) -> String {
  match lookup_country(icao24) {
    Some(a) => a.country
    None => "Unknown"
  }
}
