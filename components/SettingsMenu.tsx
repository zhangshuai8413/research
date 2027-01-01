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

const SETTINGS_COPY: Record<
  Locale,
  {
    triggerAria: string;
    trigger: string;
    popoverAria: string;
    title: string;
    closeAria: string;
    themeLabel: string;
    autoDark: string;
    themeGroupAria: string;
    textSizeLabel: string;
    textSizeGroupAria: string;
    textStandard: string;
    textLarge: string;
    layoutLabel: string;
    widthGroupAria: string;
    widthStandard: string;
    widthWide: string;
    fontGroupAria: string;
    fontSerif: string;
    fontSans: string;
    aboutSectionLabel: string;
    feedbackTitle: string;
    feedbackHint: string;
    aboutTitle: string;
    aboutHint: string;
  }
> = {
  zh: {
    triggerAria: "阅读设置",
    trigger: "设置",
    popoverAria: "阅读偏好设置",
    title: "阅读设置",
    closeAria: "关闭设置",
    themeLabel: "阅读主题 · 财报护眼色板",
    autoDark: "跟随系统深色",
    themeGroupAria: "选择阅读主题",
    textSizeLabel: "正文字号",
    textSizeGroupAria: "选择正文字号",
    textStandard: "标准字",
    textLarge: "大字版",
    layoutLabel: "版心宽度与字体",
    widthGroupAria: "版心宽度",
    widthStandard: "标准栏宽",
    widthWide: "宽栏看表",
    fontGroupAria: "字体风格",
    fontSerif: "书卷衬线",
    fontSans: "清晰无衬线",
    aboutSectionLabel: "关于与反馈",
    feedbackTitle: "提交用户反馈",
    feedbackHint: "支持文字、截图与文件上传",
    aboutTitle: "关于本站",
    aboutHint: "投资分享初心与联系邮箱",
  },
  en: {
    triggerAria: "Reading settings",
    trigger: "Settings",
    popoverAria: "Reading preferences",
    title: "Reading Settings",
    closeAria: "Close settings",
    themeLabel: "Reading Theme",
    autoDark: "Auto dark",
    themeGroupAria: "Select reading theme",
    textSizeLabel: "Text Size",
    textSizeGroupAria: "Select text size",
    textStandard: "Standard",
    textLarge: "Large",
    layoutLabel: "Layout & Typography",
    widthGroupAria: "Reading width",
    widthStandard: "Standard",
    widthWide: "Wide",
    fontGroupAria: "Font style",
    fontSerif: "Serif",
    fontSans: "Sans",
    aboutSectionLabel: "About & Feedback",
    feedbackTitle: "Send User Feedback",
    feedbackHint: "Text, images & files supported",
    aboutTitle: "About Alan Research",
    aboutHint: "Mission, sharing & contact email",
  },
  ja: {
    triggerAria: "閲覧設定",
    trigger: "設定",
    popoverAria: "閲覧環境の設定",
    title: "閲覧設定",
    closeAria: "設定を閉じる",
    themeLabel: "カラーテーマ",
    autoDark: "システム連動ダーク",
    themeGroupAria: "カラーテーマを選択",
    textSizeLabel: "文字サイズ",
    textSizeGroupAria: "文字サイズを選択",
    textStandard: "標準",
    textLarge: "大きめ",
    layoutLabel: "本文幅とフォント",
    widthGroupAria: "本文幅",
    widthStandard: "標準幅",
    widthWide: "ワイド（表向け）",
    fontGroupAria: "フォント",
    fontSerif: "明朝体",
    fontSans: "ゴシック体",
    aboutSectionLabel: "サイト情報・フィードバック",
    feedbackTitle: "フィードバックを送る",
    feedbackHint: "テキスト・画像・ファイル添付対応",
    aboutTitle: "Alan Research について",
    aboutHint: "運営方針と連絡先メール",
  },
  ko: {
    triggerAria: "읽기 설정",
    trigger: "설정",
    popoverAria: "읽기 환경 설정",
    title: "읽기 설정",
    closeAria: "설정 닫기",
    themeLabel: "읽기 테마",
    autoDark: "시스템 다크 연동",
    themeGroupAria: "읽기 테마 선택",
    textSizeLabel: "글자 크기",
    textSizeGroupAria: "글자 크기 선택",
    textStandard: "보통",
    textLarge: "크게",
    layoutLabel: "본문 너비 및 글꼴",
    widthGroupAria: "본문 너비",
    widthStandard: "표준 폭",
    widthWide: "넓게 (표 보기)",
    fontGroupAria: "글꼴 스타일",
    fontSerif: "명조체",
    fontSans: "고딕체",
    aboutSectionLabel: "소개 및 피드백",
    feedbackTitle: "피드백 보내기",
    feedbackHint: "텍스트·스크린샷·파일 첨부 지원",
    aboutTitle: "Alan Research 소개",
    aboutHint: "운영 원칙 및 문의 이메일",
  },
};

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

  const copy = SETTINGS_COPY[locale];

  return (
    <div className="settings-wrap" ref={wrapRef}>
      <button
        type="button"
        className={open ? "settings-trigger is-open" : "settings-trigger"}
        aria-expanded={open}
        aria-haspopup="dialog"
        aria-label={copy.triggerAria}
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
        <span>{copy.trigger}</span>
        <span className="settings-dot" aria-hidden="true" />
      </button>

      {open ? (
        <div
          className="settings-popover"
          role="dialog"
          aria-label={copy.popoverAria}
        >
          <div className="settings-head">
            <span className="settings-title">{copy.title}</span>
            <button
              type="button"
              className="settings-close"
              aria-label={copy.closeAria}
              onClick={() => setOpen(false)}
            >
              ×
            </button>
          </div>

          <div className="settings-section">
            <div className="settings-label-row">
              <div className="settings-label">{copy.themeLabel}</div>
              <button
                type="button"
                className={autoDark ? "settings-auto-btn is-active" : "settings-auto-btn"}
                aria-pressed={autoDark}
                onClick={toggleAutoDark}
              >
                {copy.autoDark}
              </button>
            </div>
            <div
              className="theme-list"
              role="radiogroup"
              aria-label={copy.themeGroupAria}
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
            <div className="settings-label">{copy.textSizeLabel}</div>
            <div
              className="size-segmented"
              role="radiogroup"
              aria-label={copy.textSizeGroupAria}
            >
              <button
                type="button"
                role="radio"
                aria-checked={!largeText}
                className={!largeText ? "size-btn is-active" : "size-btn"}
                onClick={() => selectTextSize(false)}
              >
                <span className="size-sample">Aa</span>
                <span>{copy.textStandard}</span>
              </button>
              <button
                type="button"
                role="radio"
                aria-checked={largeText}
                className={largeText ? "size-btn is-active" : "size-btn"}
                onClick={() => selectTextSize(true)}
              >
                <span className="size-sample is-large">Aa</span>
                <span>{copy.textLarge}</span>
              </button>
            </div>
          </div>

          <div className="settings-section is-divider">
            <div className="settings-label">{copy.layoutLabel}</div>
            <div className="size-segmented" role="radiogroup" aria-label={copy.widthGroupAria}>
              <button
                type="button"
                role="radio"
                aria-checked={!wideMeasure}
                className={!wideMeasure ? "size-btn is-active" : "size-btn"}
                onClick={() => selectMeasure(false)}
              >
                <span>{copy.widthStandard}</span>
              </button>
              <button
                type="button"
                role="radio"
                aria-checked={wideMeasure}
                className={wideMeasure ? "size-btn is-active" : "size-btn"}
                onClick={() => selectMeasure(true)}
              >
                <span>{copy.widthWide}</span>
              </button>
            </div>
            <div
              className="size-segmented"
              style={{ marginTop: "8px" }}
              role="radiogroup"
              aria-label={copy.fontGroupAria}
            >
              <button
                type="button"
                role="radio"
                aria-checked={!sansFont}
                className={!sansFont ? "size-btn is-active" : "size-btn"}
                onClick={() => selectFontStyle(false)}
              >
                <span>{copy.fontSerif}</span>
              </button>
              <button
                type="button"
                role="radio"
                aria-checked={sansFont}
                className={sansFont ? "size-btn is-active" : "size-btn"}
                onClick={() => selectFontStyle(true)}
              >
                <span>{copy.fontSans}</span>
              </button>
            </div>
          </div>

          <div className="settings-section is-divider">
            <div className="settings-label">{copy.aboutSectionLabel}</div>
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
                  <span className="settings-feedback-title">{copy.feedbackTitle}</span>
                  <span className="settings-feedback-hint">{copy.feedbackHint}</span>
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
                  <span className="settings-feedback-title">{copy.aboutTitle}</span>
                  <span className="settings-feedback-hint">{copy.aboutHint}</span>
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
