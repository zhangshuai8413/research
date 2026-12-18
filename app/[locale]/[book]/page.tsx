import { BookActionBar } from "@/components/BookActionBar";
import { BookCover } from "@/components/BookCover";
import { BookStickyBar } from "@/components/BookStickyBar";
import {
  ChapterReader,
  type ReaderChapterItem,
  type ReaderOverview,
  type ReaderOverviewTocEntry,
} from "@/components/ChapterReader";
import { ChapterSketch } from "@/components/ChapterSketch";
import { GlossaryText } from "@/components/GlossaryText";
import { chartOf, layoutOf } from "@/lib/chapter";
import { bookCopy, bookFrame, books, chapterCopy, getBook, visibleChapters } from "@/lib/content";
import { ACTIVE_LOCALES } from "@/lib/locales";
import { pickNextBook, pickRelatedBooks } from "@/lib/next-book";
import { plainCardOf } from "@/lib/plain-cards";
import { copyOf, isLocale, presentationLabel } from "@/lib/ui";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

export const dynamic = "force-static";
export const revalidate = 3600;

export function generateStaticParams() {
  return ACTIVE_LOCALES.flatMap((locale) =>
    books.map((book) => ({ locale, book: book.id })),
  );
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string; book: string }> }): Promise<Metadata> {
  const { locale, book: bookId } = await params;
  if (!isLocale(locale)) return {};
  const book = getBook(bookId);
  const site = copyOf(locale).site;
  if (!book) return { title: site };
  const text = bookCopy(book, locale);
  const title = `${text.title} · ${site}`;
  const description = `${text.stance} ${text.blurb}`.trim();
  return {
    title,
    description,
    alternates: { canonical: `/${locale}/${bookId}` },
    openGraph: {
      title,
      description,
      siteName: site,
      url: `/${locale}/${bookId}`,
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

export default async function BookPage({ params }: { params: Promise<{ locale: string; book: string }> }) {
  const { locale, book: bookId } = await params;
  if (!isLocale(locale)) notFound();
  const book = getBook(bookId);
  if (!book) notFound();
  const copy = copyOf(locale);
  const text = bookCopy(book, locale);
  const frame = bookFrame(book, locale);
  const plain = plainCardOf(book.id, locale);
  const chapters = visibleChapters(book, locale);

  const items: ReaderChapterItem[] = [];
  const tocEntries: ReaderOverviewTocEntry[] = [];

  chapters.forEach((chapter, index) => {
    const chapterText = chapterCopy(chapter, locale);
    if (!chapterText) return;
    const title = `${index + 1}. ${chapterText.title}`;
    if (chapter.released) {
      const releasedIndex = items.length;
      items.push({ chapter, copy: chapterText });
      tocEntries.push({
        id: chapter.id,
        title,
        released: true,
        releasedIndex,
        layout: layoutOf(chapter),
        chart: chartOf(chapter),
        presentation: presentationLabel(locale, chapter),
      });
    } else {
      tocEntries.push({
        id: chapter.id,
        title,
        released: false,
      });
    }
  });

  const minutes = Math.max(2, Math.round(items.length * 0.8));
  const metaText = copy.bookMeta(items.length, minutes);

  if (items.length > 0) {
    const overview: ReaderOverview = {
      stance: text.stance,
      lead: plain ? plain.oneLiner : text.blurb,
      metaText,
      updated: book.updated,
      plain: plain
        ? {
            what: plain.what,
            money: plain.money,
            watch: plain.watch,
            risk: plain.risk,
          }
        : null,
      frame: frame ?? null,
      tocEntries,
    };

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
        bookTitle={text.title}
        bookTitles={bookTitles}
        items={items}
        bookCover={<BookCover id={book.id} />}
        nextBookCover={nextBook ? <BookCover id={nextBook.id} /> : undefined}
        chapterSketches={chapterSketches}
        nextBook={nextBook}
        relatedBooks={relatedBooks}
        overview={overview}
      />
    );
  }

  return (
    <main className="book-main">
      <BookStickyBar
        locale={locale}
        bookId={book.id}
        bookTitle={text.title}
        metaText={metaText}
        releasedChapterIds={[]}
      />

      <div className="book-head">
        <BookCover id={book.id} />
        <div>
          <h1>{text.title}</h1>
          <p className="stance">{text.stance}</p>
        </div>
      </div>
      <p className="lead">{plain ? plain.oneLiner : text.blurb}</p>
      {plain ? (
        <section className="plain-card" aria-label={copy.plainCardTitle}>
          <h2>{copy.plainCardTitle}</h2>
          <dl className="plain-grid">
            <div className="plain-cell">
              <dt>{copy.plainWhat}</dt>
              <dd>{plain.what}</dd>
            </div>
            <div className="plain-cell">
              <dt>{copy.plainMoney}</dt>
              <dd>{plain.money}</dd>
            </div>
            <div className="plain-cell">
              <dt>{copy.plainWatch}</dt>
              <dd>{plain.watch}</dd>
            </div>
            <div className="plain-cell is-risk">
              <dt>{copy.plainRisk}</dt>
              <dd>{plain.risk}</dd>
            </div>
          </dl>
        </section>
      ) : null}
      <div className="book-actions">
        <BookActionBar bookId={book.id} locale={locale} />
        <p className="muted">
          {metaText} · {copy.updated} {book.updated} · {copy.disclaimer}
        </p>
      </div>
      {frame ? (
        <section className="frame">
          <h2>{frame.title}</h2>
          <ol>
            {frame.points.map((point) => (
              <li key={point}><GlossaryText text={point} locale={locale} /></li>
            ))}
          </ol>
        </section>
      ) : null}
      <ol className="toc">
        {tocEntries.map((entry) => (
          <li key={entry.id}>
            <div className="toc-link is-draft">
              <span className="toc-title">{entry.title}</span>
              <span className="muted">{copy.unreleased}</span>
            </div>
          </li>
        ))}
      </ol>

      <div className="book-bottom-nav">
        <a className="hall-back-btn" href={`/${locale}`}>
          <svg className="hall-back-icon" viewBox="0 0 20 20" aria-hidden="true">
            <path
              d="M11.5 4.5L6 10l5.5 5.5M6.5 10H15"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span>{copy.backLibraryCta}</span>
        </a>
      </div>
    </main>
  );
}
