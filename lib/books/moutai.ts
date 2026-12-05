import type { Book } from "../types";

export const moutaiBook: Book = {
  id: "moutai",
  shelf: "company",
  updated: "2026-12-03",
  frame: {
    zh: {
      title: "读茅台先抓这三问（2026Q3 买方版）",
      points: [
        "全行业暴跌时为何唯独茅台 Q3 转正：i茅台暴增 361%、直销占比升至 56.4%，把外部渠道厚利收回了利润表。",
        "合同负债暴跌 74% 是需求崩塌吗：不是，核心是批发迁往实时直销 + 代售保证金转入其他应付款。",
        "出海能不能扛起估值：9M26 国外仅 16.4 亿（占比 1.25%），仍是免费期权；当下定价锚是 75%–79% 类债高分红 + B 类压舱石。",
      ],
    },
    en: {
      title: "Three buy-side questions on Moutai (Q3 2026)",
      points: [
        "Why Moutai alone turned positive in Q3 amid a sector rout: iMoutai surged +361%, lifting direct sales to 56.4% and reclaiming distributor margin.",
        "Does a −74% drop in contract liabilities mean demand collapsed: no—wholesale migrated to real-time direct sales and consignment deposits shifted to other payables.",
        "Can overseas carry the multiple: 9M26 overseas was just RMB 1.64 bn (1.25% share)—a free option; the real anchor is 75%–79% bond-like dividends.",
      ],
    },
  },
  zh: {
    title: "贵州茅台：渠道收权与类债复利",
    stance: "B 类现金牛压舱石 · 2026Q3 行业寒冬唯一转正",
    blurb: "10 章全量升级：9M26 零差额勾稽、多轨价盘飞轮、国内外烈酒对标、合同负债与 2060 亿现金池排雷、双轨估值与 Kill Switch 红线。",
  },
  en: {
    title: "Kweichow Moutai: Direct-Channel Reclaim & Bond-Like Compounding",
    stance: "Class-B Cash-Cow Ballast · Only Positive Q3 Growth in Baijiu",
    blurb: "10 upgraded chapters: 9M26 zero-diff bridge, multi-track pricing flywheel, global spirits peer sheet, contract-liability & RMB 206 bn cash-pool audit, dual valuation & Kill Switch.",
  },
  chapters: [
    {
      id: "snapshot",
      released: true,
      layout: "thesis",
      source: "贵州茅台 2025 年报、2026 年三季报及 2026-12-03 行情（股价 ~1,474 元 / 市值 1.84 万亿）",
      zh: {
        title: "核心定调：唯一 Q3 转正与逆向分歧",
        stance: "B 类稳健复利现金牛 · 严禁用成长股逻辑错配",
        summary:
          "截至 2026 年 12 月 3 日，茅台市值约 1.84 万亿元（2026E P/E 22.2x、股息率 3.4%–3.6%）。在五粮液、老窖、汾酒 Q3 净利暴跌 35%–57% 的寒冬中，茅台 Q3 营收 +3.08%、净利 +3.78% 率先转正。",
        points: [
          {
            judge: "逆向分歧一：合同负债骤降 74% 是渠道搬迁而非崩盘",
            contrast: {
              left: "−73.97%",
              leftLabel: "2026Q3 合同负债（80→20.8 亿）",
              right: "+361.4%",
              rightLabel: "9M26 i茅台直营收入（585.6 亿）",
            },
            anchor: "直销占比跃升至 56.36%，传统大商预收款迁往实时 C 端直营，代售保证金转入其他应付款。",
            so: "机械盯合同负债会错杀基本面；真实阿尔法来自每瓶 270–370 元渠道厚利回流上市公司。",
          },
          {
            judge: "逆向分歧二：批价 1,700 元是金融去杠杆完成，而非品牌失效",
            contrast: {
              left: "1,690–1,740",
              leftLabel: "2026.12 飞天散瓶批价（元）",
              right: "1,700–1,740",
              rightLabel: "飞天原箱批价（元）",
            },
            anchor: "原箱与散瓶价差几乎归零，说明囤货炒作盘已基本出清；对比 1,369 元新合同价仍有 ~24% 顺价毛利。",
            so: "当次高端名酒全面倒挂时，茅台仍有厚实的渠道顺价安全垫。",
          },
          {
            judge: "组合定位：B 类现金牛压舱石，出海按零溢价期权定价",
            contrast: {
              left: "320.02 亿",
              leftLabel: "2026 中期分红（创历史新高）",
              right: "1.25%",
              rightLabel: "9M26 海外收入占比（16.4 亿）",
            },
            anchor: "2025 分红 650.33 亿（79%），2026 中期每股派 25.60 元，叠加注销式回购，综合股东回报率 3.6%–3.9%。",
            so: "此刻 1,474 元赚 8%–9% 年化类债复利；左侧高赔率击球区在 1,200–1,300 元（股息率 >4.1%）。",
          },
        ],
      },
      en: {
        title: "Executive Thesis: Lone Q3 Positive & Variant Perception",
        stance: "Class-B Cash-Cow Ballast · Do Not Price as a Growth Stock",
        summary:
          "As of Dec 3, 2026, Moutai trades at ~RMB 1.84T market cap (22.2x 2026E P/E, 3.4%–3.6% yield). While Wuliangye, Luzhou Laojiao, and Fenjiu saw Q3 net profit plunge 35%–57%, Moutai turned positive (+3.08% rev / +3.78% net).",
        points: [
          {
            judge: "Variant #1: −74% contract liabilities is channel migration, not collapse",
            contrast: {
              left: "−73.97%",
              leftLabel: "Q3 2026 contract liabilities (8.0→2.1B)",
              right: "+361.4%",
              rightLabel: "9M26 iMoutai direct revenue (58.6B)",
            },
            anchor: "Direct sales jumped to 56.36%; wholesale prepayments moved to real-time DTC and consignment deposits shifted to other payables.",
            so: "Reading contract liabilities mechanically misprices the stock; real alpha is RMB 270–370/bottle of distributor margin reclaimed.",
          },
          {
            judge: "Variant #2: RMB 1,700 wholesale marks financial deleveraging, not brand decay",
            contrast: {
              left: "1,690–1,740",
              leftLabel: "Dec 2026 loose Feitian wholesale (RMB)",
              right: "1,700–1,740",
              rightLabel: "Original-case wholesale (RMB)",
            },
            anchor: "Case-vs-loose spread vanished, showing speculative hoarding cleared out; vs RMB 1,369 contract price, distributors still earn ~24%.",
            so: "While sub-premium peers suffer price inversion, Moutai retains a thick channel margin cushion.",
          },
          {
            judge: "Portfolio role: Class-B ballast; price overseas at $0 premium",
            contrast: {
              left: "RMB 32.0B",
              leftLabel: "2026 interim dividend (record)",
              right: "1.25%",
              rightLabel: "9M26 overseas revenue share (1.64B)",
            },
            anchor: "2025 payout hit RMB 65.03B (79%), plus record 2026 interim RMB 25.60/sh and share cancellations for 3.6%–3.9% total yield.",
            so: "At RMB 1,474 expect ~8%–9% bond-like compounding; high-odds entry zone sits at RMB 1,200–1,300 (>4.1% yield).",
          },
        ],
      },
    },
    {
      id: "bridge",
      released: true,
      layout: "bridge",
      source: "贵州茅台 2026 年三季报合并利润表（9M26 营业总收入严格零差额勾稽）",
      zh: {
        title: "9M26 营业总收入零差额勾稽",
        stance: "茅台酒稳增 2.18%，系列酒企稳，财务公司利息微降",
        summary:
          "2026 前三季度合并营业总收入 1,332.84 亿元（+1.82%），营业利润 889.80 亿元（营业利润率 66.76%），归母净利 644.67 亿元（-0.25%）。税金及附加 207.76 亿（占营收 15.86%）是远超营业成本（136.46 亿）的最大单一成本项。",
        bridge: {
          caption: "2026 前三季度营业总收入零差额拆解（单位：亿元，差额 = 0.00）",
          steps: [
            {
              label: "茅台酒主营",
              value: 112925,
              kind: "base",
              display: "1,129.25 亿",
              note: "同比 +2.18%，占酒类主营 86.27%；9M26 综合毛利率约 89.58%。",
            },
            {
              label: "酱香系列酒",
              value: 17969,
              kind: "add",
              display: "+179.69 亿",
              note: "同比 +0.48%，经历 2025 年 -9.76% 阵痛去库后逐步企稳。",
            },
            {
              label: "其他业务收入",
              value: 77,
              kind: "add",
              display: "+0.77 亿",
              note: "包装材料、酒店及文旅等辅助业务，合计营业收入 1,309.71 亿。",
            },
            {
              label: "财务公司利息收入",
              value: 2313,
              kind: "add",
              display: "+23.13 亿",
              note: "同比 -5.59%，低利率环境下集团财务公司同业存放息差收窄。",
            },
            {
              label: "合并营业总收入",
              value: 133284,
              kind: "total",
              display: "1,332.84 亿",
              note: "1,129.25 + 179.69 + 0.77 + 23.13 = 1,332.84 亿，零差额轧平。",
            },
          ],
        },
      },
      en: {
        title: "9M26 Total Revenue Zero-Diff Reconciliation",
        stance: "Moutai liquor +2.18%, Series stabilizes, finance-co interest dips",
        summary:
          "9M26 total revenue reached RMB 133.28B (+1.82%), operating profit RMB 88.98B (66.76% OPM), and net profit RMB 64.47B (−0.25%). Taxes & surcharges of RMB 20.78B (15.86% of rev) exceed COGS (RMB 13.65B) by 1.52x.",
        bridge: {
          caption: "9M26 consolidated total revenue bridge (RMB bn, zero-diff = 0.00)",
          steps: [
            {
              label: "Moutai Liquor",
              value: 112925,
              kind: "base",
              display: "112.93B",
              note: "+2.18% YoY, 86.27% of liquor sales; blended GM ~89.58%.",
            },
            {
              label: "Series Liquor",
              value: 17969,
              kind: "add",
              display: "+17.97B",
              note: "+0.48% YoY, stabilizing after a −9.76% destocking year in 2025.",
            },
            {
              label: "Other Operating",
              value: 77,
              kind: "add",
              display: "+0.08B",
              note: "Packaging & hospitality; operating revenue totals RMB 130.97B.",
            },
            {
              label: "Finance-Co Interest",
              value: 2313,
              kind: "add",
              display: "+2.31B",
              note: "−5.59% YoY as lower China rates compress interbank deposit yields.",
            },
            {
              label: "Total Revenue",
              value: 133284,
              kind: "total",
              display: "133.28B",
              note: "112.925 + 17.969 + 0.077 + 2.313 = 133.284B (exact zero-diff).",
            },
          ],
        },
      },
    },
    {
      id: "flywheel",
      released: true,
      layout: "diagram",
      source: "贵州茅台 2026 三季报及 2026 多轨市场化价格体系公开披露",
      zh: {
        title: "商业飞轮：2026 多轨价盘与渠道直营重构",
        stance: "把外部渠道 270–370 元/瓶的差价直接收回上市公司",
        summary:
          "2026 年茅台放弃僵化行政控价，推出“多轨并行”市场化价格体系，并将大量传统批发配额迁入 i茅台与自营门店，构成全行业独一无二的逆周期利润引擎。",
        diagram: {
          mode: "architecture",
          caption: "茅台“产区稀缺 → 多轨直营 → 现金回报”四层飞轮拓扑",
          groups: [
            {
              title: "物理供给壁垒",
              subtitle: "时间复利与不可复制产区",
              tone: "core",
              nodes: [
                {
                  title: "赤水河核心产区",
                  badge: "不可复制",
                  metric: "93.5% 毛利率",
                  note: "独特微生物群落与工艺锁死高端酱香供给天花板。",
                },
                {
                  title: "5 年陈酿基酒库",
                  badge: "成本计价",
                  metric: "613.91 亿存货",
                  note: "按 90%+ 毛利折算对应未来逾 6,000 亿潜在成品酒收入。",
                },
              ],
            },
            {
              title: "2026 多轨市场化定价",
              subtitle: "尊重供需，贴近市场批价",
              tone: "growth",
              nodes: [
                {
                  title: "合同出厂价",
                  badge: "年内上调",
                  metric: "1,369 元/瓶",
                  note: "由 1,169→1,269→1,369 元，仍为渠道留出 ~24% 顺价利润。",
                },
                {
                  title: "i茅台直营零售",
                  badge: "核心引擎",
                  metric: "1,639 元/瓶",
                  note: "较合同价单瓶多赚 270 元，9M26 狂揽 585.62 亿（+361%）。",
                },
                {
                  title: "自营门店 & 批价",
                  badge: "动态锚点",
                  metric: "1,690–1,766 元",
                  note: "自营店 1,719–1,766 元紧贴 1,690–1,740 元批价，挤压黄牛套利。",
                },
              ],
            },
            {
              title: "利润回流与股东回报",
              subtitle: "轻资本高 FCF 机器",
              tone: "capital",
              nodes: [
                {
                  title: "直销占比过半",
                  badge: "渠道收权",
                  metric: "56.36%",
                  note: "9M26 直销 737.74 亿（+32.8%），批发 571.20 亿（-21.6%）。",
                },
                {
                  title: "极轻 CapEx + 高分红",
                  badge: "类债现金牛",
                  metric: "75%–79% 分红",
                  note: "9M26 CapEx 仅 14.5 亿，轻松覆盖 650 亿+ 年度现金分红。",
                },
              ],
            },
          ],
          relations: [
            { from: "5 年基酒库", to: "多轨市场化定价", label: "稀缺供给托底顺价", tone: "good" },
            { from: "传统批发 1,369 元", to: "i茅台 1,639 元", label: "单瓶利润回流 +270 元", tone: "good" },
            { from: "75%–79% 高分红", to: "注销式真缩股", label: "年化 3.6%–3.9% 股东回报", tone: "neutral" },
          ],
          callout: {
            title: "核心算账：为何单季增速能逆势转正",
            body: "每将 1 瓶飞天从批发（1,369 元）迁至 i茅台（1,639 元）或自营店（~1,740 元），几乎不增加 60 元以内的酿造成本，边际净利率极高。这是 9M26 抵消传统批发 -21.6% 下滑的真正秘密。",
            tone: "tip",
          },
        },
      },
      en: {
        title: "Business Flywheel: 2026 Multi-Track Pricing & Direct Shift",
        stance: "Reclaiming RMB 270–370/bottle of middleman margin onto the P&L",
        summary:
          "In 2026 Moutai replaced rigid price ceilings with a dynamic multi-track pricing system, migrating wholesale quotas into iMoutai and self-run stores to drive counter-cyclical profit resilience.",
        diagram: {
          mode: "architecture",
          caption: "Moutai's four-layer flywheel: Scarcity → Multi-Track DTC → Shareholder Yield",
          groups: [
            {
              title: "Physical Supply Moat",
              subtitle: "Time compounding & terroir",
              tone: "core",
              nodes: [
                {
                  title: "Chishui River Terroir",
                  badge: "Irreplaceable",
                  metric: "93.5% GM",
                  note: "Unique microflora caps ultra-premium sauce-aroma supply.",
                },
                {
                  title: "5-Year Base Liquor Vault",
                  badge: "At Cost",
                  metric: "RMB 61.4B Inv.",
                  note: "At 90%+ GM, implies RMB 600B+ in future finished-liquor revenue.",
                },
              ],
            },
            {
              title: "2026 Multi-Track Pricing",
              subtitle: "Market-aligned price ladder",
              tone: "growth",
              nodes: [
                {
                  title: "Contract Wholesale",
                  badge: "Raised",
                  metric: "RMB 1,369",
                  note: "Stepped up 1,169→1,269→1,369, leaving ~24% distributor margin.",
                },
                {
                  title: "iMoutai Direct App",
                  badge: "Growth Engine",
                  metric: "RMB 1,639",
                  note: "+RMB 270/bottle uplift vs wholesale; 9M26 hit RMB 58.6B (+361%).",
                },
                {
                  title: "Self-Run & Spot",
                  badge: "Market Anchor",
                  metric: "RMB 1,690–1,766",
                  note: "Self-run stores track spot wholesale closely, squeezing scalpers.",
                },
              ],
            },
            {
              title: "Margin Reclaim & Payouts",
              subtitle: "Asset-light FCF engine",
              tone: "capital",
              nodes: [
                {
                  title: "Direct Share >50%",
                  badge: "Control",
                  metric: "56.36%",
                  note: "9M26 direct RMB 73.8B (+32.8%) vs wholesale RMB 57.1B (−21.6%).",
                },
                {
                  title: "Tiny CapEx + High Yield",
                  badge: "Bond-Like",
                  metric: "75%–79% Payout",
                  note: "9M26 CapEx was just RMB 1.45B, easily funding RMB 65B+ dividends.",
                },
              ],
            },
          ],
          relations: [
            { from: "5-Year Base Vault", to: "Multi-Track Pricing", label: "Scarcity floors spot price", tone: "good" },
            { from: "Wholesale RMB 1,369", to: "iMoutai RMB 1,639", label: "+RMB 270/bottle margin capture", tone: "good" },
            { from: "75%–79% Dividend", to: "Share Cancellation", label: "3.6%–3.9% total yield", tone: "neutral" },
          ],
          callout: {
            title: "Unit Economics Behind Q3's Positive Inflection",
            body: "Shifting one Feitian bottle from wholesale (RMB 1,369) to iMoutai (RMB 1,639) adds RMB 270+ in revenue with virtually zero extra brewing cost (<RMB 60/bottle), fully offsetting the −21.6% wholesale drop.",
            tone: "tip",
          },
        },
      },
    },
    {
      id: "peers",
      released: true,
      layout: "sheet",
      source: "各公司 2025 年报、2026 三季报及 2026 年 12 月初公开市值与估值快照",
      zh: {
        title: "同行横向对标：国内四强 + 全球烈酒巨头",
        stance: "全行业深度出清期，茅台盈利含金量与抗压能力断层第一",
        summary:
          "同框对照国内四大名酒与全球烈酒双雄（帝亚吉欧、保乐力加）：茅台营业利润率 66.8% 是全球巨头的 2.3 倍以上，且是 2026Q3 唯一实现单季营收与净利双正增长的白酒龙头。",
        sheet: {
          caption: "国内白酒四强 + 全球烈酒巨头财务与估值同框对标（2026-12）",
          kpis: [
            { label: "茅台 Q3 净利增速", value: "+3.78%", note: "全行业唯一转正", tone: "good" },
            { label: "茅台营业利润率", value: "66.8%", note: "帝亚吉欧的 2.3 倍", tone: "good" },
            { label: "老窖 / 五粮液 Q3 净利", value: "−57% / −48%", note: "次高端控货深度出清", tone: "bad" },
            { label: "保乐力加估值 P/E", value: "11x–14x", note: "全球烈酒成熟期估值警示", tone: "warn" },
          ],
          headers: ["市值（约）", "最新期营收（同比）", "最新期净利（同比）", "盈利能力", "估值 P/E", "分红 / 股息率"],
          rows: [
            {
              label: "贵州茅台",
              sublabel: "600519.SH",
              badge: "唯一转正",
              tone: "good",
              cells: ["1.84 万亿", "9M26 1,310 亿 (+2.0%)\nQ3 +3.1%", "9M26 645 亿 (−0.3%)\nQ3 +3.8%", "GM 89.6%\nOPM 66.8%", "22.2x (26E)", "79% / 3.5%"],
            },
            {
              label: "五粮液",
              sublabel: "000858.SZ",
              badge: "会计调整*",
              tone: "warn",
              cells: ["2,840 亿", "25年 405 亿 (−54.6%)\nQ3 −37.7%", "25年 89.5 亿 (−71.9%)\nQ3 −48.3%", "GM ~79%", "20x–25x", "保底 200 亿"],
            },
            {
              label: "山西汾酒",
              sublabel: "600809.SH",
              badge: "青花控货",
              tone: "warn",
              cells: ["1,725 亿", "9M26 284 亿 (−13.8%)\nQ3 −18.1%", "9M26 83.4 亿 (−26.9%)\nQ3 −34.5%", "GM 74.9%", "16x–18x", "65.4% / ~4.6%"],
            },
            {
              label: "泸州老窖",
              sublabel: "000568.SZ",
              badge: "深度出清",
              tone: "bad",
              cells: ["1,196 亿", "9M26 147 亿 (−36.6%)\nQ3 −37.1%", "9M26 56.7 亿 (−47.3%)\nQ3 −57.0%", "GM 86.6%", "15x–17x", "78.5% / ~7.1%*"],
            },
            {
              label: "帝亚吉欧",
              sublabel: "DEO.US",
              badge: "全球老大",
              tone: "info",
              cells: ["$560 亿 (~4,050 亿)", "FY26 $196.4 亿 (−3.0%)", "去库承压", "EBIT 29.3%", "16x–20x", "股息率 2.0%"],
            },
            {
              label: "保乐力加",
              sublabel: "RI.PA",
              badge: "深度价值",
              tone: "neutral",
              cells: ["€178 亿 (~1,360 亿)", "FY26 €94.0 亿 (−3.9%)", "干邑承压", "EBIT 26–28%", "11x–14x", "股息率 6.7%"],
            },
          ],
          callout: {
            title: "口径排雷注解",
            body: "五粮液 2025 年报因对已打款但仍在监管中的商品收入进行会计差错追溯调整，导致基数大幅下修；泸州老窖 7.1% 为按 2025 分红 85 亿静态测算，2026 净利近腰斩后绝对分红额存在下调风险。",
            tone: "info",
          },
        },
      },
      en: {
        title: "Peer Comp: China's Big Four + Global Spirits Giants",
        stance: "Unmatched margin quality & the lone positive Q3 print in China baijiu",
        summary:
          "Benchmarked against domestic rivals and global peers (Diageo, Pernod Ricard), Moutai's 66.8% OPM is 2.3x global giants, and it is the only major baijiu producer with positive Q3 revenue and profit growth.",
        sheet: {
          caption: "Domestic Baijiu Big Four vs Global Spirits Giants (Dec 2026)",
          kpis: [
            { label: "Moutai Q3 Net YoY", value: "+3.78%", note: "Lone positive peer", tone: "good" },
            { label: "Moutai OPM", value: "66.8%", note: "2.3x Diageo's EBIT%", tone: "good" },
            { label: "Laojiao / WLY Q3", value: "−57% / −48%", note: "Deep destocking", tone: "bad" },
            { label: "Pernod Ricard P/E", value: "11x–14x", note: "Mature multiple anchor", tone: "warn" },
          ],
          headers: ["Mkt Cap", "Latest Rev (YoY)", "Latest Net (YoY)", "Margins", "P/E", "Payout / Yield"],
          rows: [
            {
              label: "Kweichow Moutai",
              sublabel: "600519.SH",
              badge: "Lone Positive",
              tone: "good",
              cells: ["RMB 1.84T", "9M26 131.0B (+2.0%)\nQ3 +3.1%", "9M26 64.5B (−0.3%)\nQ3 +3.8%", "GM 89.6%\nOPM 66.8%", "22.2x (26E)", "79% / 3.5%"],
            },
            {
              label: "Wuliangye",
              sublabel: "000858.SZ",
              badge: "Restated*",
              tone: "warn",
              cells: ["RMB 284B", "FY25 40.5B (−54.6%)\nQ3 −37.7%", "FY25 8.95B (−71.9%)\nQ3 −48.3%", "GM ~79%", "20x–25x", "RMB 20B floor"],
            },
            {
              label: "Shanxi Fenjiu",
              sublabel: "600809.SH",
              badge: "Destocking",
              tone: "warn",
              cells: ["RMB 173B", "9M26 28.4B (−13.8%)\nQ3 −18.1%", "9M26 8.34B (−26.9%)\nQ3 −34.5%", "GM 74.9%", "16x–18x", "65.4% / ~4.6%"],
            },
            {
              label: "Luzhou Laojiao",
              sublabel: "000568.SZ",
              badge: "Deep Reset",
              tone: "bad",
              cells: ["RMB 120B", "9M26 14.7B (−36.6%)\nQ3 −37.1%", "9M26 5.67B (−47.3%)\nQ3 −57.0%", "GM 86.6%", "15x–17x", "78.5% / ~7.1%*"],
            },
            {
              label: "Diageo",
              sublabel: "DEO.US",
              badge: "Global #1",
              tone: "info",
              cells: ["$56B", "FY26 $19.64B (−3.0%)", "Soft volume", "EBIT 29.3%", "16x–20x", "2.0% yield"],
            },
            {
              label: "Pernod Ricard",
              sublabel: "RI.PA",
              badge: "Deep Value",
              tone: "neutral",
              cells: ["€17.8B", "FY26 €9.40B (−3.9%)", "Cognac drag", "EBIT 26–28%", "11x–14x", "6.7% yield"],
            },
          ],
          callout: {
            title: "Accounting Parity Note",
            body: "Wuliangye restated FY25 revenue down to RMB 40.5B for goods paid but still under custody; Laojiao's 7.1% trailing yield uses FY25's RMB 8.5B payout, which faces cut risk after 9M26 net profit nearly halved.",
            tone: "info",
          },
        },
      },
    },
    {
      id: "volume",
      released: true,
      layout: "chart",
      chart: "combo",
      source: "国家统计局全国规模以上白酒产量序列（2016→2025，万千升）",
      zh: {
        title: "行业底色：产量九连降跌去七成四",
        stance: "减量存量，不是普通库存周期",
        summary:
          "全国白酒产量从 2016 年峰值 1,358.4 万千升一路缩至 2025 年 354.9 万千升（留存率仅 26.1%）。800–1,500 元次高端全面倒挂，即时零售分流传统烟酒店超三成客流，行业进入名酒集中、腰部塌陷的终局。",
        comboChart: {
          caption: "全国规模以上白酒产量（万千升）vs 较 2016 峰值留存率（%）",
          categories: ["2016 峰值", "2019", "2024", "2025"],
          barName: "全国产量",
          barValues: [1358, 785, 414, 355],
          barSuffix: "万kl",
          lineName: "较峰值留存率",
          lineValues: [100, 57.8, 30.5, 26.1],
          lineSuffix: "%",
        },
        footnotes: [
          { id: "1", text: "留存率以 2016 年 1,358.4 万千升为 100% 基准计算，2025 年 354.9 万千升对应 26.1%（累计缩量 −73.9%）。" },
        ],
      },
      en: {
        title: "Industry Baseline: Output Down 74% Over Nine Straight Years",
        stance: "Structural contraction, not a normal inventory dip",
        summary:
          "China's baijiu output fell from 13.58M kl in 2016 to 3.55M kl in 2025 (only 26.1% of peak volume). Sub-premium tiers suffer price inversion as instant retail diverts 30%+ traffic from traditional liquor shops, forcing consolidation into top prestige labels.",
        comboChart: {
          caption: "China National Baijiu Output (10k kl) vs. Share of 2016 Peak (%)",
          categories: ["2016 Peak", "2019", "2024", "2025"],
          barName: "National Output",
          barValues: [1358, 785, 414, 355],
          barSuffix: "",
          lineName: "% of 2016 Peak",
          lineValues: [100, 57.8, 30.5, 26.1],
          lineSuffix: "%",
        },
        footnotes: [
          { id: "1", text: "Indexed to 2016 peak output of 13.58M kl (=100%); 2025 output of 3.55M kl equals 26.1% (−73.9% cumulative)." },
        ],
      },
    },
    {
      id: "demographics",
      released: true,
      layout: "thesis",
      source: "国家统计局人口结构数据、里斯咨询年轻饮酒报告",
      zh: {
        title: "不可逆分母：人口结构与代际断层",
        stance: "30–55 岁核心饮酒人群收缩超 20%，老龄化并非托底",
        summary:
          "白酒需求的数学分母（核心人群 × 频次 × 单次量）三项同步下行。年轻人不是“还没到喝白酒的年纪”，而是消费偏好发生代际断裂。",
        points: [
          {
            judge: "核心人群系统性萎缩",
            contrast: {
              left: "−2,137 万",
              leftLabel: "2025 年 30–55 岁男性 vs 2020",
              right: "−5,000 万+",
              rightLabel: "2030 年预计较 2020 减少",
            },
            anchor: "中老年退休后主动减少职场应酬饮酒，“上年纪就爱喝白酒”已被证伪。",
            so: "国内总量长期中个位数下行是必须接受的刚性底色。",
          },
          {
            judge: "Z 世代偏好低度悦己，排斥酒桌文化",
            contrast: {
              left: "18%",
              leftLabel: "95 后在白酒消费中占比",
              right: "83%",
              rightLabel: "14–35 岁偏好 <20% 低度酒",
            },
            anchor: "35 岁以下主动选购白酒比例不足 5%；低度酒年增速 ~25%，果酒五年暴涨 746%。",
            so: "茅台靠稀缺收藏与礼赠硬通货抵御断层，但系列酒与大众白酒首当其冲。",
          },
        ],
      },
      en: {
        title: "Irreversible Denominator: Demographics & Cohort Shift",
        stance: "Core 30–55 male cohort shrinks >20%; aging does not floor demand",
        summary:
          "All three terms of baijiu volume (core drinkers × frequency × pour size) are falling. Younger cohorts are not 'waiting to grow into baijiu'—preferences have structurally shifted.",
        points: [
          {
            judge: "Core male cohort shrinks irreversibly",
            contrast: {
              left: "−21.4M",
              leftLabel: "Men aged 30–55 (2025 vs 2020)",
              right: "−50M+",
              rightLabel: "Projected drop by 2030 vs 2020",
            },
            anchor: "Retirees cut back on banquet drinking once they leave workplace socializing.",
            so: "Mid-single-digit annual volume decline in domestic China is structural.",
          },
          {
            judge: "Gen-Z prefers low-ABV self-enjoyment",
            contrast: {
              left: "18%",
              leftLabel: "Post-95 share of baijiu drinkers",
              right: "83%",
              rightLabel: "Ages 14–35 preferring <20% ABV",
            },
            anchor: "Under-35 active baijiu purchase is <5%; low-ABV grows ~25%/yr.",
            so: "Moutai's scarcity buffers it best, while mid-tier baijiu absorbs the full shock.",
          },
        ],
      },
    },
    {
      id: "overseas",
      released: true,
      layout: "diagram",
      source: "海关总署、中国食品土畜进出口商会及贵州茅台 2026 三季报（9M26 国外 16.41 亿）",
      zh: {
        title: "全球烈酒镜鉴与茅台出海阵痛体检",
        stance: "9M26 海外骤降至 16.4 亿（占比 1.25%），必须借镜日威与龙舌兰",
        summary:
          "中国白酒仅占全球烈酒出口 2.4% 且近半数流向港澳。对比历史上真正破圈的苏威/日威/龙舌兰，茅台跳过低度调饮直接强推 53 度高度纯饮，叠加 2026 清理海外回流酒阵痛，短期绝不能当估值引擎。",
        diagram: {
          mode: "flowchart",
          caption: "双轨对照：全球烈酒破圈剧本 vs. 茅台 2026 出海现实边界",
          tracks: [
            {
              title: "全球烈酒破圈剧本（苏威 / 日威 / 龙舌兰）",
              subtitle: "先降门槛进主流场景，再拉高端纯饮溢价",
              tone: "core",
              steps: [
                {
                  step: "STEP 1",
                  title: "低度调饮破冰",
                  badge: "降辛辣门槛",
                  metric: "Highball / Margarita",
                  note: "日威用苏打水佐餐、龙舌兰借鸡尾酒先攻占欧美大众酒吧与年轻客群。",
                },
                {
                  step: "STEP 2",
                  title: "买下西方分销网",
                  badge: "资本并购",
                  metric: "三得利 $160 亿并购 Beam",
                  note: "通过并购或绑定帝亚吉欧级巨头，跳过漫长自建渠道周期。",
                },
                {
                  step: "STEP 3",
                  title: "奢侈年份收割",
                  badge: "品牌溢价",
                  metric: "单一麦芽 / 山崎",
                  note: "在主流消费者熟悉风味后，用年份稀缺叙事拉升全球高端毛利。",
                },
              ],
            },
            {
              title: "茅台出海现实路径（2025–2026 阵痛体检）",
              subtitle: "华人圈依赖 + 清理回流酒 + 国企体制约束",
              tone: "risk",
              steps: [
                {
                  step: "2025 基数",
                  title: "占中国出口七成",
                  badge: "国内龙头",
                  metric: "48.50 亿 (−6.5%)",
                  note: "虽免税翻番、东南亚增 4 倍，但仅占全球烈酒出口约 1.7%。",
                },
                {
                  step: "9M26 阵痛",
                  title: "清理海外回流酒",
                  badge: "大幅回落",
                  metric: "16.41 亿 (1.25%)",
                  note: "9M26 海外收入占比缩至 1.25%，海外经销商净减 2 家至 124 家。",
                },
                {
                  step: "能力边界",
                  title: "国企 Local-for-Local 约束",
                  badge: "免费期权",
                  metric: "估值溢价 $0",
                  note: "对比帝亚吉欧与泡泡玛特，国企在海外高薪放权与跨国并购上存在体制天花板。",
                },
              ],
            },
          ],
          callout: {
            title: "买方出海定价铁律",
            body: "即便 2030 年海外回升至 80–100 亿元，占比仍难破 5%。把出海当成 10 年维度的免费看涨期权，当前估值给予 $0 溢价，防盲目乐观。",
            tone: "warn",
          },
        },
      },
      en: {
        title: "Global Spirits Playbook vs. Moutai's 2026 Overseas Reset",
        stance: "9M26 overseas fell to RMB 1.64B (1.25% share); learn from Suntory & Tequila",
        summary:
          "Baijiu holds just 2.4% of global spirits exports, with ~45% going to Hong Kong/Macau. Unlike Scotch, Japanese whisky, or Tequila, Moutai skipped mixology to pitch 53% neat luxury—exacerbated by 2026 gray-market cleanup.",
        diagram: {
          mode: "flowchart",
          caption: "Two-track comparison: Global Spirits Playbook vs Moutai's Overseas Reality",
          tracks: [
            {
              title: "Global Spirits Playbook (Scotch / Suntory / Tequila)",
              subtitle: "Lower flavor barrier first, then harvest luxury margins",
              tone: "core",
              steps: [
                {
                  step: "STEP 1",
                  title: "Mixology Entry",
                  badge: "Low Barrier",
                  metric: "Highball / Margarita",
                  note: "Japanese whisky used Highballs and Tequila used Margaritas to enter mainstream bars.",
                },
                {
                  step: "STEP 2",
                  title: "Buy Distribution",
                  badge: "M&A Shortcut",
                  metric: "Suntory $16B Beam Deal",
                  note: "Acquiring or partnering with Western distribution giants bypasses decade-long buildouts.",
                },
                {
                  step: "STEP 3",
                  title: "Age-Statement Luxury",
                  badge: "High Margin",
                  metric: "Single Malt / Yamazaki",
                  note: "Once palates adapt, scarcity and heritage unlock global luxury pricing power.",
                },
              ],
            },
            {
              title: "Moutai's Reality Check (2025–2026 Reset)",
              subtitle: "Diaspora dependence + gray-market cleanup + SOE limits",
              tone: "risk",
              steps: [
                {
                  step: "2025 BASE",
                  title: "70% of China Exports",
                  badge: "Domestic Giant",
                  metric: "RMB 4.85B (−6.5%)",
                  note: "Duty-free doubled and SE Asia 4x'd, yet global spirits share stays ~1.7%.",
                },
                {
                  step: "9M26 RESET",
                  title: "Gray-Market Purge",
                  badge: "Sharp Drop",
                  metric: "RMB 1.64B (1.25%)",
                  note: "9M26 overseas share fell to 1.25% with net −2 overseas distributors (to 124).",
                },
                {
                  step: "BOUNDARY",
                  title: "SOE Local-for-Local Cap",
                  badge: "Free Option",
                  metric: "$0 Valuation Premium",
                  note: "Compared with Diageo or Pop Mart, SOE governance limits overseas M&A and local autonomy.",
                },
              ],
            },
          ],
          callout: {
            title: "Buy-Side Pricing Rule",
            body: "Even if overseas reaches RMB 8–10B by 2030, it remains <5% of revenue. Value overseas as a 10-year free call option at $0 upfront multiple premium.",
            tone: "warn",
          },
        },
      },
    },
    {
      id: "redflags",
      released: true,
      layout: "flow",
      source: "贵州茅台 2026 年三季报资产负债表及白酒消费税政策敏感性测算",
      zh: {
        title: "三大财报排雷：合同负债、拆出资金与消费税",
        stance: "拆穿会计科目搬迁，还原 2,060 亿现金池与税改压测底线",
        summary:
          "按透镜 9（财报会计错配穿透）对茅台三季报做深度排雷：既防把合同负债骤降误判为需求崩盘，也防把财务公司 1,561 亿拆出资金盲目全额计入归母净现金。",
        flow: {
          caption: "茅台三大财务与政策排雷因果流",
          kickers: ["表观异常 / 雷点", "底层会计 / 政策穿透", "买方建模纠偏"],
          stages: [
            {
              title: "合同负债骤降 73.97%",
              badge: "会计口径搬迁",
              tone: "fast",
              bottleneck: "2026Q3 末合同负债从 80.07 亿骤降至 20.84 亿，市场恐慌需求崩塌。",
              catalyst: "56.4% 货源迁往 i茅台实时直销（无预收款），代售保证金转入“其他应付款”，且主动停止季度末压货。",
              result: "改为联合追踪「营业收入 + 合同负债变动 + 其他应付款保证金 + 批价」四维指标。",
              metric: "80.07 亿 → 20.84 亿",
            },
            {
              title: "货币资金仅 499 亿 vs. 2,060 亿现金池",
              badge: "财务公司双面排雷",
              tone: "mid",
              bottleneck: "只看货币资金（499.27 亿）严重低估家底；但 9M26 OCF 暴增 120% 至 840.6 亿又含金融存款波动。",
              catalyst: "控股财务公司将 1,560.56 亿同业存放计入“拆出资金”，广义现金达 2,059.83 亿，但含集团成员存款。",
              result: "SOTP 保守剔除非上市集团存款与营运资金，按 1,200 亿归母超额净现金计价；613.9 亿基酒严禁重复计价。",
              metric: "广义现金 2,059.83 亿",
            },
            {
              title: "消费税征收环节后移压测",
              badge: "最大政策灰犀牛",
              tone: "warn",
              bottleneck: "9M26 税金及附加高达 207.76 亿（占营收 15.86%），远超原材料成本（136.46 亿）。",
              catalyst: "若消费税由生产端后移至零售端按终端价计征，假设厂商被迫承担 30%–50% 税负传导。",
              result: "静态一次性冲击年化净利约 −6% 至 −12%，但长期将加速中小酒企出清、提升茅台份额。",
              metric: "净利压测 −6% ~ −12%",
            },
          ],
        },
      },
      en: {
        title: "Three Financial Audits: Liabilities, Cash Pool & Excise Tax",
        stance: "Look through accounting shifts to verify true cash and tax downside",
        summary:
          "Applying Lens 9 accounting forensics to Q3 2026: avoid mistaking contract-liability drops for demand collapse, and avoid double-counting finance-co deposits or base-liquor inventory.",
        flow: {
          caption: "Three-stage forensic audit of Moutai's balance sheet and tax risk",
          kickers: ["Surface Anomaly", "Forensic Mechanism", "Buy-Side Adjustment"],
          stages: [
            {
              title: "Contract Liabilities −73.97%",
              badge: "Channel Shift",
              tone: "fast",
              bottleneck: "Contract liabilities fell from RMB 8.01B to 2.08B in Q3 2026, sparking demand panic.",
              catalyst: "56.4% of sales shifted to real-time DTC (no prepayments), consignment deposits moved to other payables, and channel stuffing stopped.",
              result: "Track combined (Revenue + ΔContract Liab + ΔConsignment Deposits + Spot Price) instead.",
              metric: "8.01B → 2.08B",
            },
            {
              title: "RMB 49.9B Cash vs. 206B Pool",
              badge: "Finance-Co Audit",
              tone: "mid",
              bottleneck: "Headline cash (RMB 49.9B) understates liquidity, while +120% OCF (84.1B) includes finance-co deposit swings.",
              catalyst: "Moutai Finance Co holds RMB 156.1B in interbank placements (total cash pool RMB 206.0B), partly from non-listed group deposits.",
              result: "Use a conservative RMB 120B attributable excess net cash in SOTP; never double-count RMB 61.4B base-liquor inventory.",
              metric: "Total Pool 206.0B",
            },
            {
              title: "Consumption Tax Reform Stress",
              badge: "Policy Tail Risk",
              tone: "warn",
              bottleneck: "9M26 taxes & surcharges hit RMB 20.78B (15.86% of rev), 1.52x COGS.",
              catalyst: "If excise tax shifts from factory gate to retail price and producers absorb 30%–50% of the hike.",
              result: "Models a one-off −6% to −12% net profit hit, though long-term it accelerates small-distiller exits.",
              metric: "Net Impact −6% to −12%",
            },
          ],
        },
      },
    },
    {
      id: "governance",
      released: true,
      layout: "compare",
      source: "贵州茅台 2025–2026 管理层公告、前十大股东及中期分红公告",
      zh: {
        title: "国企治理与股本账：新帅收权 vs. 体制约束",
        stance: "陈华改革释放治理正阿尔法，零 SBC + 注销缩股 + 75%+ 分红成硬底",
        summary:
          "贵州省国资系统合计持股超 61%（茅台集团 54.50%）。2025 年 10 月新帅陈华接棒后强力削减外部关联食利层、创纪录派发 320 亿中期分红，但仍需持续盯防地方国企体制约束。",
        compare: {
          left: {
            name: "治理正阿尔法与真回报（多头锚）",
            lines: [
              "新帅务实改革：2025.10 陈华接棒后尊重价格规律，推出多轨市场化定价体系。",
              "强力渠道收权：收回永辉合资公司（北京友谊使者）等外部配额，注销/划转集团贸易子公司，利润回流上市公司。",
              "零 SBC + 注销式真缩股：2024–2025 连续回购注销，总股本由 12.56 亿真缩至 12.5008 亿股。",
              "股东回报硬底：2025 全年分红 650.33 亿（79%），2026 中期分红再增至 320.02 亿（每股 25.60 元）。",
              "筹码沉淀：北向资金（4.42%）与中国人寿（0.41%）坚守，宽基 ETF 退出前十后筹码转向长线红利资金。",
            ],
          },
          right: {
            name: "国企约束与盯防红线（风险锚）",
            lines: [
              "轮换制掌舵：国企领导任期轮换，缺乏创始工程师式十年 All-in 的激进创新基因。",
              "大股东博弈：虽高分红诉求与中小股东一致，但需盯防商标/土地/集团采购等关联交易反弹。",
              "出海体制天花板：在海外高薪聘请西方烈酒操盘手、本土放权及跨国并购上审批链条较长。",
              "2027 新三年分红规划悬念：现行 ≥75% 分红承诺覆盖 2024–2026，2027 年 4 月新规划是最大估值锚点。",
              "社会职能外溢：严防低效跨界多元化或非主业资本开支/捐助侵蚀账面现金。",
            ],
          },
        },
      },
      en: {
        title: "SOE Governance & Share Count: Margin Reclaim vs. Limits",
        stance: "New chair Chen Hua unlocks governance alpha; zero SBC + cancellations floor yield",
        summary:
          "Guizhou state entities hold >61% (Moutai Group 54.50%). Since Oct 2025, new chair Chen Hua has reclaimed external distributor quotas and raised interim dividends to a record RMB 32B, though SOE constraints persist.",
        compare: {
          left: {
            name: "Governance Alpha & Cash Returns",
            lines: [
              "Pragmatic leadership: Chen Hua embraced market-driven multi-track pricing instead of defending artificial price bubbles.",
              "Quota reclamation: Reclaimed quotas from Yonghui JV and wound down group trading arms, channeling profit to the listed Co.",
              "Zero SBC + real cancellations: 2024–2025 buybacks cancelled shares, shrinking share count from 1.256B to 1.250B.",
              "Hard payout floor: FY25 dividend RMB 65.03B (79%) + record 2026 interim RMB 32.0B (RMB 25.60/sh).",
              "Sticky register: Stock Connect (4.42%) and China Life (0.41%) hold firm as passive broad ETFs rotate out.",
            ],
          },
          right: {
            name: "SOE Constraints & Watchlist",
            lines: [
              "Rotating management: SOE tenure rotation lacks founder-style 10-year radical innovation bets.",
              "Parent-group alignment: High dividend goals align today, but related-party fees/quotas must be policed.",
              "Overseas autonomy cap: SOE approval layers slow Western talent hiring and cross-border M&A.",
              "2027–2029 payout renewal: Current ≥75% commitment ends in 2026; April 2027 renewal is a key catalyst.",
              "Capital discipline: Guard against non-core diversification or off-mission cash deployment.",
            ],
          },
        },
      },
    },
    {
      id: "scenarios",
      released: true,
      layout: "scenarios",
      source: "基于去重 SOTP（主业 P/E + 1,200 亿归母超额净现金）与类债股息率双轨测算（2026-12-03）",
      zh: {
        title: "双轨估值标尺、6 基因体检与 Kill Switch 红线",
        stance: "现价 1,474 元处基准中枢（年化 8%–9%）；左侧击球区 1,200–1,300 元",
        summary:
          "伟大公司 6 基因体检明确茅台无 5x–10x 非线性赔率（缺多幕 S 曲线），属 B 类稳健复利压舱石。按去重 SOTP 与股息率双轨锚定，Bear 1,056 / Base 1,464 / Bull 1,896 元。",
        scenarios: {
          caption: "贵州茅台（600519.SH）2027E 目标股价区间（基准现价 1,474 元）",
          cards: [
            {
              tag: "悲观情景 BEAR",
              title: "批价破 1,500 + 消费税冲击",
              headline: "1,056 元（−28.4%）",
              tone: "bear",
              range: { min: 980, max: 1130, scaleMax: 2100, baseline: 1474, baselineLabel: "现价 1,474", unit: "元" },
              metrics: [
                { label: "2027E 净利", value: "815 亿元" },
                { label: "主业 P/E 锚", value: "15.0x（~5% 股息）" },
                { label: "SOTP 市值", value: "1.32 万亿" },
              ],
              premise: "飞天批价跌破 1,500 元引发渠道踩踏，消费税征收后移落地，系列酒继续萎缩。",
              verdict: "极端情绪杀至 15x P/E 时，5% 股息率构成极厚长期底。",
            },
            {
              tag: "基准情景 BASE",
              title: "个位数复利 + 75%–79% 类债高分红",
              headline: "1,464 元（+3.7%/年回报）",
              tone: "base",
              range: { min: 1380, max: 1560, scaleMax: 2100, baseline: 1474, baselineLabel: "现价 1,474", unit: "元" },
              metrics: [
                { label: "2027E 净利", value: "870 亿元" },
                { label: "主业 P/E 锚", value: "20.0x（~3.8% 股息）" },
                { label: "SOTP 市值", value: "1.83 万亿" },
              ],
              premise: "飞天批价稳在 1,680–1,800 元，直销占比迈向 60%+，2027 新分红规划延续 ≥75%。",
              verdict: "现价基本反映基准预期，赚 4%–5% 盈利增长 + 3.7% 股东回报；1,200–1,300 元为高赔率买点。",
            },
            {
              tag: "乐观情景 BULL",
              title: "商务复苏 + 批价重回 2,000+",
              headline: "1,896 元（+28.6%）",
              tone: "bull",
              range: { min: 1780, max: 2020, scaleMax: 2100, baseline: 1474, baselineLabel: "现价 1,474", unit: "元" },
              metrics: [
                { label: "2027E 净利", value: "915 亿元" },
                { label: "主业 P/E 锚", value: "25.0x（~3.1% 股息）" },
                { label: "SOTP 市值", value: "2.37 万亿" },
              ],
              premise: "宏观商务宴请强势修复，批价重返 2,000+ 元，东南亚与免税出海放量破百亿。",
              verdict: "若情绪推动估值重回 25x+ P/E，类债性价比消失，应果断兑现部分仓位。",
            },
          ],
          gauges: {
            title: "买方无条件止损红线（Kill Switch）与每季必看 6 项 KPI",
            items: [
              { index: "01", label: "Kill Switch · 批价红线", signal: "飞天散瓶批价连续 2 个月跌破 1,499 元（逼近 1,369 元合同价）引发经销商拒提货。" },
              { index: "02", label: "Kill Switch · 分红承诺", signal: "2027 年 4 月新三年分红规划将常规分红率下限调降至 70% 以下，或停止回购注销。" },
              { index: "03", label: "Kill Switch · 消费税压测", signal: "消费税后移至零售端落地且无法传导，导致年化净利润静态下修超 12%。" },
              { index: "04", label: "Kill Switch · 主业失速", signal: "剔除渠道搬迁后，茅台酒单季营收连续 2 季同比负增长且跌幅 >3%。" },
              { index: "05", label: "KPI · 修正蓄水池", signal: "追踪（营业收入 + 合同负债变动 + 其他应付款保证金变动）与 i茅台 1,639 元溢价转化率。" },
              { index: "06", label: "产业链 10x 雷达", signal: "相邻观察池：泡泡玛特（9992.HK 本土化出海标杆）、东鹏/蜜雪（Z 世代低度/茶饮增量）。" },
            ],
          },
        },
      },
      en: {
        title: "Dual Valuation Ruler, 6-Gene Audit & Kill Switch",
        stance: "Fairly priced at RMB 1,474 (~8%–9% IRR); high-odds zone RMB 1,200–1,300",
        summary:
          "Our 6-gene audit confirms Moutai lacks a 5x–10x second S-curve—it is a Class-B cash-cow ballast. Deduped SOTP (core P/E + RMB 120B excess cash) + yield anchors set Bear 1,056 / Base 1,464 / Bull 1,896.",
        scenarios: {
          caption: "Kweichow Moutai (600519.SH) 2027E target price ruler vs RMB 1,474 spot",
          cards: [
            {
              tag: "BEAR CASE",
              title: "Spot <1,500 + Excise Tax Hit",
              headline: "RMB 1,056 (−28.4%)",
              tone: "bear",
              range: { min: 980, max: 1130, scaleMax: 2100, baseline: 1474, baselineLabel: "Spot 1,474", unit: "RMB" },
              metrics: [
                { label: "2027E Net", value: "RMB 81.5B" },
                { label: "Core P/E", value: "15.0x (~5% yield)" },
                { label: "SOTP Cap", value: "RMB 1.32T" },
              ],
              premise: "Feitian spot breaks RMB 1,500 triggering distributor capitulation; retail excise tax enacted.",
              verdict: "At 15x P/E, a ~5% cash yield establishes a formidable long-term floor.",
            },
            {
              tag: "BASE CASE",
              title: "Single-Digit Growth + 75%–79% Yield",
              headline: "RMB 1,464 (+3.7%/yr yield)",
              tone: "base",
              range: { min: 1380, max: 1560, scaleMax: 2100, baseline: 1474, baselineLabel: "Spot 1,474", unit: "RMB" },
              metrics: [
                { label: "2027E Net", value: "RMB 87.0B" },
                { label: "Core P/E", value: "20.0x (~3.8% yield)" },
                { label: "SOTP Cap", value: "RMB 1.83T" },
              ],
              premise: "Spot holds RMB 1,680–1,800, direct share reaches 60%+, and ≥75% payout renews in 2027.",
              verdict: "Spot prices in base expectations (~8%–9% total IRR); target RMB 1,200–1,300 for wider safety margin.",
            },
            {
              tag: "BULL CASE",
              title: "Banquet Recovery + Spot >2,000",
              headline: "RMB 1,896 (+28.6%)",
              tone: "bull",
              range: { min: 1780, max: 2020, scaleMax: 2100, baseline: 1474, baselineLabel: "Spot 1,474", unit: "RMB" },
              metrics: [
                { label: "2027E Net", value: "RMB 91.5B" },
                { label: "Core P/E", value: "25.0x (~3.1% yield)" },
                { label: "SOTP Cap", value: "RMB 2.37T" },
              ],
              premise: "Macro banquet rebound lifts spot above RMB 2,000; SE Asia & duty-free top RMB 10B.",
              verdict: "Above 25x P/E bond-like appeal fades—trim into exuberance.",
            },
          ],
          gauges: {
            title: "Buy-Side Kill Switch & Quarterly KPI Dashboard",
            items: [
              { index: "01", label: "Kill Switch · Spot Floor", signal: "Loose Feitian spot stays below RMB 1,499 for 2 consecutive months, risking distributor refusals." },
              { index: "02", label: "Kill Switch · Payout Plan", signal: "April 2027 three-year dividend plan cuts payout floor below 70% or halts buyback cancellations." },
              { index: "03", label: "Kill Switch · Excise Tax", signal: "Retail-stage consumption tax passes without price pass-through, cutting net profit >12%." },
              { index: "04", label: "Kill Switch · Core Stall", signal: "Moutai liquor revenue posts two straight YoY declines >3% ex-channel migration." },
              { index: "05", label: "KPI · Adjusted Pool", signal: "Track (Revenue + ΔContract Liab + ΔConsignment Deposits) and iMoutai RMB 1,639 conversion." },
              { index: "06", label: "10x Adjacent Radar", signal: "Watch Pop Mart (9992.HK local-for-local overseas winner) & Eastroc/Mixue (Gen-Z beverage growth)." },
            ],
          },
        },
      },
    },
  ],
};
