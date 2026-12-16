import type { Book } from "../types";

export const luxshareBook: Book = {
  id: "luxshare",
  shelf: "company",
  updated: "2026-12-08",
  frame: {
    zh: {
      title: "读立讯精密（002475.SZ / 02475.HK）先抓这三问",
      points: [
        "7 月港股刚募资超 HK$240 亿（约 ¥208 亿），为何 9 月底短债却飙至 ¥1,018.67 亿、9M FCF 失血 -¥212.73 亿，2026 Q4 能否靠回款证明不是结构性造血恶化？",
        "合并营业利润 ¥159.65 亿里，有 ¥39.45 亿（占归母净利 30.2%）来自表外联营权益分润，且并表主业 OPM（3.22%）反被鸿海（3.73%）反超——立讯的利润成色几何？",
        "H 股破发 -28.4% 至 HK$45.28（相对 A 股折价 20.1%，2027E 仅 13.1x），2027.01.09 基石 HK$117.54 亿解禁砸出的会是陷阱还是“AI 铜缆 + 莱尼汽车”黄金坑？",
      ],
    },
    en: {
      title: "Read Luxshare Precision (002475.SZ / 02475.HK) through three questions",
      points: [
        "Two months after raising >HK$24B (~¥20.8B) in its July H-share IPO, why did short-term debt jump to ¥101.87B with -¥21.27B 9M FCF—can Q4 collections prove this is seasonal, not structural?",
        "Of ¥15.97B consolidated operating profit, ¥3.95B (30.2% of net profit) comes from off-balance-sheet associates while core OPM (3.22%) lags Hon Hai (3.73%)—how real is earnings quality?",
        "With H-shares down -28.4% from IPO to HK$45.28 (-20.1% vs A-shares, 13.1x 2027E P/E), will the Jan 9, 2027 HK$11.75B cornerstone unlock create a value trap or an entry into AI copper + Leoni auto?",
      ],
    },
  },
  zh: {
    title: "立讯精密：果链之王的 AI 互联与汽车跃迁",
    stance: "穿透 H 股破发、千亿短债与 30% 表外利润迷雾，在 20% A/H 折价中重估 AI 铜缆与德国莱尼双引擎",
    blurb:
      "基于 2026 H1/Q3 财报、H 股招股配售与 12 月 8 日跨市场汇率（USD/CNY 6.71、HKD/CNY 0.856、TWD/CNY 0.2036）：逐项拆解 ¥1,745.04 亿分部与 ¥159.65 亿利润瀑布，横评鸿海（-13% 母子倒挂）与安费诺，法医溯源 -¥212.73 亿 FCF 失血，给出去重 SOTP 三情景与 CIO 跨市场建仓手册。",
  },
  en: {
    title: "Luxshare Precision: From Apple Chain to AI Interconnect & Auto Tier-1",
    stance: "Cutting through the H-share IPO slump, ¥102B short debt, and 30% associate profit to price AI copper and Leoni via a 20% A/H discount",
    blurb:
      "Grounded in 2026 H1/Q3 filings, H-share IPO disclosures, and Dec 8, 2026 FX (USD/CNY 6.71, HKD/CNY 0.856, TWD/CNY 0.2036): zero-diff ¥174.50B segment Sankey, ¥15.97B operating-profit bridge, 6-peer comp exposing Hon Hai’s -13% negative stub, forensic -¥21.27B FCF audit, and deduplicated SOTP playbook.",
  },
  chapters: [
    {
      id: "verdict",
      released: true,
      layout: "thesis",
      source: "立讯精密 2026 半年报/三季报、2026 全年业绩预告、港交所上市公告（基准日 2026-12-08）",
      zh: {
        title: "一页定调：A 股 19.3x vs H 股 15.4x 的双向误判",
        stance: "B-/C+ 复合型全球精密制造龙头：A 股赔率偏紧，真正机会是用 20.1% A/H 折价左侧埋伏“AI 互联 + 汽车 Tier 1”重估",
        summary:
          "截至 2026-12-08（汇率 USD/CNY 6.71、HKD/CNY 0.856、TWD/CNY 0.2036），总股本 77.47 亿股（A 股 73.51 亿 + H 股 3.96 亿），A+H 混合市值 ¥3,719 亿（$554 亿）；2026E 归母净利中枢 ¥195.05 亿（+15%–20%，EPS ¥2.52）。",
        points: [
          {
            judge: "同股同权却折价 20.1%：A 股 19.3x 偏贵，H 股破发后 15.4x 现高赔率",
            contrast: {
              left: "¥48.50 (19.3x)",
              leftLabel: "A 股 002475.SZ（扣非 23.5x）",
              right: "HK$45.28 (15.4x)",
              rightLabel: "H 股 02475.HK（2027E 13.1x）",
            },
            anchor: "H 股折合 ¥38.76，较 2026.07.09 发行价 HK$63.28 破发 -28.4%，相对 A 股深度折价 20.1%（A 股溢价 +25.1%）；距 2027.01.09 28 家基石 HK$117.54 亿解禁仅剩 32 天。",
            so: "具备港股通或海外账户的买方无需在 A 股追高，直接紧盯解禁前后冲击窗口，用 H 股替代 A 股获取额外 20% 安全垫。",
          },
          {
            judge: "跑赢同行但硬伤刺眼：9M 净利 +13.4% 难掩 -¥212.73 亿 FCF 失血与 30.2% 表外利润",
            contrast: {
              left: "+13.36%",
              leftLabel: "9M 归母 ¥130.57 亿（蓝思 -50% / 比电 -69%）",
              right: "-¥212.73 亿",
              rightLabel: "9M FCF 失血 · 现金短债比 0.67x",
            },
            anchor: "港股刚募资约 ¥208 亿，9 月末短期借款却暴增 +69.4% 至 ¥1,018.67 亿（总有息负债 ¥1,434.73 亿），且合并营业利润中有 ¥39.45 亿（占归母 30.2%）来自表外联营企业。",
            so: "这就是市场不敢给立讯 25x–30x“中国安费诺”估值的病根——2026 年报 Q4 回款能否把全年 OCF 拉回 ¥200 亿+ 是生死验证。",
          },
          {
            judge: "空头过度定价“扣非失速”：还原套保错配后主业仍增 ~19%，双引擎加速去苹果化",
            contrast: {
              left: "+6.47% → ~+19%",
              leftLabel: "2026 H1 扣非表观 vs 还原 ¥12.97 亿套保",
              right: "56.68% ← >75%",
              rightLabel: "苹果单一营收占比显著稀释",
            },
            anchor: "2026 H1 汇兑损失 ¥19.86 亿计入经常性而 ¥12.97 亿套保收益划出扣非；同时汽车电子（+274.1%，毛利 14.14%）与 AI 通讯（+49.7%，毛利 17.29%）把消费电子占比压至 70.18%。",
            so: "立讯不是纯代工“价值陷阱”，而是处于高 CapEx 爬坡期的多曲线制造龙头，适合用严格止损红线 博取戴维斯双击。",
          },
        ],
        footnotes: [
          { id: "1", text: "2026 全年业绩预告归母净利润 ¥190.90–199.20 亿（中枢 ¥195.05 亿，+15%–20%），扣非中枢 ¥160.22 亿；股息率约 0.6%。" },
          { id: "2", text: "2026 年 11 月 3 日“立讯转债”以现金 ¥32.12 亿到期赎回摘牌，未新增转股稀释；A 股全股本口径市值 ¥3,757 亿。" },
        ],
      },
      en: {
        title: "One-Page Verdict: Two-Sided Mispricing Across A (19.3x) vs. H (15.4x)",
        stance: "A Class B-/C+ global precision powerhouse: A-shares look tight, while H-shares’ 20.1% discount offers asymmetric entry into AI + Auto re-rating",
        summary:
          "As of Dec 8, 2026 (FX: USD/CNY 6.71, HKD/CNY 0.856, TWD/CNY 0.2036): 7.747B total shares (7.351B A + 0.396B H), blended cap ¥371.9B ($55.4B); 2026E net profit midpoint ¥19.51B (+15%–20%, EPS ¥2.52).",
        points: [
          {
            judge: "Same EPS, 20.1% discount: A-shares at 19.3x look full, while broken H-shares at 15.4x offer deep margin of safety",
            contrast: {
              left: "¥48.50 (19.3x)",
              leftLabel: "A-share 002475.SZ (23.5x recurring)",
              right: "HK$45.28 (15.4x)",
              rightLabel: "H-share 02475.HK (13.1x 2027E)",
            },
            anchor: "At HK$45.28 (¥38.76), H-shares sit -28.4% below the July 9, 2026 IPO price (HK$63.28) and at a -20.1% discount to A-shares, just 32 days ahead of the Jan 9, 2027 HK$11.75B cornerstone unlock.",
            so: "Cross-market investors should skip chasing A-shares and use the unlock volatility window to accumulate H-shares at a 20% structural discount.",
          },
          {
            judge: "Peer-beating profit meets hard forensic flags: +13.4% 9M profit vs. -¥21.27B FCF burn & 30.2% associate share",
            contrast: {
              left: "+13.36%",
              leftLabel: "9M net profit ¥13.06B (Lens -50% / BYDE -69%)",
              right: "-¥21.27B",
              rightLabel: "9M FCF burn · 0.67x cash/ST debt",
            },
            anchor: "Despite raising ~¥20.8B in Hong Kong, short-term debt jumped +69.4% to ¥101.87B (total interest-bearing debt ¥143.47B), while ¥3.95B of off-balance-sheet equity income equals 30.2% of net profit.",
            so: "This explains why the market refuses an Amphenol-like 25x–30x multiple—Q4 collections must lift FY26 OCF above ¥20B to clear the overhang.",
          },
          {
            judge: "Bears misread recurring slowdown: stripping FX-hedge mismatch reveals ~+19% core growth & rapid de-Appling",
            contrast: {
              left: "+6.47% → ~+19%",
              leftLabel: "H1 headline recurring vs. +¥1.30B FX hedge",
              right: "56.68% ← >75%",
              rightLabel: "Apple revenue share diluted by new engines",
            },
            anchor: "H1 FX losses (¥1.99B) hit recurring profit while ¥1.30B hedging gains sat outside. Meanwhile Auto (+274.1%, 14.14% GM) and AI Comms (+49.7%, 17.29% GM) cut Consumer Electronics to 70.18% of sales.",
            so: "Luxshare is not a broken assembly value trap, but a CapEx-heavy multi-act manufacturer best played via H-shares with hard Kill Switches.",
          },
        ],
        footnotes: [
          { id: "1", text: "FY2026 net profit guidance: ¥19.09B–19.92B (midpoint ¥19.51B, +15%–20% YoY); recurring midpoint ¥16.02B; dividend yield ~0.6%." },
          { id: "2", text: "On Nov 3, 2026 Luxshare redeemed its maturing convertible bond for ¥3.21B cash, avoiding equity dilution; A-share full-cap basis ¥375.7B." },
        ],
      },
    },
    {
      id: "segments",
      released: true,
      layout: "sankey",
      source: "立讯精密 2025 年报、2026 半年报（分部营收与分部毛利零差额硬勾稽）",
      zh: {
        title: "完整财务拆解：2026 H1 ¥1,745.04 亿分部与毛利全景",
        stance: "消费电子退居 70.18% 压舱石，汽车电子（+274%）与 AI 通讯（17.29% 毛利）合力抬升集团盈利结构",
        summary:
          "2025 年 7 月并表德国莱尼（Leoni）并整合闻泰消费电子 ODM 后，立讯 2026 H1 四大分部精确汇入 ¥1,745.04 亿合并营收（+40.16%），按 11.78% 综合毛利率拆分毛利 ¥205.52 亿与营业成本 ¥1,539.52 亿，逐项对齐。",
        sankey: {
          caption: "2026 H1 立讯精密合并营收 → 毛利 / 营业成本营收毛利桑基流向图（单位：人民币亿元）",
          nodes: [
            { id: "ce", label: "消费电子", value: 1224.76, display: "¥1,224.76 亿", sublabel: "70.18% · 毛利 10.25%", column: 0, tone: "core" },
            { id: "auto", label: "汽车电子（含莱尼）", value: 323.91, display: "¥323.91 亿", sublabel: "18.56% · +274% · 毛利 14.14%", column: 0, tone: "profit" },
            { id: "comms", label: "通讯及数据中心", value: 166.09, display: "¥166.09 亿", sublabel: "9.52% · +50% · 毛利 17.29%", column: 0, tone: "profit" },
            { id: "other", label: "其他（工业/医疗）", value: 30.28, display: "¥30.28 亿", sublabel: "1.74% · 毛利 18.03%", column: 0, tone: "neutral" },
            { id: "rev", label: "合并营业总收入", value: 1745.04, display: "¥1,745.04 亿", sublabel: "+40.16% 同比", column: 1, tone: "core" },
            { id: "gp", label: "综合毛利润", value: 205.52, display: "¥205.52 亿", sublabel: "加权毛利率 11.78%", column: 2, tone: "profit" },
            { id: "cogs", label: "合并营业成本", value: 1539.52, display: "¥1,539.52 亿", sublabel: "88.22%", column: 2, tone: "cost" },
          ],
          links: [
            { from: "ce", to: "rev", value: 1224.76, tone: "core" },
            { from: "auto", to: "rev", value: 323.91, tone: "profit" },
            { from: "comms", to: "rev", value: 166.09, tone: "profit" },
            { from: "other", to: "rev", value: 30.28, tone: "neutral" },
            { from: "rev", to: "gp", value: 205.52, tone: "profit" },
            { from: "rev", to: "cogs", value: 1539.52, tone: "cost" },
          ],
          callout: {
            title: "合并口径对齐与“最强垄断模块”四梯队",
            body: "营收加总 1,224.76 + 323.91 + 166.09 + 30.28 = ¥1,745.04 亿（差额 0.00）；分部毛利加总 125.54 + 45.80 + 28.72 + 5.46 = ¥205.52 亿（精确对应 11.78%）。壁垒梯队：T1 AI 通讯（17.29%）> T2 莱尼汽车（14.14%）> T3 消费电子精密零组件 > T4 整机组装与安卓 ODM。",
            tone: "tip",
          },
        },
        appendix: {
          title: "展开核对：FY2025 全年 ¥3,323.44 亿合并对齐分部与客户结构账本",
          intro: "FY2025 合并营收 ¥3,323.44 亿（+23.64% 同比），外销 ¥2,832.09 亿（85.22%）、内销 ¥491.35 亿（14.78%），四分部含尾差调节项完全对齐：",
          items: [
            { label: "消费电子（FY2025）", value: "¥2,642.66 亿", note: "占比 79.52% · 同比 +13.37%（第一大客户苹果 ¥1,883.81 亿，占总营收 56.68%，前五大 65.04%）" },
            { label: "汽车电子（FY2025）", value: "¥392.55 亿", note: "占比 11.81% · 同比 +185.34%（2025 年 7 月起并表德国莱尼）" },
            { label: "通讯及数据中心（FY2025）", value: "¥245.68 亿", note: "占比 7.39% · 同比 +33.81%（高速铜缆、光模块、液冷电源加速放量）" },
            { label: "其他业务 + 尾差调节", value: "¥42.55 亿", note: "其他业务 ¥42.56 亿（1.28%，+18.83%）+ 四舍五入尾差调节 -¥0.01 亿 → 合并合计 ¥3,323.44 亿" },
          ],
        },
        footnotes: [
          { id: "1", text: "2026 H1 外销收入占比仍维持在 83%–84% 高位；苹果占比由 2023 年 >75% 降至 56.68% 主因汽车与通讯分母膨胀，非订单萎缩。" },
          { id: "2", text: "2026 Q3 单季营收 ¥1,105.07 亿（+14.62%），增速较 H1（+40.16%）回落，但单季综合毛利率环比回升至 12.11%。" },
        ],
      },
      en: {
        title: "Zero-Diff Ledger: 2026 H1 ¥174.50B Revenue & Margin Flow",
        stance: "Consumer Electronics steps down to 70.18% while Auto (+274%) and AI Comms (17.29% GM) lift group margin quality",
        summary:
          "Following the July 2025 Leoni AG consolidation and Wingtech ODM integration, all four 2026 H1 segments reconcile with zero residual to ¥174.50B (+40.16% YoY), splitting at an 11.78% blended gross margin into ¥20.55B GP and ¥153.95B COGS.",
        sankey: {
          caption: "2026 H1 Luxshare Consolidated Revenue → Gross Profit & COGS Sankey (RMB 100M / ¥B displayed)",
          nodes: [
            { id: "ce", label: "Consumer Electronics", value: 1224.76, display: "¥122.48B", sublabel: "70.18% · 10.25% GM", column: 0, tone: "core" },
            { id: "auto", label: "Auto Electronics (Leoni)", value: 323.91, display: "¥32.39B", sublabel: "18.56% · +274% · 14.14% GM", column: 0, tone: "profit" },
            { id: "comms", label: "Comms & Data Center", value: 166.09, display: "¥16.61B", sublabel: "9.52% · +50% · 17.29% GM", column: 0, tone: "profit" },
            { id: "other", label: "Other (Ind. / Medical)", value: 30.28, display: "¥3.03B", sublabel: "1.74% · 18.03% GM", column: 0, tone: "neutral" },
            { id: "rev", label: "Total Revenue", value: 1745.04, display: "¥174.50B", sublabel: "+40.16% YoY", column: 1, tone: "core" },
            { id: "gp", label: "Gross Profit", value: 205.52, display: "¥20.55B", sublabel: "11.78% Blended GM", column: 2, tone: "profit" },
            { id: "cogs", label: "Cost of Sales", value: 1539.52, display: "¥153.95B", sublabel: "88.22%", column: 2, tone: "cost" },
          ],
          links: [
            { from: "ce", to: "rev", value: 1224.76, tone: "core" },
            { from: "auto", to: "rev", value: 323.91, tone: "profit" },
            { from: "comms", to: "rev", value: 166.09, tone: "profit" },
            { from: "other", to: "rev", value: 30.28, tone: "neutral" },
            { from: "rev", to: "gp", value: 205.52, tone: "profit" },
            { from: "rev", to: "cogs", value: 1539.52, tone: "cost" },
          ],
          callout: {
            title: "Zero-Diff Reconciliation & Four-Tier Moat Ranking",
            body: "Segment revenues sum to ¥174.504B (0.00 diff) and segment gross profits (12.55 + 4.58 + 2.87 + 0.55) equal ¥20.552B (exact 11.78% GM). Moat tiers: T1 AI Comms (17.29% GM) > T2 Leoni Auto (14.14%) > T3 Precision CE Components > T4 System Assembly & ODM.",
            tone: "tip",
          },
        },
        appendix: {
          title: "Reconciliation: FY2025 Full-Year ¥332.34B Zero-Diff Segment & Customer Ledger",
          intro: "FY2025 consolidated revenue reached ¥332.34B (+23.64% YoY), with exports at ¥283.21B (85.22%) and domestic sales at ¥49.14B (14.78%), reconciling with zero residual:",
          items: [
            { label: "Consumer Electronics (FY25)", value: "¥264.27B", note: "79.52% share · +13.37% YoY (Apple ¥188.38B = 56.68% of group; top-5 customers 65.04%)" },
            { label: "Auto Electronics (FY25)", value: "¥39.26B", note: "11.81% share · +185.34% YoY (Leoni AG consolidated starting July 2025)" },
            { label: "Comms & Data Center (FY25)", value: "¥24.57B", note: "7.39% share · +33.81% YoY (high-speed copper, optics, liquid cooling & PSU ramp)" },
            { label: "Other & Rounding Adj.", value: "¥4.26B", note: "Other ¥4.256B (1.28%, +18.83%) minus ¥0.001B rounding → exact ¥332.344B total" },
          ],
        },
        footnotes: [
          { id: "1", text: "2026 H1 export share held at 83%–84%. Apple’s drop from >75% (2023) to 56.68% reflects denominator growth from Auto and AI Comms, not order loss." },
          { id: "2", text: "Q3 2026 revenue reached ¥110.51B (+14.62% YoY), moderating from H1 (+40.16%), while quarterly blended GM recovered to 12.11%." },
        ],
      },
    },
    {
      id: "profit-bridge",
      released: true,
      layout: "bridge",
      source: "立讯精密 2026 年第三季度合并利润表（按百万元整数精度实现绝对零差额勾稽）",
      zh: {
        title: "2026 9M 利润表瀑布穿透：30.2% 表外联营利润真相",
        stance: "并表主业核心经营净利仅 ¥91.91 亿（OPM 3.22%），表外联营投资收益 ¥39.45 亿扛起近三分之一归母净利",
        summary:
          "2026 1–9M 营收 ¥2,850.12 亿（+29.01%）扣减营业成本 ¥2,510.74 亿得毛利 ¥339.38 亿（11.91%），再扣四项期间费用与税金后，并表纯主业经营利润仅 ¥91.91 亿，占合并营业利润 ¥159.65 亿的 57.6%。",
        bridge: {
          caption: "2026 1–9M 合并营业利润盈利拆解瀑布桥：并表主业 ¥91.91 亿 → 合并营业利润 ¥159.65 亿（精度：百万元）",
          steps: [
            {
              label: "并表核心经营净利（不含投资/公允/补贴）",
              value: 9191,
              kind: "base",
              display: "¥91.91 亿",
              note: "OPM 仅 3.22%：毛利 ¥339.38 亿 − 税金 ¥6.78 亿 − 销售 ¥15.62 亿 − 管理 ¥87.33 亿 − 研发 ¥105.50 亿 − 财务费用 ¥32.24 亿（+1,213%）。",
            },
            {
              label: "其他收益（政府补助等）",
              value: 906,
              kind: "add",
              display: "+¥9.06 亿",
              note: "制造与研发专项补助，占合并营业利润 5.7%。",
            },
            {
              label: "对联营与合营企业投资收益（核心拆解）",
              value: 3945,
              kind: "add",
              display: "+¥39.45 亿",
              note: "同比暴增 >+70%，来自立臻/昆山世硕/奇瑞系等表外联营体，占归母净利高达 30.2%，同步推高长期股权投资至 ¥161.03 亿（+34.1%）。",
            },
            {
              label: "外汇远期交割与理财投资收益",
              value: 2217,
              kind: "add",
              display: "+¥22.17 亿",
              note: "与联营收益合计构成 ¥61.62 亿总投资收益（占营业利润 38.6%），主要用于对冲财务费用里的汇兑损失。",
            },
            {
              label: "公允价值变动收益",
              value: 550,
              kind: "add",
              display: "+¥5.50 亿",
              note: "未交割外汇衍生品及金融资产公允价值重估。",
            },
            {
              label: "信用减值与资产减值损失",
              value: -856,
              kind: "sub",
              display: "-¥8.56 亿",
              note: "信用减值 -¥1.57 亿 + 存货等资产减值 -¥6.99 亿，随存货飙升至 ¥657.91 亿需紧盯跌价计提。",
            },
            {
              label: "资产处置收益与报表细项调节",
              value: 12,
              kind: "add",
              display: "+¥0.12 亿",
              note: "资产处置收益 +¥0.29 亿及报表细项调节 -¥0.17 亿。",
            },
            {
              label: "合并营业利润（合并合计）",
              value: 15965,
              kind: "total",
              display: "¥159.65 亿",
              note: "营业利润率 5.60%（9,191 + 906 + 3,945 + 2,217 + 550 − 856 + 12 = 15,965 百万，差额 0.00）。",
            },
          ],
        },
        appendix: {
          title: "展开核对：合并营业利润 ¥159.65 亿 → 归母 ¥130.57 亿 → 扣非 ¥103.74 亿",
          intro: "从合并营业利润向下穿透所得税、少数股东分流与非经常性损益（单位：人民币亿元）：",
          items: [
            { label: "利润总额", value: "¥159.74 亿", note: "营业利润 ¥159.65 亿 + 营业外收支净额 ¥0.09 亿" },
            { label: "合并净利润", value: "¥142.25 亿", note: "减所得税 ¥17.49 亿（有效税率仅 10.95%，受益于高新及海外税收优惠）" },
            { label: "少数股东损益（分流 8.21%）", value: "-¥11.68 亿", note: "德国莱尼少数股权 49.9%、汇聚科技 25.3% 分流，建模严禁忽略" },
            { label: "归母净利润 / 扣非归母净利", value: "¥130.57 亿 / ¥103.74 亿", note: "归母 +13.36%（Q3 ¥52.14 亿 +6.98%）；减非经常 ¥26.83 亿得扣非 +8.72%（Q3 ¥44.12 亿 +11.91%）" },
          ],
        },
        deepDives: [
          {
            "tag": "利润含金量",
            "prompt": "立讯前三季度营业利润近 160 亿元，为什么真正在合并报表里靠主业赚出来的只有一半多？",
            "summary": "核心结论：2026 前三季度立讯合并营业利润 ¥159.65 亿里，并表主业核心经营利润只有 ¥91.91 亿（占 57.6%，主业利润率 3.22%）；其余利润大头来自表外合联营公司贡献的 ¥39.45 亿投资收益（约占净利润 30.2%）以及 ¥9.06 亿政府补助。",
            "points": [
              {
                "label": "并表主业底座：收入冲高但费用压低了利润率",
                "value": "营收 ¥2,850.12 亿 / 主业利润 ¥91.91 亿",
                "text": "前三季度营收大增 29.01%，毛利 ¥339.38 亿（毛利率 11.91%），但因并购整合与扩张导致财务费用暴涨 1,213% 至 ¥32.24 亿，拉低了并表主业营业利润率。"
              },
              {
                "label": "表外利润支柱：合联营投资收益占净利三成",
                "value": "投资收益 ¥39.45 亿（~30.2%）",
                "text": "立讯把部分高利润组装与合资主体放在表外核算，导致账面“营业利润”看起来比纯并表主业丰厚得多，估值时必须分开给倍数。"
              },
              {
                "label": "补贴缓冲垫：政府补助提供近 6% 利润贡献",
                "value": "+¥9.06 亿（占营业利润 5.7%）",
                "text": "这部分收益虽具一定延续性，但属于非经营性垫层，不能按高成长核心主业的估值倍数去线性外推。"
              }
            ]
          }
        ],
      },
      en: {
        title: "9M 2026 Profit Bridge: Exposing 30.2% Associate Dependency",
        stance: "Core consolidated operating profit is only ¥9.19B (3.22% OPM); ¥3.95B off-balance-sheet equity income supplies 30.2% of net profit",
        summary:
          "On ¥285.01B 9M revenue (+29.01%) and ¥33.94B gross profit (11.91% GM), heavy SG&A, R&D (¥10.55B), and finance costs (¥3.22B, +1,213%) leave just ¥9.19B in core operating profit—57.6% of the ¥15.97B reported total.",
        bridge: {
          caption: "9M 2026 Operating Profit Zero-Diff Bridge: Core ¥9.19B → Consolidated ¥15.97B (exact RMB millions)",
          steps: [
            {
              label: "Core Operating Profit (ex-inv/FV/subsidy)",
              value: 9191,
              kind: "base",
              display: "¥9.19B",
              note: "3.22% OPM: GP ¥33.94B − Tax ¥0.68B − Sales ¥1.56B − Admin ¥8.73B − R&D ¥10.55B − Finance ¥3.22B (+1,213%).",
            },
            {
              label: "Other Income (Gov’t Subsidies)",
              value: 906,
              kind: "add",
              display: "+¥0.91B",
              note: "Manufacturing and R&D subsidies representing 5.7% of operating profit.",
            },
            {
              label: "Associate & JV Equity Income (Key Red Flag)",
              value: 3945,
              kind: "add",
              display: "+¥3.95B",
              note: "Surged >+70% YoY from Luxcase/Kunshan Shishuo/Chery associates—30.2% of net profit, lifting LT equity investments +34.1% to ¥16.10B.",
            },
            {
              label: "FX Forward & Financial Investment Gains",
              value: 2217,
              kind: "add",
              display: "+¥2.22B",
              note: "Combined investment income totals ¥6.16B (38.6% of OP), partially offsetting FX losses booked in finance expense.",
            },
            {
              label: "Fair Value Change Gains",
              value: 550,
              kind: "add",
              display: "+¥0.55B",
              note: "Mark-to-market revaluation on open FX derivatives and financial assets.",
            },
            {
              label: "Credit & Asset Impairment Losses",
              value: -856,
              kind: "sub",
              display: "-¥0.86B",
              note: "Credit impairment -¥0.16B + inventory/asset write-downs -¥0.70B as inventories hit ¥65.79B.",
            },
            {
              label: "Asset Disposals & Minor Line Adj.",
              value: 12,
              kind: "add",
              display: "+¥0.01B",
              note: "Asset disposal gains +¥0.029B and minor line adjustments -¥0.017B.",
            },
            {
              label: "Consolidated Operating Profit (Zero-Diff)",
              value: 15965,
              kind: "total",
              display: "¥15.97B",
              note: "5.60% reported OPM (9,191 + 906 + 3,945 + 2,217 + 550 − 856 + 12 = 15,965M RMB; 0.00 diff).",
            },
          ],
        },
        appendix: {
          title: "Below-the-Line Reconciliation: ¥15.97B OP → ¥13.06B Net Profit → ¥10.37B Recurring",
          intro: "Tracing consolidated operating profit down through taxes, minority leakage, and non-recurring items:",
          items: [
            { label: "Pre-Tax Profit", value: "¥15.97B", note: "Operating profit ¥15.965B + net non-operating income ¥0.009B = ¥15.974B" },
            { label: "Consolidated Net Profit", value: "¥14.23B", note: "Less income tax ¥1.75B (low 10.95% effective tax rate via high-tech & offshore incentives)" },
            { label: "Minority Interest (8.21% leakage)", value: "-¥1.17B", note: "49.9% Leoni minority & 25.3% Time Interconnect minority—must be deducted in valuation" },
            { label: "Attributable / Recurring Net Profit", value: "¥13.06B / ¥10.37B", note: "Net profit +13.36% (Q3 ¥5.21B +6.98%); less ¥2.68B non-recurring = ¥10.37B recurring (+8.72%; Q3 +11.91%)" },
          ],
        },
      },
    },
    {
      id: "peers",
      released: true,
      layout: "sheet",
      source: "立讯/富联/比电/蓝思 2026 三季报、鸿海 2026 Q3 法说会、安费诺 FY26 Q3 10-Q（汇率基准 2026-12-08）",
      zh: {
        title: "六强横评与师徒终极对决：鸿海 -13.0% 倒挂与 OPM 反超",
        stance: "立讯跑赢传统果链，但并表 OPM（3.22%）反被鸿海（3.73%）反超；鸿海母子倒挂 -13% 暴露跨市场估值奇观",
        summary:
          "2026 前三季度供应链极致分化：AI 算力阵营（安费诺 +74% EPS、工业富联 +79.6%、鸿海 +30.0%）高歌猛进，传统果链/安卓组装（蓝思 -50.1%、比亚迪电子 -69.3%）利润腰斩，立讯精密居中突围。",
        sheet: {
          caption: "精密制造与 AI 互联六强横评表（2026-12-08 统一汇率：USD/CNY 6.71、HKD/CNY 0.856、TWD/CNY 0.2036）",
          kpis: [
            { label: "鸿海母子市值倒挂", value: "-13.0%", note: "84% 富联股权 ¥7,350 亿 > 鸿海 ¥6,393 亿", tone: "good" },
            { label: "富联占鸿海净利", value: "88.9%", note: "¥339.2 亿 / ¥381.6 亿 · 非富联仅赚 ¥42.4 亿", tone: "warn" },
            { label: "师徒主业 OPM 反超", value: "3.22% vs 3.73%", note: "立讯毛利高 5.8 个百分点，OPM 却输鸿海（Q3 3.83%）", tone: "bad" },
            { label: "立讯 H 股估值锚", value: "15.4x (26E)", note: "显著低于 A 股 19.3x 与安费诺 34.2x", tone: "good" },
          ],
          headers: ["总市值 (RMB)", "估值 (P/E)", "2026 9M 营收", "2026 9M 净利", "毛利率 / 营利率", "核心优势与短板"],
          rows: [
            {
              label: "立讯精密",
              sublabel: "002475.SZ / 02475.HK",
              badge: "三曲线跃迁",
              tone: "good",
              cells: [
                { text: "~¥3,719 亿", align: "right" },
                { text: "A 19.3x / H 15.4x", tone: "highlight", align: "right" },
                { text: "¥2,850 亿", delta: "+29.0%", deltaTone: "good", status: "good" },
                { text: "¥130.6 亿", delta: "+13.4%", deltaTone: "good", tone: "good", status: "good" },
                { text: "GM 11.91%", delta: "主业 OPM 3.22%", deltaTone: "neutral" },
                "AI 铜缆+莱尼汽车双爆发；短板是 9M FCF -¥213 亿、千亿短债与 30% 表外依赖",
              ],
            },
            {
              label: "鸿海精密",
              sublabel: "2317.TW（富士康母公司）",
              badge: "倒挂 -13.0%",
              tone: "info",
              cells: [
                { text: "~¥6,393 亿", align: "right" },
                { text: "13.5x TTM", tone: "good", align: "right" },
                { text: "~¥15,596 亿", delta: "+39.3%", deltaTone: "good", status: "good" },
                { text: "~¥381.6 亿", delta: "+30.0%", deltaTone: "good", tone: "good", status: "good" },
                { text: "GM 6.10%", delta: "OPM 3.73%", deltaTone: "good" },
                "Q3 云网占 54%+印度基地+2.37% 极致费用率；短板是 88.9% 净利靠富联、汽车慢",
              ],
            },
            {
              label: "工业富联",
              sublabel: "601138.SH（鸿海持股 ~84%）",
              badge: "AI 机柜主供",
              tone: "good",
              cells: [
                { text: "~¥8,750 亿", align: "right" },
                { text: "15.8x TTM", align: "right" },
                { text: "¥9,414 亿", delta: "+55.9%", deltaTone: "good", status: "good" },
                { text: "¥403.8 亿", delta: "+79.6%", deltaTone: "good", tone: "good", status: "good" },
                { text: "GM 7.09%", delta: "净利率 4.29%", deltaTone: "good" },
                "NVIDIA GB200/GB300 总装绝对主供；短板是总额法毛利薄、高度绑定北美 CSP CapEx",
              ],
            },
            {
              label: "比亚迪电子",
              sublabel: "0285.HK",
              badge: "低毛利承压",
              tone: "bad",
              cells: [
                { text: "~¥341 亿", align: "right" },
                { text: "16.2x TTM", align: "right" },
                { text: "¥1,275 亿", delta: "+3.4%", deltaTone: "neutral", status: "warn" },
                { text: "¥9.6 亿", delta: "-69.3%", deltaTone: "bad", tone: "bad", status: "bad" },
                { text: "GM 4.76%", delta: "净利率 0.76%", deltaTone: "bad" },
                "背靠母公司汽车电子起步；短板是捷普整合与消费电子价格战导致净利率跌破 1%",
              ],
            },
            {
              label: "蓝思科技",
              sublabel: "300433.SZ",
              badge: "果链高波动",
              tone: "warn",
              cells: [
                { text: "~¥1,350 亿", align: "right" },
                { text: "40–50x", tone: "warn", align: "right" },
                { text: "¥479 亿", delta: "-10.7%", deltaTone: "bad", status: "bad" },
                { text: "¥14.2 亿", delta: "-50.1%", deltaTone: "bad", tone: "bad", status: "bad" },
                { text: "GM 16.57%", delta: "净利率 2.96%", deltaTone: "bad" },
                "外观件毛利中上、切入 AI 眼镜结构件；短板是重折旧与苹果外观件单一周期波动",
              ],
            },
            {
              label: "安费诺 APH",
              sublabel: "NYSE: APH",
              badge: "互联定价王",
              tone: "info",
              cells: [
                { text: "~¥13,286 亿", align: "right" },
                { text: "34.2x TTM", tone: "warn", align: "right" },
                { text: "Q3 $102.3 亿", delta: "+65.1%", deltaTone: "good", status: "good" },
                { text: "Q3 营利 $30.2 亿", delta: "+74% EPS", deltaTone: "good", tone: "good", status: "good" },
                { text: "GM 39.30%", delta: "OPM 29.50%", deltaTone: "good" },
                "不做低毛利整机、140+ 自治事业部与强 FCF 转化；短板是 34x 估值透支高景气",
              ],
            },
          ],
          callout: {
            title: "师徒对决三大真相：AI/印度归鸿海，汽车 Tier 1 归立讯",
            body: "① 费用杠杆反超：立讯毛利高鸿海 5.8 个百分点，但 9M 期间费用率 8.44% 远高于鸿海 2.37%，导致并表 OPM 反输；② 战局分野：鸿海 Q3 云网占 54% 且硬扛下印度 iPhone 基地，立讯则在汽车赛道凭莱尼（H1 ¥323.91 亿）彻底反超鸿海 Foxtron；③ 跨市场套利：13.5x 买鸿海相当于打 87 折买工业富联再白送全球最大 iPhone 组装帝国。",
            tone: "info",
          },
        },
        appendix: {
          title: "展开核对：总额法 vs 净额法口径拉平与五维深水区对比",
          intro: "跨公司比较毛利率与净利率前，必须先校正会计记账口径差异：",
          items: [
            { label: "总额法代工（鸿海/富联/比电）", value: "毛利率 4.8%–7.1%", note: "昂贵 GPU/芯片/内存以总额法计入营收与成本，天然压低表观毛利率但放大费用摊薄" },
            { label: "净额法纯组件（安费诺 APH）", value: "GM 39.3% / OPM 29.5%", note: "严守连接器/传感器/高速线缆边界，拒绝低毛利整机总装，ROIC 长期 >20%" },
            { label: "中间态垂直整合（立讯精密）", value: "GM 11.91% / 主业 OPM 3.22%", note: "消费电子组装拉低毛利、通讯与汽车拉高毛利，且部分 iPhone 重资产组装放在表外立臻" },
          ],
        },
      },
      en: {
        title: "6-Peer Comp & Master vs. Apprentice: Hon Hai’s -13% Stub & OPM Inversion",
        stance: "Luxshare outruns legacy Apple suppliers, yet core OPM (3.22%) trails Hon Hai (3.73%) as Hon Hai trades at a -13.0% negative stub",
        summary:
          "9M 2026 split the supply chain in two: AI-levered leaders (Amphenol +74% EPS, FII +79.6%, Hon Hai +30.0%) surged while legacy casings/EMS (Lens -50.1%, BYDE -69.3%) collapsed. Luxshare stands squarely between both worlds.",
        sheet: {
          caption: "6-Peer Precision & AI Interconnect Comp (Dec 8, 2026 FX: USD/CNY 6.71, HKD/CNY 0.856, TWD/CNY 0.2036)",
          kpis: [
            { label: "Hon Hai Negative Stub", value: "-13.0%", note: "84% FII stake ¥735B > Hon Hai cap ¥639.3B", tone: "good" },
            { label: "FII Share of Hon Hai NI", value: "88.9%", note: "¥33.92B / ¥38.16B · Non-FII earns ¥4.24B", tone: "warn" },
            { label: "Core OPM Inversion", value: "3.22% vs 3.73%", note: "Luxshare +5.8pct GM yet trails Hon Hai (Q3 3.83%)", tone: "bad" },
            { label: "Luxshare H-Share Anchor", value: "15.4x (26E)", note: "vs A-share 19.3x and Amphenol 34.2x", tone: "good" },
          ],
          headers: ["Market Cap (RMB)", "P/E Multiple", "9M 2026 Rev", "9M 2026 Profit", "GM / OPM", "Core Edge vs. Bottleneck"],
          rows: [
            {
              label: "Luxshare Precision",
              sublabel: "002475.SZ / 02475.HK",
              badge: "3-Curve Pivot",
              tone: "good",
              cells: [
                { text: "~¥371.9B", align: "right" },
                { text: "A 19.3x / H 15.4x", tone: "highlight", align: "right" },
                { text: "¥285.0B", delta: "+29.0%", deltaTone: "good", status: "good" },
                { text: "¥13.06B", delta: "+13.4%", deltaTone: "good", tone: "good", status: "good" },
                { text: "11.91% GM", delta: "Core OPM 3.22%", deltaTone: "neutral" },
                "AI copper + Leoni auto surge; dragged by -¥21.3B FCF, ¥102B ST debt & 30% associates",
              ],
            },
            {
              label: "Hon Hai (Foxconn)",
              sublabel: "2317.TW",
              badge: "-13.0% Stub",
              tone: "info",
              cells: [
                { text: "~¥639.3B", align: "right" },
                { text: "13.5x TTM", tone: "good", align: "right" },
                { text: "~¥1,559.6B", delta: "+39.3%", deltaTone: "good", status: "good" },
                { text: "~¥38.16B", delta: "+30.0%", deltaTone: "good", tone: "good", status: "good" },
                { text: "6.10% GM", delta: "OPM 3.73%", deltaTone: "good" },
                "54% Q3 cloud mix + India base + 2.37% opex ratio; 88.9% profit from FII, slow EV",
              ],
            },
            {
              label: "Foxconn Ind. Internet",
              sublabel: "601138.SH (~84% Hon Hai)",
              badge: "AI Rack Leader",
              tone: "good",
              cells: [
                { text: "~¥875.0B", align: "right" },
                { text: "15.8x TTM", align: "right" },
                { text: "¥941.4B", delta: "+55.9%", deltaTone: "good", status: "good" },
                { text: "¥40.38B", delta: "+79.6%", deltaTone: "good", tone: "good", status: "good" },
                { text: "7.09% GM", delta: "4.29% NPM", deltaTone: "good" },
                "Dominant NVIDIA GB200/GB300 rack builder; thin gross-method GM & US CSP CapEx tie",
              ],
            },
            {
              label: "BYD Electronic",
              sublabel: "0285.HK",
              badge: "Margin Squeeze",
              tone: "bad",
              cells: [
                { text: "~¥34.1B", align: "right" },
                { text: "16.2x TTM", align: "right" },
                { text: "¥127.5B", delta: "+3.4%", deltaTone: "neutral", status: "warn" },
                { text: "¥0.96B", delta: "-69.3%", deltaTone: "bad", tone: "bad", status: "bad" },
                { text: "4.76% GM", delta: "0.76% NPM", deltaTone: "bad" },
                "Parent EV support emerging; Jabil integration & CE price wars crushed net margin <1%",
              ],
            },
            {
              label: "Lens Technology",
              sublabel: "300433.SZ",
              badge: "Cyclical Casing",
              tone: "warn",
              cells: [
                { text: "~¥135.0B", align: "right" },
                { text: "40–50x", tone: "warn", align: "right" },
                { text: "¥47.9B", delta: "-10.7%", deltaTone: "bad", status: "bad" },
                { text: "¥1.42B", delta: "-50.1%", deltaTone: "bad", tone: "bad", status: "bad" },
                { text: "16.57% GM", delta: "2.96% NPM", deltaTone: "bad" },
                "Solid casing GM & AI glasses upside; heavy depreciation & Apple single-product swings",
              ],
            },
            {
              label: "Amphenol (APH)",
              sublabel: "NYSE: APH",
              badge: "Pricing King",
              tone: "info",
              cells: [
                { text: "~¥1,328.6B", align: "right" },
                { text: "34.2x TTM", tone: "warn", align: "right" },
                { text: "Q3 $10.23B", delta: "+65.1%", deltaTone: "good", status: "good" },
                { text: "Q3 OP $3.02B", delta: "+74% EPS", deltaTone: "good", tone: "good", status: "good" },
                { text: "39.30% GM", delta: "OPM 29.50%", deltaTone: "good" },
                "Zero low-GM assembly, 140+ autonomous GMs & ~100% FCF conversion; 34x prices perfection",
              ],
            },
          ],
          callout: {
            title: "Master vs. Apprentice: AI & India to Hon Hai, Auto Tier-1 to Luxshare",
            body: "1) Scale beats GM: Luxshare’s 8.44% opex ratio vs Hon Hai’s 2.37% flips a +5.8pct GM lead into a core OPM deficit. 2) Split fronts: Hon Hai leads AI racks (54% cloud mix) and India iPhone plants, while Luxshare’s Leoni deal (¥32.39B H1 auto) laps Hon Hai’s Foxtron. 3) Arbitrage: Buying Hon Hai at 13.5x buys FII at 13% off with the iPhone empire thrown in free.",
            tone: "info",
          },
        },
        appendix: {
          title: "Accounting Leveling: Gross-Method Assembly vs. Pure Component Margin Structure",
          intro: "Cross-peer margin comparisons require normalizing gross-revenue assembly against pure component accounting:",
          items: [
            { label: "Gross-Method EMS (Hon Hai/FII/BYDE)", value: "4.8%–7.1% GM", note: "Pass-through GPUs/chips inflate revenue and compress headline GM while slashing opex %" },
            { label: "Pure Components (Amphenol)", value: "39.3% GM / 29.5% OPM", note: "Strictly avoids low-margin box build; >20% ROIC across 5 diversified end markets" },
            { label: "Hybrid Integrator (Luxshare)", value: "11.91% GM / 3.22% Core OPM", note: "CE assembly dilutes GM while Comms & Auto lift it; part of iPhone assembly sits off-balance-sheet at Luxcase" },
          ],
        },
      },
    },
    {
      id: "peer-scatter",
      released: true,
      layout: "chart",
      chart: "scatter",
      source: "六强 2026 Q3 财报、全球电子制造产业史及跨国产能调研（气泡大小对应人民币总市值）",
      zh: {
        title: "二维象限与百年霸权转移：美 → 日 → 台 → 中国极核",
        stance: "安费诺独占高毛利高成长象限，立讯卡位象限中枢，能否再上台阶取决于通讯+汽车长成“中国安费诺”",
        summary:
          "以综合毛利率（横轴）与 2026 9M 盈利增速（纵轴）绘制六强估值象限，并辅以近半个世纪全球精密制造霸权转移路径：低壁垒组装可外迁越/墨，但模具与高速裸线极核仍锁死中国。",
        scatterChart: {
          caption: "精密制造与 AI 互联六强定位：综合毛利率 (%) vs 2026 9M 利润同比增速 (%)（气泡权重=人民币总市值）",
          xLabel: "综合毛利率 (%)",
          xSuffix: "%",
          yLabel: "2026 9M 盈利增速 (%)",
          ySuffix: "%",
          xMid: 15,
          yMid: 20,
          quadrants: [
            "定价王（高毛利+高成长）",
            "AI 放量代工（薄利+高成长）",
            "红海承压代工（低毛利+失速）",
            "外观件转型期（中毛利+承压）",
          ],
          points: [
            { label: "立讯精密", x: 11.91, y: 13.4, size: 3719, highlight: true, note: "A 19.3x / H 15.4x · 居中突围" },
            { label: "安费诺 APH", x: 39.3, y: 74.0, size: 13286, note: "34.2x · Q3 EPS +74%" },
            { label: "工业富联", x: 7.09, y: 79.6, size: 8750, note: "15.8x · AI 机柜主供" },
            { label: "鸿海精密", x: 6.1, y: 30.0, size: 6393, note: "13.5x · 母子倒挂 -13%" },
            { label: "蓝思科技", x: 16.57, y: -50.1, size: 1350, note: "40–50x · 外观件波动" },
            { label: "比亚迪电子", x: 4.76, y: -69.3, size: 341, note: "16.2x · 组装低毛利" },
          ],
        },
        mermaid: {
          title: "全球电子精密制造霸权 50 年转移路线",
          caption: "美欧退守高毛利连接器 → 日本称霸精工线束 → 台系代工分化 → 中国大陆立讯垂直整合突围",
          code: `flowchart LR
    US["美欧：退守连接器"] --> JP["日本：精工线束霸权"]
    JP --> TW["台湾：代工转型AI"]
    TW --> CN["中国：立讯垂直整合"]`,
          callout: {
            title: "安费诺终极启示：市值仅其 28%，胜在制造协同、短在组织边界",
            body: "立讯市值（¥3,719 亿）仅为安费诺（¥1.33 万亿）的 28%。立讯赢在逆周期抄底与精益改造（¥41 亿买莱尼），但仍背负重资产整机包袱；未来估值跃迁靠的是通讯与汽车高毛利组件独立放量，而非多抢 10% 的 iPhone 组装。",
            tone: "info",
          },
        },
        appendix: {
          title: "展开核对：产业转移终局（越南 / 墨西哥 / 印度三地分化实证）",
          intro: "地缘关税倒逼终端组装外迁，但精密模具、自动化产线研发与高速裸线拉丝极核无法被低成本国家接棒：",
          items: [
            { label: "印度（果断止损退出）", value: "仲裁终止闻泰印度资产", note: "2026 年初发现资产查封及税务/合规黑洞，果断退坑守住风控底线，放弃印度 iPhone 份额" },
            { label: "越南（成熟 China+1 副中心）", value: "24–48h 陆路衔接东莞/昆山", note: "北江/义安建成庞大 AirPods、Watch 与线缆产能，是不可替代的东南亚出货枢纽" },
            { label: "墨西哥 & 欧洲（近岸交付网）", value: "USMCA + 莱尼数十座厂", note: "满足北美 AI 与欧美车企原产地要求，实现“中国输出自动化 + 全球 Local for Local”" },
          ],
        },
      },
      en: {
        title: "2D Peer Quadrant & 50-Year Hegemony Shift: US → JP → TW → CN",
        stance: "Amphenol owns the high-margin growth quadrant; Luxshare’s next re-rating hinges on Comms + Auto scaling into a 'China Amphenol'",
        summary:
          "Mapping blended gross margin (x-axis) against 9M 2026 profit growth (y-axis) highlights the chasm between component pricing power and assembly scale—echoing a 50-year shift in global manufacturing hegemony.",
        scatterChart: {
          caption: "6-Peer Positioning: Blended Gross Margin (%) vs. 9M 2026 Profit Growth (%) (Bubble = RMB Market Cap)",
          xLabel: "Blended Gross Margin (%)",
          xSuffix: "%",
          yLabel: "9M 2026 Profit Growth (%)",
          ySuffix: "%",
          xMid: 15,
          yMid: 20,
          quadrants: [
            "Pricing King (High GM + Growth)",
            "AI Scale EMS (Low GM + Surge)",
            "Red-Ocean EMS (Low GM + Slump)",
            "Casing Transition (Mid GM + Drag)",
          ],
          points: [
            { label: "Luxshare", x: 11.91, y: 13.4, size: 3719, highlight: true, note: "A 19.3x / H 15.4x · Pivot" },
            { label: "Amphenol APH", x: 39.3, y: 74.0, size: 13286, note: "34.2x · Q3 EPS +74%" },
            { label: "FII (601138)", x: 7.09, y: 79.6, size: 8750, note: "15.8x · AI Rack Core" },
            { label: "Hon Hai (2317)", x: 6.1, y: 30.0, size: 6393, note: "13.5x · -13% Stub" },
            { label: "Lens Tech", x: 16.57, y: -50.1, size: 1350, note: "40–50x · Volatile" },
            { label: "BYD Elec", x: 4.76, y: -69.3, size: 341, note: "16.2x · Thin GM" },
          ],
        },
        mermaid: {
          title: "50-Year Global Precision Manufacturing Hegemony Shift",
          caption: "US/EU retreated to high-GM connectors → Japan wire/parts peak → Taiwan EMS pivot to AI → China vertical core",
          code: `flowchart LR
    US["US: Connectors"] --> JP["JP: Wire & Parts"]
    JP --> TW["TW: EMS to AI"]
    TW --> CN["CN: Luxshare"]`,
          callout: {
            title: "The Amphenol Lesson: 28% of APH’s Cap—Strong Manufacturing, Heavy Assembly",
            body: "At ¥371.9B (28% of Amphenol’s ¥1.33T cap), Luxshare shines at counter-cyclical M&A and lean turnarounds (€525M Leoni), yet still carries heavy assembly baggage. Re-rating depends on scaling high-margin Comms and Auto components, not grabbing another 10% of iPhone assembly.",
            tone: "info",
          },
        },
        appendix: {
          title: "Supply-Chain Transferability: Vietnam, Mexico & India Reality Check",
          intro: "Tariffs push low-barrier assembly offshore, yet precision tooling, automation R&D, and bare-wire extrusion stay anchored in China:",
          items: [
            { label: "India (Disciplined Cut-Loss)", value: "Terminated Wingtech India", note: "Exited via arbitration in early 2026 after spotting asset freezes and tax/compliance traps, sacrificing India iPhone share for risk control" },
            { label: "Vietnam (Mature China+1 Hub)", value: "24–48h road link to China", note: "Large AirPods, Apple Watch & cable base in Bac Giang/Nghe An—irreplaceable ASEAN export node" },
            { label: "Mexico & Europe (Nearshore)", value: "USMCA + Leoni network", note: "Meets US/EU rules of origin for AI racks and auto OEMs via China automation + local-for-local delivery" },
          ],
        },
      },
    },
    {
      id: "engines",
      released: true,
      layout: "diagram",
      source: "立讯精密 2026 半年报、汇聚科技（1729.HK）FY26 中报、莱尼（Leoni AG）并购交割与业绩公告",
      zh: {
        title: "双增长引擎拆解：AI 机柜全栈 BOM 与莱尼汽车反转",
        stance: "轨道一卡位 NVIDIA GB200→Rubin“光/铜/电/热”单柜放量；轨道二用 €5.25 亿抄底莱尼半年实现 +HK$7.23 亿盈利大反转",
        summary:
          "立讯正在走出单靠果链的估值牢笼：AI 通讯毛利高达 17.29% 且获汇聚科技（+164% 净利）纯血交叉验证；汽车电子年化冲向 ¥650–700 亿全球 Tier 1 阵营。",
        diagram: {
          mode: "flowchart",
          caption: "双轨演进：Track 1 NVIDIA AI 整机柜全栈 BOM 升级 vs Track 2 莱尼并购扭亏与奇瑞 Tier 1 放量",
          tracks: [
            {
              title: "轨道一：NVIDIA GB200 → GB300 → Rubin AI 机柜全栈 BOM（2026 H1 ¥166.09 亿 / +49.7% / 毛利 17.29%）",
              subtitle: "全球 AI 机柜 2 万→6 万+台，功耗 120kW→600kW+ 驱动单柜价值量跃升",
              tone: "core",
              steps: [
                {
                  step: "高速铜缆 · 电",
                  title: "Optamax® 224G / CPC",
                  badge: "裸线垂直自供",
                  metric: "GB200 ~5,000 条/柜",
                  note: "自研超低损耗抗折弯裸线，从 112G/224G DAC 向 CPC 近芯片铜缆及 448G 演进",
                },
                {
                  step: "高速光互联 · 光",
                  title: "800G / 1.6T → NPO",
                  badge: "批量出货",
                  metric: "预研 3.2T NPO / 12.8T XPO",
                  note: "800G 成熟量产、1.6T 批量交付，联合北美大客户布局近封装光学",
                },
                {
                  step: "液冷散热 · 热",
                  title: "全冷板液冷系统",
                  badge: "单套 +20%",
                  metric: "¥3.6–4.0 万+/套",
                  note: "覆盖 GPU/交换/SSD/电源全冷板，提供 CDU、Manifold 与 UQD 快接头",
                },
                {
                  step: "电源 & 交叉验证",
                  title: "48V 供电 + 汇聚科技",
                  badge: "1729.HK 验真",
                  metric: "H1 营收 +107% / 净利 +164%",
                  note: "48V 直流母线+BBU 通过认证；控股 74.67% 的汇聚科技净利 HK$8.28 亿印证海外 AI 订单爆发",
                },
              ],
            },
            {
              title: "轨道二：德国莱尼 €5.25 亿逆周期扭亏 + 奇瑞 Tier 1 生态（2026 H1 ¥323.91 亿 / +274.1% / 毛利 14.14%）",
              subtitle: "一步跨越欧美车企 5–8 年认证壁垒，年化体量迈向 ¥650–700 亿",
              tone: "neutral",
              steps: [
                {
                  step: "2025.07 抄底",
                  title: "€5.25 亿并购莱尼",
                  badge: "约 ¥41 亿",
                  metric: "50.1% 股权 + 100% LCS",
                  note: "低溢价拿下百年德企，直通奔驰、宝马、大众等全球 80%+ 主流车企 Tier 1 资质",
                },
                {
                  step: "半年暴力扭亏",
                  title: "Leoni LCS 盈利大反转",
                  badge: "+HK$7.23 亿改善",
                  metric: "-HK$5.98 亿 → +HK$1.25 亿",
                  note: "2025 年 LCS 营收稳增至 ~HK$120 亿，税前利润 +HK$2.23 亿、税后一举扭亏",
                },
                {
                  step: "中国制造魔杖",
                  title: "三斧降本拉升毛利",
                  badge: "高于集团 2.36 个百分点",
                  metric: "汽车毛利率 14.14%",
                  note: "① 中国自动化设备移植欧洲厂；② 连接器自供替代外采；③ 全球集中采铜降本",
                },
                {
                  step: "单车价值量跃升",
                  title: "奇瑞生态 + 域控扩张",
                  badge: "神经→关节→大脑",
                  metric: "年化 ¥650–700 亿",
                  note: "从线束/连接器向智能座舱、智驾域控与高压线束跃迁，消费电子则克制守住零组件主航道",
                },
              ],
            },
          ],
          callout: {
            title: "纯血交叉验证与克制哲学",
            body: "汇聚科技（1729.HK）剥离手机组装干扰后 2026 财年中期营收 HK$100.66 亿（+107.4%）、净利 HK$8.28 亿（+163.9%），直接证实立讯 AI 订单含金量；同时管理层在 AI 眼镜与人形机器人上拒绝盲目烧钱造整机，严守高良率零组件边界。",
            tone: "tip",
          },
        },
        deepDives: [
          {
            "tag": "双增长引擎",
            "prompt": "除了给苹果做代工，立讯的 AI 服务器机柜和汽车线束到底有多大成色？",
            "summary": "核心结论：这两条曲线已经不是 PPT 故事——AI 通讯互联业务 2026 上半年营收冲到 ¥166.09 亿（同比 +49.7%），毛利率 17.29% 明显高于消费电子；汽车线束靠 €5.25 亿抄底德国莱尼，仅用 6 个月就扭亏大赚 +HK$7.23 亿。",
            "points": [
              {
                "label": "AI 机柜全栈：卡位英伟达 GB200 到 Rubin 世代",
                "value": "H1 营收 ¥166.09 亿（毛利率 17.29%）",
                "text": "单机柜需要约 5,000 根 224G/CPC 铜缆，随着机柜功耗从 120kW 迈向 600kW+，立讯在高速铜缆（Optamax）与电源热管理上的单机价值量持续抬升。"
              },
              {
                "label": "汽车线束反超：€5.25 亿买下莱尼半年扭亏",
                "value": "汽车电子年化 ¥650–700 亿",
                "text": "收购德国老牌线束巨头莱尼后迅速完成降本整合，半年内贡献 +HK$7.23 亿盈利，一举帮立讯在汽车电子规模上甩开鸿海等传统代工对手。"
              }
            ]
          }
        ],
      },
      en: {
        title: "Dual Growth Engines: AI Rack Full-Stack BOM & Leoni Auto Turnaround",
        stance: "Track 1 rides NVIDIA GB200→Rubin copper/optics/liquid/power content; Track 2 flips €525M Leoni by +HK$723M into a global Tier-1",
        summary:
          "Luxshare is breaking out of the Apple-only valuation box: AI Comms earns a 17.29% GM validated by pure-play subsidiary Time Interconnect (+164% profit), while Auto scales toward ¥65B–70B annualized.",
        diagram: {
          mode: "flowchart",
          caption: "Dual-Track Expansion: Track 1 NVIDIA AI Rack BOM vs. Track 2 Leoni €525M Turnaround & Chery Tier-1",
          tracks: [
            {
              title: "Track 1: NVIDIA GB200 → GB300 → Rubin AI Rack BOM (2026 H1 ¥16.61B / +49.7% / 17.29% GM)",
              subtitle: "Global AI racks surge 20k → 60k+ units; power jumps 120kW → 600kW+ per rack",
              tone: "core",
              steps: [
                {
                  step: "Copper · Elec",
                  title: "Optamax® 224G / CPC",
                  badge: "Vertical Bare Wire",
                  metric: "~5,000 cables / GB200",
                  note: "Proprietary low-loss bare wire → connectors → assemblies, scaling from 224G DAC to CPC & 448G",
                },
                {
                  step: "Optics · Light",
                  title: "800G / 1.6T → NPO",
                  badge: "Volume Ramp",
                  metric: "3.2T NPO / 12.8T XPO",
                  note: "800G in mature mass production, 1.6T shipping in volume, co-developing near-packaged optics",
                },
                {
                  step: "Liquid · Thermal",
                  title: "Full Cold-Plate Cooling",
                  badge: "+20% BOM / Set",
                  metric: "¥36k–40k+ / system",
                  note: "Full cold plates across GPU/switch/SSD/PSU plus CDU, manifolds, and UQD quick disconnects",
                },
                {
                  step: "Power & Proof",
                  title: "48V PSU + 1729.HK Proof",
                  badge: "Pure-Play Check",
                  metric: "H1 Rev +107% / NI +164%",
                  note: "48V DC bus + BBU qualified; 74.67%-owned Time Interconnect hit HK$0.83B profit on pure AI cables",
                },
              ],
            },
            {
              title: "Track 2: Leoni AG €525M Turnaround + Chery Tier-1 Scaling (2026 H1 ¥32.39B / +274.1% / 14.14% GM)",
              subtitle: "Shortcuts 5–8 year Western OEM qualification; annualized run-rate hits ¥65B–70B",
              tone: "neutral",
              steps: [
                {
                  step: "Jul 2025 Deal",
                  title: "€525M (~¥4.1B) Buyout",
                  badge: "Distressed Entry",
                  metric: "50.1% Leoni + 100% LCS",
                  note: "Instant Tier-1 entry to Mercedes, BMW, VW (>80% global OEMs) with minimal goodwill (¥2.29B)",
                },
                {
                  step: "6M Reversal",
                  title: "Leoni LCS Profit Swing",
                  badge: "+HK$723M Swing",
                  metric: "-HK$598M → +HK$125M",
                  note: "LCS revenue held firm at ~HK$12.0B in 2025 while swinging to +HK$223M pre-tax / +HK$125M net profit",
                },
                {
                  step: "China Lean Play",
                  title: "Three Cost-Down Levers",
                  badge: "+2.36pct vs Group",
                  metric: "14.14% Auto GM",
                  note: "1) China automation into EU plants; 2) In-house connectors; 3) Global centralized copper buying",
                },
                {
                  step: "Content Expansion",
                  title: "Chery + Domain Controllers",
                  badge: "Nerves→Joints→Brain",
                  metric: "¥65B–70B Annualized",
                  note: "Expanding from harnesses to connectors, HV cables & cockpit/ADAS domain controllers; disciplined on AI glasses",
                },
              ],
            },
          ],
          callout: {
            title: "Pure-Play Validation & Pragmatic Capital Discipline",
            body: "Free of smartphone assembly noise, Time Interconnect (1729.HK) grew FY26 H1 revenue +107.4% to HK$10.07B and net profit +163.9% to HK$0.83B—confirming real overseas AI demand. Meanwhile management avoided cash-burning bets on standalone AI glasses or humanoid robots.",
            tone: "tip",
          },
        },
      },
    },
    {
      id: "cash-audit",
      released: true,
      layout: "chart",
      chart: "combo",
      source: "立讯精密 2024–2026 各期财报现金流量表与资产负债表、H 股招股配发结果公告",
      zh: {
        title: "财务排雷：OCF 三年连降、千亿短债与 0.67x 流动性警报",
        stance: "全报告最高优先级红灯：DIO +8 天、DSO +12 天多锁 ~¥220 亿营运资金，硬生生吃光全部 ¥208 亿 H 股募资",
        summary:
          "7 月港股刚募资超 HK$240 亿（约 ¥208 亿），9 月末短期借款却飙升至 ¥1,018.67 亿、9M OCF 转负至 -¥64.34 亿（25Q3 单季 +¥51.36 亿 → 26Q3 骤降至 -¥39.88 亿，同比恶化 -¥91.24 亿）。",
        comboChart: {
          caption: "2025 Q1 – 2026 Q3 单季经营现金流 OCF（柱）与年内累计 OCF 走势（线）（单位：人民币亿元）",
          categories: ["25Q1", "25Q2", "25Q3", "25Q4", "26Q1", "26Q2", "26Q3"],
          barName: "单季 OCF（亿元）",
          barValues: [-66.92, 50.34, 51.36, 138.47, -70.68, 46.22, -39.88],
          barSuffix: " 亿",
          lineName: "当年累计 OCF（亿元）",
          lineValues: [-66.92, -16.58, 34.78, 173.25, -70.68, -24.46, -64.34],
          lineSuffix: " 亿",
        },
        appendix: {
          title: "展开核对：2026 Q3 千亿短债、DIO/DSO 吸金黑洞、外汇错配与 2027.01.09 解禁账本",
          intro: "穿透 2026 三季报资产负债表与现金周期，定位“募资 ¥208 亿却依然缺钱”的五大法医证据：",
          items: [
            { label: "千亿短债与 0.67x 现金短债比", value: "短债 ¥1,018.67 亿（+69.4%）", note: "货币资金 ¥681.14 亿（+交易性金融资产 ¥125.82 亿 = 广义 ¥806.96 亿）；总有息负债 ¥1,434.73 亿（净负债 ¥627.77 亿），资产负债率 65.64%，现金短债比从 1.02x 跌至 0.67x（广义 0.72x）。" },
            { label: "DIO +8d / DSO +12d = ~¥220 亿现金黑洞", value: "9M FCF -¥212.73 亿", note: "存货 ¥657.91 亿（+55.4%，DIO 45.94d→~54d）、应收 ¥690.73 亿（+42.6%，DSO 37.54d→~49–50d），现金周期拉长 20 天多占 ~¥220 亿（存货+应收净增 ¥440.8 亿 − 应付净增 ¥179.3 亿 ≈ ¥261 亿净营运资金黑洞），叠加上半年/前三季 CapEx ¥148.39 亿。" },
            { label: "2026 Q4 生死线大考", value: "需回款 ≥ +¥260 亿", note: "9M OCF 三年连降（2024 +¥66.75 亿 → 2025 +¥34.78 亿 → 2026 -¥64.34 亿）；2025 Q4 回款已从 2024 Q4 的 ¥204.42 亿缩水至 ¥138.47 亿（-32%）。若 2026 全年 OCF 跌破 ¥100 亿将直接触发止损红线！" },
            { label: "外汇套保会计错配（已排雷）", value: "¥19.86 亿 vs ¥12.97 亿", note: "2026 H1 汇兑损失 ¥19.86 亿计入财务费用（压扣非），衍生品套保收益 ¥12.97 亿计入非经常性；加回后 H1 真实核心净利 ¥72.59 亿（~+19%）。" },
            { label: "2027.01.09 H 股基石巨额解禁", value: "HK$117.54 亿（~47% 流通盘）", note: "28 家基石（淡马锡、GIC、ADIA、高瓴、景林、腾讯）以 HK$63.28 认购 $15 亿（约 1.86 亿股），当前浮亏 -28.4%，解禁前后情绪砸盘易出左侧买点。" },
          ],
        },
        footnotes: [
          { id: "1", text: "2026 Q3 短期借款暴增亦含部分境内外利差/汇兑自然对冲与 2026.11.03 现金兑付 ¥32.12 亿到期转债准备。" },
        ],
      },
      en: {
        title: "Forensic Cash Audit: 3-Year OCF Slide, ¥102B Short Debt & 0.67x Liquidity",
        stance: "Top red flag: DIO (+8d) + DSO (+12d) locked up ~¥22.0B in working capital—swallowing the entire ¥20.8B H-share IPO proceeds",
        summary:
          "Just two months after raising >HK$24B (~¥20.8B) in Hong Kong, short-term debt surged to ¥101.87B and 9M OCF swung to -¥6.43B as Q3 OCF deteriorated by -¥9.12B YoY (+¥5.14B in 25Q3 → -¥3.99B in 26Q3).",
        comboChart: {
          caption: "Quarterly OCF (Bars) vs. Cumulative YTD OCF (Line), 25Q1–26Q3 (RMB Billions)",
          categories: ["25Q1", "25Q2", "25Q3", "25Q4", "26Q1", "26Q2", "26Q3"],
          barName: "Quarterly OCF (¥B)",
          barValues: [-6.69, 5.03, 5.14, 13.85, -7.07, 4.62, -3.99],
          barSuffix: "B",
          lineName: "YTD Cumulative OCF (¥B)",
          lineValues: [-6.69, -1.66, 3.48, 17.33, -7.07, -2.45, -6.43],
          lineSuffix: "B",
        },
        appendix: {
          title: "Forensic Schedule: ¥101.87B Short Debt, DIO/DSO Drain, FX Mismatch & Jan 9 Unlock",
          intro: "Five balance-sheet & cash-cycle facts explaining why short-term debt jumped right after a ¥20.8B IPO:",
          items: [
            { label: "¥101.87B Short Debt & 0.67x Coverage", value: "ST Debt +69.4% YTD", note: "Cash ¥68.11B (+¥12.58B trading fin. assets = ¥80.70B broad cash) vs ¥143.47B total interest-bearing debt (net debt ¥62.78B, 65.64% debt/assets); cash/ST-debt fell from 1.02x to 0.67x (0.72x broad)." },
            { label: "DIO +8d / DSO +12d = ~¥22B Cash Drain", value: "9M FCF -¥21.27B", note: "Inventory ¥65.79B (+55.4%, DIO 45.94d→~54d) and AR ¥69.07B (+42.6%, DSO 37.54d→~49–50d) added ~20 days to the cash cycle (~¥22B locked up; NWC outflow ~¥26.1B), atop ¥14.84B 9M CapEx." },
            { label: "Q4 2026 Make-or-Break Collection Test", value: "Needs ≥ +¥26.0B Q4 OCF", note: "9M OCF dropped 3 straight years (+¥6.68B → +¥3.48B → -¥6.43B) while Q4 collections shrank -32% YoY in 2025 (¥20.44B → ¥13.85B). FY26 OCF <¥10B triggers our Kill Switch." },
            { label: "FX-Hedge Accounting Mismatch (Cleared)", value: "¥1.99B vs. ¥1.30B", note: "H1 FX losses (¥1.99B) hit recurring profit while ¥1.30B derivative gains sat in non-recurring; adding back restores H1 core growth to ~+19% (¥7.26B)." },
            { label: "Jan 9, 2027 H-Share Cornerstone Unlock", value: "HK$11.75B (~47% float)", note: "28 cornerstones (Temasek, GIC, ADIA, Hillhouse, Greenwoods, Tencent) hold ~186M shares at HK$63.28 (-28.4% underwater); unlock jitters may create a left-side entry." },
          ],
        },
        footnotes: [
          { id: "1", text: "Part of the Q3 short-debt surge also reflects cross-border interest/FX carry arbitrage and prefunding the ¥3.21B Nov 3 convertible-bond redemption." },
        ],
      },
    },
    {
      id: "governance-stress",
      released: true,
      layout: "flow",
      source: "立讯精密 2026 半年报/三季报、H 股增发与回购公告、大宗铜价与关税三档压力测试模型",
      zh: {
        title: "治理稀释账、铜/汇率敏感性与美国关税三档压测",
        stance: "已触发净稀释警报（H 股 +5.39%、A 股回购不注销）；铜涨 +10% 冲击可控，但苹果关税极端压测下 2027E 净利可跌 38%",
        summary:
          "将公司治理稀释、上游铜/汇率敏感性、以及苹果（56.68%）地缘关税风险置于同一因果框架，量化每一道宏观与治理冲击的真实 EPS 边界。",
        flow: {
          caption: "治理稀释 → 要素敏感性 → 关税与大客户三档压测因果链",
          kickers: ["风险敞口", "传导与缓冲", "买方定量冲击"],
          stages: [
            {
              title: "阶段一：H 股 5.4% 净稀释、不注销回购与治理扣分",
              badge: "净稀释通道",
              tone: "warn",
              bottleneck: "2026.07 H 股增发 3.96 亿股（+5.39%），立讯有限持股稀释至 35.27%；H1 股份支付 ¥5.45 亿（+336%）；2025 期权行权价仅 ¥24.99；5 月因收购闻泰未提前申报经营者集中被罚 90 万元。",
              catalyst: "截至 10 月末 A 股耗资 ¥10 亿回购 1,766.54 万股（0.23%）明确用于员工持股/激励（零缩股效应，远逊美的 ¥121 亿全额注销）；股息率仅 ~0.6%；11 月现金兑付 ¥32.12 亿转债避免转股但耗现金。",
              result: "资本扩张期持续净稀释 + 表外立臻/立铠体系关联交易透明度弱，要求估值端保留治理与稀释折价。",
              metric: "H 股稀释 +5.39% · A 股回购注销 0% · 股息率 ~0.6%",
            },
            {
              title: "阶段二：铜价 (+10%/+25%) 与人民币升值 (+5%) 敏感性",
              badge: "要素双变量",
              tone: "mid",
              bottleneck: "并表莱尼与放量 AI 铜缆后，全集团成本中铜及贵金属敞口升至 8%–11%（汽车线束 BOM 占 35%–45%、高速铜缆 25%–35%），外销占比高达 83%–85%。",
              catalyst: "莱尼与大客户线束普遍含铜价联动调价公式（滞后 1–2 季传导 70%–80%）叠加期货套保；汇率端靠 60%–75% 远期结售汇与美元借款对冲（但制造扣非会计错配）。",
              result: "LME 铜涨 +10% 净冲击 2026E 归母 -¥4.5–7.0 亿（EPS -2.3% 至 -3.6%；+25% 逼空冲击 -6.2% 至 -9.0%）；人民币升值 +5% 净冲击 -¥9.0–14.0 亿（EPS -4.6% 至 -7.2%）。",
              metric: "铜 +10% → EPS -2.3%~-3.6% · RMB +5% → -4.6%~-7.2%",
            },
            {
              title: "阶段三：美国关税与苹果（56.68%）三档压力测试",
              badge: "地缘硬边界",
              tone: "long",
              bottleneck: "虽已由 >75% 降至 56.68%（2025 销售额 ¥1,883.81 亿），苹果仍是利润基石；虽按 FOB 交付由品牌担名义关税，但仍通过终端涨价压量、压价分摊与产能搬迁传导。",
              catalyst: "越南（AirPods/Watch）+ 墨西哥（USMCA 汽车/AI）+ 欧洲（莱尼）提供缓冲，但印度已止损退出；按 1.35x 制造固定成本去杠杆系数测算对 2027E 基准净利 ¥230 亿冲击。",
              result: "轻度（-15% 苹果/北美）→ 净利 ¥203.6 亿（-11.5%，A 股 P/E 18.5x）；中度（-30%）→ ¥177.2 亿（-23.0%，21.2x）；极端休克（-50%）→ ¥142.0 亿（-38.3%，26.5x）。",
              metric: "2027E 净利：¥230 亿 → ¥203.6 亿 / ¥177.2 亿 / ¥142.0 亿",
            },
          ],
        },
        appendix: {
          title: "展开核对：2026 Q3 筹码结构与 SOTP 隐形资产去重防火墙",
          intro: "前十大股东汇聚长线主权与国家险资，建模必须严守“已并表/已进利润表资产绝不重复加计”铁律：",
          items: [
            { label: "核心筹码锚点（2026 Q3）", value: "实控人 35.27% + 豪华机构", note: "立讯有限 27.32 亿股（35.27%）、北向 5.05 亿股（6.52%）、H 股 3.96 亿股（5.11%）、ADIA、中国人寿、养老金 802、兴全；H 股基石成本 HK$63.28" },
            { label: "严禁重复加计项", value: "汇聚科技 + ¥161 亿长投 + ¥712 亿固资", note: "汇聚科技归母市值 ¥124 亿已全额并表；¥161.03 亿长投的收益已入权益法利润；¥711.71 亿固定资产+在建为经营底座，SOTP 严禁重复相加" },
            { label: "商誉体检（极轻）", value: "仅 ¥22.91 亿（净资产 1.9%）", note: "受益于低溢价抄底莱尼/闻泰，对比美的 ¥311 亿商誉，减值地雷风险极低" },
          ],
        },
      },
      en: {
        title: "Governance Dilution, Commodity Sensitivity & US Tariff Stress Tests",
        stance: "Net-dilution alert triggered (+5.39% H-IPO, zero buyback cancellation); copper +10% is manageable, but extreme Apple tariffs cut 2027E NI by 38%",
        summary:
          "Tracing dilution, copper/FX elasticity, and Apple (56.68%) tariff exposure in one causal chain to bound real downside EPS across governance and macro shocks.",
        flow: {
          caption: "Three-Stage Risk Chain: Dilution → Copper & FX Sensitivity → US Tariff / Apple Stress Test",
          kickers: ["Risk Exposure", "Transmission & Buffer", "Quantified Impact"],
          stages: [
            {
              title: "Stage 1: 5.4% H-Share Net Dilution, Treasury Buyback & Governance",
              badge: "Net Dilution",
              tone: "warn",
              bottleneck: "July 2026 H-IPO issued 396M shares (+5.39%), trimming Luxshare Ltd to 35.27%; H1 SBC surged +336% to ¥0.55B; 2025 options carry a ¥24.99 strike; May 2026 SAMR fined ¥0.9M for Wingtech gun-jumping.",
              catalyst: "¥1.0B A-share buyback (17.67M shares, 0.23%) goes to employee equity plans—zero cancellation (unlike Midea’s ¥12.1B full cancel); ~0.6% dividend yield; Nov 3 ¥3.21B CB cash redemption avoided dilution but spent cash.",
              result: "Ongoing share dilution plus opaque off-balance-sheet Luxcase/Likai related-party ties warrant a structural governance discount.",
              metric: "+5.39% H-IPO dilution · 0% cancelled buyback · ~0.6% yield",
            },
            {
              title: "Stage 2: Copper (+10%/+25%) & RMB (+5%) Bidirectional Sensitivity",
              badge: "Input Elasticity",
              tone: "mid",
              bottleneck: "Post-Leoni and AI copper ramp, copper/precious metals represent 8%–11% of group COGS (35%–45% of auto harness BOM, 25%–35% of AI copper BOM), while exports remain 83%–85%.",
              catalyst: "Leoni & Tier-1 harness contracts feature copper pass-through clauses (70%–80% passed in 1–2 quarters) plus futures hedging; 60%–75% FX forwards + USD debt hedge RMB (at the cost of recurring-profit noise).",
              result: "LME copper +10% hits 2026E net profit by -¥0.45B to -¥0.70B (-2.3% to -3.6% EPS; +25% squeeze: -6.2% to -9.0%); RMB +5% hits -¥0.90B to -¥1.40B (-4.6% to -7.2% EPS).",
              metric: "Copper +10% → -2.3%~-3.6% EPS · RMB +5% → -4.6%~-7.2%",
            },
            {
              title: "Stage 3: US Tariffs & Apple (56.68%) Three-Tier Stress Test",
              badge: "Geopolitical Floor",
              tone: "long",
              bottleneck: "Though diluted from >75% to 56.68% (¥188.38B in FY25), Apple remains the earnings backbone. FOB shipping places nominal tariffs on OEMs, yet tariffs bite via volume drop, price squeeze, and relocation.",
              catalyst: "Vietnam (AirPods/Watch), Mexico (USMCA AI/auto), and Europe (Leoni) buffer duties, though India was exited; applying a 1.35x fixed-cost deleverage factor to 2027E Base net profit (¥23.0B):",
              result: "Mild (-15% Apple/NA) → ¥20.36B (-11.5%, 18.5x A-share P/E); Moderate (-30%) → ¥17.72B (-23.0%, 21.2x); Extreme (-50%) → ¥14.20B (-38.3%, 26.5x).",
              metric: "2027E NI: ¥23.0B → ¥20.36B (-15%) / ¥17.72B (-30%) / ¥14.20B (-50%)",
            },
          ],
        },
        appendix: {
          title: "Shareholder Base & SOTP Asset Deduplication Firewall (Q3 2026)",
          intro: "Institutional backing is strong, and valuation enforces strict zero double-counting rules:",
          items: [
            { label: "Core Ownership (Q3 2026)", value: "35.27% Founder + Sovereigns", note: "Luxshare Ltd 2.732B shares (35.27%), Northbound 6.52%, H-share HKSCC 5.11%, ADIA, China Life, Pension 802, Xingquan; H-cornerstones anchored at HK$63.28" },
            { label: "Strictly Excluded from Add-Backs", value: "1729.HK + ¥16.1B Assoc + ¥71.2B PP&E", note: "Time Interconnect (¥12.4B attributable cap) is consolidated; ¥16.10B LT equity income is in NI; ¥71.17B PP&E+CIP are operating assets—never double-count" },
            { label: "Goodwill Audit (Ultra-Light)", value: "Only ¥2.29B (1.9% of Equity)", note: "Distressed Leoni/Wingtech pricing kept goodwill tiny vs Midea’s ¥31.1B—negligible write-down risk" },
          ],
        },
      },
    },
    {
      id: "valuation",
      released: true,
      layout: "scenarios",
      source: "立讯精密 2027E 去重权益 SOTP、三情景敏感性矩阵与 CIO 跨市场建仓手册（总股本 77.47 亿股，基准价 ¥48.50 / HK$45.28）",
      zh: {
        title: "去重 SOTP、三情景标尺、CIO 跨市场手册与 6 大 KPI",
        stance: "去重 SOTP 合理市值 ¥4,072 亿（A ¥52.56 / H HK$55.26）；基准情景 H 股空间 +24.1%，乐观冲刺 HK$80.87（+78.6%）",
        summary:
          "以 2027E 基准归母净利 ¥230.0 亿（EPS ¥2.97）做严格去重权益 SOTP，并结合 2027.01.09 H 股解禁与 2026 年报 OCF 生死线，输出跨市场排位（鸿海 → 立讯 H → 汇聚科技）与 6 项季度盯盘仪表盘。",
        formula: {
          title: "去重权益口径分部加总公式（Equity SOTP · 锚定 2027E ¥230.0 亿）",
          expression: "V_Equity = Σ(NI_i,2027E × PE_i) + NI_Assoc,2027E × PE_Assoc = ¥4,072 亿（综合 17.7x）",
          variables: [
            { symbol: "消费电子 (14.0x)", meaning: "并表主业剔除联营（2027E 营收 ¥2,950 亿，归母 ¥88.0 亿）", value: "¥1,232 亿" },
            { symbol: "表外联营 (12.0x)", meaning: "立臻/奇瑞系权益分润 ¥52.0 亿（透明度弱打 85 折）", value: "¥624 亿" },
            { symbol: "汽车电子 (20.0x)", meaning: "莱尼整合+域控（扣 49.9% 少数股东后归母 ¥38.0 亿）", value: "¥760 亿" },
            { symbol: "AI 通讯 (28.0x)", meaning: "224G 铜缆/光模块/液冷 ¥52.0 亿（较安费诺 34x 折让 18%）", value: "¥1,456 亿" },
          ],
          note: "高负债利息已在归母净利 NI 中全额扣除，杠杆与表外风险通过压低倍数体现，严禁重复扣减净负债或重复加计汇聚科技/长期股权投资；对应每股合理价值 A 股 ¥52.56（+8.4%）、H 股 HK$55.26（+22.0%，按 10% 折价 ÷ 0.856 汇率）。",
        },
        scenarios: {
          caption: "12 个月维度 A 股目标价区间标尺（锚定现价 ¥48.50，同步换算 H 股 HK$45.28 赔率，总股本 77.47 亿股）",
          cards: [
            {
              tag: "乐观情景 Bull",
              title: "AI 224G 铜缆+液冷超预期，触发“中国安费诺”重估",
              headline: "¥75.25 / HK$80.87",
              tone: "bull",
              range: {
                min: 68,
                max: 80,
                scaleMax: 90,
                baseline: 48.5,
                baselineLabel: "A 现价 ¥48.50",
                unit: "¥",
              },
              metrics: [
                { label: "2027E 归母净利", value: "¥265 亿" },
                { label: "综合目标 P/E", value: "22.0x" },
                { label: "合理总市值", value: "¥5,830 亿" },
                { label: "A / H 股上行空间", value: "+55.2% / +78.6%" },
              ],
              premise: "NVIDIA GB300/Rubin 铜缆与全冷板液冷放量超预期，通讯毛利率破 20%+，A/H 折价收敛至 8%。",
              verdict: "戴维斯双击，H 股凭低基数与折价收敛弹性高达 +78.6%。",
            },
            {
              tag: "基准情景 Base",
              title: "去重 SOTP 中枢，OCF 回正修复估值",
              headline: "¥53.44 / HK$56.19",
              tone: "base",
              range: {
                min: 48,
                max: 59,
                scaleMax: 90,
                baseline: 48.5,
                baselineLabel: "A 现价 ¥48.50",
                unit: "¥",
              },
              metrics: [
                { label: "2027E 归母净利", value: "¥230 亿" },
                { label: "综合目标 P/E", value: "18.0x" },
                { label: "合理总市值", value: "¥4,140 亿" },
                { label: "A / H 股上行空间", value: "+10.2% / +24.1%" },
              ],
              premise: "消费电子稳增 +8%，莱尼全年盈利提质，AI 通讯 +45% 兑现，2026 全年 OCF 强回正 >¥200 亿，A/H 折价 10%。",
              verdict: "A 股仅 +10% 鸡肋空间，但 H 股折价带来 +24.1% 清晰修复赔率。",
            },
            {
              tag: "悲观情景 Bear",
              title: "美高关税冲击 + Q4 现金流未修复，按纯代工杀估值",
              headline: "¥34.34 / HK$34.10",
              tone: "bear",
              range: {
                min: 30,
                max: 39,
                scaleMax: 90,
                baseline: 48.5,
                baselineLabel: "A 现价 ¥48.50",
                unit: "¥",
              },
              metrics: [
                { label: "2027E 归母净利", value: "¥190 亿" },
                { label: "综合目标 P/E", value: "14.0x" },
                { label: "合理总市值", value: "¥2,660 亿" },
                { label: "A / H 股潜在回撤", value: "-29.2% / -24.7%" },
              ],
              premise: "美国高关税压制苹果销量 -15%，AI 铜缆增速放缓，2026 全年 OCF 跌破百亿且 A/H 折价维持 15%。",
              verdict: "估值回归传统代工 14x，触发止损红线 必须果断止损。",
            },
          ],
          gauges: {
            title: "每季财报必看 6 项核心 KPI 跟踪仪表盘",
            items: [
              { index: "01", label: "现金造血与短债比", signal: "2026 Q4 需回款 ≥¥260 亿推全年 OCF >¥200 亿；红线：<¥100 亿或短债比 <0.60x" },
              { index: "02", label: "AI 通讯增速与毛利", signal: "锚定营收 >35%、毛利 >17% 并交叉跟踪 1729.HK；红线：<+20% 或毛利 <15%" },
              { index: "03", label: "莱尼内生增速与毛利", signal: "并表满一年后汽车毛利守住 >14%；红线：连两季 <12% 或莱尼年亏 >¥10 亿" },
              { index: "04", label: "表外联营与少数股东", signal: "盯防联营收益/营业利润 >30% 警戒线与 8%–10% 少数股东分流；红线：单季骤降 >40%" },
              { index: "05", label: "还原套保真实扣非", signal: "按「扣非净利 + 衍生品套保收益 − 异常汇兑」核验主业真实增速" },
              { index: "06", label: "A/H 折价与解禁承接", signal: "紧盯 2027.01.09 HK$117.54 亿基石解禁后南向资金与折价收敛节奏" },
            ],
          },
        },
        appendix: {
          title: "展开核对：CIO 跨市场建仓手册、伟大公司 6 基因（19.0/30）与五大止损红线",
          intro: "跨市场比价优先于单一标的死扛；同时客观界定立讯 5 年 1.8x–2.2x 制造复利定位与无条件止损红线：",
          items: [
            { label: "🥇 鸿海精密 (2317.TW) · NT$218", value: "13.5x TTM · 买点 NT$195–215", note: "跨市场性价比之王：-13% 母子倒挂，相当于打 87 折买工业富联并白送 iPhone 帝国，防御+AI 首选压舱石" },
            { label: "🥈 立讯 H 股 (02475.HK) · HK$45.28", value: "13.1x 27E · 买点 HK$39–44", note: "三阶段建仓：30% 底仓博 2027.01.09 解禁前错杀（HK$40–43）→ 40% 解禁企稳加仓 → 30% 待 2027.04 年报 OCF >¥200 亿决胜" },
            { label: "🥉 汇聚科技 (1729.HK) & A 股对照", value: "1729.HK ~14x · A 股 ¥40–44", note: "汇聚科技（HK$8.58，H1 净利 +164%）适合 ≤5% 锋利卫星仓；工业富联 ¥38–42 替代鸿海；立讯 A 股溢价 +25.1% 切忌追高" },
            { label: "伟大公司 6 基因评分（19.0 / 30）", value: "B-/C+ 制造型复利选手", note: "多幕 S 曲线 4.5 + 创始执行力 4.5 + 成本能力 3.0 + 终局赔率 3.0（5 年看 ¥6,500–8,000 亿）+ 经营杠杆 2.5 + 生态锁死 1.5（软硬生态缺位难成 10x）" },
            { label: "五大无条件止损红线 与 10x 雷达", value: "触发即清仓 / 顺藤摸瓜", note: "五大红线：FY26 OCF <¥100 亿、通讯增速 <20%/毛利 <15%、汽车毛利连两季 <12%、消费电子单季毛利 <9%、联营收益骤降 >40%。产业链 10x 雷达：汇聚科技、Credo（CRDO.O）、安费诺/CPO 硅光引擎" },
          ],
        },
      },
      en: {
        title: "Deduplicated SOTP, Scenario Ruler, CIO Playbook & 6 Quarterly KPIs",
        stance: "Deduplicated SOTP fair value ¥407.2B (A ¥52.56 / H HK$55.26); Base offers +24.1% in H-shares, Bull +78.6% to HK$80.87",
        summary:
          "Anchored on 2027E Base net profit of ¥23.0B (EPS ¥2.97), deduplicated Equity SOTP pairs with the Jan 9, 2027 unlock and FY26 OCF litmus test to drive a cross-market CIO playbook (Hon Hai → Luxshare H → Time Interconnect).",
        formula: {
          title: "Deduplicated Equity SOTP Formula (Anchored to 2027E ¥23.0B Net Profit)",
          expression: "V_Equity = Σ(NI_i,2027E × PE_i) + NI_Assoc,2027E × PE_Assoc = ¥407.2B (17.7x Blended)",
          variables: [
            { symbol: "CE (14.0x)", meaning: "Consolidated Consumer Electronics ex-associates (¥295B rev, ¥8.8B NI)", value: "¥123.2B" },
            { symbol: "Assoc (12.0x)", meaning: "Off-balance-sheet Luxcase/Chery equity income ¥5.2B (15% opacity haircut)", value: "¥62.4B" },
            { symbol: "Auto (20.0x)", meaning: "Leoni + domain controllers (¥3.8B NI net of 49.9% Leoni minority)", value: "¥76.0B" },
            { symbol: "AI Comms (28.0x)", meaning: "224G copper/optics/liquid cooling ¥5.2B NI (18% discount to APH 34x)", value: "¥145.6B" },
          ],
          note: "Debt interest is already expensed inside NI and balance-sheet risk is priced via compressed multiples—never double-deduct net debt or double-add Time Interconnect / LT equity stakes. Implied fair value: A-share ¥52.56 (+8.4%), H-share HK$55.26 (+22.0% at 10% AH discount & 0.856 FX).",
        },
        scenarios: {
          caption: "12-Month A-Share Target Price Ruler (Anchored to ¥48.50; paired with H-Share HK$45.28 targets on 7.747B shares)",
          cards: [
            {
              tag: "Bull Case",
              title: "AI 224G copper + liquid beat sparks 'China Amphenol' re-rating",
              headline: "¥75.25 / HK$80.87",
              tone: "bull",
              range: {
                min: 68,
                max: 80,
                scaleMax: 90,
                baseline: 48.5,
                baselineLabel: "Spot ¥48.50",
                unit: "¥",
              },
              metrics: [
                { label: "2027E Net Profit", value: "¥26.5B" },
                { label: "Blended Target P/E", value: "22.0x" },
                { label: "Fair Market Cap", value: "¥583.0B" },
                { label: "A / H-Share Upside", value: "+55.2% / +78.6%" },
              ],
              premise: "NVIDIA GB300/Rubin copper & full cold-plate liquid cooling beat; Comms GM tops 20%+; AH discount narrows to 8%.",
              verdict: "Earnings + multiple expansion drives +78.6% upside in H-shares.",
            },
            {
              tag: "Base Case",
              title: "Deduplicated SOTP core as Q4 OCF recovery clears liquidity fear",
              headline: "¥53.44 / HK$56.19",
              tone: "base",
              range: {
                min: 48,
                max: 59,
                scaleMax: 90,
                baseline: 48.5,
                baselineLabel: "Spot ¥48.50",
                unit: "¥",
              },
              metrics: [
                { label: "2027E Net Profit", value: "¥23.0B" },
                { label: "Blended Target P/E", value: "18.0x" },
                { label: "Fair Market Cap", value: "¥414.0B" },
                { label: "A / H-Share Upside", value: "+10.2% / +24.1%" },
              ],
              premise: "CE +8%, full-year Leoni profit uplift, AI Comms +45%, FY26 OCF rebounds >¥20B, AH discount narrows to 10%.",
              verdict: "Modest +10.2% in A-shares, but a crisp +24.1% re-rating trade in H-shares.",
            },
            {
              tag: "Bear Case",
              title: "US tariff shock + broken Q4 OCF compresses multiple to pure EMS",
              headline: "¥34.34 / HK$34.10",
              tone: "bear",
              range: {
                min: 30,
                max: 39,
                scaleMax: 90,
                baseline: 48.5,
                baselineLabel: "Spot ¥48.50",
                unit: "¥",
              },
              metrics: [
                { label: "2027E Net Profit", value: "¥19.0B" },
                { label: "Blended Target P/E", value: "14.0x" },
                { label: "Fair Market Cap", value: "¥266.0B" },
                { label: "A / H-Share Downside", value: "-29.2% / -24.7%" },
              ],
              premise: "US tariffs cut Apple volume -15%, AI copper slows, FY26 OCF stays <¥10B, AH discount stays wide at 15%.",
              verdict: "De-rates to 14x legacy assembly; triggers hard Kill Switch exit.",
            },
          ],
          gauges: {
            title: "6 Mandatory Quarterly KPI Tracking Gauges",
            items: [
              { index: "01", label: "OCF & Cash/ST-Debt", signal: "Q4 needs ≥¥26B to lift FY26 OCF >¥20B; Kill Switch: <¥10B or <0.60x" },
              { index: "02", label: "AI Comms Growth & GM", signal: "Track >35% rev YoY, >17% GM & 1729.HK cross-check; Kill Switch: <20% or <15% GM" },
              { index: "03", label: "Leoni Organic Growth/GM", signal: "Hold Auto GM >14% post-1yr anniversary; Kill Switch: <12% for 2Q or >¥1B loss" },
              { index: "04", label: "Associate & Minority %", signal: "Watch Assoc/OP >30% ceiling & 8%–10% minority drag; Kill Switch: >40% quarterly drop" },
              { index: "05", label: "Hedged Core Recurring", signal: "Add back FX derivative gains minus FX spikes to track true core profit" },
              { index: "06", label: "A/H Discount & Unlock", signal: "Monitor Southbound inflows & discount convergence post-Jan 9, 2027 unlock" },
            ],
          },
        },
        appendix: {
          title: "CIO Cross-Market Playbook, 6-Gene Score (19.0/30) & 5 Kill Switches",
          intro: "Cross-market relative value beats single-ticker inertia, anchored by strict sizing and exit rules:",
          items: [
            { label: "🥇 Hon Hai (2317.TW) · NT$218", value: "13.5x TTM · Buy NT$195–215", note: "Top cross-market value: -13% negative stub buys FII at 13% off with the iPhone empire free; superior OPM & yield" },
            { label: "🥈 Luxshare H (02475.HK) · HK$45.28", value: "13.1x 27E · Buy HK$39–44", note: "3-tranche plan: 30% pre-Jan 9 unlock dip (HK$40–43) → 40% post-unlock stabilization → 30% on Apr 2027 FY26 OCF >¥20B proof" },
            { label: "🥉 Time Interconnect (1729.HK) & A-Share", value: "1729.HK ~14x · A ¥40–44", note: "1729.HK (HK$8.58, H1 NI +164%) fits ≤5% high-beta AI copper sleeve; FII ¥38–42 if no Taiwan access; do not chase Luxshare A (+25.1% premium)" },
            { label: "Great Company 6-Gene Score (19.0 / 30)", value: "B-/C+ Mfg Compounder", note: "Multi-Act TAM 4.5 + Founder Execution 4.5 + Cost Cliff 3.0 + 5Y Payoff 3.0 (¥650B–800B = 1.8x–2.2x) + Op Leverage 2.5 + Ecosystem Lock-In 1.5 (not a 10x asset)" },
            { label: "5 Hard Kill Switches & Adjacent 10x Radar", value: "Exit Triggers / Next Ideas", note: "Kill Switches: FY26 OCF <¥10B, Comms <20% / <15% GM, Auto GM <12% (2Q), CE GM <9%, Assoc NI -40%. 10x Radar: 1729.HK, Credo (CRDO.O), APH / CPO-SiPh" },
          ],
        },
      },
    },
  ],
};
