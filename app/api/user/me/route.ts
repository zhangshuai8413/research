import { NextResponse } from "next/server";
import {
  buildGuestIdCookie,
  generateUuid,
  getGuestUuidFromRequest,
  getUserFromRequest,
  isGoogleOAuthConfigured,
  isSecureRequest,
} from "@/lib/user-auth";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  try {
    const [user, googleEnabled] = await Promise.all([
      getUserFromRequest(request),
      isGoogleOAuthConfigured(),
    ]);

    const existingGuestUuid = getGuestUuidFromRequest(request);
    const guestUuid = user?.id ?? existingGuestUuid ?? generateUuid();

    const response = NextResponse.json(
      {
        authenticated: Boolean(user),
        user,
        guestUuid,
        googleEnabled,
      },
      { headers: { "Cache-Control": "no-store" } },
    );

    if (!user && !existingGuestUuid) {
      response.headers.append("Set-Cookie", buildGuestIdCookie(guestUuid, isSecureRequest(request)));
    }

    return response;
  } catch (error) {
    console.error("[api/user/me] failed:", error);
    return NextResponse.json(
      { error: "failed_to_load_user" },
      { status: 500, headers: { "Cache-Control": "no-store" } },
    );
  }
}
