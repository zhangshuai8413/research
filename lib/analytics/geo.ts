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
