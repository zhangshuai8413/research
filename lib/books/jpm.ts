import type { Book } from "../types";

export const jpmBook: Book = {
  id: "jpm",
  shelf: "company",
  updated: "2026-12-10",
  frame: {
    zh: {
      title: "读摩根大通（NYSE: JPM）先抓这三问",
      points: [
        "12/9 美联储刚 12–0 全票加息 +25 bps 至 4.00%–4.25%（10Y 美债飙至 5.0%），JPM 现价 $312.69（2.78x P/TBV / 12.2x FY27E）为何既能吃高息红利又突然把 Q3 净回购砍掉 >90%？",
        "资产端 $5.09 万亿、贷存比仅 57.0% 叠加 13.9% CET1 构筑“堡垒资产负债表”，但 $389 亿债券未实现浮亏（占 CET1 12.8%）与 FY27E $1,160–$1,170 亿费用指引正如何重塑盈利曲线？",
        "2026 年 6 月 Troy Rohrbaugh（CCB）与 Doug Petno（CIB）出任联席总裁、Marianne Lake 退休后，2028–2029 年戴蒙接班过渡期该给 2.62x Base（$330）还是等 $240–$265 黄金击球区？",
      ],
    },
    en: {
      title: "Read JPMorgan Chase (NYSE: JPM) through three questions",
      points: [
        "With the Dec 9 FOMC hiking +25 bps (12–0) to 4.00%–4.25% and 10Y UST at 5.0%, why did JPM at $312.69 (2.78x P/TBV / 12.2x FY27E) slash Q3 net buybacks by >90% to $664M despite earning 20%–21% ROTCE?",
        "How do a 57.0% loan-to-deposit ratio and 13.9% CET1 ($5.09T assets) protect JPM compared with peers, even with ~$38.9B unrealized bond losses (12.8% of CET1) and $116B–$117B FY27E expenses?",
        "Following June 2026's succession pivot (Co-Presidents Troy Rohrbaugh & Doug Petno; Marianne Lake retired), why does Base value JPM at $330 (+5.5%) while tagging $240–$265 as the golden buy zone?",
      ],
    },
  },
  zh: {
    title: "摩根大通（JPM）：5.0% 美债下的“堡垒银行”、2.78x P/TBV 与戴蒙接班标尺",
    stance: "6 基因 3.8/5.0（B 类核心复利基石）：20%–21% ROTCE 傲视同业，但 2.78x P/TBV 已充分定价高息与强势地位，Base 看 $330（+5.5%），黄金击球区 $240–$265",
    blurb:
      "基于 2026-12-09 收盘 $312.69（FOMC 加息至 4.00%–4.25% 当日）与 Q3 10-Q：零差额拆解 $509.1 亿管理口径→$501.7 亿 GAAP 利润表，同框对比 BAC/GS/MS/Visa/HKEX 五巨头，穿透 $5.09 万亿资产负债表与 $389 亿债券浮亏安全垫，剖析戴蒙接班与回购骤降真相，并给出 $220/$330/$390 三情景标尺。",
  },
  en: {
    title: "JPMorgan Chase (JPM): Fortress Balance Sheet at 5.0% Yields & 2.78x P/TBV",
    stance: "6-Gene Score 3.8/5.0 (Class B Compounder): 20%–21% ROTCE leads all global money-center banks, but 2.78x P/TBV caps near-term upside (+5.5% to $330 Base)—target $240–$265 on pullbacks",
    blurb:
      "Anchored to Dec 9's $312.69 close (FOMC hike to 4.00%–4.25%) and Q3 10-Q: zero-diff $50,907M Managed → $50,172M GAAP P&L, 5-peer scatter vs BAC/GS/MS/Visa/HKEX, $5.09T balance sheet & $38.9B bond loss compare, Dimon succession & -90% buyback cut, and $220/$330/$390 scenarios.",
  },
  chapters: [
    // 1. One-Page Verdict (thesis)
    {
      id: "verdict",
      released: true,
      layout: "thesis",
      source: "JPMorgan Chase Q3 2026 Form 10-Q、2026-12-09 FOMC 决议（4.00%–4.25%）及收盘价 $312.69",
      zh: {
        title: "一页定调：全能金融“堡垒”，但 2.78x P/TBV 并非打折击球区",
        stance: "B 类复利之王（3.8/5.0）：20%–21% ROTCE 与 57% 贷存比无敌，但现价 $312.69 仅看 $330（+5.5%），耐心等 $240–$265",
        summary:
          "在 12 月 9 日美联储全票加息 +25 bps 至 4.00%–4.25%、10 年美债收益率立于 5.0% 的高息环境下，摩根大通再次展现全球金融体系定海神针的成色：Q3 调整后 ROTCE 达 21%、股票交易同比暴增 +49%、支付手续费达 $56 亿（+14%）。但现价 $312.69（市值 $8,304 亿，P/TBV 2.78x，FY27E P/E 12.2x）已把这份“最安全堡垒”的溢价打得相当饱满。",
        points: [
          {
            judge: "核心判断一：57.0% 贷存比 + 13.9% CET1 = 银行界最强防弹衣",
            contrast: {
              left: "57.0% LDR",
              leftLabel: "$1.58T 贷款 ÷ $2.78T 存款",
              right: "12.8% CET1",
              rightLabel: "未实现债券浮亏 $38.9B 占比（远低于 BAC）",
            },
            anchor:
              "面对 5.0% 长端利率冲击，JPM 计息存款成本仅 2.18%，剔除市场部净息差（NIM）高达 3.70%；AFS+HTM 未实现浮亏约 $38.9B 仅占 CET1 资本（$304.1B）的 12.8%，远优于美国银行（$1,040–$1,090 亿 HTM 浮亏）。",
            so: "利率越紧、中小银行越慌，存款反而越向 JPM 的“堡垒资产负债表”集中。",
          },
          {
            judge: "核心判断二：高息是双刃剑——FY27E 费用升至 $1,160–$1,170 亿且 Q3 净回购骤砍 >90%",
            contrast: {
              left: "$664M",
              leftLabel: "Q3 净回购骤降 >90%（9M $16.09B）",
              right: "$116–117B",
              rightLabel: "FY27E 费用指引压制经营杠杆",
            },
            anchor:
              "Q3 稀释股本虽同比缩股 -3.06%，但单季净回购被戴蒙骤砍至仅 $664M（总回购 $1.06B），同时主动计提 +$539M 净拨备并砍掉 $658M 税前债券浮亏；FY27E 剔除市场 NII 指引 $107B 增长温和，但费用攀升至 $116B–$117B。",
            so: "当“最懂金融周期的掌舵人”自己在 2.8x P/TBV 上踩下回购刹车，散户更没有理由追高。",
          },
          {
            judge: "核心判断三：戴蒙 2028–2029 接班落子已明，锚定 $330 Base 与 $240–$265 黄金击球区",
            contrast: {
              left: "2028–2029",
              leftLabel: "Rohrbaugh + Petno 联席总裁 3 年过渡",
              right: "$240–$265",
              rightLabel: "2.0x–2.2x P/TBV 黄金买点",
            },
            anchor:
              "2026 年 6 月 25 日任命 Troy Rohrbaugh（CCB）与 Doug Petno（CIB）为联席总裁、Marianne Lake 退休，明确约 3 年接班过渡；按 FY27E TBVPS $126.00 × 2.62x（Ke=10%, g=3.5%）与 SOTP（$332.9）均指向 $330 Base。",
            so: "现价 $312.69 上行空间仅 +5.5%，适合底仓收息（2.11% 股息率），重仓加码耐心等 $240–$265。",
          },
        ],
        footnotes: [
          { id: "1", text: "截至 2026-12-09 收盘 $312.69（52 周 $279.10–$366.50，较 8 月高点回撤 -14.7%）；期末股本 2,655.6M（$830.4B），Q3 稀释股本 2,683.0M（$839.0B）。" },
          { id: "2", text: "TBVPS $112.64（2.78x P/TBV）、BVPS $132.30（2.36x P/BV）、FY26E/27E EPS $24.30 / $25.70（12.9x / 12.2x）、年度股息 $6.60（2.11%）。" },
        ],
      },
      en: {
        title: "One-Page Verdict: The Ultimate Fortress Bank—Fairly Priced at 2.78x P/TBV",
        stance: "6-Gene Score 3.8/5.0 (Class B Compounder): 20%–21% ROTCE and a 57% LDR are unmatched, yet $312.69 offers just +5.5% to $330 Base—target $240–$265 on dips",
        summary:
          "As the Dec 9 FOMC hiked +25 bps (12–0) to 4.00%–4.25% with 10Y UST at 5.0%, JPMorgan reaffirmed its fortress status: 21% adjusted ROTCE, +49% equities trading, and $5.6B Payments (+14%). Yet at $312.69 (2.78x P/TBV, 12.2x FY27E EPS), the market has already priced in most of that perfection.",
        points: [
          {
            judge: "Thesis #1: 57.0% LDR + 13.9% CET1 = the strongest balance-sheet armor in banking",
            contrast: {
              left: "57.0% LDR",
              leftLabel: "$1.58T loans ÷ $2.78T deposits",
              right: "12.8% CET1",
              rightLabel: "$38.9B bond loss vs BAC's $104B+",
            },
            anchor:
              "Interest-bearing deposit cost sits at just 2.18% with 3.70% ex-Markets NIM; ~$38.9B of AFS+HTM unrealized bond losses represent only 12.8% of $304.1B CET1—far cleaner than Bank of America.",
            so: "Higher-for-longer rates hurt weaker regionals and funnel low-cost deposits straight to JPM.",
          },
          {
            judge: "Thesis #2: Management hit the buyback brakes (-90% QoQ) as FY27E expenses rise to $116B–$117B",
            contrast: {
              left: "$664M",
              leftLabel: "Q3 net buybacks (slashed >90%)",
              right: "$116–117B",
              rightLabel: "FY27E expense guide caps leverage",
            },
            anchor:
              "JPM cut Q3 net buybacks >90% to $664M ($1.06B gross vs 9M $16.09B), built +$539M net reserves, and realized $658M pre-tax bond losses; FY27E ex-Markets NII guides to $107B while expenses climb to $116B–$117B.",
            so: "When Jamie Dimon stops buying back stock at 2.8x TBV, disciplined investors shouldn't chase either.",
          },
          {
            judge: "Thesis #3: 3-year succession clarity, $330 Base (+5.5%) & $240–$265 Golden Buy Zone",
            contrast: {
              left: "2028–2029",
              leftLabel: "Rohrbaugh + Petno Co-President track",
              right: "$240–$265",
              rightLabel: "2.0x–2.2x P/TBV Golden Buy Zone",
            },
            anchor:
              "June 25, 2026's promotion of Troy Rohrbaugh (CCB) and Doug Petno (CIB) establishes a 3-year transition. Both 2.62x FY27E TBVPS ($126.00) and SOTP ($332.9) converge at $330 Base.",
            so: "Collect the 2.11% dividend on core holdings, and save aggressive buying for $240–$265.",
          },
        ],
        footnotes: [
          { id: "1", text: "Based on Dec 9, 2026 close of $312.69 (52w $279.10–$366.50, -14.7% off Aug peak); ending shares 2,655.6M ($830.4B), Q3 diluted 2,683.0M ($839.0B)." },
          { id: "2", text: "TBVPS $112.64 (2.78x), BVPS $132.30 (2.36x), FY26E/27E EPS $24.30/$25.70 (12.9x/12.2x), annual dividend $6.60 (2.11%)." },
        ],
      },
    },

    // 2. Zero-Diff Q3 2026 Managed-to-GAAP P&L Sheet (sheet)
    {
      id: "pnl-sheet",
      released: true,
      layout: "sheet",
      source: "JPMorgan Chase Q3 2026 Form 10-Q（Managed 四大板块到 Reported GAAP 全线 0.00 差额轧平）",
      zh: {
        title: "零差额利润表：Q3 $509.1 亿管理口径→$501.7 亿 GAAP 全景穿透",
        stance: "CIB 赚 $82.5 亿、CCB 赚 $56.7 亿、AWM 以 45% ROE 赚 $18.4 亿；扣除 -$7.35 亿 FTE 调节后精确轧平 $153.1 亿净利",
        summary:
          "银行财报最容易看花眼的是“管理口径（含免税还原 FTE）”与“GAAP 报告口径”的切换。下表一表打通 JPM Q3 四大板块：Managed 营收 $50,907M − 费用 $27,295M = PPNR $23,612M − 拨备 $2,743M − 税 $5,564M = 净利润 $15,305M（$5.57 EPS，剔除 $498M 债券亏调整后为 $5.75）。",
        sheet: {
          caption: "Q3 2026 摩根大通四大板块及 Managed → GAAP 零差额表（单位：$百万，0.00 差额）",
          kpis: [
            { label: "Managed / GAAP 营收", value: "$50,907M / $50,172M", note: "NII $27,041M + NIR $23,131M", tone: "good" },
            { label: "Q3 拨备前利润 PPNR", value: "$23,612M", note: "拨备 $2,743M (净增 $539M)", tone: "good" },
            { label: "Q3 净利润 / 调整后", value: "$15,305M / $15,803M", note: "EPS $5.57 / Adj $5.75", tone: "good" },
            { label: "ROTCE / 调整后", value: "20% / 21%", note: "CET1 13.9% ($304.1B)", tone: "good" },
          ],
          headers: ["营收 / 费用 ($M)", "拨备 / 税 ($M)", "净利 ($M) 与业务 ROE"],
          rows: [
            {
              label: "企业与投行 (CIB)",
              badge: "第一利润支柱",
              tone: "good",
              indent: 1,
              cells: [
                { text: "$22,734 / $10,771", align: "right" },
                { text: "$663 / $3,053", align: "right" },
                { text: "$8,247M (18% ROE)", tone: "good", align: "right" },
              ],
            },
            {
              label: "消费者与社区 (CCB)",
              indent: 1,
              cells: [
                { text: "$21,171 / $11,580", align: "right" },
                { text: "$2,026 / $1,895", align: "right" },
                { text: "$5,670M (36% ROE)", tone: "good", align: "right" },
              ],
            },
            {
              label: "资产与财富管理 (AWM)",
              badge: "45% ROE 皇冠",
              tone: "good",
              indent: 1,
              cells: [
                { text: "$6,909 / $4,358", align: "right" },
                { text: "$84 / $624", align: "right" },
                { text: "$1,843M (45% ROE)", tone: "good", align: "right" },
              ],
            },
            {
              label: "企业中心 (Corporate)",
              badge: "含 $658M 债亏",
              tone: "warn",
              indent: 1,
              cells: [
                { text: "$93 / $586", align: "right" },
                { text: "-$30 / -$8", align: "right" },
                { text: "-$455M (税后债亏 $498M)", tone: "warn", align: "right" },
              ],
            },
            {
              label: "= Managed 合计",
              rowKind: "subtotal",
              cells: [
                { text: "$50,907 / $27,295", tone: "highlight", align: "right" },
                { text: "$2,743 / $5,564", align: "right" },
                { text: "$15,305M (PPNR $23,612M)", tone: "highlight", align: "right" },
              ],
            },
            {
              label: "− FTE 免税还原调节",
              indent: 1,
              cells: [
                { text: "-$735M 营收", align: "right" },
                { text: "-$735M 税费", align: "right" },
                "免税投资等效还原抵消，净利润影响为 $0",
              ],
            },
            {
              label: "= Reported GAAP 合计",
              rowKind: "total",
              cells: [
                { text: "$50,172M 营收", tone: "highlight", align: "right" },
                { text: "$4,829M 税 (24.0%)", align: "right" },
                { text: "$15,305M ($5.57 EPS)", tone: "highlight", align: "right" },
              ],
            },
          ],
          callout: {
            title: "亮点拆解：Payments 支付 $56 亿 (+14%) + 股票交易 +49% + AWM $5.2T AUM",
            body: "CIB 下 Payments 收入单季达 $5.6B（+14%）、股票交易大增 +49%；AWM 管理规模突破 $5.2 万亿（客户总资产 $7.9 万亿），45% ROE 成为全行估值溢价的皇冠资产。",
            tone: "tip",
          },
        },
      },
      en: {
        title: "Zero-Diff P&L: $50.91B Managed Basis to $50.17B GAAP Reconciliation",
        stance: "CIB ($8.25B), CCB ($5.67B), and AWM ($1.84B at 45% ROE) reconcile 0.00 diff after -$735M FTE adjustment to $15,305M GAAP net income",
        summary:
          "Bank P&Ls require bridging Managed (taxable-equivalent) to Reported GAAP: Managed revenue $50,907M less $27,295M expenses = $23,612M PPNR less $2,743M provisions and $5,564M tax = $15,305M NI ($5.57 EPS; $15,803M / $5.75 ex-$498M after-tax bond loss).",
        sheet: {
          caption: "Q3 2026 JPMorgan Segments & Managed → GAAP Zero-Diff Table ($M, 0.00 diff)",
          kpis: [
            { label: "Managed / GAAP Rev", value: "$50,907M / $50,172M", note: "NII $27,041M + NIR $23,131M", tone: "good" },
            { label: "Q3 PPNR", value: "$23,612M", note: "Prov $2,743M (+$539M build)", tone: "good" },
            { label: "Q3 NI / Adjusted", value: "$15,305M / $15,803M", note: "EPS $5.57 / Adj $5.75", tone: "good" },
            { label: "ROTCE / Adjusted", value: "20% / 21%", note: "CET1 13.9% ($304.1B)", tone: "good" },
          ],
          headers: ["Rev / Exp ($M)", "Prov / Tax ($M)", "Net Inc. & Segment ROE"],
          rows: [
            {
              label: "Commercial & Inv. Bank (CIB)",
              badge: "#1 Profit Engine",
              tone: "good",
              indent: 1,
              cells: [
                { text: "$22,734 / $10,771", align: "right" },
                { text: "$663 / $3,053", align: "right" },
                { text: "$8,247M (18% ROE)", tone: "good", align: "right" },
              ],
            },
            {
              label: "Consumer & Community (CCB)",
              indent: 1,
              cells: [
                { text: "$21,171 / $11,580", align: "right" },
                { text: "$2,026 / $1,895", align: "right" },
                { text: "$5,670M (36% ROE)", tone: "good", align: "right" },
              ],
            },
            {
              label: "Asset & Wealth Mgmt (AWM)",
              badge: "45% ROE Crown",
              tone: "good",
              indent: 1,
              cells: [
                { text: "$6,909 / $4,358", align: "right" },
                { text: "$84 / $624", align: "right" },
                { text: "$1,843M (45% ROE)", tone: "good", align: "right" },
              ],
            },
            {
              label: "Corporate",
              badge: "$658M Bond Loss",
              tone: "warn",
              indent: 1,
              cells: [
                { text: "$93 / $586", align: "right" },
                { text: "-$30 / -$8", align: "right" },
                { text: "-$455M ($498M AT loss)", tone: "warn", align: "right" },
              ],
            },
            {
              label: "= Managed Total",
              rowKind: "subtotal",
              cells: [
                { text: "$50,907 / $27,295", tone: "highlight", align: "right" },
                { text: "$2,743 / $5,564", align: "right" },
                { text: "$15,305M (PPNR $23,612M)", tone: "highlight", align: "right" },
              ],
            },
            {
              label: "− FTE Adjustment",
              indent: 1,
              cells: [
                { text: "-$735M Rev", align: "right" },
                { text: "-$735M Tax", align: "right" },
                "Taxable-equivalent offset; $0 impact on bottom-line net income",
              ],
            },
            {
              label: "= Reported GAAP Total",
              rowKind: "total",
              cells: [
                { text: "$50,172M Rev", tone: "highlight", align: "right" },
                { text: "$4,829M Tax (24.0%)", align: "right" },
                { text: "$15,305M ($5.57 EPS)", tone: "highlight", align: "right" },
              ],
            },
          ],
          callout: {
            title: "Standout Drivers: $5.6B Payments (+14%), +49% Equities & $5.2T AWM AUM",
            body: "CIB Payments hit $5.6B (+14%) alongside +49% equities trading; AWM reached $5.2T AUM ($7.9T client assets) at 45% ROE.",
            tone: "tip",
          },
        },
      },
    },

    // 3. Global Financial Peers Scatter (chart: scatter)
    {
      id: "peer-scatter",
      released: true,
      layout: "chart",
      chart: "scatter",
      source: "JPMorgan、BAC、GS、MS、Visa、HKEX 截至 2026-12-09 公开估值与 ROTCE/ROE 对比",
      zh: {
        title: "全球金融六巨头象限：ROE 越高估值越贵，JPM 稳居 2.78x 合理溢价带",
        stance: "对比 BAC (1.60x / 14.9% ROTCE)、GS (2.18x / 20.5%) 与 MS (3.12x / 22.6%)，JPM 在全能银行中享有最合理的高资本回报定价",
        summary:
          "银行与金融基础设施遵循经典的“ROTCE 决定 P/TBV”铁律：资产最轻的 Visa (48%+ ROE) 享 30.5x–35.8x P/E，港交所 (33.5% ROE) 享 21.5x–23.3x P/E；重资产银行组中，JPM 凭 21% adj ROTCE 享 2.78x P/TBV（12.2x P/E），估值已精准对齐其资本回报能力。",
        scatterChart: {
          caption: "美港银行四巨头：调整后 ROTCE（横轴 %）vs. P/TBV（纵轴 x，2026-12-09）",
          xLabel: "调整后有形股本回报率 (ROTCE)",
          xSuffix: "%",
          yLabel: "市净率 (P/TBV)",
          ySuffix: "x",
          xMid: 18.5,
          yMid: 2.3,
          quadrants: ["高回报高溢价", "低回报高估区", "低回报折价区", "高回报性价比"],
          points: [
            { label: "JPM ($312.69)", x: 21.0, y: 2.78, size: 100, highlight: true, note: "$830.4B · 2.78x P/TBV · 12.2x FY27E · 13.9% CET1" },
            { label: "Morgan Stanley ($168.48)", x: 22.6, y: 3.12, size: 55, note: "财富管理高占比 · 3.12x P/TBV · 14.9% CET1" },
            { label: "Goldman Sachs ($801.01)", x: 20.5, y: 2.18, size: 50, note: "投行+交易弹性 · ~2.18x P/TBV · 12.4% CET1" },
            { label: "Bank of America ($46.54)", x: 14.9, y: 1.60, size: 65, note: "$104–109B HTM 浮亏压制 · 1.60x P/TBV · 10.9% CET1" },
          ],
        },
        appendix: {
          title: "展开核对：轻资产收费站对照组（Visa & 港交所）",
          intro: "对比无信用风险的支付与交易所平台，理解重资产银行估值上限：",
          items: [
            { label: "Visa ($433.56)", value: "35.8x / 30.5x P/E · 48%+ ROE", note: "零信贷与零存款负债压力，纯支付网络收过路费" },
            { label: "香港交易所 (HK$362.0)", value: "23.3x / 21.5x P/E · 33.5% ROE", note: "垄断现货与衍生品结算过路费，无银行周期坏账风险" },
          ],
        },
      },
      en: {
        title: "Bank Peer Quadrant: ROTCE Drives P/TBV—JPM Sits Fairly on the Line at 2.78x",
        stance: "Against BAC (1.60x / 14.9% ROTCE), GS (2.18x / 20.5%), and MS (3.12x / 22.6%), JPM trades cleanly in line with its 21% ROTCE",
        summary:
          "Financials follow a strict ROTCE-to-P/TBV slope: asset-light tollbooths like Visa (30.5x–35.8x P/E, 48%+ ROE) and HKEX (21.5x–23.3x, 33.5% ROE) command platform multiples, while money-center banks price off tangible returns—placing JPM at 2.78x P/TBV right on its 21% ROTCE line.",
        scatterChart: {
          caption: "US Money-Center Banks: Adjusted ROTCE (x, %) vs. P/TBV (y, x; Dec 9, 2026)",
          xLabel: "Adjusted ROTCE",
          xSuffix: "%",
          yLabel: "Price / Tangible Book (P/TBV)",
          ySuffix: "x",
          xMid: 18.5,
          yMid: 2.3,
          quadrants: ["High Return / Premium", "Rich / Low Return", "Value Trap / Drag", "High Return / Value"],
          points: [
            { label: "JPM ($312.69)", x: 21.0, y: 2.78, size: 100, highlight: true, note: "$830.4B · 2.78x P/TBV · 12.2x FY27E · 13.9% CET1" },
            { label: "Morgan Stanley ($168.48)", x: 22.6, y: 3.12, size: 55, note: "Wealth-heavy mix · 3.12x P/TBV · 14.9% CET1" },
            { label: "Goldman Sachs ($801.01)", x: 20.5, y: 2.18, size: 50, note: "IB + Trading torque · ~2.18x P/TBV · 12.4% CET1" },
            { label: "Bank of America ($46.54)", x: 14.9, y: 1.60, size: 65, note: "$104–109B HTM loss overhang · 1.60x P/TBV · 10.9% CET1" },
          ],
        },
        appendix: {
          title: "Asset-Light Tollbooth Comps (Visa & HKEX)",
          intro: "Why zero-credit-risk platforms trade at 2x–3x bank P/E multiples:",
          items: [
            { label: "Visa ($433.56)", value: "35.8x / 30.5x P/E · 48%+ ROE", note: "Zero balance-sheet credit risk, pure network tollbooth" },
            { label: "HKEX (HK$362.0)", value: "23.3x / 21.5x P/E · 33.5% ROE", note: "Monopoly exchange & clearing tolls with zero loan-loss cycle" },
          ],
        },
      },
    },

    // 4. Fortress Balance Sheet & Rate Mechanics (compare)
    {
      id: "fortress-rates",
      released: true,
      layout: "compare",
      source: "JPMorgan Chase Q3 2026 Form 10-Q 资产负债表与利率敏感性、FY27E 官方指引",
      zh: {
        title: "堡垒资产负债表透视：$5.09 万亿资产、57% 贷存比与 5.0% 美债抗压",
        stance: "生息资产赚 4.86%、计息存款仅付 2.18%（剔除市场 NIM 高达 3.70%）；即便 Basel III 落地也仍稳超 11.5% 监管红线",
        summary:
          "2026 年底宏观进入 4.00%–4.25% 政策利率与 5.0% 长端美债的高息新常态，资产负债表结构直接决定银行生死：JPM $5,091.5B 总资产中存款达 $2,780.8B、贷款仅 $1,584.6B（57.0% 超低贷存比），叠加 $32.1B 坏账拨备覆盖（1.66% 贷款），稳如磐石。",
        compare: {
          left: {
            name: "JPM 堡垒资产负债表硬底牌",
            lines: [
              "总资产 $5,091,545M：贷款 $1,584.6B vs 存款 $2,780.8B（LDR 仅 57.0%）",
              "息差护城河：生息率 4.86%、计息负债 2.88%、存款成本仅 2.18%，ex-Markets NIM 3.70%",
              "资本充足率：CET1 13.9%（$304.1B vs 11.5% 监管底线），抗 Basel III 增资约 +6% 游刃有余",
              "坏账安全垫：ACL 拨备 $32.1B（占贷款 1.66%），Q3 净增拨备 +$539M 提前防衰退",
            ],
          },
          right: {
            name: "高息浮亏、费用通胀与接班变量",
            lines: [
              "证券组合 $821.8B（AFS $547.2B + HTM $274.6B）：未实现浮亏 ~$38.9B（12.8% CET1，AOCI -$19.8B）",
              "费用刚性上行：FY26E NII $106.2B，FY27E ex-Markets NII $107B vs 费用升至 $116–$117B",
              "回购骤降信号：Q3 净回购砍掉 >90% 至 $664M，等待更高性价比或监管终稿",
              "戴蒙接班周期：Rohrbaugh & Petno 出任联席总裁，预计 2028–2029 完成三年交棒",
            ],
          },
        },
      },
      en: {
        title: "Fortress Balance Sheet: $5.09T Assets, 57% LDR & 5.0% Yield Resilience",
        stance: "Earning assets yield 4.86% vs. 2.18% deposit cost (3.70% ex-Markets NIM); 13.9% CET1 easily absorbs ~6% Basel III inflation",
        summary:
          "With Fed funds at 4.00%–4.25% and 10Y UST at 5.0%, balance-sheet structure separates compounders from traps: JPM holds $2,780.8B deposits against $1,584.6B loans (57.0% LDR) and ~$32.1B ACL reserves (1.66% of loans) inside $5,091.5B total assets.",
        compare: {
          left: {
            name: "JPM Fortress Balance-Sheet Pillars",
            lines: [
              "$5,091.5B assets: $1,584.6B loans vs $2,780.8B deposits (57.0% LDR)",
              "Rate spread: 4.86% asset yield vs 2.18% ib-deposit cost (2.48% NIM / 3.70% ex-Markets)",
              "Capital wall: 13.9% CET1 ($304.1B vs 11.5% min), absorbing ~+6% Basel III endgame",
              "Credit cushion: ~$32.1B ACL (1.66% loans) after +$539M Q3 net reserve build",
            ],
          },
          right: {
            name: "Bond Marks, Expense Inflation & Succession",
            lines: [
              "$821.8B securities (AFS $547.2B + HTM $274.6B): ~$38.9B unrealized loss (12.8% CET1, AOCI -$19.8B)",
              "Cost curve: FY26E NII $106.2B & FY27E ex-Markets NII $107B vs $116B–$117B expenses",
              "Buyback discipline: Q3 net buybacks cut >90% to $664M (vs $16.09B 9M)",
              "Dimon succession: Co-Presidents Rohrbaugh & Petno set for 2028–2029 transition",
            ],
          },
        },
      },
    },

    // 5. Three-Scenario Valuation Ruler & Golden Buy Zone (scenarios)
    {
      id: "valuation",
      released: true,
      layout: "scenarios",
      source: "JPMorgan Chase ROE-P/TBV（Ke=10%, g=3.5%）+ SOTP（$332.9）、三情景标尺（$220/$330/$390）",
      zh: {
        title: "ROE-P/TBV 估值标尺、$240–$265 黄金击球区与 Kill Switch",
        stance: "基准 $330（+5.5%，对齐 SOTP $332.9），6 基因 3.8/5.0；现价持股收息，重仓等 $240–$265 黄金击球区",
        summary:
          "对银行股最诚实的标尺是“有形净资产 × 可持续 ROTCE”：按 FY27E TBVPS $126.00、Ke=10.0%、g=3.5% 计算，2.62x P/TBV 对应 $330 Base（与 2027E 净利 $65.5B / 2.65B 股 SOTP $332.9 高度收敛）。现价 $312.69 上行空间仅 +5.5%，真正具备高赔率的重仓击球区在 $240–$265（2.0x–2.2x P/TBV）。",
        formula: {
          title: "银行股黄金估值公式（ROE-P/TBV 与 2027E SOTP 交叉验证）",
          expression: "Base 目标价 = FY27E TBVPS $126.00 × 2.62x = $330.12（SOTP 2027E NI $65.5B ÷ 2.65B 股 = $332.90）",
          variables: [
            { symbol: "$126.00", meaning: "FY27E 每股有形净资产 TBVPS（较 Q3 $112.64 稳步增厚）" },
            { symbol: "2.62x", meaning: "基于 20%+ 可持续 ROTCE、Ke=10.0%、g=3.5% 的公允 P/TBV 倍数" },
            { symbol: "$240–$265", meaning: "黄金击球区（~2.0x–2.2x P/TBV）：宏观恐慌砸出时分批重仓买入" },
          ],
          note: "配置定位：B 类高确定性核心复利基石（6 基因 3.8/5.0），不追高、跌到黄金击球区闭眼捡筹码。",
        },
        scenarios: {
          caption: "12–18 个月目标价区间标尺（锚定 2026-12-09 收盘 $312.69）",
          cards: [
            {
              tag: "乐观情景 Bull (20%)",
              title: "投行 IPO/并购大年重启 + 零信贷危机，P/TBV 扩张至 3.00x",
              headline: "$390 / 股",
              tone: "bull",
              range: { min: 360, max: 405, scaleMax: 420, baseline: 312.69, baselineLabel: "现价 $312.69", unit: "$" },
              metrics: [
                { label: "FY27E TBVPS / P/TBV", value: "$130 / 3.00x" },
                { label: "潜在上行空间", value: "+24.7%" },
              ],
              premise: "资本市场活跃度延续（如超大 IPO 与并购潮），信贷拨备保持低位且监管放宽回购。",
              verdict: "享 3.0x 稀缺平台溢价，适合在 >$370 逐步兑现超额估值部分。",
            },
            {
              tag: "基准情景 Base (55%)",
              title: "高息平滑过渡 + 费用可控，2.62x P/TBV 对齐 $332.9 SOTP",
              headline: "$330 / 股",
              tone: "base",
              range: { min: 305, max: 350, scaleMax: 420, baseline: 312.69, baselineLabel: "现价 $312.69", unit: "$" },
              metrics: [
                { label: "FY27E TBVPS / P/TBV", value: "$126 / 2.62x" },
                { label: "潜在上行空间", value: "+5.5%" },
              ],
              premise: "FY27E ex-Markets NII $107B 兑现、ROTCE 稳守 ~20%，但 $116B–$117B 费用压制额外重估。",
              verdict: "现价基本公允，靠每年净资产增厚 + 2.11% 股息赚稳健复利。",
            },
            {
              tag: "悲观情景 Bear (25%)",
              title: "5.0% 高息刺破商业地产/消费信贷 + 回购停摆，回归 1.80x",
              headline: "$220 / 股",
              tone: "bear",
              range: { min: 195, max: 245, scaleMax: 420, baseline: 312.69, baselineLabel: "现价 $312.69", unit: "$" },
              metrics: [
                { label: "FY27E TBVPS / P/TBV", value: "$122 / 1.80x" },
                { label: "潜在回撤风险", value: "-29.6%" },
              ],
              premise: "4.00%–4.25% 政策利率引发美国失业率与信用卡违约跳升，被迫大额计提拨备。",
              verdict: "一旦被宏观恐慌砸到 $240–$265（~2.0x），正是长线买“堡垒银行”的黄金机会。",
            },
          ],
          gauges: {
            title: "每季必盯 5 项核心 KPI & Kill Switch",
            items: [
              { index: "01", label: "净息差与存款成本 (2.18%)", signal: "盯紧 4.00%–4.25% 利率下存款搬家速度，防计息存款成本失控跳升" },
              { index: "02", label: "信贷坏账与拨备 (NCO)", signal: "监测 Q3 NCO $2,204M 及信用卡/商用地产违约率是否突破历史均值" },
              { index: "03", label: "FY27E $116–117B 费用纪律", signal: "警惕技术与薪酬费用继续超支吞噬 PPNR 增长" },
              { index: "04", label: "CET1 与回购重启开关", signal: "跟踪 13.9% CET1 缓冲及管理层何时恢复单季 $4B–$5B+ 常规回购" },
              { index: "05", label: "戴蒙接班平稳度", signal: "观察 Rohrbaugh & Petno 分工及高层团队在 2027–2028 年稳定性" },
            ],
          },
        },
      },
      en: {
        title: "ROE-P/TBV Valuation Ruler, $240–$265 Golden Buy Zone & Kill Switches",
        stance: "Base $330 (+5.5%, aligned with $332.9 SOTP), 6-Gene 3.8/5.0; hold for yield at spot and load aggressively at $240–$265",
        summary:
          "Banks price off tangible book and sustainable ROTCE: at FY27E TBVPS $126.00 (Ke=10.0%, g=3.5%), 2.62x P/TBV yields $330 Base—converging with SOTP ($65.5B 2027E NI / 2.65B sh = $332.9). With spot $312.69 offering +5.5% to Base, the true high-conviction buy zone sits at $240–$265 (2.0x–2.2x P/TBV).",
        formula: {
          title: "Bank Valuation Formula (ROE-P/TBV × 2027E SOTP Cross-Check)",
          expression: "Base = FY27E TBVPS $126.00 × 2.62x = $330.12 (SOTP $65.5B NI ÷ 2.65B sh = $332.90)",
          variables: [
            { symbol: "$126.00", meaning: "FY27E Tangible Book Value per Share (up from $112.64 in Q3)" },
            { symbol: "2.62x", meaning: "Fair P/TBV for 20%+ sustainable ROTCE (Ke=10.0%, g=3.5%)" },
            { symbol: "$240–$265", meaning: "Golden Buy Zone (~2.0x–2.2x P/TBV) during macro credit scares" },
          ],
          note: "Role: Class B compounder (3.8/5.0). Hold core for 2.11% yield; deploy heavy capital at $240–$265.",
        },
        scenarios: {
          caption: "12–18 Month Target Price Ruler (anchored to Dec 9, 2026 close $312.69)",
          cards: [
            {
              tag: "Bull Case (20%)",
              title: "Dealmaking boom + benign credit lift P/TBV to 3.00x",
              headline: "$390 / sh",
              tone: "bull",
              range: { min: 360, max: 405, scaleMax: 420, baseline: 312.69, baselineLabel: "Spot $312.69", unit: "$" },
              metrics: [
                { label: "FY27E TBVPS / P/TBV", value: "$130 / 3.00x" },
                { label: "Price Upside", value: "+24.7%" },
              ],
              premise: "IPO/M&A wave stays hot while credit losses stay muted and buybacks resume.",
              verdict: "Platform-like 3.0x P/TBV multiple; trim above $370.",
            },
            {
              tag: "Base Case (55%)",
              title: "Steady rate digestion + 20% ROTCE at 2.62x P/TBV ($332.9 SOTP)",
              headline: "$330 / sh",
              tone: "base",
              range: { min: 305, max: 350, scaleMax: 420, baseline: 312.69, baselineLabel: "Spot $312.69", unit: "$" },
              metrics: [
                { label: "FY27E TBVPS / P/TBV", value: "$126 / 2.62x" },
                { label: "Price Upside", value: "+5.5%" },
              ],
              premise: "$107B ex-Markets NII delivers as $116B–$117B expenses cap operating leverage.",
              verdict: "Fairly valued compounder earning tangible book growth + 2.11% yield.",
            },
            {
              tag: "Bear Case (25%)",
              title: "5.0% yields trigger credit cycle + buyback freeze → 1.80x P/TBV",
              headline: "$220 / sh",
              tone: "bear",
              range: { min: 195, max: 245, scaleMax: 420, baseline: 312.69, baselineLabel: "Spot $312.69", unit: "$" },
              metrics: [
                { label: "FY27E TBVPS / P/TBV", value: "$122 / 1.80x" },
                { label: "Downside Risk", value: "-29.6%" },
              ],
              premise: "4.00%–4.25% policy rates push up card/CRE defaults and reserve builds.",
              verdict: "A panic dip into $240–$265 (~2.0x TBV) is the prime long-term entry.",
            },
          ],
          gauges: {
            title: "5 Mandatory Quarterly KPI Gauges & Kill Switches",
            items: [
              { index: "01", label: "Deposit Beta & 2.18% Cost", signal: "Watch deposit migration under 4.00%–4.25% rates and 3.70% ex-Markets NIM" },
              { index: "02", label: "NCO & Credit Reserves", signal: "Track Q3 $2,204M NCOs and consumer/CRE delinquency trends" },
              { index: "03", label: "FY27E $116B–$117B Costs", signal: "Ensure tech/comp spend does not erode PPNR margins" },
              { index: "04", label: "13.9% CET1 & Buybacks", signal: "Watch when management resumes $4B–$5B/q net share repurchases" },
              { index: "05", label: "Succession Stability", signal: "Monitor Co-Presidents Rohrbaugh & Petno execution through 2028" },
            ],
          },
        },
      },
    },
  ],
};
