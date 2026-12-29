# MoonADSB 协议实现笔记与边界取舍

这篇笔记记录在对照 ICAO Annex 10 Volume IV、ICAO Doc 9871 与 RTCA DO-260B 实现 `moonadsb` 过程中遇到的几个典型协议坑点，以及我们在接口设计上刻意做的取舍。

---

## 1. 为什么只对 PI 帧（DF17/DF18 与 `II=0` 的 DF11）做单比特 FEC，不对 DF20/DF21 做？

Mode-S 报文的最后 24 bit 有两种截然不同的用法：

- **PI（Parity / Interrogator ID，用于 DF11 / DF17 / DF18）**：直接存放对前 88 bit（或 32 bit）做 ICAO 多项式 `0xFFF409` CRC 后的余数。DF17/DF18 无错时余数必为 `0x000000`；DF11 的低 7 bit 会与地面二次雷达询问器编号（`II=1..15` 或 `SI=1..63`）异或，因此只需高 17 位 `(syn & 0xFFFF80) == 0` 即可判有效。
- **AP（Address / Parity，用于 DF0 / DF4 / DF5 / DF16 / DF20 / DF21）**：把算出的 24 bit CRC 直接和飞机的 24 bit ICAO 地址异或。收端反过来用 `crc24_payload(frame) ^ parity_bytes` 就能直接把飞机地址解出来。

这就带来一个很现实的限制：**如果一帧 DF20 发生了 1-bit 翻转，你根本无法仅凭单帧判断“这是 780A12 错了一位”，还是“另一架合法飞机发了正常报文”**——除非拿活跃飞机白名单反查。因此 `decoder/` 刻意把单比特 FEC 限定在 PI 类帧上（112-bit DF17/DF18 以及 `II=0` 的 56-bit DF11），且不做 2-bit 盲修（2-bit 错位综合征表有 `C(112,2) = 6216` 项，在无白名单时误修率偏高，会把噪声帧变成幽灵目标）。

这里还有一个很容易漏掉的边界：如果单比特翻转刚好落在帧头 5-bit `DF` 字段（第 `0..4` 位），原本合法的 DF17 会被当场打成 DF1/16/19/21/25（尤其是 DF16/DF21 会按 AP 帧放行成假目标），DF11 会被打成 DF3/9/10/15/27。因此在进入 DF 分流之前，`decode_bytes` 对处于 DF17/18 或 DF11 汉明距离 1 邻域内的帧先做一次受限的单比特检验——**只有当修正位明确落在 `0..4` 且还原后的 DF 回到 17/18（14 字节）或 11（7 字节）时才放行**；反向也禁止把坏 DF17/18 修成 DF16/20/21。同时强制校验各 DF 对应的 56-bit / 112-bit 帧长，并按 DF18 Control Field（`CF`）分流：仅对标准 ADS-B ME 格式（`CF = 0, 1, 2, 5, 6`）解码，对 `CF = 3, 4, 7` 回退为 `UnknownAdsb`，并将 `CF = 1, 4, 5, 7` 标为 `"Non-ICAO"`。

实现细节上，我们在 `crc24/crc24.mbt` 里启动时预建 256 项字节级 CRC-24 表以及 56/112-bit 单比特错误综合征表，坏帧拒收不再做每帧堆分配；若余数命中某一位，翻转后再做一次全帧 `crc24_syndrome == 0` 复验才放行。

---

## 2. 气压高度里的 `Q=1` 与 Gillham 格雷码（`Q=0`）

ADS-B 空中位置（TC 9–18）的 12-bit 高度字段里，第 8 位是 `Q` 标志：

- **`Q = 1`**（50,175 ft 以下的常见民航巡航高度）：把 `Q` 位抽掉，剩余 11 bit 直接按 `N * 25 - 1000`（英尺）换算，最省事。
- **`Q = 0`**（高空或老式应答机）：剩余 11 bit 并不是直接二进制，而是按 `C1 A1 C2 A2 C4 A4 B1 D1 B2 D2 B4` 交错排列的 **Gillham 反射格雷码**（100 ft 分辨率）。

写这块时最容易踩的坑是 `C` 组（100 ft 细位）的格雷码映射并不是单调递增的：当 500 ft 粗位为奇数时，100 ft 细位需要按 `6 - c_val` 反向翻转（对应 `-200, -100, 0, +100, +200` ft 偏移），而且 `C = 0 / 5 / 7` 属于非法码值必须直接判 `None`。我们在 `decoder/` 中按 ICAO 表做了显式校验，避免高空老机型高度跳变 ±400 ft。

---

## 3. CPR 纬度带切换边界为什么返回 `None` 而不是硬算

Compact Position Reporting（CPR）为了把经纬度塞进 34 bit（17 bit 纬度 + 17 bit 经度），把地球按纬度划分成了 59 个 `NL(lat)` 经度分区（赤道附近 59 格，极区退化到 1 格）。

Global CPR 需要把同一架飞机的偶帧（`F=0`）和奇帧（`F=1`）配对解算。只要飞机在偶帧和奇帧之间恰好跨过某一条 `NL(lat)` 纬线，两帧对应的 `NL(lat_even) != NL(lat_odd)`，此时 Global 经度解是不唯一的——硬算会产生数度的假跳点。

因此在 `cpr/` 里：
- `nl(lat)` 使用 RTCA DO-260B §A.1.7.2 的 58 项静态分界表二分查找（精确保证 `|lat| == 87.0°` 落在 `NL = 2`、严格 `> 87.0°` 才为 `1`，同时避免热路径浮点三角函数误差）；
- `decode_global_airborne` 与 `decode_global_surface`（90° 纬度区 + 4 象限经度循环消歧）一旦检测到 `nl(lat_even) != nl(lat_odd)`，**直接返回 `None`**；
- 在上层 `AirspaceTracker` 中，如果配置了接收机参考坐标，会自动降级到 **Local CPR**（空中 ±180 NM / 地面 ±45 NM 范围内单帧解出唯一位置）；同时 `record_position` 按**上一次有效定位点时间戳**（而非任意非位置报文刷新的 `last_seen_ms`）计算隐含地速，拦截 30s 内隐含地速 `> 1500 kt` 且跳变 `> 10 NM` 的脏点，既挡住跨区“飞到南极”假跳点，也不会误杀长时间遮挡后重新捕获的正常目标。

---

## 3.5 RTCA DO-260B `TC 28/2`（BDS 6,1）与 `TC 29/1`（BDS 6,2）校验

- **`TC 28` Subtype 2（1090ES ACAS RA Broadcast）**：后 48 bit 载荷与 Comm-B `BDS 3,0` 的位表完全一致；`decoder/decoder.mbt` 将其拼回 `0x30` 头字节后直接复用 `decode_bds30`，统一保留 `TTI = 3` 与保留位守卫。
- **`TC 29` Subtype 1（Target State and Status）**：56-bit `ME` 载荷里容易漏掉位于 `b8[0] + b9[7:2]` 的 `NACp (4 bit)`、`NICbaro (1 bit)` 与 `SIL (2 bit)`。对照 RTCA DO-260B §2.2.3.2.7.1 与 `pyModeS/bds62.py` 实测真机帧 `8DA05629EA21485CBF3F8CADAEEB`：`mode_status` 在 ME bit 46（`b9[1]`），`autopilot` 在 bit 47（`b9[0]`），`vnav`/`alt_hold`/`approach`/`tcas_operational`/`lnav` 位于 `b10` 的 bits `7, 6, 4, 3, 2`，且 `tcas_operational` 不受 `mode_status` 门控。`decoder/decoder.mbt` 与 `encoder/encoder.mbt` 已按真实位表对齐。
- **`TC 23` Subtype 7（1090-WP-15-20 测试报文）**：按 `readsb` 提取 ME bits `9..21` 里的 13-bit Mode-A 应答机码，`id13 == 0` 判为空不覆写已有应答机，非 7 子类型回退 `UnknownAdsb`。
- **`TC 19` 零地速与高度差饱和、以及 `TC 31` 版本门控字段**：`TC 19` 在 `ew_raw == 1 && ns_raw == 1`（悬停零地速）时不伪造 `0°` 航向，`diff_raw == 127` 按 DO-260B 饱和哨兵判为 `None`；`TC 31` 补齐 `HRD`、`NIC_baro`（空中 v1+）与 `SIL_supplement`（v2）并拒收保留子类型 `2..7`。
- **追踪层多源乱序与故障帧防污**：`AirspaceTracker` 保留 `DF18` 非 ICAO 目标的 `"Non-ICAO"` 标记，过滤已知故障机载 `TC 15` 零海拔/零经度 CPR，保持 `last_seen_ms` 单调递增并拒绝比同奇偶缓存槽更旧的迟到 CPR 帧；混合 MLAT-AVR（`@...;`）与普通 AVR（`*...;`）批量导入时自动同步流时钟，避免跨行失配 Global CPR。

---

## 4. Mode-S Comm-B 无标签寄存器（BDS 4,0 / 5,0 / 6,0）的推断边界

DF20/DF21 的 56-bit `MB` 字段本身**不带寄存器编号**（唯一例外是 `BDS 2,0` 首字节固定 `0x20`、`BDS 3,0` 首字节固定 `0x30`）。地面二次雷达因为知道自己刚才问询了哪个 BDS，所以直接按对应格式解；但被动的 1090MHz RTL-SDR 接收机只能看到下行回复，不知道问询内容。

实测下来，`BDS 5,0`（坡度/真航迹/地速/真空速）和 `BDS 6,0`（磁航向/指示空速/马赫数/垂直速率）在位宽分布上非常接近，仅靠“状态位为 0 时数据位必须为 0”的约束仍然会出现少量双重命中。我们在 `decoder/commb.mbt` 里采取了三层防线：

1. **优先精确识别高确定性寄存器**：先验带头字节的 `BDS 1,0`（`0x10` + 保留位 10..14 全 0 + OVC/子网版本一致）、`BDS 2,0`（`0x20` + 全部 8 个 6-bit 字符合法）、`BDS 3,0`（`0x30` + `TTI != 3` + 保留位全 0）以及 `BDS 1,7`（24-bit GICB 能力位图，要求强制 `BDS 2,0` 位置 1 且后 32 bit 全 0）；
2. **严格检查 ICAO 保留零位与物理包络**：`BDS 4,0` 强制检查 bits `40..47` 与 `52..53` 全 0；`BDS 5,0` 校验 `|roll| <= 40°`、`GS/TAS <= 650 kt`、`|GS - TAS| <= 200 kt`；`BDS 6,0` 校验 `IAS <= 500 kt`、`Mach <= 1.0`、`|VR| <= 6000 fpm`；
3. **航迹运动学消歧 + 显式解码入口**：在 `AirspaceTracker` 中通过 `infer_commb_with_state` 对比双候选与飞机已知航向/地速/垂直速率的归一化偏差来消歧；在调用方已知寄存器号时，可直接用 `decode_commb_hex(hex, "5,0")` 跳过启发式猜解。可选气象寄存器 **`BDS 4,4`（MRAR，Table A-2-33）** 与 **`BDS 4,5`（MHR，Table A-2-32）** 保持显式 opt-in 解码，不进入无标签自动推断；`BDS 4,5` 同时显式排除 `BDS 1,7` 形状载荷、校验尾部 5 个保留零位并严格按温度状态位（MB bit 16）门控静温。

---

## 5. Beast 二进制流（30005 端口）里的 `0x1A` 跨包转义

`dump1090` / `readsb` 的 Beast 协议用 `0x1A` 做帧起始符，正文、时间戳甚至信号强度字节里只要出现数值 `0x1A`，发送端都会把它写成两个连续字节 `0x1A 0x1A`。

如果用一次性切片解析，很容易忽略真实 TCP 连接里的**半包拆分**：比如一个 `0x1A` 恰好落在前一个 TCP 包末尾，第二个 `0x1A` 在下一个包开头。`crc24/stream.mbt` 里的 `BeastStreamDecoder` 用显式状态机 `ReadBody(payload_len, need_total, pending_escape)` 保存跨包状态，并在 `stream_test.mbt` 里把包含多个 `0x1A` 的帧按 **1 字节/次** 逐字节喂入，确保在任意拆包点都不丢同步。

---

## 6. 3D CPA/TCPA 冲突计算与 OGC KML 2.2 导出细节

两机相对运动在 2–5 分钟短时窗内（水平距离通常 `< 60 NM`），把两机当前经纬度投影到中点处的局部东-北-天（ENU）切平面后，水平和垂直最近会遇时间 `TCPA` 与最近距离 `CPA` 都有解析闭式解，不需要反复迭代球面大圆求解，单次检查耗时在微秒级，与球面精确解的偏差在 `< 0.01 NM` 量级（远小于民航 5 NM 水平间隔门槛）。计算经度差前会规范化到 `[-180°, 180°)` 以正确跨越 ±180° 国际日期变更线，同时过滤已标记 `on_ground` 的地面滑行目标（综合 ADS-B 地面报文、Mode-S `CA/FS` 位与 SBS-1 第 22 列标志）。

导出 3D KML 时，空中轨迹采用 `absolute` 高度并拉伸到地面；地面滑行及未知高度轨迹遵循 OGC KML 2.2 改用 `clampToGround`（不设 `extrude`，避免在高海拔机场被地形遮挡），并把当前活跃的 TCAS 冲突对渲染为 3D 连线 Placemark。

---

## 当前刻意未纳入的范围（Known Limitations）

- **不实现多站 MLAT 双曲线定位解算**：只提取 Beast / `@...;` 的 12MHz 48-bit 硬件时间戳供上游使用；
- **不支持 2-bit 盲目纠错**：理由见第 1 节；
- **无配对的单帧地面位置 `TC 5–8` 依赖参考点**：单帧地面 CPR 周期仅 90 NM，没有偶/奇帧配对时必须配置接收机经纬度（`AirspaceTracker::new(receiver_pos=...)`）才能消歧；双帧成对已支持 `decode_global_surface`；
- **Comm-B 寄存器覆盖范围**：目前已覆盖 ICAO 民航常用全部 9 张 Mode-S Comm-B 寄存器（`BDS 1,0 / 1,7 / 2,0 / 3,0 / 4,0 / 4,4 / 4,5 / 5,0 / 6,0`），满足民航监视、气象与 ACAS 剖析需求。
