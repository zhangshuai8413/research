import { createFeedback } from "@/lib/analytics/feedback";
import { formatLocation, maskIp } from "@/lib/analytics/geo";
import { getReleasedChapter } from "@/lib/content";
import { appEnv } from "@/lib/env";
import { clientKey, rateLimit } from "@/lib/rate-limit";
import { isLocale } from "@/lib/ui";

export const runtime = "nodejs";

async function resolveGeo(request: Request) {
  const rawIp =
    request.headers.get("cf-connecting-ip") ||
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "";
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
  return {
    ip: maskIp(rawIp) || undefined,
    location: formatLocation(cf, rawIp) || undefined,
  };
}

export async function POST(request: Request) {
  if (!rateLimit(clientKey(request, "questions"), 15, 60_000)) {
    return Response.json({ error: "rate_limited" }, { status: 429 });
  }

  const payload = await request.json().catch(() => null);
  const body = String(payload?.body ?? "").trim();
  const locale = String(payload?.locale ?? "");
  const bookId = String(payload?.bookId ?? "");
  const chapterId = String(payload?.chapterId ?? "");
  const sessionId = String(payload?.sessionId ?? "").trim().slice(0, 80) || undefined;
  const visitorId = String(payload?.visitorId ?? "").trim().slice(0, 80) || undefined;

  if (!isLocale(locale) || !body || body.length > 500 || !getReleasedChapter(bookId, chapterId, locale)) {
    return Response.json({ error: "invalid" }, { status: 400 });
  }

  const geo = await resolveGeo(request);
  await createFeedback({
    appId: "research",
    locale,
    bookId,
    chapterId,
    kind: "question",
    body,
    env: appEnv(),
    ip: geo.ip,
    location: geo.location,
    sessionId,
    visitorId,
  });

  return Response.json({ ok: true });
}
