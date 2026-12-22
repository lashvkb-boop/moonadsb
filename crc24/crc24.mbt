///|
/// ICAO Annex 10 Mode-S 24-bit CRC parity generator polynomial:
/// G(x) = x^24 + x^23 + x^22 + x^21 + x^20 + x^19 + x^18 + x^17
///      + x^16 + x^15 + x^14 + x^13 + x^12 + x^10 + x^3 + 1
/// Lower 24 bits: 0xFFF409.
pub const ICAO_CRC24_POLY : Int32 = 0xFFF409

///|
/// Result of parsing a raw or wrapped Mode-S frame (hex, AVR, or Beast).
#derive(Eq, Debug)
pub(all) struct RawFrame {
  bytes : Array[Int32]
  timestamp_us : Int64?
  signal_level : Int32?
}

///|
/// Result of 1-bit Forward Error Correction (FEC) on a 112-bit Mode-S frame.
#derive(Eq, Debug)
pub(all) struct FecResult {
  bytes : Array[Int32]
  valid : Bool
  corrected_bit : Int32?
  syndrome : Int32
}

///|
fn hex_nibble(code : Int32) -> Int32? {
  if code >= 48 && code <= 57 {
    Some(code - 48)
  } else if code >= 65 && code <= 70 {
    Some(code - 55)
  } else if code >= 97 && code <= 102 {
    Some(code - 87)
  } else {
    None
  }
}

///|
fn nibble_to_hex_char(v : Int32) -> Char {
  let d = v & 0x0F
  if d < 10 {
    Int32::unsafe_to_char(48 + d)
  } else {
    Int32::unsafe_to_char(55 + d)
  }
}

///|
/// Parse a hexadecimal string into an array of byte values (0..255).
/// Ignores surrounding whitespace and optional `*` / `;` AVR framing markers.
pub fn hex_to_bytes(hex : String) -> Array[Int32]? {
  let nibbles : Array[Int32] = []
  let len = hex.length()
  let mut i = 0
  while i < len {
    let c = hex[i].to_int()
    if c == 32 || c == 9 || c == 10 || c == 13 || c == 42 || c == 59 {
      i += 1
      continue
    }
    match hex_nibble(c) {
      Some(v) => nibbles.push(v)
      None => return None
    }
    i += 1
  }
  if nibbles.length() == 0 || nibbles.length() % 2 != 0 {
    return None
  }
  let out : Array[Int32] = []
  let mut j = 0
  while j < nibbles.length() {
    out.push((nibbles[j] << 4) | nibbles[j + 1])
    j += 2
  }
  Some(out)
}

///|
/// Format an array of bytes (0..255) into an uppercase hexadecimal string.
pub fn bytes_to_hex(bytes : Array[Int32]) -> String {
  let sb = StringBuilder()
  for b in bytes {
    sb.write_char(nibble_to_hex_char((b >> 4) & 0x0F))
    sb.write_char(nibble_to_hex_char(b & 0x0F))
  }
  sb.to_string()
}

///|
/// Parse an AVR / raw hex Mode-S line:
/// - Plain hex: `8D4840D6202CC371C32CE0576098`
/// - Standard AVR: `*8D4840D6202CC371C32CE0576098;`
/// - Timestamped AVR-MLAT: `@0123456789AB8D4840D6202CC371C32CE0576098;`
pub fn parse_avr_line(line : String) -> RawFrame? {
  let trimmed = line.trim().to_owned()
  if trimmed.length() < 14 {
    return None
  }
  let first = trimmed[0].to_int()
  if first == 64 {
    // '@' MLAT timestamped AVR: '@' + 12 hex chars (48-bit 12MHz counter) + frame hex + ';'
    let mut end = trimmed.length()
    if trimmed[end - 1].to_int() == 59 {
      end -= 1
    }
    if end < 13 + 14 {
      return None
    }
    let ts_hex = trimmed[1:13].to_owned()
    let body_hex = trimmed[13:end].to_owned()
    match (hex_to_bytes(ts_hex), hex_to_bytes(body_hex)) {
      (Some(ts_bytes), Some(frame_bytes)) => {
        if frame_bytes.length() != 7 && frame_bytes.length() != 14 {
          return None
        }
        let mut ticks : Int64 = 0L
        for b in ts_bytes {
          ticks = (ticks << 8) | b.to_int64()
        }
        // 12 MHz clock -> microseconds
        let us = ticks / 12L
        Some({ bytes: frame_bytes, timestamp_us: Some(us), signal_level: None, })
      }
      _ => None
    }
  } else {
    match hex_to_bytes(trimmed) {
      Some(frame_bytes) => {
        if frame_bytes.length() != 7 && frame_bytes.length() != 14 {
          return None
        }
        Some({ bytes: frame_bytes, timestamp_us: None, signal_level: None, })
      }
      None => None
    }
  }
}

///|
/// Parse Mode-S Beast binary stream frames from a byte array.
/// Beast framing: `0x1A` escape + frame type (`'2'` = 7-byte short, `'3'` = 14-byte long)
/// + 6-byte big-endian 12MHz timestamp + 1-byte signal level + payload.
/// Inside payload/metadata, literal `0x1A` is escaped as `0x1A 0x1A`.
pub fn parse_beast_stream(stream : Array[Int32]) -> Array[RawFrame] {
  let frames : Array[RawFrame] = []
  let n = stream.length()
  let mut i = 0
  while i + 1 < n {
    if (stream[i] & 0xFF) != 0x1A {
      i += 1
      continue
    }
    let ftype = stream[i + 1] & 0xFF
    let payload_len = if ftype == 0x32 {
      7 // '2' Mode-S short
    } else if ftype == 0x33 {
      14 // '3' Mode-S long (extended squitter)
    } else {
      i += 1
      continue
    }
    i += 2
    let need = 6 + 1 + payload_len
    let buf : Array[Int32] = []
    let mut ok = true
    while buf.length() < need {
      if i >= n {
        ok = false
        break
      }
      let b = stream[i] & 0xFF
      i += 1
      if b == 0x1A {
        if i < n && (stream[i] & 0xFF) == 0x1A {
          i += 1
          buf.push(0x1A)
        } else {
          // Unexpected unescaped frame boundary; rewind so outer loop catches it
          i -= 1
          ok = false
          break
        }
      } else {
        buf.push(b)
      }
    }
    if ok && buf.length() == need {
      let mut ticks : Int64 = 0L
      for k = 0; k < 6; k = k + 1 {
        ticks = (ticks << 8) | buf[k].to_int64()
      }
      let sig = buf[6]
      let payload : Array[Int32] = []
      for k = 0; k < payload_len; k = k + 1 {
        payload.push(buf[7 + k])
      }
      frames.push({
        bytes: payload,
        timestamp_us: Some(ticks / 12L),
        signal_level: Some(sig),
      })
    }
  }
  frames
}

///|
/// Extract a single bit at 0-based MSB index `bit_idx` from a byte array.
pub fn bit_get(bytes : Array[Int32], bit_idx : Int32) -> Int32 {
  let byte_idx = bit_idx >> 3
  let shift = 7 - (bit_idx & 7)
  if byte_idx < 0 || byte_idx >= bytes.length() {
    0
  } else {
    (bytes[byte_idx] >> shift) & 1
  }
}

///|
/// Extract an unsigned integer of `width` bits (1..30) starting at 0-based MSB `start_bit`.
pub fn bits_extract(
  bytes : Array[Int32],
  start_bit : Int32,
  width : Int32,
) -> Int32 {
  let mut acc = 0
  for i = 0; i < width; i = i + 1 {
    acc = (acc << 1) | bit_get(bytes, start_bit + i)
  }
  acc
}

///|
/// Compute the 24-bit ICAO Mode-S CRC over the payload bytes (all bytes except the final 3 parity bytes).
/// For a 14-byte extended squitter frame, computes CRC over bytes `0..11`.
/// For a 7-byte short frame, computes CRC over bytes `0..4`.
pub fn crc24_payload(bytes : Array[Int32]) -> Int32 {
  let n = bytes.length()
  if n < 4 {
    return 0
  }
  let data_len = n - 3
  let mut crc = 0
  for i = 0; i < data_len; i = i + 1 {
    let b = bytes[i] & 0xFF
    crc = crc ^ (b << 16)
    for _bit = 0; _bit < 8; _bit = _bit + 1 {
      if (crc & 0x800000) != 0 {
        crc = ((crc << 1) ^ ICAO_CRC24_POLY) & 0xFFFFFF
      } else {
        crc = (crc << 1) & 0xFFFFFF
      }
    }
  }
  crc
}

///|
/// Compute the 24-bit CRC syndrome (remainder) across the entire frame including parity bytes.
/// Returns `0` for a valid DF17/DF18/DF19/DF11 frame with zero bit errors.
/// For DF0/4/5/16/20/21 frames where parity is XOR'd with the aircraft ICAO24 address,
/// the returned syndrome equals the aircraft's 24-bit ICAO address (AP field recovery).
pub fn crc24_syndrome(bytes : Array[Int32]) -> Int32 {
  let n = bytes.length()
  if n < 4 {
    return -1
  }
  let computed = crc24_payload(bytes)
  let parity = ((bytes[n - 3] & 0xFF) << 16) |
    ((bytes[n - 2] & 0xFF) << 8) |
    (bytes[n - 1] & 0xFF)
  computed ^ parity
}

///|
/// Returns true if the frame has a zero ICAO CRC-24 syndrome.
pub fn crc24_check(bytes : Array[Int32]) -> Bool {
  crc24_syndrome(bytes) == 0
}

///|
/// Compute and write the 24-bit ICAO CRC into the final 3 bytes of a 7-byte or 14-byte frame copy.
pub fn crc24_stamp(payload_with_space : Array[Int32]) -> Array[Int32] {
  let out = payload_with_space.copy()
  let n = out.length()
  if n < 4 {
    return out
  }
  let crc = crc24_payload(out)
  out[n - 3] = (crc >> 16) & 0xFF
  out[n - 2] = (crc >> 8) & 0xFF
  out[n - 1] = crc & 0xFF
  out
}

///|
/// Build the 112-entry single-bit error syndrome table for 112-bit Mode-S frames.
/// Entry `k` holds the 24-bit CRC syndrome produced by flipping bit `k` (0 = MSB of byte 0).
fn single_bit_syndrome(frame_len_bytes : Int32, bit_pos : Int32) -> Int32 {
  let buf : Array[Int32] = Array::make(frame_len_bytes, 0)
  let byte_idx = bit_pos >> 3
  let mask = 1 << (7 - (bit_pos & 7))
  buf[byte_idx] = mask
  crc24_syndrome(buf)
}

///|
/// Flip a single bit at 0-based MSB position `bit_pos` in a copy of `bytes`.
pub fn flip_bit(bytes : Array[Int32], bit_pos : Int32) -> Array[Int32] {
  let out = bytes.copy()
  let byte_idx = bit_pos >> 3
  if byte_idx >= 0 && byte_idx < out.length() {
    let mask = 1 << (7 - (bit_pos & 7))
    out[byte_idx] = (out[byte_idx] ^ mask) & 0xFF
  }
  out
}

///|
/// Attempt ICAO CRC-24 validation and single-bit Forward Error Correction (FEC)
/// on a 112-bit (14-byte) or 56-bit (7-byte) Mode-S frame.
/// Because the Mode-S CRC-24 generator has minimum Hamming distance >= 3 over 112 bits,
/// every single-bit error produces a unique non-zero 24-bit syndrome and can be
/// unambiguously located and corrected.
pub fn crc24_fix_single_bit(bytes : Array[Int32]) -> FecResult {
  let n = bytes.length()
  if n != 7 && n != 14 {
    return {
      bytes: bytes.copy(),
      valid: false,
      corrected_bit: None,
      syndrome: -1,
    }
  }
  let syn = crc24_syndrome(bytes)
  if syn == 0 {
    return {
      bytes: bytes.copy(),
      valid: true,
      corrected_bit: None,
      syndrome: 0,
    }
  }
  let total_bits = n * 8
  for bit = 0; bit < total_bits; bit = bit + 1 {
    if single_bit_syndrome(n, bit) == syn {
      let fixed = flip_bit(bytes, bit)
      if crc24_syndrome(fixed) == 0 {
        return {
          bytes: fixed,
          valid: true,
          corrected_bit: Some(bit),
          syndrome: syn,
        }
      }
    }
  }
  { bytes: bytes.copy(), valid: false, corrected_bit: None, syndrome: syn, }
}
