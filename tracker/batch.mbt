///|
/// Multi-line batch capture ingestion (AVR / MLAT-AVR / plain hex / SBS-1 CSV / binary Beast stream)
/// with per-batch telemetry summary.

///|
#derive(Eq, Debug)
pub(all) struct BatchIngestReport {
  lines_processed : Int32
  frames_ingested : Int32
  sbs1_ingested : Int32
  fec_recovered : Int32
  skipped_lines : Int32
}

///|
/// Ingest a multi-line mixed capture text (AVR `*...;`, MLAT-AVR `@...;`, plain hex,
/// or port-30003 SBS-1 `MSG,...` CSV lines, ignoring blank lines and `#` comments).
pub fn AirspaceTracker::ingest_capture_text(
  self : AirspaceTracker,
  text : String,
  base_ms~ : Int64 = 0L,
  step_ms~ : Int64 = 100L,
  enable_fec~ : Bool = true,
) -> BatchIngestReport {
  let mut lines_processed = 0
  let mut frames_ingested = 0
  let mut sbs1_ingested = 0
  let mut fec_recovered = 0
  let mut skipped_lines = 0
  let mut cur_ms = base_ms

  for raw_line in text.split("\n") {
    let line = raw_line.trim().to_owned()
    if line.length() == 0 {
      continue
    }
    lines_processed += 1
    let first = line[0].to_int()
    if first == 35 {
      // '#' comment
      skipped_lines += 1
      continue
    }
    if line.has_prefix("MSG,") {
      if self.ingest_sbs1_line(line, cur_ms) {
        sbs1_ingested += 1
      } else {
        skipped_lines += 1
      }
      cur_ms += step_ms
    } else {
      match @crc24.parse_avr_line(line) {
        Some(rf) => {
          let ts = match rf.timestamp_us {
            Some(us) =>
              if us > 0L {
                let ms = us / 1000L
                // Keep synthetic stream clock aligned when plain AVR follows MLAT-AVR lines
                if ms > cur_ms {
                  cur_ms = ms
                }
                ms
              } else {
                cur_ms
              }
            None => cur_ms
          }
          self.stats.total_frames += 1
          match @decoder.decode_bytes(rf.bytes, enable_fec~) {
            Ok(frame) => {
              if frame.fec_corrected_bit is Some(_) {
                fec_recovered += 1
              }
              let _ = self.ingest_decoded(frame, ts)
              frames_ingested += 1
            }
            Err(_) => {
              self.stats.invalid_frames += 1
              skipped_lines += 1
            }
          }
        }
        None => skipped_lines += 1
      }
      cur_ms += step_ms
    }
  }
  {
    lines_processed,
    frames_ingested,
    sbs1_ingested,
    fec_recovered,
    skipped_lines,
  }
}

///|
/// Feed a raw binary Mode-S Beast byte chunk directly into a `BeastStreamDecoder`
/// and ingest all decoded Mode-S frames into `AirspaceTracker`.
pub fn AirspaceTracker::ingest_beast_chunk(
  self : AirspaceTracker,
  decoder : @crc24.BeastStreamDecoder,
  chunk : Array[Int32],
  fallback_ms~ : Int64 = 0L,
  enable_fec~ : Bool = true,
) -> Int32 {
  let frames = decoder.push_chunk(chunk)
  let mut count = 0
  for rf in frames {
    let ts = match rf.timestamp_us {
      Some(us) => if us > 0L { us / 1000L } else { fallback_ms }
      None => fallback_ms
    }
    self.stats.total_frames += 1
    match @decoder.decode_bytes(rf.bytes, enable_fec~) {
      Ok(frame) => {
        let _ = self.ingest_decoded(frame, ts)
        count += 1
      }
      Err(_) => self.stats.invalid_frames += 1
    }
  }
  count
}
