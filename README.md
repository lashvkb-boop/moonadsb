# MoonADSB

[![CI](https://github.com/lashvkb-boop/moonadsb/actions/workflows/ci.yml/badge.svg)](https://github.com/lashvkb-boop/moonadsb/actions/workflows/ci.yml)
[![License: Apache-2.0](https://img.shields.io/badge/License-Apache--2.0-blue.svg)](LICENSE)

纯 MoonBit 编写的 1090MHz 民航应答机（Mode-S / ADS-B）射频解调与协议解析库。可以喂 RTL-SDR 录下来的 `2.0 / 2.4 MSPS` 原始 `cu8` I/Q 采样，也可以喂 `dump1090` / `readsb` 的十六进制、Beast 二进制流或 SBS-1 日志，解出航班位置、姿态、Comm-B 寄存器和 3D 冲突告警，导出 GeoJSON 或 Google Earth KML。零第三方依赖，同一份代码支持 `js`、`wasm-gc`、`wasm`、`native` 四个后端。

- 在线测试台（雷达 / 1090MHz 射频示波器 / 帧剖析）：<https://lashvkb-boop.github.io/moonadsb/>
- 包仓库：[`lashvkb-boop/moonadsb` on mooncakes.io](https://mooncakes.io/docs/lashvkb-boop/moonadsb)
- 开发踩坑记录：[`docs/PROTOCOL_NOTES.md`](docs/PROTOCOL_NOTES.md)
- 测试抓包样本：[`examples/`](examples/) · 变更日志：[`CHANGELOG.md`](CHANGELOG.md)

---

## 背景与演进过程

最开始写这个项目的想法很简单：`mooncakes.io` 上还没有航空无线电相关的库，而 Mode-S / ADS-B 本质上是紧凑位域、CRC-24 余数运算、Gillham 格雷码和球面几何，很适合拿来试水 MoonBit 在多后端（尤其是浏览器 JS/Wasm 和本地 Native）下的实际性能。

第一版只做了十六进制报文解析、CPR 经纬度解算和简单的航迹聚合。写完回看时总觉得差点意思——如果输入还得靠 C 写的 `dump1090` 先把无线电信号解成十六进制字符串，那核心脏活其实还是别人干的。于是后面干脆补了 `demod/` 包，直接从 RTL-SDR 的 8-bit 交错 I/Q（`cu8`）原始采样开始做起：幅度查表、8 µs 前导脉冲相关、1 Mbps Manchester PPM 切片、亚采样相位补偿，再到利用脉冲幅值差做软判决多比特纠错。

拿 Salvatore Sanfilippo 早年在西西里岛录的公开实机射频文件 `modes1.bin`（Air Malta `AMC421` 下降航迹，713 KB）跑通那一刻挺有意思：只开硬判决 1-bit 纠错能解出 260 帧，加上相位补偿和软判决 2/3-bit 纠错后捞回了 275 帧，多出来的 15 帧全部能对上同一架 `4D2023` 航班，没有混进一帧噪声假目标。

---

## 目录结构

```text
lashvkb-boop/moonadsb
├── demod/      2.0 / 2.4 MSPS cu8 I/Q 射频解调（幅度查表、前导相关、相位补偿、软判决 2/3-bit 纠错、信道仿真）
├── crc24/      AVR/MLAT 文本与 Mode-S Beast (30005) 二进制流分帧、256 项查表 CRC-24、单比特综合征表
├── icao/       ICAO 24-bit 国籍分配段二分查找、6-bit 呼号字符表、Mode-A 应答机编码与紧急码识别
├── cpr/        DO-260B 58 项 NL(lat) 分界表、空中/地面 Global 与 Local CPR 解算、球面距离/方位
├── decoder/    DF0–DF21、ADS-B TC 1–31（含 Q=0 格雷码高度、TC 23/7、28/2、29/1、31）、Comm-B 9 张标准表
├── encoder/    DF17 报文编码与多机测试流生成（用于往返单测与离线模拟）
├── tracker/    AirspaceTracker 状态机、多源流接入、3D CPA/TCPA 接近告警、JSON / GeoJSON / 3D KML 导出
├── bridge/     供网页前端调用的 JS ESM / WASM 导出层
├── cmd/        main（命令行工具）与 bench（解码 + 2.0 MSPS 射频吞吐基准）
└── docs/       纯静态前端测试台（GitHub Pages）与协议踩坑笔记
```

---

## 几个踩过坑的设计决定

具体位表细节和排查过程记在 [`docs/PROTOCOL_NOTES.md`](docs/PROTOCOL_NOTES.md)，这里只挑几个开发时实际撞上并改过方案的地方：

- **十六进制层只修 1-bit，原始 I/Q 层才修 2/3-bit**
  做穷举单比特翻转测试时撞过一个隐蔽 Bug：如果噪声刚好翻了前 5 位 `DF` 帧头（比如 `DF17` 的第 2 位翻成 `DF21`），解码器会先按 `DF21`（AP 帧，CRC 与飞机地址异或）放行，直接凭空造出一架假飞机。修法是在按 `DF` 分流前先查 `DF11/17/18` 的汉明距离 1 邻域，只有修正位落在 `0..4` 且能还原回原 `DF` 时才纠错。至于 2-bit 以上纠错，纯十六进制下 `C(112,2) = 6216` 种组合误报太高，不值得冒风险；但在 `demod/` 里手里有每个比特的脉冲幅值差 `|a - c|`，只挑最拿不准的 6–10 个弱比特试组合，搜索空间小了上百倍，10 万采样纯高斯白噪压测下保持 0 误报。
- **`2.4 MSPS` 重采样不能偷懒用点插值**
  `readsb` / `dump1090-fa` 常用 `2.4 MSPS`（每个 `0.5 µs` 码片 1.2 个采样）。一开始随手写了 6:5 线性点插值，结果脉冲边沿一落到分数采样点上、再碰上任意长度分片流，前导和相位就会掉帧。后来改成按 `1.2` 采样宽度做盒式匹配滤波积分（`((5 - rem) * m0 + (1 + rem) * m1 + 3) / 6`），跨 113 字节碎包流式喂入也稳了。
- **3D 防撞（CPA）遇到同航向叠飞时的除零盲区**
  第一版 CPA 按常规平面公式拿水平相对速度平方 `v_horiz^2` 做分母。复查时意识到：如果上下两架飞机同航向、同地速一前一后叠飞（`rvx = 0, rvy = 0`），上面的飞机正在下降穿层，水平相对速度是 0，旧逻辑会直接漏报。现在改成了求水平圆柱不等式与垂直平板不等式的时间窗口交集，纯垂直穿层也能正常算出最近会遇时间。
- **CPR 跨纬度带宁可丢弃也不硬算**
  偶帧和奇帧之间一旦跨过 `NL(lat)` 纬线，Global CPR 经度解就不唯一，硬解经常跳出几百公里。这里检测到 `nl(lat_even) != nl(lat_odd)` 直接返回 `None`，交给 `AirspaceTracker` 退回 Local CPR，并按上一次有效定位时间戳卡掉 30 秒内隐含地速超过 `1500 kt` 的异常跳点。
- **目前没做的事**
  库本身不绑 `librtlsdr` 这类 C 驱动（直接处理 `.cu8` 文件或内存字节流），也没做多站双曲线 MLAT 解算；单帧地面位置（`TC 5–8`）在没凑成偶/奇对时仍需要提供机场或接收机参考坐标。

---

## 安装与上手

### 作为依赖引入

```bash
moon add lashvkb-boop/moonadsb
```

在 `moon.pkg` 中引入 `"lashvkb-boop/moonadsb"`，也可以只引单个子包（例如 `"lashvkb-boop/moonadsb/decoder"` 或 `"lashvkb-boop/moonadsb/demod"`）。

### 本地构建、测试与命令行工具

```bash
git clone https://github.com/lashvkb-boop/moonadsb.git
cd moonadsb

# 跑静态检查与全部 102 项测试
moon check --deny-warn
moon test --target js
moon test --target native

# 如本机装了 Wasm 运行时也可跑 wasm-gc / wasm
moon test --target wasm-gc
moon test --target wasm

# 默认内置演示
moon run cmd/main

# 直接回放仓库自带的实机 1090MHz 射频采样 (.cu8)、AVR 抓包或 SBS-1 日志
moon run cmd/main -- replay examples/real_modes1_excerpt.cu8
moon run cmd/main -- replay examples/real_modes1_excerpt.cu8 --format kml > amc421_sicily.kml
moon run cmd/main -- replay examples/sample_capture.avr
moon run cmd/main -- replay examples/sample_sbs1.csv

# 输出实机 .cu8 的射频包络与软判决纠错 JSON，或单独拆解某条报文
moon run cmd/main -- rf --file examples/real_modes1_excerpt.cu8
moon run cmd/main -- decode 8D4840D6202CC371C32CE0576098
moon run cmd/main -- decode A0001692185BD5CF400000DFC696 --bds 4,4
moon run cmd/main -- cpr 8D40621D58C382D690C8AC2863A7 8D40621D58C386435CC412692AD6

# 跑解码与 2.0 MSPS 射频吞吐基准
moon run cmd/bench

# 本地起网页测试台
python -m http.server 8080 --directory docs
```

### 代码调用示例

```moonbit
// 1. 解码单条 DF17 报文（默认开启 CRC-24 单比特纠错）
let frame = @moonadsb.decode_frame("8D4840D6202CC371C32CE0576098").unwrap()

// 2. 偶帧 + 奇帧解算 Global CPR 经纬度
let pos = @moonadsb.resolve_cpr_pair(
  "8D40621D58C382D690C8AC2863A7",
  "8D40621D58C386435CC412692AD6",
).unwrap()

// 3. 显式解码 DF20/DF21 Comm-B 寄存器（支持 1,0 / 1,7 / 2,0 / 3,0 / 4,0 / 4,4 / 4,5 / 5,0 / 6,0）
let bds40 = @moonadsb.decode_commb_hex("A0001838CA380031440000F40D53", "4,0")
let bds44 = @moonadsb.decode_commb_hex("A0001692185BD5CF400000DFC696", "4,4")
let acas_ra = @moonadsb.decode_commb_hex("A000183830A40205E06CB0000000", "3,0")

// 4. 流式处理 RTL-SDR 2.0 MSPS cu8 射频采样（2.4 MSPS 可用 push_cu8_2400 / demodulate_cu8_2400）
let iq_dec = @moonadsb.create_iq_demodulator()
let rf_frames = iq_dec.push_cu8(raw_cu8_chunk)
let tail_frames = iq_dec.flush()

// 5. 接入 dump1090 Beast 二进制流 (30005 端口) 并导出 3D KML / GeoJSON
let bdec = @moonadsb.create_beast_stream()
let tr = @moonadsb.create_tracker(receiver_lat=Some(22.6393), receiver_lon=Some(113.8107))
let _ = tr.ingest_beast_chunk(bdec, chunk_bytes)
let kml_3d = tr.to_kml()
let geojson = tr.to_geojson()
```

---

## 实机射频样本与参考向量核验

### 1. 2.0 MSPS RTL-SDR 实机录音（`antirez/dump1090/testfiles/modes1.bin`）

在完整 713,736 字节（356,868 个复采样，西西里岛上空 Air Malta `AMC421` / `4D2023`）上的对比结果：

| 配置 | 解出帧数 | 差值 | 备注 |
|---|---:|---:|---|
| 硬判决基线（Hard 1-bit + AP 白名单） | 260 | — | 常规前导切片 + 单比特 CRC 修复 + 42 帧白名单 Mode-S/Comm-B |
| 开启相位补偿 + 软判决 2/3-bit | 275 | +15 | 含 14 帧相位增强、2 帧 3-bit 软判决恢复（`[66,85,110]` 与 `[72,76,104]`）、1 帧 DF 头第 1 位修复；全部归属 `4D2023`，0 误报 |

仓库在 [`examples/real_modes1_excerpt.cu8`](examples/real_modes1_excerpt.cu8) 里保留了一段 6.3 KB（12 帧）的原始截取片段，方便直接用 `moon run cmd/main -- replay` 或拖进网页 **RF Baseband** 页查看包络波形和每比特置信度。

### 2. 协议参考报文

核心位域对照 ICAO Doc 9871、RTCA DO-260B 及公开实机抓包做了回归断言：

| 报文（Hex） | 类型 | 解码结果 |
|---|---|---|
| `5D4CA2D468FE2F` | DF11 All-Call (56-bit) | `4CA2D4` (Ireland), `CA=5`, 56-bit CRC `0x000000` |
| `8D4840D6202CC371C32CE0576098` | DF17 TC 4 | `4840D6` (Netherlands), 呼号 `KLM1023` |
| `8D40621D58C382D690C8AC2863A7` + `8D40621D58C386435CC412692AD6` | DF17 TC 11 (Even+Odd) | `40621D` (UK), `38,000 ft`, `52.25720°N, 3.91937°E` |
| `8D485020994409940838175B284F` | DF17 TC 19/1 | `485020`, GS `159.2 kt`, Track `182.88°`, VR `-832 fpm` |
| `8DA05F219B06B6AF189400CBC33F` | DF17 TC 19/3 | `A05F21`, TAS `375.0 kt`, Hdg `243.98°`, VR `-2304 fpm` |
| `8D780D22BF5450000000004096CF` | DF17 TC 23/7 | `780D22` (China), 测试报文 Mode-A `7600` (RadioFailure) |
| `8D780A12E2A40205E06CB063BED7` | DF17 TC 28/2 (BDS 6,1) | `780A12` (China), 1090ES ACAS RA `INCREASE_CLIMB`, Threat `781B2C` |
| `8DA05629EA21485CBF3F8CADAEEB` | DF17 TC 29/1 (BDS 6,2) | `A05629` (US), MCP `16,992 ft`, QNH `1012.8 hPa`, Hdg `66.8°`, AP/VNAV/LNAV/TCAS |
| `A800178D10010080F50000D5893C` | DF21 Comm-B BDS 1,0 | Data Link Capability（ACAS Operational, RTCA v1, GICB/ID/Squitter） |
| `A0000638FA81C10000000081A92F` | DF20 Comm-B BDS 1,7 | Common Usage GICB Capability（`0,5..6,0` 可用寄存器位图） |
| `A0001838CA380031440000F40D53` | DF20 Comm-B BDS 4,0 | `38,000 ft`, MCP `38,000 ft`, QNH `1021.0 hPa` |
| `A0001692185BD5CF400000DFC696` | DF20 Comm-B BDS 4,4 | MRAR 气象：Wind `22 kt` / `344.5°`, SAT `-48.75°C`, FOM `1`（显式 `--bds 4,4`） |
| `A00004190001FB80000000000000` | DF20 Comm-B BDS 4,5 | MHR 气象危害：SAT `-4.50°C`, 状态位门控（显式 `--bds 4,5`） |
| `A000183830A40205E06CB0000000` | DF20 Comm-B BDS 3,0 | ACAS RA `INCREASE_CLIMB`, Threat ICAO `781B2C`, RAC `0x8` |

---

## 构建体积与实测吞吐

测试环境：`moonc v1.0.0-rc3`（`moon 0.1.20261218`），Windows x64 + Node.js V8；GitHub Actions 在 Linux 上每次推送跑四端 `--deny-warn` 检查以及 debug / `--release` 全量测试。

| 项目 | 实测值 |
|---|---|
| `moon check --target <js\|wasm-gc\|wasm\|native> --deny-warn` | 0 errors, 0 warnings |
| `moon test` | 102 / 102 passed |
| `bridge.wasm` (`wasm-gc --release`) | 146,664 bytes (143.2 KB) |
| `bridge.wasm` (`wasm --release`) | 149,553 bytes (146.0 KB) |
| `bridge.js` (`js --release`) | 514,194 bytes (502.1 KB) |
| 单线程 DF17 完整解码 + 查表 CRC-24 | ~1.6M frames/sec（约 0.6 µs/帧，Node.js V8） |
| 单线程 2.0 MSPS `cu8` 射频解调（含相位补偿 + 软判决） | ~30.4 MSPS（约 15.2× 实时 RTL-SDR 速率，`modes1.bin` 实测） |

---

## License

仓库内所有 MoonBit 源码均对照公开的 ICAO Annex 10 Volume IV、ICAO Doc 9871 与 RTCA DO-260B 规范独立编写，采用 [Apache License 2.0](LICENSE) 开源。用于测试射频解调的实机录音片段 `examples/real_modes1_excerpt.cu8` 摘自 `antirez/dump1090`（BSD-3-Clause），原许可证全文见 [`THIRD_PARTY_NOTICES.md`](THIRD_PARTY_NOTICES.md)。
