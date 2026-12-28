import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { ACTIVE_LOCALES, detectPreferredLocale, isActiveLocale } from "@/lib/locales";
import type { Locale } from "@/lib/types";

const MONITOR_HOST = "monitor.alan-design.win";
const BOT_UA_RE =
  /bot|crawler|spider|slurp|twitterbot|facebookexternalhit|facebot|slackbot|telegrambot|whatsapp|discordbot|linkedinbot|applebot|googlebot|bingbot|yandex|baiduspider|duckduckbot|embedly|quora|pinterest|vkshare|w3c_validator|preview/i;

function extractPathLocale(pathname: string): Locale | null {
  for (const code of ACTIVE_LOCALES) {
    if (pathname === `/${code}` || pathname.startsWith(`/${code}/`)) {
      return code;
    }
  }
  return null;
}

function isDocumentNavigation(request: NextRequest): boolean {
  if (request.method !== "GET") return false;
  if (request.headers.get("rsc")) return false;
  if (request.headers.get("next-router-prefetch")) return false;
  if (request.headers.get("purpose") === "prefetch") return false;
  if (request.headers.get("sec-purpose") === "prefetch") return false;
  const ua = request.headers.get("user-agent") ?? "";
  if (BOT_UA_RE.test(ua)) return false;
  return true;
}

function redirectWithLocaleHeaders(
  request: NextRequest,
  nextPathname: string
) {
  const url = request.nextUrl.clone();
  url.pathname = nextPathname;
  const response = NextResponse.redirect(url, 302);
  response.headers.set("Vary", "Accept-Language, Cookie");
  response.headers.set("Cache-Control", "private, no-store");
  return response;
}

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // On Cloudflare Workers, existing /_next/static/* files are served directly by ASSETS
  // before hitting the Worker. A request reaching here with a cf-ray header means the
  // asset does not exist (e.g. an old chunk hash from a previous deployment): short-circuit
  // with a lightweight 404 instead of importing the full Next.js SSR handler (~200-460ms CPU).
  if (pathname.startsWith("/_next/static/")) {
    if (request.headers.has("cf-ray")) {
      return new NextResponse("Not Found", {
        status: 404,
        headers: { "Cache-Control": "no-store" },
      });
    }
    return NextResponse.next();
  }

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

  if (pathname === "/monitor" || pathname.startsWith("/monitor/")) {
    return NextResponse.next();
  }

  const saved = request.cookies.get("locale")?.value ?? "";
  const hasManualLocale = isActiveLocale(saved);
  const acceptLanguage = request.headers.get("accept-language") ?? "";
  const country =
    request.headers.get("cf-ipcountry") ?? request.headers.get("x-vercel-ip-country") ?? "";
  const detected = detectPreferredLocale({ acceptLanguage, country });
  const preferredLocale: Locale = hasManualLocale ? saved : detected.locale;
  const isUserNav = isDocumentNavigation(request);

  if (pathname === "/") {
    return redirectWithLocaleHeaders(request, `/${preferredLocale}`);
  }

  const pathLocale = extractPathLocale(pathname);

  // Support locale-less share URLs (e.g. /alibaba -> /ja/alibaba)
  if (!pathLocale) {
    return redirectWithLocaleHeaders(request, `/${preferredLocale}${pathname}`);
  }

  // Always serve explicit locale paths (/zh/*, /en/*, /ja/*, /ko/*) directly with HTTP 200
  // for both crawlers and users (no geo/Accept-Language 302 override on explicit locale URLs).
  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-locale", pathLocale);
  const response = NextResponse.next({ request: { headers: requestHeaders } });

  if (host && host !== "research.alan-design.win") {
    response.headers.set("X-Robots-Tag", "noindex, nofollow");
  }

  // Prevent browsers and edge caches from serving stale HTML referencing deleted chunk hashes
  // after a new Cloudflare Workers deployment.
  if (isUserNav) {
    response.headers.set("Cache-Control", "public, max-age=0, must-revalidate");
    response.headers.set("CDN-Cache-Control", "no-store");
  }

  return response;
}

export const config = {
  matcher: [
    "/_next/static/:path*",
    "/((?!api|_next|favicon\\.ico|icon|apple-icon|opengraph-image|twitter-image|.*\\..*).*)",
  ],
};
