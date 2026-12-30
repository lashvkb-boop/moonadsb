# Sample Captures

This directory contains small, self-contained 1090MHz capture files for verifying decoding, CRC-24 1-bit FEC recovery, Mode-S Comm-B registers, and SBS-1 airspace conflict tracking without needing an RTL-SDR dongle attached.

## Files

- `real_modes1_excerpt.cu8` — 6,304 bytes (`3,152` complex 2.0 MSPS RTL-SDR unsigned 8-bit I/Q samples) containing 12 unmodified over-the-air 1090MHz radio bursts from Air Malta flight `AMC421` (`4D2023`, Malta) descending over Sicily, Italy. Excerpted from Salvatore Sanfilippo's [`antirez/dump1090`](https://github.com/antirez/dump1090) `testfiles/modes1.bin` under the **BSD-3-Clause** license (full copyright notice and disclaimer reproduced in [`../THIRD_PARTY_NOTICES.md`](../THIRD_PARTY_NOTICES.md)):
  - Clean `DF17` Identification (`AMC421`), Even/Odd Airborne Positions (`37.0986°N, 13.7862°E`), Velocity (`388 kt`, `-1920 fpm`), and `DF11` All-Call
  - Phase-enhanced `DF17` recovery (`+PH`), Hard 1-bit DF-header bit-1 recovery (`DF25 -> DF17`), and two real over-the-air 3-bit burst corruptions recovered by confidence-guided Soft-Decision 3-bit FEC (`[66, 85, 110]` and `[72, 76, 104]`)
  - Three PI-whitelisted `DF20`/`DF21` Comm-B replies (`BDS 1,0`, `BDS 1,7`, and `BDS 4,0` with `MCP 15,008 ft`, `QNH 1029.0 hPa`, `Squawk 0112`)
- `sample_capture.avr` — 8 annotated Mode-S / ADS-B frames in AVR (`*...;`) and MLAT (`@...;`) formats:
  - ICAO Doc 9871 DF17 reference vectors (TC 4 callsign, TC 11 even/odd airborne position, TC 19 ground speed & true airspeed)
  - One DF17 frame with bit 61 flipped to verify CRC-24 single-bit FEC recovery
  - One DF20 Comm-B BDS 4,0 frame (`38,000 ft`, `MCP 38,000 ft`, `QNH 1021.0 hPa`)
- `sample_sbs1.csv` — 5-aircraft BaseStation / SBS-1 (port 30003) snapshot over the Pearl River Delta sector, including two converging flights (`CSN301` and `CCA981`) that trigger a 3D CPA/TCPA alert and one `7700` squawk (`ANA811`).

## Reproducing Locally

```bash
# Run all unit + integration tests (includes verification of sample captures)
moon test --target js

# Replay real 1090MHz RTL-SDR I/Q radio capture, AVR log, or SBS-1 airspace feed directly from disk
moon run cmd/main -- replay examples/real_modes1_excerpt.cu8
moon run cmd/main -- replay examples/real_modes1_excerpt.cu8 --format kml > amc421_sicily.kml
moon run cmd/main -- replay examples/sample_capture.avr
moon run cmd/main -- replay examples/sample_sbs1.csv
moon run cmd/main -- rf --file examples/real_modes1_excerpt.cu8

# Or run the built-in CLI demo / dissect any single hex frame / Comm-B register / CPR pair
moon run cmd/main
moon run cmd/main -- decode 8D4840D6202CC371C32CE0576098
moon run cmd/main -- decode A0001692185BD5CF400000DFC696 --bds 4,4
moon run cmd/main -- sim --steps 5 --format geojson

# Run the decoding & 2.0 MSPS RF demodulation throughput benchmark
moon run cmd/bench

# Or open the browser dissector / RF oscilloscope / radar studio locally
python -m http.server 8080 --directory docs
```
