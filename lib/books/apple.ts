import type { Book } from "../types";

export const appleBook: Book = {
  id: "apple",
  shelf: "company",
  updated: "2026-12-13",
  frame: {
    zh: {
      title: "读苹果（NASDAQ: AAPL）先抓这三问",
      points: [
        "FY26 营收飙升 +15.1% 至 $478.8B、净利 $132.2B（+18.0%），但剔除 $3.3B+ 一次性 IEEPA 关税退税与内存涨价后，Q1 FY27 毛利率指引为何回落至 45%–46%？",
        "账面 CapEx 骤降 -28.9% 至 $9.04B 看似极度轻资产，为何 R&D 反而暴涨 +32.5% 至 $45.77B、表外采购义务高达 $117.0B？",
        "现价 $338.65（$4.94T 稀释市值，37.7x TTM P/E）明显高于 SOTP $284.5 与 12M 基准 $318：好公司但票价偏贵，该等哪一档击球区？",
      ],
    },
    en: {
      title: "Read Apple (NASDAQ: AAPL) through three questions",
      points: [
        "FY26 revenue surged +15.1% to $478.8B and net income hit $132.2B (+18.0%), yet why is Q1 FY27 gross margin guided down to 45%–46% as $3.3B+ one-time IEEPA tariff refunds fade?",
        "Reported CapEx dropped -28.9% to $9.04B, so why did R&D jump +32.5% to $45.77B alongside $117.0B in off-balance-sheet purchase obligations?",
        "At $338.65 ($4.94T diluted cap, 37.7x TTM P/E), AAPL trades well above our $284.5 SOTP and $318 Base target—what price restores margin of safety?",
      ],
    },
  },
  zh: {
    title: "苹果（AAPL）：$4.94 万亿生态堡垒、六大红队暗礁与 $270–$295 击球纪律",
    stance: "基因评分 79.2/100 的消费科技之王：FY26 净利 $132.2B、FCF 转化率 93.8%，但 37.7x P/E 已透支复苏，叠加 $117B 表外承诺与 Jan 2027 DOJ TAC 庭审，好公司贵门票，严守 $270–$295 伏击区",
    blurb:
      "基于 2026-12-11 收盘 $338.65 与 FY26 Form 10-K（截至 2026-09-26）：零差额还原 $478.83B → $132.18B 利润流向，深挖 $117.0B 表外采购义务、CapEx 转 OpEx（租用 Google Cloud/NVIDIA）、$3.3B+ 关税退税幻觉、12/8 iPhone Duo 砍单与库存 +154%、无形资产摊销悬崖及 OECD 全球最低税，给出 SOTP $284.5 与 Bear $245 / Base $318 / Bull $410 标尺。",
  },
  en: {
    title: "Apple (AAPL): $4.94T Ecosystem Fortress, Six Red-Team Traps & $270–$295 Discipline",
    stance: "79.2/100 Gene Score franchise: $132.2B FY26 net income and 93.8% FCF conversion, yet 37.7x P/E prices in perfection ahead of $117B off-BS commitments and Jan 2027 DOJ TAC oral arguments—wait for $270–$295",
    blurb:
      "Anchored to Dec 11's $338.65 close and FY26 Form 10-K (ended Sep 26, 2026): zero-diff $478.83B → $132.18B profit Sankey, red-team audit of $117.0B off-BS obligations, CapEx-to-OpEx AI cloud leasing, $3.3B+ tariff refund illusion, Dec 8 iPhone Duo cut & +154% inventory surge, intangibles amortization cliff, and $284.5 SOTP / $245–$410 scenario ruler.",
  },
  chapters: [
    {
      id: "verdict",
      released: true,
      layout: "thesis",
      source: "Apple FY26 Form 10-K（截至 2026-09-26）；股价截至 2026-12-11 收盘 ($338.65，52 周 $243.42–$360.83)",
      zh: {
        title: "一页定调：基因评分 79.2 的消费帝国，好公司但门票偏贵",
        stance: "现价 $338.65 对应 37.7x TTM P/E（剔退税 ~38.5x）、FCF 收益率仅 2.75%——伟大公司，严守 $270–$295 伏击区",
        summary:
          "FY26 苹果交出近五年最强营收增速（$478,834M，+15.1% YoY），稀释 EPS 飙升 +20.4% 至 $8.98，经营现金流 $145.10B、自由现金流 $136.06B（93.8% 转化率）。但 $4.941T 稀释市值（14.591B 股）叠加 37.7x TTM P/E、仅 2.07% 总股东回报率，几乎零容错空间。",
        points: [
          {
            judge: "核心判断一：37.7x 估值买 4.8% 增速，赔率显著弱于同行",
            contrast: {
              left: "$338.65 / 37.7x P/E",
              leftLabel: "12/11 收盘（剔退税常态 ~38.5x）",
              right: "2.75% / 2.07%",
              rightLabel: "FCF 收益率 / 总股东回报率（股息+回购）",
            },
            anchor:
              "稀释市值 $4.941T（基础股本 14.532B / $4.921T），扣除净现金 +$56.82B（现金及证券 $136.94B − 债务 $80.11B）后 EV 达 $4.884T。一致预期 FY27E EPS $9.41（仅 +4.8%，36.0x），FY28E $10.60（+12.4%，31.9x），P/FCF 高达 36.3x。",
            so: "相比微软 ~22x、Meta 21.2x、英伟达 13.8x，苹果正以最高倍数交易最低增速，估值溢价全靠避险信仰支撑。",
          },
          {
            judge: "核心判断二：FY26 盈利含“一次性退税 + 轻资产幻觉”双滤镜",
            contrast: {
              left: "$3.3B+ (~$0.19/股)",
              leftLabel: "FY26 一次性 IEEPA 关税退税增厚",
              right: "45%–46%",
              rightLabel: "Q1 FY27 毛利率指引（vs FY26 48.79%）",
            },
            anchor:
              "Q3（+200bps，~$2.2B）与 Q4（+100bps，~$1.1B / +$0.05 EPS）关税退税把 FY26 常态 EPS 从 ~$8.79 虚抬至 $8.98；叠加 DRAM/NAND 内存涨价（+20% 压低毛利率 ~110–135bps），Q1 FY27 毛利率指引骤降至 45%–46%。",
            so: "千万别把 48.79% 当作新常态毛利率外推，2027 财年上半年盈利增速将直面高基数与成本挤压。",
          },
          {
            judge: "核心判断三：好公司不追高，等 $270–$295 安全边际再扣扳机",
            contrast: {
              left: "$284.5 / $318",
              leftLabel: "SOTP 内在锚 / 12M 基准目标（-6.1%）",
              right: "$270–$295",
              rightLabel: "纪律击球区（~26–28x FY28E）",
            },
            anchor:
              "分部加总给硬件 $66.0B×20x（$1,320B）+ 服务 $71.8B×38x（$2,728B）+ 净现金 $57B = $4,105B（$284.5/股）；12 月 8 日 iPhone Duo 砍单与 2027 年 1 月 DOJ v. Google TAC 庭审均可能制造波动窗口。",
            so: "纳入全球配置 4 股伏击池（与礼来、摩根大通、美光并列），仅在情绪杀回 $270–$295 区间分批建仓。",
          },
        ],
        footnotes: [
          { id: "1", text: "市值核对（2026-12-11 收盘 $338.65）：基础股本 14.532B → $4.921T；稀释股本 ~14.591B → $4.941T；净现金 +$56.82B；EV $4.884T。" },
          { id: "2", text: "股东回报（FY26）：分红 $1.08/股（股息率 0.32%）+ 回购 $86.39B（Buyback/SBC = 6.27x on $13.79B SBC），总股东回报率 2.07%。" },
        ],
      },
      en: {
        title: "One-Page Verdict: 79.2 Gene Score Icon—Great Company, Expensive Ticket",
        stance: "At $338.65 (37.7x TTM P/E, ~38.5x ex-refund) and 2.75% FCF yield, perfection is priced in—wait for $270–$295",
        summary:
          "Apple posted its strongest top-line growth in five years in FY26 ($478,834M, +15.1% YoY), lifting diluted EPS +20.4% to $8.98 with $136.06B FCF (93.8% conversion). Yet a $4.941T diluted market cap (14.591B shares) at 37.7x P/E and 2.07% total shareholder yield leaves minimal margin of safety.",
        points: [
          {
            judge: "Thesis #1: Paying 37.7x P/E for 4.8% FY27E EPS growth lags mega-cap peers",
            contrast: {
              left: "$338.65 / 37.7x P/E",
              leftLabel: "Dec 11 close (~38.5x ex-tariff refund)",
              right: "2.75% / 2.07%",
              rightLabel: "FCF yield / Total shareholder yield",
            },
            anchor:
              "Diluted cap of $4.941T (basic $4.921T on 14.532B shares) less +$56.82B net cash ($136.94B cash & securities − $80.11B debt) equals $4.884T EV. Street FY27E EPS of $9.41 (+4.8%, 36.0x) and FY28E $10.60 (+12.4%, 31.9x) price AAPL at 36.3x P/FCF.",
            so: "Compared with MSFT (~22x), META (21.2x), and NVDA (13.8x), Apple commands the highest multiple for the slowest near-term growth.",
          },
          {
            judge: "Thesis #2: FY26 margins carry a $3.3B+ one-time tariff refund illusion",
            contrast: {
              left: "$3.3B+ (~$0.19/sh)",
              leftLabel: "One-time IEEPA tariff refund boost",
              right: "45%–46%",
              rightLabel: "Q1 FY27 GM guide (vs. 48.79% FY26)",
            },
            anchor:
              "Q3 (+200bps, ~$2.2B) and Q4 (+100bps, ~$1.1B / +$0.05 EPS) tariff refunds inflated FY26 EPS from ~$8.79 normalized to $8.98. Combined with DRAM/NAND inflation (+20% cuts GM ~110–135bps), Q1 FY27 GM is guided down to 45%–46%.",
            so: "Do not extrapolate FY26's 48.79% gross margin—H1 FY27 faces both refund fade and memory cost pressure.",
          },
          {
            judge: "Thesis #3: Hold dry powder for $270–$295 ambush zone",
            contrast: {
              left: "$284.5 / $318",
              leftLabel: "SOTP anchor / 12M Base target (-6.1%)",
              right: "$270–$295",
              rightLabel: "Target ambush zone (~26–28x FY28E)",
            },
            anchor:
              "SOTP values Hardware ($66.0B×20x = $1,320B) + Services ($71.8B×38x = $2,728B) + Net Cash ($57B) = $4,105B ($284.5/sh). Dec 8 iPhone Duo cuts and Jan 2027 DOJ v. Google TAC oral arguments can create a disciplined entry.",
            so: "Place AAPL on the 4-stock ambush list alongside Lilly, JPMorgan, and Micron—deploy only in the $270–$295 band.",
          },
        ],
        footnotes: [
          { id: "1", text: "Dec 11, 2026 close $338.65: Basic 14.532B shares ($4.921T), Diluted ~14.591B ($4.941T), Net Cash +$56.82B, EV $4.884T." },
          { id: "2", text: "FY26 shareholder return: $1.08 dividend (0.32% yield) + $86.39B buybacks (6.27x SBC of $13.79B) = 2.07% total yield." },
        ],
      },
    },

    {
      id: "pnl-sankey",
      released: true,
      layout: "sankey",
      source: "Apple FY26 Form 10-K 合并利润表（截至 2026-09-26，零差额流向还原）",
      zh: {
        title: "FY26 利润表桑基流向：$478.8B 营收如何流向 $132.2B 净利润？",
        stance: "服务仅占 25.8% 营收（$123.3B），却以 76.2% 毛利率贡献了 40.2% 的全公司毛利（$93.9B）",
        summary:
          "FY26 苹果产品营收 $355.53B（+15.8%，毛利率 39.3%）、服务营收 $123.30B（+13.0%，毛利率 76.2%），合计 $478.83B；扣除营业成本 $245.23B 得毛利 $233.60B（48.79%）；再扣研发 $45.77B（+32.5%）与销管 $29.77B（+7.9%）得营业利润 $158.06B（33.01%）；计入其他净收益 +$1.17B 与税费 $27.06B（17.00% 税率）后，净赚 $132.18B（27.60%）。",
        sankey: {
          caption: "FY26 苹果利润表零差额流向（单位：$十亿；每节点流入=流出）",
          nodes: [
            { id: "products", label: "产品业务 Products", value: 355.53, display: "$355.5B", column: 0, tone: "core", sublabel: "74.2% · GM 39.3%" },
            { id: "services", label: "服务业务 Services", value: 123.3, display: "$123.3B", column: 0, tone: "profit", sublabel: "25.8% · GM 76.2%" },
            { id: "revenue", label: "总营收 Total Rev", value: 478.83, display: "$478.8B", column: 1, tone: "core", sublabel: "+15.1% YoY" },
            { id: "cogs", label: "营业成本 COGS", value: 245.23, display: "$245.2B", column: 2, tone: "cost", sublabel: "51.2% of Rev" },
            { id: "gp", label: "总毛利 Gross Profit", value: 233.6, display: "$233.6B", column: 2, tone: "profit", sublabel: "GM 48.79%" },
            { id: "rd", label: "研发费用 R&D", value: 45.77, display: "$45.8B", column: 3, tone: "cost", sublabel: "+32.5% · 9.56%" },
            { id: "sga", label: "销管费用 SG&A", value: 29.77, display: "$29.8B", column: 3, tone: "cost", sublabel: "+7.9% · 6.22%" },
            { id: "opinc", label: "营业利润 OpInc", value: 158.06, display: "$158.1B", column: 3, tone: "profit", sublabel: "OPM 33.01%" },
            { id: "taxnet", label: "净税负 (税 - 其他)", value: 25.89, display: "$25.9B", column: 4, tone: "cost", sublabel: "税 $27.1B - 他 $1.2B" },
            { id: "ni", label: "净利润 Net Income", value: 132.17, display: "$132.2B", column: 4, tone: "profit", sublabel: "27.60% · EPS $8.98" },
          ],
          links: [
            { from: "products", to: "revenue", value: 355.53, tone: "core" },
            { from: "services", to: "revenue", value: 123.3, tone: "profit" },
            { from: "revenue", to: "cogs", value: 245.23, tone: "cost" },
            { from: "revenue", to: "gp", value: 233.6, tone: "profit" },
            { from: "gp", to: "rd", value: 45.77, tone: "cost" },
            { from: "gp", to: "sga", value: 29.77, tone: "cost" },
            { from: "gp", to: "opinc", value: 158.06, tone: "profit" },
            { from: "opinc", to: "taxnet", value: 25.89, tone: "cost" },
            { from: "opinc", to: "ni", value: 132.17, tone: "profit" },
          ],
          callout: {
            title: "硬件拆解（$355.53B）与现金流核对",
            body: "iPhone $254.10B（+21.2%）+ Mac $37.93B（+12.5%）+ iPad $27.93B（-0.3%）+ 穿戴/配件 $35.58B（-0.3%）= $355.53B；OCF $145.10B（+30.2%）− CapEx $9.04B（-28.9%，占营收 1.9%）= FCF $136.06B（93.8% 转化率）。",
            tone: "info",
          },
        },
      },
      en: {
        title: "FY26 P&L Sankey: How $478.8B Revenue Flows to $132.2B Net Income",
        stance: "Services represent just 25.8% of revenue ($123.3B) yet generate 40.2% of total gross profit ($93.9B) at a 76.2% margin",
        summary:
          "FY26 Products ($355.53B, +15.8%, 39.3% GM) and Services ($123.30B, +13.0%, 76.2% GM) total $478.83B. Less $245.23B COGS yields $233.60B gross profit (48.79%); deducting $45.77B R&D (+32.5%) and $29.77B SG&A (+7.9%) leaves $158.06B operating income (33.01%) and $132.18B net income (27.60%) after $27.06B tax (17.00% ETR) and +$1.17B other income.",
        sankey: {
          caption: "Apple FY26 Zero-Diff Income Statement Flow ($B; inflow = outflow at every node)",
          nodes: [
            { id: "products", label: "Products", value: 355.53, display: "$355.5B", column: 0, tone: "core", sublabel: "74.2% · 39.3% GM" },
            { id: "services", label: "Services", value: 123.3, display: "$123.3B", column: 0, tone: "profit", sublabel: "25.8% · 76.2% GM" },
            { id: "revenue", label: "Total Revenue", value: 478.83, display: "$478.8B", column: 1, tone: "core", sublabel: "+15.1% YoY" },
            { id: "cogs", label: "Cost of Sales", value: 245.23, display: "$245.2B", column: 2, tone: "cost", sublabel: "51.2% of Rev" },
            { id: "gp", label: "Gross Profit", value: 233.6, display: "$233.6B", column: 2, tone: "profit", sublabel: "48.79% GM" },
            { id: "rd", label: "R&D Expense", value: 45.77, display: "$45.8B", column: 3, tone: "cost", sublabel: "+32.5% · 9.56%" },
            { id: "sga", label: "SG&A Expense", value: 29.77, display: "$29.8B", column: 3, tone: "cost", sublabel: "+7.9% · 6.22%" },
            { id: "opinc", label: "Operating Income", value: 158.06, display: "$158.1B", column: 3, tone: "profit", sublabel: "33.01% OPM" },
            { id: "taxnet", label: "Net Tax (Tax - Oth)", value: 25.89, display: "$25.9B", column: 4, tone: "cost", sublabel: "$27.1B - $1.2B" },
            { id: "ni", label: "Net Income", value: 132.17, display: "$132.2B", column: 4, tone: "profit", sublabel: "27.60% · $8.98 EPS" },
          ],
          links: [
            { from: "products", to: "revenue", value: 355.53, tone: "core" },
            { from: "services", to: "revenue", value: 123.3, tone: "profit" },
            { from: "revenue", to: "cogs", value: 245.23, tone: "cost" },
            { from: "revenue", to: "gp", value: 233.6, tone: "profit" },
            { from: "gp", to: "rd", value: 45.77, tone: "cost" },
            { from: "gp", to: "sga", value: 29.77, tone: "cost" },
            { from: "gp", to: "opinc", value: 158.06, tone: "profit" },
            { from: "opinc", to: "taxnet", value: 25.89, tone: "cost" },
            { from: "opinc", to: "ni", value: 132.17, tone: "profit" },
          ],
          callout: {
            title: "Product Split ($355.53B) & Cash Flow Tie-Out",
            body: "iPhone $254.10B (+21.2%) + Mac $37.93B (+12.5%) + iPad $27.93B (-0.3%) + Wearables $35.58B (-0.3%) = $355.53B; OCF $145.10B (+30.2%) − CapEx $9.04B (-28.9%, 1.9% rev) = FCF $136.06B (93.8% conversion).",
            tone: "info",
          },
        },
      },
    },

    {
      id: "red-team-sheet",
      released: true,
      layout: "sheet",
      source: "Apple FY26 10-K 附注（采购义务/无形资产/税率）及美股科技巨头 2026-12-11 收盘横向对标",
      zh: {
        title: "红队排雷与五巨头对标：揭开六大财务暗礁与估值溢价真相",
        stance: "苹果以全科技巨头最低毛利率（48.8%）享受最高市盈率（37.7x），背后还藏着 $117B 表外义务与摊销悬崖",
        summary:
          "把苹果放在 2026 年 12 月 11 日美股五大科技巨头同台审视，再对照 FY26 10-K 附注里的六项红队发现——就会明白为何不能用“轻资产零 CapEx 印钞机”的旧标签无脑追高。",
        sheet: {
          caption: "2026-12-11 美股五大科技巨头估值与毛利率横向对照",
          kpis: [
            { label: "表外采购义务", value: "$117.0B", note: "制造 $89.7B ($82.7B <12M) + 其他 $27.3B", tone: "bad" },
            { label: "无形资产净值", value: "$20.28B", note: "+82.8% YoY · FY27 摊销跳涨 +35% 至 $6.62B", tone: "warn" },
            { label: "实际税率爬升", value: "17.00%", note: "OECD Pillar Two（15.61% → 17.00%）", tone: "warn" },
            { label: "库存飙升警示", value: "$14.54B", note: "+154% YoY · 叠加 12/8 iPhone Duo 砍单", tone: "bad" },
          ],
          headers: ["现价 / 市值", "市盈率倍数", "毛利率", "核心红队对比"],
          rows: [
            {
              label: "Apple (AAPL)",
              badge: "本文标的",
              tone: "warn",
              cells: [
                { text: "$338.65 / $4.94T", align: "right" },
                { text: "37.7x TTM / 36.0x 27E", tone: "bad", align: "right" },
                { text: "48.79%", tone: "warn", align: "right" },
                { text: "增速最低、倍数最高；CapEx 转租云藏进 R&D (+32.5%)", align: "left" },
              ],
            },
            {
              label: "Microsoft (MSFT)",
              cells: [
                { text: "$439.91 / $3.30T", align: "right" },
                { text: "~22.0x", tone: "good", align: "right" },
                { text: "67.66%", tone: "good", align: "right" },
                { text: "企业云+软件高毛利护城河，估值比苹果低逾 40%", align: "left" },
              ],
            },
            {
              label: "Alphabet (GOOGL)",
              cells: [
                { text: "$268.85 / $3.29T", align: "right" },
                { text: "~20–23x 27E", tone: "good", align: "right" },
                { text: "60.86%", tone: "good", align: "right" },
                { text: "自研 TPU + 向苹果出租 PCC 云算力 + 每年付苹果 ~$20B+ TAC", align: "left" },
              ],
            },
            {
              label: "Meta (META)",
              cells: [
                { text: "$688.00 / $1.76T", align: "right" },
                { text: "21.19x", tone: "good", align: "right" },
                { text: "81.03%", tone: "good", align: "right" },
                { text: "五巨头最高毛利率，AI 广告闭环估值远低于苹果", align: "left" },
              ],
            },
            {
              label: "Nvidia (NVDA)",
              cells: [
                { text: "$132.82 / $3.21T", align: "right" },
                { text: "13.8x", tone: "good", align: "right" },
                { text: "70%+", tone: "good", align: "right" },
                { text: "算力霸主估值反被周期折价至苹果的三分之一强", align: "left" },
              ],
            },
          ],
          callout: {
            title: "红队穿透：CapEx 转 OpEx 的“轻资产不在场证明”",
            body: "2026 年 6 月苹果扩展 Private Cloud Compute，改为大规模租用 Google Cloud 与 NVIDIA 芯片，将 AI 算力开支从 CapEx（-28.9% 至 $9.04B）腾挪至研发费用（+32.5% 至 $45.77B）；叠加 $117.0B 表外采购义务、无形资产 +82.8% 带来的 FY27 $6.617B 摊销悬崖（+35%）及 OECD Pillar Two 每增 +1pct 税率吞噬 ~$1.65B 净利（~$0.11/股），真实盈利质量正在承压。",
            tone: "warn",
          },
        },
      },
      en: {
        title: "Red-Team Audit & Big-5 Peer Comp: Six Hidden Traps Behind the 37.7x Multiple",
        stance: "Apple trades at the highest P/E (37.7x) on the lowest gross margin (48.8%) while carrying $117B off-BS obligations",
        summary:
          "Benchmarking Apple against Mega-Cap peers at Dec 11, 2026 closes—alongside six footnote findings from FY26 Form 10-K—exposes why the 'asset-light compounder' narrative warrants strict price discipline.",
        sheet: {
          caption: "Big-5 US Tech Peer Comparison (Dec 11, 2026 Close)",
          kpis: [
            { label: "Off-BS Obligations", value: "$117.0B", note: "Mfg $89.7B ($82.7B <12M) + Other $27.3B", tone: "bad" },
            { label: "Net Intangibles", value: "$20.28B", note: "+82.8% YoY · FY27 amort +35% to $6.62B", tone: "warn" },
            { label: "Effective Tax Rate", value: "17.00%", note: "OECD Pillar Two creep (15.61% → 17.00%)", tone: "warn" },
            { label: "Inventory Surge", value: "$14.54B", note: "+154% YoY · Dec 8 iPhone Duo cut", tone: "bad" },
          ],
          headers: ["Spot / Cap", "P/E Multiple", "Gross Margin", "Red-Team Takeaway"],
          rows: [
            {
              label: "Apple (AAPL)",
              badge: "Focus",
              tone: "warn",
              cells: [
                { text: "$338.65 / $4.94T", align: "right" },
                { text: "37.7x TTM / 36.0x 27E", tone: "bad", align: "right" },
                { text: "48.79%", tone: "warn", align: "right" },
                { text: "Slowest growth, richest multiple; AI spend shifted from CapEx to R&D (+32.5%)", align: "left" },
              ],
            },
            {
              label: "Microsoft (MSFT)",
              cells: [
                { text: "$439.91 / $3.30T", align: "right" },
                { text: "~22.0x", tone: "good", align: "right" },
                { text: "67.66%", tone: "good", align: "right" },
                { text: "Enterprise cloud/software moat at >40% multiple discount to AAPL", align: "left" },
              ],
            },
            {
              label: "Alphabet (GOOGL)",
              cells: [
                { text: "$268.85 / $3.29T", align: "right" },
                { text: "~20–23x 27E", tone: "good", align: "right" },
                { text: "60.86%", tone: "good", align: "right" },
                { text: "Owns TPUs, leases PCC cloud to Apple, pays ~$20B+ annual Safari TAC", align: "left" },
              ],
            },
            {
              label: "Meta (META)",
              cells: [
                { text: "$688.00 / $1.76T", align: "right" },
                { text: "21.19x", tone: "good", align: "right" },
                { text: "81.03%", tone: "good", align: "right" },
                { text: "Highest gross margin in Big Tech at nearly half Apple's P/E", align: "left" },
              ],
            },
            {
              label: "Nvidia (NVDA)",
              cells: [
                { text: "$132.82 / $3.21T", align: "right" },
                { text: "13.8x", tone: "good", align: "right" },
                { text: "70%+", tone: "good", align: "right" },
                { text: "AI silicon leader priced at barely a third of Apple's multiple", align: "left" },
              ],
            },
          ],
          callout: {
            title: "Red-Team Audit: The CapEx-to-OpEx Alibi & Hidden Headwinds",
            body: "In June 2026 Apple expanded Private Cloud Compute by renting Google Cloud & NVIDIA chips, shifting AI spend from CapEx (-28.9% to $9.04B) into R&D (+32.5% to $45.77B). Pair that with $117.0B off-BS purchase commitments, +82.8% intangibles ($20.28B → $6.617B FY27 amortization, +35%), and OECD Pillar Two tax creep (each +1pt ETR cuts NI ~$1.65B / ~$0.11/sh).",
            tone: "warn",
          },
        },
      },
    },

    {
      id: "ecosystem-diagram",
      released: true,
      layout: "diagram",
      source: "Apple FY26 Form 10-K 分部架构、供应链地理转移及 DOJ v. Google 庭审公开卷宗",
      zh: {
        title: "生态护城河与供应链结构：硬件装机锁死服务收费站",
        stance: "25 亿+ 活跃终端仍是全球最粘性的围墙花园，但利润率咽喉系于谷歌 TAC 与中美印供应链博弈",
        summary:
          "苹果的商业架构本质是“高复购硬件入口 + 76.2% 高毛利服务收费站”，但外部云算力租用（Google Cloud / NVIDIA）与 2027 年 1 月 DOJ TAC 口头辩论，使其生态闭环罕见地暴露在外部监管与供应链摩擦中。",
        diagram: {
          mode: "architecture",
          caption: "苹果 FY26 三层生态与供应链/算力依赖架构",
          groups: [
            {
              title: "一、硬件终端入口 ($355.5B / 39.3% GM)",
              subtitle: "装机基数与换机周期引擎",
              tone: "core",
              nodes: [
                { title: "iPhone 核心旗舰", badge: "+21.2% YoY", metric: "$254.10B", note: "占总营收 53.1%，但 12/8 iPhone Duo 砍单提示新品良率（~60%）与需求分化。" },
                { title: "Mac / iPad / 穿戴", badge: "生态协同", metric: "$101.43B", note: "Mac $37.93B（+12.5%）领跑；iPad $27.93B（-0.3%）与穿戴 $35.58B（-0.3%）持平。" },
              ],
            },
            {
              title: "二、高毛利服务收费站 ($123.3B / 76.2% GM)",
              subtitle: "贡献 40.2% 全公司毛利",
              tone: "growth",
              nodes: [
                { title: "App Store / iCloud / 订阅", badge: "复利基石", metric: "$93.94B 毛利", note: "高续费率与生态锁定撑起估值溢价，SOTP 给予 38x 净利倍数（$2,728B）。" },
                { title: "Google Safari TAC 分成", badge: "监管焦点", metric: "~$20B–$24B/年", note: "几乎 100% 净利，占全公司税前利润 12.5%–15%；直面 2027 年 1 月 DOJ 上诉庭审。" },
              ],
            },
            {
              title: "三、表外产能与 AI 算力底座",
              subtitle: "隐性重资产与成本传导",
              tone: "risk",
              nodes: [
                { title: "表外制造采购义务", badge: "刚性承诺", metric: "$117.0B", note: "制造承诺 $89.7B（$82.7B 12 个月内到期）+ 其他 $27.3B（$24.84B 超 1 年）。" },
                { title: "Private Cloud Compute 租云", badge: "OpEx 化", metric: "R&D $45.77B", note: "租用 Google Cloud 与 NVIDIA 芯片跑苹果智能，避开表内重 CapEx 却推高研发费用 +32.5%。" },
              ],
            },
          ],
          relations: [
            { from: "iPhone 核心旗舰", to: "App Store / iCloud / 订阅", label: "装机基数导流高毛利服务", tone: "good" },
            { from: "Google Safari TAC 分成", to: "Private Cloud Compute 租云", label: "既是最大现金奶牛也是 AI 云房东", tone: "warn" },
            { from: "表外制造采购义务", to: "iPhone 核心旗舰", label: "内存涨价 + 库存 $14.54B 挤压毛利", tone: "warn" },
          ],
        },
      },
      en: {
        title: "Ecosystem Moat & Supply Architecture: Hardware Funnel Feeding the Services Tollbooth",
        stance: "An unmatched installed base anchors 76.2% Services margins, yet Google TAC and off-BS supply risks loom",
        summary:
          "Apple's business model pairs high-retention hardware ($355.5B) with a 76.2%-margin Services tollbooth ($123.3B)—but external AI cloud leasing and Jan 2027 DOJ TAC oral arguments introduce unusual external dependencies.",
        diagram: {
          mode: "architecture",
          caption: "Apple FY26 Three-Layer Ecosystem & Off-BS / Cloud Dependency Architecture",
          groups: [
            {
              title: "1. Hardware Funnel ($355.5B / 39.3% GM)",
              subtitle: "Installed-base & upgrade engine",
              tone: "core",
              nodes: [
                { title: "iPhone Flagship", badge: "+21.2% YoY", metric: "$254.10B", note: "53.1% of revenue; Dec 8 iPhone Duo cuts flag early ~60% yield & demand fade." },
                { title: "Mac / iPad / Wearables", badge: "Attach Layer", metric: "$101.43B", note: "Mac $37.93B (+12.5%); iPad $27.93B (-0.3%) & Wearables $35.58B (-0.3%)." },
              ],
            },
            {
              title: "2. Services Tollbooth ($123.3B / 76.2% GM)",
              subtitle: "40.2% of total gross profit",
              tone: "growth",
              nodes: [
                { title: "App Store / iCloud / Subs", badge: "Compounder", metric: "$93.94B GP", note: "Recurring lock-in supports 38x Services net-income multiple ($2,728B SOTP)." },
                { title: "Google Safari TAC", badge: "Legal Risk", metric: "~$20B–$24B/yr", note: "Near-100% margin (~12.5%–15% of pre-tax profit); faces Jan 2027 DOJ oral argument." },
              ],
            },
            {
              title: "3. Off-BS Supply & AI Cloud Base",
              subtitle: "Hidden capital intensity",
              tone: "risk",
              nodes: [
                { title: "Purchase Obligations", badge: "Off-BS", metric: "$117.0B", note: "$89.7B manufacturing ($82.7B <12M) + $27.3B other ($24.84B >1 yr)." },
                { title: "PCC Cloud Leasing", badge: "OpEx Shift", metric: "R&D $45.77B", note: "Renting Google Cloud & NVIDIA silicon kept CapEx down (-28.9%) while R&D jumped +32.5%." },
              ],
            },
          ],
          relations: [
            { from: "iPhone Flagship", to: "App Store / iCloud / Subs", label: "Installed base feeds 76.2% GM services", tone: "good" },
            { from: "Google Safari TAC", to: "PCC Cloud Leasing", label: "Dual link: top profit contributor & AI cloud landlord", tone: "warn" },
            { from: "Purchase Obligations", to: "iPhone Flagship", label: "Memory inflation + $14.54B inventory press GM", tone: "warn" },
          ],
        },
      },
    },

    {
      id: "capital-risks",
      released: true,
      layout: "flow",
      source: "Apple FY26 10-K、SEC Form 4 内部人交易、2026-09-01 CEO 交接公告及 2026-12-08 供应链报道",
      zh: {
        title: "资本配置降速与四大压制：回购缩股减半、新品砍单与换帅检验",
        stance: "高估值正在反噬苹果最强的 EPS 引擎——每年 $86.4B 回购只能缩股 -1.6%，较 FY21 的 -3.2% 直接腰斩",
        summary:
          "过去十年苹果靠低估值大额回购每年稳吃 3%+ 缩股红利；但在 $4.94T 市值下，同样砸出 $86.39B 回购效果已腰斩。叠加新任 CEO John Ternus 履新磨合、内部人零买入与 2027 年 1 月 DOJ 庭审，四大变量共同压制短期赔率。",
        flow: {
          caption: "苹果 2027 财年四大核心压制与因果传导",
          kickers: ["现状卡点", "传导机制", "财务与估值影响"],
          stages: [
            {
              title: "回购引擎钝化：高估值让缩股红利腰斩",
              badge: "资本配置降效",
              tone: "mid",
              bottleneck: "FY26 回购仍高达 $86.39B（达到 $13.79B SBC 的 6.27 倍），但 37.7x 高股价大幅削弱了每一美元回购注销的股数。",
              catalyst: "年度净股本缩减率从 FY21 的 -3.2% 一路腰斩至 FY26 的 -1.6%，叠加 0.32% 股息率，总股东回报率仅剩 2.07%。",
              result: "EPS 增速不再能靠金融工程轻松跑赢净利 3–4 个百分点，估值容错空间收窄。",
              metric: "FY26 回购 $86.39B · 净缩股 -1.6%（FY21 为 -3.2%）· 总回报率 2.07%。",
            },
            {
              title: "12/8 iPhone Duo 砍单 + $14.54B 库存激增",
              badge: "硬件基本面预警",
              tone: "warn",
              bottleneck: "10 月 23 日发售的 iPhone Duo 不足两个月即传出减产，早期良率仅 ~60% 且高价折叠/双屏需求衰减。",
              catalyst: "期末存货同比暴增 +154% 至 $14.54B，同时 DRAM/NAND 内存涨价 +20% 吃掉约 110–135bps 毛利率。",
              result: "叠加 $3.3B+ IEEPA 退税基数消退，Q1 FY27 毛利率指引下修至 45%–46%。",
              metric: "库存 $14.54B（+154% YoY）· Q1 FY27 毛利率指引 45%–46%。",
            },
            {
              title: "无形资产摊销悬崖 + OECD 全球最低税",
              badge: "利润表慢刀子",
              tone: "warn",
              bottleneck: "并购与 IP 许可推升无形资产净值 +82.8% 至 $20.28B，同时 OECD Pillar Two 全球最低税正式落地。",
              catalyst: "无形资产年摊销从 $3.7B → $4.9B 跳涨至 FY27 的 $6.617B（+35%）；有效税率已由 15.61% 升至 17.00%。",
              result: "税率每再上移 +1pct 即直接削减净利 ~$1.65B（~$0.11/股），持续稀释长期净利率上限。",
              metric: "FY27 摊销 $6.617B（+35%）· ETR 17.00%（每 +1pct 减利 $1.65B）。",
            },
            {
              title: "换帅过渡 + 内部人零买入 + Jan 2027 DOJ TAC 庭审",
              badge: "治理与监管大考",
              tone: "long",
              bottleneck: "2026 年 9 月 1 日 John Ternus 接任 CEO、Tim Cook 转任执行董事长；伯克希尔持股锁定 227.9M 股（1.57%），过去一年内部人 0 买入 vs $282.8M 卖出（含 $157.3M 非 10b5-1 主动减持）。",
              catalyst: "2027 年 1 月 DOJ v. Google 案就搜索默认分成（TAC）举行上诉口头辩论，直指苹果 ~$20B–$24B 零成本高毛利收入。",
              result: "若裁决限制或取消 Safari 默认分成，将冲击苹果 12.5%–15% 税前利润，成为触发回调至伏击区的最大催化剂。",
              metric: "内部人 $0 买 / $282.8M 卖 · TAC 占税前利润 12.5%–15%。",
            },
          ],
        },
      },
      en: {
        title: "Capital Allocation Drag & Four Headwinds: Halved Shrinkage, Duo Cuts & DOJ Risk",
        stance: "Rich valuation is blunting Apple's EPS engine—$86.4B in buybacks now shrinks share count by only -1.6% vs. -3.2% in FY21",
        summary:
          "At a $4.94T market cap, buyback yield has halved just as operational and legal headwinds stack up: Dec 8 iPhone Duo cuts, +154% inventory, an intangibles amortization cliff, CEO transition, and Jan 2027 DOJ TAC oral arguments.",
        flow: {
          caption: "Four Core FY27 Headwinds & Causal Transmission",
          kickers: ["Friction", "Mechanism", "Valuation Impact"],
          stages: [
            {
              title: "Buyback Yield Halving at 37.7x Valuation",
              badge: "Capital Drag",
              tone: "mid",
              bottleneck: "FY26 buybacks hit $86.39B (6.27x SBC of $13.79B), yet high share prices buy far fewer shares per dollar.",
              catalyst: "Net share reduction halved from -3.2% in FY21 to -1.6% in FY26; paired with a 0.32% dividend, total shareholder yield is just 2.07%.",
              result: "Financial engineering can no longer add 3–4 pts of effortless EPS tailwind.",
              metric: "$86.39B buybacks · -1.6% net share reduction · 2.07% total yield.",
            },
            {
              title: "Dec 8 iPhone Duo Cut & +154% Inventory Surge",
              badge: "Hardware Warning",
              tone: "warn",
              bottleneck: "Production on the Oct 23-launched iPhone Duo was cut within two months amid ~60% early yield and demand fade.",
              catalyst: "Inventory jumped +154% to $14.54B while +20% DRAM/NAND inflation trims ~110–135bps from gross margin.",
              result: "As $3.3B+ IEEPA tariff refunds roll off, Q1 FY27 GM guidance drops to 45%–46%.",
              metric: "$14.54B inventory (+154% YoY) · 45%–46% Q1 FY27 GM guide.",
            },
            {
              title: "Intangibles Amortization Cliff & OECD Pillar Two",
              badge: "Silent Margin Drag",
              tone: "warn",
              bottleneck: "Net intangibles surged +82.8% ($11.09B → $20.28B) as OECD global minimum taxes take effect.",
              catalyst: "Amortization climbs from $3.7B → $4.9B → $6.617B in FY27 (+35%); ETR rose from 15.61% to 17.00%.",
              result: "Every additional +1pt ETR removes ~$1.65B net income (~$0.11/sh), capping margin upside.",
              metric: "$6.617B FY27 amort (+35%) · 17.00% ETR (-$1.65B per +1pt).",
            },
            {
              title: "CEO Transition, Zero Insider Buys & Jan 2027 DOJ TAC",
              badge: "Governance & Legal",
              tone: "long",
              bottleneck: "John Ternus took over as CEO on Sep 1, 2026 (Tim Cook Exec Chair); Berkshire holds steady at 227.9M shares (1.57%), while insiders logged $0 buys vs. $282.8M sells ($157.3M non-10b5-1).",
              catalyst: "Jan 2027 DOJ v. Google oral argument puts ~$20B–$24B in near-100%-margin Safari TAC revenue under legal scrutiny.",
              result: "Any adverse remedy threatens 12.5%–15% of pre-tax profit—the likeliest catalyst to pull AAPL into our buy zone.",
              metric: "$0 insider buys / $282.8M sells · TAC = 12.5%–15% pre-tax profit.",
            },
          ],
        },
      },
    },

    {
      id: "valuation",
      released: true,
      layout: "scenarios",
      source: "Apple SOTP 拆解（$284.5/股）与 12M FY28E 三情景标尺（Bear $245 / Base $318 / Bull $410，锚定 2026-12-11 收盘 $338.65）",
      zh: {
        title: "SOTP $284.5、三情景标尺与 $270–$295 伏击纪律",
        stance: "基准情景 $318（-6.1%）与悲观 $245（-27.7%）显示现价 $338.65 赔率偏负——耐心等待 $270–$295 再出手",
        summary:
          "按分部加总：硬件净利润 $66.0B × 20x（$1,320B）+ 服务净利润 $71.8B × 38x（$2,728B）+ 净现金 $57B = $4,105B（$284.5/股）。结合 12 个月 FY28E 三情景推演，当前 $338.65 已透支乐观预期，最佳策略是把苹果留在现金伏击清单，等待 2027 Q1 财报或 DOJ 庭审波动砸出 $270–$295 击球区。",
        scenarios: {
          caption: "苹果 12 个月三情景目标价标尺（锚定 2026-12-11 收盘 $338.65，SOTP $284.5）",
          cards: [
            {
              tag: "乐观情景 Bull",
              title: "AI 端侧换机潮超预期 + DOJ 庭审温和落地 + 服务稳守 15%",
              headline: "$410.00 / 股",
              tone: "bull",
              range: { min: 385, max: 430, scaleMax: 460, baseline: 338.65, baselineLabel: "现价 $338.65", unit: "$" },
              metrics: [
                { label: "目标价 / 空间", value: "$410 (+21.1%)" },
                { label: "估值锚定", value: "~36–38x FY28E" },
                { label: "核心催化", value: "AI 换机超周期" },
              ],
              premise: "Apple Intelligence 硬件换机周期延续至 FY28，内存成本回落且 Safari TAC 协议按年续签不受冲击。",
              verdict: "维持避险溢价，市值冲击 $6.0T，但需几乎零失误兑现。",
            },
            {
              tag: "基准情景 Base",
              title: "FY27 增速换挡至 +5% + 退税消退压毛利 + 倍数消化至 30x",
              headline: "$318.00 / 股",
              tone: "base",
              range: { min: 295, max: 335, scaleMax: 460, baseline: 338.65, baselineLabel: "现价 $338.65", unit: "$" },
              metrics: [
                { label: "目标价 / 空间", value: "$318 (-6.1%)" },
                { label: "SOTP 内在锚", value: "$284.5 (-16.0%)" },
                { label: "核心假设", value: "30x FY28E $10.45 + 净现金" },
              ],
              premise: "FY27E EPS $9.41（+4.8%）、FY28E 基准 EPS $10.45（一致预期 $10.60），市场随高基数与税率/摊销爬坡将倍数回归 30x。",
              verdict: "现价透支未来一年涨幅，不追高，严守 $270–$295 伏击区。",
            },
            {
              tag: "悲观情景 Bear",
              title: "DOJ 狠砍 Google TAC 分成 + 内存通胀与 iPhone 需求走弱",
              headline: "$245.00 / 股",
              tone: "bear",
              range: { min: 225, max: 265, scaleMax: 460, baseline: 338.65, baselineLabel: "现价 $338.65", unit: "$" },
              metrics: [
                { label: "目标价 / 空间", value: "$245 (-27.7%)" },
                { label: "核心冲击", value: "TAC 受损 + 26x P/E" },
                { label: "利润敏感度", value: "税前利润 -12.5%~15%" },
              ],
              premise: "DOJ 裁决禁止独家默认搜索付费（-$1.10 EPS 至 $9.40），叠加 iPhone Duo 砍单蔓延与 Pillar Two 税率上行，估值回归 26x。",
              verdict: "跌入 $245–$270 时安全边际反将彻底打开，成为绝佳逆向击球点。",
            },
          ],
          gauges: {
            title: "苹果未来 4 季度必盯 5 根指针",
            items: [
              { index: "01", label: "2027 年 1 月 DOJ v. Google TAC 庭审", signal: "紧盯口头辩论风向，评估 ~$20B–$24B 零成本搜索分成是否面临硬限制" },
              { index: "02", label: "Q1 FY27 毛利率 45%–46% 兑现", signal: "验证 DRAM/NAND 涨价与 IEEPA 退税消退后的真实底线毛利率" },
              { index: "03", label: "存货周转与 iPhone Duo 良率", signal: "跟踪 $14.54B 高库存（+154%）能否在假日季顺利去化，防止渠道积压" },
              { index: "04", label: "R&D 增速 vs 表外云租赁", signal: "观察 R&D（+32.5%）占营收比是否突破 10%，检验 PCC 租云成本是否失控" },
              { index: "05", label: "伏击价格触发器 ($270–$295)", signal: "对应 SOTP $284.5 中枢与 ~26–28x FY28E，触发时启动美元现金池建仓" },
            ],
          },
        },
      },
      en: {
        title: "SOTP $284.5, Three-Scenario Ruler & $270–$295 Ambush Discipline",
        stance: "Base $318 (-6.1%) and Bear $245 (-27.7%) leave asymmetric downside at $338.65—stay patient for $270–$295",
        summary:
          "SOTP totals $4,105B ($284.5/sh): Hardware $66.0B×20x ($1,320B) + Services $71.8B×38x ($2,728B) + Net Cash $57B. Against Dec 11's $338.65 close, the risk-reward skews negative until macro or DOJ volatility brings AAPL into $270–$295.",
        scenarios: {
          caption: "12M Apple Target Price Ruler (vs. Dec 11, 2026 close $338.65; SOTP $284.5)",
          cards: [
            {
              tag: "Bull Case",
              title: "AI supercycle extends + benign DOJ ruling + 15% Services growth",
              headline: "$410.00 / sh",
              tone: "bull",
              range: { min: 385, max: 430, scaleMax: 460, baseline: 338.65, baselineLabel: "Spot $338.65", unit: "$" },
              metrics: [
                { label: "Target / Upside", value: "$410 (+21.1%)" },
                { label: "Implied Multiple", value: "~36–38x FY28E" },
                { label: "Key Catalyst", value: "AI upgrade supercycle" },
              ],
              premise: "On-device AI drives multi-year iPhone upgrades, memory inflation cools, and annual Safari TAC renewals stay intact.",
              verdict: "Defends a $6.0T safe-haven multiple, but requires near-flawless execution.",
            },
            {
              tag: "Base Case",
              title: "FY27 growth cools to +4.8% + refund fade trims GM + multiple resets to 30x",
              headline: "$318.00 / sh",
              tone: "base",
              range: { min: 295, max: 335, scaleMax: 460, baseline: 338.65, baselineLabel: "Spot $338.65", unit: "$" },
              metrics: [
                { label: "Target / Downside", value: "$318 (-6.1%)" },
                { label: "SOTP Anchor", value: "$284.5 (-16.0%)" },
                { label: "Valuation Basis", value: "30x FY28E $10.45 + net cash" },
              ],
              premise: "EPS lands near $9.41 FY27E (+4.8%) and $10.45 FY28E Base (vs. $10.60 Street) as tax and amortization creep normalize P/E to 30x.",
              verdict: "Spot already pulls forward a year of gains—keep powder dry for $270–$295.",
            },
            {
              tag: "Bear Case",
              title: "Adverse DOJ TAC remedy + memory squeeze + softer iPhone demand",
              headline: "$245.00 / sh",
              tone: "bear",
              range: { min: 225, max: 265, scaleMax: 460, baseline: 338.65, baselineLabel: "Spot $338.65", unit: "$" },
              metrics: [
                { label: "Target / Downside", value: "$245 (-27.7%)" },
                { label: "Core Shock", value: "TAC hit + 26x P/E" },
                { label: "Profit at Risk", value: "12.5%–15% pre-tax" },
              ],
              premise: "Courts curtail paid Safari default revenue (-$1.10 EPS to $9.40) while iPhone Duo weakness and Pillar Two taxes compress multiples to 26x.",
              verdict: "A pullback toward $245–$270 flips AAPL from expensive ticket to compelling entry.",
            },
          ],
          gauges: {
            title: "5 Mandatory Quarterly Watch Gauges",
            items: [
              { index: "01", label: "Jan 2027 DOJ v. Google TAC Oral Argument", signal: "Monitor appellate posture on ~$20B–$24B high-margin Safari revenue share" },
              { index: "02", label: "Q1 FY27 Gross Margin (45%–46% Guide)", signal: "Verify true margin floor after DRAM/NAND inflation and tariff refund fade" },
              { index: "03", label: "Inventory Digestion & iPhone Duo Yield", signal: "Track whether $14.54B inventory (+154%) clears cleanly post-holiday" },
              { index: "04", label: "R&D Intensity vs. PCC Cloud Leases", signal: "Watch if R&D (+32.5%) breaches 10% of revenue as external AI cloud rent scales" },
              { index: "05", label: "Ambush Trigger ($270–$295)", signal: "Deploy cash reserve around SOTP $284.5 (~26–28x FY28E)" },
            ],
          },
        },
      },
    },
  ],
};
