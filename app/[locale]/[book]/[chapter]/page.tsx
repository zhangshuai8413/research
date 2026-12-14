import {
  ChapterReader,
  type ReaderChapterItem,
  type ReaderNextBook,
} from "@/components/ChapterReader";
import { bookCopy, books, chapterCopy, getReleasedChapter, visibleChapters } from "@/lib/content";
import { copyOf, isLocale } from "@/lib/ui";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; book: string; chapter: string }>;
}): Promise<Metadata> {
  const { locale, book, chapter } = await params;
  if (!isLocale(locale)) return {};
  const found = getReleasedChapter(book, chapter, locale);
  return { title: found ? `${found.copy.title} · ${copyOf(locale).site}` : copyOf(locale).site };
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
  const ui = copyOf(locale);

  const items: ReaderChapterItem[] = visibleChapters(book, locale)
    .map((entry) => {
      if (!entry.released) return null;
      const entryCopy = chapterCopy(entry, locale);
      if (!entryCopy) return null;
      return { chapter: entry, copy: entryCopy };
    })
    .filter((entry): entry is ReaderChapterItem => entry !== null);

  // Pick next book in shelf cycle (newest-first ordering) for seamless post-book continuation
  const orderedBooks = [...books]
    .reverse()
    .sort((a, b) => b.updated.localeCompare(a.updated))
    .filter((candidate) =>
      visibleChapters(candidate, locale).some(
        (ch) => ch.released && Boolean(chapterCopy(ch, locale))
      )
    );
  const sameShelf = orderedBooks.filter((candidate) => candidate.shelf === book.shelf);
  const shelfIndex = sameShelf.findIndex((candidate) => candidate.id === book.id);
  const pickedNext =
    sameShelf.length > 1
      ? sameShelf[(shelfIndex + 1) % sameShelf.length]
      : orderedBooks.find((candidate) => candidate.id !== book.id);

  let nextBook: ReaderNextBook | undefined;
  if (pickedNext) {
    const nextChapters = visibleChapters(pickedNext, locale).filter(
      (ch) => ch.released && Boolean(chapterCopy(ch, locale))
    ).length;
    const nextMinutes = Math.max(2, Math.round(nextChapters * 0.8));
    const nextText = bookCopy(pickedNext, locale);
    nextBook = {
      id: pickedNext.id,
      title: nextText.title,
      stance: nextText.stance,
      metaText: ui.bookMeta(nextChapters, nextMinutes),
    };
  }

  return (
    <ChapterReader
      locale={locale}
      bookId={book.id}
      bookTitle={bookCopy(book, locale).title}
      initialChapterId={chapter.id}
      items={items}
      nextBook={nextBook}
    />
  );
}
