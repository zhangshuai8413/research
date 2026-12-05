import type { Book } from "../types";

export const intelBook: Book = {
  id: "intel",
  shelf: "company",
  updated: "2026-12-02",
  frame: {
    zh: {
      title: "读这本先问三句",
      points: [
        "表面 60x+ 市盈率是不是太贵？先把主业（单季赚 53 亿）和代工（单季亏 18.5 亿）拆开算账。",
        "18A/14A 和 EMIB-T 到底谁先变现？前道晶圆要熬到 2028，先进封装正在承接台积电溢单。",
        "10 月单日暴跌 29% 后，底在哪里、天花板在哪里？主业安全垫 vs 美国本土代工的十倍期权。",
      ],
    },
    en: {
      title: "Three questions for this book",
      points: [
        "Is 60x+ P/E actually expensive? Split core chip design ($5.3B/qtr profit) from Foundry (-$1.85B/qtr loss) first.",
        "Which monetizes first: 18A/14A or EMIB-T? Leading-edge wafers take until 2028; advanced packaging captures TSMC overflow now.",
        "After the 29% single-day October crash, where is the floor vs. ceiling? Core earnings floor vs. US foundry ten-bagger option.",
      ],
    },
  },
  zh: {
    title: "Intel（英特尔）：国家资本托底下的 IDM 2.0 反转",
    stance: "主业印钞扛代工，用 SOTP 与 2028 稳态给帝国定价",
    blurb: "拆透 2026 Q3 零差额分部账、18A/14A 与台积电路线对决、EMIB-T 封装套利、SCIP 少数股东排雷、中国敞口压力测试与万亿十倍股算术。",
  },
  en: {
    title: "Intel: The IDM 2.0 Turnaround Under Sovereign Capital",
    stance: "Core design cash cow subsidizing foundry — price it via SOTP & 2028 steady state",
    blurb: "Zero-diff Q3 2026 segment reconciliation, 18A/14A vs. TSMC flowcharts, EMIB-T packaging arbitrage, SCIP NCI audit, China stress test, and the $1T ten-bagger math.",
  },
  chapters: [
    // 1. Architecture / Relationship Diagram (飞书关系图)
    {
      id: "flywheel",
      released: true,
      layout: "diagram",
      source: "Intel 2026 Q3 Form 10-Q；美国商务部与 NVIDIA 公开协议（截至 2026-12-02）",
      zh: {
        title: "商业飞轮与生态关系图",
        stance: "这不是一家单纯亏损的公司，而是「高盈利设计帝国 + 国家托底资本 + 重资产代工赌注」的三层耦合体",
        summary:
          "把英特尔想象成一家「楼上开高毛利芯片设计店、楼下自建百亿美元晶圆厂」的公司：2026 Q3 楼上（CCPG + DCAI）单季狂赚 53.2 亿美元，加上美国政府 89 亿、NVIDIA 50 亿与 540 亿账面现金，硬扛楼下代工每年近百亿投入，博弈 2028 年外部大客户放量。",
        diagram: {
          mode: "architecture",
          caption: "Intel IDM 2.0 生态拓扑与现金流传导关系图（2026 Q3 口径）",
          groups: [
            {
              title: "Intel Products（设计现金牛）",
              subtitle: "Q3 合计营收 $154.2 亿 · 营业利润 $53.2 亿（OPM 34.5%）",
              tone: "core",
              nodes: [
                {
                  title: "DCAI 数据中心与 AI",
                  badge: "头号引擎",
                  metric: "$73.18 亿（+78% YoY）",
                  note: "OPM 飙升至 41.5%，受益 AI Agent 沙箱 CPU 需求与定制芯片放量。",
                },
                {
                  title: "CCPG 客户端与物理 AI",
                  badge: "现金底座",
                  metric: "$80.97 亿（OPM 28.2%）",
                  note: "桌面份额重回 70%+，短期受全球内存短缺与 PC 库存拖累。",
                },
              ],
            },
            {
              title: "外部输血与国家背书底座",
              subtitle: "17 个季度以来首次净现金转正（+$38.7 亿）",
              tone: "capital",
              nodes: [
                {
                  title: "美国政府战略入股",
                  badge: "核心托底",
                  metric: "$89 亿 · 4.333 亿股",
                  note: "成本 $20.47/股（增发后占 ~8.2%），附带锁定代工控股权认股权证。",
                },
                {
                  title: "NVIDIA + 账面流动性",
                  badge: "安全垫",
                  metric: "现金 $540.1 亿 · 债务 $501.3 亿",
                  note: "NVIDIA $50 亿入股（$23.28/股）+ 2026 Q3 $230 亿公开发行，S&P/Fitch 维持 BBB。",
                },
              ],
            },
            {
              title: "Intel Foundry（重资产突围）",
              subtitle: "Q3 营收 $66.97 亿（外部仅 $4.06 亿 / 6.1%）· 亏损 -$18.53 亿",
              tone: "risk",
              nodes: [
                {
                  title: "前道埃米制程（18A / 14A）",
                  badge: "长期期权",
                  metric: "18A 良率 ~70%",
                  note: "18A-P 拿下首个 5 年期外部大客户；14A 押注 High-NA EUV，2028 量产。",
                },
                {
                  title: "EMIB-T / Foveros 先进封装",
                  badge: "最快变现",
                  metric: "台积电 CoWoS 溢出套利",
                  note: "微软 Azure 官宣采用 EMIB；Google TPU / AWS / Meta 深度评估中。",
                },
              ],
            },
          ],
          relations: [
            {
              from: "CCPG + DCAI",
              to: "Intel Foundry",
              label: "提供单季 $62.91 亿内部保底晶圆订单，并用 $53.2 亿主业利润反哺 CapEx",
              tone: "good",
            },
            {
              from: "美国政府 + $540 亿现金",
              to: "Intel Foundry",
              label: "无痛扛过 2026–2027 年净 CapEx $220–$260 亿与负 FCF 死亡谷",
              tone: "good",
            },
            {
              from: "EMIB-T 封装 + 18A-P/14A",
              to: "外部 Tier-1 客户",
              label: "需新增 $100–$150 亿/年高毛利外部营收，才能实现 2028 年底代工打平",
              tone: "warn",
            },
          ],
          callout: {
            title: "核心洞察：为何不能直接看合并 Forward P/E？",
            body: "把年化赚超 $210 亿营业利润的芯片设计主业，和年化亏 $75–$80 亿的重资产代工厂塞在同一张利润表里，会把合并 P/E 扭曲成 60x–70x+。正确定价法必须拆成「设计主业现金流 + Foundry 扭亏期权 + 隐形股权资产」。",
            tone: "tip",
          },
        },
      },
      en: {
        title: "Business Flywheel & Ecosystem Map",
        stance: "Not a simply unprofitable chipmaker, but a 3-layer coupling of design cash cows, sovereign capital, and a foundry moonshot",
        summary:
          "Think of Intel as running a high-margin chip design studio upstairs ($5.32B Q3 operating profit) while building a $100B+ foundry downstairs (-$1.85B Q3 loss), buffered by $8.9B US government equity, $5B from NVIDIA, and $54B in cash.",
        diagram: {
          mode: "architecture",
          caption: "Intel IDM 2.0 Ecosystem Topology & Cash Flow Links (Q3 2026)",
          groups: [
            {
              title: "Intel Products (Design Cash Cow)",
              subtitle: "Q3 Rev $15.42B · Operating Profit $5.32B (34.5% OPM)",
              tone: "core",
              nodes: [
                {
                  title: "DCAI (Data Center & AI)",
                  badge: "#1 Engine",
                  metric: "$7.32B (+78% YoY)",
                  note: "41.5% OPM driven by AI Agent sandbox CPU surge and custom silicon.",
                },
                {
                  title: "CCPG (Client & Physical AI)",
                  badge: "Cash Base",
                  metric: "$8.10B (28.2% OPM)",
                  note: "Desktop share back to 70%+, near-term drag from global memory shortage.",
                },
              ],
            },
            {
              title: "Sovereign & Liquidity Floor",
              subtitle: "First net cash position in 17 quarters (+$3.87B)",
              tone: "capital",
              nodes: [
                {
                  title: "U.S. Government Stake",
                  badge: "Policy Floor",
                  metric: "$8.9B · 433.3M shares",
                  note: "$20.47/sh cost (~8.2% post-dilution), with warrants locking foundry control.",
                },
                {
                  title: "NVIDIA + Balance Sheet",
                  badge: "Safety Cushion",
                  metric: "$54.0B Cash vs. $50.1B Debt",
                  note: "NVIDIA $5B stake ($23.28/sh) + Q3 $23B equity raise; S&P/Fitch BBB.",
                },
              ],
            },
            {
              title: "Intel Foundry (Heavy CapEx Bet)",
              subtitle: "Q3 Rev $6.70B (External only $406M / 6.1%) · Loss -$1.85B",
              tone: "risk",
              nodes: [
                {
                  title: "Leading-Edge Logic (18A / 14A)",
                  badge: "Long Option",
                  metric: "18A Yield ~70%",
                  note: "First 5-yr external 18A-P customer signed; 14A bets on High-NA EUV for 2028.",
                },
                {
                  title: "EMIB-T / Foveros Packaging",
                  badge: "Fastest Monetizer",
                  metric: "TSMC CoWoS Overflow",
                  note: "Microsoft Azure signed EMIB; Google TPU / AWS / Meta evaluating.",
                },
              ],
            },
          ],
          relations: [
            {
              from: "CCPG + DCAI",
              to: "Intel Foundry",
              label: "Supplies $6.29B/qtr internal wafer baseload and $5.32B/qtr profit to fund CapEx",
              tone: "good",
            },
            {
              from: "US Gov + $54B Cash",
              to: "Intel Foundry",
              label: "Bridges the 2026–2027 $22B–$26B net CapEx peak and negative FCF valley",
              tone: "good",
            },
            {
              from: "EMIB-T + 18A-P/14A",
              to: "Tier-1 External Clients",
              label: "Needs $10B–$15B/yr new external revenue to reach Foundry breakeven by late 2028",
              tone: "warn",
            },
          ],
          callout: {
            title: "Key Insight: Why Headline Forward P/E Misleads",
            body: "Combining a $21B+ annualized operating profit design business with an $8B/yr loss-making foundry distorts consolidated P/E to 60x–70x+. Proper valuation requires SOTP plus 2028 steady-state modeling.",
            tone: "tip",
          },
        },
      },
    },

    // 2. Bridge (零差额利润桥)
    {
      id: "reconcile",
      released: true,
      layout: "bridge",
      source: "Intel 2026 Q3 Form 10-Q（截至 2026-09-26）",
      zh: {
        title: "2026 Q3 零差额利润桥：主业赚 53 亿，代工亏 18.5 亿",
        stance: "不扣除分部间抵消和总部未分配项，根本看不懂 IDM 2.0 的真实账本",
        summary:
          "2026 Q3 英特尔合并营收 165.13 亿美元（+21% YoY），GAAP 营业利润 25.22 亿美元（OPM 15.3%）。把 6 个分部与调节项全部轧平到零差额，你会看到两个震撼事实：主业单季大赚 53.24 亿，而代工单季外部营收仅 4.06 亿美元（占代工收入仅 6.1%）。",
        bridge: {
          caption: "2026 Q3 分部营业利润 → 合并 GAAP 营业利润零差额瀑布桥（单位：百万美元）",
          steps: [
            {
              label: "1. DCAI 数据中心与 AI",
              value: 3039,
              kind: "base",
              display: "+$3,039M",
              note: "营收 $7,318M（+78% YoY），OPM 41.5%，Clearwater Forest 与定制芯片引爆利润。",
            },
            {
              label: "2. CCPG 客户端与物理 AI",
              value: 2285,
              kind: "add",
              display: "+$2,285M",
              note: "营收 $8,097M（-5% YoY），OPM 28.2%，桌面份额 70%+ 托底。",
            },
            {
              label: "3. All Other（Mobileye / IMS）",
              value: 179,
              kind: "add",
              display: "+$179M",
              note: "营收 $692M（-30% YoY，因 Altera 51% 已于 2025 Q3 出表，非主业崩塌）。",
            },
            {
              label: "4. Intel Foundry 晶圆代工",
              value: -1853,
              kind: "sub",
              display: "-$1,853M",
              note: "总营收 $6,697M，扣除 $6,291M 内部销售后，外部营收仅 $406M（占比 6.1%）。",
            },
            {
              label: "5. 总部未分配项（Unallocated）",
              value: -1058,
              kind: "sub",
              display: "-$1,058M",
              note: "集中列支的 SBC 股权激励（约 $586M/季）、重组费用与集团公共开支。",
            },
            {
              label: "6. 分部间抵消（Eliminations）",
              value: -70,
              kind: "sub",
              display: "-$70M",
              note: "剔除 Foundry 向自家 CCPG/DCAI 售卖晶圆的内部营收（-$6,291M）与存货毛利。",
            },
            {
              label: "= 合并 GAAP 营业利润总计",
              value: 2522,
              kind: "total",
              display: "$2,522M",
              note: "营收（$16,513M）与营业利润（$2,522M，OPM 15.3%）均实现零差额精确勾稽。",
            },
          ],
        },
        appendix: {
          title: "展开核对：2026 Q3 合并营收 $16,513M 零差额勾稽明细",
          intro: "Intel 采用 IDM 2.0 内部代工结算模式，必须剔除 $6,291M 内部晶圆销售方可还原合并总营收：",
          items: [
            { label: "DCAI + CCPG + All Other", value: "$16,107M", note: "$7,318M + $8,097M + $692M" },
            { label: "Intel Foundry 外部营收", value: "+$406M", note: "代工总营收 $6,697M − 内部销售抵消 $6,291M（外销占比 6.1%）" },
            { label: "合并总营收（零差额）", value: "$16,513M", note: "$16,107M + $406M = $16,513M（差额 $0）" },
          ],
        },
        footnotes: [
          { id: "1", text: "All Other 同比 -30% 系 Altera 51% 股权于 2025 Q3 出表所致，非剩余业务恶化。" },
          { id: "2", text: "总部未分配项 -$1,058M 中含集中列支的 SBC 约 $586M/季。" },
        ],
      },
      en: {
        title: "Q3 2026 Zero-Diff Profit Bridge: $5.3B Core vs. -$1.85B Foundry",
        stance: "Without intersegment eliminations and unallocated corporate costs, an IDM 2.0 P&L is unreadable",
        summary:
          "In Q3 2026, Intel posted $16.51B revenue (+21% YoY) and $2.52B GAAP operating profit (15.3% OPM). Reconciling every line to zero difference reveals $5.32B core design profit and just $406M (6.1%) external foundry revenue.",
        bridge: {
          caption: "Q3 2026 Segment Operating Income → Consolidated GAAP Operating Profit ($M)",
          steps: [
            {
              label: "1. DCAI (Data Center & AI)",
              value: 3039,
              kind: "base",
              display: "+$3,039M",
              note: "$7,318M revenue (+78% YoY), 41.5% OPM on Clearwater Forest & custom silicon.",
            },
            {
              label: "2. CCPG (Client & Physical AI)",
              value: 2285,
              kind: "add",
              display: "+$2,285M",
              note: "$8,097M revenue (-5% YoY), 28.2% OPM; 70%+ desktop share holds the floor.",
            },
            {
              label: "3. All Other (Mobileye / IMS)",
              value: 179,
              kind: "add",
              display: "+$179M",
              note: "$692M revenue (-30% YoY purely due to Altera 51% deconsolidation in Q3 2025).",
            },
            {
              label: "4. Intel Foundry",
              value: -1853,
              kind: "sub",
              display: "-$1,853M",
              note: "$6,697M total rev minus $6,291M internal sales = only $406M (6.1%) external rev.",
            },
            {
              label: "5. Corporate Unallocated",
              value: -1058,
              kind: "sub",
              display: "-$1,058M",
              note: "Centralized SBC (~$586M/qtr), restructuring charges, and shared R&D/G&A.",
            },
            {
              label: "6. Intersegment Eliminations",
              value: -70,
              kind: "sub",
              display: "-$70M",
              note: "Eliminates -$6,291M internal wafer sales and intercompany inventory profit.",
            },
            {
              label: "= Consolidated GAAP Operating Profit",
              value: 2522,
              kind: "total",
              display: "$2,522M",
              note: "Exact zero-difference reconciliation on both $16,513M revenue and $2,522M EBIT.",
            },
          ],
        },
        appendix: {
          title: "Reconciliation: Q3 2026 Consolidated Revenue ($16,513M) Zero-Diff Schedule",
          intro: "Under Intel's IDM 2.0 internal foundry accounting, $6,291M of internal wafer sales must be eliminated:",
          items: [
            { label: "DCAI + CCPG + All Other", value: "$16,107M", note: "$7,318M + $8,097M + $692M" },
            { label: "Intel Foundry External Rev.", value: "+$406M", note: "$6,697M total foundry rev minus $6,291M internal eliminations (6.1% external)" },
            { label: "Consolidated Revenue", value: "$16,513M", note: "$16,107M + $406M = $16,513M ($0 residual)" },
          ],
        },
        footnotes: [
          { id: "1", text: "All Other −30% YoY reflects the Q3 2025 deconsolidation of 51% of Altera, not core erosion." },
          { id: "2", text: "Corporate Unallocated (−$1,058M) includes ~$586M/qtr centralized SBC." },
        ],
      },
    },

    // 3. Feishu Rich Sheet: Peer Comp (半导体四巨头全景对标)
    {
      id: "peers",
      released: true,
      layout: "sheet",
      source: "各公司 2026 Q3 财报及 2026-12-01 市场收盘数据",
      zh: {
        title: "半导体四巨头全景对标（多维表）",
        stance: "放进全球四巨头坐标系，才看清英特尔「重资产折价 + 国家主权期权」的真实站位",
        summary:
          "相比轻资产纯设计（AMD / NVIDIA）与垄断纯代工（台积电），英特尔是唯一背负自建晶圆厂重折旧的 IDM 2.0 玩家。短期利润表最难看，但也是唯一具备美国本土埃米级制造主权的筹码。",
        sheet: {
          caption: "全球半导体四大核心标的横向对照（2026 年 12 月初 / Q3 财报）",
          kpis: [
            { label: "INTC 稀释市值", value: "$3,319 亿", note: "收盘价 $62.54 · 53.07 亿股", tone: "neutral" },
            { label: "DCAI 单季增速", value: "+78% YoY", note: "OPM 41.5% 创 15 年新高", tone: "good" },
            { label: "Q3 综合毛利率", value: "43.0%", note: "Q4 指引因内存短缺回落至 ~38%", tone: "warn" },
            { label: "表观 Forward P/E", value: "60x–70x+", note: "被代工亏损严重扭曲分母", tone: "bad" },
          ],
          headers: ["总市值", "Forward P/E", "核心引擎表现", "综合毛利率", "年度 CapEx", "最大结构短板"],
          rows: [
            {
              label: "Intel（INTC）",
              sublabel: "IDM 2.0（设计 + 代工）",
              badge: "高弹性反转",
              tone: "warn",
              cells: [
                "~$3,280–$3,319 亿",
                "~60x–70x+（扭曲）",
                "DCAI $73.2 亿（+78%）",
                "43.0% / 44.1%",
                "$200 亿+（2027 续升）",
                "代工巨亏 + 独立 AI 训练缺位",
              ],
            },
            {
              label: "AMD（AMD）",
              sublabel: "Fabless 纯设计",
              badge: "头号宿敌",
              tone: "info",
              cells: [
                "~$3,000–$3,500 亿",
                "~25x–35x",
                "EPYC Venice 2nm 发布",
                "~50%+",
                "极轻资产",
                "依赖台积电产能 + 软件弱于 CUDA",
              ],
            },
            {
              label: "TSMC（TSM）",
              sublabel: "Pure-Play 纯代工",
              badge: "代工霸主",
              tone: "good",
              cells: [
                "~$1.1–$1.2 万亿",
                "~20x–25x",
                "全球代工份额 71%–72.5%",
                "50%+ 稳态高位",
                "$500 亿+（客户预付覆盖）",
                "地缘集中度 + CoWoS 产能瓶颈",
              ],
            },
            {
              label: "NVIDIA（NVDA）",
              sublabel: "Fabless + CUDA 全栈",
              badge: "AI 帝国",
              tone: "good",
              cells: [
                "~$3.63 万亿",
                "~13x–16x",
                "数据中心 $1,076 亿（+110%）",
                "~70%+ 超级暴利",
                "轻资产设计",
                "云大厂自研 ASIC 分流",
              ],
            },
          ],
          callout: {
            title: "买方对标结论",
            body: "与 AMD 市值相近（约 $3,000–$3,500 亿）但结构完全相反：AMD 赢在轻资产高毛利，却受制于台积电晶圆配额；Intel 输在代工折旧失血，却手握自有 18A 产能冗余，得以在 AI Agent 爆发期接住全行业溢出的服务器 CPU 急单。",
            tone: "info",
          },
        },
      },
      en: {
        title: "Semiconductor Big-4 Peer Comparison",
        stance: "Only inside the Big-4 matrix can you see Intel's heavy-asset discount plus sovereign-manufacturing option",
        summary:
          "Compared to fabless peers (AMD, NVIDIA) and pure-play leader TSMC, Intel carries massive fab depreciation — making its near-term P&L ugly, yet giving it unique US leading-edge capacity.",
        sheet: {
          caption: "Global Semiconductor Big-4 Peer Comp (Early Dec 2026 / Q3 Filings)",
          kpis: [
            { label: "INTC Diluted Mkt Cap", value: "$331.9B", note: "$62.54 · 5.307B diluted shares", tone: "neutral" },
            { label: "DCAI Q3 Growth", value: "+78% YoY", note: "41.5% OPM, 15-yr high", tone: "good" },
            { label: "Q3 Gross Margin", value: "43.0%", note: "Q4 guided ~38% on memory crunch", tone: "warn" },
            { label: "Headline Fwd P/E", value: "60x–70x+", note: "Severely distorted by Foundry loss", tone: "bad" },
          ],
          headers: ["Market Cap", "Fwd P/E", "Core Engine", "Gross Margin", "Annual CapEx", "Key Structural Flaw"],
          rows: [
            {
              label: "Intel (INTC)",
              sublabel: "IDM 2.0 (Design + Fab)",
              badge: "Turnaround",
              tone: "warn",
              cells: [
                "~$328B–$332B",
                "~60x–70x+ (distorted)",
                "DCAI $7.32B (+78%)",
                "43.0% / 44.1%",
                "$20B+ (rising in 2027)",
                "Foundry losses + no top AI training GPU",
              ],
            },
            {
              label: "AMD (AMD)",
              sublabel: "Fabless Design",
              badge: "Key Rival",
              tone: "info",
              cells: [
                "~$300B–$350B",
                "~25x–35x",
                "EPYC Venice 2nm launch",
                "~50%+",
                "Asset-light",
                "TSMC allocation cap + weaker than CUDA",
              ],
            },
            {
              label: "TSMC (TSM)",
              sublabel: "Pure-Play Foundry",
              badge: "Fab King",
              tone: "good",
              cells: [
                "~$1.1T–$1.2T",
                "~20x–25x",
                "71%–72.5% global share",
                "50%+ steady",
                "$50B+ (prepayment-backed)",
                "Geopolitical concentration + CoWoS cap",
              ],
            },
            {
              label: "NVIDIA (NVDA)",
              sublabel: "Fabless + CUDA Stack",
              badge: "AI Giant",
              tone: "good",
              cells: [
                "~$3.63T",
                "~13x–16x",
                "Data Center $107.6B (+110%)",
                "~70%+ super-margin",
                "Asset-light",
                "Hyperscaler custom ASICs (TPU/Trainium)",
              ],
            },
          ],
          callout: {
            title: "Buy-Side Takeaway",
            body: "Intel trades near AMD's market cap (~$300B–$350B) with the exact opposite profile: AMD enjoys asset-light margins but hits TSMC wafer caps, whereas Intel bleeds fab depreciation yet owns surplus 18A capacity to catch overflow AI Agent CPU orders.",
            tone: "info",
          },
        },
      },
    },

    // 4. Thesis: Governance, CEO Lip-Bu Tan, 17.1% Dilution & Bipartisan Politics
    {
      id: "governance",
      released: true,
      layout: "thesis",
      source: "Intel 2026 Q3 10-Q；DEF 14A；SEC 内部人交易申报（2026-08 / 2026-11）",
      zh: {
        title: "陈立武救火、17% 股本稀释与两党护身符",
        stance: "前三任分别死于工艺激进、财务短视与资本失控；陈立武用外部组局稳住生死线，代价是外部股东承受先稀释阵痛",
        summary:
          "2025 年 3 月出任 CEO 的陈立武（前 Cadence CEO、华登国际创始人）彻底终结了英特尔闭门造车的傲慢文化：砍掉德国/波兰建厂、出售 Altera 51%、撬动美国政府与 NVIDIA 入股；但总股本一年暴增 17.1%，且必须在 2029 后特朗普时代守住跨党派底线。",
        points: [
          {
            judge: "陈立武的四大稀缺优势：懂客户、会组局、有纪律、掏真金",
            contrast: {
              left: "前任 2024 Q3",
              leftLabel: "盲目建厂单季巨亏 $166 亿",
              right: "陈立武增持 ~$2,000 万",
              rightLabel: "2026.08 + 11 月暴跌后两度自掏腰包",
            },
            anchor: "掌舵 Cadence 12 年服务全行业 Fabless 巨头，上任即果断取消德国/波兰厂、空降制造与封装大将，并撬动美国政府 $89 亿 + NVIDIA $50 亿入股。",
            so: "局限在于其非一线 Fab 制造出身（且已 67 岁），14A 良率极度依赖制造团队执行，且 10 月暴跌后的集体诉讼考验预期管理。",
          },
          {
            judge: "真实股本稀释账：保命的代价是总股本一年暴增 +17.1%",
            contrast: {
              left: "45.31 亿股",
              leftLabel: "2025 Q3 稀释后总股本",
              right: "53.07 亿股",
              rightLabel: "2026 Q3 稀释后总股本（+17.1%）",
            },
            anchor: "增量来自美国政府 4.333 亿股（$20.47）、NVIDIA ~2.148 亿股（$23.28）、2026 Q3 $230 亿公开发行及每季约 $5.86 亿 SBC。",
            so: "当前零分红、零回购；任何 2028E 盈利测算都必须用 54 亿稀释股本做分母，绝不能沿用旧股本虚高 EPS。",
          },
          {
            judge: "后特朗普时代（2029+）两党风险：监管会加码，但本土制造是跨党派共识",
            anchor: "民主党并非铁板一块：进步派（Sanders）赞同联邦持股，劳工派（Warren）批评特朗普版拿掉了工会/禁裁员/禁回购护栏。",
            so: "俄勒冈（蓝）、新墨西哥（蓝）、亚利桑那（摇摆）、俄亥俄（红）全覆盖的选票地理 + 五角大楼 $32 亿安全飞地，是 Intel 穿越红蓝政权更迭的终极护身符。",
          },
        ],
      },
      en: {
        title: "Lip-Bu Tan, 17.1% Share Dilution & Bipartisan Shield",
        stance: "Past CEOs failed on node arrogance, financial myopia, and CapEx chaos; Tan stabilized survival at the cost of heavy equity dilution",
        summary:
          "Appointed in March 2025, former Cadence CEO Lip-Bu Tan cancelled Germany/Poland fabs, sold 51% of Altera, and brought in the US government and NVIDIA — but diluted share count surged +17.1% YoY.",
        points: [
          {
            judge: "Tan's four edge pillars: fabless DNA, deal-making, CapEx discipline, skin in the game",
            contrast: {
              left: "Q3 2024",
              leftLabel: "-$16.6B quarterly loss under prior CapEx spree",
              right: "~$20M Insider Buy",
              rightLabel: "Tan bought stock in Aug & after Nov 2026 crash",
            },
            anchor: "12 years running Cadence cured Intel's IDM arrogance; he cancelled Magdeburg/Poland fabs and secured $8.9B US Gov + $5B NVIDIA capital.",
            so: "Key watchpoints: non-fab background (age 67 requires succession planning) and class-action lawsuits following the Oct 2026 crash.",
          },
          {
            judge: "True dilution ledger: survival expanded diluted shares by +17.1% YoY",
            contrast: {
              left: "4.531B shares",
              leftLabel: "Q3 2025 diluted share count",
              right: "5.307B shares",
              rightLabel: "Q3 2026 diluted share count (+17.1%)",
            },
            anchor: "Driven by 433.3M US Gov shares ($20.47), ~214.8M NVIDIA shares ($23.28), Q3 2026 $23B public equity offering, and ~$586M/qtr SBC.",
            so: "Zero dividends, zero buybacks; 2028E EPS models must use ~5.4B diluted shares as the denominator.",
          },
          {
            judge: "Post-Trump (2029+) politics: tighter labor/buyback guardrails, not destruction",
            anchor: "Democrats are split: progressives (Sanders) back federal equity, while labor hawks (Warren) push to restore union/anti-layoff CHIPS guardrails.",
            so: "Fabs spanning Oregon (blue), New Mexico (blue), Arizona (swing), and Ohio (red) plus $3.2B Pentagon Secure Enclave create a bipartisan political shield.",
          },
        ],
      },
    },

    // 5. Flowchart Diagram (飞书双轨流程图): 18A/14A vs TSMC N2/A16/A14
    {
      id: "nodes",
      released: true,
      layout: "diagram",
      source: "Intel Foundry 技术路线图；TSMC 公开制程披露；半导体行业基准研究（2026）",
      zh: {
        title: "埃米制程双轨流程图：Intel vs. TSMC 豪赌分叉",
        stance: "同样迈向 GAA 与背面供电，Intel 激进押注 High-NA EUV 弯道超车，台积电死守 Low-NA 经济性与良率",
        summary:
          "把光刻机想象成修路用的盾构机：台积电用成熟旧机型反复精雕（多重曝光），稳赚 50%+ 毛利；英特尔首日押注单台数亿美元的最新 High-NA EUV，试图用设备代差把 14A 综合 PPA 追平至台积电 A14 的 5% 误差带内。",
        diagram: {
          mode: "flowchart",
          caption: "2nm 以下前道制程 + 先进封装双轨演进流程图（2025–2028）",
          tracks: [
            {
              title: "Intel Foundry 路线（激进技术跃迁）",
              subtitle: "抢先量产背面供电 + 14A 首日押注 High-NA EUV",
              tone: "core",
              steps: [
                {
                  step: "Step 1 · 2025–2026",
                  title: "Intel 18A / 18A-P",
                  badge: "良率 ~70%",
                  metric: "RibbonFET + PowerVia",
                  note: "抢先台积电约 1 年量产背面供电（nano-TSV）；18A-P 拿下首个 5 年期外部大客户。",
                },
                {
                  step: "Step 2 · 2027 Q1",
                  title: "14A PDK 1.0 交付",
                  badge: "决胜窗口",
                  metric: "外部 Design-in 考核",
                  note: "苹果、高通、博通、Tesla、云巨头评估是否签下 2028 主力晶圆大单。",
                },
                {
                  step: "Step 3 · 2028 量产",
                  title: "Intel 14A（High-NA）",
                  badge: "0.55 NA 豪赌",
                  metric: "PPA 追平 A14（±5%）",
                  note: "单次曝光大幅削减掩膜层数，同时叠加 EMIB-T（基板埋硅桥 + TSV 供电）套利 CoWoS 溢单。",
                },
              ],
            },
            {
              title: "TSMC 台积电路线（稳健经济性优先）",
              subtitle: "2030 前坚持 Low-NA 多重曝光，严控折旧与良率",
              tone: "risk",
              steps: [
                {
                  step: "Step 1 · 2025–2026",
                  title: "TSMC N2",
                  badge: "稳健量产",
                  metric: "GAA + Low-NA EUV",
                  note: "无背面供电，凭借极高初始良率与纯代工信任度锁死苹果与 AI 主力单。",
                },
                {
                  step: "Step 2 · 2026 年底",
                  title: "TSMC A16（SPR）",
                  badge: "专攻 HPC/AI",
                  metric: "Super Power Rail",
                  note: "背面直接接触源漏极，零损耗保留正面标准单元密度与 EDA 生态兼容性。",
                },
                {
                  step: "Step 3 · 2027–2028",
                  title: "TSMC A14 + CoWoS-L",
                  badge: "纯代工霸权",
                  metric: "0.33 NA 精雕 + COUPE",
                  note: "继续拒绝 High-NA 高折旧，但 CoWoS 产能长期被 NVIDIA 锁死，给 Intel 留下封装溢出红利。",
                },
              ],
            },
          ],
          callout: {
            title: "隐藏的第四战场：EMIB-T 封装 + 硅光 CPO + 玻璃基板",
            body: "前道晶圆要等 2028 才见分晓，但后端封装现在就能变现：Intel EMIB-T 跳过昂贵整片硅中介层（CoWoS-S），把微型硅桥直接埋进有机基板，成本更低且缓解大尺寸翘曲，成为切入微软/Google/AWS 的最快敲门砖。",
            tone: "tip",
          },
        },
      },
      en: {
        title: "Angstrom-Era Flowchart: Intel vs. TSMC Divergence",
        stance: "Both adopt GAA & backside power, but Intel bets aggressively on High-NA EUV while TSMC sticks to Low-NA economics",
        summary:
          "TSMC uses proven Low-NA multi-patterning to protect 50%+ margins; Intel bets on Day-1 High-NA EUV at 14A to close the PPA gap within ~5% of TSMC A14 while monetizing EMIB-T packaging first.",
        diagram: {
          mode: "flowchart",
          caption: "Sub-2nm Logic & Advanced Packaging Dual-Track Flowchart (2025–2028)",
          tracks: [
            {
              title: "Intel Foundry Track (Aggressive Leapfrog)",
              subtitle: "First-to-market backside power + Day-1 High-NA EUV at 14A",
              tone: "core",
              steps: [
                {
                  step: "Step 1 · 2025–2026",
                  title: "Intel 18A / 18A-P",
                  badge: "Yield ~70%",
                  metric: "RibbonFET + PowerVia",
                  note: "1-year lead on backside power (nano-TSV); 18A-P lands first 5-year external commercial customer.",
                },
                {
                  step: "Step 2 · Q1 2027",
                  title: "14A PDK 1.0 Drop",
                  badge: "Make-or-Break",
                  metric: "External Design-in Gate",
                  note: "Apple, Qualcomm, Broadcom, Tesla & hyperscalers decide on 2028 volume commitments.",
                },
                {
                  step: "Step 3 · 2028 HVM",
                  title: "Intel 14A (High-NA)",
                  badge: "0.55 NA Bet",
                  metric: "PPA within ~5% of A14",
                  note: "Single-exposure cuts mask steps; paired with EMIB-T (embedded bridge + TSV power) for AI packaging.",
                },
              ],
            },
            {
              title: "TSMC Track (Disciplined Economics)",
              subtitle: "Zero High-NA before 2030 — defending yields and depreciation",
              tone: "risk",
              steps: [
                {
                  step: "Step 1 · 2025–2026",
                  title: "TSMC N2",
                  badge: "High-Yield HVM",
                  metric: "GAA + Low-NA EUV",
                  note: "No backside power; pure-play trust locks in Apple and flagship AI silicon.",
                },
                {
                  step: "Step 2 · Late 2026",
                  title: "TSMC A16 (SPR)",
                  badge: "HPC / AI Focus",
                  metric: "Super Power Rail",
                  note: "Direct backside source/drain contact preserves front-side cell density and EDA flow.",
                },
                {
                  step: "Step 3 · 2027–2028",
                  title: "TSMC A14 + CoWoS-L",
                  badge: "Pure-Play Moat",
                  metric: "0.33 NA + COUPE CPO",
                  note: "Avoids High-NA depreciation, but NVIDIA locks CoWoS supply — handing Intel packaging overflow.",
                },
              ],
            },
          ],
          callout: {
            title: "Fastest Monetization Wedge: EMIB-T Packaging",
            body: "Leading-edge wafers take until 2028, but EMIB-T skips full-silicon interposers (CoWoS-S) by embedding tiny silicon bridges into organic substrates — cutting BOM cost and winning Microsoft Azure right now.",
            tone: "tip",
          },
        },
      },
    },

    // 6. Feishu Rich Sheet: External Pipeline, NVIDIA $5B & Musk Terafab
    {
      id: "pipeline",
      released: true,
      layout: "sheet",
      source: "Intel 官方公告；微软 / NVIDIA / Tesla 公开合作披露；产业链跟踪（2026）",
      zh: {
        title: "外部代工管线、NVIDIA 联姻与 Terafab 分级表",
        stance: "绝不把「备胎压价」当成「主力大单」：必须按签约确定性把所有外部巨头拆成四层梯队",
        summary:
          "截至 2026 Q3，Foundry 外部营收单季仅 4.06 亿美元（占 6.1%）。把市场热议的 NVIDIA、微软、马斯克 Terafab、Google、苹果放进同一张分级表，才能看清谁已经在给真金白银，谁只是借英特尔向台积电压价。",
        sheet: {
          caption: "Intel Foundry 外部客户与战略伙伴四层管线表（截至 2026-12）",
          kpis: [
            { label: "Q3 外部代工营收", value: "$4.06 亿", note: "仅占 Foundry 营收 6.1%", tone: "bad" },
            { label: "18A-P 首单", value: "5 年期", note: "2027 Q1–Q2 量产爬坡", tone: "good" },
            { label: "NVIDIA 入股成本", value: "$23.28/股", note: "Q3 减持 25% 已收回全部本金", tone: "neutral" },
          ],
          headers: ["合作节点 / 产品形态", "当前商业状态", "真实利润含金量与落地节奏"],
          rows: [
            {
              label: "匿名 Tier-1 大客户",
              sublabel: "第一梯队 · 正式量产约",
              badge: "已签约 5 年",
              tone: "good",
              cells: [
                "Intel 18A-P 前道晶圆代工",
                "已签正式商业合约",
                "打破「代工零外单」魔咒，2027 Q1–Q2 验证爬坡良率。",
              ],
            },
            {
              label: "Microsoft（微软）",
              sublabel: "第一梯队 · 官方封装约",
              badge: "公开官宣",
              tone: "good",
              cells: [
                "EMIB 先进封装（Azure 定制芯片）+ Xeon / CXL",
                "首家公开采用 EMIB 的云巨头",
                "2026–2028 放量，最快贡献正向外部封装现金流。",
              ],
            },
            {
              label: "NVIDIA（英伟达）",
              sublabel: "第二梯队 · 股权 + 产品联姻",
              badge: "$50 亿入股",
              tone: "info",
              cells: [
                "定制 x86（NVLink Fusion）+ AI PC（RTX 芯粒合封）",
                "战略绑定；Q3 减持 25% 锁定浮盈",
                "主拉动 DCAI/CCPG 营收；剩余 1.61 亿股仍占其 13F 组合 ~40%。",
              ],
            },
            {
              label: "Tesla / xAI（Terafab）",
              sublabel: "第二梯队 · 14A 超级锚点",
              badge: "双刃剑",
              tone: "warn",
              cells: [
                "14A 工艺技术支持 + EMIB 封装协作",
                "马斯克自建自营，Intel 不占股权",
                "声量极大，但工艺授权费远不及直接填满 Intel 自家 Fab 折旧。",
              ],
            },
            {
              label: "Google / AWS / Meta",
              sublabel: "第三梯队 · 封装与 PDK 评估",
              badge: "深度测试",
              tone: "info",
              cells: [
                "EMIB-T 封装（含联发科 TPU）+ 14A PDK",
                "供应链认证与第二供应源评估",
                "2027 Q1 14A PDK 1.0 交付后决定能否转化为主力订单。",
              ],
            },
            {
              label: "Apple / Qualcomm / Broadcom",
              sublabel: "第四梯队 · 早期接触",
              badge: "议价备胎",
              tone: "bad",
              cells: [
                "18A-P / 14A 非旗舰或测试片",
                "尚无规模量产合约",
                "初期大概率借认证 Intel 迫使台积电让利，转化为主力单仍需良率证明。",
              ],
            },
          ],
          callout: {
            title: "拆解 NVIDIA 减持 25% 迷雾",
            body: "NVIDIA 以 $23.28/股入股，2026 年中 Intel 涨至 $120–$142 时浮盈 5–6 倍；Q3 减持 25% 即可一次性收回全部 $50 亿原始本金。核心看点是 NVLink Fusion 打通 x86 机架生态——让 Intel 得以寄生在全球最赚钱的 AI 集群中。",
            tone: "info",
          },
        },
      },
      en: {
        title: "External Foundry Pipeline, NVIDIA Pact & Terafab",
        stance: "Never confuse dual-source bargaining leverage with volume wafer contracts — sort every partner into 4 tiers",
        summary:
          "External Foundry revenue was only $406M (6.1%) in Q3 2026. Separating signed contracts (18A-P, Microsoft EMIB) from tech partnerships (NVIDIA, Terafab) and bargaining talks (Apple, Qualcomm) prevents narrative traps.",
        sheet: {
          caption: "Intel Foundry External Customer & Strategic Partner Pipeline (Dec 2026)",
          kpis: [
            { label: "Q3 External Foundry", value: "$406M", note: "Only 6.1% of Foundry sales", tone: "bad" },
            { label: "First 18A-P Deal", value: "5-Year", note: "Ramping Q1–Q2 2027", tone: "good" },
            { label: "NVIDIA Entry Cost", value: "$23.28/sh", note: "Q3 25% trim recouped full principal", tone: "neutral" },
          ],
          headers: ["Node / Product Scope", "Commercial Status", "Real Profit Impact & Timeline"],
          rows: [
            {
              label: "Undisclosed Tier-1 Client",
              sublabel: "Tier 1 · Volume Wafer Contract",
              badge: "5-Yr Signed",
              tone: "good",
              cells: [
                "Intel 18A-P leading-edge wafers",
                "Formal commercial contract signed",
                "Breaks the zero-external-wafer curse; yield ramp in Q1–Q2 2027.",
              ],
            },
            {
              label: "Microsoft (Azure)",
              sublabel: "Tier 1 · Public Packaging Deal",
              badge: "Announced",
              tone: "good",
              cells: [
                "EMIB advanced packaging (custom Azure silicon) + Xeon/CXL",
                "First public hyperscale EMIB customer",
                "Scaling 2026–2028; fastest path to external packaging cash flow.",
              ],
            },
            {
              label: "NVIDIA",
              sublabel: "Tier 2 · Equity + Joint Silicon",
              badge: "$5B Stake",
              tone: "info",
              cells: [
                "Custom x86 (NVLink Fusion) + AI PC (RTX chiplet SoC)",
                "Strategic alignment; trimmed 25% at 5–6x gain",
                "Drives DCAI/CCPG revenue; remaining 161M shares still ~40% of NVDA 13F.",
              ],
            },
            {
              label: "Tesla / xAI (Terafab)",
              sublabel: "Tier 2 · 14A Anchor Partner",
              badge: "Double-Edged",
              tone: "warn",
              cells: [
                "14A process tech support + EMIB collaboration",
                "Musk-owned buildout; Intel holds no equity",
                "Huge halo, but licensing fees pay far less than filling Intel's own fabs.",
              ],
            },
            {
              label: "Google / AWS / Meta",
              sublabel: "Tier 3 · Packaging & PDK Eval",
              badge: "Evaluating",
              tone: "info",
              cells: [
                "EMIB-T (incl. MediaTek TPU) + 14A PDK",
                "Second-source qualification underway",
                "Q1 2027 14A PDK 1.0 determines conversion to volume orders.",
              ],
            },
            {
              label: "Apple / Qualcomm / Broadcom",
              sublabel: "Tier 4 · Early Talks",
              badge: "Leverage Play",
              tone: "bad",
              cells: [
                "18A-P / 14A non-flagship / test chips",
                "No scaled HVM contract yet",
                "Initially used to cap TSMC price hikes; needs 14A yield proof to convert.",
              ],
            },
          ],
          callout: {
            title: "Decoding NVIDIA's 25% Trim",
            body: "Entering at $23.28/sh, NVIDIA saw a 5–6x gain at mid-2026 highs ($120–$142); trimming 25% recouped its entire $5B principal while keeping 161M shares (~40% of its 13F). NVLink Fusion x86 integration remains the real strategic prize.",
            tone: "info",
          },
        },
      },
    },

    // 7. Compare: AI Agent CPU Renaissance vs. Post-Gaudi AI (Crescent Island / Physical AI)
    {
      id: "agent-cpu",
      released: true,
      layout: "compare",
      source: "Intel 2026 Q3 财报；OCP 峰会 Crescent Island 发布；行业服务器 CPU 调研",
      zh: {
        title: "AI Agent 的 CPU 文艺复兴 & 后 Gaudi 错位路线",
        stance: "放弃硬刚高端训练 GPU 后，Intel 靠「Agent 沙箱 CPU 溢单 + 去 HBM 推理卡」找到真正能赚钱的 AI 生态位",
        summary:
          "如果把大模型聊天时代比作「大脑独自思考（只拼 GPU）」，2026 年的自主 Agent（Muse / Manus）则是「每接一个任务都要开一台独立虚拟电脑去点网页、调工具」——这让云端 CPU:GPU 配比从 1:4 飙升至 1:1 以上，直接引爆 DCAI 暴涨 78%。",
        compare: {
          left: {
            name: "核心印钞机：AI Agent 驱动的 CPU 复兴（DCAI）",
            lines: [
              "配比反转：自主 Agent 拉起海量 Linux 沙箱/MicroVM，数据中心 CPU:GPU 配比由 1:4–1:8 跃升至 1:1（重度沙箱达 4:1+），服务器 CPU 长期 TAM 冲向 $1,200 亿。",
              "真实卡位：AMD EPYC Venice（2026.11 发布，2nm/PCIe 6.0）拿走高溢价大单，但受制于台积电配额供不应求；Intel 凭自有 18A 产能冗余 + Clearwater Forest（288 能效核）接住全行业溢单。",
              "独立估值安全垫：按 2028–2029 基准情景（年营收 $450 亿、稳态 OPM 35%、22x P/E），单靠 DCAI 一块业务就能撑起 ~$2,750 亿市值（保守 $1,600 亿 / 乐观 $4,500 亿）。",
            ],
          },
          right: {
            name: "务实错位：后 Gaudi 推理卡与物理 AI（CCPG）",
            lines: [
              "Crescent Island（Intel GPU D-Series）：基于 Xe3P 架构，350W 风冷 PCIe，彻底绕开昂贵紧缺的 HBM，改用最高 480GB LPDDR5X 大内存（1.5 TB/s），专打长上下文 KV-Cache 低成本推理（单卡跑 300B、8 卡破万亿参数）。",
              "Jaguar Shores + oneAPI：取代边缘化的 Gaudi 与内部版 Falcon Shores，转向统一可编程 Xe 机架方案，协同 Xeon 跑异构 Agentic 工作流。",
              "物理 AI 闭环：原 CCG 更名 CCPG，推出 OpenVINO Physical AI 运行机器人 VLA 模型；叠加 Mobileye 收购人形机器人公司 Mentee Robotics。",
            ],
          },
        },
      },
      en: {
        title: "AI Agent CPU Renaissance & Post-Gaudi Inference Pivot",
        stance: "After dropping futile training-GPU battles, Intel found profitable AI niches in Agentic sandbox CPUs and no-HBM inference",
        summary:
          "Autonomous agents (Muse, Manus) spin up isolated Linux MicroVMs for every session, lifting cloud CPU:GPU ratios from 1:4 to 1:1+ — driving DCAI up +78% YoY while Intel pivots GPUs to low-TCO LPDDR5X inference.",
        compare: {
          left: {
            name: "Cash Engine: Agentic CPU Renaissance (DCAI)",
            lines: [
              "Ratio flip: Agent sandboxes lift CPU:GPU from 1:4–1:8 to 1:1 (4:1+ in heavy sandboxes), pushing server CPU TAM toward $120B with 8–22 week lead times.",
              "Real positioning: AMD EPYC Venice (Nov 2026, 2nm/PCIe 6.0) takes top-tier orders, but TSMC caps limit AMD; Intel's own 18A capacity + 288-core Clearwater Forest catches global overflow.",
              "Standalone valuation floor: Base case ($45B rev, 35% OPM, 22x P/E) supports ~$275B market cap from DCAI alone (Bear $160B / Bull $450B).",
            ],
          },
          right: {
            name: "Pragmatic Pivot: Post-Gaudi Inference & Physical AI",
            lines: [
              "Crescent Island (GPU D-Series): Xe3P air-cooled 350W PCIe card that bypasses scarce HBM via 480GB LPDDR5X (1.5 TB/s) for low-TCO long-context KV-cache inference (300B/card, >1T on 8 cards).",
              "Jaguar Shores + oneAPI: Replaces discontinued Gaudi / Falcon Shores with unified programmable Xe rack-scale architecture alongside Xeon.",
              "Physical AI loop: CCG renamed CCPG; OpenVINO Physical AI targets robotics VLA models alongside Mobileye's Mentee Robotics acquisition.",
            ],
          },
        },
      },
    },

    // 8. Flow: Oct 2026 -29% Crash & Foundry Breakeven + SCIP Audit
    {
      id: "crash",
      released: true,
      layout: "flow",
      source: "Intel 2026 Q3 财报电话会；2026-04 Apollo Fab 34 回购公告；Brookfield SCIP 披露",
      zh: {
        title: "10 月闪崩 29% 复盘与 Foundry 扭亏传导链",
        stance: "Q3 业绩超预期却引发单日蒸发 $1,400 亿，市场用脚投票重定价了「毛利骤降、2027 负 FCF 与 SCIP 利润分流」",
        summary:
          "2026 年 10 月 30 日 Intel 单日暴跌近 29%（较 6 月 $142 高点累计回撤 ~58%），一次性挤掉了提前两年透支 14A 的泡沫。但穿过情绪噪音，真正决定 2027–2028 命运的是三条硬传导链。",
        flow: {
          caption: "从 10 月暴跌导火索到 2028 代工盈亏平衡与归母净利兑现的三步传导",
          kickers: ["触发卡点", "现实传导", "买方算账结论"],
          stages: [
            {
              title: "阶段 1：Q4 2026 短期逆风触发估值锚重置",
              badge: "2026 Q4–2027 H1",
              tone: "warn",
              bottleneck: "HBM 虹吸导致全球 DRAM/NAND 严重短缺涨价，叠加 PC 渠道库存积压与以色列 Kiryat Gat 厂爆炸（$6 亿损失）。",
              catalyst: "Q4 营收指引下修至 $150–$160 亿，Non-GAAP 毛利率由 Q3 的 44.1% 骤降超 6 个百分点至 ~38%，引爆单日 29% 闪崩与集体诉讼。",
              result: "终结上半年狂热叙事，市值回落至 SOTP 中枢，反而为中长线资金挤出泡沫；预计内存逆风延续至 2027 H1。",
              metric: "Q3 Non-GAAP GM 44.1% → Q4 指引 ~38% ｜ 累计最大回撤 ~58%",
            },
            {
              title: "阶段 2：Foundry 盈亏平衡倒推（$100–$150 亿外部缺口）",
              badge: "2027–2028 年底",
              tone: "mid",
              bottleneck: "Q3 代工亏损 -$18.53 亿（年化 ~$75–$80 亿），外部营收仅占 6.1%（年化 ~$16 亿），且 2027 净 CapEx 冲向 $220–$260 亿。",
              catalyst: "按外部代工/封装边际毛利率 35%–45% 倒推，必须靠 18A-P 爬坡 + EMIB-T 放量 + 14A 外单新增 $100–$150 亿/年外部营收并推高利用率至 80%+。",
              result: "同时警惕内部转移定价跷跷板（产品部与代工部此消彼长），买方必须死盯合并毛利率与外部真实营收占比。",
              metric: "盈亏平衡推迟至 2028 年底 ｜ 需新增 $100–$150 亿/年外部高毛利营收",
            },
            {
              title: "阶段 3：SCIP 少数股东排雷（爱尔兰已拆雷，亚利桑那仍分流）",
              badge: "归母净利关键扣减",
              tone: "fast",
              bottleneck: "此前为省 CapEx，Intel 引入私募以 49% 非控股权益（NCI）合资建厂，投产后会直接分走近半厂级利润。",
              catalyst: "2026 年 4 月 Intel 果断出资 $142 亿回购 Apollo 爱尔兰 Fab 34 的 49% 股权，重归 100% 全资；但亚利桑那 Fab 52/62（Brookfield $300 亿 SCIP）仍在表内。",
              result: "欧洲利润漏斗已堵死，但 2027–2028 亚利桑那 18A/14A 起量后，归母净利仍须扣除 Brookfield 约 49% 的合资厂 NCI 分流。",
              metric: "爱尔兰 Fab 34：$142 亿全资收回 ｜ 亚利桑那 Fab 52/62：Brookfield 49% NCI 留存",
            },
          ],
        },
      },
      en: {
        title: "The -29% October Crash, Foundry Breakeven & SCIP Audit",
        stance: "A Q3 beat triggered a $140B single-day wipeout as the market repriced 38% Q4 margins, 2027 negative FCF, and SCIP leakage",
        summary:
          "On Oct 30, 2026, Intel plunged ~29% in one day (~58% off its June $142 peak), flushing out premature 14A euphoria. Three hard financial chains now govern 2027–2028.",
        flow: {
          caption: "Three-stage causal chain from Q4 margin shock to 2028 Foundry breakeven & net income",
          kickers: ["Trigger / Bottleneck", "Transmission", "Buy-Side Verdict"],
          stages: [
            {
              title: "Stage 1: Q4 2026 Guidance Shock Resets Valuation Anchor",
              badge: "Q4 2026–H1 2027",
              tone: "warn",
              bottleneck: "HBM demand starved DRAM/NAND supply, inflating PC BOM costs alongside channel inventory and a $600M Israel Kiryat Gat fab blast.",
              catalyst: "Q4 revenue guided down to $15B–$16B and Non-GAAP GM plunged >600bps from 44.1% to ~38%, sparking a 29% crash and lawsuits.",
              result: "Flushed out hype back into SOTP fair value; memory headwinds expected to persist through H1 2027.",
              metric: "Non-GAAP GM 44.1% → ~38% ｜ Peak-to-trough drawdown ~58%",
            },
            {
              title: "Stage 2: Foundry Breakeven Math ($10B–$15B External Gap)",
              badge: "2027–Late 2028",
              tone: "mid",
              bottleneck: "Q3 Foundry lost -$1.85B (~$7.5B–$8B annualized) with only 6.1% external revenue, while 2027 net CapEx climbs to $22B–$26B.",
              catalyst: "At 35%–45% incremental gross margin, Intel needs $10B–$15B/yr of new external 18A-P/14A/EMIB-T sales and 80%+ fab utilization.",
              result: "Watch out for internal wafer transfer-pricing shifts; track consolidated gross margin and external foundry share together.",
              metric: "Breakeven pushed to late 2028 ｜ Needs $10B–$15B/yr new external sales",
            },
            {
              title: "Stage 3: SCIP Minority-Interest Audit (Ireland Fixed, Arizona Active)",
              badge: "Net Income Drag",
              tone: "fast",
              bottleneck: "Private equity SCIP JVs (49% NCI) saved upfront CapEx but divert nearly half of fab-level profits once ramped.",
              catalyst: "In April 2026, Intel paid $14.2B to buy back Apollo's 49% stake in Ireland Fab 34 (now 100% owned), while Brookfield's 49% Arizona Fab 52/62 SCIP remains.",
              result: "European leakage is gone, but models must deduct Brookfield's 49% Arizona NCI share from Net Income Attributable to Intel.",
              metric: "Ireland Fab 34: 100% reclaimed ($14.2B) ｜ Arizona Fab 52/62: 49% Brookfield NCI",
            },
          ],
        },
      },
    },

    // 9. Feishu Rich Sheet: 2026–2028 Cash Bridge, Global Fab Footprint & China Stress Test
    {
      id: "cash-china",
      released: true,
      layout: "sheet",
      source: "Intel 2026 Q3 10-Q；FY2025 10-K 地区披露；S&P / Fitch 评级报告（2026）",
      zh: {
        title: "现金流底座、全球晶圆版图与中国敞口压力测试",
        stance: "$540 亿现金足以无痛扛过 2027 负现金流谷底，但占比 25%–29% 的中国市场是最大地缘灰犀牛",
        summary:
          "2026 Q3 靠 230 亿公开发行让账面现金冲上 540 亿（17 季首次净现金转正），且砍掉德国/波兰厂大幅止血；真正尚未被市场充分定价的尾部风险，是美国政府成为大股东后中国区业务遭遇「出口管制 + 信创替代」双面夹击。",
        sheet: {
          caption: "全球核心产能版图（2026 年底）与大中华区敞口压力测试",
          kpis: [
            { label: "现金及短投（Q3）", value: "$540.1 亿", note: "净现金 +$38.7 亿（17 季首正）", tone: "good" },
            { label: "投资级信用评级", value: "BBB 稳定", note: "S&P BBB / Fitch BBB + $105 亿未用额度", tone: "good" },
            { label: "2027E 预计 FCF", value: "-$40 至 -$60 亿", note: "期末现金仍留守 $440–$480 亿", tone: "warn" },
            { label: "中国区历史营收占比", value: "25%–29%", note: "年化 ~$145–$150 亿最大单一市场", tone: "bad" },
          ],
          headers: ["核心节点 / 敞口口径", "2026 年底最新状态 / 情景冲击", "资产与盈利含义"],
          rows: [
            {
              label: "美国亚利桑那 Fab 52/62",
              sublabel: "本土前道主力基地",
              badge: "Brookfield 49%",
              tone: "warn",
              cells: [
                "18A / 14A 埃米级量产",
                "Fab 52 已投产 18A；Fab 62 机台安装中（2028 初满产）",
                "美国本土产能核心，但投产后须计提 49% SCIP 少数股东分流。",
              ],
            },
            {
              label: "爱尔兰 Fab 34 & 俄勒冈 D1X",
              sublabel: "100% 自有核心资产",
              badge: "全资掌控",
              tone: "good",
              cells: [
                "Intel 4/3（爱尔兰）· 18A/14A 研发（俄勒冈）",
                "2026.04 以 $142 亿回购 Apollo 49% 股权",
                "爱尔兰重归 100% 自有，彻底堵住欧洲产线利润外流。",
              ],
            },
            {
              label: "新墨西哥 & 马来西亚槟城",
              sublabel: "先进封装双引擎",
              badge: "一期已投产",
              tone: "good",
              cells: [
                "EMIB-T / Foveros 先进封装",
                "北美与亚洲双基地同步运行",
                "承接台积电 CoWoS 溢出、服务微软与云大厂最快变现抓手。",
              ],
            },
            {
              label: "俄亥俄 & 德国/波兰 & 以色列",
              sublabel: "收缩与风险区",
              badge: "止血 / 高危",
              tone: "bad",
              cells: [
                "俄亥俄延期至 2030–2031；德国/波兰已取消",
                "以色列 Kiryat Gat 发生 NF₃ 爆炸（Fab 28 停产损 $6 亿）",
                "砍掉欧洲项目展现资本纪律，以色列事故凸显冲突区产能脆弱。",
              ],
            },
            {
              label: "中国区压力测试：中度脱钩（-30%）",
              sublabel: "出口管制 + 信创加速",
              badge: "EPS -$0.24",
              tone: "warn",
              rowKind: "subtotal",
              cells: [
                { text: "年营收 −$45 亿", delta: "合并 −7%", deltaTone: "bad", status: "warn", tone: "warn" },
                { text: "主业营业利润 −$14–$16 亿", tone: "warn" },
                "拉低 2028E EPS 约 $0.22–$0.25，压制 CCPG 现金牛复苏斜率。",
              ],
            },
            {
              label: "中国区压力测试：极端反制（-50%）",
              sublabel: "美国政府持股政治反噬",
              badge: "EPS -$0.40",
              tone: "bad",
              rowKind: "subtotal",
              cells: [
                { text: "年营收 −$75 亿", delta: "合并 −12%", deltaTone: "bad", status: "bad", tone: "bad" },
                { text: "主业营业利润 −$23–$26 亿", tone: "bad" },
                "拉低 2028E EPS ~$0.38–$0.42、削弱 SOTP ~$400 亿，直击熊市下沿。",
              ],
            },
          ],
          callout: {
            title: "流动性体检结论：绝非「资金链断裂」逻辑",
            body: "2026E–2028E 现金流桥测算显示，即便 2027 年净 CapEx 冲至 $220–$260 亿导致 FCF 维持 -$40 至 -$60 亿，账面仍留守 $440–$480 亿现金 + $105 亿未动用信贷/商票，不会被迫低位流血增发；真正要防的是中国区需求失血与 14A 良率。",
            tone: "warn",
          },
        },
        formula: {
          title: "中国区敞口 EPS 压力测试公式",
          expression: "ΔEPS ≈ 中国区年营收 ($15B) × 降幅 × 主业营业利润率 (~33%) × (1 − 税率) ÷ 稀释股本 (5.31B)",
          variables: [
            { symbol: "$15B", meaning: "大中华区年化营收敞口（占合并营收 25%–29%）" },
            { symbol: "5.31B", meaning: "2026 Q3 公开发行后的最新全稀释股本基数" },
          ],
        },
      },
      en: {
        title: "Cash Bridge, Global Fab Footprint & China Stress Test",
        stance: "$54B cash easily bridges the 2027 negative-FCF valley, but 25%–29% China exposure is the biggest unpriced grey rhino",
        summary:
          "Q3's $23B equity raise lifted cash to $54B (first net cash in 17 quarters), while cancelling Germany/Poland fabs stopped CapEx bleed. The key tail risk is a dual squeeze on China sales after the US government became a top shareholder.",
        sheet: {
          caption: "Global Fab Footprint (Late 2026) & Greater China Sensitivity Stress Test",
          kpis: [
            { label: "Cash & ST Inv (Q3)", value: "$54.0B", note: "+$3.87B net cash (17-qtr first)", tone: "good" },
            { label: "Credit Rating", value: "BBB Stable", note: "S&P/Fitch BBB + $10.5B unused lines", tone: "good" },
            { label: "2027E Adj. FCF", value: "-$4B to -$6B", note: "Ending cash still $44B–$48B", tone: "warn" },
            { label: "China Revenue Share", value: "25%–29%", note: "~$14.5B–$15B/yr #1 country market", tone: "bad" },
          ],
          headers: ["Node / Exposure Metric", "Late-2026 Status / Shock", "Asset & Earnings Implication"],
          rows: [
            {
              label: "Arizona Fabs 52 & 62",
              sublabel: "US Leading-Edge Core",
              badge: "Brookfield 49%",
              tone: "warn",
              cells: [
                "18A / 14A high-volume manufacturing",
                "Fab 52 in 18A HVM; Fab 62 installing tools (early 2028)",
                "Backbone of US foundry, but 49% JV profits flow to Brookfield NCI.",
              ],
            },
            {
              label: "Ireland Fab 34 & Oregon D1X",
              sublabel: "100% Wholly Owned",
              badge: "Full Control",
              tone: "good",
              cells: [
                "Intel 4/3 (Ireland) · 18A/14A R&D (Oregon)",
                "Bought back Apollo's 49% Fab 34 stake for $14.2B (Apr 2026)",
                "100% ownership restored in Europe, eliminating long-term NCI leakage.",
              ],
            },
            {
              label: "New Mexico & Penang, Malaysia",
              sublabel: "Packaging Twin Hubs",
              badge: "Phase 1 Live",
              tone: "good",
              cells: [
                "EMIB-T / Foveros advanced packaging",
                "Operational across both US and Asia hubs",
                "Fastest monetization engine capturing TSMC CoWoS overflow.",
              ],
            },
            {
              label: "Ohio, Germany/Poland & Israel",
              sublabel: "Pruned / High Risk",
              badge: "Discipline / Blast",
              tone: "bad",
              cells: [
                "Ohio pushed to 2030–2031; Magdeburg & Poland cancelled",
                "Fatal NF₃ explosion at Israel Kiryat Gat ($600M Q4 hit)",
                "European cancellations saved billions; Israel highlights conflict-zone risk.",
              ],
            },
            {
              label: "China Stress: Moderate (-30%)",
              sublabel: "Export Controls + Xinchuang",
              badge: "EPS -$0.24",
              tone: "warn",
              rowKind: "subtotal",
              cells: [
                { text: "−$4.5B/yr revenue", delta: "−7% consol.", deltaTone: "bad", status: "warn", tone: "warn" },
                { text: "−$1.4B to −$1.6B core EBIT", tone: "warn" },
                "Cuts 2028E EPS by ~$0.22–$0.25, dragging CCPG cash cow recovery.",
              ],
            },
            {
              label: "China Stress: Severe (-50%)",
              sublabel: "US-Gov Stake Backlash",
              badge: "EPS -$0.40",
              tone: "bad",
              rowKind: "subtotal",
              cells: [
                { text: "−$7.5B/yr revenue", delta: "−12% consol.", deltaTone: "bad", status: "bad", tone: "bad" },
                { text: "−$2.3B to −$2.6B core EBIT", tone: "bad" },
                "Cuts 2028E EPS by ~$0.38–$0.42 and SOTP by ~$40B, testing Bear case.",
              ],
            },
          ],
          callout: {
            title: "Liquidity Verdict: Zero Bankruptcy or Panic-Dilution Risk",
            body: "Even with 2027E net CapEx peaking at $22B–$26B and FCF at -$4B to -$6B, Intel retains $44B–$48B cash plus $10.5B unused facilities. The real tail risks are China decoupling and 14A yields.",
            tone: "warn",
          },
        },
        formula: {
          title: "Greater China EPS Stress-Test Formula",
          expression: "ΔEPS ≈ China Rev ($15B) × Shock% × Core OPM (~33%) × (1 − Tax) ÷ Diluted Shares (5.31B)",
          variables: [
            { symbol: "$15B", meaning: "Annualized Greater China revenue exposure (25%–29% of total)" },
            { symbol: "5.31B", meaning: "Post-Q3 2026 offering fully diluted share count" },
          ],
        },
      },
    },

    // 10. Feishu Rich Sheet: Top Holders & 13F (2026 Q3)
    {
      id: "holders",
      released: true,
      layout: "sheet",
      source: "SEC Form 13F（截至 2026-09-30）；美国商务部持股申报",
      zh: {
        title: "顶级投资人与 13F 动向全景（2026 Q3）",
        stance: "极其罕见的「美国国家资本 + 产业巨头交叉持股 + 顶级对冲基金激进博弈」三方同框格局",
        summary:
          "在 10 月底暴跌前，2026 Q3 顶级机构呈现鲜明分化：贝莱德与先锋领航稳步增配，软银把 64% 美股组合孤注一掷押在英特尔，索罗斯与 Tiger/Coatue 集体加仓，唯独 NVIDIA 逢高精准减持 25% 收回全部本金。",
        sheet: {
          caption: "2026 Q3 末核心战略股东与机构 13F 持仓变动一览",
          headers: ["持仓股数（2026 Q3）", "季度变动", "战略意图与买方信号解读"],
          rows: [
            {
              label: "美国政府（非 13F）",
              sublabel: "最大战略单一股东",
              badge: "稀释后 ~8.2%",
              tone: "info",
              cells: [
                "4.333 亿股（成本 $20.47）",
                "2025.08 债转股锁定",
                "按 $62.54 仍浮盈 >200%，附带代工控股权认股权证锁死分拆底线。",
              ],
            },
            {
              label: "BlackRock & Vanguard",
              sublabel: "指数长线压舱石",
              badge: "稳步回补",
              tone: "good",
              cells: [
                "4.605 亿股 / 3.093 亿股",
                "+7.98% / +8.44%",
                "随市值重估与股本扩张持续回补核心底仓，合计持股超 7.7 亿股。",
              ],
            },
            {
              label: "SoftBank（软银）",
              sublabel: "产业豪赌派",
              badge: "占 13F 64%",
              tone: "warn",
              cells: [
                "8,696 万股（Q3 末 $104.5 亿）",
                "坚定持有",
                "占软银美股 13F 组合高达 ~64%，孙正义重仓押注美国本土算力制造复兴。",
              ],
            },
            {
              label: "NVIDIA（英伟达）",
              sublabel: "产业战略股东",
              badge: "减持 25%",
              tone: "neutral",
              cells: [
                "1.611 亿股（Q3 末 $193.7 亿）",
                "-25%（-5,369 万股）",
                "逢高兑现收回全部 $50 亿本金，剩余持仓仍占其美股 13F ~40%。",
              ],
            },
            {
              label: "Soros / Tiger / Coatue / Lone Pine",
              sublabel: "顶级对冲基金阵营",
              badge: "集体加仓",
              tone: "good",
              cells: [
                "Soros 238 万股等",
                "Soros 暴增 23x；Lone Pine 新建",
                "博弈 18A 反转与数据中心爆发；10 月暴跌后 Q4 动向值得重点跟踪。",
              ],
            },
          ],
          callout: {
            title: "隐形资产去重清单（SOTP 独立计价）",
            body: "除 $540.1 亿账面现金外，Intel 仍握有三大高壁垒股权资产：① Mobileye 控股权（收购 Mentee Robotics 布局物理 AI）；② Altera 49% 权益法持股（已秘密递交 2026 年底美股 IPO 申请，拟募资超 $20 亿）；③ IMS Nanofabrication（多光束光刻掩膜写入全球垄断者）。合计扣除潜在税负后估 $180–$260 亿。",
            tone: "tip",
          },
        },
      },
      en: {
        title: "Top Shareholders & Q3 2026 13F Activity",
        stance: "A rare three-way lineup: U.S. sovereign equity, strategic tech giants, and aggressive hedge funds",
        summary:
          "Heading into Q4, BlackRock and Vanguard added steadily, SoftBank kept 64% of its US 13F in Intel, hedge funds piled in, while NVIDIA prudently trimmed 25% to recoup its original $5B principal.",
        sheet: {
          caption: "Key Strategic Shareholders & Institutional 13F Positions (End of Q3 2026)",
          headers: ["Shares Held (Q3 2026)", "QoQ Change", "Strategic Intent & Buy-Side Signal"],
          rows: [
            {
              label: "U.S. Government (Non-13F)",
              sublabel: "Anchor Strategic Holder",
              badge: "~8.2% Diluted",
              tone: "info",
              cells: [
                "433.3M shares ($20.47 cost)",
                "Locked since Aug 2025",
                "Still >200% gain at $62.54; warrants lock Intel's majority foundry control.",
              ],
            },
            {
              label: "BlackRock & Vanguard",
              sublabel: "Passive Index Anchors",
              badge: "Adding",
              tone: "good",
              cells: [
                "460.5M / 309.3M shares",
                "+7.98% / +8.44%",
                "Combined >770M shares, scaling back up alongside equity issuance.",
              ],
            },
            {
              label: "SoftBank",
              sublabel: "Concentrated Bet",
              badge: "64% of 13F",
              tone: "warn",
              cells: [
                "86.96M shares ($10.45B at Q3 end)",
                "Held steady",
                "Represents ~64% of SoftBank's US 13F — massive conviction in US fab revival.",
              ],
            },
            {
              label: "NVIDIA",
              sublabel: "Strategic Tech Partner",
              badge: "Trimmed 25%",
              tone: "neutral",
              cells: [
                "161.1M shares ($19.37B at Q3 end)",
                "-25% (-53.69M shares)",
                "Locked in full $5B cost basis; remaining stake still ~40% of NVDA 13F.",
              ],
            },
            {
              label: "Soros / Tiger / Coatue / Lone Pine",
              sublabel: "Top Hedge Funds",
              badge: "Broad Buying",
              tone: "good",
              cells: [
                "Soros 2.38M shares, etc.",
                "Soros +23x; Lone Pine new",
                "Betting on 18A turnaround and DCAI surge; watch Q4 13Fs post-crash.",
              ],
            },
          ],
          callout: {
            title: "Hidden Equity Assets (Deduplicated in SOTP)",
            body: "Beyond $54B cash, Intel holds: (1) Mobileye majority stake (acquired Mentee Robotics for Physical AI); (2) Altera 49% equity stake (confidentially filed for late-2026 IPO seeking $2B+); (3) IMS Nanofabrication (multi-beam mask writer monopoly). Net of tax discount: $18B–$26B.",
            tone: "tip",
          },
        },
      },
    },

    // 11. Scenarios: 2028E Bull / Base / Bear + Consensus Variant + 7 KPIs / Kill Switch
    {
      id: "valuation",
      released: true,
      layout: "scenarios",
      source: "本报告去重 SOTP 与 2028E 稳态模型；华尔街 ~45–49 家卖方一致预期（2026-12）",
      zh: {
        title: "2028E 三情景标尺、一致预期分歧与证伪红线",
        stance: "去重 SOTP 落于 $51–$78/股；我们比卖方一致目标价（$89–$98）更审慎，静待 $48–$55 左侧安全垫或 14A 官宣",
        summary:
          "锚定 2028E 稀释股本 54.0 亿股（已含温和 SBC 稀释）与现价 $62.54，严格按 EPS × P/E 算出三情景每股目标价与市值区间，并附上每季必查的 7 项核心 KPI 与三条无条件止损红线（Kill Switch）。",
        scenarios: {
          caption: "锚定现价 $62.54（稀释市值 ~$3,319 亿）的 2028E 三情景目标价标尺（54.0 亿股）",
          cards: [
            {
              tag: "Bull · 牛市",
              title: "双引擎兑现（14A 拿下巨头大单 + 提前扭亏）",
              headline: "$83.6 – $112.5 / 股（+34% 至 +80%）",
              tone: "bull",
              range: {
                min: 83.6,
                max: 112.5,
                scaleMax: 120,
                baseline: 62.54,
                baselineLabel: "现价 $62.54",
                unit: "美元",
              },
              metrics: [
                { label: "2028E 稳态 EPS", value: "$3.80 – $4.50" },
                { label: "合理估值倍数", value: "22x – 25x P/E" },
                { label: "隐含目标市值", value: "$4,514 – $6,075 亿" },
              ],
              premise: "18A-P 满载 + 14A 拿下 Tesla/云巨头主力晶圆单 + EMIB-T 放量，Foundry 提前于 2028H1 扭亏；Nova Lake 重夺高端桌面份额。",
              verdict: "右侧趋势加仓信号：2027 Q1 14A PDK 1.0 落地后官宣 1–2 家 Tier-1 外单，且单季外部营收破 $10 亿。",
            },
            {
              tag: "Base · 基准",
              title: "缓慢修复（去重 SOTP 中枢 $51–$78）",
              headline: "$52.0 – $70.4 / 股（-17% 至 +13%）",
              tone: "base",
              range: {
                min: 52.0,
                max: 70.4,
                scaleMax: 120,
                baseline: 62.54,
                baselineLabel: "现价 $62.54",
                unit: "美元",
              },
              metrics: [
                { label: "2028E 稳态 EPS", value: "$2.60 – $3.20" },
                { label: "合理估值倍数", value: "20x – 22x P/E" },
                { label: "隐含目标市值", value: "$2,808 – $3,802 亿" },
              ],
              premise: "DCAI 保持双位数增长，PC 2027H2 随内存缓解复苏；Foundry 2028 年底打平（已扣除亚利桑那 Brookfield 49% SCIP 分流）。",
              verdict: "核心分歧：卖方一致目标价仍高悬 $89–$98（Hold），但我们认为 2027 负 FCF 与 53 亿股本稀释压制上半年空间，$48–$55 才是高赔率左侧安全垫。",
            },
            {
              tag: "Bear · 熊市",
              title: "代工泥潭 + 中国区脱钩双重打击",
              headline: "$25.2 – $36.0 / 股（-60% 至 -42%）",
              tone: "bear",
              range: {
                min: 25.2,
                max: 36.0,
                scaleMax: 120,
                baseline: 62.54,
                baselineLabel: "现价 $62.54",
                unit: "美元",
              },
              metrics: [
                { label: "2028E 稳态 EPS", value: "$1.40 – $1.80" },
                { label: "合理估值倍数", value: "18x – 20x P/E" },
                { label: "隐含目标市值", value: "$1,361 – $1,944 亿" },
              ],
              premise: "14A High-NA 良率滑铁卢 + 中国区脱钩 -30% 以上；Foundry 持续年亏 $50 亿+；AMD Venice 压垮 Xeon 利润率。",
              verdict: "无条件止损红线（Kill Switch）：14A 重大延期、DCAI 利润率失守 25%，或中国区突发 >50% 断崖流失。",
            },
          ],
          gauges: {
            title: "每季财报必查 7 项核心 KPI 仪表盘",
            items: [
              { index: "01", label: "Foundry 减亏与外部占比", signal: "单季亏损能否由 -$18.53 亿向 -$10 亿以内收窄？外部营收能否由 $4.06 亿（6.1%）迈向 $10 亿+？" },
              { index: "02", label: "18A-P 交付与 14A 签约", signal: "2027 Q1 14A PDK 1.0 后是否官宣第 2–3 家 Tier-1 外部晶圆客户？" },
              { index: "03", label: "DCAI 增速与 OPM 底线", signal: "直面 AMD EPYC Venice，能否守住 30%–35%+ 营业利润率（红线 25%）？" },
              { index: "04", label: "EMIB-T 外部封装放量", signal: "微软 Azure 与潜在云巨头封装单是否在 Foundry 收入中独立起量？" },
              { index: "05", label: "CapEx、FCF 与 SCIP NCI", signal: "2027 净 CapEx 是否受控、净现金是否守正，以及亚利桑那 Brookfield NCI 扣减幅度？" },
              { index: "06", label: "CCPG 毛利与内存拐点", signal: "合并 Non-GAAP 毛利率能否守住 38%+ 底线，PC 营收何时重回正增长？" },
              { index: "07", label: "中国区营收占比与合规", signal: "大中华区营收占比（历史 25%–29%）是否加速失血或遭遇新出口禁令？" },
            ],
          },
        },
      },
      en: {
        title: "2028E Scenario Ruler, Consensus Gap & Kill Switch",
        stance: "Deduplicated SOTP sits at $51–$78/sh; we are more cautious than the $89–$98 sell-side target, waiting for $48–$55 or 14A wins",
        summary:
          "Anchored on 5.4B diluted 2028E shares and $62.54 spot price, with exact EPS × P/E alignment, our variant perception vs. Wall Street consensus, and 7 quarterly KPIs.",
        scenarios: {
          caption: "2028E Target Price Ruler vs. $62.54 Spot (~$331.9B Diluted Cap · 5.4B 2028E Shares)",
          cards: [
            {
              tag: "Bull Case",
              title: "Twin-Engine Delivery (14A Mega-Wins + Early Breakeven)",
              headline: "$83.6 – $112.5 / sh (+34% to +80%)",
              tone: "bull",
              range: {
                min: 83.6,
                max: 112.5,
                scaleMax: 120,
                baseline: 62.54,
                baselineLabel: "Spot $62.54",
                unit: " USD",
              },
              metrics: [
                { label: "2028E Steady EPS", value: "$3.80 – $4.50" },
                { label: "Fair Multiple", value: "22x – 25x P/E" },
                { label: "Implied Mkt Cap", value: "$451B – $608B" },
              ],
              premise: "18A-P full + 14A lands Tesla/hyperscaler wafer deals + EMIB-T scales; Foundry breaks even in H1 2028; Nova Lake regains desktop share.",
              verdict: "Right-side add trigger: 1–2 Tier-1 14A wins post-Q1 2027 PDK 1.0 and external Foundry sales >$1B/qtr.",
            },
            {
              tag: "Base Case",
              title: "Gradual Repair (SOTP Midpoint $51–$78)",
              headline: "$52.0 – $70.4 / sh (-17% to +13%)",
              tone: "base",
              range: {
                min: 52.0,
                max: 70.4,
                scaleMax: 120,
                baseline: 62.54,
                baselineLabel: "Spot $62.54",
                unit: " USD",
              },
              metrics: [
                { label: "2028E Steady EPS", value: "$2.60 – $3.20" },
                { label: "Fair Multiple", value: "20x – 22x P/E" },
                { label: "Implied Mkt Cap", value: "$281B – $380B" },
              ],
              premise: "Double-digit DCAI growth, PC rebounds H2 2027; Foundry breaks even late 2028 (net of Brookfield 49% Arizona SCIP NCI).",
              verdict: "Variant view: Sell-side consensus sits at $89–$98 (Hold), underpricing 2027 negative FCF & 5.3B share dilution; $48–$55 is the high-odds entry zone.",
            },
            {
              tag: "Bear Case",
              title: "Foundry Quagmire + China Decoupling",
              headline: "$25.2 – $36.0 / sh (-60% to -42%)",
              tone: "bear",
              range: {
                min: 25.2,
                max: 36.0,
                scaleMax: 120,
                baseline: 62.54,
                baselineLabel: "Spot $62.54",
                unit: " USD",
              },
              metrics: [
                { label: "2028E Steady EPS", value: "$1.40 – $1.80" },
                { label: "Fair Multiple", value: "18x – 20x P/E" },
                { label: "Implied Mkt Cap", value: "$136B – $194B" },
              ],
              premise: "14A High-NA yield miss + >30% China drop; Foundry loses $5B+/yr; AMD Venice crushes Xeon margins.",
              verdict: "Kill Switch (Hard Stop): Major 14A delay, DCAI OPM <25%, or sudden >50% China revenue cliff.",
            },
          ],
          gauges: {
            title: "7 Mandatory Quarterly KPIs",
            items: [
              { index: "01", label: "Foundry Loss & External %", signal: "Does loss narrow from -$1.85B toward <-$1B, and external rev rise from $406M (6.1%) to $1B+?" },
              { index: "02", label: "18A-P Ramp & 14A Wins", signal: "Do 2–3 Tier-1 external wafer customers sign after Q1 2027 14A PDK 1.0?" },
              { index: "03", label: "DCAI Margin Defense", signal: "Can DCAI hold 30%–35%+ OPM (25% kill switch) against AMD EPYC Venice?" },
              { index: "04", label: "EMIB-T Packaging Scale", signal: "Do Microsoft Azure & hyperscaler packaging orders become a visible revenue pillar?" },
              { index: "05", label: "CapEx, FCF & SCIP NCI", signal: "Does net cash stay positive through 2027 peak CapEx, and what is Brookfield NCI drag?" },
              { index: "06", label: "CCPG Margin & Memory", signal: "Does Non-GAAP GM hold the 38%+ floor and when does PC return to YoY growth?" },
              { index: "07", label: "China Share & Compliance", signal: "Does Greater China share (25%–29% historical) erode faster or face new export bans?" },
            ],
          },
        },
      },
    },

    // 12. Horizons: Can Intel become a 10x ($204.70 / $1.1T) stock for the US Government?
    {
      id: "trillion",
      released: true,
      layout: "horizons",
      source: "美国政府 $20.47 认购协议；Intel 2026–2030 产能与盈利反推模型",
      zh: {
        title: "终极思辨：能否成为美国政府「十倍股」与万亿市值？",
        stance: "成为政府十倍股（$204.70）与迈入 $1.1 万亿市值是同一道门槛——2027 几乎无望，2028–2030 具备 20%–30% 概率的高赔率期权",
        summary:
          "按 53.07–55 亿稀释股本测算，美国政府成本 $20.47 翻十倍正好对应 $1.09–$1.13 万亿美元市值（2026 年 6 月高点一度浮盈近 7 倍）。要稳稳站上万亿，必须在未来四年依次跨过三道硬关卡。",
        horizons: {
          caption: "从 2027 投资谷底到 2029–2030 万亿美元十倍股的三阶段演进蓝图",
          tiers: [
            {
              horizon: "2026 年底 – 2027 全年",
              altitude: "第一阶段 · 熬过谷底",
              title: "守住现金流与毛利底线，交付 14A 门票",
              vision: "2027 年几乎不可能冲刺万亿，核心任务是不犯错、不流血增发、稳住基本盘。",
              milestones: [
                "2026 年底–2027 Q1：Altera 美股 IPO 落地释放隐形资产估值；CES 2027 发布 Nova Lake 桌面架构。",
                "2027 Q1：Intel 14A PDK 1.0 正式交付，进入外部大客户 Design-in 决胜窗口。",
                "2027 H2：全球内存短缺缓解、PC 企稳回暖，14A 启动风险试产。",
              ],
              unlock: "2027 上半年 14A 外部大客户签约名单就将揭晓一半答案。",
              tone: "near",
            },
            {
              horizon: "2028 全年",
              altitude: "第二阶段 · 扭亏重估",
              title: "Foundry 打平，估值从「残次 IDM」切回「双引擎龙头」",
              vision: "亚利桑那 Fab 62 满产与 EMIB-T 放量推动代工止血，合并自由现金流重回 +$50–$100 亿正区间。",
              milestones: [
                "Foundry 外部年营收突破 $100–$150 亿，2028 年底实现营业利润盈亏平衡。",
                "守住 DCAI 数据中心 35%+ 稳态利润率，与 NVIDIA 联合定制芯片进入规模放量期。",
                "市值有望向 Bull 情景 $4,500–$6,000 亿（$84–$113/股）迈进。",
              ],
              unlock: "消除每年 $80 亿代工失血黑洞，是重估倍数的必要前提。",
              tone: "mid",
            },
            {
              horizon: "2029 – 2030+",
              altitude: "第三阶段 · 万亿十倍股期权",
              title: "同时打赢三场硬仗，填平 $250–$300 亿年净利鸿沟",
              vision: "按稳态 22x–25x P/E 反推，站稳 $1.1 万亿需 $400–$450 亿年净利（或 28x–30x 稀缺溢价对应 $350 亿+ 净利），稳态概率约 20%–30%。",
              milestones: [
                "硬仗 1（极高难度）：14A/10A 良率弯道超车，抢下全球先进代工 20%–25% 份额（年营收 $500 亿+，贡献 $120–$150 亿净利）。",
                "硬仗 2（中高难度）：守住 Xeon 基本盘并把 NVIDIA 联合定制与推理芯片做成百亿引擎（设计主业净利扩至 $220–$250 亿）。",
                "硬仗 3（外部催化）：作为美国本土唯一埃米级制造巨头，叠加关税/本土制造政策红利把倍数拔升至 25x–30x。",
              ],
              unlock: "成为「美国版台积电」+ 设计主业翻倍扩容 + 地缘稀缺溢价三者缺一不可。",
              tone: "far",
            },
          ],
        },
      },
      en: {
        title: "The Ultimate Bet: A 10x ($204.70 / $1.1T) Sovereign Winner?",
        stance: "A 10x return for the US government ($204.70) and a $1.1T market cap are the exact same bar — impossible in 2027, a 20%–30% odds option by 2029–2030",
        summary:
          "At 5.3B–5.5B diluted shares, a 10x gain on the US government's $20.47 entry equals $1.09T–$1.13T (it briefly hit ~7x in June 2026). Holding $1T requires conquering three sequential horizons.",
        horizons: {
          caption: "Three-stage roadmap from the 2027 CapEx valley to a $1.1T ten-bagger (2026–2030)",
          tiers: [
            {
              horizon: "Late 2026 – Full-Year 2027",
              altitude: "Stage 1 · Survive the Valley",
              title: "Defend Margins & Deliver the 14A Ticket",
              vision: "Zero chance of $1T in 2027 — the mission is avoiding execution blunders and winning 14A design-ins.",
              milestones: [
                "Late 2026–Q1 2027: Altera US IPO unlocks hidden value; CES 2027 unveils Nova Lake desktop.",
                "Q1 2027: Intel 14A PDK 1.0 ships — make-or-break external customer design-in window.",
                "H2 2027: Memory shortage eases, PC stabilizes, and 14A enters risk production.",
              ],
              unlock: "H1 2027's 14A external customer roster will reveal half the long-term answer.",
              tone: "near",
            },
            {
              horizon: "Full-Year 2028",
              altitude: "Stage 2 · Breakeven Re-rating",
              title: "Foundry Hits Breakeven; Multiple Re-rates",
              vision: "Arizona Fab 62 HVM and EMIB-T scale stop the bleeding, swinging consolidated FCF back to +$5B–$10B.",
              milestones: [
                "External Foundry sales cross $10B–$15B/yr, reaching operating breakeven by late 2028.",
                "DCAI defends 35%+ OPM while NVIDIA custom silicon scales meaningfully.",
                "Valuation opens a path toward the Bull band of $450B–$600B ($84–$113/sh).",
              ],
              unlock: "Eliminating the $8B/yr Foundry loss hole is mandatory for multiple expansion.",
              tone: "mid",
            },
            {
              horizon: "2029 – 2030+",
              altitude: "Stage 3 · $1.1T Ten-Bagger Option",
              title: "Win Three Hard Battles to Close a $25B–$30B Profit Gap",
              vision: "Sustaining $1.1T at 22x–25x P/E requires $40B–$45B net income (or $35B+ at a 28x–30x scarcity multiple) — roughly 20%–30% steady-state odds.",
              milestones: [
                "Battle 1 (Extreme): 14A/10A yield leap captures 20%–25% global leading-edge foundry share ($50B+ sales, $12B–$15B net profit).",
                "Battle 2 (Hard): Defend Xeon and scale NVIDIA custom + inference chips to grow design net profit to $22B–$25B.",
                "Battle 3 (Policy): Sole US angstrom-era fab status + domestic-manufacturing mandates lift P/E to 25x–30x.",
              ],
              unlock: "Requires becoming 'America's TSMC' + doubling design earnings + sovereign scarcity multiple.",
              tone: "far",
            },
          ],
        },
      },
    },
  ],
};
