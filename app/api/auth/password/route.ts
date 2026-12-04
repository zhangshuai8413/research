import { changeAdminPassword, createSessionCookie, getAdminSession, isSameOriginRequest } from "@/lib/admin-auth";

export const runtime = "nodejs";

export async function POST(request: Request) {
  if (!isSameOriginRequest(request)) {
    return Response.json({ error: "forbidden" }, { status: 403 });
  }
  const session = await getAdminSession(request);
  if (!session) {
    return Response.json({ error: "请先登录" }, { status: 401 });
  }

  const payload = await request.json().catch(() => null);
  const currentPassword = typeof payload?.currentPassword === "string" ? payload.currentPassword : "";
  const newPassword = typeof payload?.newPassword === "string" ? payload.newPassword : "";
  const code = typeof payload?.code === "string" ? payload.code : "";

  const result = await changeAdminPassword(session.username, currentPassword, newPassword, code);
  if (!result.ok) {
    return Response.json({ error: result.error }, { status: 400 });
  }

  const cookie = await createSessionCookie(session.username, result.version, request);
  return Response.json(
    { ok: true },
    {
      headers: {
        "Set-Cookie": cookie,
        "Cache-Control": "no-store",
      },
    },
  );
}
