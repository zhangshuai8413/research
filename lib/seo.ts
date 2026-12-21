import type { Metadata } from "next";
import { chapterReady } from "./chapter";
import { bookCopy, bookFrame, chapterCopy } from "./content";
import { ACTIVE_LOCALES, localeFallbackOrder } from "./locales";
import { plainCardOf } from "./plain-cards";
import type { Book, Chapter, ChapterCopy, Locale } from "./types";

const DEFAULT_SITE_URL = "https://research.alan-design.win";

/**
 * Always resolve to the canonical production origin for SEO metadata,
 * canonical links, hreflang alternates, JSON-LD, sitemap.xml, and robots.txt.
 * Never leak localhost or preview domains into static HTML.
 */
export function getSiteUrl(): string {
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(/\/+$/, "");
  if (raw && /^https:\/\/research\.alan-design\.win$/i.test(raw)) {
    return raw;
  }
  return DEFAULT_SITE_URL;
}

export const SITE_URL = getSiteUrl();

export function toAbsoluteUrl(pathname: string): string {
  const normalized = pathname.startsWith("/") ? pathname : `/${pathname}`;
  return `${SITE_URL}${normalized}`;
}

export function hreflangOf(locale: Locale): string {
  if (locale === "zh") return "zh-Hans";
  return locale;
}

export function ogLocaleOf(locale: Locale): string {
  switch (locale) {
    case "zh":
      return "zh_CN";
    case "ja":
      return "ja_JP";
    case "ko":
      return "ko_KR";
    default:
      return "en_US";
  }
}

export function brandNameOf(locale: Locale): string {
  switch (locale) {
    case "zh":
      return "明账";
    case "ja":
      return "明帳 Clear Ledger";
    case "ko":
      return "명장 Clear Ledger";
    default:
      return "Clear Ledger";
  }
}

export function nativeBookLocales(book: Book): Locale[] {
  return ACTIVE_LOCALES.filter((loc) => Boolean(book[loc]));
}

export function resolvedBookLocale(book: Book, locale: Locale): Locale {
  for (const code of localeFallbackOrder(locale)) {
    if (book[code]) return code;
  }
  return "zh";
}

export function nativeChapterLocales(book: Book, chapter: Chapter): Locale[] {
  if (!chapter.released) return [];
  return ACTIVE_LOCALES.filter((loc) => {
    const copy = chapter[loc];
    return Boolean(book[loc]) && Boolean(copy) && chapterReady(chapter, copy);
  });
}

export function resolvedChapterLocale(
  book: Book,
  chapter: Chapter,
  locale: Locale,
): Locale {
  for (const code of localeFallbackOrder(locale)) {
    const copy = chapter[code];
    if (book[code] && copy && chapterReady(chapter, copy)) {
      return code;
    }
  }
  return resolvedBookLocale(book, locale);
}

/**
 * Build hreflang map strictly from verified, natively existing locales
 * (guaranteed HTTP 200 and distinct language content).
 */
export function buildHreflangMap(
  availableLocales: readonly Locale[],
  pathForLocale: (locale: Locale) => string,
): Record<string, string> {
  const languages: Record<string, string> = {};
  for (const loc of availableLocales) {
    languages[hreflangOf(loc)] = toAbsoluteUrl(pathForLocale(loc));
  }
  const defaultLocale: Locale = availableLocales.includes("en")
    ? "en"
    : availableLocales[0] ?? "zh";
  languages["x-default"] = toAbsoluteUrl(pathForLocale(defaultLocale));
  return languages;
}

function cleanText(value: string): string {
  return value.replace(/\s+/g, " ").trim();
}

function isCompactCharLocale(locale: Locale): boolean {
  return locale === "zh" || locale === "ja" || locale === "ko";
}

function usesFullWidthPunct(locale: Locale): boolean {
  return locale === "zh" || locale === "ja";
}

/**
 * Truncate description cleanly into the ~70–155 char sweet spot without
 * slicing words or numbers in half.
 */
export function formatMetaDescription(raw: string, locale: Locale): string {
  const text = cleanText(raw);
  const maxLen = isCompactCharLocale(locale) ? 135 : 155;
  const minCut = isCompactCharLocale(locale) ? 70 : 95;
  if (text.length <= maxLen) return text;

  const slice = text.slice(0, maxLen);

  // Prefer cutting at a sentence or clause boundary when available.
  const boundaries = usesFullWidthPunct(locale)
    ? ["。", "；", "！", "？", "，", "、", " "]
    : locale === "ko"
      ? [". ", "。", "; ", "! ", "? ", ", ", " "]
      : [". ", "; ", "—", " – ", ", ", " "];

  for (const sep of boundaries) {
    const idx = slice.lastIndexOf(sep);
    if (idx >= minCut) {
      const keepTerminal = sep === "。" || sep === "！" || sep === "？" || sep === ". " || sep === "! " || sep === "? ";
      const end = keepTerminal ? idx + 1 : idx;
      return slice.slice(0, end).replace(/[,，;；、:\s]+$/, "").trim() + (keepTerminal ? "" : "…");
    }
  }

  return slice.replace(/[,，;；、:\s]+$/, "").trim() + "…";
}

/**
 * Extract ticker snippet (e.g. "00700.HK", "NASDAQ: MU", "BABA / 09988.HK")
 * from the book's reading frame title when available.
 */
function extractTickerFromFrame(book: Book, locale: Locale): string | null {
  const frame = bookFrame(book, locale);
  if (!frame?.title) return null;
  const match = frame.title.match(/[（(]([^）)]+)[）)]/);
  if (!match?.[1]) return null;
  const inner = match[1].trim();
  // Verify it looks like a stock ticker / exchange symbol.
  if (/(?:[A-Z]{2,5}|\d{4,6}\.(?:HK|SH|SZ|TW|KS|T))/.test(inner)) {
    return inner;
  }
  return null;
}

const EXCHANGE_PREFIXES = new Set(["NYSE", "NASDAQ", "HKEX", "SSE", "SZSE", "KRX", "TSE", "TYO", "OTC", "LSE"]);

function tickerAlreadyPresent(title: string, ticker: string): boolean {
  const tokens = ticker
    .split(/[/|,:：\s]+/)
    .map((t) => t.trim())
    .filter((t) => !EXCHANGE_PREFIXES.has(t.toUpperCase()))
    .filter((t) => /^(?:[A-Z]{1,5}|\d{4,6}(?:\.[A-Z]{2})?)$/.test(t));
  return tokens.some((token) => {
    if (token.length === 1) {
      return new RegExp(`[（(]${token}[）)]|\\b${token}\\b`).test(title);
    }
    return title.includes(token);
  });
}

function attachTickerToBookTitle(
  rawTitle: string,
  ticker: string | null,
  locale: Locale,
): string {
  const title = cleanText(rawTitle);
  if (!ticker || tickerAlreadyPresent(title, ticker)) return title;

  // Pick the shortest clean symbol if ticker has verbose exchange prefix (e.g. "NASDAQ: AAPL" -> "AAPL" or keep full if short)
  const compactTicker = ticker.length <= 20 ? ticker : ticker.split("/")[0]?.trim() || ticker;
  const wrapped = usesFullWidthPunct(locale) ? `（${compactTicker}）` : ` (${compactTicker})`;

  const colonIdx = title.search(/[：:]/);
  if (colonIdx > 0 && colonIdx <= 28) {
    return `${title.slice(0, colonIdx)}${wrapped}${title.slice(colonIdx)}`;
  }
  return `${title}${wrapped}`;
}

function extractBookShortPrefix(book: Book, locale: Locale): string {
  const text = bookCopy(book, locale);
  const ticker = extractTickerFromFrame(book, locale);
  const withTicker = attachTickerToBookTitle(text.title, ticker, locale);
  const colonIdx = withTicker.search(/[：:]/);
  if (colonIdx > 0 && colonIdx <= 36) {
    return withTicker.slice(0, colonIdx).trim();
  }
  return withTicker;
}

/**
 * Extract supplementary numeric/factual text from structured chapter layouts
 * in case a chapter's stance + summary is too brief.
 */
function extractChapterFactSnippet(copy: ChapterCopy, locale: Locale): string {
  const parts: string[] = [];
  const full = usesFullWidthPunct(locale);
  const colon = full ? "：" : ": ";
  const comma = full ? "，" : ", ";
  const semi = full ? "；" : "; ";

  if (copy.points?.length) {
    const p = copy.points[0];
    if (p.contrast) {
      parts.push(
        full
          ? `${p.judge}（${p.contrast.left} vs ${p.contrast.right}）`
          : `${p.judge} (${p.contrast.left} vs ${p.contrast.right})`,
      );
    } else {
      parts.push(`${p.judge}${colon}${p.anchor}`);
    }
  } else if (copy.sheet?.kpis?.length) {
    const kpiSummary = copy.sheet.kpis
      .slice(0, 3)
      .map((k) => `${k.label} ${k.value}`)
      .join(comma);
    if (kpiSummary) parts.push(kpiSummary);
  } else if (copy.scenarios?.cards?.length) {
    const scSummary = copy.scenarios.cards
      .slice(0, 3)
      .map((c) => `${c.tag} ${c.headline}`)
      .join(" / ");
    if (scSummary) parts.push(scSummary);
  } else if (copy.bridge?.steps?.length) {
    const bSummary = copy.bridge.steps
      .slice(0, 3)
      .map((s) => `${s.label} ${s.display}`)
      .join(" → ");
    if (bSummary) parts.push(bSummary);
  } else if (copy.compare) {
    const leftLine = copy.compare.left.lines[0];
    const rightLine = copy.compare.right.lines[0];
    if (leftLine && rightLine) {
      parts.push(`${copy.compare.left.name}${colon}${leftLine}${semi}${copy.compare.right.name}${colon}${rightLine}`);
    }
  } else if (copy.timeline?.length) {
    parts.push(`${copy.timeline[0].when} ${copy.timeline[0].what}`);
  }

  return parts.join(" ");
}

export function buildBookTitle(book: Book, locale: Locale): string {
  const contentLocale = resolvedBookLocale(book, locale);
  const text = bookCopy(book, contentLocale);
  const brand = brandNameOf(contentLocale);
  const ticker = extractTickerFromFrame(book, contentLocale);
  const enrichedTitle = attachTickerToBookTitle(text.title, ticker, contentLocale);

  if (/[：:]/.test(enrichedTitle) || enrichedTitle.length >= 24) {
    return `${enrichedTitle} | ${brand}`;
  }

  const sep = usesFullWidthPunct(contentLocale) ? "：" : ": ";
  return `${enrichedTitle}${sep}${cleanText(text.stance)} | ${brand}`;
}

export function buildBookDescription(book: Book, locale: Locale): string {
  const contentLocale = resolvedBookLocale(book, locale);
  const text = bookCopy(book, contentLocale);
  const plain = plainCardOf(book.id, contentLocale);
  const sep = usesFullWidthPunct(contentLocale) ? "。" : ". ";

  const candidates = [text.stance, text.blurb, plain?.oneLiner]
    .map((s) => cleanText(s ?? ""))
    .filter(Boolean);

  const combined = candidates.join(sep).replace(/。。+/g, "。").replace(/\.\.+/g, ".");
  return formatMetaDescription(combined, contentLocale);
}

export function buildChapterTitle(
  book: Book,
  chapter: Chapter,
  locale: Locale,
): string {
  const contentLocale = resolvedChapterLocale(book, chapter, locale);
  const chCopy = chapterCopy(chapter, contentLocale);
  const brand = brandNameOf(contentLocale);
  const bookPrefix = extractBookShortPrefix(book, contentLocale);
  const chTitle = cleanText(chCopy.title);

  // Avoid repeating company name if chapter title already starts with it.
  const baseName = bookPrefix.replace(/[（(][^）)]+[）)]/g, "").trim();
  const alreadyHasBook = baseName.length >= 2 && chTitle.toLowerCase().includes(baseName.toLowerCase());

  if (alreadyHasBook) {
    return `${chTitle} | ${brand}`;
  }

  const sep = usesFullWidthPunct(contentLocale) ? "：" : " — ";
  return `${bookPrefix}${sep}${chTitle} | ${brand}`;
}

export function buildChapterDescription(
  book: Book,
  chapter: Chapter,
  locale: Locale,
): string {
  const contentLocale = resolvedChapterLocale(book, chapter, locale);
  const chCopy = chapterCopy(chapter, contentLocale);
  const bCopy = bookCopy(book, contentLocale);
  const sep = usesFullWidthPunct(contentLocale) ? "。" : ". ";

  const parts: string[] = [];
  if (chCopy.stance) parts.push(cleanText(chCopy.stance));
  if (chCopy.summary) parts.push(cleanText(chCopy.summary));

  const currentLen = parts.join(sep).length;
  const minTarget = isCompactCharLocale(contentLocale) ? 70 : 95;
  if (currentLen < minTarget) {
    const fact = extractChapterFactSnippet(chCopy, contentLocale);
    if (fact) parts.push(cleanText(fact));
  }
  if (parts.join(sep).length < minTarget) {
    parts.push(cleanText(bCopy.stance));
  }

  const combined = parts.join(sep).replace(/。。+/g, "。").replace(/\.\.+/g, ".");
  return formatMetaDescription(combined, contentLocale);
}

export function buildBookMetadata(book: Book, locale: Locale): Metadata {
  const contentLocale = resolvedBookLocale(book, locale);
  const available = nativeBookLocales(book);
  const canonicalUrl = toAbsoluteUrl(`/${contentLocale}/${book.id}`);
  const title = buildBookTitle(book, locale);
  const description = buildBookDescription(book, locale);
  const brand = brandNameOf(contentLocale);

  return {
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
      languages: buildHreflangMap(available, (loc) => `/${loc}/${book.id}`),
    },
    openGraph: {
      title,
      description,
      siteName: brand,
      url: canonicalUrl,
      locale: ogLocaleOf(contentLocale),
      type: "article",
      publishedTime: book.updated,
      modifiedTime: book.updated,
      images: [
        { url: toAbsoluteUrl("/og-cover.png"), width: 1200, height: 630, alt: title },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [toAbsoluteUrl("/og-cover.png")],
    },
  };
}

export function buildChapterMetadata(
  book: Book,
  chapter: Chapter,
  locale: Locale,
): Metadata {
  const contentLocale = resolvedChapterLocale(book, chapter, locale);
  const available = nativeChapterLocales(book, chapter);
  const canonicalUrl = toAbsoluteUrl(`/${contentLocale}/${book.id}/${chapter.id}`);
  const title = buildChapterTitle(book, chapter, locale);
  const description = buildChapterDescription(book, chapter, locale);
  const brand = brandNameOf(contentLocale);

  return {
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
      languages:
        available.length > 0
          ? buildHreflangMap(available, (loc) => `/${loc}/${book.id}/${chapter.id}`)
          : undefined,
    },
    openGraph: {
      title,
      description,
      siteName: brand,
      url: canonicalUrl,
      locale: ogLocaleOf(contentLocale),
      type: "article",
      publishedTime: book.updated,
      modifiedTime: book.updated,
      images: [
        { url: toAbsoluteUrl("/og-cover.png"), width: 1200, height: 630, alt: title },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [toAbsoluteUrl("/og-cover.png")],
    },
  };
}

/**
 * Safely serialize JSON-LD for inline <script type="application/ld+json"> tags,
 * escaping "<" so no text value can prematurely close the script element.
 */
export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export function buildBookJsonLd(book: Book, locale: Locale) {
  const contentLocale = resolvedBookLocale(book, locale);
  const canonicalUrl = toAbsoluteUrl(`/${contentLocale}/${book.id}`);
  const brand = brandNameOf(contentLocale);
  const text = bookCopy(book, contentLocale);
  const ticker = extractTickerFromFrame(book, contentLocale);
  const headline = attachTickerToBookTitle(text.title, ticker, contentLocale);
  const description = buildBookDescription(book, locale);

  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline,
    description,
    datePublished: book.updated,
    dateModified: book.updated,
    inLanguage: hreflangOf(contentLocale),
    url: canonicalUrl,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": canonicalUrl,
    },
    image: toAbsoluteUrl("/og-cover.png"),
    author: {
      "@type": "Organization",
      name: brand,
      url: SITE_URL,
    },
    publisher: {
      "@type": "Organization",
      name: brand,
      url: SITE_URL,
      logo: {
        "@type": "ImageObject",
        url: toAbsoluteUrl("/icon-512.png"),
      },
    },
  };
}

export function buildChapterJsonLd(
  book: Book,
  chapter: Chapter,
  locale: Locale,
) {
  const contentLocale = resolvedChapterLocale(book, chapter, locale);
  const canonicalUrl = toAbsoluteUrl(`/${contentLocale}/${book.id}/${chapter.id}`);
  const bookUrl = toAbsoluteUrl(`/${contentLocale}/${book.id}`);
  const brand = brandNameOf(contentLocale);
  const chCopy = chapterCopy(chapter, contentLocale);
  const bCopy = bookCopy(book, contentLocale);
  const description = buildChapterDescription(book, chapter, locale);

  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: cleanText(chCopy.title),
    description,
    datePublished: book.updated,
    dateModified: book.updated,
    inLanguage: hreflangOf(contentLocale),
    url: canonicalUrl,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": canonicalUrl,
    },
    isPartOf: {
      "@type": "CreativeWorkSeries",
      name: cleanText(bCopy.title),
      url: bookUrl,
    },
    image: toAbsoluteUrl("/og-cover.png"),
    author: {
      "@type": "Organization",
      name: brand,
      url: SITE_URL,
    },
    publisher: {
      "@type": "Organization",
      name: brand,
      url: SITE_URL,
      logo: {
        "@type": "ImageObject",
        url: toAbsoluteUrl("/icon-512.png"),
      },
    },
  };
}
