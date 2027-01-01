"use client";

import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import type { GlobalSearchResult } from "@/app/api/search/route";
import { trackEvent } from "@/lib/analytics/client";
import type { Locale } from "@/lib/types";
import { copyOf } from "@/lib/ui";

const QUICK_TERMS: Record<Locale, readonly string[]> = {
  zh: ["CoWoS", "HBM", "自由现金流", "SBC", "NVDA", "台积电", "腾讯", "ASML"],
  en: ["CoWoS", "HBM", "FCF", "SBC", "NVDA", "TSMC", "Tencent", "ASML"],
  ja: ["CoWoS", "HBM", "FCF", "SBC", "NVDA", "TSMC", "テンセント", "ASML"],
  ko: ["CoWoS", "HBM", "FCF", "SBC", "NVDA", "TSMC", "텐센트", "ASML"],
};

const SEARCH_EXTRA_COPY: Record<
  Locale,
  {
    recentLabel: string;
    recentClear: string;
    glossaryTag: string;
    glossaryHint: string;
  }
> = {
  zh: {
    recentLabel: "最近搜索",
    recentClear: "清空",
    glossaryTag: "大白话词典",
    glossaryHint: "点击搜相关章节",
  },
  en: {
    recentLabel: "Recent",
    recentClear: "Clear",
    glossaryTag: "Glossary",
    glossaryHint: "Search related chapters",
  },
  ja: {
    recentLabel: "最近の検索",
    recentClear: "クリア",
    glossaryTag: "用語解説",
    glossaryHint: "関連章を検索",
  },
  ko: {
    recentLabel: "최근 검색",
    recentClear: "지우기",
    glossaryTag: "용어 해설",
    glossaryHint: "관련 챕터 검색",
  },
};

const RECENT_STORAGE_KEY = "research_recent_searches_v1";

function loadRecentSearches(): string[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(RECENT_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed)
      ? parsed.filter((x): x is string => typeof x === "string" && x.trim().length > 0).slice(0, 6)
      : [];
  } catch {
    return [];
  }
}

function saveRecentSearch(term: string): string[] {
  const clean = term.trim();
  if (!clean || typeof window === "undefined") return loadRecentSearches();
  const prev = loadRecentSearches().filter((item) => item.toLowerCase() !== clean.toLowerCase());
  const next = [clean, ...prev].slice(0, 6);
  try {
    window.localStorage.setItem(RECENT_STORAGE_KEY, JSON.stringify(next));
  } catch {
    // ignore storage errors
  }
  return next;
}

function highlightMatch(text: string, query: string): ReactNode {
  const trimmed = query.trim();
  if (!trimmed || !text) return text;
  const terms = trimmed
    .split(/\s+/)
    .filter((t) => t.length > 0)
    .slice(0, 5);
  if (terms.length === 0) return text;

  const escaped = terms
    .sort((a, b) => b.length - a.length)
    .map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  const regex = new RegExp(`(${escaped.join("|")})`, "gi");
  const parts = text.split(regex);
  if (parts.length <= 1) return text;

  return parts.map((part, idx) =>
    idx % 2 === 1 ? (
      <mark key={idx} className="gsearch-mark">
        {part}
      </mark>
    ) : (
      <span key={idx}>{part}</span>
    ),
  );
}

export function GlobalSearchTrigger({ locale }: { locale: Locale }) {
  const ui = copyOf(locale);
  const extra = SEARCH_EXTRA_COPY[locale];
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<GlobalSearchResult[]>([]);
  const [recent, setRecent] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [activeIdx, setActiveIdx] = useState(0);

  const inputRef = useRef<HTMLInputElement | null>(null);
  const listRef = useRef<HTMLUListElement | null>(null);
  const abortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    if (!open) return;
    setRecent(loadRecentSearches());
  }, [open]);

  useEffect(() => {
    if (!open || !listRef.current) return;
    const activeEl = listRef.current.querySelector<HTMLElement>(".gsearch-item.is-active");
    activeEl?.scrollIntoView({ block: "nearest" });
  }, [activeIdx, open]);

  // Global Cmd+K / Ctrl+K shortcut
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen((prev) => !prev);
      } else if (
        event.key === "/" &&
        !open &&
        !(event.target instanceof HTMLInputElement) &&
        !(event.target instanceof HTMLTextAreaElement) &&
        !(event.target as HTMLElement | null)?.isContentEditable
      ) {
        event.preventDefault();
        setOpen(true);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const focusTimer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 20);
    return () => window.clearTimeout(focusTimer);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const timer = window.setTimeout(() => {
      abortRef.current?.abort();
      const controller = new AbortController();
      abortRef.current = controller;
      setLoading(true);
      fetch(
        `/api/search?locale=${encodeURIComponent(locale)}&q=${encodeURIComponent(query.trim())}`,
        { signal: controller.signal, cache: "no-store" },
      )
        .then(async (res) => {
          if (!res.ok) return;
          const data = (await res.json()) as { results?: GlobalSearchResult[] };
          if (controller.signal.aborted) return;
          setResults(Array.isArray(data.results) ? data.results : []);
          setActiveIdx(0);
        })
        .catch(() => {
          // ignore abort / network errors
        })
        .finally(() => {
          if (!controller.signal.aborted) setLoading(false);
        });
    }, query.trim() ? 140 : 0);

    return () => {
      window.clearTimeout(timer);
      abortRef.current?.abort();
    };
  }, [locale, open, query]);

  function commitSelection(target: GlobalSearchResult) {
    if (query.trim()) {
      setRecent(saveRecentSearch(query));
    }
    trackEvent("global_search_select", {
      type: target.type,
      bookId: target.bookId,
      query: query.trim().slice(0, 40),
      locale,
    });
    if (target.type === "glossary") {
      if (query.trim().toLowerCase() === target.title.toLowerCase()) {
        const firstContentIdx = results.findIndex((r) => r.type !== "glossary");
        if (firstContentIdx >= 0) setActiveIdx(firstContentIdx);
      } else {
        setQuery(target.title);
      }
      return;
    }
    setOpen(false);
    if (target.href) {
      window.location.href = target.href;
    }
  }

  function handleModalKeyDown(event: React.KeyboardEvent) {
    if (event.key === "Escape") {
      event.preventDefault();
      setOpen(false);
      return;
    }
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveIdx((prev) => (results.length > 0 ? (prev + 1) % results.length : 0));
      return;
    }
    if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIdx((prev) =>
        results.length > 0 ? (prev - 1 + results.length) % results.length : 0,
      );
      return;
    }
    if (event.key === "Enter" && results[activeIdx]) {
      event.preventDefault();
      commitSelection(results[activeIdx]);
    }
  }

  function clearRecent() {
    setRecent([]);
    try {
      window.localStorage.removeItem(RECENT_STORAGE_KEY);
    } catch {
      // ignore storage errors
    }
  }

  return (
    <>
      <button
        type="button"
        className="settings-trigger global-search-trigger"
        aria-label={ui.globalSearchTrigger}
        title={`${ui.globalSearchTrigger} (⌘K)`}
        onClick={() => setOpen(true)}
      >
        <svg className="settings-icon" viewBox="0 0 20 20" aria-hidden="true">
          <circle cx="9" cy="9" r="5.6" fill="none" stroke="currentColor" strokeWidth="1.75" />
          <line
            x1="13.2"
            y1="13.2"
            x2="17"
            y2="17"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
          />
        </svg>
        <span className="global-search-kbd" aria-hidden="true">
          ⌘K
        </span>
      </button>

      {open ? (
        <div
          className="bm-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={ui.globalSearchTrigger}
          onClick={(event) => {
            if (event.target === event.currentTarget) setOpen(false);
          }}
        >
          <div className="gsearch-modal" onKeyDown={handleModalKeyDown}>
            <div className="gsearch-input-row">
              <svg className="gsearch-icon" viewBox="0 0 20 20" aria-hidden="true">
                <circle cx="9" cy="9" r="5.6" fill="none" stroke="currentColor" strokeWidth="1.8" />
                <line
                  x1="13.2"
                  y1="13.2"
                  x2="17"
                  y2="17"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
              </svg>
              <input
                ref={inputRef}
                type="search"
                className="gsearch-input"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder={ui.globalSearchPlaceholder}
                aria-label={ui.globalSearchPlaceholder}
              />
              {query ? (
                <button
                  type="button"
                  className="gsearch-clear"
                  onClick={() => setQuery("")}
                  aria-label={ui.searchClear}
                >
                  ×
                </button>
              ) : null}
              <button
                type="button"
                className="gsearch-esc"
                onClick={() => setOpen(false)}
              >
                ESC
              </button>
            </div>

            {!query.trim() ? (
              <>
                {recent.length > 0 ? (
                  <div className="gsearch-recent-row">
                    <span className="gsearch-recent-label">{extra.recentLabel}</span>
                    <div className="gsearch-recent-list">
                      {recent.map((term) => (
                        <button
                          key={term}
                          type="button"
                          className="gsearch-chip is-recent"
                          onClick={() => setQuery(term)}
                        >
                          {term}
                        </button>
                      ))}
                    </div>
                    <button
                      type="button"
                      className="gsearch-recent-clear"
                      onClick={clearRecent}
                    >
                      {extra.recentClear}
                    </button>
                  </div>
                ) : null}
                <div className="gsearch-chips">
                  {QUICK_TERMS[locale].map((term) => (
                    <button
                      key={term}
                      type="button"
                      className="gsearch-chip"
                      onClick={() => setQuery(term)}
                    >
                      {term}
                    </button>
                  ))}
                </div>
              </>
            ) : null}

            <div className="gsearch-body">
              {loading && results.length === 0 ? (
                <div className="gsearch-status">{ui.globalSearchLoading}</div>
              ) : results.length === 0 ? (
                <div className="gsearch-status">{ui.globalSearchEmpty}</div>
              ) : (
                <ul ref={listRef} className="gsearch-list" role="listbox">
                  {results.map((item, idx) => (
                    <li
                      key={`${item.type}-${item.bookId}-${item.chapterId ?? "root"}`}
                      role="option"
                      aria-selected={idx === activeIdx}
                    >
                      {item.type === "glossary" ? (
                        <button
                          type="button"
                          className={
                            idx === activeIdx
                              ? "gsearch-item is-glossary is-active"
                              : "gsearch-item is-glossary"
                          }
                          onMouseEnter={() => setActiveIdx(idx)}
                          onClick={() => commitSelection(item)}
                        >
                          <div className="gsearch-item-head">
                            <span className="gsearch-kind is-glossary">{extra.glossaryTag}</span>
                            <span className="gsearch-item-title">
                              {highlightMatch(item.title, query)}
                            </span>
                            <span className="gsearch-item-book">{extra.glossaryHint}</span>
                          </div>
                          {item.snippet ? (
                            <p className="gsearch-item-snippet">
                              {highlightMatch(item.snippet, query)}
                            </p>
                          ) : null}
                        </button>
                      ) : (
                        <a
                          href={item.href}
                          className={
                            idx === activeIdx ? "gsearch-item is-active" : "gsearch-item"
                          }
                          onMouseEnter={() => setActiveIdx(idx)}
                          onClick={() => {
                            if (query.trim()) {
                              setRecent(saveRecentSearch(query));
                            }
                            trackEvent("global_search_select", {
                              type: item.type,
                              bookId: item.bookId,
                              query: query.trim().slice(0, 40),
                              locale,
                            });
                            setOpen(false);
                          }}
                        >
                          <div className="gsearch-item-head">
                            <span
                              className={
                                item.type === "book"
                                  ? "gsearch-kind is-book"
                                  : "gsearch-kind is-chapter"
                              }
                            >
                              {item.type === "book"
                                ? ui.globalSearchBookTag
                                : ui.globalSearchChapterTag}
                            </span>
                            <span className="gsearch-item-title">
                              {highlightMatch(item.title, query)}
                            </span>
                            {item.type === "chapter" ? (
                              <span className="gsearch-item-book">{item.bookTitle}</span>
                            ) : null}
                          </div>
                          {item.snippet ? (
                            <p className="gsearch-item-snippet">
                              {highlightMatch(item.snippet, query)}
                            </p>
                          ) : null}
                        </a>
                      )}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
