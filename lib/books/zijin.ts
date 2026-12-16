import type { Book } from "../types";

export const zijinBook: Book = {
  id: "zijin",
  shelf: "company",
  updated: "2026-12-10",
  frame: {
    zh: {
      title: "看懂紫金矿业（601899.SH / 02899.HK），先抓这 3 个大白话问题",
      points: [
        "1. 业绩创历史新高，为什么股价跌去近一半？2026 年前三季度归母净利大涨 +51.93% 到 575.26 亿元（9 个月就超过去年全年），主业自由现金流冲到 +608.50 亿元；但 A 股还是从高点 ¥44.94 跌了 -44.8% 到 ¥24.80（H 股 HK$25.36），主要是下半年金价回调、美联储加息，加上市场担心“利润被少数股东分走太多”。",
        "2. 少数股东分走 22% 利润，到底算不算亏？把海外金矿分拆成紫金黄金国际（02259.HK）上市让出 15% 股权、控股藏格矿业等，让少数股东分走的利润翻倍到 159.85 亿元（占 21.75% / Q3 22.54%）。但别忘了：光紫金手里那 85% 的 02259.HK 股权就值 2,257 亿元（占紫金 H 股总市值的 39.1%）。就算全额扣掉 89.39 亿矿山复垦负债、永续债，再按 274.0 亿全稀释股本算，合理价仍值 HK$33.68 / ¥28.84。",
        "3. 同样的股票，买 A 股还是买 H 股？同股同权、分红一样，A 股（¥24.80）比 H 股（HK$25.36，折合 ¥21.72）贵了 +14.18%。买 H 股在 2027 年保守金属价下，悲观最多跌 -7.4%（加上约 5% 税前股息近乎保本），基准能涨 +32.8%，赔率高达 4.4 比 1，明显“买 H 弃 A”更划算。",
      ],
    },
    en: {
      title: "Read Zijin Mining (601899.SH / 02899.HK) through three questions",
      points: [
        "9M 2026 attributable profit jumped +51.93% to ¥57.53B (beating full-year FY25 in 9 months) and organic FCF surged to +¥60.85B—why did shares tumble -44.8% from ¥44.94 to A ¥24.80 / H HK$25.36?",
        "Minority interest spiked +103.96% to ¥15.99B (21.75% of profit; Q3 22.54%), yet Zijin's 85% stake in 02259.HK alone equals ¥225.7B (39.1% of H-cap)—what is fair value after deducting ¥8.94B ARO + perpetuals on 27.40B diluted shares?",
        "With A-shares (¥24.80) at a +14.18% premium over identical H-shares (HK$25.36 / ¥21.72), why does 'Buy H / Avoid A' offer a 4.4:1 payoff (Bear -7.4% vs Base +32.8%) plus ~5% pre-tax yield?",
      ],
    },
  },
  zh: {
    title: "紫金矿业：大跌 45% 后的铜金印钞机，看懂少数股东分流与“买 H 弃 A”",
    stance: "跌去 45% 后“买 H 弃 A”性价比极高：就算全额扣掉矿山复垦负债与 22% 少数股东分流，2027 年保守铜金价下 H 股仍有 +32.8% 上涨空间和 4.4:1 盈亏比",
    blurb:
      "基于 2025 年报与 2026 三季报，用大白话把紫金拆成六笔明账：① 桑基图拆穿“冶炼贸易占一半营收”的障眼法，看清 75% 利润来自矿山；② 追踪经营现金流冲破 843 亿、自由现金流转正 +608.5 亿的拐点；③ 横评全球七大矿企为什么紫金只要欧美 1/3 估值；④ 算清 21.75% 少数股东分流；⑤ 测算铜金暴跌底线；⑥ 给出“买 H 弃 A”三档目标价。",
  },
  en: {
    title: "Zijin Mining: Copper-Gold Cash Machine Past NCI & Spin-Off Fog",
    stance: "After a 45% pullback, Buy H / Avoid A: even after 22% NCI leakage & full ARO deduction, conservative 2027E yields +32.8% upside and 4.4:1 asymmetry",
    blurb:
      "Built from FY25 annual and Q3 2026 reports: zero-diff profit Sankey, ¥84.3B OCF & +¥60.9B organic FCF inflection combo, 7-peer ROE/P/E scatter, 3-layer leakage bridge, A/H & 02259.HK arbitrage compare, Cu×Au sensitivity heat sheet, geo-flywheel Mermaid, and deduplicated SOTP scenarios.",
  },
  chapters: [
    // 1. One-Page Verdict (thesis)
    {
      id: "verdict",
      released: true,
      layout: "thesis",
      source: "紫金矿业 2026 三季报、2025 年报、02259.HK 市值及上交所/港交所 2026-12-09 收盘数据（全稀释 274.0 亿股）",
      zh: {
        title: "一页结论：看清 21.75% 少数股东分流与分拆折价，买 H 股坐拥 4.4:1 赔率",
        stance: "这不是盈利见顶崩盘，而是把 2027 年铜金价压回保守常态、扣完复垦负债与控股折价后，H 股仍有 +32.8% 空间和近 5% 股息的全球矿业巨头",
        summary:
          "看懂紫金最简单的办法，是把它当成“高毛利铜金锂矿山 + 独立上市的海外金矿平台（紫金黄金国际 02259.HK）”：截至 2026 年 12 月 9 日，H 股收盘 HK$25.36（折合 ¥21.72，总市值 ¥5,775.8 亿 / 861.0 亿美元），2026 年预期市盈率仅 7.31 倍；哪怕把 2027 年铜价压回 $10,500、金价压回 $3,500（保守归母净利 ¥820 亿），市盈率也只有 7.04 倍，按 ≥35% 分红承诺对应 4.97% 税前股息率。",
        points: [
          {
            judge: "核心判断一：业绩创新高却大跌 -44.8%，但必须正视 22% 少数股东分流",
            contrast: {
              left: "¥575.26 亿 (+51.9%)",
              leftLabel: "2026 前三季度归母净利（9 个月超 2025 全年）",
              right: "¥159.85 亿 (+104.0%)",
              rightLabel: "同期少数股东分走的利润（占 21.75% / Q3 22.54%）",
            },
            anchor:
              "把海外金矿分拆成紫金黄金国际（02259.HK）上市让出 15% 股权、25% 控股并表藏格矿业，加上巨龙/博尔合资矿，让少数股东分走的利润占比从 17.15% 跳升到 21.75%（Q3 达 22.54%）；叠加下半年金价回落到 $3,760/盎司、美联储 12 月加息 0.25 个百分点，以及非洲卡莫阿铜矿地震排水，A 股从 ¥44.94 峰值跌去 -44.8%。",
            so: "简单拿矿山总产量算业绩会高估归母利润，但市场把正常换挡当成盈利崩盘来砸，明显跌过头了。",
          },
          {
            judge: "核心判断二：光手里 85% 的 02259.HK 就占 H 股市值 39.1%，铜锂主业只按不到 6 倍贱卖",
            contrast: {
              left: "¥2,257 亿 (占 39.1%)",
              leftLabel: "紫金持有的 02259.HK 85% 股权市值",
              right: "¥3,518 亿 (<6 倍市盈率)",
              rightLabel: "市场给剩下 115→160 万吨铜 + 锂 + 国内金的标价",
            },
            anchor:
              "紫金 2026 前三季度正式跨过“疯狂花钱建矿”的拐点：经营现金流飙升 +61.7% 到 ¥842.76 亿，建矿资本开支却稳在 ¥234.26 亿几乎没涨，主业自由现金流爆发到 +¥608.50 亿，净有息负债骤降 ¥193.40 亿，资产负债率历史性跌破 50%（49.90%）。",
            so: "就算给 02259.HK 打八五折（-15% 控股折价）、全额扣掉 ¥89.39 亿矿山复垦预计负债 (ARO) 和 ¥16.06 亿永续债，再按 274.0 亿全稀释股本算，合理价依然高达 HK$33.68 / ¥28.84。",
          },
          {
            judge: "核心判断三：同股同权 A 股贵了 +14.18%，买 H 股享受 4.4:1 盈亏比",
            contrast: {
              left: "HK$25.36 (¥21.72)",
              leftLabel: "H 股 02899.HK（基准 +32.8% / 悲观 -7.4%）",
              right: "¥24.80 (+14.2%)",
              rightLabel: "A 股 601899.SH（基准 +16.3% / 悲观 -18.9%）",
            },
            anchor:
              "盈利权和分红权完全一样，但 H 股基准上涨空间（+32.8%）正好是 A 股（+16.3%）的两倍，而悲观下跌只有 -7.4%（加上一年分红几乎保本）；而且 2026 年 11 月 H 股每手从 2,000 股拆细成 500 股，普通人买起来门槛更低、流动性更好。",
            so: "有港股通或海外账户的资金，优先买 H 股（02899.HK）；只有当 A 股溢价缩回 5% 以内，再考虑均衡买 A 股。",
          },
        ],
        footnotes: [
          {
            id: "1",
            text: "估值与汇率基准（2026-12-09）：A 股 ¥24.80 / H 股 HK$25.36；汇率美元兑人民币 6.7081、港元兑人民币 0.8565；基础股本 265.91 亿股，加上 2024 年 20 亿美元可转债潜在转股（+8.1 亿股）后全稀释 274.0 亿股；H 股口径总市值 HK$6,743.5 亿（¥5,775.8 亿 / 861.0 亿美元），A+H 加权总市值 ¥6,410.1 亿（955.6 亿美元）。",
          },
          {
            id: "2",
            text: "组合定位：全球铜金双核低成本复利龙头 + 锂矿期权，在大跌 45% 后具备极佳的赔率。",
          },
        ],
      },
      en: {
        title: "One-Page Verdict: Past 21.75% NCI Leakage & Spin-Off Fog—4.4:1 H-Share Payoff",
        stance: "Not an earnings cliff—even normalizing 2027E prices and deducting full ARO + holdco discount leaves H-shares worth HK$33.68 (+32.8%) with ~5% yield",
        summary:
          "View Zijin as a high-margin mining cash machine paired with a listed overseas gold platform: at HK$25.36 (¥21.72; Dec 9 close; ¥577.6B / $86.1B H-cap), H-shares trade at 7.31x 2026E and 7.04x conservative 2027E P/E ($10,500 Cu / $3,500 Au, ¥82.0B NI) with a 4.97% pre-tax yield at the ≥35% payout floor.",
        points: [
          {
            judge: "Variant #1: Record earnings met a -44.8% drawdown—yet 22% NCI leakage is real",
            contrast: {
              left: "¥57.53B (+51.9%)",
              leftLabel: "9M 2026 attributable NI (> full-year FY25)",
              right: "¥15.99B (+104.0%)",
              rightLabel: "9M minority interest (21.75% share; Q3 22.54%)",
            },
            anchor:
              "Spinning off 15% of Zijin Gold Intl (02259.HK), consolidating 25%-owned Zangge Mining, and JV splits at Julong/Bor lifted NCI from 17.15% to 21.75% (22.54% in Q3). Combined with gold cooling to $3,760/oz, a hawkish Dec Fed hike (+25bps), and Kamoa dewatering, A-shares fell -44.8% from ¥44.94.",
            so: "Sell-side models linearly extrapolating gross output overestimate attributable profit, yet equities over-punished a normal deceleration as a collapse.",
          },
          {
            judge: "Variant #2: 02259.HK's 85% stake is 39.1% of H-cap—core Cu & Li priced <6x",
            contrast: {
              left: "¥225.7B (39.1%)",
              leftLabel: "Zijin's 85% stake in 02259.HK vs ¥577.6B H-cap",
              right: "¥351.8B (<6x 27E)",
              rightLabel: "Implied stub for 1.15→1.60Mt Cu + Li + Dom. Au",
            },
            anchor:
              "Zijin crossed its heavy-CapEx inflection in 9M 2026: OCF jumped +61.7% to ¥84.28B while CapEx stayed flat at ¥23.43B, unleashing +¥60.85B organic FCF, cutting net debt by ¥19.34B, and pushing debt-to-assets below 50% (49.90%).",
            so: "Even applying a -15% holdco discount to 02259.HK and deducting 100% of ¥8.94B mine ARO + ¥1.61B perpetuals on 27.40B diluted shares yields HK$33.68 / ¥28.84.",
          },
          {
            judge: "Execution rule: A-shares carry a +14.18% premium—Buy H for 4.4:1 asymmetry",
            contrast: {
              left: "HK$25.36 (¥21.72)",
              leftLabel: "H-share 02899.HK (Base +32.8% / Bear -7.4%)",
              right: "¥24.80 (+14.2%)",
              rightLabel: "A-share 601899.SH (Base +16.3% / Bear -18.9%)",
            },
            anchor:
              "With identical voting and dividend rights, H-shares offer double A-shares' Base upside (+32.8% vs +16.3%) and less than half the Bear downside (-7.4% vs -18.9%, near breakeven with dividends). November's lot split (2,000 → 500 shares) further boosts HK liquidity.",
            so: "Investors with Stock Connect or offshore access should strongly favor H-shares (02899.HK) until the A/H spread compresses inside 5%.",
          },
        ],
        footnotes: [
          {
            id: "1",
            text: "Dec 9, 2026 close: A ¥24.80 / H HK$25.36; FX USD/CNY 6.7081, HKD/CNY 0.8565; 26.591B basic + 0.81B ITM 2024 $2B CB = 27.40B diluted shares; H-cap HK$674.4B (¥577.6B / $86.1B), blended A+H cap ¥641.0B ($95.6B).",
          },
          {
            id: "2",
            text: "Portfolio role: Class B+ global low-cost Cu-Au compounder + lithium call option, offering Class-C post-drawdown asymmetry.",
          },
        ],
      },
    },

    // 2. FY25 Segment Profit Zero-Diff Flow (sankey)
    {
      id: "segments-sankey",
      released: true,
      layout: "sankey",
      source: "紫金矿业《2025 年年度报告》分部附注（精确抵销内部销售 ¥2,349.70 亿）及《2026 年第三季度报告》合并利润表",
      zh: {
        title: "拆穿“冶炼贸易占一半营收”的障眼法：74.6% 的利润其实全靠挖矿",
        stance: "冶炼和贸易占对外营收 55.9% 只是赚辛苦加工费——真正印钞的是上游矿山，只占 31.5% 营收却扛起 74.6% 核心利润，2026 前三季度矿山毛利率更是飙到 68.38%",
        summary:
          "看懂紫金财报第一招，是把“高毛利挖矿”和“低毛利冶炼、贸易走量”彻底分开：2025 年公司内部互卖抵销了 ¥2,349.70 亿，穿透之后，上游矿产品独揽 ¥614.22 亿营业利润（占 74.60%）；再扣掉 20.97% 企业所得税和 ¥120.45 亿少数股东分流，最终落袋 ¥517.77 亿归母净利润。",
        sankey: {
          caption: "2025 全年紫金矿业分部营业利润 → 利润总额 → 所得税、少数股东与归母净利润流向图（单位：亿元）",
          nodes: [
            { id: "mine", label: "矿产品分部（核心印钞机）", value: 614.22, display: "¥614.22 亿", sublabel: "占利润 74.60% · 仅占对外营收 31.5% · 毛利率 61.6%", column: 0, tone: "profit" },
            { id: "smelt", label: "冶炼加工分部（配套协同）", value: 197.84, display: "¥197.84 亿", sublabel: "占利润 24.03% · 对外营收 ¥1,658.6 亿（含自产矿加工）", column: 0, tone: "core" },
            { id: "oth", label: "贸易与龙净等其他业务", value: 11.26, display: "¥11.26 亿", sublabel: "占利润 1.37% · 贸易 ¥3.71 亿（利润率仅 1.27%）+ 其他 ¥7.55 亿", column: 0, tone: "neutral" },
            { id: "seg", label: "分部营业利润合计", value: 823.32, display: "¥823.32 亿", sublabel: "合并营收 ¥3,490.79 亿 · 抵销内部互卖 ¥2,349.70 亿", column: 1, tone: "core" },
            { id: "ebt", label: "合并利润总额", value: 807.53, display: "¥807.53 亿", sublabel: "同比 +68% · 精确值 ¥807.53 亿", column: 2, tone: "profit" },
            { id: "unalloc", label: "总部未分配与营业外", value: 15.79, display: "¥15.79 亿", sublabel: "占分部利润 1.92%", column: 2, tone: "cost" },
            { id: "tax", label: "企业所得税", value: 169.31, display: "¥169.30 亿*", sublabel: "实际税率 20.97%（含 0.01 尾差）", column: 3, tone: "cost" },
            { id: "nci", label: "少数股东分走利润", value: 120.45, display: "¥120.45 亿", sublabel: "占合并净利 18.87%（2026 前三季升至 21.75%）", column: 3, tone: "cost" },
            { id: "ni", label: "归属母公司净利润", value: 517.77, display: "¥517.77 亿", sublabel: "同比 +61.55% · 扣非 ¥507.24 亿（占 98.0%）", column: 3, tone: "profit" },
          ],
          links: [
            { from: "mine", to: "seg", value: 614.22, tone: "profit" },
            { from: "smelt", to: "seg", value: 197.84, tone: "core" },
            { from: "oth", to: "seg", value: 11.26, tone: "neutral" },
            { from: "seg", to: "ebt", value: 807.53, tone: "profit" },
            { from: "seg", to: "unalloc", value: 15.79, tone: "cost" },
            { from: "ebt", to: "tax", value: 169.31, tone: "cost" },
            { from: "ebt", to: "nci", value: 120.45, tone: "cost" },
            { from: "ebt", to: "ni", value: 517.77, tone: "profit" },
          ],
          callout: {
            title: "2026 年主动甩掉“白干活”业务：矿山综合毛利率飙升至 68.38%",
            body: "2026 年铜冶炼外部加工费（TC/RC）跌到接近 0 美元，紫金果断缩减不赚钱的外部冶炼和贸易走量，营业成本同比大降 -8.55%，推动全公司综合毛利率暴涨 +13.51 个百分点至 38.44%，其中矿山毛利率高达 68.38%（Q3 铜精矿 70.29%、金精矿 72.14%）。",
            tone: "tip",
          },
        },
        appendix: {
          title: "展开核对：2026 前三季度合并利润表合并明细 & 2025 营收结构（亿元）",
          intro: "2026 年前三季度合并利润表与三个季度加总均按原报完全对齐合并报表：",
          items: [
            { label: "2026 前三季营收与毛利", value: "营收 2,834.53 (+11.5%) / 成本 1,745.06", note: "上半年 1,941.78 + Q3 892.74 = 2,834.53（差额 0.00）；毛利 ¥1,089.47 亿，综合毛利率 38.44%" },
            { label: "2026 前三季营业利润", value: "2,834.53 − 1,952.17 + 59.86 = 942.22", note: "总成本含税金 90.88 + 销售管理研发三费 107.11（仅占 3.78%）+ 财务费 9.12；净其他含投资收益 +32.79（合资矿 +36.90）" },
            { label: "2026 前三季归母轧平", value: "936.08 − 税 200.97 − 少数 159.85 = 575.26", note: "Q1 200.80 + Q2 190.90 + Q3 183.56 = 575.26（+51.93%）；扣非归母 ¥558.42 亿（+63.63%，占 97.07%）" },
            { label: "2025 对外营收与抵销", value: "矿产 1,099.8 / 冶炼 1,658.6 / 贸易 292.1 / 其他 440.3", note: "合并营收 ¥3,490.79 亿（抵销内部互卖 ¥2,349.70 亿）；铁精矿仅 233 万吨，几乎不受房地产拖累" },
          ],
        },
      },
      en: {
        title: "Debunking the 56% Smelting/Trade Mix: FY25 ¥82.3B Zero-Diff Profit Flow",
        stance: "Smelting & trading make up 55.9% of sales via pass-through volume—upstream mining drives 74.6% of profit on 31.5% of sales (9M26 mine GM 68.38%)",
        summary:
          "Rule #1 in reading Zijin is stripping low-margin smelting and commodity trading from high-margin mining: after eliminating ¥234.97B of inter-segment sales in FY25, upstream mining generated ¥61.42B (74.60%) of segment EBIT, flowing cleanly through 20.97% tax and ¥12.05B minority leakage to ¥51.78B attributable profit.",
        sankey: {
          caption: "FY2025 Zijin Segment Operating Profit → Pretax Profit → Tax, NCI & Attributable Net Profit Flow (RMB 100M)",
          nodes: [
            { id: "mine", label: "Mining Segment (Core)", value: 614.22, display: "¥61.42B", sublabel: "74.60% · Just 31.5% of ext. sales · 61.6% GM", column: 0, tone: "profit" },
            { id: "smelt", label: "Smelting Segment", value: 197.84, display: "¥19.78B", sublabel: "24.03% · ¥165.9B ext. sales (captive upgrade)", column: 0, tone: "core" },
            { id: "oth", label: "Trading & Longking/Other", value: 11.26, display: "¥1.13B", sublabel: "1.37% · Trading ¥0.37B (1.27% OPM) + Other ¥0.76B", column: 0, tone: "neutral" },
            { id: "seg", label: "Total Segment EBIT", value: 823.32, display: "¥82.33B", sublabel: "Consol. Rev ¥349.08B · Inter-seg elim ¥234.97B", column: 1, tone: "core" },
            { id: "ebt", label: "Consolidated EBT", value: 807.53, display: "¥80.75B", sublabel: "+68% YoY · Exact ¥80,753M", column: 2, tone: "profit" },
            { id: "unalloc", label: "Unallocated & Non-Op", value: 15.79, display: "¥1.58B", sublabel: "1.92% of segment EBIT", column: 2, tone: "cost" },
            { id: "tax", label: "Income Tax", value: 169.31, display: "¥16.93B*", sublabel: "20.97% effective rate (0.01 rounding)", column: 3, tone: "cost" },
            { id: "nci", label: "Minority Interest (NCI)", value: 120.45, display: "¥12.05B", sublabel: "18.87% of NI (rose to 21.75% in 9M26)", column: 3, tone: "cost" },
            { id: "ni", label: "Attributable Net Profit", value: 517.77, display: "¥51.78B", sublabel: "+61.55% YoY · Recurring ¥50.72B (98.0%)", column: 3, tone: "profit" },
          ],
          links: [
            { from: "mine", to: "seg", value: 614.22, tone: "profit" },
            { from: "smelt", to: "seg", value: 197.84, tone: "core" },
            { from: "oth", to: "seg", value: 11.26, tone: "neutral" },
            { from: "seg", to: "ebt", value: 807.53, tone: "profit" },
            { from: "seg", to: "unalloc", value: 15.79, tone: "cost" },
            { from: "ebt", to: "tax", value: 169.31, tone: "cost" },
            { from: "ebt", to: "nci", value: 120.45, tone: "cost" },
            { from: "ebt", to: "ni", value: 517.77, tone: "profit" },
          ],
          callout: {
            title: "Trimming Low-Margin Fat in 2026: Mine Gross Margin Hits 68.38%",
            body: "With copper smelter TC/RCs falling to $0/t in 2026, Zijin deliberately pared external smelting and pass-through trading. COGS fell -8.55% YoY, lifting blended GM +13.51pct to 38.44% and mine GM to 68.38% (Q3 Cu concentrate 70.29%, Au concentrate 72.14%).",
            tone: "tip",
          },
        },
        appendix: {
          title: "Reconciliation: 9M 2026 Zero-Diff Consolidated P&L & FY25 Revenue Mix",
          intro: "Both 9M 2026 consolidated statements and Q1–Q3 quarterly sums reconcile with 0.00 residual:",
          items: [
            { label: "9M 2026 Sales & GM", value: "Rev ¥283.45B (+11.5%) / COGS ¥174.51B", note: "H1 ¥194.18B + Q3 ¥89.27B = ¥283.45B (0.00 diff); gross profit ¥108.95B (38.44% GM)" },
            { label: "9M 2026 Operating Profit", value: "¥283.45B − ¥195.22B + ¥5.99B = ¥94.22B", note: "Opex includes ¥9.09B resource tax + ¥10.71B SG&A/R&D (3.78%) + ¥0.91B net finance; inv. income +¥3.28B (JV +¥3.69B)" },
            { label: "9M 2026 Attributable NI", value: "¥93.61B − Tax ¥20.10B − NCI ¥15.99B = ¥57.53B", note: "Q1 ¥20.08B + Q2 ¥19.09B + Q3 ¥18.36B = ¥57.53B (+51.93%); recurring NI ¥55.84B (+63.63%, 97.07% core)" },
            { label: "FY25 External Mix", value: "Mine ¥110.0B / Smelt ¥165.9B / Trade ¥29.2B / Oth ¥44.0B", note: "Total ¥349.08B after -¥234.97B inter-segment elimination; iron ore is just 2.33Mt (~zero drag)" },
          ],
        },
      },
    },

    // 3. Heavy-CapEx Inflection & FCF Combo (chart: combo)
    {
      id: "fcf-combo",
      released: true,
      layout: "chart",
      chart: "combo",
      source: "紫金矿业 2025 年报、2026 Q1–Q3 季报合并现金流量表与资产负债表（净现比连续保持 1.46x）",
      zh: {
        title: "告别“烧钱建矿”的现金牛拐点：经营现金流飙至 843 亿、自由现金流破 608 亿",
        stance: "2026 年只用 9 个月就超过 2025 全年利润与现金流，建矿支出稳住不涨，把资产负债率历史性压到 50% 以下（49.90%）",
        summary:
          "以前看空紫金的人总说它“买矿上瘾、借债太多”。2026 前三季度直接甩出铁证：尽管单季归母净利受金价回调与卡莫阿排水影响微降至 ¥200.8→¥190.9→¥183.6 亿，但经营现金流 (OCF) 暴涨 +61.7% 到 ¥842.76 亿，而建矿资本开支 (CapEx) 稳在 ¥234.26 亿没怎么涨，主业自由现金流 (FCF) 猛增至 +¥608.50 亿（年化破 ¥800 亿），正式进入“净还债 + 高分红”的收获期。",
        comboChart: {
          caption: "紫金矿业 2025 前三季 → 2025 全年 → 2026 前三季 → 2026 全年推算：经营现金流（柱状，亿元）vs 归母净利润（折线，亿元）",
          categories: ["2025 前三季", "2025 全年(12个月)", "2026 前三季(仅9个月)", "2026 全年推算*"],
          barName: "经营现金流 (亿元)",
          barValues: [521.1, 754.3, 842.8, 1123.7],
          barSuffix: " 亿元",
          lineName: "归母净利润 (亿元)",
          lineValues: [378.6, 517.8, 575.3, 790.0],
          lineSuffix: " 亿元",
        },
        appendix: {
          title: "展开核对：Q1→Q3 净利微降真相、自由现金流爆发与负债率跌破 50% 体检表",
          intro: "注：*2026 全年经营现金流按前三季实际 ¥842.76 亿线性年化（¥1,123.7 亿），全年归母净利取保守基准 ¥790 亿；资产负债表合并口径核对如下：",
          items: [
            { label: "2026 Q1→Q3 单季归母净利", value: "200.80 → 190.90 → 183.56 亿", note: "合计 575.26 亿（差额 0.00）；Q3 环比微降因金价回调、卡莫阿淹井致合资投资收益腰斩至 ¥32.79 亿，以及少数股东占比升至 22.54%" },
            { label: "主业自由现金流 & 并购后余钱", value: "+608.50 亿 / +471.29 亿", note: "前三季经营现金流 842.76 − 建矿资本开支 234.26（去年同期 229.23 几乎零增长）= +608.50 亿；就算扣完所有对外并购投资 371.47 亿，手里仍净余 +471.29 亿" },
            { label: "主动还债与负债率破 50%", value: "资产负债率 49.90% / 净债降 193.4 亿", note: "账上现金增至 ¥903.92 亿（短期债务覆盖 1.43 倍），账面净有息债从 ¥986.4 亿骤降到 ¥793.0 亿，筹资现金流转负 -¥297.2 亿说明在净还债分红" },
            { label: "广义总净债（含矿山复垦）", value: "¥898.41 亿（约 0.69 倍 EBITDA）", note: "账面净债 792.96 + 矿山复垦预计负债 (ARO) 89.39 + 永续债 16.06 = 898.41 亿；靠零息美元可转债把 9 个月净财务费用压到仅 ¥9.12 亿" },
          ],
        },
      },
      en: {
        title: "Heavy-CapEx Inflection: ¥84.3B OCF & +¥60.85B Organic FCF Surge",
        stance: "9M 2026 already surpassed full-year FY25 profit and cash flow while flat CapEx drove debt-to-assets below 50% (49.90%)",
        summary:
          "Bears long labeled Zijin a serial M&A cash burner. 9M 2026 refutes that narrative: although quarterly net profit eased from ¥20.08B → ¥19.09B → ¥18.36B on lower Q3 gold and Kamoa dewatering, 9M OCF surged +61.7% to ¥84.28B against flat CapEx (¥23.43B), generating +¥60.85B organic FCF (>¥80B annualized) and flipping financing cash flow negative to repay debt and fund higher dividends.",
        comboChart: {
          caption: "Zijin Mining 9M25 → FY25 → 9M26 → 26E: Operating Cash Flow OCF (Bars, ¥100M) vs. Attributable Net Profit (Line, ¥100M)",
          categories: ["9M 2025", "FY25 Full Year", "9M 2026 (9M Only)", "2026E Run-Rate*"],
          barName: "Operating Cash Flow (OCF)",
          barValues: [521.1, 754.3, 842.8, 1123.7],
          barSuffix: " (¥100M)",
          lineName: "Attributable Net Profit",
          lineValues: [378.6, 517.8, 575.3, 790.0],
          lineSuffix: " (¥100M)",
        },
        appendix: {
          title: "Reconciliation: Q1–Q3 Profit Arc, FCF Explosion & Sub-50% Leverage Check",
          intro: "*26E OCF reflects annualized 9M actuals (¥112.4B) against buy-side conservative 26E NI (¥79.0B); Q3 BS ties with 0.00 diff:",
          items: [
            { label: "Q1→Q3 Attributable NI", value: "¥20.08B → ¥19.09B → ¥18.36B", note: "Sums to ¥57.53B (0.00 diff); Q3 dip reflects softer gold, Kamoa flood cutting inv. income to ¥3.28B, and 22.54% NCI" },
            { label: "Organic & Post-M&A FCF", value: "+¥60.85B / +¥47.13B (9M26)", note: "¥84.28B OCF − ¥23.43B CapEx (flat vs ¥22.92B in 9M25) = +¥60.85B; even post ¥37.15B total investing outflow, +¥47.13B remains" },
            { label: "Deleveraging Below 50%", value: "Debt/Assets 49.90% / Net Debt -¥19.3B", note: "Cash jumped to ¥90.39B (1.43x short debt); net debt fell from ¥98.64B to ¥79.30B as financing CF flipped to -¥29.72B" },
            { label: "Adjusted Net Debt (incl. ARO)", value: "¥89.84B (~0.69x 26E EBITDA)", note: "Net debt ¥79.30B + mine ARO ¥8.94B + perpetuals ¥1.61B = ¥89.84B; 0% USD CB crushed 9M net finance cost to just ¥0.91B" },
          ],
        },
      },
    },

    // 4. Global Copper & Gold Majors Valuation Scatter (chart: scatter)
    {
      id: "peer-scatter",
      released: true,
      layout: "chart",
      chart: "scatter",
      source: "FCX / SCCO / BHP / NEM / 洛阳钼业 2026-12 公开行情与 FY26/Q3 财报（与全库《全球矿业调研》口径严格对齐）",
      zh: {
        title: "全球七大矿企横评：33% 净资产回报 + 15% 铜增速，为什么只要欧美 1/3 价格？",
        stance: "手握 115→155 万吨铜增量且几乎没有铁矿拖累，紫金 H 股（7.3 倍市盈率 / 33% 回报率）稳居“又好又便宜”黄金区",
        summary:
          "把全球最具代表性的 7 家矿业巨头放到“市盈率（横轴）× 净资产/资本回报率（纵轴）”坐标轴上一比，反差极强：紫金建一座大矿只花欧美同行 40%–55% 的钱，跑出 33% 回报率与每年 +15% 铜产量增速，H 股标价（7.3 倍）却只有美国自由港（21.0 倍）和南方铜业（19.5 倍）的三分之一左右。",
        scatterChart: {
          caption: "2026 年 12 月全球七大矿企估值对比：预期市盈率 (P/E，倍) vs 净资产/资本回报率 (ROE/ROCE，%)",
          xLabel: "预期市盈率 (2026E / TTM P/E，倍)",
          xSuffix: "x",
          yLabel: "净资产 / 资本回报率 (ROE/ROCE，%)",
          ySuffix: "%",
          xMid: 12,
          yMid: 25,
          quadrants: ["赚钱强但很贵（北美溢价区）", "赚钱强又便宜（核心黄金区）", "便宜但赚钱弱（周期警示区）", "赚钱弱还偏贵（透支区）"],
          points: [
            { label: "紫金 H 股", x: 7.3, y: 33.0, size: 62, highlight: true, note: "H 股市值 861 亿美元 · 2027 预期 7.0 倍 · 铜年均增速 +15% · 金铜锂零铁矿 · 性价比之王" },
            { label: "紫金 A 股", x: 8.3, y: 33.0, size: 70, note: "A 股市值 983 亿美元 · 2027 预期 8.0 倍 · 比 H 股贵 +14.2%" },
            { label: "洛阳钼业", x: 8.5, y: 26.5, size: 36, note: "市值约 400 亿美元 · 铜+钴+钼 · 铜年均增速 +8%–10% · 高度集中刚果金" },
            { label: "必和必拓 (BHP)", x: 11.7, y: 26.1, size: 100, note: "市值约 1,550 亿美元 · 铜 54% + 铁矿 43% 拖累 · 2027 财年铜品位下滑" },
            { label: "纽蒙特 (NEM)", x: 12.3, y: 15.0, size: 78, note: "市值约 1,135 亿美元 · 全球第一纯金矿商（180–190 吨）· 把加纳阿基姆矿卖给了紫金" },
            { label: "南方铜业 (SCCO)", x: 19.5, y: 37.5, size: 86, note: "市值约 1,275 亿美元 · 秘鲁/墨西哥纯铜龙头 · 铜增速仅 +3%–5% 但享 19.5 倍" },
            { label: "自由港 (FCX)", x: 21.0, y: 16.5, size: 56, note: "市值约 770 亿美元 · 铜 185 万吨 + 金 55 吨 · 铜增速 +2%–4% · 股息不到 2%" },
          ],
        },
        appendix: {
          title: "展开深挖：紫金为什么能赚到全球矿企最高回报，股价却打三五折？",
          intro: "看清底层硬本事，也认清市场给它打折的三大硬约束：",
          items: [
            { label: "1. 建矿又快又省钱", value: "建矿仅 3–5 年 / 花钱只有欧美 40%–55%", note: "欧美建一座百万吨大铜矿要熬 10–15 年、每吨产能花 2.5–3.5 万美元；紫金靠自家设计院在 5,000 米西藏高原不到两年就建成巨龙二期" },
            { label: "2. 避开铁矿石拖累", value: "铁精矿仅 233 万吨 vs 必和必拓 2.65 亿吨", note: "完全避开盖房见顶和非洲西芒杜大铁矿放量的压价，是全球最纯粹的“AI 电气化铜 + 央行黄金 + 底部锂”三合一标的" },
            { label: "3. 逆周期抄底纪律", value: "藏格 19 个月浮盈 +75% / 放弃 Allied 溢价收购", note: "专挑行业低谷接盘欧美大厂甩卖的好矿（如 10 亿美元买纽蒙特阿基姆金矿）；2026 年 7 月果断放弃高价全购 Allied Gold" },
            { label: "4. 估值打 65% 折的三大原因", value: "海外国别风险 + 22% 少数分流 + 外资低配", note: "便宜不是因为不赚钱，而是刚果金/南美/西非的政治风险、少数股东分流、过去发可转债的记忆，加上全球资金对中国资源股整体低配" },
          ],
        },
      },
      en: {
        title: "Global Copper-Gold Scatter: 33% ROE & +15% Copper CAGR at 1/3 US Multiples",
        stance: "Growing copper from 1.15→1.55Mt with near-zero iron ore drag, Zijin H (7.3x P/E, 33% ROE) sits deep in the high-quality value sweet spot",
        summary:
          "Mapping 2026E P/E (x-axis) against ROE/ROCE (y-axis) across global mining giants highlights a stark mispricing: building mines at 40%–55% of Western capital intensity lets Zijin deliver 33% ROE and +15% copper CAGR, yet H-shares trade at just 35% of FCX (21.0x) and SCCO (19.5x).",
        scatterChart: {
          caption: "Dec 2026 Global Mining Majors: 2026E / TTM P/E (x) vs. ROE / ROCE (%)",
          xLabel: "2026E / TTM P/E",
          xSuffix: "x",
          yLabel: "ROE / ROCE",
          ySuffix: "%",
          xMid: 12,
          yMid: 25,
          quadrants: ["High Quality / High Price (US Premium)", "High Quality / Deep Value (Sweet Spot)", "Cyclical Value Trap", "Low Quality / Expensive"],
          points: [
            { label: "Zijin H", x: 7.3, y: 33.0, size: 62, highlight: true, note: "$86.1B H-cap · 7.0x 27E · +15% Cu CAGR · Cu+Au+Li, zero iron drag" },
            { label: "Zijin A", x: 8.3, y: 33.0, size: 70, note: "$98.3B A-cap · 8.0x 27E · +14.2% premium over H-shares" },
            { label: "CMOC", x: 8.5, y: 26.5, size: 36, note: "~$40B cap · Cu+Co+Mo · +8%–10% Cu CAGR · DRC-concentrated" },
            { label: "BHP", x: 11.7, y: 26.1, size: 100, note: "~$155B cap · 54% Cu + 43% iron ore drag · FY27 Cu grade decline" },
            { label: "NEM", x: 12.3, y: 15.0, size: 78, note: "~$113.5B cap · #1 pure gold (180–190t) · sold Akyem to Zijin" },
            { label: "SCCO", x: 19.5, y: 37.5, size: 86, note: "~$127.5B cap · Peru/Mexico pure Cu · +3%–5% CAGR at 19.5x" },
            { label: "FCX", x: 21.0, y: 16.5, size: 56, note: "~$77B cap · 1.85Mt Cu + 55t Au · +2%–4% CAGR · <2% yield" },
          ],
        },
        appendix: {
          title: "Deep Dive: Why Zijin Tops Global Mining ROE Yet Trades at a 65% Discount",
          intro: "Structural engineering edges vs. the three hard discount constraints:",
          items: [
            { label: "1. CapEx & Build-Time Cliff", value: "3–5 Yr Build / 40%–55% CapEx Intensity", note: "Western mega-mines take 10–15 yrs at $25k–35k/t CapEx; Zijin's captive engineers built Julong Phase 2 at 5,000m altitude in <2 years" },
            { label: "2. Pure Anti-Iron-Ore Mix", value: "2.3Mt Iron Ore vs BHP's 265Mt", note: "Avoids China peak-steel and Simandou iron-ore headwinds—purest AI-copper + central-bank-gold + bottom-lithium vehicle" },
            { label: "3. Counter-Cyclical M&A", value: "Zangge +75% in 19M / Halted Allied", note: "Acquires Western carve-outs ($1B Akyem from Newmont) & trough lithium; walked away from C$5.5B Allied Gold buyout in Jul 2026" },
            { label: "4. Three Hard Discount Drivers", value: "Geo Risk + 22% NCI + China Underweight", note: "Discount stems from DRC/LatAm/West Africa exposure, 22% NCI leakage, CB memories, and global under-allocation to China resources" },
          ],
        },
      },
    },

    // 5. Three-Layer Profit Leakage Bridge (bridge)
    {
      id: "leakage-bridge",
      released: true,
      layout: "bridge",
      source: "紫金矿业《2026 年第三季度报告》合并利润表原表（精确值：营业利润 942.22 → 合并净利 735.11 → 归母 575.26 亿元）",
      zh: {
        title: "利润三层分流桥：赚了 942 亿营业利润，怎么落到股东兜里剩 575 亿？",
        stance: "从 942 亿营业利润到 575 亿归母净利，近四成被所得税和飙升至 21.75% 的少数股东分走——以后算账必须老实预留 22% 分流",
        summary:
          "2026 前三季度紫金合并净利润大涨 +60.85%（¥735.11 亿），但真正归母公司股东的净利增速是 +51.93%（¥575.26 亿），差距全出在翻倍增长（+103.96%）的少数股东损益（¥159.85 亿，Q3 单季占 22.54%）。这不是暗箱利益输送，而是分拆紫金黄金国际（让出 15% 股权换 287 亿港元现金）和用 25% 股权控股并表藏格矿业（75% 利润归别人）的必然结构。",
        bridge: {
          caption: "2026 前三季度紫金矿业合并营业利润 → 归母净利润利润流向桥（单位：亿元，942 − 6 − 201 − 160 = 575）",
          steps: [
            {
              label: "1. 前三季合并营业利润",
              value: 942,
              kind: "base",
              display: "¥942 亿",
              note: "精确 ¥942.22 亿（同比 +66.87%，营业利润率 33.24%）；已提前扣掉 ¥90.88 亿资源税/权益金与 ¥107.11 亿三项费用。",
            },
            {
              label: "2. 减：营业外收支净额",
              value: -6,
              kind: "sub",
              display: "-¥6 亿",
              note: "精确 -¥6.14 亿（公益捐赠、设备报废等），对应合并利润总额 ¥936.08 亿（+68.22%）。",
            },
            {
              label: "3. 减：企业所得税（21.47%）",
              value: -201,
              kind: "sub",
              display: "-¥201 亿",
              note: "精确 -¥200.97 亿，实际税率比 2025 年（20.97%）微升 0.50 个百分点，剩合并净利润 ¥735.11 亿（+60.85%）。",
            },
            {
              label: "4. 减：少数股东分走利润（21.75%）",
              value: -160,
              kind: "sub",
              display: "-¥160 亿",
              note: "精确 -¥159.85 亿（+103.96%！Q3 达 22.54%）：来自 02259.HK 的 15% 外部股东、藏格的 75% 外部股东以及巨龙/博尔合资方。",
            },
            {
              label: "= 前三季归母净利润",
              value: 575,
              kind: "total",
              display: "¥575 亿*",
              note: "合并口径核对：942 − 6 − 201 − 160 = 575（精确 ¥575.26 亿，+51.93%；扣非 ¥558.42 亿占 97.07%，盈利含金量极高）。",
            },
          ],
        },
        appendix: {
          title: "展开排雷：频繁买矿为什么商誉只有 6.77 亿？以及拆业务不重复算账的铁律",
          intro: "看懂矿企特有的会计记账方式，防止把同一块资产算两遍：",
          items: [
            { label: "频繁买矿为何商誉仅 ¥6.77 亿", value: "仅占总资产 0.12%", note: "矿企买矿花的钱按会计准则直接记进“采矿权/无形资产”，不记成商誉；真正要盯的减值风险在 ¥555.40 亿长期股权投资与海外矿权（前三季减值仅 ¥1.11 亿）" },
            { label: "拆业务估值去重铁律", value: "单算市值就必须剔掉对应利润", note: "单算 02259.HK 股权市值（¥2,257 亿）时，必须把它的 ¥215 亿归母利润从主业里剔掉；单算藏格/龙净（¥298 亿）必须剔掉 ¥18 亿利润；卡莫阿收益已在主业里，严禁重复加上 ¥555.4 亿长投" },
            { label: "2026 Q3 资产负债表口径核对", value: "总资产 ¥5,593.36 亿", note: "总负债 2,791.32（负债率 49.90%）+ 归母净资产 2,124.74 + 少数股东权益 677.31 = 5,593.36 亿（差额 0.00）" },
            { label: "基准拆业务估值精确加总", value: "¥7,903 亿 → HK$33.68", note: "02259 打八五折 1,919 + 核心铜金 6,215 + 锂 280 + 藏格/龙净 253 − 广义净债含复垦 898 + 实值可转债转股消债 134 = 7,903 亿" },
          ],
        },
        footnotes: [
          { id: "1", text: "瀑布图按整数亿元四舍五入展示（精确值 942.22 − 6.14 − 200.97 − 159.85 = 575.26 亿元，小数位同样严丝合缝）。" },
        ],
        deepDives: [
          {
            "tag": "少数股东分流",
            "prompt": "紫金矿业前三季度营业利润暴涨 66.87%，为什么归母净利润增速只有 51.93%？中间的钱去哪了？",
            "summary": "核心结论：核心原因是“少数股东损益分流”——2026 前三季度少数股东拿走了 ¥159.85 亿净利润（同比大增 103.96%，占比升至 21.75%，Q3 单季达 22.54%），拉开了合并利润与归母利润的增速差。",
            "points": [
              {
                "label": "结构成因一：分拆紫金黄金国际套现换股权",
                "value": "让出 15% 股权换回 HK$287 亿现金",
                "text": "金价大涨期黄金板块盈利爆发，分拆上市后外部股东分走了 15% 的黄金利润，但母公司借此拿到巨额低成本资本继续扩张。"
              },
              {
                "label": "结构成因二：并表藏格矿业放大少数股东占比",
                "value": "持股 25% 并表，75% 利润归少数股东",
                "text": "会计上并表会 100% 计入合并营收与营业利润，但归母净利润只保留 25%，导致报表看起来“少数股东分流激增”，估值必须看归母口径而非合并利润。"
              }
            ]
          }
        ],
      },
      en: {
        title: "Three-Layer Leakage Bridge: Dissecting ¥15.99B Minority Interest",
        stance: "Nearly 40% of ¥94.2B operating profit leaks to taxes and 21.75% NCI—buy-side models must lock in a permanent 22%–23% minority drag",
        summary:
          "Consolidated net profit jumped +60.85% (¥73.51B) in 9M 2026 while attributable profit grew +51.93% (¥57.53B)—entirely because minority interest doubled (+103.96%) to ¥15.99B (22.54% in Q3). Rather than governance leakage, this is the structural price of spinning off 15% of 02259.HK for HK$28.7B cash and consolidating Zangge Mining with just 25% equity.",
        bridge: {
          caption: "9M 2026 Zijin Consolidated EBIT → Attributable Net Profit Zero-Diff Bridge (¥100M integers: 942 − 6 − 201 − 160 = 575)",
          steps: [
            {
              label: "1. 9M Operating Profit",
              value: 942,
              kind: "base",
              display: "¥94.2B",
              note: "Exact ¥94.22B (+66.87% YoY, 33.24% OPM), already net of ¥9.09B price-linked royalties/resource taxes and ¥10.71B SG&A/R&D.",
            },
            {
              label: "2. Less: Net Non-Op Exp.",
              value: -6,
              kind: "sub",
              display: "-¥0.6B",
              note: "Exact -¥0.61B (donations & asset disposals), leaving ¥93.61B consolidated pretax profit (+68.22% YoY).",
            },
            {
              label: "3. Less: Income Tax (21.5%)",
              value: -201,
              kind: "sub",
              display: "-¥20.1B",
              note: "Exact -¥20.10B (effective rate +0.50pct vs FY25's 20.97%), leaving ¥73.51B consolidated net profit (+60.85%).",
            },
            {
              label: "4. Less: Minority Interest (21.8%)",
              value: -160,
              kind: "sub",
              display: "-¥16.0B",
              note: "Exact -¥15.99B (+103.96% YoY; 22.54% in Q3) from 15% NCI in 02259.HK, 75% in Zangge Mining, and Julong/Bor JVs.",
            },
            {
              label: "= 9M Attributable NI",
              value: 575,
              kind: "total",
              display: "¥57.5B*",
              note: "Exact zero-diff: 942 − 6 − 201 − 160 = 575 (exact ¥57.53B, +51.93%; recurring ¥55.84B is 97.07% of profit).",
            },
          ],
        },
        appendix: {
          title: "Accounting Audit: Why Goodwill Is Only ¥0.68B & Deduplicated SOTP Check",
          intro: "Spotting mining-specific impairment radar and preventing double-counting in SOTP:",
          items: [
            { label: "Why Goodwill Is Only ¥0.68B", value: "0.12% of Total Assets", note: "Mining M&A allocates purchase price to mining rights/intangibles, not goodwill; watch ¥55.54B LT equity investments & rights (9M impair just ¥0.11B)" },
            { label: "SOTP Zero-Overlap Rules", value: "Strip Profit When Marking Cap", note: "Valuing 02259.HK (¥225.7B) strips ¥21.5B NI; Zangge/Longking (¥29.8B) strips ¥1.8B NI; Kamoa is in core EBIT—never re-add ¥55.5B LT inv" },
            { label: "Q3 2026 Balance-Sheet Tie", value: "Total Assets ¥559.34B", note: "Liabilities ¥279.13B (49.90%) + Parent Equity ¥212.47B + NCI ¥67.73B = ¥559.34B (0.00 diff)" },
            { label: "Base SOTP Exact Build", value: "¥790.3B → HK$33.68 / sh", note: "02259 ¥191.9B + Core Cu/Au ¥621.5B + Li ¥28.0B + Zangge/Longking ¥25.3B − Adj. Net Debt/ARO ¥89.8B + ITM CB ¥13.4B = ¥790.3B" },
          ],
        },
        footnotes: [
          { id: "1", text: "Integer rounding in ¥100M matches exact decimals: 942.22 − 6.14 − 200.97 − 159.85 = 575.26 (0.00 diff)." },
        ],
      },
    },

    // 6. A vs H & Parent vs 02259.HK Arbitrage Compare (compare)
    {
      id: "ah-compare",
      released: true,
      layout: "compare",
      source: "紫金矿业 2026 Q3 前十大股东、2026-11 回购公告、2024/2026 可转债条款及 2026-12-09 A/H 与 02259.HK 收盘行情",
      zh: {
        title: "买 H 弃 A 与母子折价套利：筹码、可转债稀释与新管理层全对照",
        stance: "同股同权下 H 股（HK$25.36）坐享 4.4:1 赔率与 02259.HK 39.1% 市值托底；A 股回购用于员工激励而非直接注销",
        summary:
          "紫金 A 股只比 H 股贵 +14.18%，看着不算离谱，但算完风险收益比差别巨大：H 股盈亏比高达 4.4:1，而 A 股只有 0.9:1；再加上分拆出去的紫金黄金国际（02259.HK）市值高企，买 H 股相当于打折买走全球前四铜矿巨头，还白送 30 万吨锂矿期权。",
        compare: {
          left: {
            name: "H 股（02899.HK · HK$25.36 / ¥21.72 · 优先买入）& 母子折价",
            lines: [
              "4.4:1 极佳赔率：比 A 股便宜 -12.42%，基准合理价 HK$33.68（+32.8% 空间，近 A 股两倍），悲观只跌 -7.4%（加上约 5.0% 税前 / 3.98% 港股通税后分红几乎保本）",
              "母子公司明显倒挂：紫金持有的 85% 紫金黄金国际（02259.HK，总市值 HK$3,101 亿 / ¥2,656 亿）股权就值 ¥2,257 亿，占紫金 H 股总市值（¥5,776 亿）的 39.1%！剩下整个铜锂主业只标价 ¥3,518 亿（不到 6 倍 2027 年盈利）",
              "拆细降门槛 + 可转债算清：2026 年 11 月 H 股每手由 2,000 股拆为 500 股；2024 年 20 亿美元可转债（转股价约 HK$19.17，已达转股线）已全额算进 274.0 亿总股本；2026 年 1 月 15 亿美元零息可转债（转股价 HK$63.30）离现价还远、短期零稀释，等于白嫖 5 年免费美元贷款",
              "长线资金托底：香港中央结算托管 22.48%，进可吃铜金大行情，退可守 7.0 倍常态市盈率和高分红",
            ],
          },
          right: {
            name: "A 股（601899.SH · ¥24.80 · 溢价偏贵）& 回购/接班体检",
            lines: [
              "溢价吃掉安全边际：虽然从 ¥44.94 跌去 -44.8%，但仍比 H 股贵 +14.18%（2027 年 8.0 倍市盈率）；离合理价 ¥28.84 上行只剩 +16.3%、悲观却要跌 -18.9%（赔率仅 0.9:1），建议等溢价缩回 5% 内再买",
              "看清回购用途：2026 年 4 月完成 ¥25 亿回购后，11 月 19 日又推 ¥20–30 亿 A 股回购（上限 ¥35/股，11 天就闪电买了 ¥7.26 亿），但全部用于员工激励而非直接注销，主要作用是底部托市和对冲股权稀释",
              "大股东与机构扎堆：闽西兴杭国资持股 22.88%（稳如泰山无减持，2.08 亿股历史冻结仅占 0.78%），北向资金 6.10%、中国人寿 1.15%、阿布扎比主权基金 0.56%、社保 0.32%、高毅晓峰 0.29%",
              "创始人平稳交班：2025 年底陈景河转任终身荣誉董事长，老搭档邹来昌（董事长）+ 林泓富（总裁）接棒，落地 ≥35% 分红底线并果断叫停高价收购 Allied Gold，治理更成熟",
            ],
          },
        },
        appendix: {
          title: "展开核对：2024–2026 紫金矿业六大资本运作、可转债与回购台账",
          intro: "逐笔算清发股、发可转债、并购和分拆对老股东的真实影响：",
          items: [
            { label: "2024-06 H 股配售 + 20 亿美元可转债", value: "2.52 亿股 + 1% 利息可转债 (~HK$19.17)", note: "现价已超转股价 +32.3%，本报告强制把 +8.1 亿潜在新股算进分母（总计 274.0 亿股），同时加回转股省下的 ¥134 亿债务" },
            { label: "2025-04 控股收购藏格矿业", value: "¥137.29 亿拿 25% 控股权", note: "顺带锁死巨龙铜矿 30.78% 股权；藏格市值涨到 ¥962 亿（紫金持股值 ¥240.5 亿，19 个月浮盈 +75%）" },
            { label: "2025-09 分拆 02259.HK 港股上市", value: "募资 HK$287.3 亿 · 紫金持 85%", note: "一级市场 4–5 倍买矿，分拆到港股按 12–15 倍重估（总市值 HK$3,101 亿），代价是海外金矿多了 15% 少数股东分流" },
            { label: "2026-01 15 亿美元零息 H 股可转债", value: "溢价 102.5% 发行 · 转股价 HK$63.30", note: "高位择时神操作！H 股得大涨 +150% 才会转股，短期零稀释，还把 9 个月财务费用压低到仅 ¥9.12 亿" },
            { label: "2026-07 叫停 Allied 全资收购", value: "放弃 55 亿加元→改投 2.95 亿美元 (9.2%)", note: "新管理层拒绝在金价高位当冤大头，投资纪律明显升级" },
            { label: "2026-11 新一轮 A 股回购", value: "¥20–30 亿（11 天已买 ¥7.26 亿）", note: "用于员工激励（3 年未用才注销），在 ¥22.56 低位火速出手发出强烈护盘信号" },
          ],
        },
        deepDives: [
          {
            "tag": "港股折价套利",
            "prompt": "买紫金矿业，为什么港股（02899.HK）比 A 股划算这么多？它的铜锂主业为什么算下来不到 6 倍市盈率？",
            "summary": "核心结论：港股现价 HK$25.36（折合 ¥21.72）比 A 股便宜 12.42%，赔率达 4.4:1；而且扣掉紫金持有的 85% 紫金黄金国际市值后，市场给它庞大的铜和锂主业定价居然不到 6 倍 2027 年市盈率。",
            "points": [
              {
                "label": "拆解估值：黄金子公司一家就撑起近四成市值",
                "value": "85% 紫金黄金国际市值 ¥2,257 亿（占 H 股 39.1%）",
                "text": "按 H 股总市值 ¥5,776 亿减去持有的 02259.HK 股权价值 ¥2,257 亿，剩下世界级铜矿和盐湖锂资产隐含估值极低，安全边际厚实。"
              },
              {
                "label": "股息垫与转债稀释排雷",
                "value": "税前股息率 ~5.0% / 2026 新转债无近期稀释",
                "text": "下行空间有约 5% 税前（3.98% 税后）股息托底；2024 年 $20 亿可转债（转股价 HK$19.17）已计入 274 亿股本，2026 年 1 月新发 $15 亿零息转债转股价高达 HK$63.30，短期零稀释压力。"
              }
            ]
          }
        ],
      },
      en: {
        title: "Buy H / Avoid A & Holdco Discount: Float, CB Dilution & Post-Chen Governance",
        stance: "Identical H-shares (HK$25.36) deliver 4.4:1 asymmetry backed by 02259.HK (39.1% of H-cap); A-share buybacks fund ESOP, not cancellation",
        summary:
          "While Zijin's +14.18% A/H premium looks milder than CNOOC's (+65.8%), in deduplicated SOTP terms it splits risk-reward into 4.4:1 (H) vs 0.9:1 (A). Paired with the steep holdco discount to listed subsidiary 02259.HK, buying H-shares acquires a top-4 global copper titan plus a 300kt lithium option at a deep discount.",
        compare: {
          left: {
            name: "H-Share (02899.HK · HK$25.36 / ¥21.72 · Preferred) & Holdco Arb",
            lines: [
              "4.4:1 asymmetry: trading at a -12.42% discount to A-shares, H offers +32.8% Base upside (2x A-shares' +16.3%) vs just -7.4% Bear downside (~flat with 4.97% gross / 3.98% net Connect yield)",
              "Parent-subsidiary dislocation: Zijin's 85% stake in 02259.HK (total cap HK$310.1B / ¥265.6B) is worth ¥225.7B—39.1% of Zijin's entire H-cap (¥577.6B)—pricing the core Cu/Li stub at just ¥351.8B (<6x 27E)",
              "Liquidity & dual-CB audit: Nov 2026 lot split (2,000 → 500 shares) lowered entry barriers; 2024's ITM $2B CB (~HK$19.17) is fully diluted (+0.81B shares to 27.40B), while Jan 2026's $1.5B 0% CB (HK$63.30 strike) is deep OTM free 5-year USD funding",
              "Institutional backing: HKEX nominee holds 22.48%, letting offshore and Connect funds capture gold spin-off value at 7.0x normal P/E",
            ],
          },
          right: {
            name: "A-Share (601899.SH · ¥24.80 · Pricier) & Buyback / Succession",
            lines: [
              "Premium erodes margin of safety: despite a -44.8% drop from ¥44.94, A-shares still carry a +14.18% spread (8.0x 27E P/E), compressing Base upside to +16.3% against -18.9% Bear risk (0.9:1); wait until A/H spread <5%",
              "ESOP vs cancellation buybacks: after ¥2.5B in Apr 2026, Zijin launched a ¥2–3B A-share buyback on Nov 19 (cap ¥35; ¥0.73B bought in 11 days)—earmarked for employee incentives rather than share cancellation, acting as floor support",
              "Blue-chip register: Minxi Xinghang SOE holds 22.88% (zero selling), Northbound Connect 6.10%, China Life 1.15%, Abu Dhabi Investment Authority (ADIA) 0.56%, National Social Security 0.32%, Perseverance (GaoYi) 0.29%",
              "Smooth post-Chen Jinghe transition: founder stepped into Honorary Chairman on Dec 31, 2025; veteran operators Zou Laichang (Chair) & Lin Hongfu (CEO) upgraded strategy to 'Output Growth', enacted ≥35% payout, and halted the pricey Allied Gold buyout",
            ],
          },
        },
        appendix: {
          title: "Capital Markets Ledger: 2024–2026 Convertible Bonds, M&A & Buybacks",
          intro: "Tracing net equity dilution and capital-allocation evolution across six landmark deals:",
          items: [
            { label: "Jun 2024 Placement + $2B CB", value: "252M H-sh + 1% CB (~HK$19.17)", note: "ITM by +32.3%; fully modeled as +0.81B diluted shares (27.40B total) with ¥13.4B debt extinguishment added back" },
            { label: "Apr 2025 Zangge Mining Control", value: "¥13.73B for 25% Control", note: "Locked in extra 30.78% Julong Cu stake; Zangge cap jumped to ¥96.2B (Zijin stake ¥24.05B, +75% gain in 19 months)" },
            { label: "Sep 2025 02259.HK Spin-Off", value: "HK$28.73B IPO · 85% Owned", note: "Classic 4–5x private M&A → 12–15x public re-rating (now HK$310.1B cap), traded for 15% overseas gold NCI" },
            { label: "Jan 2026 $1.5B 0% H-Share CB", value: "102.5% Issue · HK$63.30 Strike", note: "Negative-yield peak timing! Needs +150% rally to convert—zero near-term dilution, slashing 9M finance cost to ¥0.91B" },
            { label: "Jul 2026 Allied Gold Pivot", value: "Halted C$5.5B → $295M (9.2%)", note: "New management avoided cross-border regulatory & peak-gold overpayment, signaling stronger capital discipline" },
            { label: "Nov 2026 New A-Share Buyback", value: "¥2–3B (¥0.73B in 11 Days)", note: "Allocated to ESOP/incentives (canceled only if unused in 3 yrs); swift buying near ¥22.56 signals floor conviction" },
          ],
        },
      },
    },

    // 7. Copper × Gold Sensitivity Heat Sheet & Mine Pipeline (sheet)
    {
      id: "sensitivity-sheet",
      released: true,
      layout: "sheet",
      source: "紫金矿业三年产量规划（2026–2028）、2026 9M 运营进度及 2027E 盈利动态敏感性校准模型（全扣三层漏损）",
      zh: {
        title: "铜价 × 金价盈利测算表：就算铜金一起暴跌三成，H 股也只要 9.7 倍市盈率",
        stance: "把资源税、21.5% 所得税和 22% 少数股东全扣干净，就算铜跌到 $8,500、金跌到 $2,500，2027 年仍稳赚 598 亿；按当前现货价算更只有 6.2 倍",
        summary:
          "按 2027 年保守产量（矿产铜 132 万吨 + 矿产金 112 吨 + 碳酸锂 18 万吨 @ ¥8.5 万/吨、汇率 6.71）算账：铜价每变动 $1,000/吨影响归母净利约 ±¥48 亿，金价每变动 $500/盎司影响约 ±¥63 亿。看懂下面这张 5×5 测算表就知道：现在 H 股股价已经提前按“铜破 $9,500 + 金破 $3,000”的悲观衰退来定价了。",
        sheet: {
          caption: "2027 年不同铜金价格下紫金归母净利润（亿元）及对应当前 H 股市值（¥5,776 亿）市盈率测算表",
          kpis: [
            { label: "保守常态净利 (2027)", value: "¥820 亿", note: "铜 $10,500 · 金 $3,500 · H 股 7.0 倍", tone: "good" },
            { label: "按当前现货价测算", value: "约 ¥930 亿", note: "铜 $12,150 · 金 $3,760 · H 股 6.2 倍", tone: "good" },
            { label: "铜金双熊安全底", value: "¥598 亿", note: "铜跌 -30% / 金跌 -34% · H 股仅 9.7 倍", tone: "warn" },
            { label: "扣完税费后真弹性", value: "铜±48 / 金±63 亿", note: "已扣资源税 / 21.5% 税 / 22% 少数股东", tone: "neutral" },
          ],
          headers: ["金 $2,500 (深熊)", "金 $3,000 (偏空)", "金 $3,500 (基准)", "金 $4,000 (偏多)", "金 $4,500 (大牛)"],
          rows: [
            {
              label: "铜 $8,500 / 吨",
              sublabel: "深熊（比现货跌 -30%）",
              badge: "底线",
              tone: "bad",
              cells: [
                { text: "598 亿 (9.7倍)", tone: "bad", status: "warn", align: "right" },
                { text: "661 亿 (8.7倍)", tone: "warn", align: "right" },
                { text: "724 亿 (8.0倍)", align: "right" },
                { text: "787 亿 (7.3倍)", align: "right" },
                { text: "850 亿 (6.8倍)", tone: "good", align: "right" },
              ],
            },
            {
              label: "铜 $9,500 / 吨",
              sublabel: "偏空衰退情景",
              tone: "warn",
              cells: [
                { text: "646 亿 (8.9倍)", tone: "warn", align: "right" },
                { text: "709 亿 (8.1倍)", align: "right" },
                { text: "772 亿 (7.5倍)", align: "right" },
                { text: "835 亿 (6.9倍)", tone: "good", align: "right" },
                { text: "898 亿 (6.4倍)", tone: "good", align: "right" },
              ],
            },
            {
              label: "铜 $10,500 / 吨",
              sublabel: "挤泡沫基准常态",
              badge: "基准锚",
              tone: "info",
              rowKind: "subtotal",
              cells: [
                { text: "694 亿 (8.3倍)", align: "right" },
                { text: "757 亿 (7.6倍)", align: "right" },
                { text: "820 亿 (7.0倍)", tone: "highlight", status: "good", align: "right" },
                { text: "883 亿 (6.5倍)", tone: "good", align: "right" },
                { text: "946 亿 (6.1倍)", tone: "good", align: "right" },
              ],
            },
            {
              label: "铜 $11,500 / 吨",
              sublabel: "偏多电气化延续",
              tone: "good",
              cells: [
                { text: "742 亿 (7.8倍)", align: "right" },
                { text: "805 亿 (7.2倍)", tone: "good", align: "right" },
                { text: "868 亿 (6.7倍)", tone: "good", align: "right" },
                { text: "931 亿 (6.2倍)", tone: "good", align: "right" },
                { text: "994 亿 (5.8倍)", tone: "good", align: "right" },
              ],
            },
            {
              label: "铜 $12,000 / 吨",
              sublabel: "当前现货附近（$12,150）",
              badge: "现价锚",
              tone: "good",
              cells: [
                { text: "766 亿 (7.5倍)", align: "right" },
                { text: "829 亿 (7.0倍)", tone: "good", align: "right" },
                { text: "892 亿 (6.5倍)", tone: "good", align: "right" },
                { text: "955 亿 (6.0倍)", tone: "good", status: "good", align: "right" },
                { text: "1,018 亿 (5.7倍)", tone: "good", status: "good", align: "right" },
              ],
            },
          ],
          callout: {
            title: "成本排雷：Q3 挖金成本升到 ¥377.0/克、挖铜升到 ¥2.62 万/吨，是管理失控吗？",
            body: "完全不是，三大客观原因所致：① 金铜大涨带动随价格浮动的资源税水涨船高（9 个月税金达 ¥90.88 亿）；② 并表西澳诺顿（全维持采矿成本 AISC $2,146/盎司）和加纳阿基姆等海外矿拉高了平均成本，但在 $3,750 金价下照样暴利；③ 人民币升值至 6.71 与卡莫阿排水摊销。事实上，Q3 铜精矿毛利率反而逆势涨到了 70.29%！",
            tone: "tip",
          },
        },
        formula: {
          title: "2027 年扣完三层漏损后的归母净利弹性公式",
          expression: "归母净利变动(2027) ≈ 132万吨 × 铜价变动 × 6.71 × 0.54 (±¥48亿/千美元) + 360万盎司 × 金价变动 × 6.71 × 0.52 (±¥63亿/500美元)",
          variables: [
            { symbol: "0.54 / 0.52 到手率", meaning: "每多赚 1 块钱，要先扣：① 约 10%–12% 浮动资源税 → ② 21.5% 所得税 → ③ 22% 少数股东分流，最后剩 52%–54% 落进母公司口袋" },
            { symbol: "2027 保守产量", meaning: "矿产铜 132 万吨（+15.8%）、矿产金 112 吨（+15.5%）、碳酸锂 18 万吨（+56.5%，按 ¥8.5 万/吨中性价算）" },
          ],
        },
        appendix: {
          title: "展开核对：2025–2028 年铜金锂扩产进度 & 五大王牌矿山里程碑",
          intro: "把公司愿景目标打折成保守兑现预测（2026 前三季铜 81.57 万吨 / 金 70.13 吨，全年预计略低指引 5%–8%）：",
          items: [
            { label: "西藏巨龙铜矿（持股 57.8%）", value: "2026-01 二期投产 → 30–35 万吨/年", note: "矿石品位仅约 0.35% 却做出 60%+ 毛利；三期远期规划 60 万吨/年，国内零跨境税费的利润压舱石" },
            { label: "刚果金卡莫阿（权益 39.6%）", value: "2026 预期 29–33 → 2027 38–42 万吨", note: "2025 年 5 月地震排水在 2026 Q3 迎来拐点，中期冲 50–55 万吨；配套 50 万吨冶炼厂投产每年省运费超 3 亿美元" },
            { label: "塞尔维亚佩吉(100%)+博尔(63%)", value: "29.6 → 冲刺 45 万吨/年", note: "欧洲 15% 低税洼地，扩建后剑指欧洲第一大铜矿基地" },
            { label: "海外金矿群（02259.HK 85%）", value: "2026 97 吨 → 2027 112 → 2028 135 吨", note: "加纳阿基姆 + 哈国瑞果多满产 + 哥伦比亚武里蒂卡（超高品位 >7 克/吨）+ 西澳诺顿（>8 吨）+ 巴新波格拉（24.5%）复产" },
            { label: "锂板块“两湖两矿”期权", value: "2026 前三季 7.91 → 2027 18 → 2028 27–32 万吨", note: "拉果措（成本不到 ¥5 万/吨，二期 27 年底）、马诺诺（26 年中投产，满产 13 万吨，成本 ¥5–6 万）、湘源（约 ¥6 万）、3Q（约 ¥7.5 万）" },
          ],
        },
      },
      en: {
        title: "Copper × Gold Earnings Heat Matrix: Even Double-Bear Yields 9.7x H-Share P/E",
        stance: "Net of royalties, 21.5% tax, and 22% NCI, a crash to $8,500 Cu & $2,500 Au still yields ¥59.8B NI (9.7x H P/E); spot implies ~6.2x",
        summary:
          "Anchored to conservative 2027E output (1.32Mt Cu, 112t Au, 180kt LCE at ¥85k/t, FX 6.71) with true net sensitivities of ±¥4.8B per $1,000/t Cu and ±¥6.3B per $500/oz Au, this 5×5 matrix shows H-shares already price in a dual commodity recession below $9,500 Cu and $3,000 Au.",
        sheet: {
          caption: "2027E Attributable Net Profit (RMB B) & Implied Forward P/E at Current H-Share Cap (¥577.6B)",
          kpis: [
            { label: "Base Norm NI (27E)", value: "¥82.0B", note: "$10.5k Cu · $3.5k Au · 7.0x H", tone: "good" },
            { label: "Spot-Implied NI", value: "~¥93.0B", note: "$12.15k Cu · $3.76k Au · 6.2x H", tone: "good" },
            { label: "Double-Bear Floor", value: "¥59.8B", note: "Cu -30% / Au -34% · Still 9.7x H", tone: "warn" },
            { label: "Net Leakage Elasticity", value: "Cu±4.8 / Au±6.3B", note: "Net of royalty, 21.5% tax & 22% NCI", tone: "neutral" },
          ],
          headers: ["Au $2,500 (Bear)", "Au $3,000 (Soft)", "Au $3,500 (Base)", "Au $4,000 (Firm)", "Au $4,500 (Bull)"],
          rows: [
            {
              label: "Cu $8,500 / t",
              sublabel: "Deep bear (-30% vs spot)",
              badge: "Floor",
              tone: "bad",
              cells: [
                { text: "¥59.8B (9.7x)", tone: "bad", status: "warn", align: "right" },
                { text: "¥66.1B (8.7x)", tone: "warn", align: "right" },
                { text: "¥72.4B (8.0x)", align: "right" },
                { text: "¥78.7B (7.3x)", align: "right" },
                { text: "¥85.0B (6.8x)", tone: "good", align: "right" },
              ],
            },
            {
              label: "Cu $9,500 / t",
              sublabel: "Recessionary soft",
              tone: "warn",
              cells: [
                { text: "¥64.6B (8.9x)", tone: "warn", align: "right" },
                { text: "¥70.9B (8.1x)", align: "right" },
                { text: "¥77.2B (7.5x)", align: "right" },
                { text: "¥83.5B (6.9x)", tone: "good", align: "right" },
                { text: "¥89.8B (6.4x)", tone: "good", align: "right" },
              ],
            },
            {
              label: "Cu $10,500 / t",
              sublabel: "Normalized base case",
              badge: "Base",
              tone: "info",
              rowKind: "subtotal",
              cells: [
                { text: "¥69.4B (8.3x)", align: "right" },
                { text: "¥75.7B (7.6x)", align: "right" },
                { text: "¥82.0B (7.0x)", tone: "highlight", status: "good", align: "right" },
                { text: "¥88.3B (6.5x)", tone: "good", align: "right" },
                { text: "¥94.6B (6.1x)", tone: "good", align: "right" },
              ],
            },
            {
              label: "Cu $11,500 / t",
              sublabel: "AI electrification firm",
              tone: "good",
              cells: [
                { text: "¥74.2B (7.8x)", align: "right" },
                { text: "¥80.5B (7.2x)", tone: "good", align: "right" },
                { text: "¥86.8B (6.7x)", tone: "good", align: "right" },
                { text: "¥93.1B (6.2x)", tone: "good", align: "right" },
                { text: "¥99.4B (5.8x)", tone: "good", align: "right" },
              ],
            },
            {
              label: "Cu $12,000 / t",
              sublabel: "Near Dec spot ($12,150)",
              badge: "Spot",
              tone: "good",
              cells: [
                { text: "¥76.6B (7.5x)", align: "right" },
                { text: "¥82.9B (7.0x)", tone: "good", align: "right" },
                { text: "¥89.2B (6.5x)", tone: "good", align: "right" },
                { text: "¥95.5B (6.0x)", tone: "good", status: "good", align: "right" },
                { text: "¥101.8B (5.7x)", tone: "good", status: "good", align: "right" },
              ],
            },
          ],
          callout: {
            title: "Cost Check: Why Q3 Gold Ingot Cost Hit ¥377/g & Copper Hit ¥26.2k/t",
            body: "Not operational slippage—three structural forces drove it: (1) ad valorem royalties rose with metal prices (9M taxes ¥9.09B); (2) consolidating Norton WA ($2,146/oz AISC) and Akyem lifted average unit cost while earning rich margins at $3,750/oz; and (3) stronger RMB (6.71) + Kamoa dewatering. Q3 copper concentrate GM actually expanded to 70.29%!",
            tone: "tip",
          },
        },
        formula: {
          title: "2027E Net-of-Leakage Attributable Earnings Sensitivity Equation",
          expression: "ΔNI(27E) ≈ 1.32Mt × ΔCu × 6.71 × 0.54 (±¥4.8B/$1k) + 3.60Moz × ΔAu × 6.71 × 0.52 (±¥6.3B/$500)",
          variables: [
            { symbol: "0.54 / 0.52 Flow-Through", meaning: "Deducts all 3 leakages: (1) ~10%–12% ad valorem royalty → (2) 21.5% CIT → (3) 22% minority interest" },
            { symbol: "2027E Buy-Side Output", meaning: "1.32Mt Cu (+15.8%), 112t Au (+15.5%), 180kt LCE (+56.5% at neutral ¥85k/t)" },
          ],
        },
        appendix: {
          title: "Flagship Mine Ramp Schedule (2025–2028E) & Buy-Side Haircuts",
          intro: "Separating management stretch targets from conservative buy-side delivery (9M26 Cu 815.7kt / Au 70.13t track 5%–8% below FY26 guidance):",
          items: [
            { label: "Julong Copper, Tibet (57.8% eff.)", value: "Phase 2 Jan 26 → 300–350kt/yr", note: "Delivers 60%+ GM on ~0.35% grade; Phase 3 targets 600kt/yr—zero-cross-border-tax domestic cash anchor" },
            { label: "Kamoa-Kakula, DRC (39.6% eq.)", value: "26E 290–330 → 27E 380–420kt", note: "May 2025 seismic flood dewatering turned in Q3 26; 500kt blister smelter saves $300M+/yr in freight" },
            { label: "Serbia Cukaru Peki + Bor", value: "296kt → 450kt/yr Expansion", note: "15% European CIT haven scaling toward Europe's #1 mined copper hub (Peki 100% / Bor 63%)" },
            { label: "Overseas Gold Core (02259.HK)", value: "26E 97t → 27E 112t → 28E 135t", note: "Full-year Akyem (Ghana) + Raygorodok (Kazakhstan) + Buriticá (>7g/t) + Norton (>8t) + Porgera (24.5%) restart" },
            { label: "Lithium '2 Lakes + 2 Mines'", value: "9M 79kt → 27E 180 → 28E 270–320kt", note: "Lakkor Tso (<¥50k/t, Ph2 end-27), Manono (May/Jul 26 start, 130kt @ ¥50–60k/t), Xiangyuan (~¥60k), 3Q (~¥75k)" },
          ],
        },
      },
    },

    // 8. Geopolitical Stress & Engineering Flywheel (mermaid)
    {
      id: "geo-mermaid",
      released: true,
      layout: "mermaid",
      source: "紫金矿业/02259.HK 港交所公告、Ivanhoe 2026 Q3 卡莫阿更新、大陆黄金 ICSID 仲裁披露及资源国矿业法规",
      zh: {
        title: "工程赚钱飞轮 vs 海外矿区政治风险：高敏区利润掉 30% 也能扛住",
        stance: "全球唯一能把 0.35% 低品位高原矿做成 65% 毛利的工程牛人，但刚果金/哥伦比亚/西非高敏区占约 40% 利润——必须逐国盯紧税费和政府干股",
        summary:
          "西方大矿商因为富矿挖光、审批太慢在收缩，紫金靠“低谷买矿 + 自家工程队降本 + 分拆上市零息融资”越滚越大；但硬币另一面是海外利润过半，难免遇到资源国加税、强要无偿干股和安保冲突，下面用三档压力测试算清抗压底线。",
        mermaid: {
          title: "紫金“低谷买矿 + 自营工程 + 分拆融资”复利飞轮与海外阻力",
          caption: "靠自家工程队压低建矿成本，再借 02259.HK 分拆与零息可转债反哺扩产，同时对冲海外税费和干股阻力",
          code: `flowchart LR
  MNA["逆周期并购低品位矿"] --> GEO["自营地质与五环工程"]
  GEO --> CASH["矿山毛利68%强造血"]
  CASH --> SPIN["分拆02259与零息发债"]
  SPIN --> EXP["铜金扩产与锂矿卡位"]
  EXP --> CASH
  RISK["海外国别税费与干股"] -.->|"压测减6至20%"| CASH

  class MNA,GEO core
  class CASH,SPIN capital
  class EXP growth
  class RISK risk`,
          callout: {
            title: "高敏海外矿区三档压力测试（占归母净利约 38%–42%）",
            body: "假设刚果（金）、哥伦比亚和西非/中亚敏感矿区遭遇突发变故，利润分别损失 -15% / -30% / -50%，对 2027 年基准净利（¥820 亿）的拖累分别是 -¥49 亿（-6.0%）/ -¥98 亿（-12.0%）/ -¥164 亿（-20.0%）。哪怕出现 -30% 极端冲击，靠西藏巨龙 + 塞尔维亚 + 西澳三大安全底座，全年照样赚 ¥722 亿（H 股也只要 8.0 倍市盈率）。",
            tone: "warn",
          },
        },
        appendix: {
          title: "展开核对：全球六大海外资源国税费、政府干股与安保实况一览",
          intro: "逐个国家看清资源权益金、当地政府无偿干股和治安风险：",
          items: [
            { label: "刚果（金）· 高风险核心枢纽", value: "卡莫阿 39.6% / 马诺诺控股", note: "政府合占 20% 干股 + 铜权益金 3.5% + 超额利润税；2025 年 5 月地震排水在 2026 Q3 迎拐点，需自建电厂并防政局波动" },
            { label: "塞尔维亚 · 中低风险欧洲王牌", value: "佩吉 100% / 博尔 63%", note: "企业所得税仅 15%、特许权费约 5%，营商最友好；关注欧盟碳关税 (CBAM) 与环保舆论" },
            { label: "哥伦比亚 · 高风险安保仲裁", value: "武里蒂卡（归母穿透约 59%）", note: "每吨含金超 7 克的顶级地下金矿，权益金 4% / 所得税 35%；遭非法武装盗采浅部矿体，已提起国际投资仲裁 (ICSID)" },
            { label: "加纳 / 哈萨克斯坦 · 中等风险", value: "阿基姆 & 瑞果多（02259 持 85%）", note: "加纳浮动权益金 3%–5%+ 加政府 10% 干股，盯紧议会续签采矿租约；哈萨克斯坦按金属价阶梯征资源税" },
            { label: "巴新波格拉 · 续约前车之鉴", value: "间接残余权益 24.5%", note: "2020–23 年停产谈判后，当地政府与地主拿走 51% 控股权，复产虽然很赚钱，但提醒大家矿权续约可能被迫让利" },
            { label: "阿根廷 / 秘鲁 / 西澳 · 分化可控", value: "3Q 锂 / La Arena / 诺顿金田", note: "阿根廷 3Q 申请大型投资税优 (RIGI，全成本约 ¥7.5 万/吨)；西澳诺顿法治稳但全维持采矿成本 $2,146/盎司，已投用无人矿卡降本" },
          ],
        },
      },
      en: {
        title: "Engineering Flywheel vs. Geopolitical Stress: Diversified Floor Holds -30% Hit",
        stance: "Only operator turning 0.35% alpine porphyry ore into 65% GM, yet ~40% of profit sits in DRC/Colombia/West Africa—requiring country-by-country fiscal audits",
        summary:
          "As Western majors shrink from grade decline and permitting bloat, Zijin compounds via counter-cyclical M&A, captive geological engineering, and spin-off financing. The flip side is sovereign royalty, free-carry, and security risk across four continents—requiring explicit 3-tier stress testing.",
        mermaid: {
          title: "Zijin Geo-Engineering + Spin-Off Flywheel vs. Sovereign Risk Drag",
          caption: "Captive engineering compresses CapEx and unit costs, while 02259.HK & 0% CBs recycle capital into Cu-Au-Li growth against host-country drag",
          code: `flowchart LR
  MNA["Counter-Cyclical M&A"] --> GEO["In-House Geo & Eng"]
  GEO --> CASH["68% Mine GM Cash Flow"]
  CASH --> SPIN["02259 Spin-Off & 0% CB"]
  SPIN --> EXP["Cu-Au Ramp & Li Option"]
  EXP --> CASH
  RISK["Host Tax & Free Carry"] -.->|"-6% to -20% Stress"| CASH

  class MNA,GEO core
  class CASH,SPIN capital
  class EXP growth
  class RISK risk`,
          callout: {
            title: "3-Tier Geopolitical Stress Test (~38%–42% Sensitive Profit Exposure)",
            body: "A -15% / -30% / -50% earnings hit across DRC, Colombia, and West Africa/Central Asia trims 2027E Base profit (¥82.0B) by -¥4.9B (-6.0%) / -¥9.8B (-12.0%) / -¥16.4B (-20.0%). Even under an extreme -30% shock, Julong (China), Serbia, and Western Australia defend ¥72.2B NI—just 8.0x H-share P/E.",
            tone: "warn",
          },
        },
        appendix: {
          title: "Country-by-Country Audit: Royalties, Free Carry & Sovereign Risks",
          intro: "Mapping statutory fiscal terms and operational realities across six core overseas jurisdictions:",
          items: [
            { label: "DRC · High-Risk Core Hub", value: "Kamoa 39.6% / Manono Control", note: "20% total state free carry at Kamoa + 3.5% Cu royalty + super-profit clause; Q3 26 dewatering inflection, grid risk remains" },
            { label: "Serbia · Low-Mid Risk EU Ace", value: "Peki 100% / Bor 63%", note: "15% corporate tax & ~5% royalty in Europe's friendliest mining jurisdiction; monitor EU CBAM carbon border rules" },
            { label: "Colombia · High-Risk Security", value: "Buriticá (~59% eff. via 02259)", note: "World-class >7g/t underground gold (4% royalty / 35% CIT), but illegal mining triggered an ICSID arbitration claim" },
            { label: "Ghana / Kazakhstan · Mid Risk", value: "Akyem & Raygorodok (85% eff.)", note: "Ghana 3%–5%+ sliding gold royalty + 10% free carry (watch parliament lease ratification); Kazakh tiered extraction tax" },
            { label: "PNG Porgera · Renewal Lesson", value: "24.5% Residual Indirect Stake", note: "After 2020–23 shutdown, PNG state & landowners took 51% control—strong cash generator now, but a stark renewal precedent" },
            { label: "Argentina / Peru / WA · Mixed", value: "3Q Li / La Arena / Norton Au", note: "3Q seeking Milei RIGI tax regime (~¥75k/t cost); WA Norton enjoys rule-of-law & autonomous trucks at $2,146/oz AISC" },
          ],
        },
      },
    },

    // 9. Deduplicated SOTP Scenarios & 6 Quarterly KPIs (scenarios)
    {
      id: "valuation",
      released: true,
      layout: "scenarios",
      source: "紫金矿业 2027E 严格去重 SOTP 模型、三情景标尺、伟大公司 6 大基因与 Kill Switch（全稀释 274.0 亿股，H 股基准 HK$25.36）",
      zh: {
        title: "拆业务三档目标价标尺、公司体检与每季必看 6 项指标",
        stance: "按铜 $10,500 / 金 $3,500 保守常态 + 全额扣掉 89.4 亿矿山复垦债：H 股基准值 HK$33.68（+32.8% + 近 5% 股息），悲观只跌 -7.4%",
        summary:
          "为了杜绝把子公司算两遍或漏算潜在股本稀释，我们在 2027 年保守常态下：把单算市值的上市子公司利润（¥233 亿）从主业里 100% 剔干净，全额扣掉广义净债务 ¥898 亿（含 ¥89.4 亿矿山复垦债和 ¥16.1 亿永续债），再除以 274.0 亿全稀释总股本（并加回可转债转股省下的 ¥134 亿债务），得出扎实可靠的 H 股三档目标价。",
        formula: {
          title: "2027 年严格去重拆业务估值公式（按 274.0 亿全稀释股本，港元兑人民币 0.8565）",
          expression: "合理总市值 = 02259打八五折 + 核心铜与国内金 + 自营锂期权 + 藏格/龙净打折 − 广义净债(含复垦) + 可转债消债",
          variables: [
            { symbol: "¥1,919 亿", meaning: "紫金黄金国际（02259.HK 85% 股权值 ¥2,257 亿，再打 -15% 控股折价；主业已 100% 剔除它的 ¥215 亿归母净利）" },
            { symbol: "¥6,215 亿", meaning: "核心铜 + 国内金主业（剔除单列平台后归母 ¥565 亿 × 11.0 倍，含卡莫阿收益，严禁重加 ¥555.4 亿长投）" },
            { symbol: "¥280 + ¥253 亿", meaning: "自营两湖两矿锂期权（2028 年冲 30 万吨，¥280 亿）+ 藏格(25%)/龙净(约 25%) 持股 ¥298 亿打八五折（¥253 亿）" },
            { symbol: "-¥898 + ¥134 亿", meaning: "全额扣掉广义净债（账面 793.0 + 矿山复垦 89.4 + 永续债 16.1 = 898 亿），加回 2024 可转债转股省下的 +¥134 亿债务" },
          ],
          note: "基准合理总市值 = ¥7,903 亿 ÷ 274.0 亿全稀释股本 = ¥28.84/股（折合 H 股 HK$33.68，比 H 股现价高 +32.8% / 比 A 股高 +16.3%）。",
        },
        scenarios: {
          caption: "未来 12 个月 H 股（02899.HK）三档目标价标尺（锚定 2026-12-09 收盘价 HK$25.36，按 274.0 亿股算）",
          cards: [
            {
              tag: "乐观情景",
              title: "铜 $12,000+ / 金 $4,000+ 延续，铜锂新产能如期满产",
              headline: "HK$46.20 / 股",
              tone: "bull",
              range: {
                min: 41,
                max: 49,
                scaleMax: 52,
                baseline: 25.36,
                baselineLabel: "H 现价 HK$25.36",
                unit: "HK$",
              },
              metrics: [
                { label: "核心主业 / 合理总市值", value: "12.5 倍 (670亿) / ¥10,842 亿" },
                { label: "02259 / 锂 / 藏格龙净", value: "2,483 / 450 / 298 亿" },
                { label: "折合人民币每股价值", value: "¥39.57 (A 股 +59.6%)" },
                { label: "H 股空间（另含分红）", value: "+82.2% (+约 6% 股息)" },
              ],
              premise: "AI 数据中心抢铜与美国铜关税支撑高铜价，卡莫阿与巨龙满产共振，02259.HK 获 +10% 溢价、锂矿盈利爆发。",
              verdict: "产量、价格、估值一起涨，向万亿市值大关发起二次冲锋。",
            },
            {
              tag: "基准情景",
              title: "铜回到 $10,500 / 金回落 $3,500，保守常态稳健兑现",
              headline: "HK$33.68 / 股",
              tone: "base",
              range: {
                min: 30,
                max: 37,
                scaleMax: 52,
                baseline: 25.36,
                baselineLabel: "H 现价 HK$25.36",
                unit: "HK$",
              },
              metrics: [
                { label: "2027 归母 / 核心主业", value: "¥820 亿 / 565×11.0 倍" },
                { label: "扣复垦后合理总市值", value: "¥7,903 亿（02259 八五折）" },
                { label: "折合人民币每股价值", value: "¥28.84 (A 股 +16.3%)" },
                { label: "H 股空间 + 税前股息", value: "+32.8% (+4.97% 股息)" },
              ],
              premise: "主动挤干金属现货泡沫、严守 22% 少数股东分流与 274 亿全稀释股本，靠巨龙/塞尔维亚放量和卡莫阿复产稳步赚钱。",
              verdict: "优质复利压舱石：3–5 年有望拿 1.8–2.5 倍回报，外加每年 4%–5% 现金分红。",
            },
            {
              tag: "悲观情景",
              title: "全球经济硬着陆导致铜金双杀 + 02259.HK 暴跌 -30%",
              headline: "HK$23.48 / 股",
              tone: "bear",
              range: {
                min: 20.5,
                max: 25,
                scaleMax: 52,
                baseline: 25.36,
                baselineLabel: "H 现价 HK$25.36",
                unit: "HK$",
              },
              metrics: [
                { label: "核心主业 / 合理总市值", value: "9.0 倍 (480亿) / ¥5,510 亿" },
                { label: "02259 / 锂 / 藏格龙净", value: "1,580 / 150 / 224 亿" },
                { label: "折合人民币每股价值", value: "¥20.11 (A 股 -18.9%)" },
                { label: "H 股跌幅（含息近保本）", value: "-7.4% (+约 4% 股息)" },
              ],
              premise: "铜金价格大跌叠加海外政治扰动，02259.HK 打七折、主业杀到 9.0 倍，但极低采矿成本封死了暴跌空间。",
              verdict: "H 股加上一年分红几乎不亏钱，而买贵的 A 股要承受 -18.9% 溢价回吐。",
            },
          ],
          gauges: {
            title: "每个季度必须盯紧的 6 项核心指标",
            items: [
              { index: "01", label: "铜金季度产量兑现", signal: "看矿产铜有没有迈向 32–34 万吨/季（盯巨龙月产与卡莫阿季报）、矿产金破 27–28 吨/季" },
              { index: "02", label: "少数股东分流比例", signal: "紧盯“少数股东利润 ÷ 合并净利”稳在 21%–23%，防止连续两季失控冲破 26%" },
              { index: "03", label: "挖矿成本与毛利率", signal: "铜精矿成本守在 ¥2.7 万/吨以内、金锭成本企稳、矿山综合毛利率稳超 62%" },
              { index: "04", label: "自由现金流与还债进度", signal: "单季经营现金流覆盖建矿开支 2 倍以上，广义净债（含复垦）继续降破 ¥750 亿" },
              { index: "05", label: "锂矿量本盈亏拐点", signal: "单季碳酸锂产量爬向 4–5 万吨，同时每吨全成本压进 ¥6.0 万以内" },
              { index: "06", label: "A/H 价差与母子折价", signal: "盯住 H 股比 A 股便宜多少，以及 02259.HK 占 H 股市值比重，捕捉极端套利机会" },
            ],
          },
        },
        appendix: {
          title: "展开核对：综合质量评分（23.0/30）、五大止损红线、催化剂与产业链延伸",
          intro: "客观体检打分与必须无条件重估/止损的五条红线：",
          items: [
            { label: "综合质量 6 维评分", value: "23.0 / 30（B+ 级压舱石）", note: "成本优势 4.5｜生态锁定 2.5｜多品类成长 4.0｜管理执行 4.0｜现金流 4.5｜5–10 年赔率 3.5（3–5 年 1.8–2.5 倍 + 4%–5% 股息）" },
            { label: "止损红线 1：铜金双杀", value: "铜价 <$8,500 且金价 <$2,500", note: "全球经济硬着陆叠加 AI 算力投资证伪，铜金同步跌破底线超 1 个季度，无条件重算估值" },
            { label: "止损红线 2：少数股东失血", value: "少数股东占比连两季 >26%", note: "若继续低价分拆铜/锂板块稀释母公司利润且换不回估值提升，立刻下调目标倍数" },
            { label: "止损红线 3：海外黑天鹅", value: "核心矿停产超 1 季 / 减值超 100 亿", note: "卡莫阿/巨龙/塞尔维亚意外停产超 1 季度，或单年海外矿权资产减值超 ¥100 亿" },
            { label: "止损红线 4 & 5：欠产与加债", value: "2027 上半年铜<60万/金<50吨 · 负债>58%", note: "上半年产量兑现不到九成，或高价乱并购导致负债率重破 58% / 违背 35% 分红底线" },
            { label: "未来 6–12 个月催化剂", value: "2026-12-30 → 2027 上半年", note: "12 月 30 日股东会与回购进展 → 2027 年 1 月美国铜关税裁决与 ≥35% 高分红 → Q1–Q2 卡莫阿复产 10 万吨/季 + 50 万吨冶炼厂 → 上半年巨龙二期满产与马诺诺锂投产" },
            { label: "产业链延伸观察标的", value: "艾芬豪矿业 · 矿山无人驾驶/绿电", note: "① 艾芬豪矿业（TSX: IVN，卡莫阿搭档 + 非洲高品位铜勘探）；② 高海拔矿区无人矿卡自动驾驶与离网光储微网龙头" },
          ],
        },
      },
      en: {
        title: "Deduplicated SOTP Scenarios, Great-Company Audit & 6 Quarterly KPIs",
        stance: "At conservative $10.5k Cu / $3.5k Au & post-ARO debt: Base HK$33.68 (+32.8% + ~5% yield), while Bear limits H-share downside to -7.4%",
        summary:
          "Eliminating both parent-subsidiary double-counting and hidden dilution: we strip ¥23.3B attributable profit from separately marked platforms (02259.HK, Zangge, Longking), deduct 100% of ¥89.8B adjusted net debt (incl. ¥8.94B ARO + ¥1.61B perpetuals), and divide by 27.40B fully diluted shares (adding back ¥13.4B ITM CB extinguishment).",
        formula: {
          title: "2027E Strict Deduplicated SOTP Formula (27.40B Diluted Shares, HKD/CNY 0.8565)",
          expression: "Fair Equity = 02259 Haircut + Core Cu/Au P/E + Self-Owned Li + Zangge/Longking − Adj. Net Debt(ARO) + ITM CB",
          variables: [
            { symbol: "¥191.9B", meaning: "Base 02259.HK (85% stake ¥225.7B at -15% holdco discount; its ¥21.5B NI is 100% stripped from core)" },
            { symbol: "¥621.5B", meaning: "Base Core Cu + Dom. Au (¥56.5B remaining NI × 11.0x incl. Kamoa equity income; zero double-count of ¥55.5B LT inv)" },
            { symbol: "¥28.0B + ¥25.3B", meaning: "Captive lithium option (300kt 28E, ¥28.0B) + Zangge(25%)/Longking(~25%) ¥29.8B cap at -15% haircut (¥25.3B)" },
            { symbol: "-¥89.8B + ¥13.4B", meaning: "Full adjusted net debt (¥79.3B net debt + ¥8.94B ARO + ¥1.61B perpetuals) + ¥13.4B debt retired on 2024 CB conversion" },
          ],
          note: "Base fair equity = ¥790.3B ÷ 27.40B diluted shares = ¥28.84/sh (HK$33.68 at 0.8565: +32.8% vs H-share, +16.3% vs A-share).",
        },
        scenarios: {
          caption: "12-Month H-Share (02899.HK) Deduplicated SOTP Ruler (anchored to Dec 9, 2026 close HK$25.36 on 27.40B diluted shares)",
          cards: [
            {
              tag: "Bull Case",
              title: "Cu $12k+ & Au $4k+ hold as Cu-Li capacity fires on all cylinders",
              headline: "HK$46.20 / sh",
              tone: "bull",
              range: {
                min: 41,
                max: 49,
                scaleMax: 52,
                baseline: 25.36,
                baselineLabel: "H Spot HK$25.36",
                unit: "HK$",
              },
              metrics: [
                { label: "Core Multiple / SOTP Cap", value: "12.5x (¥67B) / ¥1,084.2B" },
                { label: "02259 / Li / Zangge+LK", value: "¥248.3B / ¥45B / ¥29.8B" },
                { label: "RMB Equivalent", value: "¥39.57 (A +59.6%)" },
                { label: "H Upside (ex-Div)", value: "+82.2% (+~6% yield)" },
              ],
              premise: "AI data-center copper & US Section 232 tariffs keep metals tight while Kamoa/Julong peak and 02259.HK re-rates +10%.",
              verdict: "Volume, price, and multiple triple-play driving a second run at ¥1T market cap.",
            },
            {
              tag: "Base Case",
              title: "Metals normalize to $10,500 Cu & $3,500 Au; organic growth delivers",
              headline: "HK$33.68 / sh",
              tone: "base",
              range: {
                min: 30,
                max: 37,
                scaleMax: 52,
                baseline: 25.36,
                baselineLabel: "H Spot HK$25.36",
                unit: "HK$",
              },
              metrics: [
                { label: "2027E NI / Core Stub", value: "¥82.0B / ¥56.5B × 11.0x" },
                { label: "Post-ARO Equity Cap", value: "¥790.3B (02259 -15%)" },
                { label: "RMB Equivalent", value: "¥28.84 (A +16.3%)" },
                { label: "H Upside + Gross Yield", value: "+32.8% (+4.97% div)" },
              ],
              premise: "Spot froth stripped, 22% NCI and 27.40B shares enforced, while Julong, Serbia, and Kamoa recovery compound earnings.",
              verdict: "Class-B+ compounder targeting 1.8x–2.5x over 3–5 years plus 4%–5% annual dividends.",
            },
            {
              tag: "Bear Case",
              title: "Macro hard landing hits Cu & Au while 02259.HK drops -30%",
              headline: "HK$23.48 / sh",
              tone: "bear",
              range: {
                min: 20.5,
                max: 25,
                scaleMax: 52,
                baseline: 25.36,
                baselineLabel: "H Spot HK$25.36",
                unit: "HK$",
              },
              metrics: [
                { label: "Core Multiple / SOTP Cap", value: "9.0x (¥48B) / ¥551.0B" },
                { label: "02259 / Li / Zangge+LK", value: "¥158.0B / ¥15B / ¥22.4B" },
                { label: "RMB Equivalent", value: "¥20.11 (A -18.9%)" },
                { label: "H Downside (Near Flat w/ Div)", value: "-7.4% (+~4% div)" },
              ],
              premise: "Commodity slump + sovereign friction cut 02259.HK -30% and compress core Cu/Au to 9.0x, cushioned by left-curve costs.",
              verdict: "H-shares nearly break even with one year of dividends, whereas A-shares face a -18.9% drawdown.",
            },
          ],
          gauges: {
            title: "6 Mandatory Quarterly KPI Gauges",
            items: [
              { index: "01", label: "Cu & Au Quarterly Delivery", signal: "Track mined Cu toward 320–340kt/qtr (Julong & Ivanhoe Kamoa reports) and Au past 27–28t/qtr" },
              { index: "02", label: "NCI Leakage Ratio", signal: "Confirm Minority Interest ÷ Consolidated NI stays inside 21%–23% (red alert if >26% for 2Q)" },
              { index: "03", label: "Unit Cost & Mine Margin", signal: "Keep Cu concentrate cost ≤¥27k/t, watch gold ingot cost plateau, and defend >62% mine GM" },
              { index: "04", label: "FCF & Adjusted Net Debt", signal: "Require quarterly OCF >2x CapEx and adjusted net debt (incl. ARO) stepping below ¥75B" },
              { index: "05", label: "Lithium Profit Inflection", signal: "Output ramping to 40–50kt LCE/qtr while pushing all-in unit cost inside ¥60k/t" },
              { index: "06", label: "A/H Spread & 02259 Ratio", signal: "Monitor H-share discount vs A-shares and 02259.HK share of H-cap for holdco arb windows" },
            ],
          },
        },
        appendix: {
          title: "6-Gene Scorecard (23.0/30), 5 Hard Kill Switches, Catalysts & 10x Radar",
          intro: "Objective Class-B+ resource compounder audit and unconditional exit triggers:",
          items: [
            { label: "Great Company 6 Genes", value: "23.0 / 30 (Class B+)", note: "Cost Cliff 4.5 | Ecosystem 2.5 | Multi-Act TAM 4.0 | Governance 4.0 | FCF Leverage 4.5 | 5–10Y Payoff 3.5" },
            { label: "Kill Switch 1: Twin Crash", value: "Cu <$8,500 & Au <$2,500 (1Q+)", note: "Hard landing + AI CapEx bust breaking both floors for >1 quarter forces full re-underwriting" },
            { label: "Kill Switch 2: NCI Bleed", value: "NCI Share >26% for 2Q", note: "Further discounted Cu/Li spin-offs diluting parent upside without market re-rating compensation" },
            { label: "Kill Switch 3: Mine Shock", value: "Core Outage >1Q / Impair >¥10B", note: "Unplanned >1Q halt at Kamoa/Julong/Serbia, or annual overseas mining-right write-downs >¥10B" },
            { label: "Kill Switch 4 & 5: Miss / Debt", value: "27H1 <600kt Cu / Debt >58%", note: "27H1 Cu <600kt or Au <50t (<90% run-rate), or overpriced M&A lifting debt >58% / cutting payout <35%" },
            { label: "6–12 Month Catalysts", value: "Dec 30, 2026 → 2027 H1", note: "Dec 30 EGM & buyback → Jan 27 US Cu 232 tariff ruling & FY26 ≥35% dividend → Q1–Q2 Kamoa 100kt/qtr + smelter → H1 Julong Ph2 & Manono Li" },
            { label: "Adjacent 10x Radar", value: "Ivanhoe Mines · Auto Haulage", note: "1) Ivanhoe Mines (TSX: IVN, Kamoa partner + Western Forelands Cu); 2) Autonomous mining trucks & alpine off-grid solar-storage microgrids" },
          ],
        },
      },
    },
  ],
};
