import type { Locale } from "@/lib/types";

export type BookMarket = "us" | "hk" | "cn" | "jp" | "kr" | "global";

export type BookSector =
  | "ai-semi"
  | "internet-sw"
  | "finance"
  | "health"
  | "consumer"
  | "industrial"
  | "energy-materials";

export type BookTaxonomy = {
  market: BookMarket;
  sector: BookSector;
};

export const MARKET_ORDER: readonly BookMarket[] = ["us", "hk", "cn", "jp", "kr", "global"];

export const SECTOR_ORDER: readonly BookSector[] = [
  "ai-semi",
  "internet-sw",
  "finance",
  "health",
  "consumer",
  "industrial",
  "energy-materials",
];

export const MARKET_LABELS: Record<Locale, Record<BookMarket, string>> = {
  zh: {
    us: "美股",
    hk: "港股",
    cn: "A 股",
    jp: "日股",
    kr: "韩股",
    global: "全球 / 跨市场",
  },
  en: {
    us: "US",
    hk: "HK",
    cn: "A-Share",
    jp: "Japan",
    kr: "Korea",
    global: "Global",
  },
  ja: {
    us: "米国株",
    hk: "香港株",
    cn: "中国A株",
    jp: "日本株",
    kr: "韓国株",
    global: "グローバル",
  },
  ko: {
    us: "미국주",
    hk: "홍콩주",
    cn: "중국A주",
    jp: "일본주",
    kr: "한국주",
    global: "글로벌",
  },
};

export const SECTOR_LABELS: Record<Locale, Record<BookSector, string>> = {
  zh: {
    "ai-semi": "AI 与半导体",
    "internet-sw": "科技与软件",
    finance: "金融与平台",
    health: "医药与医疗",
    consumer: "消费与品牌",
    industrial: "工业与制造",
    "energy-materials": "能源与资源",
  },
  en: {
    "ai-semi": "AI & Semis",
    "internet-sw": "Tech & Software",
    finance: "Financials",
    health: "Healthcare",
    consumer: "Consumer",
    industrial: "Industrials",
    "energy-materials": "Energy & Materials",
  },
  ja: {
    "ai-semi": "AI・半導体",
    "internet-sw": "テック・ソフト",
    finance: "金融・インフラ",
    health: "医薬・医療機器",
    consumer: "消費・ブランド",
    industrial: "工業・製造",
    "energy-materials": "エネルギー・素材",
  },
  ko: {
    "ai-semi": "AI·반도체",
    "internet-sw": "테크·소프트웨어",
    finance: "금융·인프라",
    health: "제약·의료기기",
    consumer: "소비재·브랜드",
    industrial: "산업·제조",
    "energy-materials": "에너지·소재",
  },
};

const BOOK_TAXONOMY: Record<string, BookTaxonomy> = {
  // AI & Semis
  nvda: { market: "us", sector: "ai-semi" },
  tsmc: { market: "us", sector: "ai-semi" },
  broadcom: { market: "us", sector: "ai-semi" },
  amd: { market: "us", sector: "ai-semi" },
  intel: { market: "us", sector: "ai-semi" },
  micron: { market: "us", sector: "ai-semi" },
  asml: { market: "us", sector: "ai-semi" },
  synopsys: { market: "us", sector: "ai-semi" },
  amphenol: { market: "us", sector: "ai-semi" },
  hynix: { market: "kr", sector: "ai-semi" },
  advantest: { market: "jp", sector: "ai-semi" },
  shinetsu: { market: "jp", sector: "ai-semi" },
  innolight: { market: "cn", sector: "ai-semi" },
  naura: { market: "cn", sector: "ai-semi" },
  boe: { market: "cn", sector: "ai-semi" },
  semiconductor: { market: "cn", sector: "ai-semi" },

  // Tech, Internet & Software
  apple: { market: "us", sector: "internet-sw" },
  microsoft: { market: "us", sector: "internet-sw" },
  amazon: { market: "us", sector: "internet-sw" },
  google: { market: "us", sector: "internet-sw" },
  meta: { market: "us", sector: "internet-sw" },
  anthropic: { market: "us", sector: "internet-sw" },
  crowdstrike: { market: "us", sector: "internet-sw" },
  booking: { market: "us", sector: "internet-sw" },
  csu: { market: "global", sector: "internet-sw" },
  tencent: { market: "hk", sector: "internet-sw" },
  alibaba: { market: "hk", sector: "internet-sw" },
  meituan: { market: "hk", sector: "internet-sw" },
  trip: { market: "hk", sector: "internet-sw" },

  // Financials & Exchanges
  jpm: { market: "us", sector: "finance" },
  visa: { market: "us", sector: "finance" },
  spgi: { market: "us", sector: "finance" },
  berkshire: { market: "us", sector: "finance" },
  hkex: { market: "hk", sector: "finance" },
  cmb: { market: "cn", sector: "finance" },
  shosha: { market: "jp", sector: "finance" },
  "us-h2": { market: "us", sector: "finance" },
  roadmap2027: { market: "global", sector: "finance" },
  h1: { market: "global", sector: "finance" },
  roadmap: { market: "cn", sector: "finance" },

  // Healthcare & MedTech
  lilly: { market: "us", sector: "health" },
  isrg: { market: "us", sector: "health" },
  sambio: { market: "kr", sector: "health" },
  mindray: { market: "cn", sector: "health" },
  wuxi: { market: "cn", sector: "health" },
  pharma: { market: "global", sector: "health" },

  // Consumer & Brands
  costco: { market: "us", sector: "consumer" },
  nintendo: { market: "jp", sector: "consumer" },
  nongfu: { market: "hk", sector: "consumer" },
  moutai: { market: "cn", sector: "consumer" },
  baijiu: { market: "cn", sector: "consumer" },
  midea: { market: "cn", sector: "consumer" },
  hog: { market: "cn", sector: "consumer" },

  // Industrials, Auto Chain & Automation
  vrt: { market: "us", sector: "industrial" },
  gev: { market: "us", sector: "industrial" },
  ge: { market: "us", sector: "industrial" },
  "spacex-tesla": { market: "us", sector: "industrial" },
  keyence: { market: "jp", sector: "industrial" },
  catl: { market: "cn", sector: "industrial" },
  fuyao: { market: "cn", sector: "industrial" },
  sailun: { market: "cn", sector: "industrial" },
  sany: { market: "cn", sector: "industrial" },
  luxshare: { market: "cn", sector: "industrial" },
  hikvision: { market: "cn", sector: "industrial" },
  robots: { market: "global", sector: "industrial" },
  solar: { market: "global", sector: "industrial" },

  // Energy, Utilities, Chemicals & Mining
  linde: { market: "us", sector: "energy-materials" },
  cnooc: { market: "hk", sector: "energy-materials" },
  zijin: { market: "cn", sector: "energy-materials" },
  yangtze: { market: "cn", sector: "energy-materials" },
  shenhua: { market: "cn", sector: "energy-materials" },
  wanhua: { market: "cn", sector: "energy-materials" },
  yangnong: { market: "cn", sector: "energy-materials" },
  mining: { market: "global", sector: "energy-materials" },
};

export function taxonomyOf(bookId: string): BookTaxonomy {
  return BOOK_TAXONOMY[bookId] ?? { market: "global", sector: "industrial" };
}
