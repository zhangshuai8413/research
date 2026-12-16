import type { Book } from "../types";

export const visaBook: Book = {
  id: "visa",
  shelf: "company",
  updated: "2026-12-16",
  frame: {
    zh: {
      title: "看懂 Visa（NYSE: V），先抓这 3 个大白话问题",
      points: [
        "1. 一年躺收 459 亿美元净营收、67.5% 营业利润率（而且一分没剔员工股权激励），这门生意到底强在哪？全球 52 亿张卡、4 亿多商户每天刷出 9.73 亿笔交易，Visa 自己几乎不放贷、资本开支只占营收 3.64%，连稳定币都被它招安并网（年化结算暴涨 10 倍到 250 亿美元）。",
        "2. 这么完美的印钞机，为什么伯克希尔新掌门 Greg Abel 今年一季度把 830 万股清仓了？一是给银行的“客户激励返点”四季度跳涨到 29.7%，叠加明年续约大年拉低增速指引；二是诉讼费年年都花（今年实付 20.4 亿美元现金）；三是美国司法部借记卡反垄断案和商户和解悬而未决。",
        "3. 离历史新高只差 2.3%，现在买划算吗？现价 $429.40 对应明年盈利 28.8 倍、自由现金流收益率仅 2.73%（明显低于 5% 美债），基准目标价 $420（-2.2%）说明门票偏贵——底仓稳拿不追高，等回调到 $335–$365 再重仓。",
      ],
    },
    en: {
      title: "Read Visa (NYSE: V) through three questions",
      points: [
        "How does Visa earn a 67.5% Non-GAAP operating margin (100% including SBC) on $45.9B net revenue? With 5.2B credentials, 400M+ merchants, 973M daily transactions, and CapEx at just 3.64% of sales, it even absorbed stablecoins (annualized settlement up 10x to $25B).",
        "Why did Berkshire's Greg Abel exit all 8.3M shares in Q1 2026 while Bill Ackman bought in Q2? Client incentives jumped to 29.7% in Q4 ahead of a heavy FY27 renewal wave, litigation cash outflows ($2.04B) look quasi-recurring, and both merchant MDL and DOJ debit antitrust trials loom.",
        "Just 2.3% off its all-time high, is $429.40 a buy? At 28.8x FY27E P/E and a 2.73% FCF yield vs. ~5% Treasuries, our Base target is $420 (-2.2%)—a great business with a pricey ticket. Hold core, wait for $335–$365.",
      ],
    },
  },
  zh: {
    title: "Visa（V）：8,081 亿美元全球支付收费站，稳定币并网但门票偏贵",
    stance: "综合评分 87.2/100 的顶级轻资产印钞机：FY26 净营收大增 +15%、含股权激励营利率高达 67.5% 且真缩股 -3.24%，但 28.8 倍前瞻市盈率叠加返点攀升与反垄断悬顶——底仓持有，重仓等 $335–$365",
    blurb:
      "基于 2026 年 12 月 11 日收盘价 $429.40 与 2026 财年年报（截至 2026-09-30），拆解 Visa 四笔明账：① 642.2 亿毛营收扣 183.2 亿银行返点后怎么变成 309.8 亿核心营业利润；② 穿透四大定价暗礁（返点逼近三成、年年实付 20 亿诉讼现金、19 亿清洁能源抵税、商户和解与司法部反垄断官司）；③ 同台对比万事达、运通与 PayPal；④ 悲观 $325 / 基准 $420 / 乐观 $510 目标区间与四条监控信号。",
  },
  en: {
    title: "Visa (V): $808B Global Payment Tollbooth—Stablecoins Absorbed, Yet Pricey at 28.8x",
    stance: "87.2/100 Gene Score franchise: +15% FY26 net revenue, 67.5% OPM including SBC, and -3.24% true share shrinkage, yet 28.8x FY27E P/E and legal overhangs cap upside—hold core, buy at $335–$365",
    blurb:
      "Anchored to Dec 11's $429.40 close and FY26 Form 10-K (ended Sep 30, 2026): full $64.22B gross → $45.90B net → $30.98B Non-GAAP OI Sankey, four red flags (29.7% Q4 incentives, $2.04B litigation cash, clean-energy tax credits, DOJ/MDL legal risks), peer matrix, and Bear $325 / Base $420 / Bull $510 scenarios.",
  },
  chapters: [
    {
      id: "verdict",
      released: true,
      layout: "thesis",
      source: "Visa FY26 Form 10-K 与 DEF 14A（2026-12-09 披露）；股价截至 2026-12-11 收盘 ($429.40，52 周 $293.89–$442.23)",
      zh: {
        title: "一页结论：评分 87.2 的支付收费站，极品生意但现价偏贵",
        stance: "现价 $429.40 距历史新高仅差 -2.3%，28.8 倍明年盈利与 2.73% 自由现金流收益率不便宜——底仓稳拿，回调到 $335–$365 再重仓",
        summary:
          "按 2026 年 12 月 11 日收盘价 $429.40 计算，Visa 市值 8,081 亿美元（Q4 稀释股本 18.82 亿股），算上 24 亿美元全现金收购反欺诈公司 BioCatch 后的备考企业总价值为 8,184 亿美元（备考净债务 102.9 亿美元，仅占核心营业利润 0.33 倍）。2026 财年它交出 15 年来最强内生增速（净营收 459.0 亿美元，同比 +15%），Non-GAAP 每股收益 $13.27（对应 32.4 倍，明年预期 $14.90 对应 28.8 倍），季息 $0.78（+16%，股息率 0.73%）。",
        points: [
          {
            judge: "核心判断一：全球最干净的利润表——67.5% 营业利润率 100% 含员工股权激励",
            contrast: {
              left: "67.5% / 57.8%",
              leftLabel: "FY26 核心营业利润率 / 投入资本回报率",
              right: "22.0 倍 / -3.24%",
              rightLabel: "回购覆盖股权激励倍数 / 全年真实缩股率",
            },
            anchor:
              "不同于很多硅谷科技股把员工股权激励剔除在调整后利润之外，Visa 的 67.5% 核心营业利润率已经老老实实扣除了全部 9.28 亿美元股权激励（仅占营收 2.02%）。全年砸出 204.5 亿美元回购 6,100 万股（均价 $335.49）加 51.1 亿美元分红，合计回报股东 255.6 亿美元，把总股数实打实缩减了 -3.24%。",
            so: "每一分利润都是真金白银，资本开支只占营收 3.64%（16.7 亿美元），在美股大盘股里几乎找不到第二张这么干净的账本。",
          },
          {
            judge: "核心判断二：稳定币没颠覆 Visa，反而成了它的新过路费增量",
            contrast: {
              left: "$250 亿（暴涨 10 倍）",
              leftLabel: "Visa 稳定币年化结算规模",
              right: "$140 亿（同比 +30%）",
              rightLabel: "增值服务收入（占净营收 30.5%）",
            },
            anchor:
              "市场曾担心稳定币绕开卡组织，结果 Visa 直接把 USDC 等稳定币接入结算网络，已上线 225+ 个稳定币挂钩卡项目（消费额达 100 亿美元）；Visa Direct 实时转账飙至 156 亿笔（+23.6%），并豪掷 24 亿美元现金买下 BioCatch 抢占 AI 智能体支付反欺诈。",
            so: "Visa 的核心壁垒不是“塑料卡片”，而是覆盖 4 亿多商户的争议仲裁、反欺诈风控与清结算信用网络。",
          },
          {
            judge: "核心判断三：巨头大分裂——伯克希尔清仓 vs 阿克曼建仓，核心分歧就在价格",
            contrast: {
              left: "$420（-2.2%）",
              leftLabel: "12 个月基准目标价（28.2 倍 FY27E）",
              right: "$335–$365",
              rightLabel: "黄金重仓击球区（22.5–24.5 倍）",
            },
            anchor:
              "2026 年 Q1 伯克希尔（Greg Abel）清仓全部 830 万股，而 Bill Ackman（潘兴广场）在 Q2 逆势建仓。两者对公司质地没有分歧，分歧在于 28.8 倍前瞻市盈率（自由现金流收益率仅 2.73%）面对 5% 美债、FY27 续约大年增速放缓至约 +11.5% 以及司法部庭审，安全边际太薄。",
            so: "伟大公司配偏贵票价：已有底仓安心拿着吃复利，新资金严守纪律，等回调到 $335–$365 再重仓。",
          },
        ],
        footnotes: [
          { id: "1", text: "交易规模（FY26）：总支付与现金交易额 18.3 万亿美元（其中支付额 15.7 万亿美元），全年处理 2,813 亿笔交易（日均 9.73 亿笔），净抽佣率 25.1 个基点（单笔收 $0.163，网络成本仅 $0.0038）。" },
          { id: "2", text: "Class B 隔离机制：Visa B 类股托管账户（本年再注资 4.05 亿美元）专门兜底美国历史商户集体诉讼，保护公开市场 A 类股股东免受突发稀释。" },
        ],
      },
      en: {
        title: "One-Page Verdict: 87.2 Gene Score Tollbooth—Flawless Business, Pricey Ticket",
        stance: "At $429.40 (-2.3% from ATH), 28.8x FY27E P/E and a 2.73% FCF yield leave thin margin of safety—hold core, buy at $335–$365",
        summary:
          "At Dec 11's $429.40 close, Visa carries an $808.1B market cap (1,882M Q4 diluted shares) and $818.4B pro-forma EV after its $2.4B cash acquisition of BioCatch ($10.29B pro-forma net debt, 0.33x Non-GAAP OI). FY26 delivered the strongest organic growth in 15 years (+15% net rev to $45.90B), $13.27 Non-GAAP EPS (32.4x; FY27E $14.90 at 28.8x), and a +16% dividend hike ($0.78/qtr, 0.73% yield).",
        points: [
          {
            judge: "Thesis #1: Cleanest P&L in mega-cap—67.5% OPM fully includes SBC",
            contrast: {
              left: "67.5% / 57.8%",
              leftLabel: "FY26 Non-GAAP OPM / ROIC",
              right: "22.0x / -3.24%",
              rightLabel: "Buyback-to-SBC ratio / Net share reduction",
            },
            anchor:
              "Unlike tech peers that exclude SBC, Visa's 67.5% Non-GAAP OPM includes 100% of its $928M SBC (2.02% of rev). FY26 buybacks of $20.45B (61M shares @ $335.49) plus $5.11B dividends returned $25.56B, shrinking diluted shares by -3.24%.",
            so: "With CapEx at just 3.64% of net revenue ($1.67B), Visa remains the benchmark for pure cash conversion.",
          },
          {
            judge: "Thesis #2: Stablecoins were co-opted rather than disruptive",
            contrast: {
              left: "$25B (10x surge)",
              leftLabel: "Annualized stablecoin settlement",
              right: "$14.0B (+30% YoY)",
              rightLabel: "Value-Added Services (30.5% of net rev)",
            },
            anchor:
              "Visa integrated stablecoin settlement across 225+ linked card programs ($10B spend), scaled Visa Direct to 15.6B transactions (+23.6%), and acquired BioCatch ($2.4B cash) to own Agentic Commerce fraud defense.",
            so: "Visa's moat is dispute resolution, fraud scoring, and trust across 400M+ merchants—not plastic cards.",
          },
          {
            judge: "Thesis #3: Berkshire out, Ackman in—the debate is pure valuation",
            contrast: {
              left: "$420 (-2.2%)",
              leftLabel: "12M Base target (28.2x FY27E)",
              right: "$335–$365",
              rightLabel: "Golden buy zone (22.5x–24.5x)",
            },
            anchor:
              "Berkshire exited all 8.3M shares in Q1 2026 while Pershing Square initiated in Q2. At 28.8x forward earnings and 2.73% FCF yield against ~5% Treasuries—with FY27 growth slowing to ~11.5%—upside is capped near-term.",
            so: "Keep core shares for long-term compounding; deploy fresh capital only on pullbacks to $335–$365.",
          },
        ],
        footnotes: [
          { id: "1", text: "FY26 scale: $18.3T total volume ($15.7T PV), 281.3B txns (973M/day), 5.2B credentials, 25.1 bps net take rate ($0.163/txn vs. $0.0038 network cost)." },
          { id: "2", text: "Class B escrow ($405M deposited in FY26) insulates public Class A shareholders from legacy US merchant MDL settlements." },
        ],
      },
    },

    {
      id: "pnl-sankey",
      released: true,
      layout: "sankey",
      source: "Visa FY26 Form 10-K 合并利润表（截至 2026-09-30）",
      zh: {
        title: "FY26 利润流向：642 亿毛营收扣掉 183 亿返点，如何留住 310 亿核心营利？",
        stance: "数据处理与增值服务成为双引擎，但银行返点（183.2 亿美元，占毛营收 28.5%）正在逐季吞噬毛利空间",
        summary:
          "2026 财年 Visa 四大收入线合计录得毛营收 642.2 亿美元（同比 +15%）：服务费 199.2 亿（+14%）+ 数据处理 233.7 亿（+17%）+ 跨境交易 152.5 亿（+8%）+ 其他收入 56.8 亿（+40%）。扣除支付给发卡银行的客户激励 183.2 亿美元（+16%）后，净营收 459.0 亿美元（+15%）；再扣除非 GAAP 营业费用 149.2 亿美元，核心营业利润高达 309.8 亿美元（营业利润率 67.5%），非 GAAP 净利润 253.1 亿美元（净利率 55.1%）。",
        sankey: {
          caption: "Visa FY26 收入与核心盈利流向全景（单位：亿美元）",
          nodes: [
            { id: "data", label: "数据处理费", value: 233.74, display: "$233.7 亿", column: 0, tone: "core", sublabel: "同比 +17% · 第一大项" },
            { id: "svc", label: "刷卡服务费", value: 199.18, display: "$199.2 亿", column: 0, tone: "core", sublabel: "同比 +14%" },
            { id: "intl", label: "跨境交易费", value: 152.51, display: "$152.5 亿", column: 0, tone: "profit", sublabel: "同比 +8% · 高毛利" },
            { id: "other", label: "其他及增值", value: 56.77, display: "$56.8 亿", column: 0, tone: "profit", sublabel: "同比 +40% · 增速最快" },
            { id: "gross", label: "毛营收合计", value: 642.2, display: "$642.2 亿", column: 1, tone: "core", sublabel: "同比 +15%" },
            { id: "inc", label: "银行客户激励返点", value: 183.17, display: "$183.2 亿", column: 2, tone: "cost", sublabel: "占毛营收 28.5% (Q4 29.7%)" },
            { id: "netrev", label: "净营收", value: 459.03, display: "$459.0 亿", column: 2, tone: "core", sublabel: "同比 +15%" },
            { id: "opex", label: "核心营业费用", value: 149.19, display: "$149.2 亿", column: 3, tone: "cost", sublabel: "已全额含 $9.28 亿股权激励" },
            { id: "oi", label: "核心营业利润", value: 309.84, display: "$309.8 亿", column: 3, tone: "profit", sublabel: "营业利润率 67.5% · 净利 $253.1 亿" },
          ],
          links: [
            { from: "data", to: "gross", value: 233.74, tone: "core" },
            { from: "svc", to: "gross", value: 199.18, tone: "core" },
            { from: "intl", to: "gross", value: 152.51, tone: "profit" },
            { from: "other", to: "gross", value: 56.77, tone: "profit" },
            { from: "gross", to: "inc", value: 183.17, tone: "cost" },
            { from: "gross", to: "netrev", value: 459.03, tone: "core" },
            { from: "netrev", to: "opex", value: 149.19, tone: "cost" },
            { from: "netrev", to: "oi", value: 309.84, tone: "profit" },
          ],
          callout: {
            title: "账面 GAAP 与核心口径的差额在哪？",
            body: "账面 GAAP 营业费用为 177.9 亿美元（账面营业利润 281.1 亿美元，营利率 61.2%），比核心口径多出 28.7 亿美元，主要包含诉讼拨备 17.6 亿美元、裁员重组费 5.6 亿美元与基金会捐赠 2.8 亿美元。",
            tone: "warn",
          },
        },
        deepDives: [
          {
            tag: "返点与诉讼",
            prompt: "Visa 把 17.2 亿美元诉讼费从“核心利润”里剔除出去，这合理吗？",
            summary: "核心结论：不太合理。Visa 过去十年几乎年年都有巨额商户和反垄断诉讼支出，2026 财年更是真金白银付出了 20.4 亿美元诉讼现金，估值时必须把它当成“准经常性成本”扣回来。",
            points: [
              {
                label: "现金流不会说谎：今年实付 20.4 亿美元诉讼现金",
                value: "账面剔除 17.2 亿 · 现金实付 20.4 亿",
                text: "虽然管理层在调整后利润里把 17.24 亿美元诉讼拨备当成“一次性项目”剔掉，但现金流量表上实实在在流出了 20.40 亿美元。",
              },
              {
                label: "我们的保守修正：每年硬扣 7 亿美元常态法务成本",
                value: "避免高估真实自由现金流",
                text: "对于全球支付双寡头而言，反垄断罚款与商户和解本质上是“垄断特许经营税”；按年均 7 亿美元扣回后，真实估值中枢会更严谨。",
              },
              {
                label: "银行返点抬头：Q4 已经逼近三成红线",
                value: "全年 28.5% → Q4 29.7%（+21%）",
                text: "为了锁住大银行发卡份额，Visa 给银行的返点增速（+16%，Q4 +21%）已经快于营收增速；2027 财年恰逢大银行续约大年，管理层因此把明年净营收增速指引调低至低双位数（约 +11.5%）。",
              },
            ],
            more: {
              buttonLabel: "继续深挖：Visa 利润表与返点细目",
              title: "Visa FY26 账面与核心口径完整对照",
              intro: "把账面利润、核心利润与现金流出放在一起看，才不会被单季高增速迷惑：",
              items: [
                { label: "毛营收 → 净营收", value: "642.2 亿 − 183.2 亿 = 459.0 亿美元", note: "客户激励占毛营收 28.5%，Q4 单季升至 29.7%（51.2 亿，+21%）" },
                { label: "GAAP 营业利润", value: "281.1 亿美元（61.2%）", note: "含 17.64 亿诉讼、5.63 亿遣散费、2.82 亿基金会捐赠" },
                { label: "Non-GAAP 营业利润", value: "309.8 亿美元（67.5%）", note: "100% 扣除 9.28 亿员工股权激励，净利 253.1 亿（55.1%）" },
                { label: "清洁能源抵税补贴", value: "每年约 19 亿美元", note: "把实际税率压低至 17.9%，若政策变动将推高税负" },
              ],
            },
          },
        ],
      },
      en: {
        title: "FY26 P&L Sankey: How $64.22B Gross Revenue Converts to $30.98B Core OI",
        stance: "Data Processing and Value-Added Services power +15% growth, but client incentives ($18.32B, 28.5% of gross) keep creeping higher",
        summary:
          "FY26 gross revenue hit $64.22B (+15%): Service $19.92B (+14%) + Data Processing $23.37B (+17%) + International $15.25B (+8%) + Other $5.68B (+40%). Less $18.32B client incentives (+16%), net revenue reached $45.90B (+15%), yielding $30.98B Non-GAAP OI (67.5% OPM) and $25.31B Non-GAAP net income (55.1%).",
        sankey: {
          caption: "Visa FY26 Gross-to-Core Operating Income Flow ($B)",
          nodes: [
            { id: "data", label: "Data Processing", value: 233.74, display: "$23.37B", column: 0, tone: "core", sublabel: "+17% YoY" },
            { id: "svc", label: "Service", value: 199.18, display: "$19.92B", column: 0, tone: "core", sublabel: "+14% YoY" },
            { id: "intl", label: "International Txn", value: 152.51, display: "$15.25B", column: 0, tone: "profit", sublabel: "+8% YoY" },
            { id: "other", label: "Other / VAS", value: 56.77, display: "$5.68B", column: 0, tone: "profit", sublabel: "+40% YoY" },
            { id: "gross", label: "Gross Revenue", value: 642.2, display: "$64.22B", column: 1, tone: "core", sublabel: "+15% YoY" },
            { id: "inc", label: "Client Incentives", value: 183.17, display: "$18.32B", column: 2, tone: "cost", sublabel: "28.5% (Q4 29.7%)" },
            { id: "netrev", label: "Net Revenue", value: 459.03, display: "$45.90B", column: 2, tone: "core", sublabel: "+15% YoY" },
            { id: "opex", label: "Non-GAAP OpEx", value: 149.19, display: "$14.92B", column: 3, tone: "cost", sublabel: "Incl. $928M SBC" },
            { id: "oi", label: "Non-GAAP OI", value: 309.84, display: "$30.98B", column: 3, tone: "profit", sublabel: "67.5% OPM · $25.31B NI" },
          ],
          links: [
            { from: "data", to: "gross", value: 233.74, tone: "core" },
            { from: "svc", to: "gross", value: 199.18, tone: "core" },
            { from: "intl", to: "gross", value: 152.51, tone: "profit" },
            { from: "other", to: "gross", value: 56.77, tone: "profit" },
            { from: "gross", to: "inc", value: 183.17, tone: "cost" },
            { from: "gross", to: "netrev", value: 459.03, tone: "core" },
            { from: "netrev", to: "opex", value: 149.19, tone: "cost" },
            { from: "netrev", to: "oi", value: 309.84, tone: "profit" },
          ],
          callout: {
            title: "GAAP vs. Non-GAAP Reconciliation",
            body: "GAAP OpEx of $17.79B (GAAP OI $28.11B, 61.2% OPM) includes $1.76B litigation, $563M severance, and $282M foundation grants. Because litigation cash outflows hit $2.04B in FY26, our valuation deducts $700M/yr as an ongoing legal cost.",
            tone: "warn",
          },
        },
      },
    },

    {
      id: "risks-flow",
      released: true,
      layout: "flow",
      source: "Visa FY26 Form 10-K、2026-11-16 布鲁克林商户集体诉讼听证会及 DOJ 借记卡反垄断案卷宗",
      zh: {
        title: "四大定价暗雷：返点走高、税盾依赖与两大反垄断庭审",
        stance: "基本面几乎无懈可击，真正能把 Visa 砸进 $335–$365 买入区的，是反垄断法官落槌和返点续约减速",
        summary:
          "Visa 极少在业绩上“爆雷”，但历史上的每次大幅回调都来自法律监管冲击或续约增速换挡。眼下四股逆风正在同步发酵。",
        flow: {
          caption: "Visa 2027 财年四大风险点与业绩传导路径",
          kickers: ["风险源头", "传导机制", "对盈利与估值的影响"],
          stages: [
            {
              title: "银行返点冲上 29.7% + FY27 续约大年减速",
              badge: "增长换挡",
              tone: "mid",
              bottleneck: "Q4 客户激励单季跳涨 +21% 至 51.2 亿美元（占毛营收 29.7%），且 2027 财年迎来多家大银行发卡合同续约高峰。",
              catalyst: "为锁住长期发卡量，Visa 必须让渡更高比例的激励返点。",
              result: "管理层指引 2027 财年净营收增速从 15% 放缓至低双位数（约 +11.5%），直接限制估值继续拔高。",
              metric: "Q4 返点 29.7% · FY27 净营收指引约 +11.5%。",
            },
            {
              title: "美国司法部借记卡反垄断案迈向庭审",
              badge: "监管大考",
              tone: "warn",
              bottleneck: "美国司法部指控 Visa 在借记卡路由市场滥用垄断地位、通过惩罚性费率排挤竞品。",
              catalyst: "案件正走向正式庭审，若被强制开放路由或限制激励捆绑，美国借记卡高毛利份额将受侵蚀。",
              result: "最坏情景下可能冲击每股收益 5%–8%，是触发市场估值回调的头号催化剂。",
              metric: "最坏情景每股收益影响约 5%–8%。",
            },
            {
              title: "布鲁克林商户费率和解案悬而未决",
              badge: "法律悬顶",
              tone: "warn",
              bottleneck: "2026 年 11 月 16 日布鲁克林联邦法院就商户费率和解协议举行听证，沃尔玛等超 1,000 家大商户强烈反对，认为降费幅度不够。",
              catalyst: "目前静待 Cogan 法官最终裁决；若驳回和解，双方将重回旷日持久的费率拉锯战。",
              result: "叠加 2026 财年实付 20.4 亿美元诉讼现金，法务成本将成为长期利润扣除项（我们按每年 7 亿美元保守计提）。",
              metric: "1,000+ 商户反对 · FY26 诉讼现金流出 $20.4 亿。",
            },
            {
              title: "19 亿美元清洁能源抵税依赖",
              badge: "税率隐忧",
              tone: "long",
              bottleneck: "Visa 每年利用约 19 亿美元清洁能源税收抵免，将实际有效税率压低至 17.9%。",
              catalyst: "一旦美国国会削减或调整相关清洁能源税收补贴政策，Visa 有效税率将向 21%–22% 回归。",
              result: "每抬升 3 个百分点税率就会削减约 3.5%–4% 的净利润，压缩长期盈利弹性。",
              metric: "实际税率 17.9% · 依赖约 $19 亿/年税收抵免。",
            },
          ],
        },
        deepDives: [
          {
            tag: "反垄断与稳定币",
            prompt: "稳定币和司法部反垄断，哪个对 Visa 威胁更大？",
            summary: "核心结论：稳定币已经被 Visa 成功“招安并网”，真正能造成实打实利润损失和情绪砸盘的，是美国司法部借记卡反垄断案和大型商户的费率博弈。",
            points: [
              {
                label: "稳定币：从威胁变成了新收费口",
                value: "年化结算 250 亿美元（10 倍）",
                text: "普通消费者和商户依然需要拒付保护、反欺诈和法币清算，Visa 已经上线 225+ 个稳定币卡项目，把链上结算纳入自家轨道。",
              },
              {
                label: "司法部借记卡案：直击美国高利润腹地",
                value: "最坏冲击 5%–8% 盈利",
                text: "司法部盯着借记卡路由垄断，一旦法庭要求拆解激励捆绑，借记卡定价权会受损，市场往往会在庭审前后提前杀估值。",
              },
              {
                label: "为什么反垄断反而可能给长线买家送机会？",
                value: "回调即黄金坑",
                text: "哪怕最坏少赚 5%–8%，Visa 依然是 60%+ 营业利润率的全球网络霸主；如果官司新闻把市盈率从 28.8 倍砸到 23 倍（$335–$365），赔率就会变得极佳。",
              },
            ],
          },
        ],
      },
      en: {
        title: "Four Pricing Red Flags: 29.7% Incentives, Clean-Energy Tax & Antitrust Trials",
        stance: "Operations are bulletproof; the real catalysts that could pull Visa into $335–$365 are legal rulings and renewal-driven deceleration",
        summary:
          "Visa rarely misses operationally—its historical pullbacks stem from legal overhangs and bank renewal waves, four of which converge in FY27.",
        flow: {
          caption: "Four FY27 Overhangs & Valuation Transmission",
          kickers: ["Overhang", "Mechanism", "Valuation Impact"],
          stages: [
            {
              title: "Client Incentives Hit 29.7% + FY27 Renewal Wave",
              badge: "Growth Slowdown",
              tone: "mid",
              bottleneck: "Q4 incentives jumped +21% to $5.12B (29.7% of gross rev) ahead of a heavy FY27 bank renewal calendar.",
              catalyst: "Locking in multi-year issuer volume requires richer rebate sharing.",
              result: "Management guides FY27 net revenue growth down to low-double-digits (~11.5%), capping multiple expansion.",
              metric: "Q4 incentives 29.7% · FY27 net rev guide ~+11.5%.",
            },
            {
              title: "DOJ Debit Antitrust Lawsuit Heading to Trial",
              badge: "Legal Risk",
              tone: "warn",
              bottleneck: "The DOJ alleges Visa used exclusionary pricing to maintain a US debit routing monopoly.",
              catalyst: "Forced unbundling or routing concessions would pressure high-margin US debit yields.",
              result: "Worst-case EPS impact estimated at 5%–8%—the sharpest potential derating trigger.",
              metric: "5%–8% worst-case EPS risk.",
            },
            {
              title: "Brooklyn Merchant MDL Settlement Pending Judge Cogan",
              badge: "Court Overhang",
              tone: "warn",
              bottleneck: "At the Nov 16 hearing, 1,000+ merchants (including Walmart) objected to the proposed swipe-fee settlement.",
              catalyst: "Rejection would prolong fee litigation and sustain elevated legal cash payouts.",
              result: "Reinforces treating ~$700M/yr of legal outlays as a quasi-recurring toll (FY26 cash paid: $2.04B).",
              metric: "1,000+ merchant objectors · $2.04B FY26 legal cash.",
            },
            {
              title: "$1.9B/yr Clean-Energy Tax Credit Reliance",
              badge: "Tax Exposure",
              tone: "long",
              bottleneck: "Clean-energy credits keep Visa's effective tax rate suppressed at 17.9%.",
              catalyst: "Any legislative rollback would lift ETR toward 21%–22%.",
              result: "Every +3pt tax rate hike trims net income by ~3.5%–4%.",
              metric: "17.9% ETR · ~$1.9B/yr clean-energy tax credits.",
            },
          ],
        },
      },
    },

    {
      id: "peers-sheet",
      released: true,
      layout: "sheet",
      source: "2026 年 12 月支付四强收盘价与最新财报口径对比",
      zh: {
        title: "支付四强同台对比：Visa 凭什么比运通、PayPal 贵一倍以上？",
        stance: "Visa 与万事达构筑全球双寡头护城河（60%+ 营利率、零信用坏账），但两家目前 32–34 倍市盈率都处于高位区间",
        summary:
          "同处支付赛道，不放贷的“纯过路费网络”（Visa / 万事达）与自己背信用坏账的发卡行（美国运通）以及前端钱包（PayPal）完全是两门生意——跨市场对标更像港交所（0388.HK）和穆迪（MCO）这类特许收费站。",
        sheet: {
          caption: "2026-12 全球支付四强盈利质量与估值对比",
          kpis: [
            { label: "Visa 营业利润率", value: "67.5%", note: "四强最高，且 100% 含股权激励", tone: "good" },
            { label: "单笔网络成本", value: "$0.0038", note: "单笔净收入 $0.163，极致规模效应", tone: "good" },
            { label: "净债务杠杆", value: "0.33 倍", note: "备考净债 $102.9 亿，几乎无息债压力", tone: "good" },
            { label: "当前估值水位", value: "32.4 倍", note: "明年 28.8 倍，自由现金流收益率 2.73%", tone: "warn" },
          ],
          headers: ["现价 / 总市值", "市盈率", "营业利润率", "商业模式本质"],
          rows: [
            {
              label: "Visa (V)",
              badge: "本文标的",
              tone: "info",
              cells: [
                { text: "$429.40 / $8,081 亿", align: "right" },
                { text: "32.4x (27E 28.8x)", tone: "warn", align: "right" },
                { text: "67.5%", tone: "good", align: "right" },
                { text: "全球第一大纯清结算收费站，不承担信贷违约风险", align: "left" },
              ],
            },
            {
              label: "万事达 (MA)",
              cells: [
                { text: "$667.73 / $5,783 亿", align: "right" },
                { text: "33.6x", tone: "warn", align: "right" },
                { text: "60.5%", tone: "good", align: "right" },
                { text: "双寡头另一极，增值服务占比高但估值略贵于 Visa", align: "left" },
              ],
            },
            {
              label: "美国运通 (AXP)",
              cells: [
                { text: "$308.98 / $2,099 亿", align: "right" },
                { text: "16.9x–18.1x", tone: "good", align: "right" },
                { text: "24%", tone: "neutral", align: "right" },
                { text: "高端闭环发卡行，需自行承担信用卡贷款坏账周期", align: "left" },
              ],
            },
            {
              label: "PayPal (PYPL)",
              cells: [
                { text: "$55.49 / $461 亿", align: "right" },
                { text: "10.3x–11.3x", tone: "neutral", align: "right" },
                { text: "18%", tone: "warn", align: "right" },
                { text: "前端支付钱包，直面苹果支付与同行激烈竞争", align: "left" },
              ],
            },
          ],
        },
      },
      en: {
        title: "Payment Peer Matrix: Why Pure Networks Trade at 2x–3x Issuers & Wallets",
        stance: "Visa and Mastercard's zero-credit-risk duopoly earns 60%+ OPM, yet both sit at rich 32x–34x trailing multiples",
        summary:
          "Pure payment tollbooths (Visa, Mastercard—mirroring HKEX and Moody's in economics) operate in a different league from balance-sheet lenders (Amex) and competitive checkout wallets (PayPal).",
        sheet: {
          caption: "Global Payments Four-Peer Comparison (Dec 2026)",
          kpis: [
            { label: "Visa Non-GAAP OPM", value: "67.5%", note: "Highest in peers, 100% incl. SBC", tone: "good" },
            { label: "Unit Network Cost", value: "$0.0038", note: "vs. $0.163 net rev per txn", tone: "good" },
            { label: "Pro-Forma Net Debt", value: "0.33x OI", note: "$10.29B net debt post-BioCatch", tone: "good" },
            { label: "Valuation Check", value: "32.4x TTM", note: "28.8x FY27E · 2.73% FCF yield", tone: "warn" },
          ],
          headers: ["Spot / Cap", "P/E", "OPM", "Economic Model"],
          rows: [
            {
              label: "Visa (V)",
              badge: "Focus",
              tone: "info",
              cells: [
                { text: "$429.40 / $808.1B", align: "right" },
                { text: "32.4x (28.8x 27E)", tone: "warn", align: "right" },
                { text: "67.5%", tone: "good", align: "right" },
                { text: "#1 global payment rail; zero credit-loss exposure", align: "left" },
              ],
            },
            {
              label: "Mastercard (MA)",
              cells: [
                { text: "$667.73 / $578.3B", align: "right" },
                { text: "33.6x", tone: "warn", align: "right" },
                { text: "60.5%", tone: "good", align: "right" },
                { text: "Duopoly peer with rich VAS mix at a slight premium to Visa", align: "left" },
              ],
            },
            {
              label: "American Express (AXP)",
              cells: [
                { text: "$308.98 / $209.9B", align: "right" },
                { text: "16.9x–18.1x", tone: "good", align: "right" },
                { text: "24%", tone: "neutral", align: "right" },
                { text: "Closed-loop issuer bearing cyclical consumer credit risk", align: "left" },
              ],
            },
            {
              label: "PayPal (PYPL)",
              cells: [
                { text: "$55.49 / $46.1B", align: "right" },
                { text: "10.3x–11.3x", tone: "neutral", align: "right" },
                { text: "18%", tone: "warn", align: "right" },
                { text: "Front-end wallet facing Apple Pay and checkout commoditization", align: "left" },
              ],
            },
          ],
        },
      },
    },

    {
      id: "valuation",
      released: true,
      layout: "scenarios",
      source: "Visa FY27E 三情景估值标尺（锚定 2026-12-11 收盘价 $429.40）",
      zh: {
        title: "三情景估值标尺（$325 / $420 / $510）与 $335–$365 伏击纪律",
        stance: "基准目标 $420（-2.2%）说明好生意已充分定价——留着底仓享受复利，真要重仓加码耐心等 $335–$365",
        summary:
          "按 2027 财年基准每股收益 $14.90（已计入续约返点抬升与保守法务成本）给 28.2 倍市盈率，目标价 $420（较现价 -2.2%）。向下若遭遇反垄断不利裁决可能回撤 -24.3% 至 $325，向上空间 +18.8% 至 $510，当下盈亏比偏中性。",
        scenarios: {
          caption: "Visa 12 个月三情景目标价标尺（锚定 2026-12-11 收盘 $429.40）",
          cards: [
            {
              tag: "乐观情景",
              title: "跨境与增值服务超预期 + 反垄断温和落地 + 维持 33 倍溢价",
              headline: "$510.00 / 股",
              tone: "bull",
              range: { min: 485, max: 530, scaleMax: 560, baseline: 429.4, baselineLabel: "现价 $429.40", unit: "$" },
              metrics: [
                { label: "目标价 / 空间", value: "$510 (+18.8%)" },
                { label: "估值算式", value: "FY27E $15.50 × 33.0 倍" },
                { label: "核心驱动", value: "VAS +30% 与稳定币放量" },
              ],
              premise: "增值服务与稳定币结算拉动营收跑赢低双位数指引，美债利率回落支撑 33 倍高质量稀缺溢价。",
              verdict: "稳步新高，但需要几乎没有法律意外且利率配合。",
            },
            {
              tag: "基准情景",
              title: "续约大年增速平滑至 +11.5% + 市盈率微调至 28.2 倍",
              headline: "$420.00 / 股",
              tone: "base",
              range: { min: 400, max: 440, scaleMax: 560, baseline: 429.4, baselineLabel: "现价 $429.40", unit: "$" },
              metrics: [
                { label: "目标价 / 空间", value: "$420 (-2.2%)" },
                { label: "估值算式", value: "FY27E $14.90 × 28.2 倍" },
                { label: "黄金击球区", value: "$335–$365 (22.5–24.5 倍)" },
              ],
              premise: "大银行续约推高返点至 29.5%–30%，盈利稳增约 12%，通过时间横盘消化 32.4 倍静态高估值。",
              verdict: "典型“伟大公司、偏贵票价”：底仓持有不卖，绝不追高。",
            },
            {
              tag: "悲观情景",
              title: "司法部借记卡案不利裁决 + 返点破 30% + 估值杀回 23.5 倍",
              headline: "$325.00 / 股",
              tone: "bear",
              range: { min: 305, max: 345, scaleMax: 560, baseline: 429.4, baselineLabel: "现价 $429.40", unit: "$" },
              metrics: [
                { label: "目标价 / 空间", value: "$325 (-24.3%)" },
                { label: "估值算式", value: "FY27E $13.80 × 23.5 倍" },
                { label: "核心触发", value: "反垄断重锤 + 宏观消费走弱" },
              ],
              premise: "借记卡路由受限叠加商户和解重谈，拉低 EPS 至 $13.80 且压低市盈率至 23.5 倍。",
              verdict: "真跌到 $335–$365 甚至 $325 时，就是十年难遇的极品收费站捡便宜机会。",
            },
          ],
          gauges: {
            title: "未来 4 个季度最该盯紧的 4 个信号",
            items: [
              { index: "01", label: "客户激励返点是否站稳 30% 下方", signal: "若连续突破 30.5%，说明大银行议价权持续挤压净抽佣率" },
              { index: "02", label: "布鲁克林商户和解案 Cogan 法官裁决", signal: "落地则消除一大悬念；驳回重谈可能砸出短线情绪坑" },
              { index: "03", label: "司法部借记卡反垄断案庭审进展", signal: "紧盯是否涉及强制开放借记卡路由或巨额行为救济" },
              { index: "04", label: "黄金击球区触发线（$335–$365）", signal: "对应 22.5–24.5 倍明年盈利，自由现金流收益率回升至 3.4%+，果断分批重仓" },
            ],
          },
        },
        deepDives: [
          {
            tag: "买点算术",
            prompt: "为什么好不容易等到伯克希尔清仓，还要等 $335–$365 才重仓？",
            summary: "核心结论：5% 无风险美债摆在那里，Visa 现价 2.73% 的自由现金流收益率几乎没有给利率和官司留任何缓冲垫，等回撤 15%–22% 再买才是好赔率。",
            points: [
              {
                label: "对比美债：2.73% 现金流回报率太紧绷",
                value: "现价 $429.40 · 28.8 倍 FY27E",
                text: "虽然 Visa 未来能保持 11%–13% 复利增长，但起手买在 28.8 倍，未来一年只要市盈率小幅回落到 26 倍，就会吃光全年盈利涨幅。",
              },
              {
                label: "回顾公司自己的回购均价：管理层只在 $335 附近大买",
                value: "FY26 回购均价 $335.49",
                text: "2026 财年 Visa 砸了 204.5 亿美元回购，平均成交价正好落在 $335.49——跟着最懂公司的财务官在 $335–$365 区间埋伏，胜率最高。",
              },
            ],
          },
        ],
      },
      en: {
        title: "Three-Scenario Ruler ($325 / $420 / $510) & $335–$365 Ambush Band",
        stance: "Base $420 (-2.2%) confirms perfection is priced in—hold core shares and wait patiently for $335–$365 to add",
        summary:
          "Applying 28.2x to FY27E Base EPS of $14.90 produces a $420 target (-2.2%). With Bear downside at $325 (-24.3%) vs. Bull upside at $510 (+18.8%), near-term risk-reward favors patience.",
        scenarios: {
          caption: "Visa 12M Target Price Ruler (vs. Dec 11, 2026 close $429.40)",
          cards: [
            {
              tag: "Bull Case",
              title: "VAS & stablecoin surge + benign legal outcome + 33x multiple",
              headline: "$510.00 / sh",
              tone: "bull",
              range: { min: 485, max: 530, scaleMax: 560, baseline: 429.4, baselineLabel: "Spot $429.40", unit: "$" },
              metrics: [
                { label: "Target / Upside", value: "$510 (+18.8%)" },
                { label: "Formula", value: "FY27E $15.50 × 33.0x" },
                { label: "Key Driver", value: "VAS +30% & stablecoin scale" },
              ],
              premise: "VAS and cross-border beat guidance while easing Treasury yields defend a 33x scarcity multiple.",
              verdict: "Fresh highs, but requires smooth legal execution and rate tailwinds.",
            },
            {
              tag: "Base Case",
              title: "FY27 renewal wave moderates growth to ~11.5% at 28.2x",
              headline: "$420.00 / sh",
              tone: "base",
              range: { min: 400, max: 440, scaleMax: 560, baseline: 429.4, baselineLabel: "Spot $429.40", unit: "$" },
              metrics: [
                { label: "Target / Downside", value: "$420 (-2.2%)" },
                { label: "Formula", value: "FY27E $14.90 × 28.2x" },
                { label: "Buy Zone", value: "$335–$365 (22.5x–24.5x)" },
              ],
              premise: "Incentives hover near 29.5%–30% during renewals; steady ~12% EPS growth digests the 32.4x trailing multiple.",
              verdict: "Great business, pricey ticket—hold core, do not chase.",
            },
            {
              tag: "Bear Case",
              title: "Adverse DOJ debit ruling + incentives >30% + 23.5x derating",
              headline: "$325.00 / sh",
              tone: "bear",
              range: { min: 305, max: 345, scaleMax: 560, baseline: 429.4, baselineLabel: "Spot $429.40", unit: "$" },
              metrics: [
                { label: "Target / Downside", value: "$325 (-24.3%)" },
                { label: "Formula", value: "FY27E $13.80 × 23.5x" },
                { label: "Trigger", value: "Antitrust hit + macro slowdown" },
              ],
              premise: "Debit routing remedies and prolonged merchant litigation trim EPS to $13.80 and compress P/E to 23.5x.",
              verdict: "A drop into $335–$365 aligns with Visa's own $335.49 FY26 buyback price—a premier entry.",
            },
          ],
          gauges: {
            title: "4 Key Quarterly Watch Gauges",
            items: [
              { index: "01", label: "Client Incentives Below 30%", signal: "Sustained prints >30.5% signal eroding issuer pricing power" },
              { index: "02", label: "Judge Cogan's Merchant MDL Ruling", signal: "Approval clears overhang; rejection could create a tactical dip" },
              { index: "03", label: "DOJ Debit Antitrust Trial Milestones", signal: "Track remedies affecting US debit routing or bundled incentives" },
              { index: "04", label: "Ambush Zone ($335–$365)", signal: "22.5x–24.5x FY27E P/E matching Visa's own $335.49 FY26 repurchase average" },
            ],
          },
        },
      },
    },
  ],
};
