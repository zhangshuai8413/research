import type { Book } from "../types";

export const hogBook: Book = {
  id: "hog",
  shelf: "company",
  updated: "2026-12-24",
  frame: {
    zh: {
      title: "读牧原与猪周期先抓这三问（2026Q3 买方版）",
      points: [
        "9.64 元/kg 深渊猪价下亏 93 亿会不会崩：不会，百亿非现金折旧护体使 Q3 单季 OCF 反手净流入 >50 亿，且港股刚输血 105 亿港元。",
        "周期反转窗口到了吗：全国能繁母猪已跌破 3,750 万头调控线至 3,602 万头（-10.7%），滞后 10 个月指向 2027H2 反转。",
        "买 A 股还是 H 股：同股同权下 H 股（02714.HK）较 A 股折价高达 17.7%（PB 2.63x），公司 11 月正在港股持续回购。",
      ],
    },
    en: {
      title: "Three buy-side questions on Muyuan & Hogs (Q3 2026)",
      points: [
        "Will RMB 9.64/kg hog prices and a RMB 9.3B 9M loss break Muyuan: no—RMB 10B+ non-cash D&A turned Q3 OCF positive (>RMB 5B), backed by HK$10.5B IPO cash.",
        "Is the cycle trough here: national breeding sows fell −10.7% to 36.02M (below the 37.5M target), pointing to a 2H27 supply-tightening inflection.",
        "A-share or H-share: with identical economic rights, H-shares (02714.HK) trade at a 17.7% discount (2.63x P/B) while management buys back H-shares.",
      ],
    },
  },
  zh: {
    title: "牧原股份：深渊出清与 A/H 折价",
    stance: "C 类周期成本霸主 · 2027H2 反转窗口与 17.7% 港股折价",
    blurb: "11 章全量升级：-458 亿养殖屠宰内部抵消勾稽、11.4 元成本曲线、养猪大模型 1.0 与智能化调研、短债 0.46x 压测、后秦英林时代治理与止损红线。",
  },
  en: {
    title: "Muyuan Foods: Trough Capitulation & 17.7% H-Share Discount",
    stance: "Class-C Cycle Cost King · 2H27 Inflection & CapEx Pivot",
    blurb: "11 upgraded chapters: −RMB 45.8B intersegment bridge, RMB 11.4/kg cost curve, Hog AI Model 1.0 & smart farming audit, 0.46x short-debt test, post-Qin governance & Kill Switch.",
  },
  chapters: [
    {
      id: "snapshot",
      released: true,
      layout: "thesis",
      source: "牧原股份 2026 年三季报、10 月销售简报及 2026-12-03 A/H 行情",
      zh: {
        title: "核心定调：9.64 元深渊猪价与三大逆向分歧",
        stance: "C 类向 B 类演进 · 利润表巨亏不等于现金流失血",
        summary:
          "2026 年 10 月牧原商品猪均价跌至 9.64 元/kg，9M26 归母净利巨亏 93.19 亿元。但全国能繁母猪已加速跌破 3,750 万头线至 3,602 万头，叠加 H 股 17.7% 折价，周期最暗时刻正孕育高赔率窗口。",
        points: [
          {
            judge: "逆向分歧一：9M26 账面亏 93 亿，但 Q3 经营现金流反手净流入 >50 亿",
            contrast: {
              left: "−93.19 亿",
              leftLabel: "9M26 归母净利润（连亏三季）",
              right: ">+50 亿",
              rightLabel: "2026Q3 单季 OCF 净流入",
            },
            anchor: "牧原完全成本 11.4 元/kg，现金成本仅 ~10.0–10.3 元/kg；百亿级非现金折旧使现金流韧性远超利润表。",
            so: "只要猪价不长期深跌破 9.0 元现金底线，牧原就是全行业最不可能在底部出局的龙头。",
          },
          {
            judge: "逆向分歧二：9.64 元极端猪价反而是最强多头催化剂",
            contrast: {
              left: "3,602 万头",
              leftLabel: "2026Q3 全国能繁母猪存栏",
              right: "−10.7%",
              rightLabel: "同比去化（已破 3,750 万线）",
            },
            anchor: "牧原自身能繁母猪亦降至 297.4 万头（同比 -10.0%），全行业由被动扛亏转为主动去化。",
            so: "按 10 个月生猪生长周期滞后传导，2027 年下半年实质性供给收缩窗口已清晰可见。",
          },
          {
            judge: "实操错配：同股同权下 H 股较 A 股便宜 17.7%",
            contrast: {
              left: "42.95 元",
              leftLabel: "A 股 002714.SZ（PB 3.20x）",
              right: "38.00 HKD",
              rightLabel: "H 股 02714.HK（折 35.34 元 / PB 2.63x）",
            },
            anchor: "2026 年 2 月港股 IPO 募资 104.7 亿港元补血后，11 月公司正在港股真金白银持续回购。",
            so: "买 02714.HK 直接白赚 17.7% 安全垫；左侧击球区看 H 股 30–34 港元。",
          },
        ],
      },
      en: {
        title: "Executive Thesis: RMB 9.64 Trough & Three Variant Calls",
        stance: "Class-C Evolving Toward B · P&L Loss ≠ Cash Bleed",
        summary:
          "Oct 2026 hog prices hit RMB 9.64/kg, pushing Muyuan to a RMB 9.32B 9M26 loss. Yet national breeding sows have broken below 37.5M to 36.02M (−10.7%), opening an asymmetric 2H27 inflection via H-shares at a 17.7% discount.",
        points: [
          {
            judge: "Variant #1: RMB 9.3B 9M loss, yet Q3 OCF swung to >+RMB 5B",
            contrast: {
              left: "−RMB 9.32B",
              leftLabel: "9M26 net loss (3 straight quarters)",
              right: ">+RMB 5.0B",
              rightLabel: "Q3 2026 operating cash inflow",
            },
            anchor: "Full cost fell to RMB 11.4/kg with cash cost ~10.0–10.3/kg; RMB 10B+ annual D&A cushions cash flow.",
            so: "Unless spot holds well below RMB 9.0/kg, Muyuan is the last producer to break at the trough.",
          },
          {
            judge: "Variant #2: Extreme RMB 9.64 prices are the strongest bull catalyst",
            contrast: {
              left: "36.02M",
              leftLabel: "Q3 2026 national breeding sows",
              right: "−10.7%",
              rightLabel: "YoY drop (below 37.5M target)",
            },
            anchor: "Muyuan cut its own sows −10% YoY to 2.97M as industry losses force active herd liquidation.",
            so: "With a 10-month biological lag, meaningful supply tightening lands in 2H27.",
          },
          {
            judge: "Execution edge: H-shares trade 17.7% cheaper for identical rights",
            contrast: {
              left: "RMB 42.95",
              leftLabel: "A-share 002714.SZ (3.20x P/B)",
              right: "HK$38.00",
              rightLabel: "H-share 02714.HK (~RMB 35.34 / 2.63x)",
            },
            anchor: "After raising HK$10.47B in its Feb 2026 HK IPO, Muyuan actively repurchased H-shares in Nov 2026.",
            so: "Buying 02714.HK captures a 17.7% margin of safety; prime entry zone HK$30–34.",
          },
        ],
      },
    },
    {
      id: "bridge",
      released: true,
      layout: "bridge",
      source: "牧原股份 2025 年报分部营收与内部抵消披露（严格零差额勾稽）",
      zh: {
        title: "养殖-屠宰内部抵消合并口径对齐（−457.8 亿）",
        stance: "屠宰首次年度盈利，但绝大部分生猪来自内部调拨，严防虚增营收",
        summary:
          "牧原垂直一体化模式下，屠宰分部 2025 年暴增 86.3% 至 452.28 亿并首次盈利，但合并报表必须扣减高达 457.79 亿元的内部销售抵消（占合并总营收 31.76%）。",
        bridge: {
          caption: "2025 全年合并营收合并口径对齐（单位：亿元，差额 = 0.00）",
          steps: [
            {
              label: "生猪养殖分部",
              value: 140200,
              kind: "base",
              display: "1,402.00 亿",
              note: "2025 出栏 7,798.1 万头（全国占比 10.83%），全年完全成本 ~12.0 元/kg。",
            },
            {
              label: "屠宰肉食分部",
              value: 45228,
              kind: "add",
              display: "+452.28 亿",
              note: "同比 +86.32%，屠宰 2,866.3 万头（+128.9%），2025 首次实现年度盈利。",
            },
            {
              label: "其他业务收入",
              value: 4496,
              kind: "add",
              display: "+44.96 亿",
              note: "部分原料贸易及副产品销售。",
            },
            {
              label: "减：内部销售抵消",
              value: -45779,
              kind: "sub",
              display: "−457.79 亿",
              note: "核心排雷：养殖板块向内部屠宰厂调拨生猪的关联抵消，占合并营收 31.76%。",
            },
            {
              label: "合并营业总收入",
              value: 144145,
              kind: "total",
              display: "1,441.45 亿",
              note: "1,402.00 + 452.28 + 44.96 − 457.79 = 1,441.45 亿（2025 归母净利 154.87 亿）。",
            },
          ],
        },
      },
      en: {
        title: "Farming-to-Slaughter Zero-Diff Bridge (−RMB 45.8B)",
        stance: "Slaughter turned profitable in 2025, but almost all hogs are internal",
        summary:
          "Under vertical integration, slaughter revenue jumped +86.3% to RMB 45.23B in 2025 and turned profitable for the first time—yet consolidated reporting eliminates RMB 45.78B (31.76% of total rev) in internal hog transfers.",
        bridge: {
          caption: "FY2025 consolidated revenue zero-diff bridge (RMB bn, diff = 0.00)",
          steps: [
            {
              label: "Hog Farming",
              value: 140200,
              kind: "base",
              display: "140.20B",
              note: "77.98M hogs sold (10.83% China share); FY25 full cost ~RMB 12.0/kg.",
            },
            {
              label: "Slaughter & Meat",
              value: 45228,
              kind: "add",
              display: "+45.23B",
              note: "+86.32% YoY; 28.66M hogs slaughtered (+128.9%), first full-year profit.",
            },
            {
              label: "Other Revenue",
              value: 4496,
              kind: "add",
              display: "+4.50B",
              note: "Feed trading and by-products.",
            },
            {
              label: "Less: Eliminations",
              value: -45779,
              kind: "sub",
              display: "−45.78B",
              note: "Key audit item: internal hog sales from farms to slaughterhouses (31.76% of rev).",
            },
            {
              label: "Consolidated Rev",
              value: 144145,
              kind: "total",
              display: "144.15B",
              note: "140.20 + 45.228 + 4.496 − 45.779 = 144.145B (FY25 net profit RMB 15.49B).",
            },
          ],
        },
      },
    },
    {
      id: "cycle",
      released: true,
      layout: "mermaid",
      source: "农业农村部 2026Q3 能繁母猪存栏数据 & 牧原 2026.10 销售简报",
      zh: {
        title: "周期出清拓扑：从 9.64 元深渊到 2027H2 反转",
        stance: "能繁跌破 3,750 万线 + 牧原现金成本护盾 = 典型底部出清剧本",
        summary:
          "生猪供给受制于 10 个月刚性生物生长周期。2026Q3–Q4 全行业深度失血迫使能繁存栏同比大降 10.7%，而牧原凭借 11.4 元完全成本与港股补血稳坐钓鱼台。",
        mermaid: {
          title: "2026 底部出清 → 2027H2 供给收缩传导拓扑",
          caption: "极端低价倒逼高成本产能退出，叠加 10 个月刚性生物生长滞后，牧原以 11.4 元成本护盾跨越深渊并在反转期兑现高分红",
          code: `flowchart LR
  S1["<b>① 9.64元深渊</b><br/>头均亏 200–500元"] -->|"高成本退出"| S2["<b>② 能繁去化</b><br/>3,602万头 (-10.7%)"]
  S2 -->|"10个月生物滞后"| S3["<b>③ 2027H2 反转</b><br/>牧原 +91亿/元弹性"]
  S3 -->|"CapEx <100亿"| S4["<b>④ 现金牛分红</b><br/>40% 分红率"]
  S4 -.->|"盈利后行业补栏"| S1

  class S1,S2 risk
  class S3 core
  class S4 growth`,
          callout: {
            title: "注意 PSY 提升的效率折扣",
            body: "行业平均 PSY 已达 23+、头部达 30，意味着同等母猪能产更多肥猪，因此 3,602 万头对应猪价反转斜率会比 2019–2020 温和，更应赚“估值+温和复苏”而非幻想暴涨。",
            tone: "info",
          },
        },
      },
      en: {
        title: "Cycle Clearing Topology: From RMB 9.64 Trough to 2H27",
        stance: "Sows below 37.5M + cash-cost shield = textbook trough setup",
        summary:
          "Hog supply obeys a rigid 10-month biological lag. Deep industry losses in 2H26 cut national sows −10.7% YoY, while Muyuan's RMB 11.4/kg cost and HK IPO cash let it outlast weaker rivals.",
        mermaid: {
          title: "2026 Trough Capitulation → 2H27 Supply Contraction Topology",
          caption: "Deep spot losses force high-cost exits with a rigid 10-month biological lag, letting Muyuan's RMB 11.4/kg cost floor harvest recovery cash into dividends",
          code: `flowchart LR
  S1["<b>1. RMB 9.64 Trough</b><br/>Loses RMB 200–500/hog"] -->|"High-cost exits"| S2["<b>2. Sow Liquidation</b><br/>36.02M (-10.7% YoY)"]
  S2 -->|"10-month lag"| S3["<b>3. 2H27 Inflection</b><br/>Muyuan +9.1B/RMB"]
  S3 -->|"CapEx <10B"| S4["<b>4. Cash Cow Payout</b><br/>40% Dividend"]
  S4 -.->|"Profits trigger restocking"| S1

  class S1,S2 risk
  class S3 core
  class S4 growth`,
          callout: {
            title: "Adjust for Higher PSY Efficiency",
            body: "Higher industry PSY (23+ avg, ~30 at top farms) means fewer sows supply more pork, capping extreme price spikes—underwrite moderate normalization rather than a 2019-style boom.",
            tone: "info",
          },
        },
      },
    },
    {
      id: "cost",
      released: true,
      layout: "chart",
      chart: "bar",
      values: [10.3, 11.4, 12.3, 13.2, 15.5],
      source: "牧原 2026.10 完全成本 11.4 / 现金成本 10.3 元/kg；同业与散户公开区间估算",
      zh: {
        title: "完全成本曲线分位：牧原 11.4 元断层领先",
        stance: "相对行业均值拥有 1.5–2.5 元/kg（180–300 元/头）超额成本剪刀差",
        summary:
          "2026 年 10 月牧原完全成本降至 11.4 元/kg、现金成本约 10.3 元/kg（2025 年降本 2 元中 2/3 来自 AI 养猪大模型与内部效率挖潜）。按 7,600 万头出栏计，每公斤 2 元成本差即 ~180 亿元/年超额利润垫。",
        categories: ["牧原现金成本", "牧原完全成本", "温氏/德康", "新希望/二线", "高成本散户"],
        seriesName: "养殖成本（元 / 公斤）",
        suffix: "",
        deepDives: [
          {
            "tag": "成本护城河",
            "prompt": "养猪明明是周期红海，牧原凭什么每公斤比同行少花 1.5 到 2.5 元？这笔优势有多大？",
            "summary": "核心结论：2026 年 10 月牧原完全成本已压到 ¥11.4/公斤、现金成本约 ¥10.3/公斤，比行业平均每头猪少花 ¥180–300——按年出栏 7,600 万头算，仅成本差一年就能多出约 ¥180 亿的利润安全垫。",
            "points": [
              {
                "label": "微利期的绝对碾压：别人亏钱时它还能保本微利",
                "value": "完全成本 ¥11.4/kg vs 现金成本 ~¥10.3/kg",
                "text": "猪价跌到 11–12 元区间时，高成本猪企持续失血被迫去产能，而牧原只要猪价高于 ¥10.3/kg 的现金成本线，每卖一头猪依然在往账上回流现金。"
              },
              {
                "label": "规模乘数：每公斤 2 元优势 = 180 亿元利润护城河",
                "value": "7,600 万头 × ¥2/kg × ~120kg ≈ ¥180 亿/年",
                "text": "这种靠自繁自养一体化、疫病防控和育种体系磨出来的工业化效率差，在周期反转时会以极高弹性直接兑现为超额利润。"
              }
            ]
          }
        ],
      },
      en: {
        title: "Industry Cost Curve: Muyuan Leads at RMB 11.4/kg",
        stance: "RMB 1.5–2.5/kg (RMB 180–300/hog) structural cost advantage",
        summary:
          "Oct 2026 full cost reached RMB 11.4/kg with cash cost ~10.3/kg (two-thirds of 2025's RMB 2/kg cut came from internal AI/efficiency gains). Across 76M hogs, a RMB 2/kg edge equals ~RMB 18B/yr in excess profit buffer.",
        categories: ["Muyuan Cash", "Muyuan Full", "Wens/Dekon", "New Hope/Mid", "Backyard"],
        seriesName: "Farming Cost (RMB / kg)",
        suffix: "",
      },
    },
    {
      id: "peers",
      released: true,
      layout: "sheet",
      source: "各公司 2026 年三季报/中报及 2026 年 12 月初公开市值快照",
      zh: {
        title: "同行横向对标：国内养猪四强 + 全球巨头万洲",
        stance: "牧原成本最低但短债偏重；万洲 7x P/E 敲响成熟期估值警钟",
        summary:
          "对比轻资产“公司+农户”标杆温氏、高杠杆的新希望与德康，以及全球最大猪肉商万洲国际（双汇+Smithfield）：牧原重资产成本护城河最深，但成熟期估值中枢需向 10x–13x 常态 P/E 理性靠拢。",
        sheet: {
          caption: "生猪养殖四强 + 全球龙头万洲国际核心指标对标（2026-12）",
          kpis: [
            { label: "牧原完全成本", value: "11.4 元/kg", note: "全行业第一梯队地板", tone: "good" },
            { label: "温氏 Q3 单季亏损", value: "−5.96 亿", note: "轻资产+黄羽鸡缓冲", tone: "good" },
            { label: "新希望 / 德康负债率", value: "69.7%", note: "周期底部财务高压", tone: "bad" },
            { label: "万洲国际 TTM P/E", value: "7.0x–7.2x", note: "成熟猪肉巨头估值锚", tone: "warn" },
          ],
          headers: ["养殖模式", "市值（约）", "最新期营收（同比）", "最新期净利", "完全成本估算", "资产负债率"],
          rows: [
            {
              label: "牧原股份",
              sublabel: "002714.SZ / 02714.HK",
              badge: "成本霸主",
              tone: "good",
              cells: [
                "重资产自繁自养",
                "A 2,480 亿 / H 2,040 亿",
                { text: "922 亿", delta: "−17.5%", deltaTone: "bad" },
                { text: "9M −93.2 亿", delta: "Q3 −32.4 亿", deltaTone: "bad" },
                { text: "11.4 元/kg", status: "good", tone: "good", align: "right" },
                { text: "55.89%", status: "warn", align: "right" },
              ],
            },
            {
              label: "温氏股份",
              sublabel: "300498.SZ",
              badge: "轻资产稳健",
              tone: "info",
              cells: [
                "公司+农户+肉鸡",
                "~1,155 亿",
                { text: "722 亿", delta: "−4.7%", deltaTone: "bad" },
                { text: "9M −49.6 亿", delta: "Q3 −5.96 亿", deltaTone: "neutral" },
                { text: "12.2–12.5 元", status: "good", align: "right" },
                { text: "有息 ~25%", status: "good", tone: "good", align: "right" },
              ],
            },
            {
              label: "新希望",
              sublabel: "000876.SZ",
              badge: "高杠杆",
              tone: "bad",
              cells: [
                "饲料+养殖双主业",
                "A 股农牧龙头",
                { text: "877 亿", delta: "+8.9%", deltaTone: "good" },
                { text: "9M −25.7 亿", delta: "Q3 −8.66 亿", deltaTone: "bad" },
                { text: "13.0–13.5 元", status: "bad", tone: "warn", align: "right" },
                { text: "69.71%", status: "bad", tone: "bad", align: "right" },
              ],
            },
            {
              label: "德康农牧",
              sublabel: "02419.HK",
              badge: "港股弹性",
              tone: "warn",
              cells: [
                "华系育种+家庭农场",
                "~200 亿港元",
                { text: "101 亿", delta: "−13.7%", deltaTone: "bad" },
                { text: "1H −11.6 亿", delta: "套保 +5.0 亿", deltaTone: "neutral" },
                { text: "12.0–12.5 元", status: "warn", align: "right" },
                { text: "69.69%", status: "bad", tone: "bad", align: "right" },
              ],
            },
            {
              label: "万洲国际",
              sublabel: "0288.HK",
              badge: "估值警示",
              tone: "neutral",
              cells: [
                "双汇+Smithfield",
                "~860 亿港元",
                "全球肉制品稳健",
                "盈利平稳",
                "下游加工模式",
                { text: "TTM P/E 7.1x", tone: "highlight", align: "right" },
              ],
            },
          ],
          callout: {
            title: "重资产 vs. 轻资产底部分水岭",
            body: "温氏轻资产在底部利润表更抗跌，但牧原一旦跨过 CapEx < 折旧的临界点，重资产沉淀与 AI 智能化将转化为更高的稳态 FCF 收益率。",
            tone: "tip",
          },
        },
        formula: {
          title: "养殖周期单头盈利与盈亏平衡公式",
          expression: "单头头均盈利 = (商品猪均价 − 完全成本) × 出栏均重 (≈120 kg)",
          variables: [
            { symbol: "11.4 元/kg", meaning: "牧原完全成本地板（每降 0.5 元/kg ≈ 年增厚利润 ~40 亿）" },
            { symbol: "7.1x P/E", meaning: "万洲国际成熟期估值锚，提示周期顶部切忌给成长股高倍数" },
          ],
        },
      },
      en: {
        title: "Peer Comp: China's Top Four + Global Leader WH Group",
        stance: "Muyuan owns the cost floor; WH Group's 7x P/E warns against growth multiples",
        summary:
          "Compared with asset-light Wens, leveraged New Hope/Dekon, and global pork giant WH Group (Shuanghui + Smithfield), Muyuan holds the deepest cost moat—but mature-stage valuation must anchor near 10x–13x normalized P/E.",
        sheet: {
          caption: "China Hog Leaders vs Global Peer WH Group (Dec 2026)",
          kpis: [
            { label: "Muyuan Full Cost", value: "RMB 11.4/kg", note: "Lowest in China", tone: "good" },
            { label: "Wens Q3 Loss", value: "−RMB 0.60B", note: "Asset-light + poultry", tone: "good" },
            { label: "New Hope / Dekon", value: "69.7% D/A", note: "High leverage stress", tone: "bad" },
            { label: "WH Group P/E", value: "7.0x–7.2x", note: "Mature multiple cap", tone: "warn" },
          ],
          headers: ["Model", "Mkt Cap", "Latest Rev (YoY)", "Latest Net", "Est. Full Cost", "Debt/Assets"],
          rows: [
            {
              label: "Muyuan Foods",
              sublabel: "002714.SZ / 02714.HK",
              badge: "Cost King",
              tone: "good",
              cells: [
                "Heavy self-breeding",
                "A 248B / H 204B",
                { text: "92.2B", delta: "−17.5%", deltaTone: "bad" },
                { text: "9M −9.32B", delta: "Q3 −3.24B", deltaTone: "bad" },
                { text: "RMB 11.4/kg", status: "good", tone: "good", align: "right" },
                { text: "55.89%", status: "warn", align: "right" },
              ],
            },
            {
              label: "Wens Foodstuff",
              sublabel: "300498.SZ",
              badge: "Asset-Light",
              tone: "info",
              cells: [
                "Co+Farmers+Poultry",
                "~RMB 116B",
                { text: "72.2B", delta: "−4.7%", deltaTone: "bad" },
                { text: "9M −4.96B", delta: "Q3 −0.60B", deltaTone: "neutral" },
                { text: "RMB 12.2–12.5", status: "good", align: "right" },
                { text: "~25% Int. D/A", status: "good", tone: "good", align: "right" },
              ],
            },
            {
              label: "New Hope",
              sublabel: "000876.SZ",
              badge: "High Debt",
              tone: "bad",
              cells: [
                "Feed + Hogs",
                "Major A-share",
                { text: "87.7B", delta: "+8.9%", deltaTone: "good" },
                { text: "9M −2.57B", delta: "Q3 −0.87B", deltaTone: "bad" },
                { text: "RMB 13.0–13.5", status: "bad", tone: "warn", align: "right" },
                { text: "69.71%", status: "bad", tone: "bad", align: "right" },
              ],
            },
            {
              label: "Dekon Group",
              sublabel: "02419.HK",
              badge: "HK Torque",
              tone: "warn",
              cells: [
                "Breeding + Farms",
                "~HK$20B",
                { text: "10.1B", delta: "−13.7%", deltaTone: "bad" },
                { text: "1H −1.16B", delta: "Hedge +0.5B", deltaTone: "neutral" },
                { text: "RMB 12.0–12.5", status: "warn", align: "right" },
                { text: "69.69%", status: "bad", tone: "bad", align: "right" },
              ],
            },
            {
              label: "WH Group",
              sublabel: "0288.HK",
              badge: "Multiple Anchor",
              tone: "neutral",
              cells: [
                "Shuanghui+Smithfield",
                "~HK$86B",
                "Stable packaged",
                "Steady profit",
                "Downstream",
                { text: "7.1x TTM P/E", tone: "highlight", align: "right" },
              ],
            },
          ],
          callout: {
            title: "Heavy vs. Asset-Light Tradeoff",
            body: "Wens posts milder trough accounting losses, but once Muyuan stays below CapEx = D&A, its industrialized farms generate superior normalized FCF yields.",
            tone: "tip",
          },
        },
        formula: {
          title: "Per-Hog Profit & Breakeven Formula",
          expression: "Profit / Head = (Live Hog Price − Full Cost) × Avg Weight (≈120 kg)",
          variables: [
            { symbol: "RMB 11.4/kg", meaning: "Muyuan cost floor (each −RMB 0.5/kg adds ~RMB 4B annual profit)" },
            { symbol: "7.1x P/E", meaning: "WH Group mature valuation anchor—avoid paying growth multiples at cycle peaks" },
          ],
        },
      },
    },
    {
      id: "ai",
      released: true,
      layout: "diagram",
      source: "2026.12.20 牧原养猪大模型 1.0 发布会、2025 年报研发披露及行业智能化调研",
      zh: {
        title: "智能化与养猪大模型 1.0：真护城河还是讲故事？",
        stance: "算法是通义底座垂直微调，真正壁垒在 330 万套硬件与数据闭环——严禁给 AI 科技股估值",
        summary:
          "2026 年 12 月 20 日牧原正式发布“养猪大模型 1.0”及“猪小牧”助手。它不是从零训练的通用大模型，而是用 330 万套自研硬件和每日 20 亿条现场数据，把顶尖场长经验复制给后进场线，专门治传统养猪的“规模不经济”。",
        diagram: {
          mode: "architecture",
          caption: "牧原“硬件感知 → 养猪大模型 1.0 → 降本闭环与三大排雷”三层全景架构",
          groups: [
            {
              title: "① 物理感知与全栈硬件底座（同行最难抄）",
              subtitle: "2025 研发 16.48 亿 · 6,000–7,000 人数智团队 · 自建装备产业园",
              tone: "core",
              nodes: [
                {
                  title: "四层空气过滤 + 智能环控",
                  badge: "生物安全",
                  metric: "330 万套装备",
                  note: "物理阻隔气溶胶病毒并自动恒温恒湿，配合水质超滤支撑疾病净化与无抗养殖。",
                },
                {
                  title: "轨道巡检机器人 + 咳嗽管家",
                  badge: "视听感知",
                  metric: "20 亿+ 条/天",
                  note: "24 小时红外测温、体态视觉评分与声纹监测咳嗽，育肥端实现单人管理数千头猪。",
                },
                {
                  title: "精准饲喂 + 无针注射 + 屠宰智造",
                  badge: "全链闭环",
                  metric: "料肉比 2.73",
                  note: "克级精准配料压低饲料浪费，高压无针免疫杜绝交叉感染，下游延伸至屠宰分割智能化。",
                },
              ],
            },
            {
              title: "② 养猪大模型 1.0 与“猪小牧”助手（落地真干活）",
              subtitle: "2026.6 联手阿里云通义千问底座 · 覆盖 1,173 个场区、13 万员工",
              tone: "growth",
              nodes: [
                {
                  title: "经营诊断：秒级找短板",
                  badge: "管理提效",
                  metric: "5,000 亿词元/天",
                  note: "自动生成单场/单批次经营报告，直指利润与效率短板；海量词元源于设备数据流自动分析。",
                },
                {
                  title: "健康预警：1 秒级判异常",
                  badge: "疫病前置",
                  metric: "4,500+ 指标",
                  note: "融合图像、视频与咳嗽声纹，自动识别消瘦、腹泻与呼吸道异常并推送处置方案。",
                },
                {
                  title: "收敛场线离散度（核心算账）",
                  badge: "利润放大器",
                  metric: "标杆 <11.0 元",
                  note: "全集团均成本 11.4 元而标杆场已破 11 元；每靠 AI 拉平 0.2–0.3 元，年增厚利润 18–27 亿。",
                },
              ],
            },
            {
              title: "③ 买方冷静排雷：三大硬伤与同行对比",
              subtitle: "对比温氏轻资产单品赋能、德康生态借力，严守估值纪律",
              tone: "risk",
              nodes: [
                {
                  title: "高湿高氨腐蚀 + 重资产折旧",
                  badge: "财务痛点",
                  metric: "折旧占 ~10%",
                  note: "猪舍高氨气粉尘加速电子元件损耗；折旧占完全成本约 1.1–1.2 元/公斤，周期底部刚性承压。",
                },
                {
                  title: "AI 治不了生物安全黑天鹅",
                  badge: "能力边界",
                  metric: "非标生物体",
                  note: "大模型擅长日常降本与早期预警，但面对变异毒株或一线执行懈怠仍存在误判盲区。",
                },
                {
                  title: "对外赋能变现按 0 元估值",
                  badge: "估值红线",
                  metric: "0 元溢价期权",
                  note: "中小散户缺硬件且付费意愿低，软件输出短期难成气候，只认其对牧原自身成本的真实压降。",
                },
              ],
            },
          ],
          relations: [
            { from: "330 万套自研硬件", to: "日产 20 亿条数据", label: "高频采集", tone: "good" },
            { from: "通义底座 + 牧原知识库", to: "猪小牧 1,173 场落地", label: "收敛场线离散度", tone: "good" },
            { from: "重装备高折旧", to: "严禁给 AI 科技股估值", label: "只看成本地板", tone: "warn" },
          ],
          callout: {
            title: "买方一句话定调：农业里的断层第一，但本质仍是降本工具",
            body: "温氏因农户分散难以全量装机回传数据，德康缺少自研硬件深度，因此牧原这套“硬件+数据+强执行”闭环短期无对手。但猪肉仍是同质化大宗商品，大模型只能帮牧原把成本从 11.4 元继续压向 10.8–11.0 元，不能改变周期股估值锚。",
            tone: "warn",
          },
        },
        deepDives: [
          {
            tag: "大模型去魅",
            prompt: "牧原官宣日均消耗 5,000 亿 Token（词元），它的养猪大模型到底是什么技术水平？",
            summary: "核心结论：底层不是牧原自己从零训练的通用大模型，而是 2026 年 6 月联手阿里云、基于通义千问底座做的行业微调与智能体（Agent）。日均 5,000 亿词元也不是 13 万员工打字问出来的，而是 330 万套设备每天回传的 20 亿条视频、图片、声纹和传感数据自动跑流水线消耗的——这恰恰证明它在一线真干活，不是 PPT 概念。",
            points: [
              {
                label: "为什么说算法不稀缺，数据闭环才稀缺",
                value: "330 万套硬件 × 1,173 个全自养场区",
                text: "任何猪企都能买通义或开源大模型，但只有牧原在全自养标准化猪舍里铺满了自研传感器与巡检机器人，能把每天 20 亿条数据直接变成饲料配方和防疫指令。",
              },
              {
                label: "它帮牧原赚的是哪笔钱？",
                value: "每降本 0.2–0.3 元/公斤 ≈ 年多赚 18–27 亿元",
                text: "牧原最优秀场线每头母猪年产断奶仔猪（PSY）已超 32 头、料肉比 2.31，但全集团平均是 28.3 头、2.73。大模型的真价值就是把后进 30% 场线往标杆拉齐。",
              },
            ],
          },
        ],
      },
      en: {
        title: "Smart Farming & Hog AI Model 1.0: Real Moat or Hype?",
        stance: "Built on Alibaba Qwen + 3.3M proprietary IoT devices; real cost tool, never an AI multiple",
        summary:
          "Launched on Dec 20, 2026, Muyuan Hog AI Model 1.0 and its 'XiaoMu' assistant are not a scratch-built LLM—they pair Qwen with 3.3M in-house IoT devices and 2B+ daily farm records to narrow performance dispersion across 1,173 farms.",
        diagram: {
          mode: "architecture",
          caption: "Muyuan's 3-layer stack: Proprietary Hardware → Hog AI Model 1.0 → Cost Convergence & Guardrails",
          groups: [
            {
              title: "1. Proprietary Hardware & Data Layer (Hardest to Copy)",
              subtitle: "FY25 R&D RMB 1.65B · 6k–7k tech staff · In-house SMT & equipment park",
              tone: "core",
              nodes: [
                {
                  title: "4-Stage Air Filtration + Smart HVAC",
                  badge: "Biosecurity",
                  metric: "3.3M IoT Units",
                  note: "Blocks airborne pathogens and automates barn microclimates alongside ultrafiltered water for disease eradication.",
                },
                {
                  title: "Rail Patrol Robots + Cough Monitor",
                  badge: "Vision & Audio",
                  metric: "2B+ Rows / Day",
                  note: "24/7 thermal, posture, and acoustic monitoring lets one worker manage thousands of finishing hogs.",
                },
                {
                  title: "Precision Feeding + Needle-Free + Slaughter",
                  badge: "Full Chain",
                  metric: "2.73 FCR",
                  note: "Gram-level ration control cuts feed waste; needle-free vaccination prevents cross-infection; automation extends into slaughter.",
                },
              ],
            },
            {
              title: "2. Hog AI Model 1.0 & 'XiaoMu' Agent (In Production)",
              subtitle: "Co-built with Alibaba Cloud Qwen (Jun 2026) · Live across 1,173 farms & 130k staff",
              tone: "growth",
              nodes: [
                {
                  title: "Instant Farm P&L Diagnostics",
                  badge: "Management",
                  metric: "500B Tokens / Day",
                  note: "Auto-generates batch P&L diagnostics; huge token volume reflects automated IoT/multimodal pipelines rather than manual chat.",
                },
                {
                  title: "1-Second Health Triage",
                  badge: "Early Alert",
                  metric: "4,500+ Metrics",
                  note: "Fuses camera feeds, audio cough logs, and feed intake to score hog health and dispatch vet protocols.",
                },
                {
                  title: "Narrowing Farm Dispersion (The Payoff)",
                  badge: "Profit Lever",
                  metric: "Top <RMB 11.0",
                  note: "Top farms already run below RMB 11.0/kg vs 11.4 group avg; trimming 0.2–0.3/kg adds RMB 1.8B–2.7B/yr.",
                },
              ],
            },
            {
              title: "3. Buy-Side Audit: Three Risks & Peer Comparison",
              subtitle: "vs. Asset-light Wens & ecosystem-focused Dekon — enforce valuation discipline",
              tone: "risk",
              nodes: [
                {
                  title: "Corrosive Barns + Heavy Depreciation",
                  badge: "CapEx Burden",
                  metric: "D&A ~10% Cost",
                  note: "High humidity, ammonia, and dust shorten sensor/robot lifespans; D&A stays a rigid ~RMB 1.1–1.2/kg trough drag.",
                },
                {
                  title: "AI Cannot Cure Biological Black Swans",
                  badge: "Limits",
                  metric: "Live Biology",
                  note: "Great for routine FCR and cough alerts, but mutated ASF strains or lapses in biosecurity discipline remain blind spots.",
                },
                {
                  title: "Value External Monetization at $0",
                  badge: "Valuation Cap",
                  metric: "$0 SaaS Option",
                  note: "Smallholder willingness to pay is minimal; underwrite only internal cost cuts toward RMB 10.8–11.0/kg.",
                },
              ],
            },
          ],
          relations: [
            { from: "3.3M In-House Devices", to: "2B+ Daily Records", label: "High-Freq Capture", tone: "good" },
            { from: "Qwen + Muyuan Know-How", to: "1,173 Farms Live", label: "Cut Dispersion", tone: "good" },
            { from: "Heavy D&A & Corrosion", to: "No AI Multiple", label: "Cost Floor Only", tone: "warn" },
          ],
          callout: {
            title: "Buy-Side Verdict: Tier-0 in Global AgTech, Still a Cyclical Cost Tool",
            body: "Wens's dispersed contract farmers cannot easily replicate dense IoT loops, and Dekon lacks in-house hardware depth. Yet pork remains a commodity—AI widens Muyuan's cost moat, not its P/E multiple.",
            tone: "warn",
          },
        },
      },
    },
    {
      id: "policy",
      released: true,
      layout: "compare",
      source: "农业农村部《生猪产能综合调控实施方案（2026修订）》及饲料成本敏感性测算",
      zh: {
        title: "2026 政策调控 vs. 粮价涨 10% 成本压测",
        stance: "政策压缩周期波幅；豆粕玉米涨 10% 静态冲击 61 亿，反倒加速对手出清",
        summary:
          "生猪养殖一头连着国家逆周期产能调控，一头连着占成本 ~60% 的大豆玉米粮食安全博弈。拆清两股外部力量的量化边界。",
        compare: {
          left: {
            name: "2026 制度化逆周期调控（政策端）",
            lines: [
              "正常保有量下调：全国能繁母猪目标由 3,900 万头降至 3,750 万头，承认消费达峰（人均 26.6kg）与 PSY 提升。",
              "三段全链条预警：由只调母猪升级为“长期调母猪、中期调仔猪、短期调肥猪”，收紧绿色区上限（92%–103%）。",
              "头部集团年度备案：能繁 10 万头以上大型企业纳入窗口指导，封死无序扩产冲动。",
              "全球贸易内循环：2026 年 1–4 月中国猪肉进口暴跌 30.1%，外盘对国内猪价边际影响极小。",
            ],
          },
          right: {
            name: "豆粕/玉米 +10% 敏感性压测（成本端）",
            lines: [
              "饲料权重：占牧原完全成本 ~58%–60%（按 11.4 元计，约 6.70 元/kg）。",
              "+10% 静态冲击：若豆粕与玉米同步暴涨 10%，静态推高完全成本 +0.67 元/kg，侵蚀年化税前利润约 61.1 亿元。",
              "降豆粕反脆弱护盾：中国发酵饲料渗透率由 8% 迈向 2030 年 15%，牧原低豆粕配方单耗远低于行业平均。",
              "以毒攻毒效应：历史上粮价暴涨往往抬高全行业成本线、加速中小场出清，反倒扩大牧原相对超额利润。",
            ],
          },
        },
      },
      en: {
        title: "2026 Policy Caps vs. +10% Feed-Price Stress Test",
        stance: "Policy dampens swings; +10% grain adds RMB 0.67/kg yet speeds rival exits",
        summary:
          "Hog margins sit between state counter-cyclical sow quotas and ~60% feed-cost exposure to global soy and corn. Quantify both external forces.",
        compare: {
          left: {
            name: "2026 Institutional Regulation (Policy)",
            lines: [
              "Lower sow baseline: Normal breeding sow target cut 39.0M→37.5M, acknowledging peaked pork intake (26.6 kg/capita) and higher PSY.",
              "Three-stage alerts: Expanded to long-term sows, mid-term piglets, and short-term hogs with a tighter 92%–103% green band.",
              "Giant filings: Groups with 100k+ sows must file annual plans, capping reckless expansion.",
              "Domestic self-sufficiency: Jan–Apr 2026 pork imports fell −30.1% YoY; domestic supply sets prices.",
            ],
          },
          right: {
            name: "Soymeal / Corn +10% Stress Test (Cost)",
            lines: [
              "Feed weight: ~58%–60% of Muyuan's full cost (~RMB 6.70/kg at RMB 11.4 full cost).",
              "+10% static hit: A 10% spike in corn and soymeal lifts cost by +RMB 0.67/kg, cutting pre-tax profit by ~RMB 6.1B/yr.",
              "Low-soymeal shield: China fermented feed rises from 8% to 15% by 2030; Muyuan's custom formulas use far less soymeal.",
              "Antifragile effect: Feed spikes lift the industry cost floor faster than Muyuan's, accelerating weak-farm exits.",
            ],
          },
        },
      },
    },
    {
      id: "redflags",
      released: true,
      layout: "flow",
      source: "牧原股份 2026 年三季报资产负债表及现金流量表",
      zh: {
        title: "三大重资产排雷：500 亿短债、CapEx 拐点与存货减值",
        stance: "现金短债比 0.46x 是最大财务隐患；CapEx < 折旧是核心现金流底牌",
        summary:
          "重资产周期股的生死全在资产负债表。逐项穿透牧原 2026Q3 的 499.5 亿短期借款、CapEx 收缩拐点与 358 亿存货减值。",
        flow: {
          caption: "牧原重资产三大财务排雷因果流",
          kickers: ["报表警示信号", "底层财务穿透", "买方防御红线"],
          stages: [
            {
              title: "短期借款 499.5 亿（现金短债比 0.46x）",
              badge: "短债长用压力",
              tone: "warn",
              bottleneck: "2026Q3 资产负债率由 50.7% 反弹至 55.89%，短期借款增至 499.52 亿，货币资金 228.88 亿。",
              catalyst: "港股 105 亿港元募资主要用来压降长期借款（-53%），短期债务仍高度依赖银行授信滚动续贷。",
              result: "盯死资产负债率 62% 与现金短债比 0.30x 警戒线，严防猪价跌破 9.0 元引发续贷收紧。",
              metric: "现金短债比 0.46x",
            },
            {
              title: "CapEx < 100 亿 vs. 百亿级年折旧",
              badge: "FCF 黄金拐点",
              tone: "fast",
              bottleneck: "市场常把 9M26 利润表亏损 93 亿直接等同于现金流枯竭。",
              catalyst: "2026 年 CapEx 严控至 <100 亿（养殖端停扩），远低于百亿级固定资产与生物资产年折旧。",
              result: "只要猪价高于 ~10.3 元现金成本，OCF 即为正（Q3 单季 >50 亿），支撑 40% 分红承诺。",
              metric: "CapEx <100 亿",
            },
            {
              title: "358 亿存货跌价“底部洗大澡”",
              badge: "反转弹性器",
              tone: "mid",
              bottleneck: "2026Q3 存货余额 358.09 亿（多为在栏商品猪），低猪价下计提大额存货跌价准备放大了账面亏损。",
              catalyst: "消耗性生物资产在猪价 9.64 元底部充分减值后，账面成本被压低。",
              result: "一旦 2027H2 猪价回升至 13.5+ 元，跌价转回叠加低成本出栏将显著放大单季盈利弹性。",
              metric: "存货 358.09 亿",
            },
          ],
        },
        deepDives: [
          {
            "tag": "短债与现金流盾牌",
            "prompt": "牧原短期负债近 500 亿元、现金短债比只有 0.46 倍，猪价再跌会不会资金链断裂？",
            "summary": "核心结论：短债压力确实是最大看点（短债 ¥499.52 亿 vs 货币资金 ¥228.88 亿，负债率 55.89%），但它手握一张隐形王牌——资本开支已压到 ¥100 亿以下，而每年折旧超 ¥100 亿，这意味着哪怕利润表前三季度亏 ¥93 亿，真实自由现金流依然能转正。",
            "points": [
              {
                "label": "现金流护盾：少建猪场后，折旧变成净流入现金",
                "value": "CapEx < ¥100 亿 vs 年折旧 ¥100 亿+",
                "text": "过去亏钱又缺钱是因为一边养猪一边狂砸钱建猪场；现在猪舍建完了、资本开支大幅缩减，非现金折旧留存下来，使现金流表现远好于账面利润表。"
              },
              {
                "label": "两条必须盯死的流动性警戒线",
                "value": "负债率 62% 红线 / 现金短债比 0.30x 红线",
                "text": "如果猪价极端跌破 ¥9.0/kg 且持续数季，导致资产负债率冲破 62% 或现金短债比跌破 0.30 倍，就必须触发止损红线防范流动性风险。"
              }
            ]
          }
        ],
      },
      en: {
        title: "Three Heavy-Asset Audits: Short Debt, CapEx Pivot & Inventory",
        stance: "0.46x cash-to-short-debt is the main risk; CapEx < D&A is the FCF trump card",
        summary:
          "Cyclical heavy-asset leaders live or die by the balance sheet. Audit Muyuan's RMB 49.95B short-term debt, CapEx inflection, and RMB 35.8B inventory write-downs.",
        flow: {
          caption: "Three-stage balance-sheet stress test for Muyuan (Q3 2026)",
          kickers: ["Warning Signal", "Balance-Sheet Reality", "Buy-Side Guardrail"],
          stages: [
            {
              title: "RMB 49.95B Short Debt (0.46x)",
              badge: "Rollover Risk",
              tone: "warn",
              bottleneck: "Debt/assets rebounded to 55.89% as short-term loans hit RMB 49.95B vs RMB 22.89B cash.",
              catalyst: "HK$10.47B IPO proceeds cut long-term debt by −53%, leaving short-term debt reliant on bank credit lines.",
              result: "Police 62% debt/assets and 0.30x cash/short-debt red lines if spot stays below RMB 9.0/kg.",
              metric: "0.46x Cash/Short Debt",
            },
            {
              title: "CapEx <10B vs. 10B+ D&A",
              badge: "FCF Inflection",
              tone: "fast",
              bottleneck: "Investors equate RMB 9.3B 9M accounting losses with cash exhaustion.",
              catalyst: "2026 CapEx is capped below RMB 10B (no new farm builds), running below annual non-cash D&A.",
              result: "Above ~RMB 10.3/kg cash cost, OCF stays positive (>RMB 5B in Q3), backing the 40% dividend plan.",
              metric: "CapEx <RMB 10B",
            },
            {
              title: "RMB 35.8B Inventory Write-Downs",
              badge: "Rebound Torque",
              tone: "mid",
              bottleneck: "Q3 inventory stood at RMB 35.81B; heavy write-downs at RMB 9.64/kg magnified accounting losses.",
              catalyst: "Marking live-hog inventory down at the trough resets carrying costs lower.",
              result: "When spot recovers above RMB 13.5/kg in 2H27, reversals amplify quarterly profit torque.",
              metric: "Inv. RMB 35.81B",
            },
          ],
        },
      },
    },
    {
      id: "governance",
      released: true,
      layout: "thesis",
      source: "牧原股份 2026.2 港股 IPO 公告、2026.6 董事长变更及 2026.11 回购公告",
      zh: {
        title: "“后秦英林时代”治理交接与 A/H 股本账",
        stance: "老将曹治年接棒 + 实控人零质押 + H 股 17.7% 折价套利",
        summary:
          "2026 年是牧原治理与资本架构的里程碑之年：完成 A+H 双平台搭建、创始人平稳交棒、实控人实现接近零质押，但需清醒识别港股增发稀释与库存股回购差异。",
        points: [
          {
            judge: "2026.6 权力平稳交接，实控人实现“零质押”",
            contrast: {
              left: "曹治年接棒",
              leftLabel: "2026.6 秦英林转任终身荣誉董事长",
              right: "~0% 质押",
              rightLabel: "实控人及集团股权质押率",
            },
            anchor: "秦英林夫妇直接+间接控制过半表决权（秦英林直持 38.19%），2026 年初解除小额质押后彻底消除平仓隐患。",
            so: "从个人强人治理迈向团队化制度治理，需持续跟踪未来 2–3 年成本执行力是否滑坡。",
          },
          {
            judge: "港股 IPO 稀释 4.75% + 区分“库存股回购”与真缩股",
            contrast: {
              left: "2.74 亿股",
              leftLabel: "2026.2 H 股发行（募资 104.7 亿 HKD）",
              right: "库存股",
              rightLabel: "A/H 回购用途（非注销）",
            },
            anchor: "引入正大、丰益国际、富达、平安人寿等 14 家基石（$6.85 亿）；当前总股本约 57.73 亿股，11 月 H 股回购拟作库存股。",
            so: "港股融资是周期底部的关键续命弹药，但目前尚未进入像茅台那样的注销式净缩股阶段。",
          },
          {
            judge: "同股同权铁律：哪个折价买哪个（优先 02714.HK）",
            contrast: {
              left: "42.95 元",
              leftLabel: "A 股 002714.SZ",
              right: "−17.7%",
              rightLabel: "H 股 02714.HK 折价幅度",
            },
            anchor: "A/H 股享有完全相同的分红权与资产索取权，H 股 38.00 港元（折 35.34 元）较 A 股便宜近 18%。",
            so: "实操配置首选折价显著的 02714.HK，同等资金多拿 21.5% 股息与股数。",
          },
        ],
      },
      en: {
        title: "Post-Qin Governance & A/H Share Count Ledger",
        stance: "Cao Zhinian takes helm + zero pledge + 17.7% H-share discount",
        summary:
          "2026 reshaped Muyuan's governance and capital base: an A+H dual listing, orderly founder succession, and near-zero controlling-shareholder pledges—though HK issuance diluted share count by ~4.75%.",
        points: [
          {
            judge: "Orderly June 2026 succession & near-zero pledge",
            contrast: {
              left: "Cao Zhinian",
              leftLabel: "New Chair (Qin now Honorary Chair)",
              right: "~0% Pledged",
              rightLabel: "Founder & group share pledge",
            },
            anchor: "Qin Yinglin (38.19% direct) and spouse retain >50% voting control with zero margin-call overhang.",
            so: "Marks transition to team-based governance; monitor cost discipline over the next 2–3 years.",
          },
          {
            judge: "4.75% HK IPO dilution vs. treasury-share buybacks",
            contrast: {
              left: "274M Shares",
              leftLabel: "Feb 2026 HK IPO (HK$10.47B net)",
              right: "Treasury",
              rightLabel: "A/H buyback purpose (not cancelled)",
            },
            anchor: "14 cornerstones (CP Foods, Wilmar, Fidelity, Ping An) subscribed $685M; total shares ~5.773B.",
            so: "IPO cash fortified the trough balance sheet, but buybacks are treasury stock—not net share shrinkage yet.",
          },
          {
            judge: "Same rights, lower price: prefer 02714.HK",
            contrast: {
              left: "RMB 42.95",
              leftLabel: "A-share 002714.SZ",
              right: "−17.7%",
              rightLabel: "H-share 02714.HK discount",
            },
            anchor: "H-shares at HK$38.00 (~RMB 35.34) carry identical dividend rights at an ~18% discount.",
            so: "Buy 02714.HK over A-shares to capture 21.5% more shares and dividend yield per dollar.",
          },
        ],
      },
    },
    {
      id: "share",
      released: true,
      layout: "horizons",
      source: "牧原股份出栏规划、2026 越南技术出海及 40% 分红规划",
      zh: {
        title: "三阶段演进：底部磨砺 → 2027H2 反转 → 现金牛蜕变",
        stance: "全国份额已达 10.8%，成长驱动从“拼量”切向“周期反转 + 自由现金流”",
        summary:
          "牧原出栏份额已从 2021 年 6% 升至 2025 年 10.83%，2026 主动控量稳在 ~7,600 万头。未来 5 年的演进主线分为近、中、远三层。",
        horizons: {
          caption: "牧原股份 2026–2030 三阶段演进路径与解锁前提",
          tiers: [
            {
              horizon: "近期 · 2026Q4–2027Q1",
              altitude: "周期最暗出清期",
              title: "熬死高成本对手 + 左侧击球",
              vision: "9.64 元深渊猪价与全年业绩预亏落地，倒逼全国能繁母猪进一步跌向 3,450–3,500 万头。",
              milestones: [
                "完全成本稳守 11.4 元/kg 以下，优秀场线破 11 元",
                "单季 OCF 维持正流入，短债平稳续贷",
                "H 股若回踩 30–34 港元出现左侧高赔率买点",
              ],
              unlock: "解锁前提：现金成本守住 <10.5 元 + 能繁持续去化",
              tone: "near",
            },
            {
              horizon: "中期 · 2027H2–2028",
              altitude: "供需反转收获期",
              title: "猪价修复至 13.5–15.5 元，兑现 190–370 亿净利",
              vision: "2026Q3 能繁去化滞后 10 个月兑现为商品猪供给收缩，叠加存货跌价转回，利润表强势反转。",
              milestones: [
                "年化归母净利修复至 190–370 亿元区间",
                "资产负债率回落至 45% 以下，大举压降短期借款",
                "首次按 40% 比例兑现大额现金分红",
              ],
              unlock: "解锁前提：2027H2 猪价站稳 13.5 元/kg 以上",
              tone: "mid",
            },
            {
              horizon: "远期 · 2028–2030",
              altitude: "红利现金牛 + 轻资产出海",
              title: "向 B 类高分红制造机蜕变 + 东南亚技术输出",
              vision: "国内养殖 CapEx 维持低位，屠宰深加工平滑波动，越南/泰国轻资产装备与技术输出打开长期期权。",
              milestones: [
                "屠宰产能利用率稳超 100%，头均盈利持续增厚",
                "越南本地化养殖产能与技术团队跑通商业闭环",
                "估值中枢向 10x–12x 常态现金牛重估",
              ],
              unlock: "解锁前提：严守 CapEx 纪律，不再盲目扩产",
              tone: "far",
            },
          ],
        },
      },
      en: {
        title: "Three Horizons: Trough Clearing → 2H27 Rebound → Cash Cow",
        stance: "At 10.8% national share, growth shifts from volume to FCF & cycle torque",
        summary:
          "After lifting China share from 6% (2021) to 10.83% (2025), Muyuan capped 2026 volume near ~76M hogs. The next five years unfold across three clear horizons.",
        horizons: {
          caption: "Muyuan 2026–2030 three-stage roadmap and unlock conditions",
          tiers: [
            {
              horizon: "Near · 4Q26–1Q27",
              altitude: "Peak Trough Capitulation",
              title: "Outlast High-Cost Rivals & Stage Left-Side Entries",
              vision: "RMB 9.64/kg spot and full-year loss warnings push national sows toward 34.5M–35.0M.",
              milestones: [
                "Hold full cost ≤RMB 11.4/kg with top farms <11.0",
                "Keep quarterly OCF positive and roll short debt smoothly",
                "Watch HK$30–34 on H-shares for high-margin-of-safety entry",
              ],
              unlock: "Unlock: cash cost <RMB 10.5 + continued sow exits",
              tone: "near",
            },
            {
              horizon: "Mid · 2H27–2028",
              altitude: "Supply-Tightening Harvest",
              title: "RMB 13.5–15.5 Spot Unlocks RMB 19B–37B Profit",
              vision: "Q3 2026 sow liquidation lands 10 months later as tighter hog supply, amplified by inventory write-back.",
              milestones: [
                "Annualized net profit rebounds to RMB 19B–37B",
                "Debt/assets drops below 45% as short-term loans shrink",
                "Deliver first major payout at the 40% dividend ratio",
              ],
              unlock: "Unlock: 2H27 spot price holds above RMB 13.5/kg",
              tone: "mid",
            },
            {
              horizon: "Far · 2028–2030",
              altitude: "FCF Dividend Machine + SE Asia",
              title: "Evolve Toward Class-B Cash Cow & Asset-Light Tech Export",
              vision: "Low domestic CapEx turns D&A into steady FCF while Vietnam/Thailand tech-licensing opens optionality.",
              milestones: [
                "Slaughter runs >100% utilization with rising per-hog margin",
                "Vietnam localized farm and tech team prove unit economics",
                "Multiple anchors at 10x–12x normalized cash-cow P/E",
              ],
              unlock: "Unlock: strict CapEx discipline with no reckless expansion",
              tone: "far",
            },
          ],
        },
      },
    },
    {
      id: "scenarios",
      released: true,
      layout: "scenarios",
      source: "基于「猪价 × 成本」二维盈利矩阵（7,600 万头出栏）与 PB/头均市值双轨测算（2026-12-03）",
      zh: {
        title: "二维盈利估值标尺、6 基因体检与止损红线",
        stance: "每涨 1 元猪价≈增厚 91 亿净利；优选 H 股（现价 38 HKD，左侧击球 30–34 HKD）",
        summary:
          "按 7,600 万头出栏 × 120kg 与 11.4 元完全成本：常态 13.5 元对应 ~190 亿净利（H 股 P/E 10.7x），景气 15.5 元对应 ~370 亿净利（H 股 P/E 5.5x）。伟大公司 6 基因确认其无 10x 空间，属优质 C 类周期波段标的。",
        scenarios: {
          caption: "牧原股份 H 股（02714.HK）目标价区间（基准现价 38.00 港元，较 A 股折价 17.7%）",
          cards: [
            {
              tag: "悲观情景 BEAR",
              title: "2027 猪价持续磨底 11–12 元",
              headline: "24.5 港元（−35.5%）",
              tone: "bear",
              range: { min: 22, max: 27, scaleMax: 60, baseline: 38, baselineLabel: "H 股现价 38.0", unit: "HKD" },
              metrics: [
                { label: "年化净利", value: "亏损 ~ 微利" },
                { label: "估值锚", value: "PB 2.0x / 头均 2,000 元" },
                { label: "对应 A 股", value: "26.8 元" },
              ],
              premise: "产能去化反复，猪价长期困在 11–12 元，资产负债率突破 60% 触发估值杀伤。",
              verdict: "跌至 PB 2.0x 附近已逼近重置成本底线，但须严防短债流动性失控。",
            },
            {
              tag: "基准情景 BASE",
              title: "2027H2 温和复苏至 13.5–14.0 元",
              headline: "42.5 港元（+11.8%）",
              tone: "base",
              range: { min: 39, max: 46, scaleMax: 60, baseline: 38, baselineLabel: "H 股现价 38.0", unit: "HKD" },
              metrics: [
                { label: "常态净利", value: "190 亿元" },
                { label: "估值锚", value: "12x 常态 P/E" },
                { label: "H 股股息率", value: "~3.7%（40% 分红）" },
              ],
              premise: "2027H2 猪价温和修复至 13.5–14.0 元常态，完全成本守住 11.3 元，CapEx <100 亿。",
              verdict: "A 股 42.95 元赔率一般；H 股回踩 30–34 港元时具备极佳左侧风险收益比。",
            },
            {
              tag: "乐观情景 BULL",
              title: "猪价冲上 15.5–16.0 元 + 40% 分红",
              headline: "53.8 港元（+41.6%）",
              tone: "bull",
              range: { min: 50, max: 58, scaleMax: 60, baseline: 38, baselineLabel: "H 股现价 38.0", unit: "HKD" },
              metrics: [
                { label: "景气净利", value: "370 亿元" },
                { label: "估值锚", value: "头均 3,800 元 / PB 3.7x" },
                { label: "H 股股息率", value: "~7.3%" },
              ],
              premise: "产能深度出清推动 2027H2–2028 猪价冲破 15.5 元，市场重估其现金牛红利属性。",
              verdict: "周期高点严禁按成长股恋战——市场狂热追捧 50+ 港元时坚决分批止盈。",
            },
          ],
          gauges: {
            title: "买方无条件止损红线与月度/季度 6 项 KPI",
            items: [
              { index: "01", label: "止损红线 · 成本护城河", signal: "月度完全成本连续 2 个月反弹 >12.2 元/kg，或与温氏成本差缩至 <0.5 元/kg。" },
              { index: "02", label: "止损红线 · 短债流动性", signal: "猪价持续 <9.5 元导致单季 OCF 再度转负，且负债率破 62%、现金短债比 <0.30x。" },
              { index: "03", label: "止损红线 · 去化逆转", signal: "全国能繁母猪在猪价未反转前重新反弹至 >3,800 万头，证伪 2027H2 反转。" },
              { index: "04", label: "止损红线 · 分红与扩产", signal: "盈利恢复年份未兑现 40% 分红下限，或重启超 150 亿/年盲目扩产 CapEx。" },
              { index: "05", label: "KPI · 粮价与屠宰", signal: "紧盯现金成本（红线 11.5 元）及屠宰业务持续正盈利（产能利用率 >100%）。" },
              { index: "06", label: "产业链 10x 雷达", signal: "相邻观察池：合成生物/发酵饲料与非瘟疫苗龙头、乖宝/中宠（品牌宠物蛋白增量）。" },
            ],
          },
        },
      },
      en: {
        title: "Hog-Price × Cost Ruler, 6-Gene Audit & Kill Switch",
        stance: "+RMB 1/kg ≈ +RMB 9.1B profit; prefer H-shares (HK$38 spot, HK$30–34 entry)",
        summary:
          "On 76M hogs × 120kg at RMB 11.4 cost: normalized RMB 13.5/kg earns ~RMB 19B (10.7x H-share P/E); boom RMB 15.5/kg earns ~RMB 37B (5.5x). Our 6-gene audit classifies Muyuan as a high-quality Class-C cycle trade.",
        scenarios: {
          caption: "Muyuan H-Share (02714.HK) target price ruler vs HK$38.00 spot (17.7% A/H discount)",
          cards: [
            {
              tag: "BEAR CASE",
              title: "Spot Stuck at RMB 11–12 in 2027",
              headline: "HK$24.5 (−35.5%)",
              tone: "bear",
              range: { min: 22, max: 27, scaleMax: 60, baseline: 38, baselineLabel: "H-Spot 38.0", unit: "HKD" },
              metrics: [
                { label: "Annual Net", value: "Loss to Breakeven" },
                { label: "Anchor", value: "2.0x P/B / 2,000/hog" },
                { label: "A-Share Equiv", value: "RMB 26.8" },
              ],
              premise: "Stalled sow liquidation keeps prices depressed; debt/assets breaches 60%.",
              verdict: "Near 2.0x P/B approaches replacement floor, but watch short-debt liquidity.",
            },
            {
              tag: "BASE CASE",
              title: "2H27 Recovery to RMB 13.5–14.0",
              headline: "HK$42.5 (+11.8%)",
              tone: "base",
              range: { min: 39, max: 46, scaleMax: 60, baseline: 38, baselineLabel: "H-Spot 38.0", unit: "HKD" },
              metrics: [
                { label: "Normalized Net", value: "RMB 19.0B" },
                { label: "Anchor", value: "12x Norm. P/E" },
                { label: "H-Share Yield", value: "~3.7% (40% payout)" },
              ],
              premise: "Spot normalizes to RMB 13.5–14.0/kg in 2H27; full cost holds RMB 11.3 with CapEx <10B.",
              verdict: "A-shares look full; H-shares on dips to HK$30–34 offer strong risk/reward.",
            },
            {
              tag: "BULL CASE",
              title: "Spot RMB 15.5–16.0 + 40% Payout",
              headline: "HK$53.8 (+41.6%)",
              tone: "bull",
              range: { min: 50, max: 58, scaleMax: 60, baseline: 38, baselineLabel: "H-Spot 38.0", unit: "HKD" },
              metrics: [
                { label: "Peak Net", value: "RMB 37.0B" },
                { label: "Anchor", value: "3,800/hog / 3.7x P/B" },
                { label: "H-Share Yield", value: "~7.3%" },
              ],
              premise: "Deep liquidation drives 2H27–2028 spot above RMB 15.5/kg, triggering a dividend rerating.",
              verdict: "Never fall in love at cycle peaks—take profits above HK$50 into euphoria.",
            },
          ],
          gauges: {
            title: "Buy-Side Kill Switch & Monthly/Quarterly KPI Dashboard",
            items: [
              { index: "01", label: "Kill Switch · Cost Moat", signal: "Monthly full cost rebounds >RMB 12.2/kg for 2 months or gap vs Wens narrows <RMB 0.5/kg." },
              { index: "02", label: "Kill Switch · Short Debt", signal: "Spot <RMB 9.5 turns quarterly OCF negative while debt/assets >62% and cash/short-debt <0.30x." },
              { index: "03", label: "Kill Switch · Herd Reversal", signal: "National sows rebound >38.0M before spot recovers, invalidating the 2H27 thesis." },
              { index: "04", label: "Kill Switch · Discipline", signal: "Fails to deliver 40% payout in profit years or restarts >RMB 15B/yr farm CapEx." },
              { index: "05", label: "KPI · Feed & Slaughter", signal: "Track cash cost (red line RMB 11.5) and slaughter utilization (>100% profitable)." },
              { index: "06", label: "10x Adjacent Radar", signal: "Watch synthetic-bio/fermented feed & ASF vaccines, plus Gambol/China Pet (branded pet protein)." },
            ],
          },
        },
      },
    },
  ],
};
