import { Chart } from "@/components/Chart";
import { GlossaryText } from "@/components/GlossaryText";
import { chartOf, layoutOf } from "@/lib/chapter";
import type { Chapter, ChapterCopy, Locale } from "@/lib/types";

export function ChapterBody({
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
              <p className="thesis-judge">
                <GlossaryText text={point.judge} locale={locale} />
              </p>
            </div>
            {point.contrast ? (
              <div className="thesis-contrast" aria-hidden="true">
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
      <div className="matrix-wrap">
        <table className="matrix">
          <thead>
            <tr>
              <th scope="col">{locale === "zh" ? "维度" : "Dimension"}</th>
              {copy.matrix.headers.map((header) => (
                <th key={header} scope="col">
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {copy.matrix.rows.map((row) => (
              <tr key={row.label}>
                <th scope="row">{row.label}</th>
                {row.cells.map((cell, index) => (
                  <td key={`${row.label}-${index}`}>{cell}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }

  if (layout === "bridge" && copy.bridge) {
    let running = 0;
    const computed = copy.bridge.steps.map((step) => {
      let lo = 0;
      let hi = 0;
      if (step.kind === "base") {
        lo = 0;
        hi = Math.max(step.value, 0);
        running = step.value;
      } else if (step.kind === "add") {
        lo = Math.max(running, 0);
        running += step.value;
        hi = Math.max(running, lo);
      } else if (step.kind === "sub") {
        const next = running - Math.abs(step.value);
        lo = Math.max(next, 0);
        hi = Math.max(running, lo);
        running = next;
      } else {
        lo = 0;
        hi = Math.max(step.value, 0);
      }
      return { ...step, lo, hi };
    });
    const scaleMax = Math.max(...computed.map((item) => item.hi), 1);
    const hasSub = computed.some((item) => item.kind === "sub");
    const zh = locale === "zh";

    return (
      <figure className="bridge-card" aria-label={copy.bridge.caption}>
        <div className="bridge-top">
          <figcaption className="chart-caption">{copy.bridge.caption}</figcaption>
          <div className="bridge-legend" aria-hidden="true">
            <span><i className="bridge-dot is-base" />{zh ? "主业起点" : "Core base"}</span>
            <span><i className="bridge-dot is-add" />{zh ? "非经营增益" : "Non-op add"}</span>
            {hasSub ? <span><i className="bridge-dot is-sub" />{zh ? "扣减项" : "Deduction"}</span> : null}
            <span><i className="bridge-dot is-total" />{zh ? "合计口径" : "Total"}</span>
          </div>
        </div>
        <ol className="bridge-rows">
          {computed.map((item) => {
            const leftPct = Math.min((item.lo / scaleMax) * 100, 97);
            const rawWidthPct = ((item.hi - item.lo) / scaleMax) * 100;
            const widthPct = Math.min(Math.max(rawWidthPct, 3), 100 - leftPct);
            return (
              <li key={item.label} className={`bridge-row is-${item.kind}`}>
                <div className="bridge-head">
                  <span className="bridge-label">{item.label}</span>
                  <span className={`bridge-val is-${item.kind}`}>{item.display}</span>
                </div>
                <div className="bridge-track" aria-hidden="true">
                  <div
                    className={`bridge-bar is-${item.kind}`}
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
    const zh = locale === "zh";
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
              ? zh
                ? ["治理约束", "现实摩擦", "股东影响"]
                : ["Governance limit", "Friction", "Investor impact"]
              : (copy.flow?.kickers ??
                (zh
                  ? ["现状卡点", "合并拆墙", "提速结果"]
                  : ["Bottleneck", "Post-merger shift", "Acceleration"]));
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
                  <span className="flow-metric-tag">{zh ? "核对锚点" : "Anchor"}</span>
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
    const zh = locale === "zh";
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
                  <span className="scenario-kicker">{zh ? "前提：" : "Premise: "}</span>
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
    const zh = locale === "zh";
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
                <span className="horizon-unlock-tag">{zh ? "解锁前提" : "Unlock gate"}</span>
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

  return (
    <Chart
      kind={chartOf(chapter)}
      categories={copy.categories ?? []}
      values={chapter.values ?? []}
      seriesName={copy.seriesName ?? copy.title}
      suffix={copy.suffix ?? ""}
    />
  );
}
