import { NextResponse } from "next/server";
import {
  createGoogleAuthStart,
  getRequestOrigin,
  sanitizeReturnTo,
} from "@/lib/user-auth";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const returnTo = sanitizeReturnTo(url.searchParams.get("returnTo"), "/zh");

  const start = await createGoogleAuthStart(request, returnTo);
  if (!start) {
    const fallback = new URL(returnTo, getRequestOrigin(request));
    fallback.searchParams.set("auth_error", "google_not_configured");
    return NextResponse.redirect(fallback.toString(), {
      status: 302,
      headers: { "Cache-Control": "no-store" },
    });
  }

  const response = NextResponse.redirect(start.authUrl, {
    status: 302,
    headers: { "Cache-Control": "no-store" },
  });
  response.headers.append("Set-Cookie", start.stateCookie);
  return response;
}
