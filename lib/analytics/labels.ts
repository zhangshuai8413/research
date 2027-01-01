/**
 * Decoupled display labels for analytics / monitor views.
 * Kept independent from content-site modules (`lib/content.ts`, `lib/books/*`)
 * so the monitor/admin domain can be extracted into a standalone repository.
 */
export const RESEARCH_BOOK_TITLES: Record<string, string> = {
  mining: "全球矿业：铜为王、铁为盾",
  solar: "光伏",
  robots: "机器人：特斯拉与宇树",
  meituan: "美团（03690.HK）：9.9x 核心 EV、五大财报陷阱与 HK$99.1 反转标尺",
  anthropic: "Anthropic（Claude）深度调研",
  "spacex-tesla": "SpaceX × 特斯拉 3.4 万亿合并调研",
  google: "谷歌（Alphabet）全栈 AI 与垄断家底调研",
  berkshire: "伯克希尔哈撒韦与巴菲特哲学：万亿永动机独立远航",
  h1: "2026 年上半年复盘",
  roadmap: "8–12 月配置路线",
  hog: "牧原股份：深渊出清与 A/H 折价",
  intel: "Intel（英特尔）：国家资本托底下的 IDM 2.0 反转",
  midea: "美的集团：千亿现金牛的全球化底色",
  moutai: "贵州茅台：只拿 22 亿、分红四千亿，什么才是真价值？",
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
  vrt: "Vertiv（VRT）：$4.12B 预收锁单、800 VDC 物理卡位与 -51% 黄金坑",
  micron: "美光与存储三寡头：穿越 $550 亿资本悬崖与 HBM4 终极分账",
  broadcom: "博通（AVGO）：穿透 $1,250 亿 AI 算力狂潮与 TPU 客户自研博弈",
  jpm: "摩根大通（JPM）：穿透 5.0% 长端利率反转与银行业护城河边界",
  lilly: "礼来（LLY）：$16.08B 单季双靶皇冠、三轨利润表与 $1,395 真实锚",
  apple: "苹果（AAPL）：$4.94 万亿生态堡垒、六大红队暗礁与 $270–$295 击球纪律",
  alibaba: "阿里巴巴（BABA / 9988）：AI 云 +53% 裂变、-¥79.1B 现金流与 $132 去重价值",
  shosha: "日本五大商社：¥63.5 万亿巴菲特压舱石、161 日元顺风与丸红 Alpha",
  roadmap2027: "2027 Q1 跨市场配置路线图：5.01% 美债下的 24 股天梯与五桶策略",
  "us-h2": "美股 2026 H2 复盘与 AI 见底路线图：SOX -37% 后的五层出清信号",
  hynix: "SK 海力士（000660.KS）：80% 营利率与 100 万亿回报，为何股价还腰斩？",
  yangtze: "长江电力（600900.SH）：国债跌破 1.5% 时代，永续水电印钞机还贵不贵？",
  fuyao: "福耀玻璃（600660.SH / 3606.HK）：38.56% 毛利新高却利润跌 15%，买 H 弃 A 的制造冠军",
  innolight: "中际旭创（300308.SZ / 03308.HK）：高位跌 68% 后仅 13.8 倍，1.6T 硅光霸主真金白银排雷",
  cmb: "招商银行（600036.SH / 3968.HK）：0.93% 存款护城河与 4.89% 股息，穿透信用卡暗雷",
  mindray: "迈瑞医疗（300760.SZ）：国际占比破 53% + 国内转正，剔除 9 亿汇兑看穿真拐点",
  naura: "北方华创（002371.SZ）：65 倍表观藏 118 倍真实估值，穿透 29% 研发资本化与 Q3 失速",
  nongfu: "农夫山泉（9633.HK）：东方树叶撑起半壁江山，28 倍对齐可口可乐还便宜吗？",
  shenhua: "中国神华（601088.SH / 1088.HK）：千亿重组转为净债与 40.6% 溢价，坚决买 H 弃 A",
  trip: "携程集团（9961.HK / TCOM）：反垄断大跌 46% 砸出 9 倍真主业，暴力缩股+出海 50% 强买窗口",
  keyence: "基恩士（6861.T）：85.7% 毛利与零工厂直销神话，3.2 万亿囤现悖论下的买点",
};

export function resolveBookTitle(bookId: string): string {
  return RESEARCH_BOOK_TITLES[bookId] ?? bookId;
}
