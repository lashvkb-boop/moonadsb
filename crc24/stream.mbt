///|
/// Stateful streaming binary Mode-S Beast & AVR incremental frame decoders
/// for real-time RTL-SDR / dump1090 / readsb TCP (`30005` / `30002`) and WebSerial feeds.

///|
/// Encode a 7-byte or 14-byte Mode-S frame into Mode-S Beast binary wire format:
/// `0x1A` + frame type (`0x32` short / `0x33` long) + 6-byte big-endian 12MHz counter
/// + 1-byte RSSI signal level + payload, escaping every interior `0x1A` as `0x1A 0x1A`.
pub fn encode_beast_frame(
  frame_bytes : Array[Int32],
  timestamp_us~ : Int64 = 0L,
  signal_level~ : Int32 = 128,
) -> Array[Int32]? {
  let ftype = if frame_bytes.length() == 7 {
    0x32
  } else if frame_bytes.length() == 14 {
    0x33
  } else {
    return None
  }
  let ticks = if timestamp_us < 0L { 0L } else { timestamp_us * 12L }
  let out : Array[Int32] = [0x1A, ftype]
  let push_escaped = fn(raw : Int32) {
    let b = raw & 0xFF
    out.push(b)
    if b == 0x1A {
      out.push(0x1A)
    }
  }
  for shift = 40; shift >= 0; shift = shift - 8 {
    push_escaped(((ticks >> shift) & 0xFFL).to_int())
  }
  push_escaped(signal_level)
  for b in frame_bytes {
    push_escaped(b)
  }
  Some(out)
}

///|
enum BeastParserState {
  SeekSync
  ReadType
  ReadBody(Int32, Int32, Bool) // (payload_len, need_total, pending_escape)
}

///|
/// Stateful incremental Mode-S Beast binary stream decoder.
/// Safely reassembles frames split across arbitrary TCP / WebSerial byte chunks,
/// unescapes `0x1A 0x1A` across chunk boundaries, skips Mode-A/C (`0x31`) packets,
/// and resynchronizes automatically after corrupted prefix bytes.
pub struct BeastStreamDecoder {
  mut state : BeastParserState
  body : Array[Int32]
  mut frames_decoded : Int32
  mut mode_ac_skipped : Int32
  mut dropped_bytes : Int32
}

///|
pub fn BeastStreamDecoder::new() -> BeastStreamDecoder {
  {
    state: SeekSync,
    body: [],
    frames_decoded: 0,
    mode_ac_skipped: 0,
    dropped_bytes: 0,
  }
}

///|
pub fn BeastStreamDecoder::reset(self : BeastStreamDecoder) -> Unit {
  self.state = SeekSync
  self.body.clear()
}

///|
pub fn BeastStreamDecoder::frames_decoded(self : BeastStreamDecoder) -> Int32 {
  self.frames_decoded
}

///|
pub fn BeastStreamDecoder::mode_ac_skipped(self : BeastStreamDecoder) -> Int32 {
  self.mode_ac_skipped
}

///|
pub fn BeastStreamDecoder::dropped_bytes(self : BeastStreamDecoder) -> Int32 {
  self.dropped_bytes
}

///|
fn BeastStreamDecoder::start_frame_type(
  self : BeastStreamDecoder,
  ftype : Int32,
) -> Unit {
  self.body.clear()
  if ftype == 0x31 {
    // '1': Mode-A/C 2-byte payload (6 ts + 1 sig + 2 payload = 9 bytes); consume & skip
    self.state = ReadBody(2, 9, false)
  } else if ftype == 0x32 {
    // '2': Mode-S short 7-byte payload (6 ts + 1 sig + 7 = 14 bytes)
    self.state = ReadBody(7, 14, false)
  } else if ftype == 0x33 {
    // '3': Mode-S long 14-byte payload (6 ts + 1 sig + 14 = 21 bytes)
    self.state = ReadBody(14, 21, false)
  } else if ftype == 0x1A {
    // Consecutive 0x1A while seeking type; stay in ReadType
    self.dropped_bytes += 1
    self.state = ReadType
  } else {
    self.dropped_bytes += 2
    self.state = SeekSync
  }
}

///|
fn BeastStreamDecoder::finish_body(
  self : BeastStreamDecoder,
  payload_len : Int32,
) -> RawFrame? {
  if payload_len == 2 {
    self.mode_ac_skipped += 1
    self.body.clear()
    self.state = SeekSync
    return None
  }
  let mut ticks : Int64 = 0L
  for k = 0; k < 6; k = k + 1 {
    ticks = (ticks << 8) | self.body[k].to_int64()
  }
  let sig = self.body[6]
  let payload : Array[Int32] = []
  for k = 0; k < payload_len; k = k + 1 {
    payload.push(self.body[7 + k])
  }
  self.body.clear()
  self.state = SeekSync
  self.frames_decoded += 1
  Some({
    bytes: payload,
    timestamp_us: Some(ticks / 12L),
    signal_level: Some(sig),
  })
}

///|
/// Feed an arbitrary byte chunk into the incremental Beast decoder and collect
/// every complete Mode-S frame decoded from the stream so far.
pub fn BeastStreamDecoder::push_chunk(
  self : BeastStreamDecoder,
  chunk : Array[Int32],
) -> Array[RawFrame] {
  let out : Array[RawFrame] = []
  for raw in chunk {
    let b = raw & 0xFF
    match self.state {
      SeekSync =>
        if b == 0x1A {
          self.state = ReadType
        } else {
          self.dropped_bytes += 1
        }
      ReadType => self.start_frame_type(b)
      ReadBody(payload_len, need_total, pending_esc) =>
        if pending_esc {
          if b == 0x1A {
            // Valid escaped literal 0x1A byte inside metadata/payload
            self.body.push(0x1A)
            if self.body.length() == need_total {
              match self.finish_body(payload_len) {
                Some(f) => out.push(f)
                None => ()
              }
            } else {
              self.state = ReadBody(payload_len, need_total, false)
            }
          } else {
            // Unescaped 0x1A followed by new frame type -> premature frame resync
            self.dropped_bytes += self.body.length() + 1
            self.start_frame_type(b)
          }
        } else if b == 0x1A {
          self.state = ReadBody(payload_len, need_total, true)
        } else {
          self.body.push(b)
          if self.body.length() == need_total {
            match self.finish_body(payload_len) {
              Some(f) => out.push(f)
              None => ()
            }
          }
        }
    }
  }
  out
}

///|
/// Stateful incremental AVR / MLAT-AVR text line stream decoder (dump1090 TCP port 30002).
/// Reassembles frames split across arbitrary string chunks delimited by `\n`, `\r`, or `;`.
pub struct AvrStreamDecoder {
  buf : StringBuilder
  mut in_comment : Bool
  mut has_content : Bool
  mut frames_decoded : Int32
  mut ignored_lines : Int32
}

///|
pub fn AvrStreamDecoder::new() -> AvrStreamDecoder {
  {
    buf: StringBuilder(),
    in_comment: false,
    has_content: false,
    frames_decoded: 0,
    ignored_lines: 0,
  }
}

///|
pub fn AvrStreamDecoder::frames_decoded(self : AvrStreamDecoder) -> Int32 {
  self.frames_decoded
}

///|
pub fn AvrStreamDecoder::ignored_lines(self : AvrStreamDecoder) -> Int32 {
  self.ignored_lines
}

///|
fn AvrStreamDecoder::commit_line(
  self : AvrStreamDecoder,
  out : Array[RawFrame],
) -> Unit {
  let line = self.buf.to_string().trim().to_owned()
  self.buf.reset()
  self.has_content = false
  if line.length() == 0 {
    return
  }
  match parse_avr_line(line) {
    Some(f) => {
      self.frames_decoded += 1
      out.push(f)
    }
    None => self.ignored_lines += 1
  }
}

///|
/// Push an arbitrary AVR text chunk and emit all completed `RawFrame`s.
pub fn AvrStreamDecoder::push_chunk(
  self : AvrStreamDecoder,
  chunk : String,
) -> Array[RawFrame] {
  let out : Array[RawFrame] = []
  let len = chunk.length()
  for i = 0; i < len; i = i + 1 {
    let code = chunk[i].to_int()
    if self.in_comment {
      if code == 10 || code == 13 {
        self.in_comment = false
        self.ignored_lines += 1
      }
      continue
    }
    if code == 10 || code == 13 {
      self.commit_line(out)
    } else if !self.has_content && (code == 32 || code == 9) {
      continue
    } else if !self.has_content && code == 35 {
      // '#' starts a comment line; ignore everything including ';' until newline
      self.in_comment = true
    } else if code == 59 {
      // ';' closes an AVR frame immediately even without trailing newline
      self.buf.write_char(';')
      self.commit_line(out)
    } else {
      self.has_content = true
      self.buf.write_char(Int32::unsafe_to_char(code))
    }
  }
  out
}

///|
/// Flush any trailing unterminated frame buffered at EOF.
pub fn AvrStreamDecoder::flush(self : AvrStreamDecoder) -> Array[RawFrame] {
  let out : Array[RawFrame] = []
  if self.in_comment {
    self.in_comment = false
    self.ignored_lines += 1
    return out
  }
  self.commit_line(out)
  out
}
