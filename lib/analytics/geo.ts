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
  NL: "荷兰", IE: "爱尔兰", CH: "瑞士", SE: "瑞典", NZ: "新西兰",
  IN: "印度", TH: "泰国", VN: "越南", ID: "印度尼西亚", PH: "菲律宾",
};

const GLOBAL_REGIONS: Record<string, string> = {
  California: "加州",
  "New York": "纽约州",
  Texas: "得州",
  Washington: "华盛顿州",
  Virginia: "弗吉尼亚",
  Oregon: "俄勒冈",
  Illinois: "伊利诺伊",
  Massachusetts: "马萨诸塞",
  Florida: "佛罗里达",
  Georgia: "佐治亚",
  "New Jersey": "新泽西",
  Pennsylvania: "宾州",
  Ohio: "俄亥俄",
  "North Carolina": "北卡",
  Arizona: "亚利桑那",
  Colorado: "科罗拉多",
  Michigan: "密歇根",
  Maryland: "马里兰",
  Nevada: "内华达",
  Utah: "犹他",
  Minnesota: "明尼苏达",
  Indiana: "印第安纳",
  Iowa: "艾奥瓦",
  "District of Columbia": "华盛顿特区",
  Ontario: "安大略",
  "British Columbia": "BC 省",
  Quebec: "魁北克",
  Alberta: "阿尔伯塔",
  England: "英格兰",
  Scotland: "苏格兰",
  "New South Wales": "新南威尔士",
  Victoria: "维多利亚",
  Tokyo: "东京",
  Osaka: "大阪",
  Kanagawa: "神奈川",
  Aichi: "爱知",
  Fukuoka: "福冈",
  Seoul: "首尔",
  Gyeonggi: "京畿道",
  Busan: "釜山",
  Hesse: "黑森",
  Bavaria: "巴伐利亚",
  Berlin: "柏林",
  "Île-de-France": "法兰西岛",
  "North Holland": "北荷兰",
};

const GLOBAL_CITIES: Record<string, string> = {
  "Los Angeles": "洛杉矶",
  "San Jose": "圣何塞",
  "San Francisco": "旧金山",
  "Santa Clara": "圣克拉拉",
  Fremont: "弗里蒙特",
  "Palo Alto": "帕洛阿尔托",
  "Mountain View": "山景城",
  Sunnyvale: "桑尼维尔",
  Cupertino: "库比蒂诺",
  Irvine: "尔湾",
  "San Diego": "圣地亚哥",
  Sacramento: "萨克拉门托",
  Seattle: "西雅图",
  Bellevue: "贝尔维尤",
  "New York": "纽约",
  Brooklyn: "布鲁克林",
  Newark: "纽瓦克",
  "Jersey City": "泽西市",
  Ashburn: "阿什本",
  Reston: "雷斯顿",
  Washington: "华盛顿",
  Dallas: "达拉斯",
  Austin: "奥斯汀",
  Houston: "休斯顿",
  Chicago: "芝加哥",
  Boston: "波士顿",
  Cambridge: "剑桥",
  Miami: "迈阿密",
  Atlanta: "亚特兰大",
  Phoenix: "凤凰城",
  Denver: "丹佛",
  "Las Vegas": "拉斯维加斯",
  Portland: "波特兰",
  Hillsboro: "希尔斯伯勒",
  Philadelphia: "费城",
  Pittsburgh: "匹兹堡",
  Detroit: "底特律",
  Minneapolis: "明尼阿波利斯",
  "Salt Lake City": "盐湖城",
  Tokyo: "东京",
  Osaka: "大阪",
  Yokohama: "横滨",
  Nagoya: "名古屋",
  Fukuoka: "福冈",
  Sapporo: "札幌",
  Seoul: "首尔",
  Incheon: "仁川",
  Busan: "釜山",
  London: "伦敦",
  Manchester: "曼彻斯特",
  Edinburgh: "爱丁堡",
  Toronto: "多伦多",
  Vancouver: "温哥华",
  Montreal: "蒙特利尔",
  Ottawa: "渥太华",
  Calgary: "卡尔加里",
  Sydney: "悉尼",
  Melbourne: "墨尔本",
  Brisbane: "布里斯班",
  Perth: "珀斯",
  Frankfurt: "法兰克福",
  Munich: "慕尼黑",
  Berlin: "柏林",
  Paris: "巴黎",
  Amsterdam: "阿姆斯特丹",
  Dublin: "都柏林",
  Zurich: "苏黎世",
  "Kuala Lumpur": "吉隆坡",
  Penang: "槟城",
  Taipei: "台北",
  "New Taipei": "新北",
  Taichung: "台中",
  Kaohsiung: "高雄",
  Tainan: "台南",
  Hsinchu: "新竹",
  Taoyuan: "桃园",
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
  const country = cf && typeof cf.country === "string" ? cf.country.trim().toUpperCase() : "";
  const rawRegion = cf && typeof cf.region === "string" ? cf.region.trim() : "";
  const rawCity = cf && typeof cf.city === "string" ? cf.city.trim() : "";

  if (country === "CN") {
    const region = (rawRegion && PROVINCES[rawRegion]) || rawRegion;
    const city = (rawCity && CITIES[rawCity]) || rawCity;
    if (region && city && region !== city) return `${region} · ${city}`;
    return region || city || "中国大陆";
  }
  if (country === "HK") return "中国香港";
  if (country === "MO") return "中国澳门";
  if (country === "SG") return "新加坡";
  if (country === "TW") {
    const city = (rawCity && GLOBAL_CITIES[rawCity]) || rawCity;
    return city && city !== "台湾" ? `中国台湾 · ${city}` : "中国台湾";
  }
  if (country && country !== "XX" && country !== "T1") {
    const countryLabel = COUNTRIES[country] || country;
    const region = (rawRegion && GLOBAL_REGIONS[rawRegion]) || rawRegion;
    const city = (rawCity && GLOBAL_CITIES[rawCity]) || rawCity;
    const parts = [countryLabel];
    if (region && region !== countryLabel) parts.push(region);
    if (city && city !== region && city !== countryLabel && `${city}州` !== region) {
      parts.push(city);
    }
    return parts.join(" · ");
  }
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
  if (/wxwork/i.test(ua)) return "企业微信";
  if (/MicroMessenger/i.test(ua)) return "微信内置";
  if (/Lark|Feishu/i.test(ua)) return "飞书内置";
  if (/xhsdiscover|Xiaohongshu/i.test(ua)) return "小红书内置";
  if (/iPad|Tablet/i.test(ua)) return "平板";
  if (/iPhone/i.test(ua)) return "iPhone";
  if (/HarmonyOS|OpenHarmony|ArkWeb/i.test(ua)) return "鸿蒙手机";
  if (/Android/i.test(ua)) return "Android";
  if (/Mobile/i.test(ua)) return "手机";
  if (/Mac OS X|Macintosh/i.test(ua)) return "Mac 桌面";
  if (/Windows/i.test(ua)) return "Windows 桌面";
  if (/Linux/i.test(ua)) return "Linux 桌面";
  return "其他桌面";
}

export function parseAppSourceFromUa(ua?: string | null): string | null {
  if (!ua) return null;
  if (/wxwork/i.test(ua)) return "企业微信会话";
  if (/MicroMessenger/i.test(ua)) return "微信分享";
  if (/Lark|Feishu/i.test(ua)) return "飞书会话";
  if (/DingTalk/i.test(ua)) return "钉钉会话";
  if (/xhsdiscover|Xiaohongshu/i.test(ua)) return "小红书 App";
  if (/Zhihu|osee2unifiedRelease/i.test(ua)) return "知乎 App";
  if (/Weibo/i.test(ua)) return "微博 App";
  if (/aweme|BytedanceWebview/i.test(ua)) return "抖音 App";
  if (/NewsArticle/i.test(ua)) return "今日头条 App";
  if (/BiliApp/i.test(ua)) return "B站 App";
  if (/QQ\/\d/i.test(ua)) return "QQ 会话";
  if (/Telegram/i.test(ua)) return "Telegram";
  return null;
}

export function parseSource(
  referrer?: string | null,
  fullPath?: string | null,
  ua?: string | null,
  appId?: string,
  meta?: Record<string, unknown>,
): string {
  if (fullPath && (fullPath.includes("utm_source=") || fullPath.includes("from="))) {
    const match = fullPath.match(/[?&](?:utm_source|from)=([^&]+)/i);
    if (match?.[1]) {
      try {
        return `UTM:${decodeURIComponent(match[1]).slice(0, 24)}`;
      } catch {
        return `UTM:${match[1].slice(0, 24)}`;
      }
    }
  }
  const metaUtm =
    typeof meta?.utmSource === "string" && meta.utmSource.trim()
      ? meta.utmSource.trim().slice(0, 24)
      : undefined;
  if (metaUtm) {
    return `UTM:${metaUtm}`;
  }
  if (!referrer) {
    const appSrc = parseAppSourceFromUa(ua);
    if (appSrc) return appSrc;
    return "直接访问";
  }
  try {
    const host = new URL(referrer).hostname.replace(/^www\./, "").toLowerCase();
    if (!host) {
      return parseAppSourceFromUa(ua) || "直接访问";
    }
    if (host.includes("alan-design.win")) {
      if (appId === "logoDesign" && host.startsWith("research.")) return "财报站导流";
      if (appId === "research" && host.startsWith("home.")) return "设计站导流";
      if (host === "alan-design.win" && (appId === "logoDesign" || appId === "research")) {
        return "主站入口导流";
      }
      return "站内跳转";
    }
    if (host === "localhost" || host === "127.0.0.1") return "站内跳转";
    if (host.includes("google.")) return "Google 搜索";
    if (host.includes("bing.")) return "Bing 搜索";
    if (host.includes("baidu.")) return "百度搜索";
    if (host === "t.co" || host.includes("twitter.") || host === "x.com") return "X / Twitter";
    if (host.includes("weixin.") || host.includes("wechat.") || host.includes("qq.com")) return "微信 / QQ";
    if (host.includes("xiaohongshu.") || host.includes("xhslink.")) return "小红书";
    if (host.includes("zhihu.")) return "知乎";
    if (host.includes("weibo.")) return "微博";
    if (host.includes("douyin.") || host.includes("iesdouyin.")) return "抖音";
    if (host.includes("bilibili.") || host === "b23.tv") return "B站";
    if (host.includes("github.")) return "GitHub";
    if (host.includes("feishu.") || host.includes("larksuite.")) return "飞书";
    if (host.includes("dingtalk.")) return "钉钉";
    if (host === "t.me" || host.includes("telegram.")) return "Telegram";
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
