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

const MERMAID_COPY: Record<
  Locale,
  {
    renderFailFallback: string;
    cardAria: string;
    sketch: string;
    classic: string;
    zoomOut: string;
    zoomReset: string;
    zoomIn: string;
    copied: string;
    copy: string;
    expand: string;
    rendering: string;
    renderErrTitle: string;
    viewingFullscreen: string;
    fullscreenAria: string;
    diagramTitleFallback: string;
    closeEsc: string;
  }
> = {
  zh: {
    renderFailFallback: "Mermaid 图表语法解析失败",
    cardAria: "Mermaid 逻辑图解",
    sketch: "手绘风",
    classic: "标准风",
    zoomOut: "缩小",
    zoomReset: "重置缩放",
    zoomIn: "放大",
    copied: "已复制",
    copy: "复制代码",
    expand: "全屏",
    rendering: "正在渲染图表…",
    renderErrTitle: "图表渲染失败",
    viewingFullscreen: "正在全屏查看…",
    fullscreenAria: "全屏查看图表",
    diagramTitleFallback: "逻辑图解",
    closeEsc: "关闭 (Esc)",
  },
  en: {
    renderFailFallback: "Failed to render Mermaid diagram",
    cardAria: "Mermaid Diagram",
    sketch: "Sketch",
    classic: "Classic",
    zoomOut: "Zoom out",
    zoomReset: "Reset zoom",
    zoomIn: "Zoom in",
    copied: "Copied",
    copy: "Copy",
    expand: "Expand",
    rendering: "Rendering diagram…",
    renderErrTitle: "Diagram render error",
    viewingFullscreen: "Viewing in fullscreen…",
    fullscreenAria: "Fullscreen diagram",
    diagramTitleFallback: "Diagram",
    closeEsc: "Close (Esc)",
  },
  ja: {
    renderFailFallback: "Mermaid 図の構文解析に失敗しました",
    cardAria: "Mermaid ロジック図",
    sketch: "手描き風",
    classic: "標準",
    zoomOut: "縮小",
    zoomReset: "倍率リセット",
    zoomIn: "拡大",
    copied: "コピー済",
    copy: "コードをコピー",
    expand: "全画面",
    rendering: "図を描画中…",
    renderErrTitle: "図の描画に失敗しました",
    viewingFullscreen: "全画面で表示中…",
    fullscreenAria: "図を全画面表示",
    diagramTitleFallback: "ロジック図",
    closeEsc: "閉じる (Esc)",
  },
  ko: {
    renderFailFallback: "Mermaid 다이어그램 구문 분석에 실패했습니다",
    cardAria: "Mermaid 로직 다이어그램",
    sketch: "스케치",
    classic: "기본",
    zoomOut: "축소",
    zoomReset: "배율 초기화",
    zoomIn: "확대",
    copied: "복사됨",
    copy: "코드 복사",
    expand: "전체 화면",
    rendering: "다이어그램 렌더링 중…",
    renderErrTitle: "다이어그램 렌더링 실패",
    viewingFullscreen: "전체 화면으로 보는 중…",
    fullscreenAria: "다이어그램 전체 화면",
    diagramTitleFallback: "로직 다이어그램",
    closeEsc: "닫기 (Esc)",
  },
};

export function MermaidDiagram({
  data,
  locale,
  supplementary = false,
}: {
  data: MermaidData;
  locale: Locale;
  supplementary?: boolean;
}) {
  const copy = MERMAID_COPY[locale];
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
          setError(msg || copy.renderFailFallback);
          setSvg("");
          setRendering(false);
        }
      }
    }

    renderDiagram();
    return () => {
      cancelled = true;
    };
  }, [data.code, themeId, look, baseId, copy.renderFailFallback]);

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
      aria-label={data.title || copy.cardAria}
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
            {look === "handDrawn" ? copy.sketch : copy.classic}
          </button>
          <button
            type="button"
            className="mermaid-tool-btn"
            aria-label={copy.zoomOut}
            disabled={zoom <= 60}
            onClick={() => setZoom((z) => Math.max(60, z - 15))}
          >
            −
          </button>
          <button
            type="button"
            className="mermaid-tool-btn is-zoom"
            aria-label={copy.zoomReset}
            onClick={() => setZoom(100)}
          >
            {zoom}%
          </button>
          <button
            type="button"
            className="mermaid-tool-btn"
            aria-label={copy.zoomIn}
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
            {copied ? copy.copied : copy.copy}
          </button>
          {svg ? (
            <button
              type="button"
              className="mermaid-tool-btn"
              onClick={() => setExpanded(true)}
            >
              {copy.expand}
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
          <div className="mermaid-loading">{copy.rendering}</div>
        ) : error ? (
          <div className="mermaid-error" role="alert">
            <div className="mermaid-error-title">{copy.renderErrTitle}</div>
            <pre className="mermaid-error-code">{error}</pre>
          </div>
        ) : expanded ? (
          <div className="mermaid-loading">{copy.viewingFullscreen}</div>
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
          aria-label={data.title || copy.fullscreenAria}
          onClick={() => setExpanded(false)}
        >
          <div className="mermaid-lightbox-inner" onClick={(e) => e.stopPropagation()}>
            <div className="mermaid-lightbox-head">
              <span className="mermaid-title">
                {data.title || copy.diagramTitleFallback}
              </span>
              <button
                type="button"
                className="mermaid-tool-btn"
                onClick={() => setExpanded(false)}
              >
                {copy.closeEsc}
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
