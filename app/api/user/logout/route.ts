import { NextResponse } from "next/server";
import { isSameOriginRequest } from "@/lib/http";
import {
  buildClearUserSessionCookie,
  isSecureRequest,
  revokeSessionFromRequest,
} from "@/lib/user-auth";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  if (!isSameOriginRequest(request)) {
    return NextResponse.json(
      { error: "invalid_origin" },
      { status: 403, headers: { "Cache-Control": "no-store" } },
    );
  }

  try {
    await revokeSessionFromRequest(request);
  } catch (error) {
    console.error("[api/user/logout] revoke failed:", error);
  }

  const response = NextResponse.json(
    { ok: true },
    { headers: { "Cache-Control": "no-store" } },
  );
  response.headers.append("Set-Cookie", buildClearUserSessionCookie(isSecureRequest(request)));
  return response;
}
