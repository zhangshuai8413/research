---
name: company-earnings-research
description: >-
  Conducts buy-side institutional company earnings analysis and deep research reports
  (Markdown memos in content/memos/ and optional interactive HTML versions), enforcing
  zero-difference financial reconciliation, quality red-flag checks, SOTP/scenario
  valuation, and continuous post-report distillation of newly discovered analytical
  highlights back into the skill's industry playbooks. Use whenever the user asks for
  a company research report, earnings breakdown, competitive deep-dive, or wants to
  distill research highlights into reusable methods.
---

# Company Earnings & Deep Research Workflow

本 Skill 沉淀了明账（Clear Ledger）项目在 **Alphabet、Berkshire Hathaway、Intel** 等多份买方级深度研报中验证过的方法论、财务排雷铁律与交付门禁，并内置**“每次调研后自动沉淀新亮点”**的进化闭环。

## 执行步骤

### Step 1: 时间基准强对齐与最新公开源核验
1. 显式锁定 **报告基准日**、**最新收盘价日期** 与 **最新财报季度（10-Q / 10-K）**，严禁沿用旧记忆。
2. 联网核验五大核心数据源：
   - 最新季报 / 年报（含分部营收、分部营业利润、总部未分配与分部间抵消项）；
   - 华尔街一致预期 Beat / Miss 与下季/全年指引（Guidance）变化；
   - 资产负债表（现金及短期投资、总债务、循环信贷）与现金流量表（OCF、CapEx、FCF）；
   - 最新代理声明（DEF 14A 投票权与治理结构）与 **SEC Form 13F** 顶级机构/战略股东动向；
   - 核心产品/技术路线图与主要同行（3–5 家）最新一季横向对标数据。

### Step 2: 财务零差额勾稽与“三项必排雷”
在动笔写正文前，必须先跑通账目与行业排雷（各行业专属武器见 [industry-playbooks.md](./references/industry-playbooks.md)）：
1. **分部零差额勾稽**：
   - `各分部营收之和 + 分部间抵消/对冲项 = 合并总营收`；
   - `各分部营业利润之和 + 总部未分配项（Corporate Unallocated） + 分部间抵消 = 合并营业利润`。
2. **三项必排雷**：
   - **非经常性损益与股权重估**：剥离 ASC 321 未实现股价波动、子公司出表损益，估值一律锚定**主业营业利润**与**常态化 Forward P/E**；
   - **CapEx → 折旧 → FCF 传导链**：重资本周期必须同框列出 CapEx 指引、折旧斜率、FCF“死亡谷”与净现金/净债务安全垫；
   - **真实股本稀释账**：核对 SBC（占营收比）、回购金额、定增/债转股融资及稀释后总股本同比增减。

### Step 3: 买方投委会 9 大必保模块成文
将完整源稿落地至 `content/memos/<company>_deep_research_report.md`，按以下骨架输出：
1. **头部元数据块 + 核心摘要**：基准日、代码、收盘价、市值、估值快照 +「多头核心支柱 vs 空头核心压制」双栏定调；
2. **业务构成与“最强垄断模块”**：Q 季零差额勾稽表 + Mermaid 商业飞轮图 + 垄断质量横向评级（区分当期赚钱效率 vs 长期抗颠覆壁垒）；
3. **同行横向对标（Peer Comp）**：3–5 家核心对手同框对照市值、Forward P/E、核心引擎增速、毛利率、CapEx 与结构性短板；
4. **企业文化、公司治理与股本稀释账**：管理层风格、投票权/多类别股实操原则、SBC 与股权稀释；
5. **核心战略引擎与底层单位经济学**：拆解核心护城河的底层账（如芯片 TCO、封装套利、会员捆绑、浮存金机制等）；
6. **核心争议、短期逆风与监管/周期压力测试**：正面回应市场最大空头叙事与业绩暴跌/分歧归因；
7. **顶级投资人与 13F 动向**：长线锚点资金、战略股东与顶级对冲基金多空分化；
8. **物理瓶颈与隐形资产清单（严格去重）**：产能/能源/供应链硬约束 + 现金、上市股权、未上市独角兽清单（**严禁与账面现金重复计价**，考虑潜在税负折减）；
9. **双轨估值、催化剂日历与季度 KPI 清单**：去重 SOTP + Bull/Base/Bear 三情景敏感性推演 + 6–12 个月催化剂 + 五大风险矩阵 + 每季必看 5–6 项 KPI。

### Step 4: 交付前强制 Review
在向用户交付前，必须逐项核对 [review-checklist.md](./references/review-checklist.md) 中的财务逻辑、Markdown 排版（含所有正文/表格内 `\$` 转义防 KaTeX 错乱）及（如生成网页版）HTML/JS 零缺陷门禁。

### Step 5: 亮点沉淀闭环（Skill Evolution）
**每次完成一家新公司的深度调研后，主动提炼本次调研中跑出来的 1–3 条高复用亮点**（例如新发现的行业估值陷阱、独特拆账口径、创新对比维度或治理排雷招数），直接追加更新至 [industry-playbooks.md](./references/industry-playbooks.md) 对应行业章节，并告知用户本次沉淀了哪些新规则，使该 Skill 随调研积累持续进化。
