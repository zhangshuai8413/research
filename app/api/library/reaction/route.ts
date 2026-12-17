import { NextResponse } from "next/server";
import { getBook } from "@/lib/content";
import { isSameOriginRequest } from "@/lib/http";
import {
  resolveLibraryActor,
  setBookReaction,
  type BookReaction,
} from "@/lib/library-store";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  if (!isSameOriginRequest(request)) {
    return NextResponse.json(
      { error: "invalid_origin" },
      { status: 403, headers: { "Cache-Control": "no-store" } },
    );
  }

  try {
    const body = (await request.json().catch(() => null)) as {
      bookId?: unknown;
      reaction?: unknown;
    } | null;

    const bookId = typeof body?.bookId === "string" ? body.bookId.trim() : "";
    if (!bookId || !getBook(bookId)) {
      return NextResponse.json(
        { error: "invalid_book_id" },
        { status: 400, headers: { "Cache-Control": "no-store" } },
      );
    }

    const rawReaction = body?.reaction;
    let reaction: BookReaction | null;
    if (rawReaction === null || rawReaction === undefined || rawReaction === "") {
      reaction = null;
    } else if (rawReaction === "like" || rawReaction === "dislike") {
      reaction = rawReaction;
    } else {
      return NextResponse.json(
        { error: "invalid_reaction" },
        { status: 400, headers: { "Cache-Control": "no-store" } },
      );
    }

    const { userId, guestCookieToSet } = await resolveLibraryActor(request);
    const result = await setBookReaction(userId, bookId, reaction);

    const response = NextResponse.json(result, {
      headers: { "Cache-Control": "no-store" },
    });
    if (guestCookieToSet) {
      response.headers.append("Set-Cookie", guestCookieToSet);
    }
    return response;
  } catch (error) {
    console.error("[api/library/reaction] POST failed:", error);
    return NextResponse.json(
      { error: "failed_to_update_reaction" },
      { status: 500, headers: { "Cache-Control": "no-store" } },
    );
  }
}
