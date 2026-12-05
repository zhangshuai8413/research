"use client";

import { useEffect, useState } from "react";
import { getLatestReadingProgress, type LatestReadingProgress } from "@/lib/reading-progress";
import type { Locale } from "@/lib/types";

export type ResumeBookRef = {
  id: string;
  title: string;
};

export function ContinueReadingBar({
  locale,
  books,
  labels,
}: {
  locale: Locale;
  books: ResumeBookRef[];
  labels: {
    kicker: string;
    cta: string;
    dismiss: string;
  };
}) {
  const [latest, setLatest] = useState<LatestReadingProgress | null>(null);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const validIds = new Set(books.map((b) => b.id));
    setLatest(getLatestReadingProgress(validIds));
  }, [books]);

  if (!latest || dismissed) return null;

  const book = books.find((b) => b.id === latest.bookId);
  if (!book) return null;

  const href = `/${locale}/${book.id}/${latest.chapterId}`;
  const progressText =
    locale === "zh"
      ? `第 ${latest.chapterIndex} / ${latest.totalChapters} 章`
      : `Ch. ${latest.chapterIndex} of ${latest.totalChapters}`;

  return (
    <div className="hall-resume" role="region" aria-label={labels.kicker}>
      <a className="hall-resume-link" href={href}>
        <span className="hall-resume-kicker">{labels.kicker}</span>
        <span className="hall-resume-title">{book.title}</span>
        <span className="hall-resume-meta">{progressText}</span>
        <span className="hall-resume-cta">{labels.cta} →</span>
      </a>
      <button
        type="button"
        className="hall-resume-dismiss"
        onClick={() => setDismissed(true)}
        aria-label={labels.dismiss}
      >
        ×
      </button>
    </div>
  );
}
