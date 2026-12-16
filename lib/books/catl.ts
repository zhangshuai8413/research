import type { Book } from "../types";

export const catlBook: Book = {
  id: "catl",
  shelf: "company",
  updated: "2026-12-08",
  frame: {
    zh: {
      title: "读宁德时代（300750.SZ / 3750.HK）先抓这三问",
      points: [
        "2026 Q3 单季经营现金流骤降 93.6% 至 ¥14.09 亿、毛利率滑至 20.69%，是造血枯竭，还是主动压降上游账期（-¥216 亿）与长周期备货（+¥140 亿）？",
        "2027 年 1 月起出口退税归零（6%→0%）叠加消费税升至 4%，是利润永久坍塌，还是借匈牙利 100 GWh 试产与钠电/固态免税实现的“暴力供给侧出清”？",
        "A 股跌至 ¥205.80（11.1x Forward P/E，6.5%–7.5% 综合回报）而 H 股仍溢价 +29.0%：把质保金 ¥1,041 亿和账期缓冲 ¥600 亿全扣掉后，安全边际到底多厚？",
      ],
    },
    en: {
      title: "Read CATL (300750.SZ / 3750.HK) through three questions",
      points: [
        "Q3 2026 operating cash flow plunged 93.6% to ¥1.41B and gross margin slipped to 20.69%—is cash generation broken, or did payables compression (-¥21.6B) and ESS inventory build (+¥14.0B) absorb it?",
        "With China's export rebate dropping to 0% in Jan 2027 and excise tax rising to 4%, is margin permanently impaired, or a state-forced shakeout CATL hedges via Hungary's 100 GWh plant and tax-free sodium/solid-state cells?",
        "With A-shares at ¥205.80 (11.1x Forward P/E, 6.5%–7.5% shareholder yield) while H-shares trade at a +29.0% premium, how thick is the margin of safety after stripping ¥104.1B provisions and a ¥60.0B payables buffer?",
      ],
    },
  },
  zh: {
    title: "宁德时代：11 倍市盈率下的全球能源极核",
    stance: "穿透 Q3 现金流骤降与“双税出清”迷雾：买 A 弃 H，收割 6.5%–7.5% 股东回报与寡头定价权",
    blurb:
      "基于 2026 三季报、双税新政与 ¥200–400 亿注销式回购：用桑基图完整拆解 ¥2,769.17 亿分部账本，横评全球六大电池厂揭开 LGES 55% 补贴幻觉，拆解欧陆建厂与北美 LRS、高卖 H 买 A 套利、四重资源护盾、净现金去重瀑布桥与 SOTP 三情景估值。",
  },
  en: {
    title: "CATL: Global Energy Core at 11x Earnings",
    stance: "Past Q3's cash-flow shock and dual-tax panic: Buy A / Avoid H for a 6.5%–7.5% yield and oligopoly pricing power",
    blurb:
      "Grounded in Q3 2026 filings, China's dual-tax overhaul, and the ¥20–40B share-cancellation buyback: zero-diff ¥276.92B segment Sankey, 6-peer comp exposing LGES's 55% IRA illusion, EU fabs & US LRS, H-to-A arbitrage, 4-layer commodity shield, net-cash deduplication bridge, and SOTP scenarios.",
  },
  chapters: [
    // 1. Core Verdict (thesis)
    {
      id: "verdict",
      released: true,
      layout: "thesis",
      source: "宁德时代 2026 三季报、回购进展公告（2026-12-02）、财政部 2026 年第 2/20 号公告；收盘价截至 2026-12-07",
      zh: {
        title: "一页定调：买 A 弃 H，穿透“双税出清”的 11 倍能源极核",
        stance: "不是利润永久坍塌的周期陷阱，而是借助国家“双税洗牌”出清二三线、并用 6.5%–7.5% 股东回报托底的 B 类全球垄断现金牛",
        summary:
          "截至 2026 年 12 月 7 日，宁德时代 A 股自年内高点 ¥468.75 回撤超 55% 至 ¥205.80（总股本 46.27 亿股，A 股口径市值 ¥9,523 亿 / $1,432 亿，A+H 加权市值 ¥9,652 亿），对应 2026E 归母净利 ¥860 亿仅 11.1x Forward P/E（扣超额现金与联营股权后纯电池主业仅 ~10.6x）。",
        points: [
          {
            judge: "逆向分歧：双税新政不是盈利终结，而是国家层面的暴力供给侧出清",
            contrast: {
              left: "22.72% / 14.60%",
              leftLabel: "宁德 2026 9M 毛利率 / 归母净利率",
              right: "14.7%–15.5%",
              rightLabel: "二线厂毛利率（直面 6% 退税归零）",
            },
            anchor:
              "2026 9M 宁德营收飙升 +56.19% 至 ¥4,421.37 亿、归母净利 ¥645.30 亿（+31.60%），全球动力份额升至 38.4%（#1）。2027 年 1 月取消 6% 出口退税并叠加 2%→4% 消费税后，二线纯出口厂将被直接击穿盈利底线；而宁德手握匈牙利 100 GWh 本地试产（绕开退税）与钠电/固态免消费税护盾。",
            so: "短期忍受 2–3 季毛利阵痛后，2027H2–2028 年将迎来更集中的全球寡头定价权。",
          },
          {
            judge: "极值赔率：11.1x 前瞻市盈率 + 6.5%–7.5% 现金与缩股回报强托底",
            contrast: {
              left: "11.1x P/E",
              leftLabel: "2026E ¥860 亿净利（纯主业 ~10.6x）",
              right: "6.5%–7.5%",
              rightLabel: "50% 分红 ~4.5% + 注销回购 ~2%–3%",
            },
            anchor:
              "连续 3 年锁定 50% 现金分红率（2025 全年派现 ¥361 亿），并自 2026 年 7 月 24 日启动 A 股史诗级 ¥200–400 亿全额注销式回购（截至 12 月 2 日已购 2,615.93 万股 / ¥68.1 亿），叠加 ¥4,325.94 亿广义现金池与洛阳钼业 24.91% 股权。",
            so: "熊市最坏压测下仍有高股息与回购兜底（下行 ~10.6%），向上看去重 SOTP 中枢 +42.7%。",
          },
          {
            judge: "交易铁律：同股同权下 H 股溢价高达 +29.0%，实操坚决“买 A 弃 H”",
            contrast: {
              left: "¥205.80",
              leftLabel: "A 股（300750.SZ）收盘价",
              right: "HK$310.80 (¥265.42)",
              rightLabel: "H 股（3750.HK）较 A 股溢价 +29.0%",
            },
            anchor:
              "H 股流通盘仅 2.18 亿股（占总股本 4.7%），被欧美长线基金与 MSCI 被动资金拥挤定价，较经济权益、投票权和分红权完全一致的 A 股贵出近三成。",
            so: "任何具备 A+H 交易通道的资金都不应追高 H 股，100% 优先配置折价近 23% 的 A 股。",
          },
        ],
        footnotes: [
          {
            id: "1",
            text: "汇率基准：100 港元 ≈ ¥85.40，H 股 HK$310.80 折合人民币 ¥265.42，较 A 股 ¥205.80 溢价 +29.0%。",
          },
          {
            id: "2",
            text: "总股本 46.27 亿股（A 股约 44.09 亿股 + H 股约 2.18 亿股），截至 2026-12-02 回购专户累计持有 2,615.93 万股待注销。",
          },
        ],
      },
      en: {
        title: "One-Page Verdict: Buy A / Avoid H at 11.1x P/E",
        stance: "Not a broken margin cycle—a Class-B global monopoly using China's dual-tax shakeout to clear rivals, floored by a 6.5%–7.5% yield",
        summary:
          "As of Dec 7, 2026, CATL's A-share has fallen >55% from its ¥468.75 peak to ¥205.80 (4.627B shares; A-share cap ¥952.3B / $143.2B; blended A+H cap ¥965.2B), pricing ¥86.0B 2026E net profit at 11.1x Forward P/E (~10.6x for the pure battery core).",
        points: [
          {
            judge: "Variant perception: Dual-tax reform is a state-forced shakeout, not collapse",
            contrast: {
              left: "22.72% / 14.60%",
              leftLabel: "CATL 9M 2026 GM / Net Margin",
              right: "14.7%–15.5%",
              rightLabel: "Tier-2 peers GM facing 6% rebate exit",
            },
            anchor:
              "9M 2026 revenue surged +56.19% to ¥442.14B and net profit grew +31.60% to ¥64.53B as global EV share hit 38.4% (#1). Removing China's 6% export rebate (Jan 2027) plus a 2%→4% excise tax pushes thin-margin Tier-2 exporters below breakeven, while CATL counters with Hungary's 100 GWh trial and tax-free sodium/solid-state cells.",
            so: "After 2–3 quarters of transition friction, CATL harvests stronger oligopoly pricing power in 2027H2–2028.",
          },
          {
            judge: "Asymmetric floor: 11.1x Forward P/E backed by a 6.5%–7.5% shareholder return",
            contrast: {
              left: "11.1x P/E",
              leftLabel: "2026E ¥86.0B NI (~10.6x pure core)",
              right: "6.5%–7.5%",
              rightLabel: "~4.5% dividend + ~2%–3% buyback",
            },
            anchor:
              "Three consecutive years of 50% cash payout (¥36.1B for FY25) plus a record ¥20–40B 100%-cancellation A-share buyback (26.16M shares / ¥6.81B repurchased through Dec 2), fortified by ¥432.59B gross cash and a 24.91% CMOC stake.",
            so: "Bear-case downside is cushioned (~10.6%), while deduplicated SOTP implies +42.7% base upside.",
          },
          {
            judge: "Execution rule: H-shares trade at a +29.0% premium—strictly Buy A, Avoid H",
            contrast: {
              left: "¥205.80",
              leftLabel: "A-share (300750.SZ) close",
              right: "HK$310.80 (¥265.42)",
              rightLabel: "H-share (3750.HK) +29.0% premium",
            },
            anchor:
              "H-share float is just 218M shares (4.7% of total equity), crowded by global long-only and MSCI passive funds despite carrying identical cash-flow, dividend, and voting rights to A-shares.",
            so: "Any investor with dual-market access should allocate 100% to A-shares at a ~23% discount.",
          },
        ],
        footnotes: [
          {
            id: "1",
            text: "FX basis: HK$100 ≈ ¥85.40; H-share HK$310.80 translates to ¥265.42, a +29.0% premium over A-share ¥205.80.",
          },
          {
            id: "2",
            text: "Total shares: 4.627B (~4.409B A-shares + ~0.218B H-shares); 26.1593M shares held in the buyback account for cancellation as of Dec 2, 2026.",
          },
        ],
      },
    },

    // 2. Zero-Diff 2026 H1 Segment Flow (sankey)
    {
      id: "segments",
      released: true,
      layout: "sankey",
      source: "宁德时代 2025 年年度报告、2026 年半年度报告（产品与地区双口径差额均为 0.00）",
      zh: {
        title: "完整财务拆解：2026 H1 ¥2,769.17 亿分部与毛利全景流向",
        stance: "储能增速飙至 +87.54% 且毛利反超动力 3.33 个百分点，境外毛利率 29.97% 构成全集团最强印钞机",
        summary:
          "2026 年中报起公司将“电池材料及回收”与“电池矿产资源”合并列示，四大业务精确汇入合并营业总收入 ¥2,769.17 亿（+54.80%，差额 0.00），再按 23.93% 综合毛利率拆分为毛利与营业成本。",
        sankey: {
          caption: "2026 H1 宁德时代合并营业总收入 → 毛利 / 成本全景桑基流向图（单位：人民币亿元）",
          nodes: [
            { id: "ev", label: "动力电池系统", value: 1921.25, display: "¥1,921.25 亿", sublabel: "69.38% · +46.0% · 毛利 20.63%", column: 0, tone: "core" },
            { id: "ess", label: "储能电池系统", value: 532.61, display: "¥532.61 亿", sublabel: "19.23% · +87.5% · 毛利 23.96%", column: 0, tone: "profit" },
            { id: "mat", label: "材料回收及矿产", value: 188.11, display: "¥188.11 亿", sublabel: "6.79% · +67.2% · 毛利 27.04%", column: 0, tone: "profit" },
            { id: "oth", label: "其他业务", value: 127.2, display: "¥127.20 亿", sublabel: "4.59% · +66.0% · 换电/研发", column: 0, tone: "neutral" },
            { id: "rev", label: "合并营业总收入", value: 2769.17, display: "¥2,769.17 亿", sublabel: "+54.80% 同比 · 差额 0.00", column: 1, tone: "core" },
            { id: "gp", label: "综合毛利", value: 662.66, display: "¥662.66 亿", sublabel: "毛利率 23.93%", column: 2, tone: "profit" },
            { id: "cogs", label: "营业成本", value: 2106.51, display: "¥2,106.51 亿", sublabel: "76.07%", column: 2, tone: "cost" },
          ],
          links: [
            { from: "ev", to: "rev", value: 1921.25, tone: "core" },
            { from: "ess", to: "rev", value: 532.61, tone: "profit" },
            { from: "mat", to: "rev", value: 188.11, tone: "profit" },
            { from: "oth", to: "rev", value: 127.2, tone: "neutral" },
            { from: "rev", to: "gp", value: 662.66, tone: "profit" },
            { from: "rev", to: "cogs", value: 2106.51, tone: "cost" },
          ],
          callout: {
            title: "最强垄断模块四梯队评级",
            body: "① 最强印钞机：境外动力与高端储能（2026 H1 境外毛利率 29.97%，高于境内 +8.81 个百分点；储能毛利率 23.96%）；② 压舱基本盘：国内动力（20.63% 毛利）；③ 反周期暗线护盾：邦普材料回收及矿产（毛利率 27.04%，唯一同比大升 +5.81 个百分点 的板块）；④ 长期期权：巧克力换电、磐石底盘与 AIDC 零碳微网（其他业务占 4.59%）。",
            tone: "tip",
          },
        },
        appendix: {
          title: "展开核对：2025 全年分部实绩 & 2025/2026 H1 境内外逐项拆分",
          intro: "所有产品分部及境内外地区分部均与合并营业总收入实现 合并口径完全对齐：",
          items: [
            { label: "2026 H1 境内 vs 境外", value: "¥1,897.87 亿 / ¥871.29 亿", note: "境内占 68.54%（+61.28%，毛利 21.16%）｜境外占 31.46%（+42.35%，毛利 29.97%，溢价 +8.81 个百分点）" },
            { label: "2025 全年合并总营收", value: "¥4,237.02 亿", note: "同比 +17.04%，综合毛利率 26.27%（产品加总差额 0.00）" },
            { label: "2025 动力 & 储能", value: "¥3,165.06 亿 / ¥624.40 亿", note: "动力占 74.70%（+25.08%，毛利 23.84%）｜储能占 14.74%（+8.99%，毛利 26.71%）" },
            { label: "2025 材料/矿产 & 其他", value: "¥278.39 亿 / ¥169.17 亿", note: "材料回收 ¥218.61 亿（毛利 27.27%）+ 矿产 ¥59.78 亿（毛利 11.25%）｜其他占 3.99%" },
            { label: "2025 境内 vs 境外", value: "¥2,940.61 亿 / ¥1,296.41 亿", note: "境内占 69.40%（毛利 ~24.00%）｜境外占 30.60%（+17.50%，毛利 31.44%，差额 0.00）" },
          ],
        },
        footnotes: [
          { id: "1", text: "2026 H1 综合毛利 ¥662.66 亿按合并总营收 ¥2,769.17 亿 × 23.93% 综合毛利率精确拆算，毛利 + 成本 = 2,769.17（差额 0.00）。" },
          { id: "2", text: "2026 H1 境内外合计 1,897.87 + 871.29 = 2,769.16 亿，与 2,769.17 亿之 0.01 差额系千元报表四舍五入尾差。" },
        ],
      },
      en: {
        title: "Zero-Diff Ledger: 2026 H1 ¥276.92B Segment Flow",
        stance: "ESS surged +87.54% with a +3.33pct margin edge over EV, while overseas 29.97% GM remains the ultimate profit engine",
        summary:
          "Starting in 2026 H1, CATL combined Materials/Recycling and Mineral Resources. All four segments sum with 0.00 residual to ¥276.92B (+54.80% YoY), splitting at a 23.93% blended gross margin into gross profit and COGS.",
        sankey: {
          caption: "2026 H1 CATL Total Revenue → Gross Profit & COGS Sankey (RMB 100M scale; displayed in ¥B)",
          nodes: [
            { id: "ev", label: "EV Batteries", value: 1921.25, display: "¥192.13B", sublabel: "69.38% · +46.0% · 20.63% GM", column: 0, tone: "core" },
            { id: "ess", label: "Energy Storage (ESS)", value: 532.61, display: "¥53.26B", sublabel: "19.23% · +87.5% · 23.96% GM", column: 0, tone: "profit" },
            { id: "mat", label: "Materials & Mining", value: 188.11, display: "¥18.81B", sublabel: "6.79% · +67.2% · 27.04% GM", column: 0, tone: "profit" },
            { id: "oth", label: "Other Businesses", value: 127.2, display: "¥12.72B", sublabel: "4.59% · +66.0% · Swap / R&D", column: 0, tone: "neutral" },
            { id: "rev", label: "Consolidated Revenue", value: 2769.17, display: "¥276.92B", sublabel: "+54.80% YoY · 0.00 diff", column: 1, tone: "core" },
            { id: "gp", label: "Gross Profit", value: 662.66, display: "¥66.27B", sublabel: "23.93% Blended GM", column: 2, tone: "profit" },
            { id: "cogs", label: "Cost of Sales", value: 2106.51, display: "¥210.65B", sublabel: "76.07%", column: 2, tone: "cost" },
          ],
          links: [
            { from: "ev", to: "rev", value: 1921.25, tone: "core" },
            { from: "ess", to: "rev", value: 532.61, tone: "profit" },
            { from: "mat", to: "rev", value: 188.11, tone: "profit" },
            { from: "oth", to: "rev", value: 127.2, tone: "neutral" },
            { from: "rev", to: "gp", value: 662.66, tone: "profit" },
            { from: "rev", to: "cogs", value: 2106.51, tone: "cost" },
          ],
          callout: {
            title: "Four-Tier Moat Quality Ranking",
            body: "1) Crown Jewel: Overseas EV & utility ESS (29.97% overseas GM, +8.81pct over China; 23.96% ESS GM); 2) Core Anchor: Domestic EV (20.63% GM); 3) Counter-Cyclical Shield: Brunp recycling & mining (27.04% GM, the sole unit expanding +5.81pct YoY); 4) Long-Term Options: Choco-SEB swap, Bedrock chassis & AIDC microgrids (4.59% mix).",
            tone: "tip",
          },
        },
        appendix: {
          title: "Reconciliation: FY2025 Full-Year & Domestic vs. Overseas Splits",
          intro: "Both product and regional splits reconcile with zero difference to consolidated revenue:",
          items: [
            { label: "2026 H1 Domestic vs Overseas", value: "¥189.79B / ¥87.13B", note: "Domestic 68.54% (+61.28%, 21.16% GM) | Overseas 31.46% (+42.35%, 29.97% GM, +8.81pct spread)" },
            { label: "FY2025 Total Revenue", value: "¥423.70B", note: "+17.04% YoY, 26.27% blended GM (0.00 segment residual)" },
            { label: "FY2025 EV & ESS", value: "¥316.51B / ¥62.44B", note: "EV 74.70% (+25.08%, 23.84% GM) | ESS 14.74% (+8.99%, 26.71% GM)" },
            { label: "FY2025 Materials & Other", value: "¥27.84B / ¥16.92B", note: "Materials/Recycling ¥21.86B (27.27% GM) + Mining ¥5.98B (11.25% GM) | Other 3.99%" },
            { label: "FY2025 Domestic vs Overseas", value: "¥294.06B / ¥129.64B", note: "Domestic 69.40% (~24.00% GM) | Overseas 30.60% (+17.50%, 31.44% GM, 0.00 diff)" },
          ],
        },
        footnotes: [
          { id: "1", text: "2026 H1 gross profit ¥66.27B equals ¥276.92B revenue × 23.93% blended GM; GP + COGS sums with zero residual." },
          { id: "2", text: "Minor ¥0.001B rounding difference in regional sum stems from thousand-RMB statutory disclosures." },
        ],
      },
    },

    // 3. Quarterly Trajectory (chart: combo)
    {
      id: "quarterly",
      released: true,
      layout: "chart",
      chart: "combo",
      source: "宁德时代 2026 一季报、半年报、三季报（2026-10-20 披露，分季加总差额 0.00）",
      zh: {
        title: "季度轨迹：营收三连跳创新高 vs. 毛利率阶梯下探",
        stance: "Q3 单季营收暴增 +58.58% 创新高，但双税过渡与低价大储交付拉低毛利率至 20.69%，引爆市场错杀",
        summary:
          "2026 前三季度合并营收 ¥4,421.37 亿（+56.19%）、归母净利 ¥645.30 亿（+31.60%）、扣非净利 ¥578.76 亿（+32.68%）；但 Q3 单季归母净利环比 -5.77% 至 ¥212.46 亿、单季 OCF 骤降至 ¥14.09 亿（-93.6%）叠加 CapEx 提速至 ¥170.94 亿致单季 FCF 短暂转负（-¥156.85 亿，9M FCF 仍为 +¥194.58 亿）。",
        comboChart: {
          caption: "2026 Q1–Q3 单季营业总收入（亿元）vs. 综合毛利率（%）",
          categories: ["2026 Q1", "2026 Q2", "2026 Q3"],
          barName: "单季营收",
          barValues: [1291.3, 1477.9, 1652.2],
          barSuffix: "亿",
          lineName: "综合毛利率",
          lineValues: [24.8, 23.15, 20.69],
          lineSuffix: "%",
        },
        appendix: {
          title: "展开核对：2026 9M 利润表合并口径对齐（直达 ¥809.33 亿营业利润与 ¥645.30 亿归母净利）",
          intro: "按千元级法定财报逐项轧平 2026 年前三季度合并利润表（单位：人民币亿元）：",
          items: [
            { label: "营业总收入 − 营业成本 = 毛利", value: "¥1,004.42 亿", note: "营收 ¥4,421.37 亿（+56.19%）− 成本 ¥3,416.95 亿（+61.61%），9M 毛利率 22.72%（同比 -2.59 个百分点）" },
            { label: "减：税金及三项期间费用", value: "-¥347.42 亿", note: "税金 ¥35.39 亿（9 月起征 2% 消费税）+ 销售 ¥33.71 亿 + 管理 ¥93.15 亿 + 研发 ¥185.17 亿（4.19%）" },
            { label: "加：财务净收益 + 投资收益", value: "+¥105.13 亿", note: "财务净收益 +¥14.47 亿（人民币升值汇兑扰动）+ 投资收益 +¥90.66 亿（含联营/合营 +¥84.35 亿）" },
            { label: "减：资产与信用减值损失", value: "-¥42.37 亿", note: "资产减值损失 -¥35.95 亿（存货跌价等）+ 信用减值损失 -¥6.42 亿（坏账准备）" },
            { label: "加：其他收益 + 公允价值及处置净项", value: "+¥89.57 亿", note: "其他收益（政府补助等）+¥63.93 亿 + 公允价值变动及资产处置等剩余净项 +¥25.64 亿" },
            { label: "= 合并营业利润（合并对齐）", value: "¥809.33 亿", note: "1,004.42 − 347.42 + 105.13 − 42.37 + 89.57 = 809.33（精确等于 80,933,059 千元，OPM 18.30%）" },
            { label: "扣税及少数股东 → 归母净利润", value: "¥645.30 亿", note: "扣所得税及营业外净项 ¥154.31 亿 → 合并净利 ¥655.02 亿 − 少数股东 ¥9.71 亿 = ¥645.30 亿（扣非 ¥578.76 亿）" },
          ],
        },
        footnotes: [
          { id: "1", text: "分季精确值：Q1 营收 ¥1,291.31 亿 / 净利 ¥207.38 亿 / OCF ¥336.81 亿 / CapEx ¥124.16 亿；Q2 营收 ¥1,477.85 亿 / 净利 ¥225.46 亿 / OCF ¥265.35 亿 / CapEx ¥126.57 亿；Q3 营收 ¥1,652.21 亿 / 净利 ¥212.46 亿 / OCF ¥14.09 亿 / CapEx ¥170.94 亿。" },
          { id: "2", text: "2026 9M 非经常性损益合计 ¥66.54 亿（占归母净利 10.3%），扣非归母净利 ¥578.76 亿同比仍高增 +32.68%，盈利含金量扎实。" },
        ],
      },
      en: {
        title: "Quarterly Trajectory: Record Revenue vs. Margin Step-Down",
        stance: "Q3 revenue surged +58.58% to an all-time high, yet dual-tax friction and legacy ESS contracts pulled GM to 20.69%",
        summary:
          "9M 2026 revenue reached ¥442.14B (+56.19%), net profit ¥64.53B (+31.60%), and recurring profit ¥57.88B (+32.68%). Still, Q3 net profit dipped -5.77% QoQ to ¥21.25B while Q3 OCF dropped to ¥1.41B (-93.6%) alongside ¥17.09B CapEx, turning Q3 FCF briefly negative (-¥15.69B; 9M FCF +¥19.46B).",
        comboChart: {
          caption: "Q1–Q3 2026 Quarterly Revenue (¥B) vs. Blended Gross Margin (%)",
          categories: ["2026 Q1", "2026 Q2", "2026 Q3"],
          barName: "Quarterly Revenue",
          barValues: [129.1, 147.8, 165.2],
          barSuffix: "B",
          lineName: "Gross Margin",
          lineValues: [24.8, 23.15, 20.69],
          lineSuffix: "%",
        },
        appendix: {
          title: "Zero-Diff Reconciliation: 9M 2026 P&L to ¥80.93B Operating Profit & ¥64.53B Net Profit",
          intro: "Every line reconciles to the statutory thousand-RMB income statement (displayed in ¥B):",
          items: [
            { label: "Revenue − COGS = Gross Profit", value: "¥100.44B", note: "Rev ¥442.14B (+56.19%) − COGS ¥341.70B (+61.61%); 9M GM 22.72% (-2.59pct YoY)" },
            { label: "Less: Taxes & Operating Expenses", value: "-¥34.74B", note: "Taxes ¥3.54B (2% excise from Sep) + Selling ¥3.37B + G&A ¥9.32B + R&D ¥18.52B (4.19%)" },
            { label: "Add: Net Finance + Investment Income", value: "+¥10.51B", note: "Net finance +¥1.45B (FX drag) + Investment income +¥9.07B (associates +¥8.44B)" },
            { label: "Less: Asset & Credit Impairments", value: "-¥4.24B", note: "Asset impairments -¥3.60B (inventory/assets) + Credit impairments -¥0.64B" },
            { label: "Add: Other Income + FV/Disposal Net", value: "+¥8.96B", note: "Other income (grants) +¥6.39B + Fair value & disposal net items +¥2.56B" },
            { label: "= Consolidated Operating Profit (0.00 diff)", value: "¥80.93B", note: "100.442 − 34.742 + 10.513 − 4.237 + 8.957 = ¥80.933B (18.30% OPM)" },
            { label: "Less Tax & Minority → Net Profit", value: "¥64.53B", note: "Less tax/non-op ¥15.43B → Consol. NI ¥65.50B − Minority ¥0.97B = ¥64.53B (Recurring ¥57.88B)" },
          ],
        },
        footnotes: [
          { id: "1", text: "Quarterly exacts: Q1 Rev ¥129.13B / NI ¥20.74B / OCF ¥33.68B / CapEx ¥12.42B; Q2 Rev ¥147.79B / NI ¥22.55B / OCF ¥26.54B / CapEx ¥12.66B; Q3 Rev ¥165.22B / NI ¥21.25B / OCF ¥1.41B / CapEx ¥17.09B." },
          { id: "2", text: "9M non-recurring items totaled ¥6.65B (10.3% of net profit); recurring net profit grew +32.68% YoY to ¥57.88B." },
        ],
      },
    },

    // 4. Global 6-Peer Comparison Sheet (sheet)
    {
      id: "peers",
      released: true,
      layout: "sheet",
      source: "SNE Research 2026 1–10M 全球动力装车数据；宁德、比亚迪、LGES、亿纬、中创新航、国轩 2026 三季报",
      zh: {
        title: "全球六大电池厂横评：揭开 LGES 55% 补贴幻觉与二线退税生死线",
        stance: "宁德时代拿着全行业最高的盈利护城河（14.6% 净利率）与全球 #1 份额，却只卖全行业最低的 11.1x P/E",
        summary:
          "2026 1–10M 全球动力装车 1,142.4 GWh（+21.4%），中国阵营占 73.6%、韩系萎缩至 12.0%。拉平会计口径后，LGES 过半利润靠美国财政发钱，而中国二线厂 14%–15% 的薄毛利将直面 2027 退税归零生死考验。",
        sheet: {
          caption: "2026 全球核心电池厂财务与竞争地位全景对标（截至 2026 年 12 月）",
          kpis: [
            { label: "宁德 2026E P/E", value: "11.1x", note: "全行业估值最低", tone: "good" },
            { label: "宁德全球动力份额", value: "38.4% (#1)", note: "438.7 GWh · +0.6 个百分点", tone: "good" },
            { label: "LGES 补贴占 Q3 OP", value: "55.1%", note: "剔 IRA 45X 后 OPM 仅 3.5%", tone: "bad" },
            { label: "中国二线毛利落差", value: "-7 至 -8 个百分点", note: "14.7%–15.5% 难扛 6% 退税归零", tone: "warn" },
          ],
          headers: ["2026E P/E", "1–10M 动力份额", "9M 营收（同比）", "9M 归母净利", "毛利率 / 净利率", "口径排雷与结构短板"],
          rows: [
            {
              label: "宁德时代",
              sublabel: "300750.SZ · ~¥9,523 亿",
              badge: "全球极核 #1",
              tone: "good",
              cells: [
                { text: "~11.1x", tone: "highlight", status: "good", align: "right" },
                { text: "38.4% (#1)", delta: "+0.6 个百分点", deltaTone: "good", progress: 38 },
                { text: "¥4,421.4 亿", delta: "+56.2%", deltaTone: "good", align: "right" },
                { text: "¥645.3 亿", delta: "+31.6%", deltaTone: "good", tone: "good", align: "right" },
                { text: "22.72% / 14.60%", tone: "good", align: "right" },
                "全球动力+储能双 #1，研发费率 4.19%（¥185 亿）；净利含联营收益 ¥84.4 亿",
              ],
            },
            {
              label: "比亚迪",
              sublabel: "002594.SZ · ~¥7,500–8,000 亿+",
              badge: "整车垂直 #2",
              tone: "info",
              cells: [
                { text: "~23–25x*", align: "right" },
                { text: "15.6% (#2)", delta: "-1.3 个百分点", deltaTone: "bad", progress: 16 },
                { text: "¥5,663.0 亿*", delta: "+0.01%", deltaTone: "neutral", align: "right" },
                { text: "¥223.5 亿*", delta: "-4.24%", deltaTone: "bad", align: "right" },
                { text: "18.52% / 3.95%*", align: "right" },
                "*整车+电池合并口径；自产自销无敌，但与欧美第三方车企存在天然竞争冲突",
              ],
            },
            {
              label: "LGES",
              sublabel: "373220.KS · ~80–90 万亿韩元",
              badge: "补贴幻觉 #3",
              tone: "bad",
              cells: [
                { text: ">40x**", tone: "bad", status: "bad", align: "right" },
                { text: "~7.8% (#3)", delta: "+0.9% 量", deltaTone: "bad", progress: 8 },
                { text: "23.76 万亿₩", delta: "+26.1%", deltaTone: "good", align: "right" },
                { text: "Q3 OP 7,560 亿₩**", delta: "含 45X 补贴", deltaTone: "bad", tone: "bad", align: "right" },
                { text: "剔补贴 OPM 3.5%", tone: "bad", align: "right" },
                "**IRA 45X 补贴 4,169 亿韩元占 Q3 营业利润 55.1%！错失 LFP 路线",
              ],
            },
            {
              label: "亿纬锂能",
              sublabel: "300014.SZ · ~¥800–1,000 亿",
              badge: "增速王 #6",
              tone: "warn",
              cells: [
                { text: "~12–14x", align: "right" },
                { text: "~3.8% (#6)", delta: "+68.5% 量", deltaTone: "good", progress: 4 },
                { text: "¥733.9 亿", delta: "+63.1%", deltaTone: "good", align: "right" },
                { text: "¥52.4 亿", delta: "+86.1%", deltaTone: "good", align: "right" },
                { text: "~14.7% / 7.14%", tone: "warn", align: "right" },
                "全球储能前三+大圆柱放量，含思摩尔联营收益；毛利低宁德 8 个百分点 承压退税",
              ],
            },
            {
              label: "中创新航",
              sublabel: "3931.HK · 港股二线龙头",
              badge: "二供放量 #5",
              tone: "warn",
              cells: [
                { text: "~15–18x", align: "right" },
                { text: "~5.1% (#5)", delta: "+27.2% 量", deltaTone: "good", progress: 5 },
                { text: "¥459.5 亿", delta: "+61.0%", deltaTone: "good", align: "right" },
                { text: "¥23.4 亿", delta: "+95.4%", deltaTone: "good", align: "right" },
                { text: "~15–16% / 5.09%", tone: "warn", align: "right" },
                "绑定小米/小鹏/鸿蒙高增，但规模摊薄弱、净利率仅为宁德约 1/3",
              ],
            },
            {
              label: "国轩高科",
              sublabel: "002074.SZ · ~¥400–450 亿",
              badge: "薄利警报",
              tone: "bad",
              cells: [
                { text: ">30x***", tone: "bad", align: "right" },
                { text: "前五梯队", progress: 5 },
                { text: "¥454.4 亿", delta: "+54.0%", deltaTone: "good", align: "right" },
                { text: "¥8.5 亿***", delta: "-66.5%", deltaTone: "bad", tone: "bad", align: "right" },
                { text: "15.48% / 1.87%", tone: "bad", align: "right" },
                "***Q3 亏 ¥5.37 亿主因持股浮亏（扣非 ¥1.45 亿）；净利薄如纸，抗退税冲击极弱",
              ],
            },
          ],
          callout: {
            title: "拉平口径后的两大残酷真相",
            body: "① 韩系溃败：LGES 剔除 IRA 45X 补贴（4,169 亿韩元）后真实 OPM 仅 3.5%，SK On 装车 -16.9%，三星 SDI 暴跌 -32.3% 跌出全球前十至第 13 位；② 二线退税陷阱：亿纬/中创新航/国轩毛利率仅 14.7%–15.5%，2027 年 1 月失去 6% 出口退税并叠增 2%–4% 消费税后，缺乏欧洲本地工厂的纯出口低价单将直接失血出局。",
            tone: "warn",
          },
        },
        appendix: {
          title: "展开核对：同赛道五维深水解剖——为什么偏偏宁德时代最突出？",
          intro: "从治理、人效、结构、出海与资本配置五个底层维度解剖宁德时代的跨代护城河：",
          items: [
            { label: "1. 治理与定力", value: "曾毓群持股 ~22%+", note: "中科院物理所博士出身，坚持不造车做独立能源生态，无比亚迪整车竞争冲突，无韩系财阀路径滞后" },
            { label: "2. 人效与研发密度", value: "22,901 名研发（12.3%）", note: "2026 9M 研发 ¥185.17 亿（二线 6–10 倍），年化人均创收突破 ¥317 万（2025 为 ¥228 万）" },
            { label: "3. 抗周期四轮对冲", value: "动力 + 储能 + 回收 + 矿产", note: "储能占比升至 ~20%–25% 叠加联营铜钴对冲，避免单一车企或纯三元路线崩塌" },
            { label: "4. 出海盈利质量", value: "境外毛利 29.97%", note: "较国内高近 9 个百分点，欧洲本地建厂 + 美国 LRS 双轨并行，不依赖美国财政输血" },
            { label: "5. 资本回报纪律", value: "50% 分红 + 缩股注销", note: "对比韩系持续烧钱发债与二线频繁再融资，宁德实现高回报自我闭环" },
          ],
        },
      },
      en: {
        title: "6-Peer Global Comp: LGES's 55% Subsidy Illusion & Tier-2 Margin Trap",
        stance: "CATL pairs the industry's widest profitability moat (14.6% net margin) and #1 global share with its lowest multiple (11.1x P/E)",
        summary:
          "Global 1–10M 2026 EV installations hit 1,142.4 GWh (+21.4%), with China holding 73.6% and Korea shrinking to 12.0%. Normalizing disclosures exposes LGES's reliance on US tax credits and Tier-2 peers' fragile 14%–15% margins ahead of 2027's export-rebate repeal.",
        sheet: {
          caption: "Global Battery Leaders Financial & Competitive Comparison (as of Dec 2026)",
          kpis: [
            { label: "CATL 2026E P/E", value: "11.1x", note: "Lowest in global peer set", tone: "good" },
            { label: "CATL Global EV Share", value: "38.4% (#1)", note: "438.7 GWh · +0.6pct", tone: "good" },
            { label: "LGES IRA 45X / Q3 OP", value: "55.1%", note: "Ex-subsidy OPM only 3.5%", tone: "bad" },
            { label: "Tier-2 GM Deficit", value: "-7 to -8 pct", note: "14.7%–15.5% exposed to 6% cut", tone: "warn" },
          ],
          headers: ["2026E P/E", "1–10M EV Share", "9M Rev (YoY)", "9M Net Profit", "GM / Net Margin", "Forensic & Structural Notes"],
          rows: [
            {
              label: "CATL",
              sublabel: "300750.SZ · ~¥952.3B",
              badge: "Global Core #1",
              tone: "good",
              cells: [
                { text: "~11.1x", tone: "highlight", status: "good", align: "right" },
                { text: "38.4% (#1)", delta: "+0.6pct", deltaTone: "good", progress: 38 },
                { text: "¥442.14B", delta: "+56.2%", deltaTone: "good", align: "right" },
                { text: "¥64.53B", delta: "+31.6%", deltaTone: "good", tone: "good", align: "right" },
                { text: "22.72% / 14.60%", tone: "good", align: "right" },
                "#1 global EV & ESS; 4.19% R&D (¥18.5B); NI includes ¥8.44B associate income",
              ],
            },
            {
              label: "BYD",
              sublabel: "002594.SZ · ~¥750–800B+",
              badge: "Captive OEM #2",
              tone: "info",
              cells: [
                { text: "~23–25x*", align: "right" },
                { text: "15.6% (#2)", delta: "-1.3pct", deltaTone: "bad", progress: 16 },
                { text: "¥566.30B*", delta: "+0.01%", deltaTone: "neutral", align: "right" },
                { text: "¥22.35B*", delta: "-4.24%", deltaTone: "bad", align: "right" },
                { text: "18.52% / 3.95%*", align: "right" },
                "*Consolidated auto+battery; captive scale unmatched, but OEM rivalry limits 3rd-party wins",
              ],
            },
            {
              label: "LG Energy Solution",
              sublabel: "373220.KS · ~KRW 80–90T",
              badge: "Subsidy Mirage #3",
              tone: "bad",
              cells: [
                { text: ">40x**", tone: "bad", status: "bad", align: "right" },
                { text: "~7.8% (#3)", delta: "+0.9% vol", deltaTone: "bad", progress: 8 },
                { text: "KRW 23.76T", delta: "+26.1%", deltaTone: "good", align: "right" },
                { text: "Q3 OP 756B₩**", delta: "IRA-heavy", deltaTone: "bad", tone: "bad", align: "right" },
                { text: "Ex-IRA 3.5% OPM", tone: "bad", align: "right" },
                "**KRW 416.9B IRA 45X credit = 55.1% of Q3 OP! Missed LFP wave by 5 years",
              ],
            },
            {
              label: "EVE Energy",
              sublabel: "300014.SZ · ~¥80–100B",
              badge: "Growth #6",
              tone: "warn",
              cells: [
                { text: "~12–14x", align: "right" },
                { text: "~3.8% (#6)", delta: "+68.5% vol", deltaTone: "good", progress: 4 },
                { text: "¥73.39B", delta: "+63.1%", deltaTone: "good", align: "right" },
                { text: "¥5.24B", delta: "+86.1%", deltaTone: "good", align: "right" },
                { text: "~14.7% / 7.14%", tone: "warn", align: "right" },
                "Top-3 global ESS + large cylindrical ramp; 8pct GM deficit leaves export margins fragile",
              ],
            },
            {
              label: "CALB",
              sublabel: "3931.HK · Tier-2 HK",
              badge: "2nd-Supplier #5",
              tone: "warn",
              cells: [
                { text: "~15–18x", align: "right" },
                { text: "~5.1% (#5)", delta: "+27.2% vol", deltaTone: "good", progress: 5 },
                { text: "¥45.95B", delta: "+61.0%", deltaTone: "good", align: "right" },
                { text: "¥2.34B", delta: "+95.4%", deltaTone: "good", align: "right" },
                { text: "~15–16% / 5.09%", tone: "warn", align: "right" },
                "Fast growth via Xiaomi/XPeng/HIMA orders, but net margin is ~1/3 of CATL's",
              ],
            },
            {
              label: "Gotion High-Tech",
              sublabel: "002074.SZ · ~¥40–45B",
              badge: "Thin Margin",
              tone: "bad",
              cells: [
                { text: ">30x***", tone: "bad", align: "right" },
                { text: "Top-5 Tier", progress: 5 },
                { text: "¥45.44B", delta: "+54.0%", deltaTone: "good", align: "right" },
                { text: "¥0.85B***", delta: "-66.5%", deltaTone: "bad", tone: "bad", align: "right" },
                { text: "15.48% / 1.87%", tone: "bad", align: "right" },
                "***Q3 loss -¥0.54B on equity MTM (recurring ¥0.15B); razor-thin cushion vs rebate cut",
              ],
            },
          ],
          callout: {
            title: "Two Brutal Truths After Normalizing Disclosures",
            body: "1) Korean Retreat: Strip KRW 416.9B IRA 45X credits and LGES's true OPM is just 3.5%; SK On volumes fell -16.9% and Samsung SDI plunged -32.3%, dropping out of the global Top 10 to #13. 2) Tier-2 Rebate Cliff: EVE, CALB, and Gotion earn 14.7%–15.5% GM—losing the 6% export rebate in Jan 2027 without local EU fabs wipes out export profitability.",
            tone: "warn",
          },
        },
        appendix: {
          title: "Five-Dimension Deep Dive: Why CATL Stands Alone",
          intro: "Five structural advantages explaining CATL's persistent gap over every peer:",
          items: [
            { label: "1. Governance & Focus", value: "Zeng Yuqun ~22%+ stake", note: "Physics PhD founder; refuses to build cars, avoiding BYD's OEM conflict and Korean chaebol inertia" },
            { label: "2. R&D & Talent Density", value: "22,901 R&D staff (12.3%)", note: "9M R&D ¥18.52B (6–10x Tier-2); annualized revenue/head topped ¥3.17M (up from ¥2.28M in 2025)" },
            { label: "3. Four-Engine Resilience", value: "EV + ESS + Recycling + Mining", note: "ESS (~20%–25% mix) and CMOC equity hedge single-OEM or NCM-only drawdowns" },
            { label: "4. Overseas Profit Edge", value: "29.97% Overseas GM", note: "~9pct above China; EU local fabs + US LRS royalties eliminate US fiscal subsidy dependence" },
            { label: "5. Capital Discipline", value: "50% Payout + Cancellation", note: "Self-funded returns vs Korean debt-funded CapEx and Tier-2 equity dilution" },
          ],
        },
      },
    },

    // 5. Global Battery Hegemony & Factory Architecture (diagram: architecture + concise mermaid)
    {
      id: "hegemony",
      released: true,
      layout: "diagram",
      source: "SNE Research 2026、宁德时代匈牙利试产与西班牙环评公告（2026 年 9 月）、北美 LRS 合作披露",
      zh: {
        title: "全球霸权迁移：欧陆 150 GWh 落子、北美 LRS 与宁德 vs 比亚迪终局",
        stance: "锂电霸权完成日→韩→中国（73.6%）迁移；未来绝非印越墨替代，而是宁德重资产扎根欧洲 + 轻资产北美收版税",
        summary:
          "日本困于小圆柱与氢能路径锁定，韩国因轻视 LFP（2026 全球份额飙至 58.8%）全面退潮，欧洲 Northvolt 破产印证精密电化学制造的不可复制性；宁德时代用欧洲本地建厂与美国 LRS 双轨架构，跑出区别于比亚迪整车闭环的全球“军火商”终局。",
        diagram: {
          mode: "architecture",
          caption: "全球锂电百年霸权迁移与宁德时代“中国极核 + 欧陆重资产 + 北美轻资产”全球架构",
          groups: [
            {
              title: "底座：中国绝对极核（不可外迁）",
              subtitle: "中国阵营占全球 73.6% · LFP 占 58.8%",
              tone: "core",
              nodes: [
                {
                  title: "日→韩→中三幕霸权落定",
                  badge: "Northvolt 破产镜鉴",
                  metric: "韩系萎缩至 12.0%",
                  note: "CTP + 4C/5C 神行超充重塑 LFP，击穿韩系高镍三元；欧洲新贵破产证明 PPB 级良率无法靠砸钱速成",
                },
                {
                  title: "上游精炼与装备锁死中国",
                  badge: "15 年代差",
                  metric: "掌控 75%–90%+ 产能",
                  note: "高压实正极、隔膜、涂布整线依赖工业电力与化工集群；印/越/墨仅承接 PACK 组装，绝无可能替代中国极核",
                },
              ],
            },
            {
              title: "欧洲底座：重资产扎根（绕开退税归零）",
              subtitle: "164 GWh 欧陆本地产能集群",
              tone: "growth",
              nodes: [
                {
                  title: "匈牙利德布勒森 100 GWh",
                  badge: "2026.09.22 试产",
                  metric: "投资 €73.4 亿",
                  note: "宁德海外最大基地，紧邻宝马新世代并辐射奔驰/大众/Stellantis，2027 放量直接规避中国出口退税归零",
                },
                {
                  title: "西班牙 50 GWh + 德国 14 GWh",
                  badge: "2026.09 全套环评获批",
                  metric: "Stellantis 50:50 · €41 亿",
                  note: "萨拉戈萨 LFP 合资厂年底动工、2028 放量；德国图林根 14 GWh 已稳态运营，卡死欧洲绿电碳足迹壁垒",
                },
              ],
            },
            {
              title: "北美破局：LRS 轻资产技术授权",
              subtitle: "绕开 FEOC 股权禁令 · 零 CapEx",
              tone: "capital",
              nodes: [
                {
                  title: "LRS（专利/版税/服务）范式",
                  badge: "高通 / ARM 模式",
                  metric: "福特密歇根 LFP 工厂",
                  note: "输出电化学专利、产线设计与运维但不占股权，绕开美国 IRA FEOC 限制，零重资产 CapEx 收取高毛利技术版税",
                },
              ],
            },
            {
              title: "商业模式对照：宁德时代 vs 比亚迪",
              subtitle: "独立军火商 vs 垂直整车派",
              tone: "risk",
              nodes: [
                {
                  title: "宁德：独立第三方极核",
                  badge: "不造车承诺",
                  metric: "毛利 22.72% / 净利 14.60%",
                  note: "通吃中国新势力、宝马/奔驰/Stellantis、特斯拉与北美大储，商业模式决定了长期盈利能力碾压同行",
                },
                {
                  title: "比亚迪：整车带电池出海",
                  badge: "垂直闭环冲突",
                  metric: "海外电池 +78.3% 主随整车",
                  note: "内部 100% 消化零议价摩擦，但天然存在整车竞争利益冲突，难以切入欧美传统豪强核心平台",
                },
              ],
            },
          ],
          relations: [
            { from: "中国 75%–90% 上游极核", to: "匈牙利 100 GWh / 西班牙 50 GWh", label: "龙头带链出海（China + N）对冲 2027 退税归零", tone: "good" },
            { from: "PPB 极限制造与 LFP 专利", to: "北美 LRS 轻资产授权", label: "零重资产绕开 FEOC 收取高毛利版税", tone: "good" },
            { from: "坚持不造车独立定位", to: "欧美豪强 + 全球大储高溢价", label: "境外 29.97% 毛利率碾压垂直整车派", tone: "good" },
          ],
          callout: {
            title: "产业转移终局判词",
            body: "终端 PACK 组装因关税贴近整车外迁，但电芯前中后段只能由宁德等中国龙头“带链出海”，上游核心材料与精密装备未来 10–15 年仍牢牢锁死在中国本土。",
            tone: "info",
          },
        },
        mermaid: {
          title: "全球锂电霸权迁移与双轨出海终局",
          caption: "日 → 韩 → 中国极核（73.6%），再分叉为欧陆重资产建厂与北美 LRS 轻资产收版税",
          code: `flowchart LR
  JP["日系1991-10"] --> KR["韩系11-18"]
  KR --> CN["中国极核73.6%"]
  CN -->|"重资产"| EU["欧陆150GWh"]
  CN -->|"轻资产"| US["北美LRS授权"]

  class JP,KR capital
  class CN core
  class EU,US growth`,
        },
        deepDives: [
          {
            "tag": "全球格局",
            "prompt": "欧美都在砸钱补贴本土电池厂，为什么宁德时代反而越打护城河越宽？",
            "summary": "核心结论：全球动力电池霸权已从日本、韩国（12.0%）彻底转移到中国（73.6%）。欧洲独苗 Northvolt 破产证明电池不是砸钱就能建出来的“大宗商品”，而是极高良率壁垒的精密制造，宁德正用“欧洲重资产建厂 + 美国轻资产技术授权”通吃全球。",
            "points": [
              {
                "label": "路线碾压：磷酸铁锂（LFP）凭快充反杀三元",
                "value": "LFP 份额 58.8%（CTP + 4C/5C 神行）",
                "text": "中国电池厂通过结构创新和超充技术把低成本 LFP 做出了媲美三元的续航与补能体验，直接打穿了韩系电池厂在高镍三元上的旧护城河。"
              },
              {
                "label": "出海双轨：重资产扎根欧洲、轻资产收美国版税",
                "value": "欧洲 150 GWh 产能 + 北美 LRS 授权",
                "text": "在欧洲本地建厂绕开关税并吃高毛利订单，在美国则通过 LRS（技术许可、研发与服务）模式不花重金建厂、直接稳赚高利润率的技术授权费。"
              }
            ]
          }
        ],
      },
      en: {
        title: "Global Hegemony: 150 GWh in Europe, US LRS & CATL vs. BYD",
        stance: "Battery leadership moved JP → KR → China (73.6%); the endgame is China-core plus EU local fabs and asset-light US royalties",
        summary:
          "Japan got trapped in small cylindrical cells and hydrogen, Korea missed the LFP wave (now 58.8% global share), and Northvolt's bankruptcy proved electrochemistry cannot be bought overnight. CATL pairs European local factories with asset-light US LRS licensing, winning third-party OEMs BYD cannot reach.",
        diagram: {
          mode: "architecture",
          caption: "Global Battery Hegemony Shift & CATL's China-Core + EU-Fab + US-LRS Architecture",
          groups: [
            {
              title: "Foundation: Irreplaceable China Core",
              subtitle: "China 73.6% share · LFP 58.8%",
              tone: "core",
              nodes: [
                {
                  title: "JP → KR → China Shift Complete",
                  badge: "Northvolt Lesson",
                  metric: "Korea down to 12.0%",
                  note: "CTP + 4C/5C Shenxing LFP crushed Korean NCM; Northvolt's collapse proved PPB-level yields require decade-long iteration",
                },
                {
                  title: "Upstream Refining & Equipment",
                  badge: "15-Year Gap",
                  metric: "75%–90%+ China Share",
                  note: "High-density cathodes, separators, and coating lines rely on grid power & chemical clusters; India/Vietnam/Mexico take only PACK",
                },
              ],
            },
            {
              title: "Europe Base: Heavy-Asset Local Fabs",
              subtitle: "164 GWh European Footprint",
              tone: "growth",
              nodes: [
                {
                  title: "Hungary Debrecen 100 GWh",
                  badge: "Trial Sep 22, 2026",
                  metric: "€7.34B CapEx",
                  note: "CATL's largest overseas plant next to BMW Neue Klasse, serving Mercedes/VW/Stellantis and bypassing China's 2027 rebate repeal",
                },
                {
                  title: "Spain 50 GWh + Germany 14 GWh",
                  badge: "Approved Sep 2026",
                  metric: "Stellantis 50:50 · €4.1B",
                  note: "Zaragoza LFP JV cleared full environmental permits (ramping ~2028); Thuringia 14 GWh runs steadily for EU carbon rules",
                },
              ],
            },
            {
              title: "US Breakthrough: Asset-Light LRS",
              subtitle: "Zero CapEx · Bypasses FEOC",
              tone: "capital",
              nodes: [
                {
                  title: "Licence, Royalty, Service Model",
                  badge: "ARM / Qualcomm Shift",
                  metric: "Ford Michigan LFP Plant",
                  note: "Supplies IP, line design, and ops service without owning equity—sidestepping IRA FEOC bans for high-margin royalties",
                },
              ],
            },
            {
              title: "Business Model: CATL vs. BYD",
              subtitle: "Independent Arms Dealer vs. Captive OEM",
              tone: "risk",
              nodes: [
                {
                  title: "CATL: Neutral Global Core",
                  badge: "No-Car Pledge",
                  metric: "22.72% GM / 14.60% NM",
                  note: "Supplies Chinese EVs, BMW/Mercedes/Stellantis, Tesla, and US ESS simultaneously—driving structural margin superiority",
                },
                {
                  title: "BYD: Captive Auto-Led Export",
                  badge: "OEM Conflict",
                  metric: "+78.3% overseas via own cars",
                  note: "Zero internal bargaining friction, but direct vehicle rivalry blocks major third-party Western OEM platforms",
                },
              ],
            },
          ],
          relations: [
            { from: "China 75%–90% Upstream Core", to: "Hungary 100 GWh / Spain 50 GWh", label: "Leader-led China+N offsets 2027 export-rebate repeal", tone: "good" },
            { from: "PPB Yield & LFP Patents", to: "US LRS Licensing", label: "Zero-CapEx royalties sidestep FEOC restrictions", tone: "good" },
            { from: "Neutral No-Car Positioning", to: "EU OEMs & Global ESS", label: "29.97% overseas GM beats captive OEM rivals", tone: "good" },
          ],
          callout: {
            title: "Supply-Chain Transferability Verdict",
            body: "Pack assembly localizes near car plants for tariffs, but cell manufacturing moves only via Chinese leaders exporting their own lines, while upstream refining and precision equipment remain anchored in China for the next 10–15 years.",
            tone: "info",
          },
        },
        mermaid: {
          title: "Global Battery Hegemony & Dual-Track Endgame",
          caption: "Leadership moved JP → KR → China (73.6%), branching into EU local fabs and asset-light US LRS royalties",
          code: `flowchart LR
  JP["Japan '91-10"] --> KR["Korea '11-18"]
  KR --> CN["China 73.6%"]
  CN -->|"Local Fab"| EU["EU 150GWh"]
  CN -->|"Royalty"| US["US LRS"]

  class JP,KR capital
  class CN core
  class EU,US growth`,
        },
      },
    },

    // 6. Governance & Capital Arbitrage (compare)
    {
      id: "governance",
      released: true,
      layout: "compare",
      source: "宁德时代港交所配售公告（2026-04）、解除一致行动人公告（2026-02-08）、股东询价转让及回购进展公告（2026-12-02）",
      zh: {
        title: "治理与资本套利：高卖 H 股买注销 A 股 vs. ¥409 亿原始股东减持排雷",
        stance: "管理层在 HK$628.20 逃顶配售 H 股、于 ¥202–331 暴力注销回购 A 股，但必须正视实控变更与 Q4 解禁踩踏",
        summary:
          "2026 年宁德时代上演了跨市场资本套利教科书，叠加极低商誉（¥8.94 亿）与连续 3 年 50% 分红；另一面，2 月一致行动人解除及两大原始股东累计 ¥409.6 亿高位减持，则是 Q4 股价连锁踩踏的重要筹码诱因。",
        compare: {
          left: {
            name: "教科书级资本套利与财务自律（多头加分项）",
            lines: [
              "神级高位卖 H 股：2026 年 4 月底以 HK$628.20/股（折当时约 ¥550+）精准高位配售 6,238.5 万股新 H 股，募资 391.9 亿港元（~¥340 亿离岸外汇），总股本仅稀释 +1.37% 至 46.27 亿股。",
              "创纪录低位注销买 A 股：7 月 24 日启动 ¥200–400 亿全额注销式回购（非股权激励），截至 12 月 2 日已购 2,615.93 万股 / ¥68.1 亿（均价 ¥260.33，区间 ¥202.39–331.61）；若按 ¥220 执行 ¥300 亿可净缩股 -2.95%，直接抹平 H 股稀释后还净缩股 -1.6%+。",
              "50% 高分红锁定：2025 全年派现 ¥361 亿，2026 中期 A 股再派 ¥61.8 亿（每 10 股 ¥14.11，含 H 股约 ¥64.9 亿），现价对应综合股东回报率 6.5%–7.5%。",
              "内生自律零商誉雷：账面商誉仅 ¥8.94 亿（占总资产 <0.1%），远低于并购型巨头；5,000–6,000 名骨干持股稳定 2.29 万研发大军，对外参股阿维塔等严守有限责任隔离。",
              "A/H 倒挂套利铁律：H 股仅 2.18 亿流通盘（4.7%）被外资推升至 +29.0% 溢价，买方实操坚决买 A 弃 H。",
            ],
          },
          right: {
            name: "治理变局与 ¥409 亿筹码抛压排雷（必须盯防项）",
            lines: [
              "单方控制权确立（2026.02.08）：曾毓群（通过厦门瑞庭及直接持股合计 ~22.0%–22.45%）与李平正式解除 2015 年一致行动人协议，变为曾毓群单方控制——决策更高效，但需持续跟踪李平后续持股动向。",
              "联合创始人高位套现（2025.11）：黄世霖以 ¥376.12/股询价转让 4,563.24 万股（占总股本 1.00%），高位套现 ¥171.6 亿。",
              "第四大股东接力套现（2026.04）：宁波联合创新（裴振华实控）以 ¥410.34/股询价转让 5,800 万股（占 1.27%，持股降至 4.96%），套现 ¥238.0 亿——两大原始股东合计套现 ¥409.6 亿。",
              "10 月解禁与三季报共振踩踏：宁波联合 ¥238 亿受让机构筹码恰好于 2026 年 10 月下旬迎来 6 个月锁定期解禁，叠加三季报现金流恐慌引爆 Q4 踩踏（现价 ¥205.80 较受让价已腰斩，浮亏盘出清近尾声）。",
              "边际筹码再平衡：北向资金稳居第二大股东、易方达创业板 ETF 锚定被动盘，而宁德自身 ¥200–400 亿回购专户正取代减持盘成为全市场最大主动买方。",
            ],
          },
        },
        appendix: {
          title: "展开核对：2025–2026 宁德时代跨市场资本运作时间轴与股本账",
          intro: "逐笔追踪 H 股募资稀释与 A 股注销回购对 46.27 亿股总股本的净影响：",
          items: [
            { label: "2025.05 H 股上市（3750.HK）", value: "建立离岸外汇平台", note: "为匈牙利/西班牙欧元重资产建厂提供低成本外汇弹药" },
            { label: "2026.04 H 股高位配售", value: "HK$628.20 / 募 391.9 亿港元", note: "增发 6,238.5 万股（稀释 +1.37%），总股本升至 46.27 亿股" },
            { label: "2026.07–12 A 股注销回购", value: "¥200–400 亿（已完成 ¥68.1 亿）", note: "已购 2,615.93 万股，均价 ¥260.33（区间 ¥202.39–331.61），100% 注销减资" },
            { label: "2025 全年 + 2026 中期分红", value: "¥361 亿 + ¥64.9 亿（50% 派息）", note: "2026 中期每 10 股派 ¥14.11（A 股 ¥61.8 亿），2026E 股息率 ~4.5%" },
          ],
        },
      },
      en: {
        title: "Governance & Arbitrage: Sell H High / Cancel A Low vs. ¥40.9B Founder Sales",
        stance: "Masterclass capital arbitrage at HK$628.20→¥202–331 paired with ¥0.89B goodwill, balanced against sole control & lock-up overhang",
        summary:
          "CATL executed textbook cross-market arbitrage alongside minimal goodwill (¥0.89B) and a 50% dividend payout; on the flip side, Feb 2026's concert-party breakup and ¥40.96B in founder block sales fueled Q4's technical sell-off.",
        compare: {
          left: {
            name: "Textbook Capital Arbitrage & Discipline (Bullish Pillars)",
            lines: [
              "Top-tick H-share raise (Apr 2026): Placed 62.385M new H-shares at HK$628.20 (~¥550+), raising HK$39.19B (~¥34B offshore FX) with just +1.37% dilution to 4.627B shares.",
              "Record A-share cancellation buyback (Jul 24, 2026): Launched ¥20–40B buyback 100% for cancellation (not ESOP); bought 26.16M shares / ¥6.81B through Dec 2 (avg ¥260.33, range ¥202.39–331.61). Buying ¥30B at ¥220 retires 136M shares (-2.95%), turning net share count -1.6%+ negative.",
              "50% dividend commitment: Paid ¥36.1B for FY25 and ~¥6.49B for 2026 interim (¥14.11 per 10 A-shares), anchoring a 6.5%–7.5% total shareholder return at ¥205.80.",
              "Organic discipline & clean risk wall: Goodwill is just ¥0.89B (<0.1% of assets); 5,000–6,000 staff ESOP locks in 22,901 R&D engineers, and equity stakes like Avatr are strictly ring-fenced.",
              "A/H parity rule: Tiny 218M H-share float (4.7%) creates a +29.0% premium—buy A-shares at a ~23% discount.",
            ],
          },
          right: {
            name: "Governance Watchpoints & ¥40.9B Block Sales (Risk Checks)",
            lines: [
              "Sole control shift (Feb 8, 2026): Zeng Yuqun (~22.0%–22.45% via Xiamen Ruiting and direct holdings) and Li Ping terminated their 2015 concert-party agreement—streamlining control under Zeng while requiring monitoring of Li Ping's shares.",
              "Co-founder block sale (Nov 2025): Huang Shilin sold 45.63M shares (1.00% stake) via inquiry transfer at ¥376.12/sh, cashing out ¥17.16B.",
              "4th-largest holder block sale (Apr 2026): Ningbo Lianhe (Pei Zhenhua) sold 58.00M shares (1.27% stake, trimming to 4.96%) at ¥410.34/sh for ¥23.80B—totaling ¥40.96B in peak founder sales.",
              "Oct 2026 lock-up clash: The 6-month lock-up on Ningbo Lianhe's ¥23.8B institutional block expired in late October right as Q3 earnings hit, compounding Q4 capitulation (now ~50% below transfer price, flushing weak hands).",
              "Shifting marginal buyer: HKSCC Northbound (#2) and ChiNext ETFs anchor passive float while CATL's ¥20–40B buyback account replaces founder selling as the largest marginal buyer.",
            ],
          },
        },
        appendix: {
          title: "Capital Allocation Ledger (2025–2026 Share Count & Cash Returns)",
          intro: "Tracking H-share dilution vs. A-share buyback cancellations on 4.627B total shares:",
          items: [
            { label: "May 2025 H-Share IPO (3750.HK)", value: "Offshore FX platform", note: "Funded Euro CapEx for Hungary and Spain without onshore FX bottlenecks" },
            { label: "Apr 2026 H-Share Placement", value: "HK$628.20 / HK$39.19B raised", note: "Issued 62.385M shares (+1.37% dilution), lifting share count to 4.627B" },
            { label: "Jul–Dec 2026 A-Share Buyback", value: "¥20–40B (¥6.81B done)", note: "26.1593M shares bought at avg ¥260.33 (¥202.39–331.61), 100% for cancellation" },
            { label: "FY25 & 2026 Interim Dividends", value: "¥36.1B + ¥6.49B (50% payout)", note: "2026 interim ¥14.11/10 sh (¥6.18B A-shares); ~4.5% 2026E dividend yield" },
          ],
        },
      },
    },

    // 7. Dual-Track Tech & Cost Shield (diagram: flowchart)
    {
      id: "tech-shield",
      released: true,
      layout: "diagram",
      source: "宁德时代 2026 中报/三季报、财政部 2026 年第 20 号公告、InfoLink 储能统计、东吴证券单 Wh 测算",
      zh: {
        title: "双轨护盾：单 Wh 盈利拆解、4% 免税技术代差与四重资源对冲",
        stance: "常态化单 Wh 净利仍较二线高 2.5 倍+；钠电/固态享 4% 免消费税红利，洛阳钼业 24.91% 股权把金属通胀变成利润",
        summary:
          "Q3 毛利回落并非“无底洞降价”，而是双税过渡（-1.5 至 -2.0 个百分点）、储能裸电芯占比上升（-0.8 个百分点）与高价库存结转（-0.5 个百分点）所致；向前看，技术免税代差与上游四重对冲构成全行业独一份的反脆弱护城河。",
        diagram: {
          mode: "flowchart",
          caption: "轨道一：单 Wh 盈利桥与新曲线免税护盾 ｜ 轨道二：上游大宗涨价四重反脆弱对冲",
          tracks: [
            {
              title: "轨道一：单位盈利拆解 + AIDC 储能与 4% 消费税免税代差",
              subtitle: "剥离过渡噪音看真实单 Wh 护城河与第二/三曲线",
              tone: "core",
              steps: [
                {
                  step: "单 Wh 盈利桥",
                  title: "阶梯回落但守住 2.5 倍代差",
                  badge: "常态 ¥0.065–0.075",
                  metric: "¥0.109 → ¥0.092 → ¥0.080/Wh",
                  note: "2025（661 GWh）→ 26 9M（~700 GWh）→ 26 Q3（>260 GWh）；纯电池单 Wh 约 ¥0.055–0.060，扣双税与库存滞后仍碾压二线（¥0.02–0.03）",
                },
                {
                  step: "第二曲线",
                  title: "AIDC 零碳微网 + 天恒储能",
                  badge: "H1 营收 +87.54%",
                  metric: "储能毛利率 23.96%",
                  note: "2026 9M 全球储能电芯破 740 GWh（全年冲 1 TWh），天恒（TENER）零衰减锁死海外与 AI 数据中心高毛利大单",
                },
                {
                  step: "免税拐点",
                  title: "第二代“钠新”电池享 4% 税盾",
                  badge: "2026–2028 免消费税",
                  metric: "175 Wh/kg + 99 秒换电",
                  note: "财政部 20 号公告免征钠电消费税；2027.09 常规锂电税升至 4% 后，钠新+巧克力换电获独家 4% 成本护盾催熟 GWh 放量",
                },
                {
                  step: "终极卡位",
                  title: "硫化物全固态电池（免消费税）",
                  badge: "2027 小批量装车",
                  metric: "20 Ah 电芯试产",
                  note: "配合 2026 固态电池安全国标与 2026–2028 免消费税政策，提前锁死未来 5 年高端车企入场券",
                },
              ],
            },
            {
              title: "轨道二：上游大宗（锂/铜/钴/镍）涨价 +10% 四重反脆弱护盾",
              subtitle: "BOM 占比 55%–70%，净冲击趋近中性偏正",
              tone: "neutral",
              steps: [
                {
                  step: "护盾一 · 股权",
                  title: "洛阳钼业 24.91% 核弹对冲",
                  badge: "9M 联营收益 +70.6%",
                  metric: "¥84.35 亿（市价 ~¥660 亿）",
                  note: "铜/钴占 BOM 12%–15%（涨 10% 静态 -0.9 至 -1.2 个百分点），涨价时直接通过全球顶级铜钴龙头权益法收益翻倍赚回",
                },
                {
                  step: "护盾二 · 回收",
                  title: "广东邦普循环闭环 + 印尼镍",
                  badge: "唯一毛利大升板块",
                  metric: "H1 毛利率 27.04% (+5.81 个百分点)",
                  note: "对冲镍/锰/铝（占 BOM 8%–10%，静态 -0.6 至 -0.8 个百分点），叠加高 LFP 占比天然规避镍钴剧烈波动",
                },
                {
                  step: "护盾三 · 自矿",
                  title: "江西枧下窝锂矿 + 钠电顶盖",
                  badge: "成本底仓锁定",
                  metric: "碳酸锂 ~¥9 万/吨低位",
                  note: "碳酸锂占 BOM 18%–25%（涨 10% 静态 -1.4 至 -1.9 个百分点），自控超大锂云母矿+钠电替代封死锂价暴涨天花板",
                },
                {
                  step: "护盾四 · 合同",
                  title: "主流车企金属价格联动长协",
                  badge: "月 / 季动态传导",
                  metric: "净冲击趋近中性偏正",
                  note: "核心金属波动按月/季自动传导至下游售价，仅存在 1–2 季加权库存结转滞后，不伤及长期盈利中枢",
                },
              ],
            },
          ],
          callout: {
            title: "Q3 毛利率 20.69% 压缩项精确解剖",
            body: "Q3 毛利较上半年回落的三大元凶：① 政策双税硬冲击（-1.5 至 -2.0 个百分点：4 月退税 9%→6% + 9 月国内首月 2% 消费税暂全额自担）；② 低价大储裸电芯集中交付（-0.8 个百分点）；③ 高价库存加权结转滞后（-0.5 个百分点）。扣除此三项过渡扰动，龙头单位盈利护城河依然完好。",
            tone: "tip",
          },
        },
      },
      en: {
        title: "Dual-Track Shield: Unit Economics, 4% Tax Exemption & 4-Layer Hedge",
        stance: "Normalized unit profit stays >2.5x Tier-2 peers; sodium/solid-state win a 4% excise-tax shield while CMOC turns metal inflation into profit",
        summary:
          "Q3's 20.69% gross margin was not a structural collapse—it reflected dual-tax transition (-1.5 to -2.0pct), bare ESS cell mix (-0.8pct), and inventory lag (-0.5pct). Forward defenses combine statutory tax-free tech and a four-layer commodity hedge.",
        diagram: {
          mode: "flowchart",
          caption: "Track 1: Unit Profit Bridge, AIDC ESS & 4% Tax Shield | Track 2: Four-Layer Commodity Anti-Fragility Hedge",
          tracks: [
            {
              title: "Track 1: Unit Wh Profit Bridge + AIDC ESS & 4% Tax-Exempt Tech",
              subtitle: "Separating transition noise from structural Wh moats and new curves",
              tone: "core",
              steps: [
                {
                  step: "Unit Wh Bridge",
                  title: "Step-Down Yet >2.5x Peer Edge",
                  badge: "Norm. ¥0.065–0.075",
                  metric: "¥0.109 → ¥0.092 → ¥0.080/Wh",
                  note: "2025 (661 GWh) → 9M26 (~700 GWh) → Q3 (>260 GWh); pure battery ~¥0.055–0.060/Wh, still >2.5x Tier-2 (¥0.02–0.03/Wh)",
                },
                {
                  step: "2nd Curve",
                  title: "AIDC Microgrids + TENER ESS",
                  badge: "H1 Rev +87.54%",
                  metric: "23.96% ESS GM",
                  note: "Global 9M ESS topped 740 GWh (heading to 1 TWh); zero-degradation TENER locks high-margin utility & AI data-center deals",
                },
                {
                  step: "Tax Inflection",
                  title: "Gen-2 Sodium-Ion 4% Tax Shield",
                  badge: "Tax-Free 2026–2028",
                  metric: "175 Wh/kg + 99s Swap",
                  note: "MoF Notice 20 exempts sodium-ion from excise tax; when Li-ion hits 4% in Sep 2027, sodium + Choco-SEB gains a 4% cost wall",
                },
                {
                  step: "Frontier Lock",
                  title: "Sulfide All-Solid-State (Tax-Free)",
                  badge: "2027 Small-Batch EV",
                  metric: "20 Ah Pilot Production",
                  note: "Backed by 2026 national safety standards and 2026–2028 tax exemption, locking in next-5-year premium OEM sockets",
                },
              ],
            },
            {
              title: "Track 2: Four-Layer Upstream Commodity (+10% Shock) Hedge",
              subtitle: "55%–70% of cell BOM, yet net profit impact is neutral-to-positive",
              tone: "neutral",
              steps: [
                {
                  step: "Layer 1 · Equity",
                  title: "CMOC 24.91% Natural Hedge",
                  badge: "9M Equity Inc +70.6%",
                  metric: "¥8.44B (~¥66B Stake)",
                  note: "Copper/cobalt (12%–15% BOM; -0.9 to -1.2pct static per +10%) gets paid back more than 1-for-1 via CMOC associate earnings",
                },
                {
                  step: "Layer 2 · Loop",
                  title: "Brunp Recycling + Indonesia Ni",
                  badge: "Only Margin Expander",
                  metric: "27.04% H1 GM (+5.81pct)",
                  note: "Buffers Ni/Mn/Al (8%–10% BOM; -0.6 to -0.8pct static) alongside heavy LFP mix that naturally avoids nickel/cobalt spikes",
                },
                {
                  step: "Layer 3 · Mine",
                  title: "Jianxiawo Lithium Mine Floor",
                  badge: "Self-Owned Supply",
                  metric: "Li2CO3 ~¥90k/t trough",
                  note: "Lithium (18%–25% BOM; -1.4 to -1.9pct static) is capped by CATL's giant Jiangxi lepidolite mine plus sodium-ion substitution",
                },
                {
                  step: "Layer 4 · Index",
                  title: "Metal-Indexed OEM Contracts",
                  badge: "Monthly/Qtr Pass-Through",
                  metric: "Net Impact Neutral+",
                  note: "Long-term OEM contracts pass metal swings automatically with a 1–2 quarter inventory lag, defending normalized margins",
                },
              ],
            },
          ],
          callout: {
            title: "Exact Anatomy of Q3's 20.69% Gross Margin Dip",
            body: "Three transitory items explain Q3 compression: 1) Dual-tax transition (-1.5 to -2.0pct from April's 9%→6% rebate cut & September's unpassed 2% excise tax); 2) Legacy low-price ESS bare cell deliveries (-0.8pct); 3) Weighted-average inventory cost lag (-0.5pct).",
            tone: "tip",
          },
        },
      },
    },

    // 8. 2026 Q3 Cash Flow & Net Cash Deduplication Bridge (bridge)
    {
      id: "cash-stress",
      released: true,
      layout: "bridge",
      source: "宁德时代 2026 三季报资产负债表（2026-09-30）、供应链金融披露与欧美地缘三档压测模型",
      zh: {
        title: "现金流排雷与净现金去重瀑布桥：为什么 ¥2,467 亿净现金只能按 ¥826 亿计价？",
        stance: "Q3 OCF 暴跌至 ¥14.09 亿系主动压降应付（-¥216 亿）与备货（+¥140 亿）所致，估值必须扣光质保金与账期缓冲",
        summary:
          "截至 2026-09-30 宁德账面广义现金高达 ¥4,325.94 亿，毫无流动性危机；但买方模型绝不可把 ¥2,467 亿表观净现金全额算进估值——必须全额扣除 ¥1,041 亿质保/返利预计负债与 ¥600 亿账期缩短营运资金缓冲，方得真实可自由分配超额净现金 ¥826 亿。",
        bridge: {
          caption: "2026 Q3 宁德时代广义现金 → 保守可自由分配超额净现金盈利拆解瀑布桥（整数口径，单位：人民币亿元）",
          steps: [
            {
              label: "1. 账面广义现金储备",
              value: 4326,
              kind: "base",
              display: "¥4,326 亿",
              note: "货币资金 ¥3,698.14 亿 + 交易性金融资产 ¥627.80 亿 = ¥4,325.94 亿，全球电池业最厚现金底盘。",
            },
            {
              label: "2. 减：全部有息负债",
              value: -1859,
              kind: "sub",
              display: "-¥1,859 亿",
              note: "短借 ¥398.98 亿 + 一年内到期 ¥168.71 亿 + 长借 ¥763.55 亿 + 应付债券 ¥527.38 亿（+1,432%）= ¥1,858.62 亿；表观净现金 ¥2,467 亿。",
            },
            {
              label: "3. 减：质保及返利预计负债",
              value: -1041,
              kind: "sub",
              display: "-¥1,041 亿",
              note: "2026 Q3 预计负债 ¥1,041.11 亿（+22.0% YTD，约 60% 质保金 ¥625 亿 + 40% 返利 ¥416 亿），属类保险浮存金，严禁当自由现金。",
            },
            {
              label: "4. 减：供应链账期压缩缓冲",
              value: -600,
              kind: "sub",
              display: "-¥600 亿",
              note: "应付账款/票据 ¥3,333.72 亿（含 H1 供应链融单 ¥577.64 亿），若账期永久缩短 15–20 天将消耗 ¥500–700 亿，审慎预留 ¥600 亿。",
            },
            {
              label: "= 保守可自由分配超额净现金",
              value: 826,
              kind: "total",
              display: "¥826 亿",
              note: "合并口径对齐：4,326 − 1,859 − 1,041 − 600 = 826 亿元，作为唯一洁净净现金项按 1.0x 计入 SOTP。",
            },
          ],
        },
        formula: {
          title: "欧美地缘与 1260H/FEOC 极端情景税后净利压测公式",
          expression: "Δ归母净利 = 境外毛利损失（¥567亿 × 降幅） × 1.2x 固定成本去杠杆 × (1 − 19% 有效税率)",
          variables: [
            { symbol: "¥567 亿", meaning: "2026E 境外毛利池（境外营收 ~¥1,900 亿 × 29.97% 毛利率，占总毛利 >40%）" },
            { symbol: "1.2x", meaning: "欧洲/海外工厂重资产产能利用率下滑引发的固定折旧去杠杆放大系数" },
          ],
          note: "即便按最极端的“欧美市场腰斩 -50%”压测，2027E 归母净利仍有 ¥643 亿，对应现价 ¥205.80 市盈率仅 14.8x。",
        },
        appendix: {
          title: "展开核对：Q3 现金流骤降 ¥356 亿抽水真相 & 欧美地缘 -15%/-30%/-50% 三档压测表",
          intro: "穿透资产负债表异常变动与欧美极端封锁下的 2027E 盈利底线（基准 2027E 净利 ¥920 亿 / EPS ¥19.88 / 现价 10.4x）：",
          items: [
            { label: "Q3 OCF ¥14.09 亿抽水拆解", value: "-¥356 亿营运占用", note: "Q3 主动压降应付账款/票据超 -¥216 亿（从 H1 峰值 >¥3,550 亿降至 ¥3,333.72 亿）+ 存货单季再增 +¥140 亿至 ¥1,448 亿（+53.2% YTD，警惕 Q4 锂价下跌计提跌价风险）；合同负债降 17.4% 至 ¥406.69 亿；在建工程 +44.7% 至 ¥430.32 亿" },
            { label: "双税新政静态 vs 传导", value: "转嫁 50%–80%+", note: "2027.01 退税 6%→0%（静态 ~¥95–108 亿）靠欧美提价 50%–65% + 匈牙利本地替代；2026.09/2027.09 消费税 2%→4%（静态 ~¥83/166 亿）2–3 季内向下游分摊 70%–80%+" },
            { label: "轻度摩擦（境外 -15%）", value: "2027E 净利 ¥837 亿", note: "美国大储受阻、欧洲正常：境外毛利 -¥85 亿 → EPS ¥18.09（-9.0%），现价 ¥205.80 隐含 P/E 11.4x" },
            { label: "中度封锁（境外 -30%）", value: "2027E 净利 ¥755 亿", note: "北美归零 + 欧洲局部关税：境外毛利 -¥170 亿 → EPS ¥16.32（-17.9%），现价隐含 P/E 12.6x" },
            { label: "极端休克（境外 -50%）", value: "2027E 净利 ¥643 亿", note: "欧美市场腰斩式脱钩：境外毛利 -¥285 亿 → EPS ¥13.90（-30.1%），现价隐含 P/E 仅 14.8x——恐慌已被充分定价" },
          ],
        },
        footnotes: [
          { id: "1", text: "瀑布桥为保证整数口径完全对齐，对广义现金（4,325.94→4,326）、有息负债（1,858.62→1,859）、预计负债（1,041.11→1,041）做标准四舍五入，净值 826 亿与精确差额 826.21 亿吻合。" },
        ],
        deepDives: [
          {
            "tag": "现金含金量",
            "prompt": "宁德时代账上趴着 4,326 亿元现金，为什么保守估值时只能把 826 亿元当成自由超额净现金？",
            "summary": "核心结论：账面现金不能直接等于“老板随时能分掉的钱”。从 ¥4,325.94 亿广义现金里扣掉 ¥1,858.62 亿有息负债后，还必须扣除 ¥1,041 亿质保与返利预计负债，以及 ¥600 亿日常运营周转底仓，最终真正洁净的超额净现金是 ¥826 亿。",
            "points": [
              {
                "label": "第一步扣债：名义净现金 ¥2,467 亿",
                "value": "¥4,326 亿现金 − ¥1,859 亿负债",
                "text": "广义现金包含 ¥3,698.14 亿货币资金和 ¥627.80 亿交易性金融资产；有息负债里包含 ¥527.38 亿应付债券。"
              },
              {
                "label": "第二步去重：剔除质保返利与运营底仓",
                "value": "−¥1,041 亿预计负债 − ¥600 亿运营金 = ¥826 亿",
                "text": "动力电池动辄 8 年质保，预计负债是未来迟早要兑付的刚性支出；再加上年营收超四千亿的制造巨头必须保留 ¥600 亿运营安全垫，剩下的 ¥826 亿才能按 1 倍净现金计入估值。"
              },
              {
                "label": "Q3 经营现金流骤降解读：主动还账+备货所致",
                "value": "Q3 经营现金流 ¥14.09 亿",
                "text": "单季现金流缩水主因是主动偿还了 ¥216 亿应付账款并增加了 ¥140 亿旺季备货，属于营运资金节奏波动，而非盈利恶化。"
              }
            ]
          }
        ],
      },
      en: {
        title: "Cash Forensic & Net Cash Deduplication Bridge: ¥246.7B → ¥82.6B",
        stance: "Q3's ¥1.41B OCF stemmed from payables compression (-¥21.6B) and inventory build (+¥14.0B); SOTP must strip provisions & WC buffers",
        summary:
          "With ¥432.59B gross cash at Q3 2026, CATL faces zero liquidity stress—yet buy-side valuation must never count headline ¥246.73B net cash in full. Deducting ¥104.11B warranty/rebate provisions and a ¥60.0B payables buffer leaves ¥82.6B in conservative excess free cash.",
        bridge: {
          caption: "Q3 2026 Gross Cash → Conservative Excess Free Cash Waterfall (RMB 100M integers; displayed in ¥B)",
          steps: [
            {
              label: "1. Gross Cash & Financial Assets",
              value: 4326,
              kind: "base",
              display: "¥432.6B",
              note: "Cash ¥369.81B + trading financial assets ¥62.78B = ¥432.59B—the deepest balance sheet in global batteries.",
            },
            {
              label: "2. Less: Total Interest-Bearing Debt",
              value: -1859,
              kind: "sub",
              display: "-¥185.9B",
              note: "ST debt ¥39.90B + current LT ¥16.87B + LT debt ¥76.36B + bonds ¥52.74B (+1,432%) = ¥185.86B; headline net cash ¥246.7B.",
            },
            {
              label: "3. Less: Warranty & Rebate Provisions",
              value: -1041,
              kind: "sub",
              display: "-¥104.1B",
              note: "¥104.11B (+22.0% YTD; ~60% warranty ¥62.5B + ~40% rebates ¥41.6B)—insurance-like float that cannot be valued as free cash.",
            },
            {
              label: "4. Less: Supplier WC / Payables Buffer",
              value: -600,
              kind: "sub",
              display: "-¥60.0B",
              note: "Payables/notes total ¥333.37B (incl. ¥57.76B H1 supply-chain finance); shortening payment terms by 15–20 days absorbs ¥50–70B.",
            },
            {
              label: "= Conservative Excess Free Cash",
              value: 826,
              kind: "total",
              display: "¥82.6B",
              note: "Exact zero-diff: 4,326 − 1,859 − 1,041 − 600 = 826 (¥82.6B), entering SOTP cleanly at 1.0x.",
            },
          ],
        },
        formula: {
          title: "Geopolitical & 1260H/FEOC Stress-Test Net Profit Formula",
          expression: "ΔNet Profit = Overseas GP Loss (¥56.7B × Shock%) × 1.2x Fixed-Cost Deleverage × (1 − 19% Tax)",
          variables: [
            { symbol: "¥56.7B", meaning: "2026E overseas gross profit pool (~¥190B rev × 29.97% GM, >40% of group GP)" },
            { symbol: "1.2x", meaning: "Operating deleverage multiplier on fixed overseas plant depreciation" },
          ],
          note: "Even in an extreme -50% Western decoupling shock, 2027E net profit holds at ¥64.3B—just 14.8x P/E at ¥205.80.",
        },
        appendix: {
          title: "Forensic Breakdown: Q3 ¥35.6B Cash Drain & -15%/-30%/-50% Geopolitical Stress Test",
          intro: "Balance-sheet drivers behind Q3's OCF drop and 2027E earnings floor (vs. Base ¥92.0B NI / ¥19.88 EPS / 10.4x P/E):",
          items: [
            { label: "Q3 ¥1.41B OCF Cash Drain", value: "-¥35.6B WC absorption", note: "Payables/notes compressed >¥21.6B in Q3 (from >¥355B H1 peak to ¥333.37B) + inventory rose +¥14.0B in Q3 to ¥144.8B (+53.2% YTD; watch Q4 lithium write-down risk); contract liabilities -17.4% to ¥40.67B; CIP +44.7% to ¥43.03B" },
            { label: "Dual-Tax Static vs Pass-Through", value: "50%–80%+ passed", note: "Jan 2027 rebate 6%→0% (static ~¥9.5–10.8B) hedged by 50%–65% price pass-through + Hungary ramp; 2%→4% excise tax (static ~¥8.3/16.6B) passed 70%–80%+ in 2–3 quarters" },
            { label: "Mild Friction (-15% Overseas)", value: "2027E NI ¥83.7B", note: "US ESS hit, EU intact: -¥8.5B GP → EPS ¥18.09 (-9.0%), implied P/E 11.4x at ¥205.80" },
            { label: "Moderate Blockade (-30% Overseas)", value: "2027E NI ¥75.5B", note: "US zeroed + partial EU tariffs: -¥17.0B GP → EPS ¥16.32 (-17.9%), implied P/E 12.6x" },
            { label: "Extreme Shock (-50% Decoupling)", value: "2027E NI ¥64.3B", note: "Western markets halved: -¥28.5B GP → EPS ¥13.90 (-30.1%), implied P/E 14.8x—already priced in" },
          ],
        },
        footnotes: [
          { id: "1", text: "Integer rounding in RMB 100M (4,325.94→4,326; 1,858.62→1,859; 1,041.11→1,041) yields 826 (¥82.6B), matching exact 826.21." },
        ],
      },
    },

    // 9. Deduplicated SOTP Valuation, Scenarios & 6 Quarterly KPIs (scenarios)
    {
      id: "valuation",
      released: true,
      layout: "scenarios",
      source: "宁德时代 2027E 去重 SOTP 模型、三情景推演、伟大公司基因体检与 Kill Switch（46.27 亿股，基准价 ¥205.80）",
      zh: {
        title: "去重 SOTP 估值、三情景标尺与每季必看 6 大 KPI",
        stance: "严禁联营收益与质保现金重复计价：去重 SOTP 合理价 ¥293.73（+42.7%），下行仅 -10.6%，乐观重估看 ¥420.14",
        summary:
          "按 2027E 审慎基准合并净利 ¥920 亿（+7.0%）剔除 ¥120 亿联营收益得纯电池主业 ¥800 亿，叠加 ¥826 亿洁净超额现金与 15% 折价后的 ¥765 亿联营股权池，锚定 A 股现价 ¥205.80 给出 Bear / Base / Bull 三情景标尺与 6 项季度盯盘仪表盘。",
        formula: {
          title: "严苛去重 SOTP 估值公式（2027E 基准，46.27 亿股）",
          expression: "合理总市值 = 纯电池主业 (¥800亿 × 15.0x) + 超额净现金 (¥826亿) + 联营股权池 (¥900亿 × 0.85) = ¥13,591亿 (¥293.73/股)",
          variables: [
            { symbol: "¥12,000 亿", meaning: "纯电池主业（占 88.3%）：2027E 合并 ¥920 亿 − 联营 ¥120 亿 = ¥800 亿，给 15.0x（较历史 22x 折让 32%）" },
            { symbol: "¥826 亿", meaning: "保守超额净现金（占 6.1%）：净现金 ¥2,467 亿 − 预计负债 ¥1,041 亿 − 账期缓冲 ¥600 亿" },
            { symbol: "¥765 亿", meaning: "联营股权池（占 5.6%）：洛阳钼业 24.91%（~¥660 亿）+ 阿维塔等（~¥240 亿）= ¥900 亿 × 0.85 折价" },
            { symbol: "¥0 期权垫", meaning: "换电/全固态/LRS 暂不计价；若计入回购缩股至 45.50 亿股（扣现金 ¥170 亿），每股合理值升至 ¥294.97（+43.3%）" },
          ],
          note: "广东邦普与枧下窝锂矿已并表反映在主业利润中，SOTP 单独增量计 ¥0，彻底杜绝重复计价。",
        },
        scenarios: {
          caption: "12 个月维度 A 股目标价区间标尺（锚定 2026-12-07 收盘价 ¥205.80，46.27 亿股）",
          cards: [
            {
              tag: "乐观情景 Bull",
              title: "双税出清份额破 42%，AIDC 与固态共振重估",
              headline: "¥420.14 / 股",
              tone: "bull",
              range: {
                min: 370,
                max: 455,
                scaleMax: 480,
                baseline: 205.8,
                baselineLabel: "现价 ¥205.80",
                unit: "¥",
              },
              metrics: [
                { label: "2027E 合并净利", value: "¥1,080 亿" },
                { label: "目标合并 P/E", value: "18.0x" },
                { label: "目标总市值", value: "¥19,440 亿" },
                { label: "股价空间（不含息）", value: "+104.1%" },
              ],
              premise: "双税暴力出清二三线对手致全球份额突破 42%，AI 数据中心大储超预期，钠电免税放量叠加硫化物全固态催化。",
              verdict: "业绩与估值戴维斯双击，重回全球成长白马定价区间。",
            },
            {
              tag: "基准情景 Base",
              title: "去重 SOTP 合理中枢，稳健修复 + 高股东回报",
              headline: "¥293.73 / 股",
              tone: "base",
              range: {
                min: 270,
                max: 325,
                scaleMax: 480,
                baseline: 205.8,
                baselineLabel: "现价 ¥205.80",
                unit: "¥",
              },
              metrics: [
                { label: "2027E 合并净利", value: "¥920 亿 (+7%)" },
                { label: "去重 SOTP 隐含 P/E", value: "14.8x" },
                { label: "SOTP 合理市值", value: "¥13,591 亿" },
                { label: "空间 + 股东回报", value: "+42.7% (+6.5%)" },
              ],
              premise: "匈牙利 100 GWh 顺利放量对冲退税取消，消费税向下游传导 70%，综合毛利率企稳 21%–22%。",
              verdict: "B 类核心压舱石：3–5 年合理复利空间 1.5x–2.5x（叠加分红缩股年化 IRR 15%–22%）。",
            },
            {
              tag: "悲观情景 Bear",
              title: "储能价格战失控 + 双税传导受阻 + 北美封锁",
              headline: "¥183.92 / 股",
              tone: "bear",
              range: {
                min: 160,
                max: 200,
                scaleMax: 480,
                baseline: 205.8,
                baselineLabel: "现价 ¥205.80",
                unit: "¥",
              },
              metrics: [
                { label: "2027E 合并净利", value: "¥740 亿" },
                { label: "目标合并 P/E", value: "11.5x" },
                { label: "目标总市值", value: "¥8,510 亿" },
                { label: "潜在回撤空间", value: "-10.6%" },
              ],
              premise: "2027 储能爆发激烈价格战、双税仅传导 30%、北美彻底封锁，综合毛利率跌破 19%。",
              verdict: "估值压缩至纯周期股区间，但 6.5%–7.5% 高分红与注销回购构成极硬底部支撑。",
            },
          ],
          gauges: {
            title: "买方每季必看 6 项核心 KPI 跟踪仪表盘",
            items: [
              { index: "01", label: "综合 & 境外毛利率", signal: "紧盯 Q4 / 2027 Q1 守住 20.5%–22.0% 底线、境外守住 27%+" },
              { index: "02", label: "单季 OCF 与净现比", signal: "验证 Q3 ¥14.09 亿为一次性账期压缩，要求 Q4 净现比回升 >1.0x" },
              { index: "03", label: "存货周转与减值", signal: "盯防 ¥1,448 亿存货在锂价回落期的跌价计提（9M 减值 ¥35.95 亿）" },
              { index: "04", label: "匈牙利 & 西班牙进度", signal: "追踪德布勒森 100 GWh 爬坡与萨拉戈萨动工，直接对冲退税归零" },
              { index: "05", label: "注销回购 & H/A 溢价", signal: "追踪 ¥200–400 亿回购落地速率（已买 ¥68.1 亿），溢价未收敛坚守 A 股" },
              { index: "06", label: "钠新免税 & 洛钼收益", signal: "验证 4% 消费税免征放量拐点与联营投资收益（9M ¥84.35 亿）对冲力" },
            ],
          },
        },
        appendix: {
          title: "展开核对：伟大公司 6 大基因打分、五大无条件证伪红线与催化剂日历",
          intro: "组合定位为 B 类全球垄断复利压舱石，附 2026.12–2027.12 催化剂与严苛退出边界：",
          items: [
            { label: "伟大公司 6 大基因（总评高优）", value: "4.5 / 3.5 / 5.0 / 5.0 / 4.0 / 4.0", note: "成本/能力悬崖 4.5★｜软硬生态锁死 3.5★（靠 LRS+换电补强）｜多幕 S 曲线 5.0★｜创始工程师偏执狂 5.0★｜经营杠杆现金流 4.0★｜5–10 年赔率 4.0★" },
            { label: "止损红线 1：双税传导与价格战失控", value: "GM 连 2 季 <18.5%", note: "或纯电池单 Wh 净利跌破 ¥0.045/Wh，立即无条件推翻供给侧出清假设" },
            { label: "止损红线 2：现金流结构性失血", value: "OCF/净利连 2 季 <70%", note: "2026 Q4 与 2027 Q1 连续不达标，或单年存货跌价计提超 ¥100 亿" },
            { label: "止损红线 3 & 4：份额与地缘防线", value: "全球份额 <34% / 境外 <-15%", note: "SNE 全球动力份额连 2 季 <34%（海外 <28%），或匈牙利延期 >12 个月 / 境外营收连 2 季 <-15%" },
            { label: "止损红线 5：资本回报纪律违背", value: "回购 <¥200 亿 / 分红 <40%", note: "注销式回购未达下限或年度现金分红率跌破 40%，托底逻辑失效" },
            { label: "未来 12 个月核心催化剂", value: "2026.12 – 2027H2", note: "12–1 月回购放量与退税归零二线涨价 → 3 月年报 50% 分红（>¥420 亿）与 Q4 OCF 修复 → Q1–Q2 匈牙利量产 → H2 全固态装车与钠电免税放量" },
            { label: "产业链 10x 候选雷达", value: "三条瓶颈线索", note: "① 硫化物固态电解质与干法电极设备（如先导智能等）；② AIDC 构网型微电网与液冷/逆变器；③ 重卡/船舶无人换电运营商" },
          ],
        },
      },
      en: {
        title: "Deduplicated SOTP, Scenario Ruler & 6 Quarterly KPIs",
        stance: "Zero double-counting on CMOC or warranty cash: SOTP fair value ¥293.73 (+42.7%), Bear downside -10.6%, Bull ¥420.14",
        summary:
          "Starting from a cautious ¥92.0B 2027E consolidated profit (+7.0%), stripping ¥12.0B associate earnings leaves ¥80.0B core battery profit—combined with ¥82.6B excess free cash and ¥76.5B discounted associates, anchored to ¥205.80 across three scenarios.",
        formula: {
          title: "Strict Deduplicated SOTP Formula (2027E Base, 4.627B Shares)",
          expression: "SOTP = Core Battery (¥80.0B × 15.0x) + Excess Cash (¥82.6B) + CMOC/Associates (¥90.0B × 0.85) = ¥1,359.1B (¥293.73/sh)",
          variables: [
            { symbol: "¥1,200.0B", meaning: "Core Battery (88.3%): 2027E ¥92.0B − ¥12.0B associates = ¥80.0B at 15.0x (32% below 22x historical mean)" },
            { symbol: "¥82.6B", meaning: "Conservative Excess Cash (6.1%): ¥246.7B net cash − ¥104.1B provisions − ¥60.0B WC buffer" },
            { symbol: "¥76.5B", meaning: "Associates Pool (5.6%): CMOC 24.91% (~¥66B) + Avatr/others (~¥24B) = ¥90.0B at 15% tax/liquidity haircut" },
            { symbol: "¥0 Free Options", meaning: "Swap/Solid-State/LRS at ¥0; post-buyback (4.55B shares less ¥17B cash) lifts fair value to ¥294.97 (+43.3%)" },
          ],
          note: "Consolidated Brunp recycling and Jianxiawo mine are already in core profit and receive ¥0 separate SOTP add-on.",
        },
        scenarios: {
          caption: "12-Month A-Share Target Price Ruler (anchored to Dec 7, 2026 spot ¥205.80 on 4.627B shares)",
          cards: [
            {
              tag: "Bull Case",
              title: "Dual-tax shakeout lifts share >42% + AIDC & solid-state re-rating",
              headline: "¥420.14 / sh",
              tone: "bull",
              range: {
                min: 370,
                max: 455,
                scaleMax: 480,
                baseline: 205.8,
                baselineLabel: "Spot ¥205.80",
                unit: "¥",
              },
              metrics: [
                { label: "2027E Consol. NI", value: "¥108.0B" },
                { label: "Target Consol. P/E", value: "18.0x" },
                { label: "Target Market Cap", value: "¥1,944.0B" },
                { label: "Price Upside (ex-yield)", value: "+104.1%" },
              ],
              premise: "Dual taxes force Tier-2 exits pushing global share past 42%, AIDC ESS beats, and tax-free sodium + solid-state catalyze multiples.",
              verdict: "Full earnings + multiple expansion back to global growth-leader territory.",
            },
            {
              tag: "Base Case",
              title: "Deduplicated SOTP core: steady repair + 6.5%–7.5% yield",
              headline: "¥293.73 / sh",
              tone: "base",
              range: {
                min: 270,
                max: 325,
                scaleMax: 480,
                baseline: 205.8,
                baselineLabel: "Spot ¥205.80",
                unit: "¥",
              },
              metrics: [
                { label: "2027E Consol. NI", value: "¥92.0B (+7%)" },
                { label: "Implied SOTP P/E", value: "14.8x" },
                { label: "SOTP Fair Value", value: "¥1,359.1B" },
                { label: "Upside + Yield", value: "+42.7% (+6.5%)" },
              ],
              premise: "Hungary 100 GWh ramps to offset export-rebate exit, 70% excise tax passes through, and blended GM stabilizes at 21%–22%.",
              verdict: "Class-B core compounder targeting 1.5x–2.5x over 3–5 years (15%–22% IRR incl. yield).",
            },
            {
              tag: "Bear Case",
              title: "ESS price war + weak tax pass-through + US blockade",
              headline: "¥183.92 / sh",
              tone: "bear",
              range: {
                min: 160,
                max: 200,
                scaleMax: 480,
                baseline: 205.8,
                baselineLabel: "Spot ¥205.80",
                unit: "¥",
              },
              metrics: [
                { label: "2027E Consol. NI", value: "¥74.0B" },
                { label: "Target Consol. P/E", value: "11.5x" },
                { label: "Target Market Cap", value: "¥851.0B" },
                { label: "Downside Risk", value: "-10.6%" },
              ],
              premise: "Severe 2027 ESS price war, only 30% dual-tax pass-through, full North America lock-out, and blended GM below 19%.",
              verdict: "De-rates to cyclical valuation, yet 6.5%–7.5% dividend and cancellation buyback build a hard floor.",
            },
          ],
          gauges: {
            title: "6 Mandatory Quarterly KPI Gauges",
            items: [
              { index: "01", label: "Blended & Overseas GM", signal: "Hold 20.5%–22.0% group floor & 27%+ overseas GM post-dual-tax" },
              { index: "02", label: "Quarterly OCF / NI", signal: "Confirm Q3 ¥1.41B was one-off WC timing; require Q4 rebound >1.0x" },
              { index: "03", label: "Inventory & Impairments", signal: "Track ¥144.8B inventory vs lithium prices (9M impairment ¥3.60B)" },
              { index: "04", label: "Hungary & Spain Ramp", signal: "Monitor Debrecen 100 GWh output & Zaragoza build as physical tax hedge" },
              { index: "05", label: "Buyback & H/A Spread", signal: "Track ¥20–40B cancellation pace (¥6.81B done); stay in A-share" },
              { index: "06", label: "Sodium-Ion & CMOC Hedge", signal: "Verify tax-free sodium ramp & associate earnings (9M ¥8.44B)" },
            ],
          },
        },
        appendix: {
          title: "Great Company 6-Gene Scorecard, 5 Hard Kill Switches & Catalysts",
          intro: "Positioned as a Class-B global monopoly bedrock with strict exit triggers and 12-month milestones:",
          items: [
            { label: "6-Gene Scorecard (Strong)", value: "4.5 / 3.5 / 5.0 / 5.0 / 4.0 / 4.0", note: "Cost/Capability Cliff 4.5★ | Ecosystem Lock-In 3.5★ (LRS+Swap rising) | Multi-Act S-Curves 5.0★ | Founder Engineer 5.0★ | Cash/Leverage 4.0★ | 5–10Y Asymmetry 4.0★" },
            { label: "Kill Switch 1: Margin & Tax Failure", value: "GM <18.5% for 2Q", note: "Or pure battery unit profit <¥0.045/Wh—invalidates the supply-side shakeout thesis" },
            { label: "Kill Switch 2: Cash Conversion Crack", value: "OCF/NI <70% for 2Q", note: "If Q4 2026 & Q1 2027 stay below 70%, or annual inventory write-downs exceed ¥10.0B" },
            { label: "Kill Switch 3 & 4: Share & Geopolitics", value: "Share <34% / Intl <-15%", note: "Global EV share <34% (overseas <28%) for 2Q, or Hungary delayed >12m / overseas rev <-15% for 2Q" },
            { label: "Kill Switch 5: Return Discipline", value: "Buyback <¥20B / Div <40%", note: "Failing the ¥20B buyback floor or cutting annual cash payout ratio below 40%" },
            { label: "Next 12M Catalyst Calendar", value: "Dec 2026 – 2027H2", note: "Dec–Jan buyback ramp & post-rebate Tier-2 hikes → Mar FY26 50% dividend (>¥42B) & Q4 OCF repair → Q1–Q2 Hungary ramp → H2 solid-state pilot & tax-free sodium inflection" },
            { label: "Adjacent 10x Radar", value: "Three Bottleneck Leads", note: "1) Sulfide solid-state electrolytes & dry-electrode gear (e.g., Lead Intelligent); 2) AIDC grid-forming microgrids & inverters; 3) Heavy-truck/marine swap operators" },
          ],
        },
      },
    },
  ],
};
