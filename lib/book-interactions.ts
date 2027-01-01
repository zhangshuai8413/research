"use client";

import { useEffect, useSyncExternalStore } from "react";
import type {
  BookFavoriteEntry,
  BookHistoryEntry,
  BookReaction,
  BookReactionCounts,
  LibrarySnapshot,
  ParagraphBookmark,
} from "@/lib/library-store";

export type {
  BookFavoriteEntry,
  BookHistoryEntry,
  BookReaction,
  BookReactionCounts,
  LibrarySnapshot,
  ParagraphBookmark,
};

export type BookInteractionsState = LibrarySnapshot & {
  hydrated: boolean;
  favoriteSet: ReadonlySet<string>;
};

const STORAGE_KEY = "clear_ledger_book_interactions_v1";
const VISIT_INCREMENT_GAP_MS = 5 * 60 * 1000;

const EMPTY_STATE: BookInteractionsState = {
  hydrated: false,
  favorites: [],
  favoriteSet: new Set<string>(),
  history: [],
  reactions: {},
  counts: {},
  bookmarks: [],
};

let currentState: BookInteractionsState = EMPTY_STATE;
let localLoaded = false;
let remoteFetchPromise: Promise<void> | null = null;
let syncGeneration = 0;
let deferredIdleId: number | null = null;
let deferredTimerId: number | null = null;
let initialSyncDone = false;
let storageListenerAttached = false;
const listeners = new Set<() => void>();

function cancelDeferredRemoteFetch() {
  if (typeof window === "undefined") return;
  const w = window as Window & {
    cancelIdleCallback?: (id: number) => void;
  };
  if (deferredIdleId !== null && typeof w.cancelIdleCallback === "function") {
    w.cancelIdleCallback(deferredIdleId);
  }
  if (deferredTimerId !== null) {
    window.clearTimeout(deferredTimerId);
  }
  deferredIdleId = null;
  deferredTimerId = null;
}

// Track mutations made while the initial GET /api/library is still in-flight
const inFlightMutatedFavs = new Set<string>();
const inFlightMutatedReactions = new Set<string>();
const inFlightMutatedHistory = new Set<string>();
const inFlightMutatedBookmarks = new Set<string>();
let inFlightHistoryCleared = false;

// Per-book sequence counters to prevent stale out-of-order responses from overwriting newer clicks
const favoriteSeqByBook = new Map<string, number>();
const reactionSeqByBook = new Map<string, number>();
const bookmarkSeqById = new Map<string, number>();

function nextSeq(map: Map<string, number>, bookId: string): number {
  const next = (map.get(bookId) ?? 0) + 1;
  map.set(bookId, next);
  return next;
}

function emit() {
  for (const listener of listeners) {
    listener();
  }
}

function buildState(snapshot: LibrarySnapshot, hydrated: boolean): BookInteractionsState {
  return {
    hydrated,
    favorites: snapshot.favorites,
    favoriteSet: new Set(snapshot.favorites.map((item) => item.bookId)),
    history: snapshot.history,
    reactions: snapshot.reactions,
    counts: snapshot.counts,
    bookmarks: snapshot.bookmarks ?? [],
  };
}

function readLocalSnapshot(): LibrarySnapshot {
  if (typeof window === "undefined") {
    return { favorites: [], history: [], reactions: {}, counts: {}, bookmarks: [] };
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { favorites: [], history: [], reactions: {}, counts: {}, bookmarks: [] };
    const parsed = JSON.parse(raw) as Partial<LibrarySnapshot>;
    const favorites = Array.isArray(parsed.favorites)
      ? parsed.favorites
          .filter((item): item is BookFavoriteEntry => Boolean(item && typeof item.bookId === "string"))
          .sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0))
      : [];
    const history = Array.isArray(parsed.history)
      ? parsed.history
          .filter((item): item is BookHistoryEntry => Boolean(item && typeof item.bookId === "string"))
          .sort((a, b) => (b.lastViewedAt || 0) - (a.lastViewedAt || 0))
      : [];
    const reactions: Record<string, BookReaction> = {};
    if (parsed.reactions && typeof parsed.reactions === "object") {
      for (const [bookId, val] of Object.entries(parsed.reactions)) {
        if (val === "like" || val === "dislike") reactions[bookId] = val;
      }
    }
    const counts: Record<string, BookReactionCounts> = {};
    if (parsed.counts && typeof parsed.counts === "object") {
      for (const [bookId, val] of Object.entries(parsed.counts)) {
        if (val && typeof val === "object") {
          counts[bookId] = {
            likes: Math.max(0, Number(val.likes) || 0),
            dislikes: Math.max(0, Number(val.dislikes) || 0),
          };
        }
      }
    }
    const bookmarks = Array.isArray(parsed.bookmarks)
      ? parsed.bookmarks
          .filter(
            (item): item is ParagraphBookmark =>
              Boolean(item && typeof item.id === "string" && typeof item.bookId === "string"),
          )
          .sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0))
      : [];
    return { favorites, history, reactions, counts, bookmarks };
  } catch {
    return { favorites: [], history: [], reactions: {}, counts: {}, bookmarks: [] };
  }
}

function persistLocal(state: BookInteractionsState) {
  if (typeof window === "undefined") return;
  try {
    const payload: LibrarySnapshot = {
      favorites: state.favorites,
      history: state.history,
      reactions: state.reactions,
      counts: state.counts,
      bookmarks: state.bookmarks,
    };
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
  } catch {
    // ignore storage quota / private mode errors
  }
}

function setState(next: BookInteractionsState, persist = true) {
  currentState = next;
  if (persist) persistLocal(next);
  emit();
}

/**
 * Apply the authoritative remote snapshot while preserving any optimistic
 * mutations the user performed before the initial GET /api/library returned.
 */
function reconcileRemoteSnapshot(
  current: LibrarySnapshot,
  remote: LibrarySnapshot,
): LibrarySnapshot {
  // Favorites: remote is authoritative except for books mutated in-flight
  const currentFavMap = new Map(current.favorites.map((item) => [item.bookId, item.createdAt]));
  const favMap = new Map<string, number>();
  for (const item of remote.favorites) {
    if (!inFlightMutatedFavs.has(item.bookId)) {
      favMap.set(item.bookId, item.createdAt);
    }
  }
  for (const bookId of inFlightMutatedFavs) {
    const localCreatedAt = currentFavMap.get(bookId);
    if (localCreatedAt !== undefined) {
      favMap.set(bookId, localCreatedAt);
    }
  }
  const favorites: BookFavoriteEntry[] = Array.from(favMap.entries())
    .map(([bookId, createdAt]) => ({ bookId, createdAt }))
    .sort((a, b) => b.createdAt - a.createdAt);

  // History: remote is authoritative unless cleared or specific books mutated in-flight
  let history: BookHistoryEntry[];
  if (inFlightHistoryCleared) {
    history = current.history;
  } else {
    const currentHistMap = new Map(current.history.map((item) => [item.bookId, item]));
    const histMap = new Map<string, BookHistoryEntry>();
    for (const item of remote.history) {
      if (!inFlightMutatedHistory.has(item.bookId)) {
        histMap.set(item.bookId, item);
      }
    }
    for (const bookId of inFlightMutatedHistory) {
      const localEntry = currentHistMap.get(bookId);
      if (localEntry) {
        histMap.set(bookId, localEntry);
      }
    }
    history = Array.from(histMap.values())
      .sort((a, b) => b.lastViewedAt - a.lastViewedAt)
      .slice(0, 100);
  }

  // Reactions & counts: remote is authoritative except for books mutated in-flight
  const reactions: Record<string, BookReaction> = {};
  for (const [bookId, val] of Object.entries(remote.reactions)) {
    if (!inFlightMutatedReactions.has(bookId)) {
      reactions[bookId] = val;
    }
  }
  for (const bookId of inFlightMutatedReactions) {
    const localVal = current.reactions[bookId];
    if (localVal) reactions[bookId] = localVal;
  }

  const counts: Record<string, BookReactionCounts> = { ...remote.counts };
  for (const bookId of inFlightMutatedReactions) {
    if (current.counts[bookId]) {
      counts[bookId] = current.counts[bookId];
    }
  }

  const currentBmMap = new Map((current.bookmarks ?? []).map((item) => [item.id, item]));
  const bmMap = new Map<string, ParagraphBookmark>();
  for (const item of remote.bookmarks ?? []) {
    if (!inFlightMutatedBookmarks.has(item.id)) {
      bmMap.set(item.id, item);
    }
  }
  for (const id of inFlightMutatedBookmarks) {
    const localBm = currentBmMap.get(id);
    if (localBm) bmMap.set(id, localBm);
  }
  const bookmarks = Array.from(bmMap.values())
    .sort((a, b) => b.updatedAt - a.updatedAt)
    .slice(0, 200);

  return { favorites, history, reactions, counts, bookmarks };
}

function ensureInitialized() {
  if (typeof window === "undefined") return;

  if (!localLoaded) {
    localLoaded = true;
    const local = readLocalSnapshot();
    currentState = buildState(local, true);
    emit();
  }

  if (!storageListenerAttached) {
    storageListenerAttached = true;
    window.addEventListener("storage", (event) => {
      if (event.key !== STORAGE_KEY) return;
      const updated = readLocalSnapshot();
      setState(buildState(updated, true), false);
    });
  }

  if (!remoteFetchPromise) {
    const gen = ++syncGeneration;
    const startFetch = () =>
      fetch("/api/library", {
        credentials: "same-origin",
        cache: "no-store",
      })
        .then(async (res) => {
          if (gen !== syncGeneration || !res.ok) return;
          const remote = (await res.json()) as LibrarySnapshot;
          if (gen !== syncGeneration || !remote || !Array.isArray(remote.favorites)) return;
          const reconciled = reconcileRemoteSnapshot(currentState, remote);
          initialSyncDone = true;
          inFlightMutatedFavs.clear();
          inFlightMutatedReactions.clear();
          inFlightMutatedHistory.clear();
          inFlightHistoryCleared = false;
          setState(buildState(reconciled, true), true);
        })
        .catch(() => {
          // keep local state if offline / network error
        });

    remoteFetchPromise = new Promise<void>((resolve) => {
      const run = () => {
        deferredIdleId = null;
        deferredTimerId = null;
        if (gen !== syncGeneration) {
          resolve();
          return;
        }
        startFetch().finally(resolve);
      };
      const w = window as Window & {
        requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      };
      if (typeof w.requestIdleCallback === "function") {
        deferredIdleId = w.requestIdleCallback(run, { timeout: 1200 });
      } else {
        deferredTimerId = window.setTimeout(run, 300);
      }
    });
  }
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function getSnapshot(): BookInteractionsState {
  return currentState;
}

function getServerSnapshot(): BookInteractionsState {
  return EMPTY_STATE;
}

export function useBookInteractions(): BookInteractionsState {
  const state = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  useEffect(() => {
    ensureInitialized();
  }, []);
  return state;
}

/**
 * Re-fetch /api/library after auth state changes (e.g. sign-out or guest sign-in)
 * so the UI immediately reflects the new actor's favorites, history, and reactions.
 */
export async function refreshBookInteractions(): Promise<void> {
  if (typeof window === "undefined") return;
  cancelDeferredRemoteFetch();
  const gen = ++syncGeneration;
  inFlightMutatedFavs.clear();
  inFlightMutatedReactions.clear();
  inFlightMutatedHistory.clear();
  inFlightHistoryCleared = false;
  favoriteSeqByBook.clear();
  reactionSeqByBook.clear();
  initialSyncDone = false;

  const task = fetch("/api/library", {
    credentials: "same-origin",
    cache: "no-store",
  })
    .then(async (res) => {
      if (gen !== syncGeneration || !res.ok) return;
      const remote = (await res.json()) as LibrarySnapshot;
      if (gen !== syncGeneration || !remote || !Array.isArray(remote.favorites)) return;
      const reconciled = reconcileRemoteSnapshot(currentState, remote);
      initialSyncDone = true;
      inFlightMutatedFavs.clear();
      inFlightMutatedReactions.clear();
      inFlightMutatedHistory.clear();
      inFlightHistoryCleared = false;
      setState(buildState(reconciled, true), true);
    })
    .catch(() => {
      // keep current state on network error
    });

  remoteFetchPromise = task;
  await task;
}

export async function toggleBookFavorite(bookId: string): Promise<boolean> {
  ensureInitialized();
  if (!initialSyncDone) inFlightMutatedFavs.add(bookId);
  const seq = nextSeq(favoriteSeqByBook, bookId);
  const isCurrentlyFav = currentState.favoriteSet.has(bookId);
  const nextFavorited = !isCurrentlyFav;
  const now = Date.now();

  const nextFavorites = nextFavorited
    ? [{ bookId, createdAt: now }, ...currentState.favorites.filter((item) => item.bookId !== bookId)]
    : currentState.favorites.filter((item) => item.bookId !== bookId);

  setState(
    buildState(
      {
        favorites: nextFavorites,
        history: currentState.history,
        reactions: currentState.reactions,
        counts: currentState.counts,
        bookmarks: currentState.bookmarks,
      },
      true,
    ),
  );

  try {
    const res = await fetch("/api/library/favorite", {
      method: "POST",
      credentials: "same-origin",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ bookId, favorited: nextFavorited }),
    });
    if (res.ok) {
      const data = (await res.json()) as {
        bookId: string;
        favorited: boolean;
        createdAt: number | null;
      };
      // Ignore stale response if user clicked again while this request was in-flight
      if (favoriteSeqByBook.get(bookId) !== seq) {
        return currentState.favoriteSet.has(bookId);
      }
      const syncedFavorites = data.favorited
        ? [
            { bookId: data.bookId, createdAt: data.createdAt ?? now },
            ...currentState.favorites.filter((item) => item.bookId !== data.bookId),
          ]
        : currentState.favorites.filter((item) => item.bookId !== data.bookId);
      setState(
        buildState(
          {
            favorites: syncedFavorites,
            history: currentState.history,
            reactions: currentState.reactions,
            counts: currentState.counts,
            bookmarks: currentState.bookmarks,
          },
          true,
        ),
      );
      return data.favorited;
    }
  } catch {
    // keep optimistic local state
  }
  return nextFavorited;
}

export async function setBookReactionChoice(
  bookId: string,
  choice: BookReaction,
): Promise<BookReaction | null> {
  ensureInitialized();
  if (!initialSyncDone) inFlightMutatedReactions.add(bookId);
  const seq = nextSeq(reactionSeqByBook, bookId);
  const prevReaction = currentState.reactions[bookId] ?? null;
  const nextReaction: BookReaction | null = prevReaction === choice ? null : choice;

  const prevCounts = currentState.counts[bookId] ?? { likes: 0, dislikes: 0 };
  let likes = prevCounts.likes;
  let dislikes = prevCounts.dislikes;

  if (prevReaction === "like") likes = Math.max(0, likes - 1);
  if (prevReaction === "dislike") dislikes = Math.max(0, dislikes - 1);
  if (nextReaction === "like") likes += 1;
  if (nextReaction === "dislike") dislikes += 1;

  const nextReactions = { ...currentState.reactions };
  if (nextReaction === null) {
    delete nextReactions[bookId];
  } else {
    nextReactions[bookId] = nextReaction;
  }

  const nextCounts = {
    ...currentState.counts,
    [bookId]: { likes, dislikes },
  };

  setState(
    buildState(
      {
        favorites: currentState.favorites,
        history: currentState.history,
        reactions: nextReactions,
        counts: nextCounts,
        bookmarks: currentState.bookmarks,
      },
      true,
    ),
  );

  try {
    const res = await fetch("/api/library/reaction", {
      method: "POST",
      credentials: "same-origin",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ bookId, reaction: nextReaction }),
    });
    if (res.ok) {
      const data = (await res.json()) as {
        bookId: string;
        reaction: BookReaction | null;
        counts: BookReactionCounts;
      };
      // Ignore stale response if user clicked again while this request was in-flight
      if (reactionSeqByBook.get(bookId) !== seq) {
        return currentState.reactions[bookId] ?? null;
      }
      const syncedReactions = { ...currentState.reactions };
      if (data.reaction === null) {
        delete syncedReactions[data.bookId];
      } else {
        syncedReactions[data.bookId] = data.reaction;
      }
      setState(
        buildState(
          {
            favorites: currentState.favorites,
            history: currentState.history,
            reactions: syncedReactions,
            counts: {
              ...currentState.counts,
              [data.bookId]: data.counts,
            },
            bookmarks: currentState.bookmarks,
          },
          true,
        ),
      );
      return data.reaction;
    }
  } catch {
    // keep optimistic local state
  }
  return nextReaction;
}

export async function recordBookVisit(input: {
  bookId: string;
  chapterId?: string | null;
  chapterIndex?: number;
  totalChapters?: number;
}): Promise<void> {
  ensureInitialized();
  if (!initialSyncDone) inFlightMutatedHistory.add(input.bookId);
  const now = Date.now();
  const existing = currentState.history.find((item) => item.bookId === input.bookId);
  const shouldBump = !existing || now - existing.lastViewedAt > VISIT_INCREMENT_GAP_MS;

  const entry: BookHistoryEntry = {
    bookId: input.bookId,
    lastChapterId: input.chapterId ?? existing?.lastChapterId ?? null,
    chapterIndex:
      typeof input.chapterIndex === "number" && input.chapterId
        ? input.chapterIndex
        : existing?.chapterIndex ?? 0,
    totalChapters:
      typeof input.totalChapters === "number" && input.totalChapters > 0
        ? input.totalChapters
        : existing?.totalChapters ?? 0,
    visitCount: existing ? existing.visitCount + (shouldBump ? 1 : 0) : 1,
    lastViewedAt: now,
  };

  const nextHistory = [
    entry,
    ...currentState.history.filter((item) => item.bookId !== input.bookId),
  ].slice(0, 100);

  setState(
    buildState(
      {
        favorites: currentState.favorites,
        history: nextHistory,
        reactions: currentState.reactions,
        counts: currentState.counts,
        bookmarks: currentState.bookmarks,
      },
      true,
    ),
  );

  try {
    await fetch("/api/library/history", {
      method: "POST",
      credentials: "same-origin",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(input),
    });
  } catch {
    // keep local history
  }
}

export async function removeBookHistoryItem(bookId: string): Promise<void> {
  ensureInitialized();
  if (!initialSyncDone) inFlightMutatedHistory.add(bookId);
  const nextHistory = currentState.history.filter((item) => item.bookId !== bookId);
  setState(
    buildState(
      {
        favorites: currentState.favorites,
        history: nextHistory,
        reactions: currentState.reactions,
        counts: currentState.counts,
        bookmarks: currentState.bookmarks,
      },
      true,
    ),
  );

  try {
    await fetch(`/api/library/history?bookId=${encodeURIComponent(bookId)}`, {
      method: "DELETE",
      credentials: "same-origin",
    });
  } catch {
    // ignore network error
  }
}

export async function clearAllBookHistory(): Promise<void> {
  ensureInitialized();
  if (!initialSyncDone) {
    inFlightHistoryCleared = true;
    inFlightMutatedHistory.clear();
  }
  setState(
    buildState(
      {
        favorites: currentState.favorites,
        history: [],
        reactions: currentState.reactions,
        counts: currentState.counts,
        bookmarks: currentState.bookmarks,
      },
      true,
    ),
  );

  try {
    await fetch("/api/library/history", {
      method: "DELETE",
      credentials: "same-origin",
    });
  } catch {
    // ignore network error
  }
}

function generateLocalId(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return `bm_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
}

export async function saveParagraphBookmark(input: {
  id?: string;
  bookId: string;
  chapterId: string;
  chapterTitle: string;
  paragraphIndex: number;
  excerpt: string;
  note: string;
}): Promise<ParagraphBookmark> {
  ensureInitialized();
  const now = Date.now();
  const id = input.id?.trim() || generateLocalId();
  if (!initialSyncDone) inFlightMutatedBookmarks.add(id);
  const seq = nextSeq(bookmarkSeqById, id);
  const existing = currentState.bookmarks.find((item) => item.id === id);

  const optimistic: ParagraphBookmark = {
    id,
    bookId: input.bookId,
    chapterId: input.chapterId,
    chapterTitle: input.chapterTitle.trim().slice(0, 200),
    paragraphIndex: Math.max(0, Math.floor(input.paragraphIndex)),
    excerpt: input.excerpt.trim().slice(0, 500),
    note: input.note.trim().slice(0, 1500),
    createdAt: existing ? existing.createdAt : now,
    updatedAt: now,
  };

  const nextBookmarks = [
    optimistic,
    ...currentState.bookmarks.filter((item) => item.id !== id),
  ].slice(0, 200);

  setState(
    buildState(
      {
        favorites: currentState.favorites,
        history: currentState.history,
        reactions: currentState.reactions,
        counts: currentState.counts,
        bookmarks: nextBookmarks,
      },
      true,
    ),
  );

  try {
    const res = await fetch("/api/library/bookmarks", {
      method: "POST",
      credentials: "same-origin",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(optimistic),
    });
    if (res.ok) {
      if (bookmarkSeqById.get(id) !== seq) {
        return optimistic;
      }
      const data = (await res.json()) as { bookmark?: ParagraphBookmark };
      if (data.bookmark) {
        const synced = [
          data.bookmark,
          ...currentState.bookmarks.filter(
            (item) => item.id !== id && item.id !== data.bookmark!.id,
          ),
        ].slice(0, 200);
        setState(
          buildState(
            {
              favorites: currentState.favorites,
              history: currentState.history,
              reactions: currentState.reactions,
              counts: currentState.counts,
              bookmarks: synced,
            },
            true,
          ),
        );
        return data.bookmark;
      }
    }
  } catch {
    // keep optimistic local state
  }
  return optimistic;
}

export async function deleteParagraphBookmark(id: string): Promise<void> {
  ensureInitialized();
  if (!initialSyncDone) inFlightMutatedBookmarks.add(id);
  nextSeq(bookmarkSeqById, id);
  const nextBookmarks = currentState.bookmarks.filter((item) => item.id !== id);
  setState(
    buildState(
      {
        favorites: currentState.favorites,
        history: currentState.history,
        reactions: currentState.reactions,
        counts: currentState.counts,
        bookmarks: nextBookmarks,
      },
      true,
    ),
  );

  try {
    await fetch(`/api/library/bookmarks?id=${encodeURIComponent(id)}`, {
      method: "DELETE",
      credentials: "same-origin",
    });
  } catch {
    // ignore network error
  }
}

export function downloadBookmarksMarkdown(
  bookmarks: ParagraphBookmark[],
  bookTitles?: Record<string, string>,
): void {
  if (typeof window === "undefined" || bookmarks.length === 0) return;
  const now = new Date();
  const dateStr = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;

  const grouped = new Map<string, ParagraphBookmark[]>();
  for (const bm of bookmarks) {
    const list = grouped.get(bm.bookId) ?? [];
    list.push(bm);
    grouped.set(bm.bookId, list);
  }

  const lines: string[] = [
    `# Alan Research · Bookmarks & Notes (${dateStr})`,
    "",
  ];

  for (const [bookId, list] of grouped.entries()) {
    const title = bookTitles?.[bookId] || bookId;
    lines.push(`## ${title}`);
    lines.push("");
    for (const bm of list) {
      const ch = bm.chapterTitle || bm.chapterId;
      lines.push(`### ${ch}`);
      lines.push("");
      lines.push(`> ${bm.excerpt.replace(/\n+/g, " ")}`);
      lines.push("");
      if (bm.note) {
        lines.push(bm.note);
        lines.push("");
      }
      lines.push("---");
      lines.push("");
    }
  }

  const blob = new Blob([lines.join("\n")], { type: "text/markdown;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = `alan-research-bookmarks-${dateStr}.md`;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  URL.revokeObjectURL(url);
}
