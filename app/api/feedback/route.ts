import {
  createFeedback,
  MAX_FEEDBACK_FILE_BYTES,
  MAX_FEEDBACK_FILES,
  MAX_FEEDBACK_TOTAL_BYTES,
  validateAttachmentFile,
  type FeedbackAttachmentInput,
} from "@/lib/analytics/feedback";
import { resolveRequestGeo } from "@/lib/analytics/geo";
import { isAllowedAppId } from "@/lib/analytics/store";
import { analyticsCorsOrigins, appEnv } from "@/lib/env";
import { isSameOriginRequest } from "@/lib/http";
import { clientKey, rateLimit } from "@/lib/rate-limit";

export const runtime = "nodejs";

function isAllowedFeedbackOrigin(request: Request): boolean {
  if (isSameOriginRequest(request)) return true;
  const origin = request.headers.get("origin");
  if (!origin) return true;
  return analyticsCorsOrigins().includes(origin.replace(/\/$/, ""));
}

export async function POST(request: Request) {
  if (!isAllowedFeedbackOrigin(request)) {
    return Response.json({ error: "forbidden" }, { status: 403 });
  }
  if (!rateLimit(clientKey(request, "feedback"), 10, 10 * 60_000)) {
    return Response.json({ error: "提交太频繁，请稍后再试" }, { status: 429 });
  }

  let body = "";
  let contact = "";
  let locale = "zh";
  let pagePath = "";
  let appId = "research";
  let sessionId = "";
  let visitorId = "";
  const attachments: FeedbackAttachmentInput[] = [];

  const contentType = request.headers.get("content-type") || "";
  if (contentType.includes("multipart/form-data")) {
    let form: FormData;
    try {
      form = await request.formData();
    } catch {
      return Response.json({ error: "表单数据解析失败" }, { status: 400 });
    }

    body = String(form.get("body") ?? "").trim();
    contact = String(form.get("contact") ?? "").trim().slice(0, 120);
    locale = String(form.get("locale") ?? "zh").trim().slice(0, 12) || "zh";
    pagePath = String(form.get("pagePath") ?? "").trim().slice(0, 300);
    appId = String(form.get("appId") ?? "research").trim() || "research";
    sessionId = String(form.get("sessionId") ?? "").trim().slice(0, 80);
    visitorId = String(form.get("visitorId") ?? "").trim().slice(0, 80);

    const fileEntries = form.getAll("files").filter((entry): entry is File => entry instanceof File && entry.size > 0);
    if (fileEntries.length > MAX_FEEDBACK_FILES) {
      return Response.json({ error: `最多上传 ${MAX_FEEDBACK_FILES} 个附件` }, { status: 400 });
    }

    let totalBytes = 0;
    for (const file of fileEntries) {
      if (file.size > MAX_FEEDBACK_FILE_BYTES) {
        return Response.json(
          { error: `文件「${file.name}」超过 ${Math.round(MAX_FEEDBACK_FILE_BYTES / (1024 * 1024))} MB 限制` },
          { status: 400 },
        );
      }
      totalBytes += file.size;
      if (totalBytes > MAX_FEEDBACK_TOTAL_BYTES) {
        return Response.json(
          { error: `附件总大小不能超过 ${Math.round(MAX_FEEDBACK_TOTAL_BYTES / (1024 * 1024))} MB` },
          { status: 400 },
        );
      }
      const preCheck = validateAttachmentFile(file.name, file.type, file.size);
      if (!preCheck.ok) {
        return Response.json({ error: preCheck.error }, { status: 400 });
      }
      const buf = new Uint8Array(await file.arrayBuffer());
      const check = validateAttachmentFile(file.name, file.type, buf.byteLength, buf);
      if (!check.ok) {
        return Response.json({ error: check.error }, { status: 400 });
      }
      attachments.push({
        filename: check.safeName,
        mimeType: check.safeMime,
        bytes: buf,
      });
    }
  } else {
    const payload = await request.json().catch(() => null);
    if (!payload || typeof payload !== "object") {
      return Response.json({ error: "无效请求" }, { status: 400 });
    }
    body = String(payload.body ?? "").trim();
    contact = String(payload.contact ?? "").trim().slice(0, 120);
    locale = String(payload.locale ?? "zh").trim().slice(0, 12) || "zh";
    pagePath = String(payload.pagePath ?? "").trim().slice(0, 300);
    appId = String(payload.appId ?? "research").trim() || "research";
    sessionId = String(payload.sessionId ?? "").trim().slice(0, 80);
    visitorId = String(payload.visitorId ?? "").trim().slice(0, 80);
  }

  if (!isAllowedAppId(appId)) {
    appId = "research";
  }

  if ((!body && attachments.length === 0) || body.length > 2000) {
    return Response.json({ error: "请填写反馈内容（2000 字以内）或上传至少一个附件" }, { status: 400 });
  }

  const geo = await resolveRequestGeo(request);
  try {
    const item = await createFeedback({
      appId,
      locale,
      bookId: "general",
      chapterId: "settings",
      kind: "feedback",
      body,
      pagePath: pagePath || undefined,
      contact: contact || undefined,
      env: appEnv(),
      ip: geo.ip,
      location: geo.location,
      sessionId: sessionId || undefined,
      visitorId: visitorId || undefined,
      attachments,
    });
    return Response.json({ ok: true, id: item.id, attachmentCount: item.attachments?.length ?? 0 });
  } catch (err) {
    const msg = err instanceof Error ? err.message : "提交失败，请稍后重试";
    return Response.json({ error: msg }, { status: 400 });
  }
}
