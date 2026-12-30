# Changelog

All notable changes to `lashvkb-boop/moonadsb` are documented in this file.

## [0.3.0] - 2026-12-30

### Added
- **Physical-Layer 1090MHz RF I/Q Demodulator (`demod/`)**:
  - Added pure-MoonBit zero-dependency `2.0 MSPS` & `2.4 MSPS` (6:5 boxcar matched-filter resampled) `cu8` physical-layer demodulator (`IqStreamDemodulator`, `demodulate_cu8`, `demodulate_cu8_2400`, `modulate_frame_cu8`, `inspect_rf_cu8_json`) with 4-quadrant symmetric 65,536-entry magnitude LUT, zero-copy cross-chunk seam scanning, 8 µs Mode-S preamble correlation + live SNR/dBFS metering, sub-sample phase enhancement, confidence-guided Soft-Decision 2-bit & 3-bit erasure FEC, and 60-second TTL PI-verified ICAO24 AP whitelist gating (restricted to `Clean`/`Hard1Bit` PI confirmations).
  - Connected `demod/` directly into `AirspaceTracker` (`ingest_demod_frames`, `ingest_cu8_chunk`, `ingest_cu8_buffer`) with per-aircraft `last_snr_db` & `last_rssi_dbfs` tracking, 1-click **Project RF to Radar** & `.cu8 / .beast / .avr / .sbs` file import, and automatic geographic radar viewport centering in `docs/index.html`.
  - Verified against Salvatore Sanfilippo's real over-the-air 1090MHz capture (`antirez/dump1090/testfiles/modes1.bin`, BSD-3-Clause): recovers **275 real frames** (+15 over hard-only baseline, including 2 real 3-bit soft recoveries, 1 DF-header bit-1 recovery, 14 phase-enhanced locks, and 42 whitelisted Mode-S/Comm-B frames with 0 false positives) at `30+ MSPS` (`>15×` real-time RTL-SDR) on single-thread JS V8; added 12-burst real excerpt `examples/real_modes1_excerpt.cu8`, CLI `rf` subcommand, and RF throughput workload in `cmd/bench`.
- **Protocol Coverage**:
  - `TC 28 Subtype 2` (1090ES ACAS RA broadcast, BDS 6,1) reusing `decode_bds30` validation guards.
  - `Comm-B BDS 4,4` (MRAR meteorological air report: wind speed/direction, static air temperature, static pressure, turbulence, humidity) via explicit `decode_bds44` / `decode_commb_with_bds(..., "4,4")` with ICAO range and status guards.
  - `Comm-B BDS 1,0` (Data Link Capability Report with `0x10` header, reserved-bit and OVC/subnetwork checks, auto-inferred on Phase 1 fast path), completing all 9 standard Mode-S Comm-B registers (`1,0 / 1,7 / 2,0 / 3,0 / 4,0 / 4,4 / 4,5 / 5,0 / 6,0`).
  - `Comm-B BDS 1,7` (Common Usage GICB 24-register capability bitmap, auto-inferred on Phase 1 fast path) and `Comm-B BDS 4,5` (MHR meteorological hazard report: turbulence, wind shear, microburst, icing, wake vortex, status-gated temperature, static pressure, radio height, rejecting BDS 1,7-shaped payloads).
  - `TC 23 Subtype 7` (1090-WP-15-20 test message 13-bit Mode-A squawk) with tracker emergency classification.
  - `TC 31` (Aircraft Operational Status) version-gated `HRD`, `NIC_baro`, and `SIL_supplement` fields, plus rejection of reserved subtypes `2..7`.
  - Global surface CPR pair decoding (`decode_global_surface`) and DO-260B 58-entry `NL(lat)` lookup table fixing the exact `±87°` polar boundary.
- **CLI Subcommands (`cmd/main`)**:
  - Added cross-target CLI subcommands (`decode [--no-fec] [--bds CODE]`, `cpr [--odd-newer]`, `country`, `corrupt`, `sim [--steps N] [--format summary|json|geojson|kml]`, `replay <FILE> [--input auto|cu8|beast|text] [--rate 2000000|2400000] [--lat LAT --lon LON] [--format summary|json|geojson|kml]`, `rf [--file PATH] [--rate 2000000|2400000] [--snr DB] [--errors 0..3]`, `--help`) with zero-dependency JS/Native file reading while keeping `wasm-gc`/`wasm` 4-target builds clean and `moon run cmd/main` default demo intact.
  - Exported `demodulate_cu8_2400` and `resolve_surface_cpr_pair` (supporting both DF17 and DF18 `TisbAdsr` frames) on the top-level `lashvkb-boop/moonadsb` package facade.
- **Performance**:
  - Replaced bit-by-bit CRC-24 and per-frame FEC heap allocations with 256-entry byte CRC-24 and precomputed 56/112-bit single-bit syndrome tables (lifting JS decode throughput to ~1.6M frames/sec under `v1.0.0-rc3` and ~6.7× faster bad-frame FEC rejection).

### Changed & Packaging
- Upgraded generated `.mbti` interfaces and browser ESM bridge to `moonc v1.0.0-rc3`, aligned module namespace to `lashvkb-boop/moonadsb` for `mooncakes.io` publication, added `.moonignore`, and tightened CI with `moon check --deny-warn`, `moon fmt`, and native/release test passes.

### Fixed
- **Bitfield & Framing Accuracy**:
  - Fixed `TC 29 Subtype 1` (BDS 6,2) 6-bit offset before autopilot/navigation mode flags and verified against real capture vectors.
  - Fixed `DF11` interrogator ID (`II/SI`) parity validation + 56-bit FEC, strict 7/14-byte DF length checks, and `DF18` Control Field (`CF`) routing with `"Non-ICAO"` labeling preserved inside `AirspaceTracker`.
  - Fixed 1-bit FEC in `decode_bytes` when RF noise flips DF header bits `0..4` on `DF17` / `DF18` / `DF11 (II=0)` frames (previously leaked as ghost `DF16`/`DF21` or `OtherDownlink`), and prevented noisy `DF17`/`DF18` frames from mutating into AP frames (`DF16`/`DF20`/`DF21`).
  - Fixed `TC 19` saturation sentinel (`diff_raw == 127`), zero-groundspeed heading (`None` instead of fake `0°`), empty `TC 28` squawk (`id13 == 0` no longer wipes existing squawk), and `AC13 M=1` metric flag rejection.
  - Unified `parse_beast_stream` onto `BeastStreamDecoder` so Mode-A/C (`0x31`) payloads cannot desync subsequent frames, and fixed `AvrStreamDecoder` comment lines containing `;`.
- **Tracker, CPA & Export**:
  - Fixed CPR jump filter to use the last valid position timestamp, ignored faulty `TC 15` zero-alt/zero-lon CPR reports, kept `last_seen_ms` monotonic with stale out-of-order CPR rejection, and synced mixed MLAT-AVR / plain AVR batch clocks.
  - Fixed ±180° dateline longitude wrap and pure-vertical co-track convergence (`rvx == 0, rvy == 0`) via exact 3D cylinder-slab breach window intersection in `compute_pair_cpa`, SBS-1 emergency/ground flags (including clearing cancelled `7500/7600/7700` squawk alerts while preserving explicit `TC 28/1` states), ground-to-air takeoff synthetic `0 ft` reset, 3D KML missing-altitude trail interpolation (preventing `0.0 m` sea-level spikes), `TC 19` `gnss_baro_diff_ft` `0 ft` (`diff_raw = 1`) vs `None` (`0`) / saturated (`127`) roundtrip encoding, Comm-B `BDS 5,0 / 6,0` track-context disambiguation, and OGC KML 2.2 `clampToGround` + TCAS conflict links + XML `&apos;` escaping.
  - Updated `docs/index.html` short-frame random bit flip, ground/emergency data-tag rendering, real `wasm-gc` size (`103.5 KB`), and `TC 23/7` / `TC 28/2` / `TC 29/1` presets.

## [0.2.0] - 2026-12-24

### Added
- **Stateful Streaming Framing Decoders (`crc24/stream.mbt`)**:
  - `BeastStreamDecoder`: incremental binary Mode-S Beast TCP stream decoder (port 30005) supporting arbitrary byte chunking, cross-boundary `0x1A 0x1A` unescaping, Mode-A/C packet skipping, and automatic resynchronization after corrupted prefix bytes.
  - `encode_beast_frame`: Mode-S Beast binary wire encoder with `0x1A` escaping for end-to-end stream roundtrip testing.
  - `AvrStreamDecoder`: incremental line-buffered AVR / MLAT-AVR text stream parser (port 30002).
- **Mode-S Comm-B `BDS 2,0` & `BDS 3,0` (`decoder/commb.mbt`)**:
  - `decode_bds20`: Aircraft Identification register (ICAO Doc 9871 Table A-2-32) with strict 6-bit AIS character validation.
  - `decode_bds30`: ACAS Active Resolution Advisory (TCAS RA, ICAO Doc 9871 Table A-2-48) decoding ARA maneuver summary (`CLIMB`, `INCREASE_CLIMB`, `DESCEND`, `CLEAR_OF_CONFLICT`, etc.), RAC complements, RAT/MTE flags, and threat ICAO24 or relative range/bearing.
- **3D KML 2.2 Exporter & Batch Ingestion (`tracker/kml.mbt`, `tracker/batch.mbt`)**:
  - `AirspaceTracker::to_kml`: zero-dependency OGC KML 2.2 exporter with absolute barometric altitude extrusion for Google Earth / QGIS.
  - `AirspaceTracker::ingest_capture_text` & `ingest_beast_chunk`: mixed AVR/SBS-1 capture log ingestion and live Beast stream integration.
- **Interactive Browser Studio (`docs/index.html`)**:
  - Added 1-click **Export 3D KML**, **Replay AVR/SBS-1 Log**, and explicit **Comm-B BDS 2,0–6,0** (including live ACAS RA preset) inspection powered by rebuilt pure-MoonBit JS ESM bridge.

### Fixed
- Replaced paraphrased `LICENSE` with verbatim OSI-approved Apache License 2.0 text (`apache.org/licenses/LICENSE-2.0.txt`).
- Added `.gitattributes` to normalize LF line endings cleanly across Windows and Linux CI.

## [0.1.0] - 2026-12-23

### Added
- Initial pure-MoonBit zero-dependency 1090MHz Mode-S / ADS-B engine (`crc24`, `icao`, `cpr`, `decoder`, `encoder`, `tracker`, `bridge`, `cmd`).
- Mode-S Comm-B `BDS 4,0`, `BDS 5,0`, `BDS 6,0` registers, 3D CPA/TCPA conflict detection, RFC 7946 GeoJSON export, multi-target GitHub Actions CI (`js`/`wasm-gc`/`wasm`), and live GitHub Pages ATC Radar Studio.
