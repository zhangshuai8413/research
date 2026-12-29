import QRCode from "qrcode";

export type ShareMedium = "chapter_poster" | "social_card" | "quote_card";

export function buildShareUrl(baseUrl: string, medium: ShareMedium): string {
  try {
    const parsed = new URL(baseUrl);
    if (!parsed.searchParams.has("utm_source")) {
      parsed.searchParams.set("utm_source", "share");
    }
    parsed.searchParams.set("utm_medium", medium);
    return parsed.toString();
  } catch {
    return baseUrl;
  }
}

export function formatDisplayUrl(rawUrl: string, maxLen = 48): string {
  try {
    const parsed = new URL(rawUrl);
    const clean = `${parsed.host}${parsed.pathname}`.replace(/\/$/, "");
    return clean.length > maxLen ? `${clean.slice(0, maxLen - 1)}…` : clean;
  } catch {
    const stripped = rawUrl.replace(/^https?:\/\//, "").split("?")[0] ?? rawUrl;
    return stripped.length > maxLen ? `${stripped.slice(0, maxLen - 1)}…` : stripped;
  }
}

export async function renderQrToCanvas(
  url: string,
  size: number,
  colors: { dark: string; light: string } = { dark: "#163b2d", light: "#ffffff" },
): Promise<HTMLCanvasElement> {
  const qrCanvas = document.createElement("canvas");
  await QRCode.toCanvas(qrCanvas, url, {
    width: size,
    margin: 1,
    errorCorrectionLevel: "M",
    color: colors,
  });
  return qrCanvas;
}

export function wrapCanvasText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
  maxLines: number,
): string[] {
  const lines: string[] = [];
  const paragraphs = text.replace(/\r/g, "").split("\n");
  const tokenRe =
    /[\u4e00-\u9fff\u3040-\u30ff\uac00-\ud7af]|[^\s\u4e00-\u9fff\u3040-\u30ff\uac00-\ud7af]+|\s+/g;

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

export function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  width: number,
  height: number,
  radius: number,
) {
  const r = Math.min(radius, width / 2, height / 2);
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + width, y, x + width, y + height, r);
  ctx.arcTo(x + width, y + height, x, y + height, r);
  ctx.arcTo(x, y + height, x, y, r);
  ctx.arcTo(x, y, x + width, y, r);
  ctx.closePath();
}

let brandIconPromise: Promise<HTMLImageElement | null> | null = null;

export function loadBrandIcon(): Promise<HTMLImageElement | null> {
  if (typeof window === "undefined") return Promise.resolve(null);
  if (!brandIconPromise) {
    brandIconPromise = new Promise((resolve) => {
      const img = new Image();
      img.crossOrigin = "anonymous";
      img.onload = () => resolve(img);
      img.onerror = () => {
        brandIconPromise = null;
        resolve(null);
      };
      img.src = "/icon-192.png";
    });
  }
  return brandIconPromise;
}

export function drawBrandIcon(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement | null,
  x: number,
  y: number,
  size: number,
  radius = Math.round(size * 0.22),
): boolean {
  if (!img) return false;
  ctx.save();
  drawRoundedRect(ctx, x, y, size, size, radius);
  ctx.clip();
  ctx.drawImage(img, x, y, size, size);
  ctx.restore();

  ctx.save();
  drawRoundedRect(ctx, x, y, size, size, radius);
  ctx.strokeStyle = "rgba(0, 0, 0, 0.12)";
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ctx.restore();
  return true;
}
