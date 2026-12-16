import type { Book } from "../types";

export const jpmBook: Book = {
  id: "jpm",
  shelf: "company",
  updated: "2026-12-10",
  frame: {
    zh: {
      title: "看懂摩根大通（NYSE: JPM），先抓这 3 个大白话问题",
      points: [
        "1. 银行正吃着高息红利，为什么老板自己反而把回购砍了超 90%？12 月 9 日美联储全票加息 0.25 个百分点到 4.00%–4.25%（10 年期美债收益率 5.0%），摩根大通赚钱效率高达 20%–21%，但股价 $312.69 已相当于有形家底的 2.78 倍（有形市净率 P/TBV 2.78 倍、2027 年市盈率 12.2 倍）——连掌舵人戴蒙都觉得不便宜，单季净回购骤降超九成。",
        "2. 它的“堡垒家底”有多硬？总资产 5.09 万亿美元，每收 100 块存款只贷出去 57 块（贷存比 57.0%），核心资本充足率（CET1）高达 13.9%；账上虽有 389 亿美元债券浮亏（占核心资本 12.8%），但远比美国银行轻得多；眼下真正压制利润的是 2027 年预计涨到 1,160–1,170 亿美元的运营费用。",
        "3. 戴蒙快交班了，现在买划算吗？2026 年 6 月公司任命 Troy Rohrbaugh（零售银行）与 Doug Petno（企业与投行）出任联席总裁、Marianne Lake 退休，明确 2028–2029 年平稳交棒。按 2.62 倍有形市净率算基准合理价 $330（只比现价高 +5.5%），手上有股可留着收息，想重仓建议等市场跌出 $240–$265 黄金买点。",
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
    title: "摩根大通（JPM）：5.0% 高利率下的全球“堡垒银行”，现价 $312.69 贵不贵？",
    stance: "全球银行界头号稳健复利股（综合评分 3.8/5.0）：有形净资产收益率 20%–21% 傲视同行，但现价相当于有形家底 2.78 倍已不便宜，基准目标 $330（+5.5%），重仓等回调到 $240–$265",
    blurb:
      "基于 2026 年 12 月 9 日收盘价 $312.69（美联储加息至 4.00%–4.25% 当日）与 Q3 财报，用大白话拆解摩根大通：① 逐项打通 509.1 亿管理口径到 501.7 亿账面利润表；② 横评美国银行、高盛、摩根士丹利、Visa、港交所看银行到底该值多少倍；③ 透视 5.09 万亿资产家底与 389 亿债券浮亏；④ 拆解戴蒙接班、回购骤降真相，给出 $220 / $330 / $390 三档目标价。",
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
        title: "一页结论：全球最稳的全能“堡垒银行”，但 2.78 倍有形市净率不算打折价",
        stance: "顶级稳健复利股（3.8/5.0）：20%–21% 有形净资产收益率与 57% 贷存比无敌，但现价 $312.69 离基准目标 $330 仅剩 +5.5%，重仓耐心等 $240–$265",
        summary:
          "12 月 9 日美联储全票加息 0.25 个百分点到 4.00%–4.25%、10 年期美债收益率站上 5.0%。在高息压力下，摩根大通再次证明自己是全球金融体系的定海神针：Q3 调整后有形净资产收益率 (ROTCE) 高达 21%，股票交易收入大涨 +49%，支付手续费达 56 亿美元（+14%）。但现价 $312.69（总市值 8,304 亿美元，有形市净率 2.78 倍、2027 年市盈率 12.2 倍）已经把这份“最安全”的溢价打得相当满。",
        points: [
          {
            judge: "核心判断一：57.0% 超低贷存比 + 13.9% 核心资本 = 银行界最强防弹衣",
            contrast: {
              left: "57.0% 贷存比",
              leftLabel: "1.58 万亿美元贷款 ÷ 2.78 万亿美元存款",
              right: "12.8% 核心资本占比",
              rightLabel: "389 亿美元债券浮亏占比（远轻于美国银行）",
            },
            anchor:
              "面对 5.0% 的高利率，摩根大通付给储户的计息存款利息平均只有 2.18%，而剔除交易部门后的净息差（NIM，放贷与揽储利差）高达 3.70%；手里债券的账面浮亏约 389 亿美元，仅占核心一级资本（3,041 亿美元）的 12.8%，远好于美国银行（1,040–1,090 亿美元浮亏）。",
            so: "利率越紧、小银行越慌，储户和企业反而越爱把钱存进摩根大通，越动荡它越稳。",
          },
          {
            judge: "核心判断二：高息也是双刃剑——明年开销涨到 1,160–1,170 亿，戴蒙自己踩了回购刹车",
            contrast: {
              left: "6.64 亿美元",
              leftLabel: "Q3 净股票回购暴降超 90%（前 9 个月 160.9 亿）",
              right: "1,160–1,170 亿美元",
              rightLabel: "2027 年运营费用指引，压制利润弹性",
            },
            anchor:
              "虽然 Q3 总股本同比缩减了 -3.06%，但单季净回购被管理层骤砍超九成到仅 6.64 亿美元（总回购 10.6 亿美元），同时主动多提了 +5.39 亿美元坏账准备金，并趁机卖掉部分浮亏债券（税前亏 6.58 亿美元）；2027 年剔除市场部后的净利息收入指引为 1,070 亿美元（增速温和），但运营开支升至 1,160–1,170 亿美元。",
            so: "连全华尔街最懂银行周期的戴蒙，都在 2.8 倍有形市净率的位置停手不回购了，普通投资者更没必要追高。",
          },
          {
            judge: "核心判断三：戴蒙 2028–2029 接班路线明朗，基准看 $330、黄金买点在 $240–$265",
            contrast: {
              left: "2028–2029 年",
              leftLabel: "两位联席总裁 Rohrbaugh 与 Petno 3 年接班过渡",
              right: "$240–$265",
              rightLabel: "2.0–2.2 倍有形市净率的黄金抄底区",
            },
            anchor:
              "2026 年 6 月 25 日，公司任命 Troy Rohrbaugh（分管零售银行）与 Doug Petno（分管企业与投行）为联席总裁、Marianne Lake 退休，明确约 3 年接班过渡期；按 2027 年每股有形净资产 $126.00 × 2.62 倍合理倍数算出的目标价（$330）与分部拆解估值（$332.9）高度一致。",
            so: "现价 $312.69 上涨空间只剩 +5.5%，老股东拿住收 2.11% 股息就行，想重仓加码耐心等市场恐慌砸出 $240–$265。",
          },
        ],
        footnotes: [
          { id: "1", text: "截至 2026-12-09 收盘 $312.69（52 周区间 $279.10–$366.50，较 8 月高点回撤 -14.7%）；期末股本 26.556 亿股（总市值 8,304 亿美元），Q3 稀释股本 26.830 亿股（8,390 亿美元）。" },
          { id: "2", text: "每股有形净资产 (TBVPS) $112.64（有形市净率 2.78 倍）、每股账面净资产 $132.30（市净率 2.36 倍）、2026/2027 预期每股盈利 $24.30 / $25.70（12.9 倍 / 12.2 倍）、年股息 $6.60（股息率 2.11%）。" },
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
        title: "全口径利润表：单季营收 509 亿美元、净赚 153 亿美元是怎么算出来的？",
        stance: "企业投行赚 82.5 亿、零售银行赚 56.7 亿、资管财富以 45% 回报率赚 18.4 亿；扣完免税调节项后分毫不差落到 153.1 亿净利润",
        summary:
          "银行财报常有两个口径：一个是管理层内部考核用的“管理口径”（把免税债券收益换算成税前），另一个是法定“账面口径 (GAAP)”。下面一张表打通摩根大通 Q3 四大业务：管理营收 $509.07 亿 − 运营费用 $272.95 亿 = 拨备前利润 $236.12 亿 − 坏账拨备 $27.43 亿 − 税费 $55.64 亿 = 净利润 $153.05 亿（每股赚 $5.57；若剔除 $4.98 亿 债券卖出亏损，调整后每股赚 $5.75）。",
        sheet: {
          caption: "Q3 2026 摩根大通四大业务及管理口径 → 账面口径全对账表（单位：亿美元，逐项核对）",
          kpis: [
            { label: "管理 / 账面营收", value: "$509.07 亿 / $501.72 亿", note: "净利息 $270.41 亿 + 非息收入 $231.31 亿", tone: "good" },
            { label: "拨备前利润 (PPNR)", value: "$236.12 亿", note: "坏账拨备 $27.43 亿 (多提 $5.39 亿)", tone: "good" },
            { label: "Q3 净利润 / 调整后", value: "$153.05 亿 / $158.03 亿", note: "每股盈利 $5.57 / 调整后 $5.75", tone: "good" },
            { label: "有形净资产收益率", value: "20% / 21%", note: "核心资本充足率 13.9% ($3,041 亿)", tone: "good" },
          ],
          headers: ["营收 / 费用 (百万美元)", "坏账拨备 / 税 (百万美元)", "净利润与业务净资产收益率"],
          rows: [
            {
              label: "企业与投资银行 (CIB)",
              badge: "第一利润支柱",
              tone: "good",
              indent: 1,
              cells: [
                { text: "$22,734 / $10,771", align: "right" },
                { text: "$663 / $3,053", align: "right" },
                { text: "$82.47 亿 (回报率 18%)", tone: "good", align: "right" },
              ],
            },
            {
              label: "零售与社区银行 (CCB)",
              indent: 1,
              cells: [
                { text: "$21,171 / $11,580", align: "right" },
                { text: "$2,026 / $1,895", align: "right" },
                { text: "$56.7 亿 (回报率 36%)", tone: "good", align: "right" },
              ],
            },
            {
              label: "资产与财富管理 (AWM)",
              badge: "45% 高回报皇冠",
              tone: "good",
              indent: 1,
              cells: [
                { text: "$6,909 / $4,358", align: "right" },
                { text: "$84 / $624", align: "right" },
                { text: "$18.43 亿 (回报率 45%)", tone: "good", align: "right" },
              ],
            },
            {
              label: "集团总部 (Corporate)",
              badge: "含 6.58 亿债亏",
              tone: "warn",
              indent: 1,
              cells: [
                { text: "$93 / $586", align: "right" },
                { text: "-$30 / -$8", align: "right" },
                { text: "-$4.55 亿 (税后债亏 $4.98 亿)", tone: "warn", align: "right" },
              ],
            },
            {
              label: "= 管理口径合计",
              rowKind: "subtotal",
              cells: [
                { text: "$50,907 / $27,295", tone: "highlight", align: "right" },
                { text: "$2,743 / $5,564", align: "right" },
                { text: "$153.05 亿 (拨备前 $236.12 亿)", tone: "highlight", align: "right" },
              ],
            },
            {
              label: "− 免税收入还原抵消 (FTE)",
              indent: 1,
              cells: [
                { text: "-$7.35 亿 营收", align: "right" },
                { text: "-$7.35 亿 税费", align: "right" },
                "营收和税费同时扣减，对最终净利润影响为 $0",
              ],
            },
            {
              label: "= 法定账面 (GAAP) 合计",
              rowKind: "total",
              cells: [
                { text: "$501.72 亿 营收", tone: "highlight", align: "right" },
                { text: "$48.29 亿 税 (24.0%)", align: "right" },
                { text: "$153.05 亿 (每股 $5.57)", tone: "highlight", align: "right" },
              ],
            },
          ],
          callout: {
            title: "三大印钞亮点：支付手续费 56 亿 (+14%) + 股票交易大涨 +49% + 资管 5.2 万亿",
            body: "企业投行板块下的全球支付业务单季创收 56 亿美元（+14%），股票交易暴增 +49%；资产与财富管理帮客户管着 5.2 万亿美元资金（客户总资产 7.9 万亿美元），轻资产赚出 45% 超高回报率，是全行最值钱的王牌。",
            tone: "tip",
          },
        },
      
        deepDives: [
          {
            "tag": "看懂银行账",
            "prompt": "银行的利润表跟普通公司完全不一样，单季净赚 $153 亿到底怎么算的？",
            "summary": "核心结论：银行赚钱公式就四步——「放贷息差 + 投行手续费」减掉「发工资运营费」等于拨备前利润，再扣掉「提前防坏账的拨备」和税金，就是真净利润。",
            "points": [
              {
                "label": "两笔大收入：吃息差和赚手续费两条腿走路",
                "value": "净利息 $270.41 亿 + 非息收入 $231.31 亿",
                "text": "光靠存贷息差不够稳，摩根大通的非息收入（投行、交易、资管手续费）几乎和利息收入平分秋色，对冲利率波动极强。"
              },
              {
                "label": "关键缓冲垫：拨备前利润 $236.12 亿",
                "value": "坏账拨备仅占 11.6%（$27.43 亿）",
                "text": "就算经济降温坏账翻倍，单季两百多亿美元的拨备前利润也能轻松兜底，Q3 还主动多提了 $5.39 亿防未然。"
              },
              {
                "label": "三大支柱齐赚钱：资管回报率高达 45%",
                "value": "投行 $82.47 亿 · 零售 $56.70 亿 · 资管 $18.43 亿",
                "text": "全行有形净资产回报率稳在 20%–21%，远超普通大银行，这是它能长期享有高市净率的根基。"
              }
            ]
          }
        ],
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
        title: "全球金融巨头横评：银行越会赚钱越贵，摩根大通 2.78 倍正好在合理线上",
        stance: "对比美国银行（1.60 倍 / 14.9% 回报）、高盛（2.18 倍 / 20.5%）与摩根士丹利（3.12 倍 / 22.6%），摩根大通现价不便宜也不离谱",
        summary:
          "金融股的标价有一条铁律：本钱赚钱效率越高，股价相对家底就越贵。不用放贷的轻资产“收费站”最贵——Visa（48%+ 净资产收益率）市盈率高达 30.5–35.8 倍，港交所（33.5% 回报率）21.5–23.3 倍；而重资产大银行组里，摩根大通凭 21% 的有形净资产收益率拿到 2.78 倍有形市净率（12.2 倍市盈率），刚好精准落在合理定价线上。",
        scatterChart: {
          caption: "美国四大银行估值坐标：调整后有形净资产收益率 (ROTCE，%) vs 有形市净率 (P/TBV，倍，2026-12-09)",
          xLabel: "调整后有形净资产收益率 (ROTCE，%)",
          xSuffix: "%",
          yLabel: "有形市净率 (P/TBV，倍)",
          ySuffix: "x",
          xMid: 18.5,
          yMid: 2.3,
          quadrants: ["高回报高溢价", "低回报偏贵区", "低回报折价区", "高回报性价比"],
          points: [
            { label: "摩根大通 ($312.69)", x: 21.0, y: 2.78, size: 100, highlight: true, note: "市值 8,304 亿美元 · 2.78 倍有形市净率 · 12.2 倍 2027 市盈率 · 核心资本 13.9%" },
            { label: "摩根士丹利 ($168.48)", x: 22.6, y: 3.12, size: 55, note: "财富管理占比高 · 3.12 倍有形市净率 · 核心资本 14.9%" },
            { label: "高盛 ($801.01)", x: 20.5, y: 2.18, size: 50, note: "投行与交易弹性大 · 约 2.18 倍有形市净率 · 核心资本 12.4%" },
            { label: "美国银行 ($46.54)", x: 14.9, y: 1.60, size: 65, note: "1,040–1,090 亿到期债券浮亏压制 · 1.60 倍有形市净率 · 核心资本 10.9%" },
          ],
        },
        appendix: {
          title: "展开对照：为什么 Visa 和港交所比银行贵 2–3 倍？",
          intro: "对比没有坏账风险的纯“收费站”平台，一眼看懂重资产银行的估值天花板：",
          items: [
            { label: "Visa ($433.56)", value: "35.8 倍 / 30.5 倍市盈率 · 48%+ 净资产收益率", note: "不放贷、没坏账，纯靠全球刷卡网络收过路费" },
            { label: "香港交易所 (HK$362.0)", value: "23.3 倍 / 21.5 倍市盈率 · 33.5% 净资产收益率", note: "垄断股票与衍生品交易结算过路费，不受经济周期坏账拖累" },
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
        title: "堡垒家底大起底：5.09 万亿资产、57% 贷存比，怎么扛住 5.0% 高利率？",
        stance: "资产端赚 4.86% 利息、存款只付 2.18%（剔除交易部净息差高达 3.70%）；就算新监管规则落地也稳超 11.5% 红线",
        summary:
          "2026 年底美国进入 4.00%–4.25% 基准利率和 5.0% 十年期国债收益率的高息时代，家底结构直接决定银行生死：摩根大通 5.09 万亿美元总资产里，握着 2.78 万亿美元存款、只放了 1.58 万亿美元贷款（贷存比仅 57.0%），账上还提前留出 321 亿美元坏账准备金（占贷款 1.66%），抗风险能力拉满。",
        compare: {
          left: {
            name: "摩根大通“堡垒家底”四大硬底牌",
            lines: [
              "总资产 5.09 万亿美元（$5.0915 万亿）：贷款 1.58 万亿 vs 存款 2.78 万亿，贷存比仅 57.0%",
              "吃息差能力强：放贷及债券平均赚 4.86%，总负债成本 2.88%、存款成本仅 2.18%，核心净息差 3.70%",
              "资本防弹衣厚：核心一级资本充足率 (CET1) 13.9%（3,041 亿美元，远超 11.5% 监管红线），扛住巴塞尔协议 III 约 +6% 增资要求游刃有余",
              "坏账垫子够厚：提前计提 321 亿美元坏账准备金（占贷款 1.66%），Q3 又主动多提 +5.39 亿美元防经济降温",
            ],
          },
          right: {
            name: "需要盯紧的四大隐忧与变量",
            lines: [
              "8,218 亿美元债券组合（可供出售 5,472 亿 + 持有到期 2,746 亿）有约 389 亿美元账面浮亏（占核心资本 12.8%，综合收益浮亏 -198 亿美元）",
              "运营费用刚性上涨：2026 年净利息收入 1,062 亿、2027 年核心净利息指引 1,070 亿，但费用升至 1,160–1,170 亿美元",
              "管理层回购踩刹车：Q3 净股票回购砍掉超 90% 到仅 6.64 亿美元，说明高层觉得当前股价不算便宜",
              "戴蒙接班过渡期：两位联席总裁 Rohrbaugh 与 Petno 已就位，预计 2028–2029 年完成三年平稳交棒",
            ],
          },
        },
      
        deepDives: [
          {
            "tag": "堡垒家底",
            "prompt": "利率飙到 5% 很多中小银行暴雷，摩根大通凭什么稳如泰山？",
            "summary": "核心结论：靠 $2.78 万亿便宜存款（成本仅 2.18%）和极低 57% 贷存比，放贷赚 4.86% 轻松吃下 3.70% 核心净息差，外加 13.9% 厚资本防弹衣。",
            "points": [
              {
                "label": "存款最便宜：只放出去一半多，流动性拉满",
                "value": "存款 $2.78 万亿 vs. 贷款 $1.58 万亿（贷存比 57%）",
                "text": "别人抢高息存款续命，摩根大通存款成本仅 2.18%；加上提前存好的 $321 亿坏账准备金，抗挤兑和抗衰退能力全美第一。"
              },
              {
                "label": "防弹衣超厚：资本充足率远超监管红线",
                "value": "核心资本充足率 13.9%（红线 11.5%）",
                "text": "账上 $3,041 亿核心一级资本，即便巴塞尔协议 III 落地要求增资 6%，依然游刃有余。"
              },
              {
                "label": "需要盯紧的两处隐忧：债券浮亏 + 停止大额回购",
                "value": "债券浮亏 ~$389 亿 · Q3 回购大砍 90% 至 $6.64 亿",
                "text": "高利率下债券账面浮亏占核心资本 12.8%，同时管理层大幅减少股票回购，侧面说明高层觉得当前 $312 股价不算便宜。"
              }
            ]
          }
        ],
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
        title: "三档目标价标尺、$240–$265 黄金抄底区与 5 条风控红线",
        stance: "基准目标 $330（+5.5%，与拆业务估值 $332.9 吻合）；现价留底仓收息，重仓耐心等 $240–$265 黄金买点",
        summary:
          "给银行股估值，最实在的尺子是“每股有形家底 × 合理市净率”：按 2027 年每股有形净资产 $126.00、要求回报率 10.0%、长期增速 3.5% 推算，2.62 倍有形市净率对应基准价 $330（和按 2027 年 655 亿美元净利润拆算出的 $332.9 几乎一致）。现价 $312.69 上涨空间只有 +5.5%，真正划算的重仓买点要等回调到 $240–$265（约 2.0–2.2 倍有形市净率）。",
        formula: {
          title: "银行股估值大白话公式（有形市净率 × 2027 年分部估值交叉验证）",
          expression: "基准目标价 = 2027 预期每股有形家底 $126.00 × 2.62 倍 = $330.12（分部估值 655 亿净利 ÷ 26.5 亿股 = $332.90）",
          variables: [
            { symbol: "$126.00", meaning: "2027 年预期每股有形净资产 (TBVPS，较 Q3 的 $112.64 稳步增厚)" },
            { symbol: "2.62 倍", meaning: "匹配 20%+ 稳定净资产回报率的合理有形市净率（按 10.0% 折现率、3.5% 永续增速算）" },
            { symbol: "$240–$265", meaning: "黄金买点区间（约 2.0–2.2 倍有形市净率）：市场恐慌暴跌时分批重仓" },
          ],
          note: "配置角色：顶级稳健复利压舱石（3.8/5.0），平时不追高、收 2.11% 股息，大跌到黄金区间闭眼捡便宜。",
        },
        scenarios: {
          caption: "未来 12–18 个月三档目标价标尺（锚定 2026-12-09 收盘价 $312.69）",
          cards: [
            {
              tag: "乐观情景 (20% 概率)",
              title: "投行上市/并购大年重启 + 零信贷危机，估值冲上 3.00 倍有形市净率",
              headline: "$390 / 股",
              tone: "bull",
              range: { min: 360, max: 405, scaleMax: 420, baseline: 312.69, baselineLabel: "现价 $312.69", unit: "$" },
              metrics: [
                { label: "2027 每股家底 / 倍数", value: "$130 / 3.00 倍" },
                { label: "潜在上涨空间", value: "+24.7%" },
              ],
              premise: "华尔街超大 IPO 与并购潮持续火爆，坏账率保持低位，监管放宽后公司重启大额回购。",
              verdict: "享受 3.0 倍稀缺平台溢价，涨破 $370 可逐步兑现部分利润。",
            },
            {
              tag: "基准情景 (55% 概率)",
              title: "高息平稳过渡 + 费用可控，2.62 倍对齐 $332.9 拆业务估值",
              headline: "$330 / 股",
              tone: "base",
              range: { min: 305, max: 350, scaleMax: 420, baseline: 312.69, baselineLabel: "现价 $312.69", unit: "$" },
              metrics: [
                { label: "2027 每股家底 / 倍数", value: "$126 / 2.62 倍" },
                { label: "潜在上涨空间", value: "+5.5%" },
              ],
              premise: "2027 年核心净利息收入 1,070 亿美元如期兑现、回报率稳守 20%，但 1,160–1,170 亿美元高费用限制估值继续拔高。",
              verdict: "现价基本合理，靠每年净资产滚雪球 + 2.11% 股息赚稳健复利。",
            },
            {
              tag: "悲观情景 (25% 概率)",
              title: "5.0% 高利率刺破商业地产/信用卡违约 + 回购停摆，跌回 1.80 倍",
              headline: "$220 / 股",
              tone: "bear",
              range: { min: 195, max: 245, scaleMax: 420, baseline: 312.69, baselineLabel: "现价 $312.69", unit: "$" },
              metrics: [
                { label: "2027 每股家底 / 倍数", value: "$122 / 1.80 倍" },
                { label: "潜在下跌风险", value: "-29.6%" },
              ],
              premise: "4.00%–4.25% 高利率拖累美国就业，信用卡和写字楼违约率跳升，银行被迫大额计提坏账。",
              verdict: "万一市场恐慌把股价砸进 $240–$265（约 2.0 倍有形家底），正是长线买进“堡垒银行”的黄金窗口。",
            },
          ],
          gauges: {
            title: "每个季度必须盯紧的 5 个核心指标与风控红线",
            items: [
              { index: "01", label: "存款成本（目前 2.18%）", signal: "紧盯 4.00%–4.25% 高利率下储户搬家速度，防止银行被迫大幅提高存款利息" },
              { index: "02", label: "实际坏账核销 (NCO)", signal: "跟踪 Q3 实际坏账核销 22.04 亿美元及信用卡、写字楼违约率有没有突破历史均值" },
              { index: "03", label: "2027 年 1,160–1,170 亿费用上限", signal: "警惕科技投入和员工薪酬继续超支，吃掉主业利润增长" },
              { index: "04", label: "13.9% 核心资本与回购开关", signal: "看核心资本安全垫是否稳固，以及管理层何时恢复每季 40–50 亿美元常规回购" },
              { index: "05", label: "戴蒙接班平稳度", signal: "观察两位联席总裁 Rohrbaugh 与 Petno 分工及核心高管团队在 2027–2028 年的稳定性" },
            ],
          },
        },
      
        deepDives: [
          {
            "tag": "银行估值尺",
            "prompt": "摩根大通这么稳，为什么现价 $312 不建议重仓追、要等 $240–$265？",
            "summary": "核心结论：买银行股核心看“有形市净率”——现价已经接近 2.62 倍合理基准价 $330（只剩 +5.5% 空间），大跌到 2.0–2.2 倍（$240–$265）再重仓才划算。",
            "points": [
              {
                "label": "两把尺子对表：有形市净率 $330 ≈ 分部估值 $332.9",
                "value": "2027 每股有形家底 $126 × 2.62 倍 = $330",
                "text": "20% 以上高回报率配 2.62 倍有形市净率合情合理，但现价 $312.69 几乎把未来一年涨幅吃干抹净。"
              },
              {
                "label": "管理层自己都在控速：Q3 回购直接砍掉九成",
                "value": "现价仅剩 +5.5% 基准空间 · 股息率 2.11%",
                "text": "连最懂自家账本的戴蒙都不愿在 2.7 倍以上大举回购，普通投资者更没必要硬追。"
              },
              {
                "label": "黄金纪律：留底仓收息，等恐慌砸坑重仓",
                "value": "黄金抄底区 $240–$265（2.0–2.2 倍市净率）",
                "text": "每逢宏观衰退恐慌或信贷风波把摩根大通砸到 2 倍出头，都是闭眼捡顶级复利压舱石的好机会。"
              }
            ]
          }
        ],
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
