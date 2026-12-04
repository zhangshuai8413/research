import { isAdminRequest } from "@/lib/admin-auth";
import { getFeedbackAttachment, SAFE_INLINE_IMAGE_MIMES } from "@/lib/analytics/feedback";

export const runtime = "nodejs";

export async function GET(request: Request) {
  if (!(await isAdminRequest(request))) {
    return Response.json({ error: "unauthorized" }, { status: 401, headers: { "Cache-Control": "no-store" } });
  }

  const url = new URL(request.url);
  const id = (url.searchParams.get("id") ?? "").trim();
  const forceDownload = url.searchParams.get("download") === "1";
  if (!id) {
    return Response.json({ error: "invalid" }, { status: 400, headers: { "Cache-Control": "no-store" } });
  }

  const found = await getFeedbackAttachment(id);
  if (!found) {
    return Response.json({ error: "not_found" }, { status: 404, headers: { "Cache-Control": "no-store" } });
  }

  const { meta, bytes } = found;
  const isSafeInlineImage =
    !forceDownload && meta.kind === "image" && SAFE_INLINE_IMAGE_MIMES.has(meta.mimeType);

  const encodedName = encodeURIComponent(meta.filename);
  const asciiFallback = meta.filename.replace(/[^\x20-\x7E]/g, "_").replace(/["\\]/g, "_") || "attachment";
  const disposition = isSafeInlineImage
    ? `inline; filename="${asciiFallback}"; filename*=UTF-8''${encodedName}`
    : `attachment; filename="${asciiFallback}"; filename*=UTF-8''${encodedName}`;

  const headers: Record<string, string> = {
    "Content-Type": isSafeInlineImage ? meta.mimeType : meta.mimeType || "application/octet-stream",
    "Content-Disposition": disposition,
    "Content-Length": String(bytes.byteLength),
    "X-Content-Type-Options": "nosniff",
    "Cache-Control": "private, no-store",
  };
  if (!isSafeInlineImage) {
    headers["Content-Security-Policy"] = "sandbox";
  }

  return new Response(Buffer.from(bytes), { status: 200, headers });
}
