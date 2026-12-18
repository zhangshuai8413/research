import { promises as fs } from "fs";
import path from "path";

export type EmailSubscriberRecord = {
  email: string;
  locale: string;
  sourceBookId: string | null;
  userId: string | null;
  status: "active" | "unsubscribed";
  createdAt: number;
  updatedAt: number;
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

type LocalSubscribersStore = {
  subscribers: Record<string, EmailSubscriberRecord>;
};

const LOCAL_SUBSCRIBERS_FILE = path.join(process.cwd(), "data", "subscribers.json");
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

let tableEnsured = false;

export function normalizeEmail(raw: string): string | null {
  const cleaned = raw.trim().toLowerCase();
  if (!cleaned || cleaned.length > 254 || !EMAIL_RE.test(cleaned)) {
    return null;
  }
  return cleaned;
}

async function getD1(): Promise<D1DatabaseLike | null> {
  try {
    const { getCloudflareContext } = await import("@opennextjs/cloudflare");
    const { env } = await getCloudflareContext({ async: true });
    const db = (env as Record<string, unknown> | undefined)?.ANALYTICS_DB as
      | D1DatabaseLike
      | undefined;
    return db ?? null;
  } catch {
    return null;
  }
}

async function ensureSubscriberTable(db: D1DatabaseLike): Promise<void> {
  if (tableEnsured) return;
  try {
    await db
      .prepare(
        `CREATE TABLE IF NOT EXISTS email_subscribers (
          email TEXT PRIMARY KEY,
          locale TEXT NOT NULL DEFAULT 'zh',
          source_book_id TEXT,
          user_id TEXT,
          status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'unsubscribed')),
          created_at INTEGER NOT NULL,
          updated_at INTEGER NOT NULL
        )`,
      )
      .run();
    await db
      .prepare(
        `CREATE INDEX IF NOT EXISTS idx_email_subscribers_status_created
         ON email_subscribers (status, created_at DESC)`,
      )
      .run();
    tableEnsured = true;
  } catch {
    // ignore if table creation races or is strictly managed by migrations
  }
}

async function readLocalStore(): Promise<LocalSubscribersStore> {
  try {
    const raw = await fs.readFile(LOCAL_SUBSCRIBERS_FILE, "utf8");
    const parsed = JSON.parse(raw) as Partial<LocalSubscribersStore>;
    return {
      subscribers:
        parsed.subscribers && typeof parsed.subscribers === "object" ? parsed.subscribers : {},
    };
  } catch {
    return { subscribers: {} };
  }
}

async function writeLocalStore(store: LocalSubscribersStore): Promise<void> {
  await fs.mkdir(path.dirname(LOCAL_SUBSCRIBERS_FILE), { recursive: true });
  await fs.writeFile(LOCAL_SUBSCRIBERS_FILE, JSON.stringify(store, null, 2), "utf8");
}

export async function subscribeEmail(input: {
  email: string;
  locale: string;
  sourceBookId?: string | null;
  userId?: string | null;
}): Promise<{ alreadySubscribed: boolean; totalActive: number }> {
  const now = Date.now();
  const safeLocale = ["zh", "en", "ja", "ko"].includes(input.locale) ? input.locale : "zh";
  const safeBookId = input.sourceBookId?.trim().slice(0, 80) || null;
  const safeUserId = input.userId?.trim().slice(0, 80) || null;

  const db = await getD1();
  if (db) {
    await ensureSubscriberTable(db);
    const existing = await db
      .prepare("SELECT status FROM email_subscribers WHERE email = ?")
      .bind(input.email)
      .first<{ status: string }>();

    const alreadySubscribed = existing?.status === "active";
    if (existing) {
      await db
        .prepare(
          `UPDATE email_subscribers
           SET locale = ?, source_book_id = COALESCE(?, source_book_id),
               user_id = COALESCE(?, user_id), status = 'active', updated_at = ?
           WHERE email = ?`,
        )
        .bind(safeLocale, safeBookId, safeUserId, now, input.email)
        .run();
    } else {
      await db
        .prepare(
          `INSERT INTO email_subscribers
             (email, locale, source_book_id, user_id, status, created_at, updated_at)
           VALUES (?, ?, ?, ?, 'active', ?, ?)`,
        )
        .bind(input.email, safeLocale, safeBookId, safeUserId, now, now)
        .run();
    }

    const countRow = await db
      .prepare("SELECT COUNT(*) AS total FROM email_subscribers WHERE status = 'active'")
      .first<{ total: number }>();

    return {
      alreadySubscribed,
      totalActive: Number(countRow?.total) || 0,
    };
  }

  const store = await readLocalStore();
  const existing = store.subscribers[input.email];
  const alreadySubscribed = existing?.status === "active";

  store.subscribers[input.email] = {
    email: input.email,
    locale: safeLocale,
    sourceBookId: safeBookId ?? existing?.sourceBookId ?? null,
    userId: safeUserId ?? existing?.userId ?? null,
    status: "active",
    createdAt: existing?.createdAt ?? now,
    updatedAt: now,
  };
  await writeLocalStore(store);

  const totalActive = Object.values(store.subscribers).filter(
    (item) => item.status === "active",
  ).length;

  return { alreadySubscribed, totalActive };
}

export async function unsubscribeEmail(email: string): Promise<void> {
  const now = Date.now();
  const db = await getD1();
  if (db) {
    await ensureSubscriberTable(db);
    await db
      .prepare("UPDATE email_subscribers SET status = 'unsubscribed', updated_at = ? WHERE email = ?")
      .bind(now, email)
      .run();
    return;
  }

  const store = await readLocalStore();
  if (store.subscribers[email]) {
    store.subscribers[email] = {
      ...store.subscribers[email],
      status: "unsubscribed",
      updatedAt: now,
    };
    await writeLocalStore(store);
  }
}

export async function getActiveSubscriberCount(): Promise<number> {
  const db = await getD1();
  if (db) {
    await ensureSubscriberTable(db);
    const row = await db
      .prepare("SELECT COUNT(*) AS total FROM email_subscribers WHERE status = 'active'")
      .first<{ total: number }>();
    return Number(row?.total) || 0;
  }

  const store = await readLocalStore();
  return Object.values(store.subscribers).filter((item) => item.status === "active").length;
}

export async function listActiveSubscribers(limit = 500): Promise<EmailSubscriberRecord[]> {
  const safeLimit = Math.max(1, Math.min(2000, Math.floor(limit)));
  const db = await getD1();
  if (db) {
    await ensureSubscriberTable(db);
    const rows = await db
      .prepare(
        `SELECT email, locale, source_book_id, user_id, status, created_at, updated_at
         FROM email_subscribers
         WHERE status = 'active'
         ORDER BY created_at DESC
         LIMIT ?`,
      )
      .bind(safeLimit)
      .all<{
        email: string;
        locale: string;
        source_book_id: string | null;
        user_id: string | null;
        status: "active" | "unsubscribed";
        created_at: number;
        updated_at: number;
      }>();

    return (rows.results ?? []).map((row) => ({
      email: row.email,
      locale: row.locale || "zh",
      sourceBookId: row.source_book_id ?? null,
      userId: row.user_id ?? null,
      status: row.status === "unsubscribed" ? "unsubscribed" : "active",
      createdAt: Number(row.created_at) || 0,
      updatedAt: Number(row.updated_at) || 0,
    }));
  }

  const store = await readLocalStore();
  return Object.values(store.subscribers)
    .filter((item) => item.status === "active")
    .sort((a, b) => b.createdAt - a.createdAt)
    .slice(0, safeLimit);
}
