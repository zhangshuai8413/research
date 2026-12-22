import { randomUUID } from "crypto";
import { promises as fs } from "fs";
import path from "path";
import type {
  FeedbackAttachmentMeta,
  FeedbackEnv,
  FeedbackItem,
  FeedbackKind,
  FeedbackStatus,
} from "./types";

export type { FeedbackAttachmentMeta, FeedbackItem, FeedbackKind, FeedbackStatus };

export const MAX_FEEDBACK_FILES = 3;
export const MAX_FEEDBACK_FILE_BYTES = 3 * 1024 * 1024; // 3 MB per file
export const MAX_FEEDBACK_TOTAL_BYTES = 6 * 1024 * 1024; // 6 MB total
const CHUNK_RAW_BYTES = 350 * 1024; // ~467 KB base64 per D1 row (well under 1 MB D1 limit)

export const SAFE_INLINE_IMAGE_MIMES = new Set([
  "image/png",
  "image/jpeg",
  "image/webp",
  "image/gif",
]);

const ALLOWED_FILE_EXTENSIONS = new Set([
  ".png",
  ".jpg",
  ".jpeg",
  ".webp",
  ".gif",
  ".pdf",
  ".txt",
  ".md",
  ".csv",
  ".json",
  ".doc",
  ".docx",
  ".xls",
  ".xlsx",
  ".ppt",
  ".pptx",
  ".zip",
]);

export type FeedbackAttachmentInput = {
  filename: string;
  mimeType: string;
  bytes: Uint8Array;
};

type FeedbackRow = {
  id: string;
  app_id: string;
  created_at: string;
  locale: string;
  book_id: string;
  chapter_id: string;
  kind: FeedbackKind;
  body: string;
  page_path?: string | null;
  contact?: string | null;
  status: FeedbackStatus;
  env: FeedbackEnv;
  ip: string | null;
  location: string | null;
  session_id: string | null;
  visitor_id: string | null;
};

type AttachmentRow = {
  id: string;
  feedback_id: string;
  filename: string;
  mime_type: string;
  size_bytes: number;
  kind: "image" | "file";
  created_at: string;
};

type ChunkRow = {
  chunk_index: number;
  data_base64: string;
};

type D1Like = {
  prepare(query: string): {
    bind(...values: unknown[]): {
      run(): Promise<unknown>;
      first<T = Record<string, unknown>>(): Promise<T | null>;
      all<T>(): Promise<{ results?: T[] }>;
    };
  };
};

let writeChain: Promise<void> = Promise.resolve();
let schemaEnsured = false;

function withFileLock<T>(fn: () => Promise<T>): Promise<T> {
  const run = writeChain.then(fn, fn);
  writeChain = run.then(
    () => undefined,
    () => undefined,
  );
  return run;
}

export function sanitizeFilename(raw: string): string {
  const base = path.basename(String(raw || "file")).replace(/[\r\n\0/\\]+/g, "_").trim();
  const cleaned = base.replace(/[^\w.\-\u4e00-\u9fa5 ()[\]]+/g, "_").slice(0, 120);
  return cleaned || "attachment";
}

const IMAGE_EXTENSIONS = new Set([".png", ".jpg", ".jpeg", ".webp", ".gif"]);

const MIME_TO_IMAGE_EXT: Record<string, string> = {
  "image/png": ".png",
  "image/jpeg": ".jpg",
  "image/webp": ".webp",
  "image/gif": ".gif",
};

function detectSafeImageMime(bytes: Uint8Array): string | null {
  if (bytes.byteLength < 12) return null;
  // PNG: 89 50 4E 47 0D 0A 1A 0A
  if (
    bytes[0] === 0x89 &&
    bytes[1] === 0x50 &&
    bytes[2] === 0x4e &&
    bytes[3] === 0x47 &&
    bytes[4] === 0x0d &&
    bytes[5] === 0x0a &&
    bytes[6] === 0x1a &&
    bytes[7] === 0x0a
  ) {
    return "image/png";
  }
  // JPEG: FF D8 FF
  if (bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) {
    return "image/jpeg";
  }
  // GIF: GIF87a / GIF89a
  if (
    bytes[0] === 0x47 &&
    bytes[1] === 0x49 &&
    bytes[2] === 0x46 &&
    bytes[3] === 0x38 &&
    (bytes[4] === 0x37 || bytes[4] === 0x39) &&
    bytes[5] === 0x61
  ) {
    return "image/gif";
  }
  // WebP: RIFF....WEBP
  if (
    bytes[0] === 0x52 &&
    bytes[1] === 0x49 &&
    bytes[2] === 0x46 &&
    bytes[3] === 0x46 &&
    bytes[8] === 0x57 &&
    bytes[9] === 0x45 &&
    bytes[10] === 0x42 &&
    bytes[11] === 0x50
  ) {
    return "image/webp";
  }
  return null;
}

export function validateAttachmentFile(
  filename: string,
  mimeType: string,
  sizeBytes: number,
  bytes?: Uint8Array,
): { ok: true; kind: "image" | "file"; safeName: string; safeMime: string } | { ok: false; error: string } {
  if (sizeBytes <= 0) {
    return { ok: false, error: "附件内容为空" };
  }
  if (sizeBytes > MAX_FEEDBACK_FILE_BYTES) {
    return { ok: false, error: `单个附件不能超过 ${Math.round(MAX_FEEDBACK_FILE_BYTES / (1024 * 1024))} MB` };
  }
  let safeName = sanitizeFilename(filename);
  const ext = path.extname(safeName).toLowerCase();
  const normalizedMime = (mimeType || "").split(";")[0].trim().toLowerCase();

  // Pasted clipboard image without an extension: only allow known safe image MIMEs and append matching ext
  if (!ext) {
    if (!SAFE_INLINE_IMAGE_MIMES.has(normalizedMime)) {
      return {
        ok: false,
        error: `不支持的文件格式（${normalizedMime || "未知"}），支持常见图片、PDF、Office、TXT/MD/CSV/JSON/ZIP`,
      };
    }
    const detected = bytes ? detectSafeImageMime(bytes) : normalizedMime;
    if (!detected) {
      return { ok: false, error: "图片文件格式无效或已损坏" };
    }
    safeName = `${safeName}${MIME_TO_IMAGE_EXT[detected] || ".png"}`;
    return { ok: true, kind: "image", safeName, safeMime: detected };
  }

  if (!ALLOWED_FILE_EXTENSIONS.has(ext)) {
    return {
      ok: false,
      error: `不支持的文件格式（${ext}），支持常见图片、PDF、Office、TXT/MD/CSV/JSON/ZIP`,
    };
  }

  if (IMAGE_EXTENSIONS.has(ext)) {
    const inferredMime =
      ext === ".png"
        ? "image/png"
        : ext === ".webp"
          ? "image/webp"
          : ext === ".gif"
            ? "image/gif"
            : "image/jpeg";
    const detected = bytes ? detectSafeImageMime(bytes) : inferredMime;
    if (!detected) {
      return { ok: false, error: "图片文件格式无效或已损坏" };
    }
    return { ok: true, kind: "image", safeName, safeMime: detected };
  }

  const safeMime =
    normalizedMime &&
    !normalizedMime.includes("html") &&
    !normalizedMime.includes("javascript") &&
    !normalizedMime.includes("svg") &&
    !SAFE_INLINE_IMAGE_MIMES.has(normalizedMime)
      ? normalizedMime
      : "application/octet-stream";
  return { ok: true, kind: "file", safeName, safeMime };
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

async function ensureFeedbackSchema(db: D1Like): Promise<void> {
  if (schemaEnsured) return;
  try {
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
          page_path TEXT,
          contact TEXT,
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
    for (const col of ["page_path TEXT", "contact TEXT"]) {
      try {
        await db.prepare(`ALTER TABLE feedback_items ADD COLUMN ${col}`).bind().run();
      } catch {
        // column already exists
      }
    }
    await db
      .prepare(
        `CREATE TABLE IF NOT EXISTS feedback_attachments (
          id TEXT PRIMARY KEY,
          feedback_id TEXT NOT NULL,
          filename TEXT NOT NULL,
          mime_type TEXT NOT NULL,
          size_bytes INTEGER NOT NULL,
          kind TEXT NOT NULL DEFAULT 'file',
          created_at TEXT NOT NULL
        )`,
      )
      .bind()
      .run();
    await db
      .prepare(
        `CREATE TABLE IF NOT EXISTS feedback_attachment_chunks (
          attachment_id TEXT NOT NULL,
          chunk_index INTEGER NOT NULL,
          data_base64 TEXT NOT NULL,
          PRIMARY KEY (attachment_id, chunk_index)
        )`,
      )
      .bind()
      .run();
    schemaEnsured = true;
  } catch {
    // ignore; individual queries handle fallback
  }
}

function localFile(envName: string) {
  return path.join(process.cwd(), "data", `questions.${envName}.json`);
}

function localAttachmentsDir() {
  return path.join(process.cwd(), "data", "feedback-attachments");
}

function rowToItem(row: FeedbackRow, attachments?: FeedbackAttachmentMeta[]): FeedbackItem {
  return {
    id: row.id,
    appId: row.app_id,
    createdAt: row.created_at,
    locale: row.locale,
    bookId: row.book_id,
    chapterId: row.chapter_id,
    kind: row.kind,
    body: row.body,
    pagePath: row.page_path || undefined,
    contact: row.contact || undefined,
    status: row.status,
    env: row.env,
    ip: row.ip || undefined,
    location: row.location || undefined,
    sessionId: row.session_id || undefined,
    visitorId: row.visitor_id || undefined,
    ...(attachments && attachments.length ? { attachments } : {}),
  };
}

function attachmentRowToMeta(row: AttachmentRow): FeedbackAttachmentMeta {
  return {
    id: row.id,
    feedbackId: row.feedback_id,
    filename: row.filename,
    mimeType: row.mime_type,
    sizeBytes: Number(row.size_bytes) || 0,
    kind: row.kind === "image" ? "image" : "file",
    createdAt: row.created_at,
  };
}

async function getWebhookUrl(): Promise<string> {
  try {
    const { getCloudflareContext } = await import("@opennextjs/cloudflare");
    const { env } = await getCloudflareContext({ async: true });
    const cfUrl = (env as Record<string, unknown> | undefined)?.FEEDBACK_WEBHOOK_URL;
    if (typeof cfUrl === "string" && cfUrl.trim()) return cfUrl.trim();
  } catch {
    // non-Cloudflare runtime
  }
  return process.env.FEEDBACK_WEBHOOK_URL?.trim() || "";
}

async function notifyWebhook(item: FeedbackItem) {
  const url = await getWebhookUrl();
  if (!url) return;
  const tag = item.kind === "feedback" ? "用户反馈" : "Alan 手撕财报新反馈";
  const where = item.pagePath || `${item.bookId}/${item.chapterId}`;
  const attachHint = item.attachments?.length ? ` · ${item.attachments.length} 个附件` : "";
  const contactHint = item.contact ? `\n联系方式：${item.contact}` : "";
  const text = `[${tag}] ${where} (${item.location || "未知地域"} · ${item.ip || "-"}${attachHint})\n${item.body || "(仅附件)"}${contactHint}`;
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

async function scheduleWebhook(item: FeedbackItem): Promise<void> {
  const promise = notifyWebhook(item);
  try {
    const { getCloudflareContext } = await import("@opennextjs/cloudflare");
    const { ctx } = await getCloudflareContext({ async: true });
    if (ctx && typeof ctx.waitUntil === "function") {
      ctx.waitUntil(promise);
      return;
    }
  } catch {
    // non-Cloudflare runtime
  }
  void promise;
}

export async function createFeedback(input: {
  appId?: string;
  locale: string;
  bookId: string;
  chapterId: string;
  kind?: FeedbackKind;
  body: string;
  pagePath?: string;
  contact?: string;
  env: FeedbackEnv;
  ip?: string;
  location?: string;
  sessionId?: string;
  visitorId?: string;
  attachments?: FeedbackAttachmentInput[];
}): Promise<FeedbackItem> {
  const feedbackId = randomUUID();
  const createdAt = new Date().toISOString();

  const preparedAttachments: Array<{ meta: FeedbackAttachmentMeta; bytes: Uint8Array }> = [];
  for (const file of input.attachments ?? []) {
    const check = validateAttachmentFile(file.filename, file.mimeType, file.bytes.byteLength, file.bytes);
    if (!check.ok) {
      throw new Error(check.error);
    }
    preparedAttachments.push({
      meta: {
        id: randomUUID(),
        feedbackId,
        filename: check.safeName,
        mimeType: check.safeMime,
        sizeBytes: file.bytes.byteLength,
        kind: check.kind,
        createdAt,
      },
      bytes: file.bytes,
    });
  }

  const item: FeedbackItem = {
    id: feedbackId,
    appId: input.appId || "research",
    createdAt,
    locale: input.locale,
    bookId: input.bookId,
    chapterId: input.chapterId,
    kind: input.kind || "question",
    body: input.body,
    pagePath: input.pagePath,
    contact: input.contact,
    status: "new",
    env: input.env,
    ip: input.ip,
    location: input.location,
    sessionId: input.sessionId,
    visitorId: input.visitorId,
    ...(preparedAttachments.length ? { attachments: preparedAttachments.map((a) => a.meta) } : {}),
  };

  const db = await feedbackDatabase();
  if (db) {
    await ensureFeedbackSchema(db);
    await db
      .prepare(
        `INSERT INTO feedback_items
         (id, app_id, created_at, locale, book_id, chapter_id, kind, body, page_path, contact, status, env, ip, location, session_id, visitor_id)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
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
        item.pagePath ?? null,
        item.contact ?? null,
        item.status,
        item.env,
        item.ip ?? null,
        item.location ?? null,
        item.sessionId ?? null,
        item.visitorId ?? null,
      )
      .run();

    for (const att of preparedAttachments) {
      await db
        .prepare(
          `INSERT INTO feedback_attachments (id, feedback_id, filename, mime_type, size_bytes, kind, created_at)
           VALUES (?, ?, ?, ?, ?, ?, ?)`,
        )
        .bind(
          att.meta.id,
          att.meta.feedbackId,
          att.meta.filename,
          att.meta.mimeType,
          att.meta.sizeBytes,
          att.meta.kind,
          att.meta.createdAt,
        )
        .run();

      const totalChunks = Math.max(1, Math.ceil(att.bytes.byteLength / CHUNK_RAW_BYTES));
      for (let i = 0; i < totalChunks; i++) {
        const slice = att.bytes.subarray(i * CHUNK_RAW_BYTES, (i + 1) * CHUNK_RAW_BYTES);
        const b64 = Buffer.from(slice).toString("base64");
        await db
          .prepare(
            `INSERT INTO feedback_attachment_chunks (attachment_id, chunk_index, data_base64)
             VALUES (?, ?, ?)`,
          )
          .bind(att.meta.id, i, b64)
          .run();
      }
    }

    await scheduleWebhook(item);
    return item;
  }

  // Local dev fallback: write attachment binaries + append JSON metadata
  if (preparedAttachments.length) {
    const dir = localAttachmentsDir();
    await fs.mkdir(dir, { recursive: true });
    for (const att of preparedAttachments) {
      await fs.writeFile(path.join(dir, `${att.meta.id}.bin`), att.bytes);
      await fs.writeFile(path.join(dir, `${att.meta.id}.json`), JSON.stringify(att.meta, null, 2), "utf8");
    }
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
  await scheduleWebhook(item);
  return item;
}

export async function listFeedback(limit = 100): Promise<FeedbackItem[]> {
  const db = await feedbackDatabase();
  if (db) {
    await ensureFeedbackSchema(db);
    try {
      const result = await db
        .prepare(
          `SELECT id, app_id, created_at, locale, book_id, chapter_id, kind, body, page_path, contact, status, env, ip, location, session_id, visitor_id
           FROM feedback_items
           ORDER BY created_at DESC
           LIMIT ?`,
        )
        .bind(limit)
        .all<FeedbackRow>();
      const rows = result.results ?? [];
      if (!rows.length) return [];

      const byFeedback = new Map<string, FeedbackAttachmentMeta[]>();
      try {
        const ids = rows.map((r) => r.id);
        const BATCH_SIZE = 50;
        for (let i = 0; i < ids.length; i += BATCH_SIZE) {
          const batch = ids.slice(i, i + BATCH_SIZE);
          const placeholders = batch.map(() => "?").join(", ");
          const attRes = await db
            .prepare(
              `SELECT id, feedback_id, filename, mime_type, size_bytes, kind, created_at
               FROM feedback_attachments
               WHERE feedback_id IN (${placeholders})
               ORDER BY created_at ASC`,
            )
            .bind(...batch)
            .all<AttachmentRow>();
          for (const att of attRes.results ?? []) {
            const list = byFeedback.get(att.feedback_id) ?? [];
            list.push(attachmentRowToMeta(att));
            byFeedback.set(att.feedback_id, list);
          }
        }
      } catch {
        // attachments table may not exist yet
      }

      return rows.map((row) => rowToItem(row, byFeedback.get(row.id)));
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

export async function getFeedbackAttachment(
  id: string,
): Promise<{ meta: FeedbackAttachmentMeta; bytes: Uint8Array } | null> {
  if (!/^[a-f0-9-]{16,64}$/i.test(id)) return null;

  const db = await feedbackDatabase();
  if (db) {
    await ensureFeedbackSchema(db);
    const metaRow = await db
      .prepare(
        `SELECT id, feedback_id, filename, mime_type, size_bytes, kind, created_at
         FROM feedback_attachments
         WHERE id = ?`,
      )
      .bind(id)
      .first<AttachmentRow>();
    if (!metaRow) return null;

    const chunksRes = await db
      .prepare(
        `SELECT chunk_index, data_base64
         FROM feedback_attachment_chunks
         WHERE attachment_id = ?
         ORDER BY chunk_index ASC`,
      )
      .bind(id)
      .all<ChunkRow>();
    const buffers = (chunksRes.results ?? []).map((c) => Buffer.from(c.data_base64, "base64"));
    const bytes = new Uint8Array(Buffer.concat(buffers));
    return { meta: attachmentRowToMeta(metaRow), bytes };
  }

  const dir = localAttachmentsDir();
  try {
    const [metaRaw, bin] = await Promise.all([
      fs.readFile(path.join(dir, `${id}.json`), "utf8"),
      fs.readFile(path.join(dir, `${id}.bin`)),
    ]);
    const meta = JSON.parse(metaRaw) as FeedbackAttachmentMeta;
    return { meta, bytes: new Uint8Array(bin) };
  } catch {
    return null;
  }
}

export async function updateFeedbackStatus(id: string, status: FeedbackStatus): Promise<boolean> {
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
