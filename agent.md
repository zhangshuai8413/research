# Alan 手撕财报（Alan Research）· Agent 工作约定

给后续 AI / 协作者看的项目要求摘要。细节以代码与 `content/memos/` 为准；本文件只记**稳定规则**和**内容蒸馏标准**。

---

## 0. 第一性原理（最高铁律：让财报好解读）

> **这个网站的根本目的就是「让财报好解读」，让普通人一眼看懂。这是一切调研、写作与排版的最高第一性原理。**

- **读者画像**：大多数读者从 X（社交媒体）引流而来，**不喜欢看太长的文案、废话和专业黑话**。
- **核心只讲清三件事**：无论写 `content/memos/*.md` 还是 `lib/books/*.ts`，正文必须围绕三个最朴素的问题展开：
  1. **这家公司到底有几块业务？**
  2. **每块业务赚多少钱、增长情况如何？**
  3. **决定这些模块成败的关键因素（驱动力 vs 核心风险）有哪些？**
- **图表优先、短文案优先**：能用图表（流程图、柱线图、象限图、闭环图等）讲清的，**绝不用大段文字堆砌**；开篇先给「15 秒定心丸」，帮读者过滤社交媒体噪音。
- **彻底说人话，严禁内部黑话与英文单位缩写**：
  - 禁止在对外正文里出现 `透镜 X`、`北极星门禁`、`0.00 差额精确轧平`、`Variant Perception`、`A/B 混合型基石` 等内部模板词；
  - **中文版禁用 `M / B / T`、`bps`、`YoY / QoQ`、`pct` 等英文缩写**：金额一律写 **`百万 / 亿 / 万亿`**（如写 `$1,180 亿` 而不是 `$118B`，写 `$20.9 亿` 而不是 `$2,090M`），利率/毛利变动写 **`个百分点`**，增速写 **`同比 / 环比`**（仅英文站 `en` 使用 `M / B / T`）；
  - 禁止裸丢未解释的金融/行业术语（如 `HBM4`、`DRAM`、`SBC`、`DSO`、`CDS`、`ICFR` 等），必须配大白话解释或收录进 `lib/glossary.ts` 词典实现虚线下划线点击弹窗。
- **硬核不丢、分层折叠**：财务零差额核验必须在后台严丝合缝，但**冗长的利润表调节、资产负债表明细与四年预测表一律收进文末 `<details>` 折叠附表**——让普通人 3–5 分钟顺畅看完正文，让专业读者随时点开核验数据。
- **新功能必加埋点铁律**：**每次新增前端交互功能或可点击模块，必须同步接入 `trackEvent(...)`（`lib/analytics/client.ts`）埋点，并在 `app/monitor/page.tsx` 的 `EVENT_LABELS` 补齐中文事件标签**，确保 `monitor` 后台可量化追踪真实读者行为。
- **双端硬分工铁律（调研、翻译与听书文稿一律归 Gemini Task）**：**所有公司/行业深度调研、财报刷新、红队复核、多语言翻译（含 `en` / `ja` / `ko` 章节译文、`lib/plain-cards.ts` / `lib/plain-cards-i18n.ts` 大白话名片补齐与翻译、`lib/glossary.ts` 多语词典翻译）以及全库听书口播文稿（`audioScript`）撰写，一律交由 Gemini Task 执行。** 反重力（Antigravity）严禁消耗自身额度直接执行调研、批量翻译或听书文稿撰写，遇到此类需求必须登记进 `RESEARCH_PLAN.md` 第七节队列并给出可直接复制的 Gemini Task 提示词；反重力专注于**前端工程架构、阅读交互体验升级、组件/样式/埋点/性能改造与线上发布**（详规见第 12.6 节）。

---

## 1. 产品是什么

个人行业研究 H5，同时是给普通人看的科普站：

```text
大厅 → 书 → 章
```

- **不是**把 Markdown 整篇上线。
- **是**从 `content/memos/*.md` 抽出「一个结论 + 一张主视觉」，按大厅 / 目录 / 章节让人读完。
- 读者不假设懂研报术语。判断可以尖锐，句子要让没读过研报的人看懂。
- 图表优先；数字必须带来源；页脚免责声明：「研究整理，不是投资建议。」
- 章末有私密提问框「还想看懂什么」——只收集、不公开展示，用于修订。

正式站：`https://research.alan-design.win`  
测试站：`https://test.research.alan-design.win`  
本机：`http://localhost:3000`

---

## 2. 技术栈与关键路径

| 路径 | 职责 |
| --- | --- |
| `lib/content.ts` | 全部已发布书与章节（中英 copy、数字、layout） |
| `lib/types.ts` | `ChapterLayout` / `ChartKind` / `ThesisPoint` 等 |
| `lib/locales.ts` | 启用语言与计划语言；业务代码不散落语言码 |
| `content/memos/` | 调研素材（源稿），核对数字用 |
| `components/ChapterBody.tsx` | 按 layout 渲染主视觉 |
| `components/Chart.tsx` | bar / pie / line |
| `components/BookCover.tsx` | 大厅/目录书封 SVG |
| `components/ChapterSketch.tsx` | 章节页示意图（按书+章或 layout） |
| `app/monitor/` | 多 appId 埋点汇总 |
| `scripts/mcp-server.mjs` | 本地 stdio MCP Server（查询统计、读者反馈、订阅与线上书目检索） |
| `README.md` | 多语言开发节奏（先中英） |

框架：Next.js App Router。路由：`/[locale]/[book]/[chapter]`。

---

## 3. 多语言（硬约束）

**开发期只做 `zh` + `en`。**  
计划语言：`ja` / `fr` / `de` / `es` / `ko` / `ar`（RTL）——**功能与内容定稿后再适配**，目标 UI 为单一按钮 + 下拉。

规则：

- 中文是源稿语义；英文同步同一章，**数字共用**。
- 缺英文的章：英文站不展示该章。
- 不要提前铺 8 套文案；不要在需求未稳时做 RTL。
- **跨语言通用图标与顶栏极简约定**：多语言站点的全局操作按钮必须配通用直观的线性 SVG 图标，降低跨语言识别成本——设置用**小齿轮**、语言切换用**地球仪**、设置菜单内的功能项（如用户反馈、关于本站等）统一配左侧 32×32 圆角图标徽章；次级入口（「关于」「反馈」等）收拢在设置菜单内，顶栏保持极简（仅设置 + 语言切换）。

---

## 4. 章节展示形态

每章选**一种**主 layout（可再配 chart kind）：

| layout | 用途 | 何时用 |
| --- | --- | --- |
| `chart` + `bar` | 多类目对照 | 渗透率、增速、收入量级 |
| `chart` + `line` | 时间序列 | 市占 27→41、价格轨迹 |
| `chart` + `pie` | 结构占比 | 收入拆分、份额结构 |
| `chart` + `combo` | 柱线双轴组合 | 营收/CapEx 柱图 + 毛利率/同比增速折线同框（`comboChart`） |
| `chart` + `stacked` | 堆叠柱图 | 多季度/多年度分部营收构成演变，支持原始值或 100% 占比（`stackedChart`） |
| `chart` + `scatter` | 估值象限散点 | 同行对标（增速/ROE vs Forward P/E），支持均值十字准星与气泡权重（`scatterChart`） |
| `thesis` | 结论卡（判断 / 锚点 / 所以呢） | 机制、量级判断、风险、一页结论；可加 `contrast` 左右对照 |
| `compare` | 双栏 | 存量 vs 边际、脉冲 vs 大盘含义 |
| `timeline` | 时间线 | 政策/并购节点 |
| `matrix` | 对照表 | 受益排序、厂商敞口 |
| `bridge` | 瀑布拆解 | 利润桥接、现金流/非经营项拆水（支持跨零轴正负扭亏桥） |
| `flow` | 加速流 | 因果链（现状卡点 → 拆墙 → 提速结果 + 时间窗标签） |
| `scenarios` | 情景标尺 | 换股比例切分条、基准锚定多情景市值区间（可选跟踪指针） |
| `horizons` | 演进蓝图 | 分层时间轴远景（近中期兑现 → 远期愿景 + 实现前提） |
| `diagram` | 关系/流程图 | 飞书风生态架构关系图（`architecture`）与多轨并行路线流程图（`flowchart`），支持底部高亮 Callout |
| `sheet` | 多维表 / 财报附表 / 敏感性热力矩阵 | 顶部 KPI 卡片条 + 彩色状态徽章行 + 层级缩进（`indent`）/小计合计（`rowKind`）+ 单元格热力着色（`tone`）/Beat-Miss `delta`/迷你趋势 `sparkline` + Callout |
| `sankey` | 资金流向桑基图 | 利润表/现金流全景拆解（总营收 → 分部 → 毛利/成本 → 费用 → 净利），支持 Callout |
| `mermaid` | 逻辑图解（Mermaid） | **凡涉及多分支因果传导、商业飞轮闭环、产业链路由、双轨演进分叉、状态流转或时序图，优先使用**；支持 5 套护眼主题自动联动、缩放与全屏 Lightbox（节点文案统一双引号 `["..."]`，多行用 `<br/>`） |

任意 layout 均可在 `ChapterCopy` 底部选配 `mermaid`（作为主图之外的补充逻辑图解）与 `appendix`（可折叠 `<details>` 抽屉，收纳 GAAP→Non-GAAP 口径调节明细或原始附表）。

**同一本书内 layout 要多样**，避免全书只剩柱图。  
**一章一个主视觉**；不要堆第二张完整大图。次要数字进 summary / contrast / 表单元格。

视觉增强（允许）：

- 书封 `BookCover`、章节 `ChapterSketch`：小幅 SVG 示意，帮助扫读。
- thesis 的 `contrast`、compare、matrix：把 memo 里的**关键表**变成可扫的结构，而不是整表粘贴。

图要自己把话说完：

- 读者先看到章节示意图（它在提问框和正文上面）。**图里必须写出这一章的关键数字和结论。**
- 两个空矩形、只有「vs」的占位图不算完成。例如对照章应直接画出「50 万吨 vs 45 万吨」，而不是等正文去解释。
- 图、表、正文用**同一组数字**。图一套、正文另一套，等于没说清。

不做：账号、公开评论、广告、付费、装饰性动画、整页插画相册。

---

## 5. 从 memo 到书：蒸馏标准

### 5.0 工作顺序

旧稿数据有限、表抓不住要点、或读者看不懂时，按这个顺序做，不要跳步：

1. **重新调研**公开源，补缺口。数字写来源、口径和日期。
2. **先落地 Markdown**，写进 `content/memos/`。这里放核对过的表、生活例子和「所以呢」。
3. **再做成页面**，蒸馏进 `lib/content.ts`。页面只留核心对照，不把文档整篇搬上去。

### 5.1 必保信息（缺了要补）

对照 `content/memos/` 与已上线章节时，至少覆盖：

1. **事件 / 催化剂**（发生了什么）
2. **结构性背景**（为什么不只是脉冲：渗透率、制度摩擦、政策）
3. **可核对数字**（海关、年报、市占、出货；带来源口径）
4. **对公司的量级**（惊喜 vs 改写大盘）
5. **竞争排序 / 对照表**（谁受益、谁敞口小）
6. **中期展望**（蛋糕 CAGR、公司一致预期）
7. **风险与失效条件**
8. **一页结论**（可映射回 frame 三问）

允许**重新调研**公开源补充 memo 缺口（法规窗口、并购对价、竞品份额等），但：

- 新数字必须写 `source`
- 与 memo 冲突时，在 summary 里标明口径或取常用锚点
- 不编造精确到未公开的财报细项

### 5.2 memo 里的表怎么处理

表的任务是抓住核心对照，不是把调研附录贴上来。每一行要能回答：这是什么、跟什么比、所以呢。

| memo 形态 | H5 做法 |
| --- | --- |
| 2–6 行关键对照 | `matrix` 或 `bar`/`line` |
| 财务一行指标 | `bar` + summary，或 thesis `contrast` |
| 长附录表 | **不整表上线**；抽 3–5 个决策相关格 |
| 受益排序星级 | matrix「本轮受益」列 |
| 时间节点列表 | `timeline` |

### 5.3 文案语气：投资者判断 + 科普能懂

- 短句、判断在前。stance = 态度句；summary = 一段读完；thesis：`judge` / `anchor` / `so`。
- 避免研报套话堆砌；避免把「不是投资建议」写进正文判断里（页脚已有）。
- **按这个产业的特性，用一个生活例子说明一个问题。** 例子解释机制，不另开一个无关故事，也不代替数字。
- 一章一个例子就够。术语第一次出现时，用这个例子或一句白话带过。
- 例子要具体到读者家里、街上、手机里能对上的东西。例如：铜是墙上的电线和充电器；锡是把芯片焊在板上的那一点焊锡；硫酸不是你看见的金属，而是把矿石里的铜洗出来的那瓶「洗涤剂」——没有它，矿石堆着也变不成金属。

### 5.4 发布门禁

- `released: true` 才出现在目录可点列表与英文可见性逻辑中。
- 中英都要有完整 copy（含 categories / points 等 layout 所需字段）。
- 改 `content.ts` 后应用 curl 或浏览器走：大厅 → 书 → 新章 → 中英切换。

---

## 6. 书架与素材映射

### 行业 / 公司书（`shelf: "industry"`）

| book id | 主素材 |
| --- | --- |
| `mining` | `全球矿业调研.md` 与 `global_mining_industry_research.md`，合成一本书 |
| `pharma` | `global_pharma_industry_research.md`（药明等可挂章节） |
| `solar` | `全球光伏产业调研_周期与竞争力.md` |
| `robots` | `全球机器人产业调研_特斯拉与宇树.md` |
| `semiconductor` | `a股半导体国产替代调研.md` |
| `moutai` | `kweichow_moutai_internationalization_research.md` |
| `hog` | `muyuan_hog_industry_research_report.md` |
| `meituan` | `meituan_3690_deep_research_report.md` |
| `midea` | `midea_000333_deep_research_report.md` |
| `anthropic` | `anthropic_claude_deep_research_report.md` |
| `spacex-tesla` | `spacex_tesla_merger_deep_research_report.md` |
| `google` | `alphabet_google_deep_research_report.md` |
| `berkshire` | `berkshire_hathaway_buffett_deep_research_report.md` |
| `intel` | `intel_deep_research_report.md` |
| `baijiu` | `a_share_baijiu_fenjiu_deep_research_report.md` |
| `catl` | `catl_300750_deep_research_report.md` |
| `wuxi` | `wuxi_apptec_deep_research_report.md` |
| `luxshare` | `luxshare_002475_deep_research_report.md` |
| `amazon` | `amazon_amzn_deep_research_report.md` |
| `amd` | `amd_deep_research_report.md` |
| `cnooc` | `cnooc_00883_600938_deep_research_report.md` |
| `apple` | `apple_aapl_deep_research_report.md` |

两份矿业稿合成一本书 `mining`。旧地址 `/metals` 转到 `/mining`。

### 配置（`shelf: "allocation"`）

| book id | 主素材 |
| --- | --- |
| `h1` | `h1_2026_market_review.md` |
| （路线图书） | `a股2026年8月交易逻辑与8-12月配置路线图.md` |

### 不上站

- `semiconductor_speech.md`（演讲稿）
- 作者私密确认问题、未核对数字的草稿表

公司稿默认挂进行业书章节；无行业书时可单独成书（茅台、猪、美团、美的等现状）。

---

## 7. 美的书（当前范例要求）

读框三问：热浪脉冲 vs 渗透长坡；PortaSplit 定义权 vs 夏日爆品；公司增速爆炸 vs 中高个位数。

建议章节骨架（可微调 id，但信息勿丢）：

| 章 | layout | 必保锚点 |
| --- | --- | --- |
| 渗透 / 热浪 | bar | 欧 ~20% vs 美日 ~90%；英德法低位 |
| PortaSplit | thesis | 免安装、黄牛价、H1 出货、F-Gas R32→R290 |
| H1 脉冲 | bar | 西欧空调 +70%、出口 +43%、免安装 +70% |
| 市占 | line | 中国品牌 27%→41%（可注 Euromonitor 三强 ~32%） |
| 量级 | compare | 脉冲兑现 vs 大盘仍中高个位数 |
| 海外底座 | bar / thesis | 海外 1959 / 总 4585、OBM>45%、Arbonia / TEKA / MBT |
| 展望 | thesis | 市场 CAGR ~6.4%、一致预期、采暖下一张票 |
| 受益排序 | matrix | 美的 > 海尔 > TCL/海信 > 格力；在位者中 |
| 风险 | thesis | F-Gas、关税、凉夏、电价电网、在位者 |
| 一页结论 | thesis | 导火索 / 赢家 / 稳健提质 / 格局 |

允许补充调研：PortaSplit 出货与溢价、Arbonia EV、F-Gas 时间窗、竞品渠道数字——均需来源句。

---

## 8. 埋点与监控

- 多 `appId` 采集；汇总在 `/monitor`。
- 改追踪或验收时，优先走既有 analytics 类型与 store，不另起平行协议。

---

## 9. 发布

推送到 GitHub **不会**单独发布。`main` 上的 `.github/workflows/deploy.yml` 才会构建并部署到 Cloudflare Workers（正式站和测试站是同一个 Worker）。

- 仓库 Secret 必须有 `CLOUDFLARE_API_TOKEN`（Cloudflare「Edit Cloudflare Workers」模板，范围限定当前账号）。没有它，Actions 的 deploy 步会以退出码 1 失败。Node 20 弃用提示和 Ubuntu 镜像通知不是失败原因。
- 账号 ID 写在 `wrangler.jsonc` 的 `account_id`，不要再另存一份进仓库。
- `package.json` 的 `build` 必须是 `next build`。写成 `opennextjs-cloudflare build` 会自己调用自己，部署停在构建循环里。
- 本机直接发布用 `npm run deploy`，前提是本机已经 `wrangler login`。本机登录不能代替 GitHub Secret。
- 密钥只放 GitHub Secrets 或本机，不写进仓库，不写进本文件。

浏览器：

- **不要新开浏览器。** 本机已经开着 Google Chrome，登录、令牌页、Actions 都沿用这个窗口。
- 不要再用 Playwright 或 `open` 另起一个浏览器。

---

## 10. Agent 工作时的检查清单

改内容前：

- [ ] 优先调用 `research` MCP：`search_books` 核对线上已有书目/章节，`list_feedback` 拉取待处理的读者纠错与章节提问
- [ ] 读对应 `content/memos/*.md` 的目录与关键表
- [ ] 数据有限或表说不清时：先调研，先改 memo，再改 `content.ts` / `lib/books/*.ts`
- [ ] 新数字写 source、口径和日期
- [ ] 选定 layout，保证与书内其他章有差异
- [ ] 表只留核心对照；每章一个生活例子，说明这一个产业问题
- [ ] 中英同步；图、表、正文用同一组数字
- [ ] `ChapterSketch` 把本章关键数字画出来，不用空占位图
- [ ] 验证 `released` 章节 URL（zh + en）
- [ ] 修订上线后，调用 MCP `update_feedback_status` 将对应读者反馈/提问流转为 `shipped`（采纳中标 `accepted`、无效标 `ignored`）

改工程前：

- [ ] 不扩散语言码；只动 `ACTIVE_LOCALES` 计划表之外的功能需先问
- [ ] 不提交密钥；不擅自 commit / push（除非用户明确要求）
- [ ] 大块替换 `content.ts` 时用脚本按 `id` 边界拼接，避免半截替换失败

写公司财报 / 深度研报与 Review 时（详规见第 12 节）：

- [ ] 核对当前基准日，股价、最新季报（10-Q/10-K）、13F 全部基于最新公开源，不沿用旧记忆
- [ ] 分部营收与分部营业利润（含总部未分配/对冲项）与合并报表精确勾稽，零差额
- [ ] 剥离非经常性股权公允价值噪音，锚定主业营业利润与常态化 Forward P/E，同步查清 CapEx/折旧/FCF 与 SBC 股本稀释
- [ ] SOTP 严格去重（现金、上市股权与非上市股权不重复计算）且情景模拟器预设值落入静态估值区间
- [ ] 网页版过一遍代码与视觉体检：标签闭合、JS 语法无错、无硬编码明暗色、堆叠条图例不裁切、游标刻度像素对齐、核心模块无遗漏

---

## 11. 明确不做

- 把 memo 全文或全部附录表搬上 H5  
- 为每家公司再加第四层路由  
- 开发期做齐 8 语 / 语言下拉（见 README）  
- 公开评论、账号体系、付费墙  
- 无来源的精确业绩预测冒充事实  

---

## 12. 公司财报与深度研报生成规范（技巧与格式）

每次撰写单家公司的财报拆解或买方级深度研报（Markdown 源稿与交互式 HTML 网页版）时，按本节统一标准执行。

### 12.1 调研与数据铁律

0. **第一性原理与追根溯源（最高思维铁律）**：做任何公司或行业调研，**严禁停留在表面财报数字复述、卖方共识搬运或模板填空**。必须从第一性原理出发，剥离表象、连续追问底层因果，追根到底找到决定这家公司长期价值与当前定价的 **1–2 个核心矛盾**：
   - **遇异常必追根**：看到任何关键指标突变（如 CapEx 骤降但 R&D 暴增、毛利跳升、无形资产/存货/税率异动、增速放缓），必须向下穿透到 10-K/10-Q 附注与物理/商业机制本身（例如是算力 CapEx 外包转 OpEx、一次性退税、还是供需/良率物理墙），不拿模糊口径糊弄过去；
   - **抓主要矛盾**：不被 20 个次要指标分散注意力，先回答“这家公司到底靠什么本质壁垒赚钱？当下市场定价的核心分歧/最大误判在哪里？什么底层变量变了会彻底改写终局？”——所有数据、图表与估值模型都必须服务于击穿这个核心问题。
1. **时间基准强对齐**：显式标注 `报告基准日`、`最新收盘价日期` 与 `最新财报季度`；股价、市值、Forward P/E、分红、13F 持仓一律联网核验最新公开文件，严禁用历史印象替代。
2. **分部财务必须精确勾稽**：
   - 分部营收之和 + 对冲/抵消项 = 合并营收；
   - 分部营业利润之和 + **总部未分配成本与对冲项（Corporate / Unallocated）** = 合并营业利润。严禁漏掉未分配研发/集团费用导致表内加总对不上。
3. **财务质量“三项必排雷”**：
   - **非经常性损益与股权重估**：检查 Other Income/Expense 是否存在巨额上市/未上市股权公允价值波动；警惕表观 TTM P/E 失真，正文与估值一律锚定**主业营业利润**与**常态化 Forward P/E**，并提前预警下一季度的重大 IPO/重估噪音。
   - **CapEx → 折旧 → FCF 传导链**：重资本投入周期必须同框列出单季与全年 CapEx 指引、固定资产折旧同比增速、自由现金流（FCF）状态，以及账面现金/有价证券与长期债务净额。
   - **真实股本稀释账**：核对最新 10-Q 的 **SBC 股权激励（及占营收比）**、**当季回购金额与剩余授权**、**定增/融资**与**稀释后总股本同比增减**，判断是否真正在缩股。
4. **季度财报点评“预期差”三要素**：财报季拆解时同步对比 ① **华尔街一致预期 Beat / Miss**（营收、主业利润、核心分部）；② **下季与全年指引（Guidance）升降**；③ **近 4–8 季连续趋势与电话会管理层措辞微调**，不把单季脉冲误判为长期趋势。
5. **跨行业核心排雷与估值锚速查**（避免套错模板）：
   - **科技 / AI 平台**：云/核心增速、CapEx 与折旧爬坡、SBC 稀释、13F 动向、SOTP + 常态化 Forward P/E；
   - **消费 / 互联网**：同店/单量 UE、渠道库存与自有品牌（OBM）、经调整净利 vs SBC、股东回报率（分红+回购）；
   - **周期 / 制造 / 矿业 / 养殖**：行业完全成本曲线分位、产能出清与资本开支、资产负债率、PB-ROE / 重置成本；
   - **医药 / CXO**：在手订单与新签增速、首付款含金量与临床里程碑、地缘/医保风险、rNPV / EV-EBITDA。

### 12.2 买方投委会级内容骨架（9 大必保模块）

| 序号 | 模块 | 必含关键内容与分析技巧 |
| --- | --- | --- |
| 1 | **核心快照与多空摘要** | 收盘价、市值、Forward P/E、股息率、最新季核心营收/利润；用「多头核心支柱 vs 空头核心压制」双栏一句话定调。 |
| 2 | **业务构成与“最强垄断模块”** | 最新季分部营收/增速/营业利润/OPM 勾稽表 + 商业飞轮图；按「变现效率、抗颠覆壁垒、监管脆弱性」横向评级，明确指出哪个模块垄断最好。 |
| 3 | **同行横向对标（Peer Comp）** | 与 3–5 家核心巨头同框对照总市值、Forward P/E、核心引擎增速、CapEx 强度与结构性短板，判断估值折溢价是否合理。 |
| 4 | **企业文化与公司治理** | 管理层风格与组织转型；多类别股权（投票权结构、A/C 类股选股实操原则）与 SBC/定增股本稀释分析。 |
| 5 | **核心战略引擎与单位经济学** | 深入拆解核心壁垒底层账（如自研芯片/供应链 TCO 套利、C 端会员捆绑经济学、广告点击量/CPC/TAC 量价结构等）。 |
| 6 | **核心争议与全球监管全景** | 正面回应市场最大空头叙事（如“主业会不会被替代”），结合份额、业务分层与欧美反垄断/合规裁决现状拆解真实冲击。 |
| 7 | **顶级投资人与 13F 动向** | 复盘标志性长线资金（如伯克希尔等）建仓成本与逻辑；汇总最新季度超级投资人多空阵营分化及背后视角差异。 |
| 8 | **物理瓶颈与隐形资产清单** | 能源/电力/产能等物理硬约束；逐项列出账面上市股权、控股独角兽、大额并购与远期期权，标明持股比例与估值锚，**严禁与账面现金重复计算**，并对未实现浮盈考虑潜在税负折减。 |
| 9 | **双轨估值、伟大公司基因、巴菲特芒格筛选与 KPI** | ① **SOTP 分部加总估值**；② **Bull / Base / Bear 三情景敏感性推演**（纳入未来折旧高峰与动态股本假设）；③ **透镜 11 伟大公司 6 大基因打分与产业链 10x 候选雷达**；④ **透镜 12 巴菲特与芒格质量筛选**（所有者盈余、ROIC/ROIIC 与 \$1 留存收益检验、资本配置/回购收益率、逆向思维 Inversion 三种输法、安全边际击球区）；⑤ **未来 6–12 个月催化剂日历** + **五大核心风险矩阵与 Kill Switch 红线** + **每季度必看 5–6 项 KPI 清单**。 |

### 12.3 Markdown 研报排版格式规范

- **头部元数据块**：使用提示块置顶标明基准日、股票代码、收盘价、估值快照与免责声明。
- **美元符号 `$` 转义规则**：在支持 KaTeX 渲染的 Markdown 文档与表格中，所有正文/表格内的美元符号必须转义为 `\$`（防止同行两个 `$` 触发数学公式渲染错乱）；反引号代码片段内直接写裸 `$`。
- **表格与层次**：表格统一标明单位（亿 / B / T / % / x），核心指标与结论加粗；避免大段纯文字墙，拆分为「结论句 + 编号要点」。
- **提示块与流程图**：用 `[!NOTE]` / `[!IMPORTANT]` / `[!WARNING]` / `[!TIP]` 突出核心结论与排雷（不连续堆叠、不嵌套）；Mermaid 仅用 `flowchart LR/TD` 等标准图型，含括号或特殊符号的节点标签一律加双引号且不写 HTML 标签。

### 12.4 交互式 HTML 网页版研报规范

需要将研报升级为独立网页版展示时，遵循以下视觉与交互标准：

- **框架与阅读动线**：
  - 顶部标题卡自然滚动，**仅紧凑 Tab 导航栏吸顶（`sticky top-0`）**，避免窄屏或侧栏损失过多可视高度。
  - 顶部常驻 **5 格核心 KPI 快照条**；主体采用 **6 主题分栏精读**，右上角提供 **「切换：完整长文模式」**（自动显示章节分隔条）并内置 `@media print` 打印导出规则。
- **高价值交互设计**：
  - 同行对标支持多指标（增速 / CapEx / Forward P/E / 市值）一键切换柱状图；
  - **交互式情景估值模拟器**：提供 Bear / Base / Bull 一键预设 + 核心驱动滑块 + 随利润率联动的动态稀释股本 + **自定义持仓成本价输入** + 像素级对齐目标价游标尺（现价、大资金锚点、自定义成本上下错开标示，图层按「填充底层 → 刻度中层 → 游标顶层」排 `z-index`）；
  - 13F 顶级投资人支持「全部 / 坚守买入 / 减持清仓」即时筛选；
  - 季度 KPI 跟踪清单支持勾选进度统计、安全 `localStorage`（`try/catch` 兜底）本地保存与一键重置。
- **主题安全与零缺陷底线**：
  - 仅加载受允许的 Tailwind 脚本，零第三方图表/字体 CDN；所有架构图与趋势图用轻量原生 SVG / HTML 绘制。
  - **严禁硬编码明暗色**（如 `bg-slate-900`、`text-white`、hex）与 `:root` 本地色值兜底；统一采用语义 CSS 变量（`--background`、`--card`、`--sidebar`、`--foreground`、`--muted-foreground`、`--border`、`--primary`、`--success`、`--warning`、`--error`、`--chart-1..6`）加 `color-mix()`。
  - 最小字号不低于 `12px`（`text-xs`），数字统一使用 `tabular-nums` 等宽对齐。
  - **不在窄彩色堆叠条内部塞文字**（防明暗对比度失真与窄屏裁切），一律用纯色条 + 底部清晰图例；SVG 虚线回流文字必须加底色胶囊 `<rect fill="var(--card)">` 避免与线条重叠。

### 12.5 交付前强制红队 Review 流程与信源分级

1. **一手信源优先级铁律**：
   - **Tier 1（唯一权威底座）**：SEC EDGAR（10-K/10-Q/8-K/DEF 14A/13F/Form 4）、港交所披露易、巨潮资讯、公司 IR 官方财报 PDF 与电话会原文；
   - **Tier 2（一致预期与机构基准）**：Bloomberg / Reuters / LSEG / Visible Alpha 一致预期；
   - **Tier 3（仅作风险线索）**：供应链传闻、科技媒体报道——引用时必须显式标注“供应链/媒体消息，待下季财报验证”，严禁冒充官方事实。
2. **写完即执行红队独立复核（`earnings-red-team-audit`）**：
   - 扫描资产负债表同比变动 **>30%** 的冷门科目（存货、无形资产、递延税、其他非流动资产/负债）并追根至附注；
   - 拉齐**全口径表外承诺**（制造采购 + 无条件长期采购 + 未起租租赁 + 信用担保）；
   - 搜索基准日前 **14 天内**的反向/负面催化（砍单、监管、诉讼、指引下修）；
   - Peer Comp 严禁留模糊 `~` 拍脑袋估算，必须对齐同一基准收盘日并拉平 SBC 与总额/净额口径；
   - 核验零差额勾稽、SOTP 无重复计价、所有正文/表格 `$` 已转义为 `\$`。
3. **HTML / 网页版门禁（仅生成独立网页版时执行）**：验证 HTML 标签闭合、DOM `id` 零重复、JS 语法无错、无硬编码颜色、窄屏表格可横向滚动。

### 12.6 双端协作边界：Gemini Task（研报调研 + 多语言翻译 + 听书文稿）↔ 反重力 Antigravity（前端工程与阅读体验发布）

本项目严格执行**「调研、翻译与听书文稿归 Gemini Task，前端工程与体验归 Antigravity」**的双端硬分工，既保证工程质量，又最大化节省 Antigravity Token 额度、提升内容产能：

| 协作端 | 核心职责 | 严守边界（默认不做） | 对应内置 Skills |
| :--- | :--- | :--- | :--- |
| **Gemini Task（全部调研 + 全部多语言翻译 + 听书文稿与内容批量补齐）** | ① **深度调研与财报刷新**：联网核验一手 SEC/港/A/日/韩股财报、第一性原理追根、红队独立复核、撰写/更新 `content/memos/*.md`、打卡 `RESEARCH_PLAN.md`、沉淀 `industry-playbooks.md`；<br>② **全部多语言翻译与内容补齐**：负责 `lib/books/<slug>.ts` 的 `en` / `ja` / `ko` 译文、`lib/plain-cards.ts` 与 `lib/plain-cards-i18n.ts` 四语大白话名片、`lib/glossary.ts` 四语术语词条、`deepDives` 可读性批量改造；<br>③ **听书文稿（`audioScript`）批量撰写**：参照 `lib/books/nvda.ts` 样板，为各章节补齐自然口语化听书脚本（含 `zh` 及多语 `en`/`ja`/`ko` 版本） | 不改 UI 组件与路由（不碰 `components/`、`app/`、`middleware.ts`、`lib/types.ts`、`lib/content.ts`），不篡改任何财务数值或结构字段，不跑 `wrangler deploy` / 不擅自 `git push`（除非用户明确指令） | `company-earnings-research`、`earnings-red-team-audit`、`quarterly-earnings-flash`、`industry-chain-compare`、`book-i18n-translate`、`book-readability-polish` |
| **反重力 Antigravity（前端架构、阅读交互体验与上站部署）** | ① 设计与实现阅读器交互、大厅筛选、横向对比、搜索、术语浮层、离线缓存、图表交互、SVG 封面/示意图与埋点监控；<br>② 制定/维护执行队列与样板标准，把所有调研、多语言翻译与听书文稿任务登记进 `RESEARCH_PLAN.md` 交由 Gemini Task 执行；<br>③ 负责类型检查、QA 门禁、构建与 Cloudflare Workers 发布 | **严禁直接消耗反重力额度执行公司调研、批量多语言翻译（尤其是日/韩/英全量译文、名片与词典翻译）或批量撰写听书文稿（`audioScript`）**；遇到此类需求，一律拆成任务包写入 `RESEARCH_PLAN.md` 第七节由 Gemini Task 承接 | `memo-to-web-book` |

**跨端交接约定（Handoff Contract）**：
- **调研 → 上站**：所有公司/行业调研与财报刷新均由 Gemini Task 产出并通过 `earnings-red-team-audit` 写入 `content/memos/*.md`，作为唯一事实源；需保留清晰的**「核心三问（Frame）+ 关键数字锚点 + 风险/Kill Switch」**结构。
- **翻译/内容补齐 → Gemini Task 队列**：凡涉及日/韩/英多语言翻译、`plain-cards` / `plain-cards-i18n` 名片补齐、`glossary` 词典扩充或口播稿批量撰写，反重力一律登记到 `RESEARCH_PLAN.md` 第五节/第七节并附现成提示词，交由 Gemini Task 批量执行与打卡 `[x]`。前端已内置 `ja/ko → en → zh` 优雅回退，未出库翻译不阻塞工程上线。

---

## 13. Admin 与 Monitor 解耦约束（便于后续拆仓）

`admin` / `monitor` 目前与 `research` 同仓，但面向多站点（`research`、`logoDesign` 等），开发时必须保持相对解耦（完整规则见 `.agents/rules/admin-monitor-decoupling.md`）：

- **目录隔离**：后台域集中在 `app/monitor/**`、`app/admin/**`、`app/api/auth/**`、`app/api/analytics/**`、`app/api/track/**`、`lib/admin-auth.ts`、`lib/analytics/**`、`migrations/**`，使用独立 `layout.tsx`、`monitor.css` 与组件，不复用内容站 UI/主题组件。
- **零反向依赖**：后台域**严禁** import `lib/content.ts`、`lib/books/**`、`lib/themes.ts`、`lib/types.ts`、`lib/ui.ts` 或内容站 `components/**`；展示名称映射放 `lib/analytics/labels.ts`，反馈后台管理走 `/api/analytics/feedback`，`/api/questions` 仅保留内容站读者 `POST`。
- **HTTP 边界通信**：内容站不 import `lib/admin-auth.ts` 或直连后台表，统一通过 `/api/track`、`/api/questions` 等 HTTP 接口交互，且上报地址可配置为独立域名。
- **多站中立与配置隔离**：新表/新接口按 `appId` 通用设计；`middleware.ts` 的 `MONITOR_HOST` 分支与后台 Secrets（`RESEND_API_KEY`、`SESSION_SECRET`、`ADMIN_*` 等）保持独立，不与内容站混用。

---

## 14. MCP 工具协作与上书 / 改书边界

本项目已内置零依赖本地 stdio MCP Server（`scripts/mcp-server.mjs`，启动命令 `npm run mcp`，鉴权依赖环境变量 `RESEARCH_MCP_TOKEN` / `MCP_API_TOKEN`）。**凡是 MCP 已覆盖的线上查询与运营操作，Agent 必须优先直接调用 `research` MCP 工具，不再手工开 `/monitor` 页面或手拼 `curl`。**

### 14.1 明确分工：哪些走 MCP，哪些走代码仓部署

| 操作类型 | 处理方式 | 说明 |
| --- | --- | --- |
| **查线上已发布书目与章节** | **走 MCP**（`search_books`） | 上新书或修订前，先查线上是否已存在对应书/章及四语（`zh`/`en`/`ja`/`ko`）现状 |
| **拉取读者纠错与章节提问** | **走 MCP**（`list_feedback`） | 按 `kind`（`feedback` / `question`）和 `status`（`new` 等）筛选待处理反馈，作为改书/补章输入 |
| **更新反馈/提问处理状态** | **走 MCP**（`update_feedback_status`） | 确认采纳时标 `accepted`，修订上线后标 `shipped`，无效反馈标 `ignored` |
| **查全站流量、热门书与来源** | **走 MCP**（`get_analytics_summary`） | 支持 `research` 与 `logoDesign`，用于上线后效果复盘与选题优先级判断 |
| **查邮件订阅人数与分布** | **走 MCP**（`list_subscribers`） | 查看活跃订阅总数、语种分布及最近订阅列表 |
| **上传新书 / 修改书本与章节内容** | **走代码仓 + 部署** | 书库内容（`lib/books/*.ts`、`lib/content.ts`、`lib/plain-cards.ts`、`lib/glossary.ts`、`BookCover`/`ChapterSketch`）是静态编译进 Cloudflare Workers 的 TypeScript 数据，**目前不支持通过 MCP 直接写入线上**；必须按第 5 / 12 节在仓库内修改、过 `tsc` / QA 校验，再通过 `git push main` 或 `npm run deploy` 上线 |

> **扩展说明**：如未来将书库或草稿存储迁移至 D1 / R2（类似动态 CMS），再在 `scripts/mcp-server.mjs` 中增补 `create_book` / `update_book` 等写工具并同步更新本节。

### 14.2 上书 / 改书 + MCP 标准闭环

1. **动工前（MCP 读）**：调用 `search_books` 核对线上书目现状；若是修订老书，调用 `list_feedback(status="new")` 检查读者是否已提出纠错或追问，一并纳入本次修改。
2. **制作与修改（本地仓）**：按第 5 / 12 节及对应 Skill（`memo-to-web-book` / `quarterly-earnings-flash` / `book-readability-polish`）修改 `content/memos/*.md` 与 `lib/books/*.ts`，跑 `tsc --noEmit` 与页面验收。
3. **上线与回写（部署 + MCP 写）**：部署上线后，调用 `update_feedback_status` 将本次已解决的读者反馈/提问标记为 `shipped`；后续定期用 `get_analytics_summary` 复盘新书/修订章节的阅读与留存数据。

---

*最后同步意图：这是研究站，也是科普站。调研先落 memo，再蒸馏成页面；单家公司财报与深度研报按第 12 节执行，先保口径勾稽与财务排雷，再做高可读的交互式呈现；中英先完工；admin/monitor 严守第 13 节解耦边界；线上查询、反馈流转与数据复盘按第 14 节优先走 `research` MCP。*
