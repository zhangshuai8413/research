import { BookCover } from "@/components/BookCover";
import {
  ChapterReader,
  type ReaderChapterItem,
} from "@/components/ChapterReader";
import { ChapterSketch } from "@/components/ChapterSketch";
import { layoutOf } from "@/lib/chapter";
import { bookCopy, books, chapterCopy, getReleasedChapter, visibleChapters } from "@/lib/content";
import { pickNextBook, pickRelatedBooks } from "@/lib/next-book";
import { buildChapterJsonLd, buildChapterMetadata, serializeJsonLd } from "@/lib/seo";
import { copyOf, isLocale } from "@/lib/ui";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

export const dynamic = "force-static";
export const revalidate = 3600;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; book: string; chapter: string }>;
}): Promise<Metadata> {
  const { locale, book, chapter } = await params;
  if (!isLocale(locale)) return {};
  const found = getReleasedChapter(book, chapter, locale);
  if (!found) return { title: copyOf(locale).site };
  return buildChapterMetadata(found.book, found.chapter, locale);
}

export default async function ChapterPage({
  params,
}: {
  params: Promise<{ locale: string; book: string; chapter: string }>;
}) {
  const { locale, book: bookId, chapter: chapterId } = await params;
  if (!isLocale(locale)) notFound();
  const found = getReleasedChapter(bookId, chapterId, locale);
  if (!found) notFound();

  const { book, chapter } = found;

  const items: ReaderChapterItem[] = visibleChapters(book, locale)
    .map((entry) => {
      if (!entry.released) return null;
      const entryCopy = chapterCopy(entry, locale);
      if (!entryCopy) return null;
      return { chapter: entry, copy: entryCopy };
    })
    .filter((entry): entry is ReaderChapterItem => entry !== null);

  const bookTitles = Object.fromEntries(
    books.map((b) => [b.id, bookCopy(b, locale).title]),
  );

  const nextBook = pickNextBook(book, locale);
  const relatedBooks = pickRelatedBooks(book, locale, nextBook?.id, 3);
  const chapterSketches = Object.fromEntries(
    items.map((item) => [
      item.chapter.id,
      <ChapterSketch
        bookId={book.id}
        chapterId={item.chapter.id}
        layout={layoutOf(item.chapter)}
        chart={item.chapter.chart}
        locale={locale}
      />,
    ]),
  );

  const jsonLd = buildChapterJsonLd(book, chapter, locale);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />
      <ChapterReader
        locale={locale}
        bookId={book.id}
        bookTitle={bookCopy(book, locale).title}
        bookTitles={bookTitles}
        initialChapterId={chapter.id}
        items={items}
        nextBookCover={nextBook ? <BookCover id={nextBook.id} /> : undefined}
        chapterSketches={chapterSketches}
        nextBook={nextBook}
        relatedBooks={relatedBooks}
      />
    </>
  );
}
