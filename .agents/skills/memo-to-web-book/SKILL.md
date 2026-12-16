---
name: memo-to-web-book
description: >-
  Converts Markdown research memos (content/memos/*.md) into modular bilingual (zh + en)
  Next.js books for Clear Ledger (明账), leveraging Feishu-style rich layouts (diagram
  architecture/flowcharts, KPI-badged multi-dimensional sheets, bridges, causal flows,
  scenario rulers, horizons), custom SVG covers/sketches, and automated pre-commit QA gates.
  Use whenever the user asks to turn a research memo into web pages, add a new book to the
  site, extend chapter layouts, or review web book conversions.
---

# Memo-to-Web Book Conversion & Layout Extension Workflow

> **最高第一性原理（让财报好解读）**：本网站的唯一目的是**让财报好解读，让从 X 引流来的普通人一眼看懂**。拆书时必须死守：**短文案、重图表、说人话**——用主视觉图表讲清“有几块业务、各自增长如何、关键驱动和风险是什么”，严禁堆砌长段落、内部黑话（如 `透镜 X`、`零差额精确轧平`）和未翻译的英文缩写，复杂会计明细全部折叠进 `appendix`。

本 Skill 沉淀了明账（Clear Ledger）项目将 `content/memos/*.md` 深度研报（由上游 `company-earnings-research` Skill 产出并已通过财务零差额核验）高效、零缺陷转换为中英双语 Next.js 交互书册（`lib/books/<id>.ts`），并按飞书文档风格扩展高信息密度视觉组件的标准流程与避坑门禁。

## Step 1: 模块化拆书与 13 种排版选型

严禁把 Markdown 源稿整篇粘贴上线，也不要直接往 9,000+ 行的 `lib/content.ts` 里硬塞大段文本：
1. **独立书稿文件**：在 `lib/books/<bookId>.ts` 中导出 `export const <bookId>Book: Book = { ... }`，再在 `lib/content.ts` 顶部 `import` 并挂入对应书架（`industry` / `company` / `allocation`）。
2. **中文优先模式（省额度推荐）或双语模式**：
   - 所有已发布章节必须 `released: true`、带 `source`；
   - **默认省额度模式（中文优先）**：新书可先完整产出高质量 `zh` 版本（`en`/`ja`/`ko` 留空，前端已内置 `ja/ko → en → zh` 优雅回退，不影响上站与线上试读），待用户线上试读满意后，再由 Gemini Task 通过 `book-i18n-translate` 批量补齐 `en`/`ja`/`ko`；
   - 若用户明确要求同步双语，再同时产出 `zh` 与 `en`。
3. **同一本书内排版多样化**（优先用 `mermaid`、`diagram`、`sheet`、`sankey` 与组合图替代纯文字/平淡表格；**凡涉及多分支因果传导、价值链路由、商业飞轮闭环、双轨技术/产能分叉、状态流转或时序交互的章节，优先使用 `mermaid`**）：

| 研报内容类型 | 推荐 `layout` | 核心视觉效果 |
| :--- | :--- | :--- |
| **周期闭环、资金/交易时序、极简决策分叉（≤6 节点）** | **`mermaid`**（或任意 layout 叠加 `copy.mermaid`） | 默认手绘书卷风（`handDrawn`，支持切换经典风、缩放、全屏、5 套主题联动）；**减法铁律**：只用于 `stateDiagram-v2`（周期闭环）、`sequenceDiagram`（资金/渠道流转）与 ≤6 节点的极简决策树 `flowchart LR`（每节点 ≤10 字）；高密度 4 层多指标架构请继续用飞书 `diagram` 卡片 |
| 商业飞轮/生态卡片矩阵（偏静态分组指标卡） | `diagram` (`mode: "architecture"`) | 飞书风分组泳道卡片 + 指标徽章 + 底部带箭头关系链路 + Callout |
| 技术路线分叉、工艺/产品多轨演进 | `diagram` (`mode: "flowchart"`) | 双轨/多轨横向步骤流程图（步骤标签 → 箭头推进）+ Callout |
| 利润表全景拆解（营收→成本→费用→净利） | `sankey` | 财报桑基流向图（多阶段比例流带 + 利润/成本语义色 + Callout） |
| 营收/CapEx 规模 + 毛利率/增速趋势 | `chart` (`chart: "combo"`) | 双轴柱线组合图（左轴柱体 + 右轴折线 + 底部汇总网格） |
| 多季度/多年度分部结构演变 | `chart` (`chart: "stacked"`) | 堆叠柱状图（支持原始值或 100% 占比） |
| 同行增速/ROE vs 估值对标 | `chart` (`chart: "scatter"`) | 二维估值象限散点图（均值十字准星 + 气泡权重 + 标的高亮） |
| 同行对标、层级财报、Beat/Miss、敏感性热力矩阵 | `sheet` | 飞书多维表：顶部 KPI 条 + 层级缩进/小计合计 + 单元格热力着色/Delta 徽章/迷你 Sparkline + Callout |
| 分部营收/营业利润零差额勾稽、亏损扭亏桥 | `bridge` | 瀑布拆解桥（支持正负跨零轴动态基准线，严格零差额） |
| 暴跌复盘、扭亏传导链、整合拆墙 | `flow` | 三段因果流（触发卡点 → 现实传导 → 买方结论 + 核对锚点） |
| 治理复盘、稀释账、核心判断与左右数字反差 | `thesis` | 编号结论卡（`judge` / `contrast` / `anchor` / `so`） |
| 两条路线/存量 vs 增量深度对照 | `compare` | 左右双栏结构化对照 |
| Bull/Base/Bear 估值标尺 + 季度 KPI 仪表盘 | `scenarios` | 锚定现价游标的区间标尺 + 底部编号 KPI 跟踪仪表盘 |
| 3–5 年分阶段远景与终极期权推演 | `horizons` | 近/中/远三层演进卡片 + 解锁前提标签 |
| 单维度增速/占比/时间序列 | `chart` (`bar`/`pie`/`line`) / `timeline` | 柱图、饼图、折线图或纯事件时间轴 |

> 任意章节均可在 `ChapterCopy` 选配 `appendix`（可折叠 `<details>` 抽屉），用于收纳 GAAP→Non-GAAP 口径调节明细或原始附表。

### 大众可读与“说人话”铁律（面向普通读者，严禁只写给专业分析师）
网页版《明账》是写给普通投资者的，**严禁把买方内部黑话和裸英文直接端上网页**：
1. **禁止裸英文专有名词**：药品名、芯片代号、业务线名、财务/临床缩写（如 `Mounjaro`、`IPR&D`、`OPM`、`WACC`、`SOTP`、`NDA`、`HBM` 等）在中文版标题、图表坐标轴和正文首次出现时，**必须带中文含义或大白话解释**（例如 `Mounjaro（穆峰达·降糖）`、`外购在研新药支出 (IPR&D)`），让不认识英文的读者一眼看懂它是什么、干嘛的。
2. **先讲人话结论，专业推导收进折叠区**：`frame`、`blurb`、章节 `title`/`stance`/`summary` 优先用普通人能听懂的话讲清「靠什么赚钱、为什么利润高/低、现在贵不贵、风险在哪」；复杂会计调节与模型细节收纳进 `appendix` 抽屉。
3. **强制配套 `plain-cards.ts` 与 `glossary.ts`**：每本新书上线必须同步在 `lib/plain-cards.ts` 新增通俗导读卡（`oneLiner`/`what`/`money`/`watch`/`risk`），并把本书高频行业术语补入 `lib/glossary.ts`，确保悬浮词典能自动解释。

## Step 2: 视觉配套（封面与章节示意图）

1. **书封 SVG**（`components/BookCover.tsx`）：为新书新增 `if (id === "<bookId>")` 专属几何矢量图标，仅使用 `green`、`copper`、`ink`、`paper`、`line` 主题变量。
2. **章节数据示意图**（`components/ChapterSketch.tsx`）：
   - 必须把本章最核心的数字直接画进图里（禁止空白占位图）；
   - **严格遵守 `Frame` 画布边界 `viewBox="0 0 320 88"`**：所有元素横向坐标必须落在 `x ∈ [14, 306]` 安全区内，防止卡片右侧裁切。

## Step 3: 扩展新 Layout 的 7 处同步清单（零漏改铁律）

当现有 11 种 layout 不足、需要新增排版形态时，必须按顺序同步以下 7 处（缺一不可）：
1. `lib/types.ts`：向 `ChapterLayout` 并入新类型，并在 `ChapterCopy` 添加对应强类型数据结构；
2. `lib/chapter.ts`：在 `chapterReady()` 中补齐新 layout 的就绪校验逻辑；
3. `lib/ui.ts`：在 `zh.layouts` 与 `en.layouts` 同步补齐显示标签（受 `satisfies Record<ChapterLayout, string>` 强约束）；
4. `components/ChapterBody.tsx`：实现渲染组件（正文文本统一包 `<GlossaryText />`）；
5. `components/ChapterSketch.tsx`：在 **`LayoutGlyph`** 中补充 `20×20` 目录/面包屑微型图标（防止目录页出现空白 `<svg>`）；
6. `app/globals.css`：全部样式 **100% 使用语义 CSS 变量**（`--paper`、`--surface`、`--ink`、`--accent`、`--copper`、`--warn`、`--line` 等），严禁硬编码明暗色值；数字加 `font-variant-numeric: tabular-nums`；宽表加 `overflow-x: auto`，移动端隐藏横向连接箭头防换行错位；
7. `agent.md`：更新第 4 节 layout 表与第 6 节书架映射表。

## Step 4: 交付与提交前强制自动化 Review + 登记多语言待出库队列

1. 提交代码前，必须完整执行 [web-review-gates.md](./references/web-review-gates.md) 中的 4 道自动化体检脚本（数据对齐与算术校验、`LayoutGlyph` 与 `320×88` SVG 边界检查、`npx tsc --noEmit` 与 `npm run build` 零报错验证），并在 `lib/analytics/labels.ts` 补齐书名映射。
2. **自动登记待出库队列**：凡新上站或大幅改版的书籍，只要 `en`、`ja`、`ko` 任一语言尚未补齐，**必须在 `RESEARCH_PLAN.md` 的「五、多语言待出库队列（i18n Outbox）」中登记一行**（标明已完成的语言 `[x]` 与待翻译语言 `[ ]`），方便用户次日线上验收后直接交由 Gemini Task 批量翻译出库。
