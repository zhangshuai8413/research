"use client";

import { useEffect, useRef, useState } from "react";
import {
  buildShareUrl,
  drawBrandIcon,
  drawRoundedRect,
  formatDisplayUrl,
  loadBrandIcon,
  renderQrToCanvas,
  wrapCanvasText,
} from "@/lib/share-qr";
import type { Locale } from "@/lib/types";
import { copyOf } from "@/lib/ui";

export type QuoteCardPayload = {
  bookTitle: string;
  chapterTitle?: string;
  quote: string;
  url: string;
};

type CardTheme = "paper" | "forest";

const CANVAS_SANS_STACK =
  '"PingFang SC", "Hiragino Sans", "Apple SD Gothic Neo", "Noto Sans SC", "Noto Sans JP", "Noto Sans KR", -apple-system, BlinkMacSystemFont, sans-serif';

function formatBookSource(bookTitle: string, chapterTitle: string | undefined, locale: Locale): string {
  const wrapped =
    locale === "zh"
      ? `《${bookTitle}》`
      : locale === "ja" || locale === "ko"
        ? `『${bookTitle}』`
        : bookTitle;
  return chapterTitle ? `${wrapped} · ${chapterTitle}` : wrapped;
}

async function drawQuoteCard(
  canvas: HTMLCanvasElement,
  payload: QuoteCardPayload,
  locale: Locale,
  theme: CardTheme,
  siteName: string,
  siteTagline: string,
  langBadge: string,
  isCancelled: () => boolean,
) {
  const width = 1080;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const isForest = theme === "forest";
  const bg = isForest ? "#163b2d" : "#fbf9f5";
  const cardBorder = isForest ? "#2b664f" : "#dfd6c7";
  const ink = isForest ? "#fffdf8" : "#1c1917";
  const muted = isForest ? "#c6ddd1" : "#5f584e";
  const accent = isForest ? "#e6b88a" : "#1e4d3a";
  const quoteMarkColor = isForest ? "rgba(230, 184, 138, 0.28)" : "rgba(138, 75, 50, 0.22)";
  const ruleColor = isForest ? "rgba(198, 221, 209, 0.22)" : "#e3dcd0";

  const padX = 88;
  const maxTextW = width - padX * 2;

  // Render QR offscreen first so a stale async render never overwrites a newer theme
  const qrSize = 136;
  const qrPad = 10;
  const badgeSize = qrSize + qrPad * 2;
  const shareUrl = buildShareUrl(payload.url, "quote_card");
  const [qrCanvas, brandIcon] = await Promise.all([
    renderQrToCanvas(shareUrl, qrSize, {
      dark: "#163b2d",
      light: "#ffffff",
    }),
    loadBrandIcon(),
  ]);
  if (isCancelled()) return;

  // Measure quote lines first to determine adaptive height
  ctx.font = `600 42px ${CANVAS_SANS_STACK}`;
  const quoteLines = wrapCanvasText(ctx, payload.quote, maxTextW, 10);
  const quoteLineH = 66;
  const quoteBlockH = Math.max(180, quoteLines.length * quoteLineH);

  const height = Math.max(840, 500 + quoteBlockH);
  canvas.width = width;
  canvas.height = height;

  // Background
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, width, height);

  // Subtle editorial outer frame
  ctx.strokeStyle = cardBorder;
  ctx.lineWidth = 3;
  ctx.strokeRect(28, 28, width - 56, height - 56);

  // Brand icon + name + core positioning
  const iconSize = 58;
  const hasIcon = drawBrandIcon(ctx, brandIcon, padX, 88, iconSize, 13);
  const brandTextX = hasIcon ? padX + iconSize + 18 : padX;
  const brandTextMaxW = width - padX - brandTextX;

  ctx.fillStyle = accent;
  ctx.font = `700 26px ${CANVAS_SANS_STACK}`;
  ctx.fillText(siteName, brandTextX, 114);

  ctx.fillStyle = muted;
  ctx.font = `600 19px ${CANVAS_SANS_STACK}`;
  const clippedTag = wrapCanvasText(ctx, siteTagline, brandTextMaxW, 1)[0] ?? siteTagline;
  ctx.fillText(clippedTag, brandTextX, 143);

  // Large decorative quotation mark
  ctx.fillStyle = quoteMarkColor;
  ctx.font = '700 130px Georgia, serif';
  ctx.fillText("“", padX - 10, 265);

  // Quote body
  ctx.fillStyle = ink;
  ctx.font = `600 42px ${CANVAS_SANS_STACK}`;
  let cursorY = 278;
  for (const line of quoteLines) {
    ctx.fillText(line, padX, cursorY);
    cursorY += quoteLineH;
  }

  // Divider line
  const footTop = height - 242;
  ctx.strokeStyle = ruleColor;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(padX, footTop);
  ctx.lineTo(width - padX, footTop);
  ctx.stroke();

  // QR code badge on the right
  const qrX = width - padX - badgeSize;
  const qrY = footTop + 32;

  drawRoundedRect(ctx, qrX, qrY, badgeSize, badgeSize, 12);
  ctx.fillStyle = "#ffffff";
  ctx.fill();
  ctx.strokeStyle = cardBorder;
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ctx.drawImage(qrCanvas, qrX + qrPad, qrY + qrPad, qrSize, qrSize);

  // Left footer metadata
  const footTextW = qrX - padX - 28;
  ctx.fillStyle = ink;
  ctx.font = `600 26px ${CANVAS_SANS_STACK}`;
  const sourceLine = formatBookSource(payload.bookTitle, payload.chapterTitle, locale);
  const sourceLines = wrapCanvasText(ctx, sourceLine, footTextW, 2);
  let fy = footTop + 56;
  for (const line of sourceLines) {
    ctx.fillText(line, padX, fy);
    fy += 36;
  }

  // 4-language support pill
  ctx.font = `600 18px ${CANVAS_SANS_STACK}`;
  const clippedLang = wrapCanvasText(ctx, langBadge, footTextW - 22, 1)[0] ?? langBadge;
  const langPillW = Math.min(footTextW, ctx.measureText(clippedLang).width + 24);
  const langY = fy - 6;
  drawRoundedRect(ctx, padX, langY, langPillW, 32, 16);
  ctx.fillStyle = isForest ? "rgba(230, 184, 138, 0.16)" : "rgba(30, 77, 58, 0.10)";
  ctx.fill();
  ctx.fillStyle = accent;
  ctx.fillText(clippedLang, padX + 12, langY + 22);

  // URL footer
  ctx.fillStyle = accent;
  ctx.font = '500 19px ui-monospace, SFMono-Regular, Menlo, monospace';
  ctx.fillText(formatDisplayUrl(payload.url, 42), padX, qrY + badgeSize - 4);
}

export function QuoteShareCardModal({
  locale,
  payload,
  onClose,
}: {
  locale: Locale;
  payload: QuoteCardPayload;
  onClose: () => void;
}) {
  const ui = copyOf(locale);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const copyTimerRef = useRef<number | null>(null);
  const [theme, setTheme] = useState<CardTheme>("paper");
  const [copiedImg, setCopiedImg] = useState(false);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
    };
  }, [onClose]);

  useEffect(() => {
    let cancelled = false;
    const canvas = canvasRef.current;
    if (!canvas) return;
    void drawQuoteCard(
      canvas,
      payload,
      locale,
      theme,
      ui.site,
      ui.shareCardTagline,
      ui.shareCardLangBadge,
      () => cancelled,
    );
    return () => {
      cancelled = true;
    };
  }, [locale, payload, theme, ui.shareCardLangBadge, ui.shareCardTagline, ui.site]);

  function handleDownload() {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const link = document.createElement("a");
    link.download = `alan-research-quote-${Date.now()}.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();
  }

  async function handleCopyImage() {
    const canvas = canvasRef.current;
    if (!canvas || typeof ClipboardItem === "undefined" || !navigator.clipboard?.write) {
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
      if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
      copyTimerRef.current = window.setTimeout(() => setCopiedImg(false), 1800);
    } catch {
      handleDownload();
    }
  }

  return (
    <div
      className="bm-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={ui.shareCardTitle}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="quote-card-modal">
        <div className="bm-modal-head">
          <h3 className="quote-card-title">{ui.shareCardTitle}</h3>
          <button
            type="button"
            className="bm-modal-close"
            onClick={onClose}
            aria-label={ui.bookmarkCancel}
          >
            ×
          </button>
        </div>

        <div className="quote-card-preview">
          <canvas ref={canvasRef} className="quote-card-canvas" />
        </div>

        <div className="quote-card-foot">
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

          <div className="bm-modal-actions">
            <button type="button" className="bm-btn-secondary" onClick={() => void handleCopyImage()}>
              {copiedImg ? ui.shareCardCopied : ui.shareCardCopyImg}
            </button>
            <button type="button" className="bm-btn-primary" onClick={handleDownload}>
              {ui.shareCardDownload}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
