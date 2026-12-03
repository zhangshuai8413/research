import { createHash } from "crypto";
import { formatLocation, isBotUserAgent, maskIp } from "@/lib/analytics/geo";
import { appendEvent, isAllowedAppId } from "@/lib/analytics/store";
import type { AnalyticsEvent, AnalyticsEventType } from "@/lib/analytics/types";
import { analyticsCorsOrigins } from "@/lib/env";
import { clientKey, rateLimit } from "@/lib/rate-limit";

export const runtime = "nodejs";

const TYPES: AnalyticsEventType[] = ["pageview", "heartbeat", "leave", "event"];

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
    if (json.length > 800) return undefined;
    return JSON.parse(json) as Record<string, unknown>;
  } catch {
    return undefined;
  }
}

function corsHeaders(request: Request): HeadersInit | null {
  const origin = request.headers.get("origin");
  if (!origin) return {};
  const allowed = analyticsCorsOrigins();
  if (!allowed.includes(origin.replace(/\/$/, ""))) return null;
  return {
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

  const ua = (request.headers.get("user-agent") ?? "").slice(0, 240);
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
  const meta = sanitizeMeta(raw.meta);
  const msRaw = raw.ms;
  const ms = typeof msRaw === "number" && Number.isFinite(msRaw) ? Math.max(0, Math.min(msRaw, 1000 * 60 * 60 * 6)) : undefined;
  const tsRaw = raw.ts;
  const ts = typeof tsRaw === "number" && Number.isFinite(tsRaw) ? tsRaw : Date.now();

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

  let cf: { country?: string; region?: string; city?: string } | undefined = (request as unknown as { cf?: { country?: string; region?: string; city?: string } }).cf;
  if (!cf) {
    try {
      const { getCloudflareContext } = await import("@opennextjs/cloudflare");
      const ctx = await getCloudflareContext({ async: true });
      cf = ctx?.cf as { country?: string; region?: string; city?: string } | undefined;
    } catch {}
  }
  if (!cf) {
    const country = request.headers.get("cf-ipcountry") || undefined;
    const region = request.headers.get("cf-region") || undefined;
    const city = request.headers.get("cf-ipcity") || request.headers.get("cf-city") || undefined;
    if (country || region || city) cf = { country, region, city };
  }
  const location = formatLocation(cf, rawIp);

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
