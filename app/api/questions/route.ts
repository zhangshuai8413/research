import { createFeedback, listFeedback, updateFeedbackStatus } from "@/lib/analytics/feedback";
import { formatLocation, maskIp } from "@/lib/analytics/geo";
import { getBook, getReleasedChapter } from "@/lib/content";
import { appEnv } from "@/lib/env";
import { clientKey, rateLimit } from "@/lib/rate-limit";
import type { QuestionStatus } from "@/lib/types";
import { isLocale } from "@/lib/ui";

export const runtime = "nodejs";

const VALID_STATUS: QuestionStatus[] = ["new", "accepted", "ignored", "shipped"];

function checkAdmin(request: Request) {
  const expected = process.env.ADMIN_PASSWORD || "1361217";
  const header = request.headers.get("x-admin-password") ?? "";
  return header === expected;
}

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

export async function GET(request: Request) {
  if (!checkAdmin(request)) {
    return Response.json({ error: "unauthorized" }, { status: 401 });
  }
  const items = await listFeedback(120);
  const enriched = items.map((item) => ({
    ...item,
    bookTitle: getBook(item.bookId)?.zh.title ?? item.bookId,
  }));
  return Response.json({ items: enriched });
}

export async function PATCH(request: Request) {
  if (!checkAdmin(request)) {
    return Response.json({ error: "unauthorized" }, { status: 401 });
  }
  const payload = await request.json().catch(() => null);
  const id = String(payload?.id ?? "").trim();
  const status = String(payload?.status ?? "") as QuestionStatus;
  if (!id || !VALID_STATUS.includes(status)) {
    return Response.json({ error: "invalid" }, { status: 400 });
  }
  await updateFeedbackStatus(id, status);
  return Response.json({ ok: true });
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
