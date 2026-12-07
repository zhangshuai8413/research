"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import { GlossaryText } from "@/components/GlossaryText";
import { DEFAULT_THEME, isThemeId, THEMES, type ThemeId } from "@/lib/themes";
import type { Locale, MermaidData } from "@/lib/types";

function resolveCurrentTheme(): ThemeId {
  if (typeof document === "undefined") return DEFAULT_THEME;
  const domTheme = document.documentElement.dataset.theme;
  return isThemeId(domTheme) ? domTheme : DEFAULT_THEME;
}

// Serialize mermaid singleton initialize+render calls so multiple diagrams on one page never race.
let mermaidRenderQueue: Promise<unknown> = Promise.resolve();

function enqueueMermaidRender<T>(task: () => Promise<T>): Promise<T> {
  const next = mermaidRenderQueue.then(task, task);
  mermaidRenderQueue = next.catch(() => {});
  return next;
}

function buildMermaidThemeConfig(themeId: ThemeId) {
  const option = THEMES.find((t) => t.id === themeId) ?? THEMES[0];
  const { bg, paper, ink, accent, copper, line } = option.swatch;
  const isDark = option.isDark;

  const coreFill = isDark ? "#1e322a" : "#edf5f1";
  const coreStroke = accent;
  const growthFill = isDark ? "#33281f" : "#fdf3eb";
  const growthStroke = copper;
  const riskFill = isDark ? "#382224" : "#fdf0ef";
  const riskStroke = isDark ? "#e07a7a" : "#b83b32";
  const capitalFill = isDark ? "#232a33" : "#f2f0ea";
  const capitalStroke = isDark ? "#7c93ad" : "#5c6670";
  const edgeLine = isDark ? "#7d8b99" : "#6c675f";
  const clusterFill = isDark ? "#1a2026" : bg;

  const themeCSS = `
    .node rect, .node polygon, .node circle, .node ellipse {
      rx: 10px;
      ry: 10px;
      stroke-width: 1.5px;
      filter: drop-shadow(0 2px 6px ${isDark ? "rgba(0,0,0,0.28)" : "rgba(28,25,23,0.06)"});
    }
    .node .label, .nodeLabel {
      font-size: 13px;
      line-height: 1.55;
      color: ${ink};
    }
    .nodeLabel b, .nodeLabel strong {
      font-weight: 700;
      font-size: 13.5px;
      color: ${ink};
    }
    .cluster rect {
      rx: 14px !important;
      ry: 14px !important;
      fill: ${clusterFill} !important;
      stroke: ${line} !important;
      stroke-width: 1.2px !important;
      stroke-dasharray: 5 4;
    }
    .cluster-label .nodeLabel, .cluster-label span {
      font-size: 12px !important;
      font-weight: 700 !important;
      letter-spacing: 0.03em;
      color: ${isDark ? "#b8c0c8" : "#57534e"} !important;
    }
    .edgePath .path, .flowchart-link {
      stroke: ${edgeLine} !important;
      stroke-width: 1.7px !important;
    }
    .arrowheadPath, .marker {
      fill: ${edgeLine} !important;
      stroke: ${edgeLine} !important;
    }
    .edgeLabel {
      font-size: 11.5px !important;
      font-weight: 600;
      color: ${isDark ? "#cbd5e1" : "#44403c"} !important;
      background-color: ${paper} !important;
    }
    .edgeLabel .labelBkg {
      background-color: ${paper} !important;
      padding: 2px 8px;
      border-radius: 999px;
      border: 1px solid ${line};
    }
    .edgeLabel rect {
      rx: 8px;
      ry: 8px;
      fill: ${paper} !important;
      stroke: ${line};
      stroke-width: 1px;
      opacity: 0.98;
    }
    .node.core rect, .node.core polygon, .node.core .label-container, .node.core .basic path {
      fill: ${coreFill} !important;
      stroke: ${coreStroke} !important;
      stroke-width: 1.75px !important;
    }
    .node.growth rect, .node.growth polygon, .node.growth .label-container, .node.growth .basic path {
      fill: ${growthFill} !important;
      stroke: ${growthStroke} !important;
      stroke-width: 1.75px !important;
    }
    .node.risk rect, .node.risk polygon, .node.risk .label-container, .node.risk .basic path {
      fill: ${riskFill} !important;
      stroke: ${riskStroke} !important;
      stroke-width: 1.75px !important;
    }
    .node.capital rect, .node.capital polygon, .node.capital .label-container, .node.capital .basic path {
      fill: ${capitalFill} !important;
      stroke: ${capitalStroke} !important;
      stroke-width: 1.6px !important;
    }
    .statediagram-state rect.basic {
      rx: 12px !important;
      ry: 12px !important;
      fill: ${coreFill} !important;
      stroke: ${coreStroke} !important;
      stroke-width: 1.6px !important;
    }
    .actor {
      rx: 8px !important;
      ry: 8px !important;
      fill: ${coreFill} !important;
      stroke: ${coreStroke} !important;
      stroke-width: 1.5px !important;
    }
    .messageText {
      font-size: 12.5px !important;
      font-weight: 500 !important;
      fill: ${ink} !important;
    }
    .note {
      rx: 8px !important;
      ry: 8px !important;
      fill: ${growthFill} !important;
      stroke: ${growthStroke} !important;
    }
  `;

  return {
    theme: "base" as const,
    darkMode: isDark,
    themeCSS,
    themeVariables: {
      fontFamily: "ui-sans-serif, -apple-system, BlinkMacSystemFont, 'PingFang SC', 'Helvetica Neue', sans-serif",
      fontSize: "13px",
      background: paper,
      primaryColor: paper,
      primaryTextColor: ink,
      primaryBorderColor: accent,
      secondaryColor: growthFill,
      secondaryTextColor: ink,
      secondaryBorderColor: copper,
      tertiaryColor: clusterFill,
      tertiaryTextColor: ink,
      tertiaryBorderColor: line,
      lineColor: edgeLine,
      textColor: ink,
      mainBkg: paper,
      nodeBorder: accent,
      clusterBkg: clusterFill,
      clusterBorder: line,
      titleColor: ink,
      edgeLabelBackground: paper,
      actorBkg: coreFill,
      actorBorder: accent,
      actorTextColor: ink,
      actorLineColor: line,
      signalColor: edgeLine,
      signalTextColor: ink,
      noteBkgColor: growthFill,
      noteBorderColor: copper,
      noteTextColor: ink,
    },
  };
}

export function MermaidDiagram({
  data,
  locale,
  supplementary = false,
}: {
  data: MermaidData;
  locale: Locale;
  supplementary?: boolean;
}) {
  const isZh = locale === "zh";
  const reactId = useId();
  const baseId = useMemo(() => `cl-mmd-${reactId.replace(/[^a-zA-Z0-9_-]/g, "")}`, [reactId]);
  const [themeId, setThemeId] = useState<ThemeId>(DEFAULT_THEME);
  const [svg, setSvg] = useState<string>("");
  const [error, setError] = useState<string | null>(null);
  const [rendering, setRendering] = useState(true);
  const [zoom, setZoom] = useState(100);
  const [look, setLook] = useState<"handDrawn" | "classic">("classic");
  const [expanded, setExpanded] = useState(false);
  const [copied, setCopied] = useState(false);
  const renderCountRef = useRef(0);

  useEffect(() => {
    setThemeId(resolveCurrentTheme());
    const observer = new MutationObserver(() => {
      setThemeId(resolveCurrentTheme());
    });
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!expanded) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setExpanded(false);
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [expanded]);

  useEffect(() => {
    const code = data.code?.trim();
    if (!code) {
      setSvg("");
      setRendering(false);
      return;
    }

    let cancelled = false;
    setRendering(true);
    setError(null);

    async function renderDiagram() {
      renderCountRef.current += 1;
      const renderId = `${baseId}-${renderCountRef.current}`;

      try {
        const result = await enqueueMermaidRender(async () => {
          const mermaidModule = await import("mermaid");
          const mermaid = mermaidModule.default;
          const themeCfg = buildMermaidThemeConfig(themeId);

          mermaid.initialize({
            startOnLoad: false,
            securityLevel: "strict",
            look,
            theme: themeCfg.theme,
            darkMode: themeCfg.darkMode,
            themeVariables: themeCfg.themeVariables,
            themeCSS: themeCfg.themeCSS,
            flowchart: {
              htmlLabels: true,
              curve: "linear",
              padding: 16,
              nodeSpacing: 36,
              rankSpacing: 52,
              wrappingWidth: 220,
            },
            sequence: {
              useMaxWidth: true,
              wrap: true,
              actorMargin: 44,
              messageMargin: 36,
            },
          });

          return mermaid.render(renderId, code);
        });

        if (!cancelled) {
          setSvg(result.svg);
          setRendering(false);
        }
      } catch (err) {
        // Clean up any orphaned error SVG nodes Mermaid may append to document.body
        if (typeof document !== "undefined") {
          document.getElementById(renderId)?.remove();
          document.getElementById(`d${renderId}`)?.remove();
        }
        if (!cancelled) {
          const msg = err instanceof Error ? err.message : String(err);
          setError(msg || (isZh ? "Mermaid 图表语法解析失败" : "Failed to render Mermaid diagram"));
          setSvg("");
          setRendering(false);
        }
      }
    }

    renderDiagram();
    return () => {
      cancelled = true;
    };
  }, [data.code, themeId, look, baseId, isZh]);

  async function handleCopySource() {
    try {
      await navigator.clipboard.writeText(data.code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore clipboard errors
    }
  }

  return (
    <section
      className={supplementary ? "mermaid-card is-supplementary" : "mermaid-card"}
      aria-label={data.title || (isZh ? "Mermaid 逻辑图解" : "Mermaid Diagram")}
    >
      <div className="mermaid-head">
        <div className="mermaid-head-meta">
          <span className="mermaid-badge">MERMAID</span>
          {data.title ? <h3 className="mermaid-title">{data.title}</h3> : null}
        </div>
        <div className="mermaid-tools">
          <button
            type="button"
            className="mermaid-tool-btn"
            onClick={() => setLook((prev) => (prev === "handDrawn" ? "classic" : "handDrawn"))}
          >
            {look === "handDrawn" ? (isZh ? "手绘风" : "Sketch") : isZh ? "标准风" : "Classic"}
          </button>
          <button
            type="button"
            className="mermaid-tool-btn"
            aria-label={isZh ? "缩小" : "Zoom out"}
            disabled={zoom <= 60}
            onClick={() => setZoom((z) => Math.max(60, z - 15))}
          >
            −
          </button>
          <button
            type="button"
            className="mermaid-tool-btn is-zoom"
            aria-label={isZh ? "重置缩放" : "Reset zoom"}
            onClick={() => setZoom(100)}
          >
            {zoom}%
          </button>
          <button
            type="button"
            className="mermaid-tool-btn"
            aria-label={isZh ? "放大" : "Zoom in"}
            disabled={zoom >= 180}
            onClick={() => setZoom((z) => Math.min(180, z + 15))}
          >
            +
          </button>
          <button
            type="button"
            className="mermaid-tool-btn"
            onClick={handleCopySource}
          >
            {copied ? (isZh ? "已复制" : "Copied") : isZh ? "复制代码" : "Copy"}
          </button>
          {svg ? (
            <button
              type="button"
              className="mermaid-tool-btn"
              onClick={() => setExpanded(true)}
            >
              {isZh ? "全屏" : "Expand"}
            </button>
          ) : null}
        </div>
      </div>

      {data.caption ? (
        <p className="mermaid-caption">
          <GlossaryText text={data.caption} locale={locale} />
        </p>
      ) : null}

      <div className="mermaid-stage">
        {rendering && !svg ? (
          <div className="mermaid-loading">
            {isZh ? "正在渲染图表…" : "Rendering diagram…"}
          </div>
        ) : error ? (
          <div className="mermaid-error" role="alert">
            <div className="mermaid-error-title">
              {isZh ? "图表渲染失败" : "Diagram render error"}
            </div>
            <pre className="mermaid-error-code">{error}</pre>
          </div>
        ) : expanded ? (
          <div className="mermaid-loading">
            {isZh ? "正在全屏查看…" : "Viewing in fullscreen…"}
          </div>
        ) : (
          <div
            className="mermaid-svg-wrap"
            style={{
              width: zoom === 100 ? "100%" : `${zoom}%`,
            }}
            dangerouslySetInnerHTML={{ __html: svg }}
          />
        )}
      </div>

      {data.callout ? (
        <aside className={`feishu-callout is-${data.callout.tone ?? "info"}`}>
          <div className="feishu-callout-title">{data.callout.title}</div>
          <p className="feishu-callout-body">
            <GlossaryText text={data.callout.body} locale={locale} />
          </p>
        </aside>
      ) : null}

      {expanded && svg ? (
        <div
          className="mermaid-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={data.title || (isZh ? "全屏查看图表" : "Fullscreen diagram")}
          onClick={() => setExpanded(false)}
        >
          <div className="mermaid-lightbox-inner" onClick={(e) => e.stopPropagation()}>
            <div className="mermaid-lightbox-head">
              <span className="mermaid-title">
                {data.title || (isZh ? "逻辑图解" : "Diagram")}
              </span>
              <button
                type="button"
                className="mermaid-tool-btn"
                onClick={() => setExpanded(false)}
              >
                {isZh ? "关闭 (Esc)" : "Close (Esc)"}
              </button>
            </div>
            <div
              className="mermaid-lightbox-body"
              dangerouslySetInnerHTML={{ __html: svg }}
            />
          </div>
        </div>
      ) : null}
    </section>
  );
}
