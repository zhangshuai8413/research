"use client";

import { useMemo, useState } from "react";
import { BookCover } from "@/components/BookCover";
import type { Locale, Shelf } from "@/lib/types";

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

  const beginnerCount = useMemo(() => cards.filter((c) => c.beginnerPick).length, [cards]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return cards.filter((card) => {
      if (filter === "beginner" && !card.beginnerPick) return false;
      if (filter !== "all" && filter !== "beginner" && card.shelf !== filter) return false;
      if (q && !card.searchText.includes(q)) return false;
      return true;
    });
  }, [cards, filter, query]);

  const visibleShelves = useMemo(() => {
    return shelves
      .map((meta) => ({
        ...meta,
        books: filtered.filter((card) => card.shelf === meta.shelf),
      }))
      .filter((group) => group.books.length > 0);
  }, [shelves, filtered]);

  return (
    <section id="library-shelves" className="hall-library" aria-label={labels.filterAll}>
      <div className="hall-toolbar">
        <div className="hall-tabs" role="group" aria-label={labels.filterAll}>
          <button
            type="button"
            aria-pressed={filter === "all"}
            className={filter === "all" ? "hall-tab is-active" : "hall-tab"}
            onClick={() => setFilter("all")}
          >
            {labels.filterAll}
            <span className="hall-tab-count">{cards.length}</span>
          </button>
          {shelves.map((item) => (
            <button
              key={item.shelf}
              type="button"
              aria-pressed={filter === item.shelf}
              className={filter === item.shelf ? "hall-tab is-active" : "hall-tab"}
              onClick={() => setFilter(item.shelf)}
            >
              {item.label}
              <span className="hall-tab-count">{item.count}</span>
            </button>
          ))}
          <button
            type="button"
            aria-pressed={filter === "beginner"}
            className={filter === "beginner" ? "hall-tab is-active" : "hall-tab"}
            onClick={() => setFilter("beginner")}
          >
            {labels.filterBeginner}
            <span className="hall-tab-count">{beginnerCount}</span>
          </button>
        </div>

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
