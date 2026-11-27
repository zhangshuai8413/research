import { BookCover, ReadingSketch } from "@/components/BookCover";
import { books, visibleChapters } from "@/lib/content";
import { plainCardOf } from "@/lib/plain-cards";
import { copyOf, isLocale } from "@/lib/ui";
import type { Shelf } from "@/lib/types";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return { title: copyOf(locale).site };
}

export default async function HallPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const copy = copyOf(locale);
  const groups: { shelf: Shelf; label: string }[] = [
    { shelf: "industry", label: copy.industry },
    { shelf: "company", label: copy.company },
    { shelf: "allocation", label: copy.allocation },
  ];

  return (
    <main>
      <section className="intro">
        <h1>{copy.site}</h1>
        <p className="lead">{copy.introTitle}</p>
        <div className="intro-body">
          <ul>
            {copy.introPoints.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
          <ReadingSketch />
        </div>
      </section>
      <p className="library-lead">{copy.libraryLead}</p>
      <nav className="shelf-nav" aria-label={copy.site}>
        {groups.map(({ shelf, label }) => {
          const count = books.filter((book) => book.shelf === shelf).length;
          return (
            <a key={shelf} href={`#shelf-${shelf}`}>
              {label}
              <span className="shelf-count">{count}</span>
            </a>
          );
        })}
      </nav>
      {groups.map(({ shelf, label }) => (
        <section key={shelf} id={`shelf-${shelf}`}>
          <h2>{label}</h2>
          <ul className="book-list">
            {books.filter((book) => book.shelf === shelf).map((book) => {
              const text = book[locale];
              const plain = plainCardOf(book.id, locale);
              const releasedCount = visibleChapters(book, locale).filter((ch) => ch.released).length;
              const minutes = Math.max(2, Math.round(releasedCount * 0.8));
              return (
                <li key={book.id}>
                  <a className="block" href={`/${locale}/${book.id}`}>
                    <BookCover id={book.id} />
                    <div>
                      <div className="kicker-row">
                        <span className="kicker">
                          {copy.bookMeta(releasedCount, minutes)} · {copy.updated} {book.updated}
                        </span>
                        {book.beginnerPick ? <span className="badge">{copy.beginnerPick}</span> : null}
                      </div>
                      <h3 className="stance">{text.title}</h3>
                      <p className="book-stance">{text.stance}</p>
                      <p className="muted">{plain ? plain.oneLiner : text.blurb}</p>
                    </div>
                  </a>
                </li>
              );
            })}
          </ul>
        </section>
      ))}
    </main>
  );
}
