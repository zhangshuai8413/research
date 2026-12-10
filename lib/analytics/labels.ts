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
  baijiu: "A 股白酒严选与山西汾酒：红利压舱石指南",
  catl: "宁德时代：11 倍市盈率下的全球能源极核",
  wuxi: "药明康德：不可替代极核与 12/18 终极算账",
  luxshare: "立讯精密：果链之王的 AI 互联与汽车跃迁",
  amazon: "亚马逊：穿透 $2,200 亿基建迷雾与影子账本",
  amd: "超威半导体：3.2 亿股权证迷雾与 AI 算力第二极核",
  cnooc: "中国海油：6.6 倍常态市盈率下的深海印钞机",
  nvda: "英伟达：穿透 10-Q 内控风暴与 $636B 表外风险网",
  tsmc: "台积电：66% 毛利率的“硅基算力央行”为何只卖 14.6x？",
  tencent: "腾讯控股：穿透 ¥1,662 亿 AI 资本开支休克与 8.5x 错杀",
  zijin: "紫金矿业：穿透 21.75% 少数股东分流与分拆折价",
};

export function resolveBookTitle(bookId: string): string {
  return RESEARCH_BOOK_TITLES[bookId] ?? bookId;
}
