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

  return (
    <figure className="chart pie-chart" aria-label={seriesName}>
      <figcaption className="chart-caption">{seriesName}</figcaption>
      <div className="pie-body">
        <svg viewBox="0 0 220 220" className="pie-svg" aria-hidden="true">
          {slices.map((slice) => (
            <path key={slice.name} d={slice.path} fill={slice.color} />
          ))}
          <circle cx={cx} cy={cy} r="42" fill="var(--paper)" />
        </svg>
        <ul className="pie-legend">
          {slices.map((slice) => (
            <li key={slice.name}>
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

  return (
    <figure className="chart line-chart" aria-label={seriesName}>
      <figcaption className="chart-caption">{seriesName}</figcaption>
      <svg viewBox={`0 0 ${width} ${height}`} className="line-svg" role="img">
        <line
          x1={padX}
          y1={height - padBottom}
          x2={width - padX}
          y2={height - padBottom}
          stroke="var(--line-strong)"
          strokeWidth="1"
        />
        <polyline fill="none" stroke="var(--accent)" strokeWidth="3" points={polyline} />
        {points.map((point) => (
          <g key={point.name}>
            <circle cx={point.x} cy={point.y} r="4.5" fill="var(--copper)" />
            <text x={point.x} y={Math.max(12, point.y - 8)} textAnchor="middle" className="line-val">
              {formatValue(point.value, suffix)}
            </text>
            <text x={point.x} y={height - 8} textAnchor="middle" className="line-label">
              {point.name}
            </text>
          </g>
        ))}
      </svg>
      <ul className="line-legend">
        {points.map((point) => (
          <li key={point.name}>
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

      <div className="chart-svg-scroll">
        <svg viewBox={`0 0 ${width} ${height}`} className="combo-svg" role="img">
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

          {/* Bars */}
          {items.map((it) => (
            <g key={`bar-${it.cat}`}>
              <rect
                x={it.cx - barW / 2}
                y={it.barTop}
                width={barW}
                height={it.barH}
                rx="4"
                fill={it.bv < 0 ? "var(--copper-soft)" : "var(--accent)"}
                stroke={it.bv < 0 ? "var(--copper)" : "none"}
                opacity="0.88"
              />
              <text x={it.cx} y={height - 10} textAnchor="middle" className="line-label">
                {it.cat}
              </text>
            </g>
          ))}

          {/* Line overlay */}
          <polyline fill="none" stroke="var(--copper)" strokeWidth="2.6" strokeLinejoin="round" points={polyline} />
          {items.map((it) => (
            <g key={`pt-${it.cat}`}>
              <circle cx={it.cx} cy={it.lineY} r="4" fill="var(--surface)" stroke="var(--copper)" strokeWidth="2.2" />
              <text x={it.cx} y={Math.max(13, it.lineY - 9)} textAnchor="middle" className="combo-line-val">
                {formatValue(it.lv, lineSuffix)}
              </text>
            </g>
          ))}
        </svg>
      </div>

      <ul className="combo-summary-grid">
        {items.map((it) => (
          <li key={it.cat}>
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

      <div className="chart-svg-scroll">
        <svg viewBox={`0 0 ${width} ${height}`} className="stacked-svg" role="img">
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
            let cursorY = height - padBottom;
            return (
              <g key={cat}>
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

/** Peer Valuation Quadrant / Scatter plot (e.g. Growth vs Forward P/E). */
export function ScatterChart({
  data,
  fallbackTitle,
}: {
  data: ScatterChartData;
  fallbackTitle: string;
}) {
  const { xLabel, xSuffix = "", yLabel, ySuffix = "", xMid, yMid, quadrants, points } = data;
  const caption = data.caption ?? fallbackTitle;
  const width = 560;
  const height = 290;
  const padLeft = 52;
  const padRight = 28;
  const padTop = 26;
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
  const xPad = (xMaxRaw - xMinRaw || Math.abs(xMaxRaw) || 10) * 0.18;
  const yPad = (yMaxRaw - yMinRaw || Math.abs(yMaxRaw) || 10) * 0.18;
  const xMin = xMinRaw - xPad;
  const xMax = xMaxRaw + xPad;
  const yMin = yMinRaw - yPad;
  const yMax = yMaxRaw + yPad;

  const toX = (v: number) => padLeft + ((v - xMin) / (xMax - xMin || 1)) * plotW;
  const toY = (v: number) => padTop + (1 - (v - yMin) / (yMax - yMin || 1)) * plotH;

  const maxSize = Math.max(...points.map((p) => p.size ?? 1), 1);

  return (
    <figure className="chart scatter-chart" aria-label={caption}>
      <figcaption className="chart-caption">{caption}</figcaption>
      <div className="chart-svg-scroll">
        <svg viewBox={`0 0 ${width} ${height}`} className="scatter-svg" role="img">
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

          {/* Points */}
          {points.map((pt) => {
            const cx = toX(pt.x);
            const cy = toY(pt.y);
            const r = pt.size ? 5.5 + (Math.sqrt(pt.size / maxSize) * 7) : pt.highlight ? 7.5 : 5.5;
            return (
              <g key={pt.label}>
                <circle
                  cx={cx}
                  cy={cy}
                  r={r}
                  fill={pt.highlight ? "var(--accent)" : "var(--copper)"}
                  fillOpacity={pt.highlight ? "0.92" : "0.72"}
                  stroke={pt.highlight ? "var(--ink)" : "var(--surface)"}
                  strokeWidth={pt.highlight ? "2" : "1.5"}
                />
                <text
                  x={cx}
                  y={cy - r - 5}
                  textAnchor="middle"
                  className={pt.highlight ? "scatter-label is-focus" : "scatter-label"}
                >
                  {pt.label}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <ul className="combo-summary-grid">
        {points.map((pt) => (
          <li key={pt.label} className={pt.highlight ? "is-focus" : undefined}>
            <span className="chart-name">{pt.label}</span>
            <span className="chart-value">
              {formatValue(pt.x, xSuffix)} / {formatValue(pt.y, ySuffix)}
              {pt.note ? <span className="muted-inline"> · {pt.note}</span> : null}
            </span>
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
