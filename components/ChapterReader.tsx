"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useId, useLayoutEffect, useMemo, useRef, useState } from "react";
import type { MouseEvent as ReactMouseEvent, ReactNode } from "react";
import {
  BookActionBar,
  BookFavoriteButton,
  BookmarkIcon as FavoriteIcon,
} from "@/components/BookActionBar";
import { ChapterBody } from "@/components/ChapterBody";
import { GlossaryText } from "@/components/GlossaryText";
import { LayoutGlyph } from "@/components/LayoutGlyph";
import type { ChapterExportPayload } from "@/components/ChapterExportModal";
import type { QuoteCardPayload } from "@/components/QuoteShareCardModal";
import {
  BookmarkEditorModal,
  BookmarkIcon,
  extractCleanParagraphText,
  findBookmarkTargetElement,
  getBookmarkableParagraphs,
  ReaderBookmarkPopover,
  type BookmarkDraft,
} from "@/components/ReaderBookmarks";
import { SubscribeBox } from "@/components/SubscribeBox";

const QuoteShareCardModal = dynamic(
  () => import("@/components/QuoteShareCardModal").then((m) => m.QuoteShareCardModal),
  { ssr: false }
);
const ChapterExportModal = dynamic(
  () => import("@/components/ChapterExportModal").then((m) => m.ChapterExportModal),
  { ssr: false }
);
const QuestionBox = dynamic(
  () => import("@/components/QuestionBox").then((m) => m.QuestionBox),
  { ssr: false }
);
import {
  recordBookVisit,
  toggleBookFavorite,
  useBookInteractions,
  type ParagraphBookmark,
} from "@/lib/book-interactions";
import { chartOf, layoutOf } from "@/lib/chapter";
import { getBookProgress, saveBookProgress } from "@/lib/reading-progress";
import type { Chapter, ChapterCopy, ChapterLayout, ChartKind, Locale } from "@/lib/types";
import { copyOf, presentationLabel } from "@/lib/ui";

const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

function HeadphonesIcon({ strokeWidth = 1.5 }: { strokeWidth?: number }) {
  return (
    <svg className="bm-icon" viewBox="0 0 20 20" aria-hidden="true">
      <path
        d="M3.5 11.5v-1a6.5 6.5 0 0 1 13 0v1M4.5 11.5h1.5a1 1 0 0 1 1 1v3a1 1 0 0 1-1 1H5a1.5 1.5 0 0 1-1.5-1.5v-2a1.5 1.5 0 0 1 1-1.5Zm11 0H14a1 1 0 0 0-1 1v3a1 1 0 0 0 1 1h1a1.5 1.5 0 0 0 1.5-1.5v-2a1.5 1.5 0 0 0-1-1.5Z"
        fill="none"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function PosterExportIcon({ strokeWidth = 1.55 }: { strokeWidth?: number }) {
  return (
    <svg className="bm-icon" viewBox="0 0 20 20" aria-hidden="true">
      <rect
        x="3"
        y="3"
        width="14"
        height="14"
        rx="2.5"
        fill="none"
        stroke="currentColor"
        strokeWidth={strokeWidth}
      />
      <path
        d="M6.5 13.5 9.2 10.5l2.2 2.2 2.1-2.6 2 3.4"
        fill="none"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="7.2" cy="7.2" r="1.1" fill="currentColor" />
    </svg>
  );
}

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
  bookTitles,
  initialChapterId,
  items,
  bookCover,
  nextBookCover,
  chapterSketches,
  nextBook,
  relatedBooks,
  overview,
}: {
  locale: Locale;
  bookId: string;
  bookTitle: string;
  bookTitles?: Record<string, string>;
  initialChapterId?: string;
  items: ReaderChapterItem[];
  bookCover?: ReactNode;
  nextBookCover?: ReactNode;
  chapterSketches?: Record<string, ReactNode>;
  nextBook?: ReaderNextBook;
  relatedBooks?: ReaderNextBook[];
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
  const [bmPopoverOpen, setBmPopoverOpen] = useState(false);
  const [moreMenuOpen, setMoreMenuOpen] = useState(false);
  const moreMenuId = useId();
  const moreBtnRef = useRef<HTMLButtonElement | null>(null);
  const [pickMode, setPickMode] = useState(false);
  const [bmDraft, setBmDraft] = useState<BookmarkDraft | null>(null);
  const [quoteCard, setQuoteCard] = useState<QuoteCardPayload | null>(null);
  const [exportModalOpen, setExportModalOpen] = useState(false);
  const [focusMode, setFocusMode] = useState(false);

  useEffect(() => {
    if (focusMode) {
      document.documentElement.dataset.focusMode = "on";
    } else {
      delete document.documentElement.dataset.focusMode;
    }
    return () => {
      delete document.documentElement.dataset.focusMode;
    };
  }, [focusMode]);

  const exportPayload = useMemo<ChapterExportPayload | null>(() => {
    const first = items[0];
    if (!first) return null;
    return {
      bookId,
      bookTitle,
      bookStance: overview?.stance,
      bookLead: overview?.lead,
      totalChapters: items.length,
      chapterTitle: first.copy.title,
      chapterCopy: first.copy,
      plain: overview?.plain ?? null,
      framePoints: overview?.frame?.points,
      bookUrl: `/${locale}/${bookId}`,
    };
  }, [bookId, bookTitle, items, locale, overview]);

  const getFirstChapterElement = useCallback(() => {
    const first = items[0];
    return first ? (chapterRefs.current.get(first.chapter.id) ?? null) : null;
  }, [items]);

  const ensureFirstChapterMounted = useCallback(() => {
    setStartIndex((prev) => (prev > 0 ? 0 : prev));
  }, []);
  const [selectionPill, setSelectionPill] = useState<{
    top: number;
    left: number;
    draft: BookmarkDraft;
  } | null>(null);
  const [shareToast, setShareToast] = useState<string | null>(null);
  const [openQuestions, setOpenQuestions] = useState<Record<string, boolean>>({});
  const [resumeIndex, setResumeIndex] = useState<number | null>(null);
  const [outlineCollapsed, setOutlineCollapsed] = useState(false);
  const [shortcutsOpen, setShortcutsOpen] = useState(false);
  const [mobileChromeHidden, setMobileChromeHidden] = useState(false);
  const [expandAllDeepDives, setExpandAllDeepDives] = useState(false);
  const [ttsStatus, setTtsStatus] = useState<"idle" | "playing" | "paused">("idle");
  const [ttsRate, setTtsRate] = useState<number>(1);
  const [ttsChapterIdx, setTtsChapterIdx] = useState<number | null>(null);
  const [ttsMode, setTtsMode] = useState<"briefing" | "fallback">("fallback");
  const [ttsQueueTexts, setTtsQueueTexts] = useState<string[]>([]);
  const [ttsLineIdx, setTtsLineIdx] = useState<number>(0);
  const [ttsScriptOpen, setTtsScriptOpen] = useState(false);
  const [isPageScrolling, setIsPageScrolling] = useState(false);
  const [ttsHovered, setTtsHovered] = useState(false);
  const ttsRunIdRef = useRef(0);
  const ttsActiveNodeRef = useRef<HTMLElement | null>(null);
  const ttsNextTimerRef = useRef<number | null>(null);
  const ttsQueueRef = useRef<Array<{ el: HTMLElement | null; text: string }>>([]);
  const ttsAutoScrollingUntilRef = useRef(0);
  const startTtsFromChapterRef = useRef<
    (targetIdx: number, rateOverride?: number, startPos?: number) => void
  >(() => {});
  const isPageScrollingRef = useRef(false);
  const scrollStopTimerRef = useRef<number | null>(null);

  const hasAudioBriefing = useMemo(
    () => items.some((item) => Boolean(item.copy.audioScript && item.copy.audioScript.length > 0)),
    [items],
  );

  const { bookmarks, favoriteSet, hydrated: interactionsHydrated } = useBookInteractions();
  const isBookFavorited = favoriteSet.has(bookId);
  const bookBookmarks = useMemo(
    () => bookmarks.filter((item) => item.bookId === bookId),
    [bookmarks, bookId],
  );

  const barSentinelRef = useRef<HTMLDivElement | null>(null);
  const stickyBarRef = useRef<HTMLDivElement | null>(null);
  const mobileDockRef = useRef<HTMLElement | null>(null);
  const chapterStreamRef = useRef<HTMLDivElement | null>(null);
  const progressFillRef = useRef<HTMLDivElement | null>(null);
  const tocListRef = useRef<HTMLOListElement | null>(null);
  const bottomSentinelRef = useRef<HTMLDivElement | null>(null);
  const chapterRefs = useRef<Map<string, HTMLElement>>(new Map());

  const prependAnchorRef = useRef<{ id: string; top: number; nudgeUp?: boolean } | null>(null);
  const pendingJumpIndexRef = useRef<number | null>(null);
  const pendingBookmarkJumpRef = useRef<ParagraphBookmark | null>(null);
  const highlightTimerRef = useRef<number | null>(null);
  const toastTimerRef = useRef<number | null>(null);
  const pendingQueryBmIdRef = useRef<string | null>(null);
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

  // Close TOC / Bookmark / More popovers on outside click or Escape
  useEffect(() => {
    if (!tocOpen && !bmPopoverOpen && !moreMenuOpen) return;
    const onPointerDown = (event: MouseEvent | TouchEvent) => {
      const targetNode = event.target as Node;
      const bar = stickyBarRef.current;
      const dock = mobileDockRef.current;
      if (bar && !bar.contains(targetNode) && !(dock && dock.contains(targetNode))) {
        setTocOpen(false);
        setBmPopoverOpen(false);
        setMoreMenuOpen(false);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        const wasMoreOpen = moreMenuOpen;
        setTocOpen(false);
        setBmPopoverOpen(false);
        setMoreMenuOpen(false);
        if (wasMoreOpen) {
          moreBtnRef.current?.focus();
        }
      }
    };
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("touchstart", onPointerDown, { passive: true });
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("touchstart", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [tocOpen, bmPopoverOpen, moreMenuOpen]);

  const scrollToBookmarkParagraph = useCallback(
    (bm: ParagraphBookmark) => {
      const articleEl = chapterRefs.current.get(bm.chapterId);
      if (!articleEl) return false;
      const target = findBookmarkTargetElement(articleEl, bm);
      const barHeight = stickyBarRef.current?.offsetHeight ?? 56;
      const targetTop = window.scrollY + target.getBoundingClientRect().top - barHeight - 72;
      suppressSpyUntilRef.current = Date.now() + 700;
      window.scrollTo({ top: Math.max(0, targetTop), behavior: "smooth" });

      document
        .querySelectorAll(".is-bookmark-target")
        .forEach((node) => node.classList.remove("is-bookmark-target"));
      target.classList.add("is-bookmark-target");
      if (highlightTimerRef.current) {
        window.clearTimeout(highlightTimerRef.current);
      }
      highlightTimerRef.current = window.setTimeout(() => {
        target.classList.remove("is-bookmark-target");
      }, 2800);
      return true;
    },
    [],
  );

  const handleJumpToBookmark = useCallback(
    (bm: ParagraphBookmark) => {
      setTocOpen(false);
      setBmPopoverOpen(false);
      setPickMode(false);

      if (bm.bookId !== bookId) {
        window.location.href = `/${locale}/${bm.bookId}/${bm.chapterId}?bm=${encodeURIComponent(bm.id)}`;
        return;
      }

      const targetIdx = items.findIndex((it) => it.chapter.id === bm.chapterId);
      if (targetIdx < 0) return;

      if (targetIdx >= startIndex && targetIdx <= endIndex) {
        setActiveIndex(targetIdx);
        scrollToBookmarkParagraph(bm);
        return;
      }

      pendingBookmarkJumpRef.current = bm;
      suppressSpyUntilRef.current = Date.now() + 650;
      if (hasOverview) {
        setStartIndex(0);
        setEndIndex((prev) => Math.max(prev, Math.min(items.length - 1, targetIdx)));
      } else {
        setStartIndex(targetIdx);
        setEndIndex(Math.min(items.length - 1, targetIdx + 1));
      }
      setActiveIndex(targetIdx);
    },
    [bookId, endIndex, hasOverview, items, locale, scrollToBookmarkParagraph, startIndex],
  );

  const showShareToast = useCallback((message: string) => {
    setShareToast(message);
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setShareToast(null);
    }, 2000);
  }, []);

  const clearTtsHighlight = useCallback(() => {
    if (ttsActiveNodeRef.current) {
      ttsActiveNodeRef.current.classList.remove("is-tts-speaking");
      ttsActiveNodeRef.current = null;
    }
  }, []);

  const stopTts = useCallback(() => {
    ttsRunIdRef.current += 1;
    if (ttsNextTimerRef.current) {
      window.clearTimeout(ttsNextTimerRef.current);
      ttsNextTimerRef.current = null;
    }
    clearTtsHighlight();
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    ttsQueueRef.current = [];
    setTtsStatus("idle");
    setTtsChapterIdx(null);
    setTtsQueueTexts([]);
    setTtsLineIdx(0);
    setTtsScriptOpen(false);
  }, [clearTtsHighlight]);

  const playTtsQueue = useCallback(
    (
      targetIdx: number,
      mode: "briefing" | "fallback",
      queue: Array<{ el: HTMLElement | null; text: string }>,
      rateOverride?: number,
      startPos = 0,
    ) => {
      if (typeof window === "undefined" || !("speechSynthesis" in window)) {
        showShareToast(ui.ttsUnsupported);
        return;
      }
      if (queue.length === 0) {
        stopTts();
        return;
      }

      const synth = window.speechSynthesis;
      synth.cancel();
      clearTtsHighlight();

      const runId = ++ttsRunIdRef.current;
      const langMap: Record<Locale, string> = {
        zh: "zh-CN",
        en: "en-US",
        ja: "ja-JP",
        ko: "ko-KR",
      };
      const speechRate = rateOverride ?? ttsRate;
      const safeStart = Math.max(0, Math.min(startPos, queue.length - 1));

      ttsQueueRef.current = queue;
      setTtsMode(mode);
      setTtsQueueTexts(queue.map((q) => q.text));
      setTtsChapterIdx(targetIdx);
      setTtsLineIdx(safeStart);
      setTtsStatus("playing");

      const speakAt = (pos: number) => {
        if (ttsRunIdRef.current !== runId) return;
        if (pos >= queue.length) {
          clearTtsHighlight();
          const nextIdx = targetIdx + 1;
          if (nextIdx < items.length) {
            ttsAutoScrollingUntilRef.current = Date.now() + 700;
            jumpToChapter(nextIdx);
            if (ttsNextTimerRef.current) {
              window.clearTimeout(ttsNextTimerRef.current);
            }
            ttsNextTimerRef.current = window.setTimeout(() => {
              ttsNextTimerRef.current = null;
              if (ttsRunIdRef.current === runId) {
                startTtsFromChapterRef.current(nextIdx, speechRate, 0);
              }
            }, 420);
          } else {
            ttsQueueRef.current = [];
            setTtsStatus("idle");
            setTtsChapterIdx(null);
            setTtsQueueTexts([]);
            setTtsLineIdx(0);
            setTtsScriptOpen(false);
          }
          return;
        }

        const item = queue[pos];
        setTtsLineIdx(pos);
        clearTtsHighlight();
        if (item.el) {
          item.el.classList.add("is-tts-speaking");
          ttsActiveNodeRef.current = item.el;
          const rect = item.el.getBoundingClientRect();
          if (rect.top < 80 || rect.bottom > window.innerHeight - 100) {
            ttsAutoScrollingUntilRef.current = Date.now() + 700;
            item.el.scrollIntoView({ behavior: "smooth", block: "center" });
          }
        }

        const utterance = new SpeechSynthesisUtterance(item.text);
        utterance.lang = langMap[locale] ?? "zh-CN";
        utterance.rate = speechRate;
        utterance.onend = () => {
          if (ttsRunIdRef.current === runId) {
            speakAt(pos + 1);
          }
        };
        utterance.onerror = () => {
          if (ttsRunIdRef.current === runId) {
            clearTtsHighlight();
            ttsQueueRef.current = [];
            setTtsStatus("idle");
            setTtsChapterIdx(null);
            setTtsQueueTexts([]);
            setTtsLineIdx(0);
            setTtsScriptOpen(false);
          }
        };
        synth.speak(utterance);
      };

      speakAt(safeStart);
    },
    [clearTtsHighlight, items.length, locale, showShareToast, stopTts, ttsRate, ui.ttsUnsupported],
  );

  const startTtsFromChapter = useCallback(
    (targetIdx: number, rateOverride?: number, startPos = 0) => {
      const entry = items[targetIdx];
      if (!entry) {
        stopTts();
        return;
      }

      const customScript = entry.copy.audioScript?.filter((line) => line.trim().length > 0) ?? [];
      let mode: "briefing" | "fallback" = "fallback";
      let queue: Array<{ el: HTMLElement | null; text: string }> = [];

      if (customScript.length > 0) {
        mode = "briefing";
        queue = customScript.map((text) => ({ el: null, text }));
      } else {
        const articleEl = chapterRefs.current.get(entry.chapter.id);
        if (articleEl) {
          const nodes = Array.from(
            articleEl.querySelectorAll<HTMLElement>(
              "h1.chapter-heading, h2.chapter-heading, p.stance, .chapter-summary, p.lead, .feishu-callout-body",
            ),
          )
            .filter(
              (el) =>
                !el.closest("dialog, table, [popover], .glossary-popover, details:not([open])"),
            )
            .map((el) => ({ el, text: extractCleanParagraphText(el) }))
            .filter((item) => item.text.length >= 4);
          queue =
            nodes.length > 0
              ? nodes
              : [{ el: articleEl, text: `${entry.copy.title}。${entry.copy.stance ?? ""}` }];
        } else {
          queue = [
            {
              el: null,
              text: `${entry.copy.title}。${entry.copy.stance ?? ""} ${entry.copy.summary ?? ""}`.trim(),
            },
          ];
        }
      }

      playTtsQueue(targetIdx, mode, queue, rateOverride, startPos);
    },
    [items, playTtsQueue, stopTts],
  );

  startTtsFromChapterRef.current = startTtsFromChapter;

  const startTtsFromSelection = useCallback(
    (draft: BookmarkDraft) => {
      const targetIdx = items.findIndex((it) => it.chapter.id === draft.chapterId);
      if (targetIdx < 0) return;

      const articleEl = chapterRefs.current.get(draft.chapterId);
      let queue: Array<{ el: HTMLElement | null; text: string }> = [];

      if (articleEl) {
        // Slice using the unfiltered bookmarkable paragraph index first so tables/dialogs earlier in the chapter do not shift the offset.
        const allParagraphs = getBookmarkableParagraphs(articleEl);
        const startParaIdx = Math.max(0, Math.min(draft.paragraphIndex, allParagraphs.length - 1));
        const remaining = allParagraphs
          .slice(startParaIdx)
          .filter(
            (el) =>
              !el.closest("dialog, table, [popover], .glossary-popover, details:not([open])"),
          );
        const needle = draft.excerpt.replace(/\s+/g, " ").trim();

        queue = remaining
          .map((el, idx) => {
            let text = extractCleanParagraphText(el);
            if (idx === 0 && needle.length >= 2) {
              const offset = text.indexOf(needle);
              if (offset > 0) {
                text = text.slice(offset);
              }
            }
            return { el, text };
          })
          .filter((item) => item.text.length >= 2);
      }

      if (queue.length === 0) {
        queue = [{ el: null, text: draft.excerpt.trim() }];
      }

      playTtsQueue(targetIdx, "fallback", queue, ttsRate, 0);
    },
    [items, playTtsQueue, ttsRate],
  );

  const handleToggleTts = useCallback(() => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) {
      showShareToast(ui.ttsUnsupported);
      return;
    }
    const synth = window.speechSynthesis;
    if (ttsStatus === "playing") {
      synth.pause();
      setTtsStatus("paused");
      return;
    }
    if (ttsStatus === "paused") {
      synth.resume();
      setTtsStatus("playing");
      return;
    }
    const startIdx = Math.max(0, activeIndex);
    if (activeIndex < 0 && items.length > 0) {
      ttsAutoScrollingUntilRef.current = Date.now() + 700;
      jumpToChapter(0);
      // Invoke speechSynthesis synchronously inside the click handler so iOS Safari preserves the user gesture.
      startTtsFromChapter(0, undefined, 0);
      return;
    }
    startTtsFromChapter(startIdx, undefined, 0);
  }, [activeIndex, items.length, showShareToast, startTtsFromChapter, ttsStatus, ui.ttsUnsupported]);

  const handleCycleTtsRate = useCallback(() => {
    const rates = [1, 1.25, 1.5, 1.75];
    const next = rates[(rates.indexOf(ttsRate) + 1) % rates.length] ?? 1;
    setTtsRate(next);
    if (ttsStatus !== "idle" && ttsChapterIdx !== null) {
      if (ttsQueueRef.current.length > 0) {
        playTtsQueue(ttsChapterIdx, ttsMode, ttsQueueRef.current, next, ttsLineIdx);
      } else {
        startTtsFromChapter(ttsChapterIdx, next, ttsLineIdx);
      }
    }
  }, [playTtsQueue, startTtsFromChapter, ttsChapterIdx, ttsLineIdx, ttsMode, ttsRate, ttsStatus]);

  // Collapse floating TTS pill while scrolling; expand back once scrolling stops
  useEffect(() => {
    const onScroll = () => {
      if (Date.now() < ttsAutoScrollingUntilRef.current) return;
      if (!isPageScrollingRef.current) {
        isPageScrollingRef.current = true;
        setIsPageScrolling(true);
      }
      if (scrollStopTimerRef.current) {
        window.clearTimeout(scrollStopTimerRef.current);
      }
      scrollStopTimerRef.current = window.setTimeout(() => {
        scrollStopTimerRef.current = null;
        isPageScrollingRef.current = false;
        setIsPageScrolling(false);
      }, 420);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (scrollStopTimerRef.current) {
        window.clearTimeout(scrollStopTimerRef.current);
        scrollStopTimerRef.current = null;
      }
    };
  }, []);

  // Stop speech synthesis cleanly on unmount
  useEffect(() => {
    return () => {
      ttsRunIdRef.current += 1;
      if (ttsNextTimerRef.current) {
        window.clearTimeout(ttsNextTimerRef.current);
        ttsNextTimerRef.current = null;
      }
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  // Cleanup timers on unmount
  useEffect(() => {
    return () => {
      if (highlightTimerRef.current) {
        window.clearTimeout(highlightTimerRef.current);
      }
      if (toastTimerRef.current) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const handleCopySummaryMd = useCallback(async () => {
    const url = `${window.location.origin}/${locale}/${bookId}`;
    const lines: string[] = [`# ${bookTitle}`, ""];
    if (overview?.stance) {
      lines.push(`> ${overview.stance}`, "");
    }
    if (overview?.plain) {
      lines.push(
        `## ${ui.plainCardTitle}`,
        `- **${ui.plainWhat}**: ${overview.plain.what}`,
        `- **${ui.plainMoney}**: ${overview.plain.money}`,
        `- **${ui.plainWatch}**: ${overview.plain.watch}`,
        `- **${ui.plainRisk}**: ${overview.plain.risk}`,
        ""
      );
    }
    if (overview?.frame?.points?.length) {
      lines.push(`## ${overview.frame.title}`);
      for (const pt of overview.frame.points) {
        lines.push(`- ${pt}`);
      }
      lines.push("");
    }
    if (items.length > 0) {
      lines.push(`## ${ui.tocLabel}`);
      items.forEach((entry, idx) => {
        lines.push(`${idx + 1}. ${entry.copy.title}`);
      });
      lines.push("");
    }
    lines.push(`Source: [${bookTitle}](${url})`);
    const markdown = lines.join("\n");
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(markdown);
        showShareToast(ui.copySummaryCopied);
      }
    } catch {
      // ignore clipboard errors
    }
  }, [bookId, bookTitle, items, locale, overview, showShareToast, ui]);

  const handleShareChapter = useCallback(async () => {
    const activeItem = activeIndex >= 0 ? items[activeIndex] : null;
    const path = activeItem ? `/${locale}/${bookId}/${activeItem.chapter.id}` : `/${locale}/${bookId}`;
    const url = `${window.location.origin}${path}`;
    const title = activeItem ? `${bookTitle} · ${activeItem.copy.title}` : bookTitle;

    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(url);
        showShareToast(ui.shareCopied);
        return;
      }
    } catch {
      // fall through to Web Share if clipboard blocked
    }
    if (typeof navigator.share === "function") {
      try {
        await navigator.share({ title, url });
      } catch {
        // user cancelled share sheet
      }
    }
  }, [activeIndex, bookId, bookTitle, items, locale, showShareToast, ui.shareCopied]);

  const handleCopyQuote = useCallback(
    async (draft: BookmarkDraft) => {
      const url = `${window.location.origin}/${locale}/${bookId}/${draft.chapterId}`;
      const formatted =
        locale === "zh"
          ? `「${draft.excerpt}」\n——《${bookTitle} · ${draft.chapterTitle}》\n${url}`
          : locale === "ja"
            ? `「${draft.excerpt}」\n——『${bookTitle}』${draft.chapterTitle}\n${url}`
            : locale === "ko"
              ? `"${draft.excerpt}"\n— 『${bookTitle}』 ${draft.chapterTitle}\n${url}`
              : `"${draft.excerpt}"\n— ${bookTitle} · ${draft.chapterTitle}\n${url}`;
      try {
        await navigator.clipboard.writeText(formatted);
        showShareToast(ui.quoteCopied);
      } catch {
        // ignore clipboard error
      }
    },
    [bookId, bookTitle, locale, showShareToast, ui.quoteCopied],
  );

  // Execute deferred paragraph jump once target chapter is mounted
  useEffect(() => {
    const pending = pendingBookmarkJumpRef.current;
    if (!pending) return;
    if (scrollToBookmarkParagraph(pending)) {
      pendingBookmarkJumpRef.current = null;
    }
  }, [startIndex, endIndex, scrollToBookmarkParagraph]);

  // Capture ?bm=<id> deep-link once on mount so replaceState cannot strip it before /api/library resolves
  useEffect(() => {
    try {
      const url = new URL(window.location.href);
      const bmId = url.searchParams.get("bm");
      if (!bmId) return;
      pendingQueryBmIdRef.current = bmId;
      url.searchParams.delete("bm");
      window.history.replaceState(null, "", url.pathname + url.search + url.hash);
    } catch {
      // ignore URL errors
    }
  }, []);

  // Execute captured ?bm=<id> deep-link jump once bookmarks hydrate or sync from server
  useEffect(() => {
    if (!interactionsHydrated) return;
    const bmId = pendingQueryBmIdRef.current;
    if (!bmId) return;
    const matched = bookmarks.find((item) => item.id === bmId && item.bookId === bookId);
    if (!matched) return;
    const timer = window.setTimeout(() => {
      pendingQueryBmIdRef.current = null;
      handleJumpToBookmark(matched);
    }, 120);
    return () => window.clearTimeout(timer);
  }, [bookId, bookmarks, handleJumpToBookmark, interactionsHydrated]);

  // Highlight bookmarked paragraphs in-place and attach clickable inline note chips
  useEffect(() => {
    const stream = chapterStreamRef.current;
    if (!stream) return;
    stream.querySelectorAll(".has-paragraph-bookmark").forEach((node) => {
      node.classList.remove("has-paragraph-bookmark");
    });
    stream.querySelectorAll(".bm-inline-chip").forEach((node) => node.remove());

    const groupedByEl = new Map<HTMLElement, ParagraphBookmark[]>();
    for (const bm of bookBookmarks) {
      const articleEl = chapterRefs.current.get(bm.chapterId);
      if (!articleEl) continue;
      const target = findBookmarkTargetElement(articleEl, bm);
      if (target && target !== articleEl) {
        target.classList.add("has-paragraph-bookmark");
        const list = groupedByEl.get(target) ?? [];
        list.push(bm);
        groupedByEl.set(target, list);
      }
    }

    const cleanups: Array<() => void> = [];
    for (const [target, list] of groupedByEl.entries()) {
      const primary = list[0];
      const chip = document.createElement("button");
      chip.type = "button";
      chip.className = "bm-inline-chip";
      chip.textContent =
        list.length > 1 ? `${ui.bookmarkInlineChip} · ${list.length}` : ui.bookmarkInlineChip;
      chip.title = primary.note ? primary.note.slice(0, 120) : ui.bookmarkNoNote;
      chip.setAttribute("aria-label", ui.bookmarkEdit);

      const onClick = (event: MouseEvent) => {
        event.preventDefault();
        event.stopPropagation();
        if (list.length === 1) {
          setBmDraft({
            id: primary.id,
            bookId: primary.bookId,
            chapterId: primary.chapterId,
            chapterTitle: primary.chapterTitle,
            paragraphIndex: primary.paragraphIndex,
            excerpt: primary.excerpt,
            note: primary.note,
          });
        } else {
          setTocOpen(false);
          setBmPopoverOpen(true);
        }
      };

      chip.addEventListener("click", onClick);
      target.appendChild(chip);
      cleanups.push(() => {
        chip.removeEventListener("click", onClick);
        chip.remove();
      });
    }

    return () => {
      for (const fn of cleanups) fn();
    };
  }, [bookBookmarks, startIndex, endIndex, ui.bookmarkEdit, ui.bookmarkInlineChip, ui.bookmarkNoNote]);

  // Exit pick mode on Escape
  useEffect(() => {
    if (!pickMode) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setPickMode(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [pickMode]);

  // Floating selection pill when user highlights text inside any chapter
  useEffect(() => {
    if (pickMode || bmDraft) {
      setSelectionPill(null);
      return;
    }

    const updateSelectionPill = () => {
      const sel = window.getSelection();
      if (!sel || sel.isCollapsed || sel.rangeCount === 0) {
        setSelectionPill(null);
        return;
      }
      const selectedText = sel.toString().replace(/\s+/g, " ").trim();
      if (selectedText.length < 2) {
        setSelectionPill(null);
        return;
      }

      const range = sel.getRangeAt(0);
      const containerNode = range.commonAncestorContainer;
      const containerEl =
        containerNode.nodeType === Node.ELEMENT_NODE
          ? (containerNode as HTMLElement)
          : containerNode.parentElement;
      const articleEl = containerEl?.closest<HTMLElement>("article.chapter-stream-item");
      if (!articleEl || containerEl?.closest("[popover], .glossary-popover")) {
        setSelectionPill(null);
        return;
      }

      const chapterId = articleEl.id.replace(/^chapter-/, "");
      const chapterItem = items.find((it) => it.chapter.id === chapterId);
      if (!chapterItem) {
        setSelectionPill(null);
        return;
      }

      const paragraphs = getBookmarkableParagraphs(articleEl);
      let paragraphIndex = 0;
      const foundIdx = paragraphs.findIndex((p) => p.contains(containerNode) || p === containerEl);
      if (foundIdx >= 0) paragraphIndex = foundIdx;

      const rect = range.getBoundingClientRect();
      if (rect.width === 0 && rect.height === 0) {
        setSelectionPill(null);
        return;
      }

      const top = Math.max(64, rect.top - 48);
      const halfToolbar = Math.min(205, Math.floor(window.innerWidth / 2) - 10);
      const left = Math.min(
        window.innerWidth - halfToolbar,
        Math.max(halfToolbar, rect.left + rect.width / 2),
      );

      setSelectionPill({
        top,
        left,
        draft: {
          bookId,
          chapterId,
          chapterTitle: chapterItem.copy.title,
          paragraphIndex,
          excerpt: selectedText.slice(0, 320),
          note: "",
        },
      });
    };

    const onPointerUp = () => {
      window.setTimeout(updateSelectionPill, 20);
    };
    const onDismiss = () => setSelectionPill(null);
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectionPill(null);
    };

    document.addEventListener("mouseup", onPointerUp);
    document.addEventListener("touchend", onPointerUp, { passive: true });
    document.addEventListener("keydown", onKeyDown);
    window.addEventListener("scroll", onDismiss, { passive: true });
    window.addEventListener("resize", onDismiss);
    return () => {
      document.removeEventListener("mouseup", onPointerUp);
      document.removeEventListener("touchend", onPointerUp);
      document.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("scroll", onDismiss);
      window.removeEventListener("resize", onDismiss);
    };
  }, [bmDraft, bookId, items, pickMode]);

  function handleChapterStreamClick(event: ReactMouseEvent<HTMLDivElement>) {
    if (!pickMode) return;
    const target = event.target as HTMLElement | null;
    const articleEl = target?.closest<HTMLElement>("article.chapter-stream-item");
    if (!articleEl) return;

    const paragraphs = getBookmarkableParagraphs(articleEl);
    const matchedIndex = paragraphs.findIndex((p) => p === target || p.contains(target));
    if (matchedIndex < 0) return;

    event.preventDefault();
    event.stopPropagation();

    const paragraphEl = paragraphs[matchedIndex];
    const chapterId = articleEl.id.replace(/^chapter-/, "");
    const chapterItem = items.find((it) => it.chapter.id === chapterId);
    const excerpt = extractCleanParagraphText(paragraphEl).slice(0, 260);
    if (!excerpt) return;

    const existing = bookBookmarks.find(
      (b) => b.chapterId === chapterId && b.paragraphIndex === matchedIndex,
    );

    setPickMode(false);
    setBmDraft({
      id: existing?.id,
      bookId,
      chapterId,
      chapterTitle: chapterItem?.copy.title ?? chapterId,
      paragraphIndex: matchedIndex,
      excerpt: existing?.excerpt ?? excerpt,
      note: existing?.note ?? "",
    });
  }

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

  // Restore desktop outline collapsed & deep-dive density preference
  useEffect(() => {
    try {
      if (window.localStorage.getItem("research-outline-collapsed") === "1") {
        setOutlineCollapsed(true);
      }
      if (window.localStorage.getItem("research-deepdive-mode") === "expanded") {
        setExpandAllDeepDives(true);
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  function toggleDeepDiveDensity() {
    setExpandAllDeepDives((prev) => {
      const next = !prev;
      const mode = next ? "expanded" : "progressive";
      try {
        window.localStorage.setItem("research-deepdive-mode", mode);
      } catch {
        // ignore storage errors
      }
      window.dispatchEvent(new CustomEvent("research:density-change", { detail: { mode } }));
      return next;
    });
  }

  function toggleOutlineCollapsed() {
    setOutlineCollapsed((prev) => {
      const next = !prev;
      try {
        window.localStorage.setItem("research-outline-collapsed", next ? "1" : "0");
      } catch {
        // ignore storage errors
      }
      return next;
    });
  }

  // Keyboard shortcuts for desktop power readers
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.isContentEditable)
      ) {
        return;
      }
      if (bmDraft || quoteCard || document.querySelector("dialog[open]")) return;

      if (event.key === "Escape") {
        if (shortcutsOpen) {
          event.preventDefault();
          setShortcutsOpen(false);
          return;
        }
        if (ttsScriptOpen) {
          event.preventDefault();
          setTtsScriptOpen(false);
          return;
        }
        if (focusMode) {
          event.preventDefault();
          setFocusMode(false);
          return;
        }
        if (pickMode) {
          event.preventDefault();
          setPickMode(false);
          return;
        }
        return;
      }

      if (event.key === "f" || event.key === "F") {
        event.preventDefault();
        setTocOpen(false);
        setBmPopoverOpen(false);
        setFocusMode((prev) => !prev);
        return;
      }

      if (event.key === "?") {
        event.preventDefault();
        setShortcutsOpen((prev) => !prev);
        return;
      }

      if (shortcutsOpen) return;

      if (event.key === "ArrowLeft" || event.key === "[") {
        if (activeIndex > 0) {
          event.preventDefault();
          jumpToChapter(activeIndex - 1);
        } else if (activeIndex === 0 && hasOverview) {
          event.preventDefault();
          scrollToOverview();
        }
        return;
      }

      if (event.key === "ArrowRight" || event.key === "]") {
        if (activeIndex < 0 && items.length > 0) {
          event.preventDefault();
          jumpToChapter(0);
        } else if (activeIndex >= 0 && activeIndex < items.length - 1) {
          event.preventDefault();
          jumpToChapter(activeIndex + 1);
        }
        return;
      }

      if (event.key === "t" || event.key === "T") {
        if (!hasOverview || activeIndex >= 0) {
          event.preventDefault();
          setBmPopoverOpen(false);
          setTocOpen((prev) => !prev);
        }
        return;
      }

      if (event.key === "b" || event.key === "B") {
        if (!hasOverview || activeIndex >= 0) {
          event.preventDefault();
          setTocOpen(false);
          setBmPopoverOpen(false);
          setPickMode((prev) => !prev);
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIndex, bmDraft, focusMode, hasOverview, items.length, pickMode, quoteCard, shortcutsOpen, ttsScriptOpen]);

  const inOverview = hasOverview && activeIndex < 0;
  const initialRatio = !inOverview && items.length > 0 ? (activeIndex + 1) / items.length : 0;
  const remainingMinutes = Math.max(1, Math.round((items.length - Math.max(0, activeIndex)) * 0.8));
  const prevHiddenItem = startIndex > 0 ? items[startIndex - 1] : null;
  const nextHiddenItem = endIndex < items.length - 1 ? items[endIndex + 1] : null;
  const visibleSlice = items.slice(startIndex, endIndex + 1);
  const firstChapter = items[0]?.chapter;
  const resumeTargetIndex = resumeIndex ?? 0;
  const resumeTargetChapter = items[resumeTargetIndex]?.chapter ?? firstChapter;
  const overviewCtaLabel =
    resumeIndex !== null ? ui.continueReading(resumeIndex + 1) : ui.startReading;

  // Mobile auto-hide sticky top bar on downward scroll, reveal on upward scroll
  useEffect(() => {
    if (inOverview || tocOpen || bmPopoverOpen || moreMenuOpen || pickMode) {
      setMobileChromeHidden(false);
      return;
    }
    let lastY = window.scrollY;
    let ticking = false;

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        ticking = false;
        if (window.innerWidth > 768) {
          setMobileChromeHidden(false);
          lastY = window.scrollY;
          return;
        }
        const currentY = window.scrollY;
        const delta = currentY - lastY;
        if (currentY < 120) {
          setMobileChromeHidden(false);
        } else if (delta > 16) {
          setMobileChromeHidden(true);
        } else if (delta < -12) {
          setMobileChromeHidden(false);
        }
        lastY = currentY;
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [bmPopoverOpen, inOverview, moreMenuOpen, pickMode, tocOpen]);

  const stickyBarClass = [
    "reader-nav-sticky",
    inOverview ? "is-book-page" : "",
    isBarStuck ? "is-stuck" : "",
    mobileChromeHidden ? "is-mobile-hidden" : "",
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
              <div className="reader-desktop-actions">
                <button
                  type="button"
                  className={bmPopoverOpen ? "reader-bm-btn is-open" : "reader-bm-btn"}
                  aria-expanded={bmPopoverOpen}
                  aria-label={ui.bookmarkLabel}
                  onClick={() => {
                    setTocOpen(false);
                    setMoreMenuOpen(false);
                    setBmPopoverOpen((prev) => !prev);
                  }}
                >
                  <BookmarkIcon filled={bookBookmarks.length > 0} />
                  <span className="reader-bm-label">{ui.bookmarkLabel}</span>
                  {bookBookmarks.length > 0 ? (
                    <span className="reader-bm-badge">{bookBookmarks.length}</span>
                  ) : null}
                </button>
                <BookFavoriteButton bookId={bookId} locale={locale} variant="nav" />
                <button
                  type="button"
                  className={
                    ttsStatus !== "idle"
                      ? "reader-tts-nav-btn is-tts-active"
                      : "reader-tts-nav-btn"
                  }
                  aria-label={ttsStatus === "playing" ? ui.ttsPause : ui.ttsListen}
                  title={ttsStatus === "playing" ? ui.ttsPause : ui.ttsListen}
                  onClick={handleToggleTts}
                >
                  <HeadphonesIcon />
                  <span className="reader-tts-nav-label">{ui.ttsListen}</span>
                </button>
                {items.length > 0 ? (
                  <a
                    className="reader-export-btn"
                    href={`/${locale}/compare?books=${encodeURIComponent(bookId)}`}
                    title={ui.compareNav}
                  >
                    <span className="reader-export-label">{ui.compareNav}</span>
                  </a>
                ) : null}
                {items.length > 0 ? (
                  <button
                    type="button"
                    className="reader-export-btn"
                    aria-label={ui.copySummaryMd}
                    title={ui.copySummaryMd}
                    onClick={() => void handleCopySummaryMd()}
                  >
                    <span className="reader-export-label">{ui.copySummaryMd}</span>
                  </button>
                ) : null}
                {items.length > 0 ? (
                  <button
                    type="button"
                    className="reader-export-btn"
                    aria-label={ui.exportPosterBtn}
                    title={ui.exportPosterCta}
                    onClick={() => setExportModalOpen(true)}
                  >
                    <PosterExportIcon />
                    <span className="reader-export-label">{ui.exportPosterBtn}</span>
                  </button>
                ) : null}
              </div>
              <button
                ref={moreBtnRef}
                type="button"
                className={moreMenuOpen ? "reader-more-btn is-open" : "reader-more-btn"}
                aria-expanded={moreMenuOpen}
                aria-controls={moreMenuId}
                aria-label={ui.moreActionsTitle}
                onClick={() => {
                  setTocOpen(false);
                  setBmPopoverOpen(false);
                  setMoreMenuOpen((prev) => !prev);
                }}
              >
                <svg className="bm-icon" viewBox="0 0 20 20" aria-hidden="true">
                  <circle cx="4.5" cy="10" r="1.45" fill="currentColor" />
                  <circle cx="10" cy="10" r="1.45" fill="currentColor" />
                  <circle cx="15.5" cy="10" r="1.45" fill="currentColor" />
                </svg>
                <span className="reader-more-label">{ui.moreActions}</span>
                {bookBookmarks.length > 0 || isBookFavorited || ttsStatus !== "idle" ? (
                  <span className="reader-more-dot" aria-hidden="true" />
                ) : null}
              </button>
              {resumeTargetChapter ? (
                <a
                  className="reader-start-pill"
                  href={`/${locale}/${bookId}/${resumeTargetChapter.id}`}
                  onClick={(event) => {
                    if (isModifiedClick(event)) return;
                    event.preventDefault();
                    setMoreMenuOpen(false);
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

              <div className="reader-desktop-actions">
                <button
                  type="button"
                  className={bmPopoverOpen ? "reader-bm-btn is-open" : "reader-bm-btn"}
                  aria-expanded={bmPopoverOpen}
                  aria-label={ui.bookmarkLabel}
                  onClick={() => {
                    setTocOpen(false);
                    setMoreMenuOpen(false);
                    setBmPopoverOpen((prev) => !prev);
                  }}
                >
                  <BookmarkIcon filled={bookBookmarks.length > 0} />
                  <span className="reader-bm-label">{ui.bookmarkLabel}</span>
                  {bookBookmarks.length > 0 ? (
                    <span className="reader-bm-badge">{bookBookmarks.length}</span>
                  ) : null}
                </button>

                <BookFavoriteButton bookId={bookId} locale={locale} variant="nav" />

                <button
                  type="button"
                  className={
                    ttsStatus !== "idle"
                      ? "reader-tts-nav-btn is-tts-active"
                      : "reader-tts-nav-btn"
                  }
                  aria-label={ttsStatus === "playing" ? ui.ttsPause : ui.ttsListen}
                  title={ttsStatus === "playing" ? ui.ttsPause : ui.ttsListen}
                  onClick={handleToggleTts}
                >
                  <HeadphonesIcon />
                  <span className="reader-tts-nav-label">{ui.ttsListen}</span>
                </button>

                {items.length > 0 ? (
                  <button
                    type="button"
                    className="reader-export-btn"
                    aria-label={ui.exportPosterBtn}
                    title={ui.exportPosterCta}
                    onClick={() => setExportModalOpen(true)}
                  >
                    <PosterExportIcon />
                    <span className="reader-export-label">{ui.exportPosterBtn}</span>
                  </button>
                ) : null}

                <button
                  type="button"
                  className="reader-export-btn"
                  aria-label={ui.copySummaryMd}
                  title={ui.copySummaryMd}
                  onClick={() => void handleCopySummaryMd()}
                >
                  <span className="reader-export-label">{ui.copySummaryMd}</span>
                </button>

                <button
                  type="button"
                  className="reader-export-btn"
                  aria-label={ui.shortcutFocus}
                  title={`${ui.shortcutFocus} (F)`}
                  onClick={() => {
                    setTocOpen(false);
                    setBmPopoverOpen(false);
                    setMoreMenuOpen(false);
                    setFocusMode(true);
                  }}
                >
                  <span className="reader-export-label">{ui.focusEnter}</span>
                </button>

                <span className="reader-eta-pill" aria-hidden="true">
                  {ui.remainingMinutes(remainingMinutes)}
                </span>

                <button
                  type="button"
                  className="reader-share-btn"
                  aria-label={ui.shareChapter}
                  title={ui.shareChapter}
                  onClick={() => void handleShareChapter()}
                >
                  <svg className="bm-icon" viewBox="0 0 20 20" aria-hidden="true">
                    <path
                      d="M10 3.25v9M6.75 6.5 10 3.25l3.25 3.25M4.5 11.25v3.5a1.5 1.5 0 0 0 1.5 1.5h8a1.5 1.5 0 0 0 1.5-1.5v-3.5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>
              </div>

              <button
                ref={moreBtnRef}
                type="button"
                className={moreMenuOpen ? "reader-more-btn is-open" : "reader-more-btn"}
                aria-expanded={moreMenuOpen}
                aria-controls={moreMenuId}
                aria-label={ui.moreActionsTitle}
                onClick={() => {
                  setTocOpen(false);
                  setBmPopoverOpen(false);
                  setMoreMenuOpen((prev) => !prev);
                }}
              >
                <svg className="bm-icon" viewBox="0 0 20 20" aria-hidden="true">
                  <circle cx="4.5" cy="10" r="1.45" fill="currentColor" />
                  <circle cx="10" cy="10" r="1.45" fill="currentColor" />
                  <circle cx="15.5" cy="10" r="1.45" fill="currentColor" />
                </svg>
                <span className="reader-more-label">{ui.moreActions}</span>
                {bookBookmarks.length > 0 || isBookFavorited || ttsStatus !== "idle" ? (
                  <span className="reader-more-dot" aria-hidden="true" />
                ) : null}
              </button>

              <button
                type="button"
                className={tocOpen ? "reader-toc-btn is-open" : "reader-toc-btn"}
                aria-expanded={tocOpen}
                onClick={() => {
                  setBmPopoverOpen(false);
                  setMoreMenuOpen(false);
                  setTocOpen((prev) => !prev);
                }}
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

        {moreMenuOpen ? (
          <div
            id={moreMenuId}
            className="reader-more-popover"
            role="region"
            aria-label={ui.moreActionsTitle}
          >
            <div className="reader-more-group">
              <button
                type="button"
                className={isBookFavorited ? "reader-more-item is-active" : "reader-more-item"}
                aria-pressed={isBookFavorited}
                onClick={() => {
                  void toggleBookFavorite(bookId);
                }}
              >
                <span className="reader-more-item-icon" aria-hidden="true">
                  <FavoriteIcon filled={isBookFavorited} />
                </span>
                <span className="reader-more-item-label">
                  {isBookFavorited ? ui.favoriteSaved : ui.favoriteAdd}
                </span>
                {isBookFavorited ? (
                  <span className="reader-more-item-badge">✓</span>
                ) : null}
              </button>

              <button
                type="button"
                className={bookBookmarks.length > 0 ? "reader-more-item is-active" : "reader-more-item"}
                onClick={() => {
                  setMoreMenuOpen(false);
                  setTocOpen(false);
                  setBmPopoverOpen(true);
                }}
              >
                <span className="reader-more-item-icon" aria-hidden="true">
                  <BookmarkIcon filled={bookBookmarks.length > 0} />
                </span>
                <span className="reader-more-item-label">{ui.bookmarkLabel}</span>
                {bookBookmarks.length > 0 ? (
                  <span className="reader-more-item-badge">{bookBookmarks.length}</span>
                ) : null}
              </button>

              <button
                type="button"
                className={ttsStatus !== "idle" ? "reader-more-item is-active" : "reader-more-item"}
                onClick={() => {
                  setMoreMenuOpen(false);
                  handleToggleTts();
                }}
              >
                <span className="reader-more-item-icon" aria-hidden="true">
                  <HeadphonesIcon />
                </span>
                <span className="reader-more-item-label">
                  {ttsStatus === "playing" ? ui.ttsPause : ui.ttsListen}
                </span>
              </button>
            </div>

            <hr aria-hidden="true" className="reader-more-divider" />

            <div className="reader-more-group">
              <button
                type="button"
                className="reader-more-item"
                onClick={() => {
                  setMoreMenuOpen(false);
                  void handleShareChapter();
                }}
              >
                <span className="reader-more-item-icon" aria-hidden="true">
                  <svg className="bm-icon" viewBox="0 0 20 20">
                    <path
                      d="M10 3.25v9M6.75 6.5 10 3.25l3.25 3.25M4.5 11.25v3.5a1.5 1.5 0 0 0 1.5 1.5h8a1.5 1.5 0 0 0 1.5-1.5v-3.5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                <span className="reader-more-item-label">{ui.shareChapter}</span>
              </button>

              {items.length > 0 ? (
                <button
                  type="button"
                  className="reader-more-item"
                  onClick={() => {
                    setMoreMenuOpen(false);
                    setExportModalOpen(true);
                  }}
                >
                  <span className="reader-more-item-icon" aria-hidden="true">
                    <PosterExportIcon />
                  </span>
                  <span className="reader-more-item-label">{ui.exportPosterBtn}</span>
                </button>
              ) : null}

              {items.length > 0 ? (
                <button
                  type="button"
                  className="reader-more-item"
                  onClick={() => {
                    setMoreMenuOpen(false);
                    void handleCopySummaryMd();
                  }}
                >
                  <span className="reader-more-item-icon" aria-hidden="true">
                    <svg className="bm-icon" viewBox="0 0 20 20">
                      <rect x="6.25" y="6.25" width="9.5" height="10.5" rx="1.6" fill="none" stroke="currentColor" strokeWidth="1.55" />
                      <path d="M13.5 6.25V4.8a1.55 1.55 0 0 0-1.55-1.55H5.8A1.55 1.55 0 0 0 4.25 4.8v8.45a1.55 1.55 0 0 0 1.55 1.55h.45" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" />
                    </svg>
                  </span>
                  <span className="reader-more-item-label">{ui.copySummaryMd}</span>
                </button>
              ) : null}

              {items.length > 0 ? (
                <a
                  className="reader-more-item"
                  href={`/${locale}/compare?books=${encodeURIComponent(bookId)}`}
                  onClick={() => setMoreMenuOpen(false)}
                >
                  <span className="reader-more-item-icon" aria-hidden="true">
                    <svg className="bm-icon" viewBox="0 0 20 20">
                      <path d="M4 15.5V9.5M10 15.5V4.5M16 15.5V7.5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
                    </svg>
                  </span>
                  <span className="reader-more-item-label">{ui.compareNav}</span>
                </a>
              ) : null}

              {!inOverview ? (
                <button
                  type="button"
                  className="reader-more-item"
                  onClick={() => {
                    setMoreMenuOpen(false);
                    setTocOpen(false);
                    setBmPopoverOpen(false);
                    setFocusMode(true);
                  }}
                >
                  <span className="reader-more-item-icon" aria-hidden="true">
                    <svg className="bm-icon" viewBox="0 0 20 20">
                      <path d="M3.5 7V4.5a1 1 0 0 1 1-1H7M13 3.5h2.5a1 1 0 0 1 1 1V7M16.5 13v2.5a1 1 0 0 1-1 1H13M7 16.5H4.5a1 1 0 0 1-1-1V13" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                  <span className="reader-more-item-label">{ui.shortcutFocus}</span>
                </button>
              ) : null}
            </div>
          </div>
        ) : null}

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
              <button
                type="button"
                className={
                  expandAllDeepDives
                    ? "reader-density-pill is-active"
                    : "reader-density-pill"
                }
                aria-pressed={expandAllDeepDives}
                onClick={toggleDeepDiveDensity}
              >
                {expandAllDeepDives ? ui.densityExpanded : ui.densityStandard}
              </button>
            </div>
            <ol ref={tocListRef} className="reader-toc-list">
              {items.map((entry, idx) => {
                const entryLayout = layoutOf(entry.chapter);
                const isActive = idx === activeIndex;
                return (
                  <li key={entry.chapter.id} data-active={isActive ? "true" : undefined}>
                    <a
                      href={`/${locale}/${bookId}/${entry.chapter.id}`}
                      className={isActive ? "reader-toc-item is-active" : "reader-toc-item"}
                      aria-current={isActive ? "true" : undefined}
                      onClick={(event) => {
                        if (isModifiedClick(event)) return;
                        event.preventDefault();
                        jumpToChapter(idx);
                      }}
                    >
                      <span className="reader-toc-item-title">
                        {idx + 1}. {entry.copy.title}
                      </span>
                      <span className="layout-tag">
                        <LayoutGlyph layout={entryLayout} chart={chartOf(entry.chapter)} />
                        {presentationLabel(locale, entry.chapter)}
                      </span>
                    </a>
                  </li>
                );
              })}
            </ol>
          </div>
        ) : null}

        {bmPopoverOpen ? (
          <ReaderBookmarkPopover
            locale={locale}
            bookId={bookId}
            bookTitles={bookTitles}
            bookmarks={bookmarks}
            onJump={handleJumpToBookmark}
            onEdit={(bm) =>
              setBmDraft({
                id: bm.id,
                bookId: bm.bookId,
                chapterId: bm.chapterId,
                chapterTitle: bm.chapterTitle,
                paragraphIndex: bm.paragraphIndex,
                excerpt: bm.excerpt,
                note: bm.note,
              })
            }
            onStartPick={() => {
              if (inOverview && items.length > 0) {
                jumpToChapter(0);
              }
              setPickMode(true);
            }}
            onClose={() => setBmPopoverOpen(false)}
          />
        ) : null}

        {pickMode ? (
          <div className="reader-pick-banner" role="status">
            <span>{ui.bookmarkAddHint}</span>
            <button
              type="button"
              className="reader-pick-cancel"
              onClick={() => setPickMode(false)}
            >
              {ui.bookmarkCancelPick}
            </button>
          </div>
        ) : null}
      </div>

      {overview ? (
        <section className="book-overview-section" aria-label={ui.bookOverview}>
          <div className="book-head">
            {bookCover ?? null}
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
            {items.length > 0 ? (
              <button
                type="button"
                className={
                  ttsStatus !== "idle"
                    ? "secondary-listen-cta is-playing"
                    : "secondary-listen-cta"
                }
                onClick={handleToggleTts}
              >
                <HeadphonesIcon strokeWidth={1.6} />
                <span>{ttsStatus === "playing" ? ui.ttsPause : ui.ttsListenBook}</span>
                {hasAudioBriefing ? (
                  <span className="listen-cta-badge">{ui.ttsBriefingTag}</span>
                ) : null}
              </button>
            ) : null}
            {items.length > 0 ? (
              <button
                type="button"
                className="secondary-export-cta"
                onClick={() => setExportModalOpen(true)}
              >
                <PosterExportIcon strokeWidth={1.6} />
                <span>{ui.exportPosterCta}</span>
              </button>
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

      <div
        ref={chapterStreamRef}
        className={pickMode ? "chapter-stream is-bm-picking" : "chapter-stream"}
        onClick={handleChapterStreamClick}
      >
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

              {chapterSketches?.[chapter.id] ?? null}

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

          <SubscribeBox locale={locale} sourceBookId={bookId} variant="reader" />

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
              {nextBookCover ?? null}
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

          {relatedBooks && relatedBooks.length > 0 ? (
            <div className="related-books-section">
              <div className="related-books-kicker">{ui.relatedBooksKicker}</div>
              <ul className="related-books-grid">
                {relatedBooks.map((rel) => (
                  <li key={rel.id}>
                    <a className="related-book-card" href={`/${locale}/${rel.id}`}>
                      <span className="related-book-title">{rel.title}</span>
                      <span className="related-book-stance">{rel.stance}</span>
                      <span className="related-book-meta">{rel.metaText} →</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </section>
      )}
      {selectionPill ? (
        <div
          className="bm-selection-toolbar"
          style={{ top: `${selectionPill.top}px`, left: `${selectionPill.left}px` }}
          onMouseDown={(event) => {
            event.preventDefault();
            event.stopPropagation();
          }}
        >
          <button
            type="button"
            className="bm-selection-action"
            onClick={() => {
              const draft = selectionPill.draft;
              setSelectionPill(null);
              window.getSelection()?.removeAllRanges();
              startTtsFromSelection(draft);
            }}
          >
            <HeadphonesIcon />
            <span>{ui.ttsListenFromHere}</span>
          </button>
          <span className="bm-selection-sep" aria-hidden="true" />
          <button
            type="button"
            className="bm-selection-action"
            onClick={() => {
              const draft = selectionPill.draft;
              setSelectionPill(null);
              window.getSelection()?.removeAllRanges();
              setBmDraft(draft);
            }}
          >
            <BookmarkIcon filled />
            <span>{ui.bookmarkSelectionCta}</span>
          </button>
          <span className="bm-selection-sep" aria-hidden="true" />
          <button
            type="button"
            className="bm-selection-action"
            onClick={() => {
              const draft = selectionPill.draft;
              setSelectionPill(null);
              window.getSelection()?.removeAllRanges();
              setQuoteCard({
                bookTitle,
                chapterTitle: draft.chapterTitle,
                quote: draft.excerpt,
                url: `${window.location.origin}/${locale}/${bookId}/${draft.chapterId}`,
              });
            }}
          >
            <span>{ui.shareCardBtn}</span>
          </button>
          <span className="bm-selection-sep" aria-hidden="true" />
          <button
            type="button"
            className="bm-selection-action"
            onClick={() => {
              const draft = selectionPill.draft;
              setSelectionPill(null);
              window.getSelection()?.removeAllRanges();
              void handleCopyQuote(draft);
            }}
          >
            <span>{ui.copyQuote}</span>
          </button>
        </div>
      ) : null}

      {items.length > 0 ? (
        <div
          className={
            ttsStatus !== "idle"
              ? isPageScrolling && !ttsScriptOpen && !ttsHovered
                ? "reader-tts-wrap is-active is-scroll-collapsed"
                : "reader-tts-wrap is-active"
              : isPageScrolling && !ttsHovered
                ? "reader-tts-wrap is-idle is-scroll-collapsed"
                : "reader-tts-wrap is-idle"
          }
          role="region"
          aria-label={ui.ttsListen}
          onPointerEnter={(e) => {
            if (e.pointerType === "mouse") setTtsHovered(true);
          }}
          onPointerLeave={(e) => {
            if (e.pointerType === "mouse") setTtsHovered(false);
          }}
        >
          {ttsStatus !== "idle" && ttsChapterIdx !== null ? (
            <>
              {ttsScriptOpen && ttsQueueTexts.length > 0 ? (
                <div className="reader-tts-script-panel">
                  <div className="reader-tts-script-head">
                    <div className="reader-tts-script-meta">
                      <span
                        className={
                          ttsMode === "briefing"
                            ? "reader-tts-mode is-briefing"
                            : "reader-tts-mode"
                        }
                      >
                        {ttsMode === "briefing" ? ui.ttsBriefingTag : ui.ttsFallbackTag}
                      </span>
                      <span className="reader-tts-script-title">{ui.ttsTranscriptTitle}</span>
                    </div>
                    <button
                      type="button"
                      className="reader-tts-btn"
                      onClick={() => setTtsScriptOpen(false)}
                      aria-label={ui.zoomClose}
                    >
                      ✕
                    </button>
                  </div>
                  <ol className="reader-tts-script-list">
                    {ttsQueueTexts.map((line, idx) => (
                      <li key={idx}>
                        <button
                          type="button"
                          className={
                            idx === ttsLineIdx
                              ? "reader-tts-script-item is-current"
                              : "reader-tts-script-item"
                          }
                          onClick={() => {
                        if (ttsQueueRef.current.length > 0) {
                          playTtsQueue(ttsChapterIdx, ttsMode, ttsQueueRef.current, ttsRate, idx);
                        } else {
                          startTtsFromChapter(ttsChapterIdx, ttsRate, idx);
                        }
                      }}
                        >
                          <span className="reader-tts-script-num">{idx + 1}</span>
                          <span>{line}</span>
                        </button>
                      </li>
                    ))}
                  </ol>
                </div>
              ) : null}
              <div className="reader-tts-bar">
                <button
                  type="button"
                  className="reader-tts-btn is-primary"
                  onClick={handleToggleTts}
                  aria-label={ttsStatus === "playing" ? ui.ttsPause : ui.ttsResume}
                >
                  {ttsStatus === "playing" ? "❚❚" : "▶"}
                </button>
                <span
                  className={
                    ttsMode === "briefing"
                      ? "reader-tts-mode is-briefing reader-tts-collapsible"
                      : "reader-tts-mode reader-tts-collapsible"
                  }
                >
                  {ttsMode === "briefing" ? ui.ttsBriefingTag : ui.ttsFallbackTag}
                </span>
                <span className="reader-tts-title reader-tts-collapsible">
                  {items[ttsChapterIdx]?.copy.title ?? bookTitle}
                </span>
                {ttsQueueTexts.length > 1 ? (
                  <span className="reader-tts-progress">
                    {ttsLineIdx + 1}/{ttsQueueTexts.length}
                  </span>
                ) : null}
                {ttsQueueTexts.length > 0 ? (
                  <button
                    type="button"
                    className={
                      ttsScriptOpen
                        ? "reader-tts-btn is-active reader-tts-collapsible"
                        : "reader-tts-btn reader-tts-collapsible"
                    }
                    onClick={() => setTtsScriptOpen((prev) => !prev)}
                    aria-expanded={ttsScriptOpen}
                  >
                    {ui.ttsTranscript}
                  </button>
                ) : null}
                <button
                  type="button"
                  className="reader-tts-btn reader-tts-collapsible"
                  onClick={handleCycleTtsRate}
                  title={ui.ttsSpeed}
                >
                  {ttsRate}x
                </button>
                <button
                  type="button"
                  className="reader-tts-btn reader-tts-collapsible"
                  onClick={stopTts}
                  aria-label={ui.ttsStop}
                  title={ui.ttsStop}
                >
                  ✕
                </button>
              </div>
            </>
          ) : (
            <button
              type="button"
              className="reader-tts-fab"
              onClick={handleToggleTts}
              aria-label={ui.ttsListenBook}
              title={ui.ttsListenBook}
            >
              <HeadphonesIcon strokeWidth={1.65} />
              <span className="reader-tts-fab-label">
                {hasAudioBriefing ? ui.ttsBriefingTag : ui.ttsListenBook}
              </span>
            </button>
          )}
        </div>
      ) : null}

      {shareToast ? (
        <div className="reader-share-toast" role="status" aria-live="polite">
          {shareToast}
        </div>
      ) : null}

      {bmDraft ? (
        <BookmarkEditorModal
          locale={locale}
          draft={bmDraft}
          onClose={() => setBmDraft(null)}
        />
      ) : null}

      {quoteCard ? (
        <QuoteShareCardModal
          locale={locale}
          payload={quoteCard}
          onClose={() => setQuoteCard(null)}
        />
      ) : null}

      {exportModalOpen && exportPayload ? (
        <ChapterExportModal
          locale={locale}
          payload={exportPayload}
          getFirstChapterElement={getFirstChapterElement}
          ensureFirstChapterMounted={ensureFirstChapterMounted}
          onClose={() => setExportModalOpen(false)}
        />
      ) : null}

      {!inOverview && items.length > 1 ? (
        <aside
          className={
            outlineCollapsed
              ? "reader-floating-toc is-collapsed"
              : "reader-floating-toc"
          }
          aria-label={ui.outlineTitle}
        >
          {outlineCollapsed ? (
            <button
              type="button"
              className="reader-outline-expand"
              onClick={toggleOutlineCollapsed}
              title={ui.outlineShow}
              aria-label={ui.outlineShow}
            >
              <svg viewBox="0 0 20 20" width="15" height="15" aria-hidden="true">
                <path
                  d="M4 5.5h12M4 10h9M4 14.5h12"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                />
              </svg>
              <span>{ui.outlineTitle}</span>
            </button>
          ) : (
            <div className="reader-outline-panel">
              <div className="reader-outline-head">
                <div className="reader-outline-meta">
                  <span className="reader-outline-title">{ui.outlineTitle}</span>
                  <span className="reader-outline-eta">
                    {ui.remainingMinutes(
                      Math.max(1, (items.length - Math.max(0, activeIndex) - 1) * 2 + 1),
                    )}
                  </span>
                </div>
                <button
                  type="button"
                  className="reader-outline-toggle"
                  onClick={toggleOutlineCollapsed}
                  title={ui.outlineHide}
                  aria-label={ui.outlineHide}
                >
                  ×
                </button>
              </div>
              {hasOverview ? (
                <button
                  type="button"
                  className="reader-outline-overview"
                  onClick={scrollToOverview}
                >
                  ↑ {ui.bookOverview}
                </button>
              ) : null}
              <ol className="reader-outline-list">
                {items.map((entry, idx) => {
                  const isActive = idx === activeIndex;
                  const isRead = idx < activeIndex;
                  return (
                    <li key={entry.chapter.id}>
                      <a
                        href={`/${locale}/${bookId}/${entry.chapter.id}`}
                        className={[
                          "reader-outline-item",
                          isActive ? "is-active" : "",
                          isRead ? "is-read" : "",
                        ]
                          .filter(Boolean)
                          .join(" ")}
                        aria-current={isActive ? "true" : undefined}
                        onClick={(event) => {
                          if (isModifiedClick(event)) return;
                          event.preventDefault();
                          jumpToChapter(idx);
                        }}
                      >
                        <span className="reader-outline-num">
                          {isRead ? "✓" : String(idx + 1).padStart(2, "0")}
                        </span>
                        <span className="reader-outline-text">{entry.copy.title}</span>
                      </a>
                    </li>
                  );
                })}
              </ol>
              <div className="reader-outline-foot">
                <button
                  type="button"
                  className={
                    expandAllDeepDives
                      ? "reader-density-pill is-active"
                      : "reader-density-pill"
                  }
                  aria-pressed={expandAllDeepDives}
                  onClick={toggleDeepDiveDensity}
                  title={ui.densityLabel}
                >
                  {expandAllDeepDives ? ui.densityExpanded : ui.densityStandard}
                </button>
                <button
                  type="button"
                  className="reader-outline-shortcuts"
                  onClick={() => setShortcutsOpen(true)}
                >
                  <kbd>?</kbd>
                  <span>{ui.shortcutsBtn}</span>
                </button>
              </div>
            </div>
          )}
        </aside>
      ) : null}

      {!inOverview && items.length > 0 ? (
        <nav
          ref={mobileDockRef}
          className={
            mobileChromeHidden ? "reader-mobile-dock is-hidden" : "reader-mobile-dock"
          }
          aria-label={ui.tocLabel}
        >
          <button
            type="button"
            className="reader-dock-btn"
            disabled={activeIndex <= 0 && !hasOverview}
            onClick={() => {
              if (activeIndex > 0) {
                jumpToChapter(activeIndex - 1);
              } else if (activeIndex === 0 && hasOverview) {
                scrollToOverview();
              }
            }}
          >
            <span className="reader-dock-icon" aria-hidden="true">←</span>
            <span>{ui.mobileMenuPrev}</span>
          </button>

          <button
            type="button"
            className={tocOpen ? "reader-dock-btn is-active" : "reader-dock-btn"}
            onClick={() => {
              setMobileChromeHidden(false);
              setBmPopoverOpen(false);
              setMoreMenuOpen(false);
              setTocOpen((prev) => !prev);
            }}
          >
            <span className="reader-dock-num">
              {Math.max(1, activeIndex + 1)}/{items.length}
            </span>
            <span>{ui.mobileMenuToc}</span>
          </button>

          <button
            type="button"
            className={
              ttsStatus !== "idle" ? "reader-dock-btn is-active" : "reader-dock-btn"
            }
            onClick={handleToggleTts}
          >
            <span className="reader-dock-icon-wrap">
              <HeadphonesIcon />
            </span>
            <span>{ui.mobileMenuListen}</span>
          </button>

          <button
            type="button"
            className={bmPopoverOpen ? "reader-dock-btn is-active" : "reader-dock-btn"}
            onClick={() => {
              setMobileChromeHidden(false);
              setTocOpen(false);
              setMoreMenuOpen(false);
              setBmPopoverOpen((prev) => !prev);
            }}
          >
            <span className="reader-dock-icon-wrap">
              <BookmarkIcon filled={bookBookmarks.length > 0} />
              {bookBookmarks.length > 0 ? (
                <span className="reader-dock-badge">{bookBookmarks.length}</span>
              ) : null}
            </span>
            <span>{ui.mobileMenuBookmark}</span>
          </button>

          <button
            type="button"
            className="reader-dock-btn"
            disabled={activeIndex >= items.length - 1}
            onClick={() => {
              if (activeIndex < items.length - 1) {
                jumpToChapter(activeIndex + 1);
              }
            }}
          >
            <span className="reader-dock-icon" aria-hidden="true">→</span>
            <span>{ui.mobileMenuNext}</span>
          </button>
        </nav>
      ) : null}

      {shortcutsOpen ? (
        <div
          className="reader-shortcuts-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={ui.shortcutsTitle}
          onClick={() => setShortcutsOpen(false)}
        >
          <div className="reader-shortcuts-modal" onClick={(e) => e.stopPropagation()}>
            <div className="reader-shortcuts-head">
              <h3>{ui.shortcutsTitle}</h3>
              <button
                type="button"
                className="reader-shortcuts-close"
                aria-label={ui.zoomClose}
                onClick={() => setShortcutsOpen(false)}
              >
                ×
              </button>
            </div>
            <dl className="reader-shortcuts-list">
              <div className="reader-shortcut-row">
                <dt>
                  <kbd>←</kbd> <kbd>→</kbd>
                </dt>
                <dd>{ui.shortcutPrevNext}</dd>
              </div>
              <div className="reader-shortcut-row">
                <dt>
                  <kbd>T</kbd>
                </dt>
                <dd>{ui.shortcutToc}</dd>
              </div>
              <div className="reader-shortcut-row">
                <dt>
                  <kbd>B</kbd>
                </dt>
                <dd>{ui.shortcutBookmark}</dd>
              </div>
              <div className="reader-shortcut-row">
                <dt>
                  <kbd>⌘K</kbd> / <kbd>/</kbd>
                </dt>
                <dd>{ui.shortcutSearch}</dd>
              </div>
              <div className="reader-shortcut-row">
                <dt>
                  <kbd>F</kbd>
                </dt>
                <dd>{ui.shortcutFocus}</dd>
              </div>
              <div className="reader-shortcut-row">
                <dt>
                  <kbd>?</kbd>
                </dt>
                <dd>{ui.shortcutHelp}</dd>
              </div>
              <div className="reader-shortcut-row">
                <dt>
                  <kbd>Esc</kbd>
                </dt>
                <dd>{ui.shortcutEsc}</dd>
              </div>
            </dl>
          </div>
        </div>
      ) : null}

      {focusMode ? (
        <>
          <div className="reader-focus-bar" aria-hidden="true">
            <div
              className="reader-focus-bar-fill"
              style={{ width: `${Math.round(initialRatio * 100)}%` }}
            />
          </div>
          <button
            type="button"
            className="reader-focus-exit"
            onClick={() => setFocusMode(false)}
          >
            {ui.focusExit}
          </button>
        </>
      ) : null}
    </main>
  );
}
