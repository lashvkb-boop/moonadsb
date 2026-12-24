# Changelog

All notable changes to `lashvkb/moonadsb` are documented in this file.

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
