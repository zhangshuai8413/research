"use client";

import { useState } from "react";
import type {
  ChartKind,
  ComboChartData,
  ScatterChartData,
  StackedChartData,
} from "@/lib/types";

const palette = [
  "var(--chart-1)",
  "var(--chart-2)",
  "var(--chart-3)",
  "var(--chart-4)",
  "var(--chart-5)",
  "var(--chart-6)",
];

const numberFormatter = new Intl.NumberFormat("en-US", { maximumFractionDigits: 2 });

function formatValue(value: number, suffix: string) {
  const sign = value < 0 ? "−" : "";
  return `${sign}${numberFormatter.format(Math.abs(value))}${suffix}`;
}

export function Chart({
  kind = "bar",
  categories,
  values,
  seriesName,
  suffix,
  comboChart,
  stackedChart,
  scatterChart,
}: {
  kind?: ChartKind;
  categories: string[];
  values: number[];
  seriesName: string;
  suffix: string;
  comboChart?: ComboChartData;
  stackedChart?: StackedChartData;
  scatterChart?: ScatterChartData;
}) {
  if (kind === "combo" && comboChart) return <ComboChart data={comboChart} fallbackTitle={seriesName} />;
  if (kind === "stacked" && stackedChart) return <StackedBarChart data={stackedChart} fallbackTitle={seriesName} />;
  if (kind === "scatter" && scatterChart) return <ScatterChart data={scatterChart} fallbackTitle={seriesName} />;
  if (kind === "pie") return <PieChart categories={categories} values={values} seriesName={seriesName} suffix={suffix} />;
  if (kind === "line") return <LineChart categories={categories} values={values} seriesName={seriesName} suffix={suffix} />;
  return <BarChart categories={categories} values={values} seriesName={seriesName} suffix={suffix} />;
}

function BarChart({
  categories,
  values,
  seriesName,
  suffix,
}: {
  categories: string[];
  values: number[];
  seriesName: string;
  suffix: string;
}) {
  const max = Math.max(...values.map((value) => Math.abs(value)), 1);
  return (
    <figure className="chart" aria-label={seriesName}>
      <figcaption className="chart-caption">{seriesName}</figcaption>
      {categories.map((name, index) => {
        const value = values[index] ?? 0;
        const width = `${(Math.abs(value) / max) * 100}%`;
        return (
          <div className="chart-row" key={name}>
            <div className="chart-name">{name}</div>
            <div className="track" aria-hidden="true">
              <div className={value < 0 ? "bar neg" : "bar"} style={{ width }} />
            </div>
            <div className="chart-value">{formatValue(value, suffix)}</div>
          </div>
        );
      })}
    </figure>
  );
}

function PieChart({
  categories,
  values,
  seriesName,
  suffix,
}: {
  categories: string[];
  values: number[];
  seriesName: string;
  suffix: string;
}) {
  const [activeIdx, setActiveIdx] = useState<number | null>(null);
  const total = values.reduce((sum, value) => sum + Math.abs(value), 0) || 1;
  const cx = 110;
  const cy = 110;
  const r = 78;
  let angle = -Math.PI / 2;
  const slices = values.map((value, index) => {
    const portion = Math.abs(value) / total;
    const sweep = portion * Math.PI * 2;
    const start = angle;
    const end = angle + sweep;
    angle = end;
    const large = sweep > Math.PI ? 1 : 0;
    const x1 = cx + r * Math.cos(start);
    const y1 = cy + r * Math.sin(start);
    const x2 = cx + r * Math.cos(end);
    const y2 = cy + r * Math.sin(end);
    const path =
      portion >= 0.999
        ? `M ${cx} ${cy - r} A ${r} ${r} 0 1 1 ${cx - 0.01} ${cy - r} Z`
        : `M ${cx} ${cy} L ${x1} ${y1} A ${r} ${r} 0 ${large} 1 ${x2} ${y2} Z`;
    return {
      path,
      color: palette[index % palette.length],
      name: categories[index] ?? String(index),
      value,
      portion,
    };
  });
  const activeSlice = activeIdx !== null ? slices[activeIdx] : null;

  return (
    <figure className="chart pie-chart" aria-label={seriesName}>
      <figcaption className="chart-caption">{seriesName}</figcaption>
      <div className="pie-body">
        <svg
          viewBox="0 0 220 220"
          className="pie-svg"
          aria-hidden="true"
          onMouseLeave={() => setActiveIdx(null)}
        >
          {slices.map((slice, idx) => (
            <path
              key={slice.name}
              d={slice.path}
              fill={slice.color}
              opacity={activeIdx === null || activeIdx === idx ? 1 : 0.42}
              style={{ cursor: "pointer", transition: "opacity 140ms ease" }}
              onMouseEnter={() => setActiveIdx(idx)}
              onClick={() => setActiveIdx(activeIdx === idx ? null : idx)}
            />
          ))}
          <circle cx={cx} cy={cy} r="42" fill="var(--paper)" />
          {activeSlice ? (
            <>
              <text x={cx} y={cy - 3} textAnchor="middle" className="pie-center-pct">
                {Math.round(activeSlice.portion * 100)}%
              </text>
              <text x={cx} y={cy + 14} textAnchor="middle" className="pie-center-val">
                {formatValue(activeSlice.value, suffix)}
              </text>
            </>
          ) : null}
        </svg>
        <ul className="pie-legend">
          {slices.map((slice, idx) => (
            <li
              key={slice.name}
              className={activeIdx === idx ? "is-chart-active" : undefined}
              onMouseEnter={() => setActiveIdx(idx)}
              onMouseLeave={() => setActiveIdx(null)}
              onClick={() => setActiveIdx(activeIdx === idx ? null : idx)}
            >
              <span className="swatch" style={{ background: slice.color }} />
              <span className="chart-name">{slice.name}</span>
              <span className="chart-value">
                {formatValue(slice.value, suffix)}
                <span className="muted-inline"> · {Math.round(slice.portion * 100)}%</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </figure>
  );
}

function LineChart({
  categories,
  values,
  seriesName,
  suffix,
}: {
  categories: string[];
  values: number[];
  seriesName: string;
  suffix: string;
}) {
  const [activeIdx, setActiveIdx] = useState<number | null>(null);
  const width = 320;
  const height = 160;
  const padX = 28;
  const padTop = 18;
  const padBottom = 28;
  const min = Math.min(...values, 0);
  const max = Math.max(...values, 1);
  const span = max - min || 1;
  const points = values.map((value, index) => {
    const x =
      categories.length <= 1
        ? width / 2
        : padX + (index / (categories.length - 1)) * (width - padX * 2);
    const y = padTop + (1 - (value - min) / span) * (height - padTop - padBottom);
    return { x, y, value, name: categories[index] ?? String(index) };
  });
  const polyline = points.map((point) => `${point.x},${point.y}`).join(" ");
  const activePoint = activeIdx !== null ? points[activeIdx] : null;

  return (
    <figure className="chart line-chart" aria-label={seriesName}>
      <div className="chart-head-row">
        <figcaption className="chart-caption">{seriesName}</figcaption>
        {activePoint ? (
          <div className="chart-live-readout" aria-live="polite">
            <strong>{activePoint.name}</strong>
            <span>{formatValue(activePoint.value, suffix)}</span>
          </div>
        ) : null}
      </div>
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="line-svg"
        role="img"
        onMouseLeave={() => setActiveIdx(null)}
      >
        <line
          x1={padX}
          y1={height - padBottom}
          x2={width - padX}
          y2={height - padBottom}
          stroke="var(--line-strong)"
          strokeWidth="1"
        />
        {activePoint ? (
          <line
            x1={activePoint.x}
            y1={padTop}
            x2={activePoint.x}
            y2={height - padBottom}
            stroke="var(--copper)"
            strokeDasharray="3 3"
            strokeWidth="1"
            opacity="0.7"
          />
        ) : null}
        <polyline fill="none" stroke="var(--accent)" strokeWidth="3" points={polyline} />
        {points.map((point, idx) => {
          const isActive = activeIdx === idx;
          return (
            <g
              key={point.name}
              style={{ cursor: "pointer" }}
              onMouseEnter={() => setActiveIdx(idx)}
              onClick={() => setActiveIdx(isActive ? null : idx)}
            >
              <circle cx={point.x} cy={point.y} r="14" fill="transparent" />
              <circle
                cx={point.x}
                cy={point.y}
                r={isActive ? "6.2" : "4.5"}
                fill={isActive ? "var(--accent)" : "var(--copper)"}
                stroke={isActive ? "var(--surface)" : "none"}
                strokeWidth={isActive ? "2" : "0"}
              />
              <text x={point.x} y={Math.max(12, point.y - 8)} textAnchor="middle" className="line-val">
                {formatValue(point.value, suffix)}
              </text>
              <text x={point.x} y={height - 8} textAnchor="middle" className="line-label">
                {point.name}
              </text>
            </g>
          );
        })}
      </svg>
      <ul className="line-legend">
        {points.map((point, idx) => (
          <li
            key={point.name}
            className={activeIdx === idx ? "is-chart-active" : undefined}
            onMouseEnter={() => setActiveIdx(idx)}
            onMouseLeave={() => setActiveIdx(null)}
            onClick={() => setActiveIdx(activeIdx === idx ? null : idx)}
          >
            <span className="chart-name">{point.name}</span>
            <span className="chart-value">{formatValue(point.value, suffix)}</span>
          </li>
        ))}
      </ul>
    </figure>
  );
}

/** Dual-axis Bar + Line combo chart (e.g. Revenue bars + Gross Margin % line). */
export function ComboChart({
  data,
  fallbackTitle,
}: {
  data: ComboChartData;
  fallbackTitle: string;
}) {
  const [activeIdx, setActiveIdx] = useState<number | null>(null);
  const { categories, barName, barValues, barSuffix, lineName, lineValues, lineSuffix } = data;
  const caption = data.caption ?? fallbackTitle;
  const count = Math.max(categories.length, 1);
  const width = 580;
  const height = 250;
  const padLeft = 66;
  const padRight = 54;
  const padTop = 26;
  const padBottom = 34;
  const plotW = width - padLeft - padRight;
  const plotH = height - padTop - padBottom;

  const barMin = Math.min(0, ...barValues);
  const barMax = Math.max(0, ...barValues, 1);
  const barSpan = barMax - barMin || 1;
  const barZeroY = padTop + ((barMax - 0) / barSpan) * plotH;

  const lineMinRaw = Math.min(...lineValues);
  const lineMaxRaw = Math.max(...lineValues);
  const linePad = (lineMaxRaw - lineMinRaw || Math.abs(lineMaxRaw) || 10) * 0.18;
  const lineMin = lineMinRaw - linePad;
  const lineMax = lineMaxRaw + linePad;
  const lineSpan = lineMax - lineMin || 1;

  const slotW = plotW / count;
  const barW = Math.min(Math.max(slotW * 0.44, 14), 44);

  const items = categories.map((cat, i) => {
    const bv = barValues[i] ?? 0;
    const lv = lineValues[i] ?? 0;
    const cx = padLeft + slotW * (i + 0.5);
    const barYVal = padTop + ((barMax - bv) / barSpan) * plotH;
    const barTop = Math.min(barYVal, barZeroY);
    const barH = Math.max(Math.abs(barZeroY - barYVal), 2);
    const lineY = padTop + ((lineMax - lv) / lineSpan) * plotH;
    return { cat, bv, lv, cx, barTop, barH, lineY };
  });

  const polyline = items.map((it) => `${it.cx},${it.lineY}`).join(" ");
  const activeItem = activeIdx !== null ? items[activeIdx] : null;

  return (
    <figure className="chart combo-chart" aria-label={caption}>
      <div className="chart-head-row">
        <figcaption className="chart-caption">{caption}</figcaption>
        <div className="chart-series-legend" aria-hidden="true">
          <span>
            <i className="legend-bar-swatch" />
            {barName}
          </span>
          <span>
            <i className="legend-line-swatch" />
            {lineName}
          </span>
        </div>
      </div>

      {activeItem ? (
        <div className="chart-live-readout is-block" aria-live="polite">
          <strong>{activeItem.cat}</strong>
          <span>
            {barName}: <b>{formatValue(activeItem.bv, barSuffix)}</b>
          </span>
          <span>
            {lineName}: <b>{formatValue(activeItem.lv, lineSuffix)}</b>
          </span>
        </div>
      ) : null}

      <div className="chart-svg-scroll">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="combo-svg"
          role="img"
          onMouseLeave={() => setActiveIdx(null)}
        >
          {/* Horizontal reference grid */}
          {[0, 0.5, 1].map((t) => {
            const y = padTop + t * plotH;
            const leftTick = barMax - t * barSpan;
            const rightTick = lineMax - t * lineSpan;
            return (
              <g key={t}>
                <line x1={padLeft} y1={y} x2={width - padRight} y2={y} stroke="var(--line-subtle)" strokeWidth="1" />
                <text x={padLeft - 6} y={y + 3.5} textAnchor="end" className="axis-tick">
                  {formatValue(Math.round(leftTick * 10) / 10, barSuffix)}
                </text>
                <text x={width - padRight + 6} y={y + 3.5} textAnchor="start" className="axis-tick is-right">
                  {formatValue(Math.round(rightTick * 10) / 10, lineSuffix)}
                </text>
              </g>
            );
          })}

          {/* Zero baseline */}
          <line x1={padLeft} y1={barZeroY} x2={width - padRight} y2={barZeroY} stroke="var(--line-strong)" strokeWidth="1.2" />

          {/* Hover bands & Bars */}
          {items.map((it, idx) => {
            const isActive = activeIdx === idx;
            return (
              <g
                key={`bar-${it.cat}`}
                style={{ cursor: "pointer" }}
                onMouseEnter={() => setActiveIdx(idx)}
                onClick={() => setActiveIdx(isActive ? null : idx)}
              >
                <rect
                  x={it.cx - slotW / 2}
                  y={padTop}
                  width={slotW}
                  height={plotH}
                  fill={isActive ? "var(--accent-soft)" : "transparent"}
                  opacity={isActive ? "0.45" : "0"}
                />
                <rect
                  x={it.cx - barW / 2}
                  y={it.barTop}
                  width={barW}
                  height={it.barH}
                  rx="4"
                  fill={it.bv < 0 ? "var(--copper-soft)" : "var(--accent)"}
                  stroke={it.bv < 0 ? "var(--copper)" : "none"}
                  opacity={activeIdx === null || isActive ? "0.9" : "0.42"}
                />
                <text x={it.cx} y={height - 10} textAnchor="middle" className="line-label">
                  {it.cat}
                </text>
              </g>
            );
          })}

          {/* Line overlay */}
          <polyline fill="none" stroke="var(--copper)" strokeWidth="2.6" strokeLinejoin="round" points={polyline} />
          {items.map((it, idx) => {
            const isActive = activeIdx === idx;
            return (
              <g
                key={`pt-${it.cat}`}
                style={{ cursor: "pointer" }}
                onMouseEnter={() => setActiveIdx(idx)}
                onClick={() => setActiveIdx(isActive ? null : idx)}
              >
                <circle
                  cx={it.cx}
                  cy={it.lineY}
                  r={isActive ? "5.8" : "4"}
                  fill={isActive ? "var(--copper)" : "var(--surface)"}
                  stroke="var(--copper)"
                  strokeWidth="2.2"
                />
                <text x={it.cx} y={Math.max(13, it.lineY - 9)} textAnchor="middle" className="combo-line-val">
                  {formatValue(it.lv, lineSuffix)}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <ul className="combo-summary-grid">
        {items.map((it, idx) => (
          <li
            key={it.cat}
            className={activeIdx === idx ? "is-chart-active" : undefined}
            onMouseEnter={() => setActiveIdx(idx)}
            onMouseLeave={() => setActiveIdx(null)}
            onClick={() => setActiveIdx(activeIdx === idx ? null : idx)}
          >
            <span className="chart-name">{it.cat}</span>
            <span className="chart-value">
              {formatValue(it.bv, barSuffix)}
              <span className="muted-inline"> · {formatValue(it.lv, lineSuffix)}</span>
            </span>
          </li>
        ))}
      </ul>
    </figure>
  );
}

/** Multi-period Stacked Bar chart (e.g. Segment revenue mix across quarters/years). */
export function StackedBarChart({
  data,
  fallbackTitle,
}: {
  data: StackedChartData;
  fallbackTitle: string;
}) {
  const [activeCol, setActiveCol] = useState<number | null>(null);
  const { categories, series, suffix, asPercent } = data;
  const caption = data.caption ?? fallbackTitle;
  const count = Math.max(categories.length, 1);
  const width = 560;
  const height = 248;
  const padLeft = 48;
  const padRight = 20;
  const padTop = 24;
  const padBottom = 34;
  const plotW = width - padLeft - padRight;
  const plotH = height - padTop - padBottom;

  const totals = categories.map((_, ci) =>
    series.reduce((sum, s) => sum + Math.max(s.values[ci] ?? 0, 0), 0),
  );
  const maxVal = asPercent ? 100 : Math.max(...totals, 1);
  const slotW = plotW / count;
  const barW = Math.min(Math.max(slotW * 0.48, 16), 48);

  return (
    <figure className="chart stacked-chart" aria-label={caption}>
      <div className="chart-head-row">
        <figcaption className="chart-caption">{caption}</figcaption>
        <div className="chart-series-legend" aria-hidden="true">
          {series.map((s, si) => (
            <span key={s.name}>
              <i className="legend-dot" style={{ background: palette[si % palette.length] }} />
              {s.name}
            </span>
          ))}
        </div>
      </div>

      {activeCol !== null && categories[activeCol] ? (
        <div className="chart-live-readout is-block" aria-live="polite">
          <strong>{categories[activeCol]}</strong>
          {series.map((s, si) => {
            const raw = Math.max(s.values[activeCol] ?? 0, 0);
            const pct = totals[activeCol] ? Math.round((raw / totals[activeCol]) * 100) : 0;
            return (
              <span key={s.name} className="chart-live-item">
                <i className="legend-dot" style={{ background: palette[si % palette.length] }} />
                {s.name}: <b>{formatValue(raw, suffix)}</b> ({pct}%)
              </span>
            );
          })}
        </div>
      ) : null}

      <div className="chart-svg-scroll">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="stacked-svg"
          role="img"
          onMouseLeave={() => setActiveCol(null)}
        >
          {[0, 0.5, 1].map((t) => {
            const y = padTop + t * plotH;
            const tickVal = maxVal * (1 - t);
            return (
              <g key={t}>
                <line x1={padLeft} y1={y} x2={width - padRight} y2={y} stroke="var(--line-subtle)" strokeWidth="1" />
                <text x={padLeft - 6} y={y + 3.5} textAnchor="end" className="axis-tick">
                  {formatValue(Math.round(tickVal * 10) / 10, asPercent ? "%" : suffix)}
                </text>
              </g>
            );
          })}
          <line x1={padLeft} y1={height - padBottom} x2={width - padRight} y2={height - padBottom} stroke="var(--line-strong)" strokeWidth="1.2" />

          {categories.map((cat, ci) => {
            const cx = padLeft + slotW * (ci + 0.5);
            const colTotal = totals[ci] || 1;
            const isActive = activeCol === ci;
            let cursorY = height - padBottom;
            return (
              <g
                key={cat}
                style={{ cursor: "pointer" }}
                onMouseEnter={() => setActiveCol(ci)}
                onClick={() => setActiveCol(isActive ? null : ci)}
              >
                <rect
                  x={cx - slotW / 2}
                  y={padTop}
                  width={slotW}
                  height={plotH}
                  fill={isActive ? "var(--accent-soft)" : "transparent"}
                  opacity={isActive ? "0.4" : "0"}
                />
                {series.map((s, si) => {
                  const raw = Math.max(s.values[ci] ?? 0, 0);
                  const norm = asPercent ? (raw / colTotal) * 100 : raw;
                  const segH = (norm / maxVal) * plotH;
                  cursorY -= segH;
                  return (
                    <rect
                      key={`${cat}-${s.name}`}
                      x={cx - barW / 2}
                      y={cursorY}
                      width={barW}
                      height={Math.max(segH, 0)}
                      fill={palette[si % palette.length]}
                      opacity={activeCol === null || isActive ? "1" : "0.45"}
                    >
                      <title>{`${cat} · ${s.name}: ${formatValue(raw, suffix)}`}</title>
                    </rect>
                  );
                })}
                <text x={cx} y={Math.max(13, cursorY - 6)} textAnchor="middle" className="line-val">
                  {asPercent ? "100%" : formatValue(totals[ci], suffix)}
                </text>
                <text x={cx} y={height - 10} textAnchor="middle" className="line-label">
                  {cat}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
    </figure>
  );
}

/** Estimate SVG label pixel width (accounting for wider CJK glyphs). */
function estimateLabelWidth(text: string, fontSize = 11): number {
  let w = 0;
  for (const ch of text) {
    w += ch.charCodeAt(0) > 255 ? fontSize * 1.02 : fontSize * 0.62;
  }
  return w;
}

/** Peer Valuation Quadrant / Scatter plot (e.g. Growth vs Forward P/E). */
export function ScatterChart({
  data,
  fallbackTitle,
}: {
  data: ScatterChartData;
  fallbackTitle: string;
}) {
  const [activeIdx, setActiveIdx] = useState<number | null>(null);
  const { xLabel, xSuffix = "", yLabel, ySuffix = "", xMid, yMid, quadrants, points } = data;
  const caption = data.caption ?? fallbackTitle;
  const width = 560;
  const height = 318;
  const padLeft = 54;
  const padRight = 28;
  const padTop = 24;
  const padBottom = 42;
  const plotW = width - padLeft - padRight;
  const plotH = height - padTop - padBottom;

  const xs = points.map((p) => p.x);
  const ys = points.map((p) => p.y);
  if (typeof xMid === "number") xs.push(xMid);
  if (typeof yMid === "number") ys.push(yMid);
  const xMinRaw = Math.min(...xs);
  const xMaxRaw = Math.max(...xs);
  const yMinRaw = Math.min(...ys);
  const yMaxRaw = Math.max(...ys);
  const xSpan = xMaxRaw - xMinRaw || Math.abs(xMaxRaw) || 10;
  const ySpan = yMaxRaw - yMinRaw || Math.abs(yMaxRaw) || 10;
  const xPad = xSpan * 0.2;
  const yPadTop = ySpan * 0.28;
  const yPadBottom = ySpan * 0.24;
  const xMin = xMinRaw - xPad;
  const xMax = xMaxRaw + xPad;
  const yMin = yMinRaw - yPadBottom;
  const yMax = yMaxRaw + yPadTop;

  const toX = (v: number) => padLeft + ((v - xMin) / (xMax - xMin || 1)) * plotW;
  const toY = (v: number) => padTop + (1 - (v - yMin) / (yMax - yMin || 1)) * plotH;

  const maxSize = Math.max(...points.map((p) => p.size ?? 1), 1);

  const circles = points.map((pt) => {
    const cx = toX(pt.x);
    const cy = toY(pt.y);
    const r = pt.size ? 5.5 + Math.sqrt(pt.size / maxSize) * 7 : pt.highlight ? 7.5 : 5.5;
    return { pt, cx, cy, r };
  });

  // Protected bounding boxes for the 4 quadrant corner labels
  type Rect = { x1: number; y1: number; x2: number; y2: number };
  const quadBoxes: Rect[] = quadrants
    ? [
        { x1: padLeft + plotW - estimateLabelWidth(quadrants[0], 10.5) - 12, y1: padTop + 4, x2: padLeft + plotW - 4, y2: padTop + 22 },
        { x1: padLeft + 4, y1: padTop + 4, x2: padLeft + estimateLabelWidth(quadrants[1], 10.5) + 12, y2: padTop + 22 },
        { x1: padLeft + 4, y1: padTop + plotH - 22, x2: padLeft + estimateLabelWidth(quadrants[2], 10.5) + 12, y2: padTop + plotH - 4 },
        { x1: padLeft + plotW - estimateLabelWidth(quadrants[3], 10.5) - 12, y1: padTop + plotH - 22, x2: padLeft + plotW - 4, y2: padTop + plotH - 4 },
      ]
    : [];

  const rectOverlapArea = (a: Rect, b: Rect) => {
    const ox = Math.max(0, Math.min(a.x2, b.x2) - Math.max(a.x1, b.x1));
    const oy = Math.max(0, Math.min(a.y2, b.y2) - Math.max(a.y1, b.y1));
    return ox * oy;
  };

  // Collision-aware label placement (evaluates top / bottom / left / right)
  const placedBoxes: Rect[] = [];
  const labelLayouts = circles.map(({ pt, cx, cy, r }, idx) => {
    const w = estimateLabelWidth(pt.label, 11) + 6;
    const h = 14;
    const gap = 6;
    type Candidate = { x: number; y: number; anchor: "middle" | "start" | "end"; box: Rect; bias: number };
    const candidates: Candidate[] = [
      {
        x: cx,
        y: cy - r - gap,
        anchor: "middle",
        box: { x1: cx - w / 2, y1: cy - r - gap - h + 2, x2: cx + w / 2, y2: cy - r - gap + 2 },
        bias: 0,
      },
      {
        x: cx,
        y: cy + r + gap + 10,
        anchor: "middle",
        box: { x1: cx - w / 2, y1: cy + r + gap - 1, x2: cx + w / 2, y2: cy + r + gap + h - 1 },
        bias: 1.5,
      },
      {
        x: cx - r - gap,
        y: cy + 4,
        anchor: "end",
        box: { x1: cx - r - gap - w, y1: cy - h / 2, x2: cx - r - gap, y2: cy + h / 2 },
        bias: 2.5,
      },
      {
        x: cx + r + gap,
        y: cy + 4,
        anchor: "start",
        box: { x1: cx + r + gap, y1: cy - h / 2, x2: cx + r + gap + w, y2: cy + h / 2 },
        bias: 2.5,
      },
      {
        x: cx + r + 3,
        y: cy - r - 3,
        anchor: "start",
        box: { x1: cx + r + 3, y1: cy - r - 3 - h + 2, x2: cx + r + 3 + w, y2: cy - r - 1 },
        bias: 3.5,
      },
      {
        x: cx - r - 3,
        y: cy - r - 3,
        anchor: "end",
        box: { x1: cx - r - 3 - w, y1: cy - r - 3 - h + 2, x2: cx - r - 3, y2: cy - r - 1 },
        bias: 3.5,
      },
      {
        x: cx + r + 3,
        y: cy + r + 11,
        anchor: "start",
        box: { x1: cx + r + 3, y1: cy + r + 1, x2: cx + r + 3 + w, y2: cy + r + 1 + h },
        bias: 3.5,
      },
      {
        x: cx - r - 3,
        y: cy + r + 11,
        anchor: "end",
        box: { x1: cx - r - 3 - w, y1: cy + r + 1, x2: cx - r - 3, y2: cy + r + 1 + h },
        bias: 3.5,
      },
    ];

    let best = candidates[0];
    let bestScore = Infinity;

    for (const cand of candidates) {
      let score = cand.bias;
      if (cand.box.x1 < padLeft + 4) score += (padLeft + 4 - cand.box.x1) * 40;
      if (cand.box.x2 > padLeft + plotW - 4) score += (cand.box.x2 - (padLeft + plotW - 4)) * 40;
      if (cand.box.y1 < padTop + 4) score += (padTop + 4 - cand.box.y1) * 50;
      if (cand.box.y2 > padTop + plotH - 4) score += (cand.box.y2 - (padTop + plotH - 4)) * 50;

      for (const qb of quadBoxes) {
        score += rectOverlapArea(cand.box, qb) * 18;
      }

      for (let j = 0; j < circles.length; j++) {
        if (j === idx) continue;
        const c = circles[j];
        const cb: Rect = { x1: c.cx - c.r - 4, y1: c.cy - c.r - 4, x2: c.cx + c.r + 4, y2: c.cy + c.r + 4 };
        score += rectOverlapArea(cand.box, cb) * 35;
      }

      for (const pb of placedBoxes) {
        score += rectOverlapArea(cand.box, pb) * 30;
      }

      if (score < bestScore) {
        bestScore = score;
        best = cand;
      }
    }

    placedBoxes.push(best.box);
    return best;
  });

  const activeCircle = activeIdx !== null ? circles[activeIdx] : null;

  return (
    <figure className="chart scatter-chart" aria-label={caption}>
      <figcaption className="chart-caption">{caption}</figcaption>
      {activeCircle ? (
        <div className="chart-live-readout is-block" aria-live="polite">
          <strong>{activeCircle.pt.label}</strong>
          <span>
            {xLabel}: <b>{formatValue(activeCircle.pt.x, xSuffix)}</b>
          </span>
          <span>
            {yLabel}: <b>{formatValue(activeCircle.pt.y, ySuffix)}</b>
          </span>
          {activeCircle.pt.note ? <span className="muted-inline">· {activeCircle.pt.note}</span> : null}
        </div>
      ) : null}
      <div className="chart-svg-scroll">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="scatter-svg"
          role="img"
          onMouseLeave={() => setActiveIdx(null)}
        >
          <rect x={padLeft} y={padTop} width={plotW} height={plotH} fill="var(--surface)" stroke="var(--line)" rx="6" />

          {/* Quadrant crosshairs */}
          {typeof xMid === "number" ? (
            <line
              x1={toX(xMid)}
              y1={padTop}
              x2={toX(xMid)}
              y2={padTop + plotH}
              stroke="var(--line-strong)"
              strokeDasharray="4 4"
            />
          ) : null}
          {typeof yMid === "number" ? (
            <line
              x1={padLeft}
              y1={toY(yMid)}
              x2={padLeft + plotW}
              y2={toY(yMid)}
              stroke="var(--line-strong)"
              strokeDasharray="4 4"
            />
          ) : null}

          {/* Active point guides */}
          {activeCircle ? (
            <>
              <line
                x1={activeCircle.cx}
                y1={activeCircle.cy}
                x2={activeCircle.cx}
                y2={padTop + plotH}
                stroke="var(--accent)"
                strokeDasharray="2 3"
                strokeWidth="1.2"
                opacity="0.7"
              />
              <line
                x1={padLeft}
                y1={activeCircle.cy}
                x2={activeCircle.cx}
                y2={activeCircle.cy}
                stroke="var(--accent)"
                strokeDasharray="2 3"
                strokeWidth="1.2"
                opacity="0.7"
              />
            </>
          ) : null}

          {/* Quadrant labels */}
          {quadrants ? (
            <>
              <text x={padLeft + plotW - 8} y={padTop + 16} textAnchor="end" className="quad-label">
                {quadrants[0]}
              </text>
              <text x={padLeft + 8} y={padTop + 16} textAnchor="start" className="quad-label">
                {quadrants[1]}
              </text>
              <text x={padLeft + 8} y={padTop + plotH - 8} textAnchor="start" className="quad-label">
                {quadrants[2]}
              </text>
              <text x={padLeft + plotW - 8} y={padTop + plotH - 8} textAnchor="end" className="quad-label">
                {quadrants[3]}
              </text>
            </>
          ) : null}

          {/* Axis ticks */}
          {[xMinRaw, xMaxRaw].map((v, i) => (
            <text key={`xt-${i}`} x={toX(v)} y={height - 20} textAnchor="middle" className="axis-tick">
              {formatValue(Math.round(v * 10) / 10, xSuffix)}
            </text>
          ))}
          {[yMinRaw, yMaxRaw].map((v, i) => (
            <text key={`yt-${i}`} x={padLeft - 6} y={toY(v) + 3.5} textAnchor="end" className="axis-tick">
              {formatValue(Math.round(v * 10) / 10, ySuffix)}
            </text>
          ))}

          {/* Axis titles */}
          <text x={padLeft + plotW / 2} y={height - 4} textAnchor="middle" className="axis-title">
            {xLabel} →
          </text>
          <text
            x={14}
            y={padTop + plotH / 2}
            textAnchor="middle"
            transform={`rotate(-90 14 ${padTop + plotH / 2})`}
            className="axis-title"
          >
            {yLabel} →
          </text>

          {/* Circles */}
          {circles.map(({ pt, cx, cy, r }, idx) => {
            const isActive = activeIdx === idx;
            const dimmed = activeIdx !== null && !isActive;
            return (
              <g
                key={`c-${pt.label}`}
                style={{ cursor: "pointer" }}
                onMouseEnter={() => setActiveIdx(idx)}
                onClick={() => setActiveIdx(isActive ? null : idx)}
              >
                <circle cx={cx} cy={cy} r={Math.max(r + 6, 12)} fill="transparent" />
                <circle
                  cx={cx}
                  cy={cy}
                  r={isActive ? r + 2 : r}
                  fill={pt.highlight || isActive ? "var(--accent)" : "var(--copper)"}
                  fillOpacity={dimmed ? "0.28" : pt.highlight || isActive ? "0.96" : "0.78"}
                  stroke={pt.highlight || isActive ? "var(--ink)" : "var(--surface)"}
                  strokeWidth={pt.highlight || isActive ? "2" : "1.5"}
                />
              </g>
            );
          })}

          {/* Collision-aware labels rendered on top */}
          {circles.map(({ pt }, i) => {
            const pos = labelLayouts[i];
            const isActive = activeIdx === i;
            const dimmed = activeIdx !== null && !isActive;
            return (
              <text
                key={`t-${pt.label}`}
                x={pos.x}
                y={pos.y}
                textAnchor={pos.anchor}
                opacity={dimmed ? "0.38" : "1"}
                style={{ cursor: "pointer" }}
                onMouseEnter={() => setActiveIdx(i)}
                onClick={() => setActiveIdx(isActive ? null : i)}
                className={pt.highlight || isActive ? "scatter-label is-focus" : "scatter-label"}
              >
                {pt.label}
              </text>
            );
          })}
        </svg>
      </div>

      <ul className="scatter-summary-list">
        {points.map((pt, idx) => (
          <li
            key={pt.label}
            className={[
              pt.highlight ? "is-focus" : "",
              activeIdx === idx ? "is-chart-active" : "",
            ]
              .filter(Boolean)
              .join(" ") || undefined}
            onMouseEnter={() => setActiveIdx(idx)}
            onMouseLeave={() => setActiveIdx(null)}
            onClick={() => setActiveIdx(activeIdx === idx ? null : idx)}
          >
            <div className="scatter-summary-head">
              <span className="scatter-item-name">
                <span className={pt.highlight ? "scatter-dot is-focus" : "scatter-dot"} aria-hidden="true" />
                {pt.label}
              </span>
              <span className="scatter-item-metric">
                {formatValue(pt.x, xSuffix)} / {formatValue(pt.y, ySuffix)}
              </span>
            </div>
            {pt.note ? <p className="scatter-item-note">{pt.note}</p> : null}
          </li>
        ))}
      </ul>
    </figure>
  );
}

/** Compact inline SVG trendline for financial table cells. */
export function Sparkline({ values }: { values: number[] }) {
  if (!values.length) return null;
  const w = 68;
  const h = 20;
  const pad = 2.5;
  const min = Math.min(...values);
  const max = Math.max(...values);
  const span = max - min || 1;
  const pts = values.map((v, i) => {
    const x = values.length <= 1 ? w / 2 : pad + (i / (values.length - 1)) * (w - pad * 2);
    const y = pad + (1 - (v - min) / span) * (h - pad * 2);
    return { x, y };
  });
  const rising = values[values.length - 1] >= values[0];
  const stroke = rising ? "var(--accent)" : "var(--copper)";
  const last = pts[pts.length - 1];

  return (
    <svg className="sheet-sparkline" viewBox={`0 0 ${w} ${h}`} aria-hidden="true">
      <polyline
        fill="none"
        stroke={stroke}
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        points={pts.map((p) => `${p.x},${p.y}`).join(" ")}
      />
      <circle cx={last.x} cy={last.y} r="2.1" fill={stroke} />
    </svg>
  );
}
