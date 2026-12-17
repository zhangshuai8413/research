"use client";

import { useEffect, useRef, useState } from "react";
import { BookFavoriteButton } from "@/components/BookActionBar";
import { recordBookVisit } from "@/lib/book-interactions";
import { getBookProgress } from "@/lib/reading-progress";
import type { Locale } from "@/lib/types";
import { copyOf } from "@/lib/ui";

export function BookStickyBar({
  locale,
  bookId,
  bookTitle,
  metaText,
  firstChapterId,
  releasedChapterIds,
}: {
  locale: Locale;
  bookId: string;
  bookTitle: string;
  metaText: string;
  firstChapterId?: string;
  releasedChapterIds: string[];
}) {
  const ui = copyOf(locale);
  const sentinelRef = useRef<HTMLDivElement | null>(null);
  const [isStuck, setIsStuck] = useState(false);
  const [resume, setResume] = useState<{ chapterId: string; chapterIndex: number } | null>(null);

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
    void recordBookVisit({
      bookId,
      totalChapters: releasedChapterIds.length,
    });
  }, [bookId, releasedChapterIds.length]);

  useEffect(() => {
    const saved = getBookProgress(bookId);
    if (!saved || saved.chapterIndex <= 0) return;
    const validIndex = releasedChapterIds.indexOf(saved.chapterId);
    if (validIndex > 0) {
      setResume({ chapterId: saved.chapterId, chapterIndex: validIndex });
    }
  }, [bookId, releasedChapterIds]);

  const targetChapterId = resume?.chapterId ?? firstChapterId;
  const ctaLabel = resume ? ui.continueReading(resume.chapterIndex + 1) : ui.startReading;

  return (
    <>
      <div ref={sentinelRef} className="hall-sticky-sentinel" aria-hidden="true" />
      <div
        className={
          isStuck ? "reader-nav-sticky is-book-page is-stuck" : "reader-nav-sticky is-book-page"
        }
      >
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

          <div className="reader-nav-right">
            {isStuck ? (
              <span className="reader-book-title is-static" title={bookTitle}>
                {bookTitle}
              </span>
            ) : (
              <span className="book-nav-meta">{metaText}</span>
            )}
            <BookFavoriteButton bookId={bookId} locale={locale} variant="nav" />
            {targetChapterId ? (
              <a className="reader-start-pill" href={`/${locale}/${bookId}/${targetChapterId}`}>
                {ctaLabel} →
              </a>
            ) : null}
          </div>
        </div>
      </div>
    </>
  );
}
