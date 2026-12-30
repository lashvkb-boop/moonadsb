# MoonADSB

[![License: Apache-2.0](https://img.shields.io/badge/License-Apache--2.0-blue.svg)](LICENSE)
[![Targets: JS | WASM-GC | WASM](https://img.shields.io/badge/Targets-JS%20%7C%20WASM--GC%20%7C%20WASM-brightgreen.svg)](#构建与实测数据)

一个用纯 MoonBit 写的端到端 1090MHz Mode-S / ADS-B 射频解调、协议解析、流式分帧与航迹追踪库——从 **RTL-SDR 2.0 MSPS 原始 `cu8` I/Q 无线电采样**直通 **3D 雷达航迹与 KML/GeoJSON**，零外部依赖，可直接编译到 `js`、`wasm-gc`、`wasm` 与 `native`。

- 在线试玩 / Playground：<https://lashvkb-boop.github.io/moonadsb/>
- Package Registry：[`lashvkb-boop/moonadsb` on mooncakes.io](https://mooncakes.io/docs/lashvkb-boop/moonadsb)
- 协议实现笔记与坑点取舍：[`docs/PROTOCOL_NOTES.md`](docs/PROTOCOL_NOTES.md)
- 本地测试抓包样本：[`examples/`](examples/) · 变更记录：[`CHANGELOG.md`](CHANGELOG.md)

---

## 为什么做这个库

平时折腾 1090MHz 航空信号（`dump1090` / `readsb` / `pyModeS`）时，一直想做一个不绑 C/Rust 工具链、能把整条链路打通的纯 MoonBit 实现：**既能直接吃 RTL-SDR 录下来的 2.0 MSPS 原始 `cu8` I/Q 射频采样解调出天上的真实飞机，又能在命令行回放抓包日志，还能编进纯静态网页现场拖入 `.cu8` 文件看 1090MHz 射频波形和软判决纠错**。

逛了一圈 `mooncakes.io`，目前还没有航空 Mode-S / ADS-B 相关的包。这类协议核心其实就是位运算、CRC-24 查错、格雷码和球面坐标换算，写起来非常顺手，顺便也能拿一个真实的协议项目验证同一份 MoonBit 代码编成 `js`、`wasm-gc`、`wasm` 三个后端的实际表现。

---

## 模块划分

```text
lashvkb-boop/moonadsb
├── demod/      2.0 / 2.4 MSPS cu8 RF I/Q 物理层解调器（65536 项幅度查表、8 µs 前导码检测、相位增强、置信度软判决 2/3-bit FEC、60s TTL AP 白名单与 AWGN 信道调制器）
├── crc24/      Hex/AVR/MLAT 拆行、Mode-S Beast 二进制流状态机、查表法 CRC-24 与 56/112-bit 单比特 FEC
├── icao/       ICAO 24-bit 国籍号段二分查表、6-bit 呼号编解码、Mode-A 应答机编码与 7500/7600/7700 识别
├── cpr/        DO-260B 58 项 NL(lat) 静态查表、空中/地面 Global 与 Local CPR 编解码、球面距离/方位计算
├── decoder/    DF0–DF21（含 DF11 II/SI、DF18 CF 分流）、ADS-B TC 1–31（含 Q=0 格雷码高度、TC 23/7、TC 28/2、TC 29/1、TC 31）、Comm-B 全部 9 张标准表（BDS 1,0 / 1,7 / 2,0 / 3,0 / 4,0 / 4,4 / 4,5 / 5,0 / 6,0）
├── encoder/    DF17 编码器与多机合成报文流生成器（用于往返测试与离线回放）
├── tracker/    AirspaceTracker 航迹融合、混合 AVR/MLAT/SBS-1/Beast 导入、3D CPA/TCPA 防撞计算、JSON / GeoJSON / 3D KML 导出
├── bridge/     供浏览器直接调用的 JS ESM / WASM-GC 桥接导出层（含 .cu8 射频直解与波形输出）
├── cmd/        main（CLI 解码 / CPR / RF 调制解调 / 空域回放）与 bench（解码 + 2.0 MSPS RF 吞吐压测）
└── docs/       纯静态交互雷达与 1090MHz RF 示波器测试台（GitHub Pages）及协议踩坑笔记
```

---

## 设计取舍与已知边界

写协议库刻意没往“大而全”里硬塞，下面几条是最主要的取舍，细节和踩坑经过记在 [`docs/PROTOCOL_NOTES.md`](docs/PROTOCOL_NOTES.md) 里：

1. **物理层置信度软判决 + 纯十六进制严格 1-bit FEC**：在纯十六进制层只对 PI 帧（DF17/18 及 `II=0` 的 DF11，含帧头 0..4 位）做 1-bit FEC，绝不盲修 2-bit；而在有原始 I/Q 射频采样时，`demod/` 结合每比特幅值裕度 `|a - c|` 仅在最弱的 `6–10` 个低置信度比特上做定向 2/3-bit 软判决，既能捞回弱信号/碰撞损毁的真实航班，又在 10 万采样纯高斯白噪测试中保持 **0 误报**；AP 帧（DF0/4/5/16/20/21）则必须命中已证实的活跃 `ICAO24` 白名单才放行。
2. **CPR 跨纬度带时直接丢弃，不硬猜坐标**：偶帧和奇帧刚好跨过 `NL(lat)` 分界线时，Global CPR 经度解不唯一，硬算会跳出几百公里。遇到这种情况直接返回 `None`，交给 `AirspaceTracker` 在有接收机坐标时退回 Local CPR，再用上一次有效定位时间过滤 30 秒内的异常跳点。
3. **Comm-B 既能自动猜，也留了显式指定接口**：被动接收机看不到地面问询的是哪张 Comm-B 表，所以默认先看确定性强的 `BDS 1,0 / 2,0 / 3,0 / 1,7`，再结合保留零位、合理飞行包络和已有航迹状态消歧 `BDS 4,0 / 5,0 / 6,0`；可选气象表 `BDS 4,4 / 4,5` 保持显式按需解码，调用 `decode_commb_hex(hex, "4,4")` 或 `"4,5"` 即可。
4. **目前没做的部分**：不封装 USB 硬件驱动（`librtlsdr`）也不做多站 MLAT 定位解算（只提供 Beast 12MHz 与 RF `0.5 µs` 到达时间戳）；单帧地面位置（TC 5–8）在没配对时仍需 45 NM 内参考坐标。

---

## 安装与快速上手

### 作为依赖安装（mooncakes.io）

```bash
moon add lashvkb-boop/moonadsb
```

然后在你的 `moon.pkg` 里引入 `"lashvkb-boop/moonadsb"`（或按需单独引入子包如 `"lashvkb-boop/moonadsb/decoder"`）。

### 从源码构建与运行示例

```bash
git clone https://github.com/lashvkb-boop/moonadsb.git
cd moonadsb

# 静态检查与全部单元测试（102 项，覆盖 2.0/2.4 MSPS 实机 RF I/Q 解调、Soft 2/3-bit FEC、CLI 实机文件回放、3D 垂直防撞、航迹状态机与 KML 插值、56/112-bit 含 DF 头单比特 FEC、逐字节 Beast 流与 Comm-B）
moon check --deny-warn
moon test --target js
moon test --target native

# 如本地有 Wasm 运行时
moon test --target wasm-gc
moon test --target wasm

# 运行内置演示（参考报文剖析、Comm-B ACAS RA 与空域冲突）
moon run cmd/main

# 直接用 CLI 回放本地 .cu8 实机射频采样 / AVR / SBS-1 抓包文件，或解码单条报文、导出 3D KML
moon run cmd/main -- --help
moon run cmd/main -- replay examples/real_modes1_excerpt.cu8
moon run cmd/main -- replay examples/real_modes1_excerpt.cu8 --format kml > amc421_sicily.kml
moon run cmd/main -- replay examples/sample_sbs1.csv
moon run cmd/main -- rf --file examples/real_modes1_excerpt.cu8
moon run cmd/main -- decode 8D4840D6202CC371C32CE0576098
moon run cmd/main -- decode A0001692185BD5CF400000DFC696 --bds 4,4
moon run cmd/main -- cpr 8D40621D58C382D690C8AC2863A7 8D40621D58C386435CC412692AD6
moon run cmd/main -- sim --steps 5 --format kml > prd_airspace.kml

# 运行吞吐基准
moon run cmd/bench

# 本地预览网页测试台
moon build --target js --release
python -m http.server 8080 --directory docs
```

### 代码调用示例

```moonbit
// 1. 解码单条 ICAO DF17 报文（默认开启 CRC-24 单比特自动纠错）
let frame = @moonadsb.decode_frame("8D4840D6202CC371C32CE0576098").unwrap()

// 2. 偶帧 + 奇帧解算 Global CPR 经纬度
let pos = @moonadsb.resolve_cpr_pair(
  "8D40621D58C382D690C8AC2863A7",
  "8D40621D58C386435CC412692AD6",
).unwrap()

// 3. 显式解码 DF20/DF21 Comm-B 寄存器（支持 "1,0" / "1,7" / "2,0" / "3,0" / "4,0" / "4,4" / "4,5" / "5,0" / "6,0"）
let bds40 = @moonadsb.decode_commb_hex("A0001838CA380031440000F40D53", "4,0")
let bds44 = @moonadsb.decode_commb_hex("A0001692185BD5CF400000DFC696", "4,4")
let bds45 = @moonadsb.decode_commb_hex("A00004190001FB80000000000000", "4,5")
let acas_ra = @moonadsb.decode_commb_hex("A000183830A40205E06CB0000000", "3,0")

// 4. 逐包处理 dump1090 (30005 端口) 二进制 Beast 流并导出 3D KML / GeoJSON
let bdec = @moonadsb.create_beast_stream()
let tr = @moonadsb.create_tracker(receiver_lat=Some(22.6393), receiver_lon=Some(113.8107))
let _ = tr.ingest_beast_chunk(bdec, chunk_bytes)
let kml_3d = tr.to_kml()
let geojson = tr.to_geojson()

// 5. 直接从 RTL-SDR 2.0 MSPS 原始 cu8 射频采样解调（支持分片流式输入与置信度软判决 FEC）
let iq_dec = @moonadsb.create_iq_demodulator()
let rf_frames = iq_dec.push_cu8(raw_cu8_chunk)
let tail_frames = iq_dec.flush()
```

---

## 实机 1090MHz RF 射频录音验证（`antirez/dump1090/testfiles/modes1.bin`）

除了 ICAO Doc 9871 参考向量外，我们直接拿 Salvatore Sanfilippo 录制的公开实机 2.0 MSPS RTL-SDR 1090MHz 射频原文件 `modes1.bin`（BSD-3-Clause，713,736 字节 / 356,868 复采样，西西里岛上空 Air Malta `AMC421` 真实下降航迹）端到端测试 `demod/`：

| 解调配置 | 解出真实帧数 | 相对硬判决增益 | 恢复明细（全部验证归属 `4D2023 / AMC421`，0 误报） |
|---|---:|---:|---|
| 硬判决基线（Hard 1-bit + AP 白名单） | 260 | — | Clean + Hard 1-bit + 42 帧白名单 Mode-S/Comm-B |
| **完整 `demod/`（+ 相位增强 + 软判决 2/3-bit）** | **275** | **+15 帧** | **+14 帧相位增强、+2 帧真实 3-bit 软判决恢复（`[66,85,110]` / `[72,76,104]`）、1 帧 DF 帧头第 1 位纠错、42 帧真实 `DF0/4/5/20/21`（自动识别 `BDS 1,0 / 1,7 / 2,0 / 4,0 / 5,0 / 6,0`）** |

仓库内置了其中 12 帧精选实机片段 [`examples/real_modes1_excerpt.cu8`](examples/real_modes1_excerpt.cu8)（6.3 KB），浏览器测试台的 **RF Baseband** 页可一键加载或直接拖入任意本地 `.cu8` 录音文件。

---

## 参考向量核验

所有核心位域与公式均对照 ICAO Doc 9871 公开参考报文做了回归测试：

| 报文（Hex） | 协议类型 | 解码结果 |
|---|---|---|
| `5D4CA2D468FE2F` | DF11 All-Call (56-bit) | `4CA2D4` (Ireland), `CA=5`, 56-bit CRC `0x000000` |
| `8D4840D6202CC371C32CE0576098` | DF17 TC 4 | `4840D6` (Netherlands), 呼号 `KLM1023`, CRC `0x000000` |
| `8D40621D58C382D690C8AC2863A7` + `8D40621D58C386435CC412692AD6` | DF17 TC 11 (Even+Odd) | `40621D` (UK), `38,000 ft`, `52.25720°N, 3.91937°E` |
| `8D485020994409940838175B284F` | DF17 TC 19/1 | `485020`, GS `159.2 kt`, Track `182.88°`, VR `-832 fpm` |
| `8DA05F219B06B6AF189400CBC33F` | DF17 TC 19/3 | `A05F21`, TAS `375.0 kt`, Hdg `243.98°`, VR `-2304 fpm` |
| `8D780D22BF5450000000004096CF` | DF17 TC 23/7 (Test) | `780D22` (China), Mode-A 应答机 `7600` (RadioFailure) |
| `8D780A12E2A40205E06CB063BED7` | DF17 TC 28/2 (BDS 6,1) | `780A12` (China), 1090ES ACAS RA `INCREASE_CLIMB`, Threat `781B2C` |
| `8DA05629EA21485CBF3F8CADAEEB` | DF17 TC 29/1 (BDS 6,2) | `A05629` (United States), MCP `16,992 ft`, QNH `1012.8 hPa`, Hdg `66.8°`, AP/VNAV/LNAV/TCAS |
| `A800178D10010080F50000D5893C` | DF21 Comm-B BDS 1,0 | Data Link Capability（ACAS Operational, RTCA v1, GICB/ID/Squitter） |
| `A0000638FA81C10000000081A92F` | DF20 Comm-B BDS 1,7 | Common Usage GICB Capability（支持 `0,5..6,0` 等多张寄存器） |
| `A0001838CA380031440000F40D53` | DF20 Comm-B BDS 4,0 | `38,000 ft`, MCP `38,000 ft`, QNH `1021.0 hPa` |
| `A0001692185BD5CF400000DFC696` | DF20 Comm-B BDS 4,4 (MRAR) | Wind `22 kt` / `344.5°`, SAT `-48.75°C`, FOM `1`（显式 `4,4` 解码） |
| `A00004190001FB80000000000000` | DF20 Comm-B BDS 4,5 (MHR) | SAT `-4.50°C`, 湍流/风切变/结冰/无线电高度门控（显式 `4,5` 解码） |
| `A000183830A40205E06CB0000000` | DF20 Comm-B BDS 3,0 | ACAS RA `INCREASE_CLIMB`, Threat ICAO `781B2C`, RAC `0x8` |
| 对上述 DF17 逐一翻转 0..111 任意单比特 | CRC-24 1-Bit FEC | 112 / 112 全部定位并还原原帧；双比特错误安全拒收 |

---

## 构建与实测数据

环境：MoonBit `v1.0.0-rc3` (`moon 0.1.20261218`)，Windows x64 + Node.js V8；GitHub Actions Linux CI 同步跑 `js` / `wasm-gc` / `wasm` / `native` 四个后端：

| 指标 | 实测结果 |
|---|---|
| `moon check --deny-warn` | 0 errors, 0 warnings |
| `moon test` | 102 / 102 passed (`js` / `wasm-gc` / `wasm` / `native`) |
| `bridge.wasm` (`wasm-gc --release`) | 146,664 bytes (143.2 KB) |
| `bridge.wasm` (`wasm --release`) | 149,553 bytes (146.0 KB) |
| `bridge.js` (`js --release`) | 514,194 bytes (502.1 KB) |
| 单线程完整 DF17 解码 + 查表 CRC-24 | ~1,600,000 frames/sec（约 0.6 µs/帧，Node.js V8 实测） |
| **单线程 2.0 MSPS `cu8` RF I/Q 物理层解调** | **~30.4 MSPS（约 15.2× 实时 RTL-SDR 速率，`modes1.bin` Node.js V8 实测）** |

---

## License

所有 MoonBit 源码均按公开的 ICAO Annex 10 Volume IV、ICAO Doc 9871 与 RTCA DO-260B 规范独立实现，未移植其他开源仓库代码，采用 [Apache License 2.0](LICENSE) 开源。用于验证射频解调器的公开实机 1090MHz 录音测试片段（`examples/real_modes1_excerpt.cu8`）摘自 `antirez/dump1090`（BSD-3-Clause），完整版权声明与免责条款见 [`THIRD_PARTY_NOTICES.md`](THIRD_PARTY_NOTICES.md)。
