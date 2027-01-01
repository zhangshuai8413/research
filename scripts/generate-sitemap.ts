import fs from "node:fs";
import path from "node:path";
import { books } from "@/lib/content";
import { ACTIVE_LOCALES } from "@/lib/locales";
import {
  buildHreflangMap,
  nativeBookLocales,
  nativeChapterLocales,
  toAbsoluteUrl,
} from "@/lib/seo";
import type { Locale } from "@/lib/types";

type SitemapEntry = {
  loc: string;
  lastmod: string;
  changefreq: "daily" | "weekly" | "monthly";
  priority: string;
  alternates: Record<string, string>;
};

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function renderEntry(entry: SitemapEntry): string {
  const links = Object.entries(entry.alternates)
    .map(
      ([hreflang, href]) =>
        `    <xhtml:link rel="alternate" hreflang="${escapeXml(hreflang)}" href="${escapeXml(href)}" />`,
    )
    .join("\n");

  return [
    "  <url>",
    `    <loc>${escapeXml(entry.loc)}</loc>`,
    `    <lastmod>${escapeXml(entry.lastmod)}</lastmod>`,
    `    <changefreq>${entry.changefreq}</changefreq>`,
    `    <priority>${entry.priority}</priority>`,
    links,
    "  </url>",
  ].join("\n");
}

function buildSitemapXml(): { xml: string; count: number } {
  const latestUpdated = books.reduce(
    (max, book) => (book.updated > max ? book.updated : max),
    "2026-09-30",
  );

  const entries: SitemapEntry[] = [];

  // 1. Locale Hall pages (/zh, /en, /ja, /ko)
  const hallAlternates = buildHreflangMap(ACTIVE_LOCALES, (loc) => `/${loc}`);
  for (const loc of ACTIVE_LOCALES) {
    entries.push({
      loc: toAbsoluteUrl(`/${loc}`),
      lastmod: latestUpdated,
      changefreq: "daily",
      priority: "1.0",
      alternates: hallAlternates,
    });
  }

  // 2. Updates archive pages (/zh/updates, /en/updates, /ja/updates, /ko/updates)
  const updatesAlternates = buildHreflangMap(
    ACTIVE_LOCALES,
    (loc) => `/${loc}/updates`,
  );
  for (const loc of ACTIVE_LOCALES) {
    entries.push({
      loc: toAbsoluteUrl(`/${loc}/updates`),
      lastmod: latestUpdated,
      changefreq: "daily",
      priority: "0.7",
      alternates: updatesAlternates,
    });
  }

  // 3. About pages (/zh/about, /en/about, /ja/about, /ko/about)
  const aboutAlternates = buildHreflangMap(ACTIVE_LOCALES, (loc) => `/${loc}/about`);
  for (const loc of ACTIVE_LOCALES) {
    entries.push({
      loc: toAbsoluteUrl(`/${loc}/about`),
      lastmod: latestUpdated,
      changefreq: "monthly",
      priority: "0.4",
      alternates: aboutAlternates,
    });
  }

  // 3b. Peer Compare pages (/zh/compare, /en/compare, /ja/compare, /ko/compare)
  const compareAlternates = buildHreflangMap(ACTIVE_LOCALES, (loc) => `/${loc}/compare`);
  for (const loc of ACTIVE_LOCALES) {
    entries.push({
      loc: toAbsoluteUrl(`/${loc}/compare`),
      lastmod: latestUpdated,
      changefreq: "weekly",
      priority: "0.7",
      alternates: compareAlternates,
    });
  }

  // 4. Published books & chapters — strictly native locales that return HTTP 200
  const orderedBooks = [...books].sort((a, b) => b.updated.localeCompare(a.updated));

  for (const book of orderedBooks) {
    const bookLocales = nativeBookLocales(book);
    if (bookLocales.length === 0) continue;

    const bookAlternates = buildHreflangMap(
      bookLocales,
      (loc) => `/${loc}/${book.id}`,
    );

    for (const loc of bookLocales) {
      entries.push({
        loc: toAbsoluteUrl(`/${loc}/${book.id}`),
        lastmod: book.updated,
        changefreq: "weekly",
        priority: "0.9",
        alternates: bookAlternates,
      });
    }

    for (const chapter of book.chapters) {
      const chLocales = nativeChapterLocales(book, chapter);
      if (chLocales.length === 0) continue;

      const chAlternates = buildHreflangMap(
        chLocales,
        (loc) => `/${loc}/${book.id}/${chapter.id}`,
      );

      for (const loc of chLocales) {
        entries.push({
          loc: toAbsoluteUrl(`/${loc}/${book.id}/${chapter.id}`),
          lastmod: book.updated,
          changefreq: "weekly",
          priority: "0.8",
          alternates: chAlternates,
        });
      }
    }
  }

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
    ...entries.map(renderEntry),
    "</urlset>",
    "",
  ].join("\n");

  return { xml, count: entries.length };
}

const outPath = path.join(process.cwd(), "public", "sitemap.xml");
const { xml, count } = buildSitemapXml();
fs.mkdirSync(path.dirname(outPath), { recursive: true });
fs.writeFileSync(outPath, xml, "utf8");
console.log(`Generated ${outPath} (${count} URLs, ${Buffer.byteLength(xml, "utf8")} bytes)`);
