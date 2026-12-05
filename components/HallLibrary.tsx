"use client";

import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { BookCover } from "@/components/BookCover";
import type { Locale, Shelf } from "@/lib/types";

const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

export type HallBookCard = {
  id: string;
  shelf: Shelf;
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

type FilterKey = "all" | Shelf | "beginner";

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
  const [filter, setFilter] = useState<FilterKey>("all");
  const [query, setQuery] = useState("");
  const [isStuck, setIsStuck] = useState(false);
  const [tabsOverflow, setTabsOverflow] = useState({ left: false, right: false });

  const sectionRef = useRef<HTMLElement | null>(null);
  const sentinelRef = useRef<HTMLDivElement | null>(null);
  const tabsRef = useRef<HTMLDivElement | null>(null);
  const shouldAlignScrollRef = useRef(false);

  const trimmedQuery = query.trim();
  const normalizedQuery = trimmedQuery.toLowerCase();

  const queryMatched = useMemo(() => {
    if (!normalizedQuery) return cards;
    return cards.filter((card) => card.searchText.includes(normalizedQuery));
  }, [cards, normalizedQuery]);

  const beginnerCount = useMemo(
    () => queryMatched.filter((c) => c.beginnerPick).length,
    [queryMatched]
  );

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
      { threshold: [0, 1] }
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
        prev.left === left && prev.right === right ? prev : { left, right }
      );
    };

    updateOverflow();
    nav.addEventListener("scroll", updateOverflow, { passive: true });
    window.addEventListener("resize", updateOverflow);
    return () => {
      nav.removeEventListener("scroll", updateOverflow);
      window.removeEventListener("resize", updateOverflow);
    };
  }, [trimmedQuery, isStuck]);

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
    return queryMatched.filter((card) => {
      if (filter === "beginner" && !card.beginnerPick) return false;
      if (filter !== "all" && filter !== "beginner" && card.shelf !== filter) return false;
      return true;
    });
  }, [queryMatched, filter]);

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
            <line x1="13.4" y1="13.4" x2="17" y2="17" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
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

      {visibleShelves.length === 0 ? (
        <div className="hall-empty">
          <p>{labels.searchEmpty}</p>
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
        visibleShelves.map((group) => (
          <section key={group.shelf} id={`shelf-${group.shelf}`} className="shelf-section">
            <div className="shelf-head">
              <div className="shelf-title-row">
                <h2>{group.label}</h2>
                <span className="shelf-pill">{group.books.length}</span>
              </div>
              <p className="shelf-desc">{group.desc}</p>
            </div>
            <ul className="book-grid">
              {group.books.map((book) => (
                <li key={book.id}>
                  <a className="book-card" href={`/${locale}/${book.id}`}>
                    <div className="book-card-top">
                      <BookCover id={book.id} />
                      <div className="book-card-head">
                        <div className="kicker-row">
                          <span className="kicker">{book.metaText}</span>
                          {book.isNew ? <span className="badge is-new">{labels.newBadge}</span> : null}
                          {book.beginnerPick ? <span className="badge">{labels.beginnerPick}</span> : null}
                        </div>
                        <h3 className="book-card-title">{book.title}</h3>
                      </div>
                    </div>
                    <p className="book-card-stance">{book.stance}</p>
                    <p className="book-card-summary">{book.summary}</p>
                    <div className="book-card-foot">
                      <span className="book-card-date">
                        {labels.updated} {book.updated}
                      </span>
                      <span className="book-card-cta">{labels.cardRead} →</span>
                    </div>
                  </a>
                </li>
              ))}
            </ul>
          </section>
        ))
      )}
    </section>
  );
}
