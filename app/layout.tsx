import type { Metadata } from "next";
import { headers } from "next/headers";
import { AnalyticsTracker } from "@/components/AnalyticsTracker";
import { isActiveLocale } from "@/lib/locales";
import { isPublicSite } from "@/lib/env";
import {
  DEFAULT_THEME,
  TEXT_SIZE_STORAGE_KEY,
  THEME_STORAGE_KEY,
  THEMES,
} from "@/lib/themes";
import "./globals.css";

const NON_DEFAULT_THEMES = THEMES.map((t) => t.id)
  .filter((id) => id !== DEFAULT_THEME)
  .join("|");

const THEME_INIT_SCRIPT = `(function(){try{var t=localStorage.getItem(${JSON.stringify(THEME_STORAGE_KEY)});if(t&&/^(?:${NON_DEFAULT_THEMES})$/.test(t)){document.documentElement.dataset.theme=t;}var s=localStorage.getItem(${JSON.stringify(TEXT_SIZE_STORAGE_KEY)});if(s==="large"){document.documentElement.dataset.textSize="large";}}catch(e){}})();`;

export async function generateMetadata(): Promise<Metadata> {
  const host = (await headers()).get("host");
  return {
    title: "明账 · Clear Ledger",
    description: "把百页财报与行业研报，拆成一本能读完的图解书。",
    robots: isPublicSite(host) ? undefined : { index: false, follow: false },
  };
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const headerLocale = (await headers()).get("x-locale") ?? "";
  const locale = isActiveLocale(headerLocale) ? headerLocale : "zh";
  return (
    <html lang={locale} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body>
        {children}
        <AnalyticsTracker />
      </body>
    </html>
  );
}
