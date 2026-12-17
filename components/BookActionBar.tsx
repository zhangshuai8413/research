"use client";

import {
  setBookReactionChoice,
  toggleBookFavorite,
  useBookInteractions,
} from "@/lib/book-interactions";
import type { Locale } from "@/lib/types";
import { copyOf } from "@/lib/ui";

export function BookmarkIcon({ filled }: { filled: boolean }) {
  return (
    <svg className="book-action-icon" viewBox="0 0 20 20" aria-hidden="true">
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

export function ThumbUpIcon({ filled }: { filled: boolean }) {
  return (
    <svg className="book-action-icon" viewBox="0 0 20 20" aria-hidden="true">
      <path
        d="M6.2 9.2V16H3.6a.9.9 0 0 1-.9-.9V10.1a.9.9 0 0 1 .9-.9h2.6Zm0 0 2.55-5.15A1.55 1.55 0 0 1 11.7 4.8l-.55 3.2h4.25a1.65 1.65 0 0 1 1.6 2.02l-1.08 4.6A1.8 1.8 0 0 1 14.17 16H6.2"
        fill={filled ? "currentColor" : "none"}
        stroke="currentColor"
        strokeWidth="1.55"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ThumbDownIcon({ filled }: { filled: boolean }) {
  return (
    <svg className="book-action-icon" viewBox="0 0 20 20" aria-hidden="true">
      <path
        d="M13.8 10.8V4h2.6a.9.9 0 0 1 .9.9v5a.9.9 0 0 1-.9.9h-2.6Zm0 0-2.55 5.15a1.55 1.55 0 0 1-2.95-.75l.55-3.2H4.6A1.65 1.65 0 0 1 3 9.98l1.08-4.6A1.8 1.8 0 0 1 5.83 4h7.97"
        fill={filled ? "currentColor" : "none"}
        stroke="currentColor"
        strokeWidth="1.55"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function BookFavoriteButton({
  bookId,
  locale,
  variant = "nav",
}: {
  bookId: string;
  locale: Locale;
  variant?: "nav" | "card";
}) {
  const ui = copyOf(locale);
  const { favoriteSet } = useBookInteractions();
  const isFavorited = favoriteSet.has(bookId);
  const label = isFavorited ? ui.favoriteSaved : ui.favoriteAdd;

  return (
    <button
      type="button"
      aria-pressed={isFavorited}
      aria-label={label}
      title={label}
      className={[
        variant === "card" ? "card-fav-btn" : "reader-fav-btn",
        isFavorited ? "is-active" : "",
      ]
        .filter(Boolean)
        .join(" ")}
      onClick={(event) => {
        event.preventDefault();
        event.stopPropagation();
        void toggleBookFavorite(bookId);
      }}
    >
      <BookmarkIcon filled={isFavorited} />
      {variant === "nav" ? <span className="reader-fav-label">{label}</span> : null}
    </button>
  );
}

export function BookActionBar({
  bookId,
  locale,
  showPrompt = false,
  compact = false,
}: {
  bookId: string;
  locale: Locale;
  showPrompt?: boolean;
  compact?: boolean;
}) {
  const ui = copyOf(locale);
  const { favoriteSet, reactions, counts } = useBookInteractions();

  const isFavorited = favoriteSet.has(bookId);
  const reaction = reactions[bookId] ?? null;
  const bookCounts = counts[bookId] ?? { likes: 0, dislikes: 0 };

  return (
    <div
      className={[
        "book-interaction-bar",
        compact ? "is-compact" : "",
        showPrompt ? "has-prompt" : "",
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {showPrompt ? <span className="book-interaction-prompt">{ui.reactionPrompt}</span> : null}
      <div className="book-interaction-group" role="group" aria-label={ui.reactionPrompt}>
        <button
          type="button"
          aria-pressed={isFavorited}
          className={isFavorited ? "book-action-btn is-fav is-active" : "book-action-btn is-fav"}
          onClick={() => void toggleBookFavorite(bookId)}
        >
          <BookmarkIcon filled={isFavorited} />
          <span>{isFavorited ? ui.favoriteSaved : ui.favoriteAdd}</span>
        </button>

        <button
          type="button"
          aria-pressed={reaction === "like"}
          className={
            reaction === "like" ? "book-action-btn is-like is-active" : "book-action-btn is-like"
          }
          onClick={() => void setBookReactionChoice(bookId, "like")}
        >
          <ThumbUpIcon filled={reaction === "like"} />
          <span>{ui.likeLabel}</span>
          {bookCounts.likes > 0 ? (
            <span className="book-action-count">{bookCounts.likes}</span>
          ) : null}
        </button>

        <button
          type="button"
          aria-pressed={reaction === "dislike"}
          className={
            reaction === "dislike"
              ? "book-action-btn is-dislike is-active"
              : "book-action-btn is-dislike"
          }
          onClick={() => void setBookReactionChoice(bookId, "dislike")}
        >
          <ThumbDownIcon filled={reaction === "dislike"} />
          <span>{ui.dislikeLabel}</span>
          {bookCounts.dislikes > 0 ? (
            <span className="book-action-count">{bookCounts.dislikes}</span>
          ) : null}
        </button>
      </div>
    </div>
  );
}
