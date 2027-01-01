"use client";

import { useEffect, useRef, useState } from "react";
import {
  deleteParagraphBookmark,
  saveParagraphBookmark,
  type ParagraphBookmark,
} from "@/lib/book-interactions";
import type { Locale } from "@/lib/types";
import { copyOf } from "@/lib/ui";

const CANDIDATE_SELECTOR = [
  "p",
  "blockquote",
  ".thesis > li",
  ".timeline-body",
  ".scenario-card",
  ".horizon-card",
  ".feishu-callout",
  ".compare-item",
].join(", ");

const EXCLUDE_CLOSEST_SELECTOR = [
  ".chapter-foot",
  ".chapter-eyebrow",
  ".chapter-stream-divider",
  ".glossary-tip",
  ".glossary-popover",
  "[popover]",
  ".question-box",
  ".chapter-footnotes",
  "button",
  "dialog",
].join(", ");

const NON_PROSE_SELECTOR = [
  ".bm-inline-chip",
  "[popover]",
  ".glossary-popover",
  ".glossary-pop",
  "dialog",
  "[hidden]",
  ".sr-only",
].join(", ");

export function extractCleanParagraphText(el: HTMLElement): string {
  const clone = el.cloneNode(true) as HTMLElement;
  clone.querySelectorAll(NON_PROSE_SELECTOR).forEach((node) => node.remove());
  return (clone.textContent ?? "").replace(/\s+/g, " ").trim();
}

export function getBookmarkableParagraphs(articleEl: HTMLElement): HTMLElement[] {
  const raw = Array.from(articleEl.querySelectorAll<HTMLElement>(CANDIDATE_SELECTOR));
  const filtered: HTMLElement[] = [];

  for (const el of raw) {
    if (el.closest(EXCLUDE_CLOSEST_SELECTOR)) continue;
    const text = extractCleanParagraphText(el);
    if (text.length < 6) continue;
    // If this element contains another matched <p> child, prefer the inner <p> blocks
    const hasInnerParagraph =
      el.tagName !== "P" &&
      Array.from(el.querySelectorAll<HTMLElement>("p")).some(
        (child) =>
          !child.closest(EXCLUDE_CLOSEST_SELECTOR) &&
          extractCleanParagraphText(child).length >= 6,
      );
    if (hasInnerParagraph) continue;
    filtered.push(el);
  }

  return filtered;
}

export function findBookmarkTargetElement(
  articleEl: HTMLElement,
  bookmark: Pick<ParagraphBookmark, "paragraphIndex" | "excerpt">,
): HTMLElement {
  const paragraphs = getBookmarkableParagraphs(articleEl);
  if (paragraphs.length === 0) return articleEl;

  const snippet = bookmark.excerpt.replace(/\s+/g, " ").trim().slice(0, 24);
  const direct = paragraphs[bookmark.paragraphIndex];
  if (direct) {
    if (!snippet) return direct;
    const directText = extractCleanParagraphText(direct);
    if (directText.includes(snippet)) return direct;
  }

  if (snippet.length >= 6) {
    const matched = paragraphs.find((el) =>
      extractCleanParagraphText(el).includes(snippet),
    );
    if (matched) return matched;
  }

  return direct ?? paragraphs[0] ?? articleEl;
}

export type BookmarkDraft = {
  id?: string;
  bookId: string;
  chapterId: string;
  chapterTitle: string;
  paragraphIndex: number;
  excerpt: string;
  note: string;
};

export function BookmarkIcon({ filled = false }: { filled?: boolean }) {
  return (
    <svg className="bm-icon" viewBox="0 0 20 20" aria-hidden="true">
      <path
        d="M5.25 3.25h9.5a1 1 0 0 1 1 1v12.5L10 13.4l-5.75 3.35V4.25a1 1 0 0 1 1-1Z"
        fill={filled ? "currentColor" : "none"}
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function BookmarkEditorModal({
  locale,
  draft,
  onClose,
  onSaved,
}: {
  locale: Locale;
  draft: BookmarkDraft;
  onClose: () => void;
  onSaved?: (saved: ParagraphBookmark) => void;
}) {
  const ui = copyOf(locale);
  const [note, setNote] = useState(draft.note);
  const [saving, setSaving] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);

  useEffect(() => {
    textareaRef.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [onClose]);

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (saving) return;
    setSaving(true);
    try {
      const saved = await saveParagraphBookmark({
        id: draft.id,
        bookId: draft.bookId,
        chapterId: draft.chapterId,
        chapterTitle: draft.chapterTitle,
        paragraphIndex: draft.paragraphIndex,
        excerpt: draft.excerpt,
        note,
      });
      onSaved?.(saved);
      onClose();
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete() {
    if (!draft.id || saving) return;
    setSaving(true);
    try {
      await deleteParagraphBookmark(draft.id);
      onClose();
    } finally {
      setSaving(false);
    }
  }

  return (
    <div
      className="bm-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={draft.id ? ui.bookmarkModalEditTitle : ui.bookmarkModalTitle}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <form className="bm-modal" onSubmit={handleSubmit}>
        <div className="bm-modal-head">
          <div className="bm-modal-title-wrap">
            <BookmarkIcon filled />
            <h3>{draft.id ? ui.bookmarkModalEditTitle : ui.bookmarkModalTitle}</h3>
          </div>
          <button
            type="button"
            className="bm-modal-close"
            onClick={onClose}
            aria-label={ui.bookmarkCancel}
          >
            ×
          </button>
        </div>

        {draft.chapterTitle ? (
          <div className="bm-modal-chapter">{draft.chapterTitle}</div>
        ) : null}

        <blockquote className="bm-modal-excerpt">“{draft.excerpt}”</blockquote>

        <textarea
          ref={textareaRef}
          className="bm-modal-textarea"
          rows={4}
          maxLength={1500}
          value={note}
          onChange={(event) => setNote(event.target.value)}
          placeholder={ui.bookmarkNotePlaceholder}
          onKeyDown={(event) => {
            if ((event.metaKey || event.ctrlKey) && event.key === "Enter") {
              event.preventDefault();
              void handleSubmit(event);
            }
          }}
        />

        <div className="bm-modal-foot">
          {draft.id ? (
            <button
              type="button"
              className="bm-modal-delete"
              disabled={saving}
              onClick={() => void handleDelete()}
            >
              {ui.bookmarkDelete}
            </button>
          ) : (
            <span />
          )}
          <div className="bm-modal-actions">
            <button type="button" className="bm-btn-secondary" onClick={onClose}>
              {ui.bookmarkCancel}
            </button>
            <button type="submit" className="bm-btn-primary" disabled={saving}>
              {ui.bookmarkSave}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}

export function ReaderBookmarkPopover({
  locale,
  bookId,
  bookTitles,
  bookmarks,
  onJump,
  onEdit,
  onStartPick,
  onClose,
}: {
  locale: Locale;
  bookId: string;
  bookTitles?: Record<string, string>;
  bookmarks: ParagraphBookmark[];
  onJump: (bookmark: ParagraphBookmark) => void;
  onEdit: (bookmark: ParagraphBookmark) => void;
  onStartPick: () => void;
  onClose: () => void;
}) {
  const ui = copyOf(locale);
  const [scope, setScope] = useState<"book" | "all">("book");

  const thisBookBookmarks = bookmarks.filter((item) => item.bookId === bookId);
  const displayed = scope === "book" ? thisBookBookmarks : bookmarks;

  return (
    <div className="reader-bm-popover" role="dialog" aria-label={ui.bookmarkLabel}>
      <div className="reader-bm-head">
        <div className="reader-bm-tabs" role="tablist">
          <button
            type="button"
            role="tab"
            aria-selected={scope === "book"}
            className={scope === "book" ? "reader-bm-tab is-active" : "reader-bm-tab"}
            onClick={() => setScope("book")}
          >
            {ui.bookmarkTabThisBook}
            <span className="reader-bm-count">{thisBookBookmarks.length}</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={scope === "all"}
            className={scope === "all" ? "reader-bm-tab is-active" : "reader-bm-tab"}
            onClick={() => setScope("all")}
          >
            {ui.bookmarkTabAllBooks}
            <span className="reader-bm-count">{bookmarks.length}</span>
          </button>
        </div>

        <button
          type="button"
          className="reader-bm-add-btn"
          onClick={() => {
            onClose();
            onStartPick();
          }}
        >
          + {ui.bookmarkAddMode}
        </button>
      </div>

      {displayed.length === 0 ? (
        <div className="reader-bm-empty">
          <p>{ui.bookmarksEmpty}</p>
        </div>
      ) : (
        <ul className="reader-bm-list">
          {displayed.map((bm) => (
            <li key={bm.id} className="reader-bm-item">
              <button
                type="button"
                className="reader-bm-item-main"
                onClick={() => {
                  onClose();
                  onJump(bm);
                }}
              >
                <div className="reader-bm-item-meta">
                  <span className="reader-bm-chapter">
                    {scope === "all" && bm.bookId !== bookId
                      ? `${bookTitles?.[bm.bookId] ?? bm.bookId} · ${bm.chapterTitle || bm.chapterId}`
                      : bm.chapterTitle || bm.chapterId}
                  </span>
                  <span className="reader-bm-jump">{ui.bookmarkJump} →</span>
                </div>
                <p className="reader-bm-excerpt">“{bm.excerpt}”</p>
                {bm.note ? (
                  <p className="reader-bm-note">{bm.note}</p>
                ) : (
                  <p className="reader-bm-note is-empty">{ui.bookmarkNoNote}</p>
                )}
              </button>
              <div className="reader-bm-item-actions">
                <button
                  type="button"
                  className="reader-bm-mini-btn"
                  onClick={() => {
                    onClose();
                    onEdit(bm);
                  }}
                >
                  {ui.bookmarkEdit}
                </button>
                <button
                  type="button"
                  className="reader-bm-mini-btn is-danger"
                  onClick={() => void deleteParagraphBookmark(bm.id)}
                >
                  {ui.bookmarkDelete}
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
