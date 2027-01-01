import { bookCopy, books } from "@/lib/content";
import { plainCardOf } from "@/lib/plain-cards";
import {
  extractBookTicker,
  nativeBookLocales,
  SITE_URL,
  toAbsoluteUrl,
} from "@/lib/seo";
import type { Book } from "@/lib/types";

export const dynamic = "force-static";

function cleanLine(value: string): string {
  return value.replace(/\s+/g, " ").trim();
}

function escapeMdLinkText(value: string): string {
  return cleanLine(value).replace(/[\[\]]/g, "\\$&");
}

function formatBookLine(book: Book): string {
  const zh = bookCopy(book, "zh");
  const en = book.en ? bookCopy(book, "en") : null;
  const ticker = extractBookTicker(book, "zh");
  const plain = plainCardOf(book.id, "zh");
  const locales = nativeBookLocales(book);
  const zhUrl = toAbsoluteUrl(`/zh/${book.id}`);
  const enUrl = locales.includes("en") ? toAbsoluteUrl(`/en/${book.id}`) : null;
  const tickerTag = ticker ? ` (${ticker})` : "";
  const summary = cleanLine(plain?.oneLiner || zh.stance || zh.blurb);
  const enSuffix = en && enUrl ? ` | [EN](${enUrl}): ${cleanLine(en.title)}` : "";
  return `- [${escapeMdLinkText(zh.title)}](${zhUrl})${tickerTag}: ${summary}${enSuffix}`;
}

export async function GET() {
  const ordered = [...books].sort((a, b) => b.updated.localeCompare(a.updated));
  const companyBooks = ordered.filter((b) => b.shelf === "company");
  const industryBooks = ordered.filter((b) => b.shelf === "industry");
  const allocationBooks = ordered.filter((b) => b.shelf === "allocation");

  const lines: string[] = [
    "# Alan 手撕财报 · Alan Research",
    "",
    "> Plain-language earnings analysis, SEC/HKEX/A-share filing breakdowns, and visual equity research books across 40+ global companies and industry chains.",
    "> 免费阅读美股、港股与 A 股上市公司财报分析、招股书拆解与行业深度研报，用一手财报数据与可视化图表拆清商业模式、自由现金流与估值风险。",
    "",
    "## Site Navigation",
    `- [Chinese Home (中文首页)](${toAbsoluteUrl("/zh")})`,
    `- [English Home](${toAbsoluteUrl("/en")})`,
    `- [Japanese Home (日本語)](${toAbsoluteUrl("/ja")})`,
    `- [Korean Home (한국어)](${toAbsoluteUrl("/ko")})`,
    `- [Updates & Research Archive](${toAbsoluteUrl("/zh/updates")})`,
    `- [Peer Compare (公司横向对比)](${toAbsoluteUrl("/zh/compare")})`,
    `- [About Alan Research](${toAbsoluteUrl("/zh/about")})`,
    `- [Sitemap XML](${toAbsoluteUrl("/sitemap.xml")})`,
    `- [RSS Feed](${toAbsoluteUrl("/rss.xml")})`,
    "",
    `## Company Earnings Deep Dives (${companyBooks.length})`,
    ...companyBooks.map(formatBookLine),
    "",
    `## Industry & Value-Chain Reports (${industryBooks.length})`,
    ...industryBooks.map(formatBookLine),
    "",
    `## Cross-Market Allocation & Roadmaps (${allocationBooks.length})`,
    ...allocationBooks.map(formatBookLine),
    "",
    `Canonical origin: ${SITE_URL}`,
    "",
  ];

  return new Response(lines.join("\n"), {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  });
}
