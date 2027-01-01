import type { Metadata, Viewport } from "next";
import { IBM_Plex_Mono, Inter, Newsreader, Noto_Serif_SC } from "next/font/google";
import { AnalyticsTracker } from "@/components/AnalyticsTracker";
import { EnvTestBanner } from "@/components/EnvTestBanner";
import { ServiceWorkerRegistrar } from "@/components/ServiceWorkerRegistrar";
import { appEnv } from "@/lib/env";
import { SITE_URL } from "@/lib/seo";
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

const newsreader = Newsreader({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-serif-latin",
  display: "swap",
});

const notoSerifSC = Noto_Serif_SC({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-serif-cjk",
  display: "swap",
  preload: false,
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
  display: "swap",
});

const FONT_VARS = `${newsreader.variable} ${notoSerifSC.variable} ${inter.variable} ${ibmPlexMono.variable}`;

const NON_DEFAULT_THEMES = THEMES.map((t) => t.id)
  .filter((id) => id !== DEFAULT_THEME)
  .join("|");

const THEME_INIT_SCRIPT = `(function(){try{var lm=location.pathname.match(/^\\/(zh|en|ja|ko)(?:\\/|$)/);if(lm){document.documentElement.lang=lm[1];}var auto=localStorage.getItem(${JSON.stringify(THEME_AUTO_STORAGE_KEY)})==="1";var t=localStorage.getItem(${JSON.stringify(THEME_STORAGE_KEY)});if(auto&&window.matchMedia&&window.matchMedia("(prefers-color-scheme: dark)").matches){document.documentElement.dataset.theme="slate";}else if(t&&/^(?:${NON_DEFAULT_THEMES})$/.test(t)){document.documentElement.dataset.theme=t;}var s=localStorage.getItem(${JSON.stringify(TEXT_SIZE_STORAGE_KEY)});if(s==="large"){document.documentElement.dataset.textSize="large";}var m=localStorage.getItem(${JSON.stringify(MEASURE_STORAGE_KEY)});if(m==="wide"){document.documentElement.dataset.measure="wide";}var f=localStorage.getItem(${JSON.stringify(FONT_STYLE_STORAGE_KEY)});if(f==="sans"){document.documentElement.dataset.fontStyle="sans";}if(localStorage.getItem("lang_chosen")==="1"||/(?:^|;\\s*)lang_chosen=1(?:;|$)/.test(document.cookie)){document.documentElement.dataset.langChosen="1";}}catch(e){}})();`;

const CHUNK_RECOVERY_SCRIPT = `(function(){try{var KEY="pl_chunk_reload:"+location.pathname;function tryReload(){try{var now=Date.now();var prev=Number(sessionStorage.getItem(KEY)||"0");if(prev&&now-prev<30000)return;sessionStorage.setItem(KEY,String(now));location.reload();}catch(e){}}function isChunkErr(msg){return /ChunkLoadError|Loading chunk|Loading CSS chunk|Failed to fetch dynamically imported module|Importing a module script failed/i.test(String(msg||""));}window.addEventListener("error",function(ev){var t=ev&&ev.target;if(t&&(t.tagName==="SCRIPT"||t.tagName==="LINK")){var src=t.src||t.href||"";if(src.indexOf("/_next/static/")!==-1){tryReload();return;}}if(ev&&isChunkErr(ev.message||(ev.error&&ev.error.message))){tryReload();}},true);window.addEventListener("unhandledrejection",function(ev){var r=ev&&ev.reason;if(isChunkErr((r&&r.name)+" "+(r&&r.message)+" "+r)){tryReload();}});}catch(e){}})();`;

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export function generateMetadata(): Metadata {
  return {
    metadataBase: new URL(SITE_URL),
    title: "Alan 手撕财报 · Alan Research",
    robots: appEnv() === "test" ? { index: false, follow: false } : undefined,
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
      title: "Alan 手撕财报",
      statusBarStyle: "default",
    },
    openGraph: {
      siteName: "Alan 手撕财报 · Alan Research",
      images: [
        { url: `${SITE_URL}/og-cover.png`, width: 1200, height: 630, alt: "Alan 手撕财报 · Alan Research" },
        { url: `${SITE_URL}/icon-512.png`, width: 512, height: 512, alt: "Alan 手撕财报 · Alan Research" },
      ],
    },
    twitter: {
      card: "summary_large_image",
      images: [`${SITE_URL}/og-cover.png`],
    },
  };
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const showTestBanner = appEnv() === "test";
  return (
    <html lang="zh" className={FONT_VARS} suppressHydrationWarning>
      <head>
        <meta itemProp="image" content={`${SITE_URL}/icon-512.png`} />
        <link
          rel="alternate"
          type="application/rss+xml"
          title="Alan Research RSS"
          href="/rss.xml"
        />
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
        <script dangerouslySetInnerHTML={{ __html: CHUNK_RECOVERY_SCRIPT }} />
      </head>
      <body>
        {/* Offscreen >=300px brand image for WeChat/QQ in-app share card thumbnail fallback */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/icon-512.png"
          alt=""
          width={320}
          height={320}
          loading="lazy"
          decoding="async"
          fetchPriority="low"
          aria-hidden="true"
          className="wx-share-thumb"
        />
        <EnvTestBanner initialShow={showTestBanner} />
        {children}
        <AnalyticsTracker />
        <ServiceWorkerRegistrar />
      </body>
    </html>
  );
}
