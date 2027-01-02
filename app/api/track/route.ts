import { createHash } from "crypto";
import { formatLocation, isBotUserAgent, maskIp } from "@/lib/analytics/geo";
import { appendEvent, isAllowedAppId } from "@/lib/analytics/store";
import type { AnalyticsEvent, AnalyticsEventType } from "@/lib/analytics/types";
import { analyticsCorsOrigins } from "@/lib/env";
import { clientKey, rateLimit } from "@/lib/rate-limit";
import { getUserFromRequest } from "@/lib/user-auth";

export const runtime = "nodejs";

const TYPES: AnalyticsEventType[] = ["pageview", "heartbeat", "leave", "event"];
const ACCEPT_CH_VALUE =
  "Sec-CH-UA, Sec-CH-UA-Mobile, Sec-CH-UA-Platform, Sec-CH-UA-Platform-Version, Sec-CH-UA-Model, Sec-CH-UA-Arch, Sec-CH-UA-Bitness";

type CfEdgeInfo = {
  country?: string;
  region?: string;
  city?: string;
  postalCode?: string;
  latitude?: string;
  longitude?: string;
  asn?: number;
  asOrganization?: string;
  timezone?: string;
  colo?: string;
  httpProtocol?: string;
  tlsVersion?: string;
};

function hashIp(raw: string): string | undefined {
  if (!raw) return undefined;
  const salt = process.env.ANALYTICS_IP_SALT;
  if (!salt) return undefined;
  return createHash("sha256").update(`${salt}:${raw}`).digest("hex").slice(0, 16);
}

function sanitizeMeta(raw: unknown): Record<string, unknown> | undefined {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return undefined;
  try {
    const json = JSON.stringify(raw);
    if (json.length > 3200) return undefined;
    return JSON.parse(json) as Record<string, unknown>;
  } catch {
    return undefined;
  }
}

function cleanHeaderHint(val: string | null, maxLen = 48): string | undefined {
  if (!val) return undefined;
  const trimmed = val.trim().replace(/^"|"$/g, "");
  return trimmed ? trimmed.slice(0, maxLen) : undefined;
}

function corsHeaders(request: Request): Record<string, string> | null {
  const base: Record<string, string> = {
    "Accept-CH": ACCEPT_CH_VALUE,
  };
  const origin = request.headers.get("origin");
  if (!origin) return base;
  const allowed = analyticsCorsOrigins();
  if (!allowed.includes(origin.replace(/\/$/, ""))) return null;
  return {
    ...base,
    "Access-Control-Allow-Origin": origin,
    "Access-Control-Allow-Credentials": "true",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    Vary: "Origin",
  };
}

export async function OPTIONS(request: Request) {
  const headers = corsHeaders(request);
  if (!headers) return new Response(null, { status: 403 });
  return new Response(null, { status: 204, headers });
}

export async function POST(request: Request) {
  const headers = corsHeaders(request);
  if (headers === null) {
    return Response.json({ error: "forbidden" }, { status: 403 });
  }

  const ua = (request.headers.get("user-agent") ?? "").slice(0, 380);
  if (isBotUserAgent(ua)) {
    return Response.json({ ok: true, ignored: "bot" }, { headers });
  }

  if (!rateLimit(clientKey(request, "track"), 180, 60_000)) {
    return Response.json({ error: "rate_limited" }, { status: 429, headers });
  }

  const payload = await request.json().catch(() => null);
  if (!payload || typeof payload !== "object") {
    return Response.json({ error: "invalid" }, { status: 400, headers });
  }

  const raw = payload as AnalyticsEvent;
  const appId = String(raw.appId ?? "").trim();
  const type = String(raw.type ?? "") as AnalyticsEventType;
  const sessionId = String(raw.sessionId ?? "").trim();
  const visitorId = String(raw.visitorId ?? "").trim().slice(0, 80);
  const pathName = String(raw.path ?? "").trim().slice(0, 500);
  const title = String(raw.title ?? "").trim().slice(0, 200);
  const referrer = String(raw.referrer ?? "").trim().slice(0, 500);
  const eventName = String(raw.eventName ?? "").trim().slice(0, 64);
  let meta = sanitizeMeta(raw.meta);
  const msRaw = raw.ms;
  const ms =
    typeof msRaw === "number" && Number.isFinite(msRaw)
      ? Math.max(0, Math.min(msRaw, 1000 * 60 * 60 * 6))
      : undefined;
  const now = Date.now();
  const tsRaw = raw.ts;
  const ts =
    typeof tsRaw === "number" &&
    Number.isFinite(tsRaw) &&
    Math.abs(now - tsRaw) <= 10 * 60 * 1000
      ? tsRaw
      : now;

  if (
    !isAllowedAppId(appId) ||
    !TYPES.includes(type) ||
    !sessionId ||
    sessionId.length > 80 ||
    !pathName ||
    (type === "event" && !eventName)
  ) {
    return Response.json({ error: "invalid" }, { status: 400, headers });
  }

  const rawIp =
    request.headers.get("cf-connecting-ip") ||
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "";
  const ip = maskIp(rawIp);
  const ipHash = hashIp(rawIp);

  let cf: CfEdgeInfo | undefined = (request as unknown as { cf?: CfEdgeInfo }).cf;
  if (!cf) {
    try {
      const { getCloudflareContext } = await import("@opennextjs/cloudflare");
      const ctx = await getCloudflareContext({ async: true });
      cf = ctx?.cf as CfEdgeInfo | undefined;
    } catch {
      // non-Cloudflare runtime
    }
  }
  if (!cf) {
    const country = request.headers.get("cf-ipcountry") || undefined;
    const region = request.headers.get("cf-region") || undefined;
    const city = request.headers.get("cf-ipcity") || request.headers.get("cf-city") || undefined;
    if (country || region || city) cf = { country, region, city };
  }
  const location = formatLocation(cf, rawIp);

  // Strip any client-spoofed server-authoritative auth keys on all event types
  if (meta) {
    for (const authKey of ["authUserId", "authUserEmail", "authUserName", "authProvider"]) {
      delete meta[authKey];
    }
  }

  // Attach canonical authenticated user identity on pageview / custom events (provider-agnostic:
  // works for Google, Facebook, email, or any future non-guest login backed by users.id;
  // skips high-frequency heartbeat/leave since store.ts already unifies events by sessionId)
  let authMeta: Record<string, unknown> | undefined;
  if (type === "pageview" || type === "event") {
    try {
      const authUser = await getUserFromRequest(request);
      if (authUser && !authUser.isGuest) {
        authMeta = {
          authUserId: authUser.id,
          ...(authUser.email ? { authUserEmail: authUser.email.slice(0, 120) } : {}),
          ...(authUser.name ? { authUserName: authUser.name.slice(0, 80) } : {}),
        };
      }
    } catch {
      // non-fatal: continue recording analytics even if auth lookup fails
    }
  }

  // Enrich pageview events with Cloudflare edge network intelligence + HTTP Client Hints fallback
  if (type === "pageview") {
    const enriched: Record<string, unknown> = { ...(meta ?? {}) };
    // Strip server-authoritative keys from untrusted client payload before populating from request.cf
    for (const serverKey of [
      "cfCountry",
      "cfPostal",
      "cfCoords",
      "asn",
      "asOrg",
      "cfTz",
      "colo",
      "httpProto",
      "tlsVer",
    ]) {
      delete enriched[serverKey];
    }
    const serverFields: Record<string, unknown> = { ...(authMeta ?? {}) };
    if (cf) {
      if (cf.country) serverFields.cfCountry = String(cf.country).slice(0, 8);
      if (cf.postalCode) serverFields.cfPostal = String(cf.postalCode).slice(0, 16);
      if (cf.latitude && cf.longitude) {
        serverFields.cfCoords = `${String(cf.latitude).slice(0, 10)}, ${String(cf.longitude).slice(0, 10)}`;
      }
      if (typeof cf.asn === "number" && Number.isFinite(cf.asn)) serverFields.asn = cf.asn;
      if (cf.asOrganization) serverFields.asOrg = String(cf.asOrganization).slice(0, 64);
      if (cf.timezone) serverFields.cfTz = String(cf.timezone).slice(0, 48);
      if (cf.colo) serverFields.colo = String(cf.colo).slice(0, 12);
      if (cf.httpProtocol) serverFields.httpProto = String(cf.httpProtocol).slice(0, 16);
      if (cf.tlsVersion) serverFields.tlsVer = String(cf.tlsVersion).slice(0, 16);
    }
    Object.assign(enriched, serverFields);

    // Fallback to HTTP Sec-CH-UA-* headers (especially helpful for cross-app hits like logoDesign)
    if (!enriched.chModel) {
      const hdrModel = cleanHeaderHint(request.headers.get("sec-ch-ua-model"), 48);
      if (hdrModel) enriched.chModel = hdrModel;
    }
    if (!enriched.chPlatform) {
      const hdrPlat = cleanHeaderHint(request.headers.get("sec-ch-ua-platform"), 32);
      if (hdrPlat) enriched.chPlatform = hdrPlat;
    }
    if (!enriched.chPlatformVersion) {
      const hdrPlatVer = cleanHeaderHint(request.headers.get("sec-ch-ua-platform-version"), 24);
      if (hdrPlatVer) enriched.chPlatformVersion = hdrPlatVer;
    }
    if (!enriched.chArch) {
      const hdrArch = cleanHeaderHint(request.headers.get("sec-ch-ua-arch"), 16);
      if (hdrArch) enriched.chArch = hdrArch;
    }
    if (!enriched.chBitness) {
      const hdrBit = cleanHeaderHint(request.headers.get("sec-ch-ua-bitness"), 8);
      if (hdrBit) enriched.chBitness = hdrBit;
    }
    if (enriched.chMobile === undefined) {
      const hdrMob = request.headers.get("sec-ch-ua-mobile");
      if (hdrMob === "?1") enriched.chMobile = true;
      else if (hdrMob === "?0") enriched.chMobile = false;
    }
    if (!enriched.lang) {
      const acceptLang = request.headers.get("accept-language");
      if (acceptLang) {
        const primary = acceptLang.split(",")[0]?.split(";")[0]?.trim();
        if (primary) enriched.lang = primary.slice(0, 16);
      }
    }

    meta = sanitizeMeta(enriched) ?? sanitizeMeta(serverFields);
  } else if (authMeta) {
    meta = sanitizeMeta({ ...(meta ?? {}), ...authMeta }) ?? authMeta;
  }

  const event: AnalyticsEvent = {
    appId,
    type,
    sessionId,
    visitorId: visitorId || undefined,
    path: pathName,
    title: title || undefined,
    referrer: referrer || undefined,
    ms,
    ts,
    ua: ua || undefined,
    ip: ip || undefined,
    ipHash,
    location: location || undefined,
    eventName: eventName || undefined,
    meta,
  };

  await appendEvent(event);
  return Response.json({ ok: true }, { headers });
}
