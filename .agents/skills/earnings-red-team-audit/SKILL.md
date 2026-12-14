---
name: earnings-red-team-audit
description: >-
  Acts as an adversarial buy-side Investment Committee red-team auditor to fact-check
  and stress-test an existing company research memo (content/memos/*.md) using first-principles
  root-cause analysis. Scans for >30% balance-sheet anomalies, off-balance-sheet purchase/lease
  obligations, one-off tax/tariff distortions, recent 14-day contrarian supply-chain or legal
  news, and imprecise Peer Comp estimates. Use whenever reviewing or verifying a draft report.
---

# 研报红队独立复核与第一性原理穿刺（Earnings Red-Team Audit）

> **定位**：扮演苛刻的买方投委会“空头红队”，专门挑刺刚写完的初稿或存量旧稿，杜绝“自圆其说、报喜不报忧、偷懒拍脑袋估值”。

## 强制 6 步红队审计清单

每次对 `content/memos/<file>.md` 执行 Review 时，必须联网核验一手文件（SEC 10-K/10-Q/8-K、港交所/A股公告、近 14 天权威新闻），逐项打分并输出修正清单：

### 1. 资产负债表冷门科目异动扫描（>30% 必追根）
- 扫遍最新资产负债表所有科目，凡同比变动 **>30%** 或绝对额变动 **>\$2B / ¥100 亿** 的科目（重点：**存货、无形资产、商誉、其他非流动资产/负债、递延收入、应付账款、短债**），必须在 10-K/10-Q 附注中追查底层原因。
- 严禁“附表列了数字但正文一字未提”（例如无形资产暴增 +83% 对应未来 3 年摊销跳升、存货暴增 +154% 叠加砍单风险）。

### 2. 全口径表外刚性义务核查（防止低估杠杆）
- 必须把附注中全部三类表外承诺拉齐核验，严禁只看其中一项：
  1. **制造/元器件采购承诺（Manufacturing Purchase Obligations）**（通常在 MD&A Contractual Cash Requirements 中）；
  2. **无条件长期采购/算力/版权承诺（Unconditional Purchase Obligations）**；
  3. **表外未起租租赁（Uncommenced Leases）与表外信用担保（Credit Guarantees）**。

### 3. 会计/税务/一次性噪音剥离复核
- 核查 **CapEx vs. OpEx（R&D）错配**：公司看似“轻 CapEx”，是否只是把自建数据中心/产线外包成了利润表上的云租用费或代工费？
- 核查 **有效税率（Effective Tax Rate）跳变**：是否受 OECD Pillar Two（15% 全球最低税）、税收优惠到期或一次性税务裁决影响，量化每变动 1pct 对 EPS 的永久冲击。
- 核查 **政府补贴、关税退税、诉讼和解、股权公允价值重估** 等一次性项是否已 100% 从常态化毛利与 EPS 中剥离。

### 4. 近 14 天反向催化与供应链查证（防信息滞后）
- 专门用负面/反向关键词搜索基准日前 14 天内的最新动态（如 `production cut` / `砍单` / `delay` / `lawsuit` / `investigation` / `guidance cut`），严防报告还在吹某新品放量、而供应链一周前已爆出缩减产线。
- 区分一手官方披露（Tier 1）与供应链/媒体消息（Tier 3），后者必须显式标注“供应链消息，待下季财报验证”。

### 5. Peer Comp 同口径与零估算校验
- 检查同行对标表中是否存在模糊的 `~` 拍脑袋区间或错期收盘价；所有同行市值、Forward P/E、毛利率必须对齐至同一基准收盘日，并拉平 SBC 与总额/净额口径。

### 6. 第一性原理与芒格反向思考（Inversion）终极拷问
1. **核心矛盾**：这份报告是否抓住了决定未来 12–24 个月股价的 **1–2 个真正核心矛盾**，还是在 20 个次要指标上平均用力？
2. **芒格反向思考（会怎么死）**：如果空头是对的，未来 5–10 年这家公司护城河最可能怎么被击穿、最先触发哪条 **Kill Switch**？当前 Base 情景目标价是否留足了**安全边际**？
3. **激励与资本配置检验**：管理层薪酬考核与资本配置（回购/分红/并购）是否真正对齐长期股东的**所有者盈余与 ROIIC**，还是存在“帝国建造”或“拿股东钱买规模”的激励错配？
4. **零差额自洽**：报告里的核心数字、表格合计与文首摘要是否 **100% 自洽、零差额**？

## 输出格式
1. **准确性总评**：✅ 已核验无误项 vs ❌ 查出的硬伤/偏差（按严重度排序）；
2. **第一性原理遗漏视角**：给出 2–4 个带一手数据的深度补强角度；
3. 询问或直接将修正项合入原 Memo，并同步更新 `industry-playbooks.md`。
