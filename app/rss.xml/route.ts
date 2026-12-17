import { bookCopy, books } from "@/lib/content";
import { plainCardOf } from "@/lib/plain-cards";
import type { Locale } from "@/lib/types";
import { copyOf, isLocale } from "@/lib/ui";

export const dynamic = "force-dynamic";

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function toRfc822(dateStr: string): string {
  const parsed = new Date(`${dateStr}T00:00:00Z`);
  return Number.isNaN(parsed.getTime()) ? new Date().toUTCString() : parsed.toUTCString();
}

export async function GET(request: Request) {
  const url = new URL(request.url);
  const rawLocale = url.searchParams.get("locale") ?? "zh";
  const locale: Locale = isLocale(rawLocale) ? rawLocale : "zh";
  const copy = copyOf(locale);

  const origin =
    process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
    `${url.protocol}//${url.host}`;

  const ordered = [...books]
    .reverse()
    .sort((a, b) => b.updated.localeCompare(a.updated));

  const itemsXml = ordered
    .map((book) => {
      const text = bookCopy(book, locale);
      const plain = plainCardOf(book.id, locale);
      const link = `${origin}/${locale}/${book.id}`;
      const desc = plain ? `${text.stance} — ${plain.oneLiner}` : `${text.stance} — ${text.blurb}`;
      return [
        "    <item>",
        `      <title>${escapeXml(text.title)}</title>`,
        `      <link>${escapeXml(link)}</link>`,
        `      <guid isPermaLink="true">${escapeXml(link)}</guid>`,
        `      <pubDate>${escapeXml(toRfc822(book.updated))}</pubDate>`,
        `      <description>${escapeXml(desc)}</description>`,
        "    </item>",
      ].join("\n");
    })
    .join("\n");

  const selfUrl = `${origin}/rss.xml?locale=${locale}`;
  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">',
    "  <channel>",
    `    <title>${escapeXml(copy.site)} · ${escapeXml(copy.heroTitle)}</title>`,
    `    <link>${escapeXml(`${origin}/${locale}`)}</link>`,
    `    <atom:link href="${escapeXml(selfUrl)}" rel="self" type="application/rss+xml" />`,
    `    <description>${escapeXml(copy.heroLead)}</description>`,
    `    <language>${locale}</language>`,
    `    <lastBuildDate>${escapeXml(new Date().toUTCString())}</lastBuildDate>`,
    itemsXml,
    "  </channel>",
    "</rss>",
  ].join("\n");

  return new Response(xml, {
    status: 200,
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  });
}
