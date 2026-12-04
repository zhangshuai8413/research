import { getAdminSession } from "@/lib/admin-auth";

export const runtime = "nodejs";

export async function GET(request: Request) {
  const session = await getAdminSession(request);
  if (!session) {
    return Response.json({ ok: false }, { headers: { "Cache-Control": "no-store" } });
  }
  return Response.json(
    {
      ok: true,
      username: session.username,
      maskedEmail: session.maskedEmail,
      isDefaultPassword: session.isDefaultPassword,
    },
    { headers: { "Cache-Control": "no-store" } },
  );
}
