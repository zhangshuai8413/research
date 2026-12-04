"use client";

import { useEffect, useRef, useState } from "react";
import { FeedbackModal } from "@/components/FeedbackModal";
import type { Locale } from "@/lib/types";
import {
  DEFAULT_THEME,
  isThemeId,
  TEXT_SIZE_STORAGE_KEY,
  THEME_STORAGE_KEY,
  THEMES,
  type ThemeId,
} from "@/lib/themes";

export function SettingsMenu({ locale }: { locale: Locale }) {
  const [open, setOpen] = useState(false);
  const [feedbackOpen, setFeedbackOpen] = useState(false);
  const [theme, setTheme] = useState<ThemeId>(DEFAULT_THEME);
  const [largeText, setLargeText] = useState(false);
  const wrapRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    try {
      const domTheme = document.documentElement.dataset.theme;
      const savedTheme = window.localStorage.getItem(THEME_STORAGE_KEY);
      const resolvedTheme = isThemeId(domTheme)
        ? domTheme
        : isThemeId(savedTheme)
          ? savedTheme
          : DEFAULT_THEME;
      setTheme(resolvedTheme);
      if (resolvedTheme === DEFAULT_THEME) {
        delete document.documentElement.dataset.theme;
      } else {
        document.documentElement.dataset.theme = resolvedTheme;
      }

      const savedSize = window.localStorage.getItem(TEXT_SIZE_STORAGE_KEY);
      const isLarge =
        document.documentElement.dataset.textSize === "large" || savedSize === "large";
      setLargeText(isLarge);
      if (isLarge) {
        document.documentElement.dataset.textSize = "large";
      }
    } catch {
      // ignore storage errors
    }
  }, []);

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
    if (next === DEFAULT_THEME) {
      delete document.documentElement.dataset.theme;
    } else {
      document.documentElement.dataset.theme = next;
    }
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, next);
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
            <div className="settings-label">{isZh ? "阅读主题 · 财报护眼色板" : "Reading Theme"}</div>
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
                    {isZh ? "关于本站" : "About Clear Ledger"}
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

      <FeedbackModal
        open={feedbackOpen}
        locale={locale}
        onClose={() => setFeedbackOpen(false)}
      />
    </div>
  );
}
