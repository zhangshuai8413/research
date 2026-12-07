import { NextResponse } from "next/server";
import { isSameOriginRequest } from "@/lib/http";
import {
  buildGuestIdCookie,
  buildUserSessionCookie,
  createOrResumeGuestSession,
  getGuestUuidFromRequest,
  getUserFromRequest,
  isSecureRequest,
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
    const existing = await getUserFromRequest(request);
    if (existing) {
      return NextResponse.json(
        { authenticated: true, user: existing },
        { headers: { "Cache-Control": "no-store" } },
      );
    }

    const guestCookieUuid = getGuestUuidFromRequest(request);
    const { user, token } = await createOrResumeGuestSession(guestCookieUuid);
    const secure = isSecureRequest(request);

    const response = NextResponse.json(
      { authenticated: true, user },
      { headers: { "Cache-Control": "no-store" } },
    );
    response.headers.append("Set-Cookie", buildUserSessionCookie(token, secure));
    response.headers.append("Set-Cookie", buildGuestIdCookie(user.id, secure));
    return response;
  } catch (error) {
    console.error("[api/user/guest] failed:", error);
    return NextResponse.json(
      { error: "guest_login_failed" },
      { status: 500, headers: { "Cache-Control": "no-store" } },
    );
  }
}
