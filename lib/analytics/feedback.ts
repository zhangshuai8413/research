import { randomUUID } from "crypto";
import { promises as fs } from "fs";
import path from "path";
import type { Locale, Question, QuestionStatus } from "@/lib/types";

export type FeedbackItem = Question & {
  appId?: string;
  kind?: "question" | "vote";
  ip?: string;
  location?: string;
  sessionId?: string;
  visitorId?: string;
};

type FeedbackRow = {
  id: string;
  app_id: string;
  created_at: string;
  locale: Locale;
  book_id: string;
  chapter_id: string;
  kind: "question" | "vote";
  body: string;
  status: QuestionStatus;
  env: "development" | "test" | "production";
  ip: string | null;
  location: string | null;
  session_id: string | null;
  visitor_id: string | null;
};

type D1Like = {
  prepare(query: string): {
    bind(...values: unknown[]): {
      run(): Promise<unknown>;
      all<T>(): Promise<{ results?: T[] }>;
    };
  };
};

let writeChain: Promise<void> = Promise.resolve();

function withFileLock<T>(fn: () => Promise<T>): Promise<T> {
  const run = writeChain.then(fn, fn);
  writeChain = run.then(
    () => undefined,
    () => undefined,
  );
  return run;
}

async function feedbackDatabase(): Promise<D1Like | null> {
  try {
    const { getCloudflareContext } = await import("@opennextjs/cloudflare");
    const { env } = await getCloudflareContext({ async: true });
    const db = (env as { ANALYTICS_DB?: D1Like }).ANALYTICS_DB;
    return db ?? null;
  } catch {
    return null;
  }
}

function localFile(envName: string) {
  return path.join(process.cwd(), "data", `questions.${envName}.json`);
}

function rowToItem(row: FeedbackRow): FeedbackItem {
  return {
    id: row.id,
    appId: row.app_id,
    createdAt: row.created_at,
    locale: row.locale,
    bookId: row.book_id,
    chapterId: row.chapter_id,
    kind: row.kind,
    body: row.body,
    status: row.status,
    env: row.env,
    ip: row.ip || undefined,
    location: row.location || undefined,
    sessionId: row.session_id || undefined,
    visitorId: row.visitor_id || undefined,
  };
}

async function notifyWebhook(item: FeedbackItem) {
  const url = process.env.FEEDBACK_WEBHOOK_URL?.trim();
  if (!url) return;
  const text = `[明账新反馈] ${item.bookId}/${item.chapterId} (${item.location || "未知地域"} · ${item.ip || "-"})\n${item.body}`;
  try {
    await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        msg_type: "text",
        content: { text },
        text,
      }),
    });
  } catch {
    // never block user submission on webhook failure
  }
}

export async function createFeedback(input: {
  appId?: string;
  locale: Locale;
  bookId: string;
  chapterId: string;
  kind?: "question" | "vote";
  body: string;
  env: "development" | "test" | "production";
  ip?: string;
  location?: string;
  sessionId?: string;
  visitorId?: string;
}): Promise<FeedbackItem> {
  const item: FeedbackItem = {
    id: randomUUID(),
    appId: input.appId || "research",
    createdAt: new Date().toISOString(),
    locale: input.locale,
    bookId: input.bookId,
    chapterId: input.chapterId,
    kind: input.kind || "question",
    body: input.body,
    status: "new",
    env: input.env,
    ip: input.ip,
    location: input.location,
    sessionId: input.sessionId,
    visitorId: input.visitorId,
  };

  const db = await feedbackDatabase();
  if (db) {
    const insert = async () =>
      db
        .prepare(
          `INSERT INTO feedback_items
           (id, app_id, created_at, locale, book_id, chapter_id, kind, body, status, env, ip, location, session_id, visitor_id)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        )
        .bind(
          item.id,
          item.appId ?? "research",
          item.createdAt,
          item.locale,
          item.bookId,
          item.chapterId,
          item.kind ?? "question",
          item.body,
          item.status,
          item.env,
          item.ip ?? null,
          item.location ?? null,
          item.sessionId ?? null,
          item.visitorId ?? null,
        )
        .run();
    try {
      await insert();
    } catch {
      await db
        .prepare(
          `CREATE TABLE IF NOT EXISTS feedback_items (
            id TEXT PRIMARY KEY,
            app_id TEXT NOT NULL DEFAULT 'research',
            created_at TEXT NOT NULL,
            locale TEXT NOT NULL,
            book_id TEXT NOT NULL,
            chapter_id TEXT NOT NULL,
            kind TEXT NOT NULL DEFAULT 'question',
            body TEXT NOT NULL,
            status TEXT NOT NULL DEFAULT 'new',
            env TEXT NOT NULL DEFAULT 'production',
            ip TEXT,
            location TEXT,
            session_id TEXT,
            visitor_id TEXT
          )`,
        )
        .bind()
        .run();
      await insert();
    }
    void notifyWebhook(item);
    return item;
  }

  const file = localFile(item.env);
  await withFileLock(async () => {
    let current: FeedbackItem[] = [];
    try {
      const parsed = JSON.parse(await fs.readFile(file, "utf8")) as FeedbackItem[];
      if (Array.isArray(parsed)) current = parsed;
    } catch {
      current = [];
    }
    current.push(item);
    await fs.mkdir(path.dirname(file), { recursive: true });
    await fs.writeFile(file, JSON.stringify(current, null, 2));
  });
  void notifyWebhook(item);
  return item;
}

export async function listFeedback(limit = 100): Promise<FeedbackItem[]> {
  const db = await feedbackDatabase();
  if (db) {
    try {
      const result = await db
        .prepare(
          `SELECT id, app_id, created_at, locale, book_id, chapter_id, kind, body, status, env, ip, location, session_id, visitor_id
           FROM feedback_items
           ORDER BY created_at DESC
           LIMIT ?`,
        )
        .bind(limit)
        .all<FeedbackRow>();
      return (result.results ?? []).map(rowToItem);
    } catch {
      return [];
    }
  }

  const files = ["questions.development.json", "questions.production.json", "questions.test.json", "questions.json"];
  const merged: FeedbackItem[] = [];
  for (const name of files) {
    try {
      const parsed = JSON.parse(await fs.readFile(path.join(process.cwd(), "data", name), "utf8")) as FeedbackItem[];
      if (Array.isArray(parsed)) merged.push(...parsed);
    } catch {
      // skip missing files
    }
  }
  const seen = new Set<string>();
  return merged
    .filter((item) => {
      if (!item?.id || seen.has(item.id)) return false;
      seen.add(item.id);
      return true;
    })
    .sort((a, b) => (b.createdAt || "").localeCompare(a.createdAt || ""))
    .slice(0, limit);
}

export async function updateFeedbackStatus(id: string, status: QuestionStatus): Promise<boolean> {
  const db = await feedbackDatabase();
  if (db) {
    await db.prepare(`UPDATE feedback_items SET status = ? WHERE id = ?`).bind(status, id).run();
    return true;
  }

  const files = ["questions.development.json", "questions.production.json", "questions.test.json", "questions.json"];
  let updated = false;
  await withFileLock(async () => {
    for (const name of files) {
      const file = path.join(process.cwd(), "data", name);
      try {
        const parsed = JSON.parse(await fs.readFile(file, "utf8")) as FeedbackItem[];
        if (!Array.isArray(parsed)) continue;
        let hit = false;
        const next = parsed.map((item) => {
          if (item.id === id) {
            hit = true;
            updated = true;
            return { ...item, status };
          }
          return item;
        });
        if (hit) {
          await fs.writeFile(file, JSON.stringify(next, null, 2));
        }
      } catch {
        // skip
      }
    }
  });
  return updated;
}
