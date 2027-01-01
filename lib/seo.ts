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
      return "Alan 手撕财报";
    default:
      return "Alan Research";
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

const BOOK_TICKER_FALLBACK: Record<string, string> = {
  intel: "NASDAQ: INTC",
  moutai: "600519.SH",
  hog: "002714.SZ",
  google: "NASDAQ: GOOGL",
  berkshire: "NYSE: BRK.B",
  "spacex-tesla": "NASDAQ: TSLA",
  shosha: "8058.T / 8001.T",
};

/**
 * Extract ticker snippet (e.g. "00700.HK", "NASDAQ: MU", "BABA / 09988.HK")
 * from the book's reading frame title when available, with a static fallback
 * for company books whose frame title omits the stock symbol.
 */
export function extractBookTicker(book: Book, locale: Locale): string | null {
  const frame = bookFrame(book, locale);
  if (frame?.title) {
    const match = frame.title.match(/[（(]([^）)]+)[）)]/);
    if (match?.[1]) {
      const inner = match[1].trim();
      if (/(?:[A-Z]{2,5}|\d{4,6}\.(?:HK|SH|SZ|TW|KS|T))/.test(inner)) {
        return inner;
      }
    }
  }
  return BOOK_TICKER_FALLBACK[book.id] ?? null;
}

function shelfSectionLabel(shelf: Book["shelf"], locale: Locale): string {
  if (locale === "zh") {
    return shelf === "company" ? "公司财报深研" : shelf === "industry" ? "行业产业链研报" : "跨市场配置";
  }
  if (locale === "ja") {
    return shelf === "company" ? "企業決算分析" : shelf === "industry" ? "業界レポート" : "資産配分";
  }
  if (locale === "ko") {
    return shelf === "company" ? "기업 실적 분석" : shelf === "industry" ? "산업 리포트" : "자산 배분";
  }
  return shelf === "company" ? "Company Earnings Analysis" : shelf === "industry" ? "Industry Research" : "Market Allocation";
}

function primaryTickerSymbol(ticker: string | null): string | null {
  if (!ticker) return null;
  const stripped = ticker
    .replace(/^(?:NYSE|NASDAQ|HKEX|SSE|SZSE|KRX|TSE|TYO|OTC|LSE)\s*[:：]\s*/i, "")
    .trim();
  const first = stripped.split("/")[0]?.trim() || stripped;
  return first || null;
}

function extractEntityName(book: Book, locale: Locale): string {
  const text = bookCopy(book, locale);
  const raw = cleanText(text.title);
  const colonIdx = findTopLevelColon(raw);
  const head = colonIdx > 0 && colonIdx <= 32 ? raw.slice(0, colonIdx).trim() : raw;
  return head.replace(/[（(][^）)]+[）)]/g, "").trim() || raw;
}

function buildBookKeywords(book: Book, locale: Locale): string[] {
  const brand = brandNameOf(locale);
  const entity = extractEntityName(book, locale);
  const ticker = extractBookTicker(book, locale);
  const symbol = primaryTickerSymbol(ticker);
  const section = shelfSectionLabel(book.shelf, locale);

  const isCompactEntity = isCompactCharLocale(locale) ? entity.length <= 10 : entity.length <= 24;
  const list: string[] = [entity, section, brand];
  if (symbol) list.push(symbol);
  if (book.shelf === "company") {
    if (locale === "zh") {
      if (isCompactEntity) {
        list.push(`${entity}财报`, `${entity}财报分析`, `${entity}估值`);
      }
      list.push("财报分析", "自由现金流");
      if (symbol) list.push(`${symbol} 财报`);
    } else if (locale === "ja") {
      if (isCompactEntity) {
        list.push(`${entity} 決算`, `${entity} 決算分析`, `${entity} 業績`);
      } else {
        list.push("決算分析");
      }
      if (symbol) list.push(`${symbol} 決算`);
    } else if (locale === "ko") {
      if (isCompactEntity) {
        list.push(`${entity} 실적`, `${entity} 실적 분석`, `${entity} 재무`);
      } else {
        list.push("실적 분석");
      }
      if (symbol) list.push(`${symbol} 실적`);
    } else {
      if (isCompactEntity) {
        list.push(`${entity} earnings`, `${entity} earnings analysis`, `${entity} valuation`);
      }
      list.push("earnings analysis", "free cash flow");
      if (symbol) list.push(`${symbol} earnings`);
    }
  } else if (book.shelf === "industry") {
    if (locale === "zh") {
      list.push(isCompactEntity ? `${entity}行业研报` : "行业研报", "产业链分析");
    } else if (locale === "ja") {
      list.push(isCompactEntity ? `${entity} 業界レポート` : "業界レポート");
    } else if (locale === "ko") {
      list.push(isCompactEntity ? `${entity} 산업 리포트` : "산업 리포트");
    } else {
      list.push(isCompactEntity ? `${entity} industry report` : "industry report", "value chain analysis");
    }
  }
  return Array.from(new Set(list.filter(Boolean)));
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

function normalizeCompactTicker(ticker: string): string {
  const cleaned = ticker
    .replace(/^(?:[^,，:：]+[,，]\s*)?(?:NYSE|NASDAQ|HKEX|SSE|SZSE|KRX|TSE|TYO|OTC|LSE)\s*[:：]\s*/i, "")
    .replace(/(?:美股|台股|港股|A股|日股|韩股)\s*/g, "")
    .replace(/\s*\/\s*/g, "/")
    .trim();
  const base = cleaned || ticker;
  return base.length <= 20 ? base : base.split("/")[0]?.trim() || base;
}

function appendTickerWithoutDoubleParen(head: string, compactTicker: string, locale: Locale): string {
  const wrapped = usesFullWidthPunct(locale) ? `（${compactTicker}）` : ` (${compactTicker})`;
  // If head already ends with a parenthetical alias like "Intel（英特尔）" or "Alphabet (Google)",
  // flatten the alias so we never emit awkward double parentheses like "Intel（英特尔）（INTC）".
  const aliasMatch = head.match(/^(.*?)\s*[（(]([^）)]+)[）)]$/);
  if (aliasMatch) {
    const outer = aliasMatch[1].trim();
    const inner = aliasMatch[2].trim();
    if (outer && inner && inner.length <= 16) {
      const joined = usesFullWidthPunct(locale) ? `${outer} ${inner}` : `${outer} / ${inner}`;
      return `${joined}${wrapped}`;
    }
  }
  return `${head}${wrapped}`;
}

function attachTickerToBookTitle(
  rawTitle: string,
  ticker: string | null,
  locale: Locale,
): string {
  const title = cleanText(rawTitle);
  if (!ticker || tickerAlreadyPresent(title, ticker)) return title;

  const compactTicker = normalizeCompactTicker(ticker);
  const colonIdx = findTopLevelColon(title);
  if (colonIdx > 0 && colonIdx <= 32) {
    const head = title.slice(0, colonIdx).trim();
    return `${appendTickerWithoutDoubleParen(head, compactTicker, locale)}${title.slice(colonIdx)}`;
  }
  return appendTickerWithoutDoubleParen(title, compactTicker, locale);
}

function extractBookShortPrefix(book: Book, locale: Locale): string {
  const text = bookCopy(book, locale);
  const ticker = extractBookTicker(book, locale);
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
  hasTicker: boolean,
): string | null {
  if (shelf === "company") {
    if (locale === "zh") {
      if (/(?:财报|估值|研报|年报|季报|深度调研|合并调研|家底调研)/.test(title)) return null;
      return hasTicker ? "财报分析" : "深度调研";
    }
    if (locale === "ja") {
      if (/(?:決算|財務|分析|レポート|調査)/.test(title)) return null;
      return hasTicker ? "決算分析" : "企業分析";
    }
    if (locale === "ko") {
      if (/(?:실적|재무|분석|리포트|리서치)/.test(title)) return null;
      return hasTicker ? "실적 분석" : "기업 분석";
    }
    if (/(?:earnings|valuation|analysis|financial|filing|deep dive)/i.test(title)) return null;
    return hasTicker ? "Earnings Analysis" : "Deep Dive";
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
  hasTicker: boolean,
): string {
  const colonIdx = findTopLevelColon(title);
  const headForIntent = colonIdx > 0 && colonIdx <= 44 ? title.slice(0, colonIdx) : title;
  const intent = intentSuffixForShelf(shelf, locale, headForIntent, hasTicker);
  if (!intent) return title;

  const prefixSep = usesFullWidthPunct(locale) ? "" : " ";
  if (colonIdx > 0 && colonIdx <= 44) {
    const head = title.slice(0, colonIdx).trim();
    const tail = title.slice(colonIdx);
    return `${head}${prefixSep}${intent}${tail}`;
  }
  return `${title}${prefixSep}${intent}`;
}

/**
 * Trim overly long SERP <title> bodies strictly at clean clause boundaries so
 * Google displays the core query + main takeaway without dangling words ("的", "of", "the").
 */
function trimSeoTitleBody(body: string, locale: Locale): string {
  const maxLen = locale === "zh" || locale === "ja" ? 42 : locale === "ko" ? 50 : 74;
  if (body.length <= maxLen) return body;

  const colonIdx = findTopLevelColon(body);
  if (colonIdx > 0 && colonIdx < maxLen - 8) {
    const head = body.slice(0, colonIdx + 1);
    const rest = body.slice(colonIdx + 1).trim();
    const budget = maxLen - head.length - (usesFullWidthPunct(locale) ? 0 : 1);
    if (budget >= 10 && rest.length > budget) {
      const slice = rest.slice(0, budget);
      // Only cut at strong clause separators (never mid-phrase on spaces or particles).
      const boundaries = usesFullWidthPunct(locale)
        ? ["，", "、", "；", "：", "——", "—"]
        : [", ", " & ", " — ", " – ", "; "];
      for (const sep of boundaries) {
        const idx = slice.lastIndexOf(sep);
        if (idx >= Math.max(8, Math.floor(budget * 0.4))) {
          const trimmedRest = slice
            .slice(0, idx)
            .replace(/[,，、;；:：&—–\s]+$/, "")
            .trim();
          if (trimmedRest && !/(?:的|了|与|和|及|の|と|は|を|의|와|과)$/.test(trimmedRest)) {
            return usesFullWidthPunct(locale) ? `${head}${trimmedRest}` : `${head} ${trimmedRest}`;
          }
        }
      }
    }
  }

  return body;
}

export function buildHallMetadata(locale: Locale): Metadata {
  const brand = brandNameOf(locale);
  const canonicalUrl = toAbsoluteUrl(`/${locale}`);
  let title: string;
  let rawDescription: string;
  let keywords: string[];

  switch (locale) {
    case "zh":
      title = `上市公司财报分析与行业研报图解（美股/港股/A股） | ${brand}`;
      rawDescription =
        "手撕美股、港股与A股上市公司财报与行业研报，用结构图表和大白话把百页财报讲明白。涵盖英伟达、台积电、苹果、腾讯、茅台、牧原股份等40+公司专题，一眼看懂钱怎么赚、水分在哪、贵不贵。";
      keywords = [
        "Alan 手撕财报",
        "手撕财报",
        "Alan Research",
        "财报分析",
        "上市公司财报",
        "美股财报分析",
        "港股财报分析",
        "A股财报分析",
        "行业研报",
        "招股书拆解",
        "自由现金流",
        "英伟达财报",
        "台积电财报",
        "腾讯财报",
        "茅台财报",
      ];
      break;
    case "ja":
      title = `米国株・香港株・中国株の決算分析と業界レポート図解 | ${brand}`;
      rawDescription =
        "NVIDIA、TSMC、Apple、Tencentなど40超の企業・業界特集を一次決算資料から図解で解説。ビジネスモデル、フリーキャッシュフロー、バリュエーションリスクを整理します。";
      keywords = [
        "Alan Research",
        "米国株 決算分析",
        "香港株 決算",
        "中国株 決算",
        "業界レポート",
        "NVIDIA 決算",
        "TSMC 決算",
        "フリーキャッシュフロー",
      ];
      break;
    case "ko":
      title = `미국·홍콩·중국 상장사 실적 분석 및 산업 리포트 도해 | ${brand}`;
      rawDescription =
        "엔비디아, TSMC, 애플, 텐센트 등 40여 개 기업·산업 특집의 1차 공시와 실적을 차트로 쉽게 풀어냅니다. 수익 구조, 잉여현금흐름, 밸류에이션 리스크를 한눈에 확인하세요.";
      keywords = [
        "Alan Research",
        "미국 주식 실적 분석",
        "홍콩 주식 실적",
        "산업 리포트",
        "엔비디아 실적",
        "TSMC 실적",
        "잉여현금흐름",
      ];
      break;
    default:
      title = `Earnings Analysis & Equity Research Visual Books (US/HK/CN) | ${brand}`;
      rawDescription =
        "Free visual earnings analysis & SEC filing breakdowns for 40+ US, HK & China stocks—Nvidia, TSMC, Apple, Tencent & more—covering cash flow and risk.";
      keywords = [
        "Alan Research",
        "earnings analysis",
        "equity research",
        "SEC filing breakdown",
        "financial report analysis",
        "free cash flow",
        "Nvidia earnings",
        "TSMC earnings",
        "Apple earnings",
        "Tencent earnings",
      ];
      break;
  }

  const description = formatMetaDescription(rawDescription, locale);

  return {
    title,
    description,
    keywords,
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

export function buildHallJsonLd(locale: Locale, catalog?: readonly Book[]) {
  const brand = brandNameOf(locale);
  const canonicalUrl = toAbsoluteUrl(`/${locale}`);
  const hallMeta = buildHallMetadata(locale);
  const websiteNode = {
    "@type": "WebSite",
    "@id": `${canonicalUrl}#website`,
    name: brand,
    alternateName: locale === "zh" ? "Alan Research" : "Alan 手撕财报",
    description: typeof hallMeta.description === "string" ? hallMeta.description : undefined,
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

  if (!catalog || catalog.length === 0) {
    return {
      "@context": "https://schema.org",
      ...websiteNode,
    };
  }

  const itemListNode = {
    "@type": "ItemList",
    name:
      locale === "zh"
        ? "Alan 手撕财报全部公司与行业专题"
        : locale === "ja"
          ? "Alan Research 企業・業界レポート一覧"
          : locale === "ko"
            ? "Alan Research 기업·산업 리포트 목록"
            : "Alan Research Company & Industry Research Books",
    numberOfItems: catalog.length,
    itemListElement: catalog.map((book, index) => {
      const contentLocale = resolvedBookLocale(book, locale);
      const text = bookCopy(book, contentLocale);
      const ticker = extractBookTicker(book, contentLocale);
      return {
        "@type": "ListItem",
        position: index + 1,
        name: attachTickerToBookTitle(text.title, ticker, contentLocale),
        url: toAbsoluteUrl(`/${contentLocale}/${book.id}`),
      };
    }),
  };

  return {
    "@context": "https://schema.org",
    "@graph": [websiteNode, itemListNode],
  };
}

export function buildBookTitle(book: Book, locale: Locale): string {
  const contentLocale = resolvedBookLocale(book, locale);
  const text = bookCopy(book, contentLocale);
  const brand = brandNameOf(contentLocale);
  const ticker = extractBookTicker(book, contentLocale);
  const withTicker = attachTickerToBookTitle(text.title, ticker, contentLocale);
  const enrichedTitle = attachSearchIntentToBookTitle(
    withTicker,
    book.shelf,
    contentLocale,
    Boolean(ticker),
  );

  if (findTopLevelColon(enrichedTitle) >= 0 || enrichedTitle.length >= 24) {
    return `${trimSeoTitleBody(enrichedTitle, contentLocale)} | ${brand}`;
  }

  const sep = usesFullWidthPunct(contentLocale) ? "：" : ": ";
  const combined = `${enrichedTitle}${sep}${cleanText(text.stance)}`;
  return `${trimSeoTitleBody(combined, contentLocale)} | ${brand}`;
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
    keywords: buildBookKeywords(book, contentLocale),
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
    keywords: buildBookKeywords(book, contentLocale),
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

function buildAboutEntity(book: Book, locale: Locale) {
  const entityName = extractEntityName(book, locale);
  const ticker = extractBookTicker(book, locale);
  const symbol = primaryTickerSymbol(ticker);
  if (book.shelf === "company") {
    return {
      "@type": "Corporation",
      name: entityName,
      ...(symbol ? { tickerSymbol: symbol } : {}),
    };
  }
  return {
    "@type": "Thing",
    name: entityName,
  };
}

function buildBookFaqNode(book: Book, locale: Locale) {
  const plain = plainCardOf(book.id, locale);
  if (!plain) return null;
  const entity = extractEntityName(book, locale);
  const qaPairs: Array<[string, string]> =
    book.shelf === "company"
      ? locale === "zh"
        ? [
            [`${entity}主要是做什么的？`, plain.what],
            [`${entity}是怎么赚钱的？`, plain.money],
            [`看${entity}财报要重点盯哪些指标？`, plain.watch],
            [`投资${entity}的主要风险是什么？`, plain.risk],
          ]
        : locale === "ja"
          ? [
              [`${entity}はどのような事業を展開していますか？`, plain.what],
              [`${entity}の主な収益源は何ですか？`, plain.money],
              [`${entity}の決算で注目すべき指標は何ですか？`, plain.watch],
              [`${entity}の主なリスクは何ですか？`, plain.risk],
            ]
          : locale === "ko"
            ? [
                [`${entity}는 어떤 사업을 하나요?`, plain.what],
                [`${entity}는 어떻게 돈을 버나요?`, plain.money],
                [`${entity} 실적에서 주목할 핵심 지표는 무엇인가요?`, plain.watch],
                [`${entity}의 주요 리스크는 무엇인가요?`, plain.risk],
              ]
            : [
                [`What does ${entity} do?`, plain.what],
                [`How does ${entity} make money?`, plain.money],
                [`What key metrics matter most in ${entity}'s earnings?`, plain.watch],
                [`What are the main risks for ${entity}?`, plain.risk],
              ]
      : book.shelf === "industry"
        ? locale === "zh"
          ? [
              [`${entity}的核心产业链和竞争格局是什么？`, plain.what],
              [`${entity}的利润池主要集中在哪些环节？`, plain.money],
              [`跟踪${entity}要重点盯哪些核心指标？`, plain.watch],
              [`${entity}面临的主要周期与结构性风险是什么？`, plain.risk],
            ]
          : locale === "ja"
            ? [
                [`${entity}の産業構造と主な事業領域は何ですか？`, plain.what],
                [`${entity}の収益源はどこに集中していますか？`, plain.money],
                [`${entity}を分析する上で注目すべき指標は何ですか？`, plain.watch],
                [`${entity}の主なリスクは何ですか？`, plain.risk],
              ]
            : locale === "ko"
              ? [
                  [`${entity}의 핵심 산업 구조는 무엇인가요?`, plain.what],
                  [`${entity}의 수익원은 어디에 집중되어 있나요?`, plain.money],
                  [`${entity} 분석 시 주목할 핵심 지표는 무엇인가요?`, plain.watch],
                  [`${entity}의 주요 리스크는 무엇인가요?`, plain.risk],
                ]
              : [
                  [`What is the core value chain of ${entity}?`, plain.what],
                  [`Where are the profit pools concentrated in ${entity}?`, plain.money],
                  [`What key metrics matter most when tracking ${entity}?`, plain.watch],
                  [`What are the main risks in ${entity}?`, plain.risk],
                ]
        : locale === "zh"
          ? [
              [`${entity}的核心配置逻辑是什么？`, plain.what],
              [`${entity}的收益来源和驱动因素是什么？`, plain.money],
              [`跟踪${entity}要重点盯哪些宏观与市场指标？`, plain.watch],
              [`${entity}面临的主要风险与失效条件是什么？`, plain.risk],
            ]
          : locale === "ja"
            ? [
                [`${entity}の核となる配分ロジックは何ですか？`, plain.what],
                [`${entity}の主なリターン源泉は何ですか？`, plain.money],
                [`${entity}で注目すべき主要指標は何ですか？`, plain.watch],
                [`${entity}の主なリスクは何ですか？`, plain.risk],
              ]
            : locale === "ko"
              ? [
                  [`${entity}의 핵심 배분 논리는 무엇인가요?`, plain.what],
                  [`${entity}의 주요 수익 원천은 무엇인가요?`, plain.money],
                  [`${entity}에서 주목할 핵심 지표는 무엇인가요?`, plain.watch],
                  [`${entity}의 주요 리스크는 무엇인가요?`, plain.risk],
                ]
              : [
                  [`What is the core allocation thesis of ${entity}?`, plain.what],
                  [`What drives returns in ${entity}?`, plain.money],
                  [`What key indicators matter most for ${entity}?`, plain.watch],
                  [`What are the main risks for ${entity}?`, plain.risk],
                ];

  const mainEntity = qaPairs
    .filter(([, answer]) => Boolean(cleanText(answer)))
    .map(([question, answer]) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: {
        "@type": "Answer",
        text: cleanText(answer),
      },
    }));

  if (mainEntity.length === 0) return null;
  return {
    "@type": "FAQPage",
    mainEntity,
  };
}

export function buildBookJsonLd(book: Book, locale: Locale) {
  const contentLocale = resolvedBookLocale(book, locale);
  const canonicalUrl = toAbsoluteUrl(`/${contentLocale}/${book.id}`);
  const hallUrl = toAbsoluteUrl(`/${contentLocale}`);
  const brand = brandNameOf(contentLocale);
  const text = bookCopy(book, contentLocale);
  const ticker = extractBookTicker(book, contentLocale);
  const headline = attachTickerToBookTitle(text.title, ticker, contentLocale);
  const description = buildBookDescription(book, locale);
  const keywords = buildBookKeywords(book, contentLocale);

  const articleNode = {
    "@type": "Article",
    headline,
    description,
    keywords: keywords.join(", "),
    articleSection: shelfSectionLabel(book.shelf, contentLocale),
    about: buildAboutEntity(book, contentLocale),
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
      url: toAbsoluteUrl(`/${contentLocale === "zh" ? "zh" : "en"}/about`),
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

  const breadcrumbNode = {
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: brand,
        item: hallUrl,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: headline,
        item: canonicalUrl,
      },
    ],
  };

  const faqNode = buildBookFaqNode(book, contentLocale);
  const graph: Record<string, unknown>[] = [articleNode, breadcrumbNode];
  if (faqNode) graph.push(faqNode);

  return {
    "@context": "https://schema.org",
    "@graph": graph,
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
  const hallUrl = toAbsoluteUrl(`/${contentLocale}`);
  const brand = brandNameOf(contentLocale);
  const chCopy = chapterCopy(chapter, contentLocale);
  const bCopy = bookCopy(book, contentLocale);
  const ticker = extractBookTicker(book, contentLocale);
  const bookName = attachTickerToBookTitle(bCopy.title, ticker, contentLocale);
  const description = buildChapterDescription(book, chapter, locale);
  const keywords = buildBookKeywords(book, contentLocale);

  const articleNode = {
    "@type": "Article",
    headline: cleanText(chCopy.title),
    description,
    keywords: keywords.join(", "),
    articleSection: shelfSectionLabel(book.shelf, contentLocale),
    about: buildAboutEntity(book, contentLocale),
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
      name: bookName,
      url: bookUrl,
    },
    image: toAbsoluteUrl("/og-cover.png"),
    author: {
      "@type": "Organization",
      name: brand,
      url: toAbsoluteUrl(`/${contentLocale === "zh" ? "zh" : "en"}/about`),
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

  const breadcrumbNode = {
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: brand,
        item: hallUrl,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: bookName,
        item: bookUrl,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: cleanText(chCopy.title),
        item: canonicalUrl,
      },
    ],
  };

  return {
    "@context": "https://schema.org",
    "@graph": [articleNode, breadcrumbNode],
  };
}
