"use client";

import { useMemo, useState } from "react";
import { GlossaryText } from "@/components/GlossaryText";
import type { Locale, SankeyData, SankeyLink, SankeyNode } from "@/lib/types";

type ViewMode = "donut" | "sankey";

type DonutSlice = {
  id: string;
  label: string;
  display: string;
  sublabel?: string;
  value: number;
  pct: number;
  color: string;
  tone?: SankeyNode["tone"];
  drillable: boolean;
  flowsToLabel?: string;
};

const COPY: Record<
  Locale,
  {
    donutTab: string;
    sankeyTab: string;
    sourcesTitle: string;
    breakdownTitle: string;
    drillBadge: string;
    drillHint: string;
    inspectHint: string;
    resetView: string;
    flowsInto: string;
    shareLabel: string;
    totalLabel: string;
  }
> = {
  zh: {
    donutTab: "环形拆解",
    sankeyTab: "桑基流向",
    sourcesTitle: "来源构成",
    breakdownTitle: "去向拆解",
    drillBadge: "下钻",
    drillHint: "点击带「下钻」的板块可展开下一层环形图",
    inspectHint: "点击扇区或下方说明可聚焦核对",
    resetView: "返回总览",
    flowsInto: "汇入",
    shareLabel: "占比",
    totalLabel: "合计",
  },
  en: {
    donutTab: "Donut Breakdown",
    sankeyTab: "Sankey Flow",
    sourcesTitle: "Sources Mix",
    breakdownTitle: "Flow Breakdown",
    drillBadge: "Drill",
    drillHint: "Click any slice marked Drill to expand the next layer",
    inspectHint: "Click a slice or row to focus its metrics",
    resetView: "Overview",
    flowsInto: "Flows into",
    shareLabel: "Share",
    totalLabel: "Total",
  },
  ja: {
    donutTab: "ドーナツ分解",
    sankeyTab: "サンキー図",
    sourcesTitle: "構成比（源泉）",
    breakdownTitle: "内訳・配分",
    drillBadge: "詳細",
    drillHint: "「詳細」付きの項目をクリックすると次の階層を展開します",
    inspectHint: "扇形または一覧をクリックして詳細を確認",
    resetView: "全体に戻る",
    flowsInto: "合流先",
    shareLabel: "比率",
    totalLabel: "合計",
  },
  ko: {
    donutTab: "도넛 분해",
    sankeyTab: "생키 흐름",
    sourcesTitle: "원천 구성",
    breakdownTitle: "흐름 분해",
    drillBadge: "상세",
    drillHint: "「상세」 표시가 있는 항목을 클릭하면 하위 단계가 열립니다",
    inspectHint: "항목을 클릭해 세부 지표를 확인하세요",
    resetView: "전체 보기",
    flowsInto: "합류",
    shareLabel: "비중",
    totalLabel: "합계",
  },
};

const PALETTE: Record<NonNullable<SankeyNode["tone"]>, string[]> = {
  profit: ["#1b6b4b", "#2a8c67", "#0f766e", "#3da37d", "#165c40"],
  cost: ["#b8542e", "#cf7243", "#9a3b1c", "#de8a56", "#873317"],
  core: ["#1f3a52", "#345978", "#4a7396", "#274763", "#5f88aa"],
  neutral: ["#787268", "#918a7e", "#615c53", "#a69f93"],
};

function assignSliceColors(items: Array<{ tone?: SankeyNode["tone"] }>): string[] {
  const counters: Record<string, number> = { profit: 0, cost: 0, core: 0, neutral: 0 };
  return items.map((item) => {
    const tone = item.tone ?? "core";
    const list = PALETTE[tone] ?? PALETTE.core;
    const idx = counters[tone] ?? 0;
    counters[tone] = idx + 1;
    return list[idx % list.length];
  });
}

function polarToCartesian(cx: number, cy: number, r: number, angleDeg: number) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
}

function describeDonutArc(
  cx: number,
  cy: number,
  outerR: number,
  innerR: number,
  startAngle: number,
  endAngle: number,
): string {
  const sweep = Math.min(endAngle - startAngle, 359.95);
  const end = startAngle + sweep;
  const largeArc = sweep > 180 ? 1 : 0;

  const p1 = polarToCartesian(cx, cy, outerR, startAngle);
  const p2 = polarToCartesian(cx, cy, outerR, end);
  const p3 = polarToCartesian(cx, cy, innerR, end);
  const p4 = polarToCartesian(cx, cy, innerR, startAngle);

  return [
    `M ${p1.x.toFixed(2)} ${p1.y.toFixed(2)}`,
    `A ${outerR} ${outerR} 0 ${largeArc} 1 ${p2.x.toFixed(2)} ${p2.y.toFixed(2)}`,
    `L ${p3.x.toFixed(2)} ${p3.y.toFixed(2)}`,
    `A ${innerR} ${innerR} 0 ${largeArc} 0 ${p4.x.toFixed(2)} ${p4.y.toFixed(2)}`,
    "Z",
  ].join(" ");
}

function formatPct(pct: number): string {
  if (!Number.isFinite(pct) || pct <= 0) return "0%";
  if (pct >= 99.95) return "100%";
  return `${pct.toFixed(1)}%`;
}

function truncateText(text: string, maxLen: number): string {
  if (text.length <= maxLen) return text;
  return `${text.slice(0, maxLen - 1)}…`;
}

function DonutRing({
  slices,
  centerTitle,
  centerValue,
  centerSub,
  activeId,
  hoveredId,
  onHover,
  onSelect,
  ariaLabel,
}: {
  slices: DonutSlice[];
  centerTitle: string;
  centerValue: string;
  centerSub?: string;
  activeId: string | null;
  hoveredId: string | null;
  onHover: (id: string | null) => void;
  onSelect: (slice: DonutSlice) => void;
  ariaLabel: string;
}) {
  const cx = 110;
  const cy = 110;
  const outerR = 88;
  const innerR = 57;

  const arcs = useMemo(() => {
    const total = slices.reduce((acc, s) => acc + Math.max(s.value, 0), 0) || 1;
    // Give tiny slices a minimum visible angle so they remain clickable
    const rawAngles = slices.map((s) => (Math.max(s.value, 0) / total) * 360);
    const minAngle = slices.length > 1 ? 4.5 : 360;
    const adjusted = rawAngles.map((a) => (a > 0 && a < minAngle ? minAngle : a));
    const adjustedSum = adjusted.reduce((a, b) => a + b, 0) || 360;
    const scale = 360 / adjustedSum;

    let cursor = 0;
    return slices.map((slice, idx) => {
      const span = adjusted[idx] * scale;
      const start = cursor;
      const end = cursor + span;
      cursor = end;
      return {
        slice,
        path: describeDonutArc(cx, cy, outerR, innerR, start, end),
      };
    });
  }, [slices]);

  const focusedSlice =
    slices.find((s) => s.id === hoveredId) ?? slices.find((s) => s.id === activeId) ?? null;

  const displayTitle = focusedSlice ? focusedSlice.label : centerTitle;
  const displayValue = focusedSlice ? focusedSlice.display : centerValue;
  const displaySub = focusedSlice ? formatPct(focusedSlice.pct) : centerSub;

  return (
    <div className="donut-ring-box">
      <svg
        viewBox="0 0 220 220"
        className="donut-svg"
        role="img"
        aria-label={ariaLabel}
      >
        {arcs.map(({ slice, path }) => {
          const isFocused = slice.id === hoveredId || slice.id === activeId;
          const isDimmed = (hoveredId !== null || activeId !== null) && !isFocused;
          return (
            <path
              key={slice.id}
              d={path}
              fill={slice.color}
              className={`donut-arc${isFocused ? " is-focused" : ""}${isDimmed ? " is-dimmed" : ""}`}
              tabIndex={0}
              role="button"
              aria-label={`${slice.label}: ${slice.display} (${formatPct(slice.pct)})`}
              aria-pressed={slice.id === activeId}
              onMouseEnter={() => onHover(slice.id)}
              onMouseLeave={() => onHover(null)}
              onFocus={() => onHover(slice.id)}
              onBlur={() => onHover(null)}
              onClick={() => onSelect(slice)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  onSelect(slice);
                }
              }}
            >
              <title>
                {slice.label}: {slice.display} ({formatPct(slice.pct)})
              </title>
            </path>
          );
        })}
        <g className="donut-center-group" pointerEvents="none">
          <text x={cx} y={cy - 14} textAnchor="middle" className="donut-center-label">
            {truncateText(displayTitle, 11)}
          </text>
          <text x={cx} y={cy + 8} textAnchor="middle" className="donut-center-val">
            {truncateText(displayValue, 12)}
          </text>
          {displaySub ? (
            <text x={cx} y={cy + 26} textAnchor="middle" className="donut-center-sub">
              {truncateText(displaySub, 14)}
            </text>
          ) : null}
        </g>
      </svg>
    </div>
  );
}

function InteractiveSankeySvg({
  data,
}: {
  data: SankeyData;
}) {
  const [hoveredNodeId, setHoveredNodeId] = useState<string | null>(null);
  const { nodes, links } = data;

  const layout = useMemo(() => {
    const maxCol = Math.max(...nodes.map((n) => n.column), 1);
    const colCount = maxCol + 1;
    const cols = new Map<number, SankeyNode[]>();
    for (const node of nodes) {
      const arr = cols.get(node.column) ?? [];
      arr.push(node);
      cols.set(node.column, arr);
    }

    const maxNodesInCol = Math.max(...Array.from(cols.values()).map((a) => a.length), 1);
    const width = Math.max(660, colCount * 215);
    const height = Math.max(330, maxNodesInCol * 76);
    const padX = 24;
    const padY = 28;
    const nodeW = 14;
    const usableW = width - padX * 2 - nodeW;
    const usableH = height - padY * 2;
    const gap = 20;

    let maxColSum = 1;
    for (const arr of cols.values()) {
      const s = arr.reduce((acc, n) => acc + Math.max(n.value, 0), 0);
      if (s > maxColSum) maxColSum = s;
    }

    type PositionedNode = SankeyNode & {
      x: number;
      y: number;
      h: number;
      color: string;
      outOffset: number;
      inOffset: number;
    };

    const nodeMap = new Map<string, PositionedNode>();

    for (const [col, arr] of cols.entries()) {
      const colSum = arr.reduce((acc, n) => acc + Math.max(n.value, 0), 0) || 1;
      const totalGaps = Math.max(arr.length - 1, 0) * gap;
      const availH = Math.max(usableH - totalGaps, 60);
      const scaleH = (colSum / maxColSum) * availH;
      let cursorY = padY + (availH - scaleH) / 2;
      const x = padX + (colCount <= 1 ? 0 : (col / (colCount - 1)) * usableW);
      const colors = assignSliceColors(arr);

      arr.forEach((n, idx) => {
        const h = Math.max((Math.max(n.value, 0) / colSum) * scaleH, 10);
        nodeMap.set(n.id, {
          ...n,
          x,
          y: cursorY,
          h,
          color: colors[idx],
          outOffset: 0,
          inOffset: 0,
        });
        cursorY += h + gap;
      });
    }

    const ribbons = links
      .map((link, idx) => {
        const src = nodeMap.get(link.from);
        const dst = nodeMap.get(link.to);
        if (!src || !dst) return null;
        const srcRatio = Math.min(Math.max(link.value, 0) / Math.max(src.value, 0.0001), 1);
        const dstRatio = Math.min(Math.max(link.value, 0) / Math.max(dst.value, 0.0001), 1);
        const h1 = Math.max(srcRatio * src.h, 2);
        const h2 = Math.max(dstRatio * dst.h, 2);
        const y1 = src.y + src.outOffset;
        const y2 = dst.y + dst.inOffset;
        src.outOffset += h1;
        dst.inOffset += h2;

        const x1 = src.x + nodeW;
        const x2 = dst.x;
        const mx = (x1 + x2) / 2;
        const path = `M ${x1} ${y1} C ${mx} ${y1}, ${mx} ${y2}, ${x2} ${y2} L ${x2} ${y2 + h2} C ${mx} ${y2 + h2}, ${mx} ${y1 + h1}, ${x1} ${y1 + h1} Z`;
        return {
          key: `${link.from}-${link.to}-${idx}`,
          from: link.from,
          to: link.to,
          path,
          fill: dst.tone === "cost" || dst.tone === "profit" ? dst.color : src.color,
          title: `${src.label} → ${dst.label}: ${link.value}`,
        };
      })
      .filter((r): r is NonNullable<typeof r> => r !== null);

    return { width, height, nodeW, maxCol, positionedNodes: Array.from(nodeMap.values()), ribbons };
  }, [nodes, links]);

  return (
    <div className="sankey-scroll">
      <svg
        viewBox={`0 0 ${layout.width} ${layout.height}`}
        className="sankey-svg"
        role="img"
      >
        {layout.ribbons.map((r) => {
          const isConnected =
            hoveredNodeId === null || r.from === hoveredNodeId || r.to === hoveredNodeId;
          return (
            <path
              key={r.key}
              d={r.path}
              fill={r.fill}
              fillOpacity={hoveredNodeId === null ? 0.24 : isConnected ? 0.48 : 0.06}
              className="sankey-ribbon"
              onMouseEnter={() => setHoveredNodeId(r.from)}
              onMouseLeave={() => setHoveredNodeId(null)}
            >
              <title>{r.title}</title>
            </path>
          );
        })}
        {layout.positionedNodes.map((n) => {
          const isLast = n.column === layout.maxCol;
          const labelX = isLast ? n.x - 10 : n.x + layout.nodeW + 10;
          const anchor = isLast ? "end" : "start";
          const midY = n.y + n.h / 2;
          const isDimmed = hoveredNodeId !== null && hoveredNodeId !== n.id;
          return (
            <g
              key={n.id}
              className={`sankey-node-group${isDimmed ? " is-dimmed" : ""}`}
              onMouseEnter={() => setHoveredNodeId(n.id)}
              onMouseLeave={() => setHoveredNodeId(null)}
            >
              <rect x={n.x} y={n.y} width={layout.nodeW} height={n.h} rx="3" fill={n.color} />
              <text x={labelX} y={midY - 2} textAnchor={anchor} className="sankey-node-label">
                {n.label}
              </text>
              <text x={labelX} y={midY + 13} textAnchor={anchor} className="sankey-node-val">
                {n.display}
                {n.sublabel ? ` · ${n.sublabel}` : ""}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

export function SankeyDrilldown({
  data,
  locale,
  fallbackTitle,
}: {
  data: SankeyData;
  locale: Locale;
  fallbackTitle: string;
}) {
  const ui = COPY[locale] ?? COPY.zh;
  const { caption, nodes, links, callout } = data;

  const graph = useMemo(() => {
    const nodeById = new Map<string, SankeyNode>();
    const outgoingById = new Map<string, SankeyLink[]>();

    for (const n of nodes) {
      nodeById.set(n.id, n);
    }
    for (const l of links) {
      const arr = outgoingById.get(l.from) ?? [];
      arr.push(l);
      outgoingById.set(l.from, arr);
    }

    const minCol = nodes.length ? Math.min(...nodes.map((n) => n.column)) : 0;
    const leftNodes = nodes.filter((n) => n.column === minCol);
    const leftTotal = leftNodes.reduce((acc, n) => acc + Math.max(n.value, 0), 0) || 1;
    const leftColors = assignSliceColors(leftNodes);

    // Determine if all left nodes converge to a single hub node in column + 1
    const targetIds = new Set<string>();
    for (const n of leftNodes) {
      for (const l of outgoingById.get(n.id) ?? []) {
        targetIds.add(l.to);
      }
    }
    const singleHubId = targetIds.size === 1 ? Array.from(targetIds)[0] : null;
    const hubNode = singleHubId ? nodeById.get(singleHubId) ?? null : null;

    const leftSlices: DonutSlice[] = leftNodes.map((n, idx) => {
      const outs = outgoingById.get(n.id) ?? [];
      const firstTarget = outs[0] ? nodeById.get(outs[0].to) : undefined;
      return {
        id: n.id,
        label: n.label,
        display: n.display,
        sublabel: n.sublabel,
        value: Math.max(n.value, 0),
        pct: (Math.max(n.value, 0) / leftTotal) * 100,
        color: leftColors[idx],
        tone: n.tone,
        drillable: outs.length >= 2,
        flowsToLabel: firstTarget?.label,
      };
    });

    // Pick initial right-panel drill root
    let initialRightRoot: string | null = null;
    if (hubNode && (outgoingById.get(hubNode.id)?.length ?? 0) >= 2) {
      initialRightRoot = hubNode.id;
    } else {
      const firstSplit = nodes.find((n) => (outgoingById.get(n.id)?.length ?? 0) >= 2);
      initialRightRoot = firstSplit ? firstSplit.id : null;
    }

    return {
      nodeById,
      outgoingById,
      leftSlices,
      leftTotal,
      hubNode,
      initialRightRoot,
    };
  }, [nodes, links]);

  const [viewMode, setViewMode] = useState<ViewMode>("donut");
  const [selectedLeftId, setSelectedLeftId] = useState<string | null>(null);
  const [hoveredLeftId, setHoveredLeftId] = useState<string | null>(null);

  const [drillStack, setDrillStack] = useState<string[]>(() =>
    graph.initialRightRoot ? [graph.initialRightRoot] : [],
  );
  const [selectedRightId, setSelectedRightId] = useState<string | null>(null);
  const [hoveredRightId, setHoveredRightId] = useState<string | null>(null);

  const currentRightParentId = drillStack[drillStack.length - 1] ?? graph.initialRightRoot;
  const currentRightParent = currentRightParentId
    ? graph.nodeById.get(currentRightParentId) ?? null
    : null;

  const rightSlices: DonutSlice[] = useMemo(() => {
    if (!currentRightParentId) return [];
    const outs = graph.outgoingById.get(currentRightParentId) ?? [];
    const childNodes = outs
      .map((l) => ({ link: l, node: graph.nodeById.get(l.to) }))
      .filter((x): x is { link: SankeyLink; node: SankeyNode } => Boolean(x.node));

    const total = childNodes.reduce((acc, x) => acc + Math.max(x.link.value, 0), 0) || 1;
    const colors = assignSliceColors(childNodes.map((x) => ({ tone: x.node.tone })));

    return childNodes.map(({ link, node }, idx) => ({
      id: node.id,
      label: node.label,
      display: node.display,
      sublabel: node.sublabel,
      value: Math.max(link.value, 0),
      pct: (Math.max(link.value, 0) / total) * 100,
      color: colors[idx],
      tone: node.tone,
      drillable: (graph.outgoingById.get(node.id)?.length ?? 0) >= 2,
    }));
  }, [currentRightParentId, graph]);

  const hasDrillableRight = rightSlices.some((s) => s.drillable);
  const selectedLeftSlice = graph.leftSlices.find((s) => s.id === selectedLeftId) ?? null;

  const handleLeftSelect = (slice: DonutSlice) => {
    setSelectedLeftId((prev) => (prev === slice.id ? null : slice.id));
    if (slice.drillable) {
      setDrillStack([slice.id]);
      setSelectedRightId(null);
    }
  };

  const handleRightSelect = (slice: DonutSlice) => {
    if (slice.drillable) {
      setDrillStack((prev) => [...prev, slice.id]);
      setSelectedRightId(null);
      setHoveredRightId(null);
      return;
    }
    setSelectedRightId((prev) => (prev === slice.id ? null : slice.id));
  };

  const handleBreadcrumbClick = (index: number) => {
    setDrillStack((prev) => prev.slice(0, index + 1));
    setSelectedRightId(null);
  };

  return (
    <section className="sankey-wrap" aria-label={caption ?? fallbackTitle}>
      <div className="sankey-head">
        {caption ? <p className="sheet-caption sankey-caption">{caption}</p> : <span />}
        <div className="sankey-mode-switch" role="tablist" aria-label={caption ?? fallbackTitle}>
          <button
            type="button"
            role="tab"
            aria-selected={viewMode === "donut"}
            className={`sankey-mode-btn${viewMode === "donut" ? " is-active" : ""}`}
            onClick={() => setViewMode("donut")}
          >
            {ui.donutTab}
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={viewMode === "sankey"}
            className={`sankey-mode-btn${viewMode === "sankey" ? " is-active" : ""}`}
            onClick={() => setViewMode("sankey")}
          >
            {ui.sankeyTab}
          </button>
        </div>
      </div>

      {viewMode === "donut" ? (
        <div className={`donut-dual-grid${rightSlices.length === 0 ? " is-single" : ""}`}>
          {/* Panel 1: Primary Sources Donut */}
          <div className="donut-panel">
            <div className="donut-panel-head">
              <div className="donut-panel-title-row">
                <span className="donut-step-badge">1</span>
                <h4 className="donut-panel-title">{ui.sourcesTitle}</h4>
              </div>
              {selectedLeftSlice ? (
                <button
                  type="button"
                  className="donut-reset-btn"
                  onClick={() => setSelectedLeftId(null)}
                >
                  {ui.resetView}
                </button>
              ) : (
                <span className="donut-panel-hint">{ui.inspectHint}</span>
              )}
            </div>

            <div className="donut-panel-body">
              <DonutRing
                slices={graph.leftSlices}
                centerTitle={graph.hubNode?.label ?? ui.totalLabel}
                centerValue={graph.hubNode?.display ?? String(graph.leftTotal)}
                centerSub={graph.hubNode?.sublabel}
                activeId={selectedLeftId}
                hoveredId={hoveredLeftId}
                onHover={setHoveredLeftId}
                onSelect={handleLeftSelect}
                ariaLabel={`${ui.sourcesTitle}: ${graph.hubNode?.label ?? fallbackTitle}`}
              />

              <ul className="donut-legend-list">
                {graph.leftSlices.map((slice) => {
                  const isActive = slice.id === selectedLeftId;
                  const isHover = slice.id === hoveredLeftId;
                  return (
                    <li key={slice.id}>
                      <button
                        type="button"
                        className={`donut-legend-item${isActive ? " is-active" : ""}${isHover ? " is-hover" : ""}`}
                        aria-pressed={isActive}
                        onMouseEnter={() => setHoveredLeftId(slice.id)}
                        onMouseLeave={() => setHoveredLeftId(null)}
                        onClick={() => handleLeftSelect(slice)}
                      >
                        <span
                          className="donut-swatch"
                          style={{ backgroundColor: slice.color }}
                          aria-hidden="true"
                        />
                        <span className="donut-item-main">
                          <span className="donut-item-top">
                            <span className="donut-item-name">{slice.label}</span>
                            <span className="donut-item-figures">
                              <strong>{slice.display}</strong>
                              <span className="donut-item-pct">{formatPct(slice.pct)}</span>
                            </span>
                          </span>
                          {slice.sublabel ? (
                            <span className="donut-item-sub">{slice.sublabel}</span>
                          ) : null}
                        </span>
                        {slice.drillable ? (
                          <span className="donut-drill-pill">
                            {ui.drillBadge} ›
                          </span>
                        ) : null}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>

            {selectedLeftSlice ? (
              <div className="donut-spotlight">
                <span
                  className="donut-swatch"
                  style={{ backgroundColor: selectedLeftSlice.color }}
                  aria-hidden="true"
                />
                <div className="donut-spotlight-body">
                  <strong>{selectedLeftSlice.label}</strong>
                  <span>
                    {selectedLeftSlice.display} · {ui.shareLabel} {formatPct(selectedLeftSlice.pct)}
                    {selectedLeftSlice.sublabel ? ` · ${selectedLeftSlice.sublabel}` : ""}
                    {selectedLeftSlice.flowsToLabel
                      ? ` → ${ui.flowsInto}「${selectedLeftSlice.flowsToLabel}」`
                      : ""}
                  </span>
                </div>
              </div>
            ) : null}
          </div>

          {/* Panel 2: Secondary Drill-Down Donut */}
          {rightSlices.length > 0 && currentRightParent ? (
            <div className="donut-panel is-secondary">
              <div className="donut-panel-head">
                <div className="donut-panel-title-row">
                  <span className="donut-step-badge is-accent">
                    {drillStack.length + 1}
                  </span>
                  <h4 className="donut-panel-title">
                    {currentRightParent.label} · {ui.breakdownTitle}
                  </h4>
                </div>
                {hasDrillableRight ? (
                  <span className="donut-panel-hint">{ui.drillHint}</span>
                ) : (
                  <span className="donut-panel-hint">{ui.inspectHint}</span>
                )}
              </div>

              {drillStack.length > 1 ? (
                <nav className="donut-breadcrumbs" aria-label="Drilldown path">
                  {drillStack.map((nodeId, idx) => {
                    const node = graph.nodeById.get(nodeId);
                    if (!node) return null;
                    const isCurrent = idx === drillStack.length - 1;
                    return (
                      <span key={nodeId} className="donut-crumb-wrap">
                        {idx > 0 ? <span className="donut-crumb-sep">›</span> : null}
                        <button
                          type="button"
                          disabled={isCurrent}
                          className={`donut-crumb-btn${isCurrent ? " is-current" : ""}`}
                          onClick={() => handleBreadcrumbClick(idx)}
                        >
                          {node.label}
                        </button>
                      </span>
                    );
                  })}
                </nav>
              ) : null}

              <div className="donut-panel-body">
                <DonutRing
                  slices={rightSlices}
                  centerTitle={currentRightParent.label}
                  centerValue={currentRightParent.display}
                  centerSub={currentRightParent.sublabel}
                  activeId={selectedRightId}
                  hoveredId={hoveredRightId}
                  onHover={setHoveredRightId}
                  onSelect={handleRightSelect}
                  ariaLabel={`${currentRightParent.label} ${ui.breakdownTitle}`}
                />

                <ul className="donut-legend-list">
                  {rightSlices.map((slice) => {
                    const isActive = slice.id === selectedRightId;
                    const isHover = slice.id === hoveredRightId;
                    return (
                      <li key={slice.id}>
                        <button
                          type="button"
                          className={`donut-legend-item${isActive ? " is-active" : ""}${isHover ? " is-hover" : ""}${slice.drillable ? " is-drillable" : ""}`}
                          aria-pressed={isActive}
                          onMouseEnter={() => setHoveredRightId(slice.id)}
                          onMouseLeave={() => setHoveredRightId(null)}
                          onClick={() => handleRightSelect(slice)}
                        >
                          <span
                            className="donut-swatch"
                            style={{ backgroundColor: slice.color }}
                            aria-hidden="true"
                          />
                          <span className="donut-item-main">
                            <span className="donut-item-top">
                              <span className="donut-item-name">{slice.label}</span>
                              <span className="donut-item-figures">
                                <strong>{slice.display}</strong>
                                <span className="donut-item-pct">{formatPct(slice.pct)}</span>
                              </span>
                            </span>
                            {slice.sublabel ? (
                              <span className="donut-item-sub">{slice.sublabel}</span>
                            ) : null}
                          </span>
                          {slice.drillable ? (
                            <span className="donut-drill-pill">
                              {ui.drillBadge} ›
                            </span>
                          ) : null}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
          ) : null}
        </div>
      ) : (
        <InteractiveSankeySvg data={data} />
      )}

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
