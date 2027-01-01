import { isAdminRequest } from "@/lib/admin-auth";
import { resolveBookTitle } from "@/lib/analytics/labels";
import { getActiveSubscriberCount, listActiveSubscribers } from "@/lib/subscribers-store";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function csvCell(value: string): string {
  const safe = /^[=+\-@\t\r]/.test(value) ? `'${value}` : value;
  return `"${safe.replace(/"/g, '""')}"`;
}

export async function GET(request: Request) {
  if (!(await isAdminRequest(request))) {
    return Response.json(
      { error: "unauthorized" },
      { status: 401, headers: { "Cache-Control": "no-store" } },
    );
  }

  const url = new URL(request.url);
  const format = (url.searchParams.get("format") ?? "json").toLowerCase();
  const [subscribers, total] = await Promise.all([
    listActiveSubscribers(2000),
    getActiveSubscriberCount(),
  ]);

  if (format === "csv") {
    const header = ["email", "locale", "source_book_id", "source_book_title", "subscribed_at"].join(",");
    const lines = subscribers.map((item) =>
      [
        csvCell(item.email),
        csvCell(item.locale),
        csvCell(item.sourceBookId ?? ""),
        csvCell(item.sourceBookId ? resolveBookTitle(item.sourceBookId) : ""),
        csvCell(item.createdAt ? new Date(item.createdAt).toISOString() : ""),
      ].join(","),
    );
    const bom = "\uFEFF";
    const dateStr = new Date().toISOString().slice(0, 10);
    return new Response(`${bom}${header}\n${lines.join("\n")}\n`, {
      status: 200,
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": `attachment; filename="alan-research-subscribers-${dateStr}.csv"`,
        "Cache-Control": "no-store",
      },
    });
  }

  const byLocale: Record<string, number> = {};
  for (const item of subscribers) {
    byLocale[item.locale] = (byLocale[item.locale] ?? 0) + 1;
  }

  return Response.json(
    {
      total,
      byLocale,
      subscribers: subscribers.slice(0, 100).map((item) => ({
        email: item.email,
        locale: item.locale,
        sourceBookId: item.sourceBookId,
        sourceBookTitle: item.sourceBookId ? resolveBookTitle(item.sourceBookId) : null,
        createdAt: item.createdAt,
      })),
    },
    { headers: { "Cache-Control": "no-store" } },
  );
}
