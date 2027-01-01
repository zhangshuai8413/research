"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { domToCanvas } from "modern-screenshot";
import {
  buildShareUrl,
  drawBrandIcon,
  drawRoundedRect,
  formatDisplayUrl,
  loadBrandIcon,
  renderQrToCanvas,
  wrapCanvasText,
} from "@/lib/share-qr";
import type { ChapterCopy, Locale } from "@/lib/types";
import { copyOf } from "@/lib/ui";

export type ChapterExportPayload = {
  bookId: string;
  bookTitle: string;
  bookStance?: string;
  bookLead?: string;
  totalChapters: number;
  chapterTitle: string;
  chapterCopy: ChapterCopy;
  plain?: {
    what: string;
    money: string;
    watch: string;
    risk: string;
  } | null;
  framePoints?: string[];
  bookUrl: string;
};

type ExportMode = "long" | "card";
type CardTheme = "paper" | "forest";

const SANS_FONT =
  '"PingFang SC", "Hiragino Sans", "Apple SD Gothic Neo", "Noto Sans SC", "Noto Sans JP", "Noto Sans KR", -apple-system, BlinkMacSystemFont, sans-serif';
const MONO_FONT = 'ui-monospace, SFMono-Regular, Menlo, monospace';

type HighlightItem = {
  label: string;
  text: string;
};

function extractSocialHighlights(
  payload: ChapterExportPayload,
  ui: ReturnType<typeof copyOf>,
): {
  kpis: { label: string; value: string }[];
  bullets: HighlightItem[];
} {
  const kpis = (payload.chapterCopy.sheet?.kpis ?? []).slice(0, 4).map((k) => ({
    label: k.label,
    value: k.value,
  }));

  const bullets: HighlightItem[] = [];

  if (payload.plain) {
    bullets.push(
      { label: ui.plainWhat, text: payload.plain.what },
      { label: ui.plainMoney, text: payload.plain.money },
      { label: ui.plainWatch, text: payload.plain.watch },
    );
  } else if (payload.chapterCopy.points && payload.chapterCopy.points.length > 0) {
    for (const pt of payload.chapterCopy.points.slice(0, 3)) {
      bullets.push({ label: pt.judge, text: `${pt.anchor} ${pt.so}`.trim() });
    }
  } else if (payload.framePoints && payload.framePoints.length > 0) {
    for (const [idx, point] of payload.framePoints.slice(0, 3).entries()) {
      bullets.push({ label: `0${idx + 1}`, text: point });
    }
  }

  return { kpis, bullets };
}

function getPalette(theme: CardTheme) {
  const isForest = theme === "forest";
  return {
    isForest,
    bg: isForest ? "#163b2d" : "#fbf9f5",
    surface: isForest ? "#1f4d3b" : "#f3eee4",
    cardBg: isForest ? "#fbf9f5" : "#ffffff",
    cardBorder: isForest ? "#2b664f" : "#dfd6c7",
    ink: isForest ? "#fffdf8" : "#1c1917",
    muted: isForest ? "#c6ddd1" : "#5f584e",
    accent: isForest ? "#e6b88a" : "#1e4d3a",
    accentSoft: isForest ? "rgba(230, 184, 138, 0.16)" : "rgba(30, 77, 58, 0.10)",
    rule: isForest ? "rgba(198, 221, 209, 0.24)" : "#e3dcd0",
    qrDark: "#163b2d",
    qrLight: "#ffffff",
  };
}

async function drawSocialSummaryCard(
  canvas: HTMLCanvasElement,
  payload: ChapterExportPayload,
  theme: CardTheme,
  ui: ReturnType<typeof copyOf>,
) {
  const width = 1080;
  const padX = 76;
  const maxW = width - padX * 2;
  const p = getPalette(theme);

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const brandIcon = await loadBrandIcon();

  // Measure layout height dynamically before resizing canvas
  ctx.font = `700 50px ${SANS_FONT}`;
  const titleLines = wrapCanvasText(ctx, payload.bookTitle, maxW, 2);

  const stanceText = payload.bookStance || payload.chapterCopy.stance || "";
  ctx.font = `500 28px ${SANS_FONT}`;
  const stanceLines = stanceText ? wrapCanvasText(ctx, stanceText, maxW, 3) : [];

  ctx.font = `700 32px ${SANS_FONT}`;
  const chTitleLines = wrapCanvasText(ctx, payload.chapterTitle, maxW - 48, 2);

  const summaryText = payload.chapterCopy.summary || payload.bookLead || "";
  ctx.font = `400 25px ${SANS_FONT}`;
  const summaryLines = summaryText ? wrapCanvasText(ctx, summaryText, maxW - 48, 4) : [];

  const { kpis, bullets } = extractSocialHighlights(payload, ui);
  const kpiBlockH = kpis.length > 0 ? (kpis.length > 2 ? 228 : 112) : 0;

  let bulletsH = 0;
  const measuredBullets: { label: string; lines: string[] }[] = [];
  if (bullets.length > 0) {
    ctx.font = `400 23px ${SANS_FONT}`;
    for (const b of bullets) {
      const lines = wrapCanvasText(ctx, b.text, maxW - 56, 2);
      measuredBullets.push({ label: b.label, lines });
      bulletsH += 40 + lines.length * 34 + 18;
    }
  }

  const headerH = 166;
  const bookHeadH =
    titleLines.length * 64 + (stanceLines.length > 0 ? 18 + stanceLines.length * 40 : 0) + 34;
  const chapterBoxH =
    44 +
    chTitleLines.length * 44 +
    (summaryLines.length > 0 ? 16 + summaryLines.length * 38 : 0) +
    28;
  const kpiSectionH = kpiBlockH > 0 ? kpiBlockH + 28 : 0;
  const bulletsSectionH = bulletsH > 0 ? bulletsH + 16 : 0;
  const footerH = 264;

  const totalHeight = Math.max(
    1120,
    headerH + bookHeadH + chapterBoxH + kpiSectionH + bulletsSectionH + footerH + 40,
  );

  canvas.width = width;
  canvas.height = totalHeight;

  // Background
  ctx.fillStyle = p.bg;
  ctx.fillRect(0, 0, width, totalHeight);

  // Outer editorial frame
  ctx.strokeStyle = p.cardBorder;
  ctx.lineWidth = 3;
  ctx.strokeRect(26, 26, width - 52, totalHeight - 52);

  // Brand icon + name + pill badge
  const iconSize = 58;
  const hasIcon = drawBrandIcon(ctx, brandIcon, padX, 82, iconSize, 13);
  const brandTextX = hasIcon ? padX + iconSize + 18 : padX;

  ctx.fillStyle = p.accent;
  ctx.font = `700 26px ${SANS_FONT}`;
  ctx.fillText(ui.site, brandTextX, 108);

  // Chapter badge pill on top right
  const pillText = ui.exportChapterBadge(payload.totalChapters);
  ctx.font = `600 19px ${SANS_FONT}`;
  const pillW = ctx.measureText(pillText).width + 32;
  drawRoundedRect(ctx, width - padX - pillW, 86, pillW, 38, 19);
  ctx.fillStyle = p.accentSoft;
  ctx.fill();
  ctx.fillStyle = p.accent;
  ctx.fillText(pillText, width - padX - pillW + 16, 112);

  // Core positioning tagline on second header line
  ctx.fillStyle = p.muted;
  ctx.font = `600 20px ${SANS_FONT}`;
  const taglineMaxW = width - padX - brandTextX;
  const taglineLine = wrapCanvasText(ctx, ui.shareCardTagline, taglineMaxW, 1)[0] ?? ui.shareCardTagline;
  ctx.fillText(taglineLine, brandTextX, 137);

  // Book title
  let y = headerH + 36;
  ctx.fillStyle = p.ink;
  ctx.font = `700 50px ${SANS_FONT}`;
  for (const line of titleLines) {
    ctx.fillText(line, padX, y);
    y += 64;
  }

  // Book stance
  if (stanceLines.length > 0) {
    y += 8;
    ctx.fillStyle = p.muted;
    ctx.font = `500 28px ${SANS_FONT}`;
    for (const line of stanceLines) {
      ctx.fillText(line, padX, y);
      y += 40;
    }
  }

  y += 22;

  // Chapter 1 highlight card
  drawRoundedRect(ctx, padX, y, maxW, chapterBoxH, 16);
  ctx.fillStyle = p.surface;
  ctx.fill();
  ctx.strokeStyle = p.cardBorder;
  ctx.lineWidth = 1.5;
  ctx.stroke();

  let boxY = y + 48;
  ctx.fillStyle = p.accent;
  ctx.font = `700 32px ${SANS_FONT}`;
  for (const line of chTitleLines) {
    ctx.fillText(line, padX + 24, boxY);
    boxY += 44;
  }

  if (summaryLines.length > 0) {
    boxY += 8;
    ctx.fillStyle = p.ink;
    ctx.font = `400 25px ${SANS_FONT}`;
    for (const line of summaryLines) {
      ctx.fillText(line, padX + 24, boxY);
      boxY += 38;
    }
  }

  y += chapterBoxH + 26;

  // KPI Grid (2 columns)
  if (kpis.length > 0) {
    const gap = 18;
    const colW = (maxW - gap) / 2;
    const tileH = 100;
    kpis.forEach((kpi, index) => {
      const col = index % 2;
      const row = Math.floor(index / 2);
      const tx = padX + col * (colW + gap);
      const ty = y + row * (tileH + gap);

      drawRoundedRect(ctx, tx, ty, colW, tileH, 12);
      ctx.fillStyle = p.surface;
      ctx.fill();
      ctx.strokeStyle = p.cardBorder;
      ctx.lineWidth = 1.25;
      ctx.stroke();

      ctx.fillStyle = p.muted;
      ctx.font = `600 18px ${SANS_FONT}`;
      const kLabel = wrapCanvasText(ctx, kpi.label, colW - 36, 1)[0] ?? kpi.label;
      ctx.fillText(kLabel, tx + 18, ty + 34);

      ctx.fillStyle = p.accent;
      ctx.font = `700 32px ${SANS_FONT}`;
      const kVal = wrapCanvasText(ctx, kpi.value, colW - 36, 1)[0] ?? kpi.value;
      ctx.fillText(kVal, tx + 18, ty + 78);
    });
    y += kpiBlockH + 28;
  }

  // Structured bullets
  if (measuredBullets.length > 0) {
    for (const item of measuredBullets) {
      // Accent vertical indicator
      ctx.fillStyle = p.accent;
      ctx.fillRect(padX, y + 4, 5, 22);

      ctx.fillStyle = p.accent;
      ctx.font = `700 22px ${SANS_FONT}`;
      ctx.fillText(item.label, padX + 18, y + 23);

      y += 40;
      ctx.fillStyle = p.ink;
      ctx.font = `400 23px ${SANS_FONT}`;
      for (const line of item.lines) {
        ctx.fillText(line, padX + 18, y + 16);
        y += 34;
      }
      y += 18;
    }
  }

  // Footer with QR code
  const shareUrl = buildShareUrl(payload.bookUrl, "social_card");
  await drawQrFooter(ctx, {
    width,
    footerTop: totalHeight - footerH,
    padX,
    palette: p,
    ctaTitle: ui.exportScanCta(payload.totalChapters),
    ctaSubtitle: ui.exportScanSub,
    langBadge: ui.shareCardLangBadge,
    shareUrl,
    displayUrl: formatDisplayUrl(payload.bookUrl, 44),
  });
}

async function drawChapterLongPoster(
  canvas: HTMLCanvasElement,
  chapterEl: HTMLElement,
  payload: ChapterExportPayload,
  theme: CardTheme,
  ui: ReturnType<typeof copyOf>,
) {
  const width = 1080;
  const padX = 56;
  const contentMaxW = width - padX * 2;
  const p = getPalette(theme);

  // Capture live Chapter 1 DOM with modern-screenshot, respecting active light/dark theme
  const computedPaper =
    getComputedStyle(document.documentElement).getPropertyValue("--paper").trim() || "#fbf9f5";
  const captureScale = chapterEl.scrollHeight > 5000 ? 1.5 : 2;

  const [captured, brandIcon] = await Promise.all([
    domToCanvas(chapterEl, {
      scale: captureScale,
      backgroundColor: computedPaper,
      filter: (node) => {
        if (!(node instanceof HTMLElement)) return true;
      const skipSelectors = [
        "glossary-tip",
        "chapter-end-actions",
        "question-box",
        "reader-selection-bar",
        "zoom-expand-btn",
      ];
      for (const cls of skipSelectors) {
        if (node.classList.contains(cls)) return false;
      }
      return true;
    },
    }),
    loadBrandIcon(),
  ]);

  if (!captured.width || !captured.height) {
    throw new Error("Captured chapter canvas is empty");
  }

  // Scale captured chapter to fit cleanly inside inner card
  const innerPad = 36;
  const targetInnerW = contentMaxW - innerPad * 2;
  const scaleRatio = targetInnerW / captured.width;
  const scaledH = Math.round(captured.height * scaleRatio);

  // Measure header height
  const measureCtx = canvas.getContext("2d");
  if (!measureCtx) return;
  measureCtx.font = `700 40px ${SANS_FONT}`;
  const titleLines = wrapCanvasText(measureCtx, payload.bookTitle, contentMaxW, 2);

  const headerH = 158 + titleLines.length * 52 + 24;
  const cardH = scaledH + innerPad * 2;
  const footerH = 264;
  const totalHeight = headerH + cardH + footerH + 36;

  canvas.width = width;
  canvas.height = totalHeight;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  // Background
  ctx.fillStyle = p.bg;
  ctx.fillRect(0, 0, width, totalHeight);

  // Outer frame
  ctx.strokeStyle = p.cardBorder;
  ctx.lineWidth = 3;
  ctx.strokeRect(22, 22, width - 44, totalHeight - 44);

  // Brand icon + name + pill badge
  const iconSize = 54;
  const hasIcon = drawBrandIcon(ctx, brandIcon, padX, 70, iconSize, 12);
  const brandTextX = hasIcon ? padX + iconSize + 16 : padX;

  ctx.fillStyle = p.accent;
  ctx.font = `700 25px ${SANS_FONT}`;
  ctx.fillText(ui.site, brandTextX, 95);

  const pillText = ui.exportChapterBadge(payload.totalChapters);
  ctx.font = `600 18px ${SANS_FONT}`;
  const pillW = ctx.measureText(pillText).width + 28;
  drawRoundedRect(ctx, width - padX - pillW, 73, pillW, 36, 18);
  ctx.fillStyle = p.accentSoft;
  ctx.fill();
  ctx.fillStyle = p.accent;
  ctx.fillText(pillText, width - padX - pillW + 14, 98);

  // Core positioning tagline
  ctx.fillStyle = p.muted;
  ctx.font = `600 19px ${SANS_FONT}`;
  const taglineMaxW = width - padX - brandTextX;
  const taglineLine = wrapCanvasText(ctx, ui.shareCardTagline, taglineMaxW, 1)[0] ?? ui.shareCardTagline;
  ctx.fillText(taglineLine, brandTextX, 123);

  // Book title
  let y = 182;
  ctx.fillStyle = p.ink;
  ctx.font = `700 40px ${SANS_FONT}`;
  for (const line of titleLines) {
    ctx.fillText(line, padX, y);
    y += 52;
  }

  // Card container matching the captured chapter's active theme surface
  const cardY = headerH;
  drawRoundedRect(ctx, padX, cardY, contentMaxW, cardH, 16);
  ctx.fillStyle = computedPaper;
  ctx.fill();
  ctx.strokeStyle = p.cardBorder;
  ctx.lineWidth = 2;
  ctx.stroke();

  // Draw captured chapter image inside container
  ctx.drawImage(captured, padX + innerPad, cardY + innerPad, targetInnerW, scaledH);

  // Footer with QR code
  const shareUrl = buildShareUrl(payload.bookUrl, "chapter_poster");
  await drawQrFooter(ctx, {
    width,
    footerTop: headerH + cardH + 20,
    padX,
    palette: p,
    ctaTitle: ui.exportScanCta(payload.totalChapters),
    ctaSubtitle: ui.exportScanSub,
    langBadge: ui.shareCardLangBadge,
    shareUrl,
    displayUrl: formatDisplayUrl(payload.bookUrl, 44),
  });
}

async function drawQrFooter(
  ctx: CanvasRenderingContext2D,
  opts: {
    width: number;
    footerTop: number;
    padX: number;
    palette: ReturnType<typeof getPalette>;
    ctaTitle: string;
    ctaSubtitle: string;
    langBadge: string;
    shareUrl: string;
    displayUrl: string;
  },
) {
  const {
    width,
    footerTop,
    padX,
    palette,
    ctaTitle,
    ctaSubtitle,
    langBadge,
    shareUrl,
    displayUrl,
  } = opts;

  // Divider line
  ctx.strokeStyle = palette.rule;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(padX, footerTop + 12);
  ctx.lineTo(width - padX, footerTop + 12);
  ctx.stroke();

  // QR badge on the right
  const qrSize = 160;
  const qrPad = 12;
  const badgeSize = qrSize + qrPad * 2;
  const qrX = width - padX - badgeSize;
  const qrY = footerTop + 34;

  const qrCanvas = await renderQrToCanvas(shareUrl, qrSize, {
    dark: palette.qrDark,
    light: palette.qrLight,
  });

  drawRoundedRect(ctx, qrX, qrY, badgeSize, badgeSize, 14);
  ctx.fillStyle = "#ffffff";
  ctx.fill();
  ctx.strokeStyle = palette.cardBorder;
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ctx.drawImage(qrCanvas, qrX + qrPad, qrY + qrPad, qrSize, qrSize);

  // Left text block
  const textMaxW = qrX - padX - 32;

  ctx.fillStyle = palette.ink;
  ctx.font = `700 28px ${SANS_FONT}`;
  const titleLines = wrapCanvasText(ctx, ctaTitle, textMaxW, 2);
  let textY = qrY + 36;
  for (const line of titleLines) {
    ctx.fillText(line, padX, textY);
    textY += 36;
  }

  ctx.fillStyle = palette.muted;
  ctx.font = `500 20px ${SANS_FONT}`;
  const subLines = wrapCanvasText(ctx, ctaSubtitle, textMaxW, 1);
  textY += 4;
  for (const line of subLines) {
    ctx.fillText(line, padX, textY);
    textY += 28;
  }

  // 4-language pill badge
  ctx.font = `600 18px ${SANS_FONT}`;
  const langLabel = wrapCanvasText(ctx, langBadge, textMaxW - 24, 1)[0] ?? langBadge;
  const langPillW = Math.min(textMaxW, ctx.measureText(langLabel).width + 26);
  const langPillY = textY + 2;
  drawRoundedRect(ctx, padX, langPillY, langPillW, 34, 17);
  ctx.fillStyle = palette.accentSoft;
  ctx.fill();
  ctx.fillStyle = palette.accent;
  ctx.fillText(langLabel, padX + 13, langPillY + 23);

  ctx.fillStyle = palette.accent;
  ctx.font = `600 19px ${MONO_FONT}`;
  ctx.fillText(displayUrl, padX, qrY + badgeSize - 4);
}

export function ChapterExportModal({
  locale,
  payload,
  getFirstChapterElement,
  ensureFirstChapterMounted,
  onClose,
}: {
  locale: Locale;
  payload: ChapterExportPayload;
  getFirstChapterElement: () => HTMLElement | null;
  ensureFirstChapterMounted?: () => void;
  onClose: () => void;
}) {
  const ui = copyOf(locale);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const imgTimerRef = useRef<number | null>(null);
  const postTimerRef = useRef<number | null>(null);
  const [mode, setMode] = useState<ExportMode>("long");
  const [theme, setTheme] = useState<CardTheme>("paper");
  const [rendering, setRendering] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [copiedImg, setCopiedImg] = useState(false);
  const [copiedPost, setCopiedPost] = useState(false);

  const resolvedPayload = useMemo<ChapterExportPayload>(() => {
    if (typeof window === "undefined") return payload;
    try {
      const absoluteUrl = new URL(payload.bookUrl, window.location.origin).toString();
      return absoluteUrl === payload.bookUrl ? payload : { ...payload, bookUrl: absoluteUrl };
    } catch {
      return payload;
    }
  }, [payload]);

  const postDraft = useMemo(() => {
    const shareUrl = buildShareUrl(
      resolvedPayload.bookUrl,
      mode === "long" ? "chapter_poster" : "social_card",
    );
    const lines: string[] = [];
    const wrappedTitle =
      locale === "zh"
        ? `《${resolvedPayload.bookTitle}》`
        : locale === "ja" || locale === "ko"
          ? `『${resolvedPayload.bookTitle}』`
          : resolvedPayload.bookTitle;
    lines.push(wrappedTitle);
    if (resolvedPayload.bookStance) lines.push(resolvedPayload.bookStance);
    lines.push("");
    lines.push(`📌 ${resolvedPayload.chapterTitle}`);
    if (resolvedPayload.chapterCopy.summary) {
      lines.push(resolvedPayload.chapterCopy.summary);
    }
    const kpis = resolvedPayload.chapterCopy.sheet?.kpis?.slice(0, 3) ?? [];
    if (kpis.length > 0) {
      lines.push(kpis.map((k) => `${k.label}: ${k.value}`).join(" | "));
    }
    lines.push("");
    lines.push(`🌐 ${ui.shareCardLangBadge}`);
    lines.push(`${ui.exportPostCta(resolvedPayload.totalChapters)} ${shareUrl}`);
    return lines.join("\n");
  }, [locale, mode, resolvedPayload, ui]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      if (imgTimerRef.current) window.clearTimeout(imgTimerRef.current);
      if (postTimerRef.current) window.clearTimeout(postTimerRef.current);
    };
  }, [onClose]);

  useEffect(() => {
    let cancelled = false;

    async function render() {
      const canvas = canvasRef.current;
      if (!canvas) return;
      setRendering(true);
      setErrorMsg(null);

      try {
        if (mode === "card") {
          await drawSocialSummaryCard(canvas, resolvedPayload, theme, ui);
        } else {
          let el = getFirstChapterElement();
          if (!el && ensureFirstChapterMounted) {
            ensureFirstChapterMounted();
            // Wait two frames for React to mount Chapter 1
            await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
            el = getFirstChapterElement();
          }
          if (cancelled) return;
          if (!el) {
            // Graceful fallback to social summary card if Chapter 1 DOM isn't available
            await drawSocialSummaryCard(canvas, resolvedPayload, theme, ui);
          } else {
            await drawChapterLongPoster(canvas, el, resolvedPayload, theme, ui);
          }
        }
      } catch (err) {
        if (!cancelled) {
          console.error("Failed to render chapter export:", err);
          setErrorMsg(ui.exportRenderFailed);
        }
      } finally {
        if (!cancelled) setRendering(false);
      }
    }

    void render();
    return () => {
      cancelled = true;
    };
  }, [ensureFirstChapterMounted, getFirstChapterElement, mode, resolvedPayload, theme, ui]);

  function handleDownload() {
    const canvas = canvasRef.current;
    if (!canvas || rendering) return;
    const link = document.createElement("a");
    const suffix = mode === "long" ? "ch1-poster" : "x-card";
    link.download = `alan-research-${resolvedPayload.bookId}-${suffix}.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();
  }

  async function handleCopyImage() {
    const canvas = canvasRef.current;
    if (!canvas || rendering) return;
    if (typeof ClipboardItem === "undefined" || !navigator.clipboard?.write) {
      handleDownload();
      return;
    }
    try {
      const blob = await new Promise<Blob | null>((resolve) =>
        canvas.toBlob((b) => resolve(b), "image/png"),
      );
      if (!blob) return;
      await navigator.clipboard.write([new ClipboardItem({ "image/png": blob })]);
      setCopiedImg(true);
      if (imgTimerRef.current) window.clearTimeout(imgTimerRef.current);
      imgTimerRef.current = window.setTimeout(() => setCopiedImg(false), 1800);
    } catch {
      handleDownload();
    }
  }

  async function handleCopyPost() {
    try {
      await navigator.clipboard.writeText(postDraft);
      setCopiedPost(true);
      if (postTimerRef.current) window.clearTimeout(postTimerRef.current);
      postTimerRef.current = window.setTimeout(() => setCopiedPost(false), 1800);
    } catch {
      // Ignore clipboard permission errors
    }
  }

  return (
    <div
      className="bm-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={ui.exportModalTitle}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="chapter-export-modal">
        <div className="bm-modal-head">
          <div>
            <h3 className="quote-card-title">{ui.exportModalTitle}</h3>
            <p className="chapter-export-sub">{ui.exportModalSub}</p>
          </div>
          <button
            type="button"
            className="bm-modal-close"
            onClick={onClose}
            aria-label={ui.bookmarkCancel}
          >
            ×
          </button>
        </div>

        <div className="chapter-export-controls">
          <div className="chapter-export-tabs" role="tablist" aria-label={ui.exportModeLabel}>
            <button
              type="button"
              role="tab"
              aria-selected={mode === "long"}
              className={mode === "long" ? "chapter-export-tab is-active" : "chapter-export-tab"}
              onClick={() => setMode("long")}
            >
              {ui.exportModeLong}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === "card"}
              className={mode === "card" ? "chapter-export-tab is-active" : "chapter-export-tab"}
              onClick={() => setMode("card")}
            >
              {ui.exportModeCard}
            </button>
          </div>

          <div className="quote-card-themes" role="group" aria-label={ui.shareCardTheme}>
            <button
              type="button"
              className={theme === "paper" ? "quote-theme-btn is-active" : "quote-theme-btn"}
              onClick={() => setTheme("paper")}
            >
              {ui.shareCardPaper}
            </button>
            <button
              type="button"
              className={theme === "forest" ? "quote-theme-btn is-active" : "quote-theme-btn"}
              onClick={() => setTheme("forest")}
            >
              {ui.shareCardForest}
            </button>
          </div>
        </div>

        <div className="chapter-export-preview">
          {rendering ? (
            <div className="chapter-export-loading" role="status">
              {ui.exportRendering}
            </div>
          ) : null}
          {errorMsg ? <p className="chapter-export-error">{errorMsg}</p> : null}
          <canvas
            ref={canvasRef}
            className={
              rendering
                ? "chapter-export-canvas is-rendering"
                : "chapter-export-canvas"
            }
          />
        </div>

        <div className="chapter-export-foot">
          <button
            type="button"
            className="bm-btn-secondary"
            onClick={() => void handleCopyPost()}
          >
            {copiedPost ? ui.exportPostCopied : ui.exportCopyPost}
          </button>

          <div className="bm-modal-actions">
            <button
              type="button"
              className="bm-btn-secondary"
              disabled={rendering}
              onClick={() => void handleCopyImage()}
            >
              {copiedImg ? ui.shareCardCopied : ui.shareCardCopyImg}
            </button>
            <button
              type="button"
              className="bm-btn-primary"
              disabled={rendering}
              onClick={handleDownload}
            >
              {ui.shareCardDownload}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
