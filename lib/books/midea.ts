import type { Book } from "../types";

export const mideaBook: Book = {
  id: "midea",
  shelf: "company",
  updated: "2026-12-03",
  beginnerPick: true,
  frame: {
    zh: {
      title: "读美的集团（000333.SZ / 0300.HK）先抓这三问",
      points: [
        "前三季度扣非净利暴跌 22.49%，是基本面崩了，还是 ¥126 亿外汇套保会计错配制造的假象？",
        "欧洲高温与 PortaSplit 单品直接营收弹性只有 ~0.19%，为什么海外 OBM 破 50% + 楼宇科技才是真正的大棋？",
        "铜铝涨价、国内国补退坡、¥311 亿商誉高悬之下，6.4% 综合现金回报（分红 + 注销缩股）够不够托底？",
      ],
    },
    en: {
      title: "Read Midea Group (000333.SZ / 0300.HK) through three questions",
      points: [
        "9M recurring profit fell 22.49%—is the business cracking, or is it a ¥12.6B FX-hedge accounting mismatch?",
        "PortaSplit adds only ~0.19% directly to revenue—why are overseas OBM (>50%) and Building Tech the real prize?",
        "With copper inflation, fading domestic subsidies, and ¥31.1B goodwill, does a ~6.4% cash return (dividends + cancelled buybacks) floor the stock?",
      ],
    },
  },
  zh: {
    title: "美的集团：千亿现金牛的全球化底色",
    stance: "剥开扣非暴跌 22% 的会计迷雾，看海外 OBM 提质、ToB 扩容与 6.4% 现金回报",
    blurb:
      "基于 2026 H1/Q3 财报与 12 月 ¥121 亿注销式回购：用瀑布桥轧平 ¥2,610.52 亿分部账本，横评美海格与大金，拆解全球白电变迁、产业转移终局、王旭宁 SharkNinja 出海对照、铜铝涨价护盾与去重 SOTP 三情景估值。",
  },
  en: {
    title: "Midea Group: Inside a Global Cash Machine",
    stance: "Past the -22% recurring-profit illusion: overseas OBM, Building Tech, and a 6.4% cash yield",
    blurb:
      "Grounded in 2026 H1/Q3 filings and December’s ¥12.1B buyback cancellation: zero-diff ¥261.05B segment bridge, Midea vs Haier/Gree/Daikin, global appliance hegemony, SharkNinja cross-benchmark, copper stress tests, and deduplicated SOTP scenarios.",
  },
  chapters: [
    {
      id: "overview",
      released: true,
      layout: "thesis",
      source: "美的集团 2026 三季报、2026-12-01 回购注销公告；同行三季报",
      zh: {
        title: "一页定调：剥开“扣非暴跌 22%”的千亿现金牛",
        stance: "不是爆发式出海股，也不是基本面崩塌股——而是用海外 OBM 与 ToB 对冲国内减速的 B 类复利压舱石",
        summary:
          "截至 2026 年 12 月 3 日，A 股约 ¥92.50（总股本注销后 74.82 亿股，市值约 ¥6,921 亿 / $960 亿），2026E 归母净利约 ¥480 亿，对应 Forward P/E 14.4x。",
        points: [
          {
            judge: "归母 +9.27% vs 扣非 -22.49%：恐慌来自会计错配",
            contrast: {
              left: "+9.27%",
              leftLabel: "2026 9M 归母净利 ¥413.93 亿",
              right: "-22.49%",
              rightLabel: "2026 9M 扣非净利 ¥287.88 亿",
            },
            anchor: "人民币走强产生的汇兑损失计入经常性损益，而对冲用的外汇套保收益（¥126.05 亿非经常项核心）被踢出扣非口径。",
            so: "还原套保净额后，美的 2026 前三季度主业盈利稳健正增长，并非业绩失速。",
          },
          {
            judge: "逆风试金石：净利增速大幅跑赢海尔与格力",
            contrast: {
              left: "+9.27%",
              leftLabel: "美的 9M 归母净利同比",
              right: "-13.7% / -19.5%",
              rightLabel: "海尔 / 格力 9M 归母净利同比",
            },
            anchor: "国内国补退坡叠加地产后周期，美的 9M 营收守住 +1.19%（¥3,673.65 亿），海外毛利率 26.28% 持续反超国内 24.46%。",
            so: "相对 A 股同行 20%–55% 的估值溢价，是盈利韧性与全品类结构的真实定价。",
          },
          {
            judge: "真金白银缩股 + 分红，6.4% 现金回报托底估值",
            contrast: {
              left: "4.65%",
              leftLabel: "全年股息率参考",
              right: "+1.75%",
              rightLabel: "¥121.06 亿全额注销式回购",
            },
            anchor: "2026 年 12 月 1 日完成注销 1.48 亿股，总股本由 76.30 亿降至 74.82 亿（单年净缩股 -1.94%）。",
            so: "在复利组合中扮演典型 B 类稳健现金牛，用高现金回报平滑周期波动。",
          },
        ],
      },
      en: {
        title: "One-Page Verdict: Past the -22% Accounting Mirage",
        stance: "Neither a hyper-growth export rocket nor a broken giant—a steady global cash compounder with a 6.4% cash yield",
        summary:
          "As of Dec 3, 2026: A-share ~¥92.50 on 7.482B post-cancellation shares (~¥692.1B / $96B cap); ~¥48B 2026E net profit implies 14.4x Forward P/E.",
        points: [
          {
            judge: "Net profit +9.27% vs recurring -22.49%: pure FX accounting mismatch",
            contrast: {
              left: "+9.27%",
              leftLabel: "9M 2026 net profit (¥41.39B)",
              right: "-22.49%",
              rightLabel: "9M 2026 recurring profit (¥28.79B)",
            },
            anchor: "RMB appreciation booked FX losses inside recurring profit while offsetting FX-hedge gains (driving ¥12.61B non-recurring items) sat outside.",
            so: "Net of hedges, core operating earnings stayed solidly positive through 9M 2026.",
          },
          {
            judge: "Headwind stress test: widening the gap vs Haier and Gree",
            contrast: {
              left: "+9.27%",
              leftLabel: "Midea 9M net profit YoY",
              right: "-13.7% / -19.5%",
              rightLabel: "Haier / Gree 9M net profit YoY",
            },
            anchor: "As domestic trade-in subsidies faded, Midea held +1.19% revenue growth (¥367.37B) with overseas gross margin (26.28%) beating domestic (24.46%).",
            so: "Its 20%–55% P/E premium over domestic peers reflects real resilience, not crowding.",
          },
          {
            judge: "Real share cancellation + dividends create a ~6.4% cash floor",
            contrast: {
              left: "4.65%",
              leftLabel: "Annual dividend yield",
              right: "+1.75%",
              rightLabel: "¥12.11B cancelled buyback",
            },
            anchor: "On Dec 1, 2026 Midea cancelled 148M shares, shrinking share count from 7.630B to 7.482B (-1.94% YoY).",
            so: "Acts as a core cash-cow anchor in a compounding portfolio, funding patience through volatility.",
          },
        ],
      },
    },
    {
      id: "segments",
      released: true,
      layout: "sankey",
      source: "美的集团 2026 年半年度报告（统一锚定营业总收入口径，差额 0.00）",
      zh: {
        title: "完整财务拆解：2026 H1 ¥2,610.52 亿分部拆解",
        stance: "智能家居守住 66.8% 基本盘，楼宇科技以 29.61% 毛利率成为全集团利润含金量最高模块",
        summary:
          "纠正旧口径对“营业总收入”与“营业收入”的混用：2026 H1 五大业务/调整项精确汇入合并营业总收入 ¥2,610.52 亿（+3.46%），再按 25.26% 综合毛利率拆分为毛利与营业成本，逐项对齐。",
        sankey: {
          caption: "2026 H1 美的合并营业总收入 → 毛利/成本全景流向图（单位：人民币亿元）",
          nodes: [
            { id: "toc", label: "智能家居 ToC", value: 1743.41, display: "¥1,743.41 亿", sublabel: "66.8% · 毛利 27.95%", column: 0, tone: "core" },
            { id: "bt", label: "楼宇科技", value: 216.25, display: "¥216.25 亿", sublabel: "8.3% · 毛利 29.61%", column: 0, tone: "profit" },
            { id: "kuka", label: "机器人 KUKA", value: 166.21, display: "¥166.21 亿", sublabel: "6.4% · +10.3%", column: 0, tone: "profit" },
            { id: "ind", label: "工业技术+商工其他", value: 284.2, display: "¥284.20 亿", sublabel: "10.9%", column: 0, tone: "neutral" },
            { id: "other", label: "其他及口径调整", value: 200.45, display: "¥200.45 亿", sublabel: "7.7%", column: 0, tone: "neutral" },
            { id: "rev", label: "合并营业总收入", value: 2610.52, display: "¥2,610.52 亿", sublabel: "+3.46% 同比", column: 1, tone: "core" },
            { id: "gp", label: "综合毛利", value: 659.42, display: "¥659.42 亿", sublabel: "毛利率 25.26%", column: 2, tone: "profit" },
            { id: "cogs", label: "营业成本", value: 1951.1, display: "¥1,951.10 亿", sublabel: "74.74%", column: 2, tone: "cost" },
          ],
          links: [
            { from: "toc", to: "rev", value: 1743.41, tone: "core" },
            { from: "bt", to: "rev", value: 216.25, tone: "profit" },
            { from: "kuka", to: "rev", value: 166.21, tone: "profit" },
            { from: "ind", to: "rev", value: 284.2, tone: "neutral" },
            { from: "other", to: "rev", value: 200.45, tone: "neutral" },
            { from: "rev", to: "gp", value: 659.42, tone: "profit" },
            { from: "rev", to: "cogs", value: 1951.1, tone: "cost" },
          ],
          callout: {
            title: "合并口径对齐与高毛利引擎",
            body: "五大分部加总 = 1,743.41 + 216.25 + 166.21 + 284.20 + 200.45 = ¥2,610.52 亿（差额 0.00）。其中楼宇科技毛利率 29.61% 反超传统家电，海外收入占营业收入达 43.50% 且海外毛利率（26.28%）高于国内（24.46%）。",
            tone: "tip",
          },
        },
        appendix: {
          title: "展开核对：2026 H1 营业总收入 vs 营业收入口径调节表",
          intro: "A 股年报/中报同时披露“营业总收入”与“营业收入”，两者差额为金融业务利息及手续费收入：",
          items: [
            { label: "ToB 四子板块合计", value: "¥666.66 亿", note: "楼宇 216.25 + 机器人 166.21 + 工业技术 131.38 + 商工其他 152.82（差额 0.00）" },
            { label: "营业收入（国内+海外）", value: "¥2,600.27 亿", note: "国内 ¥1,469.00 亿（24.46% 毛利）+ 海外 ¥1,131.27 亿（26.28% 毛利）" },
            { label: "金融利息等其他营业总收入", value: "+¥10.25 亿", note: "合并营业总收入 ¥2,610.52 亿 − 营业收入 ¥2,600.27 亿" },
          ],
        },
        footnotes: [
          { id: "1", text: "综合毛利 ¥659.42 亿按 2026 H1 合并营业总收入 ¥2,610.52 亿 × 25.26% 综合毛利率折算。" },
          { id: "2", text: "2026 9M 跟踪：楼宇科技 ¥309 亿（+10%）、机器人与自动化 ¥249 亿（+10%）、工业技术 ¥183 亿（-13%）。" },
        ],
      },
      en: {
        title: "Zero-Diff Ledger: 2026 H1 ¥261.05B Revenue Flow",
        stance: "Smart Home anchors 66.8% of revenue while Building Tech leads the group with a 29.61% gross margin",
        summary:
          "Anchored strictly to Total Operating Revenue: all five 2026 H1 segments sum with zero residual to ¥261.05B (+3.46% YoY), splitting at a 25.26% blended gross margin into gross profit and COGS.",
        sankey: {
          caption: "2026 H1 Midea Total Operating Revenue → Gross Profit & COGS Sankey (RMB Billions)",
          nodes: [
            { id: "toc", label: "Smart Home (ToC)", value: 1743.41, display: "¥174.34B", sublabel: "66.8% · 27.95% GM", column: 0, tone: "core" },
            { id: "bt", label: "Building Tech", value: 216.25, display: "¥21.63B", sublabel: "8.3% · 29.61% GM", column: 0, tone: "profit" },
            { id: "kuka", label: "Robotics (KUKA)", value: 166.21, display: "¥16.62B", sublabel: "6.4% · +10.3%", column: 0, tone: "profit" },
            { id: "ind", label: "Ind. Tech & Other B2B", value: 284.2, display: "¥28.42B", sublabel: "10.9%", column: 0, tone: "neutral" },
            { id: "other", label: "Other & Adjustments", value: 200.45, display: "¥20.05B", sublabel: "7.7%", column: 0, tone: "neutral" },
            { id: "rev", label: "Total Revenue", value: 2610.52, display: "¥261.05B", sublabel: "+3.46% YoY", column: 1, tone: "core" },
            { id: "gp", label: "Gross Profit", value: 659.42, display: "¥65.94B", sublabel: "25.26% GM", column: 2, tone: "profit" },
            { id: "cogs", label: "Cost of Sales", value: 1951.1, display: "¥195.11B", sublabel: "74.74%", column: 2, tone: "cost" },
          ],
          links: [
            { from: "toc", to: "rev", value: 1743.41, tone: "core" },
            { from: "bt", to: "rev", value: 216.25, tone: "profit" },
            { from: "kuka", to: "rev", value: 166.21, tone: "profit" },
            { from: "ind", to: "rev", value: 284.2, tone: "neutral" },
            { from: "other", to: "rev", value: 200.45, tone: "neutral" },
            { from: "rev", to: "gp", value: 659.42, tone: "profit" },
            { from: "rev", to: "cogs", value: 1951.1, tone: "cost" },
          ],
          callout: {
            title: "Zero-Diff Reconciliation & Margin Mix",
            body: "All five inflows sum to ¥261.05B with 0.00 residual. Building Tech's 29.61% gross margin tops traditional appliances, and overseas revenue (43.50% mix) earns a higher margin (26.28%) than domestic (24.46%).",
            tone: "tip",
          },
        },
        appendix: {
          title: "Reconciliation: Total Operating Revenue vs. Operating Revenue (2026 H1)",
          intro: "A-share filings report both Total Operating Revenue and Operating Revenue; the gap is finance interest and fee income:",
          items: [
            { label: "B2B 4-Unit Sum", value: "¥66.67B", note: "Building 21.63 + KUKA 16.62 + Ind. Tech 13.14 + Other B2B 15.28 (0.00 diff)" },
            { label: "Operating Revenue (Dom + Intl)", value: "¥260.03B", note: "Domestic ¥146.90B (24.46% GM) + Overseas ¥113.13B (26.28% GM)" },
            { label: "Finance Interest & Other", value: "+¥1.03B", note: "Total Operating Revenue ¥261.05B minus Operating Revenue ¥260.03B" },
          ],
        },
        footnotes: [
          { id: "1", text: "Blended gross profit ¥65.94B equals ¥261.05B Total Operating Revenue × 25.26% gross margin." },
          { id: "2", text: "9M 2026 update: Building Tech ¥30.9B (+10%), Robotics ¥24.9B (+10%), Industrial Tech ¥18.3B (−13%)." },
        ],
      },
    },
    {
      id: "flywheel",
      released: true,
      layout: "diagram",
      source: "美的集团 2026 半年报、三季报；内部垄断模块评级",
      zh: {
        title: "商业飞轮与“最强垄断模块”拓扑",
        stance: "用全球 68 座工厂的 ToC 现金流，供养海外 OBM 与高毛利 ToB 第二曲线，再通过 6.4% 回报闭环",
        summary:
          "拆开看美的的垄断成色：楼宇科技与核心压缩机/电机集群是长期抗颠覆壁垒，智能家居是现金引擎，KUKA 是工业期权，工业技术是短期周期拖累项。",
        diagram: {
          mode: "architecture",
          caption: "美的“全球制造极核 → ToC/ToB 双轮 → 现金回报”商业飞轮",
          groups: [
            {
              title: "底座：全球供应链极核",
              subtitle: "成本与交付不可替代",
              tone: "core",
              nodes: [
                {
                  title: "68 座制造基地",
                  badge: "45 座海外",
                  metric: "11 国 29 研发中心",
                  note: "形成“区域供区域”抗关税产能网，叠加 T+3 产销快周转",
                },
                {
                  title: "美芝 + 威灵上游垂直一体",
                  badge: "全球份额第一",
                  metric: "压缩机 / 电机极核",
                  note: "掌控白电最重资产核心部件，锁定跨周期成本优势",
                },
              ],
            },
            {
              title: "第一曲线：ToC 现金牛 + 海外 OBM",
              subtitle: "毛利率 27.95% · 造血主力",
              tone: "growth",
              nodes: [
                {
                  title: "海外 OBM 突破 50%",
                  badge: "结构提质",
                  metric: "海外毛利 26.28%",
                  note: "高于国内 24.46%，TEKA 2026 H1 增 20%+，线上爆品撬动 2.5 万线下店",
                },
                {
                  title: "全品类抗周期矩阵",
                  badge: "空冰洗厨小",
                  metric: "国内基本盘 56.5%",
                  note: "COLMO/东芝高端化对冲国内存量价格内卷",
                },
              ],
            },
            {
              title: "第二曲线：ToB 估值抬升期权",
              subtitle: "楼宇 + 机器人双位数增长",
              tone: "capital",
              nodes: [
                {
                  title: "楼宇科技（最强护城河）",
                  badge: "9M +10%",
                  metric: "毛利率 29.61%",
                  note: "绑定欧洲热泵脱碳、商用 HVAC 与数据中心液冷，对标大金 21x 估值",
                },
                {
                  title: "KUKA 机器人与自动化",
                  badge: "9M +10%",
                  metric: "中国重载 >50%",
                  note: "2026 H1 中国出货超 1.8 万台升至行业第 2，但受制造业周期波动",
                },
              ],
            },
            {
              title: "短期拖累 & 资本闭环",
              subtitle: "盯防拖累项，兑现股东回报",
              tone: "risk",
              nodes: [
                {
                  title: "工业技术周期承压",
                  badge: "9M -13%",
                  metric: "毛利率 ~14.8%",
                  note: "受新能源与核心部件价格周期拖累，待 2027 年盈利修复",
                },
                {
                  title: "千亿现金牛回报闭环",
                  badge: "9M FCF ¥351 亿",
                  metric: "综合回报 ~6.4%",
                  note: "4.65% 股息 + ¥121 亿全额注销回购，持续缩股增厚 EPS",
                },
              ],
            },
          ],
          relations: [
            { from: "上游极核与 45 海外基地", to: "海外 OBM 破 50%", label: "中国效率嫁接欧美品牌", tone: "good" },
            { from: "ToC 千亿现金流", to: "楼宇科技 & KUKA", label: "低成本并购与研发输血", tone: "good" },
            { from: "高毛利结构提质", to: "分红 + 缩股注销", label: "年均 350–500 亿 FCF 闭环", tone: "good" },
          ],
          callout: {
            title: "垄断质量四梯队结论",
            body: "最强长期壁垒是楼宇科技（29.61% 毛利）+ 压缩机极核；智能家居负责稳定产粮；KUKA 贡献稀缺工业期权；工业技术（-13%）是当前唯一拖累项。",
            tone: "tip",
          },
        },
      },
      en: {
        title: "Business Flywheel & Moat Tier Architecture",
        stance: "ToC cash flows from 68 global plants fund overseas OBM and high-margin B2B, closing the loop via a 6.4% cash yield",
        summary:
          "Ranking Midea’s moat tiers: Building Tech and upstream compressors hold the deepest barriers; Smart Home prints cash; KUKA offers industrial optionality; Industrial Tech is the near-term drag.",
        diagram: {
          mode: "architecture",
          caption: "Midea’s flywheel: Global Manufacturing Core → ToC/ToB Dual Engines → Cash Return Loop",
          groups: [
            {
              title: "Base: Global Manufacturing Core",
              subtitle: "Irreplaceable scale & cost",
              tone: "core",
              nodes: [
                {
                  title: "68 Manufacturing Bases",
                  badge: "45 Overseas",
                  metric: "29 R&D Centers (11 countries)",
                  note: "Local-for-local tariff shield paired with T+3 make-to-order velocity",
                },
                {
                  title: "GMCC + Welling Vertical Core",
                  badge: "#1 Global Share",
                  metric: "Compressors & Motors",
                  note: "Owns the hardest, most capital-intensive appliance components",
                },
              ],
            },
            {
              title: "Act 1: ToC Cash Cow & OBM",
              subtitle: "27.95% GM · Cash engine",
              tone: "growth",
              nodes: [
                {
                  title: "Overseas OBM >50%",
                  badge: "Margin Upgrade",
                  metric: "Overseas GM 26.28%",
                  note: "Beats domestic 24.46%; TEKA +20%+ in H1; online hits unlock 25k+ stores",
                },
                {
                  title: "Full-Category Resilience",
                  badge: "AC / Fridge / Wash",
                  metric: "56.5% Domestic Base",
                  note: "COLMO and Toshiba premium tiers buffer domestic price competition",
                },
              ],
            },
            {
              title: "Act 2: B2B Re-Rating Engine",
              subtitle: "Double-digit growth in HVAC & Robotics",
              tone: "capital",
              nodes: [
                {
                  title: "Building Tech (Deepest Moat)",
                  badge: "9M +10%",
                  metric: "29.61% Gross Margin",
                  note: "Tied to EU heat-pump decarbonization, commercial HVAC & DC liquid cooling",
                },
                {
                  title: "KUKA Robotics & Automation",
                  badge: "9M +10%",
                  metric: ">50% China Heavy Share",
                  note: "18k+ China shipments in H1 (#2 overall), though tied to industrial CapEx",
                },
              ],
            },
            {
              title: "Drag & Shareholder Return Loop",
              subtitle: "Monitor cyclical drag, bank cash returns",
              tone: "risk",
              nodes: [
                {
                  title: "Industrial Tech Cyclical Drag",
                  badge: "9M -13%",
                  metric: "~14.8% Gross Margin",
                  note: "Pressured by new-energy and component pricing; watch 2027 recovery",
                },
                {
                  title: "Cash Return Engine",
                  badge: "9M FCF ¥35.1B",
                  metric: "~6.4% Total Yield",
                  note: "4.65% dividend + ¥12.1B cancelled buyback steadily lift EPS",
                },
              ],
            },
          ],
          relations: [
            { from: "Upstream Core & 45 Plants", to: "Overseas OBM >50%", label: "China cost + Western brand equity", tone: "good" },
            { from: "ToC Cash Flows", to: "Building Tech & KUKA", label: "Self-funded M&A and R&D", tone: "good" },
            { from: "Margin Mix Upgrade", to: "Dividends + Cancellations", label: "¥35–50B annual FCF loop", tone: "good" },
          ],
          callout: {
            title: "Moat Tier Takeaway",
            body: "Building Tech (29.61% GM) plus upstream compressors form the widest moat; Smart Home funds the war chest; KUKA is an industrial call option; Industrial Tech (-13%) is the sole near-term drag.",
            tone: "tip",
          },
        },
      },
    },
    {
      id: "peers",
      released: true,
      layout: "sheet",
      source: "美的、海尔智家、格力电器 2026 三季报；大金工业 FY26 财报（截至 2026-12-03）",
      zh: {
        title: "逆风验成色：美的 vs 海尔 vs 格力 vs 大金",
        stance: "美的市值约等于“海尔 + 格力 × 1.6”，溢价来自 2026 逆风期的盈利断层与五维结构优势",
        summary:
          "2026 前三季度国内白电需求退坡，全行业迎来试金石：美的归母净利逆势 +9.27%，海尔 -13.67%，格力 -19.51%；全球商用暖通标杆大金则以 21.3x 估值标出了楼宇科技的长期天花板。",
        sheet: {
          caption: "白电三巨头与全球暖通霸主大金全景对标（截至 2026-12-03）",
          kpis: [
            { label: "美的 2026E P/E", value: "14.4x", note: "市值 ~¥6,921 亿", tone: "good" },
            { label: "美的 9M 归母同比", value: "+9.27%", note: "大幅跑赢海尔/格力", tone: "good" },
            { label: "大金前瞻 P/E", value: "21.3x", note: "楼宇科技估值锚", tone: "neutral" },
            { label: "海尔 / 格力 9M 净利", value: "-13.7% / -19.5%", note: "逆风期盈利显著承压", tone: "bad" },
          ],
          headers: ["总市值", "估值 (P/E)", "最新营收（同比）", "最新净利（同比）", "海外占比", "结构优劣势"],
          rows: [
            {
              label: "美的集团",
              sublabel: "000333.SZ",
              badge: "综合全能王",
              tone: "good",
              cells: [
                { text: "~¥6,921 亿", align: "right" },
                { text: "14.4x (26E)", tone: "highlight", align: "right" },
                { text: "¥3,674 亿", delta: "+1.19%", deltaTone: "good", status: "good" },
                { text: "¥414 亿", delta: "+9.27%", deltaTone: "good", tone: "good", status: "good" },
                { text: "OBM >50%", progress: 44 },
                "职业经理人+T+3高效+全品类+ToB+注销缩股；短板是商誉 ¥311 亿",
              ],
            },
            {
              label: "海尔智家",
              sublabel: "600690.SH",
              badge: "全球化先驱",
              tone: "info",
              cells: [
                { text: "~¥2,000–2,150 亿", align: "right" },
                { text: "11.5–12.5x", align: "right" },
                { text: "¥2,218 亿", delta: "−5.23%", deltaTone: "bad", status: "warn" },
                { text: "¥150 亿", delta: "−13.67%", deltaTone: "bad", tone: "bad", status: "bad" },
                { text: "GEA/Candy", progress: 51 },
                "冰洗全球第一、海外高端强；但海外建渠道期间费用率高，空调弱于美的",
              ],
            },
            {
              label: "格力电器",
              sublabel: "000651.SZ",
              badge: "空调单品强权",
              tone: "warn",
              cells: [
                { text: "~¥2,240–2,290 亿", align: "right" },
                { text: "9.0–9.2x", align: "right" },
                { text: "¥1,261 亿", delta: "−8.10%", deltaTone: "bad", status: "bad" },
                { text: "¥173 亿", delta: "−19.51%", deltaTone: "bad", tone: "bad", status: "bad" },
                { text: "国内 ~85%", progress: 15 },
                "空调利润率与股息高；但国内敞口 ~85%、品类与海外单一、渠道改革阵痛长",
              ],
            },
            {
              label: "大金工业",
              sublabel: "6367.T",
              badge: "暖通估值天花板",
              tone: "neutral",
              cells: [
                { text: "~6.6 万亿日元", align: "right" },
                { text: "21.3x (Fwd)", tone: "warn", align: "right" },
                { text: "5.02 万亿", delta: "+5.5%", deltaTone: "good", status: "good" },
                { text: "营业利润", delta: "+3.3%", deltaTone: "good", tone: "good", status: "good" },
                { text: "欧 €52.5 亿", progress: 80 },
                "纯正商用暖通/热泵/数据中心液冷霸主；短板是性价比受中国品牌冲击",
              ],
            },
          ],
          callout: {
            title: "为什么偏偏美的最突出？（五维分野）",
            body: "① 治理：何享健彻底放权、方洪波 14 年战略连贯；② 效率：T+3 数字化周转，期间费用率低于海尔；③ 抗周期：全品类 + ToB 占 26.8%；④ 出海：先 OEM 摊薄成本再并购破 OBM 50%，海外毛利反超国内；⑤ 资本纪律：¥121 亿注销缩股 + 4.65% 股息。",
            tone: "info",
          },
        },
      },
      en: {
        title: "Peer Comp: Midea vs Haier vs Gree vs Daikin",
        stance: "Midea’s market cap (~¥692B) dwarfs peers on 2026 earnings resilience and five structural advantages",
        summary:
          "In a tough 9M 2026 domestic market, Midea grew net profit +9.27% while Haier (-13.67%) and Gree (-19.51%) contracted. Global HVAC leader Daikin at 21.3x Fwd P/E marks the re-rating ceiling for Building Tech.",
        sheet: {
          caption: "China Big-3 Appliances & Global HVAC Benchmark Daikin (as of Dec 3, 2026)",
          kpis: [
            { label: "Midea 2026E P/E", value: "14.4x", note: "~¥692.1B cap", tone: "good" },
            { label: "Midea 9M Profit", value: "+9.27%", note: "Clear sector leader", tone: "good" },
            { label: "Daikin Fwd P/E", value: "21.3x", note: "Building Tech anchor", tone: "neutral" },
            { label: "Haier / Gree 9M", value: "-13.7% / -19.5%", note: "Sharp profit pressure", tone: "bad" },
          ],
          headers: ["Market Cap", "P/E Multiple", "Revenue (YoY)", "Profit (YoY)", "Overseas Mix", "Structural Edge vs Gap"],
          rows: [
            {
              label: "Midea Group",
              sublabel: "000333.SZ",
              badge: "All-Round Leader",
              tone: "good",
              cells: [
                { text: "~¥692B", align: "right" },
                { text: "14.4x (26E)", tone: "highlight", align: "right" },
                { text: "¥367.4B", delta: "+1.19%", deltaTone: "good", status: "good" },
                { text: "¥41.4B", delta: "+9.27%", deltaTone: "good", tone: "good", status: "good" },
                { text: "OBM >50%", progress: 44 },
                "Pro management, T+3 velocity, full-line + B2B, buyback cancellations; ¥31.1B goodwill",
              ],
            },
            {
              label: "Haier Smart Home",
              sublabel: "600690.SH",
              badge: "Global Pioneer",
              tone: "info",
              cells: [
                { text: "~¥200–215B", align: "right" },
                { text: "11.5–12.5x", align: "right" },
                { text: "¥221.8B", delta: "−5.23%", deltaTone: "bad", status: "warn" },
                { text: "¥15.0B", delta: "−13.67%", deltaTone: "bad", tone: "bad", status: "bad" },
                { text: "GEA/Candy", progress: 51 },
                "#1 fridge/washer globally; higher SG&A from heavy overseas channel buildout, weaker AC",
              ],
            },
            {
              label: "Gree Electric",
              sublabel: "000651.SZ",
              badge: "Single-Category AC",
              tone: "warn",
              cells: [
                { text: "~¥224–229B", align: "right" },
                { text: "9.0–9.2x", align: "right" },
                { text: "¥126.1B", delta: "−8.10%", deltaTone: "bad", status: "bad" },
                { text: "¥17.3B", delta: "−19.51%", deltaTone: "bad", tone: "bad", status: "bad" },
                { text: "~85% China", progress: 15 },
                "High AC margin & dividend; ~85% domestic reliance, narrow product mix, slow channel reform",
              ],
            },
            {
              label: "Daikin Industries",
              sublabel: "6367.T",
              badge: "HVAC Benchmark",
              tone: "neutral",
              cells: [
                { text: "~¥6.6T JPY", align: "right" },
                { text: "21.3x (Fwd)", tone: "warn", align: "right" },
                { text: "¥5.02T", delta: "+5.5%", deltaTone: "good", status: "good" },
                { text: "Op. profit", delta: "+3.3%", deltaTone: "good", tone: "good", status: "good" },
                { text: "EU €5.25B", progress: 80 },
                "Pure-play commercial HVAC, heat pumps & DC liquid cooling; faces Chinese value pressure",
              ],
            },
          ],
          callout: {
            title: "Why Midea stands alone (Five-Pillar Gap)",
            body: "1) Governance: founder step-back & 14 years of Fang Hongbo execution; 2) Efficiency: T+3 lean SG&A vs Haier; 3) Resilience: full-line + 26.8% B2B; 4) Overseas profit: OEM scale first, then OBM >50%; 5) Capital discipline: ¥12.1B cancelled buyback + 4.65% dividend.",
            tone: "info",
          },
        },
      },
    },
    {
      id: "hegemony",
      released: true,
      layout: "diagram",
      source: "全球白电产业史与供应链集群调研",
      zh: {
        title: "全球白电百年变迁与产业转移终局",
        stance: "霸权从美→日→欧移交中国极核；未来 10–15 年印越墨不会取代中国白电，而是龙头带链出海",
        summary:
          "历史规律清晰：欧美日大众白电因人工成本、过度工匠化与内需萎缩退潮（唯独大金靠纯 B 端暖通胜出）；而压缩机/电机等重资产极核锁死中国，海外建厂本质是“避关税而非替代极核”。",
        diagram: {
          mode: "flowchart",
          caption: "双轨演进：70 年全球白电霸权转移 vs 东南亚/墨西哥/印度承接能力拷问",
          tracks: [
            {
              title: "轨道一：全球白电 70 年霸权转移史",
              subtitle: "为何美日欧退潮，中国美的胜出",
              tone: "core",
              steps: [
                {
                  step: "1950s–70s",
                  title: "美国霸权退守",
                  badge: "Whirlpool / GEA",
                  metric: "供应链空心化",
                  note: "人工与合规成本飙升，GEA 2016 年卖给海尔，惠而浦收缩欧洲",
                },
                {
                  step: "1980s–2000s",
                  title: "日本精益分化",
                  badge: "东芝卖美的 / 大金独活",
                  metric: "过度工匠化+老龄化",
                  note: "综合白电失性价比纷纷出售，仅大金退守商用暖通/热泵成全球霸主",
                },
                {
                  step: "2000s–10s",
                  title: "欧洲高端承压",
                  badge: "BSH / 伊莱克斯",
                  metric: "能源危机+缺上游集群",
                  note: "退守嵌入式厨电/洗护，空调上游压缩机集群严重缺失",
                },
                {
                  step: "2015–2026",
                  title: "中国极核主导",
                  badge: "美的 / 海尔",
                  metric: "本土试炼+垂直一体",
                  note: "14 亿内需卷出 T+3 效率，自握压缩机/电机极核并嫁接欧美日品牌",
                },
              ],
            },
            {
              title: "轨道二：未来 10–15 年印/越/墨能接棒吗？",
              subtitle: "终端组装外迁 vs 核心极核留华",
              tone: "risk",
              steps: [
                {
                  step: "越南",
                  title: "东盟与欧美转口",
                  badge: "组装成熟",
                  metric: "压缩机仍靠中国散件",
                  note: "地价工资上涨、北部周期缺电、缺乏大内需托底",
                },
                {
                  step: "墨西哥",
                  title: "北美近岸通道",
                  badge: "USMCA 免税",
                  metric: "精密部件极度薄弱",
                  note: "依赖中国海运 SKD/CKD，面临美方原产地规则收紧风险",
                },
                {
                  step: "印度",
                  title: "14 亿空调洼地",
                  badge: "内需潜力大",
                  metric: "上游生态碎片化",
                  note: "电力物流滞后、中资税务合规严苛、本土制造良率低",
                },
                {
                  step: "终局判断",
                  title: "China + N 龙头主导",
                  badge: "利润与技术锁在中国",
                  metric: "美的 45 座海外基地",
                  note: "海外建厂核心是“避关税+贴终端”，非本土替代中国龙头",
                },
              ],
            },
          ],
          callout: {
            title: "为什么压缩机/电机很难外迁？",
            body: "转子/往复压缩机与微特电机属于高资本密集 + 精密机械加工 + 十年良率爬坡的硬核工业，中国（美芝、凌达、海立）掌控全球绝大部分产能，新进入国短期无法复制整套集群。",
            tone: "info",
          },
        },
      },
      en: {
        title: "70 Years of Appliance Hegemony & Transferability",
        stance: "Leadership moved US → Japan → Europe → China; India, Vietnam, and Mexico won’t replace China’s upstream core",
        summary:
          "Western and Japanese mass-market makers retreated under labor costs and over-engineering (only Daikin thrived by pivoting to B2B HVAC). Compressors and motors remain locked in China while leaders export assembly to bypass tariffs.",
        diagram: {
          mode: "flowchart",
          caption: "Two tracks: 70-year hegemony shift vs next-decade supply-chain transferability",
          tracks: [
            {
              title: "Track 1: 70-Year Global Hegemony Shift",
              subtitle: "Why legacy giants retreated and Midea won",
              tone: "core",
              steps: [
                {
                  step: "1950s–70s",
                  title: "US Giants Retreat",
                  badge: "Whirlpool / GEA",
                  metric: "Hollowed supply chain",
                  note: "Rising labor/compliance costs; GEA sold to Haier (2016); Whirlpool exited Europe",
                },
                {
                  step: "1980s–2000s",
                  title: "Japan Bifurcates",
                  badge: "Toshiba sold / Daikin won",
                  metric: "Over-engineering + aging",
                  note: "Consumer white goods lost value edge; only Daikin pivoted to pure B2B HVAC",
                },
                {
                  step: "2000s–10s",
                  title: "Europe Squeezed",
                  badge: "BSH / Electrolux",
                  metric: "Energy shock + no AC core",
                  note: "Retreated to built-in kitchens/laundry; lacks upstream compressor clusters",
                },
                {
                  step: "2015–2026",
                  title: "China Core Dominates",
                  badge: "Midea / Haier",
                  metric: "Scale + Vertical Integration",
                  note: "Domestic scale forged T+3 speed; vertical compressor/motor core powers global M&A",
                },
              ],
            },
            {
              title: "Track 2: Can Vietnam / Mexico / India Take Over?",
              subtitle: "Assembly migrates; core components stay",
              tone: "risk",
              steps: [
                {
                  step: "Vietnam",
                  title: "ASEAN Export Hub",
                  badge: "Assembly Ready",
                  metric: "Imports China compressors",
                  note: "Rising wages, northern power shortages, small domestic demand buffer",
                },
                {
                  step: "Mexico",
                  title: "USMCA Nearshore",
                  badge: "Tariff Gateway",
                  metric: "Thin precision base",
                  note: "Relies on China SKD/CKD kits; exposed to tighter US rules of origin",
                },
                {
                  step: "India",
                  title: "1.4B Low-AC Market",
                  badge: "Huge Demand",
                  metric: "Fragmented upstream",
                  note: "Power/logistics gaps, tough tax compliance on Chinese firms, lower yields",
                },
                {
                  step: "Endgame",
                  title: "China + N by Leaders",
                  badge: "Core stays in China",
                  metric: "Midea’s 45 overseas plants",
                  note: "Overseas factories hedge tariffs and win local orders—not domestic replacement",
                },
              ],
            },
          ],
          callout: {
            title: "Why the compressor/motor core won’t relocate",
            body: "Rotary compressors and precision motors require heavy CapEx, tight machining tolerances, and decade-long yield curves. China (GMCC, Landa, Highly) controls the vast majority of global capacity.",
            tone: "info",
          },
        },
      },
    },
    {
      id: "global-shark",
      released: true,
      layout: "compare",
      source: "美的 2026 半年报；SharkNinja（NYSE: SN）2025 年报及 2026 Q3 财报",
      zh: {
        title: "全球化体检：美的重资产协同 vs 王旭宁 SharkNinja 轻资产爆品",
        stance: "美的正吸收 SharkNinja 式痛点爆品打法，同时手握小家电难以企及的重资产极核与千亿体量",
        summary:
          "同为中国供应链出海巅峰：九阳创始人王旭宁操盘的 SharkNinja（2025 营收 $64 亿，2026 Q3 同比 +21%+）跑通了“极度放权 + 社媒爆款”；美的则历经东芝/KUKA 磨合走向 Local for Local，靠重资产供应链与线下安装网构筑深水壁垒。",
        compare: {
          left: {
            name: "美的集团（重资产白电 + ToB 范式）",
            lines: [
              "操盘哲学：Global for Global + Local for Local——历经东芝/KUKA 强管控教训后转向本土放权，TEKA 2026 H1 收入即增 20%+。",
              "产品方法：破解制度与物理硬痛点（PortaSplit 绕开欧洲禁打孔墙、楼宇热泵与液冷），长周期技术壁垒深。",
              "渠道打法：亚马逊/TikTok 敏捷测爆品 → 顺势切入 Home Depot/MediaMarkt 等超 25,000 家海外线下大渠道与暖通安装网。",
              "全球底座：海外 11 国 29 个研发中心 + 45 座海外基地，具备千亿级体量与全品类抗周期能力。",
            ],
          },
          right: {
            name: "王旭宁 / SharkNinja（轻资产小家电范式）",
            lines: [
              "操盘哲学：战略控股 + 极度放权——完全保留美国 CEO Mark Barrocas 本土团队决策权，中方只做大湾区/亚洲柔性供应链与资本赋能。",
              "产品方法：高频微创新解决日常小麻烦，锚定 $200 内主流带（不和戴森硬卷超高端），从吸尘器横向复制到炸锅/冰淇淋机/烤炉。",
              "渠道打法：社媒爆款制造机（TikTok/Instagram 红人种草 + 亚马逊霸榜 + Costco/Walmart 全覆盖），营销费用率高但周转极快。",
              "镜鉴启示：验证了“中国柔性供应链 + 欧美顶尖本土消费者洞察”的黄金公式，但小家电壁垒偏浅，需靠极高频新品续命。",
            ],
          },
        },
        deepDives: [
          {
            "tag": "出海模式对决",
            "prompt": "美的重资产出海和 SharkNinja 轻资产爆品出海，两种打法各自赢在哪里？",
            "summary": "核心结论：美的走“全球研发+本地制造+本土品牌”的重资产纵深路线（11 国 29 研发中心、45 基地、25,000+ 线下网点），靠 TEKA 并购与欧洲免打孔空调 PortaSplit 啃下硬骨头；SharkNinja 则是轻资产极致爆品机器，靠美国本土团队高自主权做到 $64 亿营收且 Q3 仍增 21%+。",
            "points": [
              {
                "label": "美的优势：供应链纵深与大家电安装服务壁垒",
                "value": "TEKA 上半年 +20%+ / 25,000+ 线下门店",
                "text": "空调和厨电需要重研发、本地产能和线下售后网络，美的靠收购整合（如东芝、TEKA）加针对欧洲老房痛点设计的 PortaSplit 空调，建立起竞争对手很难抄作业的实体壁垒。"
              },
              {
                "label": "SharkNinja 启示：小家电靠爆品速度与本土洞察",
                "value": "年营收 $64 亿 / Q3 增速 +21%+",
                "text": "它把制造外包给中国供应链、把研发营销完全交给欧美本土团队，证明了“小家电拼迭代速度、大家电拼制造与渠道纵深”。"
              }
            ]
          }
        ],
      },
      en: {
        title: "Global Playbook: Midea Heavyweight vs Wang Xuning’s SharkNinja",
        stance: "Midea is absorbing SharkNinja’s pain-point hit-making while defending a heavy-asset moat small appliances cannot match",
        summary:
          "Two masterclasses in Chinese supply-chain globalization: SharkNinja ($6.4B 2025 revenue, +21%+ in Q3 2026) wins with radical US delegation and viral speed; Midea pairs Local-for-Local M&A with 68 factories and heavy installation networks.",
        compare: {
          left: {
            name: "Midea Group (Heavy-Asset White Goods + B2B)",
            lines: [
              "Culture: Global-for-Global + Local-for-Local—after early Toshiba/KUKA friction, Midea empowered local teams; TEKA grew +20%+ in H1 2026.",
              "Product edge: Solves hard physical/regulatory walls (PortaSplit vs EU drilling bans; heat pumps & DC liquid cooling) with deep R&D moats.",
              "Channels: Tests hits on Amazon/TikTok, then scales into 25,000+ global brick-and-mortar retailers (Home Depot, MediaMarkt) and HVAC installers.",
              "Footprint: 29 overseas R&D centers across 11 countries and 45 overseas plants supporting ¥450B+ scale.",
            ],
          },
          right: {
            name: "Wang Xuning / SharkNinja (Asset-Light Small Appliances)",
            lines: [
              "Culture: Strategic ownership + radical delegation—US CEO Mark Barrocas runs product & brand autonomously; China supplies flexible manufacturing.",
              "Product edge: High-frequency micro-innovation under $200, expanding fast from vacuums into air fryers, ice-cream makers, and outdoor grills.",
              "Channels: Viral social engine (TikTok/Instagram + Amazon dominance + Costco/Walmart/Target); higher marketing spend offset by rapid turns.",
              "Takeaway: Proves 'China flexible supply chain + top local Western consumer team' is gold—but shallow moats demand nonstop launches.",
            ],
          },
        },
      },
    },
    {
      id: "europe-portasplit",
      released: true,
      layout: "sheet",
      source: "美的 2026 半年报/三季报、WMO、IEA、GII Research、海关出口数据",
      zh: {
        title: "欧洲高温 × PortaSplit：单品 0.19% 弹性背后的渠道大棋",
        stance: "PortaSplit 不是营收爆发引擎，而是零营销费撬开欧洲 2.5 万线下货架与热泵采暖的超级引流锤",
        summary:
          "2026 年初夏欧洲热浪（德 41.7°C / 法 43.8°C）引爆 PortaSplit，二级市场炒至 €1,500–5,000；算清三级账本后，真正的大票是海外 OBM 与 TEKA/Arbonia 欧洲热泵冷暖一体矩阵。",
        sheet: {
          caption: "PortaSplit 单品 vs 西欧空调大盘 vs 欧洲本地化热泵矩阵三级财务弹性",
          kpis: [
            { label: "欧洲空调渗透率", value: "~20%", note: "美/日 ~90% · 长期补课", tone: "good" },
            { label: "2026 H1 西欧空调", value: "+70%+", note: "中国品牌份额 27%→41%", tone: "good" },
            { label: "PortaSplit 出货", value: ">20 万台", note: "H1 同比翻倍 · 断货溢价", tone: "neutral" },
            { label: "Q3 海外 OBM 增速", value: "+20%+", note: "热浪退潮后依然高增", tone: "good" },
          ],
          headers: ["关键假设（2026E 基准）", "对应营收体量", "占总营收比", "真实战略含义"],
          rows: [
            {
              label: "PortaSplit 单品",
              sublabel: "免打孔窗台外挂分体机",
              badge: "超级引流锤",
              tone: "info",
              cells: [
                "全年 25 万台 × B2B 出厂均价 ~€450（¥3,500）",
                "~¥8.8 亿",
                "~0.19%",
                "10 分钟 DIY 破解欧洲禁打孔与高安装费壁垒，零广告费撬动主流线下货架",
              ],
            },
            {
              label: "西欧 ToC 空调大盘",
              sublabel: "德 / 法 / 西 / 英",
              badge: "毛利提质引擎",
              tone: "good",
              cells: [
                "H1 同比 +70%+，全年估算 €8–10 亿",
                "~¥65–80 亿",
                "~1.5–1.7%",
                "直接推升海外智能家居 OBM 占比破 50%，稳固海外 26.28% 高毛利",
              ],
            },
            {
              label: "欧洲本地化矩阵",
              sublabel: "TEKA + Arbonia 热泵",
              badge: "真正的大票",
              tone: "good",
              cells: [
                "H1 TEKA +20%+；Arbonia 切入欧盟脱碳采暖",
                "中长期 €20–30 亿+",
                "长期 3–5%+",
                "制冷与热泵冷暖一体融合，自带欧洲安装商网络，对标大金欧洲（€52.5 亿）",
              ],
            },
          ],
          callout: {
            title: "2026 Q3 实地验真：不是靠天吃饭的一次性脉冲",
            body: "热浪退潮后的 Q3，美的合并营收因国内承压下降 4.12%，但海外 OBM 单季仍维持 +20%+ 高增速；欧洲空调市场预计由 2025 年 $265 亿增至 2034 年 $464 亿（CAGR ~6.4%）。",
            tone: "tip",
          },
        },
      },
      en: {
        title: "EU Heatwave × PortaSplit: The Channel Play Behind 0.19%",
        stance: "PortaSplit is not a standalone revenue rocket—it is a zero-ad wedge into European retail shelves and heat pumps",
        summary:
          "Europe’s brutal June 2026 heatwave (41.7°C Germany / 43.8°C France) drove PortaSplit resale prices to €1,500–5,000. Running the three-tier math shows the real prize lies in overseas OBM and TEKA/Arbonia heat pumps.",
        sheet: {
          caption: "Three-tier European financial elasticity: PortaSplit vs Western Europe AC vs Local Heat-Pump Matrix",
          kpis: [
            { label: "EU AC Penetration", value: "~20%", note: "vs ~90% US/Japan", tone: "good" },
            { label: "H1 West EU AC", value: "+70%+", note: "China share 27%→41%", tone: "good" },
            { label: "PortaSplit Volume", value: ">200k units", note: "Doubled YoY in H1", tone: "neutral" },
            { label: "Q3 Overseas OBM", value: "+20%+", note: "Held up post-heatwave", tone: "good" },
          ],
          headers: ["Key Assumption (2026E)", "Revenue Scale", "% of Group", "Strategic Meaning"],
          rows: [
            {
              label: "PortaSplit Single SKU",
              sublabel: "No-drill window split AC",
              badge: "Channel Wedge",
              tone: "info",
              cells: [
                "250k units × ~€450 B2B ex-factory (~¥3,500)",
                "~¥0.88B",
                "~0.19%",
                "10-min DIY bypasses EU facade bans & >€1k install fees, unlocking retail shelves",
              ],
            },
            {
              label: "Western EU ToC AC",
              sublabel: "DE / FR / ES / UK",
              badge: "Margin Lift",
              tone: "good",
              cells: [
                "H1 +70%+ YoY; full-year est. €0.8–1.0B",
                "~¥6.5–8.0B",
                "~1.5–1.7%",
                "Pushes overseas Smart Home OBM past 50%, lifting overseas GM to 26.28%",
              ],
            },
            {
              label: "EU Local Matrix",
              sublabel: "TEKA + Arbonia HVAC",
              badge: "The Real Prize",
              tone: "good",
              cells: [
                "TEKA +20%+ in H1; Arbonia adds EU heat pumps",
                "Mid-term €2–3B+",
                "Long-term 3–5%+",
                "Merges cooling + decarbonized heating with local installers; benchmarks Daikin EU (€5.25B)",
              ],
            },
          ],
          callout: {
            title: "Q3 2026 Field Verification: Not a One-Summer Fluke",
            body: "Even after summer ended and group Q3 revenue dipped 4.12% on domestic weakness, overseas OBM grew +20%+ YoY. Europe’s AC market is forecast to grow from $26.5B (2025) to $46.4B (2034, ~6.4% CAGR).",
            tone: "tip",
          },
        },
      },
    },
    {
      id: "accounting-trap",
      released: true,
      layout: "flow",
      source: "美的集团 2026 年三季报（利润表、资产负债表与现金流量表）",
      zh: {
        title: "财务排雷：扣非暴跌 22.5% 真相与商誉/现金流体检",
        stance: "扣非暴跌是假雷，真正要盯防的是 ¥311.47 亿商誉减值加速与合同负债回落",
        summary:
          "买方三项必排雷逐一穿透：外汇套保错配可放心还原，9M 自由现金流仍高达 ¥351.34 亿，但商誉减值同比激增 +235.24% 与渠道蓄水池变薄必须列入季度盯盘。",
        flow: {
          caption: "美的 2026 三季报三项财务排雷因果链",
          kickers: ["触发与表象", "账本穿透真相", "买方诊断结论"],
          stages: [
            {
              title: "排雷一：¥126.05 亿外汇套保会计错配",
              badge: "假性暴跌",
              tone: "fast",
              bottleneck: "2026 9M 归母净利 ¥413.93 亿（+9.27%），扣非却暴跌至 ¥287.88 亿（-22.49%），差额 ¥126.05 亿。",
              catalyst: "人民币走强产生的外币汇兑损失入经常性（压扣非），对冲汇兑的外汇衍生品套保收益入非经常性（踢出扣非）。",
              result: "合并口径对齐 413.93 − 287.88 = 126.05；还原套保对冲后，主业盈利呈稳健正增长。",
              metric: "差额 ¥126.05 亿（合并对齐）",
            },
            {
              title: "排雷二：¥311.47 亿商誉与减值警报",
              badge: "真实风险点",
              tone: "warn",
              bottleneck: "跨国并购 KUKA、东芝、科陆、Arbonia、TEKA 沉淀高额商誉，2026 Q3 末仍有 ¥311.47 亿。",
              catalyst: "2026 9M 资产减值损失达 -¥18.82 亿（上年同期 -¥5.61 亿，同比激增 +235.24%），主系部分资产组商誉减值。",
              result: "欧洲工业或个别并购标的承压时易成不定时利润地雷，SOTP 估值必须对商誉做折价审视。",
              metric: "减值同比 +235.24%",
            },
            {
              title: "排雷三：FCF 底座 vs 合同负债回落",
              badge: "轻资本高造血",
              tone: "mid",
              bottleneck: "9M 经营现金流 ¥401.87 亿（-29.58%，系前置备货支付增加），合同负债较年初回落 12.2% 至 ¥412.76 亿。",
              catalyst: "但同期资本开支仅 ¥50.53 亿（低于去年 ¥66.55 亿），9M 自由现金流高达 401.87 − 50.53 = ¥351.34 亿。",
              result: "FCF 轻松覆盖全年分红与回购，但需紧盯 Q4 与 2027 Q1 渠道补库节奏。",
              metric: "9M FCF ¥351.34 亿",
            },
          ],
        },
        deepDives: [
          {
            "tag": "扣非增速错觉",
            "prompt": "美的前三季度归母净利稳增 9.27%，为什么扣非净利突然大跌 22.49%？主业出问题了吗？",
            "summary": "核心结论：主业完全没崩——归母净利 ¥413.93 亿与扣非净利 ¥287.88 亿之间高达 ¥126.05 亿的差额，纯粹是“外汇套期保值”在会计准则下的科目错配，把两头合起来看，主业和现金流都很稳健。",
            "points": [
              {
                "label": "科目错配真相：汇兑损失算扣非，套保收益算非经常",
                "value": "差额 ¥126.05 亿 / 9M 自由现金流 ¥351.34 亿",
                "text": "海外营收占比高，美的用远期外汇合约锁定汇率风险；当汇率波动时，现货汇兑损失被记在扣非里，而对冲赚回来的金融工具收益被记在非经常性损益里，人为制造了扣非暴跌假象。"
              },
              {
                "label": "真正该盯的两项隐忧：商誉与合同负债",
                "value": "商誉 ¥311.47 亿（减值 +235.24%）",
                "text": "别被套保错配吓到，但要持续跟踪多次海外并购累积的 ¥311.47 亿商誉减值风险，以及国内渠道预收款（合同负债）变薄的趋势。"
              }
            ]
          }
        ],
      },
      en: {
        title: "Forensic Checks: The -22.5% FX Mirage, Goodwill & FCF",
        stance: "The recurring-profit drop is a mirage; the real watch items are ¥31.15B goodwill impairments and thinner contract liabilities",
        summary:
          "Running the three mandatory forensic checks: FX-hedge mismatch is harmless noise and 9M FCF hit ¥35.13B, but +235.24% impairment growth and lower channel prepayments merit close tracking.",
        flow: {
          caption: "Three forensic audit chains on Midea’s 9M 2026 filings",
          kickers: ["Headline Trigger", "Ledger Reality", "Buy-Side Verdict"],
          stages: [
            {
              title: "Check 1: ¥12.61B FX-Hedge Accounting Mismatch",
              badge: "False Alarm",
              tone: "fast",
              bottleneck: "9M net profit rose +9.27% (¥41.39B) while recurring profit fell -22.49% (¥28.79B), a ¥12.61B gap.",
              catalyst: "RMB strength booked FX translation losses in recurring profit while offsetting FX-derivative gains sat in non-recurring items.",
              result: "Exact reconciliation (41.393 - 28.788 = 12.605); hedged core operating profit grew solidly.",
              metric: "¥12.61B gap (0.00 diff)",
            },
            {
              title: "Check 2: ¥31.15B Goodwill & Impairment Spike",
              badge: "Real Watch Item",
              tone: "warn",
              bottleneck: "Cross-border M&A (KUKA, Toshiba, Clou, Arbonia, TEKA) left ¥31.15B of goodwill on the Q3 balance sheet.",
              catalyst: "9M asset impairments jumped +235.24% YoY to -¥1.88B (vs -¥0.56B), driven primarily by goodwill write-downs.",
              result: "Goodwill remains a recurring profit drag if European industrial demand softens; apply a valuation haircut.",
              metric: "Impairments +235.24%",
            },
            {
              title: "Check 3: ¥35.13B FCF vs Thinner Channel Buffer",
              badge: "High Cash Conversion",
              tone: "mid",
              bottleneck: "9M OCF dipped -29.58% to ¥40.19B (front-loaded inventory buying); contract liabilities fell 12.2% YTD to ¥41.28B.",
              catalyst: "Yet 9M CapEx was just ¥5.05B (down from ¥6.66B), yielding ¥35.13B in 9M free cash flow.",
              result: "FCF comfortably covers dividends and buybacks, though Q4/Q1 dealer restocking needs monitoring.",
              metric: "9M FCF ¥35.13B",
            },
          ],
        },
      },
    },
    {
      id: "commodities",
      released: true,
      layout: "thesis",
      source: "美的 2026 半年报、行业 BOM 结构测算",
      zh: {
        title: "铜铝五金涨价压测：美的如何把通胀变成护城河",
        stance: "铜价每涨 10% 静态压制空调毛利 1.2–1.5 个百分点，但龙头借三重护盾反而在通胀期加速收割份额",
        summary:
          "AI 数据中心基建与上游供给约束推高铜铝中枢，叠加三代制冷剂配额趋紧，大宗五金占白电制造成本 60%–70%。中小品牌被迫亏损出清，美的用三道护盾稳住 25.26% 综合毛利率。",
        points: [
          {
            judge: "量化冲击：铜占空调 BOM 20%–25%，涨 10% 影响集团毛利 0.5–0.8 个百分点",
            contrast: {
              left: "1.2–1.5 个百分点",
              leftLabel: "铜涨 10% 对空调单品毛利静态冲击",
              right: "-0.36 个百分点",
              rightLabel: "2026 H1 美的合并毛利实际微降",
            },
            anchor: "终端提价滞后原材料涨价 1–2 季度，这是 2026 H1 集团毛利率微降至 25.26% 的主要外部推手。",
            so: "实际冲击远小于静态测算，证明套保与结构升级吸收了大部分成本通胀。",
          },
          {
            judge: "护盾一与二：期货套保 + “国内全铜 / 海外全铝”双轨降本",
            anchor: "买入铜铝期货平滑单季波动；工艺上推进铜管小管径薄壁化（9.52mm→5mm），并坚持国内守全铜口碑、北美/东南亚等成熟海外市场规模化应用微通道全铝换热器。",
            so: "既守住国内品牌心智，又在海外大幅降低单台用铜克重，中小对手缺乏套保能力只能出局。",
          },
          {
            judge: "护盾三与逆风压测：海外 OBM 提价对冲，紧盯国内与欧美双风险",
            anchor: "高毛利海外 OBM（26.28%）与楼宇科技（29.61%）消化成本；若 2027 国内收入再降 5%（~¥130 亿），需海外维持 +7% 以上增速守住合并营收，同时应对 2027 欧洲竞品仿制与欧盟 F-Gas R290 冷媒法规壁垒。",
            so: "只要整体毛利率守住 23.5% 红线之上，大宗通胀反而是行业洗牌的催化剂。",
          },
        ],
      },
      en: {
        title: "Copper & Commodity Stress Test: Turning Inflation into a Moat",
        stance: "A 10% copper spike hits AC gross margin by 1.2–1.5pct statically, yet Midea’s three shields turn inflation into share gains",
        summary:
          "AI data-center copper demand and tighter R32/R410A quotas pushed commodities (60%–70% of white-goods manufacturing cost) higher. Smaller brands bleed out while Midea holds a 25.26% blended margin.",
        points: [
          {
            judge: "Quantified hit: copper is 20%–25% of AC BOM, yet blended margin barely budged",
            contrast: {
              left: "1.2–1.5pct",
              leftLabel: "Static AC GM hit per +10% copper",
              right: "-0.36pct",
              rightLabel: "Actual 2026 H1 group GM dip",
            },
            anchor: "Retail price pass-through lags raw materials by 1–2 quarters, explaining the mild H1 dip to 25.26% (0.5–0.8pct static group sensitivity).",
            so: "Actual margin erosion was a fraction of static math, validating Midea’s hedging and mix shields.",
          },
          {
            judge: "Shields 1 & 2: futures hedging + dual-track copper/aluminum engineering",
            anchor: "Commodity futures smooth quarterly swings; thinner 5mm copper tubes cut weight, while Midea keeps all-copper coils in China for quality and deploys micro-channel aluminum in North America/SEA.",
            so: "Protects domestic brand equity while cutting copper exposure abroad as unhedged rivals exit.",
          },
          {
            judge: "Shield 3 & headwind math: overseas mix offsets domestic & EU risks",
            anchor: "Higher-margin overseas OBM (26.28%) and Building Tech (29.61%) absorb inflation. A 5% domestic drop (~¥13B) in 2027 requires >7% overseas growth to stay flat, alongside EU F-Gas R290 and copycat tests.",
            so: "As long as blended GM holds above the 23.5% Kill Switch, commodity inflation accelerates consolidation.",
          },
        ],
      },
    },
    {
      id: "governance-chips",
      released: true,
      layout: "sheet",
      source: "美的集团 2026 三季报前十大股东、2026-12-01 回购注销公告",
      zh: {
        title: "治理、¥121 亿暴力缩股与筹码哑铃结构",
        stance: "彻底的职业经理人治理 + 100% 注销式回购缩股 + “外资 + 险资 + 实控人”长线哑铃筹码",
        summary:
          "2026 年 12 月 1 日完成 ¥121.06 亿回购并全额注销 1.48 亿股，彻底打消 H 股上市后的稀释担忧；总股本降至 74.82 亿股，叠加 ¥1,298.67 亿现金类储备构成厚实安全垫。",
        sheet: {
          caption: "2026 Q3 末核心筹码结构（12 月 1 日注销 1.48 亿股后存量股东持股比例被动提升约 2%）",
          kpis: [
            { label: "注销后总股本", value: "74.82 亿股", note: "单年净缩股 -1.94%", tone: "good" },
            { label: "综合现金回报率", value: "~6.4%", note: "股息 4.65% + 注销 1.75%", tone: "good" },
            { label: "现金类储备", value: "¥1,298.7 亿", note: "货币资金 + 交易性金融资产", tone: "good" },
            { label: "方洪波直接持股", value: "1.17 亿股", note: "市值超百亿 · 深度绑定", tone: "neutral" },
          ],
          headers: ["股东性质", "Q3 末持股比例", "筹码属性与治理意义"],
          rows: [
            {
              label: "美的控股有限公司",
              sublabel: "实控人何享健",
              badge: "绝对压舱石",
              tone: "good",
              cells: ["实控人", "28.43%", "退居战略监管层不干预日常经营，长期锁仓"],
            },
            {
              label: "香港中央结算（深股通）",
              sublabel: "北向资金",
              badge: "外资核心配置",
              tone: "info",
              cells: ["北向资金", "12.53%", "全球外资配置中国核心制造资产的首选标的之一"],
            },
            {
              label: "HKSCC NOMINEES",
              sublabel: "H 股名义持有人",
              badge: "全球长线盘",
              tone: "info",
              cells: ["H 股机构", "8.53%", "2024 年 H 股上市引入的主权基金与长线公募"],
            },
            {
              label: "中国人寿 + 平安 + 太平",
              sublabel: "三大险资红利盘",
              badge: "红利压舱",
              tone: "good",
              cells: ["险资合计", "4.85%", "中国人寿 2.70% + 平安 1.48% + 太平 0.67%，锚定 4.6%+ 股息"],
            },
            {
              label: "证金 + 中央汇金",
              sublabel: "国家队",
              badge: "底部支撑",
              tone: "neutral",
              cells: ["国家队", "3.02%", "市场剧烈波动期的长期稳定器"],
            },
            {
              label: "方洪波",
              sublabel: "董事长兼总裁",
              badge: "职业经理人标杆",
              tone: "good",
              cells: ["核心管理层", "1.53%", "2012 年接棒 14 年四次跃迁，个人持股超百亿深度绑定"],
            },
          ],
          callout: {
            title: "去重铁律与未分拆资产",
            body: "账面货币资金 ¥1,103.98 亿 + 交易性金融资产 ¥194.69 亿（同期长期借款 ¥186.98 亿）；安得智联等已并表生态具备资本化潜力，但 SOTP 中严禁与主业重复计价。",
            tone: "info",
          },
        },
      },
      en: {
        title: "Governance, ¥12.1B Share Cancellation & Shareholder Base",
        stance: "Best-in-class professional governance + 100% cancelled buybacks + long-only foreign & insurer barbell",
        summary:
          "Completing ¥12.11B in buybacks and cancelling all 148M shares on Dec 1, 2026 erased post-H-share dilution fears, cutting share count to 7.482B atop ¥129.87B in cash and trading financial assets.",
        sheet: {
          caption: "Q3 2026 Top Shareholder Structure (existing stakes rise ~2% post-Dec 1 cancellation)",
          kpis: [
            { label: "Post-Cancel Shares", value: "7.482B", note: "-1.94% net shrink YoY", tone: "good" },
            { label: "Total Cash Yield", value: "~6.4%", note: "4.65% div + 1.75% buyback", tone: "good" },
            { label: "Cash & Fin. Assets", value: "¥129.9B", note: "¥110.4B cash + ¥19.5B", tone: "good" },
            { label: "CEO Fang Stake", value: "117M shares", note: ">¥10B aligned equity", tone: "neutral" },
          ],
          headers: ["Holder Type", "Q3 Stake", "Ownership Signal"],
          rows: [
            {
              label: "Midea Holding",
              sublabel: "Founder He Xiangjian",
              badge: "Core Anchor",
              tone: "good",
              cells: ["Founder", "28.43%", "Stepped back from daily ops; long-term locked anchor"],
            },
            {
              label: "HKSCC (Stock Connect)",
              sublabel: "Northbound Foreign",
              badge: "Global Core",
              tone: "info",
              cells: ["Northbound", "12.53%", "Flagship China industrial holding for global funds"],
            },
            {
              label: "HKSCC Nominees",
              sublabel: "H-Share Registry",
              badge: "Long-Only Global",
              tone: "info",
              cells: ["H-Share Inst.", "8.53%", "Sovereign and long-only funds from the 2024 H-share IPO"],
            },
            {
              label: "China Life / Ping An / Taiping",
              sublabel: "Domestic Insurers",
              badge: "Dividend Floor",
              tone: "good",
              cells: ["Insurers", "4.85%", "2.70% + 1.48% + 0.67% anchoring the 4.6%+ dividend yield"],
            },
            {
              label: "CSF + Central Huijin",
              sublabel: "State Funds",
              badge: "Stabilizer",
              tone: "neutral",
              cells: ["National Team", "3.02%", "Structural stabilizer during market drawdowns"],
            },
            {
              label: "Fang Hongbo",
              sublabel: "Chairman & CEO",
              badge: "Aligned Pro",
              tone: "good",
              cells: ["Management", "1.53%", "14 years leading four transformations; >¥10B personal stake"],
            },
          ],
          callout: {
            title: "Deduplication Rule on Cash & Subsidiaries",
            body: "Cash (¥110.40B) + trading financial assets (¥19.47B) vs ¥18.70B long-term debt provide a deep net-cash cushion. Consolidated units like Annto Logistics offer IPO optionality but are never double-counted in SOTP.",
            tone: "info",
          },
        },
      },
    },
    {
      id: "sotp-scenarios",
      released: true,
      layout: "scenarios",
      source: "美的集团 2027E 去重 SOTP 模型、三情景敏感性推演（总股本 74.82 亿股，基准价 ¥92.50）",
      zh: {
        title: "去重 SOTP 估值、三情景标尺与季度 6 大 KPI",
        stance: "去重 SOTP 合理市值 ¥7,421 亿（目标价 ¥99.2），基准年化含息回报 ~11.5%–13.6%，向上看 ¥120.2",
        summary:
          "按 2027E 归母净利 ¥510 亿做去重 SOTP：智能家居 ¥5,265 亿（13.5x）+ 楼宇科技 ¥1,240 亿（20x）+ KUKA ¥616 亿（22x）+ 工业技术及其他 ¥300 亿（10x，含商誉折减）= ¥7,421 亿。",
        scenarios: {
          caption: "12 个月维度 A 股目标价区间标尺（锚定现价 ¥92.50，74.82 亿股）",
          cards: [
            {
              tag: "乐观情景 Bull",
              title: "欧洲热浪+热泵双复苏，ToB 重估",
              headline: "¥120.2 / 股",
              tone: "bull",
              range: {
                min: 112,
                max: 126,
                scaleMax: 140,
                baseline: 92.5,
                baselineLabel: "现价 ¥92.50",
                unit: "¥",
              },
              metrics: [
                { label: "2027E 归母净利", value: "¥545 亿" },
                { label: "目标 Forward P/E", value: "16.5x" },
                { label: "目标总市值", value: "¥8,993 亿" },
                { label: "股价空间（不含息）", value: "+29.9%" },
              ],
              premise: "海外 OBM 占比破 55%、国内企稳、楼宇科技与 KUKA 享受大金/机器人估值溢价。",
              verdict: "戴维斯双击，叠加 4.6%+ 股息总回报超 34%。",
            },
            {
              tag: "基准情景 Base",
              title: "去重 SOTP 中枢，稳健复利压舱",
              headline: "¥98.8–99.2 / 股",
              tone: "base",
              range: {
                min: 94,
                max: 104,
                scaleMax: 140,
                baseline: 92.5,
                baselineLabel: "现价 ¥92.50",
                unit: "¥",
              },
              metrics: [
                { label: "2027E 归母净利", value: "¥510 亿" },
                { label: "目标 Forward P/E", value: "14.5x" },
                { label: "去重 SOTP 市值", value: "¥7,421 亿" },
                { label: "含息综合回报", value: "~11.5%–13.6%" },
              ],
              premise: "营收稳增 +4–6%、海外 OBM 对冲国内偏弱、维持 6%+ 分红与注销缩股回报。",
              verdict: "典型稳健现金牛定价：赚盈利增长 + 6.4% 现金回报的确定性复利。",
            },
            {
              tag: "悲观情景 Bear",
              title: "价格战 + 欧盟关税 + 商誉大额减值",
              headline: "¥69.2 / 股",
              tone: "bear",
              range: {
                min: 62,
                max: 76,
                scaleMax: 140,
                baseline: 92.5,
                baselineLabel: "现价 ¥92.50",
                unit: "¥",
              },
              metrics: [
                { label: "2027E 归母净利", value: "¥450 亿" },
                { label: "目标 Forward P/E", value: "11.5x" },
                { label: "目标总市值", value: "¥5,175 亿" },
                { label: "潜在回撤空间", value: "-25.2%" },
              ],
              premise: "国内价格战恶化、欧盟加征反倾销税、铜价飙升叠加商誉单年大额减值。",
              verdict: "估值向海尔/格力中枢回归，但 6%+ 股息率仍构成深跌买点支撑。",
            },
          ],
          gauges: {
            title: "买方每季必看 6 项核心 KPI 仪表盘",
            items: [
              { index: "01", label: "海外 OBM 占比", signal: "2026 H1 已破 50%，盯紧能否迈向 55%+" },
              { index: "02", label: "还原套保经营净利", signal: "剔除汇兑/套保错配噪音，看真实主业增速" },
              { index: "03", label: "楼宇科技增速与毛利", signal: "9M +10% / H1 毛利 29.61%，决定估值天花板" },
              { index: "04", label: "合同负债与 OCF/净利", signal: "观察蓄水池是否从 ¥412.76 亿止跌回升" },
              { index: "05", label: "商誉余额与减值", signal: "紧盯 ¥311.47 亿商誉的年度减值节奏" },
              { index: "06", label: "注销式回购与缩股", signal: "盯紧 74.82 亿股能否在 2027 继续净缩减" },
            ],
          },
        },
      },
      en: {
        title: "Deduplicated SOTP, Scenario Ruler & 6 Quarterly KPIs",
        stance: "Deduplicated SOTP fair value ¥742.1B (¥99.2/sh); Base total return ~11.5%–13.6%, Bull upside to ¥120.2",
        summary:
          "2027E deduplicated SOTP on ¥51.0B net profit: Smart Home ¥526.5B (13.5x) + Building Tech ¥124.0B (20x) + KUKA ¥61.6B (22x) + Industrial Tech & Other ¥30.0B (10x, goodwill haircut) = ¥742.1B.",
        scenarios: {
          caption: "12-month A-share target price ruler (anchored to ¥92.50 on 7.482B shares)",
          cards: [
            {
              tag: "Bull Case",
              title: "EU heatwave + heat-pump surge & B2B re-rating",
              headline: "¥120.2 / sh",
              tone: "bull",
              range: {
                min: 112,
                max: 126,
                scaleMax: 140,
                baseline: 92.5,
                baselineLabel: "Spot ¥92.50",
                unit: "¥",
              },
              metrics: [
                { label: "2027E Net Profit", value: "¥54.5B" },
                { label: "Target Fwd P/E", value: "16.5x" },
                { label: "Target Market Cap", value: "¥899.3B" },
                { label: "Price Upside (ex-div)", value: "+29.9%" },
              ],
              premise: "Overseas OBM tops 55%, China stabilizes, Building Tech & KUKA earn Daikin/robotics multiples.",
              verdict: "Earnings + multiple expansion; >34% total return including 4.6%+ dividend.",
            },
            {
              tag: "Base Case",
              title: "Deduplicated SOTP core, steady compounding",
              headline: "¥98.8–99.2 / sh",
              tone: "base",
              range: {
                min: 94,
                max: 104,
                scaleMax: 140,
                baseline: 92.5,
                baselineLabel: "Spot ¥92.50",
                unit: "¥",
              },
              metrics: [
                { label: "2027E Net Profit", value: "¥51.0B" },
                { label: "Target Fwd P/E", value: "14.5x" },
                { label: "SOTP Fair Value", value: "¥742.1B" },
                { label: "Total Return (w/ yield)", value: "~11.5%–13.6%" },
              ],
              premise: "4–6% revenue growth, overseas OBM offsets soft China, 6%+ dividend & cancellation yield holds.",
              verdict: "Textbook cash-cow compounding: steady EPS growth plus a 6.4% cash return floor.",
            },
            {
              tag: "Bear Case",
              title: "Price war + EU tariffs + heavy goodwill hit",
              headline: "¥69.2 / sh",
              tone: "bear",
              range: {
                min: 62,
                max: 76,
                scaleMax: 140,
                baseline: 92.5,
                baselineLabel: "Spot ¥92.50",
                unit: "¥",
              },
              metrics: [
                { label: "2027E Net Profit", value: "¥45.0B" },
                { label: "Target Fwd P/E", value: "11.5x" },
                { label: "Target Market Cap", value: "¥517.5B" },
                { label: "Downside Risk", value: "-25.2%" },
              ],
              premise: "Worsening domestic price war, EU anti-dumping tariffs, copper spike, and large goodwill write-down.",
              verdict: "Multiple compresses toward Haier/Gree, though >6% yield provides deep-value support.",
            },
          ],
          gauges: {
            title: "6 Mandatory Quarterly KPI Gauges",
            items: [
              { index: "01", label: "Overseas OBM Mix", signal: "Passed 50% in H1 2026; track path toward 55%+" },
              { index: "02", label: "Hedged Core Profit", signal: "Strip FX-hedge mismatch to read true operating growth" },
              { index: "03", label: "Building Tech Growth/GM", signal: "9M +10% / 29.61% GM drives multiple ceiling" },
              { index: "04", label: "Contract Liab. & OCF", signal: "Watch whether ¥41.28B channel buffer rebounds" },
              { index: "05", label: "Goodwill & Impairments", signal: "Track annual write-down pace on ¥31.15B goodwill" },
              { index: "06", label: "Buyback Cancellations", signal: "Confirm 7.482B share count keeps shrinking in 2027" },
            ],
          },
        },
      },
    },
    {
      id: "horizons-risks",
      released: true,
      layout: "horizons",
      source: "美的集团 2026–2030 战略催化剂与买方 Kill Switch 风险矩阵",
      zh: {
        title: "三年跃迁路线、五大证伪红线与组合定位",
        stance: "B 类复利压舱石：靠 2027 催化剂兑现与 5 条无条件证伪红线守住赔率",
        summary:
          "美的不是 5 年 10 倍的早期硬科技，而是用 6.4% 现金回报与全球化复利为你托住底仓的 B 类资产；若触发五大红线之一，必须无条件推翻原假设。",
        horizons: {
          caption: "从 2027 验真到 2030 估值重塑的三阶段演进与止损红线",
          tiers: [
            {
              horizon: "近景 · 2027 年",
              altitude: "催化剂验真期",
              title: "年报派息 70%+ 与欧洲夏季续单大考",
              vision: "用 2026 年报与 2027 欧洲备货季，证伪“国内失速”与“热浪一次性脉冲”两大空头叙事。",
              milestones: [
                "2027.03–04：2026 年报验证 Q4 营收企稳、派息率守住 70%+ 与商誉减值终值",
                "2027.04–06：PortaSplit 二代迭代与欧洲渠道续单验真",
                "2027 年中：新一轮回购注销计划与安得智联资本化进展",
              ],
              unlock: "红线 1/4：智能家居毛利连两季破 26% 且营收连降，或总现金回报跌破 4.5% 即证伪",
              tone: "near",
            },
            {
              horizon: "中景 · 2028–2029",
              altitude: "OBM 与热泵放量期",
              title: "海外 OBM 迈向 55%+，TEKA/Arbonia 全面起势",
              vision: "依托 45 座海外基地与本地安装商网络，把欧洲空调热潮转化为长期热泵冷暖一体大盘。",
              milestones: [
                "海外智能家居 OBM 占比由 50% 向 55%+ 迈进，海外毛利持续高于国内",
                "TEKA 厨电与 Arbonia 热泵欧洲营收向 €20–30 亿+ 进阶",
                "工业技术板块走出周期低谷，盈利能力恢复常态",
              ],
              unlock: "红线 2/3/5：单年商誉减值 >¥40 亿、欧盟反倾销致海外毛利破国内，或整体毛利破 23.5% 即证伪",
              tone: "mid",
            },
            {
              horizon: "远景 · 2030+",
              altitude: "估值中枢重塑期",
              title: "对标大金的全球暖通与工业自动化巨头",
              vision: "当楼宇科技（含数据中心液冷）与 KUKA 盈利占比持续抬升，估值中枢从 14x 向 16x–18x 靠拢。",
              milestones: [
                "楼宇科技沿大金路径成为欧洲/全球商用暖通与液冷核心玩家",
                "KUKA 重载机器人与具身智能打开工业自动化第二增长极",
                "持续注销缩股 + 高分红实现跨周期双位数年化复利",
              ],
              unlock: "组合角色：B 类稳健复利压舱石，为组合持有 A 类 10x 颠覆者提供现金流与心理安全垫",
              tone: "far",
            },
          ],
        },
      },
      en: {
        title: "3-Year Roadmap, 5 Kill Switches & Portfolio Role",
        stance: "A Class-B cash-cow anchor: riding 2027 catalysts while enforcing five hard Kill Switches",
        summary:
          "Midea is not an early-stage 10x moonshot—it is a Class-B compounding bedrock delivering a 6.4% cash yield and global resilience, guarded by five quantitative exit triggers.",
        horizons: {
          caption: "Three-stage evolution from 2027 verification to 2030 re-rating, with Kill Switch boundaries",
          tiers: [
            {
              horizon: "Near · 2027",
              altitude: "Catalyst Proof",
              title: "70%+ Payout Ratio & Europe Summer Re-Order Test",
              vision: "Use FY26 results and 2027 European pre-season orders to disprove domestic collapse and one-off heatwave fears.",
              milestones: [
                "Mar–Apr 2027: FY26 report checks Q4 stabilization, 70%+ payout, and final goodwill impairment",
                "Apr–Jun 2027: PortaSplit Gen-2 launch and European channel re-orders",
                "Mid-2027: Next buyback-cancellation cycle and Annto Logistics capitalization",
              ],
              unlock: "Kill Switch 1/4: Smart Home GM <26% for 2 straight quarters + negative rev, or cash yield <4.5%",
              tone: "near",
            },
            {
              horizon: "Mid · 2028–2029",
              altitude: "OBM & Heat-Pump Scale",
              title: "Overseas OBM Toward 55%+ & TEKA/Arbonia Expansion",
              vision: "Leverage 45 overseas plants and local installers to convert Europe’s AC boom into recurring heat-pump revenue.",
              milestones: [
                "Overseas Smart Home OBM rises from 50% toward 55%+ with superior margins",
                "TEKA kitchens and Arbonia heat pumps scale toward €2–3B+ in Europe",
                "Industrial Tech exits its cyclical trough and restores normal margins",
              ],
              unlock: "Kill Switch 2/3/5: Annual goodwill hit >¥4B, EU anti-dumping pushing overseas GM below China, or group GM <23.5%",
              tone: "mid",
            },
            {
              horizon: "Far · 2030+",
              altitude: "Multiple Re-Rating",
              title: "Global HVAC & Industrial Automation Powerhouse",
              vision: "As Building Tech (including DC liquid cooling) and KUKA grow profit share, multiples expand from 14x toward 16x–18x.",
              milestones: [
                "Building Tech scales along Daikin’s path in commercial HVAC and liquid cooling",
                "KUKA heavy robotics and embodied AI unlock industrial automation upside",
                "Ongoing share cancellations + dividends compound at double-digit annual returns",
              ],
              unlock: "Portfolio Role: Class-B compounding bedrock funding patience for Class-A 10x disruptors",
              tone: "far",
            },
          ],
        },
      },
    },
  ],
};
