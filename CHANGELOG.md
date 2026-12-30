# Changelog

`lashvkb-boop/moonadsb` 版本变更记录。

## [0.3.0] - 2026-12-30

### Added
- `demod/`：新增纯 MoonBit `2.0 MSPS` 与 `2.4 MSPS`（6:5 盒式匹配滤波重采样）`cu8` I/Q 物理层解调器（`IqStreamDemodulator`、`demodulate_cu8`、`demodulate_cu8_2400`、`modulate_frame_cu8`、`inspect_rf_cu8_json`），包含 65,536 项幅度查表、8 µs 前导相关与 SNR/dBFS 计算、亚采样相位补偿、按脉冲幅值差排序的软判决 2/3-bit 纠错，以及 60 秒 TTL 的 PI 活跃白名单。在 `antirez/dump1090` 实机录音 `modes1.bin` 上实测解出 275 帧（硬判决基线 260 帧，0 误报），内置 12 帧实机截取样本 `examples/real_modes1_excerpt.cu8` 与 `THIRD_PARTY_NOTICES.md`。
- `tracker/` & `docs/index.html`：打通 `demod/` 到 `AirspaceTracker` 的直连接口（`ingest_demod_frames`、`ingest_cu8_chunk`、`ingest_cu8_buffer`），记录单机 `last_snr_db` / `last_rssi_dbfs`；网页测试台新增 **RF Baseband** 波形与比特置信度视图、本地 `.cu8 / .beast / .avr / .sbs` 文件导入以及雷达视窗按航迹自动居中。
- `decoder/` & `cpr/`：补齐 Mode-S Comm-B `BDS 1,0`、`BDS 1,7`、`BDS 4,4`（MRAR）、`BDS 4,5`（MHR），至此覆盖全部 9 张常用标准 Comm-B 表；新增 ADS-B `TC 23/7`（测试报文应答机码）、`TC 28/2`（1090ES ACAS RA）、`TC 31` 版本门控字段，以及双帧地面 `decode_global_surface` / `resolve_surface_cpr_pair` 与 DO-260B 58 项 `NL(lat)` 查找表。
- `cmd/main`：新增 `replay`（跨 JS/Native 直接读取本地 `.cu8 / .beast / .avr / .sbs` 文件回放并导出摘要、JSON、GeoJSON 或 3D KML）、`rf`（支持 `--file`）、`decode`、`cpr`、`country`、`corrupt`、`sim` 子命令；`cmd/bench` 增加 50 万复采样射频吞吐测试。
- `crc24/`：改为 256 项字节查表 CRC-24 与预计算 56/112-bit 单比特综合征表，消除坏帧拒收时的堆分配。

### Changed
- 升级工具链与 `.mbti` 接口至 `moonc v1.0.0-rc3`，清理流式解码器私有字段暴露，完善四后端（`js / wasm-gc / wasm / native`）`--deny-warn` 与 `--release` CI 流程。

### Fixed
- 修复 `DF11 / DF17 / DF18` 帧头前 5 位（`bits 0..4`）发生单比特翻转时绕过 FEC 漏成 `DF16 / DF21` 假目标的问题，并阻止坏 `DF17/18` 帧反向修成 AP 帧。
- 修复 `TC 29 Subtype 1`（BDS 6,2）自动驾驶/导航模式标志前的 6-bit 偏移；修复 `DF11` `II/SI` 校验、`DF18` `CF` 非 ICAO 地址标记、`TC 19` 零地速航向与高度差 `0 ft` / 饱和值往返编码、空 `TC 28` 应答机覆写以及 `AC13 M=1` 拒收。
- 修复 3D CPA 在两机同航向同速叠飞（水平相对速度为 0）时的纯垂直穿层漏报；修复应答机从 `7500/7600/7700` 切回常规码后紧急态不复位、起飞离地瞬间残留滑行合成 `0 ft` 高度、3D KML 空中缺测高度点掉到 `0.0 m` 海平面，以及混合 MLAT-AVR / 普通 AVR 流时钟不同步问题。

## [0.2.0] - 2026-12-24

### Added
- `crc24/stream.mbt`：新增 `BeastStreamDecoder`（30005 端口二进制流跨包 `0x1A 0x1A` 状态机）、`encode_beast_frame` 与 `AvrStreamDecoder`。
- `decoder/commb.mbt`：新增 `BDS 2,0`（航班呼号）与 `BDS 3,0`（TCAS / ACAS RA 决断告警）。
- `tracker/kml.mbt` & `tracker/batch.mbt`：新增 OGC KML 2.2 3D 航迹导出与混合 AVR/SBS-1 批量文本导入。

### Fixed
- 替换 `LICENSE` 为标准 Apache-2.0 原文，添加 `.gitattributes` 统一跨平台 LF 换行。

## [0.1.0] - 2026-12-23

### Added
- 初始版本：实现 1090MHz Mode-S / ADS-B 核心解码、Comm-B `BDS 4,0 / 5,0 / 6,0`、Global/Local CPR、3D CPA 冲突检测、GeoJSON 导出与 GitHub Pages 雷达测试台。
