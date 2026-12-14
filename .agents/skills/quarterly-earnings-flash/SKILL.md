---
name: quarterly-earnings-flash
description: >-
  Conducts fast, high-signal quarterly earnings updates and event-driven flashes
  (earnings beat/miss, guidance revisions, management call tone shifts, Kill Switch
  status checks, and target price recalibration) for companies already covered in
  content/memos/. Use whenever a tracked company releases new quarterly results,
  monthly revenue, or faces a major catalyst (antitrust ruling, rate decision, M&A).
---

# 季度财报闪电拆解与事件穿透（Quarterly Earnings Flash）

> **定位**：面向 `content/memos/` 中**已有深度底稿的标的**，在发新季报、月度营收或突发重磅事件（反垄断裁决、央行决议、并购/砍单）时，用 15 分钟完成高密度增量刷新，无需推倒重写 6 万字长文。

## 执行步骤

### Step 1: 读取存量底稿锚点
- 先读取对应 `content/memos/<company>_deep_research_report.md` 的头部元数据、上季 KPI 清单、Kill Switch 红线与 Bear/Base/Bull 估值区间。

### Step 2: 联网核验“预期差三要素”
1. **Beat / Miss 硬核对**：总营收、核心分部营收、毛利率、主业营业利润、稀释 EPS 对比华尔街一致预期（LSEG / Visible Alpha / Bloomberg）；剥离一次性噪音（退税、股权浮盈、减值）。
2. **下季与全年指引（Guidance）升降**：营收区间、毛利率斜率、OpEx/CapEx 指引较市场预期的方向性变化。
3. **电话会措辞微调（Tone Shift）**：抓出管理层对需求能见度、竞争格局、提价/成本传导、资本回报（回购节奏）最关键的 2–3 句原话与微妙转向。

### Step 3: Kill Switch 仪表盘逐条亮灯
- 对照原底稿的 3–5 条无条件止损红线，逐条标注状态灯：
  - `🟢 安全`（远离红线）
  - `🟡 警戒`（逼近阈值，下季重点验证）
  - `🔴 触发`（正式证伪原逻辑，必须重估或清仓）

### Step 4: 估值微调与原稿增量归档
- 根据新财报刷新 FY+1 / FY+2 盈利预测与 Bear/Base/Bull 目标价，明确给出操作变化（维持观望 / 触发左侧击球区 / 上调目标 / 触发止损）。
- 在原 `content/memos/<file>.md` 顶部插入折叠块或「最新季度/事件增量更新（YYYY-MM-DD）」，同步刷新 `RESEARCH_PLAN.md` 打卡结论，**方便下游反重力（Antigravity）按需只增量更新网页书对应章节**。
