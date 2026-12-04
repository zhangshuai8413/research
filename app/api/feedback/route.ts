import { isSameOriginRequest } from "@/lib/admin-auth";
import {
  createFeedback,
  MAX_FEEDBACK_FILE_BYTES,
  MAX_FEEDBACK_FILES,
  MAX_FEEDBACK_TOTAL_BYTES,
  validateAttachmentFile,
  type FeedbackAttachmentInput,
} from "@/lib/analytics/feedback";
import { formatLocation, maskIp } from "@/lib/analytics/geo";
import { isAllowedAppId } from "@/lib/analytics/store";
import { analyticsCorsOrigins, appEnv } from "@/lib/env";
import { clientKey, rateLimit } from "@/lib/rate-limit";

export const runtime = "nodejs";

function isAllowedFeedbackOrigin(request: Request): boolean {
  if (isSameOriginRequest(request)) return true;
  const origin = request.headers.get("origin");
  if (!origin) return true;
  return analyticsCorsOrigins().includes(origin.replace(/\/$/, ""));
}

async function resolveGeo(request: Request) {
  const rawIp =
    request.headers.get("cf-connecting-ip") ||
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "";
  let cf: { country?: string; region?: string; city?: string } | undefined = (
    request as unknown as { cf?: { country?: string; region?: string; city?: string } }
  ).cf;
  if (!cf) {
    try {
      const { getCloudflareContext } = await import("@opennextjs/cloudflare");
      const ctx = await getCloudflareContext({ async: true });
      cf = ctx?.cf as { country?: string; region?: string; city?: string } | undefined;
    } catch {}
  }
  if (!cf) {
    const country = request.headers.get("cf-ipcountry") || undefined;
    const region = request.headers.get("cf-region") || undefined;
    const city = request.headers.get("cf-ipcity") || request.headers.get("cf-city") || undefined;
    if (country || region || city) cf = { country, region, city };
  }
  return {
    ip: maskIp(rawIp) || undefined,
    location: formatLocation(cf, rawIp) || undefined,
  };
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
      const check = validateAttachmentFile(file.name, file.type, file.size);
      if (!check.ok) {
        return Response.json({ error: check.error }, { status: 400 });
      }
      const buf = new Uint8Array(await file.arrayBuffer());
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

  const geo = await resolveGeo(request);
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
