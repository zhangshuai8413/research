"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import type { Locale } from "@/lib/types";

const FeedbackModal = dynamic(
  () => import("@/components/FeedbackModal").then((m) => m.FeedbackModal),
  { ssr: false }
);
import {
  DEFAULT_THEME,
  FONT_STYLE_STORAGE_KEY,
  isThemeId,
  MEASURE_STORAGE_KEY,
  TEXT_SIZE_STORAGE_KEY,
  THEME_AUTO_STORAGE_KEY,
  THEME_STORAGE_KEY,
  THEMES,
  type ThemeId,
} from "@/lib/themes";

export function SettingsMenu({ locale }: { locale: Locale }) {
  const [open, setOpen] = useState(false);
  const [feedbackOpen, setFeedbackOpen] = useState(false);
  const [theme, setTheme] = useState<ThemeId>(DEFAULT_THEME);
  const [autoDark, setAutoDark] = useState(false);
  const [largeText, setLargeText] = useState(false);
  const [wideMeasure, setWideMeasure] = useState(false);
  const [sansFont, setSansFont] = useState(false);
  const wrapRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    try {
      const savedAuto = window.localStorage.getItem(THEME_AUTO_STORAGE_KEY) === "1";
      setAutoDark(savedAuto);

      const domTheme = document.documentElement.dataset.theme;
      const savedTheme = window.localStorage.getItem(THEME_STORAGE_KEY);
      const resolvedTheme = isThemeId(savedTheme)
        ? savedTheme
        : isThemeId(domTheme)
          ? domTheme
          : DEFAULT_THEME;
      setTheme(resolvedTheme);

      const applyResolvedTheme = (isDarkOs: boolean) => {
        const effective = savedAuto && isDarkOs ? "slate" : resolvedTheme;
        if (effective === DEFAULT_THEME) {
          delete document.documentElement.dataset.theme;
        } else {
          document.documentElement.dataset.theme = effective;
        }
      };

      const media = window.matchMedia?.("(prefers-color-scheme: dark)");
      applyResolvedTheme(Boolean(media?.matches));

      const savedSize = window.localStorage.getItem(TEXT_SIZE_STORAGE_KEY);
      const isLarge =
        document.documentElement.dataset.textSize === "large" || savedSize === "large";
      setLargeText(isLarge);
      if (isLarge) {
        document.documentElement.dataset.textSize = "large";
      }

      const savedMeasure = window.localStorage.getItem(MEASURE_STORAGE_KEY);
      const isWide =
        document.documentElement.dataset.measure === "wide" || savedMeasure === "wide";
      setWideMeasure(isWide);
      if (isWide) {
        document.documentElement.dataset.measure = "wide";
      }

      const savedFont = window.localStorage.getItem(FONT_STYLE_STORAGE_KEY);
      const isSans =
        document.documentElement.dataset.fontStyle === "sans" || savedFont === "sans";
      setSansFont(isSans);
      if (isSans) {
        document.documentElement.dataset.fontStyle = "sans";
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  useEffect(() => {
    if (!autoDark || !window.matchMedia) return;
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const sync = () => {
      const effective = media.matches ? "slate" : theme;
      if (effective === DEFAULT_THEME) {
        delete document.documentElement.dataset.theme;
      } else {
        document.documentElement.dataset.theme = effective;
      }
    };
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, [autoDark, theme]);

  useEffect(() => {
    if (!open) return;
    function handleClickOutside(event: MouseEvent) {
      if (wrapRef.current && !wrapRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    }
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  function selectTheme(next: ThemeId) {
    setTheme(next);
    setAutoDark(false);
    if (next === DEFAULT_THEME) {
      delete document.documentElement.dataset.theme;
    } else {
      document.documentElement.dataset.theme = next;
    }
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, next);
      window.localStorage.setItem(THEME_AUTO_STORAGE_KEY, "0");
    } catch {
      // ignore storage errors
    }
  }

  function toggleAutoDark() {
    setAutoDark((prev) => {
      const next = !prev;
      const prefersDark = Boolean(window.matchMedia?.("(prefers-color-scheme: dark)").matches);
      const effective = next && prefersDark ? "slate" : theme;
      if (effective === DEFAULT_THEME) {
        delete document.documentElement.dataset.theme;
      } else {
        document.documentElement.dataset.theme = effective;
      }
      try {
        window.localStorage.setItem(THEME_AUTO_STORAGE_KEY, next ? "1" : "0");
      } catch {
        // ignore storage errors
      }
      return next;
    });
  }

  function selectMeasure(nextWide: boolean) {
    setWideMeasure(nextWide);
    if (nextWide) {
      document.documentElement.dataset.measure = "wide";
    } else {
      delete document.documentElement.dataset.measure;
    }
    try {
      window.localStorage.setItem(MEASURE_STORAGE_KEY, nextWide ? "wide" : "normal");
    } catch {
      // ignore storage errors
    }
  }

  function selectFontStyle(nextSans: boolean) {
    setSansFont(nextSans);
    if (nextSans) {
      document.documentElement.dataset.fontStyle = "sans";
    } else {
      delete document.documentElement.dataset.fontStyle;
    }
    try {
      window.localStorage.setItem(FONT_STYLE_STORAGE_KEY, nextSans ? "sans" : "serif");
    } catch {
      // ignore storage errors
    }
  }

  function selectTextSize(nextLarge: boolean) {
    setLargeText(nextLarge);
    if (nextLarge) {
      document.documentElement.dataset.textSize = "large";
    } else {
      delete document.documentElement.dataset.textSize;
    }
    try {
      window.localStorage.setItem(TEXT_SIZE_STORAGE_KEY, nextLarge ? "large" : "normal");
    } catch {
      // ignore storage errors
    }
  }

  const isZh = locale === "zh";

  return (
    <div className="settings-wrap" ref={wrapRef}>
      <button
        type="button"
        className={open ? "settings-trigger is-open" : "settings-trigger"}
        aria-expanded={open}
        aria-haspopup="dialog"
        aria-label={isZh ? "阅读设置" : "Reading settings"}
        onClick={() => setOpen((prev) => !prev)}
      >
        <svg className="settings-icon" viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="3" fill="none" stroke="currentColor" strokeWidth="1.8" />
          <path
            d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <span>{isZh ? "设置" : "Settings"}</span>
        <span className="settings-dot" aria-hidden="true" />
      </button>

      {open ? (
        <div
          className="settings-popover"
          role="dialog"
          aria-label={isZh ? "阅读偏好设置" : "Reading preferences"}
        >
          <div className="settings-head">
            <span className="settings-title">{isZh ? "阅读设置" : "Reading Settings"}</span>
            <button
              type="button"
              className="settings-close"
              aria-label={isZh ? "关闭设置" : "Close settings"}
              onClick={() => setOpen(false)}
            >
              ×
            </button>
          </div>

          <div className="settings-section">
            <div className="settings-label-row">
              <div className="settings-label">{isZh ? "阅读主题 · 财报护眼色板" : "Reading Theme"}</div>
              <button
                type="button"
                className={autoDark ? "settings-auto-btn is-active" : "settings-auto-btn"}
                aria-pressed={autoDark}
                onClick={toggleAutoDark}
              >
                {isZh ? "跟随系统深色" : "Auto dark"}
              </button>
            </div>
            <div
              className="theme-list"
              role="radiogroup"
              aria-label={isZh ? "选择阅读主题" : "Select reading theme"}
            >
              {THEMES.map((item) => {
                const active = item.id === theme;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    className={active ? "theme-option is-active" : "theme-option"}
                    onClick={() => selectTheme(item.id)}
                  >
                    <span
                      className="theme-swatch"
                      aria-hidden="true"
                      style={{
                        background: item.swatch.bg,
                        borderColor: item.swatch.line,
                      }}
                    >
                      <span
                        className="theme-swatch-card"
                        style={{ background: item.swatch.paper }}
                      >
                        <span
                          className="theme-swatch-bar"
                          style={{ background: item.swatch.accent }}
                        />
                        <span
                          className="theme-swatch-line"
                          style={{ background: item.swatch.ink }}
                        />
                        <span
                          className="theme-swatch-accent"
                          style={{ background: item.swatch.copper }}
                        />
                      </span>
                    </span>
                    <span className="theme-meta">
                      <span className="theme-name">{item.name[locale]}</span>
                      <span className="theme-hint">{item.hint[locale]}</span>
                    </span>
                    <span className="theme-check" aria-hidden="true">
                      {active ? "✓" : ""}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="settings-section is-divider">
            <div className="settings-label">{isZh ? "正文字号" : "Text Size"}</div>
            <div
              className="size-segmented"
              role="radiogroup"
              aria-label={isZh ? "选择正文字号" : "Select text size"}
            >
              <button
                type="button"
                role="radio"
                aria-checked={!largeText}
                className={!largeText ? "size-btn is-active" : "size-btn"}
                onClick={() => selectTextSize(false)}
              >
                <span className="size-sample">Aa</span>
                <span>{isZh ? "标准字" : "Standard"}</span>
              </button>
              <button
                type="button"
                role="radio"
                aria-checked={largeText}
                className={largeText ? "size-btn is-active" : "size-btn"}
                onClick={() => selectTextSize(true)}
              >
                <span className="size-sample is-large">Aa</span>
                <span>{isZh ? "大字版" : "Large"}</span>
              </button>
            </div>
          </div>

          <div className="settings-section is-divider">
            <div className="settings-label">{isZh ? "版心宽度与字体" : "Layout & Typography"}</div>
            <div className="size-segmented" role="radiogroup" aria-label={isZh ? "版心宽度" : "Reading width"}>
              <button
                type="button"
                role="radio"
                aria-checked={!wideMeasure}
                className={!wideMeasure ? "size-btn is-active" : "size-btn"}
                onClick={() => selectMeasure(false)}
              >
                <span>{isZh ? "标准栏宽" : "Standard"}</span>
              </button>
              <button
                type="button"
                role="radio"
                aria-checked={wideMeasure}
                className={wideMeasure ? "size-btn is-active" : "size-btn"}
                onClick={() => selectMeasure(true)}
              >
                <span>{isZh ? "宽栏看表" : "Wide"}</span>
              </button>
            </div>
            <div
              className="size-segmented"
              style={{ marginTop: "8px" }}
              role="radiogroup"
              aria-label={isZh ? "字体风格" : "Font style"}
            >
              <button
                type="button"
                role="radio"
                aria-checked={!sansFont}
                className={!sansFont ? "size-btn is-active" : "size-btn"}
                onClick={() => selectFontStyle(false)}
              >
                <span>{isZh ? "书卷衬线" : "Serif"}</span>
              </button>
              <button
                type="button"
                role="radio"
                aria-checked={sansFont}
                className={sansFont ? "size-btn is-active" : "size-btn"}
                onClick={() => selectFontStyle(true)}
              >
                <span>{isZh ? "清晰无衬线" : "Sans"}</span>
              </button>
            </div>
          </div>

          <div className="settings-section is-divider">
            <div className="settings-label">{isZh ? "关于与反馈" : "About & Feedback"}</div>
            <div className="settings-action-list">
              <button
                type="button"
                className="settings-feedback-btn"
                onClick={() => {
                  setOpen(false);
                  setFeedbackOpen(true);
                }}
              >
                <span className="settings-action-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path
                      d="M21 15a2 2 0 0 1-2 2H8l-5 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                <span className="settings-feedback-main">
                  <span className="settings-feedback-title">
                    {isZh ? "提交用户反馈" : "Send User Feedback"}
                  </span>
                  <span className="settings-feedback-hint">
                    {isZh ? "支持文字、截图与文件上传" : "Text, images & files supported"}
                  </span>
                </span>
                <span className="settings-feedback-arrow" aria-hidden="true">→</span>
              </button>

              <a
                className="settings-feedback-btn"
                href={`/${locale}/about`}
                onClick={() => setOpen(false)}
              >
                <span className="settings-action-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <circle cx="12" cy="12" r="9.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
                    <path d="M12 16v-4.5M12 8h.01" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  </svg>
                </span>
                <span className="settings-feedback-main">
                  <span className="settings-feedback-title">
                    {isZh ? "关于本站" : "About Alan Research"}
                  </span>
                  <span className="settings-feedback-hint">
                    {isZh ? "投资分享初心与联系邮箱" : "Mission, sharing & contact email"}
                  </span>
                </span>
                <span className="settings-feedback-arrow" aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </div>
      ) : null}

      {feedbackOpen ? (
        <FeedbackModal
          open={feedbackOpen}
          locale={locale}
          onClose={() => setFeedbackOpen(false)}
        />
      ) : null}
    </div>
  );
}
