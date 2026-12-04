/**
 * Decoupled display labels for analytics / monitor views.
 * Kept independent from content-site modules (`lib/content.ts`, `lib/books/*`)
 * so the monitor/admin domain can be extracted into a standalone repository.
 */
export const RESEARCH_BOOK_TITLES: Record<string, string> = {
  mining: "全球矿业：铜为王、铁为盾",
  solar: "光伏",
  robots: "机器人：特斯拉与宇树",
  meituan: "美团",
  anthropic: "Anthropic（Claude）深度调研",
  "spacex-tesla": "SpaceX × 特斯拉 3.4 万亿合并调研",
  google: "谷歌（Alphabet）全栈 AI 与垄断家底调研",
  berkshire: "伯克希尔哈撒韦与巴菲特哲学：万亿永动机独立远航",
  h1: "2026 年上半年复盘",
  roadmap: "8–12 月配置路线",
  hog: "牧原股份：深渊出清与 A/H 折价",
  intel: "Intel（英特尔）：国家资本托底下的 IDM 2.0 反转",
  midea: "美的集团：千亿现金牛的全球化底色",
  moutai: "贵州茅台：渠道收权与类债复利",
  pharma: "全球医药：支付天花板、出海算术与 10x 基因",
  semiconductor: "中国半导体：国产替代与国产算力",
};

export function resolveBookTitle(bookId: string): string {
  return RESEARCH_BOOK_TITLES[bookId] ?? bookId;
}
