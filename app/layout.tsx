import type { Metadata } from "next";
import { headers } from "next/headers";
import { AnalyticsTracker } from "@/components/AnalyticsTracker";
import { isActiveLocale } from "@/lib/locales";
import { appEnv, isPublicSite } from "@/lib/env";
import {
  DEFAULT_THEME,
  FONT_STYLE_STORAGE_KEY,
  MEASURE_STORAGE_KEY,
  TEXT_SIZE_STORAGE_KEY,
  THEME_AUTO_STORAGE_KEY,
  THEME_STORAGE_KEY,
  THEMES,
} from "@/lib/themes";
import "./globals.css";

const NON_DEFAULT_THEMES = THEMES.map((t) => t.id)
  .filter((id) => id !== DEFAULT_THEME)
  .join("|");

const THEME_INIT_SCRIPT = `(function(){try{var auto=localStorage.getItem(${JSON.stringify(THEME_AUTO_STORAGE_KEY)})==="1";var t=localStorage.getItem(${JSON.stringify(THEME_STORAGE_KEY)});if(auto&&window.matchMedia&&window.matchMedia("(prefers-color-scheme: dark)").matches){document.documentElement.dataset.theme="slate";}else if(t&&/^(?:${NON_DEFAULT_THEMES})$/.test(t)){document.documentElement.dataset.theme=t;}var s=localStorage.getItem(${JSON.stringify(TEXT_SIZE_STORAGE_KEY)});if(s==="large"){document.documentElement.dataset.textSize="large";}var m=localStorage.getItem(${JSON.stringify(MEASURE_STORAGE_KEY)});if(m==="wide"){document.documentElement.dataset.measure="wide";}var f=localStorage.getItem(${JSON.stringify(FONT_STYLE_STORAGE_KEY)});if(f==="sans"){document.documentElement.dataset.fontStyle="sans";}}catch(e){}})();`;

export async function generateMetadata(): Promise<Metadata> {
  const host = (await headers()).get("host");
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://research.alan-design.win";
  return {
    metadataBase: new URL(siteUrl),
    title: "明账 · Clear Ledger",
    description: "把百页财报与行业研报，拆成一本能读完的图解书。",
    robots: isPublicSite(host) ? undefined : { index: false, follow: false },
    icons: {
      icon: [
        { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
        { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
      ],
      shortcut: "/icon-192.png",
      apple: "/apple-touch-icon.png",
    },
    appleWebApp: {
      capable: true,
      title: "明账",
      statusBarStyle: "default",
    },
    openGraph: {
      siteName: "明账 · Clear Ledger",
      images: [
        { url: "/og-cover.png", width: 1200, height: 630, alt: "明账 · Clear Ledger" },
        { url: "/icon-512.png", width: 512, height: 512, alt: "明账 · Clear Ledger" },
      ],
    },
    twitter: {
      card: "summary_large_image",
      images: ["/og-cover.png"],
    },
  };
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const hdrs = await headers();
  const headerLocale = hdrs.get("x-locale") ?? "";
  const host = (hdrs.get("x-forwarded-host") || hdrs.get("host") || "").split(":")[0].toLowerCase();
  const locale = isActiveLocale(headerLocale) ? headerLocale : "zh";
  const showTestBanner = host.startsWith("test.") || appEnv() === "test";
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://research.alan-design.win";
  return (
    <html lang={locale} suppressHydrationWarning>
      <head>
        <meta itemProp="image" content={`${siteUrl}/icon-512.png`} />
        <link
          rel="alternate"
          type="application/rss+xml"
          title="Clear Ledger RSS"
          href={`/rss.xml?locale=${locale}`}
        />
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body>
        {/* Offscreen >=300px brand image for WeChat/QQ in-app share card thumbnail fallback */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/icon-512.png"
          alt=""
          width={320}
          height={320}
          aria-hidden="true"
          className="wx-share-thumb"
        />
        {showTestBanner ? (
          <div className="env-test-banner" role="status">
            {locale === "zh"
              ? "测试环境 · 仅用于内部预览（已启用 noindex，请勿对外分享此链接）"
              : "Staging Environment · Internal preview only (noindex enabled)"}
          </div>
        ) : null}
        {children}
        <AnalyticsTracker />
      </body>
    </html>
  );
}
