# Sample Captures

This directory contains small, self-contained 1090MHz capture files for verifying decoding, CRC-24 1-bit FEC recovery, Mode-S Comm-B registers, and SBS-1 airspace conflict tracking without needing an RTL-SDR dongle attached.

## Files

- `sample_capture.avr` — 8 annotated Mode-S / ADS-B frames in AVR (`*...;`) and MLAT (`@...;`) formats:
  - ICAO Doc 9871 DF17 reference vectors (TC 4 callsign, TC 11 even/odd airborne position, TC 19 ground speed & true airspeed)
  - One DF17 frame with bit 61 flipped to verify CRC-24 single-bit FEC recovery
  - One DF20 Comm-B BDS 4,0 frame (`38,000 ft`, `MCP 38,000 ft`, `QNH 1021.0 hPa`)
- `sample_sbs1.csv` — 5-aircraft BaseStation / SBS-1 (port 30003) snapshot over the Pearl River Delta sector, including two converging flights (`CSN301` and `CCA981`) that trigger a 3D CPA/TCPA alert and one `7700` squawk (`ANA811`).

## Reproducing Locally

```bash
# Run all unit + integration tests (includes verification of both sample files)
moon test --target js

# Run the built-in CLI demo or dissect any single hex frame / Comm-B register / CPR pair directly
moon run cmd/main
moon run cmd/main -- decode 8D4840D6202CC371C32CE0576098
moon run cmd/main -- decode A0001692185BD5CF400000DFC696 --bds 4,4
moon run cmd/main -- sim --steps 5 --format geojson

# Run the decoding & CPR throughput benchmark
moon run cmd/bench

# Or open the browser dissector / radar studio locally
python -m http.server 8080 --directory docs
```
