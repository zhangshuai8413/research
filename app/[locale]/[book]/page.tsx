import { BookCover } from "@/components/BookCover";
import { BookStickyBar } from "@/components/BookStickyBar";
import { LayoutGlyph } from "@/components/ChapterSketch";
import { GlossaryText } from "@/components/GlossaryText";
import { chartOf, layoutOf } from "@/lib/chapter";
import { bookCopy, bookFrame, chapterCopy, getBook, visibleChapters } from "@/lib/content";
import { plainCardOf } from "@/lib/plain-cards";
import { copyOf, isLocale, presentationLabel } from "@/lib/ui";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

export async function generateMetadata({ params }: { params: Promise<{ locale: string; book: string }> }): Promise<Metadata> {
  const { locale, book: bookId } = await params;
  if (!isLocale(locale)) return {};
  const book = getBook(bookId);
  return { title: book ? `${bookCopy(book, locale).title} · ${copyOf(locale).site}` : copyOf(locale).site };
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
  const releasedChapters = chapters.filter((chapter) => chapter.released && chapterCopy(chapter, locale));
  const firstChapter = releasedChapters[0];
  const minutes = Math.max(2, Math.round(releasedChapters.length * 0.8));

  return (
    <main className="book-main">
      <BookStickyBar
        locale={locale}
        bookId={book.id}
        bookTitle={text.title}
        metaText={copy.bookMeta(releasedChapters.length, minutes)}
        firstChapterId={firstChapter?.id}
        releasedChapterIds={releasedChapters.map((ch) => ch.id)}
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
        {firstChapter ? (
          <a className="primary-cta" href={`/${locale}/${book.id}/${firstChapter.id}`}>
            {copy.startReading} →
          </a>
        ) : null}
        <p className="muted">
          {copy.bookMeta(releasedChapters.length, minutes)} · {copy.updated} {book.updated} · {copy.disclaimer}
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
        {chapters.map((chapter, index) => {
          const chapterText = chapterCopy(chapter, locale);
          if (!chapterText) return null;
          const title = `${index + 1}. ${chapterText.title}`;
          if (chapter.released) {
            return (
              <li key={chapter.id}>
                <a className="toc-link" href={`/${locale}/${book.id}/${chapter.id}`}>
                  <span className="toc-title">{title}</span>
                  <span className="layout-tag">
                    <LayoutGlyph layout={layoutOf(chapter)} chart={chartOf(chapter)} />
                    {presentationLabel(locale, chapter)}
                  </span>
                </a>
              </li>
            );
          }
          return (
            <li key={chapter.id}>
              <div className="toc-link is-draft">
                <span className="toc-title">{title}</span>
                <span className="muted">{copy.unreleased}</span>
              </div>
            </li>
          );
        })}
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
        {firstChapter ? (
          <a className="primary-cta" href={`/${locale}/${book.id}/${firstChapter.id}`}>
            {copy.startReading} →
          </a>
        ) : null}
      </div>
    </main>
  );
}
