import { NextResponse } from "next/server";
import { getBook } from "@/lib/content";
import { clientKey, rateLimit } from "@/lib/rate-limit";
import {
  normalizeEmail,
  subscribeEmail,
  unsubscribeEmail,
} from "@/lib/subscribers-store";
import { getGuestUuidFromRequest, getUserFromRequest } from "@/lib/user-auth";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  try {
    if (!rateLimit(clientKey(request, "subscribe"), 12, 60_000)) {
      return NextResponse.json(
        { error: "rate_limited" },
        { status: 429, headers: { "Cache-Control": "no-store" } },
      );
    }

    const body = (await request.json().catch(() => null)) as {
      email?: unknown;
      locale?: unknown;
      sourceBookId?: unknown;
    } | null;

    const email = typeof body?.email === "string" ? normalizeEmail(body.email) : null;
    if (!email) {
      return NextResponse.json(
        { error: "invalid_email" },
        { status: 400, headers: { "Cache-Control": "no-store" } },
      );
    }

    const locale = typeof body?.locale === "string" ? body.locale.trim() : "zh";
    const rawBookId = typeof body?.sourceBookId === "string" ? body.sourceBookId.trim() : "";
    const sourceBookId = rawBookId && getBook(rawBookId) ? rawBookId : null;

    const user = await getUserFromRequest(request);
    const userId = user?.id ?? getGuestUuidFromRequest(request) ?? null;

    await subscribeEmail({
      email,
      locale,
      sourceBookId,
      userId,
    });

    return NextResponse.json(
      { ok: true },
      { headers: { "Cache-Control": "no-store" } },
    );
  } catch (error) {
    console.error("[api/subscribe] POST failed:", error);
    return NextResponse.json(
      { error: "failed_to_subscribe" },
      { status: 500, headers: { "Cache-Control": "no-store" } },
    );
  }
}

export async function DELETE(request: Request) {
  try {
    if (!rateLimit(clientKey(request, "unsubscribe"), 12, 60_000)) {
      return NextResponse.json(
        { error: "rate_limited" },
        { status: 429, headers: { "Cache-Control": "no-store" } },
      );
    }

    const user = await getUserFromRequest(request);
    if (!user || user.isGuest || !user.email) {
      return NextResponse.json(
        { error: "unauthorized" },
        { status: 401, headers: { "Cache-Control": "no-store" } },
      );
    }

    const email = normalizeEmail(user.email);
    if (!email) {
      return NextResponse.json(
        { error: "invalid_email" },
        { status: 400, headers: { "Cache-Control": "no-store" } },
      );
    }

    await unsubscribeEmail(email);
    return NextResponse.json({ ok: true }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    console.error("[api/subscribe] DELETE failed:", error);
    return NextResponse.json(
      { error: "failed_to_unsubscribe" },
      { status: 500, headers: { "Cache-Control": "no-store" } },
    );
  }
}
