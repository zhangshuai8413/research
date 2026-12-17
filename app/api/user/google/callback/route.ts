import { NextResponse } from "next/server";
import { mergeUserLibraryData } from "@/lib/library-store";
import {
  buildClearOAuthStateCookie,
  buildUserSessionCookie,
  completeGoogleSignIn,
  exchangeGoogleCodeForProfile,
  getGoogleOAuthConfig,
  getGuestUuidFromRequest,
  getRequestOrigin,
  getUserFromRequest,
  isSecureRequest,
  revokeSessionFromRequest,
  verifyGoogleOAuthState,
} from "@/lib/user-auth";

export const dynamic = "force-dynamic";

function redirectWithError(request: Request, returnTo: string, errorCode: string) {
  const target = new URL(returnTo, getRequestOrigin(request));
  target.searchParams.set("auth_error", errorCode);
  const response = NextResponse.redirect(target.toString(), {
    status: 302,
    headers: { "Cache-Control": "no-store" },
  });
  response.headers.append("Set-Cookie", buildClearOAuthStateCookie(isSecureRequest(request)));
  return response;
}

export async function GET(request: Request) {
  const url = new URL(request.url);
  const oauthError = url.searchParams.get("error");
  const code = url.searchParams.get("code");
  const returnedState = url.searchParams.get("state");

  const config = await getGoogleOAuthConfig(request);
  if (!config) {
    return redirectWithError(request, "/zh", "google_not_configured");
  }

  const statePayload = await verifyGoogleOAuthState(request, returnedState, config.clientSecret);
  const returnTo = statePayload?.returnTo ?? "/zh";

  if (oauthError) {
    const safeOauthErr = oauthError.replace(/[^a-z0-9_]/gi, "").slice(0, 32);
    return redirectWithError(
      request,
      returnTo,
      oauthError === "access_denied" ? "cancelled" : `oauth_${safeOauthErr || "error"}`,
    );
  }

  if (!statePayload || !code) {
    return redirectWithError(request, returnTo, "invalid_state");
  }

  try {
    const profile = await exchangeGoogleCodeForProfile(config, code, statePayload.codeVerifier);
    const [currentUser, guestCookieUuid] = await Promise.all([
      getUserFromRequest(request),
      Promise.resolve(getGuestUuidFromRequest(request)),
    ]);

    const { user, token } = await completeGoogleSignIn({
      profile,
      currentUser,
      guestCookieUuid,
    });

    // If switching from a different session, revoke old session; only merge library data from guest identities
    const sourceGuestIds = new Set<string>();
    if (currentUser && currentUser.id !== user.id) {
      if (currentUser.isGuest) {
        sourceGuestIds.add(currentUser.id);
      }
      await revokeSessionFromRequest(request).catch(() => {});
    }
    if (guestCookieUuid && guestCookieUuid !== user.id && (!currentUser || currentUser.isGuest)) {
      sourceGuestIds.add(guestCookieUuid);
    }
    for (const fromId of sourceGuestIds) {
      await mergeUserLibraryData(fromId, user.id).catch(() => {});
    }

    const secure = isSecureRequest(request);
    const target = new URL(returnTo, getRequestOrigin(request));
    const response = NextResponse.redirect(target.toString(), {
      status: 302,
      headers: { "Cache-Control": "no-store" },
    });
    response.headers.append("Set-Cookie", buildClearOAuthStateCookie(secure));
    response.headers.append("Set-Cookie", buildUserSessionCookie(token, secure));
    return response;
  } catch (error) {
    console.error("[api/user/google/callback] failed:", error);
    const rawMsg = error instanceof Error ? error.message : "";
    const isSafeDiagnostic = /^(token_\d+(_[a-z0-9_]+)?|google_userinfo_failed_\d+|google_missing_[a-z_]+)$/i.test(
      rawMsg,
    );
    return redirectWithError(request, returnTo, isSafeDiagnostic ? rawMsg : "google_login_failed");
  }
}
