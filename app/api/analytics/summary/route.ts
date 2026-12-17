import { isAdminRequest } from "@/lib/admin-auth";
import { resolveBookTitle } from "@/lib/analytics/labels";
import { allowedAppIds, isAllowedAppId, summarizeRange } from "@/lib/analytics/store";
import { getLibraryEngagementSummary } from "@/lib/library-store";
import { getActiveSubscriberCount } from "@/lib/subscribers-store";

export const runtime = "nodejs";

function unauthorized() {
  return Response.json({ error: "unauthorized" }, { status: 401, headers: { "Cache-Control": "no-store" } });
}

export async function GET(request: Request) {
  if (!(await isAdminRequest(request))) return unauthorized();

  const url = new URL(request.url);
  const appId = (url.searchParams.get("appId") ?? "research").trim() || "research";
  const to = (url.searchParams.get("to") ?? new Date().toISOString().slice(0, 10)).trim();
  const fromDefault = new Date(`${to}T00:00:00.000Z`);
  fromDefault.setUTCDate(fromDefault.getUTCDate() - 6);
  const from = (url.searchParams.get("from") ?? fromDefault.toISOString().slice(0, 10)).trim();

  if (!isAllowedAppId(appId) || !/^\d{4}-\d{2}-\d{2}$/.test(from) || !/^\d{4}-\d{2}-\d{2}$/.test(to) || from > to) {
    return Response.json({ error: "invalid" }, { status: 400 });
  }

  const [summary, libraryEngagement, activeSubscribers] = await Promise.all([
    summarizeRange(appId, from, to),
    appId === "research" ? getLibraryEngagementSummary().catch(() => null) : Promise.resolve(null),
    appId === "research" ? getActiveSubscriberCount().catch(() => 0) : Promise.resolve(0),
  ]);
  const books = summary.books.map((book) => ({
    ...book,
    title: resolveBookTitle(book.bookId),
  }));
  const topChapters = summary.topChapters.map((chapter) => ({
    ...chapter,
    bookTitle: resolveBookTitle(chapter.bookId),
  }));
  const libraryStats = libraryEngagement
    ? {
        ...libraryEngagement,
        activeSubscribers,
        topBooks: libraryEngagement.topBooks.map((item) => ({
          ...item,
          title: resolveBookTitle(item.bookId),
        })),
      }
    : undefined;

  return Response.json(
    {
      apps: allowedAppIds(),
      summary: { ...summary, books, topChapters, libraryStats },
    },
    { headers: { "Cache-Control": "no-store" } },
  );
}
