# 测试抓包样本

这里放了三份可直接用命令行或网页测试台回放的 1090MHz 样本文件，不需要手头插着 RTL-SDR 硬件也能复现射频解调、单比特/软判决纠错、Comm-B 寄存器解析和空域防撞告警。

## 文件说明

- `real_modes1_excerpt.cu8`（6,304 字节 / 3,152 个 2.0 MSPS `cu8` 复采样）
  从 Salvatore Sanfilippo 的 [`antirez/dump1090`](https://github.com/antirez/dump1090) `testfiles/modes1.bin`（BSD-3-Clause，原版权声明与免责条款见 [`../THIRD_PARTY_NOTICES.md`](../THIRD_PARTY_NOTICES.md)）原样截取的 12 段实机空中射频突发，记录的是马耳他航空 `AMC421`（`4D2023`）在西西里岛上空的下降过程，包含：
  - 正常 `DF17` 呼号、偶/奇空中位置（解出 `37.07°N, 13.80°E`）、空中速度（`388 kt`, `-1920 fpm`）与 `DF11` All-Call；
  - 亚采样相位增强恢复的 `DF17`、帧头第 1 位翻转（`DF25 -> DF17`）的 1-bit 修复，以及两帧真实空中 3-bit 损毁（`[66, 85, 110]` 与 `[72, 76, 104]`）的软判决恢复；
  - 命中 PI 活跃白名单的 `DF20 / DF21` Comm-B 回复（`BDS 1,0`、`BDS 1,7`、`BDS 4,0` `MCP 15,008 ft` / `QNH 1029.0 hPa` / `Squawk 0112`）。
- `sample_capture.avr`
  8 条带注释的 AVR（`*...;`）与 MLAT（`@...;`）十六进制报文，覆盖 ICAO Doc 9871 参考帧、第 61 位翻转的 1-bit FEC 恢复和一条 `DF20 BDS 4,0` 报文。
- `sample_sbs1.csv`
  珠三角扇区 5 架飞机的 BaseStation / SBS-1（30003 端口）快照，其中 `CSN301` 与 `CCA981` 对向接近触发 3D CPA 告警，`ANA811` 挂 `7700` 紧急应答机。

## 本地运行方式

```bash
# 直接在命令行回放上面三份样本（支持导出 summary / json / geojson / kml）
moon run cmd/main -- replay examples/real_modes1_excerpt.cu8
moon run cmd/main -- replay examples/real_modes1_excerpt.cu8 --format kml > amc421_sicily.kml
moon run cmd/main -- replay examples/sample_capture.avr
moon run cmd/main -- replay examples/sample_sbs1.csv

# 查看实机 .cu8 的射频包络和每比特置信度 JSON
moon run cmd/main -- rf --file examples/real_modes1_excerpt.cu8

# 也可以起静态服务，把 .cu8 / .avr / .sbs 文件直接拖进网页测试台
python -m http.server 8080 --directory docs
```
