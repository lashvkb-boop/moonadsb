# MoonADSB

[![License: Apache-2.0](https://img.shields.io/badge/License-Apache--2.0-blue.svg)](LICENSE)
[![Targets: JS | WASM-GC | WASM](https://img.shields.io/badge/Targets-JS%20%7C%20WASM--GC%20%7C%20WASM-brightgreen.svg)](#构建与实测数据)

一个用纯 MoonBit 写的 1090MHz Mode-S / ADS-B 报文解析、流式分帧与航迹追踪库，零外部依赖，可直接编译到 `js`、`wasm-gc` 与 `wasm`。

- 在线试玩 / Playground：<https://lashvkb-boop.github.io/moonadsb/>
- Package Registry：[`lashvkb-boop/moonadsb` on mooncakes.io](https://mooncakes.io/docs/lashvkb-boop/moonadsb)
- 协议实现笔记与坑点取舍：[`docs/PROTOCOL_NOTES.md`](docs/PROTOCOL_NOTES.md)
- 本地测试抓包样本：[`examples/`](examples/) · 变更记录：[`CHANGELOG.md`](CHANGELOG.md)

---

## 为什么做这个库

平时折腾 1090MHz 航空信号（`dump1090` / `readsb` / `pyModeS`）时，一直想找个轻一点的解码库：不绑 C 或 Rust 工具链，平时既能在命令行里直接回放抓包日志，又能顺手编进纯静态网页，贴一条十六进制报文就能当场拆字段排障。

逛了一圈 `mooncakes.io`，目前还没有航空 Mode-S / ADS-B 相关的包。这类协议核心其实就是位运算、CRC-24 查错、格雷码和球面坐标换算，写起来非常顺手，顺便也能拿一个真实的协议项目验证同一份 MoonBit 代码编成 `js`、`wasm-gc`、`wasm` 三个后端的实际表现。

---

## 模块划分

```text
lashvkb-boop/moonadsb
├── crc24/      Hex/AVR/MLAT 拆行、Mode-S Beast 二进制流状态机、查表法 CRC-24 与 56/112-bit 单比特 FEC
├── icao/       ICAO 24-bit 国籍号段二分查表、6-bit 呼号编解码、Mode-A 应答机编码与 7500/7600/7700 识别
├── cpr/        DO-260B 58 项 NL(lat) 静态查表、空中/地面 Global 与 Local CPR 编解码、球面距离/方位计算
├── decoder/    DF0–DF21（含 DF11 II/SI、DF18 CF 分流）、ADS-B TC 1–31（含 Q=0 格雷码高度、TC 23/7、TC 28/2、TC 29/1、TC 31）、Comm-B 全部 9 张标准表（BDS 1,0 / 1,7 / 2,0 / 3,0 / 4,0 / 4,4 / 4,5 / 5,0 / 6,0）
├── encoder/    DF17 编码器与多机合成报文流生成器（用于往返测试与离线回放）
├── tracker/    AirspaceTracker 航迹融合、混合 AVR/MLAT/SBS-1/Beast 导入、3D CPA/TCPA 防撞计算、JSON / GeoJSON / 3D KML 导出
├── bridge/     供浏览器直接调用的 JS ESM / WASM-GC 桥接导出层
├── cmd/        main（参考报文剖析与空域回放）与 bench（单线程解码吞吐压测）
└── docs/       纯静态交互雷达页（GitHub Pages）与协议踩坑笔记
```

---

## 设计取舍与已知边界

写协议库刻意没往“大而全”里硬塞，下面几条是最主要的取舍，细节和踩坑经过记在 [`docs/PROTOCOL_NOTES.md`](docs/PROTOCOL_NOTES.md) 里：

1. **纠错只碰纯 CRC 帧（DF17/DF18 和 `II=0` 的 DF11），不盲修 DF20/DF21**：DF20/DF21 的校验位和飞机地址做了异或，没有活跃白名单时乱改 1 位会凭空造出假飞机；同理也不开 2-bit 盲修，宁可少收几帧噪声，也不能往雷达里放幽灵目标。
2. **CPR 跨纬度带时直接丢弃，不硬猜坐标**：偶帧和奇帧刚好跨过 `NL(lat)` 分界线时，Global CPR 经度解不唯一，硬算会跳出几百公里。遇到这种情况直接返回 `None`，交给 `AirspaceTracker` 在有接收机坐标时退回 Local CPR，再用上一次有效定位时间过滤 30 秒内的异常跳点。
3. **Comm-B 既能自动猜，也留了显式指定接口**：被动接收机看不到地面问询的是哪张 Comm-B 表，所以默认先看确定性强的 `BDS 1,0 / 2,0 / 3,0 / 1,7`，再结合保留零位、合理飞行包络和已有航迹状态消歧 `BDS 4,0 / 5,0 / 6,0`；可选气象表 `BDS 4,4 / 4,5` 保持显式按需解码，调用 `decode_commb_hex(hex, "4,4")` 或 `"4,5"` 即可。
4. **目前没做的部分**：不做多站 MLAT 定位解算（只解 12MHz 硬件时间戳）；单帧地面位置（TC 5–8）在没配对时仍需 45 NM 内参考坐标。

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

# 静态检查与全部单元测试（86 项，覆盖 56/112-bit 含 DF 头单比特 FEC、逐字节 Beast 流、边界协议帧、Comm-B、CLI 与混合日志导入）
moon check --deny-warn
moon test --target js
moon test --target native

# 如本地有 Wasm 运行时
moon test --target wasm-gc
moon test --target wasm

# 运行内置演示（参考报文剖析、Comm-B ACAS RA 与空域冲突）
moon run cmd/main

# 直接用 CLI 解码任意 1090MHz 报文、显式解码 Comm-B、解算 CPR 或导出 3D KML
moon run cmd/main -- --help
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
```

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
| `moon test` | 86 / 86 passed (`js` / `wasm-gc` / `wasm` / `native`) |
| `bridge.wasm` (`wasm-gc --release`) | 112,106 bytes (109.5 KB) |
| `bridge.wasm` (`wasm --release`) | 114,254 bytes (111.6 KB) |
| `bridge.js` (`js --release`) | 372,453 bytes (363.7 KB) |
| 单线程完整 DF17 解码 + 查表 CRC-24 | ~1,600,000 frames/sec（约 0.6 µs/帧，Node.js V8 实测） |

---

## License

按公开的 ICAO Annex 10 Volume IV、ICAO Doc 9871 与 RTCA DO-260B 规范独立实现，未移植其他开源仓库代码。项目采用 [Apache License 2.0](LICENSE) 开源。
