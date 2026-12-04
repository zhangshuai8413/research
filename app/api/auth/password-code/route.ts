import { getAdminSession, isSameOriginRequest, requestPasswordChangeCode } from "@/lib/admin-auth";
import { clientKey, rateLimit } from "@/lib/rate-limit";

export const runtime = "nodejs";

export async function POST(request: Request) {
  if (!isSameOriginRequest(request)) {
    return Response.json({ error: "forbidden" }, { status: 403 });
  }
  const session = await getAdminSession(request);
  if (!session) {
    return Response.json({ error: "请先登录" }, { status: 401 });
  }
  if (!rateLimit(clientKey(request, `pwd-code-${session.username}`), 5, 10 * 60_000)) {
    return Response.json({ error: "发送太频繁，请稍后再试" }, { status: 429 });
  }

  const result = await requestPasswordChangeCode(session.username);
  if (!result.ok) {
    return Response.json({ error: result.error }, { status: result.status });
  }
  return Response.json(
    {
      ok: true,
      maskedEmail: result.maskedEmail,
      ...(result.devCode ? { devCode: result.devCode } : {}),
    },
    { headers: { "Cache-Control": "no-store" } },
  );
}
