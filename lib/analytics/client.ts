"use client";

export const ANALYTICS_APP_ID = process.env.NEXT_PUBLIC_ANALYTICS_APP_ID || "research";
export const ANALYTICS_ENDPOINT = process.env.NEXT_PUBLIC_ANALYTICS_ENDPOINT || "/api/track";

const VISITOR_KEY = "an_vid";
const LEGACY_SID_KEY = "an_sid";
const FIRST_TOUCH_KEY = "an_ft";
const SESSION_KEY = "an_sess";
const SESSION_TS_KEY = "an_sess_ts";
const IGNORE_KEY = "an_ignore";
const SESSION_TTL_MS = 30 * 60 * 1000;
const SHARED_COOKIE_ROOT = "alan-design.win";
const NON_TRACKED_HOSTS = new Set(["monitor.alan-design.win", "test.research.alan-design.win"]);

function readCookie(name: string): string | null {
  if (typeof document === "undefined") return null;
  try {
    const prefix = `${name}=`;
    for (const part of document.cookie.split(";")) {
      const trimmed = part.trim();
      if (trimmed.startsWith(prefix)) {
        return decodeURIComponent(trimmed.slice(prefix.length));
      }
    }
  } catch {
    // ignore cookie errors
  }
  return null;
}

function writeSharedCookie(name: string, value: string, maxAgeSec: number) {
  if (typeof document === "undefined" || typeof window === "undefined") return;
  try {
    const base = `${name}=${encodeURIComponent(value)}; Path=/; Max-Age=${maxAgeSec}; SameSite=Lax`;
    document.cookie = base;
    const host = window.location.hostname.toLowerCase();
    if (host === SHARED_COOKIE_ROOT || host.endsWith(`.${SHARED_COOKIE_ROOT}`)) {
      document.cookie = `${base}; Domain=.${SHARED_COOKIE_ROOT}`;
    }
  } catch {
    // ignore cookie errors
  }
}

function readIgnoreCookie(): boolean {
  return readCookie(IGNORE_KEY) === "1";
}

function writeIgnoreCookie(ignore: boolean) {
  writeSharedCookie(IGNORE_KEY, ignore ? "1" : "", ignore ? 31536000 : 0);
}

export function isNonTrackedHost(): boolean {
  if (typeof window === "undefined") return false;
  return NON_TRACKED_HOSTS.has(window.location.hostname.toLowerCase());
}

export function isAnalyticsIgnored(): boolean {
  if (readIgnoreCookie()) return true;
  try {
    return localStorage.getItem(IGNORE_KEY) === "1";
  } catch {
    return false;
  }
}

export function setAnalyticsIgnored(ignore: boolean) {
  writeIgnoreCookie(ignore);
  try {
    if (ignore) {
      localStorage.setItem(IGNORE_KEY, "1");
    } else {
      localStorage.removeItem(IGNORE_KEY);
    }
  } catch {
    // ignore storage errors
  }
}

export function getVisitorId(): string {
  try {
    const fromCookie = readCookie(VISITOR_KEY);
    const validCookie =
      fromCookie && /^[a-zA-Z0-9_-]{8,80}$/.test(fromCookie) ? fromCookie : null;
    const existing =
      validCookie || localStorage.getItem(VISITOR_KEY) || localStorage.getItem(LEGACY_SID_KEY);
    if (existing) {
      localStorage.setItem(VISITOR_KEY, existing);
      if (!validCookie) writeSharedCookie(VISITOR_KEY, existing, 31536000);
      return existing;
    }
    const created = crypto.randomUUID();
    localStorage.setItem(VISITOR_KEY, created);
    writeSharedCookie(VISITOR_KEY, created, 31536000);
    return created;
  } catch {
    return `vtmp_${Math.random().toString(36).slice(2)}`;
  }
}

function resolveFirstTouch(): { firstSrc?: string; firstPath?: string } {
  if (typeof window === "undefined") return {};
  try {
    const stored = localStorage.getItem(FIRST_TOUCH_KEY);
    if (stored) {
      const parsed = JSON.parse(stored) as { src?: string; path?: string };
      if (parsed && typeof parsed === "object") {
        return {
          ...(parsed.src ? { firstSrc: String(parsed.src).slice(0, 48) } : {}),
          ...(parsed.path ? { firstPath: String(parsed.path).slice(0, 120) } : {}),
        };
      }
    }
    const sp = new URLSearchParams(window.location.search);
    const utm = (sp.get("utm_source") || sp.get("from") || "").trim();
    let src = utm ? `UTM:${utm}` : "";
    if (!src && document.referrer) {
      try {
        const refHost = new URL(document.referrer).hostname.replace(/^www\./, "").toLowerCase();
        if (refHost && refHost !== window.location.hostname.toLowerCase() && refHost !== "localhost") {
          src = refHost;
        }
      } catch {
        // ignore invalid referrer
      }
    }
    if (!src) {
      const ua = navigator.userAgent || "";
      if (/wxwork/i.test(ua)) src = "企业微信会话";
      else if (/MicroMessenger/i.test(ua)) src = "微信分享";
      else if (/Lark|Feishu/i.test(ua)) src = "飞书会话";
      else if (/DingTalk/i.test(ua)) src = "钉钉会话";
      else if (/xhsdiscover|Xiaohongshu/i.test(ua)) src = "小红书 App";
      else if (/Zhihu|osee2unifiedRelease/i.test(ua)) src = "知乎 App";
      else if (/Weibo/i.test(ua)) src = "微博 App";
      else if (/aweme|BytedanceWebview/i.test(ua)) src = "抖音 App";
      else if (/NewsArticle/i.test(ua)) src = "今日头条 App";
      else if (/BiliApp/i.test(ua)) src = "B站 App";
      else if (/QQ\/\d/i.test(ua)) src = "QQ 会话";
      else if (/Telegram/i.test(ua)) src = "Telegram";
    }
    if (!src) src = "direct";
    const firstPath = window.location.pathname.slice(0, 120);
    localStorage.setItem(FIRST_TOUCH_KEY, JSON.stringify({ src: src.slice(0, 48), path: firstPath, at: Date.now() }));
    return { firstSrc: src.slice(0, 48), firstPath };
  } catch {
    return {};
  }
}

export function getSessionId(): string {
  try {
    const now = Date.now();
    const existing = sessionStorage.getItem(SESSION_KEY);
    const lastTs = Number(sessionStorage.getItem(SESSION_TS_KEY) || "0");
    if (existing && now - lastTs < SESSION_TTL_MS) {
      sessionStorage.setItem(SESSION_TS_KEY, String(now));
      return existing;
    }
    const created = crypto.randomUUID();
    sessionStorage.setItem(SESSION_KEY, created);
    sessionStorage.setItem(SESSION_TS_KEY, String(now));
    return created;
  } catch {
    return getVisitorId();
  }
}

type NavigatorUAData = {
  brands?: Array<{ brand: string; version: string }>;
  mobile?: boolean;
  platform?: string;
  getHighEntropyValues?: (
    hints: string[],
  ) => Promise<{
    model?: string;
    platform?: string;
    platformVersion?: string;
    architecture?: string;
    bitness?: string;
    fullVersionList?: Array<{ brand: string; version: string }>;
  }>;
};

type NetworkInformationLike = {
  effectiveType?: string;
  rtt?: number;
  saveData?: boolean;
};

let cachedStaticHw: Record<string, unknown> | null = null;
let cachedGpuRenderer: string | undefined | null = null;
let cachedHasCnFont: boolean | null = null;

function detectChineseFontOnce(): boolean | undefined {
  if (cachedHasCnFont !== null) return cachedHasCnFont;
  if (typeof document === "undefined") return undefined;
  try {
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");
    if (!ctx) return undefined;
    const sample = "测试汉字明账设计";
    ctx.font = "24px monospace";
    const baseW = ctx.measureText(sample).width;
    const cnFonts = ["PingFang SC", "Microsoft YaHei", "Hiragino Sans GB", "Noto Sans CJK SC", "SimHei"];
    for (const font of cnFonts) {
      ctx.font = `24px "${font}", monospace`;
      if (Math.abs(ctx.measureText(sample).width - baseW) > 0.5) {
        cachedHasCnFont = true;
        return true;
      }
    }
    cachedHasCnFont = false;
    return false;
  } catch {
    return undefined;
  }
}

function readGpuRendererOnce(): string | undefined {
  if (cachedGpuRenderer !== null) return cachedGpuRenderer;
  cachedGpuRenderer = undefined;
  if (typeof document === "undefined") return undefined;
  try {
    const canvas = document.createElement("canvas");
    const gl =
      (canvas.getContext("webgl", { powerPreference: "low-power" }) as WebGLRenderingContext | null) ||
      (canvas.getContext("experimental-webgl") as WebGLRenderingContext | null);
    if (!gl) return undefined;
    const dbg = gl.getExtension("WEBGL_debug_renderer_info");
    if (dbg) {
      const renderer = gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL);
      if (typeof renderer === "string" && renderer.trim()) {
        cachedGpuRenderer = renderer.trim().slice(0, 96);
      }
    }
    const lose = gl.getExtension("WEBGL_lose_context");
    if (lose) lose.loseContext();
  } catch {
    // ignore WebGL restrictions
  }
  return cachedGpuRenderer;
}

async function resolveStaticHardwareHints(): Promise<Record<string, unknown>> {
  if (cachedStaticHw) return cachedStaticHw;
  const out: Record<string, unknown> = {};
  if (typeof navigator === "undefined") return out;

  const nav = navigator as Navigator & {
    userAgentData?: NavigatorUAData;
    deviceMemory?: number;
  };

  if (typeof nav.hardwareConcurrency === "number" && nav.hardwareConcurrency > 0) {
    out.cores = nav.hardwareConcurrency;
  }
  if (typeof nav.deviceMemory === "number" && nav.deviceMemory > 0) {
    out.mem = nav.deviceMemory;
  }
  if (typeof nav.maxTouchPoints === "number") {
    out.touch = nav.maxTouchPoints;
  }
  if (nav.webdriver === true) {
    out.webdriver = true;
  }

  const gpu = readGpuRendererOnce();
  if (gpu) out.gpu = gpu;
  const hasCnFont = detectChineseFontOnce();
  if (typeof hasCnFont === "boolean") out.cnFont = hasCnFont;

  try {
    if (typeof window !== "undefined" && window.matchMedia) {
      if (window.matchMedia("(color-gamut: p3)").matches) out.gamut = "p3";
      else out.gamut = "srgb";
      if (window.matchMedia("(dynamic-range: high)").matches) out.hdr = true;
      if (window.matchMedia("(display-mode: standalone)").matches) out.pwa = true;
    }
  } catch {
    // ignore media query errors
  }

  const uaData = nav.userAgentData;
  if (uaData) {
    if (typeof uaData.mobile === "boolean") out.chMobile = uaData.mobile;
    if (uaData.platform) out.chPlatform = uaData.platform.slice(0, 32);
    if (Array.isArray(uaData.brands) && uaData.brands.length) {
      out.chBrands = uaData.brands
        .filter((b) => b.brand && !/Not.?A.?Brand/i.test(b.brand))
        .map((b) => `${b.brand}/${b.version}`)
        .join(", ")
        .slice(0, 100);
    }
    if (typeof uaData.getHighEntropyValues === "function") {
      try {
        const high = await Promise.race([
          uaData.getHighEntropyValues([
            "model",
            "platform",
            "platformVersion",
            "architecture",
            "bitness",
          ]),
          new Promise<null>((resolve) => window.setTimeout(() => resolve(null), 350)),
        ]);
        if (high) {
          if (high.model) out.chModel = high.model.slice(0, 48);
          if (high.platform) out.chPlatform = high.platform.slice(0, 32);
          if (high.platformVersion) out.chPlatformVersion = high.platformVersion.slice(0, 24);
          if (high.architecture) out.chArch = high.architecture.slice(0, 16);
          if (high.bitness) out.chBitness = high.bitness.slice(0, 8);
        }
      } catch {
        // ignore denied hints
      }
    }
  }

  cachedStaticHw = out;
  return out;
}

/**
 * Collects zero-permission client device, display, locale, network, and timing signals.
 */
export async function collectClientTelemetry(): Promise<Record<string, unknown>> {
  if (typeof window === "undefined") return {};
  const hw = await resolveStaticHardwareHints();
  const meta: Record<string, unknown> = { ...hw };

  try {
    if (window.screen) {
      meta.sw = Math.round(window.screen.width);
      meta.sh = Math.round(window.screen.height);
    }
    meta.vw = Math.round(window.innerWidth);
    meta.vh = Math.round(window.innerHeight);
    meta.orient = window.innerWidth > window.innerHeight ? "landscape" : "portrait";
    if (typeof window.devicePixelRatio === "number") {
      meta.dpr = Number(window.devicePixelRatio.toFixed(2));
    }
  } catch {
    // ignore
  }

  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
    if (tz) meta.tz = tz.slice(0, 48);
  } catch {
    // ignore
  }

  try {
    if (navigator.language) meta.lang = navigator.language.slice(0, 16);
    if (Array.isArray(navigator.languages) && navigator.languages.length) {
      meta.langs = navigator.languages.slice(0, 3).join(",").slice(0, 40);
    }
  } catch {
    // ignore
  }

  try {
    const docTheme =
      document.documentElement.getAttribute("data-theme") ||
      (document.documentElement.classList.contains("dark") ? "dark" : undefined);
    const sysDark = window.matchMedia?.("(prefers-color-scheme: dark)")?.matches;
    meta.colorScheme = sysDark ? "暗色" : "亮色";
    if (docTheme) {
      meta.theme = docTheme === "dark" ? "暗色" : docTheme === "light" ? "亮色" : docTheme.slice(0, 16);
    }
  } catch {
    // ignore
  }

  try {
    const conn = (navigator as Navigator & { connection?: NetworkInformationLike }).connection;
    if (conn) {
      if (conn.effectiveType) meta.netType = String(conn.effectiveType).slice(0, 12);
      if (typeof conn.rtt === "number" && Number.isFinite(conn.rtt)) meta.rtt = Math.round(conn.rtt);
      if (conn.saveData) meta.saveData = true;
    }
  } catch {
    // ignore
  }

  try {
    const navEntries = performance.getEntriesByType?.("navigation") as PerformanceNavigationTiming[] | undefined;
    const nav = navEntries?.[0];
    if (nav) {
      if (nav.responseStart > 0) meta.ttfb = Math.round(nav.responseStart);
      if (nav.domContentLoadedEventEnd > 0) meta.domMs = Math.round(nav.domContentLoadedEventEnd);
      if (nav.type) meta.navType = String(nav.type).slice(0, 16);
    }
    const fcp = performance.getEntriesByName?.("first-contentful-paint")?.[0];
    if (fcp && fcp.startTime > 0) meta.fcpMs = Math.round(fcp.startTime);
  } catch {
    // ignore
  }

  const ft = resolveFirstTouch();
  if (ft.firstSrc) meta.firstSrc = ft.firstSrc;
  if (ft.firstPath) meta.firstPath = ft.firstPath;

  try {
    if (window.location.search) {
      const sp = new URLSearchParams(window.location.search);
      const utmSource = sp.get("utm_source")?.trim();
      const utmMedium = sp.get("utm_medium")?.trim();
      const utmCampaign = sp.get("utm_campaign")?.trim();
      if (utmSource) meta.utmSource = utmSource.slice(0, 40);
      if (utmMedium) meta.utmMedium = utmMedium.slice(0, 40);
      if (utmCampaign) meta.utmCampaign = utmCampaign.slice(0, 48);
    }
  } catch {
    // ignore
  }

  return meta;
}

export function sendAnalytics(body: Record<string, unknown>) {
  if (!ANALYTICS_APP_ID || isNonTrackedHost() || isAnalyticsIgnored()) return;
  const payload = JSON.stringify(body);
  try {
    if (navigator.sendBeacon) {
      const blob = new Blob([payload], { type: "application/json" });
      if (navigator.sendBeacon(ANALYTICS_ENDPOINT, blob)) return;
    }
  } catch {
    // fall through
  }
  void fetch(ANALYTICS_ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: payload,
    keepalive: true,
    credentials: "include",
    mode: "cors",
  }).catch(() => undefined);
}

export function trackEvent(
  eventName: string,
  meta?: Record<string, unknown>,
  pathOverride?: string,
) {
  if (typeof window === "undefined" || isNonTrackedHost() || isAnalyticsIgnored()) return;
  const pathname = pathOverride || `${window.location.pathname}${window.location.search || ""}`;
  sendAnalytics({
    appId: ANALYTICS_APP_ID,
    type: "event",
    sessionId: getSessionId(),
    visitorId: getVisitorId(),
    path: pathname,
    eventName,
    meta,
    ts: Date.now(),
  });
}
