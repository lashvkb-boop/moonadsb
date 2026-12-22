# MoonADSB — Pure-MoonBit 1090MHz Mode-S & ADS-B Aviation Protocol Engine

[![License: Apache-2.0](https://img.shields.io/badge/License-Apache--2.0-blue.svg)](LICENSE)
[![Language: MoonBit](https://img.shields.io/badge/Language-MoonBit%20v1.0-purple.svg)](https://www.moonbitlang.com/)
[![Targets: WASM-GC | WASM | JS](https://img.shields.io/badge/Targets-WASM--GC%20%7C%20WASM%20%7C%20JS-brightgreen.svg)](#multi-target-builds--benchmarks)

> **纯 MoonBit 零外部依赖实现的 1090MHz Mode-S / ADS-B 航空应答机协议解析、CRC-24 1-Bit 前向纠错、CPR 测地线定位、3D TCAS 空域冲突检测与浏览器端实时雷达工作室。**
>
> **A zero-dependency, pure-MoonBit ICAO Doc 9871 / RTCA DO-260B 1090MHz Mode-S & ADS-B protocol decoder/encoder, CRC-24 1-bit FEC engine, CPR geodesic solver, 3D CPA/TCPA airspace conflict detector, and browser WASM/JS radar studio.**

🌐 **Live Interactive Radar Studio (GitHub Pages)**: <https://lashvkb-boop.github.io/moonadsb/>

---

## 核心亮点 / Why MoonADSB?

目前 `mooncakes.io` 生态中尚无面向航空 1090MHz 无线电应答机（Mode-S / ADS-B）的基础协议与空域分析库。`MoonADSB` 以 **100% 纯 MoonBit + 零第三方外部依赖** 填补了这一空白，面向边缘端 SDR 接收器、浏览器端无后端雷达监控、航班安全教学仿真与低空/通用航空轨迹分析场景：

- **完整 ICAO Annex 10 CRC-24 与 1-Bit 前向纠错（FEC）**：精确实现生成多项式 `0xFFF409`，支持 56-bit / 112-bit 帧校验、DF0/4/5/16/20/21 的 AP 字段 ICAO24 地址反解，以及覆盖全部 112 个比特位的**单比特自动定位与无损修复**（复现 `dump1090` / `rs1090` 工业级无线电纠错能力）。
- **多协议输入接入**：原生解析裸十六进制帧、标准 AVR（`*...;`）、MLAT 时间戳 AVR（`@...;`）、**Mode-S Beast 二进制流**（含 `0x1A` 转义恢复）以及端口 30003 **SBS-1 / BaseStation CSV** 流。
- **全量 Mode-S & ADS-B Extended Squitter 解码 + 编码闭环**：
  - Downlink Formats：`DF0`, `DF4`, `DF5`, `DF11`, `DF16`, `DF17`, `DF18`, `DF20`, `DF21`
  - ADS-B Type Codes：`TC 1–4`（呼号与尾流等级）、`TC 5–8`（地面位置与非线性地速）、`TC 9–18 / 20–22`（空中气压/GNSS 高度，同时支持 **Q=1 25ft 与 Q=0 Gillham 格雷码 100ft**）、`TC 19`（地速矢量与空速/真航向/垂直速率/GNSS-气压差）、`TC 28`（应急状态与 13-bit 应答机编码 `7500/7600/7700`）、`TC 29`（MCP 目标高度、QNH 修正海压与自动驾驶模式）、`TC 31`（ADS-B 版本与 NIC/NACp/SIL）
  - 内置完整 **DF17 二进制编码器**，支持无损闭环往返测试与多机空域合成仿真。
- **精确 CPR 测地线定位算法**：严格实现 ICAO `NL(lat)` 纬度分区函数、Global Airborne CPR（偶帧 + 奇帧跨区校验）、Local Airborne/Surface CPR、CPR 17-bit 编码器，以及 WGS-84 Haversine 大圆距离、初始方位角、目标点推算、3D 斜距与 1090MHz 视距无线电地平线计算。
- **有状态空域追踪 + 3D CPA/TCPA 冲突告警**：自动融合多帧状态、维护航迹尾迹、识别过期目标，并在本地 ENU 切平面求解任意两机间的 **最近会遇点（CPA）与到达时间（TCPA）**，实时触发 `LOSS_OF_SEPARATION`、`TCAS_RA` 与 `TCAS_TA` 三级告警。
- **零依赖结构化导出与浏览器端实时雷达**：纯 MoonBit 输出单帧 JSON 剖析、全空域 JSON 快照与 **RFC 7946 GeoJSON FeatureCollection**，并通过 `foreign_library` 直接编译为 JS ESM 与 **80.6 KB WASM-GC** 模块，在浏览器内实现零后端实时雷达交互。

---

## 模块架构 / Architecture

```mermaid
flowchart LR
  IN["Raw Hex / AVR / Beast Binary / SBS-1 CSV"] --> CRC["crc24<br/>CRC-24 (0xFFF409) & 1-Bit FEC"]
  CRC --> DEC["decoder<br/>DF0-DF21 & ADS-B TC 1-31"]
  ICAO["icao<br/>Annex 7 Country / Callsign / Squawk"] --> DEC
  CPR["cpr<br/>NL(lat), Global/Local CPR, WGS-84"] --> TRK["tracker<br/>AirspaceTracker + SBS-1"]
  DEC --> TRK
  ENC["encoder<br/>DF17 Binary Encoder & PRD Fleet Sim"] --> CRC
  TRK --> CONF["tracker/conflict<br/>3D CPA/TCPA & TCAS TA/RA/LoS"]
  TRK --> SER["tracker/serialize<br/>JSON Snapshot & RFC 7946 GeoJSON"]
  CONF --> SER
  SER --> API["moonadsb (Root Facade)"]
  API --> CLI["cmd/main & cmd/bench"]
  API --> BR["bridge (JS ESM & WASM-GC)"]
  BR --> WEB["docs/index.html<br/>Live Browser ATC Radar Studio"]
```

---

## 目录结构 / Package Layout

| 包路径 | 职责说明 |
|---|---|
| `crc24/` | Hex / AVR / MLAT / Beast 二进制解析、ICAO `0xFFF409` CRC-24 校验、AP 反解与 112-bit 单比特 FEC 纠错 |
| `icao/` | ICAO Annex 7 全球 24-bit 地址国籍表（含中国 `B-` `780000–7BFFFF` 等 50 区块二分查找）、6-bit 呼号与 Mode-A ID13 应答机编解码 |
| `cpr/` | `NL(lat)` 分区、Global/Local Airborne & Surface CPR 解码与编码、WGS-84 距离/方位/投影/斜距/无线电视距 |
| `decoder/` | DF0–DF21 与 ADS-B TC 1–31 全协议解码、Gillham 格雷码高度、TCAS/应急状态与自动驾驶模式 |
| `encoder/` | DF17 二进制帧编码器（TC 4/11/19/28/29）及珠三角多机空域仿真流生成器 |
| `tracker/` | `AirspaceTracker` 有状态多机融合、SBS-1 解析、3D CPA/TCPA 冲突检测、JSON 与 GeoJSON 序列化 |
| `bridge/` | `foreign_library` 导出层，同时编译至 JS ESM 与 WASM-GC / WASM |
| `cmd/main/` & `cmd/bench/` | 命令行剖析演示程序与高负载性能基准测试 |
| `docs/` | 零后端交互式浏览器雷达工作室（可直接打开或托管至 GitHub Pages） |

---

## 快速开始 / Quick Start

### 1. 安装 MoonBit 工具链并运行测试

```bash
# 静态检查（0 error, 0 warning）
moon check

# 运行全部 33 项单元测试、ICAO 标准向量测试与 40 点全球 CPR 属性测试
moon test --target js

# 在支持 WASM 运行时的环境可同时验证 wasm-gc / wasm 后端
moon test --target wasm-gc
moon test --target wasm
```

### 2. 运行 CLI 演示与吞吐量压测

```bash
# 运行真实 ICAO Doc 9871 帧剖析、CPR 定位、1-bit FEC 纠错与珠三角 TCAS 冲突仿真
moon run cmd/main

# 运行 20,000 帧解码 + 10,000 次 Global CPR + 500 次 FEC 综合基准测试
moon run cmd/bench
```

### 3. 构建多目标产物并本地预览浏览器雷达

```bash
moon build --target js --release
moon build --target wasm-gc --release
moon build --target wasm --release

# 本地启动静态服务预览浏览器雷达工作室
python -m http.server 8080 --directory docs
# 访问 http://localhost:8080
```

### 4. 在 MoonBit 项目中调用 API

```moonbit
// 1. 解析真实 ICAO DF17 帧（自动启用 CRC-24 1-bit FEC）
let frame = @moonadsb.decode_frame("8D4840D6202CC371C32CE0576098").unwrap()
// => icao24="4840D6", country="Netherlands", callsign="KLM1023"

// 2. 偶帧 + 奇帧 Global CPR 解算 WGS-84 经纬度
let pos = @moonadsb.resolve_cpr_pair(
  "8D40621D58C382D690C8AC2863A7",
  "8D40621D58C386435CC412692AD6",
).unwrap()
// => lat=52.25720°N, lon=3.91937°E, alt=38,000 ft

// 3. 有状态空域追踪 + 3D CPA/TCPA 冲突检测 + GeoJSON 导出
let tr = @moonadsb.simulate_prd_airspace(5, step_sec=5.0)
let alerts = tr.detect_conflicts()
let geojson = tr.to_geojson()
```

---

## 权威 ICAO 参考向量核验 / Verified ICAO Reference Vectors

| 真实抓包十六进制帧 | 类型 | 解码结果核验 |
|---|---|---|
| `8D4840D6202CC371C32CE0576098` | DF17 TC 4 | `ICAO=4840D6` (Netherlands), Callsign `KLM1023`, CRC `0x000000` |
| `8D40621D58C382D690C8AC2863A7` + `8D40621D58C386435CC412692AD6` | DF17 TC 11 (Even+Odd) | `ICAO=40621D` (UK), `38,000 ft`, Global CPR `52.25720°N, 3.91937°E` |
| `8D485020994409940838175B284F` | DF17 TC 19/1 | `ICAO=485020` (Netherlands), GS `159.2 kt`, Hdg `182.88°`, VR `-832 fpm`, GNSS-Baro `+550 ft` |
| `8DA05F219B06B6AF189400CBC33F` | DF17 TC 19/3 | `ICAO=A05F21` (USA), TAS `375.0 kt`, Hdg `243.98°`, VR `-2304 fpm` |
| 任意翻转 0..111 位单比特 | CRC-24 1-Bit FEC | **112/112 位全量自动定位并无损修复** |

---

## 多目标构建体积与实测性能 / Multi-Target Builds & Benchmarks

实测环境：MoonBit `v1.0.0-rc2` (`moon 0.1.20261207`)，Windows x64 + Node.js V8：

| 指标 | 实测结果 |
|---|---|
| `moon check` 静态检查 | **0 errors, 0 warnings** |
| `moon test` 单元测试与属性测试 | **33 / 33 PASSED (100%)**（含 112 位全覆盖 FEC + 40 点全球四半球 CPR 往返） |
| Release 产物：`bridge.wasm` (`wasm-gc`) | **80,624 bytes (80.6 KB)** |
| Release 产物：`bridge.wasm` (`wasm`) | **105,960 bytes (103.5 KB)** |
| Release 产物：`bridge.js` (`js` ESM) | **236,827 bytes (231.3 KB)** |
| 单线程完整 DF17 解码 + CRC-24 吞吐量 | **657,179 frames/sec**（50,000 帧仅耗时 `76.1 ms`，约 `1.52 µs/帧`） |

---

## 原创声明与开源协议 / Originality & License

- 本项目为 **100% 原创 MoonBit 实现**，协议位域与数学公式严格依据公开国际民航标准 **ICAO Annex 10 Volume IV**、**ICAO Doc 9871** 与 **RTCA DO-260B** 从零编写，不依赖任何第三方 C/Rust/JS 解析库。
- 开发过程中遵循 MoonBit 开源黑客松工程规范，全部架构边界、协议算法、单测向量与多目标验证均由作者完整把控并持续公开提交。
- 本项目采用 [Apache-2.0 License](LICENSE) 开源。
