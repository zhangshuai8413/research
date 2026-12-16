import type { Book } from "../types";

export const cnoocBook: Book = {
  id: "cnooc",
  shelf: "company",
  updated: "2026-12-09",
  frame: {
    zh: {
      title: "读中国海油（00883.HK / 600938.SH）先抓这三问",
      points: [
        "2026 Q3 实现油价高达 $88.03/桶，为何归母净利反环比骤降 -28.65% 至 ¥333 亿、桶油成本升至 $30.57？是基本面失速，还是 ¥72 亿海外减值 + 人民币升值 + 40% 暴利税共振？",
        "卖方按战时高油价算 ¥1,614 亿净利，又把 ¥2,696 亿表观净现金全塞进 SOTP——把 2027 油价压回 $75 常态、再全额扣掉 ¥1,209.75 亿海上弃置义务（ARO）后，中海油到底值多少钱？",
        "同股同权下 A 股（¥30.24）比 H 股（HK$21.30 / ¥18.23）贵出 +65.84%：为什么“买 H 弃 A”叠加 6.85% 税前（港股通 5.48% 税后）常态股息率是极佳的 B 类压舱石？",
      ],
    },
    en: {
      title: "Read CNOOC (00883.HK / 600938.SH) through three questions",
      points: [
        "Realized oil hit $88.03/bbl in Q3 2026, yet net profit dropped -28.65% QoQ to ¥33.3B and all-in cost rose to $30.57—operational decay, or a one-off ¥7.2B write-down + stronger RMB + 40% windfall tax?",
        "What is CNOOC truly worth after stripping wartime oil froth down to a $75/bbl 2027 norm AND deducting the full ¥120.98B offshore decommissioning liability (ARO) from headline net cash?",
        "With A-shares (¥30.24) trading at a +65.84% premium to identical H-shares (HK$21.30 / ¥18.23), why is 'Buy H / Avoid A' at 6.57x normal P/E and 6.85% pre-tax yield an asymmetric compounder ballast?",
      ],
    },
  },
  zh: {
    title: "中国海油：6.6 倍常态市盈率下的深海印钞机",
    stance: "穿透 Q3 ¥72 亿减值与战时高油价迷雾：扣全额 ARO 后买 H 弃 A，收割 6.9% 常态现金股息与 +34% 修复空间",
    blurb:
      "基于 2025 年报与 2026 三季报：双口径桑基图拆穿 78% 贸易占比幻觉，双轴还原 Q3 减值下 ¥300 亿硬核 FCF，八强散点暴露 19% ROE 仅 5.6x 错配，热力矩阵量化暴利税非对称缓冲，瀑布桥扣除 ¥1,210 亿 ARO 还原真现金，并给出买 H 弃 A 实操标尺。",
  },
  en: {
    title: "CNOOC: Deepwater Cash Machine at 6.6x Normal P/E",
    stance: "Past Q3's ¥7.2B write-down and wartime oil froth: deduct full ARO, Buy H / Avoid A for a 6.9% normal yield and +34% upside",
    blurb:
      "Built from FY25 annual and Q3 2026 reports: zero-diff Sankey debunking the 78% trading-mix illusion, Q1–Q3 profit vs FCF combo, 8-giant ROE/P/E scatter, windfall-tax heat matrix, Post-ARO cash bridge, deepwater flywheel Mermaid, A/H arbitrage compare, and $75-norm SOTP scenarios.",
  },
  chapters: [
    // 1. Core Verdict (thesis)
    {
      id: "verdict",
      released: true,
      layout: "thesis",
      source: "中国海油 2026 三季报、2025 年报、港交所月报表（475.30 亿股）；收盘价与布伦特（$89.89）截至 2026-12-07",
      zh: {
        title: "一页定调：买 H 弃 A，穿透 Q3 减值与“后战时油价”的 6.6 倍印钞机",
        stance: "不是靠中东战时高油价透支的强周期陷阱，而是即便把油价压回 $75 常态、扣光 ¥1,210 亿弃置费后仍值 HK$28.55 的 B 类压舱石",
        summary:
          "把中海油想成一座“只管抽油、不背加油站亏损包袱”的海上低成本自来水厂：截至 2026-12-07，H 股收盘 HK$21.30（折合 ¥18.23，总市值 ¥8,667.1 亿 / $1,292.2 亿），按保守 2027E $75/桶常态净利 ¥1,320 亿算仅 6.57x P/E、1.02x P/B，45% 派息底线对应 6.85% 税前股息率。",
        points: [
          {
            judge: "逆向分歧一：Q3 净利“掉队”绝非经营失速，是三重非核心/结构因素共振",
            contrast: {
              left: "¥72.43 亿",
              leftLabel: "9M 海外资产减值（长投余额降 ¥72.54 亿）",
              right: "¥300.48 亿",
              rightLabel: "Q3 单季硬核自由现金流（照样狂印钱）",
            },
            anchor:
              "Q3 单季净利环比降 28.65% 至 ¥333 亿，实因① 单季计提 ¥71.78 亿受制裁海外合营资产减值（1:1 对应长投下降）；② 人民币升值至 6.70 机械推高美元折算成本；③ 国内油价超 $85 触发 40% 边际暴利税。剥离减值后单季盈利中枢仍超 ¥400 亿。",
            so: "9M 累计 OCF 高达 ¥1,995.86 亿、FCF 达 ¥1,096.86 亿（已超 2025 全年），经营底盘纹丝不动。",
          },
          {
            judge: "逆向分歧二：拒绝战时高油价外推，且强制全额扣减 ¥1,209.75 亿弃置费",
            contrast: {
              left: "$75 / 桶常态",
              leftLabel: "比卖方共识（$85–90 / ¥1,614 亿）更保守",
              right: "HK$28.55 (+34%)",
              rightLabel: "扣光 ARO 后的 H 股去重 SOTP 公允价值",
            },
            anchor:
              "卖方既拿中东战时高油价线性外推 2027 净利，又把 ¥2,696 亿表观净现金直接塞进 SOTP；我们把 2027 油价压回 $75/桶（净利 ¥1,320 亿），并全额扣除 ¥1,209.75 亿海上平台法定拆除义务（ARO），H 股仍具 +34.0% 修复空间 + 6.85% 现金分红。",
            so: "即便油价暴跌 33% 至 $60/桶（Bear），40% 暴利税归零构成缓冲，H 股下行空间仅 -9.8%（叠加分红几近保本）。",
          },
          {
            judge: "实操铁律：同股同权 A 股溢价 +65.84%，坚决“买 H 弃 A”",
            contrast: {
              left: "HK$21.30 (¥18.23)",
              leftLabel: "H 股 00883.HK（常态 P/E 6.57x）",
              right: "¥30.24 (+65.8%)",
              rightLabel: "A 股 600938.SH（相对公允值高估 -19.2%）",
            },
            anchor:
              "美国 NS-CMIC 禁令把欧美基金挡在门外，叠加 A 股仅 29.90 亿股（占总股本 6.29%）的迷你流通盘溢价，造就了近 40% 的港股折价；南向港股通已锁定 H 股自由流通盘 60%+。",
            so: "买同一家公司、分同一笔红利，买 H 股等于直接打六折（港股通扣 20% 税后常态股息率仍达 5.48%，2026E 税后 6.48%）。",
          },
        ],
        footnotes: [
          { id: "1", text: "汇率基准（2026-12-07）：1 港元 = ¥0.8561，USD/CNY = 6.7073；A+H 加权真实总市值 ¥9,026.0 亿（$1,345.7 亿）。" },
          { id: "2", text: "组合定性：B 类（全球低成本稀缺资源复利现金牛 + 滞胀/地缘风险对冲压舱石）。" },
        ],
      },
      en: {
        title: "One-Page Verdict: Buy H / Avoid A at 6.6x Post-War Normal P/E",
        stance: "Not a peak-oil trap—even normalizing Brent to $75/bbl and deducting ¥121B ARO leaves H-shares worth HK$28.55 (+34%) with a 6.9% yield",
        summary:
          "Picture CNOOC as a pure offshore low-cost oil pump free of downstream refinery losses: at HK$21.30 (¥18.23; Dec 7 close; ¥866.7B / $129.2B H-share cap), our conservative $75/bbl 2027E net profit (¥132.0B) prices H-shares at just 6.57x P/E, 1.02x P/B, and a 6.85% pre-tax dividend yield.",
        points: [
          {
            judge: "Variant #1: Q3's -28.7% profit dip wasn't operational decay—it was 3 structural hits",
            contrast: {
              left: "¥7.24B",
              leftLabel: "9M overseas write-down (LT Inv fell ¥7.25B)",
              right: "¥30.05B",
              rightLabel: "Q3 free cash flow (still printing cash)",
            },
            anchor:
              "Despite $88.03/bbl realized oil, Q3 net profit fell to ¥33.3B due to: (1) a ¥7.18B one-off write-down on sanctioned overseas JVs (1:1 match with equity-investment drop); (2) RMB strength to 6.70 mechanically inflating USD unit costs; and (3) China's 40% marginal windfall tax above $85/bbl.",
            so: "Ex-impairment quarterly earnings remained >¥40B, and 9M FCF hit ¥109.69B—already surpassing full-year 2025.",
          },
          {
            judge: "Variant #2: Strip wartime oil froth to $75 AND deduct ¥120.98B offshore ARO",
            contrast: {
              left: "$75/bbl Norm",
              leftLabel: "Well below consensus ($85–90 / ¥161.4B NI)",
              right: "HK$28.55 (+34%)",
              rightLabel: "Post-ARO deduplicated H-share SOTP",
            },
            anchor:
              "Sell-side models extrapolate wartime oil prices while adding ¥269.6B headline net cash into SOTP. Even after cutting 2027 Brent to $75 (¥132.0B NI) and fully deducting ¥120.98B statutory decommissioning obligations (ARO), H-shares offer +34% upside plus 6.85% cash yield.",
            so: "Even if Brent crashes -33% to $60 (Bear), windfall taxes drop to zero, limiting H-share downside to -9.8% (~flat incl. dividends).",
          },
          {
            judge: "Execution rule: A-shares trade +65.84% above identical H-shares—Buy H, Avoid A",
            contrast: {
              left: "HK$21.30 (¥18.23)",
              leftLabel: "H-share 00883.HK (6.57x normal P/E)",
              right: "¥30.24 (+65.8%)",
              rightLabel: "A-share 600938.SH (-19.2% overvalued)",
            },
            anchor:
              "US NS-CMIC sanctions bar Western funds from H-shares while A-shares have a tiny 2.99B-share float (6.29% of total equity), creating a 40% H-share discount. Southbound Stock Connect now owns 60%+ of H-share free float.",
            so: "Buying H-shares buys the exact same dividend stream at 60 cents on the dollar (5.48% net yield post-20% Connect tax in 27E; 6.48% in 26E).",
          },
        ],
        footnotes: [
          { id: "1", text: "FX (Dec 7, 2026): HK$1 = ¥0.8561, USD/CNY = 6.7073; blended A+H market cap ¥902.6B ($134.6B) on 47.53B shares." },
          { id: "2", text: "Portfolio role: Class-B low-cost resource compounder and stagflation / geopolitical ballast." },
        ],
      },
    },

    // 2. Zero-Diff 2025 Business-Nature Segment Flow (sankey)
    {
      id: "segments",
      released: true,
      layout: "sankey",
      source: "中国海油《2025 年年度报告》分部信息与合并利润表（业务性质与对外交易双口径均 0.00 差额轧平）",
      zh: {
        title: "拆穿“贸易占 78%”幻觉：2025 ¥3,982.20 亿业务性质全景还原",
        stance: "对外口径贸易占 78.2% 只是集团内部划转 ¥2,580.14 亿的记账幻觉——还原后纯 E&P 主业占 86.4%、利润总额率高达 42.6%",
        summary:
          "读中海油年报最容易踩的坑，是看到附注“贸易对外收入 ¥3,115.8 亿”误以为它是低毛利贸易商。真相是自产原油先内部划给贸易子公司统一外销；按业务性质还原并精准抵消后，¥3,982.20 亿营收逐项严丝合缝流向 ¥1,696.39 亿利润总额与 ¥1,221.48 亿合并净利。",
        sankey: {
          caption: "2025 全年中国海油业务性质口径营收 → 利润总额 → 税负与净利润全景流向（单位：人民币亿元）",
          nodes: [
            { id: "og", label: "油气销售（E&P 主业）", value: 3358.82, display: "¥3,358.82 亿", sublabel: "84.35% · 净产 7.77 亿桶 · 均价 $66.47", column: 0, tone: "profit" },
            { id: "epoth", label: "E&P 其他业务", value: 83.15, display: "¥83.15 亿", sublabel: "2.09% · 平台共享与管输", column: 0, tone: "core" },
            { id: "trade", label: "纯第三方/外方贸易", value: 538.38, display: "¥538.38 亿", sublabel: "13.52% · 低毛利走量协同", column: 0, tone: "neutral" },
            { id: "corp", label: "公司业务抵消净额", value: 1.85, display: "¥1.85 亿", sublabel: "总部 ¥16.12 亿 − 分部抵消 ¥14.27 亿", column: 0, tone: "neutral" },
            { id: "rev", label: "合并营业总收入", value: 3982.2, display: "¥3,982.20 亿", sublabel: "同比 -5.3% · 产量 +7% 对冲油价 -15%", column: 1, tone: "core" },
            { id: "cost", label: "经营成本费用合计", value: 2285.81, display: "¥2,285.81 亿", sublabel: "57.40%（折旧 798 / 采购 476 / 作业 403）", column: 2, tone: "cost" },
            { id: "ebt", label: "合并利润总额", value: 1696.39, display: "¥1,696.39 亿", sublabel: "利润总额率高达 42.60%", column: 2, tone: "profit" },
            { id: "tax", label: "所得税费用", value: 474.91, display: "¥474.91 亿", sublabel: "有效税率 28.00%", column: 3, tone: "cost" },
            { id: "ni", label: "合并净利润", value: 1221.48, display: "¥1,221.48 亿", sublabel: "归母 ¥1,220.82 亿（少数股东仅 0.05%）", column: 3, tone: "profit" },
          ],
          links: [
            { from: "og", to: "rev", value: 3358.82, tone: "profit" },
            { from: "epoth", to: "rev", value: 83.15, tone: "core" },
            { from: "trade", to: "rev", value: 538.38, tone: "neutral" },
            { from: "corp", to: "rev", value: 1.85, tone: "neutral" },
            { from: "rev", to: "cost", value: 2285.81, tone: "cost" },
            { from: "rev", to: "ebt", value: 1696.39, tone: "profit" },
            { from: "ebt", to: "tax", value: 474.91, tone: "cost" },
            { from: "ebt", to: "ni", value: 1221.48, tone: "profit" },
          ],
          callout: {
            title: "零少数股东分流 + 极高利润纯度",
            body: "2025 年少数股东损益仅 ¥0.66 亿（占合并净利 0.05%），2026 9M 也仅 ¥0.90 亿（0.08%）——与众多央企和合资重资产公司不同，中海油赚的每一分钱几乎 100% 归属于上市公司股东。",
            tone: "tip",
          },
        },
        appendix: {
          title: "展开核对：双口径分部对照表 & 2026 9M 利润表逐项核对（亿元）",
          intro: "对外交易口径与业务性质口径、以及 2026 9M 合并利润表逐项严丝合缝核对：",
          items: [
            { label: "2025 对外交易口径", value: "E&P 861.83 + 贸易 3,115.78 + 总部 4.59", note: "合计 ¥3,982.20 亿（贸易占比 78.24% 实为承接了 E&P 内部划转的 ¥2,580.14 亿自产原油）" },
            { label: "2025 业务性质口径", value: "E&P 3,441.97 + 贸易 538.38 + 总部 16.12 − 抵消 14.27", note: "合计 ¥3,982.20 亿（E&P 主业真实占比 86.43%，差额 0.00）" },
            { label: "2026 9M 全口径利润表", value: "营收 3,555.74 → 归母净利 1,191.18", note: "3,555.74 − 总成本 1,905.01 − 减值 72.43 + 其他净项 22.04 = 利润总额 1,600.34；减税 408.26 (25.5%) − 少数 0.90 = 1,191.18" },
            { label: "扣非盈利含金量（26 9M）", value: "扣非归母 ¥1,189.25 亿 (+17.8%)", note: "非经常性损益仅 ¥1.93 亿（占净利 0.16%），几乎无金融炒作噪音" },
          ],
        },
      
        deepDives: [
          {
            "tag": "拆穿幻觉",
            "prompt": "年报里写“贸易收入占 78%”，中海油难道是个低毛利二道贩子？",
            "summary": "核心结论：纯属集团内部倒手记账的视觉错觉！中海油先把自家挖出来的原油划给贸易子公司统一卖，还原后纯采油主业占 86.4%，利润总额率高达 42.6%。",
            "points": [
              {
                "label": "幻觉来源：¥2,580 亿自产油借道贸易公司外销",
                "value": "真实纯油气销售 ¥3,358.82 亿（占 84.35%）",
                "text": "把内部划转抵消还原后，真正的第三方低毛利贸易只占 13.52%（¥538.38 亿），中海油骨子里仍是全球桶油成本最低的海上油气印钞机。"
              },
              {
                "label": "以量补价：油价跌 15%，利润照样过千亿",
                "value": "全年净产 7.77 亿桶（+7%）· 净利 ¥1,221 亿",
                "text": "靠产量稳增 7% 对冲油价波动，综合利润总额率稳在 42.6%，远不是普通贸易商能比的。"
              }
            ]
          }
        ],
      },
      en: {
        title: "Debunking the 78% Trading Illusion: Zero-Diff ¥398.2B Flow",
        stance: "External trading looks like 78.2% of sales only because ¥258.0B of equity crude routes internally—true E&P is 86.4% with a 42.6% EBT margin",
        summary:
          "First-time readers often mistake CNOOC for a low-margin oil trader after seeing ¥311.6B of external trading revenue. In reality, E&P transfers equity crude internally to its trading arm; restoring business-nature accounts reconciles ¥398.22B sales to ¥122.15B net profit with zero residual.",
        sankey: {
          caption: "FY2025 CNOOC Business-Nature Revenue → Pretax Profit → Tax & Net Profit Zero-Diff Flow (RMB 100M)",
          nodes: [
            { id: "og", label: "Oil & Gas Sales (E&P)", value: 3358.82, display: "¥335.88B", sublabel: "84.35% · 777M BOE · $66.47/bbl", column: 0, tone: "profit" },
            { id: "epoth", label: "E&P Other Revenue", value: 83.15, display: "¥8.32B", sublabel: "2.09% · Platform & pipeline", column: 0, tone: "core" },
            { id: "trade", label: "Pure 3P/Partner Trading", value: 538.38, display: "¥53.84B", sublabel: "13.52% · Thin-margin marketing", column: 0, tone: "neutral" },
            { id: "corp", label: "Corp. Net of Elim.", value: 1.85, display: "¥0.19B", sublabel: "Corp ¥1.61B − Elim ¥1.43B", column: 0, tone: "neutral" },
            { id: "rev", label: "Total Revenue", value: 3982.2, display: "¥398.22B", sublabel: "-5.3% YoY · +7% vol offset -15% oil", column: 1, tone: "core" },
            { id: "cost", label: "Operating Costs & Exp.", value: 2285.81, display: "¥228.58B", sublabel: "57.40% (DD&A ¥79.8B / Opex ¥40.3B)", column: 2, tone: "cost" },
            { id: "ebt", label: "Pretax Profit", value: 1696.39, display: "¥169.64B", sublabel: "42.60% Pretax Margin", column: 2, tone: "profit" },
            { id: "tax", label: "Income Tax", value: 474.91, display: "¥47.49B", sublabel: "28.00% Effective Rate", column: 3, tone: "cost" },
            { id: "ni", label: "Net Profit", value: 1221.48, display: "¥122.15B", sublabel: "Attributable ¥122.08B (NCI 0.05%)", column: 3, tone: "profit" },
          ],
          links: [
            { from: "og", to: "rev", value: 3358.82, tone: "profit" },
            { from: "epoth", to: "rev", value: 83.15, tone: "core" },
            { from: "trade", to: "rev", value: 538.38, tone: "neutral" },
            { from: "corp", to: "rev", value: 1.85, tone: "neutral" },
            { from: "rev", to: "cost", value: 2285.81, tone: "cost" },
            { from: "rev", to: "ebt", value: 1696.39, tone: "profit" },
            { from: "ebt", to: "tax", value: 474.91, tone: "cost" },
            { from: "ebt", to: "ni", value: 1221.48, tone: "profit" },
          ],
          callout: {
            title: "Near-Zero Minority Leakage & Pure Shareholder Flow-Through",
            body: "Minority interest took just ¥0.066B (0.05% of net profit) in FY25 and ¥0.090B (0.08%) in 9M 2026—almost 100% of offshore profits accrue directly to listed shareholders.",
            tone: "tip",
          },
        },
        appendix: {
          title: "Reconciliation: Dual Segment Views & 9M 2026 Zero-Diff P&L",
          intro: "Both statutory external view and business-nature view tie exactly to ¥398.22B (0.00 diff):",
          items: [
            { label: "FY25 External-Sale View", value: "E&P ¥86.18B + Trade ¥311.58B + Corp ¥0.46B", note: "Total ¥398.22B; trading looks 78.24% only because ¥258.01B of equity crude transfers internally" },
            { label: "FY25 Business-Nature View", value: "E&P ¥344.20B + Trade ¥53.84B + Corp ¥1.61B − Elim ¥1.43B", note: "Total ¥398.22B; true E&P share is 86.43% (0.00 diff)" },
            { label: "9M 2026 Zero-Diff P&L", value: "Rev ¥355.57B → Attributable NI ¥119.12B", note: "¥355.57B − Costs ¥190.50B − Impair ¥7.24B + Other ¥2.20B = EBT ¥160.03B; less Tax ¥40.83B (25.5%) − NCI ¥0.09B = ¥119.12B" },
            { label: "9M Recurring Core Quality", value: "Recurring NI ¥118.93B (+17.8%)", note: "Non-recurring items just ¥0.19B (0.16% of profit)" },
          ],
        },
      },
    },

    // 3. Quarterly Profit vs FCF Combo (chart: combo)
    {
      id: "quarterly-combo",
      released: true,
      layout: "chart",
      chart: "combo",
      source: "中国海油 2026 Q1 / H1 / Q3 季报及主要经营指标公告（三季加总营收与净利差额 0.00）",
      zh: {
        title: "Q3 掉队真相：含 72 亿减值下，单季仍狂印 ¥300.5 亿自由现金流",
        stance: "表观净利因非现金海外减值环比回落至 ¥333 亿，但 Q3 单季 OCF ¥579.6 亿、FCF ¥300.5 亿直接证伪基本面恶化",
        summary:
          "2026 年前三季度受中东地缘冲突驱动，实现油价走出 $75.9 → ~$95.0 → $88.0 的脉冲曲线；Q3 单季虽一次性计提 ¥71.78 亿海外非现金减值把账面利润压回 ¥333 亿，但自由现金流依然高达 ¥300.48 亿，9M 累计净现比达 1.68x。",
        comboChart: {
          caption: "2026 Q1–Q3 中国海油单季归母净利润（柱状，亿元）vs. 单季自由现金流 FCF（折线，亿元）",
          categories: ["2026 Q1 ($75.9)", "2026 Q2 (~$95.0)", "2026 Q3 ($88.0含减值)"],
          barName: "单季归母净利润",
          barValues: [391.44, 466.74, 333.0],
          barSuffix: " 亿元",
          lineName: "单季自由现金流 FCF",
          lineValues: [221.29, 575.09, 300.48],
          lineSuffix: " 亿元",
        },
        appendix: {
          title: "展开核对：2026 Q1–Q3 产量、桶油成本拆解与资本开支纪律",
          intro: "前三季度单季营收（1,160.79 + 1,265.81 + 1,129.14 = 3,555.74）与净利（391.44 + 466.74 + 333.00 = 1,191.18）逐项核对：",
          items: [
            { label: "9M 净产量（历史新高）", value: "593.7 百万桶 (+2.7%)", note: "H1 398.7 + Q3 194.9（含 0.1 尾差）；海外 185.1 百万桶（占 31.2%，同比 +4.3%）" },
            { label: "9M OCF / CapEx / FCF", value: "1,995.9 / 899.0 / +1,096.9 亿", note: "OCF +16.2% 同比，净现比 1.68x；CapEx 完成全年预算 ¥1,120–1,220 亿的 ~77%" },
            { label: "桶油主要成本攀升真相", value: "$27.90 (25) → $30.57 (26 9M)", note: "超 80% 涨幅源自① 高油价触发 35%–40% 暴利税（+$1.5–2.2/桶）与② 人民币升值 6.6% 机械折算（+$0.35/桶），本币作业费稳如磐石" },
            { label: "国内 vs 海外桶油作业费", value: "$6.75 / $9.18（综合 $7.46）", note: "渤海浅水集群+无人平台+岸电入海将成熟油田自然递减率压至 9.5%，位居全球海洋油气成本最左侧" },
          ],
        },
      },
      en: {
        title: "Truth Behind Q3's Dip: ¥30.05B FCF Despite a ¥7.2B Write-Down",
        stance: "Headline profit dipped to ¥33.3B on a non-cash overseas impairment, yet ¥57.96B OCF and ¥30.05B FCF refute any operational crack",
        summary:
          "Middle East conflict drove realized oil along a $75.9 → ~$95.0 → $88.0 arc across Q1–Q3 2026. Although Q3's ¥7.18B non-cash write-down pulled reported net profit down to ¥33.30B, free cash flow stayed massive at ¥30.05B with 9M OCF/NI at 1.68x.",
        comboChart: {
          caption: "Q1–Q3 2026 CNOOC Quarterly Net Profit (Bars, ¥100M) vs. Quarterly Free Cash Flow (Line, ¥100M)",
          categories: ["2026 Q1 ($75.9)", "2026 Q2 (~$95.0)", "2026 Q3 ($88.0 w/ Imp.)"],
          barName: "Quarterly Net Profit",
          barValues: [391.44, 466.74, 333.0],
          barSuffix: " (¥100M)",
          lineName: "Quarterly FCF",
          lineValues: [221.29, 575.09, 300.48],
          lineSuffix: " (¥100M)",
        },
        appendix: {
          title: "Quarterly Production, All-In Cost Deconstruction & CapEx Discipline",
          intro: "Quarterly sales (¥116.08B + ¥126.58B + ¥112.91B = ¥355.57B) and profit (¥39.14B + ¥46.67B + ¥33.30B = ¥119.12B) sum with 0.00 diff:",
          items: [
            { label: "9M Record Net Output", value: "593.7M BOE (+2.7%)", note: "H1 398.7 + Q3 194.9 (0.1 rounding); overseas 185.1M BOE (31.2% mix, +4.3% YoY)" },
            { label: "9M OCF / CapEx / FCF", value: "¥199.6B / ¥89.9B / +¥109.7B", note: "OCF +16.2% YoY (1.68x NI); CapEx at ~77% of disciplined ¥112B–122B full-year budget" },
            { label: "Why All-In Cost Rose", value: "$27.90 (25) → $30.57 (26 9M)", note: ">80% of the rise stems from (1) 35%–40% windfall tax above $85 (+$1.5–$2.2/bbl) and (2) +6.6% stronger RMB (+$0.35/bbl)" },
            { label: "Domestic vs Overseas Opex", value: "$6.75 / $9.18 ($7.46 Avg)", note: "Bohai unmanned platforms & shore power hold mature decline rates to 9.5%—top-quartile offshore cost curve" },
          ],
        },
      },
    },

    // 4. Global Oil 8-Giant Scatter (chart: scatter)
    {
      id: "peer-scatter",
      released: true,
      layout: "chart",
      chart: "scatter",
      source: "ExxonMobil / Chevron / PetroChina / Sinopec / Petrobras / Equinor 2026 Q3 财报及 12 月初市场估值",
      zh: {
        title: "全球油气八强错配图：追平埃克森美孚 19% ROE，却只要 1/3 估值",
        stance: "同样握着圭亚那深水金矿，中海油 H 股（5.56x P/E / 19% ROE）直插“高质低价”甜点区，而 A 股溢价至 9.21x",
        summary:
          "把全球八大油气标的按“2026E P/E（横轴）× ROE（纵轴）”摊开，估值荒诞一目了然：中海油以不足中石油 1/15 的员工人数（2.3 万人，人均净利 ¥530–680 万）跑出直追埃克森美孚的 18.5% ROE，港股估值却只有美孚/雪佛龙的 35%。",
        scatterChart: {
          caption: "2026 年 12 月全球顶级油气巨头：2026E / TTM P/E（横轴 x）vs. 年化 ROE（纵轴 %）",
          xLabel: "2026E / TTM 市盈率 (P/E)",
          xSuffix: "x",
          yLabel: "净资产收益率 (ROE)",
          ySuffix: "%",
          xMid: 10,
          yMid: 15,
          quadrants: ["高质高价（欧美巨头溢价区）", "高质低价（核心击球甜点区）", "低质低价（周期价值警示区）", "低质高价（估值透支区）"],
          points: [
            { label: "中国海油 H (00883)", x: 5.56, y: 18.5, size: 55, highlight: true, note: "市值 $1,290 亿 · P/B 1.02x · 26E 税前息 8.1% · 绝对性价比之王" },
            { label: "中国海油 A (600938)", x: 9.21, y: 18.5, size: 65, note: "A 股口径 $2,140 亿 · P/B 1.70x · 较 H 股溢价 +65.8%" },
            { label: "巴西石油 (PBR)", x: 4.3, y: 25, size: 34, note: "市值 ~$625 亿 · 盐下作业费最低但受政治干预与股息下调至 4.6%" },
            { label: "挪威国油 (EQNR)", x: 10.0, y: 20, size: 42, note: "市值 ~$955 亿 · 挪威大陆架 78% 高石油税负与欧洲碳税" },
            { label: "中国石油 H (0857)", x: 9.5, y: 11, size: 70, note: "市值 ~$2,800 亿 · 37 万员工，炼化与陆上老油田拉低 ROE" },
            { label: "中国石化 H (0386)", x: 10.8, y: 6.5, size: 42, note: "市值 ~$975 亿 · 强周期炼化化工内卷拖累盈利质量" },
            { label: "埃克森美孚 (XOM)", x: 16.0, y: 19, size: 100, note: "市值 ~$6,600 亿 · 全球一体化霸主，但贵近 3 倍、股息仅 2.5%" },
            { label: "雪佛龙 (CVX)", x: 15.8, y: 15, size: 80, note: "市值 ~$4,200 亿 · 斥资 $530 亿买赫斯，仅拿圭亚那 30% 权益" },
          ],
        },
        appendix: {
          title: "展开核对：用雪佛龙 $530 亿并购赫斯反推中海油圭亚那含金量",
          intro: "为什么中海油是亚洲油气股中最锋利的纯上游资产？",
          items: [
            { label: "圭亚那矿脉隐含重估", value: "25% 权益值 ~$330 亿–$375 亿", note: "雪佛龙 $530 亿买赫斯主为拿 Stabroek 30%（隐含 $400–450 亿），同比例折算中海油 25% 权益即值 $330–375 亿（占 H 股市值近 30%！）" },
            { label: "精锐人效杠杆碾压三桶油", value: "2.3 万员工 / 人均净利 ¥530–680 万", note: "不足中石油（37 万人）1/15 人力创造其 76% 归母净利、中石化 3 倍净利，无下游炼化亏损黑洞" },
            { label: "税后留存现金率优势", value: "25%–28% 有效税率 vs 挪威 78%", note: "桶油作业费 $7.46 远低于欧美巨头 $10–$13，且无巴西石油频繁换帅砍分红的政治摇摆" },
          ],
        },
      },
      en: {
        title: "Global Oil 8-Giant Scatter: Exxon-Grade 19% ROE at 1/3 the Multiple",
        stance: "Owning 25% of the exact same Guyana oilfield, CNOOC H (5.56x P/E, 18.5% ROE) sits deep in the sweet spot while A-shares trade at 9.21x",
        summary:
          "Mapping 2026E P/E (x-axis) vs. ROE (y-axis) across eight global energy majors reveals a glaring mispricing: with just 23,000 staff (1/15th of PetroChina), CNOOC delivers Exxon-like ~19% ROE yet trades at 35% of Exxon and Chevron's multiple in Hong Kong.",
        scatterChart: {
          caption: "Dec 2026 Global Oil Majors: 2026E / TTM P/E (x) vs. Annualized ROE (%)",
          xLabel: "2026E / TTM P/E",
          xSuffix: "x",
          yLabel: "Return on Equity (ROE)",
          ySuffix: "%",
          xMid: 10,
          yMid: 15,
          quadrants: ["High Quality / High Price (US Majors)", "High Quality / Deep Value (Sweet Spot)", "Cyclical Value Trap", "Low Quality / Expensive"],
          points: [
            { label: "CNOOC H (00883)", x: 5.56, y: 18.5, size: 55, highlight: true, note: "$129B cap · 1.02x P/B · 8.1% 26E pre-tax yield · Top risk-reward" },
            { label: "CNOOC A (600938)", x: 9.21, y: 18.5, size: 65, note: "$214B A-cap · 1.70x P/B · +65.8% premium over H-shares" },
            { label: "Petrobras (PBR)", x: 4.3, y: 25, size: 34, note: "~$62.5B cap · Lowest pre-salt opex, but political meddling cut yield to 4.6%" },
            { label: "Equinor (EQNR)", x: 10.0, y: 20, size: 42, note: "~$95.5B cap · 78% Norwegian petroleum tax & EU carbon drag" },
            { label: "PetroChina H (0857)", x: 9.5, y: 11, size: 70, note: "~$280B cap · 370k staff; legacy onshore & refining weigh on ROE" },
            { label: "Sinopec H (0386)", x: 10.8, y: 6.5, size: 42, note: "~$97.5B cap · Refining/chemical overcapacity drags profitability" },
            { label: "ExxonMobil (XOM)", x: 16.0, y: 19, size: 100, note: "~$660B cap · Integrated titan, ~3x pricier with 2.5% yield" },
            { label: "Chevron (CVX)", x: 15.8, y: 15, size: 80, note: "~$420B cap · Paid $53B for Hess primarily for 30% of Guyana Stabroek" },
          ],
        },
        appendix: {
          title: "Implied Guyana Value via Chevron's $53B Hess Acquisition",
          intro: "Why CNOOC stands apart from every Asian peer:",
          items: [
            { label: "Guyana Read-Through Value", value: "$33B–$37.5B for 25% stake", note: "Chevron's $53B Hess deal implies $40B–$45B for 30% of Stabroek—putting CNOOC's 25% stake near 30% of its entire H-share market cap" },
            { label: "Elite Per-Capita Leverage", value: "23k Staff / ¥5.3M–6.8M NI each", note: "1/15th PetroChina's headcount generates 76% of its profit and 3x Sinopec's, with zero downstream refining drag" },
            { label: "After-Tax Cash Retention", value: "25%–28% Tax vs 78% Norway", note: "$7.46/bbl opex beats US majors' $10–$13 without Petrobras-style dividend-policy whiplash" },
          ],
        },
      },
    },

    // 5. Oil Price × FX Sensitivity & Windfall Tax Shield (sheet)
    {
      id: "sensitivity-sheet",
      released: true,
      layout: "sheet",
      source: "中国海油 2025/2026 9M 校准模型（2027E 净产量 8.20 亿桶当量、原油 75.8% / 天然气 24.2%、45% 派息底线）",
      zh: {
        title: "暴利税非对称安全垫：2027E 布伦特油价 × 汇率盈利矩阵",
        stance: "油价回落时国家 40% 特别收益金自动退坡吸收跌幅——即便布伦特暴跌至 $60/桶，中海油仍赚 ¥938 亿、撑起 4.87% 股息",
        summary:
          "中国石油特别收益金（起征点 $65、最高 40% 五级累进）有个反直觉妙处：只征境内原油（占总产量 ~51%），不征海外深水原油与全部天然气！所以油价从 $90 跌回 $75 或 $65 时，单桶暴利税从 $6.78 骤降至 $1.80 乃至 $0，等于国家税收主动为股东垫了一层厚海绵。",
        sheet: {
          caption: "2027E（8.20 亿桶油当量）归母净利润（亿元）与 H 股（HK$21.30）估值/股息率二维敏感性矩阵",
          kpis: [
            { label: "$75 常态中枢净利", value: "¥1,320 亿", note: "FX 6.70 · H 股 6.57x P/E", tone: "good" },
            { label: "$75 常态 H 股股息率", value: "6.85% 税前", note: "港股通扣 20% 税后 5.48%", tone: "good" },
            { label: "汇率贬值 +0.30 弹性", value: "+¥93 亿 (+7%)", note: "美元资源资产 + 人民币成本底座", tone: "good" },
            { label: "$60 极端压力底线", value: "¥938 亿净利", note: "暴利税 $0 · 仍撑 4.87% 股息", tone: "warn" },
          ],
          headers: ["FX 6.50", "FX 6.70 (基准)", "FX 7.00", "国内暴利税", "H 股 P/E / 税前(税后)息"],
          rows: [
            {
              label: "$55 / 桶",
              sublabel: "极端衰退压测",
              badge: "底线",
              tone: "bad",
              cells: [
                { text: "752 亿", align: "right" },
                { text: "799 亿", tone: "bad", align: "right" },
                { text: "869 亿", align: "right" },
                { text: "$0.00/桶", align: "right" },
                { text: "10.84x · 4.15% (3.32%)", status: "warn" },
              ],
            },
            {
              label: "$60 / 桶",
              sublabel: "Bear 悲观（破页岩线）",
              badge: "Bear",
              tone: "warn",
              cells: [
                { text: "887 亿", align: "right" },
                { text: "938 亿", tone: "warn", align: "right" },
                { text: "1,015 亿", align: "right" },
                { text: "$0.00/桶", align: "right" },
                { text: "9.24x · 4.87% (3.90%)", status: "warn" },
              ],
            },
            {
              label: "$65 / 桶",
              sublabel: "暴利税免征临界线",
              tone: "neutral",
              cells: [
                { text: "1,022 亿", align: "right" },
                { text: "1,077 亿", align: "right" },
                { text: "1,160 亿", align: "right" },
                { text: "$0.00/桶", align: "right" },
                { text: "8.05x · 5.59% (4.47%)", status: "good" },
              ],
            },
            {
              label: "$75 / 桶",
              sublabel: "Base 去战时溢价常态",
              badge: "基准中枢",
              tone: "info",
              rowKind: "subtotal",
              cells: [
                { text: "1,258 亿", align: "right" },
                { text: "1,320 亿", tone: "highlight", align: "right" },
                { text: "1,413 亿", align: "right" },
                { text: "$1.80/桶", align: "right" },
                { text: "6.57x · 6.85% (5.48%)", tone: "good", status: "good" },
              ],
            },
            {
              label: "$85 / 桶",
              sublabel: "中高位震荡区间",
              tone: "neutral",
              cells: [
                { text: "1,469 亿", align: "right" },
                { text: "1,538 亿", align: "right" },
                { text: "1,641 亿", align: "right" },
                { text: "$4.87/桶", align: "right" },
                { text: "5.64x · 7.98% (6.39%)", status: "good" },
              ],
            },
            {
              label: "$90 / 桶",
              sublabel: "Bull 地缘溢价延续",
              badge: "Bull",
              tone: "good",
              cells: [
                { text: "1,567 亿", align: "right" },
                { text: "1,639 亿", tone: "good", align: "right" },
                { text: "1,747 亿", align: "right" },
                { text: "$6.78/桶", align: "right" },
                { text: "5.29x · 8.51% (6.81%)", tone: "good", status: "good" },
              ],
            },
            {
              label: "$95 / 桶",
              sublabel: "强通胀脉冲情景",
              tone: "good",
              cells: [
                { text: "1,664 亿", align: "right" },
                { text: "1,739 亿", tone: "good", align: "right" },
                { text: "1,851 亿", align: "right" },
                { text: "$8.78/桶", align: "right" },
                { text: "4.98x · 9.03% (7.22%)", tone: "good", status: "good" },
              ],
            },
          ],
          callout: {
            title: "新能源车渗透破 50%，为什么不伤中海油满产满销？",
            body: "中国原油对外依存度仍超 70%（每日净进口超 1,000 万桶），且中海油不经营加油站与炼油——只要中国仍需巨量进口原油，本土最低成本的海洋原油永远享有 100% 满产满销优先权；同时天然气产量（+11.6%）与海外深水增量持续托举盈利平台。",
            tone: "tip",
          },
        },
        formula: {
          title: "2027E 盈利与特别收益金非对称传导公式（已按 2025 实际数 <0.8% 误差校准）",
          expression: "归母净利 ≈ [Q销 · (0.758·P油 + 0.242·P气) · FX − C本币 − C美元·FX − 资源税 − 特别收益金(境内原油)] × (1 − 27.5%)",
          variables: [
            { symbol: "仅征境内原油", meaning: "特别收益金起征点 $65（$65–70 征 20% 阶梯至 >$85 征 40%），海外深水原油与全部天然气 100% 免征" },
            { symbol: "美元升值受益", meaning: "USD/CNY 每升 0.30（6.70→7.00）自动增厚净利 +¥93 亿（+7%），天然对冲人民币贬值" },
          ],
        },
      
        deepDives: [
          {
            "tag": "暴利税海绵",
            "prompt": "油价要是暴跌到 $60/桶，中海油的分红会不会直接腰斩？",
            "summary": "核心结论：不会！中国石油特别收益金在 $65 以上才按阶梯抽税，油价一跌税收自动退坡甚至归零，等于国家税收先替股东扛了一大截跌幅。",
            "points": [
              {
                "label": "反直觉保护垫：只征国内原油，不征海外深水与天然气",
                "value": "$90 → $65 暴利税从 $6.78 骤降至 $0",
                "text": "油价下跌时，交给国家的暴利税大幅减少，把股东净利润的跌幅狠狠缓冲了一层。"
              },
              {
                "label": "极端压测：$60 油价照样赚近千亿、撑起近 5% 股息",
                "value": "$75 赚 ¥1,320 亿（6.85% 息）· $60 赚 ¥938 亿（4.87% 息）",
                "text": "哪怕碰上全球衰退把布伦特油价砸到 $60，港股中海油依然能给接近 5% 的税前股息，底部安全垫极厚。"
              }
            ]
          }
        ],
      },
      en: {
        title: "Asymmetric Windfall-Tax Cushion: 2027E Oil × FX Heat Matrix",
        stance: "China's 40% windfall tax drops rapidly as oil cools—even at $60 Brent, CNOOC earns ¥93.8B and funds a 4.87% H-share yield",
        summary:
          "China's progressive Special Oil Gain Levy ($65 floor, 40% top tier above $85) applies only to domestic crude (~51% of BOE), exempting all overseas deepwater oil and natural gas. When Brent falls from $90 to $65, the levy drops from $6.78/bbl to $0—absorbing a huge chunk of the downside for shareholders.",
        sheet: {
          caption: "2027E (820M BOE) Attributable Net Profit (¥B) & H-Share (HK$21.30) P/E & Dividend Matrix",
          kpis: [
            { label: "$75 Base Net Profit", value: "¥132.0B", note: "FX 6.70 · 6.57x H-share P/E", tone: "good" },
            { label: "$75 Normal Yield", value: "6.85% Gross", note: "5.48% net post-20% Connect tax", tone: "good" },
            { label: "+0.30 USD/CNY Lift", value: "+¥9.3B (+7%)", note: "USD revenue / RMB cost hedge", tone: "good" },
            { label: "$60 Stress Floor", value: "¥93.8B NI", note: "$0 levy · 4.87% dividend floor", tone: "warn" },
          ],
          headers: ["FX 6.50", "FX 6.70 (Base)", "FX 7.00", "Domestic Levy", "H P/E & Gross (Net) Yield"],
          rows: [
            {
              label: "$55 / bbl",
              sublabel: "Deep recession",
              badge: "Floor",
              tone: "bad",
              cells: [
                { text: "¥75.2B", align: "right" },
                { text: "¥79.9B", tone: "bad", align: "right" },
                { text: "¥86.9B", align: "right" },
                { text: "$0.00/bbl", align: "right" },
                { text: "10.84x · 4.15% (3.32%)", status: "warn" },
              ],
            },
            {
              label: "$60 / bbl",
              sublabel: "Bear (<US shale floor)",
              badge: "Bear",
              tone: "warn",
              cells: [
                { text: "¥88.7B", align: "right" },
                { text: "¥93.8B", tone: "warn", align: "right" },
                { text: "¥101.5B", align: "right" },
                { text: "$0.00/bbl", align: "right" },
                { text: "9.24x · 4.87% (3.90%)", status: "warn" },
              ],
            },
            {
              label: "$65 / bbl",
              sublabel: "Windfall tax threshold",
              tone: "neutral",
              cells: [
                { text: "¥102.2B", align: "right" },
                { text: "¥107.7B", align: "right" },
                { text: "¥116.0B", align: "right" },
                { text: "$0.00/bbl", align: "right" },
                { text: "8.05x · 5.59% (4.47%)", status: "good" },
              ],
            },
            {
              label: "$75 / bbl",
              sublabel: "Base post-war norm",
              badge: "Base",
              tone: "info",
              rowKind: "subtotal",
              cells: [
                { text: "¥125.8B", align: "right" },
                { text: "¥132.0B", tone: "highlight", align: "right" },
                { text: "¥141.3B", align: "right" },
                { text: "$1.80/bbl", align: "right" },
                { text: "6.57x · 6.85% (5.48%)", tone: "good", status: "good" },
              ],
            },
            {
              label: "$85 / bbl",
              sublabel: "Elevated range",
              tone: "neutral",
              cells: [
                { text: "¥146.9B", align: "right" },
                { text: "¥153.8B", align: "right" },
                { text: "¥164.1B", align: "right" },
                { text: "$4.87/bbl", align: "right" },
                { text: "5.64x · 7.98% (6.39%)", status: "good" },
              ],
            },
            {
              label: "$90 / bbl",
              sublabel: "Bull risk premium",
              badge: "Bull",
              tone: "good",
              cells: [
                { text: "¥156.7B", align: "right" },
                { text: "¥163.9B", tone: "good", align: "right" },
                { text: "¥174.7B", align: "right" },
                { text: "$6.78/bbl", align: "right" },
                { text: "5.29x · 8.51% (6.81%)", tone: "good", status: "good" },
              ],
            },
            {
              label: "$95 / bbl",
              sublabel: "Inflation spike",
              tone: "good",
              cells: [
                { text: "¥166.4B", align: "right" },
                { text: "¥173.9B", tone: "good", align: "right" },
                { text: "¥185.1B", align: "right" },
                { text: "$8.78/bbl", align: "right" },
                { text: "4.98x · 9.03% (7.22%)", tone: "good", status: "good" },
              ],
            },
          ],
          callout: {
            title: "Why >50% China EV Penetration Doesn't Break CNOOC's Volumes",
            body: "China still imports >70% of its crude (>10M bbl/day) and CNOOC owns zero gas stations or refineries—meaning China's lowest-cost offshore producer keeps 100% full-capacity priority while gas (+11.6%) and South American deepwater expand.",
            tone: "tip",
          },
        },
        formula: {
          title: "2027E Calibrated Earnings Formula (<0.8% Back-Test Error vs FY25)",
          expression: "NI ≈ [Q · (0.758·Oil + 0.242·Gas) · FX − RMB_Cost − USD_Cost·FX − ResourceTax − WindfallLevy(DomOil)] × (1 − 27.5%)",
          variables: [
            { symbol: "Domestic Crude Only", meaning: "Levy starts at $65 (20%–40% tiers); overseas deepwater crude and all gas are 100% exempt" },
            { symbol: "Natural FX Hedge", meaning: "Each +0.30 USD/CNY rise adds ~¥9.3B (+7%) to attributable net profit" },
          ],
        },
      },
    },

    // 6. Post-ARO Excess Cash Bridge & Q3 Impairment Forensics (bridge)
    {
      id: "aro-bridge",
      released: true,
      layout: "bridge",
      source: "中国海油《2026 年第三季度报告》合并资产负债表（截至 2026-09-30，单位：亿元）",
      zh: {
        title: "假超额现金排雷：扣光 ¥1,210 亿海上弃置费，还原真家底",
        stance: "卖方盛赞的“¥2,696 亿净现金”必须扣掉 ¥1,209.75 亿海上平台法定拆除费——扣完仍剩 ¥1,487 亿硬核现金（占 H 股市值 17.2%）",
        summary:
          "海上石油平台寿命终结后，法律强制封井清礁与生态修复，就像租房必须退还的巨额押金，绝不能当成可以随便分的自由现金！下桥逐项扣除债务与 ARO 预计负债，并顺带 1:1 穿透 Q3 ¥72.43 亿海外减值的精确出处。",
        bridge: {
          caption: "2026 Q3 末中国海油 Post-ARO 可自由分配超额净现金全口径调节桥（亿元，exact 3,363 − 667 − 1,210 = 1,486）",
          steps: [
            {
              label: "1. 账面广义现金池",
              value: 3363,
              kind: "base",
              display: "¥3,363 亿",
              note: "货币资金 ¥3,295.05 亿（较年底暴增 +53.5%）+ 交易性金融资产 ¥68.26 亿 = ¥3,363.31 亿。",
            },
            {
              label: "2. 减：广义有息债务",
              value: -667,
              kind: "sub",
              display: "-¥667 亿",
              note: "应付债券 ¥508.39 亿 + 租赁负债 ¥75.43 亿 + 长期借款 ¥43.08 亿 + 一年内到期 ¥40.14 亿（短借为 0）；表观净现金 ¥2,696 亿。",
            },
            {
              label: "3. 减：预计负债（ARO 弃置费）",
              value: -1210,
              kind: "sub",
              display: "-¥1,210 亿",
              note: "¥1,209.75 亿（较年底 +¥49.36 亿）：海上平台与海底管网法定封井拆除刚性义务，SOTP 强制视作类债务全额扣除！",
            },
            {
              label: "= Post-ARO 真实超额现金",
              value: 1486,
              kind: "total",
              display: "¥1,486 亿*",
              note: "逐项核对：3,363 − 667 − 1,210 = 1,486（精确 ¥1,486.52 亿，折合 HK$3.65/股，占 H 股市值 17.2% 硬安全垫）。",
            },
          ],
        },
        appendix: {
          title: "展开核对：Q3 ¥72.43 亿海外减值 1:1 穿透 & 海外制裁三档压测",
          intro: "通过资产负债表“长期股权投资”变动，精准定位 Q3 未点名减值并检验海外地缘底线：",
          items: [
            { label: "长投余额 vs Q3 减值 1:1 吻合", value: "长投降 ¥72.54 亿 vs 减值 ¥72.43 亿", note: "长期股权投资由 ¥458.19 亿骤降至 ¥385.65 亿（误差仅 0.11 亿！），高度佐证减值属表外受制裁海外合营项目（如北极 Arctic LNG-2），非渤海/圭亚那/巴西主力并表油田" },
            { label: "对未来主业盈利零拖累", value: "2025 联营收益原为 -¥4.72 亿", note: "新任 CEO 黄永章（2026-03 上任）在高油价丰年果断一次性出清尾部敏感资产，后续轻装上阵" },
            { label: "海外地缘三档压力测试", value: "-15% / -30% / -50% → 净利 -6% / -12% / -20%", note: "海外产量占 31.2%，核心圭亚那由美国埃克森美孚与雪佛龙共同运营，深度利益捆绑本身就是最强防制裁盾牌" },
          ],
        },
        footnotes: [
          { id: "1", text: "瀑布桥按整数亿元四舍五入（3,363.31→3,363；667.04→667；1,209.75→1,210），精确 Post-ARO 净现金为 ¥1,486.52 亿。" },
        ],
      
        deepDives: [
          {
            "tag": "弃置费排雷",
            "prompt": "中海油账上趴着 ¥2,696 亿净现金，为什么不能全算成股东白捡的钱？",
            "summary": "核心结论：海上油井报废后法律强制封井拆平台，账上必须老实预留 ¥1,210 亿“海上弃置押金”——但哪怕一分不留全扣光，依然还剩 ¥1,487 亿硬核自由现金。",
            "points": [
              {
                "label": "法定退房押金：¥1,210 亿海上平台拆除义务",
                "value": "账面现金 ¥3,363 亿 − 债务 ¥667 亿 − 弃置费 ¥1,210 亿",
                "text": "油田挖完不能拍拍屁股走人，封井清礁是逃不掉的刚性花销，估值时必须把它当成类债务全额扣掉。"
              },
              {
                "label": "挤干水分依然土豪：真现金占港股市值 17.2%",
                "value": "扣完后真自由现金 ¥1,486.5 亿（合 HK$3.65/股）",
                "text": "按最苛刻的算法把欠债和拆迁费全扣干净，光账上真现金就占了股价近五分之一，分红底气十足。"
              }
            ]
          }
        ],
      },
      en: {
        title: "Excess-Cash Audit: Deducting ¥121B Offshore ARO Reveals True Cushion",
        stance: "Headline ¥269.6B net cash must absorb ¥120.98B statutory platform decommissioning—still leaving ¥148.7B true free cash (17.2% of H-cap)",
        summary:
          "Offshore platforms carry legally binding plugging and removal duties—like a non-refundable security deposit you can never pay out as dividends. This bridge deducts both debt and ARO cleanly to ¥148.6B, and traces Q3's ¥7.24B impairment 1:1 to equity investments.",
        bridge: {
          caption: "Q3 2026 CNOOC Post-ARO Free Excess Cash Zero-Diff Bridge (¥100M; exact 3,363 − 667 − 1,210 = 1,486)",
          steps: [
            {
              label: "1. Gross Cash & Equivalents",
              value: 3363,
              kind: "base",
              display: "¥336.3B",
              note: "Cash ¥329.51B (+53.5% YTD) + trading financial assets ¥6.83B = ¥336.33B cash fortress.",
            },
            {
              label: "2. Less: Total Debt & Leases",
              value: -667,
              kind: "sub",
              display: "-¥66.7B",
              note: "Bonds ¥50.84B + leases ¥7.54B + LT loans ¥4.31B + current LT ¥4.01B (¥0 short-term loans); headline net cash ¥269.6B.",
            },
            {
              label: "3. Less: Offshore ARO Provisions",
              value: -1210,
              kind: "sub",
              display: "-¥121.0B",
              note: "¥120.98B (+¥4.94B YTD) statutory offshore decommissioning liability—treated as debt-like and 100% deducted in SOTP.",
            },
            {
              label: "= Post-ARO Free Excess Cash",
              value: 1486,
              kind: "total",
              display: "¥148.6B*",
              note: "Exact zero-diff: 3,363 − 667 − 1,210 = 1,486 (exact ¥148.65B = HK$3.65/sh, 17.2% of H-share cap).",
            },
          ],
        },
        appendix: {
          title: "Forensic Match: Q3 ¥7.24B Impairment vs. Equity Investments & Sanctions Stress",
          intro: "Cross-checking the balance sheet locates the unnamed write-down within ¥0.01B:",
          items: [
            { label: "1:1 Balance-Sheet Forensic Match", value: "LT Inv -¥7.25B vs Impair ¥7.24B", note: "Long-term equity investments fell from ¥45.82B to ¥38.57B (-¥7.25B vs ¥7.24B charge)—confirming an off-BS sanctioned JV clean-out (e.g., Arctic LNG-2), not Bohai/Guyana/Brazil core fields" },
            { label: "Zero Ongoing Earnings Drag", value: "FY25 Associate NI was -¥0.47B", note: "New CEO Huang Yongzhang (appointed Mar 2026) cleared legacy tail risks during a peak-oil year" },
            { label: "Overseas 3-Tier Sanctions Test", value: "-15% / -30% / -50% → -6% / -12% / -20% NI", note: "Overseas output (31.2%) is anchored in Guyana alongside US operators ExxonMobil and Chevron—creating strong mutual deterrence" },
          ],
        },
        footnotes: [
          { id: "1", text: "Integer rounding in ¥100M yields ¥148.6B (exact ¥148.65B)." },
        ],
      },
    },

    // 7. Deepwater Moat Flywheel (mermaid)
    {
      id: "flywheel-mermaid",
      released: true,
      layout: "mermaid",
      source: "中国海油 2025 储量报告（77.7 亿桶 1P）、圭亚那 Stabroek（25%）与巴西 Buzios（7.34%）投产规划",
      zh: {
        title: "不可替代极核：中国海域专营权 × 圭亚那/巴西深水复利飞轮",
        stance: "美国页岩油一级甜点耗竭后，全球供给增量回归大西洋深水与中国近海——这是印度或东南亚花多少钱也搬不走的地质霸权",
        summary:
          "海洋油气不同于组装制造业，护城河由“中国海域法定专营权 × 77.7 亿桶 1P 储量（10 年储量寿命）× 南美低成本深水先发入场券”三重锁死，搭配同系中海油服/海油工程内循环压价，把现金流源源不断转化为高派息。",
        mermaid: {
          title: "中国海油“法定专营权 + 关联油服压价 + 南美免税深水”复利飞轮",
          caption: "以中国近海 $6.75/桶超低作业费造血，卡位圭亚那 25% 与巴西 Buzios 7.34% 免中国暴利税增量引擎",
          code: `flowchart LR
  LAW["<b>中国海域法定专营权</b><br/>渤海/南海独家合作权"] --> OPEX["<b>超低成本稳产基石</b><br/>国内作业费仅 $6.75/桶"]
  OPEX --> OFS["<b>关联油服内循环锁价</b><br/>中海油服 + 海油工程"]
  OFS --> FCF["<b>巨额自由现金流</b><br/>26 9M FCF ¥1,097亿"]
  FCF --> DEEP["<b>南美深水超级油田</b><br/>圭亚那25% + 巴西7.34%"]
  DEEP -->|"免征中国暴利税"| FCF
  FCF --> DIV(["<b>强股东回报承诺</b><br/>25-27 派息率 >=45%"])

  class LAW,OPEX core
  class OFS,DEEP growth
  class FCF,DIV capital`,
          callout: {
            title: "失之东隅、收之桑榆：2013 年并购尼克森意外收获世纪矿脉",
            body: "2013 年 $151 亿高价收购加拿大尼克森曾被视为惨痛教训，但当年附带的无人问津的圭亚那 Stabroek 区块 25% 原始权益，如今已成长为全球过去 15 年最顶级的深水大油田（Yellowtail 投产后区块总产能跃升至 90 万桶/日，盈亏线仅 $25–$35/桶），彻底改写了中海油的全球含金量。",
            tone: "tip",
          },
        },
      },
      en: {
        title: "Irreplaceable Core: China Offshore Monopoly × Guyana/Brazil Deepwater",
        stance: "As US Permian Tier-1 shale matures, global supply growth shifts back to deepwater basins that low-cost manufacturing nations can never copy",
        summary:
          "Offshore E&P is locked by three immutable walls: statutory Chinese offshore exclusivity, 7.77B BOE of 1P reserves (10-year reserve life), and early-mover stakes in Guyana and Brazil—reinforced by captive oilfield services (COSL / COOEC) that suppress inflation.",
        mermaid: {
          title: "CNOOC's Statutory Offshore + Captive Oilfield + Tax-Free Deepwater Flywheel",
          caption: "$6.75/bbl domestic offshore opex funds cash flows into windfall-tax-exempt Guyana (25%) and Brazil Buzios (7.34%) growth",
          code: `flowchart LR
  LAW["<b>China Offshore Monopoly</b><br/>Exclusive Bohai / SCS Rights"] --> OPEX["<b>Low-Cost Cash Base</b><br/>$6.75/bbl Domestic Opex"]
  OPEX --> OFS["<b>Captive Oilfield Loop</b><br/>COSL + COOEC Cost Lock"]
  OFS --> FCF["<b>Massive Free Cash Flow</b><br/>9M 26 FCF ¥109.7B"]
  FCF --> DEEP["<b>South America Deepwater</b><br/>Guyana 25% + Brazil 7.34%"]
  DEEP -->|"0% China Windfall Tax"| FCF
  FCF --> DIV(["<b>Shareholder Payout</b><br/>2025-27 Floor >=45%"])

  class LAW,OPEX core
  class OFS,DEEP growth
  class FCF,DIV capital`,
          callout: {
            title: "A Century-Grade Option: Guyana's 25% Stake Born From the 2013 Nexen Deal",
            body: "Often criticized for overpaying $15.1B for Nexen in 2013, CNOOC inadvertently acquired a 25% founding stake in Guyana's Stabroek block—now the world's premier deepwater discovery (900k bbl/day post-Yellowtail, $25–$35/bbl breakeven).",
            tone: "tip",
          },
        },
      },
    },

    // 8. H-Share vs A-Share Arbitrage & Governance Turnaround (compare)
    {
      id: "ah-governance",
      released: true,
      layout: "compare",
      source: "港交所持股月报表、沪深港通持股统计（2026-12 初）、中海油集团 ¥20–40 亿增持公告及高管委任公告",
      zh: {
        title: "南向定价权与换帅洗大澡：H 股折价套利 vs. A 股迷你盘溢价",
        stance: "美国制裁清单造就了 40% 港股折价真空，南向资金+险资 OCI 已接管 H 股定价权；新帅“工程控本+海外实战”高度适配",
        summary:
          "同股同权、分红完全一模一样的两张股票，为什么一个卖 ¥18.23（H 股）、一个卖 ¥30.24（A 股）？把筹码结构拆开看清资金池差异，再结合 2025–2026 年张传江（董事长）+ 黄永章（CEO）新班子治理体检，交易纪律瞬间明朗。",
        compare: {
          left: {
            name: "H 股（00883.HK · HK$21.30 / ¥18.23 · 坚决优选）",
            lines: [
              "极端折价红利：较 A 股折价 -39.70%（等于直接打六折买同一笔现金分红），P/B 仅 1.02x、2027E 常态 P/E 仅 6.57x",
              "南向与险资刚性托底：美方 NS-CMIC 禁令清空欧美基金后，港股通已持股超 105 亿股（占总股本 22.28% / H 股自由流通盘 60%+）；低利率下险资 OCI 逢 HK$19–20（~9% 税前息）自动扫货",
              "控股股东真金白银增持：中海油集团（持股 62.08%）正执行 2025.04–2027.04 ¥20–40 亿增持计划（已买 ¥6.5 亿，未来 4 个月尚余 ¥13.5–33.5 亿刚性买盘）",
              "潜在重估彩蛋：总股本 475.30 亿股零稀释；若未来在 1.0x P/B 附近推出 H 股注销式回购，增厚效率将远超单纯分红",
            ],
          },
          right: {
            name: "A 股（600938.SH · ¥30.24 · 溢价透支）& 新班子治理",
            lines: [
              "迷你流通盘溢价陷阱：A 股总股本仅 29.90 亿股（占总股本 6.29%），扣除中石油/中石化/国新等战略锁仓后自由流通盘极小，被指数与资金推升至 +65.84% 溢价",
              "安全边际已透支：即便在 $75/桶常态基准下，A 股相对合理价值 ¥24.44 仍高估 -19.2%，2027E 税前股息率仅 4.1%（远输港股通税后 5.48%）",
              "新董事长张传江（2025-07 上任）：煤化工/综合能源硬核工程派，严守 ¥1,120–1,220 亿 CapEx 纪律，杜绝高油价盲目并购",
              "新 CEO 黄永章（2026-03 上任）：深耕中石油海外与中东一线数十年，上任两季即果断计提 ¥72.4 亿出清受制裁尾部股权，精准补齐海外地缘风控短板",
            ],
          },
        },
      },
      en: {
        title: "Southbound Pricing & New Leadership: H-Share Discount vs. A-Share Squeeze",
        stance: "US sanctions created a 40% H-share vacuum now anchored by Southbound & insurer capital; new management pairs CapEx discipline with overseas risk control",
        summary:
          "Why do two shares carrying identical voting and dividend rights trade at ¥18.23 (H) and ¥30.24 (A)? Dissecting the shareholder float alongside the 2025–2026 leadership transition (Chairman Zhang Chuanjiang + CEO Huang Yongzhang) makes execution crystal clear.",
        compare: {
          left: {
            name: "H-Share (00883.HK · HK$21.30 / ¥18.23 · Strong Buy)",
            lines: [
              "40% structural discount: buys the exact same dividend stream at 60 cents on the dollar—1.02x P/B and 6.57x normal 2027E P/E",
              "Southbound & insurer floor: after NS-CMIC exited US funds, Stock Connect accumulated >10.5B shares (22.28% of total equity / 60%+ of H free float); domestic insurers in OCI accounts aggressively defend HK$19–20 (~9% pre-tax yield)",
              "Parent cash buying: CNOOC Group (62.08% owner) is executing a ¥2–4B buy program through Apr 8, 2027 (¥0.65B done; ≥¥1.35B left over the next 4 months)",
              "Zero dilution + buyback option: 47.53B shares with zero SBC dilution; any future H-share cancellation buyback near 1.0x P/B would be a powerful re-rating catalyst",
            ],
          },
          right: {
            name: "A-Share (600938.SH · ¥30.24 · Overpriced) & Governance",
            lines: [
              "Tiny-float squeeze trap: A-shares total just 2.99B (6.29% of equity) with strategic SOE lockups leaving a thin float that inflated a +65.84% premium",
              "Negative margin of safety: at $75/bbl Base fair value (¥24.44), A-shares are -19.2% overpriced with a lower gross yield (~4.1%) than H-shares' net post-tax Connect yield (5.48%)",
              "Chairman Zhang Chuanjiang (Jul 2025): engineering-focused energy veteran keeping CapEx tightly anchored at ¥112–122B and avoiding peak-oil M&A mistakes",
              "CEO Huang Yongzhang (Mar 2026): former PetroChina Middle East/overseas veteran who swiftly took the ¥7.24B Q3 write-down to clean legacy tail risks",
            ],
          },
        },
      },
    },

    // 9. Post-War Normal SOTP Scenarios & 6 KPIs (scenarios)
    {
      id: "valuation",
      released: true,
      layout: "scenarios",
      source: "中国海油 2027E 去战时溢价去重 SOTP 模型、三情景推演、伟大公司基因与 Kill Switch（475.30 亿股，H 股基准 HK$21.30）",
      zh: {
        title: "后战时常态去重 SOTP、H 股三情景标尺与每季必看 6 大 KPI",
        stance: "按 $75/桶常态 + 扣光 ¥1,210 亿 ARO 审慎定价：H 股基准值 HK$28.55（+34.0% + ~7% 股息），熊市跌至 $60 下行仅 -9.8%",
        summary:
          "严禁拿 2026 战时脉冲净利给高倍数：统一锚定 2027E（8.20 亿桶、FX 6.70）构建严格去重 SOTP——77.7 亿桶储量严禁重复加计，仅把 Post-ARO 超额净现金（¥1,486.5 亿）与 0.6x 折价联营股权（¥231.4 亿）加回主业估值，呈现出教科书级的“下有底、上有弹性”非对称赔率。",
        formula: {
          title: "2027E 严格去重 SOTP 估值公式（Post-ARO 口径，475.30 亿股）",
          expression: "SOTP 总价值 = 2027E 纯 E&P 净利 × 合理 P/E + Post-ARO 超额净现金 (¥1,486.5亿) + 联营折价 (¥231.4亿)",
          variables: [
            { symbol: "¥9,900 亿", meaning: "Base E&P 主业（$75/桶净利 ¥1,320 亿 × 7.5x，储量已体现在未来盈利中，绝不重复加计矿权 NAV）" },
            { symbol: "¥1,486.5 亿", meaning: "Post-ARO 洁净超额现金（广义现金 ¥3,363.3 亿 − 有息债务 ¥667.0 亿 − 刚性弃置义务 ARO ¥1,209.8 亿）" },
            { symbol: "¥231.4 亿", meaning: "长期股权投资账面 ¥385.65 亿（已计提 ¥72.4 亿减值）按 0.6x 折价计入；2025 权益法收益为负，零重复计价" },
            { symbol: "HK$28.55", meaning: "Base 总市值 ¥11,618 亿 ÷ 475.30 亿股 = ¥24.44（按 0.8561 折合 HK$28.55，较 H 股 +34.0%、较 A 股 -19.2%）" },
          ],
          note: "2026 全年净利预计 ~¥1,560 亿，按 ≥45% 派息底线扣除已派中期 HK$0.94，2027 年 3 月末期派息有望达 HK$0.79–$0.85（全年税前息率 ~8.1%）。",
        },
        scenarios: {
          caption: "12 个月维度 H 股（00883.HK）目标价区间标尺（锚定 2026-12-07 收盘价 HK$21.30，475.30 亿股）",
          cards: [
            {
              tag: "乐观情景 Bull",
              title: "中东滞胀 + 低库存延续，布伦特稳居 $90/桶",
              headline: "HK$38.46 / 股",
              tone: "bull",
              range: {
                min: 34,
                max: 40.5,
                scaleMax: 42,
                baseline: 21.3,
                baselineLabel: "H 现价 HK$21.30",
                unit: "HK$",
              },
              metrics: [
                { label: "2027E 归母净利", value: "¥1,639 亿" },
                { label: "主业估值 / 总市值", value: "8.5x / ¥15,650 亿" },
                { label: "对应人民币价值", value: "¥32.93 (A 股 +8.9%)" },
                { label: "H 股空间 + 股息", value: "+80.6% (+8.5%)" },
              ],
              premise: "全球上游资本开支不足叠加地缘溢价持续，油价维持 $90，海外免税深水增产进一步释放弹性。",
              verdict: "盈利与估值双击，且是科技成长组合对冲通胀与地缘冲突的终极防弹衣。",
            },
            {
              tag: "基准情景 Base",
              title: "战时溢价消退回归常态，布伦特回落至 $75/桶",
              headline: "HK$28.55 / 股",
              tone: "base",
              range: {
                min: 25.5,
                max: 31.5,
                scaleMax: 42,
                baseline: 21.3,
                baselineLabel: "H 现价 HK$21.30",
                unit: "HK$",
              },
              metrics: [
                { label: "2027E 归母净利", value: "¥1,320 亿" },
                { label: "主业估值 / 总市值", value: "7.5x / ¥11,618 亿" },
                { label: "对应人民币价值", value: "¥24.44 (A 股 -19.2%)" },
                { label: "H 股空间 + 股息", value: "+34.0% (+6.9%)" },
              ],
              premise: "2027 产量达 8.20 亿桶，油价温和回落至 $75 常态，国内特别收益金大幅减退对冲盈利回撤。",
              verdict: "B 类复利压舱石：5 年叠加分红再投资有望实现 1.8x–2.2x（年化 13%–17% IRR）。",
            },
            {
              tag: "悲观情景 Bear",
              title: "全球衰退 + 供给过剩，布伦特暴跌 33% 至 $60/桶",
              headline: "HK$19.21 / 股",
              tone: "bear",
              range: {
                min: 17,
                max: 21,
                scaleMax: 42,
                baseline: 21.3,
                baselineLabel: "H 现价 HK$21.30",
                unit: "HK$",
              },
              metrics: [
                { label: "2027E 归母净利", value: "¥938 亿" },
                { label: "主业估值 / 总市值", value: "6.5x / ¥7,815 亿" },
                { label: "对应人民币价值", value: "¥16.44 (A 股 -45.6%)" },
                { label: "H 股回撤（含息几保本）", value: "-9.8% (+4.9% 息)" },
              ],
              premise: "油价跌破美国页岩油盈亏线至 $60，但特别收益金归零 + Post-ARO ¥1,487 亿现金封死下行。",
              verdict: "H 股叠加 1 年 ~5% 现金分红几乎保本，而 A 股将面临 -45.6% 惨烈杀溢价。",
            },
          ],
          gauges: {
            title: "买方每季必看 6 项核心 KPI 追踪清单",
            items: [
              { index: "01", label: "油气净产量与海外占比", signal: "2026 目标 7.8–8.0 亿桶，紧盯海外免暴利税占比向 32%–35% 提升" },
              { index: "02", label: "剔除暴利税/汇率后作业费", signal: "穿透国内作业费守住 <$7.5/桶底线（2025 为 $6.75）" },
              { index: "03", label: "FCF 与年度分红覆盖倍数", signal: "要求 FCF / 全年分红总额 ≥ 1.3x，确保 ≥45% 高派息零透支" },
              { index: "04", label: "资产减值与长投余额异动", signal: "核查 Q3 ¥72.4 亿海外减值为一次性出清，严防连续计提" },
              { index: "05", label: "ARO 增幅与 Post-ARO 现金", signal: "追踪 ¥1,486.5 亿扣弃置费后净现金持续增厚" },
              { index: "06", label: "A/H 溢价与港股通持股", signal: "A/H 溢价 >30% 坚决只持 H 股；若推 H 股注销回购视作重大利好" },
            ],
          },
        },
        appendix: {
          title: "展开核对：伟大公司 6 大基因（19.0/30）、五大止损红线、催化剂与产业链雷达",
          intro: "B 类高现金流压舱石客观体检（切忌当 10 倍成长股追高 A 股，应用 H 股分红逆势加仓 A 类硬科技）：",
          items: [
            { label: "伟大公司 6 大基因", value: "19.0 / 30（B 类压舱石）", note: "成本悬崖 4.0｜生态锁死 2.0（同质化原油但供给专营）｜多幕 S 曲线 2.0｜治理执行 3.0｜经营杠杆 FCF 4.0｜5–10 年稳健赔率 4.0" },
            { label: "止损红线 1：深度过剩", value: "布伦特连 2 季 <$58 + 价格战", note: "若 OPEC+ 爆发全面份额价格战致油价持续跌破 $58，无条件重估盈利下限" },
            { label: "止损红线 2：成本/储量恶化", value: "作业费 >$9.5 / 替代率 <100%", note: "剔除暴利税与汇率后桶油作业费连 2 季 >$9.5，或 1P 储量替代率跌破 100%" },
            { label: "止损红线 3 & 4：CapEx & 派息", value: "CapEx >¥1,500 亿 / 派息 <45%", note: "无对应产量的盲目高价并购（重演 2013 尼克森），或违背 45% 书面派息承诺" },
            { label: "止损红线 5：圭亚那次级制裁", value: "美方实质禁止美企合资分成", note: "若制裁从金融投资禁令升级至实质切断圭亚那合作分成，立即无条件清仓" },
            { label: "未来 12 个月催化剂", value: "2027.01 – 2027 H2", note: "1 月 2027 战略指引（验 8.1–8.3 亿桶目标）→ 3 月年报末期息（HK$0.79–0.85 抢权）→ 4/8 前集团余下 ¥13.5 亿+ 增持收官 → H2 圭亚那 Uaru 倒计时" },
            { label: "产业链 10x 候选雷达", value: "深海机器人 · 海工 · 浮式风电", note: "① 深海巡检机器人/AUV（对标 Oceaneering/Kongsberg）；② 中海油服/海油工程深水出海周期；③ 漂浮式海上风电/动态海缆与 CCUS 装备" },
          ],
        },
      },
      en: {
        title: "Post-War Normal SOTP, H-Share Scenario Ruler & 6 Quarterly KPIs",
        stance: "At a cautious $75 Brent norm & post-ARO cash: H-share Base HK$28.55 (+34.0% + ~7% yield), while a $60 Bear crash limits downside to -9.8%",
        summary:
          "Never apply peak multiples to wartime profits: anchoring 2027E (820M BOE, FX 6.70) with strict deduplication—zero double-counting for 7.77B BOE reserves, adding only Post-ARO excess cash (¥148.7B) and 0.6x-discounted associates (¥23.1B)—reveals textbook asymmetric risk-reward in H-shares.",
        formula: {
          title: "2027E Strict Deduplicated SOTP Formula (Post-ARO Basis, 47.53B Shares)",
          expression: "SOTP = 2027E Pure E&P NI × Fair P/E + Post-ARO Excess Cash (¥148.65B) + Associates Haircut (¥23.14B)",
          variables: [
            { symbol: "¥990.0B", meaning: "Base E&P core ($75 Brent NI ¥132.0B × 7.5x; 7.77B BOE reserves monetize via P&L—never double-counted)" },
            { symbol: "¥148.65B", meaning: "Post-ARO free excess cash (¥336.33B gross cash − ¥66.70B debt − ¥120.98B statutory offshore ARO)" },
            { symbol: "¥23.14B", meaning: "Long-term equity investments (¥38.57B post-Q3 write-down) valued at 0.6x; FY25 equity income was negative (zero overlap)" },
            { symbol: "HK$28.55", meaning: "Base equity ¥1,161.8B ÷ 47.53B shares = ¥24.44 (HK$28.55 at 0.8561: +34.0% vs H-share, -19.2% vs A-share)" },
          ],
          note: "FY26E net profit (~¥156B) at ≥45% payout less HK$0.94 interim implies a HK$0.79–$0.85 final dividend in March 2027 (~8.1% full-year gross yield).",
        },
        scenarios: {
          caption: "12-Month H-Share (00883.HK) Target Price Ruler (anchored to Dec 7, 2026 close HK$21.30 on 47.53B shares)",
          cards: [
            {
              tag: "Bull Case",
              title: "Stagflation & tight inventories hold Brent at $90/bbl",
              headline: "HK$38.46 / sh",
              tone: "bull",
              range: {
                min: 34,
                max: 40.5,
                scaleMax: 42,
                baseline: 21.3,
                baselineLabel: "H Spot HK$21.30",
                unit: "HK$",
              },
              metrics: [
                { label: "2027E Attributable NI", value: "¥163.9B" },
                { label: "Core P/E / SOTP Cap", value: "8.5x / ¥1,565.0B" },
                { label: "RMB Equivalent", value: "¥32.93 (A +8.9%)" },
                { label: "H Upside + Yield", value: "+80.6% (+8.5%)" },
              ],
              premise: "Chronic upstream under-investment and Middle East friction sustain $90 Brent while tax-free South American output grows.",
              verdict: "Earnings and multiple expansion—ultimate inflation & geopolitical armor for tech portfolios.",
            },
            {
              tag: "Base Case",
              title: "Wartime premium fades; Brent normalizes to $75/bbl",
              headline: "HK$28.55 / sh",
              tone: "base",
              range: {
                min: 25.5,
                max: 31.5,
                scaleMax: 42,
                baseline: 21.3,
                baselineLabel: "H Spot HK$21.30",
                unit: "HK$",
              },
              metrics: [
                { label: "2027E Attributable NI", value: "¥132.0B" },
                { label: "Core P/E / SOTP Cap", value: "7.5x / ¥1,161.8B" },
                { label: "RMB Equivalent", value: "¥24.44 (A -19.2%)" },
                { label: "H Upside + Yield", value: "+34.0% (+6.9%)" },
              ],
              premise: "820M BOE 2027 output at a normalized $75 Brent as China's windfall levy steps down sharply to cushion earnings.",
              verdict: "Class-B compounder targeting 1.8x–2.2x over 5 years (13%–17% IRR with reinvested dividends).",
            },
            {
              tag: "Bear Case",
              title: "Global slump & glut crash Brent -33% to $60/bbl",
              headline: "HK$19.21 / sh",
              tone: "bear",
              range: {
                min: 17,
                max: 21,
                scaleMax: 42,
                baseline: 21.3,
                baselineLabel: "H Spot HK$21.30",
                unit: "HK$",
              },
              metrics: [
                { label: "2027E Attributable NI", value: "¥93.8B" },
                { label: "Core P/E / SOTP Cap", value: "6.5x / ¥781.5B" },
                { label: "RMB Equivalent", value: "¥16.44 (A -45.6%)" },
                { label: "H Risk (Flat w/ Div)", value: "-9.8% (+4.9% div)" },
              ],
              premise: "Brent drops below US shale breakevens to $60, yet zero windfall tax + ¥148.7B Post-ARO cash anchor the floor.",
              verdict: "H-shares roughly break even with dividends; A-shares face a -45.6% premium unwind.",
            },
          ],
          gauges: {
            title: "6 Mandatory Quarterly KPI Gauges",
            items: [
              { index: "01", label: "Output & Overseas Mix", signal: "2026 target 780–800M BOE; watch tax-free overseas mix climb toward 32%–35%" },
              { index: "02", label: "Ex-Tax / Ex-FX Opex", signal: "Verify domestic opex stays <$7.5/bbl ($6.75 in FY25)" },
              { index: "03", label: "FCF Dividend Coverage", signal: "Require FCF / annual cash dividends ≥ 1.3x to secure the ≥45% floor" },
              { index: "04", label: "Impairments & LT Inv", signal: "Confirm Q3's ¥7.24B overseas write-down was a one-time clean-out" },
              { index: "05", label: "ARO & Post-ARO Cash", signal: "Track steady expansion of the ¥148.65B post-ARO net cash fortress" },
              { index: "06", label: "A/H Spread & Connect", signal: "Stay 100% in H-shares when A/H premium >30%; watch for H buyback catalyst" },
            ],
          },
        },
        appendix: {
          title: "6-Gene Scorecard (19.0/30), 5 Hard Kill Switches, Catalysts & Supply Radar",
          intro: "Objective Class-B ballast audit (use H-share dividends to fund Class-A disruptors, never chase overpriced A-shares):",
          items: [
            { label: "Great Company 6 Genes", value: "19.0 / 30 (Class B)", note: "Cost Cliff 4.0 | Ecosystem 2.0 (commodity, statutory supply) | Multi-Act TAM 2.0 | Governance 3.0 | FCF Leverage 4.0 | 5–10Y Payoff 4.0" },
            { label: "Kill Switch 1: Deep Glut", value: "Brent <$58 for 2Q + Price War", note: "OPEC+ market-share war holding Brent below $58 forces full floor re-underwriting" },
            { label: "Kill Switch 2: Cost / Reserve", value: "Opex >$9.5 / Replace <100%", note: "Ex-tax/ex-FX opex >$9.5/bbl for 2Q or 1P reserve replacement drops below 100%" },
            { label: "Kill Switch 3 & 4: CapEx & Div", value: "CapEx >¥150B / Payout <45%", note: "Disciplined CapEx breaks via overpriced M&A, or annual payout breaches 45% floor" },
            { label: "Kill Switch 5: Guyana Sanctions", value: "Secondary Ban on US JVs", note: "If US sanctions escalate from equity bans to blocking Exxon/Chevron Guyana revenue sharing, exit immediately" },
            { label: "Next 12M Catalysts", value: "Jan 2027 – 2027 H2", note: "Jan 2027 strategy (810–830M BOE target) → Mar final div (HK$0.79–0.85) → Apr 8 parent ¥1.35B+ buy deadline → H2 Guyana Uaru countdown" },
            { label: "Adjacent 10x Radar", value: "Subsea AUV · Offshore · Wind", note: "1) Subsea inspection robotics/AUVs (Oceaneering/Kongsberg); 2) COSL/COOEC deepwater cycle; 3) Floating offshore wind, dynamic cables & CCUS" },
          ],
        },
      },
    },
  ],
};
