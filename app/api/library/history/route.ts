import { NextResponse } from "next/server";
import { getBook } from "@/lib/content";
import { isSameOriginRequest } from "@/lib/http";
import {
  deleteBookHistory,
  recordBookHistory,
  resolveLibraryActor,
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
      chapterId?: unknown;
      chapterIndex?: unknown;
      totalChapters?: unknown;
    } | null;

    const bookId = typeof body?.bookId === "string" ? body.bookId.trim() : "";
    const book = bookId ? getBook(bookId) : undefined;
    if (!book) {
      return NextResponse.json(
        { error: "invalid_book_id" },
        { status: 400, headers: { "Cache-Control": "no-store" } },
      );
    }

    const rawChapterId = typeof body?.chapterId === "string" ? body.chapterId.trim() : null;
    const chapterId =
      rawChapterId && book.chapters.some((c) => c.id === rawChapterId && c.released)
        ? rawChapterId
        : null;
    const maxChapters = book.chapters.length;
    const rawChapterIndex =
      typeof body?.chapterIndex === "number" && Number.isFinite(body.chapterIndex)
        ? Math.floor(body.chapterIndex)
        : 0;
    const rawTotalChapters =
      typeof body?.totalChapters === "number" && Number.isFinite(body.totalChapters)
        ? Math.floor(body.totalChapters)
        : 0;
    const chapterIndex = Math.min(Math.max(0, rawChapterIndex), Math.max(0, maxChapters - 1));
    const totalChapters = Math.min(Math.max(0, rawTotalChapters), maxChapters);

    const { userId, guestCookieToSet } = await resolveLibraryActor(request);
    const entry = await recordBookHistory(userId, {
      bookId,
      chapterId,
      chapterIndex,
      totalChapters,
    });

    const response = NextResponse.json(
      { ok: true, entry },
      { headers: { "Cache-Control": "no-store" } },
    );
    if (guestCookieToSet) {
      response.headers.append("Set-Cookie", guestCookieToSet);
    }
    return response;
  } catch (error) {
    console.error("[api/library/history] POST failed:", error);
    return NextResponse.json(
      { error: "failed_to_record_history" },
      { status: 500, headers: { "Cache-Control": "no-store" } },
    );
  }
}

export async function DELETE(request: Request) {
  if (!isSameOriginRequest(request)) {
    return NextResponse.json(
      { error: "invalid_origin" },
      { status: 403, headers: { "Cache-Control": "no-store" } },
    );
  }

  try {
    const url = new URL(request.url);
    const bookId = url.searchParams.get("bookId")?.trim() || null;

    const { userId, guestCookieToSet } = await resolveLibraryActor(request);
    await deleteBookHistory(userId, bookId);

    const response = NextResponse.json(
      { ok: true },
      { headers: { "Cache-Control": "no-store" } },
    );
    if (guestCookieToSet) {
      response.headers.append("Set-Cookie", guestCookieToSet);
    }
    return response;
  } catch (error) {
    console.error("[api/library/history] DELETE failed:", error);
    return NextResponse.json(
      { error: "failed_to_delete_history" },
      { status: 500, headers: { "Cache-Control": "no-store" } },
    );
  }
}
