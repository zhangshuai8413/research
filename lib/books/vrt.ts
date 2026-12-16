import type { Book } from "../types";

export const vrtBook: Book = {
  id: "vrt",
  shelf: "company",
  updated: "2026-12-10",
  frame: {
    zh: {
      title: "看懂维谛技术（Vertiv，NYSE: VRT），先抓这 3 个大白话问题",
      points: [
        "1. 业绩这么猛，为什么股价腰斩了？2026 年 Q3 营收大涨 +61.2% 到 43.13 亿美元，客户提前打来的预付款定金（流动递延收入）9 个月翻倍到 41.21 亿美元，但股价却从 5 月高点 $379.94 跌去 -51.3% 到 $185.03——主要是前阵子涨太猛杀估值、加上利率高和消化收购。",
        "2. 它是普通机柜厂，还是卡脖子的硬核龙头？2026 下半年开始，英伟达新一代 AI 机柜功耗暴增，逼着机房换装“800 伏高压直流供电 + 液冷散热”，每兆瓦（MW）的设备价值量飙到 325 万–375 万美元。维谛掌握全套供电散热方案，是 AI 机房离不开的“水电煤”。",
        "3. 花大钱收购后家底怎么样？现在买划算吗？10 月 27 日花 14.5 亿美元现金（另加最高 11.5 亿美元业绩达标奖金）收购工程商 UIG 后，账面从净现金变成 6.7 亿美元净负债，还要预留 8.4 亿美元对赌折现。全扣干净后，拆业务合理价约 $220–$221，现价 $185 已有约 +19% 空间，跌到 $150–$170 更有安全边际。",
      ],
    },
    en: {
      title: "Read Vertiv (NYSE: VRT) through three questions",
      points: [
        "Q3 2026 revenue surged +61.2% YoY to $4,312.8M and 9M deferred revenue more than doubled to $4,120.5M—why is VRT still down -51.3% from its May peak ($379.94 → $185.03)?",
        "As 800 VDC power and liquid cooling ($3.25M–$3.75M/MW) ramp in H2 2026, is Vertiv a cyclical rack contractor or an irreplaceable AI physical bottleneck?",
        "Post Oct 27's UIG acquisition ($1.45B cash + up to $1.15B earnout), how do $0.67B pro-forma net debt and -$0.84B earnout PV shape deduplicated SOTP and entry discipline?",
      ],
    },
  },
  zh: {
    title: "维谛技术（VRT）：手握 41.2 亿美元预付款的 AI 机房“水电煤”，腰斩后值不值得买？",
    stance: "AI 数据中心供电与液冷核心龙头：Q3 营收暴涨 +61%、预收款达 41.21 亿美元印证真需求，股价腰斩 -51% 后预期市盈率回落至 19.6 倍，基准上涨空间 +19.4%（乐观 +62.7%）",
    blurb:
      "基于 2026 年 12 月 9 日收盘价 $185.03、Q3 财报及 10 月 27 日收购 UIG 公告，用大白话拆清维谛技术的四笔明账：① 逐项核对 43.13 亿美元 Q3 利润表（而且不把员工发股票的钱剔除美化利润）；② 追踪全年四个季度营收和利润率一路爬坡；③ 横评全球 7 家电力散热巨头看谁最有性价比；④ 算清收购后的真实负债与对赌欠款，给出 $124 / $221 / $301 三档目标价。",
  },
  en: {
    title: "Vertiv (VRT): $4.12B Deferred Backlog, 800 VDC Moat & -51% Pullback",
    stance: "Class A physical AI bottleneck: +61% Q3 sales and $4.12B deferred revenue prove structural demand, making 19.6x FY27E after a -51% drop an attractive +19%–63% setup",
    blurb:
      "Anchored to Dec 9's $185.03 close, Q3 10-Q, and Oct 27's UIG deal: zero-diff $4,312.8M P&L (keeping SBC inside Non-GAAP), Q1–Q4E ramp combo chart, 7-peer valuation scatter, 800 VDC & liquid cooling ($3.25M–$3.75M/MW) compare, pro-forma net debt & earnout waterfall bridge, and $124/$221/$301 scenarios.",
  },
  chapters: [
    // 1. One-Page Verdict (thesis)
    {
      id: "verdict",
      released: true,
      layout: "thesis",
      source: "Vertiv Q3 2026 Form 10-Q（截至 2026-09-30）、10/27 UIG 收购公告；收盘价截至 2026-12-09 ($185.03)",
      zh: {
        title: "一页结论：给 AI 机房“通电降温”的硬核龙头，腰斩后跌出 19.6 倍性价比",
        stance: "综合质量 4.1/5.0：订单暴涨和 800 伏高压直流技术壁垒没破，-51.3% 大跌主要是挤泡沫与消化收购，基准目标 $221（+19.4%）",
        summary:
          "大家都在盯 AI 芯片大战，但真正帮数据中心“通上高压电、浇水降高温”的维谛技术（Vertiv）正在闷声印钞：2026 年 Q3 营收同比大涨 +61.2%（不靠并购的内生增速也有 +55%）至 43.13 亿美元（$43.13 亿），前 9 个月客户预付定金（流动递延收入）暴增 +127.1% 到 41.21 亿美元。股价从 5 月高点 $379.94 腰斩到 $185.03（稀释总市值 726.6 亿美元，含债企业价值 733.3 亿美元），按我们保守估算的 2027 年每股盈利 $9.43 算，市盈率仅 19.6 倍（按华尔街共识 $9.95 算更只有 18.6 倍）。",
        points: [
          {
            judge: "核心判断一：不是拼价格的机柜厂，是收满 41.21 亿美元定金的“机房水电煤”",
            contrast: {
              left: "41.21 亿美元",
              leftLabel: "Q3 客户预付定金（9 个月暴增 +127.1%）",
              right: "325–375 万美元",
              rightLabel: "每兆瓦 800 伏直流 + 液冷配套单价",
            },
            anchor:
              "云大厂直接掏真金白银付定金抢产能，推动维谛 9 个月流动递延收入从 18.15 亿美元飙升至 41.21 亿美元；2026 下半年起，英伟达新一代 Vera Rubin 芯片机柜转向 800 伏高压直流（800 VDC）和直接芯片液冷，每兆瓦设备价值量跳升到 325 万–375 万美元，2030 年对应行业市场空间（TAM）直指 750 亿美元。",
            so: "巨额预付款封死了短期“订单造假”的担忧，但估值时不能把这笔现金当成公司白赚的闲钱重复加回（因为这钱还要用来交货）。",
          },
          {
            judge: "核心判断二：利润表很老实——不剔除员工发股票费用，股本几乎没摊薄",
            contrast: {
              left: "25.20% 营业利润率",
              leftLabel: "Q3 调整后主业利润率（已扣员工股权激励）",
              right: "19.6 倍 2027 年市盈率",
              rightLabel: "保守每股盈利 $9.43（华尔街预期 $9.95）",
            },
            anchor:
              "很多美股科技公司算“调整后利润”时，喜欢把给员工发的股票奖金（股权激励费用 SBC）剔掉来美化业绩；但维谛调整后每股盈利 $2.21 只剔除了收购摊销（6,530 万美元）、对赌重估（3,410 万美元）和交易费（370 万美元），老老实实保留了股权激励费用（Q3 1,970 万美元 / 前 9 个月 5,050 万美元），且总股本同比仅微增 +0.46% 至 3.9268 亿股。",
            so: "利润含金量远超同行，19.6 倍的远期市盈率甚至比增速更慢的伊顿（20.2–23.8 倍）和思源电气（24–26.6 倍）还要便宜。",
          },
          {
            judge: "核心判断三：收购加负债 + 过度依赖北美大厂是两大隐忧，分批买更稳妥",
            contrast: {
              left: "6.7 亿 + 8.4 亿美元",
              leftLabel: "收购 UIG 后净负债 + 对赌奖金折现",
              right: "$212.75 加权期望价",
              rightLabel: "综合上涨空间 +15.0%（基准 $221 / +19.4%）",
            },
            anchor:
              "10 月 27 日花 14.5 亿美元现金收购工程商 UIG（另附最高 11.5 亿美元业绩达标奖金），让公司从原本 +7.8 亿美元净现金变成 -6.7 亿美元净负债，再加上之前收购的液冷清洗商 PurgeRite，两笔对赌上限合计 14 亿美元（按 60% 概率预扣 -8.4 亿美元）。同时美洲区占总营收 69.3%，一旦北美云巨头放缓机房投资，股价波动会很剧烈。",
            so: "现价 $185 可以留底仓看温和修复，真正更有安全边际的重仓买入区在 $150–$170（不到 18 倍 2027 年盈利），若毛利率或预收款失守红线果断止损。",
          },
        ],
        footnotes: [
          { id: "1", text: "截至 2026-12-09 收盘 $185.03（+3.45%，52 周区间 $147.82–$379.94，较 5 月高点回撤 -51.3%）；基本股本 3.8503 亿股、Q3 稀释股本 3.9268 亿股（稀释市值 726.6 亿美元）。" },
          { id: "2", text: "Q3 账面净现金 +7.832 亿美元（37.117 亿现金及短投 − 29.285 亿债务）；扣掉 10 月 27 日 UIG 首付 14.5 亿美元后，备考净债务为 6.668 亿美元（0.67B），备考企业价值 733.3 亿美元。" },
        ],
      },
      en: {
        title: "One-Page Verdict: AI's Physical Utility Core at 19.6x After a -51% Drop",
        stance: "6-Gene Score 4.1/5.0: +61% Q3 sales and $4.12B deferred revenue confirm structural demand—making 19.6x FY27E a disciplined +19% Base / +63% Bull setup",
        summary:
          "While investors obsess over silicon, the physical power-and-cooling layer is printing cash: Vertiv's Q3 2026 revenue surged +61.2% YoY (+55% organic) to $4,312.8M as current deferred revenue jumped +127.1% in 9 months to $4,120.5M. Down -51.3% from May's $379.94 peak to $185.03 ($72.66B diluted cap, $73.33B pro-forma EV), VRT trades at just 19.6x conservative FY27E EPS ($9.43 vs. Street $9.95).",
        points: [
          {
            judge: "Thesis #1: Not a generic rack builder—an AI utility holding $4.12B in prepayments",
            contrast: {
              left: "$4,120.5M",
              leftLabel: "Q3 current deferred rev (+127.1% in 9M)",
              right: "$3.25–3.75M",
              rightLabel: "800 VDC + liquid cooling content/MW",
            },
            anchor:
              "Hyperscalers are wiring upfront cash deposits, driving current deferred revenue from $1,814.7M to $4,120.5M in nine months. As H2 2026 shifts toward 800 VDC and direct-to-chip liquid cooling for Vera Rubin, content climbs to $3.25M–$3.75M/MW toward a $75B 2030 TAM.",
            so: "Prepaid backlog removes near-term order risk, though our SOTP avoids adding excess cash because deferred obligations cover cash balances.",
          },
          {
            judge: "Thesis #2: Clean Non-GAAP quality—SBC stays expensed with +0.46% dilution",
            contrast: {
              left: "25.20% OPM",
              leftLabel: "Q3 Adj. OPM (SBC included)",
              right: "19.6x FY27E",
              rightLabel: "Base EPS $9.43 (Street $9.95)",
            },
            anchor:
              "Vertiv's $2.21 Adjusted EPS excludes only acquisition amortization ($65.3M), contingent earnout revaluations ($34.1M), and M&A costs ($3.7M)—keeping SBC ($19.7M Q3 / $50.5M 9M) inside expenses while diluted shares grew just +0.46% YoY to 392.68M.",
            so: "Cleaner earnings than most US hardware peers, trading below Eaton (20.2x–23.8x) and Sieyuan (24x–26.6x) despite superior growth.",
          },
          {
            judge: "Thesis #3: UIG leverage & 69.3% Americas mix cap multiples—respect entry zones",
            contrast: {
              left: "$0.67B + $0.84B",
              leftLabel: "Pro-forma net debt + earnout PV",
              right: "$212.75 EV",
              rightLabel: "Prob-weighted +15.0% (Base $221)",
            },
            anchor:
              "Oct 27's UIG acquisition ($1.45B cash + up to $1.15B earnout) swings Q3's +$0.78B net cash into $0.67B pro-forma net debt alongside -$0.84B in discounted earnout liabilities (60% of $1.40B max). With Americas at 69.3% of sales, cloud CapEx scares hit VRT hard.",
            so: "Spot $185 offers steady upside (+19.4% Base), while $150–$170 (<18x FY27E) is the prime heavy-sizing zone.",
          },
        ],
        footnotes: [
          { id: "1", text: "Based on Dec 9, 2026 close of $185.03 (+3.45%; 52w $147.82–$379.94, -51.3% off May peak). Basic shares 385.03M; Q3 diluted 392.68M ($72.66B diluted cap)." },
          { id: "2", text: "Q3 reported net cash +$783.2M ($3,711.7M cash/ST inv − $2,928.5M debt); post-Oct 27 $1,450M UIG cash outlay, pro-forma net debt = $666.8M ($0.67B), Pro-Forma EV = $73.33B." },
        ],
      },
    },

    // 2. Zero-Diff Q3 2026 P&L Sheet (sheet)
    {
      id: "pnl-sheet",
      released: true,
      layout: "sheet",
      source: "Vertiv Q3 2026 Form 10-Q（截至 2026-09-30，三大区、GAAP→Adj 营业利润与净利全线 0.00 差额轧平）",
      zh: {
        title: "全口径利润表：Q3 卖出 43.13 亿美元，钱到底从哪儿赚来的？",
        stance: "美洲区大涨 +74.5% 扛起近七成营收（利润率 29.35%），调整后营业利润达 10.87 亿美元（利润率 25.20%），且不剔除股权激励",
        summary:
          "把维谛 Q3 2026 利润表一笔笔加起来：美洲、亚太、欧非中东三大区共卖了 $43.13 亿（43.13 亿美元），地区营业利润合计 $11.62 亿；扣掉总部开销 $7,510 万 得调整后营业利润 $10.87 亿（利润率 25.20%）；再扣掉并购摊销、对赌重估与交易费 $1.03 亿，正好等于账面法定（GAAP）营业利润 $9.84 亿（22.81%）——分毫不差。",
        sheet: {
          caption: "Q3 2026 维谛技术九行全口径利润表与区域拆解（单位：亿美元，逐项核对）",
          kpis: [
            { label: "Q3 总营收", value: "$43.13 亿", note: "同比 +61.2% · 内生 +55%", tone: "good" },
            { label: "Q3 账面毛利", value: "$16.43 亿", note: "毛利率 38.11% · 成本 $26.69 亿", tone: "good" },
            { label: "调整后营业利润", value: "$10.87 亿", note: "利润率 25.20% · 含 $1,970 万 股权激励", tone: "good" },
            { label: "调整后每股盈利", value: "$2.21", note: "账面净利 $7.64 亿 / 每股 $1.95", tone: "good" },
          ],
          headers: ["Q3 金额 (百万美元)", "营业利润率 / 占比", "核心驱动与大白话说明"],
          rows: [
            {
              label: "美洲区",
              badge: "+74.5% 主引擎",
              tone: "good",
              indent: 1,
              cells: [
                { text: "$29.89 亿", delta: "+74.5%", deltaTone: "good", tone: "good", align: "right" },
                { text: "29.35%", progress: 69, align: "right" },
                "占总营收 69.3%，营业利润 $8.77 亿，北美云巨头抢建液冷机房是最大推手",
              ],
            },
            {
              label: "亚太区",
              indent: 1,
              cells: [
                { text: "$7.79 亿", delta: "+49.9%", deltaTone: "good", align: "right" },
                { text: "16.99%", progress: 18, align: "right" },
                "占总营收 18.1%，营业利润 $1.32 亿，受益东南亚与印度数据中心扩建",
              ],
            },
            {
              label: "欧洲、中东与非洲区",
              indent: 1,
              cells: [
                { text: "$5.45 亿", delta: "+23.0%", deltaTone: "good", align: "right" },
                { text: "27.96%", progress: 13, align: "right" },
                "占总营收 12.6%，营业利润 $1.52 亿，电网紧张逼着当地改造高密度机房",
              ],
            },
            {
              label: "= 合并总营收",
              rowKind: "subtotal",
              cells: [
                { text: "$43.13 亿", delta: "+61.2%", deltaTone: "good", tone: "highlight", align: "right" },
                { text: "100.0%", align: "right" },
                "2,988.8 + 779.3 + 544.7 = 4,312.8（账目吻合）",
              ],
            },
            {
              label: "= 三大区合计营业利润",
              indent: 1,
              cells: [
                { text: "$11.62 亿", tone: "good", align: "right" },
                { text: "26.94%", align: "right" },
                "877.3 + 132.4 + 152.3 = 1,162.0（账目吻合）",
              ],
            },
            {
              label: "− 调整后总部与公共费用",
              indent: 1,
              cells: [
                { text: "-$7,510 万", align: "right" },
                { text: "-1.74%", align: "right" },
                "总部管理与研发平台开支（老实保留了 $1,970 万 Q3 员工股权激励费用）",
              ],
            },
            {
              label: "= 调整后营业利润 (主业核心)",
              badge: "真实主业标尺",
              tone: "good",
              rowKind: "subtotal",
              cells: [
                { text: "$10.87 亿", tone: "good", align: "right" },
                { text: "25.20%", progress: 25, align: "right" },
                "1,162.0 − 75.1 = 1,086.9；对应调整后每股盈利 $2.21",
              ],
            },
            {
              label: "− 收购摊销 / 对赌重估 / 交易费",
              badge: "非现金/一次性",
              tone: "warn",
              indent: 1,
              cells: [
                { text: "-$1.03 亿", tone: "warn", align: "right" },
                { text: "-2.39%", align: "right" },
                "无形资产摊销 $6,530 万 + 收购对赌公允变动 $3,410 万 + 并购交易费 $370 万",
              ],
            },
            {
              label: "= 账面法定营业利润 / 净利润",
              rowKind: "total",
              cells: [
                { text: "$9.84 亿 / $7.64 亿", tone: "highlight", align: "right" },
                { text: "22.81%", align: "right" },
                "1,086.9 − 103.1 = 983.8（账目吻合）；账面每股盈利 $1.95",
              ],
            },
          ],
          callout: {
            title: "现金流硬核印证：前 9 个月赚进 26.61 亿美元现金，自由现金流 22.30 亿美元",
            body: "2026 年前 9 个月经营现金流 $26.61 亿，减去建厂买设备（资本开支）$4.25 亿 与软件投入 $530 万，调整后自由现金流高达 $22.3 亿（全年指引冲刺 27 亿美元），靠自己造血就能支撑扩产和消化收购。",
            tone: "tip",
          },
        },
      },
      en: {
        title: "Zero-Diff P&L: $4,312.8M Q3 Revenue & Regional Profit Split",
        stance: "Americas (+74.5% YoY) drives 69.3% of sales at 29.35% OPM; Adjusted OP reaches $1,086.9M (25.20%) with SBC kept in expenses",
        summary:
          "Every line reconciles to the tenth of a million: Americas, APAC, and EMEA sum to $4,312.8M sales and $1,162.0M segment OP. Less $75.1M adjusted corporate cost yields $1,086.9M Adjusted OP (25.20%); deducting $103.1M in amortization, earnouts, and M&A fees lands on $983.8M GAAP OP (22.81%)—0.00 diff.",
        sheet: {
          caption: "Q3 2026 Vertiv 9-Row Zero-Diff P&L & Regional Reconciliation ($M, 0.00 diff)",
          kpis: [
            { label: "Q3 Total Revenue", value: "$4,312.8M", note: "+61.2% YoY · +55% organic", tone: "good" },
            { label: "Q3 GAAP Gross Profit", value: "$1,643.4M", note: "38.11% GM · COGS $2,669.4M", tone: "good" },
            { label: "Adjusted OP", value: "$1,086.9M", note: "25.20% OPM · Incl. $19.7M SBC", tone: "good" },
            { label: "Adjusted EPS", value: "$2.21", note: "GAAP NI $764.5M / $1.95 EPS", tone: "good" },
          ],
          headers: ["Q3 ($M)", "Margin / Mix", "Drivers & Accounting Notes"],
          rows: [
            {
              label: "Americas",
              badge: "+74.5% Engine",
              tone: "good",
              indent: 1,
              cells: [
                { text: "$2,988.8M", delta: "+74.5%", deltaTone: "good", tone: "good", align: "right" },
                { text: "29.35% OPM", progress: 69, align: "right" },
                "69.3% of sales; $877.3M OP powered by US hyperscale liquid-cooling rollouts",
              ],
            },
            {
              label: "APAC",
              indent: 1,
              cells: [
                { text: "$779.3M", delta: "+49.9%", deltaTone: "good", align: "right" },
                { text: "16.99% OPM", progress: 18, align: "right" },
                "18.1% of sales; $132.4M OP on Southeast Asia & India AI campus builds",
              ],
            },
            {
              label: "EMEA",
              indent: 1,
              cells: [
                { text: "$544.7M", delta: "+23.0%", deltaTone: "good", align: "right" },
                { text: "27.96% OPM", progress: 13, align: "right" },
                "12.6% of sales; $152.3M OP led by grid-constrained high-density retrofits",
              ],
            },
            {
              label: "= Total Net Sales",
              rowKind: "subtotal",
              cells: [
                { text: "$4,312.8M", delta: "+61.2%", deltaTone: "good", tone: "highlight", align: "right" },
                { text: "100.0%", align: "right" },
                "2,988.8 + 779.3 + 544.7 = 4,312.8 (0.00 diff)",
              ],
            },
            {
              label: "= Segment Operating Profit",
              indent: 1,
              cells: [
                { text: "$1,162.0M", tone: "good", align: "right" },
                { text: "26.94%", align: "right" },
                "877.3 + 132.4 + 152.3 = 1,162.0 (0.00 diff)",
              ],
            },
            {
              label: "− Adj. Corporate & Other",
              indent: 1,
              cells: [
                { text: "-$75.1M", align: "right" },
                { text: "-1.74%", align: "right" },
                "Corporate & shared R&D platform (retains $19.7M Q3 SBC expense)",
              ],
            },
            {
              label: "= Adjusted Operating Profit",
              badge: "Core Anchor",
              tone: "good",
              rowKind: "subtotal",
              cells: [
                { text: "$1,086.9M", tone: "good", align: "right" },
                { text: "25.20%", progress: 25, align: "right" },
                "1,162.0 − 75.1 = 1,086.9; translates to $2.21 Adjusted EPS",
              ],
            },
            {
              label: "− Amort / Earnout / M&A",
              badge: "Non-Cash/1x",
              tone: "warn",
              indent: 1,
              cells: [
                { text: "-$103.1M", tone: "warn", align: "right" },
                { text: "-2.39%", align: "right" },
                "Intangibles amort $65.3M + contingent earnout $34.1M + M&A fees $3.7M",
              ],
            },
            {
              label: "= GAAP OP / Net Income",
              rowKind: "total",
              cells: [
                { text: "$983.8M / $764.5M", tone: "highlight", align: "right" },
                { text: "22.81% OPM", align: "right" },
                "1,086.9 − 103.1 = 983.8 (0.00 diff); GAAP diluted EPS $1.95",
              ],
            },
          ],
          callout: {
            title: "Cash Conversion Proof: $2,660.6M 9M OCF & $2,230.3M Adjusted FCF",
            body: "Through 9M 2026, Vertiv generated $2,660.6M in operating cash flow less $425.0M CapEx and $5.3M capitalized software = $2,230.3M Adjusted FCF (tracking $2.7B full-year guidance), funding organic capacity and M&A integration.",
            tone: "tip",
          },
        },
      },
    },

    // 3. Quarterly Ramp Combo Chart (chart: combo)
    {
      id: "ramp-combo",
      released: true,
      layout: "chart",
      chart: "combo",
      source: "Vertiv Q1–Q3 2026 财报与 Q4 2026 官方指引（FY26E 营收 $14,650M、Adj OP $3,515M、Adj EPS $7.15）",
      zh: {
        title: "2026 全年逐季加速：单季营收冲破 44 亿美元，利润率站上 25.8%",
        stance: "从 Q1 的 26.5 亿美元（利润率 20.8%）一路爬坡到 Q4 指引的 44.1 亿美元（25.8%），全年营收 146.5 亿美元（+43.2%）",
        summary:
          "2026 年四个季度直观展示了“越卖越赚钱”的规模效应：单季营收从 Q1 的 $26.5 亿 一路攀升到 Q3 的 $43.13 亿 和 Q4 指引的 $44.13 亿；更亮眼的是，随着高毛利液冷占比提升，调整后营业利润率同步从 20.8% 跳涨到 25.8%，把全年调整后每股盈利推到 $7.15（Q1 $1.17 → Q2 $1.52 → Q3 $2.21 → Q4 指引 $2.25）。",
        comboChart: {
          caption: "2026 年四个季度总营收（左轴柱状，百万美元 $M）vs 调整后营业利润率（右轴折线，%）",
          categories: ["2026 Q1", "2026 Q2", "2026 Q3", "2026 Q4(指引)"],
          barName: "单季总营收 ($M)",
          barValues: [2649.8, 3274.0, 4312.8, 4413.4],
          barSuffix: "M",
          lineName: "调整后营业利润率 (%)",
          lineValues: [20.79, 22.59, 25.20, 25.77],
          lineSuffix: "%",
        },
        appendix: {
          title: "展开核对：2026–2027 年保守盈利预测明细",
          intro: "从 2026 年全年指引出发，保守推演 2027 年的营收、利润与现金流：",
          items: [
            { label: "2026 全年预期合计", value: "营收 146.5 亿美元 (+43.2%) / 每股盈利 $7.15", note: "调整后营业利润 35.15 亿美元（利润率 24.0%），调整后自由现金流指引约 27 亿美元" },
            { label: "2027 基准预测 (+30%)", value: "营收 190.5 亿美元 / 每股盈利 $9.43", note: "调整后营业利润 49.15 亿美元（利润率 25.8%，提升 1.8 个百分点）、净利 37.23 亿美元、稀释股本 3.95 亿股（比华尔街共识 $9.95 保守留出 -5.2% 缓冲）" },
            { label: "客户预付款蓄水池", value: "18.15 亿 → 41.21 亿美元 (+127.1%)", note: "9 个月预收锁单暴增 23.1 亿美元，直接锁定未来 3–4 个季度的交货能见度" },
          ],
        },
      },
      en: {
        title: "2026 Quarterly Ramp: Scaling Past $4.4B/Q & 25.8% Operating Margin",
        stance: "Quarterly sales climb from $2.65B (20.8% OPM) in Q1 to $4.41B (25.8% OPM) guided in Q4, lifting FY26E sales +43.2% to $14,650M",
        summary:
          "Across 2026, operating leverage accelerates alongside liquid cooling mix: revenue steps up from $2,649.8M in Q1 and $3,274.0M in Q2 to $4,312.8M in Q3 and $4,413.4M guided for Q4, expanding Adjusted OPM by ~500 bps to 25.8% and driving FY26E Adjusted EPS to $7.15 ($1.17 / $1.52 / $2.21 / $2.25).",
        comboChart: {
          caption: "FY26 Q1–Q4E Quarterly Revenue (Left Bars, $M) vs. Adjusted Operating Margin (Right Line, %)",
          categories: ["Q1 2026", "Q2 2026", "Q3 2026", "Q4 2026E"],
          barName: "Quarterly Revenue",
          barValues: [2649.8, 3274.0, 4312.8, 4413.4],
          barSuffix: "M",
          lineName: "Adj. Operating Margin",
          lineValues: [20.79, 22.59, 25.20, 25.77],
          lineSuffix: "%",
        },
        appendix: {
          title: "FY26E–FY27E Base Forecast Anchors",
          intro: "Conservative FY27E progression built off the FY26E baseline:",
          items: [
            { label: "FY26E Full-Year Sum", value: "Rev $14,650M (+43.2%) / EPS $7.15", note: "Adj OP $3,515.0M (24.0% OPM); Adjusted FCF guided at ~$2.7B" },
            { label: "FY27E Base (+30% YoY)", value: "Rev $19.05B / Adj EPS $9.43", note: "Adj OP $4.915B (25.8% OPM, +180 bps), Adj NI $3.723B on 395.0M shares (-5.2% below Street $9.95)" },
            { label: "Current Deferred Revenue", value: "$1,814.7M → $4,120.5M (+127.1%)", note: "+$2.31B 9-month prepayment surge gives high visibility into next 3–4 quarters" },
          ],
        },
      },
    },

    // 4. Global Power & Thermal 7-Peer Scatter (chart: scatter)
    {
      id: "peer-scatter",
      released: true,
      layout: "chart",
      chart: "scatter",
      source: "Vertiv、GE Vernova、Eaton、Schneider Electric、nVent、思源电气、长江电力截至 2026-12-09 公开估值",
      zh: {
        title: "全球电力与散热 7 巨头横评：19.6 倍的维谛性价比排第一",
        stance: "对比 GE Vernova（31.5 倍）、伊顿（20.2–23.8 倍）和思源电气（24–26.6 倍），维谛增速最快（+30%–43%）但标价仅 19.6 倍",
        summary:
          "把全球 AI 电力和散热产业链的 7 家代表公司放到同一张图里比“涨得快不快”（横轴营收增速）和“买着贵不贵”（纵轴远期市盈率）：GE Vernova 靠 1,970 亿美元在手订单拿到 31.5 倍高估值，A 股出海龙头思源电气也在 24–26.6 倍；而经历 -51% 大跌的维谛技术，落在增速最快、市盈率却仅 19.6 倍的高性价比位置。",
        scatterChart: {
          caption: "全球电力与散热 7 巨头对比：近端营收增速预期（横轴 %）vs 远期市盈率（纵轴 倍，截至 2026-12-09）",
          xLabel: "近端营收增速预期 (%)",
          xSuffix: "%",
          yLabel: "远期市盈率 (P/E，倍)",
          ySuffix: "x",
          xMid: 15,
          yMid: 23,
          quadrants: ["高增长高溢价", "低增长高防御", "传统低估区", "高增速高性价比"],
          points: [
            { label: "维谛技术 (VRT)", x: 30.0, y: 19.6, size: 73, highlight: true, note: "市值 727 亿美元 · 2026 年 +43% / 2027 预期 +30% · 保守 19.6 倍（华尔街预期 18.6 倍）" },
            { label: "GE Vernova (GEV)", x: 22.0, y: 31.5, size: 100, note: "市值 1,930 亿美元 · 在手订单 1,970 亿美元 · 燃气轮机+电网 31.5 倍" },
            { label: "伊顿 (Eaton)", x: 11.0, y: 22.0, size: 80, note: "市值 1,277 亿美元 · 北美配电核心巨头 · 20.2–23.8 倍" },
            { label: "施耐德 (SU.PA)", x: 10.0, y: 18.5, size: 85, note: "市值 1,395 亿欧元 · 欧洲与全球楼宇配电 · 18–19 倍" },
            { label: "思源电气 (002028)", x: 24.0, y: 25.3, size: 22, note: "市值 848 亿元 · 变压器与高压开关出海龙头 · 24–26.6 倍" },
            { label: "nVent (NVT)", x: 14.0, y: 16.5, size: 28, note: "市值 185 亿美元 · 机柜外壳与液冷连接件 · 15.7–17.2 倍" },
            { label: "长江电力 (600900)", x: 3.0, y: 23.5, size: 65, note: "市值 7,560 亿元 · 水电高股息压舱石 · 23.3–23.6 倍（股息 3.7–4.3%）" },
          ],
        },
      },
      en: {
        title: "7 Global Power & Thermal Giants: 19.6x Vertiv Leads Growth-to-Value",
        stance: "Versus GE Vernova (31.5x), Eaton (20.2x–23.8x), and Sieyuan (24x–26.6x), Vertiv delivers +30%–43% growth at just 19.6x",
        summary:
          "Plotting seven global grid and thermal leaders on growth vs. forward P/E highlights Vertiv's post-pullback asymmetry: GE Vernova commands 31.5x on a $197B backlog and Sieyuan trades at 24x–26.6x, while Vertiv sits in the sweet spot—highest top-line growth at 19.6x Base FY27E P/E.",
        scatterChart: {
          caption: "7 Global Power & Thermal Leaders: Near-Term Growth (x, %) vs. Forward P/E (y, x; Dec 9, 2026)",
          xLabel: "Near-Term Revenue Growth",
          xSuffix: "%",
          yLabel: "Forward P/E",
          ySuffix: "x",
          xMid: 15,
          yMid: 23,
          quadrants: ["High Growth / Premium", "Defensive Yield", "Mature Value", "High Growth / Mispriced"],
          points: [
            { label: "Vertiv (VRT)", x: 30.0, y: 19.6, size: 73, highlight: true, note: "$72.7B cap · FY26 +43% / FY27E +30% · 19.6x Base (18.6x Street)" },
            { label: "GE Vernova (GEV)", x: 22.0, y: 31.5, size: 100, note: "$193B cap · $197B backlog · Gas/grid leader at 31.5x" },
            { label: "Eaton (ETN)", x: 11.0, y: 22.0, size: 80, note: "$127.7B cap · US electrical giant · 20.2x–23.8x" },
            { label: "Schneider (SU.PA)", x: 10.0, y: 18.5, size: 85, note: "€139.5B cap · Global switchgear/UPS · 18x–19x" },
            { label: "Sieyuan (002028)", x: 24.0, y: 25.3, size: 22, note: "¥84.8B cap · Transformer export leader · 24x–26.6x" },
            { label: "nVent (NVT)", x: 14.0, y: 16.5, size: 28, note: "$18.5B cap · Enclosures & liquid joints · 15.7x–17.2x" },
            { label: "Yangtze Power", x: 3.0, y: 23.5, size: 65, note: "¥756B cap · Hydro dividend anchor · 23.3x–23.6x (3.7–4.3% yield)" },
          ],
        },
      },
    },

    // 5. 800 VDC + Liquid Cooling vs Legacy Air Cooling (compare)
    {
      id: "tech-shift",
      released: true,
      layout: "compare",
      source: "Vertiv 800 VDC 技术路线图、Vera Rubin 机柜功耗需求及 2030 $75B 行业 TAM 测算",
      zh: {
        title: "机房大换代：800 伏直流 + 液冷，凭什么把每兆瓦单价推到 375 万美元？",
        stance: "单个 AI 机柜功耗从 15 千瓦暴涨到 600 千瓦以上，旧空调彻底吹不动，维谛通吃从高压电源到芯片冷板/液冷分配单元的全套溢价",
        summary:
          "以前的数据中心靠精密空调吹冷风、用普通交流电（415V/480V）供电；但英伟达下一代 Vera Rubin 芯片机柜的发热量暴增 20–40 倍，铜线发热和风扇耗电已撞上物理天花板。2026 下半年起，新机房必须换装“800 伏高压直流供电 (800 VDC) + 直接芯片液冷（含液冷分配单元 CDU 与分液歧管）”，让维谛每兆瓦能赚到的设备价值量跃升至 325 万–375 万美元。",
        compare: {
          left: {
            name: "老一代：吹冷风 + 常规交流电 (415V/480V)",
            lines: [
              "单机柜功耗仅 10–30 千瓦，用机房精密空调吹冷风就能压住温度",
              "交流电转直流电层级多、损耗大，又粗又重的铜线挤占机柜空间",
              "技术门槛相对分散，普通机柜厂和区域空调厂都能分一杯羹",
              "每兆瓦电力与散热设备的单价显著低于新一代液冷机房",
            ],
          },
          right: {
            name: "新一代（2026 下半年起）：800 伏直流 + 芯片液冷",
            lines: [
              "单机柜功耗高达 120–600 千瓦以上，率先适配英伟达 Vera Rubin 集群",
              "800 伏高压直流电直达机柜，大幅减少电损耗与铜线用量",
              "维谛借收购 UIG（施工）与 PurgeRite（液冷管路清洗），把硬件卖成全套交钥匙工程",
              "每兆瓦价值量跃升至 325 万–375 万美元，面向 2030 年 750 亿美元行业大市场",
            ],
          },
        },
      
        deepDives: [
          {
            "tag": "机房大换代",
            "prompt": "800 伏高压直流 + 芯片液冷，凭什么让维谛单价飙到 375 万美元/兆瓦？",
            "summary": "核心结论：AI 机柜功耗从 15 千瓦暴涨到 600 千瓦以上，老空调彻底吹不动；维谛把供电和液冷做成“交钥匙工程”，单兆瓦价值量直接翻倍。",
            "points": [
              {
                "label": "物理天花板：风冷和 415V 交流电彻底过时",
                "value": "单机柜功耗 15 kW → 600 kW+",
                "text": "英伟达 Vera Rubin 机柜发热量暴涨 20–40 倍，继续用传统交流电和风冷，铜线会粗到塞不进机柜、风扇电费也吃不消。"
              },
              {
                "label": "全套打包卖：收购施工商 + 管路清洗变身交钥匙巨头",
                "value": "每兆瓦设备价值量 325 万–375 万美元",
                "text": "通过收购 UIG 和 PurgeRite，维谛不再只卖单台空调或电源，而是包揽 800 伏直流供电到芯片冷板液冷的全套方案。"
              },
              {
                "label": "行业大蛋糕：直指 2030 年 $750 亿大市场",
                "value": "率先绑定英伟达下一代集群标准",
                "text": "高门槛把普通机柜厂和小空调厂挡在门外，让维谛吃下 AI 基础设施换代最肥的一段溢价。"
              }
            ]
          }
        ],
      },
      en: {
        title: "Physics Shift: Why 800 VDC + Liquid Cooling Lifts Value to $3.25M–$3.75M/MW",
        stance: "Rack density jumping from 15 kW to 600 kW+ forces grid-to-chip architecture redesign—expanding Vertiv's content per megawatt",
        summary:
          "Traditional air-cooled rooms resemble home AC units; Vera Rubin AI factories pack 20–40x more power per rack, hitting copper-loss and fan-power walls. Starting H2 2026, 800 VDC power and direct-to-chip liquid cooling lift Vertiv's addressable value to $3.25M–$3.75M/MW toward a $75B 2030 TAM.",
        compare: {
          left: {
            name: "Legacy Air Cooling + 415V/480V AC",
            lines: [
              "10–30 kW rack density easily handled by CRAC/CRAH airflow",
              "Multi-stage AC/DC losses and bulky copper busbars crowd rack space",
              "Fragmented competition with lower switching barriers",
              "Significantly lower electrical and thermal dollar content per MW",
            ],
          },
          right: {
            name: "H2 2026+ 800 VDC + Liquid Cooling",
            lines: [
              "Supports 120 kW–600 kW+ racks ramping alongside Vera Rubin in H2 2026",
              "800 VDC delivery slashes conversion losses and copper weight",
              "UIG + PurgeRite expand Vertiv from CDU hardware to full-loop commissioning",
              "$3.25M–$3.75M/MW content toward a projected $75B 2030 TAM",
            ],
          },
        },
      },
    },

    // 6. Pro-Forma Net Debt & Earnout SOTP Bridge (bridge)
    {
      id: "uig-bridge",
      released: true,
      layout: "bridge",
      source: "Vertiv Q3 2026 Form 10-Q 资产负债表、10/27 UIG 收购协议及 PurgeRite 或有对赌附注",
      zh: {
        title: "收购 UIG 后的真实家底账：+7.8 亿净现金怎么变成 -15.1 亿真实负债？",
        stance: "算公司真实价值时，既不能把客户预付款当成自家闲钱，还得老实扣掉 6.7 亿净债和 8.4 亿对赌奖金折现",
        summary:
          "只看 Q3 财报封面，你会以为维谛账上还躺着 +7.83 亿美元净现金；但把 10 月 27 日收购 UIG 的现金首付和未来对赌欠款全算进来，账面立刻翻面：现金减有息债本是 +$7.83 亿，掏出 $14.5 亿 买下 UIG 后马上变成 -$6.67 亿 备考净负债；再加上 UIG 与 PurgeRite 最高 14 亿美元的业绩达标对赌奖金（按 60% 概率预扣 -$8.4 亿），估值时合计必须扣除 -$15.07 亿（约 15.1 亿美元）。",
        bridge: {
          caption: "维谛 Q3 账面现金 → 收购 UIG 后真实净负债与对赌扣除桥（单位：亿美元，3,711.7 − 2,928.5 − 1,450.0 − 840.0 = -1,506.8）",
          steps: [
            {
              label: "1. Q3 账面现金与短期投资",
              value: 3711.7,
              kind: "base",
              display: "$37.12 亿",
              note: "账上现金看着多，其实是客户提前打来的 $41.2 亿 预付款定金，估值时绝不能当成自由闲钱重复加回。",
            },
            {
              label: "2. − Q3 账面有息债务总额",
              value: -2928.5,
              kind: "sub",
              display: "-$29.29 亿",
              note: "扣完账面有息债，收购前 Q3 时点的表内净现金是 +$7.83 亿（7.83 亿美元）。",
            },
            {
              label: "3. − 10 月 27 日收购 UIG 现金首付",
              value: -1450.0,
              kind: "sub",
              display: "-$14.5 亿",
              note: "掏出 14.5 亿美元现金买下工程商 UIG 后，账面瞬间转为 -$6.67 亿（6.7 亿美元）备考净负债，备考企业总价值 733.3 亿美元。",
            },
            {
              label: "4. − UIG + PurgeRite 对赌奖金预扣",
              value: -840.0,
              kind: "sub",
              display: "-$8.4 亿",
              note: "两笔收购附带最高 14 亿美元业绩达标奖金（其中 UIG 最高 11.5 亿），按 60% 兑现概率折现预扣 -$8.4 亿。",
            },
            {
              label: "= 估值合计扣除的净债务与对赌",
              value: -1506.8,
              kind: "total",
              display: "-$15.07 亿",
              note: "合计扣除 -15.1 亿美元。从 2027 年主业合理企业价值 884.8 亿美元里扣掉后，得出合理总市值 869.7 亿美元（每股 $220.20）。",
            },
          ],
        },
      
        deepDives: [
          {
            "tag": "家底翻面",
            "prompt": "财报明明显示 +7.8 亿净现金，为什么收购 UIG 后要按 -15.1 亿净负债算？",
            "summary": "核心结论：账面现金里有 $41.2 亿是客户预付定金不能当闲钱，再掏 $14.5 亿现金买 UIG 并预扣 $8.4 亿对赌奖金，估值时必须老实扣掉 $15.1 亿。",
            "points": [
              {
                "label": "收购前假象：看似 +$7.83 亿净现金，实为客户定金",
                "value": "账面现金 $37.12 亿 · 客户预付款 $41.21 亿",
                "text": "客户抢货提前打来的预付款将来要交货履约，绝不能当成可以分给股东的自由现金。"
              },
              {
                "label": "现金首付落地：瞬间变成 -$6.67 亿备考净负债",
                "value": "收购 UIG 现金首付 -$14.50 亿",
                "text": "10 月 27 日掏出 14.5 亿美元现金完成收购，账面净现金立刻由正转负。"
              },
              {
                "label": "对赌奖金不能漏：按 60% 概率预扣 -$8.40 亿",
                "value": "合计估值扣除 -$15.07 亿",
                "text": "UIG 与 PurgeRite 附带最高 14 亿美元业绩对赌奖金，提前按六成概率折现扣掉，才能算出最扎实的合理股价 $220.20。"
              }
            ]
          }
        ],
      },
      en: {
        title: "Post-UIG Balance-Sheet Bridge: From +$0.78B Net Cash to -$1.51B SOTP Deduction",
        stance: "SOTP adds zero excess cash (offset by $4.12B deferred revenue) and deducts both $0.67B pro-forma net debt and $0.84B earnout PV",
        summary:
          "Headline Q3 filings show +$783.2M in net cash, but Oct 27's UIG acquisition shifts the picture: paying $1,450.0M upfront flips Vertiv to -$666.8M pro-forma net debt ($73.33B EV), and discounting $1.40B in max UIG+PurgeRite earnouts at 60% adds another -$840.0M deduction.",
        bridge: {
          caption: "Vertiv Q3 → Post-UIG Net Debt & Earnout Deduction Bridge ($M; 3,711.7 − 2,928.5 − 1,450.0 − 840.0 = -1,506.8)",
          steps: [
            {
              label: "1. Q3 Cash & ST Investments",
              value: 3711.7,
              kind: "base",
              display: "$3,711.7M",
              note: "Supported by $4,120.5M customer deferred revenue—not treated as free excess cash in SOTP.",
            },
            {
              label: "2. − Q3 Total Debt",
              value: -2928.5,
              kind: "sub",
              display: "-$2,928.5M",
              note: "Leaves +$783.2M (+$0.78B) reported Q3 net cash prior to Oct 27 M&A.",
            },
            {
              label: "3. − Oct 27 UIG Cash Outlay",
              value: -1450.0,
              kind: "sub",
              display: "-$1,450.0M",
              note: "Upfront cash consideration swings Vertiv to -$666.8M (-$0.67B) pro-forma net debt ($73.33B EV).",
            },
            {
              label: "4. − Discounted Earnout PV (60%)",
              value: -840.0,
              kind: "sub",
              display: "-$840.0M",
              note: "60% probability-weighted PV of $1.40B combined UIG ($1.15B) + PurgeRite earnout caps.",
            },
            {
              label: "= Total SOTP Debt & Earnout Cut",
              value: -1506.8,
              kind: "total",
              display: "-$1,506.8M",
              note: "Zero-diff exact (-$1.51B). Deducted from $88.48B FY27E EV to yield $86.97B equity ($220.20/sh).",
            },
          ],
        },
      },
    },

    // 7. Three-Scenario Valuation Ruler & Kill Switches (scenarios)
    {
      id: "valuation",
      released: true,
      layout: "scenarios",
      source: "Vertiv FY27E Base SOTP（$220.20）、三情景标尺（$124/$221/$301，锚定 $185.03）与 6 大跟踪 KPI",
      zh: {
        title: "三档目标价标尺、买入纪律与 5 条止损红线",
        stance: "基准目标 $221（+19.4%）、概率加权期望 $212.75（+15.0%）；现价 $185 可拿底仓，跌回 $150–$170 分批重仓更舒服",
        summary:
          "按我们保守估算的 2027 年基准业绩（营收 190.5 亿美元/+30%、调整后营业利润 49.15 亿美元/利润率 25.8%、每股盈利 $9.43），拆开各业务扣完负债和对赌得出合理价 $220.20/股（与基准 23.5 倍市盈率算出的 $221 几乎完全重合）。悲观情景下若北美云厂砍单、估值杀回 16 倍，股价可能回撤到 $124（-33.0%）；乐观情景下若 800 伏高压直流放量超预期、给到 28 倍估值，可上看 $301（+62.7%）。",
        formula: {
          title: "维谛技术合理价值计算公式（2027 年基准，按 3.95 亿股算）",
          expression: "每股合理价值 = (主业合理企业价值 884.8 亿美元 − 收购后净债 6.7 亿 − 对赌预扣 8.4 亿) ÷ 3.95 亿股 = $220.20",
          variables: [
            { symbol: "884.8 亿美元", meaning: "2027 年主业合理企业价值（不重复加回被客户预付款占用的现金）" },
            { symbol: "-15.1 亿美元", meaning: "收购 UIG 后的净债务 6.7 亿美元 + 按 60% 概率折现的 8.4 亿美元对赌奖金" },
            { symbol: "$212.75", meaning: "三档概率加权期望价（25%×$124 + 55%×$221 + 20%×$301），较现价 $185.03 有 +15.0% 空间" },
          ],
          note: "操作纪律：跌到 $150–$170（16–18 倍 2027 年盈利）分批重仓；$180–$195 拿着底仓观察；涨破 $260 分批止盈。",
        },
        scenarios: {
          caption: "未来 12–18 个月三档目标价标尺（锚定 2026-12-09 收盘价 $185.03）",
          cards: [
            {
              tag: "乐观情景 (20% 概率)",
              title: "800 伏直流 + 液冷出货加速，降息带动估值追平电气巨头",
              headline: "$301.00 / 股",
              tone: "bull",
              range: { min: 265, max: 315, scaleMax: 340, baseline: 185.03, baselineLabel: "现价 $185.03", unit: "$" },
              metrics: [
                { label: "2027 预期每股盈利", value: "$10.75" },
                { label: "目标市盈率", value: "28.0 倍" },
                { label: "潜在上涨空间", value: "+62.7%" },
              ],
              premise: "北美云巨头 2027 年资本开支继续上调，800 伏高压直流放量拉升毛利，每股盈利冲破 $10.75。",
              verdict: "业绩和估值一起涨，重新拿回 AI 基础设施核心溢价。",
            },
            {
              tag: "基准情景 (55% 概率)",
              title: "2027 年稳健增长 +30%，利润率站上 25.8%（对齐合理价 $220.2）",
              headline: "$221.00 / 股",
              tone: "base",
              range: { min: 195, max: 240, scaleMax: 340, baseline: 185.03, baselineLabel: "现价 $185.03", unit: "$" },
              metrics: [
                { label: "2027 预期每股盈利", value: "$9.43 (华尔街 $9.95)" },
                { label: "目标市盈率", value: "23.5 倍" },
                { label: "潜在上涨空间", value: "+19.4%" },
              ],
              premise: "UIG 收购顺利整合、预收款按期交货确认收入，估值温和向同行伊顿靠拢。",
              verdict: "稳扎稳打的复利路径，靠实打实的盈利增长赚取 +19.4% 回报。",
            },
            {
              tag: "悲观情景 (25% 概率)",
              title: "北美云大厂推迟交货 + 高利率压制，业绩估值双杀",
              headline: "$124.00 / 股",
              tone: "bear",
              range: { min: 105, max: 145, scaleMax: 340, baseline: 185.03, baselineLabel: "现价 $185.03", unit: "$" },
              metrics: [
                { label: "2027 预期每股盈利", value: "$7.75" },
                { label: "目标市盈率", value: "16.0 倍" },
                { label: "潜在下跌风险", value: "-33.0%" },
              ],
              premise: "美洲需求突然降温，加上 UIG 整合拖累利润率下滑，估值跌回传统工业股的 16 倍。",
              verdict: "紧盯预收款和利润率两条红线，一旦连续去库存马上减仓避险。",
            },
          ],
          gauges: {
            title: "每个季度必须盯紧的 5 个核心指标与止损红线",
            items: [
              { index: "01", label: "客户预付款蓄水池", signal: "盯住 41.21 亿美元流动递延收入能否稳在高位，若连续两季环比骤降超 15% 说明需求见顶" },
              { index: "02", label: "25% 调整后营业利润率防线", signal: "验证 25.2%→25.8% 的提升趋势，若连续两季跌破 21% 说明收购整合失控或爆发价格战" },
              { index: "03", label: "800 伏高压直流下半年交付", signal: "紧盯 2026 下半年配套英伟达 Vera Rubin 机柜的实际出货放量进度" },
              { index: "04", label: "UIG 整合与自由现金流还债", signal: "核对全年 27 亿美元自由现金流能否兑现，以及 6.7 亿美元净债是否快速减少" },
              { index: "05", label: "北美云巨头资本开支指引", signal: "公司 69.3% 营收靠美洲，每年 1 月北美四大云厂的机房预算是最直接的风向标" },
            ],
          },
        },
      
        deepDives: [
          {
            "tag": "估值与买点",
            "prompt": "现价 $185 的维谛贵不贵？什么价位适合重仓？",
            "summary": "核心结论：扣完负债和对赌后 2027 基准合理价在 $220–$221（+19.4%）；现价 $185 可以留底仓，但等市场波动回踩 $150–$170 重仓赔率最舒服。",
            "points": [
              {
                "label": "双尺重合：拆业务 $220.20 vs. 市盈率 $221",
                "value": "2027 预期每股盈利 $9.43 × 23.5 倍",
                "text": "主业合理企业价值 $884.8 亿扣掉 $15.1 亿净债与对赌，除以 3.95 亿股得 $220.20，两套算法高度一致。"
              },
              {
                "label": "三档赔率：加权期望 $212.75（+15.0%）",
                "value": "悲观 $124（-33%）· 乐观 $301（+62.7%）",
                "text": "一旦北美云巨头砍资本开支、估值杀回 16 倍就会回撤三成，所以仓位节奏必须留后手。"
              },
              {
                "label": "操作纪律：分档击球不追高",
                "value": "$150–$170 重仓 · >$260 分批止盈",
                "text": "跌进 16–18 倍区间闭眼加仓，现价 $180–$195 拿着底仓看 800 伏液冷放量即可。"
              }
            ]
          }
        ],
      },
      en: {
        title: "Three-Scenario Valuation Ruler, Strike Zones & Kill Switches",
        stance: "Base $221 (+19.4%), Prob-Weighted $212.75 (+15.0%); steady hold at $185 with $150–$170 as the prime left-side buy zone",
        summary:
          "Built on conservative FY27E Base ($19.05B rev +30%, $4.915B Adj OP / 25.8%, $9.43 Adj EPS), deduplicated SOTP lands at $220.20/sh—matching Base ($9.43 × 23.5x = $221). Bear stress tests 16x on slower US cloud CapEx ($124, -33.0%), while Bull values 800 VDC upside at 28x ($301, +62.7%).",
        formula: {
          title: "Deduplicated FY27E Base SOTP Formula (395.0M shares)",
          expression: "Value/sh = (Core EV $88.48B − Pro-Forma Net Debt $0.67B − Earnout PV $0.84B) ÷ 395.0M = $220.20",
          variables: [
            { symbol: "$88.48B", meaning: "FY27E Core Enterprise Value (zero cash add-back given $4.12B deferred revenue)" },
            { symbol: "-$1.51B", meaning: "Post-UIG pro-forma net debt $0.67B + 60%-discounted earnout PV $0.84B" },
            { symbol: "$212.75", meaning: "Probability-weighted target (25%×$124 + 55%×$221 + 20%×$301), +15.0% vs. $185.03" },
          ],
          note: "Entry discipline: $150–$170 heavy left-side buy (16x–18x FY27E); $180–$195 core hold; >$260 trim.",
        },
        scenarios: {
          caption: "12–18 Month Target Price Ruler (anchored to Dec 9, 2026 close $185.03)",
          cards: [
            {
              tag: "Bull Case (20%)",
              title: "800 VDC + liquid cooling accelerate; lower yields restore premium multiple",
              headline: "$301.00 / sh",
              tone: "bull",
              range: { min: 265, max: 315, scaleMax: 340, baseline: 185.03, baselineLabel: "Spot $185.03", unit: "$" },
              metrics: [
                { label: "FY27E Adj. EPS", value: "$10.75" },
                { label: "Target Forward P/E", value: "28.0x" },
                { label: "Price Upside", value: "+62.7%" },
              ],
              premise: "Hyperscalers raise 2027 CapEx again as 800 VDC lifts margins and drives EPS past $10.75.",
              verdict: "Earnings and multiple re-rating restore AI physical-monopoly valuation.",
            },
            {
              tag: "Base Case (55%)",
              title: "+30% FY27 growth with 25.8% OPM (aligned with $220.20 SOTP)",
              headline: "$221.00 / sh",
              tone: "base",
              range: { min: 195, max: 240, scaleMax: 340, baseline: 185.03, baselineLabel: "Spot $185.03", unit: "$" },
              metrics: [
                { label: "FY27E Adj. EPS", value: "$9.43 (Street $9.95)" },
                { label: "Target Forward P/E", value: "23.5x" },
                { label: "Price Upside", value: "+19.4%" },
              ],
              premise: "Smooth UIG integration, steady backlog conversion, and multiple alignment toward Eaton.",
              verdict: "Reliable compounding path delivering +19.4% without heroic assumptions.",
            },
            {
              tag: "Bear Case (25%)",
              title: "US cloud pushouts + rate pressure compress both EPS and multiple",
              headline: "$124.00 / sh",
              tone: "bear",
              range: { min: 105, max: 145, scaleMax: 340, baseline: 185.03, baselineLabel: "Spot $185.03", unit: "$" },
              metrics: [
                { label: "FY27E Adj. EPS", value: "$7.75" },
                { label: "Target Forward P/E", value: "16.0x" },
                { label: "Downside Risk", value: "-33.0%" },
              ],
              premise: "Americas slowdown plus UIG integration drag compress margins and reset VRT to 16x cyclical industrial pricing.",
              verdict: "Honor deferred-revenue and margin Kill Switches strictly if backlog cracks.",
            },
          ],
          gauges: {
            title: "5 Mandatory Quarterly KPI Gauges & Kill Switches",
            items: [
              { index: "01", label: "Current Deferred Revenue", signal: "Track $4,120.5M backlog; two quarters of >15% sequential drop signals demand cliff" },
              { index: "02", label: "Adjusted OPM 25% Floor", signal: "Confirm 25.2%→25.8% trajectory; two quarters <21% triggers Kill Switch" },
              { index: "03", label: "800 VDC H2 2026 Rollout", signal: "Monitor commercial shipments paired with Vera Rubin high-density clusters" },
              { index: "04", label: "UIG Integration & FCF", signal: "Verify FY26E $2.7B FCF and rapid paydown of $0.67B pro-forma net debt" },
              { index: "05", label: "US Hyperscaler CapEx", signal: "With 69.3% Americas mix, Jan cloud CapEx budgets serve as the leading gauge" },
            ],
          },
        },
      },
    },
  ],
};
