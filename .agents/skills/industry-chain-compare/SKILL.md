---
name: industry-chain-compare
description: >-
  Performs first-principles value-chain cross-verification and multi-company horizontal
  comparison across upstream suppliers, midstream platforms, and downstream brands
  (e.g., Micron memory inflation vs Apple gross margin, TSMC N2 pricing vs NVDA/AAPL,
  Visa vs Mastercard vs stablecoins). Use when comparing 3+ peers or tracing profit
  pool migration across an industry chain.
---

# 产业链交叉印证与多标的横向 PK（Industry Chain Compare）

> **定位**：用**第一性原理 + 上下游交叉证伪**打破单一公司视角盲区——下游品牌厂讲的故事，用上游卖水人的产能/价格/库存数据去验证；同赛道多家巨头放进同一套拉平口径的坐标系里直接比赔率。

## 执行步骤

### Step 1: 画出价值链利润池迁移图（First-Principles Profit Pool）
- 用 Mermaid `flowchart LR` 或表格拆解产业链各环节的**单机/单兆瓦/单笔价值量**、**毛利率分布**与**当前供需瓶颈所在**。
- 回答第一性原理核心问题：**未来 2–3 年，产业链的新增利润是被上游咽喉（如台积电/美光/英伟达）收割，还是被下游生态入口（如苹果/云厂）截留？**

### Step 2: 强制口径拉平（Normalization）
横向对比 3–5 家公司前，必须先消除 4 类常见会计错觉：
1. **总额法 vs 净额法**（如自营零售/整机代工 vs 平台抽佣/纯组件）；
2. **含 SBC vs 剔除 SBC 盈利**（所有同行统一拉平至含 SBC 真实所有者盈利 P/E）；
3. **CapEx vs OpEx 错配**（自建重资产折旧 vs 外包租用云算力/代工费）；
4. **一次性补贴/退税/股权浮盈**（统一剥离至常态化核心营业利润）。

### Step 3: 上下游交叉证伪检验（Cross-Verification）
- 调取本仓库 `content/memos/` 中已有的上下游研报数据互证（例如：用《美光科技》的消费级 DRAM 饥荒溢价交叉验证《苹果》Q1 毛利率指引下滑；用《台积电》N2/CoWoS 涨价验证《英伟达》《博通》毛利底线；用《立讯精密》备货/账期验证终端大客户真实排产）。

### Step 4: 输出最终排序与配置建议
- 给出清晰的 **「质地排序 vs 赔率排序」** 双维度矩阵（区分“最好公司”与“当前最好买点”），明确指出该赛道 **唯一首选（Top Pick）**、**备选击球价** 与 **坚决规避标的**。
