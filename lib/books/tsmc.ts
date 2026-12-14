import type { Book } from "../types";

export const tsmcBook: Book = {
  id: "tsmc",
  shelf: "company",
  updated: "2026-12-13",
  frame: {
    zh: {
      title: "读台积电（NYSE: TSM / TWSE: 2330.TW）先抓这三问",
      points: [
        "2026 Q3 营收飙至 NT$1,494.24B（$46.72B）、毛利率 66.4%、净利暴增 +68.7%，10–11 月合计 NT$1,148.80B（11 月 NT$561.91B，+63.5% YoY）提前锁死 Q4 超上限——坐拥 41% ROE 的“硅基算力央行”，为何只卖 14.6x FY27E P/E（台股仅 14.0x）？",
        "亚利桑那、熊本、德累斯顿海外三厂毛利稀释将从 2–3pct 扩大至 3–4pct，叠加台湾电价翻倍（≥1pct）与 2027E $80B CapEx——靠 N2（$30k/片）与 CoWoS-L 涨价，真能把常态毛利率死守在 62%–65% 吗？",
        "外资持股跌至 ~68%（2005 年以来 21 年新低）把 ADR 溢价从 25%+ 碾压回 +4.43%（TSM $335.10 vs. 2330.TW NT$2,120）：扣除 25%–30% 永久台海折价后，美股与台股该怎么定价、怎么择券？",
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
    title: "台积电：66% 毛利与 14.6 倍估值的硅基算力央行",
    stance: "N2（$30k/片）+ CoWoS-L 定价权完全消化海外厂 3–4pct 稀释；扣除 25%–30% 永久台海折价后，14.6x 远期估值是全球算力链最均衡的第一压舱石",
    blurb:
      "基于 2026 Q3 Form 6-K 与 10–11 月官方营收（11 月 NT$561.91B / +63.5% YoY）：零差额桑基图拆透 NT$1.49 万亿利润与 Q2 VIS 浮盈剥离，堆叠还原 HPC 68% 与 2nm 首季破 8% 跃迁，六巨头散点暴露 30% 台海折价，瀑布桥定量对冲海外厂与电价，硬刚 Intel 18A/Samsung SF2，多维体检全球建厂与 $80B 资本周期，并给出 ADR/台股双轨标尺。",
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
        title: "一页定调：66% 毛利与 41% ROE 的“硅基算力央行”，为何只卖 14.6x？",
        stance: "B+ 类组合第一核心压舱石：基本面封神与地缘压制制造出极端错配，现价 $335.10 兼具高确定性复利与折价修复双击赔率",
        summary:
          "2026 年的台积电已彻底告别传统周期晶圆代工厂，进化为全球 AI 时代的“硅基算力央行”：Q3 单季营收 NT$1,494.24B（$46.72B，+41.2% USD YoY）、毛利 66.4%、净利 NT$763.06B（+68.7% YoY），10 月 NT$586.89B（+59.7% YoY）叠加 12/10 官宣的 11 月 NT$561.91B（+63.5% YoY、-4.3% MoM），前两月即完成 Q4 中枢 67.8%。截至 2026-12-09 收盘，TSM ADR 报 $335.10（2330.TW 报 NT$2,120），仅交易在 14.6x FY27E P/E。",
        points: [
          {
            judge: "逆向分歧一：垄断提价权完胜结构逆风，常态毛利中枢永久抬升至 62%–65%",
            contrast: {
              left: "66.4% 毛利率",
              leftLabel: "Q3 2026 实际（N2 首季破 8% 仅薄 1.3pct）",
              right: "-3~4pct / -1pct",
              rightLabel: "海外三厂中后期稀释 + 台湾电价拖累",
            },
            anchor:
              "空头仍锚定管理层保守的 53%+ 旧底线，恐慌海外建厂拖垮盈利；但 N2（$30,000+/片，较 N3 暴涨 50%–66%）与 CoWoS-L（持续提价 10%–20%）叠加亚利桑那 15%–30% 地域溢价，已实证能完全对冲 ~4–5pct 结构逆风，把常态毛利率永久锁死在 62%–65%。",
            so: "10 月单月已完成 Q4 指引中枢（$53.3B）的 34.6%，且 12 月汇率贬至 33.03（vs 指引 31.8），Q4 冲破 $54.3B 上限与 67% 毛利几成定局。",
          },
          {
            judge: "逆向分歧二：14.6x 已提前扣掉 $5,000–$6,500 亿“地缘保险费”",
            contrast: {
              left: "14.6x / 14.0x",
              leftLabel: "TSM ADR / 台股 FY27E P/E（41% ROE）",
              right: "21.4x / 16.2x",
              rightLabel: "ASML（56% 毛利）/ Broadcom 远期倍数",
            },
            anchor:
              "台积电毛利率高出 ASML 整整 10 个百分点、盈利增速快近一倍，远期倍数却低 6.8x——核心枷锁正是外资持股降至 ~68%（21 年新低）背后的 27%–34% 永久台海风险折价；而在 $335.10 现价下，市场已过度计价“AI 见顶 + 地缘极端危机”。",
            so: "即便保留 25% 永久地缘折价给 18x P/E 再加 $90.4B 净现金安全垫，基准目标价仍达 $425（+26.8%），3–5 年具备 2x–3x 稳健双击空间。",
          },
          {
            judge: "筹码与印钞底盘：ADR 溢价从 25% 压至 +4.43%，零稀释且 FCF 同比暴增 3 倍+",
            contrast: {
              left: "+4.43% ADR 溢价",
              leftLabel: "较 2025 峰值 20%–26%+ 泡沫几乎挤干",
              right: "NT$476.6B ($14.9B)",
              rightLabel: "Q3 单季 FCF · 季息跳涨至 NT$9.00/股",
            },
            anchor:
              "2026 年外资减仓叠加台股本土 ETF 接棒，把跨境溢价挤压至近五年低位；同时账面净现金高达 NT$2,985.4B（$93.6B 按 Q3 汇率 / $90.4B 按现汇），靠 RSA 回购注销实现基本股本 ≈ 稀释股本（259.3 亿股 / 51.86 亿 ADR）。",
            so: "有台股账户仍优选 2330.TW（折价 4.24%），而纯美元账户在 4.43% 低溢价下已可直接配置 NYSE: TSM，免去跨境换汇摩擦。",
          },
        ],
        footnotes: [
          {
            id: "1",
            text: "收盘与双轨市值（2026-12-09）：TSM $335.10（ADR 市值 $1,737.8B / EV $1,647.4B）、2330.TW NT$2,120.00（台股市值 NT$54.97 万亿 / $1,664.1B），USD/TWD 33.033，1 ADR = 5 普通股；中国区营收占比已降至 5%（北美 79%）。",
          },
          {
            id: "2",
            text: "剔除 2026 年 5 月减持世界先进（VIS）8.1% 股权带来的一次性 NT$63.2B（$0.39/ADR）收益后，FY26E 核心 ADR EPS 约 $16.95（19.7x），FY27E 共识中枢 $23.00（基准模型 $22.66）。",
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
        title: "零差额利润流：Q3 NT$1.49 万亿营收如何炼成 51.1% 净利率",
        stance: "HPC 单季狂揽 NT$1.02 万亿（68% 占比），成本仅吞噬 33.6%、费用仅 7.8%，造就全球制造业前所未见的 58.7% 营利率",
        summary:
          "把台积电 Q3 2026 合并利润表摊成四列守恒流向：三大下游平台精确汇聚至 NT$1,494.24B（$46.72B）营收，扣除 NT$501.86B 营业成本（含 NT$220.2B 折旧）与 NT$115.93B 净营业费用后，留下 NT$876.45B 营业利润（58.7%），再经 NT$34.59B 巨额现金利息对冲部分所得税，终局净赚 NT$763.06B（EPS NT$29.43 / $4.60 ADR）。",
        sankey: {
          caption: "Q3 2026 台积电平台结构 → 合并营收 → 成本费用与营利 → 净税负与归母净利守恒流向（单位：NT$ 十亿）",
          nodes: [
            { id: "hpc", label: "HPC（AI 高性能计算）", value: 1016.08, display: "NT$1,016.1B", sublabel: "68.0% · +22% QoQ", column: 0, tone: "profit" },
            { id: "phone", label: "智能手机 SoC", value: 313.79, display: "NT$313.8B", sublabel: "21.0% · +10% QoQ", column: 0, tone: "core" },
            { id: "other_p", label: "车用 / IoT / 其他", value: 164.37, display: "NT$164.4B", sublabel: "11.0% · 车用 +23% QoQ", column: 0, tone: "neutral" },
            { id: "rev", label: "合并净营收", value: 1494.24, display: "NT$1,494.24B", sublabel: "$46.72B · +50.9% YoY", column: 1, tone: "core" },
            { id: "cogs", label: "营业成本 COGS", value: 501.86, display: "NT$501.86B", sublabel: "33.6% · 含折旧 220.2B", column: 2, tone: "cost" },
            { id: "opex", label: "营业费用净额", value: 115.93, display: "NT$115.93B", sublabel: "7.8% · R&D 89.0B / 营管 27.0B", column: 2, tone: "cost" },
            { id: "op", label: "营业利润 EBIT", value: 876.45, display: "NT$876.45B", sublabel: "营利率 58.7% · 毛利 66.4%", column: 2, tone: "profit" },
            { id: "tax_net", label: "净税负（税 − 息）", value: 113.39, display: "NT$113.39B", sublabel: "税 148.0B − 营外利息 34.6B", column: 3, tone: "cost" },
            { id: "ni", label: "归母净利润", value: 763.06, display: "NT$763.06B", sublabel: "净利率 51.1% · +68.7% YoY", column: 3, tone: "profit" },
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
            title: "买方会计排雷：必须 100% 剔除 Q2 世界先进（VIS）NT$63.2B 一次性浮盈",
            body: "2026 年 5 月台积电大宗减持联营企业 VIS 约 8.1%（持股由 27.1% 降至 ~19%），跌破 20% 触发会计重估暴利 NT$63.2B（$0.39/ADR），把 Q2 表观净利虚增至 NT$706.56B（净利率 55.6%）。剥离后 Q2 核心净利实为 NT$643.36B（$3.92/ADR），从而看清 Q3 核心净利环比劲增 +18.6% 的真实加速斜率！",
            tone: "warn",
          },
        },
        appendix: {
          title: "展开核对：Q3 2026 精确 Form 6-K 勾稽、Q2 VIS 剥离表与 10 月营收校验",
          intro: "全口径百万台币精密轧平（仅营业费用子项与营利含官方 1M 四舍五入尾差）：",
          items: [
            {
              label: "Q3 利润表精确轧平（NT$M）",
              value: "1,494,243 → 763,058（0.00 差额）",
              note: "营收 1,494,243 − 成本 501,864 = 毛利 992,379 (66.41%)；− 费用 116,436（R&D 88,980 / G&A 22,964 / 营销 4,493）+ 其他 503 = 营利 876,445 (58.65%)；+ 营外 34,586 = 税前 911,031；− 税 147,973 (16.24%) = 净利 763,058",
            },
            {
              label: "Q2 2026 VIS 一次性收益剥离",
              value: "706.56B − 63.20B = 643.36B",
              note: "Q2 表观 EPS NT$27.25 ($4.31/ADR) 扣减 VIS 重估 NT$2.44 ($0.39/ADR) = 核心 EPS NT$24.81 ($3.92/ADR)，核心净利率 50.6% 与 Q3 51.1% 完全自洽",
            },
            {
              label: "2026 10–11 月官方营收锁死 Q4 超上限",
              value: "11 月 NT$561.91B (+63.5% YoY)",
              note: "11 月环比 -4.3%，1–11 月累计 NT$5,047.52B（+45.3% YoY）；10+11 月合计 NT$1,148.80B = Q4 指引中枢（NT$1,694.94B）的 67.8%，超 $54.3B 上限已锁死",
            },
            {
              label: "营销费用率与零稀释股本",
              value: "营销 0.30% · 259.3 亿股零稀释",
              note: "顶级垄断品无需营销（客户排队抢配额）；靠 RSA 回购注销锁死基本股本 ≈ 稀释股本（潜在稀释 <0.01%）",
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
        title: "制程与平台跃迁：HPC 飙至 68% & 2nm 首季破 8% 堆叠演进",
        stance: "先进制程（≤7nm）已冲至 79% 并贡献超 85% 毛利，N2 首季单季吸金 ~$37 亿，彻底终结“苹果手机单一周期”",
        summary:
          "把 FY2025A、Q3 2026A 与 FY2027E 晶圆制程结构 100% 堆叠展开，可见一场史诗级高单价替代：N2（GAA 纳米片，~$30,000/片）在 Q3 2026 首季量产即飙至 8%，叠加 N3 满载（33%）与折旧出清的 N5 印钞机（28%），三大最尖端节点合力占据 69% 营收；平台端 HPC 更由 58% 跃升至 68%，NVIDIA（~22%）历史性超越苹果成第一大客户。",
        stackedChart: {
          caption: "台积电晶圆制程节点营收占比堆叠演进（100% 精确轧平：FY2025A → Q3 2026A → FY2027E 推演）",
          categories: ["FY2025A（先进 74%）", "Q3 2026A（先进 79%）", "FY2027E 推演（先进 84%）"],
          suffix: "%",
          asPercent: true,
          series: [
            { name: "2nm / A16（$30k+ 皇冠）", values: [0, 8, 20] },
            { name: "3nm（N3E/N3P 满载）", values: [24, 33, 34] },
            { name: "5nm（折旧出清印钞机）", values: [36, 28, 22] },
            { name: "7nm（稳态现金流）", values: [14, 10, 8] },
            { name: "≥16nm（车规/特色成熟）", values: [26, 21, 16] },
          ],
        },
        appendix: {
          title: "展开核对：平台三维零差额拆分、Q1–Q4E 业绩斜率与 CoWoS 四巨头配额",
          intro: "从平台结构、2026 季度爬坡与 CoWoS-L 封装配额三维度校验高单价跃迁：",
          items: [
            {
              label: "技术平台占比（FY25 → Q3 26）",
              value: "HPC 58% → 68%（+22% QoQ）",
              note: "智能手机 29% → 21%（+10% QoQ）、IoT 5% → 4%、汽车 5% → 4%（+23% QoQ）、DCE 1% → 1%、其他 2% → 2%（合计 100.0%，0.00 差额）",
            },
            {
              label: "2026 Q1–Q4E 季度加速斜率",
              value: "$35.9B → $40.2B → $46.7B → $53.3B*",
              note: "9M 累计 $122.82B 已超 FY25 全年（$122.42B）；毛利率四季度全程稳居 66.2% / 67.7% / 66.4% / 66.0%（Q4 指引中枢）",
            },
            {
              label: "CoWoS-L 产能与四大客户配额",
              value: "26 底 12–13 万片 → 27 底 17–20 万片/月",
              note: "估算份额：NVIDIA 50%–60%（Vera Rubin）、Broadcom 15%–20%（TPU/MTIA）、AMD 10%–13%（MI455X/Helios）、Apple/AWS 等 12%–18%",
            },
            {
              label: "节点定价与毛利梯队",
              value: "N2 ~$30k / A16 $33–35k",
              note: "N2 较 N3E（$18k–$20k）跳升 +50%–66%；先进制程年度常规提价 5%–10% 且几乎零折扣，CoWoS-L 提价 10%–20%",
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
        title: "全球半导体六巨头估值象限：一眼看穿 30% 台海地缘折价",
        stance: "毛利率（66.4%）比 ASML 高 10 个点、ROE 达 41% 且 27E 盈利增 +35%，远期 P/E 却只有 14.6x——直插“高壁垒估值洼地”",
        summary:
          "将全球半导体“设备（ASML）—制造（TSMC/Intel）—算力设计（NVDA/AVGO/AMD）”六巨头按“FY2027E Forward P/E（横轴）× 最新毛利率（纵轴）”同框映射，资本市场对台积电施加的 27%–34% 系统性地缘折价暴露无遗：同样是 100% 级垄断咽喉，欧洲 ASML 享 21.4x，而台积电被死死按在 14.6x。",
        scatterChart: {
          caption: "2026 年 12 月全球半导体六巨头：FY2027E 远期市盈率（横轴 x）vs. 最新毛利率（纵轴 %，气泡大小表征市值）",
          xLabel: "FY2027E 远期市盈率 (P/E)",
          xSuffix: "x",
          yLabel: "最新毛利率 (Gross Margin)",
          ySuffix: "%",
          xMid: 20,
          yMid: 60,
          quadrants: [
            "高毛利高溢价区",
            "高壁垒估值洼地（核心甜点区）",
            "低毛利低估值区",
            "低毛利高弹性/主权溢价区",
          ],
          points: [
            { label: "TSMC", x: 14.6, y: 66.4, size: 72, highlight: true, note: "市值 $1,738B（台股 14.0x / $1,664B）· ROE ~41% · 隐含 27%–34% 台海折价" },
            { label: "NVDA", x: 13.8, y: 74.9, size: 100, note: "市值 $3,212B · FY28E 仅 9.6x · ROE ~90%+ · 治理风暴压低倍数，与台积电一荣俱荣" },
            { label: "AVGO", x: 16.2, y: 72.6, size: 66, note: "市值 $1,560B · 含 SBC 17.6x · Q4 AI $22.3B (+245%) · 无地缘折价" },
            { label: "ASML", x: 21.4, y: 56.0, size: 38, note: "市值 ~$508B · ROE ~42%–55% · 欧洲光刻寡头，毛利低于 TSMC 却贵 6.8x" },
            { label: "AMD", x: 24.3, y: 56.0, size: 46, note: "市值 $718B（全权证 $855B / 29x）· FY27E EPS 高弹性但受 3.2 亿权证稀释" },
            { label: "INTC", x: 35.0, y: 43.0, size: 30, note: "市值 ~$326B · 远期 35x–60x+ · Foundry 季亏 $18.5 亿，享美国主权期权" },
          ],
        },
        appendix: {
          title: "展开核对：台海地缘折价定量公式（27%–34%）与三档地缘压力测试",
          intro: "按无地缘风险公允倍数（锚定 ASML/AVGO 20.0x–22.0x）倒推，14.6x 已提前扣除 $5,000–$6,500 亿估值保险费：",
          items: [
            {
              label: "隐含台海风险折价率",
              value: "27.0% – 33.6%（~$500–650B）",
              note: "1 − (14.6x ÷ [20.0x–22.0x]) ≈ 27.0%–33.6%；外资持股同步滑落至 ~68%（2005 年以来 21 年新低）",
            },
            {
              label: "轴一：中国区 5% 出口管制极端清零",
              value: "FY27E EPS 仅损 -$0.85~-$1.00 (~4%)",
              note: "Q3 地理结构：北美 79%、亚太 10%、中国大陆仅 5%、日本 3%、EMEA 3%；北美需求早已完全覆盖对华限售敞口",
            },
            {
              label: "轴二：灰色摩擦 / 25% 芯片关税",
              value: "毛利多降 1–2pct · 估值压至 11–12x",
              note: "关税由北美大客户（NVDA/AAPL）刚性承担；若迫使加速美厂建厂，情绪杀至 $250–$275 反属长线绝佳买点",
            },
            {
              label: "轴三：台海极端物理封锁（尾险）",
              value: "全球科技股蒸发 $15T+ 系统性核弹",
              note: "核心 N2/A16/CoWoS 产能 80%+ 未来 5 年仍留台湾；仅剩海外厂 ~15% + $93.6B 净现金，只能靠组合仓位上限管控",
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
        title: "毛利率博弈瀑布桥：海外稀释与电价如何被对冲、稳锁 64.5% 中枢？",
        stance: "海外厂稀释扩大不是因为良率变差，而是占比升至 15%–20% 后的“权重放大效应”；N2 与地域加价足以稳守 64.5% 高原",
        summary:
          "空头最爱用“海外厂拖累 3–4pct + 台湾电价翻倍拖累 1pct”推演台积电毛利率跌回 55%。这条零差额瀑布桥把 Q3 2026 的 66.4% 实际基座逐项传导至 FY2027E 基准 64.5%：提价与结构升级（+2.6pct）吸收大半逆风，常态中枢仍高出管理层 53% 保守底线逾 11 个百分点。",
        bridge: {
          caption: "台积电毛利率零差额瀑布桥：Q3 2026A（66.4%）→ FY2027E 基准中枢（64.5%，以 0.1pct 整数基点精确轧平）",
          steps: [
            {
              label: "1. Q3 2026 实际毛利率基座",
              value: 664,
              kind: "base",
              display: "66.4%",
              note: "含 N2 初期爬坡仅微降 1.3pct QoQ；N3/N5 满载与高稼动率奠定历史超高起跑线。",
            },
            {
              label: "2. + N2 ($30k) 与 CoWoS-L 提价升级",
              value: 16,
              kind: "add",
              display: "+1.6pct",
              note: "N2（$30,000+/片，较 N3 贵 50%–66%）占比向 20% 迈进，叠加先进节点年度涨价 5%–10% 与 CoWoS-L +10%–20% 提价。",
            },
            {
              label: "3. + N5 折旧出清与海外地域加价",
              value: 10,
              kind: "add",
              display: "+1.0pct",
              note: "N5 超级印钞节点折旧高峰已过；同时启动“地理价值定价”，要求亚利桑那本土制造的客户支付 +15%–30% 地域溢价。",
            },
            {
              label: "4. − 海外三厂 Mix Weighting 稀释",
              value: -35,
              kind: "sub",
              display: "-3.5pct",
              note: "管理层指引稀释由初期 2–3pct 扩至中后期 3–4pct（取中枢 -3.5pct）：本质是海外营收占比由 ~6% 升至 ~15%–20% 放大权重。",
            },
            {
              label: "5. − 台湾电价翻倍与新增折旧拖累",
              value: -10,
              kind: "sub",
              display: "-1.0pct",
              note: "台电多轮工业电价调涨实测拖累 ≥1.0pct，叠加 2027E $80B CapEx 设备陆续转固带来的刚性折旧攀升。",
            },
            {
              label: "= FY2027E 基准常态毛利率",
              value: 645,
              kind: "total",
              display: "64.5%",
              note: "精确轧平：66.4 + 1.6 + 1.0 − 3.5 − 1.0 = 64.5%（比管理层长期保守底线 53% 高出 11.5pct，2028E 仍稳守 63.0%）。",
            },
          ],
        },
        formula: {
          title: "为什么海外厂良率爬升后，合并毛利稀释反而扩大？（Mix Weighting 数学真相）",
          expression: "海外合并毛利稀释 ≈ 海外营收占比 (17%) × (海外厂毛利 45% − 台湾本土 68%) ≈ -3.9pct",
          variables: [
            { symbol: "6% → 17%", meaning: "2026 至 2029 年海外三厂占合并营收权重放大约 3 倍，是稀释从 2–3pct 升至 3–4pct 的核心数学原因" },
            { symbol: "+1% 美元", meaning: "98% 营收以美元计价、多数成本以台币计价：美元每升值 1%，直接推升毛利率约 +0.4pct（12 月汇率 33.03 构成顺风）" },
            { symbol: "+10% 要素", meaning: "上游设备/电价/硅片全线涨价 10% 静态仅抬高总成本 3.3pct，先进制程提价 4%–5% 即可 100% 传导" },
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
        title: "垄断代差硬刚：TSMC N2/A16 + CoWoS-L vs. Intel 18A & 三星 SF2",
        stance: "砸千亿美元仍追不上的本质不是光刻机，而是“纯代工零冲突 + 良率总账 + 台湾 2 小时生态圈”；美韩二供只能限价、难夺旗舰",
        summary:
          "2026 年 Intel 18A 良率爬至 70% 并斩获首张 5 年外部大单、三星 SF2 祭出 $20,000 流血低价拿下 Tesla AI6，市场一度担忧垄断松动。把两边拆到工程经济学与良率总账层面，就能看清台积电的代差护城河与大客户双源压价的真实边界。",
        compare: {
          left: {
            name: "TSMC 双垄断极核（N2 / A16 + CoWoS-L · 72%+ 份额）",
            lines: [
              "纯代工零冲突基因：坚守“永不设计自有芯片”，NVIDIA（~22%）、Apple（~16%–20%）、AMD、Broadcom 敢提前 3 年开放最机密架构做深度 DTCO 协同",
              "稳健经济性优先路线：N2 用成熟 Low-NA EUV + GAA 在 Q3 2026 率先量产破 8% 营收（~$30k/片）；2027 推出 A16（SPR 背面供电，$33k–$35k），严控折旧确保准期交付",
              "CoWoS-L 锁死 90%+ 顶级算力封装：光罩面积由 5.5x 向 14x 演进，月产能冲向 26 底 12–13 万片 / 27 底 17–20 万片，仅把低毛利 oS 段外包给精材/日月光",
              "十万工程师夜鹰军团与台湾物理极核：2026E 人均创收破 $220 万、人均净利超 $110 万；新竹/台南/高雄 2 小时高铁圈 30 分钟现场闭环良率 Bug，印度/东南亚 15 年无望承接",
              "全人类算力旱涝保收庄家：无论 GPU（NVDA/AMD）还是定制 ASIC（AVGO/Google TPU）谁赢份额，全部都在 N2/N3/CoWoS 流片向台积电缴税",
            ],
          },
          right: {
            name: "美韩第二供应源合围（Intel 18A/EMIB-T & Samsung SF2）",
            lines: [
              "Intel Foundry 仍困 IDM 冲突与巨亏：18A 良率爬至 70% 并签下首张 5 年 18A-P 外单，但 Q3 2026 外部代工收入仅占 6.1%（$4.06 亿）、代工部门单季仍亏 $18.5 亿（2028 才望扭亏）",
              "Intel 14A 豪赌 High-NA + EMIB-T 吃溢单：14A 首日押注昂贵 High-NA EUV 推高折旧风险；低成本硅桥 EMIB-T 承接部分 CoWoS 物理溢出订单，但难撼顶级算力主仓",
              "Samsung SF2 靠 $20,000 低价流血抢单：SF2 良率爬至 ~60%、较台积电 N2 便宜约 1/3 并赢得 Tesla AI6，但与自家 Exynos/移动芯片的利益冲突令顶级大厂心存戒备",
              "算透旗舰芯片良率总账：对单价 $40,000+ 的 AI GPU 与数千万颗 iPhone SoC，良率低 15% 造成的 Die 报废与上市延误损失远超 $10,000 晶圆差价，旗舰主力零外流",
              "现实边界定位：美韩二供的真实角色是“云巨头用于制约台积电无限涨价的谈判筹码 + 次旗舰/封装溢单承接者”——唯有 Tier-1 主力旗舰正式转单才触发证伪红线",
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
        title: "全球建厂与资本周期体检：海外三基地账本 × $80B CapEx 反直觉真相",
        stance: "2027E CapEx 虽冲向 $80B，但资本强度严控在 34.8%（远低于 2022 过热峰值 47.8%），毫无“FCF 死亡谷”，反而迎 3 年 $2,080 亿现金井喷",
        summary:
          "把台积电美/日/德三大海外基地的成本溢价与补贴账本、以及 2022–2028E 七年资本开支周期摊在同一张飞书多维体检表里，反直觉真相立现：营收增速快于 CapEx 增速，令资本强度牢守 30%–35% 黄金舒适区，唯一要盯紧的是 2028 年 $50B 刚性折旧下的产能利用率底线。",
        sheet: {
          caption: "台积电海外三大晶圆厂经济性对比 & FY2022–FY2028E 资本强度与自由现金流周期体检",
          kpis: [
            { label: "Q3 账面净现金", value: "$93.6B", note: "NT$2,985.4B · 现汇 $90.4B", tone: "good" },
            { label: "FY2026E CapEx", value: "$62.0B", note: "指引 $60–64B · 强度 35.2%", tone: "good" },
            { label: "FY2027E 资本强度", value: "34.8%", note: "CapEx $80B ÷ 营收 $230B", tone: "good" },
            { label: "26–28E 累计 FCF", value: "$208B+", note: "$48B → $65B → $95B 井喷", tone: "good" },
          ],
          headers: ["体量 / 制程进度", "成本溢价 / 资本强度", "稀释或现金流 ($B)", "战略定位与排雷结论"],
          rows: [
            {
              label: "一、全球三大海外晶圆厂账本",
              rowKind: "section",
              cells: ["节点与 2026 底进度", "单位成本溢价 (vs 台湾)", "毛利稀释机制", "股权、补贴与防御价值"],
            },
            {
              label: "美国亚利桑那 Fab 21",
              badge: "头号稀释源",
              tone: "warn",
              indent: 1,
              cells: [
                { text: "N4 满产 · N3/N2 冲刺", status: "warn" },
                { text: "+30% 至 +50%", tone: "bad", progress: 45, align: "right" },
                { text: "主力稀释源", delta: "地域加价+15~30%", deltaTone: "good" },
                "100% 独资；获 CHIPS 补贴 + 25% ITC，美国本土制造免疫盾牌",
              ],
            },
            {
              label: "日本熊本 JASM",
              badge: "最快爬坡",
              tone: "good",
              indent: 1,
              cells: [
                { text: "12–28nm 顺畅 · 6/7nm 推进", status: "good" },
                { text: "+10% 至 +15%", tone: "good", progress: 15, align: "right" },
                { text: "温和稀释", delta: "良率贴近台湾", deltaTone: "good" },
                "Sony/Denso/Toyota 参股 + 日本高额直接现金补贴，最快盈利",
              ],
            },
            {
              label: "德国德累斯顿 ESMC",
              badge: "27末起量",
              tone: "neutral",
              indent: 1,
              cells: [
                { text: "12–28nm 车规/工业", status: "neutral" },
                { text: "+20% 至 +30%", tone: "warn", progress: 25, align: "right" },
                { text: "27–28 体现", delta: "客户保底吃单", deltaTone: "neutral" },
                "TSMC 70% + Bosch/Infineon/NXP 各 10%，获欧盟 50% 级补贴",
              ],
            },
            {
              label: "二、FY2022–FY2028E 资本开支与 FCF 周期",
              rowKind: "section",
              cells: ["总营收 / CapEx ($B)", "资本强度 (CapEx/营收)", "OCF / FCF ($B)", "分红覆盖与重资产盯防"],
            },
            {
              label: "FY2022（旧周期峰值）",
              badge: "过热锚点",
              tone: "bad",
              indent: 1,
              cells: [
                { text: "$75.9B / $36.3B", align: "right" },
                { text: "47.8%", tone: "bad", progress: 48, align: "right" },
                { text: "$54.0B / $17.7B", align: "right" },
                "重资本过热高点（年度分红 ~$9.5B），曾引爆 2023 去库阵痛",
              ],
            },
            {
              label: "FY2025A（AI 起飞）",
              indent: 1,
              cells: [
                { text: "$122.4B / $41.0B", align: "right" },
                { text: "33.5%", tone: "good", progress: 34, align: "right" },
                { text: "$72.5B / $31.5B", align: "right" },
                "资本强度回落 14pct，年度分红升至 ~$16.5B（~NT$20/股）",
              ],
            },
            {
              label: "FY2026E（含 Q3 实际）",
              badge: "现金井喷",
              tone: "good",
              indent: 1,
              cells: [
                { text: "$176.1B / $62.0B", delta: "+43.9%", deltaTone: "good", align: "right" },
                { text: "35.2%", tone: "good", progress: 35, align: "right" },
                { text: "$110.0B / $48.0B", sparkline: [17.7, 31.5, 48.0, 65.0, 95.0], tone: "good", align: "right" },
                "Q3 单季 FCF 飙至 $14.9B，季息由 NT$7 跃升至 NT$9（年化 NT$36）",
              ],
            },
            {
              label: "FY2027E（基准推演）",
              badge: "无死亡谷",
              tone: "info",
              rowKind: "subtotal",
              cells: [
                { text: "$230.0B / $80.0B", delta: "+30.6%", deltaTone: "good", align: "right" },
                { text: "34.8%", tone: "highlight", progress: 35, align: "right" },
                { text: "$145.0B / $65.0B", tone: "good", align: "right" },
                "市场预测 CapEx $78–90B 仍零 FCF 谷底；分红 ~$29B 仅占 FCF 45%",
              ],
            },
            {
              label: "FY2028E（现金核弹）",
              badge: "折旧盯防",
              tone: "good",
              rowKind: "total",
              cells: [
                { text: "$278.0B / $85.0B", delta: "+20.9%", deltaTone: "good", align: "right" },
                { text: "30.6%", tone: "good", progress: 31, align: "right" },
                { text: "$180.0B / $95.0B", tone: "highlight", align: "right" },
                "分红 ~$36B（NT$48/股）极安全，唯盯紧 $50B 年折旧下 80% 利用率底线",
              ],
            },
          ],
          callout: {
            title: "唯一必须盯紧的重资产隐雷：5 年折旧滞后悬崖",
            body: "Q3 2026 单季折旧与摊销为 NT$220.2B（年化 ~$27.6B）；随着 2026 $62B 与 2027 $80B 新设备陆续转固，2027–2028 年折旧将跃升至 $38B–$50B（年增 $10B+ 刚性固定成本）。只要 AI 维持 20%+ 增长即可轻松吸收；但若 2028 出现云厂去库致产能利用率跌破 80%，刚性折旧将触发剧烈负经营杠杆。",
            tone: "warn",
          },
        },
        appendix: {
          title: "展开核对：Q3 2026 资产负债表现金流零差额 & FY25A–FY28E 基准全模型",
          intro: "资产负债表与现金流量表精确轧平，搭配四年核心利润表基准预测：",
          items: [
            {
              label: "Q3 2026 广义现金与净现金",
              value: "现金 4,016.98B − 债 1,031.58B = 2,985.40B",
              note: "现金及等价物 NT$3,621.89B + 有价证券 394.80B（含调整总计 4,016.98B / $126.0B）；净现金 $93.6B（按 Q3 汇率 31.88）或 $90.4B（现汇 33.033）",
            },
            {
              label: "Q3 2026 自由现金流零差额",
              value: "OCF 919.77B − CapEx 443.21B = 476.56B",
              note: "折合 $14.9B 单季 FCF；当季实际派息 NT$155.59B（$4.9B）仅占单季 FCF 的 32.6%，提息余量充裕",
            },
            {
              label: "FY25A–FY28E 核心营利与净利",
              value: "25A $54.6B → 26E $87.9B → 27E $117.5B → 28E $138.0B",
              note: "营业利润 $62.2B → $103.0B → $130.0B → $152.9B（OPM 50.8% → 58.5% → 56.5% → 55.0%）；核心净利已剔除 Q2 VIS 一次性收益",
            },
            {
              label: "FY25A–FY28E 核心稀释 ADR EPS",
              value: "$10.65 → $16.95 → $22.66 → $26.61",
              note: "按 51.86 亿等值 ADR 零稀释计算；现价 $335.10 对应 26E 19.8x / 27E 14.8x / 28E 12.6x",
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
        title: "硅基央行定价飞轮与 ADR 溢价摩擦：从 25% 泡沫回归 4.43%",
        stance: "纯代工信任汇集全球算力、换取 66% 毛利与两代工艺领跑；而外资 21 年新低（68%）把 ADR 溢价压至 4.43%，消灭了美股跨境泡沫",
        summary:
          "过去两年，TSM ADR 因被动指数虹吸与台湾金管会转换额度摩擦，长期较 2330.TW 溢价 15%–26%+ 并多次逼空套利对冲基金。2026 年外资抛盘与台股内资 ETF 接棒把价差碾回 +4.43%，美股与台股双轨买点首次全面对齐。",
        mermaid: {
          title: "台积电“纯代工定价飞轮”与海外盾牌 / ADR 筹码闭环",
          caption: "纯代工零冲突汇聚全行业 AI 需求，转化为 66% 毛利与领先两代良率，并分流支撑海外防御建厂与低溢价筹码格局",
          code: `flowchart LR
  A["纯代工零冲突\n永不与客户竞争"] --> B["顶流算力汇聚\nNVDA+苹果+AMD"]
  B --> C["N2与CoWoS锁死\n66%毛利印钞机"]
  C --> D["重研发扩产\n领先对手两代"]
  D --> A
  C --> E["海外建厂盾牌\n地域加价对冲"]
  C --> F["ADR溢价4.43%\n外资68%筑底"]

  class A,B core
  class C,D growth
  class E risk
  class F capital`,
          callout: {
            title: "买方实盘择券法则：ADR 溢价 >15% 无脑买台股，当前 4.43% 双轨皆优",
            body: "2024–2025 年 ADR 溢价一度飙至 20%–26%+，盲追美股等于多付四分之一冤枉钱；截至 2026-12-09 溢价已收窄至 +4.43%（折合台股 NT$2,213.87 vs. NT$2,120.00）。拥有台股账户仍优选 2330.TW（便宜 4.24% 且股息率更高），而纯美元账户在 4.43% 低溢价下已可直接配置 NYSE: TSM，换取流动性与期权对冲便利。",
            tone: "tip",
          },
        },
        appendix: {
          title: "展开核对：ADR 转换摩擦真相、魏哲家治理体检、13F 筹码与联营股权去重",
          intro: "穿透跨境价差机制、后张忠谋时代治理结构与 SOTP 严格去重红线：",
          items: [
            {
              label: "ADR 非自由转换与逼空历史",
              value: "1 ADR = 5 普通股（转 ADR 需审批）",
              note: "台股转新发 ADR 受金管会额度管控，而 ADR 拆回台股反会缩减 ADR 流通盘加剧稀缺；2025 年“空 ADR 多台股”对冲基金惨遭逼空离场",
            },
            {
              label: "魏哲家“务实霸权”与接班梯队",
              value: "董事长兼 CEO（S 级适配）",
              note: "结束双首长制后强推价值定价与四方地缘平衡；高管合计持股 ~0.23%（严格一股一权），未来 2–3 年需跟踪 73 岁魏哲家向联席营运长梯队交棒",
            },
            {
              label: "股东底仓与外资 21 年冰点",
              value: "国发基金 6.38% · 外资降至 ~68%",
              note: "贝莱德 ~3.4%–5.1%、Capital Group ~4.8%–5.0%、Vanguard ~4.0%、GIC/NBIM ~2%–3%+ 锁仓；巴菲特 2022 Q4 纯因地缘闪卖正是 30% 折价注脚",
            },
            {
              label: "联营生态股权严格去重红线",
              value: "VIS ~19% · 精材 ~41% · 创意 ~34.8%",
              note: "三家合计对应权益市值占台积电不足 0.5%，且利润与 CoWoS/ASIC 协同已计入合并报表，估值严禁重复加计",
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
        title: "双轨估值标尺、每季 6 大 KPI 仪表盘与 Kill Switch 红线",
        stance: "扣掉 25% 永久地缘折价后，基准看 $425（台股 NT$2,690 / +26.8%）、概率加权期望 $416（+24.1% + 1.7% 股息），赔率与胜率兼得",
        summary:
          "拒绝卖方 25x–30x 的线性拍脑袋（共识目标 $557–$590），也拒绝空头的周期股错杀：锚定 FY2027E 核心盈利与 25% 永久地缘折价，叠加 $90.4B（$17.4/ADR）净现金安全垫与严格联营去重，给出美股 ADR 与台股 2330.TW 同步三情景标尺与退出红线。",
        formula: {
          title: "FY2027E 严格去重双轨估值公式（51.86 亿等值 ADR）",
          expression: "TSM ADR 内在价值 = (FY2027E 核心归母净利 × 地缘风险调整 P/E + 净现金 $90.4B) ÷ 51.86 亿 ADR",
          variables: [
            { symbol: "$117.5B", meaning: "Base 基准核心归母净利（营收 $230B / 毛利 64.5% / 核心 ADR EPS $22.66）" },
            { symbol: "18.0x P/E", meaning: "保留 25% 永久台海折价的基准倍数（显著低于无地缘折价的 ASML 21.4x）" },
            { symbol: "$17.4 / ADR", meaning: "现汇净现金 $90.4B（NT$2,985.4B ÷ 33.033）÷ 51.86 亿 ADR；VIS/精材/创意严禁重复加计" },
            { symbol: "$416.00", meaning: "概率加权期望目标价（25% Bull $525 + 55% Base $425 + 20% Bear $255），空间 +24.1% + 1.7% 股息" },
          ],
          note: "台股 2330.TW 目标价按 4.43% ADR 溢价与 33.033 汇率双轨映射：Bear NT$1,615 / Base NT$2,690 / Bull NT$3,320（期望 NT$2,632）。",
        },
        scenarios: {
          caption: "12–18 个月 TSM ADR 目标价区间标尺（锚定 2026-12-09 收盘 $335.10，同步标注台股 2330.TW 目标价）",
          cards: [
            {
              tag: "乐观情景 Bull (25%)",
              title: "AI 投资延续至 2028，N2 暴量 + CoWoS 再涨价 15%",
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
                { label: "FY27E 核心 ADR EPS", value: "$25.50" },
                { label: "主业 P/E + 净现金", value: "20.0x + $17.4" },
                { label: "台股 2330.TW 目标", value: "NT$3,320" },
                { label: "潜在回报空间", value: "+56.7%" },
              ],
              premise: "N2 产能翻倍且供不应求，CoWoS-L 持续提价，外资自 68% 冰点回补推动主业估值向 20x 修复。",
              verdict: "盈利上修与折价收敛戴维斯双击，逼近华尔街 $557–$590 乐观共识。",
            },
            {
              tag: "基准情景 Base (55%)",
              title: "营收增 +31% 至 $230B，海外稀释下毛利稳守 64.5%",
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
                { label: "FY27E 核心 ADR EPS", value: "$22.66" },
                { label: "主业 P/E + 净现金", value: "18.0x + $17.4" },
                { label: "台股 2330.TW 目标", value: "NT$2,690" },
                { label: "潜在回报空间", value: "+26.8% (+1.7% 息)" },
              ],
              premise: "充分计入海外厂 3–4pct 稀释与 $80B CapEx 折旧，仍维持 25% 永久地缘折价给 18x P/E。",
              verdict: "B+ 类组合第一压舱石：下行有 41% ROE 与现金托底，上行享 3–5 年 2x–3x 稳健复利。",
            },
            {
              tag: "悲观情景 Bear (20%)",
              title: "2027H2 云厂 CapEx 消化 + 折旧攀升 + 台海摩擦升温",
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
                { label: "FY27E 核心 ADR EPS", value: "$19.50" },
                { label: "含净现金目标倍数", value: "13.0x P/E" },
                { label: "台股 2330.TW 目标", value: "NT$1,615" },
                { label: "潜在回撤空间", value: "-23.9%" },
              ],
              premise: "AI 资本开支短期消化叠加海外稀释 4.5pct 令毛利跌破 60%，地缘杂音将估值压至 13x。",
              verdict: "只要未触发实质封锁，$250 附近由 $90B+ 净现金与 NT$36–40 累进股息构筑铁底。",
            },
          ],
          gauges: {
            title: "买方每季财报必盯 6 项核心 KPI 仪表盘",
            items: [
              { index: "01", label: "合并毛利率与海外稀释", signal: "死守 ≥62% 安全线，紧盯海外厂长期稀释是否突破 4pct 警戒线" },
              { index: "02", label: "N2 占晶圆营收比", signal: "追踪 8% → 15% → 25%+ 爬坡斜率，校验 2027H2 A16（SPR）准期量产" },
              { index: "03", label: "CoWoS-L 月产能进度", signal: "瞄准 2026 底 12–13 万片/月与 2027 底 17–20 万片/月及提价兑现" },
              { index: "04", label: "HPC 动能与地区结构", signal: "监控 HPC（68%）环比增速与北美 79% / 中国 5% 抗制裁格局" },
              { index: "05", label: "折旧 vs. 营收剪刀差", signal: "单季折旧占营收比守稳 <18%（Q3 为 14.7%），严防利用率破 80%" },
              { index: "06", label: "ADR 溢价与外资持股", signal: "溢价 <8% 可配美股，>15% 换回 2330.TW；观察外资 68% 筑底拐点" },
            ],
          },
        },
        appendix: {
          title: "展开核对：五大 Kill Switch 红线、伟大公司 6 基因（52.5/60）、催化剂与 10x 雷达",
          intro: "无条件证伪退出纪律、6–12 个月催化日历及台积电上下游高弹性 10x 调研线索：",
          items: [
            {
              label: "伟大公司 6 大基因体检",
              value: "52.5 / 60（顶级伟大公司）",
              note: "成本/能力悬崖 9.5｜生态锁死 9.0｜多幕 S 曲线 9.0｜工程执行 9.0｜经营杠杆 8.5｜5–10 年赔率 7.5（体量 1.74T + 地缘尾险）",
            },
            {
              label: "Kill Switch 1：台海实质封锁",
              value: "军事封锁 / 跨海峡断航",
              note: "阻断台湾本土 85%+ 先进产能属不可分散系统性核弹 → 触发即无条件风控降仓",
            },
            {
              label: "Kill Switch 2：AI 去库 + 折旧反噬",
              value: "HPC 连 2 季环比负增 + GM <58%",
              note: "2027–2028 若云厂砍单叠加 $50B 年折旧击穿 58% 毛利红线，立即重估周期下限",
            },
            {
              label: "Kill Switch 3：海外稀释失控",
              value: "海外长期稀释指引 >5.0pct",
              note: "亚利桑那多期成本失控且无法通过地域加价对冲，打破 62%–65% 常态假设",
            },
            {
              label: "Kill Switch 4 & 5：夺单 & 降价",
              value: "Tier-1 旗舰转单 / 利用率 <80%",
              note: "苹果/NVIDIA/AMD 主力旗舰（>20% 份额）正式转单 Intel 14A 或三星 SF2，或年度晶圆谈判出现净降价",
            },
            {
              label: "未来 6–12 个月核心催化剂",
              value: "2026.12 – 2027 H2",
              note: "12/10 已兑现 11 月营收 NT$561.91B（+63.5% YoY，10+11 月达 Q4 中枢 67.8% 锁死超上限）→ 2027.01 业绩会官宣 27 年 CapEx（$75–85B）与增速指引 → Q1–Q2 N2 翻倍交付 A20/MI455X → H2 A16 量产",
            },
            {
              label: "产业链 10x 候选雷达",
              value: "CPO 硅光 · CoPoS 玻璃基板 · AI 测试",
              note: "① COUPE 硅光共封装微环/激光器（Coherent/Lumentum/台链）；② CoPoS 面板级与玻璃基板/TGV 设备；③ AI 先进测试与探针卡（Advantest/旺矽 MPI）",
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
