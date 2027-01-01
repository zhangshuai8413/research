"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { Chart, Sparkline } from "@/components/Chart";
import { DeepDiveSection } from "@/components/DeepDiveSection";
import { GlossaryText } from "@/components/GlossaryText";
import { MermaidDiagramClient } from "@/components/MermaidDiagramClient";
import { ZoomableBlock } from "@/components/ZoomableBlock";
import { trackEvent } from "@/lib/analytics/client";

const SankeyDrilldown = dynamic(
  () => import("@/components/SankeyDrilldown").then((m) => m.SankeyDrilldown),
  { ssr: false }
);
import { chartOf, layoutOf } from "@/lib/chapter";
import type {
  Chapter,
  ChapterAppendix,
  ChapterCopy,
  ChapterFootnote,
  ChapterFormula,
  Locale,
  SheetCellValue,
} from "@/lib/types";

function FormulaBlock({
  formula,
  locale,
}: {
  formula: ChapterFormula;
  locale: Locale;
}) {
  return (
    <aside className="chapter-formula" aria-label={formula.title ?? "Formula"}>
      {formula.title ? <div className="chapter-formula-title">{formula.title}</div> : null}
      <div className="chapter-formula-expr">{formula.expression}</div>
      {formula.variables?.length ? (
        <dl className="chapter-formula-vars">
          {formula.variables.map((v) => (
            <div key={v.symbol} className="chapter-formula-var">
              <dt>{v.symbol}</dt>
              <dd>
                <GlossaryText text={v.meaning} locale={locale} />
                {v.value ? <strong className="chapter-formula-val">{v.value}</strong> : null}
              </dd>
            </div>
          ))}
        </dl>
      ) : null}
      {formula.note ? (
        <p className="chapter-formula-note">
          <GlossaryText text={formula.note} locale={locale} />
        </p>
      ) : null}
    </aside>
  );
}

const CHAPTER_UI: Record<
  Locale,
  {
    footnotesAria: string;
    dimension: string;
    bridgeBase: string;
    bridgeAdd: string;
    bridgeSub: string;
    bridgeTotal: string;
    flowWarnKickers: [string, string, string];
    flowDefaultKickers: [string, string, string];
    flowAnchor: string;
    scenarioPremise: string;
    horizonUnlock: string;
    diagramRelationsTitle: string;
    sheetFirstCol: string;
    sortableDesc: string;
    sortedStatus: (col: string, dir: "ascending" | "descending", count: number) => string;
  }
> = {
  zh: {
    footnotesAria: "口径与脚注",
    dimension: "维度",
    bridgeBase: "主业起点",
    bridgeAdd: "非经营增益",
    bridgeSub: "扣减项",
    bridgeTotal: "合计口径",
    flowWarnKickers: ["治理约束", "现实摩擦", "股东影响"],
    flowDefaultKickers: ["现状卡点", "合并拆墙", "提速结果"],
    flowAnchor: "核对锚点",
    scenarioPremise: "前提：",
    horizonUnlock: "解锁前提",
    diagramRelationsTitle: "核心传导与关系链路",
    sheetFirstCol: "项目 / 实体",
    sortableDesc: "点击可按该列排序",
    sortedStatus: (col, dir, count) =>
      `已按「${col}」${dir === "ascending" ? "升序" : "降序"}排列，共 ${count} 行`,
  },
  en: {
    footnotesAria: "Footnotes",
    dimension: "Dimension",
    bridgeBase: "Core base",
    bridgeAdd: "Non-op add",
    bridgeSub: "Deduction",
    bridgeTotal: "Total",
    flowWarnKickers: ["Governance limit", "Friction", "Investor impact"],
    flowDefaultKickers: ["Bottleneck", "Post-merger shift", "Acceleration"],
    flowAnchor: "Anchor",
    scenarioPremise: "Premise: ",
    horizonUnlock: "Unlock gate",
    diagramRelationsTitle: "Key flows & relationships",
    sheetFirstCol: "Item / Entity",
    sortableDesc: "Sortable column",
    sortedStatus: (col, dir, count) => `Sorted by ${col}, ${dir}, ${count} rows`,
  },
  ja: {
    footnotesAria: "注記・定義",
    dimension: "項目",
    bridgeBase: "本業ベース",
    bridgeAdd: "営業外・加算",
    bridgeSub: "控除項目",
    bridgeTotal: "合計",
    flowWarnKickers: ["ガバナンス制約", "現実の摩擦", "株主への影響"],
    flowDefaultKickers: ["現状のボトルネック", "構造転換", "加速結果"],
    flowAnchor: "検証指標",
    scenarioPremise: "前提：",
    horizonUnlock: "達成条件",
    diagramRelationsTitle: "主要な因果・連動関係",
    sheetFirstCol: "項目 / 対象",
    sortableDesc: "クリックで並び替え",
    sortedStatus: (col, dir, count) =>
      `${col} で${dir === "ascending" ? "昇順" : "降順"}に並び替えました（${count}行）`,
  },
  ko: {
    footnotesAria: "기준 및 각주",
    dimension: "구분",
    bridgeBase: "본업 기준",
    bridgeAdd: "영업외 가산",
    bridgeSub: "차감 항목",
    bridgeTotal: "합계 기준",
    flowWarnKickers: ["거버넌스 제약", "현실적 마찰", "주주 영향"],
    flowDefaultKickers: ["현재 병목", "구조 전환", "가속 결과"],
    flowAnchor: "검증 지표",
    scenarioPremise: "전제: ",
    horizonUnlock: "달성 조건",
    diagramRelationsTitle: "핵심 전이 및 관계 흐름",
    sheetFirstCol: "항목 / 대상",
    sortableDesc: "클릭하여 정렬",
    sortedStatus: (col, dir, count) =>
      `${col} 기준 ${dir === "ascending" ? "오름차순" : "내림차순"} 정렬 (${count}행)`,
  },
};

function sheetCellRawText(cell: SheetCellValue | undefined): string {
  if (!cell) return "";
  return typeof cell === "string" ? cell : cell.text;
}

/** Extract a comparable numeric value from formatted financial text (e.g. "$1,158亿", "-45.4%", "23.1x"). */
function parseFinancialNumber(raw: string): number | null {
  const clean = raw.replace(/,/g, "").replace(/−/g, "-").trim();
  const m = clean.match(/([+-]?\d+(?:\.\d+)?)\s*(万亿|亿|百万|万|千|T|B|M|K|%|x|倍)?/i);
  if (!m) return null;
  const num = Number(m[1]);
  if (!Number.isFinite(num)) return null;
  const unit = (m[2] ?? "").toLowerCase();
  if (unit === "万亿" || unit === "t") return num * 1e12;
  if (unit === "b") return num * 1e9;
  if (unit === "亿") return num * 1e8;
  if (unit === "百万" || unit === "m") return num * 1e6;
  if (unit === "万") return num * 1e4;
  if (unit === "千" || unit === "k") return num * 1e3;
  return num;
}

function compareCellValues(
  aText: string,
  bText: string,
  isNumericCol: boolean,
  collator: Intl.Collator,
): number {
  if (isNumericCol) {
    const aNum = parseFinancialNumber(aText);
    const bNum = parseFinancialNumber(bText);
    if (aNum !== null && bNum !== null && aNum !== bNum) return aNum - bNum;
    if (aNum !== null && bNum === null) return -1;
    if (aNum === null && bNum !== null) return 1;
  }
  return collator.compare(aText, bText);
}

function SortableMatrixTable({
  headers,
  rows,
  title,
  locale,
}: {
  headers: string[];
  rows: Array<{ label: string; cells: string[] }>;
  title: string;
  locale: Locale;
}) {
  const ui = CHAPTER_UI[locale];
  const [sortState, setSortState] = useState<{
    colIndex: number;
    dir: "ascending" | "descending";
  } | null>(null);
  const [statusMsg, setStatusMsg] = useState("");
  const canSort = rows.length >= 2;

  const collator = useMemo(
    () => new Intl.Collator(locale, { numeric: true, sensitivity: "base" }),
    [locale],
  );

  const displayRows = useMemo(() => {
    if (!sortState) return rows;
    const { colIndex, dir } = sortState;
    const factor = dir === "ascending" ? 1 : -1;
    const getVal = (row: { label: string; cells: string[] }) =>
      colIndex === 0 ? row.label : (row.cells[colIndex - 1] ?? "");
    const numericCount = rows.filter((r) => parseFinancialNumber(getVal(r)) !== null).length;
    const isNumericCol = colIndex > 0 && numericCount >= Math.ceil(rows.length * 0.5);
    return [...rows].sort(
      (a, b) => factor * compareCellValues(getVal(a), getVal(b), isNumericCol, collator),
    );
  }, [collator, rows, sortState]);

  function toggleSort(colIndex: number, colName: string) {
    const nextDir: "ascending" | "descending" =
      sortState && sortState.colIndex === colIndex && sortState.dir === "ascending"
        ? "descending"
        : "ascending";
    setSortState({ colIndex, dir: nextDir });
    setStatusMsg(ui.sortedStatus(colName, nextDir, rows.length));
    trackEvent("table_sort", { kind: "matrix", column: colName.slice(0, 32), dir: nextDir, locale });
  }

  return (
    <>
      <span className="sr-only" role="status">
        {statusMsg}
      </span>
      <table className="matrix">
        <caption className="sr-only">{title}</caption>
        <thead>
          <tr>
            <th
              scope="col"
              aria-sort={sortState?.colIndex === 0 ? sortState.dir : undefined}
            >
              {canSort ? (
                <button
                  type="button"
                  className="table-sort-btn"
                  aria-description={ui.sortableDesc}
                  onClick={() => toggleSort(0, ui.dimension)}
                >
                  <span>{ui.dimension}</span>
                  <span className="table-sort-icon" aria-hidden="true" />
                </button>
              ) : (
                ui.dimension
              )}
            </th>
            {headers.map((header, idx) => {
              const colIndex = idx + 1;
              return (
                <th
                  key={`${header}-${idx}`}
                  scope="col"
                  aria-sort={sortState?.colIndex === colIndex ? sortState.dir : undefined}
                >
                  {canSort ? (
                    <button
                      type="button"
                      className="table-sort-btn"
                      aria-description={ui.sortableDesc}
                      onClick={() => toggleSort(colIndex, header)}
                    >
                      <span>{header}</span>
                      <span className="table-sort-icon" aria-hidden="true" />
                    </button>
                  ) : (
                    header
                  )}
                </th>
              );
            })}
          </tr>
        </thead>
        <tbody>
          {displayRows.map((row) => (
            <tr key={row.label}>
              <th scope="row">{row.label}</th>
              {row.cells.map((cell, index) => (
                <td key={`${row.label}-${index}`}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}

function SortableSheetTable({
  headers,
  rows,
  title,
  locale,
}: {
  headers: string[];
  rows: NonNullable<ChapterCopy["sheet"]>["rows"];
  title: string;
  locale: Locale;
}) {
  const ui = CHAPTER_UI[locale];
  const [sortState, setSortState] = useState<{
    colIndex: number;
    dir: "ascending" | "descending";
  } | null>(null);
  const [statusMsg, setStatusMsg] = useState("");

  // Only allow sorting flat peer/comparison sheets (never scramble hierarchical P&L subtotals)
  const isHierarchical = useMemo(
    () =>
      rows.some(
        (r) =>
          (r.rowKind && r.rowKind !== "normal") ||
          (typeof r.indent === "number" && r.indent > 0),
      ),
    [rows],
  );
  const canSort = rows.length >= 2 && !isHierarchical;

  const collator = useMemo(
    () => new Intl.Collator(locale, { numeric: true, sensitivity: "base" }),
    [locale],
  );

  const displayRows = useMemo(() => {
    if (!canSort || !sortState) return rows;
    const { colIndex, dir } = sortState;
    const factor = dir === "ascending" ? 1 : -1;
    const getVal = (row: (typeof rows)[number]) =>
      colIndex === 0 ? row.label : sheetCellRawText(row.cells[colIndex - 1]);
    const numericCount = rows.filter((r) => parseFinancialNumber(getVal(r)) !== null).length;
    const isNumericCol = colIndex > 0 && numericCount >= Math.ceil(rows.length * 0.5);
    return [...rows].sort(
      (a, b) => factor * compareCellValues(getVal(a), getVal(b), isNumericCol, collator),
    );
  }, [canSort, collator, rows, sortState]);

  function toggleSort(colIndex: number, colName: string) {
    const nextDir: "ascending" | "descending" =
      sortState && sortState.colIndex === colIndex && sortState.dir === "ascending"
        ? "descending"
        : "ascending";
    setSortState({ colIndex, dir: nextDir });
    setStatusMsg(ui.sortedStatus(colName, nextDir, rows.length));
    trackEvent("table_sort", { kind: "sheet", column: colName.slice(0, 32), dir: nextDir, locale });
  }

  return (
    <>
      {canSort ? (
        <span className="sr-only" role="status">
          {statusMsg}
        </span>
      ) : null}
      <table className="sheet-table">
        <caption className="sr-only">{title}</caption>
        <thead>
          <tr>
            <th
              scope="col"
              aria-sort={canSort && sortState?.colIndex === 0 ? sortState.dir : undefined}
            >
              {canSort ? (
                <button
                  type="button"
                  className="table-sort-btn"
                  aria-description={ui.sortableDesc}
                  onClick={() => toggleSort(0, ui.sheetFirstCol)}
                >
                  <span>{ui.sheetFirstCol}</span>
                  <span className="table-sort-icon" aria-hidden="true" />
                </button>
              ) : (
                ui.sheetFirstCol
              )}
            </th>
            {headers.map((header, idx) => {
              const colIndex = idx + 1;
              return (
                <th
                  key={`${header}-${idx}`}
                  scope="col"
                  aria-sort={canSort && sortState?.colIndex === colIndex ? sortState.dir : undefined}
                >
                  {canSort ? (
                    <button
                      type="button"
                      className="table-sort-btn"
                      aria-description={ui.sortableDesc}
                      onClick={() => toggleSort(colIndex, header)}
                    >
                      <span>{header}</span>
                      <span className="table-sort-icon" aria-hidden="true" />
                    </button>
                  ) : (
                    header
                  )}
                </th>
              );
            })}
          </tr>
        </thead>
        <tbody>
          {displayRows.map((row) => {
            const rowClasses = [
              row.rowKind && row.rowKind !== "normal" ? `is-${row.rowKind}` : "",
              row.indent ? `is-indent-${row.indent}` : "",
            ]
              .filter(Boolean)
              .join(" ");
            return (
              <tr key={`${row.label}-${row.sublabel ?? ""}`} className={rowClasses || undefined}>
                <th scope="row" className="sheet-row-head">
                  <div className="sheet-row-title">
                    <span>{row.label}</span>
                    {row.badge ? (
                      <span className={`sheet-pill is-${row.tone ?? "neutral"}`}>{row.badge}</span>
                    ) : null}
                  </div>
                  {row.sublabel ? <div className="sheet-row-sub">{row.sublabel}</div> : null}
                </th>
                {row.cells.map((cell, index) => {
                  const cellTone = typeof cell === "string" ? undefined : cell.tone;
                  return (
                    <td
                      key={`${row.label}-${index}`}
                      className={cellTone ? `sheet-cell is-tone-${cellTone}` : undefined}
                    >
                      {renderSheetCell(cell, locale)}
                    </td>
                  );
                })}
              </tr>
            );
          })}
        </tbody>
      </table>
    </>
  );
}

function FootnotesBlock({
  footnotes,
  locale,
}: {
  footnotes: ChapterFootnote[];
  locale: Locale;
}) {
  return (
    <footer className="chapter-footnotes" aria-label={CHAPTER_UI[locale].footnotesAria}>
      <ol className="chapter-footnotes-list">
        {footnotes.map((fn) => (
          <li key={fn.id}>
            <span className="chapter-footnote-id">[{fn.id}]</span>
            <span>
              <GlossaryText text={fn.text} locale={locale} />
            </span>
          </li>
        ))}
      </ol>
    </footer>
  );
}

function AppendixDrawer({
  appendix,
  locale,
}: {
  appendix: ChapterAppendix;
  locale: Locale;
}) {
  const detailsRef = useRef<HTMLDetailsElement | null>(null);

  useEffect(() => {
    const applyMode = (expanded: boolean) => {
      if (detailsRef.current) {
        detailsRef.current.open = expanded;
      }
    };
    try {
      if (window.localStorage.getItem("research-deepdive-mode") === "expanded") {
        applyMode(true);
      }
    } catch {
      // ignore storage errors
    }
    const onDensityChange = (event: Event) => {
      const detail = (event as CustomEvent<{ mode?: string }>).detail;
      applyMode(detail?.mode === "expanded");
    };
    window.addEventListener("research:density-change", onDensityChange);
    return () => window.removeEventListener("research:density-change", onDensityChange);
  }, []);

  return (
    <details ref={detailsRef} className="chapter-appendix">
      <summary className="chapter-appendix-summary">{appendix.title}</summary>
      <div className="chapter-appendix-body">
        {appendix.intro ? (
          <p className="chapter-appendix-intro">
            <GlossaryText text={appendix.intro} locale={locale} />
          </p>
        ) : null}
        {appendix.items?.length ? (
          <dl className="chapter-appendix-list">
            {appendix.items.map((item) => (
              <div key={item.label} className="chapter-appendix-item">
                <dt>{item.label}</dt>
                <dd>
                  <strong>{item.value}</strong>
                  {item.note ? (
                    <span className="chapter-appendix-note">
                      <GlossaryText text={item.note} locale={locale} />
                    </span>
                  ) : null}
                </dd>
              </div>
            ))}
          </dl>
        ) : null}
        {appendix.body ? (
          <p className="chapter-appendix-text">
            <GlossaryText text={appendix.body} locale={locale} />
          </p>
        ) : null}
      </div>
    </details>
  );
}

function renderSheetCell(cell: SheetCellValue, locale: Locale) {
  if (typeof cell === "string") {
    return <GlossaryText text={cell} locale={locale} />;
  }
  const pct =
    typeof cell.progress === "number"
      ? Math.min(Math.max(cell.progress, 0), 100)
      : null;
  return (
    <div className={`sheet-cell-rich${cell.align ? ` is-align-${cell.align}` : ""}`}>
      <div className="sheet-cell-main">
        {cell.status ? (
          <span className={`sheet-status-dot is-${cell.status}`} aria-hidden="true" />
        ) : null}
        <span className="sheet-cell-text">
          <GlossaryText text={cell.text} locale={locale} />
        </span>
        {cell.delta ? (
          <span className={`sheet-delta is-${cell.deltaTone ?? "neutral"}`}>
            {cell.delta}
          </span>
        ) : null}
      </div>
      {pct !== null ? (
        <div className="sheet-progress" aria-label={`${pct}%`}>
          <div className="sheet-progress-track" aria-hidden="true">
            <div className="sheet-progress-fill" style={{ width: `${pct}%` }} />
          </div>
          <span className="sheet-progress-pct">{pct}%</span>
        </div>
      ) : null}
      {cell.sparkline?.length ? <Sparkline values={cell.sparkline} /> : null}
    </div>
  );
}

export function ChapterBody({
  chapter,
  copy,
  locale,
}: {
  chapter: Chapter;
  copy: ChapterCopy;
  locale: Locale;
}) {
  const isPrimaryMermaid = layoutOf(chapter) === "mermaid";
  return (
    <>
      <ChapterBodyMain chapter={chapter} copy={copy} locale={locale} />
      {copy.deepDives?.length ? (
        <DeepDiveSection items={copy.deepDives} locale={locale} chapterId={chapter.id} />
      ) : null}
      {!isPrimaryMermaid && copy.mermaid?.code ? (
        <MermaidDiagramClient data={copy.mermaid} locale={locale} supplementary />
      ) : null}
      {copy.formula ? <FormulaBlock formula={copy.formula} locale={locale} /> : null}
      {copy.appendix ? <AppendixDrawer appendix={copy.appendix} locale={locale} /> : null}
      {copy.footnotes?.length ? <FootnotesBlock footnotes={copy.footnotes} locale={locale} /> : null}
    </>
  );
}

function ChapterBodyMain({
  chapter,
  copy,
  locale,
}: {
  chapter: Chapter;
  copy: ChapterCopy;
  locale: Locale;
}) {
  const layout = layoutOf(chapter);

  if (layout === "thesis" && copy.points) {
    return (
      <ol className="thesis">
        {copy.points.map((point, index) => (
          <li key={point.judge}>
            <div className="thesis-head">
              <span className="thesis-index" aria-hidden="true">
                {index + 1}
              </span>
              <h3 className="thesis-judge">
                <GlossaryText text={point.judge} locale={locale} />
              </h3>
            </div>
            {point.contrast ? (
              <div className="thesis-contrast">
                <div className="contrast-side">
                  <div className="contrast-num">{point.contrast.left}</div>
                  <div className="contrast-label">{point.contrast.leftLabel}</div>
                </div>
                <div className="contrast-vs">vs</div>
                <div className="contrast-side is-heavy">
                  <div className="contrast-num">{point.contrast.right}</div>
                  <div className="contrast-label">{point.contrast.rightLabel}</div>
                </div>
              </div>
            ) : null}
            <p className="thesis-anchor">
              <GlossaryText text={point.anchor} locale={locale} />
            </p>
            <p className="thesis-so">
              <GlossaryText text={point.so} locale={locale} />
            </p>
          </li>
        ))}
      </ol>
    );
  }

  if (layout === "timeline" && copy.timeline) {
    return (
      <ol className="timeline">
        {copy.timeline.map((event) => (
          <li key={`${event.when}-${event.what}`}>
            <div className="when">{event.when}</div>
            <div className="what">
              <GlossaryText text={event.what} locale={locale} />
            </div>
          </li>
        ))}
      </ol>
    );
  }

  if (layout === "compare" && copy.compare) {
    const { left, right } = copy.compare;
    return (
      <div className="compare">
        <div className="compare-side">
          <h2>{left.name}</h2>
          <ul>
            {left.lines.map((line) => (
              <li key={line}>
                <GlossaryText text={line} locale={locale} />
              </li>
            ))}
          </ul>
        </div>
        <div className="compare-side">
          <h2>{right.name}</h2>
          <ul>
            {right.lines.map((line) => (
              <li key={line}>
                <GlossaryText text={line} locale={locale} />
              </li>
            ))}
          </ul>
        </div>
      </div>
    );
  }

  if (layout === "matrix" && copy.matrix) {
    return (
      <ZoomableBlock locale={locale} title={copy.title} swipeable>
        <div
          className="matrix-wrap"
          tabIndex={0}
          role="region"
          aria-label={copy.title}
        >
          <SortableMatrixTable
            headers={copy.matrix.headers}
            rows={copy.matrix.rows}
            title={copy.title}
            locale={locale}
          />
        </div>
      </ZoomableBlock>
    );
  }

  if (layout === "bridge" && copy.bridge) {
    let running = 0;
    const computed = copy.bridge.steps.map((step) => {
      let lo = 0;
      let hi = 0;
      if (step.kind === "base") {
        lo = Math.min(0, step.value);
        hi = Math.max(0, step.value);
        running = step.value;
      } else if (step.kind === "add") {
        const next = running + step.value;
        lo = Math.min(running, next);
        hi = Math.max(running, next);
        running = next;
      } else if (step.kind === "sub") {
        const next = running - Math.abs(step.value);
        lo = Math.min(running, next);
        hi = Math.max(running, next);
        running = next;
      } else {
        lo = Math.min(0, step.value);
        hi = Math.max(0, step.value);
      }
      return { ...step, lo, hi };
    });
    const scaleMin = Math.min(0, ...computed.map((item) => item.lo));
    const scaleMax = Math.max(0, ...computed.map((item) => item.hi), 1);
    const scaleSpan = Math.max(scaleMax - scaleMin, 1);
    const hasNegative = scaleMin < 0;
    const zeroPct = ((0 - scaleMin) / scaleSpan) * 100;
    const hasSub = computed.some((item) => item.kind === "sub");
    const ui = CHAPTER_UI[locale];

    return (
      <figure className="bridge-card" aria-label={copy.bridge.caption}>
        <div className="bridge-top">
          <figcaption className="chart-caption">{copy.bridge.caption}</figcaption>
          <div className="bridge-legend" aria-hidden="true">
            <span><i className="bridge-dot is-base" />{ui.bridgeBase}</span>
            <span><i className="bridge-dot is-add" />{ui.bridgeAdd}</span>
            {hasSub ? <span><i className="bridge-dot is-sub" />{ui.bridgeSub}</span> : null}
            <span><i className="bridge-dot is-total" />{ui.bridgeTotal}</span>
          </div>
        </div>
        <ol className="bridge-rows">
          {computed.map((item) => {
            const leftPct = Math.min(((item.lo - scaleMin) / scaleSpan) * 100, 97);
            const rawWidthPct = ((item.hi - item.lo) / scaleSpan) * 100;
            const widthPct = Math.min(Math.max(rawWidthPct, 2.5), 100 - leftPct);
            return (
              <li key={item.label} className={`bridge-row is-${item.kind}`}>
                <div className="bridge-head">
                  <span className="bridge-label">{item.label}</span>
                  <span className={`bridge-val is-${item.kind}`}>{item.display}</span>
                </div>
                <div className="bridge-track" aria-hidden="true">
                  {hasNegative ? (
                    <span className="bridge-zero-line" style={{ left: `${zeroPct}%` }} />
                  ) : null}
                  <div
                    className={`bridge-bar is-${item.kind}${item.value < 0 && (item.kind === "base" || item.kind === "total") ? " is-neg" : ""}`}
                    style={{ left: `${leftPct}%`, width: `${widthPct}%` }}
                  />
                </div>
                <p className="bridge-note">
                  <GlossaryText text={item.note} locale={locale} />
                </p>
              </li>
            );
          })}
        </ol>
      </figure>
    );
  }

  if (layout === "flow" && copy.flow) {
    const ui = CHAPTER_UI[locale];
    let stepIndex = 0;
    return (
      <section className="flow-wrap" aria-label={copy.flow.caption ?? copy.title}>
        {copy.flow.caption ? <p className="flow-caption">{copy.flow.caption}</p> : null}
        <ol className="flow-list">
          {copy.flow.stages.map((stage) => {
            const isWarn = stage.tone === "warn";
            if (!isWarn) stepIndex += 1;
            const marker = isWarn ? "!" : String(stepIndex);
            const kickers = isWarn
              ? ui.flowWarnKickers
              : (copy.flow?.kickers ?? ui.flowDefaultKickers);
            return (
              <li key={stage.title} className={`flow-card is-${stage.tone ?? "fast"}`}>
                <div className="flow-head">
                  <div className="flow-title-wrap">
                    <span className={`flow-index is-${stage.tone ?? "fast"}`} aria-hidden="true">
                      {marker}
                    </span>
                    <h2 className="flow-title">{stage.title}</h2>
                  </div>
                  <span className={`flow-badge is-${stage.tone ?? "fast"}`}>{stage.badge}</span>
                </div>
                <div className="flow-steps">
                  <div className="flow-step is-blocker">
                    <span className="flow-step-kicker">{kickers[0]}</span>
                    <p>
                      <GlossaryText text={stage.bottleneck} locale={locale} />
                    </p>
                  </div>
                  <span className="flow-arrow" aria-hidden="true" />
                  <div className="flow-step is-catalyst">
                    <span className="flow-step-kicker">{kickers[1]}</span>
                    <p>
                      <GlossaryText text={stage.catalyst} locale={locale} />
                    </p>
                  </div>
                  <span className="flow-arrow" aria-hidden="true" />
                  <div className="flow-step is-result">
                    <span className="flow-step-kicker">{kickers[2]}</span>
                    <p>
                      <GlossaryText text={stage.result} locale={locale} />
                    </p>
                  </div>
                </div>
                <p className="flow-metric">
                  <span className="flow-metric-tag">{ui.flowAnchor}</span>
                  <span>
                    <GlossaryText text={stage.metric} locale={locale} />
                  </span>
                </p>
              </li>
            );
          })}
        </ol>
      </section>
    );
  }

  if (layout === "scenarios" && copy.scenarios) {
    const ui = CHAPTER_UI[locale];
    return (
      <section className="scenarios-wrap" aria-label={copy.scenarios.caption ?? copy.title}>
        {copy.scenarios.caption ? <p className="scenarios-caption">{copy.scenarios.caption}</p> : null}
        <div className="scenarios-list">
          {copy.scenarios.cards.map((card) => {
            const baselinePct =
              card.range && typeof card.range.baseline === "number"
                ? Math.min(Math.max((card.range.baseline / card.range.scaleMax) * 100, 14), 86)
                : null;
            return (
              <article key={`${card.tag}-${card.title}`} className={`scenario-card is-${card.tone ?? "base"}`}>
                <div className="scenario-head">
                  <div className="scenario-head-main">
                    <span className={`scenario-tag is-${card.tone ?? "base"}`}>{card.tag}</span>
                    <h2 className="scenario-title">{card.title}</h2>
                  </div>
                  <div className={`scenario-headline is-${card.tone ?? "base"}`}>{card.headline}</div>
                </div>

                {card.split ? (
                  <div className="scenario-split">
                    <div
                      className="split-track"
                      role="img"
                      aria-label={`${card.split.leftLabel} ${card.split.leftPct}% vs ${card.split.rightLabel} ${card.split.rightPct}%`}
                    >
                      <div className="split-left" style={{ width: `${card.split.leftPct}%` }} />
                      <div className="split-right" style={{ width: `${card.split.rightPct}%` }} />
                      <span className="split-midline" title="50%" />
                    </div>
                    <div className="split-labels">
                      <span className="split-label-left">
                        {card.split.leftLabel} <strong>{card.split.leftPct}%</strong>
                      </span>
                      <span className="split-label-mid">50%</span>
                      <span className="split-label-right">
                        {card.split.rightLabel} <strong>{card.split.rightPct}%</strong>
                      </span>
                    </div>
                  </div>
                ) : null}

                {card.range ? (
                  <div className="scenario-range">
                    <div
                      className="range-track"
                      role="img"
                      aria-label={`${card.range.min}–${card.range.max}${card.range.unit}${card.range.baselineLabel ? `, ${card.range.baselineLabel}` : ""}`}
                    >
                      <div
                        className={`range-band is-${card.tone ?? "base"}`}
                        style={{
                          left: `${(card.range.min / card.range.scaleMax) * 100}%`,
                          width: `${Math.max(((card.range.max - card.range.min) / card.range.scaleMax) * 100, 6)}%`,
                        }}
                      />
                      {typeof card.range.baseline === "number" ? (
                        <span
                          className="range-baseline"
                          style={{ left: `${(card.range.baseline / card.range.scaleMax) * 100}%` }}
                        />
                      ) : null}
                    </div>
                    <div className="range-labels">
                      <span>0</span>
                      {card.range.baselineLabel && baselinePct !== null ? (
                        <span className="range-baseline-pin" style={{ left: `${baselinePct}%` }}>
                          ▲ {card.range.baselineLabel}
                        </span>
                      ) : null}
                      <span>
                        {card.range.scaleMax}
                        {card.range.unit}
                      </span>
                    </div>
                  </div>
                ) : null}

                <dl className="scenario-metrics">
                  {card.metrics.map((metric) => (
                    <div key={metric.label} className="scenario-metric">
                      <dt>{metric.label}</dt>
                      <dd>{metric.value}</dd>
                    </div>
                  ))}
                </dl>

                <p className="scenario-premise">
                  <span className="scenario-kicker">{ui.scenarioPremise}</span>
                  <GlossaryText text={card.premise} locale={locale} />
                </p>
                <p className="scenario-verdict">
                  <GlossaryText text={card.verdict} locale={locale} />
                </p>
              </article>
            );
          })}
        </div>
        {copy.scenarios.gauges?.items?.length ? (
          <section className="gauges-card" aria-label={copy.scenarios.gauges.title}>
            <h2 className="gauges-title">{copy.scenarios.gauges.title}</h2>
            <ol className="gauges-grid">
              {copy.scenarios.gauges.items.map((gauge) => (
                <li key={gauge.index} className="gauge-item">
                  <span className="gauge-index" aria-hidden="true">{gauge.index}</span>
                  <div className="gauge-body">
                    <div className="gauge-label">{gauge.label}</div>
                    <p className="gauge-signal">
                      <GlossaryText text={gauge.signal} locale={locale} />
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </section>
        ) : null}
      </section>
    );
  }

  if (layout === "horizons" && copy.horizons) {
    const ui = CHAPTER_UI[locale];
    return (
      <section className="horizons-wrap" aria-label={copy.horizons.caption ?? copy.title}>
        {copy.horizons.caption ? <p className="horizons-caption">{copy.horizons.caption}</p> : null}
        <ol className="horizons-list">
          {copy.horizons.tiers.map((tier, index) => (
            <li key={tier.title} className={`horizon-card is-${tier.tone ?? "near"}`}>
              <div className="horizon-top">
                <span className={`horizon-step is-${tier.tone ?? "near"}`}>
                  {tier.altitude}
                </span>
                <span className="horizon-when">{tier.horizon}</span>
              </div>
              <div className="horizon-head">
                <span className={`horizon-num is-${tier.tone ?? "near"}`} aria-hidden="true">
                  0{index + 1}
                </span>
                <h2 className="horizon-title">{tier.title}</h2>
              </div>
              <p className="horizon-vision">
                <GlossaryText text={tier.vision} locale={locale} />
              </p>
              <ul className="horizon-points">
                {tier.milestones.map((item) => (
                  <li key={item}>
                    <GlossaryText text={item} locale={locale} />
                  </li>
                ))}
              </ul>
              <p className="horizon-unlock">
                <span className="horizon-unlock-tag">{ui.horizonUnlock}</span>
                <span>
                  <GlossaryText text={tier.unlock} locale={locale} />
                </span>
              </p>
            </li>
          ))}
        </ol>
      </section>
    );
  }

  if (layout === "diagram" && copy.diagram) {
    const { mode, caption, groups, relations, tracks, callout } = copy.diagram;
    const ui = CHAPTER_UI[locale];
    return (
      <section className="diagram-wrap" aria-label={caption ?? copy.title}>
        {caption ? <p className="diagram-caption">{caption}</p> : null}

        {mode === "architecture" && groups?.length ? (
          <div className="diagram-arch-grid">
            {groups.map((group) => (
              <div key={group.title} className={`diagram-group is-${group.tone ?? "core"}`}>
                <div className="diagram-group-head">
                  <h2 className="diagram-group-title">{group.title}</h2>
                  {group.subtitle ? <span className="diagram-group-sub">{group.subtitle}</span> : null}
                </div>
                <div className="diagram-nodes">
                  {group.nodes.map((node) => (
                    <article key={node.title} className="diagram-node">
                      <div className="diagram-node-top">
                        <strong className="diagram-node-title">{node.title}</strong>
                        {node.badge ? <span className="diagram-node-badge">{node.badge}</span> : null}
                      </div>
                      {node.metric ? <div className="diagram-node-metric">{node.metric}</div> : null}
                      <p className="diagram-node-note">
                        <GlossaryText text={node.note} locale={locale} />
                      </p>
                    </article>
                  ))}
                </div>
              </div>
            ))}
          </div>
        ) : null}

        {mode === "architecture" && relations?.length ? (
          <div className="diagram-relations">
            <div className="diagram-relations-title">
              {ui.diagramRelationsTitle}
            </div>
            <ul className="diagram-relations-list">
              {relations.map((rel) => (
                <li key={`${rel.from}-${rel.to}-${rel.label}`} className={`diagram-rel is-${rel.tone ?? "neutral"}`}>
                  <span className="diagram-rel-node">{rel.from}</span>
                  <span className="diagram-rel-arrow" aria-hidden="true">→</span>
                  <span className="diagram-rel-node is-target">{rel.to}</span>
                  <span className="diagram-rel-label">
                    <GlossaryText text={rel.label} locale={locale} />
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ) : null}

        {mode === "flowchart" && tracks?.length ? (
          <div className="diagram-tracks">
            {tracks.map((track) => (
              <div key={track.title} className={`diagram-track is-${track.tone ?? "core"}`}>
                <div className="diagram-track-head">
                  <h2 className="diagram-track-title">{track.title}</h2>
                  {track.subtitle ? <span className="diagram-track-sub">{track.subtitle}</span> : null}
                </div>
                <ol className="diagram-track-steps">
                  {track.steps.map((st, idx) => (
                    <li key={`${st.step}-${st.title}`} className="diagram-step-wrap">
                      <div className="diagram-step-card">
                        <div className="diagram-step-top">
                          <span className="diagram-step-tag">{st.step}</span>
                          {st.badge ? <span className="diagram-step-badge">{st.badge}</span> : null}
                        </div>
                        <div className="diagram-step-title">{st.title}</div>
                        {st.metric ? <div className="diagram-step-metric">{st.metric}</div> : null}
                        <p className="diagram-step-note">
                          <GlossaryText text={st.note} locale={locale} />
                        </p>
                      </div>
                      {idx < track.steps.length - 1 ? (
                        <span className="diagram-step-connector" aria-hidden="true">→</span>
                      ) : null}
                    </li>
                  ))}
                </ol>
              </div>
            ))}
          </div>
        ) : null}

        {callout ? (
          <aside className={`feishu-callout is-${callout.tone ?? "info"}`}>
            <div className="feishu-callout-title">{callout.title}</div>
            <p className="feishu-callout-body">
              <GlossaryText text={callout.body} locale={locale} />
            </p>
          </aside>
        ) : null}
      </section>
    );
  }

  if (layout === "sheet" && copy.sheet) {
    const { caption, kpis, headers, rows, callout } = copy.sheet;
    return (
      <section className="sheet-wrap" aria-label={caption ?? copy.title}>
        {caption ? <p className="sheet-caption">{caption}</p> : null}

        {kpis?.length ? (
          <div className="sheet-kpis">
            {kpis.map((kpi) => (
              <div key={kpi.label} className={`sheet-kpi is-${kpi.tone ?? "neutral"}`}>
                <div className="sheet-kpi-label">{kpi.label}</div>
                <div className="sheet-kpi-value">{kpi.value}</div>
                {kpi.note ? <div className="sheet-kpi-note">{kpi.note}</div> : null}
              </div>
            ))}
          </div>
        ) : null}

        <ZoomableBlock locale={locale} title={copy.title} swipeable>
          <div
            className="sheet-table-scroll"
            tabIndex={0}
            role="region"
            aria-label={caption ?? copy.title}
          >
            <SortableSheetTable
              headers={headers}
              rows={rows}
              title={caption ?? copy.title}
              locale={locale}
            />
          </div>
        </ZoomableBlock>

        {callout ? (
          <aside className={`feishu-callout is-${callout.tone ?? "info"}`}>
            <div className="feishu-callout-title">{callout.title}</div>
            <p className="feishu-callout-body">
              <GlossaryText text={callout.body} locale={locale} />
            </p>
          </aside>
        ) : null}
      </section>
    );
  }

  if (layout === "sankey" && copy.sankey) {
    return (
      <ZoomableBlock locale={locale} title={copy.title} swipeable>
        <SankeyDrilldown data={copy.sankey} locale={locale} fallbackTitle={copy.title} />
      </ZoomableBlock>
    );
  }

  if (layout === "mermaid" && copy.mermaid?.code) {
    return <MermaidDiagramClient data={copy.mermaid} locale={locale} />;
  }

  return (
    <ZoomableBlock locale={locale} title={copy.seriesName ?? copy.title}>
      <Chart
        kind={chartOf(chapter)}
        categories={copy.categories ?? []}
        values={chapter.values ?? []}
        seriesName={copy.seriesName ?? copy.title}
        suffix={copy.suffix ?? ""}
        comboChart={copy.comboChart}
        stackedChart={copy.stackedChart}
        scatterChart={copy.scatterChart}
      />
    </ZoomableBlock>
  );
}
