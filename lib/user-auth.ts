import { promises as fs } from "fs";
import path from "path";

export const USER_SESSION_COOKIE = "cl_user_session";
export const GUEST_ID_COOKIE = "cl_guest_id";
export const OAUTH_STATE_COOKIE = "cl_google_oauth_state";

const SESSION_MAX_AGE_SEC = 30 * 24 * 60 * 60; // 30 days
const GUEST_COOKIE_MAX_AGE_SEC = 365 * 24 * 60 * 60; // 1 year
const OAUTH_STATE_MAX_AGE_SEC = 10 * 60; // 10 minutes
const LOCAL_USERS_FILE = path.join(process.cwd(), "data", "users.json");

const UUID_V4_RE =
  /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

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

type UserRow = {
  id: string;
  is_guest: number;
  email: string | null;
  name: string | null;
  avatar_url: string | null;
  status: string;
  created_at: number;
  updated_at: number;
  last_seen_at: number;
};

type UserIdentityRow = {
  id: string;
  user_id: string;
  provider: string;
  provider_user_id: string;
  email: string | null;
  created_at: number;
};

type UserSessionRow = {
  id: string;
  user_id: string;
  token_hash: string;
  expires_at: number;
  created_at: number;
  last_used_at: number;
};

type LocalUserStore = {
  users: Record<string, UserRow>;
  identities: UserIdentityRow[];
  sessions: UserSessionRow[];
};

export type PublicUser = {
  id: string;
  isGuest: boolean;
  email: string | null;
  name: string | null;
  avatarUrl: string | null;
  status: string;
  createdAt: number;
};

export type GoogleOAuthConfig = {
  clientId: string;
  clientSecret: string;
  redirectUri: string;
};

export type GoogleProfile = {
  sub: string;
  email: string | null;
  emailVerified: boolean;
  name: string | null;
  picture: string | null;
};

export type OAuthStatePayload = {
  state: string;
  codeVerifier: string;
  returnTo: string;
  exp: number;
};

const encoder = new TextEncoder();

export function isValidUuid(value: string | null | undefined): value is string {
  return Boolean(value && UUID_V4_RE.test(value));
}

export function generateUuid(): string {
  return crypto.randomUUID();
}

export function sanitizeReturnTo(value: string | null | undefined, fallback = "/zh"): string {
  if (!value) return fallback;
  const trimmed = value.trim();
  if (!trimmed.startsWith("/") || trimmed.startsWith("//") || trimmed.includes("\\")) {
    return fallback;
  }
  return trimmed;
}

function bytesToHex(bytes: ArrayBuffer | Uint8Array): string {
  const view = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes);
  return Array.from(view, (b) => b.toString(16).padStart(2, "0")).join("");
}

function bytesToBase64Url(bytes: ArrayBuffer | Uint8Array): string {
  const view = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes);
  let binary = "";
  for (let i = 0; i < view.length; i++) {
    binary += String.fromCharCode(view[i]);
  }
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}

function base64UrlToString(input: string): string | null {
  try {
    const padded = input.replace(/-/g, "+").replace(/_/g, "/") + "=".repeat((4 - (input.length % 4)) % 4);
    const binary = atob(padded);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
      bytes[i] = binary.charCodeAt(i);
    }
    return new TextDecoder().decode(bytes);
  } catch {
    return null;
  }
}

function randomHex(byteLength: number): string {
  const bytes = new Uint8Array(byteLength);
  crypto.getRandomValues(bytes);
  return bytesToHex(bytes);
}

function randomBase64Url(byteLength: number): string {
  const bytes = new Uint8Array(byteLength);
  crypto.getRandomValues(bytes);
  return bytesToBase64Url(bytes);
}

async function sha256Hex(input: string): Promise<string> {
  const digest = await crypto.subtle.digest("SHA-256", encoder.encode(input));
  return bytesToHex(digest);
}

async function sha256Base64Url(input: string): Promise<string> {
  const digest = await crypto.subtle.digest("SHA-256", encoder.encode(input));
  return bytesToBase64Url(digest);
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

async function hmacSignBase64Url(secret: string, data: string): Promise<string> {
  const key = await crypto.subtle.importKey(
    "raw",
    encoder.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const sig = await crypto.subtle.sign("HMAC", key, encoder.encode(data));
  return bytesToBase64Url(sig);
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

async function getEnvVar(name: string): Promise<string | undefined> {
  const cfEnv = await getCloudflareEnv();
  const cfVal = cfEnv?.[name];
  if (typeof cfVal === "string" && cfVal.trim()) return cfVal.trim();
  const nodeVal = process.env[name];
  if (typeof nodeVal === "string" && nodeVal.trim()) return nodeVal.trim();
  return undefined;
}

async function getD1(): Promise<D1DatabaseLike | null> {
  const cfEnv = await getCloudflareEnv();
  const db = cfEnv?.ANALYTICS_DB as D1DatabaseLike | undefined;
  return db ?? null;
}

let tablesEnsured = false;

async function ensureUserTables(db: D1DatabaseLike): Promise<void> {
  if (tablesEnsured) return;
  try {
    await db
      .prepare(
        `CREATE TABLE IF NOT EXISTS users (
          id TEXT PRIMARY KEY,
          is_guest INTEGER NOT NULL DEFAULT 1,
          email TEXT,
          name TEXT,
          avatar_url TEXT,
          status TEXT NOT NULL DEFAULT 'active',
          created_at INTEGER NOT NULL,
          updated_at INTEGER NOT NULL,
          last_seen_at INTEGER NOT NULL
        )`,
      )
      .run();
    await db
      .prepare(
        `CREATE TABLE IF NOT EXISTS user_identities (
          id TEXT PRIMARY KEY,
          user_id TEXT NOT NULL,
          provider TEXT NOT NULL,
          provider_user_id TEXT NOT NULL,
          email TEXT,
          created_at INTEGER NOT NULL,
          UNIQUE(provider, provider_user_id)
        )`,
      )
      .run();
    await db
      .prepare(
        `CREATE TABLE IF NOT EXISTS user_sessions (
          id TEXT PRIMARY KEY,
          user_id TEXT NOT NULL,
          token_hash TEXT NOT NULL UNIQUE,
          expires_at INTEGER NOT NULL,
          created_at INTEGER NOT NULL,
          last_used_at INTEGER NOT NULL
        )`,
      )
      .run();
    tablesEnsured = true;
  } catch {
    // ignore if table creation races or is managed strictly by migrations
  }
}

async function readLocalStore(): Promise<LocalUserStore> {
  try {
    const raw = await fs.readFile(LOCAL_USERS_FILE, "utf8");
    const parsed = JSON.parse(raw) as Partial<LocalUserStore>;
    return {
      users: parsed.users && typeof parsed.users === "object" ? parsed.users : {},
      identities: Array.isArray(parsed.identities) ? parsed.identities : [],
      sessions: Array.isArray(parsed.sessions) ? parsed.sessions : [],
    };
  } catch {
    return { users: {}, identities: [], sessions: [] };
  }
}

async function writeLocalStore(store: LocalUserStore): Promise<void> {
  await fs.mkdir(path.dirname(LOCAL_USERS_FILE), { recursive: true });
  await fs.writeFile(LOCAL_USERS_FILE, JSON.stringify(store, null, 2), "utf8");
}

function toPublicUser(row: UserRow): PublicUser {
  return {
    id: row.id,
    isGuest: row.is_guest === 1,
    email: row.email ?? null,
    name: row.name ?? null,
    avatarUrl: row.avatar_url ?? null,
    status: row.status || "active",
    createdAt: row.created_at,
  };
}

export function isSecureRequest(request: Request): boolean {
  const proto = request.headers.get("x-forwarded-proto");
  if (proto) return proto.split(",")[0].trim().toLowerCase() === "https";
  try {
    return new URL(request.url).protocol === "https:";
  } catch {
    return false;
  }
}

export function getRequestOrigin(request: Request): string {
  const forwardedHost = request.headers.get("x-forwarded-host") || request.headers.get("host");
  const proto = isSecureRequest(request) ? "https" : "http";
  if (forwardedHost) {
    return `${proto}://${forwardedHost.split(",")[0].trim()}`;
  }
  return new URL(request.url).origin;
}

export function readCookie(request: Request, name: string): string | null {
  const header = request.headers.get("cookie");
  if (!header) return null;
  const parts = header.split(";");
  for (const part of parts) {
    const idx = part.indexOf("=");
    if (idx === -1) continue;
    const key = part.slice(0, idx).trim();
    if (key === name) {
      return decodeURIComponent(part.slice(idx + 1).trim());
    }
  }
  return null;
}

export function buildCookieHeader(
  name: string,
  value: string,
  options: {
    maxAge: number;
    secure: boolean;
    path?: string;
    sameSite?: "Lax" | "Strict" | "None";
    httpOnly?: boolean;
  },
): string {
  const parts = [
    `${name}=${encodeURIComponent(value)}`,
    `Path=${options.path ?? "/"}`,
    `Max-Age=${options.maxAge}`,
    `SameSite=${options.sameSite ?? "Lax"}`,
  ];
  if (options.httpOnly !== false) parts.push("HttpOnly");
  if (options.secure) parts.push("Secure");
  return parts.join("; ");
}

export function buildUserSessionCookie(token: string, secure: boolean): string {
  return buildCookieHeader(USER_SESSION_COOKIE, token, {
    maxAge: SESSION_MAX_AGE_SEC,
    secure,
    path: "/",
    sameSite: "Lax",
    httpOnly: true,
  });
}

export function buildClearUserSessionCookie(secure: boolean): string {
  return buildCookieHeader(USER_SESSION_COOKIE, "", {
    maxAge: 0,
    secure,
    path: "/",
    sameSite: "Lax",
    httpOnly: true,
  });
}

export function buildGuestIdCookie(guestUuid: string, secure: boolean): string {
  return buildCookieHeader(GUEST_ID_COOKIE, guestUuid, {
    maxAge: GUEST_COOKIE_MAX_AGE_SEC,
    secure,
    path: "/",
    sameSite: "Lax",
    httpOnly: true,
  });
}

export function getGuestUuidFromRequest(request: Request): string | null {
  const raw = readCookie(request, GUEST_ID_COOKIE);
  return isValidUuid(raw) ? raw : null;
}

export async function isGoogleOAuthConfigured(): Promise<boolean> {
  const clientId = await getEnvVar("GOOGLE_CLIENT_ID");
  const clientSecret = await getEnvVar("GOOGLE_CLIENT_SECRET");
  return Boolean(clientId && clientSecret);
}

export async function getGoogleOAuthConfig(request: Request): Promise<GoogleOAuthConfig | null> {
  const clientId = await getEnvVar("GOOGLE_CLIENT_ID");
  const clientSecret = await getEnvVar("GOOGLE_CLIENT_SECRET");
  if (!clientId || !clientSecret) return null;
  const explicitRedirect = await getEnvVar("GOOGLE_REDIRECT_URI");
  const redirectUri = explicitRedirect || `${getRequestOrigin(request)}/api/user/google/callback`;
  return { clientId, clientSecret, redirectUri };
}

async function getOAuthStateSecret(fallbackSecret: string): Promise<string> {
  return (
    (await getEnvVar("USER_SESSION_SECRET")) ||
    (await getEnvVar("SESSION_SECRET")) ||
    fallbackSecret
  );
}

export async function createGoogleAuthStart(
  request: Request,
  returnTo: string,
): Promise<{ authUrl: string; stateCookie: string } | null> {
  const config = await getGoogleOAuthConfig(request);
  if (!config) return null;

  const state = randomBase64Url(24);
  const codeVerifier = randomBase64Url(32);
  const codeChallenge = await sha256Base64Url(codeVerifier);

  const payload: OAuthStatePayload = {
    state,
    codeVerifier,
    returnTo: sanitizeReturnTo(returnTo),
    exp: Date.now() + OAUTH_STATE_MAX_AGE_SEC * 1000,
  };
  const encodedPayload = bytesToBase64Url(encoder.encode(JSON.stringify(payload)));
  const secret = await getOAuthStateSecret(config.clientSecret);
  const signature = await hmacSignBase64Url(secret, encodedPayload);
  const cookieValue = `${encodedPayload}.${signature}`;

  const stateCookie = buildCookieHeader(OAUTH_STATE_COOKIE, cookieValue, {
    maxAge: OAUTH_STATE_MAX_AGE_SEC,
    secure: isSecureRequest(request),
    path: "/api/user/google",
    sameSite: "Lax",
    httpOnly: true,
  });

  const params = new URLSearchParams({
    client_id: config.clientId,
    redirect_uri: config.redirectUri,
    response_type: "code",
    scope: "openid email profile",
    state,
    code_challenge: codeChallenge,
    code_challenge_method: "S256",
    prompt: "select_account",
  });

  return {
    authUrl: `https://accounts.google.com/o/oauth2/v2/auth?${params.toString()}`,
    stateCookie,
  };
}

export async function verifyGoogleOAuthState(
  request: Request,
  returnedState: string | null,
  clientSecret: string,
): Promise<OAuthStatePayload | null> {
  if (!returnedState) return null;
  const raw = readCookie(request, OAUTH_STATE_COOKIE);
  if (!raw) return null;
  const dotIdx = raw.indexOf(".");
  if (dotIdx <= 0) return null;
  const encodedPayload = raw.slice(0, dotIdx);
  const signature = raw.slice(dotIdx + 1);
  if (!encodedPayload || !signature) return null;

  const secret = await getOAuthStateSecret(clientSecret);
  const expectedSig = await hmacSignBase64Url(secret, encodedPayload);
  if (!constantTimeEqual(signature, expectedSig)) return null;

  const decoded = base64UrlToString(encodedPayload);
  if (!decoded) return null;
  try {
    const payload = JSON.parse(decoded) as OAuthStatePayload;
    if (
      !payload ||
      typeof payload.state !== "string" ||
      typeof payload.codeVerifier !== "string" ||
      typeof payload.exp !== "number"
    ) {
      return null;
    }
    if (Date.now() > payload.exp) return null;
    if (!constantTimeEqual(payload.state, returnedState)) return null;
    return {
      ...payload,
      returnTo: sanitizeReturnTo(payload.returnTo),
    };
  } catch {
    return null;
  }
}

export function buildClearOAuthStateCookie(secure: boolean): string {
  return buildCookieHeader(OAUTH_STATE_COOKIE, "", {
    maxAge: 0,
    secure,
    path: "/api/user/google",
    sameSite: "Lax",
    httpOnly: true,
  });
}

export async function exchangeGoogleCodeForProfile(
  config: GoogleOAuthConfig,
  code: string,
  codeVerifier: string,
): Promise<GoogleProfile> {
  const tokenRes = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "content-type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      code,
      client_id: config.clientId,
      client_secret: config.clientSecret,
      redirect_uri: config.redirectUri,
      grant_type: "authorization_code",
      code_verifier: codeVerifier,
    }).toString(),
  });

  if (!tokenRes.ok) {
    let errCode = `token_${tokenRes.status}`;
    try {
      const errBody = (await tokenRes.json()) as { error?: string };
      if (errBody?.error) {
        errCode = `token_${tokenRes.status}_${errBody.error.replace(/[^a-z0-9_]/gi, "").slice(0, 32)}`;
      }
    } catch {
      // ignore non-JSON error body
    }
    throw new Error(errCode);
  }

  const tokenData = (await tokenRes.json()) as { access_token?: string };
  if (!tokenData.access_token) {
    throw new Error("google_missing_access_token");
  }

  const profileRes = await fetch("https://openidconnect.googleapis.com/v1/userinfo", {
    headers: { Authorization: `Bearer ${tokenData.access_token}` },
  });

  if (!profileRes.ok) {
    throw new Error(`google_userinfo_failed_${profileRes.status}`);
  }

  const profileData = (await profileRes.json()) as {
    sub?: string;
    email?: string;
    email_verified?: boolean;
    name?: string;
    picture?: string;
  };

  if (!profileData.sub) {
    throw new Error("google_missing_sub");
  }

  return {
    sub: profileData.sub,
    email: typeof profileData.email === "string" ? profileData.email.trim().toLowerCase() : null,
    emailVerified: Boolean(profileData.email_verified),
    name: typeof profileData.name === "string" ? profileData.name.trim() : null,
    picture: typeof profileData.picture === "string" ? profileData.picture.trim() : null,
  };
}

// ── Database / Local Store Operations ────────────────────────────────────────

async function createSessionForUser(userId: string): Promise<{ token: string; expiresAt: number }> {
  const now = Date.now();
  const expiresAt = now + SESSION_MAX_AGE_SEC * 1000;
  const token = randomHex(32);
  const tokenHash = await sha256Hex(token);
  const sessionId = generateUuid();

  const db = await getD1();
  if (db) {
    await ensureUserTables(db);
    await db
      .prepare(`DELETE FROM user_sessions WHERE user_id = ? AND expires_at <= ?`)
      .bind(userId, now)
      .run();
    await db
      .prepare(
        `INSERT INTO user_sessions (id, user_id, token_hash, expires_at, created_at, last_used_at)
         VALUES (?, ?, ?, ?, ?, ?)`,
      )
      .bind(sessionId, userId, tokenHash, expiresAt, now, now)
      .run();
    return { token, expiresAt };
  }

  const store = await readLocalStore();
  store.sessions = store.sessions.filter((s) => s.expires_at > now);
  store.sessions.push({
    id: sessionId,
    user_id: userId,
    token_hash: tokenHash,
    expires_at: expiresAt,
    created_at: now,
    last_used_at: now,
  });
  await writeLocalStore(store);
  return { token, expiresAt };
}

export async function getUserFromRequest(request: Request): Promise<PublicUser | null> {
  const token = readCookie(request, USER_SESSION_COOKIE);
  if (!token) return null;

  const now = Date.now();
  const tokenHash = await sha256Hex(token);

  const db = await getD1();
  if (db) {
    await ensureUserTables(db);
    const row = await db
      .prepare(
        `SELECT u.id, u.is_guest, u.email, u.name, u.avatar_url, u.status,
                u.created_at, u.updated_at, u.last_seen_at,
                s.id AS session_id, s.expires_at AS session_expires_at
         FROM user_sessions s
         JOIN users u ON u.id = s.user_id
         WHERE s.token_hash = ? AND s.expires_at > ? AND u.status = 'active'
         LIMIT 1`,
      )
      .bind(tokenHash, now)
      .first<UserRow & { session_id: string; session_expires_at: number }>();

    if (!row) return null;
    return toPublicUser(row);
  }

  const store = await readLocalStore();
  const session = store.sessions.find((s) => s.token_hash === tokenHash && s.expires_at > now);
  if (!session) return null;
  const user = store.users[session.user_id];
  if (!user || user.status !== "active") return null;
  return toPublicUser(user);
}

export async function revokeSessionFromRequest(request: Request): Promise<void> {
  const token = readCookie(request, USER_SESSION_COOKIE);
  if (!token) return;
  const tokenHash = await sha256Hex(token);

  const db = await getD1();
  if (db) {
    await ensureUserTables(db);
    await db.prepare(`DELETE FROM user_sessions WHERE token_hash = ?`).bind(tokenHash).run();
    return;
  }

  const store = await readLocalStore();
  store.sessions = store.sessions.filter((s) => s.token_hash !== tokenHash);
  await writeLocalStore(store);
}

/**
 * Returns true if the given UUID already belongs to a non-guest (formal) or
 * inactive user account, meaning it must NEVER be reused via a raw guest cookie.
 */
export async function isNonGuestUserId(userId: string): Promise<boolean> {
  if (!isValidUuid(userId)) return false;

  const db = await getD1();
  if (db) {
    await ensureUserTables(db);
    const existing = await db
      .prepare(`SELECT is_guest, status FROM users WHERE id = ? LIMIT 1`)
      .bind(userId)
      .first<{ is_guest: number; status: string }>();
    return Boolean(existing && (existing.is_guest !== 1 || existing.status !== "active"));
  }

  const store = await readLocalStore();
  const existing = store.users[userId];
  return Boolean(existing && (existing.is_guest !== 1 || existing.status !== "active"));
}

/**
 * Persist a guest user (lazy-created on explicit guest sign-in or persistent action)
 * and issue an authenticated session for that guest UUID.
 */
export async function createOrResumeGuestSession(
  preferredUuid?: string | null,
): Promise<{ user: PublicUser; token: string }> {
  const now = Date.now();
  const candidateId = isValidUuid(preferredUuid) ? preferredUuid : generateUuid();

  const db = await getD1();
  if (db) {
    await ensureUserTables(db);
    const existing = await db
      .prepare(`SELECT * FROM users WHERE id = ? LIMIT 1`)
      .bind(candidateId)
      .first<UserRow>();

    // Never allow hijacking an already-upgraded non-guest account via a raw guest cookie
    if (existing && existing.is_guest === 1 && existing.status === "active") {
      await db
        .prepare(`UPDATE users SET last_seen_at = ?, updated_at = ? WHERE id = ?`)
        .bind(now, now, existing.id)
        .run();
      const { token } = await createSessionForUser(existing.id);
      return { user: toPublicUser({ ...existing, last_seen_at: now, updated_at: now }), token };
    }

    const userId = existing ? generateUuid() : candidateId;
    const newUser: UserRow = {
      id: userId,
      is_guest: 1,
      email: null,
      name: null,
      avatar_url: null,
      status: "active",
      created_at: now,
      updated_at: now,
      last_seen_at: now,
    };
    await db
      .prepare(
        `INSERT INTO users (id, is_guest, email, name, avatar_url, status, created_at, updated_at, last_seen_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      )
      .bind(
        newUser.id,
        newUser.is_guest,
        newUser.email,
        newUser.name,
        newUser.avatar_url,
        newUser.status,
        newUser.created_at,
        newUser.updated_at,
        newUser.last_seen_at,
      )
      .run();

    const { token } = await createSessionForUser(newUser.id);
    return { user: toPublicUser(newUser), token };
  }

  const store = await readLocalStore();
  const existing = store.users[candidateId];
  if (existing && existing.is_guest === 1 && existing.status === "active") {
    existing.last_seen_at = now;
    existing.updated_at = now;
    await writeLocalStore(store);
    const { token } = await createSessionForUser(existing.id);
    return { user: toPublicUser(existing), token };
  }

  const userId = existing ? generateUuid() : candidateId;
  const newUser: UserRow = {
    id: userId,
    is_guest: 1,
    email: null,
    name: null,
    avatar_url: null,
    status: "active",
    created_at: now,
    updated_at: now,
    last_seen_at: now,
  };
  store.users[userId] = newUser;
  await writeLocalStore(store);
  const { token } = await createSessionForUser(userId);
  return { user: toPublicUser(newUser), token };
}

/**
 * Complete Google sign-in:
 * - Case B: Google `sub` already exists -> sign into that formal user account.
 * - Case A: New Google `sub` -> if caller is an active guest (or has an unused guest UUID),
 *   upgrade that UUID in place (`is_guest = 0`) so all data stays attached to the same UUID.
 */
export async function completeGoogleSignIn(params: {
  profile: GoogleProfile;
  currentUser: PublicUser | null;
  guestCookieUuid: string | null;
}): Promise<{ user: PublicUser; token: string; upgradedFromGuest: boolean }> {
  const { profile, currentUser, guestCookieUuid } = params;
  const now = Date.now();
  const db = await getD1();

  if (db) {
    await ensureUserTables(db);

    // 1. Check existing Google identity by immutable `sub`
    const existingIdentity = await db
      .prepare(
        `SELECT id, user_id, provider, provider_user_id, email, created_at
         FROM user_identities
         WHERE provider = 'google' AND provider_user_id = ?
         LIMIT 1`,
      )
      .bind(profile.sub)
      .first<UserIdentityRow>();

    if (existingIdentity) {
      await db
        .prepare(
          `UPDATE users
           SET is_guest = 0, email = ?, name = COALESCE(?, name), avatar_url = COALESCE(?, avatar_url),
               updated_at = ?, last_seen_at = ?
           WHERE id = ?`,
        )
        .bind(profile.email, profile.name, profile.picture, now, now, existingIdentity.user_id)
        .run();

      const userRow = await db
        .prepare(`SELECT * FROM users WHERE id = ? LIMIT 1`)
        .bind(existingIdentity.user_id)
        .first<UserRow>();

      if (!userRow) throw new Error("linked_user_not_found");
      const { token } = await createSessionForUser(userRow.id);
      return { user: toPublicUser(userRow), token, upgradedFromGuest: false };
    }

    // 2. New Google identity -> upgrade active guest in place if applicable
    if (currentUser?.isGuest) {
      await db
        .prepare(
          `UPDATE users
           SET is_guest = 0, email = ?, name = ?, avatar_url = ?, updated_at = ?, last_seen_at = ?
           WHERE id = ?`,
        )
        .bind(profile.email, profile.name, profile.picture, now, now, currentUser.id)
        .run();

      await db
        .prepare(
          `INSERT INTO user_identities (id, user_id, provider, provider_user_id, email, created_at)
           VALUES (?, ?, 'google', ?, ?, ?)`,
        )
        .bind(generateUuid(), currentUser.id, profile.sub, profile.email, now)
        .run();

      const upgraded = await db
        .prepare(`SELECT * FROM users WHERE id = ? LIMIT 1`)
        .bind(currentUser.id)
        .first<UserRow>();

      if (!upgraded) throw new Error("upgraded_user_not_found");
      const { token } = await createSessionForUser(upgraded.id);
      return { user: toPublicUser(upgraded), token, upgradedFromGuest: true };
    }

    // 3. Brand new formal user (reuse guest cookie UUID if available & unused)
    let userId = generateUuid();
    if (isValidUuid(guestCookieUuid)) {
      const collision = await db
        .prepare(`SELECT id FROM users WHERE id = ? LIMIT 1`)
        .bind(guestCookieUuid)
        .first<{ id: string }>();
      if (!collision) {
        userId = guestCookieUuid;
      }
    }

    const newUser: UserRow = {
      id: userId,
      is_guest: 0,
      email: profile.email,
      name: profile.name,
      avatar_url: profile.picture,
      status: "active",
      created_at: now,
      updated_at: now,
      last_seen_at: now,
    };

    await db
      .prepare(
        `INSERT INTO users (id, is_guest, email, name, avatar_url, status, created_at, updated_at, last_seen_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      )
      .bind(
        newUser.id,
        newUser.is_guest,
        newUser.email,
        newUser.name,
        newUser.avatar_url,
        newUser.status,
        newUser.created_at,
        newUser.updated_at,
        newUser.last_seen_at,
      )
      .run();

    await db
      .prepare(
        `INSERT INTO user_identities (id, user_id, provider, provider_user_id, email, created_at)
         VALUES (?, ?, 'google', ?, ?, ?)`,
      )
      .bind(generateUuid(), newUser.id, profile.sub, profile.email, now)
      .run();

    const { token } = await createSessionForUser(newUser.id);
    return { user: toPublicUser(newUser), token, upgradedFromGuest: false };
  }

  // Local dev JSON fallback
  const store = await readLocalStore();
  const existingIdentity = store.identities.find(
    (item) => item.provider === "google" && item.provider_user_id === profile.sub,
  );
  if (existingIdentity && store.users[existingIdentity.user_id]) {
    const existingUser = store.users[existingIdentity.user_id];
    existingUser.is_guest = 0;
    existingUser.email = profile.email;
    existingUser.name = profile.name ?? existingUser.name;
    existingUser.avatar_url = profile.picture ?? existingUser.avatar_url;
    existingUser.updated_at = now;
    existingUser.last_seen_at = now;
    await writeLocalStore(store);
    const { token } = await createSessionForUser(existingUser.id);
    return { user: toPublicUser(existingUser), token, upgradedFromGuest: false };
  }

  if (currentUser?.isGuest && store.users[currentUser.id]) {
    const guestUser = store.users[currentUser.id];
    guestUser.is_guest = 0;
    guestUser.email = profile.email;
    guestUser.name = profile.name;
    guestUser.avatar_url = profile.picture;
    guestUser.updated_at = now;
    guestUser.last_seen_at = now;
    store.identities.push({
      id: generateUuid(),
      user_id: guestUser.id,
      provider: "google",
      provider_user_id: profile.sub,
      email: profile.email,
      created_at: now,
    });
    await writeLocalStore(store);
    const { token } = await createSessionForUser(guestUser.id);
    return { user: toPublicUser(guestUser), token, upgradedFromGuest: true };
  }

  const userId =
    isValidUuid(guestCookieUuid) && !store.users[guestCookieUuid]
      ? guestCookieUuid
      : generateUuid();

  const newUser: UserRow = {
    id: userId,
    is_guest: 0,
    email: profile.email,
    name: profile.name,
    avatar_url: profile.picture,
    status: "active",
    created_at: now,
    updated_at: now,
    last_seen_at: now,
  };
  store.users[userId] = newUser;
  store.identities.push({
    id: generateUuid(),
    user_id: userId,
    provider: "google",
    provider_user_id: profile.sub,
    email: profile.email,
    created_at: now,
  });
  await writeLocalStore(store);
  const { token } = await createSessionForUser(userId);
  return { user: toPublicUser(newUser), token, upgradedFromGuest: false };
}
