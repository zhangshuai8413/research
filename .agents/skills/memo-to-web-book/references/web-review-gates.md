# 网页版书册交付前强制 Review 门禁

每次完成新书转换或扩展新 layout 后，提交前必须依次通过以下 4 道门禁：

## 1. 数据完整性、双语对齐与算术校验（Node 原生 TS 校验）
使用本机 Node（无需安装额外依赖）运行一键校验，确认所有章节 `released: true`、`source` 非空、`chapterReady(zh/en)` 为 `true`、`sheet` 行列数完全匹配、`bridge` 瀑布桥加总零差额：

```bash
export PATH="/opt/homebrew/bin:/usr/local/bin:$PATH" && node -e '
import("./lib/books/<bookId>.ts").then(async (mod) => {
  const book = Object.values(mod)[0];
  const { chapterReady } = await import("./lib/chapter.ts");
  const issues = [];
  const seenIds = new Set();
  for (const ch of book.chapters) {
    if (seenIds.has(ch.id)) issues.push(`${ch.id}: duplicate chapter id`);
    seenIds.add(ch.id);
    if (!ch.released) issues.push(`${ch.id}: not released`);
    if (!ch.source) issues.push(`${ch.id}: missing source`);
    if (!chapterReady(ch, ch.zh)) issues.push(`${ch.id}: zh not ready`);
    if (!chapterReady(ch, ch.en)) issues.push(`${ch.id}: en not ready`);
    for (const loc of ["zh", "en"]) {
      const c = ch[loc];
      if (!c) continue;
      if (ch.layout === "sheet" && c.sheet) {
        c.sheet.rows.forEach((r, i) => {
          if (r.cells.length !== c.sheet.headers.length)
            issues.push(`${ch.id}.${loc} sheet row[${i}]: cells != headers`);
        });
      }
      if (ch.layout === "matrix" && c.matrix) {
        c.matrix.rows.forEach((r, i) => {
          if (r.cells.length !== c.matrix.headers.length)
            issues.push(`${ch.id}.${loc} matrix row[${i}]: cells != headers`);
        });
      }
      if (ch.layout === "diagram" && c.diagram) {
        if (c.diagram.mode === "architecture" && !c.diagram.groups?.length)
          issues.push(`${ch.id}.${loc}: architecture missing groups`);
        if (c.diagram.mode === "flowchart" && !c.diagram.tracks?.length)
          issues.push(`${ch.id}.${loc}: flowchart missing tracks`);
      }
      if (ch.layout === "bridge" && c.bridge) {
        const s = c.bridge.steps;
        const sum = s.slice(0, -1).reduce((a, x) => a + x.value, 0);
        if (sum !== s[s.length - 1].value)
          issues.push(`${ch.id}.${loc}: bridge sum ${sum} != ${s[s.length - 1].value}`);
      }
      if (ch.layout === "scenarios" && c.scenarios) {
        c.scenarios.cards.forEach((card, i) => {
          if (card.range && (card.range.min >= card.range.max || card.range.max > card.range.scaleMax))
            issues.push(`${ch.id}.${loc} scenario[${i}]: invalid range bounds`);
        });
      }
    }
  }
  console.log(issues.length ? issues : `ALL ${book.chapters.length} CHAPTERS PASS`);
});
'
```

## 2. UI 图标与 SVG 画布边界检查（高频易错点）
- [ ] **目录图标全覆盖**：检查 `components/ChapterSketch.tsx` 中的 `LayoutGlyph` 是否已覆盖所有新增 `ChapterLayout`，杜绝目录页出现空白 `<svg>`。
- [ ] **SVG 零裁切**：检查新书所有 `ChapterSketch` 的 `<rect>`、`<line>`、`<text>` 横向坐标，确保严格落在 `viewBox="0 0 320 88"` 的 `[14, 306]` 安全区内。
- [ ] **前后口径一致**：对比 Markdown 源稿与书册，确认股本基数、市值、信贷额度、持股比例等核心数字无旧版残留。

## 3. 主题安全与移动端适配检查
- [ ] `app/globals.css` 新增样式零硬编码色值（不使用 hex / Tailwind 固定色），全部通过语义 CSS 变量适配默认 / FT / 暗色主题。
- [ ] 金融数字使用 `font-variant-numeric: tabular-nums`。
- [ ] 宽表格外层包裹 `overflow-x: auto`，移动端（`max-width: 640px`）自动隐藏流程图横向连接箭头。

## 4. 编译与类型零报错门禁
```bash
export PATH="/opt/homebrew/bin:/usr/local/bin:$PATH" && npx tsc --noEmit && npm run build
```
必须同时通过 TypeScript 检查、Next.js Lint 与静态/动态路由构建，退出码为 0 后方可交付或 commit。
