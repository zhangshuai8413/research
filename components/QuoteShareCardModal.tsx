"use client";

import { useEffect, useRef, useState } from "react";
import type { Locale } from "@/lib/types";
import { copyOf } from "@/lib/ui";

export type QuoteCardPayload = {
  bookTitle: string;
  chapterTitle?: string;
  quote: string;
  url: string;
};

type CardTheme = "paper" | "forest";

function wrapTextLines(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
  maxLines: number,
): string[] {
  const lines: string[] = [];
  const paragraphs = text.replace(/\r/g, "").split("\n");
  const tokenRe = /[\u4e00-\u9fff\u3040-\u30ff\uac00-\ud7af]|[^\s\u4e00-\u9fff\u3040-\u30ff\uac00-\ud7af]+|\s+/g;

  for (const para of paragraphs) {
    const trimmed = para.trim();
    if (!trimmed) continue;
    const tokens = trimmed.match(tokenRe) ?? Array.from(trimmed);
    let current = "";

    for (const token of tokens) {
      if (!current && /^\s+$/.test(token)) continue;
      const candidate = current + token;
      if (ctx.measureText(candidate).width > maxWidth && current.length > 0) {
        lines.push(current.trimEnd());
        current = /^\s+$/.test(token) ? "" : token;
        if (lines.length >= maxLines) {
          lines[maxLines - 1] = `${lines[maxLines - 1].slice(0, -1)}…`;
          return lines;
        }
      } else {
        current = candidate;
      }
    }
    if (current.trim()) {
      lines.push(current.trimEnd());
      if (lines.length >= maxLines) {
        return lines;
      }
    }
  }
  return lines;
}

function drawQuoteCard(
  canvas: HTMLCanvasElement,
  payload: QuoteCardPayload,
  theme: CardTheme,
  siteName: string,
  siteTagline: string,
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

  // Measure quote lines first to determine adaptive height
  ctx.font = '600 42px "PingFang SC", "Noto Sans SC", -apple-system, BlinkMacSystemFont, sans-serif';
  const quoteLines = wrapTextLines(ctx, payload.quote, maxTextW, 10);
  const quoteLineH = 66;
  const quoteBlockH = Math.max(180, quoteLines.length * quoteLineH);

  const height = Math.max(760, 420 + quoteBlockH);
  canvas.width = width;
  canvas.height = height;

  // Background
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, width, height);

  // Subtle editorial outer frame
  ctx.strokeStyle = cardBorder;
  ctx.lineWidth = 3;
  ctx.strokeRect(28, 28, width - 56, height - 56);

  // Top accent bar
  ctx.fillStyle = accent;
  ctx.fillRect(padX, 78, 52, 6);

  // Brand + kicker
  ctx.fillStyle = accent;
  ctx.font = '700 24px "PingFang SC", -apple-system, sans-serif';
  ctx.fillText(siteName, padX, 128);

  ctx.fillStyle = muted;
  ctx.font = '500 20px "PingFang SC", -apple-system, sans-serif';
  ctx.fillText(siteTagline, padX + ctx.measureText(siteName).width + 18, 128);

  // Large decorative quotation mark
  ctx.fillStyle = quoteMarkColor;
  ctx.font = '700 130px Georgia, serif';
  ctx.fillText("“", padX - 10, 265);

  // Quote body
  ctx.fillStyle = ink;
  ctx.font = '600 42px "PingFang SC", "Noto Sans SC", -apple-system, BlinkMacSystemFont, sans-serif';
  let cursorY = 278;
  for (const line of quoteLines) {
    ctx.fillText(line, padX, cursorY);
    cursorY += quoteLineH;
  }

  // Divider line
  const footTop = height - 178;
  ctx.strokeStyle = ruleColor;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(padX, footTop);
  ctx.lineTo(width - padX, footTop);
  ctx.stroke();

  // Source book + chapter
  ctx.fillStyle = ink;
  ctx.font = '600 26px "PingFang SC", -apple-system, sans-serif';
  const sourceLine = payload.chapterTitle
    ? `《${payload.bookTitle}》 · ${payload.chapterTitle}`
    : `《${payload.bookTitle}》`;
  const clippedSource = wrapTextLines(ctx, sourceLine, maxTextW, 1)[0] ?? sourceLine;
  ctx.fillText(clippedSource, padX, footTop + 56);

  // URL footer
  ctx.fillStyle = muted;
  ctx.font = '500 20px ui-monospace, SFMono-Regular, Menlo, monospace';
  const displayUrl = payload.url.replace(/^https?:\/\//, "");
  const clippedUrl = displayUrl.length > 64 ? `${displayUrl.slice(0, 61)}…` : displayUrl;
  ctx.fillText(clippedUrl, padX, footTop + 98);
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
    const canvas = canvasRef.current;
    if (!canvas) return;
    drawQuoteCard(canvas, payload, theme, ui.site, ui.shareCardTagline);
  }, [payload, theme, ui.shareCardTagline, ui.site]);

  function handleDownload() {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const link = document.createElement("a");
    link.download = `clear-ledger-quote-${Date.now()}.png`;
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
