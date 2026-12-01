import type { Metadata } from "next";
import { headers } from "next/headers";
import { AnalyticsTracker } from "@/components/AnalyticsTracker";
import { isPublicSite } from "@/lib/env";
import "./globals.css";

export async function generateMetadata(): Promise<Metadata> {
  const host = (await headers()).get("host");
  return {
    title: "明账 · Clear Ledger",
    description: "用 AI 把百页财报与行业研报，译成 8 分钟能读完的图解书。",
    robots: isPublicSite(host) ? undefined : { index: false, follow: false },
  };
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const locale = (await headers()).get("x-locale") === "en" ? "en" : "zh";
  return (
    <html lang={locale}>
      <body>
        {children}
        <AnalyticsTracker />
      </body>
    </html>
  );
}
