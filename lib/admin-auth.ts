import { promises as fs } from "fs";
import path from "path";

export const ADMIN_ACCOUNTS = {
  zhangshuai: {
    username: "zhangshuai",
    email: "alanzhangshuai8413@gmail.com",
  },
  zhangqingyan: {
    username: "zhangqingyan",
    email: "zhangqingyan2240@gmail.com",
  },
} as const;

export type AdminUsername = keyof typeof ADMIN_ACCOUNTS;
export const ALLOWED_ADMIN_USERS = Object.keys(ADMIN_ACCOUNTS) as AdminUsername[];

const PBKDF2_ITERATIONS = 100_000;
const SESSION_COOKIE_NAME = "admin_session";
const SESSION_MAX_AGE_SEC = 7 * 24 * 60 * 60;
const CODE_TTL_MS = 10 * 60 * 1000;
const CODE_COOLDOWN_MS = 60 * 1000;
const CODE_MAX_ATTEMPTS = 5;
const DEFAULT_EMAIL_FROM = "Alan Design <noreply@alan-design.win>";
const LOCAL_AUTH_FILE = path.join(process.cwd(), "data", "admin-users.json");

type D1Statement = {
  bind(...values: unknown[]): {
    first<T = Record<string, unknown>>(): Promise<T | null>;
    run(): Promise<unknown>;
  };
  first<T = Record<string, unknown>>(): Promise<T | null>;
  run(): Promise<unknown>;
};

type D1DatabaseLike = {
  prepare(query: string): D1Statement;
};

type AdminUserRow = {
  username: string;
  password_hash: string;
  password_salt: string;
  password_version: number;
  is_default_password: number;
  updated_at: number;
};

type VerificationCodeRow = {
  id: string;
  username: string;
  purpose: string;
  code_hash: string;
  code_salt: string;
  expires_at: number;
  attempts: number;
  used_at: number | null;
  created_at: number;
};

type LocalAuthStore = {
  sessionSecret?: string;
  users: Record<string, AdminUserRow>;
  codes: VerificationCodeRow[];
};

export type AdminSession = {
  username: AdminUsername;
  email: string;
  maskedEmail: string;
  version: number;
  isDefaultPassword: boolean;
};

const encoder = new TextEncoder();

export function isAllowedAdminUser(username: string): username is AdminUsername {
  return Object.prototype.hasOwnProperty.call(ADMIN_ACCOUNTS, username);
}

export function getAdminEmail(username: AdminUsername): string {
  return ADMIN_ACCOUNTS[username].email;
}

export function maskEmail(email: string): string {
  const [local, domain] = email.split("@");
  if (!local || !domain) return email;
  if (local.length <= 3) return `${local[0] ?? "*"}***@${domain}`;
  return `${local.slice(0, 3)}***${local.slice(-2)}@${domain}`;
}

function bytesToHex(bytes: ArrayBuffer | Uint8Array): string {
  const view = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes);
  return Array.from(view, (b) => b.toString(16).padStart(2, "0")).join("");
}

function hexToBytes(hex: string): Uint8Array | null {
  if (!/^[a-f0-9]+$/i.test(hex) || hex.length % 2 !== 0) return null;
  const out = new Uint8Array(hex.length / 2);
  for (let i = 0; i < out.length; i++) {
    out[i] = parseInt(hex.slice(i * 2, i * 2 + 2), 16);
  }
  return out;
}

function constantTimeEqual(a: string, b: string): boolean {
  const bufA = encoder.encode(a);
  const bufB = encoder.encode(b);
  const maxLen = Math.max(bufA.length, bufB.length);
  let diff = bufA.length ^ bufB.length;
  for (let i = 0; i < maxLen; i++) {
    diff |= (bufA[i] ?? 0) ^ (bufB[i] ?? 0);
  }
  return diff === 0;
}

function randomHex(byteLength: number): string {
  const bytes = new Uint8Array(byteLength);
  crypto.getRandomValues(bytes);
  return bytesToHex(bytes);
}

function generateSixDigitCode(): string {
  const buf = new Uint32Array(1);
  crypto.getRandomValues(buf);
  return String(buf[0] % 1_000_000).padStart(6, "0");
}

async function sha256Hex(input: string): Promise<string> {
  const digest = await crypto.subtle.digest("SHA-256", encoder.encode(input));
  return bytesToHex(digest);
}

async function derivePasswordHash(password: string, saltHex: string): Promise<string> {
  const saltBytes = hexToBytes(saltHex);
  if (!saltBytes) throw new Error("invalid salt");
  const keyMaterial = await crypto.subtle.importKey(
    "raw",
    encoder.encode(password),
    "PBKDF2",
    false,
    ["deriveBits"],
  );
  const bits = await crypto.subtle.deriveBits(
    {
      name: "PBKDF2",
      salt: saltBytes as BufferSource,
      iterations: PBKDF2_ITERATIONS,
      hash: "SHA-256",
    },
    keyMaterial,
    256,
  );
  return bytesToHex(bits);
}

async function hashPassword(password: string): Promise<{ hash: string; salt: string }> {
  const salt = randomHex(16);
  const hash = await derivePasswordHash(password, salt);
  return { hash, salt };
}

async function verifyPasswordHash(password: string, saltHex: string, expectedHashHex: string): Promise<boolean> {
  try {
    const derived = await derivePasswordHash(password, saltHex);
    return constantTimeEqual(derived, expectedHashHex);
  } catch {
    return false;
  }
}

async function getCloudflareEnv(): Promise<Record<string, unknown> | null> {
  try {
    const { getCloudflareContext } = await import("@opennextjs/cloudflare");
    const { env } = await getCloudflareContext({ async: true });
    return (env as Record<string, unknown>) ?? null;
  } catch {
    return null;
  }
}

async function getEnvString(key: string): Promise<string> {
  const env = await getCloudflareEnv();
  const fromCf = typeof env?.[key] === "string" ? (env[key] as string) : "";
  return fromCf || process.env[key] || "";
}

let tablesEnsured = false;

async function getAuthDb(): Promise<D1DatabaseLike | null> {
  const env = await getCloudflareEnv();
  const db = (env?.AUTH_DB ?? env?.ANALYTICS_DB) as D1DatabaseLike | undefined;
  if (!db) return null;
  if (!tablesEnsured) {
    try {
      await db
        .prepare(
          `CREATE TABLE IF NOT EXISTS admin_users (
            username TEXT PRIMARY KEY,
            password_hash TEXT NOT NULL,
            password_salt TEXT NOT NULL,
            password_version INTEGER NOT NULL DEFAULT 1,
            is_default_password INTEGER NOT NULL DEFAULT 1,
            updated_at INTEGER NOT NULL
          )`,
        )
        .run();
      await db
        .prepare(
          `CREATE TABLE IF NOT EXISTS admin_meta (
            key TEXT PRIMARY KEY,
            value TEXT NOT NULL
          )`,
        )
        .run();
      await db
        .prepare(
          `CREATE TABLE IF NOT EXISTS admin_verification_codes (
            id TEXT PRIMARY KEY,
            username TEXT NOT NULL,
            purpose TEXT NOT NULL,
            code_hash TEXT NOT NULL,
            code_salt TEXT NOT NULL,
            expires_at INTEGER NOT NULL,
            attempts INTEGER NOT NULL DEFAULT 0,
            used_at INTEGER,
            created_at INTEGER NOT NULL
          )`,
        )
        .run();
      tablesEnsured = true;
    } catch {
      // Tables may already exist via migration
    }
  }
  return db;
}

async function readLocalStore(): Promise<LocalAuthStore> {
  try {
    const raw = await fs.readFile(LOCAL_AUTH_FILE, "utf8");
    const parsed = JSON.parse(raw) as Partial<LocalAuthStore>;
    return {
      sessionSecret: typeof parsed?.sessionSecret === "string" ? parsed.sessionSecret : undefined,
      users: parsed?.users && typeof parsed.users === "object" ? parsed.users : {},
      codes: Array.isArray(parsed?.codes) ? parsed.codes : [],
    };
  } catch {
    return { users: {}, codes: [] };
  }
}

async function writeLocalStore(store: LocalAuthStore): Promise<void> {
  await fs.mkdir(path.dirname(LOCAL_AUTH_FILE), { recursive: true });
  const tmp = `${LOCAL_AUTH_FILE}.tmp`;
  await fs.writeFile(tmp, JSON.stringify(store, null, 2), "utf8");
  await fs.rename(tmp, LOCAL_AUTH_FILE);
}

async function getInitialPassword(): Promise<string> {
  return (await getEnvString("ADMIN_INITIAL_PASSWORD")).trim();
}

async function getSessionSecret(): Promise<string> {
  const fromEnv = await getEnvString("SESSION_SECRET");
  if (fromEnv.length >= 16) return fromEnv;

  const db = await getAuthDb();
  if (db) {
    const row = await db.prepare("SELECT value FROM admin_meta WHERE key = ?").bind("session_secret").first<{ value: string }>();
    if (row?.value && row.value.length >= 32) return row.value;
    const generated = randomHex(32);
    await db
      .prepare("INSERT OR IGNORE INTO admin_meta (key, value) VALUES (?, ?)")
      .bind("session_secret", generated)
      .run();
    const saved = await db.prepare("SELECT value FROM admin_meta WHERE key = ?").bind("session_secret").first<{ value: string }>();
    return saved?.value || generated;
  }

  const store = await readLocalStore();
  if (store.sessionSecret && store.sessionSecret.length >= 32) return store.sessionSecret;
  store.sessionSecret = randomHex(32);
  await writeLocalStore(store);
  return store.sessionSecret;
}

async function getUserRow(username: AdminUsername): Promise<AdminUserRow | null> {
  const db = await getAuthDb();
  if (db) {
    return db
      .prepare(
        "SELECT username, password_hash, password_salt, password_version, is_default_password, updated_at FROM admin_users WHERE username = ?",
      )
      .bind(username)
      .first<AdminUserRow>();
  }
  const store = await readLocalStore();
  return store.users[username] ?? null;
}

async function upsertUserRow(row: AdminUserRow): Promise<void> {
  const db = await getAuthDb();
  if (db) {
    await db
      .prepare(
        `INSERT INTO admin_users (username, password_hash, password_salt, password_version, is_default_password, updated_at)
         VALUES (?, ?, ?, ?, ?, ?)
         ON CONFLICT(username) DO UPDATE SET
           password_hash = excluded.password_hash,
           password_salt = excluded.password_salt,
           password_version = excluded.password_version,
           is_default_password = excluded.is_default_password,
           updated_at = excluded.updated_at`,
      )
      .bind(
        row.username,
        row.password_hash,
        row.password_salt,
        row.password_version,
        row.is_default_password,
        row.updated_at,
      )
      .run();
    return;
  }
  const store = await readLocalStore();
  store.users[row.username] = row;
  await writeLocalStore(store);
}

async function signSessionPayload(payload: string): Promise<string> {
  const secret = await getSessionSecret();
  const key = await crypto.subtle.importKey(
    "raw",
    encoder.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const sig = await crypto.subtle.sign("HMAC", key, encoder.encode(payload));
  return bytesToHex(sig);
}

async function verifySessionPayload(payload: string, sigHex: string): Promise<boolean> {
  const sigBytes = hexToBytes(sigHex);
  if (!sigBytes) return false;
  const secret = await getSessionSecret();
  const key = await crypto.subtle.importKey(
    "raw",
    encoder.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["verify"],
  );
  return crypto.subtle.verify("HMAC", key, sigBytes as BufferSource, encoder.encode(payload));
}

function isHttpsRequest(request: Request): boolean {
  const proto = request.headers.get("x-forwarded-proto");
  if (proto) return proto.split(",")[0].trim().toLowerCase() === "https";
  try {
    return new URL(request.url).protocol === "https:";
  } catch {
    return true;
  }
}

function readCookie(request: Request, name: string): string {
  const header = request.headers.get("cookie") || "";
  for (const part of header.split(";")) {
    const idx = part.indexOf("=");
    if (idx < 0) continue;
    const key = part.slice(0, idx).trim();
    if (key === name) {
      return decodeURIComponent(part.slice(idx + 1).trim());
    }
  }
  return "";
}

export { isSameOriginRequest } from "@/lib/http";

export async function createSessionCookie(
  username: AdminUsername,
  version: number,
  request: Request,
): Promise<string> {
  const expiry = String(Date.now() + SESSION_MAX_AGE_SEC * 1000);
  const payload = `admin-session:${username}:${version}:${expiry}`;
  const mac = await signSessionPayload(payload);
  const token = `${username}.${version}.${expiry}.${mac}`;
  const secure = isHttpsRequest(request) ? "; Secure" : "";
  return `${SESSION_COOKIE_NAME}=${encodeURIComponent(token)}; HttpOnly; SameSite=Strict; Path=/; Max-Age=${SESSION_MAX_AGE_SEC}${secure}`;
}

export function clearSessionCookie(request: Request): string {
  const secure = isHttpsRequest(request) ? "; Secure" : "";
  return `${SESSION_COOKIE_NAME}=; HttpOnly; SameSite=Strict; Path=/; Max-Age=0${secure}`;
}

export async function authenticateAdmin(
  rawUsername: string,
  password: string,
): Promise<{ ok: true; session: AdminSession } | { ok: false; error: string }> {
  const username = rawUsername.trim().toLowerCase();
  if (!isAllowedAdminUser(username) || typeof password !== "string" || !password) {
    return { ok: false, error: "账号或密码不对" };
  }

  const email = getAdminEmail(username);
  let row = await getUserRow(username);
  if (!row) {
    const initial = await getInitialPassword();
    if (!initial || !constantTimeEqual(password, initial)) {
      return { ok: false, error: "账号或密码不对" };
    }
    const { hash, salt } = await hashPassword(password);
    row = {
      username,
      password_hash: hash,
      password_salt: salt,
      password_version: 1,
      is_default_password: 1,
      updated_at: Date.now(),
    };
    await upsertUserRow(row);
    return {
      ok: true,
      session: {
        username,
        email,
        maskedEmail: maskEmail(email),
        version: row.password_version,
        isDefaultPassword: true,
      },
    };
  }

  const valid = await verifyPasswordHash(password, row.password_salt, row.password_hash);
  if (!valid) {
    return { ok: false, error: "账号或密码不对" };
  }
  return {
    ok: true,
    session: {
      username,
      email,
      maskedEmail: maskEmail(email),
      version: Number(row.password_version) || 1,
      isDefaultPassword: Number(row.is_default_password) === 1,
    },
  };
}

export async function getAdminSession(request: Request): Promise<AdminSession | null> {
  const raw = readCookie(request, SESSION_COOKIE_NAME);
  if (!raw) return null;
  const match = raw.match(/^([a-z0-9_-]+)\.(\d+)\.(\d{13})\.([a-f0-9]{64})$/);
  if (!match) return null;
  const [, username, versionStr, expiryStr, mac] = match;
  if (!isAllowedAdminUser(username)) return null;
  if (Number(expiryStr) <= Date.now()) return null;

  const version = Number(versionStr);
  const payload = `admin-session:${username}:${version}:${expiryStr}`;
  const validSig = await verifySessionPayload(payload, mac);
  if (!validSig) return null;

  const row = await getUserRow(username);
  const currentVersion = row ? Number(row.password_version) || 1 : 1;
  if (currentVersion !== version) return null;

  const email = getAdminEmail(username);
  return {
    username,
    email,
    maskedEmail: maskEmail(email),
    version,
    isDefaultPassword: row ? Number(row.is_default_password) === 1 : true,
  };
}

const MIN_MCP_TOKEN_LENGTH = 24;

export function verifyBearerToken(authHeader: string | null, configuredToken: string): boolean {
  const expected = typeof configuredToken === "string" ? configuredToken.trim() : "";
  if (expected.length < MIN_MCP_TOKEN_LENGTH) return false;
  if (typeof authHeader !== "string") return false;
  const match = authHeader.match(/^Bearer\s+([^\s]+)$/i);
  if (!match) return false;
  return constantTimeEqual(match[1], expected);
}

export async function isBearerTokenRequest(request: Request): Promise<boolean> {
  const expected = await getEnvString("MCP_API_TOKEN");
  if (!expected) return false;
  return verifyBearerToken(request.headers.get("authorization"), expected);
}

export async function isAdminRequest(request: Request): Promise<boolean> {
  if (await isBearerTokenRequest(request)) return true;

  const session = await getAdminSession(request);
  if (session) return true;

  const expected = await getEnvString("ADMIN_PASSWORD");
  const provided = request.headers.get("x-admin-password") ?? "";
  if (expected && provided) {
    return constantTimeEqual(provided, expected);
  }
  return false;
}

async function sendVerificationEmail(to: string, username: AdminUsername, code: string): Promise<{ ok: true; devCode?: string } | { ok: false; status: number; error: string }> {
  const resendApiKey = await getEnvString("RESEND_API_KEY");
  const from = (await getEnvString("EMAIL_FROM")) || DEFAULT_EMAIL_FROM;
  const appEnv = (await getEnvString("APP_ENV")) || "development";

  if (!resendApiKey) {
    if (appEnv !== "production") {
      console.log(`[admin-auth] Dev verification code for ${username} (${to}): ${code}`);
      return { ok: true, devCode: code };
    }
    return {
      ok: false,
      status: 503,
      error: "尚未配置邮件发信服务（请在 Cloudflare Secrets 配置 RESEND_API_KEY）",
    };
  }

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        subject: "【Alan Design 管理后台】修改密码验证码",
        text: `你好 ${username}：\n\n你正在修改 Alan Design 管理后台（admin / monitor 共用账号）的登录密码。\n\n你的 6 位邮箱验证码为：${code}\n\n验证码 10 分钟内有效，请勿泄露给他人。如非本人操作，请忽略此邮件。`,
      }),
    });
    if (!res.ok) {
      const detail = await res.text().catch(() => "");
      console.error("[admin-auth] Resend error:", res.status, detail.slice(0, 300));
      return { ok: false, status: 502, error: "验证码邮件发送失败，请检查发信配置后重试" };
    }
    return { ok: true };
  } catch (err) {
    console.error("[admin-auth] Resend fetch failed:", err);
    return { ok: false, status: 502, error: "验证码邮件发送失败，请稍后重试" };
  }
}

export async function requestPasswordChangeCode(
  username: AdminUsername,
): Promise<{ ok: true; maskedEmail: string; devCode?: string } | { ok: false; status: number; error: string }> {
  const now = Date.now();
  const purpose = "change_password";
  const db = await getAuthDb();

  if (db) {
    const latest = await db
      .prepare(
        "SELECT created_at FROM admin_verification_codes WHERE username = ? AND purpose = ? ORDER BY created_at DESC LIMIT 1",
      )
      .bind(username, purpose)
      .first<{ created_at: number }>();
    if (latest && now - Number(latest.created_at) < CODE_COOLDOWN_MS) {
      const waitSec = Math.ceil((CODE_COOLDOWN_MS - (now - Number(latest.created_at))) / 1000);
      return { ok: false, status: 429, error: `发送太频繁，请 ${waitSec} 秒后再试` };
    }
  } else {
    const store = await readLocalStore();
    const latest = store.codes
      .filter((c) => c.username === username && c.purpose === purpose)
      .sort((a, b) => b.created_at - a.created_at)[0];
    if (latest && now - latest.created_at < CODE_COOLDOWN_MS) {
      const waitSec = Math.ceil((CODE_COOLDOWN_MS - (now - latest.created_at)) / 1000);
      return { ok: false, status: 429, error: `发送太频繁，请 ${waitSec} 秒后再试` };
    }
  }

  const code = generateSixDigitCode();
  const salt = randomHex(16);
  const codeHash = await sha256Hex(`${salt}:${code}`);
  const email = getAdminEmail(username);

  const sent = await sendVerificationEmail(email, username, code);
  if (!sent.ok) return sent;

  const record: VerificationCodeRow = {
    id: randomHex(16),
    username,
    purpose,
    code_hash: codeHash,
    code_salt: salt,
    expires_at: now + CODE_TTL_MS,
    attempts: 0,
    used_at: null,
    created_at: now,
  };

  if (db) {
    await db.prepare("DELETE FROM admin_verification_codes WHERE expires_at <= ?").bind(now).run();
    await db
      .prepare("UPDATE admin_verification_codes SET used_at = ? WHERE username = ? AND purpose = ? AND used_at IS NULL")
      .bind(now, username, purpose)
      .run();
    await db
      .prepare(
        `INSERT INTO admin_verification_codes (id, username, purpose, code_hash, code_salt, expires_at, attempts, used_at, created_at)
         VALUES (?, ?, ?, ?, ?, ?, 0, NULL, ?)`,
      )
      .bind(
        record.id,
        record.username,
        record.purpose,
        record.code_hash,
        record.code_salt,
        record.expires_at,
        record.created_at,
      )
      .run();
  } else {
    const store = await readLocalStore();
    store.codes = store.codes
      .filter((c) => c.expires_at > now)
      .map((c) => (c.username === username && c.purpose === purpose && c.used_at === null ? { ...c, used_at: now } : c));
    store.codes.push(record);
    await writeLocalStore(store);
  }

  return {
    ok: true,
    maskedEmail: maskEmail(email),
    ...(sent.devCode ? { devCode: sent.devCode } : {}),
  };
}

async function consumeVerificationCode(
  username: AdminUsername,
  purpose: string,
  rawCode: string,
): Promise<{ ok: true } | { ok: false; error: string }> {
  const code = rawCode.trim();
  if (!/^\d{6}$/.test(code)) {
    return { ok: false, error: "请输入 6 位数字邮箱验证码" };
  }

  const now = Date.now();
  const db = await getAuthDb();

  if (db) {
    const row = await db
      .prepare(
        `SELECT id, username, purpose, code_hash, code_salt, expires_at, attempts, used_at, created_at
         FROM admin_verification_codes
         WHERE username = ? AND purpose = ? AND used_at IS NULL AND expires_at > ?
         ORDER BY created_at DESC LIMIT 1`,
      )
      .bind(username, purpose, now)
      .first<VerificationCodeRow>();
    if (!row) {
      return { ok: false, error: "验证码不存在或已过期，请重新获取" };
    }
    if (Number(row.attempts) >= CODE_MAX_ATTEMPTS) {
      return { ok: false, error: "验证码输错次数过多，请重新获取" };
    }
    const candidateHash = await sha256Hex(`${row.code_salt}:${code}`);
    if (!constantTimeEqual(candidateHash, row.code_hash)) {
      await db
        .prepare("UPDATE admin_verification_codes SET attempts = attempts + 1 WHERE id = ?")
        .bind(row.id)
        .run();
      return { ok: false, error: "邮箱验证码不对" };
    }
    await db
      .prepare("UPDATE admin_verification_codes SET used_at = ? WHERE id = ?")
      .bind(now, row.id)
      .run();
    return { ok: true };
  }

  const store = await readLocalStore();
  const row = store.codes
    .filter((c) => c.username === username && c.purpose === purpose && c.used_at === null && c.expires_at > now)
    .sort((a, b) => b.created_at - a.created_at)[0];
  if (!row) {
    return { ok: false, error: "验证码不存在或已过期，请重新获取" };
  }
  if (row.attempts >= CODE_MAX_ATTEMPTS) {
    return { ok: false, error: "验证码输错次数过多，请重新获取" };
  }
  const candidateHash = await sha256Hex(`${row.code_salt}:${code}`);
  if (!constantTimeEqual(candidateHash, row.code_hash)) {
    row.attempts += 1;
    await writeLocalStore(store);
    return { ok: false, error: "邮箱验证码不对" };
  }
  row.used_at = now;
  await writeLocalStore(store);
  return { ok: true };
}

export async function changeAdminPassword(
  username: AdminUsername,
  currentPassword: string,
  newPassword: string,
  verificationCode: string,
): Promise<{ ok: true; version: number } | { ok: false; error: string }> {
  if (typeof newPassword !== "string" || newPassword.length < 6 || newPassword.length > 128) {
    return { ok: false, error: "新密码长度需在 6 到 128 位之间" };
  }
  if (currentPassword === newPassword) {
    return { ok: false, error: "新密码不能与当前密码相同" };
  }

  const existing = await getUserRow(username);
  if (existing) {
    const valid = await verifyPasswordHash(currentPassword, existing.password_salt, existing.password_hash);
    if (!valid) {
      return { ok: false, error: "当前密码不对" };
    }
  } else {
    const initial = await getInitialPassword();
    if (!initial || !constantTimeEqual(currentPassword, initial)) {
      return { ok: false, error: "当前密码不对" };
    }
  }

  const verified = await consumeVerificationCode(username, "change_password", verificationCode);
  if (!verified.ok) return verified;

  const { hash, salt } = await hashPassword(newPassword);
  const nextVersion = (existing ? Number(existing.password_version) || 1 : 1) + 1;
  await upsertUserRow({
    username,
    password_hash: hash,
    password_salt: salt,
    password_version: nextVersion,
    is_default_password: 0,
    updated_at: Date.now(),
  });
  return { ok: true, version: nextVersion };
}
