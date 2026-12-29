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
        let st = self.ingest_decoded(frame, ts)
        match rf.signal_level {
          Some(sig) if sig > 0 => {
            let norm = if sig > 255 { 255.0 } else { sig.to_double() }
            st.last_rssi_dbfs = Some(20.0 * @math.log10(norm / 255.0))
          }
          _ => ()
        }
        count += 1
      }
      Err(_) => self.stats.invalid_frames += 1
    }
  }
  count
}

///|
/// Fuse an array of physical-layer `DemodFrame`s directly into `AirspaceTracker`,
/// preserving microsecond arrival clocks, Hard/Soft FEC telemetry, and per-aircraft
/// `last_snr_db` + `last_rssi_dbfs` signal metrics.
pub fn AirspaceTracker::ingest_demod_frames(
  self : AirspaceTracker,
  frames : Array[@demod.DemodFrame],
  base_ms~ : Int64 = 1000L,
) -> Int32 {
  let mut count = 0
  for df in frames {
    let ts_ms = base_ms + df.timestamp_us / 1000L
    self.stats.total_frames += 1
    match @decoder.decode_bytes(df.bytes, enable_fec=false) {
      Ok(decoded) => {
        match df.recovery {
          Hard1Bit | Soft2Bit | Soft3Bit => self.stats.fec_recovered_frames += 1
          _ => ()
        }
        let st = self.ingest_decoded(decoded, ts_ms)
        st.last_snr_db = Some(df.snr_db)
        st.last_rssi_dbfs = Some(df.signal_dbfs)
        count += 1
      }
      Err(_) => self.stats.invalid_frames += 1
    }
  }
  count
}

///|
/// Push a streaming `2.0 MSPS` or `2.4 MSPS` RTL-SDR `cu8` I/Q byte chunk through `demod`
/// and fuse all recovered aircraft frames directly into `AirspaceTracker`.
pub fn AirspaceTracker::ingest_cu8_chunk(
  self : AirspaceTracker,
  demod : @demod.IqStreamDemodulator,
  iq_bytes : Bytes,
  sample_rate_hz~ : Int32 = 2000000,
  base_ms~ : Int64 = 1000L,
) -> Int32 {
  let frames = if sample_rate_hz == @demod.SAMPLE_RATE_2400_HZ {
    demod.push_cu8_2400(iq_bytes)
  } else {
    demod.push_cu8(iq_bytes)
  }
  self.ingest_demod_frames(frames, base_ms~)
}

///|
/// One-shot end-to-end physical-to-airspace pipeline: demodulate a complete `2.0 MSPS` or `2.4 MSPS`
/// `cu8` I/Q buffer (with Soft-Decision FEC + Phase Enhancement) and fuse all tracks into `AirspaceTracker`.
pub fn AirspaceTracker::ingest_cu8_buffer(
  self : AirspaceTracker,
  iq_bytes : Bytes,
  sample_rate_hz~ : Int32 = 2000000,
  base_ms~ : Int64 = 1000L,
) -> (Int32, @demod.DemodStats) {
  let (frames, dstats) = if sample_rate_hz == @demod.SAMPLE_RATE_2400_HZ {
    @demod.demodulate_cu8_2400(iq_bytes)
  } else {
    @demod.demodulate_cu8(iq_bytes)
  }
  let ingested = self.ingest_demod_frames(frames, base_ms~)
  (ingested, dstats)
}
