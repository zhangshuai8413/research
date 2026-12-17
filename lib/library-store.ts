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

export type ParagraphBookmark = {
  id: string;
  bookId: string;
  chapterId: string;
  chapterTitle: string;
  paragraphIndex: number;
  excerpt: string;
  note: string;
  createdAt: number;
  updatedAt: number;
};

export type LibrarySnapshot = {
  favorites: BookFavoriteEntry[];
  history: BookHistoryEntry[];
  reactions: Record<string, BookReaction>;
  counts: Record<string, BookReactionCounts>;
  bookmarks: ParagraphBookmark[];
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
  bookmarks: Record<string, Record<string, ParagraphBookmark>>;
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
        `CREATE TABLE IF NOT EXISTS user_paragraph_bookmarks (
          id TEXT PRIMARY KEY,
          user_id TEXT NOT NULL,
          book_id TEXT NOT NULL,
          chapter_id TEXT NOT NULL,
          chapter_title TEXT NOT NULL DEFAULT '',
          paragraph_index INTEGER NOT NULL DEFAULT 0,
          excerpt TEXT NOT NULL,
          note TEXT NOT NULL DEFAULT '',
          created_at INTEGER NOT NULL,
          updated_at INTEGER NOT NULL
        )`,
      )
      .run();
    await db
      .prepare(
        `CREATE INDEX IF NOT EXISTS idx_user_paragraph_bookmarks_user
         ON user_paragraph_bookmarks (user_id, updated_at DESC)`,
      )
      .run();
    await db
      .prepare(
        `CREATE INDEX IF NOT EXISTS idx_user_paragraph_bookmarks_user_book
         ON user_paragraph_bookmarks (user_id, book_id, updated_at DESC)`,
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
      bookmarks: parsed.bookmarks && typeof parsed.bookmarks === "object" ? parsed.bookmarks : {},
    };
  } catch {
    return { favorites: {}, history: {}, reactions: {}, bookmarks: {} };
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
    const [favRows, histRows, reactRows, countRows, bookmarkRows] = await Promise.all([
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
      db
        .prepare(
          `SELECT id, book_id, chapter_id, chapter_title, paragraph_index, excerpt, note, created_at, updated_at
           FROM user_paragraph_bookmarks
           WHERE user_id = ?
           ORDER BY updated_at DESC
           LIMIT 200`,
        )
        .bind(userId)
        .all<{
          id: string;
          book_id: string;
          chapter_id: string;
          chapter_title: string;
          paragraph_index: number;
          excerpt: string;
          note: string;
          created_at: number;
          updated_at: number;
        }>(),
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

    const bookmarks: ParagraphBookmark[] = (bookmarkRows.results ?? []).map((row) => ({
      id: row.id,
      bookId: row.book_id,
      chapterId: row.chapter_id,
      chapterTitle: row.chapter_title ?? "",
      paragraphIndex: Number(row.paragraph_index) || 0,
      excerpt: row.excerpt ?? "",
      note: row.note ?? "",
      createdAt: Number(row.created_at) || 0,
      updatedAt: Number(row.updated_at) || 0,
    }));

    return { favorites, history, reactions, counts, bookmarks };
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

  const userBookmarks = store.bookmarks[userId] ?? {};
  const bookmarks: ParagraphBookmark[] = Object.values(userBookmarks)
    .sort((a, b) => b.updatedAt - a.updatedAt)
    .slice(0, 200);

  return {
    favorites,
    history,
    reactions,
    counts: computeLocalCounts(store),
    bookmarks,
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

export async function upsertParagraphBookmark(
  userId: string,
  input: {
    id?: string;
    bookId: string;
    chapterId: string;
    chapterTitle?: string;
    paragraphIndex: number;
    excerpt: string;
    note?: string;
  },
): Promise<ParagraphBookmark> {
  const now = Date.now();
  const id = input.id && input.id.trim() ? input.id.trim().slice(0, 80) : generateUuid();
  const chapterTitle = (input.chapterTitle ?? "").trim().slice(0, 200);
  const paragraphIndex = Math.max(0, Math.floor(Number(input.paragraphIndex) || 0));
  const excerpt = input.excerpt.trim().slice(0, 500);
  const note = (input.note ?? "").trim().slice(0, 1500);

  const db = await getD1();
  if (db) {
    await ensureLibraryTables(db);
    const existing = await db
      .prepare("SELECT user_id, created_at FROM user_paragraph_bookmarks WHERE id = ?")
      .bind(id)
      .first<{ user_id: string; created_at: number }>();

    if (existing && existing.user_id === userId) {
      await db
        .prepare(
          `UPDATE user_paragraph_bookmarks
           SET chapter_title = ?, paragraph_index = ?, excerpt = ?, note = ?, updated_at = ?
           WHERE id = ? AND user_id = ?`,
        )
        .bind(chapterTitle, paragraphIndex, excerpt, note, now, id, userId)
        .run();
      return {
        id,
        bookId: input.bookId,
        chapterId: input.chapterId,
        chapterTitle,
        paragraphIndex,
        excerpt,
        note,
        createdAt: Number(existing.created_at) || now,
        updatedAt: now,
      };
    }

    // If the supplied ID belongs to another user, allocate a fresh UUID to avoid PK collision
    const safeId = existing ? generateUuid() : id;
    await db
      .prepare(
        `INSERT INTO user_paragraph_bookmarks
           (id, user_id, book_id, chapter_id, chapter_title, paragraph_index, excerpt, note, created_at, updated_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      )
      .bind(
        safeId,
        userId,
        input.bookId,
        input.chapterId,
        chapterTitle,
        paragraphIndex,
        excerpt,
        note,
        now,
        now,
      )
      .run();

    return {
      id: safeId,
      bookId: input.bookId,
      chapterId: input.chapterId,
      chapterTitle,
      paragraphIndex,
      excerpt,
      note,
      createdAt: now,
      updatedAt: now,
    };
  }

  const store = await readLocalStore();
  if (!store.bookmarks[userId]) store.bookmarks[userId] = {};
  const existing = store.bookmarks[userId][id];
  const entry: ParagraphBookmark = {
    id,
    bookId: input.bookId,
    chapterId: input.chapterId,
    chapterTitle,
    paragraphIndex,
    excerpt,
    note,
    createdAt: existing ? existing.createdAt : now,
    updatedAt: now,
  };
  store.bookmarks[userId][id] = entry;
  await writeLocalStore(store);
  return entry;
}

export async function deleteParagraphBookmark(userId: string, id: string): Promise<void> {
  const db = await getD1();
  if (db) {
    await ensureLibraryTables(db);
    await db
      .prepare("DELETE FROM user_paragraph_bookmarks WHERE id = ? AND user_id = ?")
      .bind(id, userId)
      .run();
    return;
  }

  const store = await readLocalStore();
  if (!store.bookmarks[userId]) return;
  delete store.bookmarks[userId][id];
  await writeLocalStore(store);
}

/**
 * Migrate guest favorites, history, reactions, and paragraph bookmarks into a formal account
 * when a guest signs in to an existing user account. Preserves existing formal-account entries
 * when conflicts occur.
 */
export async function mergeUserLibraryData(
  fromUserId: string,
  toUserId: string,
): Promise<void> {
  if (!fromUserId || !toUserId || fromUserId === toUserId) return;

  const db = await getD1();
  if (db) {
    await ensureLibraryTables(db);
    await db
      .prepare(
        `INSERT OR IGNORE INTO user_book_favorites (user_id, book_id, created_at)
         SELECT ?, book_id, created_at FROM user_book_favorites WHERE user_id = ?`,
      )
      .bind(toUserId, fromUserId)
      .run();
    await db
      .prepare("DELETE FROM user_book_favorites WHERE user_id = ?")
      .bind(fromUserId)
      .run();

    await db
      .prepare(
        `INSERT INTO user_book_history
           (user_id, book_id, last_chapter_id, chapter_index, total_chapters, visit_count, last_viewed_at)
         SELECT ?, book_id, last_chapter_id, chapter_index, total_chapters, visit_count, last_viewed_at
         FROM user_book_history WHERE user_id = ?
         ON CONFLICT(user_id, book_id) DO UPDATE SET
           last_chapter_id = excluded.last_chapter_id,
           chapter_index = excluded.chapter_index,
           total_chapters = excluded.total_chapters,
           visit_count = user_book_history.visit_count + excluded.visit_count,
           last_viewed_at = excluded.last_viewed_at
         WHERE excluded.last_viewed_at > user_book_history.last_viewed_at`,
      )
      .bind(toUserId, fromUserId)
      .run();
    await db
      .prepare("DELETE FROM user_book_history WHERE user_id = ?")
      .bind(fromUserId)
      .run();

    await db
      .prepare(
        `INSERT OR IGNORE INTO user_book_reactions (user_id, book_id, reaction, updated_at)
         SELECT ?, book_id, reaction, updated_at FROM user_book_reactions WHERE user_id = ?`,
      )
      .bind(toUserId, fromUserId)
      .run();
    await db
      .prepare("DELETE FROM user_book_reactions WHERE user_id = ?")
      .bind(fromUserId)
      .run();

    await db
      .prepare("UPDATE user_paragraph_bookmarks SET user_id = ? WHERE user_id = ?")
      .bind(toUserId, fromUserId)
      .run();
    return;
  }

  const store = await readLocalStore();
  let changed = false;

  if (store.favorites[fromUserId]) {
    if (!store.favorites[toUserId]) store.favorites[toUserId] = {};
    for (const [bookId, createdAt] of Object.entries(store.favorites[fromUserId])) {
      if (store.favorites[toUserId][bookId] === undefined) {
        store.favorites[toUserId][bookId] = createdAt;
      }
    }
    delete store.favorites[fromUserId];
    changed = true;
  }

  if (store.history[fromUserId]) {
    if (!store.history[toUserId]) store.history[toUserId] = {};
    for (const [bookId, entry] of Object.entries(store.history[fromUserId])) {
      const existing = store.history[toUserId][bookId];
      if (!existing || entry.lastViewedAt > existing.lastViewedAt) {
        store.history[toUserId][bookId] = entry;
      }
    }
    delete store.history[fromUserId];
    changed = true;
  }

  if (store.reactions[fromUserId]) {
    if (!store.reactions[toUserId]) store.reactions[toUserId] = {};
    for (const [bookId, entry] of Object.entries(store.reactions[fromUserId])) {
      if (!store.reactions[toUserId][bookId]) {
        store.reactions[toUserId][bookId] = entry;
      }
    }
    delete store.reactions[fromUserId];
    changed = true;
  }

  if (store.bookmarks[fromUserId]) {
    if (!store.bookmarks[toUserId]) store.bookmarks[toUserId] = {};
    for (const [id, entry] of Object.entries(store.bookmarks[fromUserId])) {
      if (!store.bookmarks[toUserId][id]) {
        store.bookmarks[toUserId][id] = entry;
      }
    }
    delete store.bookmarks[fromUserId];
    changed = true;
  }

  if (changed) {
    await writeLocalStore(store);
  }
}

export type LibraryBookEngagement = {
  bookId: string;
  favorites: number;
  likes: number;
  dislikes: number;
  bookmarks: number;
};

export type LibraryEngagementSummary = {
  totalFavorites: number;
  totalLikes: number;
  totalDislikes: number;
  totalBookmarks: number;
  topBooks: LibraryBookEngagement[];
};

export async function getLibraryEngagementSummary(): Promise<LibraryEngagementSummary> {
  const byBook = new Map<string, LibraryBookEngagement>();
  const ensure = (bookId: string) => {
    let entry = byBook.get(bookId);
    if (!entry) {
      entry = { bookId, favorites: 0, likes: 0, dislikes: 0, bookmarks: 0 };
      byBook.set(bookId, entry);
    }
    return entry;
  };

  const db = await getD1();
  if (db) {
    await ensureLibraryTables(db);
    const [favRows, reactRows, bmRows] = await Promise.all([
      db
        .prepare("SELECT book_id, COUNT(*) AS cnt FROM user_book_favorites GROUP BY book_id")
        .all<{ book_id: string; cnt: number }>(),
      db
        .prepare(
          `SELECT book_id,
                  SUM(CASE WHEN reaction = 'like' THEN 1 ELSE 0 END) AS likes,
                  SUM(CASE WHEN reaction = 'dislike' THEN 1 ELSE 0 END) AS dislikes
           FROM user_book_reactions
           GROUP BY book_id`,
        )
        .all<{ book_id: string; likes: number; dislikes: number }>(),
      db
        .prepare("SELECT book_id, COUNT(*) AS cnt FROM user_paragraph_bookmarks GROUP BY book_id")
        .all<{ book_id: string; cnt: number }>(),
    ]);

    for (const row of favRows.results ?? []) {
      ensure(row.book_id).favorites = Number(row.cnt) || 0;
    }
    for (const row of reactRows.results ?? []) {
      const e = ensure(row.book_id);
      e.likes = Number(row.likes) || 0;
      e.dislikes = Number(row.dislikes) || 0;
    }
    for (const row of bmRows.results ?? []) {
      ensure(row.book_id).bookmarks = Number(row.cnt) || 0;
    }
  } else {
    const store = await readLocalStore();
    for (const favMap of Object.values(store.favorites)) {
      for (const bookId of Object.keys(favMap ?? {})) {
        ensure(bookId).favorites += 1;
      }
    }
    for (const reactMap of Object.values(store.reactions)) {
      for (const [bookId, item] of Object.entries(reactMap ?? {})) {
        if (item?.reaction === "like") ensure(bookId).likes += 1;
        else if (item?.reaction === "dislike") ensure(bookId).dislikes += 1;
      }
    }
    for (const bmMap of Object.values(store.bookmarks)) {
      for (const item of Object.values(bmMap ?? {})) {
        if (item?.bookId) ensure(item.bookId).bookmarks += 1;
      }
    }
  }

  const all = Array.from(byBook.values());
  let totalFavorites = 0;
  let totalLikes = 0;
  let totalDislikes = 0;
  let totalBookmarks = 0;
  for (const item of all) {
    totalFavorites += item.favorites;
    totalLikes += item.likes;
    totalDislikes += item.dislikes;
    totalBookmarks += item.bookmarks;
  }

  const topBooks = all
    .sort(
      (a, b) =>
        b.favorites + b.likes + b.bookmarks - (a.favorites + a.likes + a.bookmarks),
    )
    .slice(0, 15);

  return {
    totalFavorites,
    totalLikes,
    totalDislikes,
    totalBookmarks,
    topBooks,
  };
}
