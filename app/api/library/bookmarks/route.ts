import { NextResponse } from "next/server";
import { getBook } from "@/lib/content";
import {
  deleteParagraphBookmark,
  resolveLibraryActor,
  upsertParagraphBookmark,
} from "@/lib/library-store";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  try {
    const body = (await request.json().catch(() => null)) as {
      id?: unknown;
      bookId?: unknown;
      chapterId?: unknown;
      chapterTitle?: unknown;
      paragraphIndex?: unknown;
      excerpt?: unknown;
      note?: unknown;
    } | null;

    const bookId = typeof body?.bookId === "string" ? body.bookId.trim() : "";
    const chapterId = typeof body?.chapterId === "string" ? body.chapterId.trim() : "";
    const excerpt = typeof body?.excerpt === "string" ? body.excerpt.trim() : "";

    const book = bookId ? getBook(bookId) : undefined;
    const validChapter = Boolean(book && book.chapters.some((ch) => ch.id === chapterId));
    if (!book || !validChapter || !excerpt) {
      return NextResponse.json(
        { error: "invalid_bookmark_payload" },
        { status: 400, headers: { "Cache-Control": "no-store" } },
      );
    }

    const id = typeof body?.id === "string" ? body.id.trim() : undefined;
    const chapterTitle = typeof body?.chapterTitle === "string" ? body.chapterTitle.trim() : "";
    const paragraphIndex = typeof body?.paragraphIndex === "number" ? body.paragraphIndex : 0;
    const note = typeof body?.note === "string" ? body.note : "";

    const { userId, guestCookieToSet } = await resolveLibraryActor(request);
    const bookmark = await upsertParagraphBookmark(userId, {
      id,
      bookId,
      chapterId,
      chapterTitle,
      paragraphIndex,
      excerpt,
      note,
    });

    const response = NextResponse.json(
      { ok: true, bookmark },
      { headers: { "Cache-Control": "no-store" } },
    );
    if (guestCookieToSet) {
      response.headers.append("Set-Cookie", guestCookieToSet);
    }
    return response;
  } catch (error) {
    console.error("[api/library/bookmarks] POST failed:", error);
    return NextResponse.json(
      { error: "failed_to_save_bookmark" },
      { status: 500, headers: { "Cache-Control": "no-store" } },
    );
  }
}

export async function DELETE(request: Request) {
  try {
    const url = new URL(request.url);
    const id = url.searchParams.get("id")?.trim() ?? "";
    if (!id) {
      return NextResponse.json(
        { error: "missing_bookmark_id" },
        { status: 400, headers: { "Cache-Control": "no-store" } },
      );
    }

    const { userId, guestCookieToSet } = await resolveLibraryActor(request);
    await deleteParagraphBookmark(userId, id);

    const response = NextResponse.json(
      { ok: true },
      { headers: { "Cache-Control": "no-store" } },
    );
    if (guestCookieToSet) {
      response.headers.append("Set-Cookie", guestCookieToSet);
    }
    return response;
  } catch (error) {
    console.error("[api/library/bookmarks] DELETE failed:", error);
    return NextResponse.json(
      { error: "failed_to_delete_bookmark" },
      { status: 500, headers: { "Cache-Control": "no-store" } },
    );
  }
}
