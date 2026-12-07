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

  return {
    theme: "base" as const,
    darkMode: isDark,
    themeVariables: {
      fontFamily: "ui-sans-serif, -apple-system, BlinkMacSystemFont, 'PingFang SC', 'Helvetica Neue', sans-serif",
      fontSize: "14px",
      background: paper,
      primaryColor: isDark ? "#26313a" : bg,
      primaryTextColor: ink,
      primaryBorderColor: accent,
      secondaryColor: isDark ? "#2b2a27" : paper,
      secondaryTextColor: ink,
      secondaryBorderColor: copper,
      tertiaryColor: isDark ? "#20272f" : bg,
      tertiaryTextColor: ink,
      tertiaryBorderColor: line,
      lineColor: isDark ? "#8b98a5" : "#5c574f",
      textColor: ink,
      mainBkg: isDark ? "#252c34" : bg,
      nodeBorder: accent,
      clusterBkg: isDark ? "#1a2026" : paper,
      clusterBorder: line,
      titleColor: ink,
      edgeLabelBackground: paper,
      actorBkg: isDark ? "#252c34" : bg,
      actorBorder: accent,
      actorTextColor: ink,
      actorLineColor: line,
      signalColor: isDark ? "#9aa6b2" : "#5c574f",
      signalTextColor: ink,
      noteBkgColor: isDark ? "#2d2822" : bg,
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
            theme: themeCfg.theme,
            darkMode: themeCfg.darkMode,
            themeVariables: themeCfg.themeVariables,
            flowchart: {
              htmlLabels: true,
              curve: "basis",
              padding: 14,
            },
            sequence: {
              useMaxWidth: true,
              wrap: true,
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
  }, [data.code, themeId, baseId, isZh]);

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
