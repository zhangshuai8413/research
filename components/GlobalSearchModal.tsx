"use client";

import { useEffect, useRef, useState } from "react";
import type { GlobalSearchResult } from "@/app/api/search/route";
import type { Locale } from "@/lib/types";
import { copyOf } from "@/lib/ui";

const QUICK_TERMS: Record<Locale, readonly string[]> = {
  zh: ["CoWoS", "HBM", "自由现金流", "SBC", "NVDA", "台积电", "腾讯"],
  en: ["CoWoS", "HBM", "FCF", "SBC", "NVDA", "TSMC", "Tencent"],
  ja: ["CoWoS", "HBM", "FCF", "SBC", "NVDA", "TSMC", "テンセント"],
  ko: ["CoWoS", "HBM", "FCF", "SBC", "NVDA", "TSMC", "텐센트"],
};

export function GlobalSearchTrigger({ locale }: { locale: Locale }) {
  const ui = copyOf(locale);
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<GlobalSearchResult[]>([]);
  const [loading, setLoading] = useState(false);
  const [activeIdx, setActiveIdx] = useState(0);

  const inputRef = useRef<HTMLInputElement | null>(null);
  const listRef = useRef<HTMLUListElement | null>(null);
  const abortRef = useRef<AbortController | null>(null);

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
      const target = results[activeIdx];
      setOpen(false);
      window.location.href = target.href;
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
                      <a
                        href={item.href}
                        className={
                          idx === activeIdx ? "gsearch-item is-active" : "gsearch-item"
                        }
                        onMouseEnter={() => setActiveIdx(idx)}
                        onClick={() => setOpen(false)}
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
                          <span className="gsearch-item-title">{item.title}</span>
                          {item.type === "chapter" ? (
                            <span className="gsearch-item-book">{item.bookTitle}</span>
                          ) : null}
                        </div>
                        {item.snippet ? (
                          <p className="gsearch-item-snippet">{item.snippet}</p>
                        ) : null}
                      </a>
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
