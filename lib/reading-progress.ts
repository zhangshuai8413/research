export type BookReadingProgress = {
  chapterId: string;
  chapterIndex: number;
  totalChapters: number;
  updatedAt: number;
};

const STORAGE_KEY = "clear_ledger_reading_progress_v1";

function readAll(): Record<string, BookReadingProgress> {
  if (typeof window === "undefined") return {};
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === "object" ? (parsed as Record<string, BookReadingProgress>) : {};
  } catch {
    return {};
  }
}

export function getBookProgress(bookId: string): BookReadingProgress | null {
  const all = readAll();
  const entry = all[bookId];
  if (!entry || typeof entry.chapterId !== "string" || typeof entry.chapterIndex !== "number") {
    return null;
  }
  return entry;
}

export type LatestReadingProgress = BookReadingProgress & {
  bookId: string;
};

export function getLatestReadingProgress(validBookIds?: Set<string>): LatestReadingProgress | null {
  const all = readAll();
  let latest: LatestReadingProgress | null = null;
  for (const [bookId, entry] of Object.entries(all)) {
    if (validBookIds && !validBookIds.has(bookId)) continue;
    if (
      !entry ||
      typeof entry.chapterId !== "string" ||
      typeof entry.chapterIndex !== "number" ||
      typeof entry.updatedAt !== "number"
    ) {
      continue;
    }
    if (!latest || entry.updatedAt > latest.updatedAt) {
      latest = { ...entry, bookId };
    }
  }
  return latest;
}

export function saveBookProgress(bookId: string, progress: Omit<BookReadingProgress, "updatedAt">) {
  if (typeof window === "undefined") return;
  try {
    const all = readAll();
    all[bookId] = { ...progress, updatedAt: Date.now() };
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(all));
  } catch {
    // ignore storage quota / private mode errors
  }
}
