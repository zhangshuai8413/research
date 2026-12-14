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

> **终极北极星（North Star）**：本投研体系的一切分析、排雷与估值，最终服务于唯一总目标——**帮投资人系统性发现能够实现长期复利、跨越周期、通向财务自由的伟大公司**。既要严守财务排雷底线“不亏大钱”，更要主动识别像 **NVIDIA、Tesla、Rocket Lab** 这样处于 S 曲线拐点、具备 **5x–10x+ 非对称赔率** 的时代级颠覆者，以及 **Alphabet、Berkshire、美的** 这类稳健造血的长期复利基石。
>
> **第一性原理与追根溯源（最高思维铁律）**：严禁做财报数字复读机或机械套模板。每份调研必须从第一性原理出发，看到任何财务或经营异常（如 CapEx/R&D 剪刀差、毛利/税率/无形资产/存货突变、表外承诺激增、增速拐点）必须追根到底穿透至一手附注与底层物理/商业本质，死扣决定长期价值与当下定价的 **1–2 个核心矛盾**，用证据直接击穿核心问题。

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

### Step 3: 买方投委会 9 大必保模块 + 12 大通用战略透镜路由成文
在落笔前，先按公司原型查阅 [universal-research-lenses.md](./references/universal-research-lenses.md) 中的 **「按公司原型路由表」**（覆盖前沿硬科技/10x 颠覆者、全球化制造、科技 AI、困境反转半导体、消费出海、周期资源、医药 CXO、金融控股 **8 大原型**），按路由表激活对应核心战略透镜（**透镜 9、10、11、12 为全行业必选底线**），再叠加 [industry-playbooks.md](./references/industry-playbooks.md) 中的行业专属排雷锚点，避免研报沦为“财报数字复读机”或因过度保守的静态 P/E 错杀 10 倍级伟大公司。

将完整源稿落地至 `content/memos/<company>_deep_research_report.md`，按以下骨架输出：
1. **头部元数据块 + 核心摘要 + 组合角色定性**：基准日、代码、收盘价、市值、估值快照 +「多头核心支柱 vs 空头核心压制」双栏定调 + 明确标定该标的在复利组合中的角色（**A 类：10x 时代级颠覆者 / B 类：稳健复利现金牛 / C 类：周期或困境反转波段**）；
2. **业务构成与“最强垄断模块”**：Q 季零差额勾稽表 + Mermaid 商业飞轮图 + 垄断质量横向评级（区分当期赚钱效率 vs 长期抗颠覆壁垒）；
3. **同行横向对标、跨市场本质镜像与深水区解剖（Peer Comp & Cross-Market Analogy）**：3–5 家核心直接对手同框对照估值/增速/毛利/费用率，并强制引入 **1–2 家跨市场/跨品类的“商业本质同构”镜像标杆**（如美国可口可乐 ↔ 中国茅台/农夫山泉，同为“低成本原料+强心智定价权+密布渠道的水/液体生意”；**美国 Costco ↔ 中国拼多多（PDD）**，同为“极致砍掉中间链条、低加价率高周转与负营运资金浮存金的效率零售机器”；美国 Booking ↔ 携程；美国 JPM ↔ 招行；Visa ↔ 港交所），从**治理接班、渠道效率、抗周期结构、出海盈利质量、资本配置、生命周期与估值中枢差异**维度回答“为什么偏偏它最突出”；
4. **全球产业变迁、产业转移终局与全球化体检**：拆解美/日/欧行业霸权兴衰与公司胜出逻辑；拷问低成本发展中国家（印/越/墨等）能否接棒（组装外迁 vs 上游极核）；评估海外电商、本土化文化（Local for Local）、全球协同能力，并对照同赛道**异类出海标杆**；
5. **企业文化、公司治理与真实股本稀释账**：管理层风格、投票权/接班机制、DEF 14A 激励机制（是否挂钩 ROIC/每股 FCF）、SBC 与回购（区分**注销式真缩股** vs 库存股）及稀释后总股本同比增减；
6. **核心战略引擎、底层单位经济学与大宗要素敏感性**：拆解核心护城河底层账（单品营收弹性 vs 渠道杠杆、TCO、捆绑经济学等）+ 上游大宗商品/五金/能源/算力涨价 10% 的 BOM 毛利冲击与反脆弱护盾；
7. **核心争议、财报会计错配排雷与周期压力测试**：正面回应市场最大空头叙事、拆穿会计错配（如外汇套保/股权浮盈）、商誉减值与监管/关税压力测试；
8. **顶级投资人 / 机构筹码与隐形资产清单（严格去重）**：长线锚点资金、13F/前十大股东动向 + 产能/供应链物理瓶颈 + 现金/股权/未分拆资产清单（**严禁与主业重复计价**）；
9. **双轨估值、巴芒复利体检、伟大公司基因打分、催化剂日历与季度 KPI 清单**：去重 SOTP + Bull/Base/Bear 三情景敏感性推演 + **透镜 12 巴菲特/芒格选股标尺体检（所有者盈余、ROIC/ROIIC、1 美元留存收益测试、护城河演进、安全边际与终极三问）** + **透镜 11 伟大公司 6 大基因打分与 5–10 年终局赔率评估** + **产业链 10x 候选雷达（顺手挖掘上下游隐形伟大公司线索）** + 6–12 个月催化剂 + 五大风险矩阵（含 Kill Switch 证伪红线）+ 每季必看 5–6 项 KPI。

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
