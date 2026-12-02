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

本 Skill 沉淀了明账（Clear Ledger）项目将 `content/memos/*.md` 深度研报（由上游 `company-earnings-research` Skill 产出并已通过财务零差额核验）高效、零缺陷转换为中英双语 Next.js 交互书册（`lib/books/<id>.ts`），并按飞书文档风格扩展高信息密度视觉组件的标准流程与避坑门禁。

## Step 1: 模块化拆书与 11 种排版选型

严禁把 Markdown 源稿整篇粘贴上线，也不要直接往 9,000+ 行的 `lib/content.ts` 里硬塞大段文本：
1. **独立书稿文件**：在 `lib/books/<bookId>.ts` 中导出 `export const <bookId>Book: Book = { ... }`，再在 `lib/content.ts` 顶部 `import` 并挂入对应书架（`industry` / `company` / `allocation`）。
2. **中英同步、数字共用**：所有已发布章节必须 `released: true`、带 `source`，且 `zh` 与 `en` 完整对称。
3. **同一本书内排版多样化**（优先用飞书风 `diagram` 与 `sheet` 替代纯文字/平淡表格）：

| 研报内容类型 | 推荐 `layout` | 核心视觉效果 |
| :--- | :--- | :--- |
| 商业飞轮、生态拓扑、资金传导 | `diagram` (`mode: "architecture"`) | 飞书风分组泳道卡片 + 指标徽章 + 底部带箭头关系链路 + Callout |
| 技术路线分叉、工艺/产品多轨演进 | `diagram` (`mode: "flowchart"`) | 双轨/多轨横向步骤流程图（步骤标签 → 箭头推进）+ Callout |
| 同行对标、客户管线、产能地图、13F、压力测试 | `sheet` | 飞书多维表：顶部 KPI 卡片条 + 彩色状态徽章行 + 横向滚动宽表 + Callout |
| 分部营收/营业利润零差额勾稽 | `bridge` | 瀑布拆解桥（基数 / 加项 / 扣减 / 合计，严格零差额） |
| 暴跌复盘、扭亏传导链、整合拆墙 | `flow` | 三段因果流（触发卡点 → 现实传导 → 买方结论 + 核对锚点） |
| 治理复盘、稀释账、核心判断与左右数字反差 | `thesis` | 编号结论卡（`judge` / `contrast` / `anchor` / `so`） |
| 两条路线/存量 vs 增量深度对照 | `compare` | 左右双栏结构化对照 |
| Bull/Base/Bear 估值标尺 + 季度 KPI 仪表盘 | `scenarios` | 锚定现价游标的区间标尺 + 底部编号 KPI 跟踪仪表盘 |
| 3–5 年分阶段远景与终极期权推演 | `horizons` | 近/中/远三层演进卡片 + 解锁前提标签 |
| 单维度增速/占比/时间序列 | `chart` (`bar`/`pie`/`line`) / `timeline` | 柱图、饼图、折线图或纯事件时间轴 |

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

## Step 4: 交付与提交前强制自动化 Review

提交代码前，必须完整执行 [web-review-gates.md](./references/web-review-gates.md) 中的 4 道自动化体检脚本（数据双语对齐与算术校验、`LayoutGlyph` 与 `320×88` SVG 边界检查、`npx tsc --noEmit` 与 `npm run build` 零报错验证）。
