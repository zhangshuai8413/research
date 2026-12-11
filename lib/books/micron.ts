import type { Book } from "../types";

export const micronBook: Book = {
  id: "micron",
  shelf: "company",
  updated: "2026-12-10",
  frame: {
    zh: {
      title: "读美光科技（NASDAQ: MU）先抓这三问",
      points: [
        "FY26 营收暴增 +256% 至 $1,331.9 亿、Q4 毛利率冲上 87.0% 却仍只有 4.2x FY27E P/E——12/9 单日暴涨 +11.13%（解锁 $351.6 亿回购）后，$739.08 究竟是低估黄金坑还是周期峰顶陷阱？",
        "HBM4 锁单与 $320 亿客户可退押金（SCA）固然惊人，但 FY27E CapEx 翻倍至 $550–$580 亿叠加 FY28–29E 折旧悬崖（$9.5B→$28B）与长鑫存储 35 万片月产能追击，中周期常态盈利到底值多少？",
        "剔除 $320 亿可退押金后，自由净现金仅 $362.7 亿；用“50% 中周期 P/E + 50% ROE-P/B”双轨锚定 $780 基准目标，为何必须等 <$580–$620 左侧再重仓？",
      ],
    },
    en: {
      title: "Read Micron Technology (NASDAQ: MU) through three questions",
      points: [
        "FY26 revenue exploded +256% to $133.19B with 87.0% Q4 gross margin, yet MU trades at ~4.2x Street FY27E EPS—after Dec 9's +11.13% surge (CHIPS buyback ban expiry unlocking $35.16B), is $739.08 a bargain or peak-cycle pricing?",
        "With $32.0B in refundable SCA deposits, FY27E CapEx doubling to $55B–$58B, a looming FY28–29E D&A cliff ($9.5B → $24B–$28B), and CXMT scaling toward ~350k wpm, what is true mid-cycle earnings?",
        "Excluding $32.0B refundable deposits leaves $36.27B in free net cash; why does our 50/50 mid-cycle P/E + ROE-P/B model anchor Base at $780 and urge patience below $580–$620?",
      ],
    },
  },
  zh: {
    title: "美光科技（MU）：87% 峰值毛利、$32B 押金去重与 C+ 级周期标尺",
    stance: "6 基因 19.5/30（C+ 级周期龙头）：CHIPS 禁令到期解锁 $35.16B 回购引爆短线情绪，但 6.13x P/B + FY27 $58B CapEx 悬崖下，$739 现价仅看 $780（+5.5%），耐心等 <$580–$620",
    blurb:
      "基于 2026-12-09 收盘 $739.08（+11.13%，12/17 盘后迎 Q1 FY27 财报）与 FY26 10-K：零差额拆解 $1,331.9 亿四大业务利润表，追踪 FY26→FY29E 折旧悬崖与自由现金流剪刀差，同框对标 SK 海力士/三星（4.2x–6.0x），双轨瀑布桥穿透 $320 亿可退押金真相，并给出 $406/$780/$1,232 三情景标尺。",
  },
  en: {
    title: "Micron (MU): 87% Peak Margin, $32B Deposit Haircut & Cycle Discipline",
    stance: "6-Gene Score 19.5/30 (Grade C+ Cyclical): CHIPS buyback expiry ($35.16B) sparked a +11.1% pop, but at 6.13x P/B ahead of a $58B CapEx & D&A cliff, $739 offers just +5.5% to $780 Base—wait for <$580–$620",
    blurb:
      "Anchored to Dec 9's $739.08 close (+11.13%, ahead of Dec 17 AMC Q1 FY27 print) and FY26 10-K: zero-diff $133.19B segment P&L, CapEx surge ($30.7B → $58B) & D&A cliff combo, memory triopoly compare vs SK Hynix & Samsung, $32B refundable-deposit cash bridge, and 50/50 dual-track $406/$780/$1,232 valuation.",
  },
  chapters: [
    // 1. One-Page Verdict (thesis)
    {
      id: "verdict",
      released: true,
      layout: "thesis",
      source: "Micron FY26 Form 10-K、2026-12-09 CHIPS 回购解禁公告及收盘价 $739.08（+11.13%）",
      zh: {
        title: "一页定调：87% 毛利率是周期的奖赏，不是稳态估值锚",
        stance: "C+ 级周期之王（19.5/30）：12/17 财报与 $35.16B 回购是短线催化，但切忌拿 4.2x 峰值 P/E 当长线安全边际",
        summary:
          "12 月 9 日 CHIPS 补贴附带回购禁令到期，瞬间释放 $351.6 亿回购弹药，推动美光单日暴涨 +11.13% 至 $739.08（稀释市值 $8,477.2 亿，较 6 月高点 $1,255.00 仍回撤 -41.1%）。但记住周期股铁律：当 Q4 毛利率飙到 87.0%、GAAP 营利率高达 74.6% 时，市场给 4.2x FY27E P/E 并非“不会算术”，而是在提前定价随后的资本开支与折旧反噬。",
        points: [
          {
            judge: "核心分歧一：CHIPS 禁令到期解锁 $35.16B 回购，短线点燃情绪但难改周期重资产属性",
            contrast: {
              left: "$35.16B",
              leftLabel: "12/9 解锁回购授权（占市值 4.1%）",
              right: "$55B–$58B",
              rightLabel: "FY27E 总 CapEx 暴增（vs FY26 $30.7B）",
            },
            anchor:
              "FY26 经营现金流 $89.68B、调整后 FCF 高达 $62.31B，使美光有能力启动大规模回购；但 FY27E 总资本开支将近乎翻倍至 $55B–$58B，为 FY28–29E 埋下 $24B–$28B 年折旧悬崖。",
            so: "短线回购与 12/17 Q1 FY27 财报（指引 $61.5B 营收 / $38.15 EPS）有博弈空间，但中长期重资产折旧吞噬 FCF 不可忽视。",
          },
          {
            judge: "核心分歧二：账面 $682.7 亿净现金必须去重——扣掉 $320 亿可退押金仅剩 $362.7 亿",
            contrast: {
              left: "$68.27B",
              leftLabel: "FY26 账面表观净现金",
              right: "$36.27B",
              rightLabel: "剔除 $32.0B SCA 可退押金后真净现金",
            },
            anchor:
              "客户为了锁死 HBM 产能预付的 $32.0B 供应协议押金（SCA）属于未来必须履约交付或退还的负债性质，不能当作无偿股东净现金 1:1 加进估值。",
            so: "按 FY26 稀释股本 1,147M 股算，真实超额自由净现金仅 $31.6/股；FY27E 即使押金升至 $47B，自由净现金也必须严格剥离。",
          },
          {
            judge: "核心分歧三：用中周期 $62.18 EPS + ROE-P/B 双轨定价，现价 $739 赔率一般",
            contrast: {
              left: "6.13x P/B",
              leftLabel: "现价对 FY26 BVPS $120.64（27E ~3.0x）",
              right: "$780 / $799",
              rightLabel: "Base 目标 (+5.5%) / 概率加权 (+8.1%)",
            },
            anchor:
              "按中周期稳态（营收 $170B、毛利率 56%、EPS $62.18、ROE 25.2%）与 50% P/E + 50% ROE-P/B（Ke=10.5%, g=3.5%）交叉估值，基准仅值 $780，与现价 $739.08 仅差 +5.5%。",
            so: "追高 4.2x 峰值利润极易在周期下行时遭遇“EPS 腰斩+P/B 回归 1.6x”双杀，理想建仓区在 <$580–$620 左侧。",
          },
        ],
        footnotes: [
          { id: "1", text: "截至 2026-12-09 收盘 $739.08（+11.13%，52 周 $221.69–$1,255.00，-41.1% off peak）；10/2 基本股本 1,131.4M（$836.21B），Q4 FY26 稀释股本 1,147.0M（稀释市值 $847.72B），FY26 全年加权稀释 1,143.0M（+1.60% YoY）。" },
          { id: "2", text: "Q1 FY27 财报将于 2026-12-17 盘后发布：公司官方指引营收 $61.5B ± $1.5B、Non-GAAP 毛利率 86.25%、EPS $38.15。" },
        ],
      },
      en: {
        title: "One-Page Verdict: 87% Peak Margin Is a Cycle Reward, Not a Permanent Anchor",
        stance: "6-Gene Score 19.5/30 (Grade C+): CHIPS buyback unlock ($35.16B) fuels near-term momentum, but at 6.13x P/B ahead of $58B CapEx, $739 prices near our $780 Base (+5.5%)—wait for <$580–$620",
        summary:
          "On Dec 9, expiration of CHIPS buyback restrictions unlocked Micron's $35.16B repurchase authorization, sending MU +11.13% to $739.08 ($847.72B diluted cap, still -41.1% off June's $1,255 peak). Yet cyclical iron rules apply: at 87.0% Q4 gross margin and 74.6% GAAP OPM, a 4.2x Street FY27E P/E already anticipates the upcoming CapEx and depreciation squeeze.",
        points: [
          {
            judge: "Variant #1: $35.16B buyback unlock sparks momentum, but CapEx doubles to $55B–$58B",
            contrast: {
              left: "$35.16B",
              leftLabel: "Buyback unlocked Dec 9 (4.1% of cap)",
              right: "$55B–$58B",
              rightLabel: "FY27E Gross CapEx (vs FY26 $30.7B)",
            },
            anchor:
              "FY26 OCF of $89.68B and Adjusted FCF of $62.31B easily fund near-term buybacks, yet FY27E gross CapEx surges near $55B–$58B, locking in a $24B–$28B annual D&A cliff by FY28–29E.",
            so: "Buybacks and Dec 17's Q1 FY27 earnings ($61.5B / $38.15 guide) create tactical upside, but multi-year FCF compression looms.",
          },
          {
            judge: "Variant #2: Strip $32.0B refundable SCA deposits from headline $68.27B net cash",
            contrast: {
              left: "$68.27B",
              leftLabel: "Headline FY26 net cash",
              right: "$36.27B",
              rightLabel: "Free excess net cash ex-$32.0B SCA",
            },
            anchor:
              "Customers wired $32.0B in refundable supply-capacity deposits to secure HBM allocation. Those balances are performance obligations/liabilities, not unencumbered shareholder cash.",
            so: "True FY26 excess cash is $36.27B ($31.6/sh), and our FY27E valuation strictly excludes projected $47B SCA deposits.",
          },
          {
            judge: "Variant #3: Dual-track mid-cycle valuation pins Base at $780 (+5.5%)—wait for <$580–$620",
            contrast: {
              left: "6.13x P/B",
              leftLabel: "Spot vs FY26 BVPS $120.64 (27E ~3.0x)",
              right: "$780 / $799",
              rightLabel: "Base (+5.5%) / Prob-Weighted (+8.1%)",
            },
            anchor:
              "Blending 50% Mid-Cycle P/E ($170B rev, 56% GM, $62.18 EPS) with 50% ROE-P/B (25.2% ROE, Ke=10.5%, g=3.5%) values MU at $780—barely above $739.08.",
            so: "Buying 4.2x peak earnings risks a double-whammy when margins normalize; target <$580–$620 for true asymmetry.",
          },
        ],
        footnotes: [
          { id: "1", text: "Based on Dec 9, 2026 close of $739.08 (+11.13%; 52w $221.69–$1,255.00, -41.1% off peak). Basic shares 1,131.4M ($836.21B); Q4 diluted 1,147.0M ($847.72B); FY26 avg diluted 1,143.0M (+1.60% YoY)." },
          { id: "2", text: "Q1 FY27 earnings release Dec 17 AMC: guidance $61.5B ± $1.5B revenue, 86.25% Non-GAAP GM, $38.15 EPS." },
        ],
      },
    },

    // 2. Zero-Diff FY26 10-K P&L Sheet (sheet)
    {
      id: "pnl-sheet",
      released: true,
      layout: "sheet",
      source: "Micron FY26 Form 10-K（四大业务分部 + 技术切分 + GAAP/Non-GAAP 0.00 差额轧平）",
      zh: {
        title: "零差额利润表：FY26 $1,331.9 亿暴增 +256% 与四大分部 70%–80% 营利率",
        stance: "DRAM 占 75.6%、NAND 占 23.9%，Q4 营收飙至 $542.3 亿且 Non-GAAP 营利率高达 82.3%",
        summary:
          "FY26 10-K 呈现了存储史上最暴力的盈利周期：CMBU、CDBU、MCBU、AEBU 四大分部营业利润率全部站上 70.6%–79.8%，合并营收 $133,188M（+256% YoY），扣减未分配费用 $1,851M 后 GAAP 营业利润达 $99,340M（74.59%），GAAP 净利 $84,969M（$74.33 EPS），Non-GAAP 净利 $86,758M（$75.52 EPS）。",
        sheet: {
          caption: "FY26 美光四大业务分部与集团利润表零差额穿透（单位：$百万，0.00 差额）",
          kpis: [
            { label: "FY26 总营收", value: "$133,188M", note: "+256% YoY · Q4 单季 $54,230M", tone: "good" },
            { label: "GAAP 营业利润", value: "$99,340M", note: "营利率 74.59% · Q4 NG OPM 82.3%", tone: "good" },
            { label: "GAAP / NG EPS", value: "$74.33 / $75.52", note: "NI $84,969M / NG $86,758M", tone: "good" },
            { label: "Q1 FY27E 指引", value: "$61.5B / $38.15", note: "NG GM 86.25% (12/17 盘后)", tone: "good" },
          ],
          headers: ["FY26 营收 ($M)", "FY26 分部 OP / 率", "Q4 加速快照"],
          rows: [
            {
              label: "计算与网络 (CMBU)",
              badge: "第一大营收",
              tone: "good",
              indent: 1,
              cells: [
                { text: "$43,085M", align: "right" },
                { text: "$31,225M (72.47%)", tone: "good", align: "right" },
                "Q4 $16,283M · 83% GM / 76% OPM（AI 服务器 DRAM/HBM 核心）",
              ],
            },
            {
              label: "云数据中心 (CDBU)",
              badge: "利润率之王",
              tone: "good",
              indent: 1,
              cells: [
                { text: "$37,592M", align: "right" },
                { text: "$29,539M (78.58%)", tone: "good", align: "right" },
                "Q4 $18,002M · 90% GM / 85% OPM（高毛利 HBM4 与企业 SSD）",
              ],
            },
            {
              label: "移动与客户端 (MCBU)",
              indent: 1,
              cells: [
                { text: "$36,601M", align: "right" },
                { text: "$29,208M (79.80%)", tone: "good", align: "right" },
                "Q4 $13,114M · 90% GM / 88% OPM（LP5X 手机与端侧内存）",
              ],
            },
            {
              label: "汽车与嵌入式 (AEBU)",
              indent: 1,
              cells: [
                { text: "$15,886M", align: "right" },
                { text: "$11,217M (70.61%)", align: "right" },
                "Q4 $6,824M · 84% GM / 79% OPM（智驾车规存储）",
              ],
            },
            {
              label: "其他 (Other)",
              indent: 1,
              cells: [
                { text: "$24M", align: "right" },
                { text: "$2M", align: "right" },
                "零星非分部收入",
              ],
            },
            {
              label: "= 合并总营收 / 分部 OP",
              rowKind: "subtotal",
              cells: [
                { text: "$133,188M", delta: "+256%", deltaTone: "good", tone: "highlight", align: "right" },
                { text: "$101,191M (75.98%)", tone: "good", align: "right" },
                "技术切分：DRAM $100,679M (75.59%) + NAND $31,785M (23.86%) + Other $724M",
              ],
            },
            {
              label: "− 未分配公司费用",
              indent: 1,
              cells: [
                { text: "—", align: "right" },
                { text: "-$1,851M", align: "right" },
                "含研发平台与集团公共管理费用",
              ],
            },
            {
              label: "= GAAP 营业利润",
              rowKind: "total",
              cells: [
                { text: "$133,188M", align: "right" },
                { text: "$99,340M (74.59%)", tone: "highlight", align: "right" },
                "101,191 − 1,851 = 99,340（0.00 差额）；Q4 86.8% GAAP / 87.0% NG GM",
              ],
            },
          ],
        },
        appendix: {
          title: "展开核对：地域营收结构与台湾产能地缘集中度",
          intro: "10-K 披露了销售分布与晶圆制造物理集中度：",
          items: [
            { label: "FY26 地域营收切分", value: "US 68.57% / TW 12.73% / CN+HK 10.98%", note: "美国本土需求占绝对大头，大中华区占比已降至 10.98%" },
            { label: "制造物理命门", value: "多数 DRAM 晶圆厂在台湾", note: "虽然需求 68.6% 在美，但绝大部分 DRAM 前端晶圆厂仍扎根台湾，台海地缘属核心物理尾险" },
          ],
        },
      },
      en: {
        title: "Zero-Diff P&L: FY26 $133.19B (+256%) Across 70%–80% OPM Segments",
        stance: "DRAM makes up 75.6% and NAND 23.9%; Q4 sales hit $54.23B with 82.3% Non-GAAP operating margin",
        summary:
          "FY26 10-K marks the strongest memory upcycle on record: CMBU, CDBU, MCBU, and AEBU each posted 70.6%–79.8% OPM. Segment sales sum to $133,188M (+256%) and segment OP to $101,191M; less $1,851M unallocated cost gives $99,340M GAAP OP (74.59%, 0.00 diff) and $74.33 GAAP / $75.52 Non-GAAP EPS.",
        sheet: {
          caption: "FY26 Micron Segment & Consolidated Zero-Diff P&L ($M, 0.00 diff)",
          kpis: [
            { label: "FY26 Revenue", value: "$133,188M", note: "+256% YoY · Q4 $54,230M", tone: "good" },
            { label: "GAAP Operating Inc.", value: "$99,340M", note: "74.59% OPM · Q4 NG OPM 82.3%", tone: "good" },
            { label: "GAAP / NG EPS", value: "$74.33 / $75.52", note: "NI $84,969M / NG $86,758M", tone: "good" },
            { label: "Q1 FY27E Guide", value: "$61.5B / $38.15", note: "86.25% NG GM (Dec 17 AMC)", tone: "good" },
          ],
          headers: ["FY26 Rev ($M)", "Segment OP / OPM", "Q4 Peak Snapshot"],
          rows: [
            {
              label: "Compute & Networking (CMBU)",
              badge: "Largest Unit",
              tone: "good",
              indent: 1,
              cells: [
                { text: "$43,085M", align: "right" },
                { text: "$31,225M (72.47%)", tone: "good", align: "right" },
                "Q4 $16,283M · 83% GM / 76% OPM (AI server DRAM & HBM)",
              ],
            },
            {
              label: "Cloud Data Center (CDBU)",
              badge: "Margin King",
              tone: "good",
              indent: 1,
              cells: [
                { text: "$37,592M", align: "right" },
                { text: "$29,539M (78.58%)", tone: "good", align: "right" },
                "Q4 $18,002M · 90% GM / 85% OPM (high-margin HBM4 & eSSD)",
              ],
            },
            {
              label: "Mobile & Client (MCBU)",
              indent: 1,
              cells: [
                { text: "$36,601M", align: "right" },
                { text: "$29,208M (79.80%)", tone: "good", align: "right" },
                "Q4 $13,114M · 90% GM / 88% OPM (LP5X flagship & AI PC)",
              ],
            },
            {
              label: "Auto & Embedded (AEBU)",
              indent: 1,
              cells: [
                { text: "$15,886M", align: "right" },
                { text: "$11,217M (70.61%)", align: "right" },
                "Q4 $6,824M · 84% GM / 79% OPM (automotive & edge)",
              ],
            },
            {
              label: "Other",
              indent: 1,
              cells: [
                { text: "$24M", align: "right" },
                { text: "$2M", align: "right" },
                "Residual non-segment items",
              ],
            },
            {
              label: "= Total Rev / Segment OP",
              rowKind: "subtotal",
              cells: [
                { text: "$133,188M", delta: "+256%", deltaTone: "good", tone: "highlight", align: "right" },
                { text: "$101,191M (75.98%)", tone: "good", align: "right" },
                "By tech: DRAM $100,679M (75.59%) + NAND $31,785M (23.86%) + Other $724M",
              ],
            },
            {
              label: "− Unallocated Corporate",
              indent: 1,
              cells: [
                { text: "—", align: "right" },
                { text: "-$1,851M", align: "right" },
                "Shared R&D & corporate overhead",
              ],
            },
            {
              label: "= Consolidated GAAP OP",
              rowKind: "total",
              cells: [
                { text: "$133,188M", align: "right" },
                { text: "$99,340M (74.59%)", tone: "highlight", align: "right" },
                "101,191 − 1,851 = 99,340 (0.00 diff); Q4 86.8% GAAP / 87.0% NG GM",
              ],
            },
          ],
        },
        appendix: {
          title: "Geographic Revenue Mix & Taiwan Fab Concentration",
          intro: "10-K revenue location vs. physical manufacturing footprint:",
          items: [
            { label: "FY26 Geo Revenue Split", value: "US 68.57% / TW 12.73% / CN+HK 10.98%", note: "US demand dominates while Greater China has trimmed to 10.98%" },
            { label: "Physical Fab Tail Risk", value: "Most DRAM Fabs in Taiwan", note: "Despite 68.6% US billing, most leading DRAM wafer fabs sit in Taiwan—making Strait tension a core physical risk" },
          ],
        },
      },
    },

    // 3. CapEx Surge & D&A Cliff (chart: combo)
    {
      id: "capex-cliff",
      released: true,
      layout: "chart",
      chart: "combo",
      source: "Micron FY26 10-K（OCF $89.68B / CapEx $30.71B / D&A $9.50B）及 FY27–29E CapEx 与折旧悬崖测算",
      zh: {
        title: "重资产警报：FY27E CapEx 飙至 $580 亿，折旧悬崖直冲 $280 亿",
        stance: "FY26 折旧只占营收 7.1%（$9.5B），但 FY27E 总 CapEx 翻倍至 $55B–$58B 后，FY28–29E 年折旧将暴增近 3 倍至 $24B–$28B",
        summary:
          "半导体制造与轻资产设计芯片的最大区别在于“资本开支滞后反噬利润表”。FY26 美光只花了 $30.71B 总 CapEx（且收到 $3.32B 政府补贴，调整后 FCF 高达 $62.31B），年折旧仅 $9.50B；随着 FY27E 总 CapEx 翻倍至 $55B–$58B，一旦存储价格从高位回落，FY28–29E $24B–$28B 的刚性年折旧将成为毛利率杀手。",
        comboChart: {
          caption: "FY26A–FY29E 总资本开支中枢（左轴柱状，$B）vs. 年度折旧费用中枢爬坡（右轴折线，$B）",
          categories: ["FY26A", "FY27E", "FY28E", "FY29E"],
          barName: "总资本开支 (Gross CapEx)",
          barValues: [30.71, 56.5, 45.0, 40.0],
          barSuffix: "B",
          lineName: "年度折旧 D&A 悬崖",
          lineValues: [9.50, 15.0, 24.0, 28.0],
          lineSuffix: "B",
        },
      },
      en: {
        title: "Heavy-Asset Alert: FY27E CapEx Hits $58B Ahead of a $28B D&A Cliff",
        stance: "FY26 D&A was just 7.1% of sales ($9.50B), but doubling FY27E CapEx to $55B–$58B drives annual depreciation toward $24B–$28B by FY28–29E",
        summary:
          "Unlike fabless designers, memory fabs eat cash upfront and bleed depreciation later. In FY26 Micron spent $30.71B gross CapEx (offset by $3.32B government grants for $62.31B Adjusted FCF) with just $9.50B D&A; as FY27E CapEx jumps to $55B–$58B, a $24B–$28B annual D&A wave hits FY28–29E just as pricing normalizes.",
        comboChart: {
          caption: "FY26A–FY29E Gross CapEx Midpoint (Left Bars, $B) vs. Annual D&A Ramp (Right Line, $B)",
          categories: ["FY26A", "FY27E", "FY28E", "FY29E"],
          barName: "Gross CapEx",
          barValues: [30.71, 56.5, 45.0, 40.0],
          barSuffix: "B",
          lineName: "Annual D&A Cliff",
          lineValues: [9.50, 15.0, 24.0, 28.0],
          lineSuffix: "B",
        },
      },
    },

    // 4. Memory Triopoly & CXMT Compare (compare)
    {
      id: "triopoly-compare",
      released: true,
      layout: "compare",
      source: "SK 海力士 / 三星电子 2026 Q3 财报、Micron FY26 10-K 及 CXMT 产能追踪",
      zh: {
        title: "三强格局与长鑫变量：HBM4 寡头壁垒 vs. 35 万片大陆产能追击",
        stance: "韩美三强共扼 HBM 咽喉且全线 4.2x–6.0x 低倍定价，长鑫月产冲至 35 万片已逼近美光（37.5 万片）",
        summary:
          "美光并不是孤军奋战——整条存储赛道都在享受暴利且共同面对“周期见顶折扣”：SK 海力士 Q3 营收 KRW 104.62 万亿、营利率 80.0%、坐拥 KRW 98.7 万亿净现金也只卖 4.7x–6.0x；三星 DS 部门 Q3 营利 KRW 106.5 万亿（~72.4% OPM）仅 ~4.2x。而在传统 DRAM 与中端市场，长鑫存储（CXMT）已扩至 ~35 万片/月（对比美光 ~37.5 万片/月），正在重塑中低端周期底部。",
        compare: {
          left: {
            name: "Micron + SK 海力士 + 三星（HBM4 三极核）",
            lines: [
              "SK 海力士：HBM 份额 ~48–50%，Q3 80.0% OPM，KRW 98.7T 净现金，仅 4.7–6.0x P/E",
              "三星电子：HBM 份额 ~30–33%，Q3 DS 营利 KRW 106.5T（~72.4% OPM），~4.2x P/E",
              "美光科技：HBM 份额稳步提升，Q4 87% NG GM / 82.3% OPM，Q1 指引再冲 $61.5B",
              "共同特征：市场拒绝给周期峰值给高 PE，全行业估值锚定中周期 ROE 与 P/B",
            ],
          },
          right: {
            name: "CXMT（长鑫存储）+ 周期回归压力",
            lines: [
              "长鑫产能跃升：约 350k wpm（已逼近美光 375k wpm 量级），加速国产替代",
              "传统 DDR4/DDR5 与消费端价格弹性在供需平衡后首先承压",
              "若 FY28 行业新增晶圆开出叠加折旧跳升至 $24B–$28B，毛利将从 87% 向 50%–56% 回归",
              "美光唯二盾牌：HBM4 高端良率捆绑 + 提前收进来的 $32B→$47B 客户押金",
            ],
          },
        },
      },
      en: {
        title: "Memory Triopoly & CXMT: HBM4 Dominance vs. 350k wpm Catch-Up",
        stance: "SK Hynix (4.7x–6.0x) and Samsung (~4.2x) trade at identical peak-cycle discounts while CXMT scales to ~350k wpm vs Micron's 375k wpm",
        summary:
          "Micron's low headline P/E isn't an isolated anomaly: SK Hynix posted 80.0% OPM and KRW 98.7T net cash in Q3 yet trades at 4.7x–6.0x, while Samsung DS earned KRW 106.5T OP (~72.4% OPM) at ~4.2x. Meanwhile CXMT's ~350k wpm capacity now rivals Micron's ~375k wpm in legacy DRAM.",
        compare: {
          left: {
            name: "Micron + SK Hynix + Samsung (HBM4 Core)",
            lines: [
              "SK Hynix: ~48–50% HBM share, 80.0% Q3 OPM, KRW 98.7T net cash, 4.7x–6.0x P/E",
              "Samsung: ~30–33% HBM share, KRW 106.5T Q3 DS OP (~72.4% OPM), ~4.2x P/E",
              "Micron: Q4 87% NG GM / 82.3% OPM, guiding Q1 FY27 to $61.5B",
              "Shared reality: market refuses to capitalize peak margins—anchoring to mid-cycle ROE & P/B",
            ],
          },
          right: {
            name: "CXMT & Mean-Reversion Pressures",
            lines: [
              "CXMT capacity reaches ~350k wpm—approaching Micron's ~375k wpm footprint",
              "Commodity DDR4/DDR5 pricing faces faster normalization once bit supply catches up",
              "Combined with $24B–$28B D&A in FY28–29E, GM reverts from 87% toward 50%–56%",
              "Micron's shields: HBM4 qualification lock-in + $32B→$47B SCA customer deposits",
            ],
          },
        },
      },
    },

    // 5. $32B SCA Deposit Cash Bridge (bridge)
    {
      id: "cash-bridge",
      released: true,
      layout: "bridge",
      source: "Micron FY26 Form 10-K 资产负债表与客户供应协议（SCA）附注",
      zh: {
        title: "净现金排雷桥：$682.7 亿表观净现金扣掉 $320 亿押金后仅剩 $362.7 亿",
        stance: "客户预付的 $320 亿 SCA 可退押金不是股东白捡的现金，估值严禁重复加回",
        summary:
          "FY26 末美光账上现金及投资高达 $73.45B、总债务仅 $5.18B，表面净现金达 $68.27B；但附注揭示其中 $32.00B 属于可退还的客户供应协议押金（SCA）。扣除后 FY26 真正自由净现金为 $36.27B（$31.6/股）；推演至 FY27E，即使押金升至 $47.0B，自由净现金底盘也按 $110.8B 严格去重。",
        bridge: {
          caption: "FY26 美光真实超额自由净现金零差额桥（单位：$十亿，73.45 − 5.18 − 32.00 = 36.27）",
          steps: [
            {
              label: "1. FY26 账面现金与投资",
              value: 73.45,
              kind: "base",
              display: "$73.45B",
              note: "受惠于 $89.68B 经营现金流与客户锁单预付款，流动性处于历史巅峰。",
            },
            {
              label: "2. − 账面有息债务总额",
              value: -5.18,
              kind: "sub",
              display: "-$5.18B",
              note: "扣减全部债务后，表观净现金为 $68.27B（对应现 EV $779.45B）。",
            },
            {
              label: "3. − 可退还 SCA 客户押金",
              value: -32.0,
              kind: "sub",
              display: "-$32.00B",
              note: "客户为锁 HBM 产能预付的可退/履约押金，属经营负债，严禁在估值中直接送给股东。",
            },
            {
              label: "= FY26 真实自由净现金",
              value: 36.27,
              kind: "total",
              display: "$36.27B",
              note: "精确零差额轧平（$31.6/股）。FY27E 预计升至 $110.8B（已扣 $47B SCA 押金）。",
            },
          ],
        },
      },
      en: {
        title: "Cash Quality Bridge: Stripping $32B Refundable Deposits from $68.27B Net Cash",
        stance: "Customers' $32.0B refundable SCA deposits are performance liabilities, leaving $36.27B ($31.6/sh) in true free excess net cash",
        summary:
          "Micron's FY26 balance sheet displays $73.45B cash/investments minus $5.18B debt = $68.27B headline net cash. Stripping $32.00B in refundable SCA capacity deposits leaves $36.27B true free net cash ($31.6/sh)—rising to $110.8B ex-$47B SCA in FY27E.",
        bridge: {
          caption: "FY26 Micron Free Excess Net Cash Zero-Diff Bridge ($B; 73.45 − 5.18 − 32.00 = 36.27)",
          steps: [
            {
              label: "1. FY26 Cash & Investments",
              value: 73.45,
              kind: "base",
              display: "$73.45B",
              note: "Swollen by $89.68B operating cash flow and customer capacity prepayments.",
            },
            {
              label: "2. − Total Debt",
              value: -5.18,
              kind: "sub",
              display: "-$5.18B",
              note: "Leaves $68.27B headline net cash (headline EV $779.45B).",
            },
            {
              label: "3. − Refundable SCA Deposits",
              value: -32.0,
              kind: "sub",
              display: "-$32.00B",
              note: "Customer capacity deposits are refundable/delivery liabilities, not unencumbered equity cash.",
            },
            {
              label: "= FY26 True Free Net Cash",
              value: 36.27,
              kind: "total",
              display: "$36.27B",
              note: "Zero-diff exact ($31.6/sh). Expands to $110.8B ex-$47B SCA deposits in FY27E.",
            },
          ],
        },
      },
    },

    // 6. Dual-Track Valuation Scenarios & Kill Switches (scenarios)
    {
      id: "valuation",
      released: true,
      layout: "scenarios",
      source: "Micron 双轨估值模型（50% 中周期 P/E + FY27E 自由净现金 + 50% ROE-P/B）、6 基因 19.5/30（C+）",
      zh: {
        title: "双轨估值标尺、<$580–$620 左侧纪律与周期 Kill Switch",
        stance: "基准 $780（+5.5%）、概率加权 $799（+8.1%）；$739 现价已接近基准，最佳击球区在 <$580–$620",
        summary:
          "放弃“用 $175 峰值 EPS 乘 10 倍喊 $1,750”的线性幻想。采用周期股黄金双轨：① 50% 权重看中周期常态盈利（$170B 营收、56% 毛利、$62.18 EPS）+ FY27E 自由净现金（$110.8B，已扣 $47B SCA）；② 50% 权重看 FY27E BVPS $247.0 与中周期 ROE 25.2% 对应的 ROE-P/B（Ke=10.5%, g=3.5%）。基准落地 $780。",
        formula: {
          title: "美光双轨估值定价公式（50% 中周期 P/E + 50% ROE-P/B）",
          expression: "Base 目标价 = 50% × (中周期 EPS $62.18 × 11x + 自由净现金 $96.6/sh) + 50% × (FY27E BVPS $247.0 × 3.10x) ≈ $780",
          variables: [
            { symbol: "$62.18", meaning: "Base 中周期稳态 EPS（营收 $170B、毛利率 56%，已充分消化 $24B+ 折旧）" },
            { symbol: "$247.0", meaning: "FY27E 每股净资产 BVPS（FY26 $120.64 叠加强劲利润留存，现价约 3.0x 27E P/B）" },
            { symbol: "$799", meaning: "概率加权期望（25%×$406 + 50%×$780 + 25%×$1,232），相对 $739.08 仅 +8.1%" },
          ],
          note: "击球纪律：现价 $739 不追高；回落至 <$580–$620 分批左侧配置；12/17 财报若脉冲冲高 >$950–$1,050 分批兑现。",
        },
        scenarios: {
          caption: "12–18 个月双轨目标价标尺（锚定 2026-12-09 收盘 $739.08）",
          cards: [
            {
              tag: "乐观情景 Bull (25%)",
              title: "HBM4 超级短缺延续至 FY28 + $35.16B 回购强力缩股",
              headline: "$1,232 / 股",
              tone: "bull",
              range: { min: 1080, max: 1300, scaleMax: 1400, baseline: 739.08, baselineLabel: "现价 $739.08", unit: "$" },
              metrics: [
                { label: "中周期重估锚", value: "高景气延续 · ROE >35%" },
                { label: "回购缩股助力", value: "$35.16B 授权全额落地" },
                { label: "潜在上行空间", value: "+66.7%" },
              ],
              premise: "AI 推理带动 HBM4 供不应求超预期延长，NAND 与 DRAM 同步维持高毛利，推动估值冲回前高附近。",
              verdict: "高赔率右侧期权，若 2027 年真冲向 $1,100–$1,230 应果断锁利。",
            },
            {
              tag: "基准情景 Base (50%)",
              title: "中周期稳态回归（$170B 营收 / 56% GM / 25.2% ROE）",
              headline: "$780 / 股",
              tone: "base",
              range: { min: 700, max: 860, scaleMax: 1400, baseline: 739.08, baselineLabel: "现价 $739.08", unit: "$" },
              metrics: [
                { label: "中周期 EPS / ROE", value: "$62.18 / 25.2%" },
                { label: "FY27E 自由净现金", value: "$110.8B (ex-$47B SCA)" },
                { label: "潜在上行空间", value: "+5.5%" },
              ],
              premise: "12/17 财报兑现强业绩后，2027 年起行业资本开支与折旧抬升逐步拉平盈利斜率，估值锚定双轨中枢。",
              verdict: "现价 $739 已非常接近 $780 基准，赔率仅 +5.5%，耐心等黄金坑。",
            },
            {
              tag: "悲观情景 Bear (25%)",
              title: "AI 资本开支减速 + 长鑫冲击 + $58B CapEx 折旧反噬",
              headline: "$406 / 股",
              tone: "bear",
              range: { min: 350, max: 460, scaleMax: 1400, baseline: 739.08, baselineLabel: "现价 $739.08", unit: "$" },
              metrics: [
                { label: "下修场景", value: "GM 跌破 40% · P/B 回 1.6x" },
                { label: "潜在回撤风险", value: "-45.1%" },
              ],
              premise: "全球新增晶圆与长鑫放量撞上云厂削减 CapEx，刚性 $24B–$28B 折旧引爆盈利腰斩与 P/B 杀估值。",
              verdict: "典型存储周期下行剧痛，也是为何绝不在 $739 满仓赌峰值盈利的原因。",
            },
          ],
          gauges: {
            title: "12/17 财报及未来 4 季必盯 5 项指针（6 基因 19.5/30，C+）",
            items: [
              { index: "01", label: "12/17 Q1 FY27 业绩与 Q2 指引", signal: "核验 Q1 $61.5B / 86.25% GM / $38.15 EPS 是否超预期，以及 Q2 毛利率指引拐点" },
              { index: "02", label: "$35.16B 回购执行节奏", signal: "观察 CHIPS 禁令到期后实际单季回购注销金额，是否真金白银对冲周期波动" },
              { index: "03", label: "FY27E $55B–$58B CapEx 纪律", signal: "警惕管理层继续上修 CapEx 突破 $60B，那将进一步压低 2028 年自由现金流" },
              { index: "04", label: "SCA 客户押金变动", signal: "紧盯 $32B→$47B 押金池是否稳定锁单，防范客户砍单退押金" },
              { index: "05", label: "DRAM/NAND 现货价与库存", signal: "监测传统 DRAM 合约价及长鑫扩产对中端份额的挤出速度" },
            ],
          },
        },
      },
      en: {
        title: "Dual-Track Valuation Ruler, <$580–$620 Entry Zone & Cycle Kill Switches",
        stance: "Base $780 (+5.5%), Prob-Weighted $799 (+8.1%); spot $739 already sits near Base—wait patiently for <$580–$620",
        summary:
          "Reject linear peak-cycle math. Our dual-track framework blends 50% Mid-Cycle P/E ($170B sales, 56% GM, $62.18 EPS + $110.8B FY27E free net cash ex-$47B SCA) and 50% ROE-P/B (FY27E BVPS $247.0, 25.2% ROE, Ke=10.5%, g=3.5%)—converging at $780 Base.",
        formula: {
          title: "Dual-Track Valuation Formula (50% Mid-Cycle P/E + 50% ROE-P/B)",
          expression: "Base = 50% × ($62.18 Mid-Cycle EPS × 11x + $96.6/sh Free Cash) + 50% × ($247.0 FY27E BVPS × 3.10x) ≈ $780",
          variables: [
            { symbol: "$62.18", meaning: "Normalized mid-cycle EPS ($170B sales, 56% GM absorbing $24B+ D&A)" },
            { symbol: "$247.0", meaning: "FY27E BVPS (up from $120.64 in FY26; spot trades ~3.0x FY27E P/B)" },
            { symbol: "$799", meaning: "Prob-weighted target (25%×$406 + 50%×$780 + 25%×$1,232), +8.1% vs. $739.08" },
          ],
          note: "Discipline: do not chase $739; accumulate below $580–$620 and trim into rallies >$950–$1,050.",
        },
        scenarios: {
          caption: "12–18 Month Dual-Track Target Ruler (anchored to Dec 9, 2026 close $739.08)",
          cards: [
            {
              tag: "Bull Case (25%)",
              title: "HBM4 shortage extends into FY28 + aggressive $35.16B buybacks",
              headline: "$1,232 / sh",
              tone: "bull",
              range: { min: 1080, max: 1300, scaleMax: 1400, baseline: 739.08, baselineLabel: "Spot $739.08", unit: "$" },
              metrics: [
                { label: "Mid-Cycle Anchor", value: "Sustained ROE >35%" },
                { label: "Buyback Tailwind", value: "$35.16B auth executed" },
                { label: "Price Upside", value: "+66.7%" },
              ],
              premise: "AI inference keeps HBM4 sold out past FY28 while buybacks retire shares rapidly.",
              verdict: "High-torque upside; scale out systematically if shares revisit $1,100–$1,230.",
            },
            {
              tag: "Base Case (50%)",
              title: "Mean reversion to $170B sales / 56% GM / 25.2% mid-cycle ROE",
              headline: "$780 / sh",
              tone: "base",
              range: { min: 700, max: 860, scaleMax: 1400, baseline: 739.08, baselineLabel: "Spot $739.08", unit: "$" },
              metrics: [
                { label: "Mid-Cycle EPS / ROE", value: "$62.18 / 25.2%" },
                { label: "FY27E Free Net Cash", value: "$110.8B (ex-$47B SCA)" },
                { label: "Price Upside", value: "+5.5%" },
              ],
              premise: "Strong Dec 17 print gives way to rising CapEx and D&A normalizing margins toward mid-cycle.",
              verdict: "Spot $739 offers limited +5.5% upside to Base; patience for <$580–$620 pays.",
            },
            {
              tag: "Bear Case (25%)",
              title: "Cloud CapEx pause + CXMT pressure + $58B CapEx D&A squeeze",
              headline: "$406 / sh",
              tone: "bear",
              range: { min: 350, max: 460, scaleMax: 1400, baseline: 739.08, baselineLabel: "Spot $739.08", unit: "$" },
              metrics: [
                { label: "Downcycle Stress", value: "GM <40% · P/B 1.6x" },
                { label: "Downside Risk", value: "-45.1%" },
              ],
              premise: "New industry wafers plus CXMT ramp meet softer cloud spending while $24B–$28B D&A crushes earnings.",
              verdict: "Classic memory downcycle risk—why paying 6.1x book at peak margins lacks safety.",
            },
          ],
          gauges: {
            title: "5 Mandatory Gauges Starting Dec 17 Earnings (6-Gene 19.5/30, C+)",
            items: [
              { index: "01", label: "Dec 17 Q1 Print & Q2 Guide", signal: "Verify $61.5B / 86.25% GM / $38.15 EPS beat and watch Q2 margin trajectory" },
              { index: "02", label: "$35.16B Buyback Pace", signal: "Track actual quarterly share retirements following CHIPS restriction expiry" },
              { index: "03", label: "FY27E $55B–$58B CapEx Cap", signal: "Flag any hike past $60B as negative for FY28–29E FCF" },
              { index: "04", label: "SCA Deposit Stability", signal: "Confirm $32B→$47B customer prepayments hold without cancellations" },
              { index: "05", label: "Spot DRAM & CXMT Share", signal: "Monitor commodity DDR4/DDR5 pricing as CXMT ramps ~350k wpm" },
            ],
          },
        },
      },
    },
  ],
};
