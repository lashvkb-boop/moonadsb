# MoonADSB

[![License: Apache-2.0](https://img.shields.io/badge/License-Apache--2.0-blue.svg)](LICENSE)
[![MoonBit v1.0](https://img.shields.io/badge/MoonBit-v1.0-purple.svg)](https://www.moonbitlang.com/)
[![Targets: JS | WASM-GC | WASM](https://img.shields.io/badge/Targets-JS%20%7C%20WASM--GC%20%7C%20WASM-brightgreen.svg)](#builds-and-benchmarks)

一个用纯 MoonBit 编写的 1090MHz Mode-S / ADS-B 航空应答机报文编解码与航迹追踪库，不依赖第三方 C/Rust/JS 库，支持直接编译到 `js`、`wasm-gc` 与 `wasm`。

A pure-MoonBit 1090MHz Mode-S and ADS-B transponder protocol library (ICAO Annex 10 / Doc 9871 / RTCA DO-260B) with CRC-24 1-bit FEC, CPR geodesic positioning, Mode-S Comm-B registers, stateful airspace tracking, and 3D CPA/TCPA conflict detection.

- 在线演示页面 / Browser Demo: <https://lashvkb-boop.github.io/moonadsb/>
- 示例抓包文件 / Sample Captures: [`examples/`](examples/)

---

## 功能范围 / Scope

动手前查过 `mooncakes.io`，目前还没有航空 1090MHz（Mode-S / ADS-B）相关的协议包。这个协议本身基本都是位域拆包、CRC 校验和球面三角运算，用 MoonBit 写起来比较顺手，且不绑外部依赖，同一份源码可以直接跑在命令行、Node.js 或纯静态网页里。

- **帧解析、流式分帧与 CRC-24 纠错 (`crc24/`)**
  - 支持裸 Hex、AVR (`*...;`)、带 12MHz 时间戳的 MLAT AVR (`@...;`)、Mode-S Beast 二进制流编码与解析（处理 `0x1A` 转义）
  - 新增有状态增量流解析器 **`BeastStreamDecoder`**（适配 `dump1090`/`readsb` 30005 端口任意 TCP 分包/跨包转义/异常字节自恢复）与 **`AvrStreamDecoder`**（30002 端口增量行流）
  - 实现 ICAO `0xFFF409` 24-bit CRC 校验、DF0/4/5/16/20/21 的 AP 字段地址反解，以及 112-bit 单比特前向纠错（FEC）
- **ICAO 查表与编码工具 (`icao/`)**
  - ICAO Annex 7 24-bit 国籍号段二分查表（覆盖中国 `B-` `780000–7BFFFF` 等 50 个主要区块）
  - 6-bit 呼号编解码与 13-bit Mode-A 应答机编码（含 `7500` / `7600` / `7700` 应急分类）
- **CPR 定位与地理计算 (`cpr/`)**
  - `NL(lat)` 纬度分区、空中 Global/Local CPR 编解码、地面 Local CPR 解码
  - WGS-84 Haversine 大圆距离、初始方位角、目标点推算、3D 斜距及 1090MHz 视距计算
- **Mode-S / ADS-B / Comm-B 编解码 (`decoder/`, `encoder/`)**
  - Downlink Formats：`DF0`, `DF4`, `DF5`, `DF11`, `DF16`, `DF17`, `DF18`, `DF20`, `DF21`
  - ADS-B Extended Squitter：`TC 1–4`（呼号/类别）、`TC 5–8`（地面位置与速度）、`TC 9–18 / 20–22`（空中位置与 Q=1 25ft / Q=0 Gillham 格雷码 100ft 高度）、`TC 19`（地速与空速/航向/垂直速率）、`TC 28`（应急状态与应答码）、`TC 29`（目标高度/QNH/自动驾驶状态）、`TC 31`（ADS-B 版本与完好性指标）
  - **Mode-S Comm-B 寄存器 (`decoder/commb.mbt`)**：完整覆盖 `BDS 2,0`（呼号识别）、`BDS 3,0`（ACAS/TCAS 主动防撞解决通告 RA 含威胁 ICAO24/距离/方位解析）、`BDS 4,0`（MCP/FMS 目标高度、QNH 气压设定）、`BDS 5,0`（坡度角、真航迹、地速、转弯率、真空速）和 `BDS 6,0`（磁航向、指示空速、马赫数、气压/惯性垂直速率），带保留位校验、显式 BDS 指定及无标签 DF20/DF21 自动推断
  - 配套 DF17 编码器（`encoder/`），用于往返测试和生成多机仿真报文流
- **多机追踪、冲突计算与导出 (`tracker/`, `bridge/`)**
  - 有状态 `AirspaceTracker`：按 ICAO24 归并航迹、自动配对偶/奇 CPR 帧、支持混合 AVR/SBS-1 批量日志回放 (`ingest_capture_text`) 与二进制 Beast 流直连 (`ingest_beast_chunk`)、超时目标清理
  - 本地 ENU 切平面 3D CPA/TCPA 计算，区分 `LOSS_OF_SEPARATION`、`TCAS_RA`、`TCAS_TA` 三级告警
  - 纯 MoonBit 序列化单帧 JSON、空域快照 JSON、RFC 7946 GeoJSON `FeatureCollection` 及 **OGC 3D KML 2.2**（带绝对气压高度拉伸，可直接导入 Google Earth / QGIS）
  - `bridge/` 导出 JS ESM / WASM-GC 接口，配套静态网页 [`docs/index.html`](docs/index.html)（含实时雷达、Comm-B BDS 2,0–6,0 解析、AVR/SBS-1 一键回放与 3D KML 导出）

---

## 模块结构 / Architecture

```mermaid
flowchart LR
  IN["Hex / AVR / Beast / SBS-1"] --> CRC["crc24<br/>CRC-24 & 1-Bit FEC"]
  CRC --> DEC["decoder<br/>DF0-21, ADS-B TC 1-31, Comm-B BDS 4,0/5,0/6,0"]
  ICAO["icao<br/>Annex 7 / Callsign / Squawk"] --> DEC
  CPR["cpr<br/>NL(lat), Global/Local CPR, WGS-84"] --> TRK["tracker<br/>AirspaceTracker + SBS-1"]
  DEC --> TRK
  ENC["encoder<br/>DF17 Encoder & Sim Fleet"] --> CRC
  TRK --> CONF["tracker/conflict<br/>3D CPA/TCPA"]
  TRK --> SER["tracker/serialize<br/>JSON & GeoJSON"]
  CONF --> SER
  SER --> API["moonadsb (Root Facade)"]
  API --> CLI["cmd/main & cmd/bench"]
  API --> BR["bridge (JS ESM / WASM-GC)"]
  BR --> WEB["docs/index.html"]
```

---

## 快速开始 / Quick Start

```bash
# 1. 类型与静态检查
moon check

# 2. 运行全部单元测试与示例抓包集成测试
moon test --target js

# 如本地安装了 Wasm 运行时，也可在 wasm-gc / wasm 后端运行测试
moon test --target wasm-gc
moon test --target wasm

# 3. 运行命令行帧剖析与珠三角空域冲突演示
moon run cmd/main

# 4. 运行解码与 CPR 吞吐量测试
moon run cmd/bench

# 5. 构建发布产物并在本地预览静态网页
moon build --target js --release
moon build --target wasm-gc --release
moon build --target wasm --release
python -m http.server 8080 --directory docs
```

### 库调用示例 / API Example

```moonbit
// 解码真实 ICAO DF17 报文（默认开启 CRC-24 单比特纠错）
let frame = @moonadsb.decode_frame("8D4840D6202CC371C32CE0576098").unwrap()

// 使用偶帧 + 奇帧解算 Global CPR 经纬度
let pos = @moonadsb.resolve_cpr_pair(
  "8D40621D58C382D690C8AC2863A7",
  "8D40621D58C386435CC412692AD6",
).unwrap()

// 显式解码 DF20 Comm-B BDS 4,0 寄存器
let bds40 = @moonadsb.decode_commb_hex("A0001838CA380031440000F40D53", "4,0")

// 运行多机追踪、冲突检测与 GeoJSON 导出
let tr = @moonadsb.simulate_prd_airspace(5, step_sec=5.0)
let alerts = tr.detect_conflicts()
let geojson = tr.to_geojson()
```

---

## 标准向量验证 / Reference Test Vectors

| 示例报文（Hex） | 类型 | 验证结果 |
|---|---|---|
| `8D4840D6202CC371C32CE0576098` | DF17 TC 4 | `ICAO=4840D6` (Netherlands), Callsign `KLM1023`, CRC `0x000000` |
| `8D40621D58C382D690C8AC2863A7` + `8D40621D58C386435CC412692AD6` | DF17 TC 11 (Even+Odd) | `ICAO=40621D` (UK), `38,000 ft`, Global CPR `52.25720°N, 3.91937°E` |
| `8D485020994409940838175B284F` | DF17 TC 19/1 | `ICAO=485020` (Netherlands), GS `159.2 kt`, Hdg `182.88°`, VR `-832 fpm` |
| `8DA05F219B06B6AF189400CBC33F` | DF17 TC 19/3 | `ICAO=A05F21` (USA), TAS `375.0 kt`, Hdg `243.98°`, VR `-2304 fpm` |
| `A0001838CA380031440000F40D53` | DF20 Comm-B BDS 4,0 | `38,000 ft`, MCP Selected Alt `38,000 ft`, QNH `1021.0 hPa` |
| 上述 DF17 任意翻转 0..111 单比特 | CRC-24 1-Bit FEC | 全部 112 个位点均可定位并还原原帧 |

---

## Builds and Benchmarks

测试环境：MoonBit `v1.0.0-rc2` (`moon 0.1.20261207`)，Windows x64 + Node.js V8（GitHub Actions Linux CI 同步验证 `js` / `wasm-gc` / `wasm` 三个后端）：

| 项 | 实测结果 |
|---|---|
| `moon check` | 0 errors, 0 warnings |
| `moon test` | 49 / 49 passed（含 112 位 FEC 穷举、40 点四半球 CPR 往返、Beast/AVR 逐字节增量流、Comm-B BDS 2,0/3,0/4,0/5,0/6,0、3D KML 导出及 `examples/` 样本集成测试） |
| `bridge.wasm` (`wasm-gc --release`) | 95,214 bytes (93.0 KB) |
| `bridge.wasm` (`wasm --release`) | 123,043 bytes (120.2 KB) |
| `bridge.js` (`js --release`) | 289,847 bytes (283.1 KB) |
| 单线程完整 DF17 解码 + CRC-24 | ~650,000 frames/sec（约 1.5 µs/帧） |

---

## 协议与说明 / License

协议位域定义与公式对照公开的 ICAO Annex 10 Volume IV、ICAO Doc 9871 与 RTCA DO-260B 规范编写，未移植外部代码库。仓库采用 [Apache-2.0 License](LICENSE) 开源。
