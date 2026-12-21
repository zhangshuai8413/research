import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BookCover } from "@/components/BookCover";
import { SubscribeBox } from "@/components/SubscribeBox";
import { bookCopy, books, visibleChapters } from "@/lib/content";
import { ACTIVE_LOCALES } from "@/lib/locales";
import { plainCardOf } from "@/lib/plain-cards";
import { brandNameOf, buildHreflangMap, formatMetaDescription, ogLocaleOf, toAbsoluteUrl } from "@/lib/seo";
import { copyOf, isLocale } from "@/lib/ui";

export const revalidate = 3600;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const copy = copyOf(locale);
  const brand = brandNameOf(locale);
  const title = `${copy.updatesPageTitle} | ${brand}`;
  const description = formatMetaDescription(copy.updatesPageLead, locale);
  const canonicalUrl = toAbsoluteUrl(`/${locale}/updates`);
  return {
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
      languages: buildHreflangMap(ACTIVE_LOCALES, (loc) => `/${loc}/updates`),
    },
    openGraph: {
      title,
      description,
      siteName: brand,
      url: canonicalUrl,
      locale: ogLocaleOf(locale),
      type: "website",
      images: [{ url: toAbsoluteUrl("/og-cover.png"), width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [toAbsoluteUrl("/og-cover.png")],
    },
  };
}

export default async function UpdatesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const copy = copyOf(locale);

  const entries = [...books]
    .reverse()
    .map((book) => {
      const text = bookCopy(book, locale);
      const plain = plainCardOf(book.id, locale);
      const releasedCount = visibleChapters(book, locale).filter((ch) => ch.released).length;
      const minutes = Math.max(2, Math.round(releasedCount * 0.8));
      return {
        id: book.id,
        shelf: book.shelf,
        shelfLabel:
          book.shelf === "company"
            ? copy.company
            : book.shelf === "industry"
              ? copy.industry
              : copy.allocation,
        updated: book.updated,
        title: text.title,
        stance: text.stance,
        summary: plain?.oneLiner || text.blurb,
        chapters: releasedCount,
        metaText: copy.bookMeta(releasedCount, minutes),
      };
    })
    .sort((a, b) => b.updated.localeCompare(a.updated));

  const grouped = new Map<string, typeof entries>();
  for (const item of entries) {
    const list = grouped.get(item.updated) ?? [];
    list.push(item);
    grouped.set(item.updated, list);
  }

  const totalChapters = entries.reduce((sum, item) => sum + item.chapters, 0);

  return (
    <main className="updates-main">
      <div className="updates-nav">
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
          <span>{copy.backLibrary}</span>
        </a>
        <a className="updates-rss-link" href={`/rss.xml?locale=${locale}`}>
          RSS
        </a>
      </div>

      <header className="updates-head">
        <span className="hero-kicker">{copy.updatesKicker}</span>
        <h1 className="updates-title">{copy.updatesPageTitle}</h1>
        <p className="updates-lead">{copy.updatesPageLead}</p>
        <p className="updates-stats">{copy.hallStats(entries.length, totalChapters)}</p>
      </header>

      <div className="updates-timeline">
        {Array.from(grouped.entries()).map(([date, list]) => (
          <section key={date} className="updates-group">
            <div className="updates-date-row">
              <time className="updates-date" dateTime={date}>
                {date}
              </time>
              <span className="shelf-pill">{list.length}</span>
            </div>
            <ul className="updates-list">
              {list.map((item) => (
                <li key={item.id}>
                  <a className="updates-card" href={`/${locale}/${item.id}`}>
                    <BookCover id={item.id} />
                    <div className="updates-card-body">
                      <div className="updates-card-meta">
                        <span className="badge">{item.shelfLabel}</span>
                        <span className="kicker">{item.metaText}</span>
                      </div>
                      <h2 className="updates-card-title">{item.title}</h2>
                      <p className="updates-card-stance">{item.stance}</p>
                      <p className="updates-card-summary">{item.summary}</p>
                    </div>
                  </a>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      <SubscribeBox locale={locale} variant="hall" />
    </main>
  );
}
