import { isAdminRequest, isBearerTokenRequest, isSameOriginRequest } from "@/lib/admin-auth";
import { listFeedback, updateFeedbackStatus } from "@/lib/analytics/feedback";
import { resolveBookTitle } from "@/lib/analytics/labels";
import type { FeedbackStatus } from "@/lib/analytics/types";

export const runtime = "nodejs";

const VALID_STATUS: FeedbackStatus[] = ["new", "accepted", "ignored", "shipped"];

export async function GET(request: Request) {
  if (!(await isAdminRequest(request))) {
    return Response.json({ error: "unauthorized" }, { status: 401, headers: { "Cache-Control": "no-store" } });
  }
  const items = await listFeedback(120);
  const enriched = items.map((item) => ({
    ...item,
    bookTitle: item.kind === "feedback" ? "用户反馈" : resolveBookTitle(item.bookId),
  }));
  return Response.json({ items: enriched }, { headers: { "Cache-Control": "no-store" } });
}

export async function PATCH(request: Request) {
  const bearerAuthed = await isBearerTokenRequest(request);
  if (!bearerAuthed && !isSameOriginRequest(request)) {
    return Response.json({ error: "forbidden" }, { status: 403 });
  }
  if (!bearerAuthed && !(await isAdminRequest(request))) {
    return Response.json({ error: "unauthorized" }, { status: 401 });
  }
  const payload = await request.json().catch(() => null);
  const id = String(payload?.id ?? "").trim();
  const status = String(payload?.status ?? "") as FeedbackStatus;
  if (!id || !VALID_STATUS.includes(status)) {
    return Response.json({ error: "invalid" }, { status: 400 });
  }
  await updateFeedbackStatus(id, status);
  return Response.json({ ok: true });
}
