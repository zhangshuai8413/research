---
name: book-readability-polish
description: "Logs and executes batch readability, plain-language, unit localization (replacing M/B/T/bps/YoY/QoQ with 百万/亿/万亿/个百分点/同比/环比 in zh), jargon cleanup, glossary expansion (lib/glossary.ts), and 3-layer progressive disclosure (deepDives) upgrades across Clear Ledger (明账) web books (lib/books/*.ts). Uses a dual-agent workflow: Antigravity scans/designs one reference sample and logs TODO batches into RESEARCH_PLAN.md Section 6, and Gemini Task executes batch edits safely to save Antigravity token quota."
---

# Clear Ledger 大众可读性改造与 Gemini Task 批量执行 Skill (`book-readability-polish`)

本 Skill 专为 **“Antigravity 建样板记 TODO + Gemini Task 批量改稿省额度”** 的双端协作流设计，核心服务于明账（Clear Ledger）的最高第一性原理：**让财报好解读，让从 X 引流来的普通人一眼看懂。**

---

## 1. 适用场景与双端分工

| 角色 | 什么时候触发 | 负责做什么 |
| :--- | :--- | :--- |
| **Antigravity（登记 & 样板）** | 用户在日常阅读或复盘中发现某类通用体验/文案问题（如“英文 `M/B` 普通人看不懂”“专业词缺下划线解释”“某类章节太长需要折叠深挖”） | 1. 在 1 本代表书（如 `nvda.ts`）做好交互/文案样板并验证通过；<br>2. 跑脚本全库扫描 `lib/books/*.ts`，按严重度分 `P0 / P1 / P2` 记入 `RESEARCH_PLAN.md` **第六节 TODO 队列**；<br>3. 同步更新 `agent.md` 铁律与本 Skill 清单。 |
| **Gemini Task（批量执行）** | 用户下达批量改稿指令（如“按 `RESEARCH_PLAN.md` 第六节改造 P0 批次”） | 读取队列与样板，逐本完成中文单位化、去黑话、加 `deepDives`、补 `lib/glossary.ts`，校验 `npx tsc --noEmit` 并在队列打勾 `[x]`。 |

---

## 2. 四件套改造标准（Zero-Mutation + Plain-Language Contract）

**严禁触碰**：`components/`、`app/`、`middleware.ts`、`lib/types.ts`、`lib/content.ts`、任何已有 `en`/`ja`/`ko` 文案，以及图表原始数值字段（`values`、`value`、`min`/`max`/`scaleMax`/`baseline`）。

每改造一本 `lib/books/<slug>.ts` 的中文版（`zh`），必须完成以下 4 项：

1. **中文单位全面替换（严禁算错数量级！）**：
   - 将中文区（`zh`）里的英文财经单位与缩写统一翻成普通人 0.1 秒看懂的中文：
     - `$xxB` → **`$xxx 亿`** 或 **`$x.xx 万亿`**（例：`$118.0B` → `$1,180 亿`、`$6.3B` → `$63 亿`、`$109.75B` → `$1,097.5 亿`）；
     - `$xxM` → **`$xx 百万`** 或 **`$x.x 亿`**（例：`$2,090M` → `$20.9 亿`、`$581M` → `$5.81 亿`）；
     - `bps` → **`个百分点`**（例：`+150 bps` → `+1.5 个百分点`、`>1,200 bps` → `超 12 个百分点`）；
     - `YoY` / `QoQ` / `pct` → **`同比`** / **`环比`** / **`个百分点`**。
   - **红线**：必须精确等值换算，**绝对不允许把百万算成亿或把十亿算成亿**！英文版 `en` 保持原样不改。
2. **清除内部黑话与模板标签**：
   - 删除正文与标题中的 `透镜 1–12`、`北极星门禁`、`0.00 差额精确轧平`、`Variant Perception`、`A/B 混合型核心基石` 等内部自嗨词；
   - 把晦涩金融/行业术语翻成大白话，或确保其已在 `lib/glossary.ts` 收录。
3. **补齐三层渐进式交互（`deepDives`）**：
   - 参照 `lib/books/nvda.ts` 第 1 章（`verdict`）的 `deepDives` 样板，为全书 **2–4 个最核心/最复杂的章节** 补上 `deepDives`：
     - **第 1 层（`prompt` + `tag`）**：写成读者心里正在问的大白话钩子问题（不要写冷冰冰的“查看详情”）；
     - **第 2 层（`summary` + `points`）**：3–4 条短小精悍的大白话拆解 + 关键数字；
     - **第 3 层（`more`）**：放专业对比表、原始附注、压力测试明细（前端自动用 `<dialog>` 底部抽屉渲染）。
   - 同时把外层过于冗长的解释性段落精简，做到“外层清爽、内层硬核”。
4. **补齐高频专业词典（`lib/glossary.ts`）**：
   - 检查本书 `zh` 中反复出现但 `lib/glossary.ts` 尚未收录的专业缩写/行业词（如芯片代号、医药管线词、财务指标），补充简明大白话词条（先检查避免重复 key），让前端自动带虚线下划线并支持点击弹解释。

---

## 3. 执行步骤（Standard Operating Procedure）

### 场景 A：Antigravity 登记新 TODO（遇到新改稿需求时）
1. 在 `lib/books/` 中选 1 本代表书完成修改并验证渲染无误；
2. 用脚本扫描全部 `lib/books/*.ts`，统计每本书待改项数量，按 `P0 / P1 / P2` 优先级更新至 `RESEARCH_PLAN.md` **第六节**；
3. 向用户提供一段可直接发给 Gemini Task 的简短执行指令。

### 场景 B：Gemini Task 批量执行 TODO
1. 读取 `agent.md` 第 0 节、`RESEARCH_PLAN.md` 第六节，以及 `lib/books/nvda.ts` 第 1 章作为标准样板；
2. 逐本读取并改造目标 `lib/books/<slug>.ts`（只改 `zh` 及按需补充 `lib/glossary.ts`）；
3. **每改完 1 本必跑自检**：
   - [ ] 运行 `npx tsc --noEmit` 零报错；
   - [ ] 抽检 10 处换算后的中文金额（如 `$118B` → `$1,180 亿`），确认 100% 等值无数量级错误；
   - [ ] 确认 `sankey.links`、`diagram.relations`、`sheet.rows[].cells.length` 未被破坏；
4. 在 `RESEARCH_PLAN.md` 第六节对应行将 `[ ]` 改为 `[x]` 并注明完成日期。
