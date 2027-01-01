import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PeerCompareClient, type CompareBookItem } from "@/components/PeerCompareClient";
import { bookCopy, books, chapterCopy, visibleChapters } from "@/lib/content";
import { MARKET_LABELS, SECTOR_LABELS, taxonomyOf } from "@/lib/book-taxonomy";
import { ACTIVE_LOCALES } from "@/lib/locales";
import { plainCardOf } from "@/lib/plain-cards";
import { brandNameOf, buildHreflangMap, formatMetaDescription, ogLocaleOf, toAbsoluteUrl } from "@/lib/seo";
import type { Locale } from "@/lib/types";
import { copyOf, isLocale } from "@/lib/ui";

export const revalidate = 3600;

const PAGE_COPY: Record<
  Locale,
  {
    kicker: string;
    title: string;
    lead: string;
    metaTitle: (brand: string) => string;
  }
> = {
  zh: {
    kicker: "同行横向对比 · PEER COMPARE",
    title: "把 2–3 家公司并排摊开对比",
    lead: "任选两到三家公司或行业专题，把核心立场、怎么赚钱、重点盯什么指标与最大风险放在同一张表里横向对照，链接可直接分享。",
    metaTitle: (brand) => `上市公司横向对比工具（商业模式/核心指标/风险） | ${brand}`,
  },
  en: {
    kicker: "PEER COMPARE · SIDE BY SIDE",
    title: "Compare 2–3 Companies Side by Side",
    lead: "Pick any two or three companies to line up their core stance, business economics, key metrics to watch, and biggest risks in one shareable table.",
    metaTitle: (brand) => `Peer Compare: Side-by-Side Company & Equity Research | ${brand}`,
  },
  ja: {
    kicker: "同業比較 · PEER COMPARE",
    title: "2〜3社のビジネス構造を並べて比較",
    lead: "気になる企業や業界特集を2〜3つ選び、コア視点・収益モデル・注目指標・最大リスクを一つの表で横並び比較できます。",
    metaTitle: (brand) => `企業・同業横並び比較（収益構造・指標・リスク） | ${brand}`,
  },
  ko: {
    kicker: "동종 기업 비교 · PEER COMPARE",
    title: "2~3개 기업을 나란히 비교하기",
    lead: "관심 있는 기업·산업 리포트를 2~3개 골라 핵심 관점, 수익 모델, 체크 지표, 최대 리스크를 한 표에서 나란히 비교해 보세요.",
    metaTitle: (brand) => `상장사 가로 비교 (수익 모델·핵심 지표·리스크) | ${brand}`,
  },
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const page = PAGE_COPY[locale];
  const brand = brandNameOf(locale);
  const title = page.metaTitle(brand);
  const description = formatMetaDescription(page.lead, locale);
  const canonicalUrl = toAbsoluteUrl(`/${locale}/compare`);
  return {
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
      languages: buildHreflangMap(ACTIVE_LOCALES, (loc) => `/${loc}/compare`),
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

export default async function ComparePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const page = PAGE_COPY[locale];
  const ui = copyOf(locale);

  const items: CompareBookItem[] = [...books]
    .reverse()
    .map((book) => {
      const text = bookCopy(book, locale);
      const plain = plainCardOf(book.id, locale);
      const tax = taxonomyOf(book.id);
      const released = visibleChapters(book, locale).filter((ch) => ch.released);
      const minutes = Math.max(2, Math.round(released.length * 0.8));
      return {
        id: book.id,
        shelf: book.shelf,
        marketLabel: MARKET_LABELS[locale][tax.market],
        sectorLabel: SECTOR_LABELS[locale][tax.sector],
        searchText: `${book.id} ${text.title} ${MARKET_LABELS[locale][tax.market]} ${SECTOR_LABELS[locale][tax.sector]}`.toLowerCase(),
        title: text.title,
        stance: text.stance,
        summary: plain?.oneLiner || text.blurb,
        updated: book.updated,
        metaText: ui.bookMeta(released.length, minutes),
        plain: plain
          ? {
              what: plain.what,
              money: plain.money,
              watch: plain.watch,
              risk: plain.risk,
            }
          : null,
        chapterTitles: released.map((ch) => chapterCopy(ch, locale).title),
      };
    });

  return (
    <main className="compare-main">
      <div className="about-back-row">
        <a className="crumb" href={`/${locale}`}>
          ← {ui.backLibrary}
        </a>
      </div>

      <header className="compare-head">
        <span className="hero-kicker">{page.kicker}</span>
        <h1 className="compare-title">{page.title}</h1>
        <p className="compare-lead">{page.lead}</p>
      </header>

      <PeerCompareClient locale={locale} items={items} />
    </main>
  );
}
