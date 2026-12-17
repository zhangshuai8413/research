import { promises as fs } from "fs";
import path from "path";
import {
  buildGuestIdCookie,
  generateUuid,
  getGuestUuidFromRequest,
  getUserFromRequest,
  isNonGuestUserId,
  isSecureRequest,
} from "@/lib/user-auth";

export type BookReaction = "like" | "dislike";

export type BookFavoriteEntry = {
  bookId: string;
  createdAt: number;
};

export type BookHistoryEntry = {
  bookId: string;
  lastChapterId: string | null;
  chapterIndex: number;
  totalChapters: number;
  visitCount: number;
  lastViewedAt: number;
};

export type BookReactionCounts = {
  likes: number;
  dislikes: number;
};

export type LibrarySnapshot = {
  favorites: BookFavoriteEntry[];
  history: BookHistoryEntry[];
  reactions: Record<string, BookReaction>;
  counts: Record<string, BookReactionCounts>;
};

type D1Statement = {
  bind(...values: unknown[]): {
    first<T = Record<string, unknown>>(): Promise<T | null>;
    all<T = Record<string, unknown>>(): Promise<{ results?: T[] }>;
    run(): Promise<unknown>;
  };
  first<T = Record<string, unknown>>(): Promise<T | null>;
  all<T = Record<string, unknown>>(): Promise<{ results?: T[] }>;
  run(): Promise<unknown>;
};

type D1DatabaseLike = {
  prepare(query: string): D1Statement;
};

type LocalLibraryStore = {
  favorites: Record<string, Record<string, number>>;
  history: Record<string, Record<string, BookHistoryEntry>>;
  reactions: Record<string, Record<string, { reaction: BookReaction; updatedAt: number }>>;
};

const LOCAL_LIBRARY_FILE = path.join(process.cwd(), "data", "user-library.json");
const VISIT_INCREMENT_GAP_MS = 5 * 60 * 1000;

let tablesEnsured = false;

async function getD1(): Promise<D1DatabaseLike | null> {
  try {
    const { getCloudflareContext } = await import("@opennextjs/cloudflare");
    const { env } = await getCloudflareContext({ async: true });
    const db = (env as Record<string, unknown> | undefined)?.ANALYTICS_DB as D1DatabaseLike | undefined;
    return db ?? null;
  } catch {
    return null;
  }
}

async function ensureLibraryTables(db: D1DatabaseLike): Promise<void> {
  if (tablesEnsured) return;
  try {
    await db
      .prepare(
        `CREATE TABLE IF NOT EXISTS user_book_favorites (
          user_id TEXT NOT NULL,
          book_id TEXT NOT NULL,
          created_at INTEGER NOT NULL,
          PRIMARY KEY (user_id, book_id)
        )`,
      )
      .run();
    await db
      .prepare(
        `CREATE TABLE IF NOT EXISTS user_book_history (
          user_id TEXT NOT NULL,
          book_id TEXT NOT NULL,
          last_chapter_id TEXT,
          chapter_index INTEGER NOT NULL DEFAULT 0,
          total_chapters INTEGER NOT NULL DEFAULT 0,
          visit_count INTEGER NOT NULL DEFAULT 1,
          last_viewed_at INTEGER NOT NULL,
          PRIMARY KEY (user_id, book_id)
        )`,
      )
      .run();
    await db
      .prepare(
        `CREATE TABLE IF NOT EXISTS user_book_reactions (
          user_id TEXT NOT NULL,
          book_id TEXT NOT NULL,
          reaction TEXT NOT NULL CHECK (reaction IN ('like', 'dislike')),
          updated_at INTEGER NOT NULL,
          PRIMARY KEY (user_id, book_id)
        )`,
      )
      .run();
    await db
      .prepare(
        `CREATE INDEX IF NOT EXISTS idx_user_book_favorites_user_created
         ON user_book_favorites (user_id, created_at DESC)`,
      )
      .run();
    await db
      .prepare(
        `CREATE INDEX IF NOT EXISTS idx_user_book_history_user_viewed
         ON user_book_history (user_id, last_viewed_at DESC)`,
      )
      .run();
    await db
      .prepare(
        `CREATE INDEX IF NOT EXISTS idx_user_book_reactions_book
         ON user_book_reactions (book_id, reaction)`,
      )
      .run();
    tablesEnsured = true;
  } catch {
    // ignore if table creation races or is strictly managed by migrations
  }
}

async function readLocalStore(): Promise<LocalLibraryStore> {
  try {
    const raw = await fs.readFile(LOCAL_LIBRARY_FILE, "utf8");
    const parsed = JSON.parse(raw) as Partial<LocalLibraryStore>;
    return {
      favorites: parsed.favorites && typeof parsed.favorites === "object" ? parsed.favorites : {},
      history: parsed.history && typeof parsed.history === "object" ? parsed.history : {},
      reactions: parsed.reactions && typeof parsed.reactions === "object" ? parsed.reactions : {},
    };
  } catch {
    return { favorites: {}, history: {}, reactions: {} };
  }
}

async function writeLocalStore(store: LocalLibraryStore): Promise<void> {
  await fs.mkdir(path.dirname(LOCAL_LIBRARY_FILE), { recursive: true });
  await fs.writeFile(LOCAL_LIBRARY_FILE, JSON.stringify(store, null, 2), "utf8");
}

function computeLocalCounts(store: LocalLibraryStore): Record<string, BookReactionCounts> {
  const counts: Record<string, BookReactionCounts> = {};
  for (const userMap of Object.values(store.reactions)) {
    if (!userMap || typeof userMap !== "object") continue;
    for (const [bookId, entry] of Object.entries(userMap)) {
      if (!entry || (entry.reaction !== "like" && entry.reaction !== "dislike")) continue;
      if (!counts[bookId]) counts[bookId] = { likes: 0, dislikes: 0 };
      if (entry.reaction === "like") counts[bookId].likes += 1;
      else counts[bookId].dislikes += 1;
    }
  }
  return counts;
}

export async function resolveLibraryActor(request: Request): Promise<{
  userId: string;
  guestCookieToSet: string | null;
}> {
  const user = await getUserFromRequest(request);
  if (user?.id) {
    return { userId: user.id, guestCookieToSet: null };
  }
  const existingGuest = getGuestUuidFromRequest(request);
  if (existingGuest && !(await isNonGuestUserId(existingGuest))) {
    return { userId: existingGuest, guestCookieToSet: null };
  }
  const newGuest = generateUuid();
  return {
    userId: newGuest,
    guestCookieToSet: buildGuestIdCookie(newGuest, isSecureRequest(request)),
  };
}

export async function getLibrarySnapshot(userId: string): Promise<LibrarySnapshot> {
  const db = await getD1();
  if (db) {
    await ensureLibraryTables(db);
    const [favRows, histRows, reactRows, countRows] = await Promise.all([
      db
        .prepare(
          "SELECT book_id, created_at FROM user_book_favorites WHERE user_id = ? ORDER BY created_at DESC",
        )
        .bind(userId)
        .all<{ book_id: string; created_at: number }>(),
      db
        .prepare(
          `SELECT book_id, last_chapter_id, chapter_index, total_chapters, visit_count, last_viewed_at
           FROM user_book_history
           WHERE user_id = ?
           ORDER BY last_viewed_at DESC
           LIMIT 100`,
        )
        .bind(userId)
        .all<{
          book_id: string;
          last_chapter_id: string | null;
          chapter_index: number;
          total_chapters: number;
          visit_count: number;
          last_viewed_at: number;
        }>(),
      db
        .prepare("SELECT book_id, reaction FROM user_book_reactions WHERE user_id = ?")
        .bind(userId)
        .all<{ book_id: string; reaction: string }>(),
      db
        .prepare(
          `SELECT book_id,
                  SUM(CASE WHEN reaction = 'like' THEN 1 ELSE 0 END) AS likes,
                  SUM(CASE WHEN reaction = 'dislike' THEN 1 ELSE 0 END) AS dislikes
           FROM user_book_reactions
           GROUP BY book_id`,
        )
        .all<{ book_id: string; likes: number; dislikes: number }>(),
    ]);

    const favorites: BookFavoriteEntry[] = (favRows.results ?? []).map((row) => ({
      bookId: row.book_id,
      createdAt: Number(row.created_at) || 0,
    }));

    const history: BookHistoryEntry[] = (histRows.results ?? []).map((row) => ({
      bookId: row.book_id,
      lastChapterId: row.last_chapter_id ?? null,
      chapterIndex: Number(row.chapter_index) || 0,
      totalChapters: Number(row.total_chapters) || 0,
      visitCount: Math.max(1, Number(row.visit_count) || 1),
      lastViewedAt: Number(row.last_viewed_at) || 0,
    }));

    const reactions: Record<string, BookReaction> = {};
    for (const row of reactRows.results ?? []) {
      if (row.reaction === "like" || row.reaction === "dislike") {
        reactions[row.book_id] = row.reaction;
      }
    }

    const counts: Record<string, BookReactionCounts> = {};
    for (const row of countRows.results ?? []) {
      counts[row.book_id] = {
        likes: Number(row.likes) || 0,
        dislikes: Number(row.dislikes) || 0,
      };
    }

    return { favorites, history, reactions, counts };
  }

  const store = await readLocalStore();
  const userFavs = store.favorites[userId] ?? {};
  const favorites: BookFavoriteEntry[] = Object.entries(userFavs)
    .map(([bookId, createdAt]) => ({ bookId, createdAt: Number(createdAt) || 0 }))
    .sort((a, b) => b.createdAt - a.createdAt);

  const userHistory = store.history[userId] ?? {};
  const history: BookHistoryEntry[] = Object.values(userHistory)
    .sort((a, b) => b.lastViewedAt - a.lastViewedAt)
    .slice(0, 100);

  const userReactions = store.reactions[userId] ?? {};
  const reactions: Record<string, BookReaction> = {};
  for (const [bookId, item] of Object.entries(userReactions)) {
    if (item && (item.reaction === "like" || item.reaction === "dislike")) {
      reactions[bookId] = item.reaction;
    }
  }

  return {
    favorites,
    history,
    reactions,
    counts: computeLocalCounts(store),
  };
}

export async function setBookFavorite(
  userId: string,
  bookId: string,
  desired?: boolean,
): Promise<{ bookId: string; favorited: boolean; createdAt: number | null }> {
  const now = Date.now();
  const db = await getD1();
  if (db) {
    await ensureLibraryTables(db);
    const existing = await db
      .prepare("SELECT created_at FROM user_book_favorites WHERE user_id = ? AND book_id = ?")
      .bind(userId, bookId)
      .first<{ created_at: number }>();

    const nextFavorited = typeof desired === "boolean" ? desired : !existing;
    if (nextFavorited) {
      const createdAt = existing ? Number(existing.created_at) : now;
      if (!existing) {
        await db
          .prepare(
            "INSERT OR REPLACE INTO user_book_favorites (user_id, book_id, created_at) VALUES (?, ?, ?)",
          )
          .bind(userId, bookId, createdAt)
          .run();
      }
      return { bookId, favorited: true, createdAt };
    }

    if (existing) {
      await db
        .prepare("DELETE FROM user_book_favorites WHERE user_id = ? AND book_id = ?")
        .bind(userId, bookId)
        .run();
    }
    return { bookId, favorited: false, createdAt: null };
  }

  const store = await readLocalStore();
  if (!store.favorites[userId]) store.favorites[userId] = {};
  const existing = store.favorites[userId][bookId];
  const nextFavorited = typeof desired === "boolean" ? desired : !existing;

  if (nextFavorited) {
    const createdAt = existing ?? now;
    store.favorites[userId][bookId] = createdAt;
    await writeLocalStore(store);
    return { bookId, favorited: true, createdAt };
  }

  delete store.favorites[userId][bookId];
  await writeLocalStore(store);
  return { bookId, favorited: false, createdAt: null };
}

export async function setBookReaction(
  userId: string,
  bookId: string,
  reaction: BookReaction | null,
): Promise<{ bookId: string; reaction: BookReaction | null; counts: BookReactionCounts }> {
  const now = Date.now();
  const db = await getD1();
  if (db) {
    await ensureLibraryTables(db);
    if (reaction === null) {
      await db
        .prepare("DELETE FROM user_book_reactions WHERE user_id = ? AND book_id = ?")
        .bind(userId, bookId)
        .run();
    } else {
      await db
        .prepare(
          `INSERT INTO user_book_reactions (user_id, book_id, reaction, updated_at)
           VALUES (?, ?, ?, ?)
           ON CONFLICT(user_id, book_id) DO UPDATE SET reaction = excluded.reaction, updated_at = excluded.updated_at`,
        )
        .bind(userId, bookId, reaction, now)
        .run();
    }

    const row = await db
      .prepare(
        `SELECT SUM(CASE WHEN reaction = 'like' THEN 1 ELSE 0 END) AS likes,
                SUM(CASE WHEN reaction = 'dislike' THEN 1 ELSE 0 END) AS dislikes
         FROM user_book_reactions
         WHERE book_id = ?`,
      )
      .bind(bookId)
      .first<{ likes: number | null; dislikes: number | null }>();

    return {
      bookId,
      reaction,
      counts: {
        likes: Number(row?.likes) || 0,
        dislikes: Number(row?.dislikes) || 0,
      },
    };
  }

  const store = await readLocalStore();
  if (!store.reactions[userId]) store.reactions[userId] = {};
  if (reaction === null) {
    delete store.reactions[userId][bookId];
  } else {
    store.reactions[userId][bookId] = { reaction, updatedAt: now };
  }
  await writeLocalStore(store);
  const allCounts = computeLocalCounts(store);
  return {
    bookId,
    reaction,
    counts: allCounts[bookId] ?? { likes: 0, dislikes: 0 },
  };
}

export async function recordBookHistory(
  userId: string,
  input: {
    bookId: string;
    chapterId?: string | null;
    chapterIndex?: number;
    totalChapters?: number;
  },
): Promise<BookHistoryEntry> {
  const now = Date.now();
  const safeChapterIndex =
    typeof input.chapterIndex === "number" && Number.isFinite(input.chapterIndex) && input.chapterIndex >= 0
      ? Math.floor(input.chapterIndex)
      : 0;
  const safeTotalChapters =
    typeof input.totalChapters === "number" && Number.isFinite(input.totalChapters) && input.totalChapters >= 0
      ? Math.floor(input.totalChapters)
      : 0;
  const safeChapterId = typeof input.chapterId === "string" && input.chapterId.trim() ? input.chapterId.trim() : null;

  const db = await getD1();
  if (db) {
    await ensureLibraryTables(db);
    const existing = await db
      .prepare(
        `SELECT last_chapter_id, chapter_index, total_chapters, visit_count, last_viewed_at
         FROM user_book_history
         WHERE user_id = ? AND book_id = ?`,
      )
      .bind(userId, input.bookId)
      .first<{
        last_chapter_id: string | null;
        chapter_index: number;
        total_chapters: number;
        visit_count: number;
        last_viewed_at: number;
      }>();

    const shouldBumpCount = !existing || now - Number(existing.last_viewed_at) > VISIT_INCREMENT_GAP_MS;
    const visitCount = existing
      ? Number(existing.visit_count) + (shouldBumpCount ? 1 : 0)
      : 1;
    const nextChapterId = safeChapterId ?? existing?.last_chapter_id ?? null;
    const nextChapterIndex = safeChapterId ? safeChapterIndex : Number(existing?.chapter_index) || 0;
    const nextTotalChapters = safeTotalChapters > 0 ? safeTotalChapters : Number(existing?.total_chapters) || 0;

    await db
      .prepare(
        `INSERT INTO user_book_history
           (user_id, book_id, last_chapter_id, chapter_index, total_chapters, visit_count, last_viewed_at)
         VALUES (?, ?, ?, ?, ?, ?, ?)
         ON CONFLICT(user_id, book_id) DO UPDATE SET
           last_chapter_id = excluded.last_chapter_id,
           chapter_index = excluded.chapter_index,
           total_chapters = excluded.total_chapters,
           visit_count = excluded.visit_count,
           last_viewed_at = excluded.last_viewed_at`,
      )
      .bind(userId, input.bookId, nextChapterId, nextChapterIndex, nextTotalChapters, visitCount, now)
      .run();

    return {
      bookId: input.bookId,
      lastChapterId: nextChapterId,
      chapterIndex: nextChapterIndex,
      totalChapters: nextTotalChapters,
      visitCount,
      lastViewedAt: now,
    };
  }

  const store = await readLocalStore();
  if (!store.history[userId]) store.history[userId] = {};
  const existing = store.history[userId][input.bookId];
  const shouldBumpCount = !existing || now - existing.lastViewedAt > VISIT_INCREMENT_GAP_MS;
  const entry: BookHistoryEntry = {
    bookId: input.bookId,
    lastChapterId: safeChapterId ?? existing?.lastChapterId ?? null,
    chapterIndex: safeChapterId ? safeChapterIndex : existing?.chapterIndex ?? 0,
    totalChapters: safeTotalChapters > 0 ? safeTotalChapters : existing?.totalChapters ?? 0,
    visitCount: existing ? existing.visitCount + (shouldBumpCount ? 1 : 0) : 1,
    lastViewedAt: now,
  };
  store.history[userId][input.bookId] = entry;
  await writeLocalStore(store);
  return entry;
}

export async function deleteBookHistory(userId: string, bookId?: string | null): Promise<void> {
  const db = await getD1();
  if (db) {
    await ensureLibraryTables(db);
    if (bookId) {
      await db
        .prepare("DELETE FROM user_book_history WHERE user_id = ? AND book_id = ?")
        .bind(userId, bookId)
        .run();
    } else {
      await db.prepare("DELETE FROM user_book_history WHERE user_id = ?").bind(userId).run();
    }
    return;
  }

  const store = await readLocalStore();
  if (!store.history[userId]) return;
  if (bookId) {
    delete store.history[userId][bookId];
  } else {
    store.history[userId] = {};
  }
  await writeLocalStore(store);
}
