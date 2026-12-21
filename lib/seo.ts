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
      return "剥壳财报";
    default:
      return "Peelbook";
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

/**
 * Find the first colon (`:` or `：`) that is NOT nested inside parentheses `(...)` or `（...）`.
 */
function findTopLevelColon(text: string): number {
  let depth = 0;
  for (let i = 0; i < text.length; i += 1) {
    const ch = text[i];
    if (ch === "(" || ch === "（") {
      depth += 1;
    } else if ((ch === ")" || ch === "）") && depth > 0) {
      depth -= 1;
    } else if (depth === 0 && (ch === ":" || ch === "：")) {
      return i;
    }
  }
  return -1;
}

function attachTickerToBookTitle(
  rawTitle: string,
  ticker: string | null,
  locale: Locale,
): string {
  const title = cleanText(rawTitle);
  if (!ticker || tickerAlreadyPresent(title, ticker)) return title;

  // Strip redundant exchange prefix (e.g. "NASDAQ: AAPL" -> "AAPL") to keep SERP titles concise.
  const stripped = ticker.replace(/^(?:NYSE|NASDAQ|HKEX|SSE|SZSE|KRX|TSE|TYO|OTC|LSE)\s*[:：]\s*/i, "").trim();
  const baseTicker = stripped || ticker;
  const compactTicker = baseTicker.length <= 20 ? baseTicker : baseTicker.split("/")[0]?.trim() || baseTicker;
  const wrapped = usesFullWidthPunct(locale) ? `（${compactTicker}）` : ` (${compactTicker})`;

  const colonIdx = findTopLevelColon(title);
  if (colonIdx > 0 && colonIdx <= 28) {
    return `${title.slice(0, colonIdx)}${wrapped}${title.slice(colonIdx)}`;
  }
  return `${title}${wrapped}`;
}

function extractBookShortPrefix(book: Book, locale: Locale): string {
  const text = bookCopy(book, locale);
  const ticker = extractTickerFromFrame(book, locale);
  const withTicker = attachTickerToBookTitle(text.title, ticker, locale);
  const colonIdx = findTopLevelColon(withTicker);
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

function intentSuffixForShelf(
  shelf: Book["shelf"],
  locale: Locale,
  title: string,
): string | null {
  if (shelf === "company") {
    if (locale === "zh") {
      return /(?:财报|估值|研报|年报|季报)/.test(title) ? null : "财报分析";
    }
    if (locale === "ja") {
      return /(?:決算|財務|分析|レポート)/.test(title) ? null : "決算分析";
    }
    if (locale === "ko") {
      return /(?:실적|재무|분석|리포트)/.test(title) ? null : "실적 분석";
    }
    return /(?:earnings|valuation|analysis|financial|filing)/i.test(title)
      ? null
      : "Earnings Analysis";
  }
  if (shelf === "industry") {
    if (locale === "zh") {
      return /(?:研报|行业|产业链|报告)/.test(title) ? null : "行业研报";
    }
    if (locale === "ja") {
      return /(?:業界|産業|レポート|分析)/.test(title) ? null : "業界レポート";
    }
    if (locale === "ko") {
      return /(?:산업|업종|리포트|분석)/.test(title) ? null : "산업 리포트";
    }
    return /(?:industry|sector|report|analysis)/i.test(title)
      ? null
      : "Industry Analysis";
  }
  return null;
}

function attachSearchIntentToBookTitle(
  title: string,
  shelf: Book["shelf"],
  locale: Locale,
): string {
  const intent = intentSuffixForShelf(shelf, locale, title);
  if (!intent) return title;

  const prefixSep = usesFullWidthPunct(locale) ? "" : " ";
  const colonIdx = findTopLevelColon(title);
  if (colonIdx > 0 && colonIdx <= 42) {
    return `${title.slice(0, colonIdx)}${prefixSep}${intent}${title.slice(colonIdx)}`;
  }
  return `${title}${prefixSep}${intent}`;
}

export function buildHallMetadata(locale: Locale): Metadata {
  const brand = brandNameOf(locale);
  const canonicalUrl = toAbsoluteUrl(`/${locale}`);
  let title: string;
  let rawDescription: string;

  switch (locale) {
    case "zh":
      title = `上市公司财报分析与行业研报图解（美股/港股/A股） | ${brand}`;
      rawDescription =
        "免费阅读美股、港股与A股上市公司财报分析、招股书拆解与行业深度研报。涵盖英伟达、台积电、苹果、腾讯、茅台、福耀玻璃等40+公司与行业专题，用一手财报数据与可视化图表拆清商业模式、自由现金流与估值风险。";
      break;
    case "ja":
      title = `米国株・香港株・中国株の決算分析と業界レポート図解 | ${brand}`;
      rawDescription =
        "NVIDIA、TSMC、Apple、Tencentなど40超の企業・業界特集を一次決算資料から図解で解説。ビジネスモデル、フリーキャッシュフロー、バリュエーションリスクを整理します。";
      break;
    case "ko":
      title = `미국·홍콩·중국 상장사 실적 분석 및 산업 리포트 도해 | ${brand}`;
      rawDescription =
        "엔비디아, TSMC, 애플, 텐센트 등 40여 개 기업·산업 특집의 1차 공시와 실적을 차트로 쉽게 풀어냅니다. 수익 구조, 잉여현금흐름, 밸류에이션 리스크를 한눈에 확인하세요.";
      break;
    default:
      title = `Earnings Analysis & Equity Research Visual Books (US/HK/CN) | ${brand}`;
      rawDescription =
        "Plain-language earnings analysis, SEC filing breakdowns, and industry deep dives across 40+ company & sector books—including Nvidia, TSMC, Apple, and Tencent—with visual charts.";
      break;
  }

  const description = formatMetaDescription(rawDescription, locale);

  return {
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
      languages: buildHreflangMap(ACTIVE_LOCALES, (loc) => `/${loc}`),
    },
    openGraph: {
      title,
      description,
      siteName: brand,
      url: canonicalUrl,
      locale: ogLocaleOf(locale),
      type: "website",
      images: [
        { url: toAbsoluteUrl("/og-cover.png"), width: 1200, height: 630, alt: title },
        { url: toAbsoluteUrl("/icon-512.png"), width: 512, height: 512, alt: brand },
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

export function buildHallJsonLd(locale: Locale) {
  const brand = brandNameOf(locale);
  const canonicalUrl = toAbsoluteUrl(`/${locale}`);
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: brand,
    alternateName: locale === "zh" ? "Peelbook" : "剥壳财报",
    url: canonicalUrl,
    inLanguage: hreflangOf(locale),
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

export function buildBookTitle(book: Book, locale: Locale): string {
  const contentLocale = resolvedBookLocale(book, locale);
  const text = bookCopy(book, contentLocale);
  const brand = brandNameOf(contentLocale);
  const ticker = extractTickerFromFrame(book, contentLocale);
  const withTicker = attachTickerToBookTitle(text.title, ticker, contentLocale);
  const enrichedTitle = attachSearchIntentToBookTitle(withTicker, book.shelf, contentLocale);

  if (findTopLevelColon(enrichedTitle) >= 0 || enrichedTitle.length >= 24) {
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
