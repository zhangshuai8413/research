import { NextResponse } from "next/server";
import { bookCopy, books, chapterCopy, visibleChapters } from "@/lib/content";
import { glossary } from "@/lib/glossary";
import { plainCardOf } from "@/lib/plain-cards";
import { isLocale } from "@/lib/ui";
import type { Locale } from "@/lib/types";

export const dynamic = "force-dynamic";

export type GlobalSearchResult = {
  type: "book" | "chapter" | "glossary";
  bookId: string;
  bookTitle: string;
  chapterId?: string;
  chapterNumber?: number;
  title: string;
  snippet: string;
  href: string;
  score: number;
};

function makeSnippet(text: string, query: string, maxLen = 110): string {
  const clean = text.replace(/\s+/g, " ").trim();
  if (!clean) return "";
  const idx = clean.toLowerCase().indexOf(query);
  if (idx < 0) {
    return clean.length > maxLen ? `${clean.slice(0, maxLen)}…` : clean;
  }
  const start = Math.max(0, idx - 26);
  const end = Math.min(clean.length, start + maxLen);
  const prefix = start > 0 ? "…" : "";
  const suffix = end < clean.length ? "…" : "";
  return `${prefix}${clean.slice(start, end)}${suffix}`;
}

export async function GET(request: Request) {
  try {
    const url = new URL(request.url);
    const rawLocale = url.searchParams.get("locale") ?? "zh";
    const locale: Locale = isLocale(rawLocale) ? rawLocale : "zh";
    const rawQuery = (url.searchParams.get("q") ?? "").trim();
    const normalized = rawQuery.toLowerCase();

    if (!normalized) {
      const recent: GlobalSearchResult[] = [...books]
        .reverse()
        .sort((a, b) => b.updated.localeCompare(a.updated))
        .slice(0, 6)
        .map((book) => {
          const bCopy = bookCopy(book, locale);
          const plain = plainCardOf(book.id, locale);
          return {
            type: "book",
            bookId: book.id,
            bookTitle: bCopy.title,
            title: bCopy.title,
            snippet: plain?.oneLiner || bCopy.stance,
            href: `/${locale}/${book.id}`,
            score: 1,
          };
        });
      return NextResponse.json({ results: recent }, { headers: { "Cache-Control": "no-store" } });
    }

    const terms = normalized.split(/\s+/).filter(Boolean).slice(0, 5);
    const results: GlobalSearchResult[] = [];

    // Direct glossary term hits (up to 2) so beginners see instant plain-language definitions
    const glossaryPool = [
      ...(glossary[locale] ?? []),
      ...(locale !== "en" ? (glossary.en ?? []) : []),
    ];
    const seenGlossary = new Set<string>();
    const glossaryHits: GlobalSearchResult[] = [];
    for (const entry of glossaryPool) {
      const termLower = entry.term.toLowerCase();
      if (seenGlossary.has(termLower)) continue;
      const combined = `${entry.term} ${entry.plain}`.toLowerCase();
      if (!terms.every((t) => combined.includes(t))) continue;
      seenGlossary.add(termLower);

      let score = 45;
      if (termLower === normalized) score = 160;
      else if (termLower.startsWith(normalized) || normalized.includes(termLower)) score = 135;
      else if (termLower.includes(normalized)) score = 115;

      glossaryHits.push({
        type: "glossary",
        bookId: `glossary:${entry.term}`,
        bookTitle: entry.term,
        title: entry.term,
        snippet: entry.plain,
        href: "",
        score,
      });
    }
    glossaryHits.sort((a, b) => b.score - a.score);
    results.push(...glossaryHits.slice(0, 2));

    for (const book of books) {
      const bCopy = bookCopy(book, locale);
      const plain = plainCardOf(book.id, locale);
      const bookTitleLower = bCopy.title.toLowerCase();
      const bookHaystack = `${book.id} ${bCopy.title} ${bCopy.stance} ${bCopy.blurb} ${plain?.oneLiner ?? ""} ${plain?.what ?? ""} ${plain?.watch ?? ""}`.toLowerCase();

      if (terms.every((t) => bookHaystack.includes(t))) {
        let score = 50;
        if (bookTitleLower.includes(normalized)) score += 60;
        else if (book.id.toLowerCase().includes(normalized)) score += 45;
        else if (bCopy.stance.toLowerCase().includes(normalized)) score += 25;

        results.push({
          type: "book",
          bookId: book.id,
          bookTitle: bCopy.title,
          title: bCopy.title,
          snippet: makeSnippet(
            bCopy.stance.toLowerCase().includes(terms[0])
              ? bCopy.stance
              : plain?.oneLiner || bCopy.blurb,
            terms[0],
          ),
          href: `/${locale}/${book.id}`,
          score,
        });
      }

      const chapters = visibleChapters(book, locale).filter((ch) => ch.released);
      chapters.forEach((chapter, idx) => {
        const cCopy = chapterCopy(chapter, locale);
        if (!cCopy) return;

        const pointsText = (cCopy.points ?? [])
          .map((p) => `${p.judge} ${p.anchor} ${p.so}`)
          .join(" ");
        const deepText = (cCopy.deepDives ?? [])
          .map((d) => `${d.prompt} ${d.summary ?? ""}`)
          .join(" ");
        const bodyText = `${cCopy.stance ?? ""} ${cCopy.summary ?? ""} ${pointsText} ${deepText} ${chapter.source ?? ""}`;
        const chapterTitleLower = cCopy.title.toLowerCase();
        const combinedLower = `${book.id} ${bCopy.title} ${cCopy.title} ${bodyText}`.toLowerCase();

        if (!terms.every((t) => combinedLower.includes(t))) return;

        let score = 20;
        if (chapterTitleLower.includes(normalized)) score += 50;
        else if ((cCopy.stance ?? "").toLowerCase().includes(normalized)) score += 30;
        else if ((cCopy.summary ?? "").toLowerCase().includes(normalized)) score += 20;
        else if (pointsText.toLowerCase().includes(normalized)) score += 15;

        // Pick the most relevant field for the snippet
        const candidateSources = [
          cCopy.stance ?? "",
          cCopy.summary ?? "",
          pointsText,
          deepText,
          bCopy.stance,
        ];
        const bestSource =
          candidateSources.find((src) => src.toLowerCase().includes(terms[0])) ??
          cCopy.stance ??
          cCopy.summary ??
          bCopy.stance;

        results.push({
          type: "chapter",
          bookId: book.id,
          bookTitle: bCopy.title,
          chapterId: chapter.id,
          chapterNumber: idx + 1,
          title: cCopy.title,
          snippet: makeSnippet(bestSource, terms[0]),
          href: `/${locale}/${book.id}/${chapter.id}`,
          score,
        });
      });
    }

    results.sort((a, b) => b.score - a.score);

    return NextResponse.json(
      { results: results.slice(0, 20) },
      { headers: { "Cache-Control": "no-store" } },
    );
  } catch (error) {
    console.error("[api/search] GET failed:", error);
    return NextResponse.json(
      { error: "search_failed", results: [] },
      { status: 500, headers: { "Cache-Control": "no-store" } },
    );
  }
}
