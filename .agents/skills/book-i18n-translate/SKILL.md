---
name: book-i18n-translate
description: "Translates verified Chinese (zh) web books in lib/books/*.ts (and optional lib/plain-cards.ts / lib/glossary.ts entries) into native English (en), Japanese (ja), and Korean (ko) for Clear Ledger (明账). Designed to run in Gemini Task after the Chinese web book passes QA, preserving 100% of numbers, TypeScript schemas, chart/sankey/diagram linkages, and institutional buy-side tone while saving Antigravity token quota."
---

# Clear Ledger Web Book Multi-Language Translation Skill (`zh` → `en` / `ja` / `ko`)

本 Skill 专为 **Gemini Task 多语言批量翻译流水线** 设计：由上游先完成中文版网页书（`lib/books/<slug>.ts` 的 `zh` 内容、布局与 QA 验真），确认中文事实与结构无误后，再交由 Gemini Task 批量补齐 `en`（英文）、`ja`（日文）、`ko`（韩文）三个语言版本，最大化产能并节省 Antigravity 额度。

## 1. 适用范围与触发时机

- **输入前提**：目标书 `lib/books/<slug>.ts` 的 `zh` 字段已定稿且通过核验（`lib/content.ts` 已注册）。
- **可翻译目标**：
  1. **必做**：`lib/books/<slug>.ts` 中的 `frame`（`en`/`ja`/`ko`）、顶层书籍元信息（`en`/`ja`/`ko` 的 `title` / `stance` / `blurb`）以及每一章的 `en` / `ja` / `ko`（`ChapterCopy`）。
  2. **可选（按需）**：`lib/plain-cards.ts` 中对应 `bookId` 的 `ja` / `ko` 30 秒大白话卡片；`lib/glossary.ts` 中的 `ja` / `ko` 术语表。
- **严禁触碰**：`components/`、`app/`、`middleware.ts`、`lib/types.ts`、`lib/content.ts`、已有 `zh` 文本与任何数值字段。

## 2. 铁律：零数值篡改与结构保真（Zero-Mutation Contract）

翻译时必须严格遵守以下红线，违背任一条即视为不合格：

1. **数字与口径 100% 锁死**：
   - 所有金额、百分比、估值倍数、股本数、日期、股票代码（如 `$338.65`、`48.79%`、`37.7x`、`NT$561.91B`、`HK$347.20`、`14.591B`、`2026-12-11`、`NASDAQ: AAPL`）必须与 `zh` 保持完全一致。
   - **禁止自行换算汇率或四舍五入改写**（如不得把 `$478.8B` 擅自改写为日元或韩元金额；若中文原文用“亿/万亿”表述且旁注了 `$B/$T`，`en`/`ja`/`ko` 统一使用精确对应的国际或本地金融惯例且保证数值等值）。
2. **结构与只读键名绝不修改**：
   - 严禁修改 `id`、`shelf`、`updated`、`beginnerPick`、`released`、`layout`、`chart`、`values`、`source`、`tone`、`align`、`column`、`rowKind`、`indent`、`status`、`deltaTone`、`sparkline`、`progress`、`range`（`min`/`max`/`scaleMax`/`baseline`/`unit` 数值不变，仅翻译 `baselineLabel`）。
   - **章节数量与顺序 1:1 严格一致**：每一章都必须完整输出目标语言块，不得删章、合并段落或省略 `footnotes` / `callout` / `gauges` / `appendix`。
3. **图表内部引用联动校验（最易踩坑！）**：
   - **`sankey`**：`nodes[].id`、`links[].from`、`links[].to`、`value`、`column`、`tone` 必须与 `zh` **完全一致**，仅翻译 `label`、`sublabel`、`caption`、`callout`。
   - **`diagram`（`mode: "architecture"`）**：`relations[].from` 和 `relations[].to` 必须与翻译后的 `groups[].nodes[].title` **逐字完全匹配**，否则前端连线会断裂！
   - **`mermaid`**：保留图类型声明（`flowchart LR` 等）与节点 ID（`A`, `B`, `C`...），仅翻译引号 `["..."]` 内的展示标签，注意避免引入未转义的双引号破坏 Mermaid 语法。
   - **`sheet` / `matrix`**：每行 `cells` 数量必须与 `headers.length` 完全一致。
   - **`flow`**：`kickers` 必须保持严格 3 元组 `[string, string, string]`。

## 3. 目标语言金融本地化风格指南（非机翻腔）

| 语言 | 目标风格 | 专业术语与表达规范 |
| :--- | :--- | :--- |
| **`en`（English）** | 机构买方研报 / FT / Stratechery 风格 | 极度凝练，标题与表格单元格控制字数防换行挤压；常用缩写 `YoY`、`QoQ`、`GM`、`OPM`、`FCF`、`SBC`、`CapEx`、`SOTP`、`EV/EBITDA`、`P/E`、`B/M/T` 规范统一。 |
| **`ja`（日本語）** | 日本語金融メディア（日経 / 証券アナリストレポート）調 | 使用自然专业的日语财经术语：**売上高**（营收）、**売上総利益率 / 粗利率**（毛利率）、**営業利益 / 営業利益率**（营业利润/OPM）、**純利益**（净利润）、**フリーキャッシュフロー（FCF）**、**設備投資（CapEx）**、**自社株買い**（回购）、**希薄化後EPS**（稀释EPS）、**バリュエーション**（估值）、**カタリスト**（催化剂）、**安全域**（安全边际）。保留 `EPS`、`P/E`、`FCF`、`SOTP`、`YoY`、`AI` 等通用缩写，不用生硬直译；表头与卡片标签力求简短（如「現値」「目標株価」「強気 / 基本 / 弱気」）。 |
| **`ko`（한국어）** | 한국 증권사 리서치 리포트 톤 | 使用自然地道的韩语机构投研术语：**매출액**（营收）、**매출총이익률（GPM）**（毛利率）、**영업이익 / 영업이익률（OPM）**（营业利润/OPM）、**순이익**（净利润）、**잉여현금흐름（FCF）**、**설비투자（CapEx）**、**자사주 매입·소각**（注销回购）、**희석 EPS**（稀释EPS）、**밸류에이션**（估值）、**촉매（카탈리스트）**（催化剂）、**안전마진**（安全边际）、**강세 / 기본 / 약세**（Bull / Base / Bear）。保留 `EPS`、`P/E`、`FCF`、`SOTP`、`YoY`、`AI` 等通用缩写；正文用简洁的 리포트체/서술체（如「~한다」「~이다」或名词收尾），避免冗长敬语撑破卡片宽度。 |

## 4. 执行步骤（Standard Operating Procedure）

1. **读取待出库队列与源文件**：
   - 先读 `RESEARCH_PLAN.md` 的「五、多语言待出库队列（i18n Outbox）」，确认用户指定的书籍（或按队列顺序选取已放行 / 待出库的书）及缺失语言（`en` / `ja` / `ko`）；
   - 完整读取目标 `lib/books/<slug>.ts`（以及 `lib/types.ts` 中 `Book` / `ChapterCopy` 定义作为校验参照）。
2. **确认需补齐的语言**：
   - 若用户指定语言（如仅补 `ja` 和 `ko`，或 `en`/`ja`/`ko` 全补），按指定语言执行；
   - 若书中已存在高质量 `en`，保留已有 `en`，专注补齐缺失的 `ja` 和 `ko`（不重复消耗 token）。
3. **逐块翻译并写入 `lib/books/<slug>.ts`**：
   - 顺序补齐：`frame.ja` / `frame.ko` → 顶层 `ja` / `ko`（`title`, `stance`, `blurb`） → 每一章的 `ja` / `ko`（`ChapterCopy`）。
   - 字符串一律使用合法 TypeScript 语法：双引号字符串内若含英文双引号必须转义为 `\"`，或改用日语「」/韩语 ‘ ’ / 中文“”。
4. **交付前自检清单（必过）**：
   - [ ] TypeScript 语法检查：括号/引号闭合、无尾随语法错误、字段名与 `lib/types.ts` 完全匹配；
   - [ ] 数值抽检：随机核对 `verdict`、`sankey`、`sheet`、`scenarios` 中的至少 10 个核心数字，与 `zh` 100% 一致；
   - [ ] 引用联动检查：`sankey.links` 的 `from/to` 全在 `nodes[].id` 中；`diagram.relations` 的 `from/to` 与对应语言的 `nodes[].title` 精确一致；
   - [ ] 表格列数检查：`sheet.rows[].cells.length === sheet.headers.length`，`matrix.rows[].cells.length === matrix.headers.length`；
   - [ ] 简洁度检查：卡片 `badge`、`metric`、`tag`、`headers` 简短不撑破移动端宽度。
5. **出库打卡（更新 `RESEARCH_PLAN.md`）**：
   - 翻译完成并通过自检后，在 `RESEARCH_PLAN.md`「五、多语言待出库队列」中将对应书籍已补齐的语言列从 `[ ]` 勾选为 `[x]`，并在备注栏记录出库日期（如 `2026-12-15 Gemini Task 完成 ja/ko 出库`）。

## 5. 推荐给用户的双端高效用法（省额度工作流）

1. **生产新书**：先让 **Antigravity** 只生成中文版 `zh` 的 `lib/books/<slug>.ts` + SVG 封面/草图 + 校验上线（省去大量多语言输出 token）；
2. **批量多语言**：中文版确认无误后，将 `lib/books/<slug>.ts` 交给 **Gemini Task** 并调用本 Skill（例如：`使用 book-i18n-translate 为 lib/books/apple.ts 补齐 ja 和 ko 翻译`），一次完成英/日/韩三语补全；
3. **安全兜底**：前端已内置优雅回退链（`ja / ko → en → zh`），未翻译完的书在日/韩语视图下依然可正常浏览，不阻塞上线。
