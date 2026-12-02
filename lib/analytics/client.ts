"use client";

export const ANALYTICS_APP_ID = process.env.NEXT_PUBLIC_ANALYTICS_APP_ID || "research";
export const ANALYTICS_ENDPOINT = process.env.NEXT_PUBLIC_ANALYTICS_ENDPOINT || "/api/track";

const VISITOR_KEY = "an_vid";
const LEGACY_SID_KEY = "an_sid";
const SESSION_KEY = "an_sess";
const SESSION_TS_KEY = "an_sess_ts";
const IGNORE_KEY = "an_ignore";
const SESSION_TTL_MS = 30 * 60 * 1000;
const SHARED_COOKIE_ROOT = "alan-design.win";
const NON_TRACKED_HOSTS = new Set(["monitor.alan-design.win", "test.research.alan-design.win"]);

function readIgnoreCookie(): boolean {
  if (typeof document === "undefined") return false;
  try {
    return document.cookie.split(";").some((part) => part.trim() === `${IGNORE_KEY}=1`);
  } catch {
    return false;
  }
}

function writeIgnoreCookie(ignore: boolean) {
  if (typeof document === "undefined" || typeof window === "undefined") return;
  try {
    const value = ignore ? "1" : "";
    const maxAge = ignore ? 31536000 : 0;
    const base = `${IGNORE_KEY}=${value}; Path=/; Max-Age=${maxAge}; SameSite=Lax`;
    document.cookie = base;
    const host = window.location.hostname.toLowerCase();
    if (host === SHARED_COOKIE_ROOT || host.endsWith(`.${SHARED_COOKIE_ROOT}`)) {
      document.cookie = `${base}; Domain=.${SHARED_COOKIE_ROOT}`;
    }
  } catch {
    // ignore cookie errors
  }
}

export function isNonTrackedHost(): boolean {
  if (typeof window === "undefined") return false;
  return NON_TRACKED_HOSTS.has(window.location.hostname.toLowerCase());
}

export function isAnalyticsIgnored(): boolean {
  if (readIgnoreCookie()) return true;
  try {
    return localStorage.getItem(IGNORE_KEY) === "1";
  } catch {
    return false;
  }
}

export function setAnalyticsIgnored(ignore: boolean) {
  writeIgnoreCookie(ignore);
  try {
    if (ignore) {
      localStorage.setItem(IGNORE_KEY, "1");
    } else {
      localStorage.removeItem(IGNORE_KEY);
    }
  } catch {
    // ignore storage errors
  }
}

export function getVisitorId(): string {
  try {
    const existing = localStorage.getItem(VISITOR_KEY) || localStorage.getItem(LEGACY_SID_KEY);
    if (existing) {
      localStorage.setItem(VISITOR_KEY, existing);
      return existing;
    }
    const created = crypto.randomUUID();
    localStorage.setItem(VISITOR_KEY, created);
    return created;
  } catch {
    return `vtmp_${Math.random().toString(36).slice(2)}`;
  }
}

export function getSessionId(): string {
  try {
    const now = Date.now();
    const existing = sessionStorage.getItem(SESSION_KEY);
    const lastTs = Number(sessionStorage.getItem(SESSION_TS_KEY) || "0");
    if (existing && now - lastTs < SESSION_TTL_MS) {
      sessionStorage.setItem(SESSION_TS_KEY, String(now));
      return existing;
    }
    const created = crypto.randomUUID();
    sessionStorage.setItem(SESSION_KEY, created);
    sessionStorage.setItem(SESSION_TS_KEY, String(now));
    return created;
  } catch {
    return getVisitorId();
  }
}

export function sendAnalytics(body: Record<string, unknown>) {
  if (!ANALYTICS_APP_ID || isNonTrackedHost() || isAnalyticsIgnored()) return;
  const payload = JSON.stringify(body);
  try {
    if (navigator.sendBeacon) {
      const blob = new Blob([payload], { type: "application/json" });
      if (navigator.sendBeacon(ANALYTICS_ENDPOINT, blob)) return;
    }
  } catch {
    // fall through
  }
  void fetch(ANALYTICS_ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: payload,
    keepalive: true,
    mode: "cors",
  }).catch(() => undefined);
}

export function trackEvent(
  eventName: string,
  meta?: Record<string, unknown>,
  pathOverride?: string,
) {
  if (typeof window === "undefined" || isNonTrackedHost() || isAnalyticsIgnored()) return;
  const pathname = pathOverride || `${window.location.pathname}${window.location.search || ""}`;
  sendAnalytics({
    appId: ANALYTICS_APP_ID,
    type: "event",
    sessionId: getSessionId(),
    visitorId: getVisitorId(),
    path: pathname,
    eventName,
    meta,
    ts: Date.now(),
  });
}
