const PROVINCES: Record<string, string> = {
  Guangdong: "广东", Beijing: "北京", Shanghai: "上海", Zhejiang: "浙江",
  Jiangsu: "江苏", Shandong: "山东", Sichuan: "四川", Hubei: "湖北",
  Hunan: "湖南", Henan: "河南", Hebei: "河北", Fujian: "福建",
  Anhui: "安徽", Chongqing: "重庆", Shaanxi: "陕西", Liaoning: "辽宁",
  Jiangxi: "江西", Guangxi: "广西", Yunnan: "云南", Heilongjiang: "黑龙江",
  Jilin: "吉林", Shanxi: "山西", Guizhou: "贵州", Tianjin: "天津",
  Hainan: "海南", Xinjiang: "新疆", Gansu: "甘肃", Qinghai: "青海",
  Ningxia: "宁夏", Tibet: "西藏", "Inner Mongolia": "内蒙古",
  "Hong Kong": "香港", Macao: "澳门", Taiwan: "台湾",
};

const CITIES: Record<string, string> = {
  Beijing: "北京", Shanghai: "上海", Tianjin: "天津", Chongqing: "重庆",
  Shenzhen: "深圳", Guangzhou: "广州", Dongguan: "东莞", Foshan: "佛山", Zhongshan: "中山", Zhuhai: "珠海",
  Hangzhou: "杭州", Ningbo: "宁波", Wenzhou: "温州", Jiaxing: "嘉兴",
  Nanjing: "南京", Suzhou: "苏州", Wuxi: "无锡", Changzhou: "常州",
  Chengdu: "成都", Wuhan: "武汉", Changsha: "长沙", "Xi'an": "西安",
  Zhengzhou: "郑州", Qingdao: "青岛", Jinan: "济南", Fuzhou: "福州",
  Xiamen: "厦门", Quanzhou: "泉州", Hefei: "合肥", Kunming: "昆明",
  Nanning: "南宁", Shenyang: "沈阳", Dalian: "大连", Harbin: "哈尔滨",
  Changchun: "长春", Guiyang: "贵阳", Nanchang: "南昌", Shijiazhuang: "石家庄",
  Taiyuan: "太原", Lanzhou: "兰州", Haikou: "海口", Sanya: "三亚",
};

const COUNTRIES: Record<string, string> = {
  CN: "中国", HK: "中国香港", MO: "中国澳门", TW: "中国台湾",
  US: "美国", JP: "日本", SG: "新加坡", GB: "英国", CA: "加拿大",
  AU: "澳大利亚", DE: "德国", FR: "法国", KR: "韩国", MY: "马来西亚",
};

export function maskIp(raw?: string | null): string {
  if (!raw || typeof raw !== "string") return "";
  const ip = raw.trim();
  if (ip === "127.0.0.1" || ip === "::1" || ip === "localhost") return "本地开发";
  if (ip.includes(".")) {
    const parts = ip.split(".");
    if (parts.length === 4) return `${parts[0]}.${parts[1]}.*.*`;
  }
  if (ip.includes(":")) {
    const parts = ip.split(":");
    return parts.slice(0, 3).join(":") + ":*";
  }
  return ip;
}

export function formatLocation(
  cf?: { country?: string; region?: string; city?: string } | null,
  fallbackIp = "",
): string {
  const country = cf && typeof cf.country === "string" ? cf.country : "";
  if (country === "CN") {
    const region = (cf && cf.region && PROVINCES[cf.region]) || (cf && cf.region) || "";
    const city = (cf && cf.city && CITIES[cf.city]) || (cf && cf.city) || "";
    if (region && city && region !== city) return `${region} · ${city}`;
    return region || city || "中国大陆";
  }
  if (country === "HK") return "中国香港";
  if (country === "MO") return "中国澳门";
  if (country === "TW") return "中国台湾";
  if (country && COUNTRIES[country]) return COUNTRIES[country];
  if (country && country !== "XX" && country !== "T1") return country;
  const ip = (fallbackIp || "").trim();
  if (ip === "127.0.0.1" || ip === "::1" || ip === "localhost" || ip.startsWith("192.168.") || ip.startsWith("10.")) {
    return "本地开发";
  }
  return "未知地域";
}

const BOT_PATTERN =
  /bot|crawler|spider|slurp|mediapartners|headlesschrome|phantomjs|lighthouse|pingdom|uptimerobot|curl\/|wget\/|python-requests|go-http-client|axios\/|node-fetch|ahrefs|semrush|mj12bot|dotbot|bytespider|petalbot|gptbot|claudebot|ccbot/i;

export function isBotUserAgent(ua?: string | null): boolean {
  if (!ua) return false;
  return BOT_PATTERN.test(ua);
}

export function parseDevice(ua?: string | null): string {
  if (!ua) return "未知设备";
  if (/MicroMessenger/i.test(ua)) return "微信内置";
  if (/iPad|Tablet/i.test(ua)) return "平板";
  if (/iPhone/i.test(ua)) return "iPhone";
  if (/Android/i.test(ua)) return "Android";
  if (/Mobile/i.test(ua)) return "手机";
  if (/Mac OS X|Macintosh/i.test(ua)) return "Mac 桌面";
  if (/Windows/i.test(ua)) return "Windows 桌面";
  if (/Linux/i.test(ua)) return "Linux 桌面";
  return "其他桌面";
}

export function parseSource(referrer?: string | null, fullPath?: string | null, ua?: string | null): string {
  if (fullPath && fullPath.includes("utm_source=")) {
    const match = fullPath.match(/[?&]utm_source=([^&]+)/i);
    if (match?.[1]) {
      try {
        return `UTM:${decodeURIComponent(match[1]).slice(0, 24)}`;
      } catch {
        return `UTM:${match[1].slice(0, 24)}`;
      }
    }
  }
  if (ua && /MicroMessenger/i.test(ua) && !referrer) return "微信分享";
  if (!referrer) return "直接访问";
  try {
    const host = new URL(referrer).hostname.replace(/^www\./, "").toLowerCase();
    if (!host) return "直接访问";
    if (host.includes("alan-design.win") || host === "localhost" || host === "127.0.0.1") return "站内跳转";
    if (host.includes("google.")) return "Google 搜索";
    if (host.includes("bing.")) return "Bing 搜索";
    if (host.includes("baidu.")) return "百度搜索";
    if (host === "t.co" || host.includes("twitter.") || host === "x.com") return "X / Twitter";
    if (host.includes("weixin.") || host.includes("wechat.") || host.includes("qq.com")) return "微信 / QQ";
    if (host.includes("xiaohongshu.")) return "小红书";
    if (host.includes("zhihu.")) return "知乎";
    if (host.includes("github.")) return "GitHub";
    if (host.includes("feishu.") || host.includes("larksuite.")) return "飞书";
    return host;
  } catch {
    return "外部链接";
  }
}

export async function resolveRequestGeo(request: Request): Promise<{ ip?: string; location?: string }> {
  const rawIp =
    request.headers.get("cf-connecting-ip") ||
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "";
  let cf: { country?: string; region?: string; city?: string } | undefined = (
    request as unknown as { cf?: { country?: string; region?: string; city?: string } }
  ).cf;
  if (!cf) {
    try {
      const { getCloudflareContext } = await import("@opennextjs/cloudflare");
      const ctx = await getCloudflareContext({ async: true });
      cf = ctx?.cf as { country?: string; region?: string; city?: string } | undefined;
    } catch {
      // non-Cloudflare runtime
    }
  }
  if (!cf) {
    const country = request.headers.get("cf-ipcountry") || undefined;
    const region = request.headers.get("cf-region") || undefined;
    const city = request.headers.get("cf-ipcity") || request.headers.get("cf-city") || undefined;
    if (country || region || city) cf = { country, region, city };
  }
  return {
    ip: maskIp(rawIp) || undefined,
    location: formatLocation(cf, rawIp) || undefined,
  };
}
