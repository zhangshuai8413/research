const ink = "var(--ink)";
const green = "var(--accent)";
const copper = "var(--copper)";
const line = "var(--line-strong)";

/** Compact layout glyph for TOC / crumbs. */
export function LayoutGlyph({
  layout,
  chart,
}: {
  layout: string;
  chart?: string;
}) {
  const kind = layout === "chart" ? chart ?? "bar" : layout;
  return (
    <svg className="layout-glyph" viewBox="0 0 20 20" aria-hidden="true">
      {kind === "bar" ? (
        <>
          <rect x="3" y="11" width="3.5" height="6" rx="0.8" fill={green} />
          <rect x="8.5" y="7" width="3.5" height="10" rx="0.8" fill={copper} />
          <rect x="14" y="4" width="3.5" height="13" rx="0.8" fill={ink} />
        </>
      ) : null}
      {kind === "line" ? (
        <path d="M3 14 L7 10 L11 12 L17 5" fill="none" stroke={green} strokeWidth="2" strokeLinecap="round" />
      ) : null}
      {kind === "pie" ? (
        <>
          <circle cx="10" cy="10" r="7" fill="none" stroke={line} strokeWidth="2" />
          <path d="M10 10 L10 3 A7 7 0 0 1 16.5 13 Z" fill={copper} />
        </>
      ) : null}
      {kind === "thesis" ? (
        <>
          <rect x="3" y="4" width="14" height="4" rx="1" fill={green} />
          <rect x="3" y="10" width="10" height="2.5" rx="1" fill={line} />
          <rect x="3" y="14.5" width="12" height="2.5" rx="1" fill={line} />
        </>
      ) : null}
      {kind === "compare" ? (
        <>
          <rect x="2" y="4" width="7" height="12" rx="1.5" fill="none" stroke={green} strokeWidth="1.5" />
          <rect x="11" y="4" width="7" height="12" rx="1.5" fill="none" stroke={copper} strokeWidth="1.5" />
        </>
      ) : null}
      {kind === "timeline" ? (
        <>
          <line x1="4" y1="10" x2="16" y2="10" stroke={line} strokeWidth="2" />
          <circle cx="5" cy="10" r="2" fill={green} />
          <circle cx="10" cy="10" r="2" fill={copper} />
          <circle cx="15" cy="10" r="2" fill={ink} />
        </>
      ) : null}
      {kind === "matrix" ? (
        <>
          <rect x="3" y="4" width="14" height="12" rx="1.5" fill="none" stroke={green} strokeWidth="1.5" />
          <line x1="3" y1="8" x2="17" y2="8" stroke={line} strokeWidth="1.2" />
          <line x1="8" y1="4" x2="8" y2="16" stroke={line} strokeWidth="1.2" />
        </>
      ) : null}
      {kind === "bridge" ? (
        <>
          <rect x="3" y="10" width="3.5" height="7" rx="0.8" fill={green} />
          <rect x="8.2" y="6" width="3.5" height="4.5" rx="0.8" fill={copper} />
          <rect x="13.5" y="4" width="3.5" height="13" rx="0.8" fill={ink} />
        </>
      ) : null}
      {kind === "flow" ? (
        <>
          <rect x="2" y="7" width="4.5" height="6" rx="1" fill={copper} />
          <rect x="7.8" y="7" width="4.5" height="6" rx="1" fill={green} />
          <rect x="13.5" y="7" width="4.5" height="6" rx="1" fill={ink} />
        </>
      ) : null}
      {kind === "scenarios" ? (
        <>
          <rect x="3" y="4" width="14" height="3" rx="1.5" fill={green} />
          <rect x="3" y="9" width="11" height="3" rx="1.5" fill={ink} />
          <rect x="3" y="14" width="8" height="3" rx="1.5" fill={copper} />
        </>
      ) : null}
      {kind === "horizons" ? (
        <>
          <rect x="3" y="13" width="14" height="3" rx="1" fill={green} />
          <rect x="5" y="8.5" width="12" height="3" rx="1" fill={ink} />
          <rect x="8" y="4" width="9" height="3" rx="1" fill={copper} />
        </>
      ) : null}
      {kind === "diagram" ? (
        <>
          <rect x="2.5" y="4" width="6" height="4.5" rx="1" fill={green} />
          <rect x="11.5" y="4" width="6" height="4.5" rx="1" fill={copper} />
          <rect x="7" y="12.5" width="6" height="4.5" rx="1" fill={ink} />
          <path d="M5.5 8.5 V11 H10 V12.5 M14.5 8.5 V11 H10" fill="none" stroke={line} strokeWidth="1.4" />
        </>
      ) : null}
      {kind === "sheet" ? (
        <>
          <rect x="2.5" y="3.5" width="15" height="3.5" rx="0.9" fill={green} />
          <rect x="2.5" y="8.5" width="15" height="8" rx="1" fill="none" stroke={line} strokeWidth="1.3" />
          <line x1="2.5" y1="12.5" x2="17.5" y2="12.5" stroke={line} strokeWidth="1.1" />
          <line x1="8" y1="8.5" x2="8" y2="16.5" stroke={line} strokeWidth="1.1" />
        </>
      ) : null}
      {kind === "sankey" ? (
        <>
          <rect x="2.5" y="4" width="2.8" height="12" rx="0.7" fill={ink} />
          <rect x="14.7" y="4" width="2.8" height="5.5" rx="0.7" fill={green} />
          <rect x="14.7" y="11" width="2.8" height="5" rx="0.7" fill={copper} />
          <path d="M5.3 6.5 C10 6.5, 10 6.8, 14.7 6.8" fill="none" stroke={green} strokeWidth="2.4" opacity="0.6" />
          <path d="M5.3 13 C10 13, 10 13.5, 14.7 13.5" fill="none" stroke={copper} strokeWidth="2.2" opacity="0.6" />
        </>
      ) : null}
      {kind === "mermaid" ? (
        <>
          <rect x="2" y="7.5" width="5" height="5" rx="1.2" fill={green} />
          <rect x="13" y="3" width="5" height="4.5" rx="1.2" fill={copper} />
          <rect x="13" y="12.5" width="5" height="4.5" rx="1.2" fill={ink} />
          <path d="M7 10 L10 10 L10 5.2 L13 5.2 M10 10 L10 14.8 L13 14.8" fill="none" stroke={line} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
        </>
      ) : null}
      {kind === "combo" ? (
        <>
          <rect x="3" y="11" width="3.2" height="6" rx="0.7" fill={green} />
          <rect x="8.4" y="8" width="3.2" height="9" rx="0.7" fill={green} opacity="0.75" />
          <rect x="13.8" y="6" width="3.2" height="11" rx="0.7" fill={green} />
          <path d="M4.6 9 L10 5.5 L15.4 4" fill="none" stroke={copper} strokeWidth="1.8" strokeLinecap="round" />
        </>
      ) : null}
      {kind === "stacked" ? (
        <>
          <rect x="3" y="11" width="3.5" height="6" rx="0.6" fill={green} />
          <rect x="3" y="7" width="3.5" height="3.5" rx="0.6" fill={copper} />
          <rect x="8.5" y="9" width="3.5" height="8" rx="0.6" fill={green} />
          <rect x="8.5" y="5" width="3.5" height="3.5" rx="0.6" fill={copper} />
          <rect x="14" y="7" width="3.5" height="10" rx="0.6" fill={green} />
          <rect x="14" y="3.5" width="3.5" height="3" rx="0.6" fill={copper} />
        </>
      ) : null}
      {kind === "scatter" ? (
        <>
          <line x1="3" y1="10" x2="17" y2="10" stroke={line} strokeWidth="1.1" strokeDasharray="2 1.5" />
          <line x1="10" y1="3" x2="10" y2="17" stroke={line} strokeWidth="1.1" strokeDasharray="2 1.5" />
          <circle cx="6.5" cy="13.5" r="2" fill={copper} />
          <circle cx="13.8" cy="6.5" r="2.6" fill={green} />
          <circle cx="14.5" cy="13" r="1.8" fill={ink} />
        </>
      ) : null}
    </svg>
  );
}
