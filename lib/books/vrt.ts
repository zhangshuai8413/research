import type { Book } from "../types";

export const vrtBook: Book = {
  id: "vrt",
  shelf: "company",
  updated: "2026-12-10",
  frame: {
    zh: {
      title: "读 Vertiv（NYSE: VRT）先抓这三问",
      points: [
        "Q3 2026 营收暴增 +61.2% 至 $43.13 亿、9M 递延收入翻倍至 $41.21 亿，为何股价仍从 5 月高点 $379.94 腰斩 -51.3% 至 $185.03？",
        "随着 800 VDC 高压直流与液冷机柜（$3.25M–$3.75M/MW）在 H2 2026 起量，Vertiv 到底是高估值基建周期股，还是卡住 AI 物理水电煤脖子的长期复利核心？",
        "计入 10/27 UIG 收购（$14.5 亿现金 + 最高 $11.5 亿对赌）后，备考净债务 $6.7 亿与 -$8.4 亿对赌折现如何穿透 SOTP，何时进入安全击球区？",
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
    title: "Vertiv（VRT）：$4.12B 预收锁单、800 VDC 物理卡位与 -51% 黄金坑",
    stance: "A 级物理基础设施极核：Q3 营收 +61% 与 $4.12B 递延收入验证需求刚性，-51% 回撤后 19.6x FY27E 具备 +19% 至 +63% 修复赔率",
    blurb:
      "基于 2026-12-09 收盘 $185.03 与 Q3 10-Q/10/27 UIG 并购文件：零差额拆解 $4,312.8M 利润表与 SBC 不剔除的高含金量口径，双轴追踪 Q1→Q4E 业绩跃升，散点对标全球电力热管理七巨头，剖析 800 VDC/液冷 $3.25–3.75M/MW 单兆瓦价值跃升，现金与对赌债务桥穿透 UIG 并购账本，并给出 $124/$221/$301 三情景标尺。",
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
        title: "一页定调：AI“卖水电煤”第一极核，-51% 深蹲后的 19.6x 赔率",
        stance: "6 基因 4.1/5.0：订单暴涨与 800 VDC 技术壁垒未破，-51.3% 杀估值更多是利率压制与并购消化，基准看 $221（+19.4%）",
        summary:
          "当市场沉迷芯片算力战时，真正把 AI 机柜“通电降温”跑通的物理底座却在悄然印钞：Vertiv Q3 营收狂飙 +61.2%（内生 +55%）至 $4,312.8M，9 个月流动递延收入暴增 +127.1% 至 $4,120.5M。股价从 5 月高点 $379.94 腰斩至 $185.03（稀释市值 $72.66B，备考 EV $73.33B），对应我们保守 FY27E Base EPS $9.43 仅 19.6x（卖方共识 $9.95 仅 18.6x）。",
        points: [
          {
            judge: "核心判断一：不是讲故事的机柜厂，是收满 $41.21 亿预付款的“水电煤垄断者”",
            contrast: {
              left: "$4,120.5M",
              leftLabel: "Q3 流动递延收入（9M 暴增 +127.1%）",
              right: "$3.25–3.75M",
              rightLabel: "每 MW 800 VDC + 液冷单价",
            },
            anchor:
              "客户真金白银预付定金锁产能，9 个月流动递延收入从 $1,814.7M 飙升至 $4,120.5M；随着 H2 2026 转向 Vera Rubin 800 VDC 高压直流与直接芯片液冷，Vertiv 单兆瓦价值量跃升至 $3.25M–$3.75M/MW，2030 年对应行业 TAM 直指 $75B。",
            so: "预收账款暴增封杀了短期订单证伪风险，但 SOTP 中不额外加回多余现金（现金已被预收款负债覆盖）。",
          },
          {
            judge: "核心判断二：高含金量 Non-GAAP——SBC 不剔除且稀释放缓至 +0.46%",
            contrast: {
              left: "25.20% OPM",
              leftLabel: "Q3 调整后营利率（含 SBC）",
              right: "19.6x FY27E",
              rightLabel: "Base EPS $9.43（卖方 $9.95）",
            },
            anchor:
              "Vertiv 调整后 EPS $2.21 仅剔除并购摊销（$65.3M）、或有对价公允变动（$34.1M）与交易费（$3.7M），并不剔除股票激励费用（Q3 $19.7M / 9M $50.5M），且稀释股本同比仅微增 +0.46% 至 392.68M 股。",
            so: "盈利含金量远超多数美股硬件同业，19.6x 远期市盈率已低于电气同业伊顿（20.2–23.8x）与思源电气（24–26.6x）。",
          },
          {
            judge: "核心判断三：并购杠杆与客户集中度是唯二估值压制项，严守分层击球区",
            contrast: {
              left: "$0.67B + $0.84B",
              leftLabel: "UIG 后备考净债务 + 对赌负债现值",
              right: "$212.75 期望价",
              rightLabel: "概率加权 +15.0%（Base $221 / +19.4%）",
            },
            anchor:
              "10/27 斥资 $1.45B 现金收购 UIG（另附最高 $1.15B 对赌）使 Q3 原本 +$0.78B 净现金转为 -$0.67B 备考净债务，叠加 PurgeRite 最高 $1.40B 对赌上限按 60% 计提 -$0.84B；同时北美占营收 69.3%，云巨头 CapEx 任何风吹草动都会放大股价波动。",
            so: "现价 $185 具备温和正期望，最佳重仓击球区在 $150–$170 左侧（<18x FY27E），触发毛利/递延红线坚决止损。",
          },
        ],
        footnotes: [
          { id: "1", text: "截至 2026-12-09 收盘 $185.03（+3.45%，52 周 $147.82–$379.94，较 5 月峰值回撤 -51.3%）；基本股本 385.03M、Q3 稀释股本 392.68M（稀释市值 $72.66B）。" },
          { id: "2", text: "Q3 账面净现金 +$783.2M（$3,711.7M 现金及短投 − $2,928.5M 债务）；扣除 10/27 UIG 首付 $1,450M 后，备考净债务为 $666.8M（$0.67B），备考 EV = $73.33B。" },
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
        title: "零差额利润表：Q3 $43.13 亿营收与三大区盈利全景",
        stance: "美洲区 +74.5% 贡献八成盈利（29.35% 营利率），Adjusted OP 达 $10.87 亿（25.20%），且全口径不剔除 SBC",
        summary:
          "把 Vertiv Q3 2026 利润表拆到小数点后一位：美洲、亚太、EMEA 三大区合计营收 $4,312.8M、分部营业利润 $1,162.0M，扣减调整后总部费用 $75.1M 得 Adjusted OP $1,086.9M（25.20%），再扣无形资产摊销、或有对价重估与并购费用得 GAAP OP $983.8M（22.81%）——分毫不差。",
        sheet: {
          caption: "Q3 2026 Vertiv 九行零差额利润表与区域拆解（单位：$百万，0.00 差额）",
          kpis: [
            { label: "Q3 合并营收", value: "$4,312.8M", note: "+61.2% YoY · 内生 +55%", tone: "good" },
            { label: "Q3 GAAP 毛利", value: "$1,643.4M", note: "毛利率 38.11% · COGS $2,669.4M", tone: "good" },
            { label: "Adjusted OP", value: "$1,086.9M", note: "25.20% 营利率 · 含 $19.7M SBC", tone: "good" },
            { label: "Adjusted EPS", value: "$2.21", note: "GAAP NI $764.5M / $1.95 EPS", tone: "good" },
          ],
          headers: ["Q3 金额 ($M)", "营利率 / 占比", "核心驱动与口径说明"],
          rows: [
            {
              label: "美洲区 (Americas)",
              badge: "+74.5% 引擎",
              tone: "good",
              indent: 1,
              cells: [
                { text: "$2,988.8M", delta: "+74.5%", deltaTone: "good", tone: "good", align: "right" },
                { text: "29.35% OPM", progress: 69, align: "right" },
                "占营收 69.3%，分部营业利润 $877.3M，受北美超大规模机房液冷交付拉动",
              ],
            },
            {
              label: "亚太区 (APAC)",
              indent: 1,
              cells: [
                { text: "$779.3M", delta: "+49.9%", deltaTone: "good", align: "right" },
                { text: "16.99% OPM", progress: 18, align: "right" },
                "占营收 18.1%，分部营业利润 $132.4M，受益东南亚与印度数据中心扩建",
              ],
            },
            {
              label: "欧洲中东非洲 (EMEA)",
              indent: 1,
              cells: [
                { text: "$544.7M", delta: "+23.0%", deltaTone: "good", align: "right" },
                { text: "27.96% OPM", progress: 13, align: "right" },
                "占营收 12.6%，分部营业利润 $152.3M，电网受限下高密度改造需求稳健",
              ],
            },
            {
              label: "= 合并总营收",
              rowKind: "subtotal",
              cells: [
                { text: "$4,312.8M", delta: "+61.2%", deltaTone: "good", tone: "highlight", align: "right" },
                { text: "100.0%", align: "right" },
                "2,988.8 + 779.3 + 544.7 = 4,312.8（0.00 差额）",
              ],
            },
            {
              label: "= 三大区合计营业利润",
              indent: 1,
              cells: [
                { text: "$1,162.0M", tone: "good", align: "right" },
                { text: "26.94%", align: "right" },
                "877.3 + 132.4 + 152.3 = 1,162.0（0.00 差额）",
              ],
            },
            {
              label: "− 调整后总部与公共费用",
              indent: 1,
              cells: [
                { text: "-$75.1M", align: "right" },
                { text: "-1.74%", align: "right" },
                "含管理中枢与研发平台支出（已保留 $19.7M Q3 股权激励费用）",
              ],
            },
            {
              label: "= Adjusted Operating Profit",
              badge: "买方主标尺",
              tone: "good",
              rowKind: "subtotal",
              cells: [
                { text: "$1,086.9M", tone: "good", align: "right" },
                { text: "25.20%", progress: 25, align: "right" },
                "1,162.0 − 75.1 = 1,086.9；对应 Adjusted EPS $2.21",
              ],
            },
            {
              label: "− 摊销 / 对赌重估 / 并购费",
              badge: "非现金/一次性",
              tone: "warn",
              indent: 1,
              cells: [
                { text: "-$103.1M", tone: "warn", align: "right" },
                { text: "-2.39%", align: "right" },
                "无形资产摊销 $65.3M + 或有对价变动 $34.1M + 并购交易费 $3.7M",
              ],
            },
            {
              label: "= GAAP 营业利润 / 净利润",
              rowKind: "total",
              cells: [
                { text: "$983.8M / $764.5M", tone: "highlight", align: "right" },
                { text: "22.81% OPM", align: "right" },
                "1,086.9 − 103.1 = 983.8（0.00 差额）；GAAP 稀释 EPS $1.95",
              ],
            },
          ],
          callout: {
            title: "现金流铁证：9M 经营现金流 $26.61 亿，调整后 FCF $22.30 亿",
            body: "2026 年前 9 个月 Vertiv 实现经营现金流 $2,660.6M，扣除资本开支 $425.0M 及软件投入 $5.3M，调整后自由现金流高达 $2,230.3M（全年指引冲刺 $2.7B），真金白银支撑内生扩产与并购消化。",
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
        title: "2026 全年爬坡斜率：单季营收破 $44 亿与营利率突破 25.8%",
        stance: "从 Q1 的 $26.5 亿（20.8% OPM）一路阶梯跃升至 Q4E 的 $44.1 亿（25.8% OPM），全年营收 $146.5 亿（+43.2%）",
        summary:
          "2026 年四个季度清晰验证了规模效应与高密度产品放量：单季营收从 Q1 的 $2,649.8M 逐季抬升至 Q3 $4,312.8M 与 Q4 指引 $4,413.4M；更关键的是调整后营利率同步从 20.8% 跃升至 25.8%，推动全年 Adjusted EPS 达到 $7.15（Q1 $1.17 → Q2 $1.52 → Q3 $2.21 → Q4E $2.25）。",
        comboChart: {
          caption: "FY26 Q1–Q4E 单季总营收（左轴柱状，$M）vs. Adjusted 营业利润率（右轴折线，%）",
          categories: ["Q1 2026", "Q2 2026", "Q3 2026", "Q4 2026E"],
          barName: "单季总营收",
          barValues: [2649.8, 3274.0, 4312.8, 4413.4],
          barSuffix: "M",
          lineName: "Adj. 营业利润率",
          lineValues: [20.79, 22.59, 25.20, 25.77],
          lineSuffix: "%",
        },
        appendix: {
          title: "展开核对：FY26E–FY27E Base 财务预测锚点",
          intro: "从 FY26E 完美基座出发，保守推演 FY27E 盈利与自由现金流：",
          items: [
            { label: "FY26E 全年合计", value: "Rev $14,650M (+43.2%) / EPS $7.15", note: "Adj OP $3,515.0M（24.0% OPM），Adjusted FCF 指引 $2.7B" },
            { label: "FY27E Base 假设 (+30%)", value: "Rev $19.05B / Adj EPS $9.43", note: "Adj OP $4.915B（25.8% OPM，+180 bps）、Adj NI $3.723B、稀释股本 395.0M 股（较卖方共识 $9.95 保守留出 -5.2% 缓冲）" },
            { label: "流动递延收入蓄水池", value: "$1,814.7M → $4,120.5M (+127.1%)", note: "9 个月预收锁单暴增 $2.31B，直接锁定未来 3–4 个季度交付能见度" },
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
        title: "全球电力与热管理七巨头：19.6x Vertiv 享有最高增长性价比",
        stance: "对比 GE Vernova（31.5x）、伊顿（20.2–23.8x）与思源电气（24–26.6x），Vertiv 以 19.6x 估值提供 +30%–43% 领跑增速",
        summary:
          "把全球 AI 电力与散热产业链七家核心标的拉到同一张“远期营收增速 × 远期 P/E”坐标轴：GE Vernova 凭 $1,970 亿积压订单享 31.5x 高溢价，思源电气在 A 股出海逻辑下享 24–26.6x，而经历了 -51% 回撤的 Vertiv 落在增速最高、估值仅 19.6x 的高性价比区域。",
        scatterChart: {
          caption: "全球电力与热管理 7 巨头：近端增速预期（横轴 %）vs. 远期 P/E（纵轴 x，2026-12-09）",
          xLabel: "近端营收增速预期",
          xSuffix: "%",
          yLabel: "远期市盈率 P/E",
          ySuffix: "x",
          xMid: 15,
          yMid: 23,
          quadrants: ["高增长高溢价", "低增长高防御", "传统折价区", "高增速高性价比"],
          points: [
            { label: "Vertiv (VRT)", x: 30.0, y: 19.6, size: 73, highlight: true, note: "市值 $72.7B · FY26 +43% / FY27E +30% · 19.6x Base (18.6x 共识)" },
            { label: "GE Vernova (GEV)", x: 22.0, y: 31.5, size: 100, note: "市值 $193B · 积压订单 $197B · 燃机+电网 31.5x 溢价" },
            { label: "Eaton (ETN)", x: 11.0, y: 22.0, size: 80, note: "市值 $127.7B · 北美配电核心 · 20.2x–23.8x" },
            { label: "Schneider (SU.PA)", x: 10.0, y: 18.5, size: 85, note: "市值 €139.5B · 欧洲+全球楼宇配电 · 18x–19x" },
            { label: "思源电气 (002028)", x: 24.0, y: 25.3, size: 22, note: "市值 ¥84.8B · 变压器高压开关出海 · 24x–26.6x" },
            { label: "nVent (NVT)", x: 14.0, y: 16.5, size: 28, note: "市值 $18.5B · 机柜液冷连接件 · 15.7x–17.2x" },
            { label: "长江电力 (600900)", x: 3.0, y: 23.5, size: 65, note: "市值 ¥756B · 水电红利压舱 · 23.3x–23.6x (股息 3.7–4.3%)" },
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
        title: "物理代际跃迁：800 VDC + 液冷凭什么把单兆瓦价值量推向 $3.75M？",
        stance: "单机柜功耗从 15 kW 迈向 600 kW+ 逼出电网级架构重做，Vertiv 吃下从电源母线到冷板/CDU 的全套物理溢价",
        summary:
          "传统风冷机房就像老式家用空调配普通插线板；而 Vera Rubin 级别的 AI 工厂单柜功率密度暴增 20–40 倍，铜母线发热和风扇功耗逼近物理极限，迫使 H2 2026 起切换至 800 VDC 高压直流配电 + 直接芯片液冷（CDU/Manifold），单兆瓦可触达价值量跃升至 $3.25M–$3.75M/MW。",
        compare: {
          left: {
            name: "传统风冷 + 415V/480V AC 机房",
            lines: [
              "单机柜功率 10–30 kW，精密空调送风即可覆盖热密度",
              "多级 AC/DC 转换损耗高，铜缆粗重挤占机柜宝贵计算空间",
              "竞争门槛相对分散，白牌机柜与区域暖通厂均可分食",
              "单兆瓦电力+散热配套价值量显著低于次世代液冷机房",
            ],
          },
          right: {
            name: "H2 2026+ 800 VDC + 直接芯片液冷",
            lines: [
              "支撑 120 kW–600 kW+ 高密机柜，H2 2026 率先适配 Vera Rubin 集群",
              "800 VDC 高压直流直接进机柜，大幅减少降压转换损耗与铜用量",
              "Vertiv 联合 UIG 与 PurgeRite 打通设计、建设、CDU 与液冷管路清洗",
              "单兆瓦价值量跃升至 $3.25M–$3.75M/MW，锚定 2030 $75B 行业 TAM",
            ],
          },
        },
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
        title: "UIG 并购后的真实家底桥：+$7.8 亿净现金如何变成 -$15.1 亿折现净负债",
        stance: "SOTP 不认多余现金（被 $4.12B 递延收入覆盖），还必须严扣 $6.7 亿备考净债与 $8.4 亿对赌折现",
        summary:
          "如果不翻看 10 月 27 日 UIG 收购公告与附注，很容易误以为 Vertiv 账上还躺着 +$7.83 亿净现金。下桥用百万美元零差额穿透：账面现金减债务本是 +$783.2M，付掉 UIG 首期 $1,450.0M 现金后立刻转为 -$666.8M 备考净债务；再按 60% 兑现系数计提 UIG+PurgeRite 最高 $1.40B 对赌上限（-$840.0M），合计须在 SOTP 中扣除 -$1,506.8M。",
        bridge: {
          caption: "Vertiv Q3→UIG 备考净金融负债与或有对赌扣除零差额桥（单位：$M，3,711.7 − 2,928.5 − 1,450.0 − 840.0 = -1,506.8）",
          steps: [
            {
              label: "1. Q3 账面现金及短期投资",
              value: 3711.7,
              kind: "base",
              display: "$3,711.7M",
              note: "账面高现金实则对应 $4,120.5M 客户预付递延收入，因此 SOTP 严禁当作可自由分配超额现金加回。",
            },
            {
              label: "2. − Q3 账面有息债务总额",
              value: -2928.5,
              kind: "sub",
              display: "-$2,928.5M",
              note: "扣减全部有息债务后，Q3 时点表内净现金为 +$783.2M（$0.78B）。",
            },
            {
              label: "3. − 10/27 UIG 收购首期现金对价",
              value: -1450.0,
              kind: "sub",
              display: "-$1,450.0M",
              note: "UIG 并购现金首付 $1.45B 落地后，账面净头寸转为备考净债务 -$666.8M（-$0.67B），对应备考 EV $73.33B。",
            },
            {
              label: "4. − UIG + PurgeRite 对赌现值预扣",
              value: -840.0,
              kind: "sub",
              display: "-$840.0M",
              note: "UIG 最高 $1.15B + PurgeRite 合计最高 $1.40B 或有对赌，按 60% 概率折现扣除 -$0.84B。",
            },
            {
              label: "= SOTP 合计扣除净债务与对赌",
              value: -1506.8,
              kind: "total",
              display: "-$1,506.8M",
              note: "精确零差额轧平（-$1.51B）。由 FY27E Base EV $88.48B 扣减后得股权价值 $86.97B（$220.20/股）。",
            },
          ],
        },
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
        title: "三情景估值标尺、击球区纪律与 Kill Switch",
        stance: "基准 $221（+19.4%）、概率加权期望 $212.75（+15.0%）；现价温和偏多，$150–$170 左侧加码更从容",
        summary:
          "立足保守 FY27E Base（营收 $19.05B / +30%、Adj OP $4.915B / 25.8%、Adj EPS $9.43），按去重 SOTP 给到 $220.20/股（与 Base $9.43 × 23.5x = $221 高度吻合）。向下看云厂 CapEx 放缓时的 16x 熊市压测（$124，-33.0%），向上看 800 VDC 超预期放量的 28x 牛市重估（$301，+62.7%）。",
        formula: {
          title: "Vertiv 去重 SOTP 内在价值公式（FY27E Base，395.0M 股）",
          expression: "每股价值 = (主业 SOTP EV $88.48B − 备考净债 $0.67B − 对赌现值 $0.84B) ÷ 3.95 亿股 = $220.20",
          variables: [
            { symbol: "$88.48B", meaning: "FY27E 主业目标企业价值（不重复加回被递延收入覆盖的现金）" },
            { symbol: "-$1.51B", meaning: "UIG 后备考净债务 $0.67B + 按 60% 折现的 $0.84B 或有对赌负债" },
            { symbol: "$212.75", meaning: "概率加权期望价（25%×$124 + 55%×$221 + 20%×$301），相对 $185.03 为 +15.0%" },
          ],
          note: "击球纪律：$150–$170 左侧分批重仓（对应 FY27E 16x–18x）；$180–$195 中性底仓持有；>$260 兑现部分仓位。",
        },
        scenarios: {
          caption: "12–18 个月目标价区间标尺（锚定 2026-12-09 收盘 $185.03）",
          cards: [
            {
              tag: "乐观情景 Bull (20%)",
              title: "800 VDC + 液冷交付加速，利率回落驱动估值追平电气龙头",
              headline: "$301.00 / 股",
              tone: "bull",
              range: { min: 265, max: 315, scaleMax: 340, baseline: 185.03, baselineLabel: "现价 $185.03", unit: "$" },
              metrics: [
                { label: "FY27E Adj. EPS", value: "$10.75" },
                { label: "目标远期 P/E", value: "28.0x" },
                { label: "潜在上行空间", value: "+62.7%" },
              ],
              premise: "超大规模客户 2027 CapEx 再上修，800 VDC 放量带动单兆瓦毛利扩张，EPS 超预期冲破 $10.75。",
              verdict: "业绩与倍数双击，重返全球 AI 基建核心溢价阵营。",
            },
            {
              tag: "基准情景 Base (55%)",
              title: "FY27 稳健增长 +30%，营利率扩张至 25.8%（对齐 SOTP $220.2）",
              headline: "$221.00 / 股",
              tone: "base",
              range: { min: 195, max: 240, scaleMax: 340, baseline: 185.03, baselineLabel: "现价 $185.03", unit: "$" },
              metrics: [
                { label: "FY27E Adj. EPS", value: "$9.43 (Street $9.95)" },
                { label: "目标远期 P/E", value: "23.5x" },
                { label: "潜在上行空间", value: "+19.4%" },
              ],
              premise: "UIG 整合平滑推进、流动性递延收入按期确收，估值温和修复至伊顿区间。",
              verdict: "稳健复利路径，靠盈利兑现与温和估值修复赚取 +19.4% 回报。",
            },
            {
              tag: "悲观情景 Bear (25%)",
              title: "北美云厂推迟交货 + 利率高压，杀估值与盈利双压",
              headline: "$124.00 / 股",
              tone: "bear",
              range: { min: 105, max: 145, scaleMax: 340, baseline: 185.03, baselineLabel: "现价 $185.03", unit: "$" },
              metrics: [
                { label: "FY27E Adj. EPS", value: "$7.75" },
                { label: "目标远期 P/E", value: "16.0x" },
                { label: "潜在回撤风险", value: "-33.0%" },
              ],
              premise: "美洲需求增速骤降叠加 UIG 整合拖累营利率回落，估值压回传统工业周期 16x。",
              verdict: "需严守递延收入与毛利率红线，若出现连续去库立即减仓避险。",
            },
          ],
          gauges: {
            title: "买方每季必盯 5 项核心 KPI & Kill Switch",
            items: [
              { index: "01", label: "流动递延收入增速", signal: "紧盯 $4,120.5M 预收蓄水池能否维持高位，若连续两季环比骤降 >15% 则需求预警" },
              { index: "02", label: "Adjusted OPM 25% 生命线", signal: "验证 25.2%→25.8% 扩张趋势，若连续两季跌破 21% 说明 UIG 整合失控或价格战" },
              { index: "03", label: "800 VDC H2 2026 商业交付", signal: "跟踪 Vera Rubin 配套高压直流与液冷在 2026 下半年的实际出货放量" },
              { index: "04", label: "UIG 整合与自由现金流", signal: "核验 FY26E $2.7B FCF 兑现及备考净债（$0.67B）快速去化进度" },
              { index: "05", label: "北美云巨头 CapEx 资本开支", signal: "69.3% 营收系于美洲，1 月北美四巨头 CapEx 指引是直接先行指标" },
            ],
          },
        },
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
