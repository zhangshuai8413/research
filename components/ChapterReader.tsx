"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import type { MouseEvent as ReactMouseEvent } from "react";
import { BookActionBar, BookFavoriteButton } from "@/components/BookActionBar";
import { BookCover } from "@/components/BookCover";
import { ChapterBody } from "@/components/ChapterBody";
import { ChapterSketch, LayoutGlyph } from "@/components/ChapterSketch";
import { GlossaryText } from "@/components/GlossaryText";
import { QuestionBox } from "@/components/QuestionBox";
import { recordBookVisit } from "@/lib/book-interactions";
import { chartOf, layoutOf } from "@/lib/chapter";
import { getBookProgress, saveBookProgress } from "@/lib/reading-progress";
import type { Chapter, ChapterCopy, ChapterLayout, ChartKind, Locale } from "@/lib/types";
import { copyOf, presentationLabel } from "@/lib/ui";

const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

export type ReaderChapterItem = {
  chapter: Chapter;
  copy: ChapterCopy;
};

export type ReaderNextBook = {
  id: string;
  title: string;
  stance: string;
  metaText: string;
};

export type ReaderOverviewTocEntry = {
  id: string;
  title: string;
  released: boolean;
  releasedIndex?: number;
  layout?: ChapterLayout;
  chart?: ChartKind;
  presentation?: string;
};

export type ReaderOverview = {
  stance: string;
  lead: string;
  metaText: string;
  updated: string;
  plain?: {
    what: string;
    money: string;
    watch: string;
    risk: string;
  } | null;
  frame?: {
    title: string;
    points: string[];
  } | null;
  tocEntries: ReaderOverviewTocEntry[];
};

function isModifiedClick(event: ReactMouseEvent<HTMLAnchorElement>) {
  return (
    event.button !== 0 ||
    event.metaKey ||
    event.ctrlKey ||
    event.shiftKey ||
    event.altKey
  );
}

export function ChapterReader({
  locale,
  bookId,
  bookTitle,
  initialChapterId,
  items,
  nextBook,
  overview,
}: {
  locale: Locale;
  bookId: string;
  bookTitle: string;
  initialChapterId?: string;
  items: ReaderChapterItem[];
  nextBook?: ReaderNextBook;
  overview?: ReaderOverview;
}) {
  const ui = copyOf(locale);
  const hasOverview = Boolean(overview);
  const resolvedInitial = hasOverview
    ? 0
    : Math.max(
        0,
        items.findIndex((item) => item.chapter.id === initialChapterId)
      );

  const [startIndex, setStartIndex] = useState(resolvedInitial);
  const [endIndex, setEndIndex] = useState(() =>
    hasOverview ? 0 : Math.min(items.length - 1, resolvedInitial + 1)
  );
  const [activeIndex, setActiveIndex] = useState(() => (hasOverview ? -1 : resolvedInitial));
  const [isBarStuck, setIsBarStuck] = useState(false);
  const [tocOpen, setTocOpen] = useState(false);
  const [openQuestions, setOpenQuestions] = useState<Record<string, boolean>>({});
  const [resumeIndex, setResumeIndex] = useState<number | null>(null);

  const barSentinelRef = useRef<HTMLDivElement | null>(null);
  const stickyBarRef = useRef<HTMLDivElement | null>(null);
  const progressFillRef = useRef<HTMLDivElement | null>(null);
  const tocListRef = useRef<HTMLOListElement | null>(null);
  const bottomSentinelRef = useRef<HTMLDivElement | null>(null);
  const chapterRefs = useRef<Map<string, HTMLElement>>(new Map());

  const prependAnchorRef = useRef<{ id: string; top: number; nudgeUp?: boolean } | null>(null);
  const pendingJumpIndexRef = useRef<number | null>(null);
  const suppressSpyUntilRef = useRef(0);
  const lastPrependAtRef = useRef(0);

  // Record initial overview visit into browsing history (chapter visits are recorded by activeIndex effect)
  useEffect(() => {
    if (!hasOverview) return;
    void recordBookVisit({
      bookId,
      chapterId: null,
      chapterIndex: 0,
      totalChapters: items.length,
    });
  }, [bookId, hasOverview, items.length]);

  // Load saved reading progress for overview resume CTA
  useEffect(() => {
    if (!hasOverview) return;
    const saved = getBookProgress(bookId);
    if (!saved || saved.chapterIndex <= 0) return;
    const validIndex = items.findIndex((it) => it.chapter.id === saved.chapterId);
    if (validIndex > 0) {
      setResumeIndex(validIndex);
    }
  }, [bookId, hasOverview, items]);

  // Sync if browser restored a different chapter URL on back/forward cache
  useEffect(() => {
    const parts = window.location.pathname.split("/").filter(Boolean);
    const urlChapterId = parts[2];
    if (!urlChapterId) return;
    if (!hasOverview && urlChapterId === initialChapterId) return;
    const idx = items.findIndex((it) => it.chapter.id === urlChapterId);
    if (idx >= 0) {
      if (hasOverview) {
        pendingJumpIndexRef.current = idx;
        setStartIndex(0);
        setEndIndex((prev) => Math.max(prev, Math.min(items.length - 1, idx + 1)));
      } else {
        setStartIndex(idx);
        setEndIndex(Math.min(items.length - 1, idx + 1));
        setActiveIndex(idx);
      }
    }
  }, [hasOverview, initialChapterId, items]);

  // Observe top sentinel for sticky reader bar visual elevation
  useEffect(() => {
    const el = barSentinelRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry) return;
        setIsBarStuck(!entry.isIntersecting && entry.boundingClientRect.top < 0);
      },
      { threshold: [0, 1] }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Close TOC popover on outside click or Escape
  useEffect(() => {
    if (!tocOpen) return;
    const onPointerDown = (event: MouseEvent | TouchEvent) => {
      const bar = stickyBarRef.current;
      if (bar && !bar.contains(event.target as Node)) {
        setTocOpen(false);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setTocOpen(false);
    };
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("touchstart", onPointerDown, { passive: true });
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("touchstart", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [tocOpen]);

  // Center active chapter inside TOC popover when opened
  useEffect(() => {
    if (!tocOpen) return;
    const list = tocListRef.current;
    if (!list) return;
    const activeEl = list.querySelector<HTMLElement>("[data-active='true']");
    if (activeEl) {
      const listRect = list.getBoundingClientRect();
      const activeRect = activeEl.getBoundingClientRect();
      const relativeTop = activeRect.top - listRect.top + list.scrollTop;
      const targetTop = relativeTop - list.clientHeight / 2 + activeRect.height / 2;
      list.scrollTo({ top: Math.max(0, targetTop) });
    }
  }, [tocOpen, activeIndex]);

  // Auto-append next chapter as user scrolls down (novel-style infinite scroll)
  useEffect(() => {
    if (endIndex >= items.length - 1) return;
    const el = bottomSentinelRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setEndIndex((prev) => Math.min(items.length - 1, prev + 1));
        }
      },
      { rootMargin: "900px 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [endIndex, items.length]);

  const handleLoadPrevChapter = useCallback(
    (mode: "preserveAnchor" | "preserveAndPeek" | "scrollToPrev") => {
      if (startIndex <= 0) return;
      if (mode === "preserveAnchor" || mode === "preserveAndPeek") {
        const currentFirstId = items[startIndex]?.chapter.id;
        const currentFirstEl = currentFirstId ? chapterRefs.current.get(currentFirstId) : null;
        if (currentFirstEl) {
          const anchorNode =
            currentFirstEl.querySelector<HTMLElement>(".chapter-heading") ?? currentFirstEl;
          prependAnchorRef.current = {
            id: currentFirstId!,
            top: anchorNode.getBoundingClientRect().top,
            nudgeUp: mode === "preserveAndPeek",
          };
        }
      } else {
        pendingJumpIndexRef.current = startIndex - 1;
      }
      setStartIndex((prev) => Math.max(0, prev - 1));
    },
    [items, startIndex]
  );

  // Allow upward wheel / touch pull at very top of document to seamlessly unlock previous chapter
  useEffect(() => {
    if (startIndex <= 0) return;
    let touchStartY: number | null = null;
    let shouldPrependOnTouchEnd = false;

    const isInsideStickyBar = (target: EventTarget | null) =>
      Boolean(target && stickyBarRef.current?.contains(target as Node));

    const onWheel = (event: WheelEvent) => {
      if (tocOpen || isInsideStickyBar(event.target)) return;
      if (window.scrollY <= 4 && event.deltaY < -28) {
        const now = Date.now();
        if (now - lastPrependAtRef.current < 500) return;
        lastPrependAtRef.current = now;
        handleLoadPrevChapter("preserveAnchor");
      }
    };

    const onTouchStart = (event: TouchEvent) => {
      shouldPrependOnTouchEnd = false;
      if (tocOpen || isInsideStickyBar(event.target)) {
        touchStartY = null;
        return;
      }
      if (window.scrollY <= 4 && event.touches.length === 1) {
        touchStartY = event.touches[0].clientY;
      } else {
        touchStartY = null;
      }
    };

    const onTouchMove = (event: TouchEvent) => {
      if (touchStartY === null || event.touches.length !== 1) return;
      if (window.scrollY > 4) {
        touchStartY = null;
        shouldPrependOnTouchEnd = false;
        return;
      }
      const deltaY = event.touches[0].clientY - touchStartY;
      shouldPrependOnTouchEnd = deltaY > 56;
    };

    const onTouchEnd = () => {
      if (!shouldPrependOnTouchEnd) {
        touchStartY = null;
        return;
      }
      touchStartY = null;
      shouldPrependOnTouchEnd = false;
      if (window.scrollY > 4) return;
      const now = Date.now();
      if (now - lastPrependAtRef.current < 600) return;
      lastPrependAtRef.current = now;
      handleLoadPrevChapter("preserveAndPeek");
    };

    window.addEventListener("wheel", onWheel, { passive: true });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: true });
    window.addEventListener("touchend", onTouchEnd, { passive: true });
    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("touchend", onTouchEnd);
    };
  }, [startIndex, tocOpen, handleLoadPrevChapter]);

  // Preserve visual scroll position when prepending above, or align when jumping to a chapter
  useIsoLayoutEffect(() => {
    if (prependAnchorRef.current) {
      const { id, top: prevTop, nudgeUp } = prependAnchorRef.current;
      prependAnchorRef.current = null;
      const anchorEl = chapterRefs.current.get(id);
      if (anchorEl) {
        const anchorNode = anchorEl.querySelector<HTMLElement>(".chapter-heading") ?? anchorEl;
        const nextTop = anchorNode.getBoundingClientRect().top;
        const delta = nextTop - prevTop;
        if (delta !== 0) {
          window.scrollBy(0, delta);
        }
        if (nudgeUp && window.scrollY > 0) {
          window.scrollBy({ top: -Math.min(140, window.scrollY), behavior: "smooth" });
        }
      }
      return;
    }

    if (pendingJumpIndexRef.current !== null) {
      const targetIdx = pendingJumpIndexRef.current;
      pendingJumpIndexRef.current = null;
      const targetId = items[targetIdx]?.chapter.id;
      const targetEl = targetId ? chapterRefs.current.get(targetId) : null;
      if (targetEl) {
        const barHeight = stickyBarRef.current?.offsetHeight ?? 56;
        const targetTop =
          !hasOverview && targetIdx === 0 && startIndex === 0
            ? 0
            : window.scrollY + targetEl.getBoundingClientRect().top - barHeight - 14;
        window.scrollTo({ top: Math.max(0, targetTop) });
        if (progressFillRef.current && items.length > 0) {
          progressFillRef.current.style.transform = `scaleX(${((targetIdx + 0.12) / items.length).toFixed(4)})`;
        }
        setActiveIndex(targetIdx);
      }
    }
  }, [startIndex, endIndex, hasOverview, items]);

  // Scroll-spy to track which chapter the user is actively reading
  useEffect(() => {
    let rafId: number | null = null;

    const updateActiveFromScroll = () => {
      rafId = null;
      if (Date.now() < suppressSpyUntilRef.current) return;

      const readingLine = Math.max(130, window.innerHeight * 0.35);
      let nextActive = hasOverview ? -1 : startIndex;
      const atOverviewTop = hasOverview && window.scrollY <= 8;

      if (!atOverviewTop) {
        for (let i = startIndex; i <= endIndex; i++) {
          const id = items[i]?.chapter.id;
          const el = id ? chapterRefs.current.get(id) : null;
          if (!el) continue;
          const rect = el.getBoundingClientRect();
          if (rect.top <= readingLine) {
            nextActive = i;
          } else {
            break;
          }
        }
      }

      const nearDocBottom =
        !atOverviewTop &&
        window.scrollY > 40 &&
        endIndex === items.length - 1 &&
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 24;
      if (nearDocBottom && items.length > 0) {
        nextActive = endIndex;
      }

      // Update continuous reading progress bar directly on GPU compositor (zero React re-render)
      const fillEl = progressFillRef.current;
      if (fillEl && items.length > 0) {
        if (nextActive < 0) {
          fillEl.style.transform = "scaleX(0)";
        } else {
          let ratio = (nextActive + 1) / items.length;
          if (nearDocBottom) {
            ratio = 1;
          } else {
            const activeId = items[nextActive]?.chapter.id;
            const activeEl = activeId ? chapterRefs.current.get(activeId) : null;
            if (activeEl) {
              const rect = activeEl.getBoundingClientRect();
              const intra =
                rect.height > 0
                  ? Math.min(1, Math.max(0.08, (readingLine - rect.top) / rect.height))
                  : 0.5;
              ratio = Math.min(1, Math.max(0.02, (nextActive + intra) / items.length));
            }
          }
          fillEl.style.transform = `scaleX(${ratio.toFixed(4)})`;
        }
      }

      setActiveIndex((prev) => (prev === nextActive ? prev : nextActive));
    };

    const onScroll = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(updateActiveFromScroll);
    };

    const onScrollEnd = () => {
      suppressSpyUntilRef.current = 0;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    window.addEventListener("scrollend", onScrollEnd, { passive: true });
    updateActiveFromScroll();

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.removeEventListener("scrollend", onScrollEnd);
    };
  }, [startIndex, endIndex, hasOverview, items]);

  // Sync browser URL, document title & saved reading progress as active chapter settles
  useEffect(() => {
    if (activeIndex < 0) {
      if (!hasOverview) return;
      setTocOpen(false);
      document.title = `${bookTitle} · ${ui.site}`;
      const overviewPath = `/${locale}/${bookId}`;
      const timer = window.setTimeout(() => {
        if (window.location.pathname !== overviewPath) {
          try {
            window.history.replaceState(null, "", overviewPath);
          } catch {
            // ignore browser history rate limits
          }
        }
      }, 240);
      return () => window.clearTimeout(timer);
    }

    const activeItem = items[activeIndex];
    if (!activeItem) return;
    document.title = `${activeItem.copy.title} · ${ui.site}`;
    const targetPath = `/${locale}/${bookId}/${activeItem.chapter.id}`;

    const timer = window.setTimeout(() => {
      saveBookProgress(bookId, {
        chapterId: activeItem.chapter.id,
        chapterIndex: activeIndex,
        totalChapters: items.length,
      });
      void recordBookVisit({
        bookId,
        chapterId: activeItem.chapter.id,
        chapterIndex: activeIndex,
        totalChapters: items.length,
      });
      if (hasOverview) {
        setResumeIndex(activeIndex > 0 ? activeIndex : null);
      }
      if (window.location.pathname !== targetPath) {
        try {
          window.history.replaceState(null, "", targetPath);
        } catch {
          // ignore browser history rate limits
        }
      }
    }, 240);

    return () => window.clearTimeout(timer);
  }, [activeIndex, bookId, bookTitle, hasOverview, items, locale, ui.site]);

  function scrollToOverview() {
    setTocOpen(false);
    suppressSpyUntilRef.current = Date.now() + 550;
    window.scrollTo({ top: 0, behavior: "smooth" });
    if (progressFillRef.current) {
      progressFillRef.current.style.transform = "scaleX(0)";
    }
    setActiveIndex(-1);
  }

  function jumpToChapter(targetIdx: number) {
    setTocOpen(false);
    if (targetIdx < 0 || targetIdx >= items.length) return;

    if (targetIdx >= startIndex && targetIdx <= endIndex) {
      const targetId = items[targetIdx].chapter.id;
      const targetEl = chapterRefs.current.get(targetId);
      if (targetEl) {
        const barHeight = stickyBarRef.current?.offsetHeight ?? 56;
        const targetTop =
          !hasOverview && targetIdx === 0 && startIndex === 0
            ? 0
            : window.scrollY + targetEl.getBoundingClientRect().top - barHeight - 14;
        const useSmooth =
          hasOverview && activeIndex < 0
            ? targetIdx <= 1
            : Math.abs(targetIdx - Math.max(0, activeIndex)) <= 2;
        if (useSmooth) {
          suppressSpyUntilRef.current = Date.now() + 550;
        }
        window.scrollTo({
          top: Math.max(0, targetTop),
          behavior: useSmooth ? "smooth" : "auto",
        });
        if (progressFillRef.current && items.length > 0) {
          progressFillRef.current.style.transform = `scaleX(${((targetIdx + 0.12) / items.length).toFixed(4)})`;
        }
        setActiveIndex(targetIdx);
      }
      return;
    }

    pendingJumpIndexRef.current = targetIdx;
    suppressSpyUntilRef.current = Date.now() + 450;
    if (hasOverview) {
      setStartIndex(0);
      setEndIndex((prev) => Math.max(prev, Math.min(items.length - 1, targetIdx)));
    } else {
      setStartIndex(targetIdx);
      setEndIndex(Math.min(items.length - 1, targetIdx + 1));
    }
  }

  function toggleQuestion(chapterId: string) {
    setOpenQuestions((prev) => ({ ...prev, [chapterId]: !prev[chapterId] }));
  }

  const inOverview = hasOverview && activeIndex < 0;
  const initialRatio = !inOverview && items.length > 0 ? (activeIndex + 1) / items.length : 0;
  const prevHiddenItem = startIndex > 0 ? items[startIndex - 1] : null;
  const nextHiddenItem = endIndex < items.length - 1 ? items[endIndex + 1] : null;
  const visibleSlice = items.slice(startIndex, endIndex + 1);
  const firstChapter = items[0]?.chapter;
  const resumeTargetIndex = resumeIndex ?? 0;
  const resumeTargetChapter = items[resumeTargetIndex]?.chapter ?? firstChapter;
  const overviewCtaLabel =
    resumeIndex !== null ? ui.continueReading(resumeIndex + 1) : ui.startReading;

  const stickyBarClass = [
    "reader-nav-sticky",
    inOverview ? "is-book-page" : "",
    isBarStuck ? "is-stuck" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <main className={hasOverview ? "reader-main book-main" : "reader-main"}>
      <div ref={barSentinelRef} className="hall-sticky-sentinel" aria-hidden="true" />

      <div ref={stickyBarRef} className={stickyBarClass}>
        <div className="reader-nav-inner">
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
            <span>{ui.backLibrary}</span>
          </a>

          {inOverview && overview ? (
            <div className="reader-nav-right">
              {isBarStuck ? (
                <span className="reader-book-title is-static" title={bookTitle}>
                  {bookTitle}
                </span>
              ) : (
                <span className="book-nav-meta">{overview.metaText}</span>
              )}
              <BookFavoriteButton bookId={bookId} locale={locale} variant="nav" />
              {resumeTargetChapter ? (
                <a
                  className="reader-start-pill"
                  href={`/${locale}/${bookId}/${resumeTargetChapter.id}`}
                  onClick={(event) => {
                    if (isModifiedClick(event)) return;
                    event.preventDefault();
                    jumpToChapter(resumeTargetIndex);
                  }}
                >
                  {overviewCtaLabel} {resumeIndex !== null ? "→" : "↓"}
                </a>
              ) : null}
            </div>
          ) : (
            <div className="reader-nav-right">
              <a
                className="reader-book-title"
                href={`/${locale}/${bookId}`}
                title={bookTitle}
                onClick={
                  hasOverview
                    ? (event) => {
                        if (isModifiedClick(event)) return;
                        event.preventDefault();
                        scrollToOverview();
                      }
                    : undefined
                }
              >
                {bookTitle}
              </a>

              <BookFavoriteButton bookId={bookId} locale={locale} variant="nav" />

              <button
                type="button"
                className={tocOpen ? "reader-toc-btn is-open" : "reader-toc-btn"}
                aria-expanded={tocOpen}
                onClick={() => setTocOpen((prev) => !prev)}
              >
                <span>{ui.tocLabel}</span>
                <span className="reader-toc-num">
                  {Math.max(1, activeIndex + 1)}/{items.length}
                </span>
                <svg className="reader-toc-chevron" viewBox="0 0 16 16" aria-hidden="true">
                  <path
                    d="M4 6.2L8 10.2L12 6.2"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            </div>
          )}
        </div>

        <div
          className={inOverview ? "reader-progress-track is-hidden" : "reader-progress-track"}
          aria-hidden="true"
        >
          <div
            ref={progressFillRef}
            className="reader-progress-fill"
            style={{ transform: `scaleX(${initialRatio.toFixed(4)})` }}
          />
        </div>

        {tocOpen && !inOverview ? (
          <div className="reader-toc-popover" role="dialog" aria-label={ui.tocLabel}>
            <div className="reader-toc-head">
              <a
                className="reader-toc-overview"
                href={`/${locale}/${bookId}`}
                onClick={
                  hasOverview
                    ? (event) => {
                        if (isModifiedClick(event)) return;
                        event.preventDefault();
                        scrollToOverview();
                      }
                    : undefined
                }
              >
                <span>{ui.bookOverview}</span>
                <span aria-hidden="true">{hasOverview ? "↑" : "→"}</span>
              </a>
            </div>
            <ol ref={tocListRef} className="reader-toc-list">
              {items.map((entry, idx) => {
                const entryLayout = layoutOf(entry.chapter);
                const isActive = idx === activeIndex;
                return (
                  <li key={entry.chapter.id} data-active={isActive ? "true" : undefined}>
                    <button
                      type="button"
                      className={isActive ? "reader-toc-item is-active" : "reader-toc-item"}
                      onClick={() => jumpToChapter(idx)}
                    >
                      <span className="reader-toc-item-title">
                        {idx + 1}. {entry.copy.title}
                      </span>
                      <span className="layout-tag">
                        <LayoutGlyph layout={entryLayout} chart={chartOf(entry.chapter)} />
                        {presentationLabel(locale, entry.chapter)}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ol>
          </div>
        ) : null}
      </div>

      {overview ? (
        <section className="book-overview-section" aria-label={ui.bookOverview}>
          <div className="book-head">
            <BookCover id={bookId} />
            <div>
              <h1>{bookTitle}</h1>
              <p className="stance">{overview.stance}</p>
            </div>
          </div>
          <p className="lead">{overview.lead}</p>
          {overview.plain ? (
            <section className="plain-card" aria-label={ui.plainCardTitle}>
              <h2>{ui.plainCardTitle}</h2>
              <dl className="plain-grid">
                <div className="plain-cell">
                  <dt>{ui.plainWhat}</dt>
                  <dd>{overview.plain.what}</dd>
                </div>
                <div className="plain-cell">
                  <dt>{ui.plainMoney}</dt>
                  <dd>{overview.plain.money}</dd>
                </div>
                <div className="plain-cell">
                  <dt>{ui.plainWatch}</dt>
                  <dd>{overview.plain.watch}</dd>
                </div>
                <div className="plain-cell is-risk">
                  <dt>{ui.plainRisk}</dt>
                  <dd>{overview.plain.risk}</dd>
                </div>
              </dl>
            </section>
          ) : null}
          <div className="book-actions">
            {firstChapter ? (
              <a
                className="primary-cta"
                href={`/${locale}/${bookId}/${firstChapter.id}`}
                onClick={(event) => {
                  if (isModifiedClick(event)) return;
                  event.preventDefault();
                  jumpToChapter(0);
                }}
              >
                {ui.startReading} ↓
              </a>
            ) : null}
            <BookActionBar bookId={bookId} locale={locale} />
            <p className="muted">
              {overview.metaText} · {ui.updated} {overview.updated} · {ui.disclaimer}
            </p>
          </div>
          {overview.frame ? (
            <section className="frame">
              <h2>{overview.frame.title}</h2>
              <ol>
                {overview.frame.points.map((point) => (
                  <li key={point}>
                    <GlossaryText text={point} locale={locale} />
                  </li>
                ))}
              </ol>
            </section>
          ) : null}
          <ol className="toc">
            {overview.tocEntries.map((entry) => {
              if (entry.released && typeof entry.releasedIndex === "number") {
                const targetIdx = entry.releasedIndex;
                return (
                  <li key={entry.id}>
                    <a
                      className="toc-link"
                      href={`/${locale}/${bookId}/${entry.id}`}
                      onClick={(event) => {
                        if (isModifiedClick(event)) return;
                        event.preventDefault();
                        jumpToChapter(targetIdx);
                      }}
                    >
                      <span className="toc-title">{entry.title}</span>
                      {entry.layout && entry.presentation ? (
                        <span className="layout-tag">
                          <LayoutGlyph layout={entry.layout} chart={entry.chart ?? "bar"} />
                          {entry.presentation}
                        </span>
                      ) : null}
                    </a>
                  </li>
                );
              }
              return (
                <li key={entry.id}>
                  <div className="toc-link is-draft">
                    <span className="toc-title">{entry.title}</span>
                    <span className="muted">{ui.unreleased}</span>
                  </div>
                </li>
              );
            })}
          </ol>
        </section>
      ) : null}

      {!hasOverview && prevHiddenItem ? (
        <div className="prev-chapter-wrap">
          <button
            type="button"
            className="prev-chapter-loader"
            onClick={() => handleLoadPrevChapter("scrollToPrev")}
          >
            <span className="prev-chapter-arrow" aria-hidden="true">
              ↑
            </span>
            <span className="prev-chapter-body">
              <span className="prev-chapter-kicker">{ui.prevChapterLoad}</span>
              <strong className="prev-chapter-title">
                {ui.prevChapterHint(startIndex, prevHiddenItem.copy.title)}
              </strong>
            </span>
          </button>
        </div>
      ) : null}

      <div className="chapter-stream">
        {visibleSlice.map((entry, sliceOffset) => {
          const idx = startIndex + sliceOffset;
          const { chapter, copy } = entry;
          const layout = layoutOf(chapter);
          const isLastOfBook = idx === items.length - 1;
          const isQuestionOpen = isLastOfBook || Boolean(openQuestions[chapter.id]);
          const showDivider = sliceOffset > 0 || (hasOverview && sliceOffset === 0);

          return (
            <article
              key={chapter.id}
              id={`chapter-${chapter.id}`}
              data-chapter-index={idx}
              ref={(node) => {
                if (node) {
                  chapterRefs.current.set(chapter.id, node);
                } else {
                  chapterRefs.current.delete(chapter.id);
                }
              }}
              className="chapter-stream-item"
            >
              {showDivider ? (
                <div
                  className={
                    hasOverview && sliceOffset === 0
                      ? "chapter-stream-divider is-book-start"
                      : "chapter-stream-divider"
                  }
                >
                  <span className="chapter-divider-line" aria-hidden="true" />
                  <span className="chapter-divider-pill">
                    <span>{ui.chapterOf(idx + 1, items.length)}</span>
                    <span className="chapter-eyebrow-dot" aria-hidden="true">·</span>
                    <span className="layout-tag">
                      <LayoutGlyph layout={layout} chart={chartOf(chapter)} />
                      {presentationLabel(locale, chapter)}
                    </span>
                  </span>
                  <span className="chapter-divider-line" aria-hidden="true" />
                </div>
              ) : (
                <div className="chapter-eyebrow">
                  <span>{ui.chapterOf(idx + 1, items.length)}</span>
                  <span className="chapter-eyebrow-dot" aria-hidden="true">·</span>
                  <span className="layout-tag">
                    <LayoutGlyph layout={layout} chart={chartOf(chapter)} />
                    {presentationLabel(locale, chapter)}
                  </span>
                </div>
              )}

              {!hasOverview && idx === resolvedInitial ? (
                <h1 className="chapter-heading">{copy.title}</h1>
              ) : (
                <h2 className="chapter-heading">{copy.title}</h2>
              )}

              {copy.stance ? (
                <p className="stance">
                  <GlossaryText text={copy.stance} locale={locale} />
                </p>
              ) : null}

              {sliceOffset === 0 ? <p className="glossary-tip">{ui.glossaryTip}</p> : null}

              <ChapterSketch
                bookId={bookId}
                chapterId={chapter.id}
                layout={layout}
                chart={chapter.chart}
                locale={locale}
              />

              <ChapterBody chapter={chapter} copy={copy} locale={locale} />

              {copy.summary ? (
                <p className="chapter-summary">
                  <GlossaryText text={copy.summary} locale={locale} />
                </p>
              ) : null}

              <div className="chapter-foot">
                <p className="muted chapter-meta">
                  {ui.source}：{chapter.source} · {ui.disclaimer}
                </p>

                {!isLastOfBook ? (
                  <div className="chapter-inline-question">
                    <button
                      type="button"
                      className="question-toggle-btn"
                      aria-expanded={isQuestionOpen}
                      onClick={() => toggleQuestion(chapter.id)}
                    >
                      <svg className="question-toggle-icon" viewBox="0 0 18 18" aria-hidden="true">
                        <path
                          d="M3 4.5h12a1.5 1.5 0 0 1 1.5 1.5v6a1.5 1.5 0 0 1-1.5 1.5H7.2L3.5 16v-2.5H3A1.5 1.5 0 0 1 1.5 12V6A1.5 1.5 0 0 1 3 4.5Z"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.4"
                          strokeLinejoin="round"
                        />
                      </svg>
                      <span>{isQuestionOpen ? ui.questionCollapse : ui.questionToggle}</span>
                    </button>
                    {isQuestionOpen ? (
                      <QuestionBox
                        locale={locale}
                        bookId={bookId}
                        chapterId={chapter.id}
                        title={ui.questionTitle}
                        hint={ui.questionHint}
                        placeholder={ui.questionPlaceholder}
                        submitLabel={ui.questionSubmit}
                        doneLabel={ui.questionDone}
                        errorLabel={ui.questionError}
                      />
                    ) : null}
                  </div>
                ) : (
                  <QuestionBox
                    locale={locale}
                    bookId={bookId}
                    chapterId={chapter.id}
                    title={ui.questionTitle}
                    hint={ui.questionHint}
                    placeholder={ui.questionPlaceholder}
                    submitLabel={ui.questionSubmit}
                    doneLabel={ui.questionDone}
                    errorLabel={ui.questionError}
                  />
                )}
              </div>
            </article>
          );
        })}
      </div>

      {nextHiddenItem ? (
        <div ref={bottomSentinelRef} className="chapter-bottom-sentinel">
          <button
            type="button"
            className="next-chapter-fallback"
            onClick={() => setEndIndex((prev) => Math.min(items.length - 1, prev + 1))}
          >
            ↓ {ui.scrollContinuousHint} · {ui.prevChapterHint(endIndex + 2, nextHiddenItem.copy.title)}
          </button>
        </div>
      ) : (
        <section className="book-complete-card" aria-label={ui.bookFinishedTitle}>
          <span className="book-complete-badge">{ui.bookFinishedBadge(items.length)}</span>
          <h2 className="book-complete-title">{ui.bookFinishedTitle}</h2>
          <p className="book-complete-lead">{ui.bookFinishedLead}</p>

          <BookActionBar bookId={bookId} locale={locale} showPrompt />

          <div className="book-complete-actions">
            <a className="primary-cta" href={`/${locale}`}>
              ← {ui.backLibraryCta}
            </a>
            <a
              className="hero-secondary"
              href={`/${locale}/${bookId}`}
              onClick={
                hasOverview
                  ? (event) => {
                      if (isModifiedClick(event)) return;
                      event.preventDefault();
                      scrollToOverview();
                    }
                  : undefined
              }
            >
              {ui.bookOverview}
            </a>
          </div>

          {nextBook ? (
            <a className="next-book-card" href={`/${locale}/${nextBook.id}`}>
              <BookCover id={nextBook.id} />
              <div className="next-book-body">
                <div className="next-book-kicker">
                  <span>{ui.nextBookKicker}</span>
                  <span className="next-book-meta">{nextBook.metaText}</span>
                </div>
                <h3 className="next-book-title">{nextBook.title}</h3>
                <p className="next-book-stance">{nextBook.stance}</p>
              </div>
              <span className="next-book-arrow" aria-hidden="true">
                →
              </span>
            </a>
          ) : null}
        </section>
      )}
    </main>
  );
}
