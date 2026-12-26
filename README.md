# MoonADSB

[![License: Apache-2.0](https://img.shields.io/badge/License-Apache--2.0-blue.svg)](LICENSE)
[![Targets: JS | WASM-GC | WASM](https://img.shields.io/badge/Targets-JS%20%7C%20WASM--GC%20%7C%20WASM-brightgreen.svg)](#构建与实测数据)

一个用纯 MoonBit 写的 1090MHz Mode-S / ADS-B 报文解析、流式分帧与航迹追踪库，零外部依赖，可直接编译到 `js`、`wasm-gc` 与 `wasm`。

- 在线试玩 / Playground：<https://lashvkb-boop.github.io/moonadsb/>
- 协议实现笔记与坑点取舍：[`docs/PROTOCOL_NOTES.md`](docs/PROTOCOL_NOTES.md)
- 本地测试抓包样本：[`examples/`](examples/) · 变更记录：[`CHANGELOG.md`](CHANGELOG.md)

---

## 为什么做这个库

平时折腾 1090MHz（`dump1090` / `readsb` / `pyModeS`）时，一直想要一个体积小、不绑 C/Rust 工具链、既能跑在命令行里回放日志、又能直接编进静态网页排查单条十六进制报文的解码库。翻了一圈 `mooncakes.io`，目前生态里还没有航空 Mode-S / ADS-B 相关的基础协议包；这类协议几乎全是位域拆包、CRC-24 多项式查错、格雷码和球面三角运算，用 MoonBit 写起来非常贴手，顺便也验证了一下多后端（`js` / `wasm-gc` / `wasm`）同一份代码的构建与运行表现。

---

## 模块划分

```text
lashvkb/moonadsb
├── crc24/      Hex/AVR/MLAT 解析、Mode-S Beast 二进制流状态机 (BeastStreamDecoder)、CRC-24 与 56/112-bit 单比特 FEC
├── icao/       ICAO Annex 7 24-bit 国籍号段二分查表、6-bit 呼号编解码、Mode-A 应答机编码与 7500/7600/7700 分类
├── cpr/        DO-260B 58 项 NL(lat) 查表、空中/地面 Global 与 Local CPR 编解码、WGS-84 距离/方位/视距计算
├── decoder/    DF0–DF21（含 DF11 II/SI、DF18 CF 路由）、ADS-B TC 1–31（含 Q=0 Gillham 高度、TC 28/2 ACAS RA 与 TC 29/1）、Comm-B BDS 2,0–6,0
├── encoder/    DF17 编码器与多机合成报文流生成器（用于往返测试与离线仿真）
├── tracker/    AirspaceTracker 状态融合、混合 AVR/SBS-1/Beast 批量导入、3D CPA/TCPA 冲突计算、JSON / GeoJSON / 3D KML（贴地 + 冲突连线）导出
├── bridge/     供浏览器与边缘运行时调用的 JS ESM / WASM-GC 导出层
├── cmd/        main（报文剖析与空域回放）与 bench（单线程解码吞吐基准）
└── docs/       纯静态交互测试页（GitHub Pages）与协议实现笔记
```

---

## 设计取舍与已知限制

写协议库时刻意没有追求“大而全”，几个关键边界在 [`docs/PROTOCOL_NOTES.md`](docs/PROTOCOL_NOTES.md) 里有展开记录，这里列最主要的几条：

1. **FEC 仅作用于 PI 帧（112-bit DF17/DF18 与 `II=0` 的 56-bit DF11），不盲修 DF20/DF21**：DF20/DF21 的校验位与飞机 ICAO24 地址做了异或（AP 字段），缺少活跃飞机白名单时盲修会伪造幽灵目标；DF11 询问应答校验高 17 位以兼容雷达 `II/SI` 掩码，并同样关闭 2-bit 盲修以控制误报。
2. **CPR 跨 `NL(lat)` 纬度带宁可返回 `None` 也不强猜**：`NL(lat)` 采用 DO-260B 58 项静态分界表（精确处理 `|lat| = 87°` 边界）；空中与地面均支持偶/奇帧 Global CPR 配对，跨区时由 `AirspaceTracker` 在有接收机坐标时自动回退到 Local CPR，并按上一次有效定位点时间戳拦截 30s 内隐含地速 `> 1500 kt` 且跳变 `> 10 NM` 的脏点。
3. **Comm-B 启发式推断、航迹状态消歧与显式解码并存**：被动接收机看不到地面问询的 BDS 号，因此默认按 `BDS 2,0 / 3,0` 头字节 → `BDS 4,0 / 5,0 / 6,0` 保留零位 + 物理包络守卫自动推断；`AirspaceTracker` 在 `BDS 5,0 / 6,0` 双重命中时还会结合已有航迹运动学评分消歧。若调用方已知寄存器号，建议直接调用 `decode_commb_hex(hex, "5,0")` 等显式接口。
4. **未覆盖范围**：不包含多站 MLAT 双曲线定位解算（仅解 12MHz 时间戳）；无偶/奇配对的单帧地面位置（TC 5–8）仍需提供 45 NM 内参考坐标；`BDS 1,0 / 1,7 / 4,4` 留待后续版本补充。

---

## 快速上手

```bash
# 静态检查与全部单元测试（61 项，含 56/112-bit FEC、逐字节 Beast 流与示例文件集成测试）
moon check
moon test --target js
moon test --target native

# 如本地有 Wasm 运行时
moon test --target wasm-gc
moon test --target wasm

# 运行命令行报文剖析、Comm-B ACAS RA 解码与空域冲突演示
moon run cmd/main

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

// 3. 显式解码 DF20 Comm-B 寄存器（支持 "2,0" / "3,0" / "4,0" / "5,0" / "6,0"）
let bds40 = @moonadsb.decode_commb_hex("A0001838CA380031440000F40D53", "4,0")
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
| `8D780A12E2A40205E06CB063BED7` | DF17 TC 28/2 (BDS 6,1) | `780A12` (China), 1090ES ACAS RA `INCREASE_CLIMB`, Threat `781B2C` |
| `8DA05629EA21485CBF3F8CADAEEB` | DF17 TC 29/1 (BDS 6,2) | `A05629` (United States), MCP `16,992 ft`, QNH `1012.8 hPa`, Hdg `66.8°`, AP/VNAV/LNAV/TCAS |
| `A0001838CA380031440000F40D53` | DF20 Comm-B BDS 4,0 | `38,000 ft`, MCP `38,000 ft`, QNH `1021.0 hPa` |
| `A000183830A40205E06CB0000000` | DF20 Comm-B BDS 3,0 | ACAS RA `INCREASE_CLIMB`, Threat ICAO `781B2C`, RAC `0x8` |
| 对上述 DF17 逐一翻转 0..111 任意单比特 | CRC-24 1-Bit FEC | 112 / 112 全部定位并还原原帧；双比特错误安全拒收 |

---

## 构建与实测数据

环境：MoonBit `v1.0.0-rc2` (`moon 0.1.20261207`)，Windows x64 + Node.js V8；GitHub Actions Linux CI 同步跑 `js` / `wasm-gc` / `wasm` 三个后端：

| 指标 | 实测结果 |
|---|---|
| `moon check` | 0 errors, 0 warnings |
| `moon test` | 61 / 61 passed (`js` / `native`) |
| `bridge.wasm` (`wasm-gc --release`) | 104,700 bytes (102.2 KB) |
| `bridge.wasm` (`wasm --release`) | 134,227 bytes (131.1 KB) |
| `bridge.js` (`js --release`) | 331,378 bytes (323.6 KB) |
| 单线程完整 DF17 解码 + CRC-24 | ~650,000 frames/sec（约 1.5 µs/帧） |

---

## License

按公开的 ICAO Annex 10 Volume IV、ICAO Doc 9871 与 RTCA DO-260B 规范独立实现，未移植其他开源仓库代码。项目采用 [Apache License 2.0](LICENSE) 开源。
