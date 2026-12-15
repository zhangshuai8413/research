import type { Book } from "../types";

export const tsmcBook: Book = {
  id: "tsmc",
  shelf: "company",
  updated: "2026-12-13",
  frame: {
    zh: {
      title: "看懂台积电（美股 TSM / 台股 2330.TW），先抓这 3 个大白话问题",
      points: [
        "1. 赚得像印钞机，为什么市盈率只有 14 倍多？2026 年 Q3 台积电单季营收冲到 1.49 万亿台币（467.2 亿美元）、毛利率 66.4%、净利润暴涨 +68.7%，10–11 月合计卖出 1.15 万亿台币（11 月单月 +63.5%）已提前锁死 Q4 超预期。坐拥 41% 净资产收益率的“AI 算力总厂”，美股却只卖 14.6 倍明年市盈率（台股仅 14.0 倍），核心原因就是市场提前扣掉了台海地缘折价。",
        "2. 海外建厂那么贵、台湾又涨电价，高毛利率守得住吗？美国亚利桑那、日本熊本、德国德累斯顿三座海外厂对全公司毛利率的拖累，将从 2–3 个百分点扩到 3–4 个百分点，加上台湾电价翻倍（拖累 ≥1 个百分点）和明年 800 亿美元建厂开支——靠 2 纳米顶级芯片（3 万美元/片）和 AI 先进封装（CoWoS-L）持续提价，能不能把常态毛利率死守在 62%–65%？",
        "3. 美股和台股买哪个更划算？外资持股降到约 68%（21 年新低），把美股存托凭证（ADR）相对台股的溢价从去年 25%+ 挤干到了如今的 +4.43%（美股 $335.10 vs 台股 NT$2,120）。就算永久扣掉 25%–30% 台海折价，美股和台股到底值多少钱、该买哪一边？",
      ],
    },
    en: {
      title: "Read TSMC (NYSE: TSM / TWSE: 2330.TW) through three questions",
      points: [
        "Q3 2026 revenue surged to NT$1,494.24B ($46.72B) at 66.4% gross margin and +68.7% net profit, while Oct+Nov sales hit NT$1,148.80B (Nov NT$561.91B, +63.5% YoY), locking in a Q4 beat—why does a 41%-ROE 'Central Bank of Compute' trade at just 14.6x FY27E P/E (14.0x in Taipei)?",
        "With Arizona, Kumamoto, and Dresden fab dilution widening from 2–3pct to 3–4pct, Taiwan power costs doubling (≥1pct drag), and FY27E CapEx nearing $80B—can N2 ($30k/wafer) and CoWoS-L pricing defend a 62%–65% structural gross margin?",
        "Foreign ownership hit a 21-year low (~68%), crushing the ADR premium from 25%+ down to +4.43% (TSM $335.10 vs. 2330.TW NT$2,120): after a permanent 25%–30% Taiwan Strait discount, how should investors value and pick between TSM and 2330.TW?",
      ],
    },
  },
  zh: {
    title: "台积电：66% 毛利率、只卖 14.6 倍市盈率的“AI 算力总厂”",
    stance: "2 纳米芯片（3 万美元/片）和 AI 先进封装的垄断提价权，足以消化海外建厂 3–4 个百分点的毛利拖累；就算永久打 7.5 折算地缘风险，14.6 倍远期市盈率仍是全球 AI 产业链最稳的压舱石",
    blurb:
      "基于 2026 年 Q3 财报与 10–11 月官方营收（11 月 5,619.1 亿台币，同比 +63.5%），用大白话拆透台积电：① 1.49 万亿台币单季营收怎么炼出 51.1% 净利率（并挤掉 Q2 卖老股的一次性浮盈）；② AI 高性能计算占 68% 与 2 纳米首季破 8% 的升级图谱；③ 对比全球六大半导体巨头看清 30% 台海折价；④ 拆解海外三厂成本、800 亿建厂现金流与英特尔/三星追赶真相；⑤ 给出美股/台股双轨目标价。",
  },
  en: {
    title: "TSMC: The 66%-Margin Central Bank of Compute at 14.6x",
    stance: "N2 ($30k/wafer) + CoWoS-L pricing absorbs 3–4pct overseas fab dilution; even after a 25%–30% Taiwan Strait discount, 14.6x FY27E P/E is AI's premier ballast",
    blurb:
      "Built from Q3 2026 Form 6-K and official Oct–Nov sales (Nov NT$561.91B, +63.5% YoY): zero-diff NT$1.49T P&L Sankey stripping Q2's VIS gain, HPC 68% & 2nm 8% stacked ramp, 6-giant valuation scatter, overseas-dilution margin bridge, foundry moat compare vs Intel 18A/Samsung SF2, global fab & $80B CapEx sheet, ADR flywheel Mermaid, and dual-track scenarios.",
  },
  chapters: [
    // 1. Core Verdict (thesis)
    {
      id: "verdict",
      released: true,
      layout: "thesis",
      source: "台积电 Q3 2026 Form 6-K（2026-10-15）、2026 年 10–11 月官方营收公告（12-10 披露 11 月 NT$561.91B）；收盘价与汇率（33.033）截至 2026-12-09",
      zh: {
        title: "一页结论：66% 毛利、41% 净资产回报率的芯片总厂，为什么只卖 14.6 倍？",
        stance: "全球科技组合第一压舱石：顶级赚钱能力碰上地缘情绪压制，造就了罕见的错配——现价 $335.10 既有稳健业绩增长，也有估值修复空间",
        summary:
          "2026 年的台积电早已不是普通的周期代工厂，而是全球 AI 时代的“算力总厂”：Q3 单季营收 1.494 万亿台币（467.2 亿美元，同比 +41.2%）、毛利率 66.4%、净利润 7,630.6 亿台币（+68.7%），10 月卖出 5,868.9 亿（+59.7%）、11 月再卖 5,619.1 亿（+63.5%、环比 -4.3%），前两个月就完成了 Q4 目标的 67.8%。但截至 2026 年 12 月 9 日收盘，美股报 $335.10（台股报 NT$2,120），只卖明年预期盈利的 14.6 倍。",
        points: [
          {
            judge: "核心判断一：垄断提价权完胜海外建厂成本，常态毛利率永久抬升到 62%–65%",
            contrast: {
              left: "66.4% 毛利率",
              leftLabel: "2026 Q3 实际（2 纳米首季放量仅微降 1.3 个点）",
              right: "-3~4个点 / -1个点",
              rightLabel: "海外三厂中后期毛利拖累 + 台湾电价拖累",
            },
            anchor:
              "看空者总盯着管理层早年保守说的“53% 底线”，担心海外建厂拖垮利润；但实际上 2 纳米芯片每片晶圆卖 3 万美元以上（比 3 纳米暴涨 50%–66%），AI 先进封装（CoWoS-L）持续提价 10%–20%，美国亚利桑那工厂还向客户额外收 15%–30%“美国制造溢价”，完全盖过了 4–5 个百分点的成本逆风，把常态毛利率牢牢锁在 62%–65%。",
            so: "10 月单月就完成了 Q4 指引中枢（533 亿美元）的 34.6%，加上 12 月美元走强（汇率 33.03 优于指引 31.8），Q4 冲破 543 亿美元上限和 67% 毛利率几乎板上钉钉。",
          },
          {
            judge: "核心判断二：14.6 倍市盈率已经提前扣掉了 5,000–6,500 亿美元的“地缘保险费”",
            contrast: {
              left: "14.6 倍 / 14.0 倍",
              leftLabel: "美股 / 台股 2027 年市盈率（净资产收益率 41%）",
              right: "21.4 倍 / 16.2 倍",
              rightLabel: "阿斯麦（56% 毛利）/ 博通的远期市盈率",
            },
            anchor:
              "台积电毛利率比欧洲光刻机霸主阿斯麦（ASML）高整整 10 个百分点、盈利增速快近一倍，市盈率却便宜了 6.8 倍——背后正是外资持股跌到约 68%（21 年新低）带来的 27%–34% 永久台海风险折价；现价 $335.10 已经过度悲观地计入了“AI 见顶 + 地缘危机”。",
            so: "就算我们老老实实保留 25% 永久地缘折价、只给 18 倍市盈率，再加上账上 904 亿美元净现金，基准目标价仍有 $425（+26.8%），3–5 年具备翻倍到三倍的稳健复利潜力。",
          },
          {
            judge: "核心判断三：美股溢价从 25% 挤干到 +4.43%，零稀释且自由现金流暴增超 3 倍",
            contrast: {
              left: "+4.43% 美股溢价",
              leftLabel: "比 2025 年 20%–26%+ 的泡沫几乎挤干净",
              right: "4,766 亿台币 ($149亿)",
              rightLabel: "Q3 单季自由现金流 · 季分红跳涨到 NT$9.00/股",
            },
            anchor:
              "2026 年外资卖出、台湾本土 ETF 接盘，把美股相对台股的溢价压回了近五年最低；同时账上净现金高达 2.985 万亿台币（按现汇约 904 亿美元），靠回购注销抵消员工激励，总股本完全零稀释（259.3 亿普通股 / 51.86 亿份美股 ADR）。",
            so: "有台股账户的投资者买 2330.TW 依然便宜 4.24%；只有美元账户的投资者，在当前 4.43% 低溢价下直接买美股 TSM 已经非常划算。",
          },
        ],
        footnotes: [
          {
            id: "1",
            text: "收盘与市值核对（2026-12-09）：美股 TSM $335.10（总市值 1.7378 万亿美元 / 企业价值 1.6474 万亿）、台股 2330.TW NT$2,120.00（市值 54.97 万亿台币 / 1.6641 万亿美元），汇率 33.033，1 份美股 ADR = 5 股台股；中国大陆收入占比已降到 5%（北美占 79%）。",
          },
          {
            id: "2",
            text: "剔除 2026 年 5 月减持世界先进（VIS）8.1% 股权带来的一次性 632 亿台币（$0.39/份 ADR）浮盈后，2026 年核心每股收益约 $16.95（19.7 倍），2027 年市场一致预期 $23.00（我们基准模型用更保守的 $22.66）。",
          },
        ],
      },
      en: {
        title: "One-Page Verdict: Why Does a 66%-GM, 41%-ROE 'Compute Central Bank' Trade at 14.6x?",
        stance: "Class B+ premier portfolio ballast: unmatched fundamentals vs. geopolitical compression create a rare compounder + re-rating setup at $335.10",
        summary:
          "In 2026, TSMC has transcended cyclical foundry status to become the AI era's 'Central Bank of Compute': Q3 revenue hit NT$1,494.24B ($46.72B, +41.2% USD YoY) at 66.4% gross margin and NT$763.06B net profit (+68.7% YoY), followed by Oct NT$586.89B (+59.7%) and Dec 10's official Nov print of NT$561.91B (+63.5% YoY, -4.3% MoM). Yet at $335.10 (2330.TW NT$2,120), TSM trades at just 14.6x FY27E P/E.",
        points: [
          {
            judge: "Variant #1: Monopoly pricing beats structural drags—locking normal GM at 62%–65%",
            contrast: {
              left: "66.4% Gross Margin",
              leftLabel: "Q3 2026 actual (N2 8% ramp trimmed only 1.3pct)",
              right: "-3–4pct / -1pct",
              rightLabel: "Mid/late overseas fab dilution + Taiwan power drag",
            },
            anchor:
              "Bears still anchor on management's conservative 53%+ floor and fear overseas fabs will crush margins. In reality, N2 ($30,000+/wafer, +50%–66% vs. N3), CoWoS-L (+10%–20% hikes), and Arizona's 15%–30% regional pricing premium fully absorb ~4–5pct of structural drags, lifting steady-state GM to 62%–65%.",
            so: "Oct+Nov combined revenue hit NT$1,148.80B (67.8% of Q4's NT$1,694.94B midpoint)—with USD/TWD at 33.03 (vs. 31.8 guided), beating the $54.3B top end is locked in.",
          },
          {
            judge: "Variant #2: 14.6x already deducts a $500B–$650B 'geopolitical insurance fee'",
            contrast: {
              left: "14.6x / 14.0x",
              leftLabel: "TSM ADR / TWSE FY27E P/E (41% ROE)",
              right: "21.4x / 16.2x",
              rightLabel: "ASML (56% GM) / Broadcom forward multiples",
            },
            anchor:
              "TSMC earns +10pct higher gross margins and nearly double ASML's earnings growth yet trades 6.8x cheaper—driven by foreign ownership sliding to a 21-year low (~68%) and a 27%–34% Taiwan Strait discount. At $335.10, the market over-prices both an AI peak and tail geopolitics.",
            so: "Even preserving a permanent 25% discount (18x P/E) plus $90.4B net cash yields a $425 Base target (+26.8%) and a high-odds 2x–3x 3–5Y compounding path.",
          },
          {
            judge: "Flow & Cash Fortress: ADR spread crushed from 25% to +4.43%, zero dilution, 3x+ FCF",
            contrast: {
              left: "+4.43% ADR Spread",
              leftLabel: "Compressed from 2025 highs of 20%–26%+",
              right: "NT$476.6B ($14.9B)",
              rightLabel: "Q3 FCF (+3x YoY) · Quarterly div raised to NT$9.00",
            },
            anchor:
              "Foreign selling met domestic Taiwan ETF inflows in 2026, squeezing the ADR premium to a 5-year trough. Meanwhile, net cash reached NT$2,985.4B ($93.6B at Q3 FX / $90.4B spot) with RSA buyback-and-cancellations keeping basic ≈ diluted shares at 25.93B (5.186B ADRs).",
            so: "Investors with Taipei access still save 4.24% in 2330.TW, while USD funds can now buy NYSE: TSM directly at a modest 4.43% liquidity premium.",
          },
        ],
        footnotes: [
          {
            id: "1",
            text: "Dec 9, 2026 close: TSM $335.10 (ADR cap $1,737.8B / EV $1,647.4B), 2330.TW NT$2,120.00 (local cap NT$54.97T / $1,664.1B), USD/TWD 33.033, 1 ADR = 5 common shares; China revenue is down to 5% (North America 79%).",
          },
          {
            id: "2",
            text: "Stripping May 2026's one-off NT$63.2B ($0.39/ADR) gain from paring the VIS stake by 8.1%, FY26E core ADR EPS is ~$16.95 (19.7x) and FY27E consensus centers on $23.00 (Base model $22.66).",
          },
        ],
      },
    },

    // 2. Zero-Diff Q3 2026 P&L Flow (sankey)
    {
      id: "pnl-sankey",
      released: true,
      layout: "sankey",
      source: "台积电 Q3 2026 Form 6-K 合并利润表（截至 2026-09-30，全线零差额轧平）及 Q2 VIS 股权处置公告",
      zh: {
        title: "单季利润流向：1.49 万亿台币营收如何炼出 51.1% 的恐怖净利率？",
        stance: "AI 高性能计算芯片单季狂赚 1.02 万亿台币（占 68%），生产成本只花 33.6%、日常费用仅 7.8%，造就全球制造业前所未见的 58.7% 营业利润率",
        summary:
          "把台积电 2026 年 Q3 利润表摊成四列流向图：三大下游应用精准汇总成 1.494 万亿台币（467.2 亿美元）营收；扣掉 5,018.6 亿生产成本（含 2,202 亿设备折旧）和 1,159.3 亿研发与管理费后，营业利润高达 8,764.5 亿（营业利润率 58.7%）；账上巨额存款还赚了 345.9 亿利息抵掉一部分税款，最终净赚 7,630.6 亿台币（净利率 51.1%，每份美股 ADR 赚 $4.60）。",
        sankey: {
          caption: "台积电 2026 Q3 利润流向全景（单位：十亿台币 NT$B；每格流入完全等于流出）",
          nodes: [
            { id: "hpc", label: "AI 与高性能计算", value: 1016.08, display: "NT$1,016.1B", sublabel: "占 68.0% · 环比 +22%", column: 0, tone: "profit" },
            { id: "phone", label: "智能手机芯片", value: 313.79, display: "NT$313.8B", sublabel: "占 21.0% · 环比 +10%", column: 0, tone: "core" },
            { id: "other_p", label: "汽车 / 物联网 / 其他", value: 164.37, display: "NT$164.4B", sublabel: "占 11.0% · 车用 +23%", column: 0, tone: "neutral" },
            { id: "rev", label: "合并总营收", value: 1494.24, display: "NT$1,494.24B", sublabel: "$46.72B · 同比 +50.9%", column: 1, tone: "core" },
            { id: "cogs", label: "生产成本", value: 501.86, display: "NT$501.86B", sublabel: "占 33.6% · 含折旧 220.2B", column: 2, tone: "cost" },
            { id: "opex", label: "研发与管理费用", value: 115.93, display: "NT$115.93B", sublabel: "占 7.8% · 研发 89.0B / 管销 27.0B", column: 2, tone: "cost" },
            { id: "op", label: "营业利润", value: 876.45, display: "NT$876.45B", sublabel: "营业利润率 58.7% · 毛利率 66.4%", column: 2, tone: "profit" },
            { id: "tax_net", label: "净税负（税 − 利息收入）", value: 113.39, display: "NT$113.39B", sublabel: "税 148.0B − 利息收入 34.6B", column: 3, tone: "cost" },
            { id: "ni", label: "最终净利润", value: 763.06, display: "NT$763.06B", sublabel: "净利率 51.1% · 同比 +68.7%", column: 3, tone: "profit" },
          ],
          links: [
            { from: "hpc", to: "rev", value: 1016.08, tone: "profit" },
            { from: "phone", to: "rev", value: 313.79, tone: "core" },
            { from: "other_p", to: "rev", value: 164.37, tone: "neutral" },
            { from: "rev", to: "cogs", value: 501.86, tone: "cost" },
            { from: "rev", to: "opex", value: 115.93, tone: "cost" },
            { from: "rev", to: "op", value: 876.45, tone: "profit" },
            { from: "op", to: "tax_net", value: 113.39, tone: "cost" },
            { from: "op", to: "ni", value: 763.06, tone: "profit" },
          ],
          callout: {
            title: "看财报避坑：必须把 Q2 卖老股赚的一次性 632 亿台币浮盈剥干净",
            body: "2026 年 5 月台积电减持旗下世界先进（VIS）8.1% 股权（持股从 27.1% 降到约 19%），触发会计准则一次性重估收益 632 亿台币（$0.39/份美股），把 Q2 账面净利虚抬到了 7,065.6 亿（净利率 55.6%）。扣掉这笔横财后，Q2 主业真实净利是 6,433.6 亿（$3.92/份），这样才能看清 Q3 主业利润其实环比猛增了 +18.6%！",
            tone: "warn",
          },
        },
        appendix: {
          title: "展开核对：Q3 精确利润表、Q2 卖股收益剥离与 10–11 月营收检验",
          intro: "以百万台币为单位的精确核对明细：",
          items: [
            {
              label: "Q3 利润表精确核对（百万台币）",
              value: "1,494,243 → 763,058（零差额）",
              note: "营收 1,494,243 − 成本 501,864 = 毛利 992,379 (66.41%)；− 费用 116,436（研发 88,980 / 管理 22,964 / 营销 4,493）+ 其他 503 = 营业利润 876,445 (58.65%)；+ 利息等营外收入 34,586 = 税前 911,031；− 税 147,973 (16.24%) = 净利 763,058",
            },
            {
              label: "Q2 减持世界先进一次性收益剥离",
              value: "706.56B − 63.20B = 643.36B",
              note: "Q2 账面每股 NT$27.25（$4.31/份美股）扣掉重估浮盈 NT$2.44（$0.39）= 真实每股 NT$24.81（$3.92），真实净利率 50.6% 与 Q3 的 51.1% 严丝合缝",
            },
            {
              label: "10–11 月官方营收锁死 Q4 超预期",
              value: "11 月 NT$561.91B（同比 +63.5%）",
              note: "11 月环比 -4.3%，前 11 月累计 5.0475 万亿台币（+45.3%）；10+11 月合计 1.1488 万亿 = Q4 指引中枢（1.6949 万亿）的 67.8%，超 543 亿美元上限已锁定",
            },
            {
              label: "营销费仅 0.30% 且股本零稀释",
              value: "营销 0.30% · 259.3 亿股零稀释",
              note: "绝对垄断品根本不用打广告（全球大厂排队抢产能）；公司回购注销抵消员工发股，潜在稀释不到 0.01%",
            },
          ],
        },
      },
      en: {
        title: "Zero-Diff P&L Flow: How Q3's NT$1.49T Revenue Forges a 51.1% Net Margin",
        stance: "HPC alone delivered NT$1.02T (68% mix), while COGS took just 33.6% and OpEx 7.8%—forging an unmatched 58.7% manufacturing EBIT margin",
        summary:
          "Mapping Q3 2026 Form 6-K into a 4-stage conserved flow: end-market platforms sum cleanly to NT$1,494.24B ($46.72B), leaving NT$876.45B EBIT (58.7%) after NT$501.86B COGS (incl. NT$220.2B D&A) and NT$115.93B net OpEx, with NT$34.59B cash interest cushioning tax to deliver NT$763.06B net profit (EPS NT$29.43 / $4.60 ADR).",
        sankey: {
          caption: "Q3 2026 TSMC Platform Mix → Net Revenue → Cost/OpEx/EBIT → Net Tax & Net Income Flow (NT$ Billion)",
          nodes: [
            { id: "hpc", label: "HPC (AI Compute)", value: 1016.08, display: "NT$1,016.1B", sublabel: "68.0% · +22% QoQ", column: 0, tone: "profit" },
            { id: "phone", label: "Smartphone SoC", value: 313.79, display: "NT$313.8B", sublabel: "21.0% · +10% QoQ", column: 0, tone: "core" },
            { id: "other_p", label: "Auto / IoT / Other", value: 164.37, display: "NT$164.4B", sublabel: "11.0% · Auto +23% QoQ", column: 0, tone: "neutral" },
            { id: "rev", label: "Net Revenue", value: 1494.24, display: "NT$1,494.24B", sublabel: "$46.72B · +50.9% YoY", column: 1, tone: "core" },
            { id: "cogs", label: "Cost of Revenue", value: 501.86, display: "NT$501.86B", sublabel: "33.6% · D&A 220.2B", column: 2, tone: "cost" },
            { id: "opex", label: "Net Operating Exp.", value: 115.93, display: "NT$115.93B", sublabel: "7.8% · R&D 89.0B / SG&A 27.0B", column: 2, tone: "cost" },
            { id: "op", label: "Operating Income", value: 876.45, display: "NT$876.45B", sublabel: "58.7% OPM · 66.4% GM", column: 2, tone: "profit" },
            { id: "tax_net", label: "Net Tax (Tax − Int.)", value: 113.39, display: "NT$113.39B", sublabel: "Tax 148.0B − Non-Op 34.6B", column: 3, tone: "cost" },
            { id: "ni", label: "Net Income", value: 763.06, display: "NT$763.06B", sublabel: "51.1% NM · +68.7% YoY", column: 3, tone: "profit" },
          ],
          links: [
            { from: "hpc", to: "rev", value: 1016.08, tone: "profit" },
            { from: "phone", to: "rev", value: 313.79, tone: "core" },
            { from: "other_p", to: "rev", value: 164.37, tone: "neutral" },
            { from: "rev", to: "cogs", value: 501.86, tone: "cost" },
            { from: "rev", to: "opex", value: 115.93, tone: "cost" },
            { from: "rev", to: "op", value: 876.45, tone: "profit" },
            { from: "op", to: "tax_net", value: 113.39, tone: "cost" },
            { from: "op", to: "ni", value: 763.06, tone: "profit" },
          ],
          callout: {
            title: "Forensic Strip-Out: Deduct 100% of Q2's One-Off NT$63.2B VIS Revaluation Gain",
            body: "In May 2026, TSMC sold ~8.1% of associate VIS (dropping its stake from 27.1% to ~19% below the 20% equity-method threshold), booking a non-operating NT$63.2B ($0.39/ADR) windfall that inflated Q2 GAAP net profit to NT$706.56B (55.6% NM). Stripping it reveals true Q2 core profit of NT$643.36B ($3.92/ADR)—showing Q3 core profit accelerated +18.6% QoQ.",
            tone: "warn",
          },
        },
        appendix: {
          title: "Reconciliation: Q3 Form 6-K Tie-Out, Q2 VIS Strip-Out & Oct Sales Check",
          intro: "Exact NT$ million reconciliation (only OpEx sub-lines and EBIT carry official 1M rounding):",
          items: [
            {
              label: "Q3 Exact P&L Tie-Out (NT$M)",
              value: "1,494,243 → 763,058 (0.00 diff)",
              note: "Rev 1,494,243 − COGS 501,864 = GP 992,379 (66.41%); − OpEx 116,436 (R&D 88,980 / G&A 22,964 / Mktg 4,493) + Other 503 = EBIT 876,445 (58.65%); + Non-Op 34,586 = EBT 911,031; − Tax 147,973 (16.24%) = NI 763,058",
            },
            {
              label: "Q2 2026 VIS One-Off Strip-Out",
              value: "706.56B − 63.20B = 643.36B",
              note: "Reported Q2 EPS NT$27.25 ($4.31/ADR) less NT$2.44 ($0.39/ADR) VIS gain = Core EPS NT$24.81 ($3.92/ADR); 50.6% core NM aligns cleanly with Q3's 51.1%",
            },
            {
              label: "Oct–Nov 2026 Official Sales Lock Q4 Beat",
              value: "Nov NT$561.91B (+63.5% YoY)",
              note: "-4.3% MoM; Jan–Nov cumulative NT$5,047.52B (+45.3% YoY); Oct+Nov NT$1,148.80B = 67.8% of Q4 midpoint (NT$1,694.94B), locking in a beat above $54.3B top end",
            },
            {
              label: "0.30% Marketing & Zero Dilution",
              value: "Mktg 0.30% · 25.93B Flat Shares",
              note: "Monopoly products need zero marketing; open-market RSA buybacks and cancellations keep dilution below 0.01%",
            },
          ],
        },
      },
    },

    // 3. Technology Node & Platform Mix Shift (chart: stacked)
    {
      id: "node-stacked",
      released: true,
      layout: "chart",
      chart: "stacked",
      source: "台积电 FY2025 Form 20-F、Q3 2026 Form 6-K 制程节点与平台拆分、2027E N2/CoWoS 扩产追踪",
      zh: {
        title: "产品升级图谱：AI 芯片占 68%，最新 2 纳米首季就卖破 8%",
        stance: "最赚钱的先进制程（7 纳米及以下）已占 79% 营收、贡献超 85% 毛利；2 纳米刚量产第一季就卖出约 37 亿美元，台积电彻底告别“只靠苹果手机吃饭”",
        summary:
          "把 2025 年、2026 Q3 和 2027 年预计的芯片制程占比铺开对比，就能看见一场史诗级涨价升级：最新 2 纳米芯片（每片晶圆约 3 万美元）在 Q3 刚量产就冲到 8% 营收，加上满产的 3 纳米（33%）和设备折旧快提完的 5 纳米印钞机（28%），三大顶尖工艺合计占 69%；下游应用里，AI 高性能计算从 58% 飙到 68%，英伟达（约 22%）历史性超过苹果成了台积电头号金主。",
        stackedChart: {
          caption: "台积电各代芯片工艺占晶圆总营收比例（%，100% 堆叠对比）",
          categories: ["2025年实际（先进占74%）", "2026年Q3（先进占79%）", "2027年预估（先进占84%）"],
          suffix: "%",
          asPercent: true,
          series: [
            { name: "2纳米 / 下一代 A16（3万美元+皇冠）", values: [0, 8, 20] },
            { name: "3纳米（全面满产）", values: [24, 33, 34] },
            { name: "5纳米（折旧出清印钞机）", values: [36, 28, 22] },
            { name: "7纳米（稳态现金流）", values: [14, 10, 8] },
            { name: "16纳米及以上（车规/成熟工艺）", values: [26, 21, 16] },
          ],
        },
        appendix: {
          title: "展开核对：下游应用占比、2026 季度增速与 AI 先进封装（CoWoS）四巨头配额",
          intro: "从下游客户结构、季度收入爬坡和先进封装产能三个维度核对：",
          items: [
            {
              label: "下游应用占比（2025年 → 2026 Q3）",
              value: "AI 高性能计算 58% → 68%（环比 +22%）",
              note: "智能手机 29% → 21%（环比 +10%）、物联网 5% → 4%、汽车 5% → 4%（+23%）、消费电子 1% → 1%、其他 2% → 2%（合计 100.0%）",
            },
            {
              label: "2026 年四个季度营收爬坡",
              value: "$35.9B → $40.2B → $46.7B → $53.3B*",
              note: "前 9 个月累计 1,228.2 亿美元已经超过 2025 全年（1,224.2 亿）；毛利率全程稳在 66.2% / 67.7% / 66.4% / 66.0%（Q4 指引中枢）",
            },
            {
              label: "AI 先进封装 (CoWoS-L) 月产能与客户配额",
              value: "26 年底 12–13 万片 → 27 年底 17–20 万片/月",
              note: "估算份额：英伟达 50%–60%（下一代 Rubin 芯片）、博通 15%–20%（谷歌/Meta 定制芯片）、AMD 10%–13%、苹果/亚马逊等 12%–18%",
            },
            {
              label: "晶圆定价阶梯",
              value: "2纳米约 $30k / 下一代 A16 $33–35k",
              note: "2 纳米比 3 纳米（$18k–$20k）直接暴涨 50%–66%；先进工艺每年常规涨价 5%–10% 且几乎不打折，先进封装涨价 10%–20%",
            },
          ],
        },
      },
      en: {
        title: "Node & Platform Shift: HPC Hits 68% & 2nm Clears 8% in Launch Quarter",
        stance: "Advanced nodes (≤7nm) climbed to 79% of wafer sales (>85% of gross profit), as N2 pulled ~$3.7B in its debut quarter and ended smartphone cyclicality",
        summary:
          "Stacking FY2025A, Q3 2026A, and FY2027E wafer mix to 100% captures an unprecedented pricing upgrade: N2 (Nanosheet GAA at ~$30,000/wafer) jumped to 8% in its very first volume quarter alongside fully loaded N3 (33%) and depreciated N5 (28%)—putting leading nodes at 69% of sales while HPC hit 68% and NVIDIA (~22%) overtook Apple as #1 customer.",
        stackedChart: {
          caption: "TSMC Wafer Revenue Mix by Technology Node (100% Zero-Diff: FY2025A → Q3 2026A → FY2027E)",
          categories: ["FY2025A (Adv. 74%)", "Q3 2026A (Adv. 79%)", "FY2027E (Adv. 84%)"],
          suffix: "%",
          asPercent: true,
          series: [
            { name: "2nm / A16 ($30k+ Crown)", values: [0, 8, 20] },
            { name: "3nm (N3E/N3P Full Load)", values: [24, 33, 34] },
            { name: "5nm (Depreciated Cash Cow)", values: [36, 28, 22] },
            { name: "7nm (Steady Cash Flow)", values: [14, 10, 8] },
            { name: "≥16nm (Auto/Specialty)", values: [26, 21, 16] },
          ],
        },
        appendix: {
          title: "Platform Mix (0.00 Diff), Q1–Q4E Revenue Ramp & CoWoS Customer Quotas",
          intro: "Cross-checking platform diversification, quarterly acceleration, and CoWoS-L allocation:",
          items: [
            {
              label: "Platform Mix (FY25 → Q3 26)",
              value: "HPC 58% → 68% (+22% QoQ)",
              note: "Smartphone 29% → 21% (+10% QoQ), IoT 5% → 4%, Auto 5% → 4% (+23% QoQ), DCE 1% → 1%, Others 2% → 2% (sums cleanly to 100.0%)",
            },
            {
              label: "2026 Q1–Q4E Acceleration",
              value: "$35.9B → $40.2B → $46.7B → $53.3B*",
              note: "9M 2026 ($122.82B) already topped full-year FY25 ($122.42B); GM held rock-steady at 66.2% / 67.7% / 66.4% / 66.0% (Q4 mid)",
            },
            {
              label: "CoWoS-L Capacity & Share",
              value: "120–130k (YE26) → 170–200k wpm (YE27)",
              note: "Estimated allocation: NVIDIA 50%–60% (Vera Rubin), Broadcom 15%–20% (TPU/MTIA), AMD 10%–13% (MI455X/Helios), Apple/AWS/others 12%–18%",
            },
            {
              label: "Node Pricing Ladder",
              value: "N2 ~$30k / A16 $33–35k",
              note: "N2 leaps +50%–66% over N3E ($18k–$20k), backed by 5%–10% annual advanced-node hikes and 10%–20% CoWoS-L increases",
            },
          ],
        },
      },
    },

    // 4. Global Semiconductor 6-Giant Valuation Scatter (chart: scatter)
    {
      id: "peer-scatter",
      released: true,
      layout: "chart",
      chart: "scatter",
      source: "TSMC / NVIDIA / Broadcom / ASML / AMD / Intel 2026 Q3/Q4 财报及 2026 年 12 月同步市场估值",
      zh: {
        title: "全球半导体六巨头同台对比：一眼看穿 30% 台海折价",
        stance: "台积电毛利率（66.4%）比阿斯麦高 10 个百分点、净资产收益率 41% 且明年盈利增 +35%，市盈率却只有 14.6 倍——正落在“高壁垒便宜区”",
        summary:
          "把全球半导体产业链的六大巨头——光刻机霸主（阿斯麦）、芯片代工（台积电/英特尔）、AI 芯片设计（英伟达/博通/AMD）——按“2027 年远期市盈率（横轴）”和“最新毛利率（纵轴）”画在同一张图里，台积电被扣掉的 27%–34% 地缘折价一目了然：同样是绝对垄断，欧洲阿斯麦卖 21.4 倍，台积电被死死按在 14.6 倍。",
        scatterChart: {
          caption: "2026 年 12 月全球半导体六巨头对比：2027 年预期市盈率（横轴，倍）vs. 最新毛利率（纵轴，%，气泡越大市值越大）",
          xLabel: "2027 年预期市盈率 (倍)",
          xSuffix: "x",
          yLabel: "最新毛利率 (%)",
          ySuffix: "%",
          xMid: 20,
          yMid: 60,
          quadrants: [
            "高毛利高溢价区",
            "高壁垒便宜区（核心甜点区）",
            "低毛利低估值区",
            "低毛利高弹性区",
          ],
          points: [
            { label: "台积电 TSMC", x: 14.6, y: 66.4, size: 72, highlight: true, note: "市值 $1,738B（台股 14.0 倍 / $1,664B）· 净资产收益率约 41% · 隐含 27%–34% 台海折价" },
            { label: "英伟达 NVDA", x: 13.8, y: 74.9, size: 100, note: "市值 $3,212B · 2028 年仅 9.6 倍 · 净资产收益率超 90% · 与台积电一荣俱荣" },
            { label: "博通 AVGO", x: 16.2, y: 72.6, size: 66, note: "市值 $1,560B · 扣股权激励 17.6 倍 · Q4 AI 芯片 $22.3B (+245%) · 无地缘折价" },
            { label: "阿斯麦 ASML", x: 21.4, y: 56.0, size: 38, note: "市值约 $508B · 欧洲光刻机霸主，毛利比台积电低 10 个点却贵 6.8 倍" },
            { label: "AMD", x: 24.3, y: 56.0, size: 46, note: "市值 $718B（含权证 $855B / 29 倍）· 盈利弹性大但有 3.2 亿权证稀释" },
            { label: "英特尔 INTC", x: 35.0, y: 43.0, size: 30, note: "市值约 $326B · 远期 35–60 倍+ · 代工部门单季亏 18.5 亿，靠美国本土概念撑估值" },
          ],
        },
        appendix: {
          title: "展开核对：27%–34% 台海折价怎么算出来的，以及三档地缘压力测试",
          intro: "对照没有地缘折价的阿斯麦和博通（20–22 倍），14.6 倍相当于提前扣了 5,000–6,500 亿美元保险费：",
          items: [
            {
              label: "隐含台海风险折价率",
              value: "27.0% – 33.6%（约 $500–650B）",
              note: "1 − (14.6 ÷ [20.0–22.0]) ≈ 27.0%–33.6%；外资持股同步降到约 68%（2005 年以来 21 年最低）",
            },
            {
              label: "压测一：中国大陆 5% 收入极端清零",
              value: "2027 年每股收益仅少 -$0.85~-$1.00 (约 4%)",
              note: "Q3 地区占比：北美 79%、亚太 10%、中国大陆仅 5%、日本 3%、欧非中东 3%；北美 AI 需求早已完全覆盖",
            },
            {
              label: "压测二：贸易摩擦或 25% 芯片关税",
              value: "毛利多降 1–2 个点 · 估值压到 11–12 倍",
              note: "芯片关税由英伟达、苹果等北美客户承担；如果情绪恐慌把股价砸到 $250–$275，反而是长线绝佳买点",
            },
            {
              label: "压测三：台海极端物理封锁（尾部黑天鹅）",
              value: "全球科技股蒸发 15 万亿美元+ 的系统性冲击",
              note: "未来 5 年 80% 以上最先进产能仍留在台湾；极端情况下只剩 15% 海外厂和 936 亿净现金，只能靠控制单股仓位上限来防",
            },
          ],
        },
      },
      en: {
        title: "Global Semi 6-Giant Scatter: Exposing the 30% Taiwan Strait Discount",
        stance: "With 66.4% gross margin (+10pct over ASML), 41% ROE, and +35% FY27E profit growth, TSM sits deep in the high-moat value pocket at 14.6x",
        summary:
          "Plotting the semiconductor chain—equipment (ASML), manufacturing (TSMC/Intel), and AI compute design (NVDA/AVGO/AMD)—by FY2027E P/E vs. latest gross margin exposes a 27%–34% geopolitical discount: both ASML and TSMC hold near-monopolies, yet European ASML trades at 21.4x while TSMC is capped at 14.6x.",
        scatterChart: {
          caption: "Dec 2026 Global Semi 6-Giants: FY2027E Forward P/E (x) vs. Latest Gross Margin (%, bubble = market cap)",
          xLabel: "FY2027E Forward P/E",
          xSuffix: "x",
          yLabel: "Latest Gross Margin",
          ySuffix: "%",
          xMid: 20,
          yMid: 60,
          quadrants: [
            "High Margin / Premium",
            "High Moat / Deep Value (Sweet Spot)",
            "Low Margin / Low Multiple",
            "Low Margin / Option Premium",
          ],
          points: [
            { label: "TSMC", x: 14.6, y: 66.4, size: 72, highlight: true, note: "$1,738B cap (TWSE 14.0x / $1,664B) · ~41% ROE · 27%–34% Strait discount" },
            { label: "NVDA", x: 13.8, y: 74.9, size: 100, note: "$3,212B cap · 9.6x FY28E · ~90%+ ROE · Governance discount; rises with TSMC" },
            { label: "AVGO", x: 16.2, y: 72.6, size: 66, note: "$1,560B cap · 17.6x incl. SBC · Q4 AI $22.3B (+245%) · No geo haircut" },
            { label: "ASML", x: 21.4, y: 56.0, size: 38, note: "~$508B cap · ~42%–55% ROE · Lower GM than TSMC yet +6.8x higher multiple" },
            { label: "AMD", x: 24.3, y: 56.0, size: 46, note: "$718B cap ($855B / 29x post-warrant) · High FY27E EPS beta with 320M warrants" },
            { label: "INTC", x: 35.0, y: 43.0, size: 30, note: "~$326B cap · 35x–60x+ fwd · Foundry loses $1.85B/q; US sovereignty option" },
          ],
        },
        appendix: {
          title: "Quantifying the Taiwan Strait Discount (27%–34%) & 3-Axis Stress Test",
          intro: "Benchmarked against a georisk-free 20.0x–22.0x fair multiple (ASML/AVGO), 14.6x deducts $500B–$650B upfront:",
          items: [
            {
              label: "Implied Taiwan Strait Haircut",
              value: "27.0% – 33.6% (~$500–650B)",
              note: "1 − (14.6x ÷ [20.0x–22.0x]) ≈ 27.0%–33.6%, echoed by foreign ownership hitting a 21-year low of ~68%",
            },
            {
              label: "Axis 1: China 5% Export Cut to Zero",
              value: "FY27E EPS Hit Only -$0.85–$1.00 (~4%)",
              note: "Q3 geo mix: North America 79%, APAC 10%, China 5%, Japan 3%, EMEA 3%; US AI demand easily absorbs any China restriction",
            },
            {
              label: "Axis 2: Gray-Zone Friction / 25% Tariff",
              value: "-1–2pct Extra GM · Multiple 11–12x",
              note: "US customers (NVDA/AAPL) absorb chip tariffs; fear-driven pullbacks to $250–$275 represent long-term buying zones",
            },
            {
              label: "Axis 3: Physical Strait Blockade (Tail)",
              value: "$15T+ Global Tech Systemic Shock",
              note: ">80% of N2/A16/CoWoS stays in Taiwan over 5 years; only ~15% overseas fabs + $93.6B net cash remain—manage solely via position cap",
            },
          ],
        },
      },
    },

    // 5. Gross Margin Battle Bridge (bridge)
    {
      id: "margin-bridge",
      released: true,
      layout: "bridge",
      source: "台积电 Q3 2026 业绩电话会（CFO 黄仁昭海外厂 3–4pct 稀释与电价指引）及 FY2027E 基准毛利率模型",
      zh: {
        title: "毛利率拆解桥：海外建厂贵、台湾电价涨，为什么毛利率还能稳守 64.5%？",
        stance: "海外工厂对毛利的拖累扩大，不是因为越做越差，而是海外厂越建越大、占比升到 15%–20% 后的“权重效应”；2 纳米和美国加价足以稳守 64.5%",
        summary:
          "看空者最爱拿“海外厂拖累 3–4 个百分点 + 台湾电价翻倍拖累 1 个百分点”吓唬人，说台积电毛利率会跌回 55%。下面这张拆解图把 2026 Q3 的 66.4% 一步步推算到 2027 年的 64.5%：靠新品提价和地域加价（+2.6 个百分点）吸收大半成本压力，仍比管理层早年说的 53% 保守底线高出 11.5 个百分点。",
        bridge: {
          caption: "台积电毛利率变化拆解：2026 Q3 实际（66.4%）→ 2027 年基准预期（64.5%，精确轧平）",
          steps: [
            {
              label: "1. 2026 Q3 实际毛利率起点",
              value: 664,
              kind: "base",
              display: "66.4%",
              note: "2 纳米刚开始量产仅微降 1.3 个百分点；3 纳米、5 纳米满负荷生产打下历史超高起点。",
            },
            {
              label: "2. + 2 纳米（$3万/片）与先进封装提价",
              value: 16,
              kind: "add",
              display: "+1.6个点",
              note: "2 纳米（每片 3 万美元+，比 3 纳米贵 50%–66%）占比冲向 20%，叠加先进芯片每年涨价 5%–10% 和先进封装涨价 10%–20%。",
            },
            {
              label: "3. + 5 纳米折旧结束与美国本土加价",
              value: 10,
              kind: "add",
              display: "+1.0个点",
              note: "5 纳米老产线折旧高峰已过、纯赚现金；同时对要求“美国制造”的亚利桑那客户加收 15%–30% 地域溢价。",
            },
            {
              label: "4. − 海外三座工厂权重放大拖累",
              value: -35,
              kind: "sub",
              display: "-3.5个点",
              note: "管理层指引拖累从初期 2–3 个点扩到中后期 3–4 个点（取中值 -3.5）：本质是海外营收占比从约 6% 升到 15%–20% 拉低了平均值。",
            },
            {
              label: "5. − 台湾电价翻倍与新设备折旧",
              value: -10,
              kind: "sub",
              display: "-1.0个点",
              note: "台湾工业电价多轮上调拖累 ≥1.0 个点，加上 2027 年 800 亿美元买的新机器陆续开始计提折旧。",
            },
            {
              label: "= 2027 年基准常态毛利率",
              value: 645,
              kind: "total",
              display: "64.5%",
              note: "精确算平：66.4 + 1.6 + 1.0 − 3.5 − 1.0 = 64.5%（比管理层保守底线 53% 高出 11.5 个百分点，2028 年仍稳守 63.0%）。",
            },
          ],
        },
        formula: {
          title: "为什么海外厂越做越好，对总毛利率的拖累反而变大？（权重算术真相）",
          expression: "海外毛利拖累 ≈ 海外收入占比 (17%) × (海外厂毛利率 45% − 台湾本土 68%) ≈ -3.9个百分点",
          variables: [
            { symbol: "6% → 17%", meaning: "2026 到 2029 年海外三座工厂占总收入的权重扩大近 3 倍，这是拖累从 2–3 个点升到 3–4 个点的数学原因" },
            { symbol: "+1% 美元", meaning: "台积电 98% 收入收美元、大部分成本花台币：美元每升值 1%，毛利率直接多赚约 +0.4 个点（12 月汇率 33.03 是大利好）" },
            { symbol: "+10% 成本", meaning: "即便光刻机、电价、硅片全线涨价 10%，静态也只抬高总成本 3.3 个点，芯片涨价 4%–5% 就能 100% 赚回来" },
          ],
        },
      },
      en: {
        title: "Gross Margin Bridge: How Pricing Power Anchors 64.5% Against Overseas Drag",
        stance: "Widening overseas dilution reflects mix weighting (15%–20% share), not failing yields—N2 & regional pricing hold normal GM at 64.5%",
        summary:
          "Bears add 3–4pct overseas fab dilution and 1pct Taiwan power inflation to argue margins will slide back to 55%. This zero-diff bridge walks Q3 2026's 66.4% base step-by-step to our 64.5% FY2027E Base norm—still +11.5pct above management's conservative 53% long-term floor.",
        bridge: {
          caption: "Zero-Diff Gross Margin Bridge: Q3 2026A (66.4%) → FY2027E Base Norm (64.5%, exact 0.1pct integer units)",
          steps: [
            {
              label: "1. Q3 2026 Actual GM Base",
              value: 664,
              kind: "base",
              display: "66.4%",
              note: "N2 initial ramp trimmed only 1.3pct QoQ; full N3/N5 utilization sets an unprecedented starting base.",
            },
            {
              label: "2. + N2 ($30k) & CoWoS-L Pricing",
              value: 16,
              kind: "add",
              display: "+1.6pct",
              note: "N2 ($30,000+/wafer, +50%–66% vs. N3) scales toward 20% mix alongside 5%–10% annual node hikes and 10%–20% CoWoS-L increases.",
            },
            {
              label: "3. + N5 Roll-Off & Geo Pricing",
              value: 10,
              kind: "add",
              display: "+1.0pct",
              note: "Peak N5 depreciation rolls off while 'Geographic Value Pricing' charges +15%–30% regional premiums for Arizona Made-in-USA wafers.",
            },
            {
              label: "4. − Overseas Mix-Weighting Drag",
              value: -35,
              kind: "sub",
              display: "-3.5pct",
              note: "Management guides dilution from 2–3pct to 3–4pct (-3.5pct mid) as overseas share rises from ~6% to ~15%–20% of revenue.",
            },
            {
              label: "5. − Taiwan Power & CapEx D&A",
              value: -10,
              kind: "sub",
              display: "-1.0pct",
              note: "Doubled Taipower industrial tariffs exert ≥1.0pct drag alongside rising depreciation from 2027E's $80B CapEx wave.",
            },
            {
              label: "= FY2027E Base Normal GM",
              value: 645,
              kind: "total",
              display: "64.5%",
              note: "Exact zero-diff: 66.4 + 1.6 + 1.0 − 3.5 − 1.0 = 64.5% (+11.5pct above the 53% floor; FY28E holds 63.0%).",
            },
          ],
        },
        formula: {
          title: "Why Dilution Widens Even as Overseas Yields Improve (Mix-Weighting Math)",
          expression: "Consolidated Drag ≈ Overseas Share (17%) × (Overseas GM 45% − Taiwan GM 68%) ≈ -3.9pct",
          variables: [
            { symbol: "6% → 17%", meaning: "Tripling overseas revenue weight from 2026 to 2029 mathematically widens consolidated drag from 2–3pct to 3–4pct" },
            { symbol: "+1% USD", meaning: "98% USD sales vs. TWD cost base: each +1% USD rise lifts GM by ~+0.4pct (Dec FX 33.03 is a clear Q4 tailwind)" },
            { symbol: "+10% Costs", meaning: "A 10% across-the-board hike in EUV/power/wafers lifts total cost only 3.3pct—100% offset by a 4%–5% wafer price hike" },
          ],
        },
      },
    },

    // 6. Foundry Monopoly Moat vs Intel & Samsung (compare)
    {
      id: "foundry-compare",
      released: true,
      layout: "compare",
      source: "台积电 Q3 2026 业绩会、Counterpoint Research、Intel Q3 2026 10-Q 与三星 SF2 良率/报价追踪",
      zh: {
        title: "对手追得上吗？台积电 2 纳米 + 先进封装 vs. 英特尔与三星",
        stance: "对手砸上千亿美元也追不上的不是光刻机，而是“永不和客户抢饭碗 + 超高良品率 + 台湾两小时工程师集群”；英特尔和三星最多用来压价，抢不走旗舰大单",
        summary:
          "2026 年英特尔最先进工艺（18A）良率爬到 70% 并签下首张 5 年外部大单、三星 2 纳米（SF2）喊出 2 万美元低价拿下特斯拉 AI6 芯片，市场一度担心台积电垄断动摇。但只要算一笔大厂的“良率经济账”，就会明白对手的真实天花板在哪。",
        compare: {
          left: {
            name: "台积电双垄断王牌（2 纳米 + AI 先进封装 · 72%+ 份额）",
            lines: [
              "只做代工、永不和客户竞争：英伟达（约 22%）、苹果（16%–20%）、AMD、博通才敢提前 3 年把最核心的芯片图纸交给台积电一起打磨",
              "稳健赚钱路线：2 纳米用成熟光刻机率先量产、首季营收破 8%（约 3 万美元/片）；2027 年推下一代 A16（背面供电，$3.3–3.5 万/片），不瞎烧折旧且准时交货",
              "AI 先进封装 (CoWoS-L) 垄断 90%+ 顶级算力：月产能从 26 年底 12–13 万片冲向 27 年底 17–20 万片，只把低毛利环节外包出去",
              "十万工程师与台湾两小时产业圈：2026 年人均创收破 220 万美元、人均净利超 110 万美元；新竹到高雄两小时高铁圈 30 分钟解决良率故障，别国 15 年难复制",
              "AI 芯片大战稳赢的庄家：不管最后是英伟达显卡赢，还是博通、谷歌定制芯片赢，全都要找台积电代工缴过路费",
            ],
          },
          right: {
            name: "英特尔与三星二供追击（Intel 18A & 三星 SF2）",
            lines: [
              "英特尔代工仍在巨亏：18A 良率虽到 70% 并拿到首张外部长单，但 Q3 外部代工收入只占 6.1%（4.06 亿美元），代工部门单季仍巨亏 18.5 亿美元（2028 年才望止血）",
              "豪赌昂贵新设备 + 接封装溢单：下一代 14A 押注极贵的新光刻机推高折旧风险；低成本封装（EMIB-T）能承接台积电做不完的溢出单，但抢不走顶级 AI 主单",
              "三星靠 2 万美元低价流血抢单：良率约 60%、比台积电便宜三分之一拿下特斯拉 AI6，但三星自己也卖手机和芯片，顶级大厂始终防着它偷学技术",
              "大厂算透“良率总账”：一颗卖 4 万多美元的 AI 芯片或几千万颗苹果手机芯片，良率低 15% 造成的报废和延迟上市损失，远超每片晶圆省下的 1 万美元",
              "真实角色定位：英特尔和三星本质是云巨头用来“压制台积电别无限涨价的谈判筹码 + 接次旗舰溢单”——只有苹果/英伟达主力芯片真转单才算拉响警报",
            ],
          },
        },
      },
      en: {
        title: "Foundry Moat Showdown: TSMC N2/A16 + CoWoS-L vs. Intel 18A & Samsung SF2",
        stance: "Rivals can buy EUV tools, not pure-play trust, yield math, or Taiwan's 2-hour fab cluster—second sources cap pricing hikes but can't take flagships",
        summary:
          "With Intel 18A reaching 70% yield (and landing a first 5-year external 18A-P contract) and Samsung SF2 pitching $20,000 wafers to win Tesla AI6, investors ask if TSMC's monopoly is cracking. Unit-yield economics show exactly where TSMC's moat ends and dual-sourcing begins.",
        compare: {
          left: {
            name: "TSMC Dual Monopoly (N2 / A16 + CoWoS-L · 72%+ Share)",
            lines: [
              "Zero-conflict Pure-Play DNA: never competes with clients, letting NVIDIA (~22%), Apple (~16%–20%), AMD, and Broadcom co-design top-secret architectures 3 years ahead via DTCO",
              "Economics-first roadmap: N2 hit 8% of wafer revenue in Q3 2026 using mature Low-NA EUV + GAA (~$30k/wafer); A16 (Super Power Rail, $33k–$35k) arrives in 2027 without reckless depreciation",
              "CoWoS-L locks 90%+ of top AI packaging: reticle size scales 5.5x → 14x as capacity surges to 120–130k wpm (YE26) and 170–200k wpm (YE27), outsourcing only oS steps to Xintec/ASE",
              "Nighthawk engineering & Taiwan cluster: FY26E implies >$2.2M revenue and >$1.1M net profit per employee; Hsinchu/Tainan/Kaohsiung close yield bugs in 30 minutes—uncopyable in India/SEA for 15+ years",
              "House always wins across AI wars: whether NVIDIA GPUs, AMD MI455X, or Broadcom/Google TPUs win share, every winner pays TSMC's N2/N3/CoWoS toll",
            ],
          },
          right: {
            name: "US & Korea Second Sources (Intel 18A/EMIB-T & Samsung SF2)",
            lines: [
              "Intel Foundry still trapped in IDM losses: 18A reached ~70% yield with its first 5-year external 18A-P deal, yet Q3 external foundry sales were just 6.1% ($406M) amid a $1.85B quarterly loss (breakeven not before 2028)",
              "Intel 14A High-NA gamble & EMIB-T spillover: betting on pricey High-NA EUV from day one adds depreciation risk; lower-cost EMIB-T catches CoWoS overflow but doesn't displace flagship CoWoS-L",
              "Samsung SF2's $20,000 discount push: yields near ~60% at ~1/3 below N2 pricing won Tesla AI6, yet structural conflict with Samsung's own Exynos/mobile silicon keeps top fabless firms cautious",
              "Flagship yield math favors TSMC decisively: on a $40,000+ AI GPU or high-volume iPhone SoC, a 15pct yield gap destroys far more value in dead dies and launch delays than a $10,000 wafer discount saves",
              "True competitive boundary: Intel and Samsung serve as bargaining chips to limit endless hikes and absorb overflow—only a Tier-1 flagship defection triggers a moat Kill Switch",
            ],
          },
        },
      },
    },

    // 7. Global Fabs & CapEx Cycle Audit (sheet)
    {
      id: "overseas-sheet",
      released: true,
      layout: "sheet",
      source: "台积电 Fab 21 / JASM / ESMC 建厂进展、Q3 2026 Form 6-K 资产负债表与 FY2022–FY2028E 资本周期模型",
      zh: {
        title: "全球建厂账本与 800 亿美元扩产真相：钱花得多，但现金流反而井喷",
        stance: "2027 年建厂支出虽冲到 800 亿美元，但只占总营收的 34.8%（远低于 2022 年过热时的 47.8%），不仅不会缺钱，未来 3 年自由现金流还要井喷超 2,080 亿美元",
        summary:
          "把台积电在美国、日本、德国建厂的成本账，和 2022–2028 年七年建厂支出周期放在同一张表里，一个反直觉的真相就浮现了：因为 AI 让营收涨得比建厂支出还快，投资强度牢牢守在 30%–35% 的健康区间，唯一需要提防的是 2028 年每年 500 亿美元固定折旧下的工厂开工率底线。",
        sheet: {
          caption: "台积电海外三座芯片厂成本账 & 2022–2028 年建厂支出与自由现金流周期（单位：十亿美元 $B）",
          kpis: [
            { label: "Q3 账面净现金", value: "$93.6B", note: "2.985 万亿台币 · 按现汇 $90.4B", tone: "good" },
            { label: "2026 年建厂支出", value: "$62.0B", note: "指引 $60–64B · 占营收 35.2%", tone: "good" },
            { label: "2027 年投资强度", value: "34.8%", note: "$80B 建厂支出 ÷ $230B 营收", tone: "good" },
            { label: "未来 3 年累计自由现金流", value: "$208B+", note: "$48B → $65B → $95B 连续井喷", tone: "good" },
          ],
          headers: ["规模 / 工艺进度", "成本溢价 / 投资强度", "毛利影响或现金流 ($B)", "战略价值与排雷结论"],
          rows: [
            {
              label: "一、全球三大海外芯片厂账本",
              rowKind: "section",
              cells: ["工艺与 2026 年底进度", "造价成本比台湾贵多少", "毛利影响与对冲", "股权、政府补贴与作用"],
            },
            {
              label: "美国亚利桑那厂 (Fab 21)",
              badge: "头号成本源",
              tone: "warn",
              indent: 1,
              cells: [
                { text: "4 纳米满产 · 3/2 纳米冲刺", status: "warn" },
                { text: "贵 +30% 至 +50%", tone: "bad", progress: 45, align: "right" },
                { text: "主要拖累源", delta: "美国制造加价+15~30%", deltaTone: "good" },
                "100% 独资；拿美国芯片法案补贴 + 25% 抵税，防关税的本土盾牌",
              ],
            },
            {
              label: "日本熊本厂 (JASM)",
              badge: "进展最快",
              tone: "good",
              indent: 1,
              cells: [
                { text: "12–28 纳米顺畅 · 6/7 纳米推进", status: "good" },
                { text: "贵 +10% 至 +15%", tone: "good", progress: 15, align: "right" },
                { text: "影响温和", delta: "良率接近台湾", deltaTone: "good" },
                "索尼/电装/丰田入股 + 日本政府巨额现金补贴，最快赚钱",
              ],
            },
            {
              label: "德国德累斯顿厂 (ESMC)",
              badge: "27年底起量",
              tone: "neutral",
              indent: 1,
              cells: [
                { text: "12–28 纳米车规/工业芯片", status: "neutral" },
                { text: "贵 +20% 至 +30%", tone: "warn", progress: 25, align: "right" },
                { text: "27–28 年体现", delta: "股东保底包销", deltaTone: "neutral" },
                "台积电占 70% + 博世/英飞凌/恩智浦各 10%，拿欧盟约 50% 补贴",
              ],
            },
            {
              label: "二、2022–2028 年建厂支出与现金流周期",
              rowKind: "section",
              cells: ["年营收 / 建厂支出 ($B)", "投资强度 (支出/营收)", "经营现金 / 自由现金 ($B)", "分红安全度与盯防点"],
            },
            {
              label: "2022 年（上轮过热峰值）",
              badge: "过热警示",
              tone: "bad",
              indent: 1,
              cells: [
                { text: "$75.9B / $36.3B", align: "right" },
                { text: "47.8%", tone: "bad", progress: 48, align: "right" },
                { text: "$54.0B / $17.7B", align: "right" },
                "当年扩厂太猛（年分红约 $9.5B），引发 2023 年全行业去库存阵痛",
              ],
            },
            {
              label: "2025 年（AI 全面起飞）",
              indent: 1,
              cells: [
                { text: "$122.4B / $41.0B", align: "right" },
                { text: "33.5%", tone: "good", progress: 34, align: "right" },
                { text: "$72.5B / $31.5B", align: "right" },
                "投资强度降了 14 个点，全年分红涨到约 $16.5B（约 NT$20/股）",
              ],
            },
            {
              label: "2026 年预估（含 Q3 实际）",
              badge: "现金井喷",
              tone: "good",
              indent: 1,
              cells: [
                { text: "$176.1B / $62.0B", delta: "+43.9%", deltaTone: "good", align: "right" },
                { text: "35.2%", tone: "good", progress: 35, align: "right" },
                { text: "$110.0B / $48.0B", sparkline: [17.7, 31.5, 48.0, 65.0, 95.0], tone: "good", align: "right" },
                "Q3 单季自由现金流飙到 $14.9B，季分红从 NT$7 跳涨到 NT$9（年化 NT$36）",
              ],
            },
            {
              label: "2027 年基准预估",
              badge: "不缺现金",
              tone: "info",
              rowKind: "subtotal",
              cells: [
                { text: "$230.0B / $80.0B", delta: "+30.6%", deltaTone: "good", align: "right" },
                { text: "34.8%", tone: "highlight", progress: 35, align: "right" },
                { text: "$145.0B / $65.0B", tone: "good", align: "right" },
                "就算砸 $80B 扩厂，自由现金流仍大涨；年分红约 $29B 仅占现金流 45%",
              ],
            },
            {
              label: "2028 年基准预估",
              badge: "盯紧折旧",
              tone: "good",
              rowKind: "total",
              cells: [
                { text: "$278.0B / $85.0B", delta: "+20.9%", deltaTone: "good", align: "right" },
                { text: "30.6%", tone: "good", progress: 31, align: "right" },
                { text: "$180.0B / $95.0B", tone: "highlight", align: "right" },
                "年分红约 $36B（NT$48/股）极稳，唯一要盯紧 $50B 年折旧下 80% 开工率",
              ],
            },
          ],
          callout: {
            title: "唯一必须盯紧的重资产暗雷：滞后到来的 5 年设备折旧",
            body: "2026 Q3 单季折旧费为 2,202 亿台币（年化约 276 亿美元）；随着今年 620 亿和明年 800 亿新设备陆续投产，2027–2028 年每年固定折旧将跳涨到 380–500 亿美元（每年多出 100 亿+ 固定成本）。只要 AI 需求保持 20%+ 增长就能轻松消化；但若 2028 年云大厂突然砍单导致工厂开工率跌破 80%，巨额折旧就会让利润明显承压。",
            tone: "warn",
          },
        },
        appendix: {
          title: "展开核对：Q3 现金流明细与 2025–2028 年核心盈利预测",
          intro: "账上现金、单季现金流及四年基准盈利预测核对：",
          items: [
            {
              label: "2026 Q3 现金与净现金",
              value: "现金 4,016.98B − 债务 1,031.58B = 2,985.40B 台币",
              note: "现金及理财共 4.017 万亿台币（1,260 亿美元）；净现金按 Q3 汇率（31.88）合 936 亿美元，按现汇（33.033）合 904 亿美元",
            },
            {
              label: "2026 Q3 单季自由现金流",
              value: "经营现金 919.77B − 建厂 443.21B = 476.56B 台币",
              note: "折合单季 149 亿美元自由现金流；当季现金分红 1,555.9 亿台币（49 亿美元）只占单季自由现金流的 32.6%，涨息空间很大",
            },
            {
              label: "2025–2028 年核心净利润预测",
              value: "25年 $54.6B → 26年 $87.9B → 27年 $117.5B → 28年 $138.0B",
              note: "营业利润 $62.2B → $103.0B → $130.0B → $152.9B（营业利润率 50.8% → 58.5% → 56.5% → 55.0%）；26 年已扣掉卖老股一次性收益",
            },
            {
              label: "2025–2028 年核心每份美股收益",
              value: "$10.65 → $16.95 → $22.66 → $26.61",
              note: "按 51.86 亿份零稀释美股 ADR 计算；现价 $335.10 对应 26 年 19.8 倍 / 27 年 14.8 倍 / 28 年 12.6 倍",
            },
          ],
        },
      },
      en: {
        title: "Global Fabs & CapEx Cycle Audit: Overseas Economics × The $80B Myth",
        stance: "Even as FY27E CapEx hits $80B, capital intensity holds at 34.8% (far below 2022's overheated 47.8%)—delivering $208B+ cumulative 3-year FCF",
        summary:
          "Placing TSMC's US/Japan/Germany fab economics beside its FY22–FY28E capital cycle busts the 'FCF valley' myth: revenue growth outpaces CapEx to keep capital intensity inside a 30%–35% sweet spot—leaving 2028's $50B fixed depreciation load under an 80% utilization test as the sole heavy-asset risk to monitor.",
        sheet: {
          caption: "TSMC Global Fab Cost Economics & FY2022–FY2028E Capital Intensity / FCF Cycle",
          kpis: [
            { label: "Q3 Net Cash", value: "$93.6B", note: "NT$2,985.4B · $90.4B spot FX", tone: "good" },
            { label: "FY2026E CapEx", value: "$62.0B", note: "Guide $60–64B · 35.2% int.", tone: "good" },
            { label: "FY2027E Intensity", value: "34.8%", note: "$80B CapEx ÷ $230B Rev", tone: "good" },
            { label: "26–28E Cumul. FCF", value: "$208B+", note: "$48B → $65B → $95B surge", tone: "good" },
          ],
          headers: ["Scale / Node Ramp", "Cost Prem. / Intensity", "Dilution or Cash ($B)", "Strategic & Risk Verdict"],
          rows: [
            {
              label: "I. Global Overseas Fab Ledger",
              rowKind: "section",
              cells: ["Node & YE26 Status", "Unit Cost vs. Taiwan", "GM Dilution Mechanism", "Ownership, Subsidies & Role"],
            },
            {
              label: "Arizona Fab 21 (USA)",
              badge: "#1 Drag",
              tone: "warn",
              indent: 1,
              cells: [
                { text: "N4 Full · N3/N2 Build", status: "warn" },
                { text: "+30% to +50%", tone: "bad", progress: 45, align: "right" },
                { text: "Primary Drag", delta: "+15–30% Pricing", deltaTone: "good" },
                "100% owned; US CHIPS grant + 25% ITC; Made-in-USA geopolitical shield",
              ],
            },
            {
              label: "Kumamoto JASM (Japan)",
              badge: "Fastest Ramp",
              tone: "good",
              indent: 1,
              cells: [
                { text: "12–28nm Live · 6/7nm Next", status: "good" },
                { text: "+10% to +15%", tone: "good", progress: 15, align: "right" },
                { text: "Mild Drag", delta: "Near-TW Yield", deltaTone: "good" },
                "JV w/ Sony/Denso/Toyota + generous cash grants; fastest to profit",
              ],
            },
            {
              label: "Dresden ESMC (Germany)",
              badge: "Late-27 Ramp",
              tone: "neutral",
              indent: 1,
              cells: [
                { text: "12–28nm Auto/Ind.", status: "neutral" },
                { text: "+20% to +30%", tone: "warn", progress: 25, align: "right" },
                { text: "Hits 27–28", delta: "JV Take-or-Pay", deltaTone: "neutral" },
                "70% TSMC + Bosch/Infineon/NXP (10% each); ~50% EU/German subsidy",
              ],
            },
            {
              label: "II. FY2022–FY2028E CapEx & FCF Cycle",
              rowKind: "section",
              cells: ["Revenue / CapEx ($B)", "Intensity (CapEx/Rev)", "OCF / FCF ($B)", "Dividend Cushion & Watchpoint"],
            },
            {
              label: "FY2022 (Old Cycle Peak)",
              badge: "Overheated",
              tone: "bad",
              indent: 1,
              cells: [
                { text: "$75.9B / $36.3B", align: "right" },
                { text: "47.8%", tone: "bad", progress: 48, align: "right" },
                { text: "$54.0B / $17.7B", align: "right" },
                "Prior over-investment peak (~$9.5B div) before 2023 digestion",
              ],
            },
            {
              label: "FY2025A (AI Lift-Off)",
              indent: 1,
              cells: [
                { text: "$122.4B / $41.0B", align: "right" },
                { text: "33.5%", tone: "good", progress: 34, align: "right" },
                { text: "$72.5B / $31.5B", align: "right" },
                "Intensity fell -14pct; annual dividend climbed to ~$16.5B (~NT$20)",
              ],
            },
            {
              label: "FY2026E (w/ Q3 Actual)",
              badge: "FCF Boom",
              tone: "good",
              indent: 1,
              cells: [
                { text: "$176.1B / $62.0B", delta: "+43.9%", deltaTone: "good", align: "right" },
                { text: "35.2%", tone: "good", progress: 35, align: "right" },
                { text: "$110.0B / $48.0B", sparkline: [17.7, 31.5, 48.0, 65.0, 95.0], tone: "good", align: "right" },
                "Q3 FCF surged to $14.9B; quarterly div raised NT$7 → NT$9 (NT$36/yr)",
              ],
            },
            {
              label: "FY2027E (Base Model)",
              badge: "No Valley",
              tone: "info",
              rowKind: "subtotal",
              cells: [
                { text: "$230.0B / $80.0B", delta: "+30.6%", deltaTone: "good", align: "right" },
                { text: "34.8%", tone: "highlight", progress: 35, align: "right" },
                { text: "$145.0B / $65.0B", tone: "good", align: "right" },
                "No FCF trough even at $80B CapEx; ~$29B div takes just 45% of FCF",
              ],
            },
            {
              label: "FY2028E (Cash gusher)",
              badge: "Watch D&A",
              tone: "good",
              rowKind: "total",
              cells: [
                { text: "$278.0B / $85.0B", delta: "+20.9%", deltaTone: "good", align: "right" },
                { text: "30.6%", tone: "good", progress: 31, align: "right" },
                { text: "$180.0B / $95.0B", tone: "highlight", align: "right" },
                "~$36B div (NT$48/sh) ultra-safe; watch 80% utilization on $50B D&A",
              ],
            },
          ],
          callout: {
            title: "The Sole Heavy-Asset Minefield: A Lagging 5-Year Depreciation Cliff",
            body: "Q3 2026 D&A ran at NT$220.2B (~$27.6B annualized). As 2026's $62B and 2027's $80B equipment capitalizes, annual depreciation will climb to $38B–$50B (+$10B+/yr fixed cost). Sustained 20%+ AI growth easily absorbs it, but a 2028 cloud pause pushing utilization below 80% would trigger sharp negative operating leverage.",
            tone: "warn",
          },
        },
        appendix: {
          title: "Q3 Balance Sheet/FCF Zero-Diff & FY25A–FY28E Full Base Model",
          intro: "Exact Q3 balance-sheet/cash-flow tie-out alongside the 4-year Base Case financial model:",
          items: [
            {
              label: "Q3 2026 Cash & Net Cash",
              value: "Cash 4,016.98B − Debt 1,031.58B = 2,985.40B",
              note: "Cash & equiv. NT$3,621.89B + marketable securities 394.80B (total 4,016.98B / $126.0B); net cash $93.6B at Q3 FX (31.88) or $90.4B at spot FX (33.033)",
            },
            {
              label: "Q3 2026 Zero-Diff FCF",
              value: "OCF 919.77B − CapEx 443.21B = 476.56B",
              note: "$14.9B quarterly FCF; cash dividends paid (NT$155.59B / $4.9B) took only 32.6% of Q3 FCF, leaving ample room for hikes",
            },
            {
              label: "FY25A–FY28E Core EBIT & NI",
              value: "$54.6B → $87.9B → $117.5B → $138.0B NI",
              note: "EBIT $62.2B → $103.0B → $130.0B → $152.9B (OPM 50.8% → 58.5% → 56.5% → 55.0%); FY26E core NI strips Q2's VIS gain",
            },
            {
              label: "FY25A–FY28E Core Diluted ADR EPS",
              value: "$10.65 → $16.95 → $22.66 → $26.61",
              note: "On 5.186B zero-dilution equivalent ADRs; $335.10 spot implies 19.8x 26E / 14.8x 27E / 12.6x 28E",
            },
          ],
        },
      },
    },

    // 8. Pricing Flywheel & ADR Premium Friction (mermaid)
    {
      id: "adr-mermaid",
      released: true,
      layout: "mermaid",
      source: "台积电纯代工飞轮、2025–2026 TSM ADR 溢价（25% → 4.43%）追踪、外资持股（~68%）及魏哲家治理体检",
      zh: {
        title: "商业飞轮与美股/台股怎么选：美股溢价从 25% 挤干到 4.43%",
        stance: "只代工不抢客户汇聚全球 AI 订单、换来 66% 毛利和两代工艺领先；而外资持股创 21 年新低（68%）把美股溢价压到 4.43%，消灭了跨境泡沫",
        summary:
          "过去两年因为美股指数基金狂买加上台股转美股受额度限制，台积电美股（TSM）长期比台股（2330.TW）贵 15%–26%+。2026 年外资抛售、台湾本土 ETF 接盘，把两地价差压回 +4.43%，美股和台股的买点首次全面对齐。",
        mermaid: {
          title: "台积电“纯代工赚钱飞轮”与海外盾牌 / 两地筹码闭环",
          caption: "永不和客户竞争换来全行业 AI 订单，转化为 66% 高毛利和两代技术领先，并支撑海外建厂与低溢价筹码格局",
          code: `flowchart LR
  A["纯代工零冲突\n永不与客户竞争"] --> B["顶流算力汇聚\n英伟达+苹果+AMD"]
  B --> C["2纳米与先进封装\n66%毛利印钞机"]
  C --> D["重研发扩产\n领先对手两代"]
  D --> A
  C --> E["海外建厂盾牌\n地域加价对冲"]
  C --> F["美股溢价4.43%\n外资68%筑底"]

  class A,B core
  class C,D growth
  class E risk
  class F capital`,
          callout: {
            title: "买美股还是买台股？溢价超 15% 无脑买台股，现在 4.43% 两边都划算",
            body: "2024–2025 年美股溢价一度飙到 20%–26%+，盲追美股等于平白多花四分之一冤枉钱；截至 2026 年 12 月 9 日溢价已收窄到 +4.43%（美股折合台股 NT$2,213.87 vs 台股现价 NT$2,120.00）。有台股账户的买 2330.TW 依然便宜 4.24% 且股息率略高；纯美元账户在 4.43% 低溢价下直接买美股 TSM 就很合适，省去换汇麻烦。",
            tone: "tip",
          },
        },
        appendix: {
          title: "展开核对：美股转换限制、魏哲家接班、股东名单与联营公司去重",
          intro: "两地价差原理、治理结构与估值去重规则：",
          items: [
            {
              label: "美股 ADR 不能自由兑换",
              value: "1 份美股 = 5 股台股（增发需审批）",
              note: "把台股换成新发美股受台湾监管额度限制，导致过去美股筹码稀缺、多次逼空套利基金",
            },
            {
              label: "掌门人魏哲家与接班梯队",
              value: "董事长兼 CEO（执行力顶级）",
              note: "主导了 2 纳米与先进封装提价和全球建厂补贴谈判；高管严格一股一权，未来 2–3 年关注 73 岁魏哲家向联席营运长交棒",
            },
            {
              label: "大股东底仓与外资 21 年冰点",
              value: "台湾国发基金 6.38% · 外资降至约 68%",
              note: "贝莱德、资本集团、先锋领航、新加坡和挪威主权基金长期锁仓；巴菲特 2022 Q4 纯因地缘闪卖正是 30% 折价的注脚",
            },
            {
              label: "旗下参股公司严禁重复算钱",
              value: "世界先进 ~19% · 精材 ~41% · 创意 ~34.8%",
              note: "三家参股公司对应市值合计不到台积电的 0.5%，利润已进合并报表，估值不重复加计",
            },
          ],
        },
      },
      en: {
        title: "Pricing Flywheel & ADR Friction: From 25% Froth Back to 4.43%",
        stance: "Pure-play trust pools global AI demand into 66% margins and a 2-gen lead, while 21-year-low foreign ownership (68%) wrung ADR froth down to 4.43%",
        summary:
          "For two years, passive ETF inflows and FSC conversion friction kept TSM ADRs 15%–26%+ above 2330.TW, blowing up arbitrage shorts. In 2026, foreign selling met domestic Taiwan ETF buying to crush the spread back to +4.43%—restoring clean entry across both listings.",
        mermaid: {
          title: "TSMC Pure-Play Pricing Flywheel, Global Fab Shield & ADR Flow",
          caption: "Zero-conflict trust aggregates AI demand into 66% margins and a 2-generation lead, funding global fabs amid a compressed 4.43% ADR spread",
          code: `flowchart LR
  A["Pure-Play Trust\nNever Competes"] --> B["AI Demand Hub\nNVDA+AAPL+AMD"]
  B --> C["N2 & CoWoS Lock\n66% GM Engine"]
  C --> D["CapEx & R&D Loop\n2-Gen Lead"]
  D --> A
  C --> E["Global Fab Shield\nRegional Pricing"]
  C --> F["ADR Spread 4.43%\nForeign 68% Low"]

  class A,B core
  class C,D growth
  class E risk
  class F capital`,
          callout: {
            title: "Share-Class Rule: Always Buy 2330.TW Above 15% Spread; Both Work at 4.43%",
            body: "Chasing TSM ADRs at 20%–26%+ premiums in 2025 meant overpaying by a quarter for identical cash flows. At Dec 9's +4.43% spread (NT$2,213.87 implied vs. NT$2,120.00), Taipei-enabled accounts still save 4.24% in 2330.TW, while USD-only portfolios can cleanly own NYSE: TSM for liquidity and options without FX friction.",
            tone: "tip",
          },
        },
        appendix: {
          title: "ADR Conversion Friction, C.C. Wei Governance, 13F Flow & Associate Deduplication",
          intro: "Cross-border mechanics, post-Morris Chang leadership audit, and strict SOTP discipline:",
          items: [
            {
              label: "Asymmetric Fungibility & Squeezes",
              value: "1 ADR = 5 Shares (FSC Quota)",
              note: "Creating new ADRs from 2330.TW requires strict FSC approval, while cancelling ADRs shrinks US float—triggering brutal 2025 short-ADR/long-TW squeezes",
            },
            {
              label: "C.C. Wei's Pragmatic Dominance",
              value: "Chairman & CEO (Class-S Fit)",
              note: "Unified leadership drove value-based N2/CoWoS hikes and global subsidy diplomacy; insiders own ~0.23% (one-share-one-vote); track 2–3Y succession planning for age-73 Wei",
            },
            {
              label: "Ownership & 21-Year Foreign Trough",
              value: "NDF 6.38% · Foreign ~68% Low",
              note: "BlackRock ~3.4%–5.1%, Capital Group ~4.8%–5.0%, Vanguard ~4.0%, GIC/NBIM ~2%–3%+ anchor the register; Buffett's 2022 Q4 geopolitical exit personified the 30% haircut",
            },
            {
              label: "Strict Associate Deduplication",
              value: "VIS ~19% · Xintec ~41% · GUC ~34.8%",
              note: "Combined attributable stake is <0.5% of TSMC's cap with profits/CoWoS synergies already in consolidated earnings—zero double-counting in SOTP",
            },
          ],
        },
      },
    },

    // 9. Dual-Track Valuation, 6 KPIs & Kill Switches (scenarios)
    {
      id: "valuation",
      released: true,
      layout: "scenarios",
      source: "台积电 FY2027E 双轨估值模型（51.86 亿 ADR / 259.3 亿普通股，锚定 2026-12-09 收盘 TSM $335.10 / 2330.TW NT$2,120）",
      zh: {
        title: "美股/台股三档目标价、每季必盯 6 指标与止损红线",
        stance: "就算永久打 7.5 折算地缘风险，基准目标仍看 $425（台股 NT$2,690 / +26.8%）、三档概率加权 $416（+24.1% 再加 1.7% 股息），胜率和赔率兼得",
        summary:
          "我们既不盲从卖方拍脑袋喊 25–30 倍（华尔街目标 $557–$590），也不像空头那样拿周期股低倍错杀台积电：锚定 2027 年核心盈利、永久保留 25% 地缘折价，再加上账上 904 亿美元（每份美股 $17.4）净现金安全垫，同步给出美股和台股三档目标价。",
        formula: {
          title: "2027 年美股估值算式（51.86 亿份美股 ADR）",
          expression: "每股价值 = (2027 年核心净利润 × 扣完地缘折价的市盈率 + 净现金 $90.4B) ÷ 51.86 亿份",
          variables: [
            { symbol: "$117.5B", meaning: "2027 年基准核心净利润（营收 $230B / 毛利率 64.5% / 每份美股核心收益 $22.66）" },
            { symbol: "18.0 倍市盈率", meaning: "已永久打 7.5 折算台海风险的基准倍数（明显低于欧洲阿斯麦的 21.4 倍）" },
            { symbol: "$17.4 / 份", meaning: "按现汇算的净现金 $90.4B（2.985 万亿台币 ÷ 33.033）÷ 51.86 亿份；参股公司不重复加计" },
            { symbol: "$416.00", meaning: "三档概率加权目标价（25%×$525 + 55%×$425 + 20%×$255），空间 +24.1% 再加 1.7% 股息" },
          ],
          note: "台股 2330.TW 按 4.43% 价差和 33.033 汇率换算：悲观 NT$1,615 / 基准 NT$2,690 / 乐观 NT$3,320（加权 NT$2,632）。",
        },
        scenarios: {
          caption: "未来 12–18 个月美股 TSM 目标价标尺（锚定 2026-12-09 收盘 $335.10，同步标注台股目标价）",
          cards: [
            {
              tag: "乐观情景 (25% 概率)",
              title: "AI 算力建设延续到 2028，2 纳米放量 + 先进封装再涨价 15%",
              headline: "$525.00 / ADR",
              tone: "bull",
              range: {
                min: 495,
                max: 545,
                scaleMax: 560,
                baseline: 335.1,
                baselineLabel: "现价 $335.10",
                unit: "$",
              },
              metrics: [
                { label: "2027 年每份核心收益", value: "$25.50" },
                { label: "主业倍数 + 净现金", value: "20.0 倍 + $17.4" },
                { label: "对应台股 2330.TW", value: "NT$3,320" },
                { label: "潜在上涨空间", value: "+56.7%" },
              ],
              premise: "2 纳米产能翻倍依然供不应求，先进封装继续提价，外资从 68% 冰点回流把主业市盈率推回 20 倍。",
              verdict: "业绩上修叠加估值修复，冲向华尔街 $557–$590 乐观共识。",
            },
            {
              tag: "基准情景 (55% 概率)",
              title: "营收增 +31% 到 2,300 亿，顶住海外厂拖累稳守 64.5% 毛利率",
              headline: "$425.00 / ADR",
              tone: "base",
              range: {
                min: 395,
                max: 455,
                scaleMax: 560,
                baseline: 335.1,
                baselineLabel: "现价 $335.10",
                unit: "$",
              },
              metrics: [
                { label: "2027 年每份核心收益", value: "$22.66" },
                { label: "主业倍数 + 净现金", value: "18.0 倍 + $17.4" },
                { label: "对应台股 2330.TW", value: "NT$2,690" },
                { label: "潜在上涨空间", value: "+26.8% (+1.7% 股息)" },
              ],
              premise: "充分算进海外三厂 3–4 个点拖累和 800 亿扩厂折旧，仍永久保留 25% 地缘折价给 18 倍。",
              verdict: "最稳的压舱石：往下有 41% 净资产收益率和现金托底，往上享 3–5 年稳健复利。",
            },
            {
              tag: "悲观情景 (20% 概率)",
              title: "2027 下半年云厂暂停扩建 + 折旧攀升 + 台海摩擦升温",
              headline: "$255.00 / ADR",
              tone: "bear",
              range: {
                min: 230,
                max: 280,
                scaleMax: 560,
                baseline: 335.1,
                baselineLabel: "现价 $335.10",
                unit: "$",
              },
              metrics: [
                { label: "2027 年每份核心收益", value: "$19.50" },
                { label: "含现金目标市盈率", value: "13.0 倍" },
                { label: "对应台股 2330.TW", value: "NT$1,615" },
                { label: "潜在下跌风险", value: "-23.9%" },
              ],
              premise: "AI 建设短期歇脚加上海外拖累 4.5 个点令毛利率跌破 60%，地缘杂音把市盈率压到 13 倍。",
              verdict: "只要没发生实质封锁，$250 附近有 900 亿+ 净现金和持续上涨的现金分红构筑铁底。",
            },
          ],
          gauges: {
            title: "每季财报必盯的 6 个核心信号",
            items: [
              { index: "01", label: "总毛利率与海外厂拖累", signal: "死守 ≥62% 安全线，紧盯海外三厂长期拖累有没有冲破 4 个百分点警戒线" },
              { index: "02", label: "2 纳米占总营收比例", signal: "跟踪 8% → 15% → 25%+ 爬坡速度，以及 2027 下半年下一代 A16 能否准时量产" },
              { index: "03", label: "AI 先进封装 (CoWoS-L) 月产能", signal: "瞄准 2026 年底 12–13 万片/月、2027 年底 17–20 万片/月及提价是否兑现" },
              { index: "04", label: "AI 芯片增速与地区结构", signal: "监控 AI 高性能计算（占 68%）环比增速，以及北美 79% / 大陆 5% 的抗制裁格局" },
              { index: "05", label: "折旧占营收比例", signal: "单季折旧占营收稳守 <18%（Q3 为 14.7%），严防工厂开工率跌破 80%" },
              { index: "06", label: "美股溢价与外资持股", signal: "溢价 <8% 可直接买美股，>15% 换回台股；观察外资 68% 持股何时见底回流" },
            ],
          },
        },
        appendix: {
          title: "展开核对：五大止损红线、伟大公司评分（52.5/60）、催化剂与产业链机会",
          intro: "无条件止损纪律、未来 6–12 个月关键事件及上下游高弹性延伸机会：",
          items: [
            {
              label: "伟大公司 6 项综合评分",
              value: "52.5 / 60（顶级伟大公司）",
              note: "技术悬崖 9.5｜生态锁死 9.0｜成长空间 9.0｜工程执行 9.0｜经营杠杆 8.5｜5–10 年赔率 7.5（体量大 + 地缘尾险）",
            },
            {
              label: "止损红线 1：台海实质封锁",
              value: "军事封锁 / 跨海峡断航",
              note: "直接阻断台湾本土 85%+ 先进产能，属于不可分散的系统性冲击 → 触发即无条件降仓风控",
            },
            {
              label: "止损红线 2：AI 砍单 + 折旧反噬",
              value: "AI 芯片连 2 季环比下滑 + 毛利率 <58%",
              note: "2027–2028 年若云大厂砍单叠加 500 亿美元年折旧击穿 58% 毛利率，立刻重估底线",
            },
            {
              label: "止损红线 3：海外建厂成本失控",
              value: "海外长期毛利拖累指引 >5.0 个点",
              note: "亚利桑那多期成本失控且客户拒绝接受美国制造加价，打破 62%–65% 常态假设",
            },
            {
              label: "止损红线 4 & 5：主力丢单或降价",
              value: "顶级大厂主力转单 / 开工率 <80%",
              note: "苹果、英伟达、AMD 主力芯片（>20% 份额）正式转去英特尔或三星，或年度谈判出现净降价",
            },
            {
              label: "未来 6–12 个月关键事件",
              value: "2026.12 – 2027 下半年",
              note: "12/10 已兑现 11 月营收大涨 +63.5% → 2027 年 1 月业绩会官宣 27 年建厂预算（$75–85B）与增速指引 → 上半年 2 纳米翻倍交付苹果/AMD 新芯片 → 下半年 A16 量产",
            },
            {
              label: "产业链高弹性延伸线索",
              value: "光互连 (CPO) · 玻璃基板封装 · AI 测试",
              note: "① 光电共封装激光器与硅光链（Coherent/Lumentum/台链）；② 下一代面板级玻璃基板设备；③ AI 先进芯片测试与探针卡（爱德万/旺矽）",
            },
          ],
        },
      },
      en: {
        title: "Dual-Track Valuation Ruler, 6 Quarterly KPIs & Hard Kill Switches",
        stance: "Even after a permanent 25% geo haircut, Base targets $425 (2330.TW NT$2,690 / +26.8%) and probability-weighted fair value sits at $416 (+24.1% + 1.7% yield)",
        summary:
          "Rejecting sell-side 25x–30x extrapolation ($557–$590 consensus) and bear cyclical multiples alike, we anchor on FY2027E core earnings with a permanent 25% Taiwan Strait discount plus $90.4B ($17.4/ADR) net cash—mapping clear ADR and Taipei price rulers alongside hard exit rules.",
        formula: {
          title: "FY2027E Deduplicated Dual-Track Valuation Formula (5.186B Equiv. ADRs)",
          expression: "TSM ADR Value = (FY2027E Core Net Income × Geo-Adjusted P/E + Net Cash $90.4B) ÷ 5.186B ADRs",
          variables: [
            { symbol: "$117.5B", meaning: "Base core net income ($230B rev / 64.5% GM / $22.66 core ADR EPS)" },
            { symbol: "18.0x P/E", meaning: "Base core multiple preserving a permanent 25% Strait discount (vs. ASML 21.4x)" },
            { symbol: "$17.4 / ADR", meaning: "Spot net cash $90.4B (NT$2,985.4B ÷ 33.033) ÷ 5.186B ADRs; zero double-counting for VIS/Xintec/GUC" },
            { symbol: "$416.00", meaning: "Probability-weighted target (25% Bull $525 + 55% Base $425 + 20% Bear $255): +24.1% + 1.7% dividend" },
          ],
          note: "TWSE 2330.TW targets translate at 4.43% ADR spread and 33.033 FX: Bear NT$1,615 / Base NT$2,690 / Bull NT$3,320 (expected NT$2,632).",
        },
        scenarios: {
          caption: "12–18 Month TSM ADR Target Price Ruler (anchored to Dec 9, 2026 close $335.10, with TWSE 2330.TW equivalents)",
          cards: [
            {
              tag: "Bull Case (25%)",
              title: "AI CapEx runs through 2028; N2 surges & CoWoS hikes +15%",
              headline: "$525.00 / ADR",
              tone: "bull",
              range: {
                min: 495,
                max: 545,
                scaleMax: 560,
                baseline: 335.1,
                baselineLabel: "Spot $335.10",
                unit: "$",
              },
              metrics: [
                { label: "FY27E Core ADR EPS", value: "$25.50" },
                { label: "Core P/E + Net Cash", value: "20.0x + $17.4" },
                { label: "TWSE 2330.TW Target", value: "NT$3,320" },
                { label: "Implied Upside", value: "+56.7%" },
              ],
              premise: "Doubled N2 output sells out with further CoWoS-L hikes as foreign funds rebuild from 68%, re-rating core P/E to 20x.",
              verdict: "Earnings upgrades meet discount compression, approaching Wall Street's $557–$590 consensus.",
            },
            {
              tag: "Base Case (55%)",
              title: "Revenue +31% to $230B; GM defends 64.5% past overseas drag",
              headline: "$425.00 / ADR",
              tone: "base",
              range: {
                min: 395,
                max: 455,
                scaleMax: 560,
                baseline: 335.1,
                baselineLabel: "Spot $335.10",
                unit: "$",
              },
              metrics: [
                { label: "FY27E Core ADR EPS", value: "$22.66" },
                { label: "Core P/E + Net Cash", value: "18.0x + $17.4" },
                { label: "TWSE 2330.TW Target", value: "NT$2,690" },
                { label: "Implied Upside", value: "+26.8% (+1.7% div)" },
              ],
              premise: "Fully models 3–4pct overseas dilution and $80B CapEx depreciation while retaining a 25% permanent Strait haircut (18x).",
              verdict: "Class B+ premier ballast: 41% ROE cushions downside while supporting a steady 2x–3x 3–5Y compounding path.",
            },
            {
              tag: "Bear Case (20%)",
              title: "2027H2 cloud CapEx pause + D&A jump + Strait friction",
              headline: "$255.00 / ADR",
              tone: "bear",
              range: {
                min: 230,
                max: 280,
                scaleMax: 560,
                baseline: 335.1,
                baselineLabel: "Spot $335.10",
                unit: "$",
              },
              metrics: [
                { label: "FY27E Core ADR EPS", value: "$19.50" },
                { label: "All-In Target Multiple", value: "13.0x P/E" },
                { label: "TWSE 2330.TW Target", value: "NT$1,615" },
                { label: "Downside Risk", value: "-23.9%" },
              ],
              premise: "Cloud digestion plus 4.5pct overseas drag pulls GM below 60%, while geopolitical friction compresses valuation to 13x.",
              verdict: "Short of a blockade, $90B+ net cash and progressive NT$36–40 dividends anchor a hard floor near $250.",
            },
          ],
          gauges: {
            title: "6 Mandatory Quarterly KPI Gauges",
            items: [
              { index: "01", label: "Gross Margin & Overseas Drag", signal: "Defend ≥62% GM floor; red-alert if overseas dilution guidance exceeds 4pct" },
              { index: "02", label: "N2 Wafer Revenue Share", signal: "Track 8% → 15% → 25%+ ramp slope and on-time 2027H2 A16 (SPR) launch" },
              { index: "03", label: "CoWoS-L Monthly Capacity", signal: "Verify expansion toward 120–130k wpm (YE26) and 170–200k wpm (YE27)" },
              { index: "04", label: "HPC Momentum & Geo Mix", signal: "Watch HPC (68%) QoQ growth and North America 79% / China 5% resilience" },
              { index: "05", label: "D&A vs. Revenue Spread", signal: "Keep quarterly D&A/Revenue <18% (Q3 14.7%) and utilization >80%" },
              { index: "06", label: "ADR Spread & Foreign Flow", signal: "Buy TSM <8% spread, switch to 2330.TW >15%; watch 68% foreign inflection" },
            ],
          },
        },
        appendix: {
          title: "5 Hard Kill Switches, 6-Gene Scorecard (52.5/60), Catalysts & 10x Radar",
          intro: "Unconditional exit triggers, 6–12 month catalyst calendar, and adjacent ecosystem 10x leads:",
          items: [
            {
              label: "Great Company 6 Genes",
              value: "52.5 / 60 (Elite Compounder)",
              note: "Capability Cliff 9.5 | Ecosystem Lock 9.0 | Multi-Act TAM 9.0 | Execution 9.0 | Op Leverage 8.5 | 5–10Y Payoff 7.5 ($1.74T base + tail geo)",
            },
            {
              label: "Kill Switch 1: Strait Blockade",
              value: "Military Blockade / Shipping Halt",
              note: "Disrupts 85%+ of Taiwan advanced fabs—an undiversifiable systemic shock requiring immediate risk reduction",
            },
            {
              label: "Kill Switch 2: AI Pause + D&A Hit",
              value: "2Q Neg. HPC QoQ + GM <58%",
              note: "Hyperscaler order cuts colliding with $50B annual depreciation below 58% GM trigger immediate floor re-underwriting",
            },
            {
              label: "Kill Switch 3: Overseas Overrun",
              value: "Long-Term Dilution Guide >5.0pct",
              note: "Arizona cost overruns breaking past 5pct without regional pricing offset invalidate the 62%–65% margin thesis",
            },
            {
              label: "Kill Switch 4 & 5: Defection / Cuts",
              value: "Tier-1 Flagship Loss / Util. <80%",
              note: "Apple/NVIDIA/AMD moving >20% of a flagship node to Intel 14A or Samsung SF2, or net annual wafer price cuts",
            },
            {
              label: "Next 6–12 Month Catalysts",
              value: "Dec 2026 – 2027 H2",
              note: "Dec 10 confirmed Nov sales NT$561.91B (+63.5% YoY; Oct+Nov 67.8% of Q4 midpoint locks beat) → Mid-Jan Q4 call (2027 CapEx $75–85B & growth guide) → Q1–Q2 doubled N2 for A20/MI455X → H2 A16 volume ramp",
            },
            {
              label: "Adjacent 10x Radar",
              value: "CPO Optics · Glass CoPoS · AI Test",
              note: "1) COUPE silicon-photonics lasers/optics (Coherent/Lumentum/TW chain); 2) CoPoS glass-core substrates & TGV tools; 3) Advanced SLT/probe-card leaders (Advantest/MPI)",
            },
          ],
        },
      },
    },
  ],
};
