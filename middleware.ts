import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { ACTIVE_LOCALES, detectLocaleFromAcceptLanguage, isActiveLocale } from "@/lib/locales";

const MONITOR_HOST = "monitor.alan-design.win";

function extractPathLocale(pathname: string) {
  for (const code of ACTIVE_LOCALES) {
    if (pathname === `/${code}` || pathname.startsWith(`/${code}/`)) {
      return code;
    }
  }
  return null;
}

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const host = (request.headers.get("x-forwarded-host") || request.headers.get("host") || "")
    .split(":")[0]
    .toLowerCase();

  if (host === MONITOR_HOST) {
    if (pathname === "/") {
      const url = request.nextUrl.clone();
      url.pathname = "/monitor";
      return NextResponse.rewrite(url);
    }
    if (extractPathLocale(pathname)) {
      const url = request.nextUrl.clone();
      url.pathname = "/";
      return NextResponse.redirect(url);
    }
    return NextResponse.next();
  }

  if (pathname === "/") {
    const saved = request.cookies.get("locale")?.value ?? "";
    const header = request.headers.get("accept-language") ?? "";
    const locale = isActiveLocale(saved) ? saved : detectLocaleFromAcceptLanguage(header);
    const url = request.nextUrl.clone();
    url.pathname = `/${locale}`;
    return NextResponse.redirect(url);
  }

  const locale = extractPathLocale(pathname);
  if (!locale) return NextResponse.next();

  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-locale", locale);
  return NextResponse.next({ request: { headers: requestHeaders } });
}

export const config = {
  matcher: ["/", "/zh", "/zh/:path*", "/en", "/en/:path*", "/ja", "/ja/:path*", "/ko", "/ko/:path*"],
};
