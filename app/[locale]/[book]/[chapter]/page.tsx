import { BookCover } from "@/components/BookCover";
import {
  ChapterReader,
  type ReaderChapterItem,
} from "@/components/ChapterReader";
import { ChapterSketch } from "@/components/ChapterSketch";
import { layoutOf } from "@/lib/chapter";
import { bookCopy, books, chapterCopy, getReleasedChapter, visibleChapters } from "@/lib/content";
import { pickNextBook, pickRelatedBooks } from "@/lib/next-book";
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
  const site = copyOf(locale).site;
  if (!found) return { title: site };
  const bCopy = bookCopy(found.book, locale);
  const title = `${found.copy.title} · ${bCopy.title} · ${site}`;
  const description = found.copy.stance || found.copy.summary || bCopy.stance;
  return {
    title,
    description,
    alternates: { canonical: `/${locale}/${book}/${chapter}` },
    openGraph: {
      title,
      description,
      siteName: site,
      url: `/${locale}/${book}/${chapter}`,
      locale,
      type: "article",
      images: [
        { url: "/og-cover.png", width: 1200, height: 630, alt: title },
        { url: "/icon-512.png", width: 512, height: 512, alt: site },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/og-cover.png"],
    },
  };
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

  return (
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
  );
}
