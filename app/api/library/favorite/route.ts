import { NextResponse } from "next/server";
import { getBook } from "@/lib/content";
import { isSameOriginRequest } from "@/lib/http";
import { resolveLibraryActor, setBookFavorite } from "@/lib/library-store";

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
      favorited?: unknown;
    } | null;

    const bookId = typeof body?.bookId === "string" ? body.bookId.trim() : "";
    if (!bookId || !getBook(bookId)) {
      return NextResponse.json(
        { error: "invalid_book_id" },
        { status: 400, headers: { "Cache-Control": "no-store" } },
      );
    }

    const desired = typeof body?.favorited === "boolean" ? body.favorited : undefined;
    const { userId, guestCookieToSet } = await resolveLibraryActor(request);
    const result = await setBookFavorite(userId, bookId, desired);

    const response = NextResponse.json(result, {
      headers: { "Cache-Control": "no-store" },
    });
    if (guestCookieToSet) {
      response.headers.append("Set-Cookie", guestCookieToSet);
    }
    return response;
  } catch (error) {
    console.error("[api/library/favorite] POST failed:", error);
    return NextResponse.json(
      { error: "failed_to_update_favorite" },
      { status: 500, headers: { "Cache-Control": "no-store" } },
    );
  }
}
