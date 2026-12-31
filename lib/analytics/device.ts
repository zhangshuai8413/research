export type TelemetryMeta = {
  // Client Hints (High Entropy)
  chModel?: string;
  chPlatform?: string;
  chPlatformVersion?: string;
  chArch?: string;
  chBitness?: string;
  chMobile?: boolean;
  chBrands?: string;
  // Screen & Viewport
  sw?: number;
  sh?: number;
  vw?: number;
  vh?: number;
  dpr?: number;
  gamut?: string;
  hdr?: boolean;
  orient?: string;
  pwa?: boolean;
  // Hardware
  cores?: number;
  mem?: number;
  gpu?: string;
  touch?: number;
  webdriver?: boolean;
  cnFont?: boolean;
  // Locale & Preferences
  tz?: string;
  lang?: string;
  langs?: string;
  theme?: string;
  colorScheme?: string;
  // Network & Timing
  netType?: string;
  rtt?: number;
  saveData?: boolean;
  ttfb?: number;
  domMs?: number;
  fcpMs?: number;
  lcpMs?: number;
  navType?: string;
  // Attribution
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
  firstSrc?: string;
  firstPath?: string;
  // Server Cloudflare Edge (request.cf)
  asn?: number;
  asOrg?: string;
  cfCountry?: string;
  cfPostal?: string;
  cfCoords?: string;
  cfTz?: string;
  colo?: string;
  httpProto?: string;
  tlsVer?: string;
};

export type ParsedDeviceProfile = {
  deviceType: "手机" | "平板" | "桌面";
  vendor: string;
  model: string;
  rawModel?: string;
  os: string;
  osVersion?: string;
  osLabel: string;
  browser: string;
  appHost?: string;
  appNetType?: string;
  arch?: string;
  screen?: string;
  viewport?: string;
  gpu?: string;
  cores?: number;
  memoryGb?: number;
  isp?: string;
  rawIsp?: string;
  isDatacenter?: boolean;
  asn?: number;
  colo?: string;
  cfPostal?: string;
  cfCoords?: string;
  protocol?: string;
  tz?: string;
  cfTz?: string;
  lang?: string;
  langs?: string;
  theme?: string;
  displayCaps?: string;
  hasCnFont?: boolean;
  firstTouch?: string;
  netInfo?: string;
  perfInfo?: string;
  isProxySuspected?: boolean;
  proxyReason?: string;
  isSpoofedOrAutomated?: boolean;
  spoofReason?: string;
  /** High-level visitor origin classification separating true overseas users from domestic proxy traffic. */
  audienceTier?:
    | "overseas_direct"
    | "overseas_chinese"
    | "domestic_proxy"
    | "domestic_direct"
    | "datacenter_unknown";
  /** Clear, unambiguous human-readable verdict on timezone/IP/ISP consistency. */
  networkVerifyLabel: string;
  /** Deterministic 6-hex hardware+environment signature for cross-IP device matching. */
  deviceFp?: string;
  fpConfidence?: "high" | "medium" | "low";
  /** Concise summary label for tables, e.g. "华为 Mate 60 Pro · HarmonyOS 4.2 · 微信" */
  summaryLabel: string;
  /** Concise hardware label, e.g. "华为 Mate 60 Pro" or "Apple iPhone (16 Pro Max)" */
  hardwareLabel: string;
};

/**
 * Curated mapping of common Android / HarmonyOS build model prefixes or exact codes
 * to human-readable marketing names. Raw codes are always preserved alongside.
 */
const EXACT_MODEL_MAP: Record<string, { vendor: string; name: string }> = {
  // Huawei Mate 70 / Mate 60 / Mate X5 / Mate XT / Pura 70 / P60 / Mate 50
  "CFS-AN00": { vendor: "华为", name: "Mate 70" },
  "CFZ-AL00": { vendor: "华为", name: "Mate 70 Pro" },
  "PLA-AL10": { vendor: "华为", name: "Mate 70 Pro+" },
  "PLU-AL10": { vendor: "华为", name: "Mate 70 RS" },
  "GRL-AL10": { vendor: "华为", name: "Mate XT 非凡大师" },
  "BRA-AL00": { vendor: "华为", name: "Mate 60" },
  "ALN-AL00": { vendor: "华为", name: "Mate 60 Pro" },
  "ALN-AL80": { vendor: "华为", name: "Mate 60 Pro" },
  "ALN-AL10": { vendor: "华为", name: "Mate 60 Pro+" },
  "ALT-AL10": { vendor: "华为", name: "Mate X5" },
  "ADY-AL00": { vendor: "华为", name: "Pura 70" },
  "HBN-AL00": { vendor: "华为", name: "Pura 70 Pro" },
  "HBN-AL80": { vendor: "华为", name: "Pura 70 Pro" },
  "HBP-AL00": { vendor: "华为", name: "Pura 70 Pro+" },
  "HBC-AL00": { vendor: "华为", name: "Pura 70 Ultra" },
  "MNA-AL00": { vendor: "华为", name: "P60 Pro" },
  "LNA-AL00": { vendor: "华为", name: "P60" },
  "CET-AL00": { vendor: "华为", name: "Mate 50" },
  "DCO-AL00": { vendor: "华为", name: "Mate 50 Pro" },
  "NOH-AN00": { vendor: "华为", name: "Mate 40 Pro" },
  "TAS-AN00": { vendor: "华为", name: "Mate 30 Pro" },
  "ANA-AN00": { vendor: "华为", name: "P40" },
  "ELS-AN00": { vendor: "华为", name: "P40 Pro" },
  "JAD-AL50": { vendor: "华为", name: "P50 Pro" },
  "FOA-AL00": { vendor: "华为", name: "nova 12" },
  "ADA-AL00": { vendor: "华为", name: "nova 12 Pro" },
  // Honor
  "PTP-AN00": { vendor: "荣耀", name: "Magic7" },
  "PTP-AN10": { vendor: "荣耀", name: "Magic7 Pro" },
  "BVL-AN00": { vendor: "荣耀", name: "Magic6" },
  "BVL-AN16": { vendor: "荣耀", name: "Magic6 Pro" },
  "PGT-AN00": { vendor: "荣耀", name: "Magic5" },
  "PGT-AN10": { vendor: "荣耀", name: "Magic5 Pro" },
  "FCP-AN10": { vendor: "荣耀", name: "Magic V3" },
  "VER-AN10": { vendor: "荣耀", name: "Magic V2" },
  // Xiaomi 15 / 14 / 13 & Redmi K80 / K70 / K60
  "24129PN74C": { vendor: "小米", name: "Xiaomi 15" },
  "2410DPN6CC": { vendor: "小米", name: "Xiaomi 15 Pro" },
  "25010PN30C": { vendor: "小米", name: "Xiaomi 15 Ultra" },
  "23127PN0CC": { vendor: "小米", name: "Xiaomi 14" },
  "23116PN5BC": { vendor: "小米", name: "Xiaomi 14 Pro" },
  "24031PN0DC": { vendor: "小米", name: "Xiaomi 14 Ultra" },
  "2211133C": { vendor: "小米", name: "Xiaomi 13" },
  "2210132C": { vendor: "小米", name: "Xiaomi 13 Pro" },
  "2304FPN6DC": { vendor: "小米", name: "Xiaomi 13 Ultra" },
  "24072PX77C": { vendor: "小米", name: "MIX Fold 4" },
  "2405CPX3DC": { vendor: "小米", name: "MIX Flip" },
  "24117RK2CC": { vendor: "小米", name: "Redmi K80" },
  "24122RKC7C": { vendor: "小米", name: "Redmi K80 Pro" },
  "2311DRK48C": { vendor: "小米", name: "Redmi K70" },
  "23117RK66C": { vendor: "小米", name: "Redmi K70 Pro" },
  "23113RKC6C": { vendor: "小米", name: "Redmi K70E" },
  // vivo & iQOO
  "V2408A": { vendor: "vivo", name: "X200" },
  "V2413A": { vendor: "vivo", name: "X200 Pro" },
  "V2415A": { vendor: "vivo", name: "X200 Pro mini" },
  "V2309A": { vendor: "vivo", name: "X100" },
  "V2324A": { vendor: "vivo", name: "X100 Pro" },
  "V2366GA": { vendor: "vivo", name: "X100 Ultra" },
  "V2330A": { vendor: "vivo", name: "X Fold3" },
  "V2337A": { vendor: "vivo", name: "X Fold3 Pro" },
  "V2408BA": { vendor: "vivo", name: "iQOO 13" },
  "V2307A": { vendor: "vivo", name: "iQOO 12" },
  // OPPO & OnePlus
  "PKB110": { vendor: "OPPO", name: "Find X8" },
  "PKC110": { vendor: "OPPO", name: "Find X8 Pro" },
  "PHZ110": { vendor: "OPPO", name: "Find X7" },
  "PHY110": { vendor: "OPPO", name: "Find X7 Ultra" },
  "PHN110": { vendor: "OPPO", name: "Find N3" },
  "PJZ110": { vendor: "一加", name: "OnePlus 13" },
  "PJD110": { vendor: "一加", name: "OnePlus 12" },
  "PHB110": { vendor: "一加", name: "OnePlus 11" },
  "PJE110": { vendor: "一加", name: "OnePlus Ace 3" },
  // Samsung Galaxy S25 / S24 / S23 / Fold
  "SM-S9380": { vendor: "三星", name: "Galaxy S25 Ultra" },
  "SM-S938B": { vendor: "三星", name: "Galaxy S25 Ultra" },
  "SM-S938U": { vendor: "三星", name: "Galaxy S25 Ultra" },
  "SM-S9360": { vendor: "三星", name: "Galaxy S25+" },
  "SM-S9310": { vendor: "三星", name: "Galaxy S25" },
  "SM-S9280": { vendor: "三星", name: "Galaxy S24 Ultra" },
  "SM-S928B": { vendor: "三星", name: "Galaxy S24 Ultra" },
  "SM-S928U": { vendor: "三星", name: "Galaxy S24 Ultra" },
  "SM-S9260": { vendor: "三星", name: "Galaxy S24+" },
  "SM-S9210": { vendor: "三星", name: "Galaxy S24" },
  "SM-S9180": { vendor: "三星", name: "Galaxy S23 Ultra" },
  "SM-S918B": { vendor: "三星", name: "Galaxy S23 Ultra" },
  "SM-S9110": { vendor: "三星", name: "Galaxy S23" },
  "SM-F9560": { vendor: "三星", name: "Galaxy Z Fold6" },
  "SM-F9460": { vendor: "三星", name: "Galaxy Z Fold5" },
};

/**
 * Infer iPhone / iPad model generation cluster from logical screen resolution & DPR.
 * Apple masks exact iPhone model in UA, so screen dimensions give the closest truthful group.
 */
function inferAppleMobileModel(
  isPad: boolean,
  sw?: number,
  sh?: number,
  dpr?: number,
): string {
  if (!sw || !sh) return isPad ? "iPad" : "iPhone";
  const min = Math.min(sw, sh);
  const max = Math.max(sw, sh);
  const ratio = dpr ? Math.round(dpr) : 0;

  if (isPad) {
    if (min === 1032 && max === 1376) return "iPad Pro 13\" (M4)";
    if (min === 1024 && max === 1366) return "iPad Pro 12.9\" / Air 13\"";
    if (min === 834 && max === 1210) return "iPad Pro 11\" (M4)";
    if (min === 834 && max === 1194) return "iPad Pro 11\"";
    if (min === 820 && max === 1180) return "iPad Air / iPad 10";
    if (min === 744 && max === 1133) return "iPad mini 6/7";
    if (min === 768 && max === 1024) return "iPad 9.7\"";
    return `iPad (${min}×${max})`;
  }

  // iPhone screen clusters
  if (min === 440 && max === 956) return "iPhone 16 Pro Max / 17 Pro Max";
  if (min === 402 && max === 874) return "iPhone 16 Pro / 17 Pro";
  if (min === 430 && max === 932) return "iPhone 14 Pro Max / 15-16 Plus / 15 Pro Max";
  if (min === 393 && max === 852) return "iPhone 14 Pro / 15 / 15 Pro / 16";
  if (min === 428 && max === 926) return "iPhone 12-13 Pro Max / 14 Plus";
  if (min === 390 && max === 844) return "iPhone 12 / 13 / 13 Pro / 14 / 16e";
  if (min === 375 && max === 812) {
    return ratio === 3 ? "iPhone X-11 Pro / 12-13 mini" : "iPhone (375×812)";
  }
  if (min === 414 && max === 896) {
    return ratio === 3 ? "iPhone XS Max / 11 Pro Max" : "iPhone XR / 11";
  }
  if (min === 414 && max === 736) return "iPhone 6s/7/8 Plus";
  if (min === 375 && max === 667) return "iPhone SE 2/3 / 6s/7/8";
  if (min === 320 && max === 568) return "iPhone SE 1 / 5s";
  return `iPhone (${min}×${max})`;
}

/**
 * Extract raw Android / HarmonyOS device token from User-Agent when present.
 * Example UAs:
 * - Mozilla/5.0 (Linux; Android 14; 23127PN0CC Build/UKQ1...)
 * - Mozilla/5.0 (Linux; Android 12; HarmonyOS; ALN-AL00; HMSCore...)
 * - Mozilla/5.0 (Phone; OpenHarmony 5.0) AppleWebKit/537.36 ... ArkWeb/4.1.6.1 Mobile
 */
function extractUaModelToken(ua: string): string | undefined {
  // Match parenthetical system block: Mozilla/5.0 (...)
  const paren = ua.match(/\(([^)]+)\)/);
  if (!paren?.[1]) return undefined;
  const tokens = paren[1]
    .split(";")
    .map((t) => t.trim())
    .filter(Boolean);

  const skipPattern =
    /^(Linux|U|Android\b.*|HarmonyOS\b.*|OpenHarmony\b.*|Phone|Tablet|Mobile|wv|zh-cn|zh-tw|zh-hk|en-us|en-gb|ja-jp|ko-kr|HMSCore\b.*|K)$/i;

  for (let i = tokens.length - 1; i >= 0; i--) {
    let part = tokens[i];
    if (skipPattern.test(part)) continue;
    // Strip "Build/..." or "MIUI/..." suffix
    part = part.replace(/\s+Build\/.*$/i, "").replace(/\s+MIUI\/.*$/i, "").trim();
    if (!part || part === "K" || skipPattern.test(part)) continue;
    if (/^(iPhone|iPad|Macintosh|Windows|X11|CrOS)/i.test(part)) continue;
    if (part.length >= 2 && part.length <= 42) {
      return part;
    }
  }
  return undefined;
}

function detectAndroidVendorAndModel(
  rawToken: string | undefined,
  ua: string,
): { vendor: string; model: string; rawModel?: string } {
  const cleaned = rawToken?.trim().replace(/^["']|["']$/g, "");
  const upper = cleaned?.toUpperCase() ?? "";

  if (cleaned && upper !== "K") {
    // Strip leading brand prefix if duplicated like "HUAWEI ALN-AL00" or "Xiaomi 23127PN0CC"
    const strippedCode = upper
      .replace(/^(HUAWEI|HONOR|XIAOMI|SAMSUNG|OPPO|VIVO|ONEPLUS|REALME|MEIZU|ZTE|LENOVO|MOTOROLA)[\s_-]+/i, "")
      .trim();

    const exact = EXACT_MODEL_MAP[upper] || EXACT_MODEL_MAP[strippedCode];
    if (exact) {
      return {
        vendor: exact.vendor,
        model: `${exact.name}`,
        rawModel: strippedCode || cleaned,
      };
    }

    // Prefix / pattern based vendor recognition
    if (/^PIXEL\b/i.test(cleaned)) {
      return { vendor: "Google", model: cleaned, rawModel: cleaned };
    }
    if (/^SM-[A-Z]\d{3,4}/i.test(strippedCode) || /SAMSUNG/i.test(cleaned)) {
      return { vendor: "三星", model: strippedCode || cleaned, rawModel: strippedCode || cleaned };
    }
    if (
      /HUAWEI/i.test(cleaned) ||
      /HarmonyOS|OpenHarmony|ArkWeb|HMSCore|HuaweiBrowser/i.test(ua) ||
      /^(ALN|BRA|CFR|CFS|CFZ|PLA|PLU|GRL|ALT|ADY|HBN|HBP|HBC|MNA|LNA|CET|DCO|NOH|TAS|ANA|ELS|JAD|FOA|ADA|LIO|OCE|ABR|HBK)-[A-Z]{2}\d{2}$/i.test(
        strippedCode,
      )
    ) {
      return { vendor: "华为", model: strippedCode || cleaned, rawModel: strippedCode || cleaned };
    }
    if (
      /HONOR/i.test(cleaned) ||
      /^(PTP|BVL|PGT|FCP|VER|BMH|ANY|LGE|FNE|MAA|ALI|REA|SDY|DVD|AMP)-[A-Z]{2}\d{2}$/i.test(strippedCode)
    ) {
      return { vendor: "荣耀", model: strippedCode || cleaned, rawModel: strippedCode || cleaned };
    }
    if (
      /XIAOMI|REDMI|POCO|\bMI\s/i.test(cleaned) ||
      /^2[1-6]\d{2}[0-9A-Z]{4,6}[CGI]$/i.test(strippedCode) ||
      /^M2[01]\d{2}[A-Z0-9]{3,5}$/i.test(strippedCode)
    ) {
      return { vendor: "小米", model: strippedCode || cleaned, rawModel: strippedCode || cleaned };
    }
    if (/ONEPLUS/i.test(cleaned) || /^(PJZ|PJD|PHB|PJE|NE22|LE21|IN20|KB20)\d{2,3}/i.test(strippedCode)) {
      return { vendor: "一加", model: strippedCode || cleaned, rawModel: strippedCode || cleaned };
    }
    if (/REALME|^RMX\d{4}/i.test(cleaned) || /^RMX\d{4}/i.test(strippedCode)) {
      return { vendor: "真我 Realme", model: strippedCode || cleaned, rawModel: strippedCode || cleaned };
    }
    if (
      /OPPO/i.test(cleaned) ||
      /^CPH\d{4}$/i.test(strippedCode) ||
      /^P[A-Z]{2,3}(M00|T00|110)$/i.test(strippedCode)
    ) {
      return { vendor: "OPPO", model: strippedCode || cleaned, rawModel: strippedCode || cleaned };
    }
    if (/VIVO|IQOO/i.test(cleaned) || /^V\d{4}[A-Z]{1,3}$/i.test(strippedCode)) {
      return { vendor: "vivo", model: strippedCode || cleaned, rawModel: strippedCode || cleaned };
    }
    if (/MEIZU/i.test(cleaned) || /^M\d{3}Q$/i.test(strippedCode)) {
      return { vendor: "魅族", model: strippedCode || cleaned, rawModel: strippedCode || cleaned };
    }
    if (/ZTE|NUBIA/i.test(cleaned) || /^NX\d{3}J$/i.test(strippedCode)) {
      return { vendor: "中兴/努比亚", model: strippedCode || cleaned, rawModel: strippedCode || cleaned };
    }
    if (/MOTOROLA|LENOVO|^XT\d{4}/i.test(cleaned)) {
      return { vendor: "联想/Moto", model: strippedCode || cleaned, rawModel: strippedCode || cleaned };
    }
    if (/^XQ-[A-Z]{2}\d{2}/i.test(strippedCode) || /SONY/i.test(cleaned)) {
      return { vendor: "索尼", model: strippedCode || cleaned, rawModel: strippedCode || cleaned };
    }
    if (/^(A063|A065|A142|A059)$/i.test(strippedCode) || /NOTHING/i.test(cleaned)) {
      return { vendor: "Nothing", model: strippedCode || cleaned, rawModel: strippedCode || cleaned };
    }

    return { vendor: "Android 设备", model: cleaned, rawModel: cleaned };
  }

  // Fallback vendor detection from UA browser tokens even when model == "K"
  if (/HarmonyOS|OpenHarmony|ArkWeb|HuaweiBrowser|HMSCore/i.test(ua)) {
    return { vendor: "华为", model: "华为设备 (型号隐藏)" };
  }
  if (/Honor/i.test(ua)) return { vendor: "荣耀", model: "荣耀设备" };
  if (/MiuiBrowser|Xiaomi/i.test(ua)) return { vendor: "小米", model: "小米设备" };
  if (/HeyTapBrowser|OPPO/i.test(ua)) return { vendor: "OPPO", model: "OPPO 设备" };
  if (/VivoBrowser|vivo/i.test(ua)) return { vendor: "vivo", model: "vivo 设备" };
  if (/SamsungBrowser/i.test(ua)) return { vendor: "三星", model: "三星设备" };

  return { vendor: "Android", model: "Android 手机" };
}

function parseAppAndBrowser(
  ua: string,
  meta?: TelemetryMeta,
): { browser: string; appHost?: string; appNetType?: string } {
  let appHost: string | undefined;
  let appNetType: string | undefined;

  const netMatch = ua.match(/NetType\/([A-Za-z0-9_-]+)/i);
  if (netMatch?.[1]) {
    appNetType = netMatch[1].toUpperCase();
  }

  if (/wxwork/i.test(ua)) appHost = "企业微信";
  else if (/MicroMessenger/i.test(ua)) appHost = "微信";
  else if (/Lark|Feishu/i.test(ua)) appHost = "飞书";
  else if (/DingTalk/i.test(ua)) appHost = "钉钉";
  else if (/xhsdiscover|Xiaohongshu/i.test(ua)) appHost = "小红书";
  else if (/Zhihu|osee2unifiedRelease/i.test(ua)) appHost = "知乎";
  else if (/Weibo/i.test(ua)) appHost = "微博";
  else if (/aweme|BytedanceWebview/i.test(ua)) appHost = "抖音";
  else if (/NewsArticle/i.test(ua)) appHost = "今日头条";
  else if (/BiliApp/i.test(ua)) appHost = "B站";
  else if (/AlipayClient/i.test(ua)) appHost = "支付宝";
  else if (/baiduboxapp/i.test(ua)) appHost = "百度 App";
  else if (/QQ\/\d/i.test(ua)) appHost = "QQ";
  else if (/Telegram/i.test(ua)) appHost = "Telegram";
  else if (/Twitter|X-Client/i.test(ua)) appHost = "X (Twitter)";
  else if (/FBAN|FBAV|Instagram/i.test(ua)) appHost = "Instagram/FB";

  // Browser identification (prefer Client Hints brands for Arc/Brave/Edge, then UA)
  const brands = meta?.chBrands || "";
  let browser = "浏览器";
  if (/Arc/i.test(brands)) browser = "Arc";
  else if (/Brave/i.test(brands) || /Brave/i.test(ua)) browser = "Brave";
  else if (/EdgA?\/([\d.]+)/i.test(ua)) {
    const v = ua.match(/EdgA?\/(\d+)/i)?.[1];
    browser = v ? `Edge ${v}` : "Edge";
  } else if (/Quark/i.test(ua)) browser = "夸克浏览器";
  else if (/UCBrowser/i.test(ua)) browser = "UC 浏览器";
  else if (/HuaweiBrowser/i.test(ua)) browser = "华为浏览器";
  else if (/ArkWeb/i.test(ua)) browser = "鸿蒙 ArkWeb";
  else if (/MiuiBrowser/i.test(ua)) browser = "小米浏览器";
  else if (/HeyTapBrowser/i.test(ua)) browser = "OPPO 浏览器";
  else if (/VivoBrowser/i.test(ua)) browser = "vivo 浏览器";
  else if (/SamsungBrowser\/(\d+)/i.test(ua)) {
    const v = ua.match(/SamsungBrowser\/(\d+)/i)?.[1];
    browser = v ? `三星浏览器 ${v}` : "三星浏览器";
  } else if (/MQQBrowser/i.test(ua) && !appHost) browser = "QQ 浏览器";
  else if (/OPR\/(\d+)/i.test(ua)) {
    const v = ua.match(/OPR\/(\d+)/i)?.[1];
    browser = v ? `Opera ${v}` : "Opera";
  } else if (/FxiOS\/(\d+)|Firefox\/(\d+)/i.test(ua)) {
    const m = ua.match(/(?:FxiOS|Firefox)\/(\d+)/i);
    browser = m?.[1] ? `Firefox ${m[1]}` : "Firefox";
  } else if (/CriOS\/(\d+)|Chrome\/(\d+)/i.test(ua)) {
    const m = ua.match(/(?:CriOS|Chrome)\/(\d+)/i);
    browser = appHost ? "WebView" : m?.[1] ? `Chrome ${m[1]}` : "Chrome";
  } else if (/Version\/([\d.]+).*Safari/i.test(ua) || (/iPhone|iPad|Macintosh/i.test(ua) && /Safari/i.test(ua))) {
    const m = ua.match(/Version\/(\d+(?:\.\d+)?)/i);
    browser = appHost ? "WebView" : m?.[1] ? `Safari ${m[1]}` : "Safari";
  } else if (appHost) {
    browser = `${appHost}内置`;
  }

  return { browser, appHost, appNetType };
}

const CLOUD_OR_PROXY_ISP_PATTERN =
  /cloudflare|amazon|aws|google|microsoft|azure|digitalocean|linode|akamai|vultr|choopa|it7|bandwagon|dmit|misaka|xtom|racknerd|cloudcone|akari|hetzner|ovh|oracle|datacamp|cdn77|m247|zenlayer|multacom|psychz|leaseweb|cogent|hurricane electric|g-?core|contabo|hostinger|kamatera|sharktech|quadranet|nexeon|equinix|packethub|mullvad|proton|alibaba|aliyun|tencent|huawei cloud|ucloud/i;

export function formatIspName(asOrg?: string | null): { label?: string; isDatacenter: boolean } {
  if (!asOrg || !asOrg.trim()) return { isDatacenter: false };
  const raw = asOrg.trim();
  const isDatacenter = CLOUD_OR_PROXY_ISP_PATTERN.test(raw);

  if (/chinanet|china telecom|chinatelecom/i.test(raw)) return { label: "中国电信", isDatacenter: false };
  if (/china mobile|cmcc|chinamobile/i.test(raw)) return { label: "中国移动", isDatacenter: false };
  if (/unicom|china169|cncgroup/i.test(raw)) return { label: "中国联通", isDatacenter: false };
  if (/cernet|education/i.test(raw)) return { label: "教育网 CERNET", isDatacenter: false };
  if (/cstnet/i.test(raw)) return { label: "中国科技网", isDatacenter: false };
  if (/china铁通|tietong/i.test(raw)) return { label: "中国铁通", isDatacenter: false };
  if (/china广电|cbn/i.test(raw)) return { label: "中国广电", isDatacenter: false };
  if (/hong kong broadband|hkbn/i.test(raw)) return { label: "香港宽频 HKBN", isDatacenter: false };
  if (/hkt|pccw/i.test(raw)) return { label: "香港电讯 HKT", isDatacenter: false };
  if (/\bcsl\b|hkcsl/i.test(raw)) return { label: "香港 CSL", isDatacenter: false };
  if (/chunghwa/i.test(raw)) return { label: "中华电信", isDatacenter: false };
  if (/singtel/i.test(raw)) return { label: "新加坡电信", isDatacenter: false };
  if (/starhub/i.test(raw)) return { label: "新加坡 StarHub", isDatacenter: false };
  if (/\bm1\b.*singapore|^m1 limited/i.test(raw)) return { label: "新加坡 M1", isDatacenter: false };
  if (/ntt/i.test(raw)) return { label: "日本 NTT", isDatacenter: false };
  if (/kddi/i.test(raw)) return { label: "日本 KDDI", isDatacenter: false };
  if (/softbank/i.test(raw)) return { label: "日本 SoftBank", isDatacenter: false };
  if (/comcast|xfinity/i.test(raw)) return { label: "美国 Comcast", isDatacenter: false };
  if (/verizon/i.test(raw)) return { label: "美国 Verizon", isDatacenter: false };
  if (/at&t|att-/i.test(raw)) return { label: "美国 AT&T", isDatacenter: false };
  if (/t-mobile/i.test(raw)) return { label: "T-Mobile", isDatacenter: false };
  if (/charter|spectrum/i.test(raw)) return { label: "美国 Spectrum", isDatacenter: false };
  if (/deutsche telekom/i.test(raw)) return { label: "德国电信", isDatacenter: false };
  if (/vodafone/i.test(raw)) return { label: "Vodafone", isDatacenter: false };
  if (/british telecom|\bbt\b/i.test(raw)) return { label: "英国 BT", isDatacenter: false };
  if (/rogers communications/i.test(raw)) return { label: "加拿大 Rogers", isDatacenter: false };
  if (/telstra/i.test(raw)) return { label: "澳洲 Telstra", isDatacenter: false };

  // Cloud / Proxy / Datacenter providers
  if (/cloudflare/i.test(raw)) return { label: "Cloudflare 网络", isDatacenter: true };
  if (/amazon|aws/i.test(raw)) return { label: "AWS 机房", isDatacenter: true };
  if (/google/i.test(raw)) return { label: "Google Cloud 机房", isDatacenter: true };
  if (/microsoft|azure/i.test(raw)) return { label: "Azure 机房", isDatacenter: true };
  if (/alibaba|aliyun/i.test(raw)) return { label: "阿里云机房", isDatacenter: true };
  if (/tencent/i.test(raw)) return { label: "腾讯云机房", isDatacenter: true };
  if (/digitalocean/i.test(raw)) return { label: "DigitalOcean 机房", isDatacenter: true };
  if (/choopa|vultr/i.test(raw)) return { label: "Vultr 机房", isDatacenter: true };
  if (/linode|akamai/i.test(raw)) return { label: "Akamai/Linode 机房", isDatacenter: true };
  if (/it7|bandwagon/i.test(raw)) return { label: "搬瓦工/IT7 机房", isDatacenter: true };
  if (/dmit/i.test(raw)) return { label: "DMIT 机房", isDatacenter: true };
  if (/misaka/i.test(raw)) return { label: "Misaka 机房", isDatacenter: true };
  if (/xtom/i.test(raw)) return { label: "xTom 机房", isDatacenter: true };
  if (/racknerd/i.test(raw)) return { label: "RackNerd 机房", isDatacenter: true };
  if (/cloudcone/i.test(raw)) return { label: "CloudCone 机房", isDatacenter: true };
  if (/oracle/i.test(raw)) return { label: "Oracle Cloud 机房", isDatacenter: true };
  if (/hetzner/i.test(raw)) return { label: "Hetzner 机房", isDatacenter: true };
  if (/ovh/i.test(raw)) return { label: "OVH 机房", isDatacenter: true };
  if (/zenlayer/i.test(raw)) return { label: "Zenlayer 机房", isDatacenter: true };
  if (/datacamp|cdn77/i.test(raw)) return { label: "Datacamp 代理机房", isDatacenter: true };
  if (/m247/i.test(raw)) return { label: "M247 代理机房", isDatacenter: true };
  if (/packethub|mullvad|proton/i.test(raw)) return { label: "商业 VPN 节点", isDatacenter: true };

  return { label: raw.slice(0, 32), isDatacenter };
}

function cleanGpuLabel(gpu?: string): string | undefined {
  if (!gpu) return undefined;
  let s = gpu.trim();
  // Strip ANGLE wrapper: "ANGLE (Apple, ANGLE Metal Renderer: Apple M3 Pro, Unspecified Version)"
  const appleMatch = s.match(/Apple\s+M\d+(?:\s+(?:Pro|Max|Ultra))?/i);
  if (appleMatch) return appleMatch[0];
  const angleMatch = s.match(/^ANGLE\s*\(([^)]+)\)$/i);
  if (angleMatch?.[1]) {
    const parts = angleMatch[1].split(",").map((p) => p.trim());
    s = parts[1] || parts[0] || s;
    s = s.replace(/Direct3D11.*$/i, "").replace(/ANGLE Metal Renderer:\s*/i, "").trim();
  }
  return s.slice(0, 48) || undefined;
}

function fnv1aHex(input: string): string {
  let hash = 0x811c9dc5;
  for (let i = 0; i < input.length; i++) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193);
  }
  return (hash >>> 0).toString(16).padStart(8, "0").slice(0, 6);
}

function computeDeviceFingerprint(params: {
  vendor: string;
  model: string;
  rawModel?: string;
  os: string;
  osVersion?: string;
  arch?: string;
  screen?: string;
  gpu?: string;
  cores?: number;
  memoryGb?: number;
  tz?: string;
  lang?: string;
}): { deviceFp?: string; fpConfidence: "high" | "medium" | "low" } {
  if (params.os === "未知系统" && params.vendor === "未知品牌") {
    return { fpConfidence: "low" };
  }

  // Count how many hardware/locale layers we have beyond generic OS
  let specificity = 0;
  if (params.rawModel) specificity += 2;
  if (params.screen) specificity += 2;
  if (params.gpu && !/^Apple GPU$/i.test(params.gpu)) specificity += 2;
  if (params.cores) specificity += 1;
  if (params.memoryGb) specificity += 1;
  if (params.tz) specificity += 1;
  if (params.lang) specificity += 1;
  if (params.osVersion) specificity += 1;

  // Use hardware + OS + screen + locale layers (intentionally omitting IP & browser/appHost
  // so switching Wi-Fi/5G/VPN or jumping from WeChat to Safari keeps the exact same deviceFp!)
  const signatureParts = [
    params.vendor,
    params.rawModel || params.model,
    params.os,
    // Keep major OS version so minor WebView masking doesn't split unnecessarily
    params.osVersion?.split(".")[0] || "",
    params.arch || "",
    params.screen || "",
    params.gpu || "",
    params.cores ? `c${params.cores}` : "",
    params.memoryGb ? `m${params.memoryGb}` : "",
    params.tz || "",
    (params.lang || "").toLowerCase(),
  ];

  const fp = fnv1aHex(signatureParts.join("|"));
  const fpConfidence: "high" | "medium" | "low" =
    specificity >= 4 ? "high" : specificity >= 2 ? "medium" : "low";
  return { deviceFp: fp, fpConfidence };
}

function detectSpoofOrAutomation(params: {
  ua: string;
  deviceType: "手机" | "平板" | "桌面";
  os: string;
  osVersion?: string;
  meta: TelemetryMeta;
  gpu?: string;
}): { isSpoofedOrAutomated: boolean; spoofReason?: string } {
  const { ua, deviceType, os, osVersion, meta, gpu } = params;
  const reasons: string[] = [];

  if (meta.webdriver === true) {
    reasons.push("WebDriver 自动化脚本控制");
  }
  if (gpu && /SwiftShader|llvmpipe|OffScreen|Software Rasterizer/i.test(gpu)) {
    reasons.push(`无头虚拟渲染显卡 (${gpu})`);
  }

  // Mobile UA contradictions (e.g. desktop emulator or spoofed mobile UA)
  if (deviceType === "手机" || deviceType === "平板") {
    if (meta.chPlatform && /^(Windows|Linux|macOS|Chrome OS)$/i.test(meta.chPlatform)) {
      reasons.push(`UA 声称移动设备但底层平台为 ${meta.chPlatform}`);
    }
    if (gpu && /NVIDIA|GeForce|Radeon|AMD\b|Intel\(R\)/i.test(gpu)) {
      reasons.push(`移动 UA 但搭载桌面级显卡 (${gpu})`);
    }
    if (typeof meta.touch === "number" && meta.touch === 0 && (meta.sw || meta.vw)) {
      reasons.push("移动 UA 但设备无触控屏 (疑似桌面模拟器)");
    }
  }

  // Dynamic future version ceiling guard (relative to current calendar year + margin)
  const nowYear = new Date().getUTCFullYear();
  if ((os === "iOS" || os === "iPadOS") && osVersion) {
    const major = parseInt(osVersion.split(".")[0] || "0", 10);
    // Apple year-based numbering: 2025 -> iOS 26, 2026 -> iOS 27 (+1 margin for beta)
    const maxPlausibleIos = Math.max(28, nowYear - 2025 + 27);
    if (major > maxPlausibleIos) {
      reasons.push(`异常超前系统版本号 (${os} ${osVersion})`);
    }
  }
  const chromeVer = ua.match(/(?:CriOS|Chrome)\/(\d+)/i)?.[1];
  if (chromeVer) {
    const major = parseInt(chromeVer, 10);
    const maxPlausibleChrome = Math.max(168, 132 + (nowYear - 2024) * 16);
    if (major > maxPlausibleChrome) {
      reasons.push(`异常超前浏览器版本 (Chrome ${major})`);
    }
  }

  return {
    isSpoofedOrAutomated: reasons.length > 0,
    spoofReason: reasons.length ? reasons.join("；") : undefined,
  };
}

export function parseDetailedDevice(
  uaRaw?: string | null,
  metaRaw?: Record<string, unknown>,
  location?: string,
): ParsedDeviceProfile {
  const ua = (uaRaw ?? "").trim();
  const meta = (metaRaw ?? {}) as TelemetryMeta;
  const { browser, appHost, appNetType } = parseAppAndBrowser(ua, meta);

  let deviceType: ParsedDeviceProfile["deviceType"] = "桌面";
  let vendor = "未知品牌";
  let model = "未知型号";
  let rawModel: string | undefined;
  let os = "未知系统";
  let osVersion: string | undefined;

  const isIPad =
    /iPad/i.test(ua) ||
    (/Macintosh/i.test(ua) && typeof meta.touch === "number" && meta.touch > 1);
  const isIPhone = /iPhone/i.test(ua) && !isIPad;
  const isHarmony = /HarmonyOS|OpenHarmony|ArkWeb/i.test(ua) || /^HarmonyOS$/i.test(meta.chPlatform ?? "");
  const isAndroid = /Android/i.test(ua) || /^Android$/i.test(meta.chPlatform ?? "");

  if (isIPad || isIPhone) {
    deviceType = isIPad ? "平板" : "手机";
    vendor = "Apple";
    os = isIPad ? "iPadOS" : "iOS";
    const verMatch = ua.match(/OS\s+(\d+)[._](\d+)(?:[._](\d+))?/i);
    if (verMatch) {
      osVersion = verMatch[3] ? `${verMatch[1]}.${verMatch[2]}.${verMatch[3]}` : `${verMatch[1]}.${verMatch[2]}`;
    } else if (meta.chPlatformVersion) {
      osVersion = meta.chPlatformVersion;
    }
    model = inferAppleMobileModel(isIPad, meta.sw, meta.sh, meta.dpr);
  } else if (isHarmony || isAndroid) {
    const isTab = /Tablet|Pad/i.test(ua) || (meta.chMobile === false && (meta.sw ?? 0) >= 600);
    deviceType = isTab ? "平板" : "手机";

    if (isHarmony) {
      os = /OpenHarmony\s*5|ArkWeb\/[5-9]/i.test(ua) ? "HarmonyOS NEXT" : "HarmonyOS";
      const hmVer = ua.match(/(?:HarmonyOS|OpenHarmony)\s+([\d.]+)/i)?.[1];
      if (hmVer) osVersion = hmVer;
    } else {
      os = "Android";
      // Prefer Client Hints platformVersion when UA is frozen at Android 10
      const chVer = meta.chPlatformVersion?.trim();
      const uaVer = ua.match(/Android\s+([\d.]+)/i)?.[1];
      if (chVer && chVer !== "0.0.0" && chVer !== "0") {
        osVersion = chVer.replace(/\.0\.0$/, "").replace(/\.0$/, "");
      } else if (uaVer) {
        osVersion = uaVer;
      }
    }

    const token = (meta.chModel && meta.chModel !== "K" ? meta.chModel : undefined) || extractUaModelToken(ua);
    const parsed = detectAndroidVendorAndModel(token, ua);
    vendor = parsed.vendor;
    model = parsed.model;
    rawModel = parsed.rawModel;
  } else if (/Mac OS X|Macintosh/i.test(ua) || /^macOS$/i.test(meta.chPlatform ?? "")) {
    deviceType = "桌面";
    vendor = "Apple";
    os = "macOS";
    if (meta.chPlatformVersion && meta.chPlatformVersion !== "0.0.0") {
      osVersion = meta.chPlatformVersion.replace(/\.0$/, "");
    } else {
      const m = ua.match(/Mac OS X\s+(\d+)[._](\d+)(?:[._](\d+))?/i);
      if (m) {
        const major = Number(m[1]);
        const minor = Number(m[2]);
        // Note: Safari freezes UA at 10_15_7 on modern macOS
        if (!(major === 10 && minor === 15)) {
          osVersion = `${major}.${minor}`;
        }
      }
    }
    const gpuClean = cleanGpuLabel(meta.gpu);
    if (gpuClean && /Apple\s+M\d/i.test(gpuClean)) {
      model = `Mac (${gpuClean})`;
    } else if (meta.chArch === "arm") {
      model = "Mac (Apple Silicon)";
    } else if (meta.chArch === "x86") {
      model = "Mac (Intel)";
    } else {
      model = "Mac";
    }
  } else if (/Windows/i.test(ua) || /^Windows$/i.test(meta.chPlatform ?? "")) {
    deviceType = "桌面";
    vendor = "PC";
    os = "Windows";
    if (meta.chPlatformVersion) {
      const major = parseInt(meta.chPlatformVersion.split(".")[0] || "0", 10);
      if (major >= 13) osVersion = "11";
      else if (major > 0) osVersion = "10";
    } else if (/Windows NT 10\.0/i.test(ua)) {
      osVersion = "10/11";
    } else if (/Windows NT 6\.1/i.test(ua)) {
      osVersion = "7";
    }
    const gpuClean = cleanGpuLabel(meta.gpu);
    model = gpuClean ? `Windows PC (${gpuClean})` : "Windows PC";
  } else if (/CrOS/i.test(ua)) {
    deviceType = "桌面";
    vendor = "Chromebook";
    os = "ChromeOS";
    model = "Chromebook";
  } else if (/Linux/i.test(ua)) {
    deviceType = "桌面";
    vendor = "PC";
    os = "Linux";
    model = "Linux 桌面";
  } else if (ua) {
    model = "其他设备";
  }

  const osLabel = osVersion ? `${os} ${osVersion}` : os;
  const arch =
    meta.chArch && meta.chBitness
      ? `${meta.chArch}_${meta.chBitness}`
      : meta.chArch || undefined;

  const normalizedScreen =
    meta.sw && meta.sh
      ? deviceType === "桌面"
        ? `${meta.sw}×${meta.sh}`
        : `${Math.min(meta.sw, meta.sh)}×${Math.max(meta.sw, meta.sh)}`
      : undefined;
  const screen = normalizedScreen
    ? `${normalizedScreen}${meta.dpr ? ` @${Number(meta.dpr.toFixed(2))}x` : ""}`
    : undefined;
  const viewport = meta.vw && meta.vh ? `${meta.vw}×${meta.vh}` : undefined;
  const gpu = cleanGpuLabel(meta.gpu);

  // ISP & Domestic Proxy Detection
  const ispResult = formatIspName(meta.asOrg);
  const cfCountry = (meta.cfCountry || "").trim().toUpperCase();
  const MAINLAND_LOC_PREFIX =
    /^(中国大陆|广东|北京|上海|浙江|江苏|山东|四川|湖北|湖南|河南|河北|福建|安徽|重庆|陕西|辽宁|江西|广西|云南|黑龙江|吉林|山西|贵州|天津|海南|新疆|甘肃|青海|宁夏|西藏|内蒙古|深圳|广州|东莞|佛山|中山|珠海|杭州|宁波|温州|嘉兴|南京|苏州|无锡|常州|成都|武汉|长沙|西安|郑州|青岛|济南|福州|厦门|泉州|合肥|昆明|南宁|沈阳|大连|哈尔滨|长春|贵阳|南昌|石家庄|太原|兰州|海口|三亚)/;
  const isNonMainlandIp = cfCountry
    ? cfCountry !== "CN" && cfCountry !== "XX" && cfCountry !== "T1"
    : Boolean(
        location &&
          location !== "未知地域" &&
          location !== "本地开发" &&
          !MAINLAND_LOC_PREFIX.test(location),
      );

  const isMainlandTz =
    meta.tz === "Asia/Shanghai" ||
    meta.tz === "Asia/Chongqing" ||
    meta.tz === "Asia/Harbin" ||
    meta.tz === "Asia/Urumqi";
  const combinedLangs = `${meta.lang || ""},${meta.langs || ""}`;
  const isZhCnLang = /(?:^|[,\s])zh-(?:CN|Hans(?:-CN)?)\b/i.test(combinedLangs);
  const isAnyChineseLang = /(?:^|[,\s])zh\b/i.test(combinedLangs);
  const DOMESTIC_APP_HOSTS = new Set([
    "微信",
    "企业微信",
    "飞书",
    "钉钉",
    "小红书",
    "知乎",
    "微博",
    "抖音",
    "今日头条",
    "B站",
    "支付宝",
    "百度 App",
    "QQ",
  ]);
  const DOMESTIC_BROWSER_RE =
    /^(夸克浏览器|UC 浏览器|华为浏览器|鸿蒙 ArkWeb|小米浏览器|OPPO 浏览器|vivo 浏览器|QQ 浏览器)$/;
  const isDomesticClient =
    Boolean(appHost && DOMESTIC_APP_HOSTS.has(appHost)) ||
    DOMESTIC_BROWSER_RE.test(browser) ||
    os === "HarmonyOS";
  const domesticClientName = appHost || (DOMESTIC_BROWSER_RE.test(browser) ? browser : os);

  let isProxySuspected = false;
  let proxyReason: string | undefined;
  if (isNonMainlandIp) {
    if (isMainlandTz && ispResult.isDatacenter) {
      isProxySuspected = true;
      proxyReason = "大陆时区 + 海外机房 IP";
    } else if (isMainlandTz && isDomesticClient) {
      isProxySuspected = true;
      proxyReason = `大陆时区 + 国内宿主 (${domesticClientName}) 但使用境外 IP`;
    } else if (isMainlandTz && isZhCnLang) {
      isProxySuspected = true;
      proxyReason = "大陆时区 (Asia/Shanghai) + 简体中文但使用境外 IP";
    } else if (isMainlandTz) {
      isProxySuspected = true;
      proxyReason = `设备为大陆时区 (${meta.tz}) 但使用境外 IP`;
    } else if (ispResult.isDatacenter && isDomesticClient) {
      isProxySuspected = true;
      proxyReason = `国内宿主 (${domesticClientName}) + 海外云机房代理节点`;
    } else if (ispResult.isDatacenter && isZhCnLang) {
      isProxySuspected = true;
      proxyReason = "简体中文系统 + 海外云机房代理节点";
    } else if (
      isDomesticClient &&
      isZhCnLang &&
      cfCountry &&
      !["HK", "MO", "TW", "SG"].includes(cfCountry)
    ) {
      isProxySuspected = true;
      proxyReason = `国内宿主 (${domesticClientName}) + 简体中文但使用海外 IP (${cfCountry})`;
    }
  }

  const { isSpoofedOrAutomated, spoofReason } = detectSpoofOrAutomation({
    ua,
    deviceType,
    os,
    osVersion,
    meta,
    gpu,
  });

  // High-level audience tier separating true overseas direct users from domestic proxy traffic
  let audienceTier: ParsedDeviceProfile["audienceTier"];
  if (!isNonMainlandIp) {
    if (location && location !== "未知地域" && location !== "本地开发") {
      audienceTier = "domestic_direct";
    }
  } else if (isProxySuspected) {
    audienceTier = "domestic_proxy";
  } else if (ispResult.isDatacenter) {
    audienceTier = "datacenter_unknown";
  } else if (meta.tz && !isMainlandTz && !isDomesticClient) {
    const tzRegion = meta.tz.split("/")[0];
    const cfRegion = meta.cfTz?.split("/")[0];
    const tzMatchesRegion =
      !meta.cfTz || meta.tz === meta.cfTz || Boolean(tzRegion && cfRegion && tzRegion === cfRegion);
    if (tzMatchesRegion) {
      audienceTier = isAnyChineseLang ? "overseas_chinese" : "overseas_direct";
    } else {
      audienceTier = "datacenter_unknown";
    }
  } else {
    audienceTier = "datacenter_unknown";
  }

  // Explicit, truthful timezone & network verification verdict
  let networkVerifyLabel: string;
  if (isSpoofedOrAutomated) {
    networkVerifyLabel = `疑似伪装 UA / 自动化 (${spoofReason})`;
  } else if (isProxySuspected) {
    networkVerifyLabel = `疑似国内代理 (${proxyReason})`;
  } else if (ispResult.isDatacenter) {
    if (meta.tz) {
      networkVerifyLabel = `云机房 / 商业 VPN 节点（设备时区 ${meta.tz}）`;
    } else {
      networkVerifyLabel = "云机房 / 代理节点（未上报设备时区）";
    }
  } else if (audienceTier === "overseas_direct") {
    networkVerifyLabel = meta.cfTz
      ? "真·海外直连 · 时区与非机房网络已核验"
      : "真·海外直连（已上报海外设备时区）";
  } else if (audienceTier === "overseas_chinese") {
    networkVerifyLabel = meta.cfTz
      ? "海外华人 / 港澳台直连 · 时区已核验"
      : "海外华人 / 港澳台直连（已上报海外设备时区）";
  } else if (meta.tz) {
    if (!meta.cfTz) {
      networkVerifyLabel = "常规网络（已上报设备时区，无 IP 时区可核验）";
    } else if (meta.tz !== meta.cfTz) {
      const tzRegion = meta.tz.split("/")[0];
      const cfRegion = meta.cfTz.split("/")[0];
      if (tzRegion && cfRegion && tzRegion !== cfRegion) {
        networkVerifyLabel = `跨洲时区不一致（设备 ${meta.tz} ≠ IP ${meta.cfTz}）`;
      } else {
        networkVerifyLabel = `同洲时区不一致（设备 ${meta.tz} ≠ IP ${meta.cfTz}）`;
      }
    } else {
      networkVerifyLabel = "属地直连 · 时区已核验一致";
    }
  } else if (meta.asOrg || meta.cfCountry) {
    networkVerifyLabel = "常规运营商网络（未上报设备时区）";
  } else {
    networkVerifyLabel = "升级前历史记录（未采集时区/运营商）";
  }

  // Network & Performance summary strings
  const netParts: string[] = [];
  if (appNetType) netParts.push(appNetType);
  else if (meta.netType) netParts.push(meta.netType.toUpperCase());
  if (typeof meta.rtt === "number" && meta.rtt > 0) netParts.push(`RTT ${meta.rtt}ms`);
  if (meta.saveData) netParts.push("省流");

  const perfParts: string[] = [];
  if (typeof meta.ttfb === "number" && meta.ttfb >= 0) perfParts.push(`TTFB ${meta.ttfb}ms`);
  if (typeof meta.fcpMs === "number" && meta.fcpMs > 0) perfParts.push(`FCP ${meta.fcpMs}ms`);
  if (typeof meta.lcpMs === "number" && meta.lcpMs > 0) perfParts.push(`LCP ${meta.lcpMs}ms`);
  if (typeof meta.domMs === "number" && meta.domMs > 0) perfParts.push(`DOM ${meta.domMs}ms`);
  if (meta.navType && meta.navType !== "navigate") {
    perfParts.push(
      meta.navType === "reload"
        ? "刷新进入"
        : meta.navType === "back_forward"
          ? "前进/后退"
          : meta.navType,
    );
  }

  const displayCapParts: string[] = [];
  if (meta.gamut === "p3") displayCapParts.push("P3 广色域");
  if (meta.hdr) displayCapParts.push("HDR");
  if (meta.orient === "landscape") displayCapParts.push("横屏");
  else if (meta.orient === "portrait") displayCapParts.push("竖屏");
  if (meta.pwa) displayCapParts.push("主屏 PWA");

  const firstTouchParts: string[] = [];
  if (meta.firstSrc) firstTouchParts.push(meta.firstSrc);
  if (meta.firstPath) firstTouchParts.push(meta.firstPath);

  const protoParts: string[] = [];
  if (meta.httpProto) protoParts.push(meta.httpProto);
  if (meta.tlsVer) protoParts.push(meta.tlsVer);

  // Build concise display labels
  let hardwareLabel = model;
  if (vendor && vendor !== "未知品牌" && vendor !== "PC" && vendor !== "Android") {
    if (!model.toLowerCase().startsWith(vendor.toLowerCase())) {
      hardwareLabel = vendor === "Apple" ? model : `${vendor} ${model}`;
    }
  }
  if (rawModel && !hardwareLabel.includes(rawModel) && model !== rawModel) {
    hardwareLabel = `${hardwareLabel} (${rawModel})`;
  }

  const hostOrBrowser = appHost
    ? `${appHost}${appNetType ? ` (${appNetType})` : ""}`
    : browser;
  const summaryLabel = `${hardwareLabel} · ${osLabel} · ${hostOrBrowser}`;
  const { deviceFp, fpConfidence } = computeDeviceFingerprint({
    vendor,
    model,
    rawModel,
    os,
    osVersion,
    arch,
    screen,
    gpu,
    cores: meta.cores,
    memoryGb: meta.mem,
    tz: meta.tz,
    lang: meta.lang,
  });

  return {
    deviceType,
    vendor,
    model,
    rawModel,
    os,
    osVersion,
    osLabel,
    browser,
    appHost,
    appNetType,
    arch,
    screen,
    viewport,
    gpu,
    cores: meta.cores,
    memoryGb: meta.mem,
    isp: ispResult.label,
    rawIsp: meta.asOrg,
    isDatacenter: ispResult.isDatacenter || undefined,
    asn: meta.asn,
    colo: meta.colo,
    cfPostal: meta.cfPostal,
    cfCoords: meta.cfCoords,
    protocol: protoParts.length ? protoParts.join(" · ") : undefined,
    tz: meta.tz,
    cfTz: meta.cfTz,
    lang: meta.lang,
    langs: meta.langs,
    theme:
      meta.theme && meta.colorScheme && meta.theme !== meta.colorScheme
        ? `${meta.theme} (系统 ${meta.colorScheme})`
        : meta.theme || meta.colorScheme,
    displayCaps: displayCapParts.length ? displayCapParts.join(" · ") : undefined,
    hasCnFont: typeof meta.cnFont === "boolean" ? meta.cnFont : undefined,
    firstTouch: firstTouchParts.length ? firstTouchParts.join(" → ") : undefined,
    netInfo: netParts.length ? netParts.join(" · ") : undefined,
    perfInfo: perfParts.length ? perfParts.join(" · ") : undefined,
    isProxySuspected,
    proxyReason,
    isSpoofedOrAutomated: isSpoofedOrAutomated || undefined,
    spoofReason,
    audienceTier,
    networkVerifyLabel,
    deviceFp,
    fpConfidence,
    summaryLabel,
    hardwareLabel,
  };
}
