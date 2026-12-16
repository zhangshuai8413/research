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

> **最高第一性原理（让财报好解读）**：明账（Clear Ledger）网站的根本目的是**让财报好解读、让普通人一眼看懂**（读者多从 X 引流，不喜欢看长篇大论与专业黑话）。
> - **正文核心只回答三件事**：① 公司到底有几块业务；② 每块业务赚多少钱、增长情况如何；③ 这些模块有哪些关键驱动与风险因素（外加“现在贵不贵、怎么防雷”）。
> - **图表优先、短文案优先**：能用 Mermaid 图表说清的绝不堆砌大段文字；文首给「15 秒定心丸」直击市场最大噪音。
> - **严禁内部黑话与裸术语**：后台分析仍必须严格执行零差额勾稽与深度穿透，但**对外正文严禁出现 `透镜 X`、`北极星门禁`、`0.00 差额精确轧平`、`Variant Perception` 等内部标签**；`SBC`、`DSO`、`Take-or-Pay`、`ICFR`、`ASC 321` 等专业词必须翻译成大白话。冗长的三表明细与会计调节表一律收进文末 `<details>` 折叠区。
>
> **终极北极星（North Star）**：本投研体系的一切分析、排雷与估值，最终服务于唯一总目标——**帮投资人系统性发现能够实现长期复利、跨越周期、通向财务自由的伟大公司**。既要严守财务排雷底线“不亏大钱”，更要主动识别像 **NVIDIA、Tesla、Rocket Lab** 这样处于 S 曲线拐点、具备 **5x–10x+ 非对称赔率** 的时代级颠覆者，以及 **Alphabet、Berkshire、美的** 这类稳健造血的长期复利基石。
>
> **追根溯源铁律**：严禁做财报数字复读机或机械套模板。看到任何财务或经营异常（如 CapEx/R&D 剪刀差、毛利/税率/存货突变、表外承诺激增、增速拐点）必须追根到底穿透至一手附注与底层商业本质，死扣决定长期价值与当下定价的 **1–2 个核心矛盾**，用证据与大白话直接击穿。

本 Skill 沉淀了明账（Clear Ledger）项目在 **Alphabet、Anthropic、Berkshire Hathaway、Intel、美的集团** 等多份买方级深度研报中验证过的方法论、财务排雷铁律与交付门禁，并内置**“每次调研后自动分层沉淀新亮点”**的进化闭环。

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

### Step 3: 后台深挖 + 前台极简成文（内外分层）
**核心原则：后台用买方机构级标准深挖，前台用普通人 5 分钟能看懂的图表短文交付。**
- **后台思考与核验层**（不把内部标签写进正文）：按公司原型查阅 [universal-research-lenses.md](./references/universal-research-lenses.md) 与 [industry-playbooks.md](./references/industry-playbooks.md) 完成深度排雷、同行对标、跨市场镜像对比、巴芒质量体检与 10x 赔率评估。
- **前台交付层**（落地至 `content/memos/<company>_deep_research_report.md`，严禁流水账长文与内部黑话）：
  1. **文首极简快照 + 15 秒定心丸**：基准日、股价/市值/市盈率 + 直接击穿社交媒体最大噪音（3 句话定调）；
  2. **业务版图与增长（核心模块，图表优先）**：用 Mermaid 流程图 + 趋势柱线图讲清**「到底有几块业务、各自赚多少钱、涨多快、每块的关键驱动与隐忧是什么」**；
  3. **核心争议与大白话排雷**：直面市场最担心的 2–3 个大雷（如循环融资、治理风暴、对手夹击、周期风险），用大白话和对照图给出客观边界；
  4. **贵不贵、值多少钱、什么时候买/跑**：同行估值象限图 + 悲观/基准/乐观三情景目标价 + 极简价格击球区 + 5 条无条件逃生红线；
  5. **专业折叠附表（`<details>`）**：完整的利润表、资产负债表、四年财务预测模型、口径调节与参考出处全部收进文末折叠区，保证硬核可核验又不劝退普通人。

### Step 4: Markdown 6 大财报标准展示形式 & 交付前强制 Review
研报正文（`content/memos/*.md`）应按数据特性组合使用 6 大财报标准格式，避免纯文字堆砌：
1. **结构化财务表（GFM Table）**：数值列一律右对齐（`---:`），表头声明单位与口径，统一千分位与小数位，负值可用括号 `(12.3)`，分部子项使用 `├─`/`└─` 树形缩进并附零差额合计行；
2. **指标卡片与警示块（Callout / Summary Block）**：文首固定元数据摘要引用块，核心排雷与逆向判断使用 GitHub Alerts（`> [!IMPORTANT]` / `[!WARNING]` / `[!NOTE]` / `[!TIP]`）；
3. **Mermaid 财报图表**：商业飞轮与传导链用 `flowchart LR/TD`，营收+利润率趋势用 `xychart-beta`，利润表拆解用 `sankey-beta`，同行增速 vs 估值用 `quadrantChart`，占比拆分用 `pie`；
4. **公式与敏感性矩阵**：DCF/SOTP/ROIC 核心公式用 `$$...$$` 展示，叠加二维交叉敏感性表（如 WACC × 永续增速、大宗/汇率冲击）并加粗基准中枢；
5. **轻量微缩视觉（Unicode）**：窄表格中可内嵌迷你趋势（`▁▂▃▄▅▆▇█`）、进度条（`████░░ 65%`）与红黄绿状态灯（`🟢`/`🟡`/`🔴`）；
6. **折叠附表与脚注**：原始三表与 GAAP→Non-GAAP 调节明细用 `<details><summary>` 折叠收纳，关键口径说明与一手出处用 `[^1]` 编号脚注。

在向用户交付前，必须逐项核对 [review-checklist.md](./references/review-checklist.md) 中的财务逻辑、Markdown 排版（含所有正文/表格内 `\$` 转义防 KaTeX 错乱）及（如生成网页版）HTML/JS 零缺陷门禁。

### Step 5: 亮点分层沉淀闭环（Skill Evolution）
**每次完成一家新公司的深度调研后，主动提炼本次调研中跑出来的 1–3 条高复用亮点，并按“通用 vs. 行业专属”两层解耦沉淀**：
- **跨行业通用方法论**（不绑定单一行业，如新发现的会计幻觉穿透、治理排雷或战略分析视角）→ 抽象后追加至 [universal-research-lenses.md](./references/universal-research-lenses.md)；
- **行业专属排雷锚点**（绑定具体赛道口径、BOM 结构或监管指标）→ 追加至 [industry-playbooks.md](./references/industry-playbooks.md) 对应行业章节；
- 若涉及全局必查底线，同步更新 [review-checklist.md](./references/review-checklist.md)，并告知用户本次沉淀了哪些新规则。
