import { authenticateAdmin, createSessionCookie, isSameOriginRequest } from "@/lib/admin-auth";
import { clientKey, rateLimit } from "@/lib/rate-limit";

export const runtime = "nodejs";

export async function POST(request: Request) {
  if (!isSameOriginRequest(request)) {
    return Response.json({ error: "forbidden" }, { status: 403 });
  }
  if (!rateLimit(clientKey(request, "admin-login"), 10, 10 * 60_000)) {
    return Response.json({ error: "尝试次数太多，请十分钟后再试" }, { status: 429 });
  }

  const payload = await request.json().catch(() => null);
  const username = typeof payload?.username === "string" ? payload.username : "";
  const password = typeof payload?.password === "string" ? payload.password : "";

  const result = await authenticateAdmin(username, password);
  if (!result.ok) {
    return Response.json({ error: result.error }, { status: 401 });
  }

  const cookie = await createSessionCookie(result.session.username, result.session.version, request);
  return Response.json(
    {
      ok: true,
      username: result.session.username,
      maskedEmail: result.session.maskedEmail,
      isDefaultPassword: result.session.isDefaultPassword,
    },
    {
      headers: {
        "Set-Cookie": cookie,
        "Cache-Control": "no-store",
      },
    },
  );
}
