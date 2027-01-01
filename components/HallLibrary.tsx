"use client";

import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import {
  BookFavoriteButton,
  ThumbDownIcon,
  ThumbUpIcon,
} from "@/components/BookActionBar";
import { BookCover } from "@/components/BookCover";
import {
  clearAllBookHistory,
  deleteParagraphBookmark,
  downloadBookmarksMarkdown,
  removeBookHistoryItem,
  setBookReactionChoice,
  useBookInteractions,
  type BookHistoryEntry,
} from "@/lib/book-interactions";
import { trackEvent } from "@/lib/analytics/client";
import {
  MARKET_LABELS,
  MARKET_ORDER,
  SECTOR_LABELS,
  SECTOR_ORDER,
  type BookMarket,
  type BookSector,
} from "@/lib/book-taxonomy";
import type { Locale, Shelf } from "@/lib/types";
import { copyOf } from "@/lib/ui";

const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

export type HallBookCard = {
  id: string;
  shelf: Shelf;
  market: BookMarket;
  sector: BookSector;
  updated: string;
  isNew: boolean;
  beginnerPick: boolean;
  title: string;
  stance: string;
  summary: string;
  chapters: number;
  minutes: number;
  metaText: string;
  searchText: string;
};

export type HallShelfMeta = {
  shelf: Shelf;
  label: string;
  desc: string;
  count: number;
};

export type HallLibraryLabels = {
  filterAll: string;
  filterBeginner: string;
  filterFavorites: string;
  filterHistory: string;
  filterBookmarks: string;
  favoritesDesc: string;
  historyDesc: string;
  bookmarksDesc: string;
  favoritesEmpty: string;
  historyEmpty: string;
  bookmarksEmpty: string;
  historyClearAll: string;
  historyRemove: string;
  beginnerPick: string;
  newBadge: string;
  searchPlaceholder: string;
  searchEmpty: string;
  searchClear: string;
  cardRead: string;
  updated: string;
  hotTopicsLabel: string;
  hotTopics: readonly string[];
};

type FilterKey = "all" | Shelf | "beginner" | "favorites" | "history" | "bookmarks";

function formatRelativeViewed(timestamp: number, locale: Locale): string {
  const ui = copyOf(locale);
  const diffMs = Math.max(0, Date.now() - timestamp);
  const minutes = Math.floor(diffMs / 60_000);
  if (minutes < 1) return ui.viewedJustNow;
  if (minutes < 60) return ui.viewedMinutesAgo(minutes);
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return ui.viewedHoursAgo(hours);
  const days = Math.floor(hours / 24);
  if (days < 30) return ui.viewedDaysAgo(days);
  const date = new Date(timestamp);
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

type SortKey = "default" | "updated" | "title";
type ReadStatusKey = "all" | "unread" | "reading" | "finished";

const FACET_COPY: Record<
  Locale,
  {
    marketLabel: string;
    sectorLabel: string;
    statusLabel: string;
    allMarkets: string;
    allSectors: string;
    statusAll: string;
    statusUnread: string;
    statusReading: string;
    statusFinished: string;
    resetFacets: string;
    toggleFacets: string;
  }
> = {
  zh: {
    marketLabel: "市场",
    sectorLabel: "赛道",
    statusLabel: "进度",
    allMarkets: "全部市场",
    allSectors: "全部赛道",
    statusAll: "全部",
    statusUnread: "未读",
    statusReading: "在读",
    statusFinished: "已读完",
    resetFacets: "重置筛选",
    toggleFacets: "筛选",
  },
  en: {
    marketLabel: "Market",
    sectorLabel: "Sector",
    statusLabel: "Status",
    allMarkets: "All markets",
    allSectors: "All sectors",
    statusAll: "All",
    statusUnread: "Unread",
    statusReading: "In progress",
    statusFinished: "Finished",
    resetFacets: "Reset filters",
    toggleFacets: "Filters",
  },
  ja: {
    marketLabel: "市場",
    sectorLabel: "セクター",
    statusLabel: "読書状況",
    allMarkets: "全市場",
    allSectors: "全セクター",
    statusAll: "すべて",
    statusUnread: "未読",
    statusReading: "読書中",
    statusFinished: "読了",
    resetFacets: "絞込リセット",
    toggleFacets: "絞り込み",
  },
  ko: {
    marketLabel: "시장",
    sectorLabel: "섹터",
    statusLabel: "읽기 상태",
    allMarkets: "전체 시장",
    allSectors: "전체 섹터",
    statusAll: "전체",
    statusUnread: "미열독",
    statusReading: "읽는 중",
    statusFinished: "완독",
    resetFacets: "필터 초기화",
    toggleFacets: "필터",
  },
};

const SORT_COPY: Record<
  Locale,
  { aria: string; default: string; updated: string; title: string }
> = {
  zh: { aria: "书架排序", default: "默认排序", updated: "最新更新", title: "按名称" },
  en: { aria: "Sort books", default: "Default order", updated: "Latest updated", title: "Title A–Z" },
  ja: { aria: "並び替え", default: "標準順", updated: "更新日順", title: "タイトル順" },
  ko: { aria: "정렬 기준", default: "기본 순", updated: "최신 업데이트순", title: "이름순" },
};

export function HallLibrary({
  locale,
  shelves,
  cards,
  labels,
}: {
  locale: Locale;
  shelves: HallShelfMeta[];
  cards: HallBookCard[];
  labels: HallLibraryLabels;
}) {
  const ui = copyOf(locale);
  const { favorites, favoriteSet, history, reactions, counts, bookmarks } = useBookInteractions();

  const [filter, setFilter] = useState<FilterKey>("all");
  const [query, setQuery] = useState("");
  const [sortBy, setSortBy] = useState<SortKey>("default");
  const [marketFilter, setMarketFilter] = useState<"all" | BookMarket>("all");
  const [sectorFilter, setSectorFilter] = useState<"all" | BookSector>("all");
  const [statusFilter, setStatusFilter] = useState<ReadStatusKey>("all");
  const [isStuck, setIsStuck] = useState(false);
  const [tabsOverflow, setTabsOverflow] = useState({ left: false, right: false });
  const facetUi = FACET_COPY[locale];
  const hasActiveFacet =
    marketFilter !== "all" || sectorFilter !== "all" || statusFilter !== "all";

  // Support deep-linking directly to ?tab=favorites|history|bookmarks from UserMenu
  useEffect(() => {
    try {
      const url = new URL(window.location.href);
      const tab = url.searchParams.get("tab");
      if (tab === "favorites" || tab === "history" || tab === "bookmarks" || tab === "beginner") {
        setFilter(tab);
        url.searchParams.delete("tab");
        window.history.replaceState(null, "", url.pathname + url.search + url.hash);
      }
    } catch {
      // ignore URL errors
    }
  }, []);

  const sectionRef = useRef<HTMLElement | null>(null);
  const sentinelRef = useRef<HTMLDivElement | null>(null);
  const tabsRef = useRef<HTMLDivElement | null>(null);
  const shouldAlignScrollRef = useRef(false);

  const trimmedQuery = query.trim();
  const normalizedQuery = trimmedQuery.toLowerCase();

  const cardById = useMemo(() => {
    const map = new Map<string, HallBookCard>();
    for (const card of cards) {
      map.set(card.id, card);
    }
    return map;
  }, [cards]);

  const queryMatched = useMemo(() => {
    const filtered = !normalizedQuery
      ? cards
      : cards.filter((card) => card.searchText.includes(normalizedQuery));
    if (sortBy === "updated") {
      return [...filtered].sort((a, b) => b.updated.localeCompare(a.updated));
    }
    if (sortBy === "title") {
      return [...filtered].sort((a, b) => a.title.localeCompare(b.title, locale));
    }
    return filtered;
  }, [cards, locale, normalizedQuery, sortBy]);

  const queryMatchedIdSet = useMemo(
    () => new Set(queryMatched.map((card) => card.id)),
    [queryMatched],
  );

  const beginnerCount = useMemo(
    () => queryMatched.filter((c) => c.beginnerPick).length,
    [queryMatched],
  );

  const favoriteCards = useMemo(() => {
    const ordered: HallBookCard[] = [];
    for (const entry of favorites) {
      if (!queryMatchedIdSet.has(entry.bookId)) continue;
      const card = cardById.get(entry.bookId);
      if (card) ordered.push(card);
    }
    return ordered;
  }, [favorites, queryMatchedIdSet, cardById]);

  const historyItems = useMemo(() => {
    const ordered: Array<{ card: HallBookCard; entry: BookHistoryEntry }> = [];
    for (const entry of history) {
      if (!queryMatchedIdSet.has(entry.bookId)) continue;
      const card = cardById.get(entry.bookId);
      if (card) ordered.push({ card, entry });
    }
    return ordered;
  }, [history, queryMatchedIdSet, cardById]);

  const historyByBookId = useMemo(() => {
    const map = new Map<string, BookHistoryEntry>();
    for (const entry of history) {
      map.set(entry.bookId, entry);
    }
    return map;
  }, [history]);

  const bookmarkItems = useMemo(() => {
    return bookmarks
      .map((bm) => ({ bm, card: cardById.get(bm.bookId) }))
      .filter(({ bm, card }) => {
        if (!card) return false;
        if (!normalizedQuery) return true;
        const haystack = `${card.searchText} ${bm.chapterTitle} ${bm.excerpt} ${bm.note}`.toLowerCase();
        return haystack.includes(normalizedQuery);
      });
  }, [bookmarks, cardById, normalizedQuery]);

  const shelfCounts = useMemo(() => {
    const map: Partial<Record<Shelf, number>> = {};
    for (const card of queryMatched) {
      map[card.shelf] = (map[card.shelf] ?? 0) + 1;
    }
    return map;
  }, [queryMatched]);

  useEffect(() => {
    const el = sentinelRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry) return;
        setIsStuck(!entry.isIntersecting && entry.boundingClientRect.top < 0);
      },
      { threshold: [0, 1] },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const nav = tabsRef.current;
    if (!nav) return;

    const updateOverflow = () => {
      const hasOverflow = nav.scrollWidth - nav.clientWidth > 2;
      const left = hasOverflow && nav.scrollLeft > 4;
      const right = hasOverflow && nav.scrollLeft + nav.clientWidth < nav.scrollWidth - 4;
      setTabsOverflow((prev) =>
        prev.left === left && prev.right === right ? prev : { left, right },
      );
    };

    updateOverflow();
    nav.addEventListener("scroll", updateOverflow, { passive: true });
    window.addEventListener("resize", updateOverflow);
    return () => {
      nav.removeEventListener("scroll", updateOverflow);
      window.removeEventListener("resize", updateOverflow);
    };
  }, [trimmedQuery, isStuck, favoriteCards.length, historyItems.length, bookmarkItems.length]);

  useIsoLayoutEffect(() => {
    if (!shouldAlignScrollRef.current) return;
    shouldAlignScrollRef.current = false;
    const rect = sectionRef.current?.getBoundingClientRect();
    if (rect && rect.top < 0) {
      window.scrollTo({ top: Math.max(0, window.scrollY + rect.top) });
    }
  }, [filter]);

  function handleSelectTab(nextFilter: FilterKey, buttonEl: HTMLButtonElement) {
    const nav = tabsRef.current;
    if (nav && nav.scrollWidth > nav.clientWidth) {
      const navRect = nav.getBoundingClientRect();
      const btnRect = buttonEl.getBoundingClientRect();
      const btnOffsetInNav = btnRect.left - navRect.left + nav.scrollLeft;
      const targetLeft = btnOffsetInNav - nav.clientWidth / 2 + btnRect.width / 2;
      nav.scrollTo({ left: Math.max(0, targetLeft), behavior: "smooth" });
    }

    const rect = sectionRef.current?.getBoundingClientRect();
    const scrolledPastTop = Boolean(rect && rect.top < -2);

    if (nextFilter === filter) {
      if (scrolledPastTop && rect) {
        window.scrollTo({ top: Math.max(0, window.scrollY + rect.top), behavior: "smooth" });
      }
      return;
    }

    if (scrolledPastTop) {
      shouldAlignScrollRef.current = true;
    }
    setFilter(nextFilter);
  }

  const filtered = useMemo(() => {
    if (filter === "favorites" || filter === "history" || filter === "bookmarks") return [];
    return queryMatched.filter((card) => {
      if (filter === "beginner" && !card.beginnerPick) return false;
      if (filter !== "all" && filter !== "beginner" && card.shelf !== filter) return false;
      if (marketFilter !== "all" && card.market !== marketFilter) return false;
      if (sectorFilter !== "all" && card.sector !== sectorFilter) return false;
      if (statusFilter !== "all") {
        const h = historyByBookId.get(card.id);
        const hasProgress =
          Boolean(h?.lastChapterId) && typeof h?.totalChapters === "number" && h.totalChapters > 0;
        const finished =
          hasProgress && h !== undefined && Math.min(h.chapterIndex + 1, h.totalChapters) >= h.totalChapters;
        if (statusFilter === "unread" && hasProgress) return false;
        if (statusFilter === "reading" && (!hasProgress || finished)) return false;
        if (statusFilter === "finished" && !finished) return false;
      }
      return true;
    });
  }, [queryMatched, filter, marketFilter, sectorFilter, statusFilter, historyByBookId]);

  const facetBaseCards = useMemo(() => {
    if (filter === "favorites" || filter === "history" || filter === "bookmarks") return [];
    return queryMatched.filter((card) => {
      if (filter === "beginner" && !card.beginnerPick) return false;
      if (filter !== "all" && filter !== "beginner" && card.shelf !== filter) return false;
      if (statusFilter !== "all") {
        const h = historyByBookId.get(card.id);
        const hasProgress =
          Boolean(h?.lastChapterId) && typeof h?.totalChapters === "number" && h.totalChapters > 0;
        const finished =
          hasProgress &&
          h !== undefined &&
          Math.min(h.chapterIndex + 1, h.totalChapters) >= h.totalChapters;
        if (statusFilter === "unread" && hasProgress) return false;
        if (statusFilter === "reading" && (!hasProgress || finished)) return false;
        if (statusFilter === "finished" && !finished) return false;
      }
      return true;
    });
  }, [queryMatched, filter, statusFilter, historyByBookId]);

  const marketCounts = useMemo(() => {
    const map: Partial<Record<BookMarket, number>> = {};
    for (const card of facetBaseCards) {
      if (sectorFilter !== "all" && card.sector !== sectorFilter) continue;
      map[card.market] = (map[card.market] ?? 0) + 1;
    }
    return map;
  }, [facetBaseCards, sectorFilter]);

  const sectorCounts = useMemo(() => {
    const map: Partial<Record<BookSector, number>> = {};
    for (const card of facetBaseCards) {
      if (marketFilter !== "all" && card.market !== marketFilter) continue;
      map[card.sector] = (map[card.sector] ?? 0) + 1;
    }
    return map;
  }, [facetBaseCards, marketFilter]);

  const visibleShelves = useMemo(() => {
    return shelves
      .map((meta) => ({
        ...meta,
        books: filtered.filter((card) => card.shelf === meta.shelf),
      }))
      .filter((group) => group.books.length > 0);
  }, [shelves, filtered]);

  const tabsTrackClass = [
    "hall-tabs-track",
    tabsOverflow.left ? "has-left-fade" : "",
    tabsOverflow.right ? "has-right-fade" : "",
  ]
    .filter(Boolean)
    .join(" ");

  function renderBookCard(book: HallBookCard, historyEntry?: BookHistoryEntry) {
    const reaction = reactions[book.id] ?? null;
    const bookCounts = counts[book.id] ?? { likes: 0, dislikes: 0 };
    const isFavorited = favoriteSet.has(book.id);
    const href =
      historyEntry && historyEntry.lastChapterId
        ? `/${locale}/${book.id}/${historyEntry.lastChapterId}`
        : `/${locale}/${book.id}`;

    const resolvedHistory = historyEntry ?? historyByBookId.get(book.id);
    const hasChapterProgress =
      Boolean(resolvedHistory?.lastChapterId) &&
      typeof resolvedHistory?.totalChapters === "number" &&
      resolvedHistory.totalChapters > 0;
    const currentChapterNum =
      hasChapterProgress && resolvedHistory
        ? Math.min(resolvedHistory.chapterIndex + 1, resolvedHistory.totalChapters)
        : 0;
    const isFinishedBook =
      hasChapterProgress &&
      resolvedHistory !== undefined &&
      currentChapterNum >= resolvedHistory.totalChapters;
    const progressPct =
      hasChapterProgress && resolvedHistory
        ? Math.min(100, Math.round((currentChapterNum / resolvedHistory.totalChapters) * 100))
        : 0;
    const updatedMs = Date.parse(`${book.updated}T23:59:59Z`);
    const hasUpdateSinceRead =
      isFavorited &&
      Boolean(resolvedHistory?.lastViewedAt) &&
      Number.isFinite(updatedMs) &&
      updatedMs > (resolvedHistory?.lastViewedAt ?? 0);

    return (
      <li key={book.id}>
        <article
          className={[
            "book-card",
            isFavorited ? "is-favorited" : "",
            historyEntry ? "has-history-actions" : "",
          ]
            .filter(Boolean)
            .join(" ")}
        >
          <div className="book-card-corner-actions">
            <BookFavoriteButton bookId={book.id} locale={locale} variant="card" />
            {historyEntry ? (
              <button
                type="button"
                className="card-history-remove"
                aria-label={labels.historyRemove}
                title={labels.historyRemove}
                onClick={(event) => {
                  event.preventDefault();
                  event.stopPropagation();
                  void removeBookHistoryItem(book.id);
                }}
              >
                ×
              </button>
            ) : null}
          </div>

          <div className="book-card-top">
            <BookCover id={book.id} />
            <div className="book-card-head">
              <div className="kicker-row">
                <span className="kicker">{book.metaText}</span>
                {book.shelf === "company" ? (
                  <span className="kicker-market">{MARKET_LABELS[locale][book.market]}</span>
                ) : null}
                {book.isNew ? <span className="badge is-new">{labels.newBadge}</span> : null}
                {hasUpdateSinceRead ? (
                  <span className="card-updated-badge">{ui.bookUpdatedBadge}</span>
                ) : null}
                {book.beginnerPick ? <span className="badge">{labels.beginnerPick}</span> : null}
                {hasChapterProgress && resolvedHistory ? (
                  isFinishedBook ? (
                    <span className="badge is-finished">✓ {ui.bookFinishedShort}</span>
                  ) : (
                    <span className="badge is-progress">
                      {ui.historyProgress(currentChapterNum, resolvedHistory.totalChapters)}
                    </span>
                  )
                ) : null}
              </div>
              <h3 className="book-card-title">
                <a className="book-card-link" href={href}>
                  {book.title}
                </a>
              </h3>
            </div>
          </div>

          <p className="book-card-stance">{book.stance}</p>
          <p className="book-card-summary">{book.summary}</p>
          {hasChapterProgress && !isFinishedBook ? (
            <div className="book-card-progress" aria-hidden="true">
              <div className="book-card-progress-fill" style={{ width: `${progressPct}%` }} />
            </div>
          ) : null}

          <div className="book-card-foot">
            <span className="book-card-date">
              {historyEntry
                ? formatRelativeViewed(historyEntry.lastViewedAt, locale)
                : `${labels.updated} ${book.updated}`}
            </span>

            <div className="book-card-foot-right">
              <div
                className="card-reactions"
                role="group"
                aria-label={ui.reactionPrompt}
              >
                <button
                  type="button"
                  aria-pressed={reaction === "like"}
                  aria-label={ui.likeLabel}
                  title={ui.likeLabel}
                  className={
                    reaction === "like"
                      ? "card-react-btn is-like is-active"
                      : "card-react-btn is-like"
                  }
                  onClick={(event) => {
                    event.preventDefault();
                    event.stopPropagation();
                    void setBookReactionChoice(book.id, "like");
                  }}
                >
                  <ThumbUpIcon filled={reaction === "like"} />
                  {bookCounts.likes > 0 ? <span>{bookCounts.likes}</span> : null}
                </button>
                <button
                  type="button"
                  aria-pressed={reaction === "dislike"}
                  aria-label={ui.dislikeLabel}
                  title={ui.dislikeLabel}
                  className={
                    reaction === "dislike"
                      ? "card-react-btn is-dislike is-active"
                      : "card-react-btn is-dislike"
                  }
                  onClick={(event) => {
                    event.preventDefault();
                    event.stopPropagation();
                    void setBookReactionChoice(book.id, "dislike");
                  }}
                >
                  <ThumbDownIcon filled={reaction === "dislike"} />
                  {bookCounts.dislikes > 0 ? <span>{bookCounts.dislikes}</span> : null}
                </button>
              </div>
              <span className="book-card-cta" aria-hidden="true">
                {labels.cardRead} →
              </span>
            </div>
          </div>
        </article>
      </li>
    );
  }

  return (
    <section
      id="library-shelves"
      ref={sectionRef}
      className="hall-library"
      aria-label={labels.filterAll}
    >
      <div ref={sentinelRef} className="hall-sticky-sentinel" aria-hidden="true" />
      <div className={isStuck ? "hall-tabs-sticky is-stuck" : "hall-tabs-sticky"}>
        <div className={tabsTrackClass}>
          <div ref={tabsRef} className="hall-tabs" role="group" aria-label={labels.filterAll}>
            <button
              type="button"
              aria-pressed={filter === "all"}
              className={filter === "all" ? "hall-tab is-active" : "hall-tab"}
              onClick={(event) => handleSelectTab("all", event.currentTarget)}
            >
              {labels.filterAll}
              <span className="hall-tab-count">{queryMatched.length}</span>
            </button>
            {shelves.map((item) => (
              <button
                key={item.shelf}
                type="button"
                aria-pressed={filter === item.shelf}
                className={filter === item.shelf ? "hall-tab is-active" : "hall-tab"}
                onClick={(event) => handleSelectTab(item.shelf, event.currentTarget)}
              >
                {item.label}
                <span className="hall-tab-count">{shelfCounts[item.shelf] ?? 0}</span>
              </button>
            ))}
            <button
              type="button"
              aria-pressed={filter === "beginner"}
              className={filter === "beginner" ? "hall-tab is-active" : "hall-tab"}
              onClick={(event) => handleSelectTab("beginner", event.currentTarget)}
            >
              {labels.filterBeginner}
              <span className="hall-tab-count">{beginnerCount}</span>
            </button>
            <button
              type="button"
              aria-pressed={filter === "favorites"}
              className={
                filter === "favorites"
                  ? "hall-tab is-personal is-active"
                  : "hall-tab is-personal"
              }
              onClick={(event) => handleSelectTab("favorites", event.currentTarget)}
            >
              <svg className="hall-tab-icon" viewBox="0 0 20 20" aria-hidden="true">
                <path
                  d="M5.25 3.25h9.5a1 1 0 0 1 1 1v12.5L10 13.4l-5.75 3.35V4.25a1 1 0 0 1 1-1Z"
                  fill={filter === "favorites" ? "currentColor" : "none"}
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinejoin="round"
                />
              </svg>
              <span>{labels.filterFavorites}</span>
              <span className="hall-tab-count">{favoriteCards.length}</span>
            </button>
            <button
              type="button"
              aria-pressed={filter === "history"}
              className={
                filter === "history"
                  ? "hall-tab is-personal is-active"
                  : "hall-tab is-personal"
              }
              onClick={(event) => handleSelectTab("history", event.currentTarget)}
            >
              <svg className="hall-tab-icon" viewBox="0 0 20 20" aria-hidden="true">
                <circle cx="10" cy="10" r="6.75" fill="none" stroke="currentColor" strokeWidth="1.7" />
                <path
                  d="M10 6.5V10l2.4 1.6"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span>{labels.filterHistory}</span>
              <span className="hall-tab-count">{historyItems.length}</span>
            </button>
            <button
              type="button"
              aria-pressed={filter === "bookmarks"}
              className={
                filter === "bookmarks"
                  ? "hall-tab is-personal is-active"
                  : "hall-tab is-personal"
              }
              onClick={(event) => handleSelectTab("bookmarks", event.currentTarget)}
            >
              <svg className="hall-tab-icon" viewBox="0 0 20 20" aria-hidden="true">
                <path
                  d="M4.5 3.75h11a1 1 0 0 1 1 1v11.5a1 1 0 0 1-1 1h-11a1 1 0 0 1-1-1V4.75a1 1 0 0 1 1-1ZM7 7.5h6M7 10.5h6M7 13.5h4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span>{labels.filterBookmarks}</span>
              <span className="hall-tab-count">{bookmarkItems.length}</span>
            </button>
            {isStuck && trimmedQuery ? (
              <button
                type="button"
                className="hall-active-query"
                onClick={() => setQuery("")}
                aria-label={`${labels.searchClear}: ${trimmedQuery}`}
              >
                <span className="hall-active-query-text">“{trimmedQuery}”</span>
                <span aria-hidden="true">×</span>
              </button>
            ) : null}
          </div>
        </div>
      </div>

      <div className="hall-search-row">
        <div className="hall-search-wrap">
          <svg className="hall-search-icon" viewBox="0 0 20 20" aria-hidden="true">
            <circle cx="9" cy="9" r="5.8" fill="none" stroke="currentColor" strokeWidth="1.8" />
            <line
              x1="13.4"
              y1="13.4"
              x2="17"
              y2="17"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          </svg>
          <input
            type="search"
            className="hall-search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={labels.searchPlaceholder}
            aria-label={labels.searchPlaceholder}
          />
          {query ? (
            <button
              type="button"
              className="hall-search-clear"
              onClick={() => setQuery("")}
              aria-label={labels.searchClear}
            >
              ×
            </button>
          ) : null}
        </div>
        <select
          className="hall-sort-select"
          aria-label={SORT_COPY[locale].aria}
          value={sortBy}
          onChange={(event) => setSortBy(event.target.value as SortKey)}
        >
          <option value="default">{SORT_COPY[locale].default}</option>
          <option value="updated">{SORT_COPY[locale].updated}</option>
          <option value="title">{SORT_COPY[locale].title}</option>
        </select>
        {labels.hotTopics.length > 0 ? (
          <div className="hall-hot-topics" role="group" aria-label={labels.hotTopicsLabel}>
            <span className="hall-hot-label">{labels.hotTopicsLabel}</span>
            {labels.hotTopics.map((topic) => {
              const isSelected = normalizedQuery === topic.toLowerCase();
              return (
                <button
                  key={topic}
                  type="button"
                  aria-pressed={isSelected}
                  className={isSelected ? "hall-hot-chip is-active" : "hall-hot-chip"}
                  onClick={() => {
                    if (isSelected) {
                      setQuery("");
                    } else {
                      setQuery(topic);
                      setFilter("all");
                    }
                  }}
                >
                  {topic}
                </button>
              );
            })}
          </div>
        ) : null}
      </div>

      {filter !== "favorites" && filter !== "history" && filter !== "bookmarks" ? (
        <div className="hall-facets" role="region" aria-label={facetUi.toggleFacets}>
          <div className="hall-facet-row">
            <span className="hall-facet-label">{facetUi.marketLabel}</span>
            <div className="hall-facet-pills" role="group" aria-label={facetUi.marketLabel}>
              <button
                type="button"
                aria-pressed={marketFilter === "all"}
                className={marketFilter === "all" ? "hall-facet-chip is-active" : "hall-facet-chip"}
                onClick={() => {
                  setMarketFilter("all");
                  trackEvent("hall_filter", { kind: "market", value: "all", locale });
                }}
              >
                {facetUi.allMarkets}
              </button>
              {MARKET_ORDER.map((mk) => {
                const count = marketCounts[mk] ?? 0;
                if (count === 0 && marketFilter !== mk) return null;
                const active = marketFilter === mk;
                return (
                  <button
                    key={mk}
                    type="button"
                    aria-pressed={active}
                    className={active ? "hall-facet-chip is-active" : "hall-facet-chip"}
                    onClick={() => {
                      const next = active ? "all" : mk;
                      setMarketFilter(next);
                      trackEvent("hall_filter", { kind: "market", value: next, locale });
                    }}
                  >
                    {MARKET_LABELS[locale][mk]}
                    <span className="hall-facet-count">{count}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="hall-facet-row">
            <span className="hall-facet-label">{facetUi.sectorLabel}</span>
            <div className="hall-facet-pills" role="group" aria-label={facetUi.sectorLabel}>
              <button
                type="button"
                aria-pressed={sectorFilter === "all"}
                className={sectorFilter === "all" ? "hall-facet-chip is-active" : "hall-facet-chip"}
                onClick={() => {
                  setSectorFilter("all");
                  trackEvent("hall_filter", { kind: "sector", value: "all", locale });
                }}
              >
                {facetUi.allSectors}
              </button>
              {SECTOR_ORDER.map((sec) => {
                const count = sectorCounts[sec] ?? 0;
                if (count === 0 && sectorFilter !== sec) return null;
                const active = sectorFilter === sec;
                return (
                  <button
                    key={sec}
                    type="button"
                    aria-pressed={active}
                    className={active ? "hall-facet-chip is-active" : "hall-facet-chip"}
                    onClick={() => {
                      const next = active ? "all" : sec;
                      setSectorFilter(next);
                      trackEvent("hall_filter", { kind: "sector", value: next, locale });
                    }}
                  >
                    {SECTOR_LABELS[locale][sec]}
                    <span className="hall-facet-count">{count}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="hall-facet-row is-compact">
            <span className="hall-facet-label">{facetUi.statusLabel}</span>
            <div className="hall-facet-pills" role="group" aria-label={facetUi.statusLabel}>
              {(
                [
                  ["all", facetUi.statusAll],
                  ["unread", facetUi.statusUnread],
                  ["reading", facetUi.statusReading],
                  ["finished", facetUi.statusFinished],
                ] as const
              ).map(([key, label]) => {
                const active = statusFilter === key;
                return (
                  <button
                    key={key}
                    type="button"
                    aria-pressed={active}
                    className={active ? "hall-facet-chip is-active" : "hall-facet-chip"}
                    onClick={() => {
                      setStatusFilter(key);
                      trackEvent("hall_filter", { kind: "status", value: key, locale });
                    }}
                  >
                    {label}
                  </button>
                );
              })}
            </div>
            {hasActiveFacet ? (
              <button
                type="button"
                className="hall-facet-reset"
                onClick={() => {
                  setMarketFilter("all");
                  setSectorFilter("all");
                  setStatusFilter("all");
                  trackEvent("hall_filter", { kind: "reset", value: "all", locale });
                }}
              >
                {facetUi.resetFacets}
              </button>
            ) : null}
          </div>
        </div>
      ) : null}

      {filter === "favorites" ? (
        favoriteCards.length === 0 ? (
          <div className="hall-empty">
            <p>{trimmedQuery ? labels.searchEmpty : labels.favoritesEmpty}</p>
            <button
              type="button"
              className="text-button"
              onClick={() => {
                setFilter("all");
                setQuery("");
                tabsRef.current?.scrollTo({ left: 0, behavior: "smooth" });
              }}
            >
              {labels.filterAll}
            </button>
          </div>
        ) : (
          <section id="shelf-favorites" className="shelf-section">
            <div className="shelf-head">
              <div className="shelf-title-row">
                <h2>{labels.filterFavorites}</h2>
                <span className="shelf-pill">{favoriteCards.length}</span>
              </div>
              <p className="shelf-desc">{labels.favoritesDesc}</p>
            </div>
            <ul className="book-grid">{favoriteCards.map((book) => renderBookCard(book))}</ul>
          </section>
        )
      ) : filter === "history" ? (
        historyItems.length === 0 ? (
          <div className="hall-empty">
            <p>{trimmedQuery ? labels.searchEmpty : labels.historyEmpty}</p>
            <button
              type="button"
              className="text-button"
              onClick={() => {
                setFilter("all");
                setQuery("");
                tabsRef.current?.scrollTo({ left: 0, behavior: "smooth" });
              }}
            >
              {labels.filterAll}
            </button>
          </div>
        ) : (
          <section id="shelf-history" className="shelf-section">
            <div className="shelf-head shelf-head-row">
              <div>
                <div className="shelf-title-row">
                  <h2>{labels.filterHistory}</h2>
                  <span className="shelf-pill">{historyItems.length}</span>
                </div>
                <p className="shelf-desc">{labels.historyDesc}</p>
              </div>
              <button
                type="button"
                className="history-clear-btn"
                onClick={() => void clearAllBookHistory()}
              >
                {labels.historyClearAll}
              </button>
            </div>
            <ul className="book-grid">
              {historyItems.map(({ card, entry }) => renderBookCard(card, entry))}
            </ul>
          </section>
        )
      ) : filter === "bookmarks" ? (
        bookmarkItems.length === 0 ? (
          <div className="hall-empty">
            <p>{trimmedQuery ? labels.searchEmpty : labels.bookmarksEmpty}</p>
            <button
              type="button"
              className="text-button"
              onClick={() => {
                setFilter("all");
                setQuery("");
                tabsRef.current?.scrollTo({ left: 0, behavior: "smooth" });
              }}
            >
              {labels.filterAll}
            </button>
          </div>
        ) : (
          <section id="shelf-bookmarks" className="shelf-section">
            <div className="shelf-head shelf-head-row">
              <div>
                <div className="shelf-title-row">
                  <h2>{labels.filterBookmarks}</h2>
                  <span className="shelf-pill">{bookmarkItems.length}</span>
                </div>
                <p className="shelf-desc">{labels.bookmarksDesc}</p>
              </div>
              <button
                type="button"
                className="history-clear-btn"
                onClick={() => {
                  const titleMap: Record<string, string> = {};
                  for (const c of cards) titleMap[c.id] = c.title;
                  downloadBookmarksMarkdown(
                    bookmarkItems.map((item) => item.bm),
                    titleMap,
                  );
                }}
              >
                {ui.bookmarkExportMd}
              </button>
            </div>
            <ul className="hall-bm-grid">
              {bookmarkItems.map(({ bm, card }) => (
                <li key={bm.id} className="hall-bm-card">
                  <button
                    type="button"
                    className="hall-bm-remove"
                    aria-label={ui.bookmarkDelete}
                    title={ui.bookmarkDelete}
                    onClick={() => void deleteParagraphBookmark(bm.id)}
                  >
                    ×
                  </button>
                  <a
                    className="hall-bm-link"
                    href={`/${locale}/${bm.bookId}/${bm.chapterId}?bm=${encodeURIComponent(bm.id)}`}
                  >
                    <div className="hall-bm-meta">
                      <span className="hall-bm-book">{card?.title ?? bm.bookId}</span>
                      <span className="hall-bm-sep" aria-hidden="true">·</span>
                      <span className="hall-bm-chapter">{bm.chapterTitle || bm.chapterId}</span>
                    </div>
                    <blockquote className="hall-bm-excerpt">“{bm.excerpt}”</blockquote>
                    {bm.note ? (
                      <p className="hall-bm-note">{bm.note}</p>
                    ) : (
                      <p className="hall-bm-note is-empty">{ui.bookmarkNoNote}</p>
                    )}
                    <div className="hall-bm-foot">
                      <span className="hall-bm-time">
                        {formatRelativeViewed(bm.updatedAt, locale)}
                      </span>
                      <span className="hall-bm-jump">{ui.bookmarkJump} →</span>
                    </div>
                  </a>
                </li>
              ))}
            </ul>
          </section>
        )
      ) : visibleShelves.length === 0 ? (
        <div className="hall-empty">
          <p>{labels.searchEmpty}</p>
          <button
            type="button"
            className="text-button"
            onClick={() => {
              setFilter("all");
              setQuery("");
              setMarketFilter("all");
              setSectorFilter("all");
              setStatusFilter("all");
              tabsRef.current?.scrollTo({ left: 0, behavior: "smooth" });
            }}
          >
            {hasActiveFacet ? facetUi.resetFacets : labels.filterAll}
          </button>
        </div>
      ) : (
        visibleShelves.map((group) => (
          <section key={group.shelf} id={`shelf-${group.shelf}`} className="shelf-section">
            <div className="shelf-head">
              <div className="shelf-title-row">
                <h2>{group.label}</h2>
                <span className="shelf-pill">{group.books.length}</span>
              </div>
              <p className="shelf-desc">{group.desc}</p>
            </div>
            <ul className="book-grid">{group.books.map((book) => renderBookCard(book))}</ul>
          </section>
        ))
      )}
    </section>
  );
}
