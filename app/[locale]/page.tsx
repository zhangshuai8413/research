import { BookCover } from "@/components/BookCover";
import { ContinueReadingBar } from "@/components/ContinueReadingBar";
import { HallLibrary, type HallBookCard, type HallShelfMeta } from "@/components/HallLibrary";
import { HeroLocalePanel } from "@/components/HeroLocalePanel";
import { SubscribeBox } from "@/components/SubscribeBox";
import { bookCopy, books, visibleChapters } from "@/lib/content";
import { MARKET_LABELS, SECTOR_LABELS, taxonomyOf } from "@/lib/book-taxonomy";
import { plainCardOf } from "@/lib/plain-cards";
import { buildHallJsonLd, buildHallMetadata, serializeJsonLd } from "@/lib/seo";
import { copyOf, isLocale } from "@/lib/ui";
import type { Shelf } from "@/lib/types";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

export const revalidate = 3600;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return buildHallMetadata(locale);
}

export default async function HallPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const copy = copyOf(locale);

  const latestUpdated = books.reduce((max, book) => (book.updated > max ? book.updated : max), "");

  const cards: HallBookCard[] = books.map((book) => {
    const text = bookCopy(book, locale);
    const plain = plainCardOf(book.id, locale);
    const tax = taxonomyOf(book.id);
    const releasedCount = visibleChapters(book, locale).filter((ch) => ch.released).length;
    const minutes = Math.max(2, Math.round(releasedCount * 0.8));
    const summary = plain ? plain.oneLiner : text.blurb;
    return {
      id: book.id,
      shelf: book.shelf,
      market: tax.market,
      sector: tax.sector,
      updated: book.updated,
      isNew: book.updated === latestUpdated,
      beginnerPick: Boolean(book.beginnerPick),
      title: text.title,
      stance: text.stance,
      summary,
      chapters: releasedCount,
      minutes,
      metaText: copy.bookMeta(releasedCount, minutes),
      searchText: `${book.id} ${text.title} ${text.stance} ${summary} ${text.blurb} ${MARKET_LABELS[locale][tax.market]} ${SECTOR_LABELS[locale][tax.sector]}`.toLowerCase(),
    };
  });

  const totalChapters = cards.reduce((sum, item) => sum + item.chapters, 0);

  // Pick top 2 newest issues for the editorial Cover Story spotlight (preserving newest-first tiebreak).
  const featured = [...cards]
    .reverse()
    .sort((a, b) => b.updated.localeCompare(a.updated))
    .slice(0, 2);
  const leadBook = featured[0];
  const companionBook = featured[1];

  // Display newest books first within each shelf so fresh deep dives appear at the top.
  const orderedCards = [...cards]
    .reverse()
    .sort((a, b) => b.updated.localeCompare(a.updated));

  const shelves: HallShelfMeta[] = (
    [
      { shelf: "company", label: copy.company, desc: copy.shelfDesc.company },
      { shelf: "industry", label: copy.industry, desc: copy.shelfDesc.industry },
      { shelf: "allocation", label: copy.allocation, desc: copy.shelfDesc.allocation },
    ] satisfies Array<{ shelf: Shelf; label: string; desc: string }>
  ).map((item) => ({
    ...item,
    count: cards.filter((c) => c.shelf === item.shelf).length,
  }));

  const hallJsonLd = buildHallJsonLd(locale, books);

  return (
    <main className="hall-main">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(hallJsonLd) }}
      />
      <section className="hall-hero">
        <div className="hero-dateline">
          <div className="hero-dateline-left">
            <span className="hero-kicker">{copy.heroKicker}</span>
            <span className="hero-meta-sep" aria-hidden="true">/</span>
            <span className="hero-stats">{copy.hallStats(cards.length, totalChapters)}</span>
            {latestUpdated ? (
              <>
                <span className="hero-meta-sep" aria-hidden="true">/</span>
                <span className="hero-updated">{latestUpdated}</span>
              </>
            ) : null}
          </div>
          <HeroLocalePanel locale={locale} ariaLabel={copy.heroLangTitle} />
        </div>

        <div className="hero-stage">
          <div className="hero-backdrop" aria-hidden="true">
            <img
              src="/hero-bg.jpg"
              alt=""
              width={1600}
              height={900}
              fetchPriority="high"
              className="hero-backdrop-img"
            />
          </div>

          <div className="hero-main">
            <h1 className="hero-title">{copy.heroTitle}</h1>
            <p className="hero-lead">{copy.heroLead}</p>
            <div className="hero-actions">
              {leadBook ? (
                <a className="primary-cta hero-primary-cta" href={`/${locale}/${leadBook.id}`}>
                  <span className="hero-cta-text">
                    {copy.heroCtaPrefix}
                    {leadBook.title}
                  </span>
                  <span aria-hidden="true">→</span>
                </a>
              ) : null}
              <a className="hero-secondary" href="#library-shelves">
                {copy.heroSecondary}
              </a>
              <a className="hero-secondary" href={`/${locale}/compare`}>
                {copy.compareNav}
              </a>
            </div>
          </div>
        </div>

        <ul className="hero-method">
          {copy.heroSteps(cards.length, totalChapters).map((step) => (
            <li key={step.title} className="hero-step">
              <div className="hero-step-head">
                <span className="hero-step-num">{step.num}</span>
                <span className="hero-step-title">{step.title}</span>
              </div>
              <span className="hero-step-desc">{step.desc}</span>
            </li>
          ))}
        </ul>
      </section>

      <ContinueReadingBar
        locale={locale}
        books={orderedCards.map((c) => ({ id: c.id, title: c.title }))}
        labels={{
          kicker: copy.resumeKicker,
          cta: copy.resumeCta,
          dismiss: copy.resumeDismiss,
        }}
      />

      {leadBook ? (
        <section className="hall-featured" aria-label={copy.featuredTitle}>
          <div className="featured-bar">
            <span className="featured-kicker">{copy.featuredKicker}</span>
            <h2 className="featured-heading">{copy.featuredTitle}</h2>
          </div>
          <div className="featured-grid">
            <a className="featured-lead" href={`/${locale}/${leadBook.id}`}>
              <div className="featured-lead-body">
                <div className="featured-meta">
                  <span className="featured-pill is-lead">{copy.featuredLeadBadge}</span>
                  <span className="featured-date">{leadBook.metaText} · {leadBook.updated}</span>
                </div>
                <h3 className="featured-title">{leadBook.title}</h3>
                <p className="featured-stance">{leadBook.stance}</p>
                <p className="featured-summary">{leadBook.summary}</p>
                <span className="featured-cta">{copy.featuredOpen} →</span>
              </div>
              <div className="featured-cover-wrap">
                <BookCover id={leadBook.id} />
              </div>
            </a>

            {companionBook ? (
              <a className="featured-sub" href={`/${locale}/${companionBook.id}`}>
                <div className="featured-sub-top">
                  <BookCover id={companionBook.id} />
                  <div>
                    <span className="featured-pill is-sub">{copy.featuredSecondBadge}</span>
                    <div className="featured-sub-meta">{companionBook.metaText} · {companionBook.updated}</div>
                  </div>
                </div>
                <h3 className="featured-sub-title">{companionBook.title}</h3>
                <p className="featured-sub-stance">{companionBook.stance}</p>
                <p className="featured-sub-summary">{companionBook.summary}</p>
                <span className="featured-sub-cta">{copy.cardRead} →</span>
              </a>
            ) : null}
          </div>
        </section>
      ) : null}

      <HallLibrary
        locale={locale}
        shelves={shelves}
        cards={orderedCards}
        labels={{
          filterAll: copy.filterAll,
          filterBeginner: copy.filterBeginner,
          filterFavorites: copy.filterFavorites,
          filterHistory: copy.filterHistory,
          filterBookmarks: copy.filterBookmarks,
          favoritesDesc: copy.favoritesDesc,
          historyDesc: copy.historyDesc,
          bookmarksDesc: copy.bookmarksDesc,
          favoritesEmpty: copy.favoritesEmpty,
          historyEmpty: copy.historyEmpty,
          bookmarksEmpty: copy.bookmarksEmpty,
          historyClearAll: copy.historyClearAll,
          historyRemove: copy.historyRemove,
          beginnerPick: copy.beginnerPick,
          newBadge: copy.newBadge,
          searchPlaceholder: copy.searchPlaceholder,
          searchEmpty: copy.searchEmpty,
          searchClear: copy.searchClear,
          cardRead: copy.cardRead,
          updated: copy.updated,
          hotTopicsLabel: copy.hotTopicsLabel,
          hotTopics: copy.hotTopics,
        }}
      />

      <SubscribeBox locale={locale} variant="hall" />

      <footer className="hall-footer">
        <p className="hall-colophon">{copy.colophon}</p>
        <div className="hall-footer-links">
          <ul className="hall-tags" aria-hidden="true">
            {copy.colophonTags.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>
          <nav className="hall-meta-nav" aria-label={copy.updatesPageTitle}>
            <a href={`/${locale}/compare`}>{copy.compareNav} →</a>
            <a href={`/${locale}/updates`}>{copy.updatesNavLink} →</a>
            <a href={`/rss.xml?locale=${locale}`}>RSS</a>
          </nav>
        </div>
      </footer>
    </main>
  );
}
