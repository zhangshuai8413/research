import { bookCopy, books, chapterCopy, visibleChapters } from "@/lib/content";
import type { Book, Locale } from "@/lib/types";
import { copyOf } from "@/lib/ui";

export type NextBookSummary = {
  id: string;
  title: string;
  stance: string;
  metaText: string;
};

export function pickNextBook(book: Book, locale: Locale): NextBookSummary | undefined {
  const ui = copyOf(locale);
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

  if (!pickedNext) return undefined;

  const nextChapters = visibleChapters(pickedNext, locale).filter(
    (ch) => ch.released && Boolean(chapterCopy(ch, locale))
  ).length;
  const nextMinutes = Math.max(2, Math.round(nextChapters * 0.8));
  const nextText = bookCopy(pickedNext, locale);

  return {
    id: pickedNext.id,
    title: nextText.title,
    stance: nextText.stance,
    metaText: ui.bookMeta(nextChapters, nextMinutes),
  };
}
