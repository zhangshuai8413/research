import type { Book } from "../types";

export const wuxiBook: Book = {
  id: "wuxi",
  shelf: "company",
  updated: "2026-12-08",
  frame: {
    zh: {
      title: "读药明康德（603259.SH / 02359.HK）先抓这三问",
      points: [
        "距离 2026 年 12 月 18 日美国 OMB 首批 BCCs 清单截止日仅剩 10 天、美国客户占比高达 77.1%，11 月 DoD 撤出 1260H 是警报解除还是中场喘息？",
        "9M2026 营收 ¥455.37 亿超越去年全年、在手订单 ¥767.4 亿，为何归母净利含 ¥31.43 亿一次性套现，扣非又被 ~¥9.49 亿隐藏汇兑损失砸低？",
        "市场以为药明在“大手笔注销缩股”，为何注册总股本反扩 +5.1% 至 30.35 亿股，且同股同权下 A 股竟较 H 股罕见折价 -8.04%？",
      ],
    },
    en: {
      title: "Read WuXi AppTec (603259.SH / 02359.HK) through three questions",
      points: [
        "With 10 days until the Dec 18, 2026 OMB BIOSECURE list deadline and 77.1% US revenue exposure, did DoD’s 1260H removal clear the geopolitical overhang or merely pause it?",
        "9M2026 revenue (¥45.54B) already beat all of FY2025 atop a ¥76.74B backlog—yet why is GAAP profit inflated by a ¥3.14B one-off disposal while recurring profit hides ~¥949M in FX losses?",
        "Consensus calls WuXi a buyback shrinker—why did total shares expand +5.1% to 3.035B, and why do identical-rights A-shares trade at a rare -8.04% discount to H-shares?",
      ],
    },
  },
  zh: {
    title: "药明康德：不可替代极核与 12/18 终极算账",
    stance: "基本面烈火烹油（9M 营收破去年全年、毛利 54.2%）对撞 12 月 18 日 OMB 终极靴子，穿透假缩股、隐藏汇兑与 A/H 倒挂",
    blurb:
      "基于 2026 三季报、11 月末股本月报与 BIOSECURE 立法追踪：逐项拆解 ¥455.37 亿持续经营营收与 ¥240.70 亿营业利润桥，横评全球 7 大 CXO 估值错杀，穿透 3,863 分子漏斗、GLP-1 多肽/口服双杀、跨市场股本扩张、¥9.49 亿汇兑错配、北美三档地缘压测与去重 SOTP 三情景击球纪律。",
  },
  en: {
    title: "WuXi AppTec: The Irreplaceable CRDMO Core Before Dec 18",
    stance: "Blistering fundamentals (9M revenue > FY25, 54.2% GM) colliding with the Dec 18 OMB deadline—auditing dilution, hidden FX, and the -8.04% A-share discount",
    blurb:
      "Built on 9M2026 filings, Nov 2026 HKEX share returns, and BIOSECURE statutory tracking: zero-diff ¥45.54B revenue Sankey & ¥24.07B operating profit bridge, 7-peer global CXO comparison, 3,863-molecule funnel & GLP-1 dual engine, share-count dilution vs ¥949M hidden FX audit, 3-tier US stress tests, and deduplicated SOTP scenarios.",
  },
  chapters: [
    // 1. Verdict (Thesis)
    {
      id: "verdict",
      released: true,
      layout: "thesis",
      source: "药明康德 2026 三季报、2026-11 月末证券变动月报表、FY2026 NDAA 第 851 条、2026-12-07 收盘行情",
      zh: {
        title: "一页定调：12/18 终极靴子、A/H 倒挂与真实股本真相",
        stance: "基本面已迈入 150 亿级 FCF 超级收获期，但 12/18 OMB 清单前不宜在现价盲目追高；等待靴子落地，且无脑只买折价 -8.04% 的 A 股",
        summary:
          "截至 2026 年 12 月 7 日收盘，A 股 ¥152.56 / H 股 HK$194.90（折合 ¥165.90，汇率 HKD/CNY 0.8512），注册总股本 30.35 亿股（A 股口径总市值 ¥4,630 亿 / $695.2 亿，A+H 合并市值 ¥4,705 亿 / $706.5 亿）。9M2026 营收 ¥455.37 亿（+38.59%，持续经营 +46.32%）已超越 2025 全年，在手订单 ¥767.4 亿（+36.4%）；全年营收指引二次上调至 ¥610–619 亿，Non-IFRS 净利预估 ¥242 亿（19.1x P/E），经调整 FCF 指引 ¥145–155 亿。",
        points: [
          {
            judge: "核心分歧一：12 月 18 日 OMB 清单才是真正的终极二元靴子",
            contrast: {
              left: "77.1%",
              leftLabel: "2026H1 美国客户收入占比",
              right: "10 天",
              rightLabel: "距 2026-12-18 OMB 法定截止",
            },
            anchor:
              "11 月 5 日美国国防部虽将药明康德移出 1260H 清单，但特意保留 without prejudice 条款；参议院鹰派正施压 OMB 在 FY2026 NDAA 法定截止日（12 月 18 日）前直接走独立路径将公司纳入 BCCs 初始清单。",
            so: "在 77.1% 美国敞口悬顶下，靴子落地前以现价追高赔率极差——H 股概率加权期望回报已为 -2.7%，A 股亦仅余 +5.8%，必须保持击球耐心。",
          },
          {
            judge: "核心分歧二：同股同权下 A 股罕见折价 -8.04%，构成明确套利错配",
            contrast: {
              left: "¥152.56",
              leftLabel: "A 股 603259.SH（折价 -8.04%）",
              right: "HK$194.90",
              rightLabel: "H 股 02359.HK（折合 ¥165.90）",
            },
            anchor:
              "11 月撤出 1260H 后外资与南向资金在港股集中抢筹，而内地公募受过往医药熊市心结拖累定价偏冷，导致 H 股反超 A 股溢价 +8.74%，且已略高于去重 SOTP 基准估值（HK$189.0）。",
            so: "A 股与 H 股享有完全相同的分红权与表决权，按“哪个折价买哪个”的多类别股铁律，无论左侧抄底还是右侧追击，应无条件优先配置 A 股（603259.SH）。",
          },
          {
            judge: "核心分歧三：不是单纯注销缩股，而是精明的跨市场资本套利",
            contrast: {
              left: "30.35 亿股",
              leftLabel: "2026-12 注册总股本（+5.1%）",
              right: "28.88 亿股",
              rightLabel: "2024 末注销后基准股本",
            },
            anchor:
              "2025 年 8 月 HK$104.27 配售 7,380 万新 H 股 + 2026 年 5–9 月 67.8 亿可转债于 HK$153 全额转股，合计募集约 ¥140 亿离岸资金建海外厂；而 2026 年 ¥10 亿 A 股回购全部过户员工持股未注销。",
            so: "高价发 H 股/转债 + 低价买 A 股的资本操作堪称精明，但买方建模严禁沿用旧记忆的 28.9 亿股，必须严格按最新 30.35 亿总股本精确算账。",
          },
        ],
        footnotes: [
          {
            id: "1",
            text: "市场基准日为 2026 年 12 月 7 日收盘（报告基准日 2026-12-08），汇率采用 HKD/CNY = 0.8512、USD/CNY = 6.66；组合角色定性为 B 类（全球化高 ROE / 高 FCF 稳健复利现金牛，附带地缘事件期权折价）。",
          },
          {
            id: "2",
            text: "剔除超额净现金 ¥400 亿与剩余 14.14% 药明合联税后股权价值 ¥67.4 亿后，主业 EV / FY2026E Core Owner NOPAT（¥222 亿，扣 SBC 后）= 18.8x（A 股口径）/ 19.1x（合并口径）。",
          },
        ],
      },
      en: {
        title: "One-Page Verdict: Dec 18 OMB Countdown, A/H Inversion & Share Truth",
        stance: "Fundamentals have entered a ¥15B FCF harvest, yet chasing ahead of Dec 18 offers poor odds; wait for OMB clarity and strictly buy -8.04% discounted A-shares",
        summary:
          "As of Dec 7, 2026 close: A-share ¥152.56 vs H-share HK$194.90 (¥165.90 at HKD/CNY 0.8512) on 3.035B registered shares (A-share cap ¥463.0B / $69.52B; combined cap ¥470.5B / $70.65B). 9M2026 revenue of ¥45.54B (+38.59%; continuing ops +46.32%) already topped FY2025, backlog hit ¥76.74B (+36.4%), and FY26E guidance was raised twice to ¥61.0–61.9B revenue, ~¥24.2B Non-IFRS net profit (19.1x P/E), and ¥14.5–15.5B adjusted FCF.",
        points: [
          {
            judge: "Variant View 1: Dec 18 OMB list—not DoD 1260H—is the real binary gate",
            contrast: {
              left: "77.1%",
              leftLabel: "H1 2026 US client revenue share",
              right: "10 Days",
              rightLabel: "To Dec 18, 2026 OMB statutory cutoff",
            },
            anchor:
              "While DoD removed WuXi AppTec from the 1260H list on Nov 5, it explicitly did so without prejudice; Senate hawks are pressing OMB to designate WuXi independently on its initial BCCs list due Dec 18 under FY2026 NDAA Sec. 851.",
            so: "With 77.1% US exposure, risk-reward before Dec 18 is poor—probability-weighted expected return is -2.7% for H-shares and just +5.8% for A-shares.",
          },
          {
            judge: "Variant View 2: Rare -8.04% A-share discount on identical rights",
            contrast: {
              left: "¥152.56",
              leftLabel: "A-share 603259.SH (-8.04% discount)",
              right: "HK$194.90",
              rightLabel: "H-share 02359.HK (¥165.90 eq.)",
            },
            anchor:
              "Post-1260H foreign and Southbound buying drove H-shares to a +8.74% premium over A-shares—already exceeding our HK$189.0 Base SOTP—while domestic mutual funds remained cautious.",
            so: "A- and H-shares carry identical dividends and voting rights. Whether buying a panic dip or a post-exemption breakout, unconditionally own A-shares (603259.SH).",
          },
          {
            judge: "Variant View 3: Cross-market arbitrage (+5.1% shares), not net shrinkage",
            contrast: {
              left: "3.035B",
              leftLabel: "Dec 2026 registered shares (+5.1%)",
              right: "2.888B",
              rightLabel: "YE2024 post-cancellation baseline",
            },
            anchor:
              "Issuing 73.8M H-shares at HK$104.27 (Aug 2025) and converting ¥6.78B CBs at HK$153 (May–Sep 2026) raised ~¥14B offshore for overseas plants, while 2026’s ¥1.0B A-share buyback funded ESOP with zero cancellation.",
            so: "Selling dear H-shares to fund global CapEx while buying cheap A-shares is financially sharp, but every EPS and SOTP model must strictly use 3.035B shares.",
          },
        ],
        footnotes: [
          {
            id: "1",
            text: "Prices as of Dec 7, 2026 close (report date Dec 8, 2026); FX HKD/CNY = 0.8512, USD/CNY = 6.66. Portfolio role: Class-B high-ROE/high-FCF global compounder carrying a geopolitical event-option discount.",
          },
          {
            id: "2",
            text: "Ex-excess cash (¥40.0B) and post-tax 14.14% WuXi XDC stake (¥6.74B), Core EV / FY2026E Core Owner NOPAT (¥22.2B, ex-SBC) is 18.8x (A-share basis) / 19.1x (combined basis).",
          },
        ],
      },
    },

    // 2. Segments (Sankey + supplementary Mermaid CRDMO flywheel)
    {
      id: "segments",
      released: true,
      layout: "sankey",
      source: "药明康德 2026 年第三季度报告、2026 年半年报（持续经营口径零差额勾稽）",
      zh: {
        title: "全口径账本：9M2026 ¥455.37 亿持续经营流向与 CRDMO 飞轮",
        stance: "彻底剥离 ATU 与本土临床/SMO 后，化学业务独揽 86.44% 营收与超 90% 主业毛利，推动 9M 会计毛利率飙至 54.20%",
        summary:
          "2026 年前三季度终止经营收入正式清零（上年同期 ¥17.35 亿），六大持续经营子项精确汇入合并营业总收入 ¥455.37 亿（持续经营 +46.32%，合并 +38.59%），再按 54.20% 会计毛利率拆分为 ¥246.81 亿毛利与 ¥208.57 亿营业成本，勾稽差额 0.0000 亿元。",
        sankey: {
          caption: "9M2026 药明康德持续经营营收分部 → 会计毛利 / 营业成本全景流向（单位：亿元人民币）",
          nodes: [
            { id: "dm", label: "小分子 D&M", value: 235.8, display: "¥235.80 亿", sublabel: "51.78% · +65.60%", column: 0, tone: "core" },
            { id: "tides", label: "TIDES 多肽/寡核苷酸", value: 115.2, display: "¥115.20 亿", sublabel: "25.30% · +46.90%", column: 0, tone: "profit" },
            { id: "smr", label: "小分子 R 及其他化学", value: 42.6173, display: "¥42.62 亿", sublabel: "9.36% · 漏斗入口", column: 0, tone: "neutral" },
            { id: "testing", label: "测试业务 Testing", value: 39.1088, display: "¥39.11 亿", sublabel: "8.59% · +31.97%", column: 0, tone: "core" },
            { id: "biology", label: "生物学 Biology", value: 21.8779, display: "¥21.88 亿", sublabel: "4.80% · +12.35%", column: 0, tone: "neutral" },
            { id: "others", label: "其他业务 Others", value: 0.7703, display: "¥0.77 亿", sublabel: "0.17%", column: 0, tone: "neutral" },
            { id: "rev", label: "持续经营总营收", value: 455.3743, display: "¥455.37 亿", sublabel: "持续 +46.32% · 差额 0.00", column: 1, tone: "core" },
            { id: "gp", label: "会计毛利", value: 246.807, display: "¥246.81 亿", sublabel: "毛利率 54.20% (Non-IFRS 54.8%)", column: 2, tone: "profit" },
            { id: "cogs", label: "营业成本", value: 208.5673, display: "¥208.57 亿", sublabel: "占比 45.80%", column: 2, tone: "cost" },
          ],
          links: [
            { from: "dm", to: "rev", value: 235.8, tone: "core" },
            { from: "tides", to: "rev", value: 115.2, tone: "profit" },
            { from: "smr", to: "rev", value: 42.6173, tone: "neutral" },
            { from: "testing", to: "rev", value: 39.1088, tone: "core" },
            { from: "biology", to: "rev", value: 21.8779, tone: "neutral" },
            { from: "others", to: "rev", value: 0.7703, tone: "neutral" },
            { from: "rev", to: "gp", value: 246.807, tone: "profit" },
            { from: "rev", to: "cogs", value: 208.5673, tone: "cost" },
          ],
          callout: {
            title: "化学业务“双极核”与瘦身红利",
            body: "化学业务合计 ¥393.62 亿（235.80 + 115.20 + 42.62，同比 +51.52%，H1 毛利率 55.55%），叠加剥离低毛利临床/SMO 后测试业务毛利率跃升至 37.95%，推动单 Q3 营收创 ¥166.40 亿（+38.01%）历史新高。",
            tone: "tip",
          },
        },
        mermaid: {
          title: "药明康德 R → D → M 一体化 CRDMO 商业飞轮",
          caption: "前端 R 零边际获客成本向后端 D&M 导流（销售费用率仅 1.37%），103 个商业化项目反哺全球产能扩建",
          code: `flowchart LR
  R["前端发现 R · 45万分子"] -->|"9M转化314"| D["工艺临床 D · 3,760管线"]
  D -->|"FDA锁死"| M["商业生产 M · 103项目"]
  M -->|"54%毛利/FCF"| C["全球扩产 · 中瑞美新"]
  C -->|"速度合规"| R

  class R capital
  class D core
  class M growth
  class C core`,
          callout: {
            title: "最强垄断模块四梯队评级",
            body: "① TIDES（★★★★★）：13 万升固相合成釜全球断层第一；② 小分子 D&M（★★★★★）：103 个商业化项目、换厂需 18–36 个月；③ 测试安评（★★★★☆）：剥离临床后毛利回升至 38%；④ R & Biology（★★★☆☆）：战略流量入口，贡献 20%+ 新客户。",
            tone: "info",
          },
        },
        appendix: {
          title: "展开核对：9M2026 分部逐项核对与非核心资产剥离清单",
          intro: "精确到万元的四大主分部加总与合并报表零误差轧平，且 2024–2025 战略瘦身已全部出表：",
          items: [
            { label: "四大持续经营分部精确加总", value: "¥455.3743 亿", note: "化学 393.6173 + 测试 39.1088 + 生物学 21.8779 + 其他 0.7703（差额 0.0000）" },
            { label: "小分子 R 及其他化学倒推", value: "¥42.62 亿", note: "化学业务 393.62 − 小分子 D&M 235.80 − TIDES 115.20" },
            { label: "终止经营出表清理", value: "¥0.00 亿", note: "已向 Altaris 剥离美英 ATU，并于 2025-10 以 ¥28 亿向高瓴出售康德弘翼/药明津石" },
          ],
        },
      },
      en: {
        title: "Zero-Diff Ledger: 9M2026 ¥45.54B Revenue Flow & CRDMO Flywheel",
        stance: "Post-divestment of ATU and China Clinical/SMO, WuXi Chemistry drives 86.44% of revenue and >90% of core gross profit, lifting 9M GM to 54.20%",
        summary:
          "With discontinued operations fully zeroed out (vs ¥1.74B in 9M25), all six continuing lines reconcile with 0.00 residual to ¥45.54B (+46.32% continuing / +38.59% reported), splitting at a 54.20% GAAP gross margin into ¥24.68B gross profit and ¥20.86B COGS.",
        sankey: {
          caption: "9M2026 Continuing-Ops Revenue Segments → Gross Profit & COGS Sankey (RMB 100M / ¥0.1B units)",
          nodes: [
            { id: "dm", label: "Small Molecule D&M", value: 235.8, display: "¥23.58B", sublabel: "51.78% · +65.60%", column: 0, tone: "core" },
            { id: "tides", label: "TIDES (Peptide/Oligo)", value: 115.2, display: "¥11.52B", sublabel: "25.30% · +46.90%", column: 0, tone: "profit" },
            { id: "smr", label: "Small Mol R & Other", value: 42.6173, display: "¥4.26B", sublabel: "9.36% · Funnel entry", column: 0, tone: "neutral" },
            { id: "testing", label: "WuXi Testing", value: 39.1088, display: "¥3.91B", sublabel: "8.59% · +31.97%", column: 0, tone: "core" },
            { id: "biology", label: "WuXi Biology", value: 21.8779, display: "¥2.19B", sublabel: "4.80% · +12.35%", column: 0, tone: "neutral" },
            { id: "others", label: "Others", value: 0.7703, display: "¥0.08B", sublabel: "0.17%", column: 0, tone: "neutral" },
            { id: "rev", label: "Continuing Revenue", value: 455.3743, display: "¥45.54B", sublabel: "+46.32% YoY · 0.00 diff", column: 1, tone: "core" },
            { id: "gp", label: "GAAP Gross Profit", value: 246.807, display: "¥24.68B", sublabel: "54.20% GM (Non-IFRS 54.8%)", column: 2, tone: "profit" },
            { id: "cogs", label: "Cost of Sales", value: 208.5673, display: "¥20.86B", sublabel: "45.80% of rev", column: 2, tone: "cost" },
          ],
          links: [
            { from: "dm", to: "rev", value: 235.8, tone: "core" },
            { from: "tides", to: "rev", value: 115.2, tone: "profit" },
            { from: "smr", to: "rev", value: 42.6173, tone: "neutral" },
            { from: "testing", to: "rev", value: 39.1088, tone: "core" },
            { from: "biology", to: "rev", value: 21.8779, tone: "neutral" },
            { from: "others", to: "rev", value: 0.7703, tone: "neutral" },
            { from: "rev", to: "gp", value: 246.807, tone: "profit" },
            { from: "rev", to: "cogs", value: 208.5673, tone: "cost" },
          ],
          callout: {
            title: "Chemistry Dual-Core & Portfolio Pruning Payoff",
            body: "WuXi Chemistry totaled ¥39.36B (+51.52% YoY, 55.55% H1 GM). Combined with Testing margin recovery to 37.95% after exiting Clinical/SMO, Q3 revenue hit a record ¥16.64B (+38.01% YoY).",
            tone: "tip",
          },
        },
        mermaid: {
          title: "WuXi AppTec R → D → M Integrated CRDMO Flywheel",
          caption: "Near-zero customer acquisition cost (1.37% S&M ratio) converts R traffic into 103 commercial molecules that self-fund global CapEx",
          code: `flowchart LR
  R["Discovery R · 450k"] -->|"314 R→D"| D["Dev D · 3,760"]
  D -->|"FDA lock"| M["Comm M · 103"]
  M -->|"54% GM/FCF"| C["Global CapEx"]
  C -->|"MNC pull"| R

  class R capital
  class D core
  class M growth
  class C core`,
          callout: {
            title: "Moat Tier Ranking Across 4 Core Modules",
            body: "1) TIDES (5/5): 130,000L SPPS global monopoly; 2) Small Molecule D&M (5/5): 103 commercial drugs with 18–36m switching walls; 3) Testing/Safety (4/5): 38% GM post-divestment; 4) R & Biology (3/5): strategic customer funnel (>20% new clients).",
            tone: "info",
          },
        },
        appendix: {
          title: "Reconciliation: 9M2026 Exact Segment Sum & Divestment Cleanup",
          intro: "Four continuing segments reconcile to the penny with consolidated revenue after 2024–2025 divestments:",
          items: [
            { label: "4 Continuing Segments Exact Sum", value: "¥45.5374B", note: "Chemistry 39.3617 + Testing 3.9109 + Biology 2.1878 + Others 0.0770 (0.0000 diff)" },
            { label: "Small Molecule R & Other Chem", value: "¥4.26B", note: "Chemistry ¥39.36B minus Small Molecule D&M ¥23.58B minus TIDES ¥11.52B" },
            { label: "Discontinued Ops Cleared", value: "¥0.00B", note: "Sold US/UK ATU to Altaris and China Clinical CRO/SMO to Hillhouse for ¥2.8B (Oct 2025)" },
          ],
        },
      },
    },

    // 3. Profit Bridge (Zero-Diff Integer Waterfall in 亿元*100 = 百万 RMB)
    {
      id: "profit-bridge",
      released: true,
      layout: "bridge",
      source: "药明康德 2026 年三季报 CAS 合并利润表（精确至人民币元，勾稽差额 0.00 元）",
      zh: {
        title: "9M2026 营业利润全口径瀑布桥：剥离 ¥31.43 亿套现与 ¥9.49 亿暗汇损",
        stance: "报表营业利润 ¥240.70 亿里藏着两股反向噪音：投资收益虚增 ¥39.71 亿，财务费用暗埋 ~¥9.49 亿汇兑损失",
        summary:
          "按 CAS 合并利润表逐项严丝合缝贯通：会计毛利 ¥246.81 亿扣除期间费用、财务费用并叠加减值/其他收益后，真实核心营业利润为 ¥199.43 亿（43.79%，还原汇兑损失后高达 45.9%）；随后因 8 月减持药明合联确认 ¥31.43 亿税前一次性收益，才将报表营业利润推升至 ¥240.70 亿。",
        bridge: {
          caption: "9M2026 会计毛利 → 报表营业利润全口径瀑布桥（单位：亿元）",
          steps: [
            {
              label: "1. 会计毛利（毛利率 54.20%）",
              value: 24681,
              kind: "base",
              display: "¥246.81 亿",
              note: "营业总收入 ¥455.37 亿 − 营业成本 ¥208.57 亿；经调整 Non-IFRS 毛利率达 54.8%（同比 +7.7 个百分点）。",
            },
            {
              label: "2. 减：税金及三项期间费用（销/管/研）",
              value: -4426,
              kind: "sub",
              display: "-¥44.26 亿",
              note: "税金 ¥3.67 亿 + 销售 ¥6.24 亿（费用率仅 1.37%）+ 管理 ¥25.10 亿（5.51%）+ 研发 ¥9.23 亿（2.03%），费用极度克制。",
            },
            {
              label: "3. 减：财务费用（⚠️ 暗藏 ~¥9.49 亿汇损）",
              value: -329,
              kind: "sub",
              display: "-¥3.29 亿",
              note: "账面利息净收入高达 +¥6.20 亿（利息收入 7.83 − 利息费用 1.63），却倒挂录得费用 ¥3.29 亿，隐含 ~¥9.49 亿净汇兑损失！",
            },
            {
              label: "4. 加：其他收益与信用/资产减值净额",
              value: 16,
              kind: "add",
              display: "+¥0.16 亿",
              note: "其他收益 +¥2.44 亿 − 信用减值 ¥1.39 亿 − 资产减值 ¥0.89 亿；至此核心经营营业利润 = ¥199.43 亿（43.79%）。",
            },
            {
              label: "5. 加：投资收益（⚠️ 含药明合联一次性处置）",
              value: 3971,
              kind: "add",
              display: "+¥39.71 亿",
              note: "2026-08 大宗减持药明合联 4.23% 股权套现 HK$39.20 亿，确认税前一次性收益 ¥31.43 亿（联营权益法仅 ¥2.15 亿）。",
            },
            {
              label: "6. 加：公允价值变动与资产处置净额",
              value: 157,
              kind: "add",
              display: "+¥1.57 亿",
              note: "公允价值变动收益 +¥1.64 亿（含外汇套保衍生品）+ 资产处置收益 -¥0.07 亿。",
            },
            {
              label: "= 报表营业利润（CAS 账面总计）",
              value: 24070,
              kind: "total",
              display: "¥240.70 亿",
              note: "精确加总 24681 − 4426 − 329 + 16 + 3971 + 157 = 24070（精确至分 ¥24,070,465,877.48，差额 0.00 元）。",
            },
          ],
        },
        appendix: {
          title: "展开核对：9M2026 CAS 合并利润表精确至元原始账本（差额 0.00 元）",
          intro: "以下为药明康德 2026 年三季报未经审计 CAS 利润表精确到人民币分的完整勾稽：",
          items: [
            { label: "营业总收入 / 营业成本", value: "45,537,430,834.54 / 20,856,727,941.26 元", note: "会计毛利 24,680,702,893.28 元（54.20%）" },
            { label: "税/销/管/研四项精确合计", value: "4,425,627,962.97 元", note: "税金 3.674 亿 + 销售 6.243 亿 + 管理 25.105 亿 + 研发 9.234 亿" },
            { label: "财务费用 / 其他收益 / 减值", value: "-3.288 亿 / +2.444 亿 / -2.281 亿", note: "信用减值 -1.390 亿 + 资产减值 -0.891 亿；核心营业利润 199.425 亿" },
            { label: "投资收益 / 公允变动 / 处置", value: "+39.710 亿 / +1.643 亿 / -0.073 亿", note: "营业利润精确值 24,070,465,877.48 元（勾稽差额 0.00 元）" },
            { label: "营业外净额 → 利润总额", value: "-2,097.54 万元 → 24,049,490,430.72 元", note: "减所得税 45.441 亿（税率 18.89%）与少数股东 1.071 亿" },
            { label: "三口径归母净利润对比", value: "CAS ¥193.98 亿 / 扣非 ¥164.77 亿 / Non-IFRS ¥183.80 亿", note: "CAS +60.64%（Q3 单季 83.18 亿）；扣非 +73.03%；Non-IFRS +74.40%（净利率 40.36%）" },
          ],
        },
        footnotes: [
          { id: "1", text: "估值严禁直接按 CAS 归母净利（¥193.98 亿）乘以 PE，必须剥离 ¥31.43 亿药明合联一次性处置收益，聚焦扣非（¥164.77 亿）与 Non-IFRS（¥183.80 亿）。" },
          { id: "2", text: "9M2026 少数股东损益仅 ¥1.07 亿（占净利润 0.55%），股权穿透极为干净。" },
        ],
      
        deepDives: [
          {
            "tag": "还原主业盈利",
            "prompt": "药明康德前 9 月报表营业利润 ¥240.7 亿，里面掺了多少一次性水分？",
            "summary": "核心结论：报表里混着两笔反向噪音——8 月卖药明合联套现多算了 +¥31.43 亿，但美元贬值又暗暗吃掉了 -¥9.49 亿汇损；还原后主业营业利润率其实高达 45.9%。",
            "points": [
              {
                "label": "向上水分：卖股票套现一次性垫高利润",
                "value": "减持药明合联税前收益 +¥31.43 亿",
                "text": "投资收益（¥39.71 亿）是一锤子买卖，不能拿来乘市盈率给主业估值。"
              },
              {
                "label": "向下暗雷：利息净赚 ¥6.2 亿，财务费用反倒亏 ¥3.3 亿",
                "value": "倒推暗藏 ~¥9.49 亿汇兑损失",
                "text": "人民币升值到 6.66 制造了近 10 亿元账面汇损，砸低了扣非净利，但并不伤及真实接单赚钱能力。"
              }
            ]
          }
        ],
      },
      en: {
        title: "9M2026 Zero-Diff Operating Profit Bridge: ¥3.14B Disposal vs ¥949M FX Drag",
        stance: "Reported operating profit (¥24.07B) masks two opposite distortions: a ¥3.97B investment-income windfall and ~¥949M of hidden FX losses",
        summary:
          "Reconciling every CAS line in RMB millions with zero residual: ¥24,681M gross profit less OpEx and finance expense yields ¥19,943M core operating profit (43.79% margin; 45.9% ex-FX loss), before ¥3,971M investment income (led by August’s ¥3.14B WuXi XDC block sale) lifts reported operating profit to ¥24,070M.",
        bridge: {
          caption: "9M2026 GAAP Gross Profit → Reported Operating Profit Zero-Diff Bridge (RMB Millions)",
          steps: [
            {
              label: "1. GAAP Gross Profit (54.20% GM)",
              value: 24681,
              kind: "base",
              display: "¥24,681M",
              note: "Revenue ¥45,537M minus COGS ¥20,857M; Adjusted Non-IFRS GM reached 54.8% (+7.7pct YoY).",
            },
            {
              label: "2. Less: Taxes, S&M, G&A & R&D",
              value: -4426,
              kind: "sub",
              display: "-¥4,426M",
              note: "Taxes ¥367M + S&M ¥624M (just 1.37% of rev) + G&A ¥2,510M (5.51%) + R&D ¥923M (2.03%).",
            },
            {
              label: "3. Less: Finance Expense (Hidden FX)",
              value: -329,
              kind: "sub",
              display: "-¥329M",
              note: "Net interest income was +¥620M (¥783M income − ¥163M expense), yet finance expense was -¥329M → implies ~¥949M hidden FX loss.",
            },
            {
              label: "4. Plus: Other Income & Impairments",
              value: 16,
              kind: "add",
              display: "+¥16M",
              note: "Other income +¥244M minus credit (-¥139M) & asset (-¥89M) impairments → Core operating profit = ¥19,943M (43.79%).",
            },
            {
              label: "5. Plus: Investment Income (XDC Sale)",
              value: 3971,
              kind: "add",
              display: "+¥3,971M",
              note: "Includes ¥3,143M pre-tax one-off gain from selling 4.23% of WuXi XDC (HK$3.92B proceeds); associate equity income was only ¥215M.",
            },
            {
              label: "6. Plus: Fair Value & Asset Disposal",
              value: 157,
              kind: "add",
              display: "+¥157M",
              note: "Fair value gains +¥164M (including FX forward hedges) plus asset disposal -¥7M.",
            },
            {
              label: "= Reported Operating Profit (CAS)",
              value: 24070,
              kind: "total",
              display: "¥24,070M",
              note: "Exact integer sum 24,681 − 4,426 − 329 + 16 + 3,971 + 157 = 24,070 (penny-exact ¥24,070,465,877.48, 0.00 diff).",
            },
          ],
        },
        appendix: {
          title: "Penny-Exact 9M2026 CAS Income Statement Schedule (0.00 RMB Residual)",
          intro: "Unaudited 9M2026 CAS consolidated income statement lines verified to the exact fen:",
          items: [
            { label: "Revenue / Cost of Sales", value: "¥45,537.43M / ¥20,856.73M", note: "GAAP Gross Profit ¥24,680.70M (54.20%)" },
            { label: "Taxes + S&M + G&A + R&D Exact", value: "¥4,425.63M", note: "Tax ¥367.41M + S&M ¥624.35M + G&A ¥2,510.46M + R&D ¥923.40M" },
            { label: "Finance / Other / Impairments", value: "-¥328.79M / +¥244.35M / -¥228.13M", note: "Credit -¥138.99M + Asset -¥89.14M; Core Op. Profit ¥19,942.50M" },
            { label: "Invest / Fair Value / Disposal", value: "+¥3,970.96M / +¥164.29M / -¥7.30M", note: "Reported Op. Profit ¥24,070,465,877.48 (0.00 RMB diff)" },
            { label: "Non-Op Net → Pre-Tax Profit", value: "-¥20.98M → ¥24,049.49M", note: "Less income tax ¥4,544.07M (18.89% ETR) & minority interest ¥107.12M" },
            { label: "Three Net Profit Definitions", value: "CAS ¥19.40B / Recurring ¥16.48B / Non-IFRS ¥18.38B", note: "CAS +60.64% (Q3 ¥8.32B); Recurring +73.03%; Non-IFRS +74.40% (40.36% margin)" },
          ],
        },
        footnotes: [
          { id: "1", text: "Never apply a P/E multiple to headline CAS net profit (¥19.40B); strip out the ¥3.14B one-off WuXi XDC gain and anchor on Recurring (¥16.48B) and Non-IFRS (¥18.38B)." },
          { id: "2", text: "Minority interest was just ¥107M (0.55% of net profit), confirming minimal leakage." },
        ],
      },
    },

    // 4. Peers (Feishu Rich Sheet — 7 Global CXO Peers + XDC/Bio Reference)
    {
      id: "peers",
      released: true,
      layout: "sheet",
      source: "各公司 2026 H1/Q3 公开财报与指引、2026 年 12 月初公开市场市值",
      zh: {
        title: "全球 7 大 CXO 横向对标：54.2% 毛利为何只给 19.1x 地缘折价",
        stance: "盈利能力与增速全面碾压 Lonza、三星生物、Bachem 及本土对手，估值却折价 35%–55%",
        summary:
          "将药明康德置于全球坐标系（4 家海外标杆 + 2 家国内核心对手 + 2 家药明系参考标的）：药明 9M2026 毛利率 54.2% / Non-IFRS 净利率 40.4%，营收增速 40%–42%，Forward P/E 却仅 19.1x，远低于欧美/韩国 30x–45x 与国内同行 40x–50x。",
        sheet: {
          caption: "全球核心 CXO 玩家 2026 业绩、盈利质量与估值全景对标（截至 2026 年 12 月初）",
          kpis: [
            { label: "药明 9M26 毛利率", value: "54.2%", note: "Non-IFRS 净利率 40.4%", tone: "good" },
            { label: "药明 2026E P/E", value: "19.1x", note: "显著地缘事件折价", tone: "good" },
            { label: "海外 CDMO 估值带", value: "30x–45x", note: "Lonza / 三星 / Bachem", tone: "warn" },
            { label: "药明 2026E 人均创收", value: "~¥180 万", note: "1.18 万硕博骨干稳定", tone: "good" },
          ],
          headers: ["主攻赛道", "2026E 增速", "盈利能力 (GM / 净利)", "2026-12 市值", "2026E P/E", "核心差异化特征"],
          rows: [
            {
              label: "药明康德",
              sublabel: "603259.SH",
              badge: "全球极核",
              tone: "good",
              cells: [
                "小分子 + TIDES CRDMO",
                { text: "+40%–42%", delta: "持续经营", deltaTone: "good", tone: "good", status: "good" },
                { text: "54.2% 毛利", delta: "40.4% 净利", deltaTone: "good", tone: "good" },
                { text: "¥4,630 亿 ($695 亿)", align: "right" },
                { text: "19.1x", tone: "highlight", align: "right" },
                "全球最大小分子+多肽端到端漏斗，盈利碾压同行，含 12/18 地缘折价",
              ],
            },
            {
              label: "Lonza",
              sublabel: "LONN.SW",
              badge: "友岸纯 CDMO",
              tone: "info",
              cells: [
                "生物药纯 CDMO",
                { text: "+11%–12%", delta: "CER", deltaTone: "neutral", status: "good" },
                { text: "33%–34% EBITDA", align: "right" },
                { text: "CHF 465 亿 ($530 亿)", align: "right" },
                { text: "~30x–33x", tone: "warn", align: "right" },
                "剥离胶囊业务变身纯 CDMO，受益欧美友岸外包，享地缘溢价",
              ],
            },
            {
              label: "Samsung Biologics",
              sublabel: "207940.KS",
              badge: "零地缘标杆",
              tone: "info",
              cells: [
                "生物药大分子 CDMO",
                { text: "+20%", delta: "指引上调", deltaTone: "good", status: "good" },
                { text: "~43% 营业利润率", tone: "good", align: "right" },
                { text: "~$450 亿+", align: "right" },
                { text: "~35x–40x", tone: "warn", align: "right" },
                "韩国 1–5 号超级工厂 + 收购美国 Rockville，无地缘原罪的高估值锚",
              ],
            },
            {
              label: "Bachem",
              sublabel: "BANB.SW",
              badge: "瑞士纯多肽",
              tone: "neutral",
              cells: [
                "纯多肽 / 寡核苷酸",
                { text: "+35%–40%", delta: "H2 爆发", deltaTone: "good", status: "good" },
                { text: "25.4%→30% EBITDA", tone: "warn", align: "right" },
                { text: "CHF 60–70 亿 ($70 亿+)", align: "right" },
                { text: "~35x–45x", tone: "bad", align: "right" },
                "瑞士老牌多肽龙头，扩产前置成本压利润，体量不足药明 TIDES 1/3",
              ],
            },
            {
              label: "Charles River",
              sublabel: "CRL.US",
              badge: "纯前端 CRO",
              tone: "warn",
              cells: [
                "临床前发现 + 安评",
                { text: "+1.5%", delta: "有机停滞", deltaTone: "bad", status: "bad" },
                { text: "20.5%–23% OPM", align: "right" },
                { text: "~$90 亿–10B", align: "right" },
                { text: "~16x–18x", align: "right" },
                "纯前端 CRO 标杆，缺乏后端 M 商业化放量杠杆，增长乏力",
              ],
            },
            {
              label: "康龙化成",
              sublabel: "300759.SZ",
              badge: "国内实验室龙头",
              tone: "neutral",
              cells: [
                "实验室化学 + CMC",
                { text: "~18%–20%", delta: "9M +19.0%", deltaTone: "good", status: "good" },
                { text: "~35% GM / 10.4% 净利", align: "right" },
                { text: "~¥780–830 亿", align: "right" },
                { text: "~45x–50x", tone: "bad", align: "right" },
                "前端实验室化学强但后端商业化漏斗远弱于药明，净利率仅药明 1/4",
              ],
            },
            {
              label: "凯莱英",
              sublabel: "002821.SZ",
              badge: "国内小分子 CDMO",
              tone: "neutral",
              cells: [
                "小分子 CDMO + 新兴",
                { text: "~16%–20%", delta: "9M +16.5%", deltaTone: "good", status: "good" },
                { text: "~43% GM / 15.8% 净利", align: "right" },
                { text: "~¥500 亿", align: "right" },
                { text: "~40x–45x", tone: "bad", align: "right" },
                "商业化工艺扎实，但缺乏前端 R 引流漏斗，体量仅药明化学 1/7",
              ],
            },
            {
              label: "参考：药明生物",
              sublabel: "2269.HK",
              badge: "同系大分子",
              tone: "neutral",
              indent: 1,
              cells: [
                "生物药 CRDMO",
                { text: "~17%–20%", delta: "H1 +18.4%", deltaTone: "good" },
                { text: "46.2% IFRS 毛利", align: "right" },
                { text: "~HK$1,850 亿", align: "right" },
                { text: "~24x–26x", align: "right" },
                "独立上市兄弟公司，大分子领域全球前二，在手订单 $251 亿",
              ],
            },
            {
              label: "参考：药明合联",
              sublabel: "2268.HK",
              badge: "持股 14.14%",
              tone: "info",
              indent: 1,
              cells: [
                "ADC / XDC CRDMO",
                { text: "+40%–50%", delta: "H1 +37%", deltaTone: "good", status: "good" },
                { text: "~36%+ 毛利", align: "right" },
                { text: "~HK$750 亿", align: "right" },
                { text: "~35x–40x", align: "right" },
                "全球 ADC 外包龙头，药明康德仍持 14.14% 联营股权（SOTP 独立计价）",
              ],
            },
          ],
          callout: {
            title: "为什么偏偏药明康德一骑绝尘？（五维深水解剖）",
            body: "① 断臂定力：12 个月内果断砍掉 ATU 与本土临床/SMO；② 生态捆绑：前端 R 年交付 45 万+ 分子无缝导流（9M 转化 314 个），销售费用率仅 1.37%（欧美同行 5%–10%）；③ 减员增效：员工由 41,116 瘦身至 33,834 人（-17.7%），但 1.18 万硕博骨干纹丝不动，2026E 人均创收逼近 ¥180 万（较 2023 年翻倍）；④ 美国高支付池（77.1%）；⑤ 现金储备 ¥534.77 亿 + 150 亿级 FCF 自主造血。",
            tone: "tip",
          },
        },
      },
      en: {
        title: "Global 7-Peer CXO Comp: Why 54.2% GM Trades at a 19.1x Discount",
        stance: "WuXi outperforms Lonza, Samsung Biologics, Bachem, and China peers on both growth and margins, yet trades at a 35%–55% geopolitical discount",
        summary:
          "Benchmarked against 4 global leaders, 2 domestic peers, and 2 sister listings: WuXi’s 54.2% GAAP gross margin, 40.4% Non-IFRS net margin, and +40%–42% continuing growth trade at just 19.1x 2026E P/E—half of Western/Korean CDMO multiples (30x–45x).",
        sheet: {
          caption: "Global CXO Core Peers: 2026 Performance, Margins & Forward Multiples (Early Dec 2026)",
          kpis: [
            { label: "WuXi 9M26 GM", value: "54.2%", note: "40.4% Non-IFRS net margin", tone: "good" },
            { label: "WuXi 2026E P/E", value: "19.1x", note: "Heavy geopolitical discount", tone: "good" },
            { label: "Global CDMO P/E", value: "30x–45x", note: "Lonza / Samsung / Bachem", tone: "warn" },
            { label: "2026E Rev / Staff", value: "~¥1.80M", note: "11,834 MSc/PhD core intact", tone: "good" },
          ],
          headers: ["Core Focus", "2026E Growth", "Profitability", "Dec-26 MCap", "2026E P/E", "Key Differentiator"],
          rows: [
            {
              label: "WuXi AppTec",
              sublabel: "603259.SH",
              badge: "Global Core",
              tone: "good",
              cells: [
                "Small Mol + TIDES",
                { text: "+40%–42%", delta: "Cont. ops", deltaTone: "good", tone: "good", status: "good" },
                { text: "54.2% GM", delta: "40.4% NI", deltaTone: "good", tone: "good" },
                { text: "¥463B ($69.5B)", align: "right" },
                { text: "19.1x", tone: "highlight", align: "right" },
                "Largest end-to-end CRDMO funnel; peer-crushing margins priced with Dec 18 risk",
              ],
            },
            {
              label: "Lonza",
              sublabel: "LONN.SW",
              badge: "Pure CDMO",
              tone: "info",
              cells: [
                "Biologics CDMO",
                { text: "+11%–12%", delta: "CER", deltaTone: "neutral", status: "good" },
                { text: "33%–34% EBITDA", align: "right" },
                { text: "CHF 46.5B ($53B)", align: "right" },
                { text: "~30x–33x", tone: "warn", align: "right" },
                "Exited capsules to become pure CDMO; captures Western friend-shoring premium",
              ],
            },
            {
              label: "Samsung Biologics",
              sublabel: "207940.KS",
              badge: "Zero-Geo Anchor",
              tone: "info",
              cells: [
                "Large-Mol CDMO",
                { text: "+20%", delta: "Raised", deltaTone: "good", status: "good" },
                { text: "~43% OPM", tone: "good", align: "right" },
                { text: "~$45B+", align: "right" },
                { text: "~35x–40x", tone: "warn", align: "right" },
                "Korea mega-plants 1–5 + US Rockville site; clean geopolitical valuation ceiling",
              ],
            },
            {
              label: "Bachem",
              sublabel: "BANB.SW",
              badge: "Swiss Peptide",
              tone: "neutral",
              cells: [
                "Peptide / Oligo",
                { text: "+35%–40%", delta: "H2 surge", deltaTone: "good", status: "good" },
                { text: "25.4%→30% EBITDA", tone: "warn", align: "right" },
                { text: "CHF 6–7B ($7B+)", align: "right" },
                { text: "~35x–45x", tone: "bad", align: "right" },
                "Swiss peptide icon, yet heavy Swiss costs & <1/3 the scale of WuXi TIDES",
              ],
            },
            {
              label: "Charles River",
              sublabel: "CRL.US",
              badge: "Front-End CRO",
              tone: "warn",
              cells: [
                "Discovery & DSA",
                { text: "+1.5%", delta: "Organic", deltaTone: "bad", status: "bad" },
                { text: "20.5%–23% OPM", align: "right" },
                { text: "~$9B–10B", align: "right" },
                { text: "~16x–18x", align: "right" },
                "Front-end CRO benchmark lacking commercial M manufacturing leverage",
              ],
            },
            {
              label: "Pharmaron",
              sublabel: "300759.SZ",
              badge: "China Lab Leader",
              tone: "neutral",
              cells: [
                "Lab Chem + CMC",
                { text: "~18%–20%", delta: "9M +19.0%", deltaTone: "good", status: "good" },
                { text: "~35% GM / 10.4% NI", align: "right" },
                { text: "~¥78–83B", align: "right" },
                { text: "~45x–50x", tone: "bad", align: "right" },
                "Strong lab chemistry but thin commercial D&M funnel; net margin 1/4 of WuXi",
              ],
            },
            {
              label: "Asymchem",
              sublabel: "002821.SZ",
              badge: "China CDMO",
              tone: "neutral",
              cells: [
                "Small-Mol CDMO",
                { text: "~16%–20%", delta: "9M +16.5%", deltaTone: "good", status: "good" },
                { text: "~43% GM / 15.8% NI", align: "right" },
                { text: "~¥50B", align: "right" },
                { text: "~40x–45x", tone: "bad", align: "right" },
                "Solid commercial chemistry but lacks R funnel; ~1/7 WuXi Chemistry’s scale",
              ],
            },
            {
              label: "Ref: WuXi Biologics",
              sublabel: "2269.HK",
              badge: "Sister Biologics",
              tone: "neutral",
              indent: 1,
              cells: [
                "Biologics CRDMO",
                { text: "~17%–20%", delta: "H1 +18.4%", deltaTone: "good" },
                { text: "46.2% IFRS GM", align: "right" },
                { text: "~HK$185B", align: "right" },
                { text: "~24x–26x", align: "right" },
                "Independent sister company; global top-2 biologics CDMO ($25.1B backlog)",
              ],
            },
            {
              label: "Ref: WuXi XDC",
              sublabel: "2268.HK",
              badge: "14.14% Held",
              tone: "info",
              indent: 1,
              cells: [
                "ADC / XDC CRDMO",
                { text: "+40%–50%", delta: "H1 +37%", deltaTone: "good", status: "good" },
                { text: "~36%+ GM", align: "right" },
                { text: "~HK$75B", align: "right" },
                { text: "~35x–40x", align: "right" },
                "Global ADC outsourcing leader; WuXi AppTec retains 14.14% stake (valued in SOTP)",
              ],
            },
          ],
          callout: {
            title: "Why WuXi AppTec Stands Alone (Five Structural Pillars)",
            body: "1) Ruthless pruning of ATU & China Clinical/SMO; 2) Bundle economics—450k+ compounds in R feed 314 molecules into D at a 1.37% S&M ratio (vs 5%–10% abroad); 3) Productivity leap—headcount trimmed -17.7% (41,116 → 33,834) while keeping all 11,834 MSc/PhDs, doubling revenue/employee toward ~¥1.80M; 4) 77.1% US high-margin profit pool; 5) ¥53.48B cash & trading assets plus ¥15B FCF self-funding.",
            tone: "tip",
          },
        },
      },
    },

    // 5. Peer Scatter (Chart: Scatter — Growth vs Forward P/E)
    {
      id: "peer-scatter",
      released: true,
      layout: "chart",
      chart: "scatter",
      source: "各公司 2026E 业绩指引与 2026 年 12 月初 Forward P/E 中枢测算",
      zh: {
        title: "估值错杀象限：全球 CXO 2026E 增速 vs. Forward P/E 散点图",
        stance: "药明康德孤悬右下角“高增低估黄金错杀区”：41% 增速仅给 19.1x，Bachem/药明合联同类增速高达 35x–45x",
        summary:
          "以 2026E 营收增速（横轴，中枢 22%）对比 2026E Forward P/E（纵轴，中枢 28x），气泡大小映射美元市值：全行业唯独药明康德落在“超高增速 + 低估值”右下象限，本质是市场给 12 月 18 日 OMB 政策窗口打出的 ~15x 倍数折价。",
        scatterChart: {
          caption: "全球 9 家代表性 CXO：2026E 营收增速（%）vs. Forward P/E（x），气泡大小按市值权重",
          xLabel: "2026E 营收增速中枢",
          xSuffix: "%",
          yLabel: "2026E Forward P/E",
          ySuffix: "x",
          xMid: 22,
          yMid: 28,
          quadrants: [
            "高增高估（溢价赛道）",
            "低增高估（防守/重估）",
            "低增低估（周期承压）",
            "高增低估（黄金错杀区）",
          ],
          points: [
            { label: "药明康德", x: 41, y: 19.1, size: 69.5, highlight: true, note: "持续经营 +40–42% · 54.2% 毛利" },
            { label: "药明合联", x: 45, y: 37.5, size: 9.6, note: "ADC 龙头 · 增速 +40–50%" },
            { label: "Bachem", x: 37.5, y: 40, size: 7.5, note: "瑞士纯多肽 · EBITDA 仅药明一半" },
            { label: "Samsung Bio", x: 20, y: 37.5, size: 46, note: "零地缘溢价 · 营业利润率 ~43%" },
            { label: "Lonza", x: 11.5, y: 31.5, size: 53, note: "友岸纯 CDMO · 33% EBITDA" },
            { label: "药明生物", x: 18.5, y: 25, size: 23.8, note: "大分子前二 · 46.2% 毛利" },
            { label: "康龙化成", x: 19, y: 47.5, size: 12, note: "A 股稀缺溢价 · 净利率 10.4%" },
            { label: "凯莱英", x: 17, y: 42.5, size: 7.5, note: "小分子 CDMO · 净利率 15.8%" },
            { label: "Charles River", x: 1.5, y: 17, size: 9.5, note: "纯前端 CRO · 增长停滞" },
          ],
        },
        appendix: {
          title: "展开核对：药明康德 2019–2026E 穿越新冠周期的利润率跃迁",
          intro: "新冠大单退潮仅用 2 年即完成消化，经调整 Non-IFRS 净利率从 18.7% 一路跃升至 40.4%：",
          items: [
            { label: "2019 → 2021（早期扩张）", value: "营收 ¥128.7 亿 → ¥229.0 亿", note: "Non-IFRS 净利 ¥24.1 亿 → ¥51.3 亿，净利率 18.7% → 22.4%" },
            { label: "2022 → 2024（新冠峰值与消化）", value: "营收 ¥393.6 亿 → ¥392.4 亿", note: "Non-IFRS 净利 ¥94.0 亿 → ¥105.8 亿，净利率逆势升至 27.0%" },
            { label: "2025 → 9M2026（TIDES + 商业化破百）", value: "营收 ¥454.6 亿 → 9M ¥455.4 亿", note: "Non-IFRS 净利 ¥149.6 亿（32.9%）→ 9M ¥183.8 亿（40.4%）" },
            { label: "FY2026E（中枢预测）", value: "营收 ¥614.5 亿 / Non-IFRS ¥242.0 亿", note: "净利率 ~39.4%，经调整 FCF 指引 ¥145–155 亿" },
          ],
        },
      },
      en: {
        title: "Mispricing Quadrant: Global CXO 2026E Growth vs. Forward P/E",
        stance: "WuXi sits alone in the bottom-right golden mispricing quadrant: 41% growth at 19.1x vs 35x–45x for peers with comparable momentum",
        summary:
          "Plotting 2026E revenue growth (x-axis, 22% crosshair) against Forward P/E (y-axis, 28x crosshair), sized by USD market cap: WuXi AppTec is the sole high-growth, low-multiple outlier, reflecting a ~15x multiple discount ahead of Dec 18.",
        scatterChart: {
          caption: "9 Global CXO Peers: 2026E Revenue Growth (%) vs. Forward P/E (x), Bubble Size = Market Cap",
          xLabel: "2026E Revenue Growth",
          xSuffix: "%",
          yLabel: "2026E Forward P/E",
          ySuffix: "x",
          xMid: 22,
          yMid: 28,
          quadrants: [
            "High Growth / High P/E",
            "Low Growth / High P/E",
            "Low Growth / Low P/E",
            "High Growth / Low P/E (Mispriced)",
          ],
          points: [
            { label: "WuXi AppTec", x: 41, y: 19.1, size: 69.5, highlight: true, note: "Cont. +40–42% · 54.2% GM" },
            { label: "WuXi XDC", x: 45, y: 37.5, size: 9.6, note: "ADC leader · +40–50% growth" },
            { label: "Bachem", x: 37.5, y: 40, size: 7.5, note: "Swiss peptide · half WuXi margin" },
            { label: "Samsung Bio", x: 20, y: 37.5, size: 46, note: "Zero-geo premium · ~43% OPM" },
            { label: "Lonza", x: 11.5, y: 31.5, size: 53, note: "Friend-shoring pure CDMO" },
            { label: "WuXi Bio", x: 18.5, y: 25, size: 23.8, note: "Top-2 biologics · 46.2% GM" },
            { label: "Pharmaron", x: 19, y: 47.5, size: 12, note: "A-share premium · 10.4% NI" },
            { label: "Asymchem", x: 17, y: 42.5, size: 7.5, note: "Small-mol CDMO · 15.8% NI" },
            { label: "Charles River", x: 1.5, y: 17, size: 9.5, note: "Front-end CRO · stalled growth" },
          ],
        },
        appendix: {
          title: "Long-Cycle Trajectory: 2019–2026E Margin Expansion Through COVID Digestion",
          intro: "Post-COVID digestion took only two years, lifting Non-IFRS net margin from 18.7% to 40.4% in 9M2026:",
          items: [
            { label: "2019 → 2021 (Early Expansion)", value: "Rev ¥12.87B → ¥22.90B", note: "Non-IFRS NI ¥2.41B → ¥5.13B; margin 18.7% → 22.4%" },
            { label: "2022 → 2024 (COVID Peak & Base Reset)", value: "Rev ¥39.36B → ¥39.24B", note: "Non-IFRS NI ¥9.40B → ¥10.58B; margin expanded to 27.0%" },
            { label: "2025 → 9M2026 (TIDES + 103 Commercial)", value: "Rev ¥45.46B → 9M ¥45.54B", note: "Non-IFRS NI ¥14.96B (32.9%) → 9M ¥18.38B (40.4%)" },
            { label: "FY2026E (Midpoint Guidance)", value: "Rev ¥61.45B / Non-IFRS ¥24.20B", note: "~39.4% net margin; adjusted FCF guidance ¥14.5–15.5B" },
          ],
        },
      },
    },

    // 6. Funnel, GLP-1 Dual-Kill & India vs China+N (Diagram Flowchart)
    {
      id: "funnel-glp1",
      released: true,
      layout: "diagram",
      source: "药明康德 2026 三季报业绩发布会材料、Divi's / Syngene 财报与 Pharmexcil 供应链数据",
      zh: {
        title: "3,863 分子漏斗、GLP-1 双杀引擎与印度 5–8 年产能代差",
        stance: "小分子商业化首破百个（103 个），同时通吃注射多肽与口服小分子 GLP-1；真正承接非中国订单的不是印度，而是药明自有 China+N",
        summary:
          "双轨拆解药明康德不可替代的物理护城河：上轨看 Follow-the-Molecule 3,863 个管线如何靠商业化破百与 GLP-1 双杀引爆利润杠杆；下轨拷问产业转移终局——印度存在 5–8 年物理产能代差与 60%–70% 起始物料中国依赖，药明靠常州/泰兴 + 瑞士 + 特拉华 + 新加坡大士闭环全球交付。",
        diagram: {
          mode: "flowchart",
          caption: "双轨流程图：3,863 分子漏斗 × GLP-1 双杀 vs. 印度替代证伪 × China+N 全球化",
          tracks: [
            {
              title: "轨道一：Follow-the-Molecule 3,863 管线漏斗 & GLP-1 双杀",
              subtitle: "AI 喂大前端分子池 → 后端 103 个商业化项目暴力释放经营杠杆",
              tone: "core",
              steps: [
                {
                  step: "漏斗入口 R",
                  title: "AI 助推高频物理合成",
                  badge: "45 万+ 新分子/年",
                  metric: "9M 转化 314 个",
                  note: "AI 虚拟生成海量候选物反倒逼高频湿实验合成，药明锁定全球 6,000+ 药企入口",
                },
                {
                  step: "临床前 & I 期",
                  title: "规模广撒网锁客",
                  badge: "3,264 个 (+363)",
                  metric: "单项 $20 万–$150 万",
                  note: "交付周期压缩 30%–50%、成本省 40%–60%，低成本沉淀海量未来商业化种子",
                },
                {
                  step: "临床 II & III 期",
                  title: "工艺定型与监管绑定",
                  badge: "402 + 94 个分子",
                  metric: "单项 $150 万–$2,000 万",
                  note: "深度写入 FDA 注册备案文件，客户进入工艺验证后切换意愿急剧下降",
                },
                {
                  step: "商业化破百 + 双杀",
                  title: "多肽 + 口服 GLP-1 通吃",
                  badge: "103 商业化 (+20)",
                  metric: "13 万升 SPPS",
                  note: "既握 Tirzepatide 等 24+ 多肽管线，又吃下礼来口服小分子 Orforglipron 复杂合成（D&M +65.6%）",
                },
              ],
            },
            {
              title: "轨道二：印度能接棒吗？vs. 药明 China+N 全球化网络",
              subtitle: "未来 5–10 年印度难替创新药极核，真正承接海外合规的是药明自建海外基地",
              tone: "risk",
              steps: [
                {
                  step: "印度现状",
                  title: "Divi's / Syngene 短板",
                  badge: "仿制药 API 强",
                  metric: "60%–70% KSM 靠中国",
                  note: "印度可接低复杂度中间体与仿制原料药，但底层起始物料与特种试剂高度受制于中国化工集群",
                },
                {
                  step: "物理与合规代差",
                  title: "5–8 年多肽产能悬崖",
                  badge: "FDA 零缺陷背书",
                  metric: "数千升 vs 13 万升",
                  note: "印度 SPPS 放量延至 2020s 末期且历史上频发 Form 483；药明常州 2026 通过 FDA 飞行检查零缺陷",
                },
                {
                  step: "欧美合规枢纽",
                  title: "瑞士库威 + 美国特拉华",
                  badge: "2026 底投运",
                  metric: "中欧/北美本地化",
                  note: "瑞士 Couvet 喷雾干燥与口服包装已启用；美国特拉华 Middletown 大规模制剂基地 2026 底投产",
                },
                {
                  step: "亚洲中立王牌",
                  title: "新加坡大士 Tuas 一期",
                  badge: "2027 年投产",
                  metric: "China + N 闭环",
                  note: "原料药及研发生产一体化基地 2027 落地，但未来 18–24 个月绝大部分商业化交付物理上仍在境内",
                },
              ],
            },
          ],
          callout: {
            title: "上游原料涨价护盾 & 全球化过渡窗口",
            body: "直接材料（保护氨基酸/树脂/手性催化剂）涨价 10% 静态冲击毛利 1.5–1.8 个百分点，但商业化大单普遍带成本转嫁条款（Pass-Through），叠加 13 万升集采压价与连续流降溶剂 30%–50%，通胀完全可控；真正需跨越的是海外产能占总产能达 25%–30% 前的 18–24 个月政策过渡期。",
            tone: "info",
          },
        },
      },
      en: {
        title: "3,863-Molecule Funnel, GLP-1 Dual Engine & India’s 5–8 Yr Gap",
        stance: "Commercial projects topped 100 (103) while capturing both injectable peptide and oral small-molecule GLP-1s; WuXi’s own China+N—not India—absorbs ex-China orders",
        summary:
          "Two-track moat map: Track 1 traces how 3,863 active molecules and the GLP-1 dual-kill engine ignite operating leverage; Track 2 exposes India’s 5–8 year SPPS capacity gap and 60%–70% China KSM reliance versus WuXi’s Changzhou/Taixing + Switzerland + Delaware + Singapore network.",
        diagram: {
          mode: "flowchart",
          caption: "Two-Track Flowchart: 3,863-Pipeline Funnel × GLP-1 Dual-Kill vs. India Gap × China+N Network",
          tracks: [
            {
              title: "Track 1: Follow-the-Molecule 3,863 Funnel & GLP-1 Dual-Kill",
              subtitle: "AI expands physical synthesis demand → 103 commercial drugs unlock massive leverage",
              tone: "core",
              steps: [
                {
                  step: "Entry · R",
                  title: "AI Fuels High-Throughput R",
                  badge: "450k+ mols/yr",
                  metric: "314 R→D in 9M26",
                  note: "AI generates virtual candidates exponentially, forcing pharma to outsource physical Make-Test synthesis to WuXi",
                },
                {
                  step: "Preclin & Ph I",
                  title: "Broad Early Pipeline Seed",
                  badge: "3,264 mols (+363)",
                  metric: "$0.2M–$1.5M / drug",
                  note: "Cuts CMC timelines 30%–50% and costs 40%–60%, locking in 6,000+ global pharma clients early",
                },
                {
                  step: "Phase II & III",
                  title: "GMP & Regulatory Lock-In",
                  badge: "402 + 94 mols",
                  metric: "$1.5M–$20M / drug",
                  note: "Embedded into FDA regulatory filings; switching sites requires 18–36m PAS re-validation",
                },
                {
                  step: "Commercial + GLP-1",
                  title: "Peptide + Oral Dual-Kill",
                  badge: "103 Comm. (+20)",
                  metric: "130,000L SPPS",
                  note: "Wins both injectable peptides (Tirzepatide, 24+ GLP-1s) and oral small-molecule Orforglipron (D&M +65.6%)",
                },
              ],
            },
            {
              title: "Track 2: Can India Replace WuXi? vs. China+N Global Footprint",
              subtitle: "India trails by 5–8 years on complex SPPS; WuXi’s own offshore sites capture non-China demand",
              tone: "risk",
              steps: [
                {
                  step: "India CXO",
                  title: "Divi’s / Syngene Limits",
                  badge: "Generic API edge",
                  metric: "60%–70% China KSM",
                  note: "Competent in basic intermediates and generic APIs, yet heavily reliant on China for starting materials & reagents",
                },
                {
                  step: "Scale & FDA Gap",
                  title: "5–8 Year SPPS Chasm",
                  badge: "Zero-defect FDA",
                  metric: "Low-10k L vs 130k L",
                  note: "Indian SPPS scale lags until late 2020s with mixed Form 483 history; WuXi Changzhou passed 2026 unannounced FDA audit cleanly",
                },
                {
                  step: "EU & US Hubs",
                  title: "Couvet CH + Delaware US",
                  badge: "Late-2026 Start",
                  metric: "Local-for-Local",
                  note: "Switzerland spray-drying/packaging live; Middletown, Delaware large-scale drug-product plant starts late 2026",
                },
                {
                  step: "Neutral Ace",
                  title: "Singapore Tuas Phase 1",
                  badge: "2027 Launch",
                  metric: "China + N Shield",
                  note: "Integrated API site launches in 2027, though bulk commercial output remains physically in China for the next 18–24 months",
                },
              ],
            },
          ],
          callout: {
            title: "Raw Material Pass-Through & 18–24 Month Transition Window",
            body: "A +10% raw material spike cuts GM by 1.5–1.8pct statically, but commercial contracts carry pass-through clauses, 130k L scale commands procurement power, and flow chemistry cuts solvents 30%–50%. The true vulnerability is the 18–24 month bridge until offshore capacity reaches 25%–30% of group output.",
            tone: "info",
          },
        },
      },
    },

    // 7. Dilution & Forensic FX Audit (Compare)
    {
      id: "dilution-fx",
      released: true,
      layout: "compare",
      source: "药明康德 2026 三季报附注、2026-11 月末港交所月报表、股东减持及员工持股过户公告",
      zh: {
        title: "双账穿透：真实股本扩张 +5.1% 账本 vs. ¥9.49 亿隐藏汇兑暗雷",
        stance: "左手拆穿“回购缩股”幻觉（30.35 亿股反扩 +5.1%），右手还原人民币升值至 6.66 制造的 ¥9.49 亿隐形汇兑错配",
        summary:
          "买方尽调最易漏算的两笔隐形账：股本端，高价 H 股配售与可转债转股抵消了 A 股回购注销，叠加大股东套现 ¥54 亿；损益端，美元贬至 6.66 令账面净利息收入 +¥6.20 亿倒挂成财务费用 ¥3.29 亿，砸低了扣非净利却无损真实造血。",
        compare: {
          left: {
            name: "账本一：真实股本稀释账（28.88 亿 → 30.35 亿，+5.1%）",
            lines: [
              "基准与真注销：2024 末经 30 亿回购注销降至 ~28.88 亿股；2025 年再斥资 ~¥20 亿注销约 0.25–0.30 亿股 A 股（缩股 ~-1.0%）。",
              "H 股配售与 CB 全额转股（主力扩张）：2025-08 以 HK$104.27 闪电配售 7,380 万新 H 股（募资 HK$76.47 亿，+2.5%）；2026 年 5–9 月 ¥67.8 亿零息可转债于 HK$153 全额转股新增 ~5,115 万新 H 股（+1.7%），合计补充 ~¥140 亿离岸建厂资金。",
              "非注销回购与库存股：2026-06 ¥10 亿 A 股回购（均价 ¥103.08，970.12 万股）于 12 月初非交易过户至 2026 员工持股计划（0% 缩股）；另有 2,014.89 万股 H 股库存股用于奖励信托。",
              "实控人减持污点与算账铁律：李革及 18 家一致行动人于 2025 底–2026 初减持 2% 套现约 ¥54 亿。截至 2026-12-08 注册总股本 30.3490 亿股（剔除 H 股库存股流通 30.1476 亿），估值建模严禁沿用旧版 28.9 亿股！",
            ],
          },
          right: {
            name: "账本二：¥9.49 亿外汇错配排雷与顶级资产负债表体检",
            lines: [
              "财务费用倒挂公式：2026 人民币升至 USD/CNY = 6.66（每升值 1% 静态压低毛利 0.35–0.45 个百分点 / 税前利润 ¥3.5–4.5 亿）。9M2026 利息收入 ¥7.83 亿 − 利息费用 ¥1.63 亿 = 净利息收入 +¥6.20 亿，账面财务费用却为支出 ¥3.29 亿 → 轧差倒推隐含 ~¥9.49 亿净汇兑损失及手续费！",
              "穿透扣非与 Non-IFRS ¥19.03 亿剪刀差：汇兑损失计入经常性损益直接砸低 CAS 扣非净利（¥164.77 亿），而外汇远期套保公允价值收益（+¥1.64 亿）被踢出扣非。2026H1 归母 SBC 仅 ¥3.40 亿（占营收 1.18%），剪刀差主因系剔除汇兑与并购摊销，非滥发股权激励。",
              "零商誉雷区与极速回款：期末商誉仅 ¥8.62 亿（占归母净资产 ¥968.45 亿的 0.89%）；应收账款 ¥98.18 亿（占年化营收 ~16%），合同负债 ¥41.38 亿，资产负债率仅 22.13%。",
              "超级现金流安全垫：9M2026 OCF ¥171.93 亿（+50.65%，OCF/扣非 = 1.04x），CapEx ¥50.82 亿（全年指引上调至 ¥80–85 亿），广义现金 ¥534.77 亿（货币资金 371.34 + 交易性金融资产 163.43），全年 FCF 指引反上调至 ¥145–155 亿。",
            ],
          },
        },
        appendix: {
          title: "展开核对：2026-11 月末股本结构与 2026Q3 核心筹码分布",
          intro: "外资与港股机构掌握边际定价权，是 H 股反超 A 股溢价 +8.74% 的直接资金根源：",
          items: [
            { label: "注册总股本拆解（2026-11-30）", value: "30.3490 亿股", note: "A 股 24.7328 亿（81.49%）+ H 股 5.6162 亿（18.51%，含 0.2015 亿库存股）" },
            { label: "北向资金 + H 股外资定价权", value: "沪股通 10.21% + H 股 18.5%", note: "香港中央结算为第一大名义股东；Q3 末 416 家机构持有 A 股 9.57 亿股（31.54%）" },
            { label: "实控人 G&C 阵营持股", value: "相对控股（无单一控股股东）", note: "G&C VI 4.19%、IV 3.07%、V 2.14%、VII 1.11% 等 18 家一致行动主体联合控制" },
          ],
        },
      
        deepDives: [
          {
            "tag": "股本与汇率暗账",
            "prompt": "公司明明一直在回购 A 股，为什么总股本反倒比前年多了 5.1%？",
            "summary": "核心结论：A 股回购只注销了约 1%，但 H 股闪电配售加可转债全额转股一口气新发了超 1.25 亿股，外加实控人减持 ¥54 亿——算估值必须用最新的 30.35 亿股。",
            "points": [
              {
                "label": "左手小注销、右手大增发：总股本扩至 30.35 亿股",
                "value": "H 股配售 +7,380 万股 · 可转债转股 +5,115 万股",
                "text": "虽然融回约 ¥140 亿海外建厂资金，但老股东持股比例被实打实摊薄了 5.1%，绝不能沿用老版 28.9 亿股算便宜估值。"
              },
              {
                "label": "外汇敏感度：人民币每升值 1%，少赚 ¥3.5–4.5 亿",
                "value": "美元营收占比高 · 静态压低毛利 0.35–0.45 个百分点",
                "text": "盯紧美元兑人民币汇率波动，它是造成扣非净利与调整后净利剪刀差的核心原因。"
              }
            ]
          }
        ],
      },
      en: {
        title: "Forensic Ledger: +5.1% Share Expansion vs. ¥949M Hidden FX Loss",
        stance: "Left side debunks the 'net buyback shrink' myth (3.035B shares, +5.1%); right side exposes the ¥949M hidden FX loss at USD/CNY 6.66",
        summary:
          "Two hidden lines every institutional model must correct: on equity, H-share issuance and CB conversion outpaced A-share cancellations alongside a ¥5.4B founder sale; on the P&L, RMB appreciation inverted +¥620M net interest into -¥329M finance expense, depressing CAS recurring profit without hurting true cash flow.",
        compare: {
          left: {
            name: "Ledger 1: True Share-Count Dilution (2.888B → 3.035B, +5.1%)",
            lines: [
              "Baseline & true cancellations: YE2024 stood at ~2.888B shares after ¥3.0B cancellations; 2025 cancelled another ~25–30M A-shares (~¥2.0B, -1.0% shrink).",
              "H-share & CB expansion (net dilutive): Aug 2025 placed 73.8M new H-shares at HK$104.27 (HK$7.65B net, +2.5%); May–Sep 2026 converted ¥6.78B 0% CBs at HK$153 into ~51.15M new H-shares (+1.7%), raising ~¥14B offshore for overseas plants.",
              "Non-cancelled ESOP buybacks: June 2026’s ¥1.0B A-share buyback (9.70M shares @ ¥103.08) transferred to the 2026 ESOP in Dec (0% shrink); another 20.15M H-shares sit in treasury for incentive trusts.",
              "Founder overhang & modeling rule: Founder Dr. Li Ge’s 18 G&C entities sold 2% (~¥5.4B) across late-2025/Jan-2026. Registered shares now total 3.0349B (3.0148B ex-H treasury)—never model on stale 2.89B share counts.",
            ],
          },
          right: {
            name: "Ledger 2: ¥949M FX Mismatch & Fortress Balance Sheet",
            lines: [
              "Finance expense inversion math: RMB strength to USD/CNY 6.66 clips GM ~0.35–0.45pct / PBT ¥350–450M per +1% move. 9M26 interest income (¥783M) minus expense (¥163M) = +¥620M net interest, yet finance expense booked -¥329M → implies ~¥949M hidden net FX loss.",
              "Explaining the ¥1.90B Non-IFRS vs Recurring gap: FX losses hit CAS recurring profit (¥16.48B) while offsetting FX forward gains (+¥164M) sit outside it. H1 SBC was just ¥340M (1.18% of rev)—Non-IFRS (¥18.38B) mainly strips FX & M&A amortization, not lavish stock comp.",
              "Clean balance sheet: Goodwill is just ¥862M (0.89% of ¥96.85B equity); receivables ¥9.82B (~16% of annualized rev), contract liabilities ¥4.14B, debt-to-assets only 22.13%.",
              "Elite cash conversion: 9M26 OCF surged +50.65% to ¥17.19B (1.04x recurring profit) against ¥5.08B CapEx (FY26E raised to ¥8.0–8.5B); cash & trading assets hit ¥53.48B while FY26E FCF guidance was raised to ¥14.5–15.5B.",
            ],
          },
        },
        appendix: {
          title: "Registry Check: Nov 30, 2026 Share Split & Q3 Institutional Ownership",
          intro: "Offshore capital sets marginal pricing—explaining H-shares’ +8.74% premium over A-shares:",
          items: [
            { label: "Registered Shares (Nov 30, 2026)", value: "3.0349B shares", note: "2.4733B A-shares (81.49%) + 561.62M H-shares (18.51%, incl. 20.15M treasury)" },
            { label: "Foreign & Southbound Pricing Power", value: "10.21% Connect + 18.5% H-share", note: "HKSCC is the #1 nominee; 416 institutions held 957M A-shares (31.54%) at Q3-end" },
            { label: "Founder Concert Group (G&C)", value: "Relative control", note: "18 G&C entities (incl. VI 4.19%, IV 3.07%, V 2.14%, VII 1.11%) with no single controlling holder" },
          ],
        },
      },
    },

    // 8. Geopolitics (Flow — Dec 18 OMB Countdown & 3-Tier US Stress Test)
    {
      id: "geopolitics",
      released: true,
      layout: "flow",
      source: "FY2026 NDAA（P.L. 119-60）第 851 条、哥伦比亚特区联邦法院判例及 1.45x 去杠杆压测模型",
      zh: {
        title: "地缘压力测试：12/18 OMB 倒计时与 77.1% 北美敞口三档极压",
        stance: "5 年 Safe Harbor 缓冲下短期硬休克概率低，但若 12/18 被 OMB 点名，市场会立刻把远期 -30% 利润折损折现至 Bear 底部 ¥90–100",
        summary:
          "2026H1 美国客户贡献 77.1% 营收（对应 FY2026E 中值 ¥614.5 亿中的 ¥473.2 亿）。鉴于重资产 CDMO 存在折旧与研发团队刚性，按行业基准 1.45x 固定成本去杠杆系数，对北美营收下滑 -15% / -30% / -50% 做三档底线压测（锚定 30.35 亿总股本与基准净利 ¥242.0 亿）。",
        flow: {
          caption: "北美 77.1% 营收敞口三档地缘冲击传导链（基于 FY2026E 基准：营收 ¥614.5 亿 / Non-IFRS 净利 ¥242.0 亿 / EPS ¥7.97）",
          kickers: ["北美冲击情景", "1.45x 固定成本去杠杆", "盈利底线与现价隐含 P/E"],
          stages: [
            {
              title: "一档·轻度冲击：北美营收 -15%（Safe Harbor 温和分流）",
              badge: "温水缓降情景",
              tone: "fast",
              bottleneck: "OMB 虽列单但严格执行 5 年存量合同安全港（Safe Harbor），叠加 FDA 换厂重验证耗时 18–36 个月，新签温和向欧美/新加坡分流。",
              catalyst: "对集团总营收静态冲击 -11.5%（降至 ¥543.5 亿），按 1.45x 经营去杠杆传导，经调整 Non-IFRS 净利润回落 -16.7%。",
              result: "压测后 Non-IFRS 净利守住 ¥201.5 亿（EPS ¥6.64），对应当前 A 股 ¥152.56 隐含 P/E 由 19.1x 抬升至 23.0x，基本面韧性仍极强。",
              metric: "净利 ¥201.5 亿 · 23.0x P/E",
            },
            {
              title: "二档·中度冲击：北美营收 -30%（OMB 列单 + MNC 加速转单）",
              badge: "市场即时折现锚",
              tone: "mid",
              bottleneck: "12/18 OMB 直接点名药明康德，且部分美国大药企为规避声誉与联邦医保采购合规风险，主动提前加速将早期与中期管线转单。",
              catalyst: "集团总营收承压 -23.1%（降至 ¥472.6 亿），经 1.45x 固定成本去杠杆放大后，Non-IFRS 净利润大降 -33.5%。",
              result: "压测后 Non-IFRS 净利跌至 ¥160.9 亿（EPS ¥5.30），现价隐含 P/E 飙至 28.8x；若市场立刻按 15x–17x 估值折现，对应 Bear 底部 ¥90–100。",
              metric: "净利 ¥160.9 亿 · 28.8x P/E",
            },
            {
              title: "三档·极端休克：北美营收 -50%（全面禁令 + 提前断供违约）",
              badge: "尾部仓位边界",
              tone: "warn",
              bottleneck: "国会或行政令取消/大幅缩短 5 年安全港，叠加全面断供，迫使在研后期及商业化项目强制终止。",
              catalyst: "集团总营收腰斩近四成（-38.5% 至 ¥377.9 亿），重资产折旧与 1.18 万硕博薪酬刚性触发 -55.8% 利润塌方。",
              result: "压测后 Non-IFRS 净利降至 ¥106.9 亿（EPS ¥3.52），现价隐含 P/E 高达 43.3x；短期因断药风险概率极低，但决定了地缘事件前严禁满仓重赌。",
              metric: "净利 ¥106.9 亿 · 43.3x P/E",
            },
          ],
        },
        appendix: {
          title: "展开核对：2025-12-18 至 2026-12-18 BIOSECURE 法案完整司法与立法时间线",
          intro: "从成法、DoD 突袭、联邦法院大胜到 12 月 18 日 OMB 终极窗口，五大关键节点全景存档：",
          items: [
            { label: "2025-12-18（成法）", value: "FY2026 NDAA 第 851 条生效", note: "未直接点名公司，确立 DoD 1260H + OMB 独立清单双轨机制，并赋予存量合同 5 年 Safe Harbor" },
            { label: "2026-06（行政突袭）", value: "DoD 列入 1260H 清单", note: "美国国防部将药明康德正式纳入 1260H 名单，引发短期剧烈波动" },
            { label: "2026-08-07（司法大胜）", value: "联邦法院批准初步禁令", note: "哥伦比亚特区联邦地区法院裁定 DoD 程序违反《行政程序法》（武断且反复无常）" },
            { label: "2026-11-05（撤单留尾巴）", value: "DoD 正式移出 1260H", note: "《联邦公报》正式撤单，但附带 without prejudice（保留未来依据新证据重新列单权利）" },
            { label: "2026-12-18（终极窗口）", value: "OMB 首批 BCCs 清单截止", note: "参议员 Jim Banks 等鹰派猛烈施压 OMB 主任 Russell Vought，要求绕过 1260H 直接点名药明系" },
          ],
        },
      
        deepDives: [
          {
            "tag": "北美极端压测",
            "prompt": "美国客户占了 77.1% 营收，要是真被美国清单点名会跌到哪？",
            "summary": "核心结论：有 5 年存量合同安全港（Safe Harbor）且药企换厂至少耗时 18–36 个月，短期不会断崖；但若被点名导致北美砍单 30%，市场可能立刻折现到 ¥90–¥100 底部。",
            "points": [
              {
                "label": "轻度冲击（北美 -15%）：主业依然极稳",
                "value": "净利守住 ¥201.5 亿 · 对应现价 23 倍 PE",
                "text": "存量药受安全港保护，仅新签订单温和流向欧美与新加坡基地，基本面韧性极强。"
              },
              {
                "label": "中度冲击（北美 -30%）：固定折旧放大跌幅",
                "value": "净利降至 ¥160.9 亿 · 悲观底价 ¥90–¥100",
                "text": "重资产药厂有 1.45 倍固定成本去杠杆效应，营收少 23% 会让利润掉 33.5%，这是地缘黑天鹅下的核心安全底线。"
              }
            ]
          }
        ],
      },
      en: {
        title: "Geopolitical Stress Test: Dec 18 OMB Countdown & 77.1% US Exposure",
        stance: "The 5-year Safe Harbor makes an immediate -50% cliff unlikely, yet a Dec 18 OMB listing would pull forward -30% earnings damage straight to a ¥90–100 floor",
        summary:
          "US clients generated 77.1% of H1 2026 revenue (¥47.32B of the ¥61.45B FY26E midpoint). Applying a 1.45x fixed-cost operating deleverage factor on 3.035B shares (base Non-IFRS NI ¥24.20B / EPS ¥7.97) maps three US shock tiers: -15%, -30%, and -50%.",
        flow: {
          caption: "3-Tier US Revenue Shock Stress Test (Base FY26E: ¥61.45B Rev / ¥24.20B Non-IFRS NI / ¥7.97 EPS)",
          kickers: ["US Shock Scenario", "1.45x Operating Deleverage", "Earnings & Implied P/E Floor"],
          stages: [
            {
              title: "Tier 1 · Mild Shock: US Revenue -15% (5-Yr Safe Harbor Drift)",
              badge: "Gradual Diversion",
              tone: "fast",
              bottleneck: "OMB designates WuXi but honors the 5-year legacy Safe Harbor; 18–36m FDA PAS barriers keep commercial drugs sticky while new bookings drift slowly.",
              catalyst: "Group revenue dips -11.5% to ¥54.35B; 1.45x operating deleverage cuts Non-IFRS net profit by -16.7%.",
              result: "Stressed Non-IFRS NI holds at ¥20.15B (EPS ¥6.64), lifting implied A-share P/E (at ¥152.56) from 19.1x to 23.0x—still highly resilient.",
              metric: "NI ¥20.15B · 23.0x P/E",
            },
            {
              title: "Tier 2 · Moderate Shock: US Revenue -30% (OMB List + MNC Shifts)",
              badge: "Instant Market Pricing",
              tone: "mid",
              bottleneck: "OMB lists WuXi on Dec 18 and US Big Pharma accelerates early/mid-stage pipeline transfers to avoid federal contracting and reputational friction.",
              catalyst: "Group revenue falls -23.1% to ¥47.26B; 1.45x deleverage compresses Non-IFRS net profit by -33.5%.",
              result: "Stressed Non-IFRS NI drops to ¥16.09B (EPS ¥5.30; 28.8x implied P/E). If markets instantly price 15x–17x on forward erosion, A-shares hit ~¥90–100 Bear support.",
              metric: "NI ¥16.09B · 28.8x P/E",
            },
            {
              title: "Tier 3 · Tail Shock: US Revenue -50% (Hard Ban + Early Breaches)",
              badge: "Position-Sizing Cap",
              tone: "warn",
              bottleneck: "Congress or executive action revokes/shortens the 5-year Safe Harbor, forcing abrupt termination of late-stage and commercial projects.",
              catalyst: "Group revenue contracts -38.5% to ¥37.79B; rigid depreciation and 11,834 MSc/PhD payroll trigger a -55.8% profit drop.",
              result: "Stressed Non-IFRS NI falls to ¥10.69B (EPS ¥3.52; 43.3x implied P/E). Low near-term probability due to drug-shortage risk, but forbids max-sizing before Dec 18.",
              metric: "NI ¥10.69B · 43.3x P/E",
            },
          ],
        },
        appendix: {
          title: "Legal Archive: Full BIOSECURE Timeline (Dec 18, 2025 → Dec 18, 2026)",
          intro: "Five statutory and judicial milestones leading into the Dec 18, 2026 OMB cutoff:",
          items: [
            { label: "2025-12-18 (Enacted)", value: "FY2026 NDAA Sec. 851 Signed", note: "No named firms in statute; created dual DoD 1260H + OMB BCCs tracks with a 5-year Safe Harbor for existing contracts" },
            { label: "2026-06 (DoD Action)", value: "Added to 1260H List", note: "Pentagon placed WuXi AppTec on the 1260H list, sparking sharp sell-off" },
            { label: "2026-08-07 (Court Win)", value: "Preliminary Injunction Granted", note: "US District Court (D.C.) ruled DoD’s listing arbitrary and capricious under the APA" },
            { label: "2026-11-05 (Removal)", value: "Removed Without Prejudice", note: "DoD removed WuXi from 1260H in the Federal Register while explicitly preserving the right to relist on new evidence" },
            { label: "2026-12-18 (Cutoff)", value: "OMB Initial BCCs List Due", note: "Sen. Jim Banks and China hawks are pressing OMB Director Russell Vought to designate WuXi independently" },
          ],
        },
      },
    },

    // 9. Valuation (Scenarios + Formula + 6 Quarterly KPIs + Tactical Entry & Kill Switches)
    {
      id: "valuation",
      released: true,
      layout: "scenarios",
      source: "药明康德 FY2026E 去重 SOTP 模型、FY2027E 三情景推演（30.35 亿总股本，A 股现价 ¥152.56 / H 股 HK$194.90）",
      zh: {
        title: "去重 SOTP 估值、三情景标尺与 12/18 击球纪律",
        stance: "去重 SOTP 基准价值 ¥4,883.4 亿（A 股 ¥160.9 / H 股 HK$189.0），现价赔率平平；盯紧 ≤¥125 左侧黄金坑与豁免右侧突破，只买 A 股",
        summary:
          "严防 SBC 当免费成本与利息重复计价：按扣 SBC、剔利息与汇兑的 FY2026E Core Owner NOPAT（¥222.0 亿）给分部倍数得主业 EV ¥4,416.0 亿，加上去重超额现金 ¥400.0 亿与税后药明合联 14.14% 股权 ¥67.4 亿，合 ¥4,883.4 亿（与三情景概率加权 ¥4,900 亿误差仅 0.3%）。",
        formula: {
          title: "严格去重 SOTP 基准股权估值公式（FY2026E 扣 SBC 所有者盈余口径）",
          expression:
            "股权总价值 = 主业 EV (¥4,416.0 亿) + 超额净现金 (¥400.0 亿) + 药明合联税后股权 (¥67.4 亿) = ¥4,883.4 亿",
          variables: [
            {
              symbol: "主业 Core EV（19.9x 综合）",
              meaning: "小分子 133.0×17x (2,261) + TIDES 73.0×26x (1,898) + Testing 10.5×16x (168) + Biology 6.5×16x (104) − 总部 1.0×15x (-15)",
              value: "¥4,416.0 亿（现价隐含仅 18.8x）",
            },
            {
              symbol: "Core Owner NOPAT",
              meaning: "9M 核心营业利润 199.43 亿剔净利息 +6.20 亿、还原汇损 -9.49 亿 → 扣 SBC 后 EBIT 202.72 亿 × (1-18.89%) 并年化至 614.5 亿",
              value: "¥222.0 亿（精确衔接 Non-IFRS ¥242 亿）",
            },
            {
              symbol: "超额净现金（严格去重）",
              meaning: "广义现金 534.77 亿（货币 371.34 + 理财 163.43）− 银行债 79.83 亿 − 营运及租赁缓冲 54.94 亿",
              value: "¥400.0 亿",
            },
            {
              symbol: "药明合联 14.14%（0.75x MTM）",
              meaning: "约 1.79 亿股 × HK$59.0 × 0.8512 = ¥89.90 亿，按 25% 潜在企业所得税与大宗减持折价扣减",
              value: "¥67.4 亿 → 每股 A ¥160.9 / H HK$189.0",
            },
          ],
          note: "去重铁律确认：主业 Core Owner NOPAT 已 100% 剔除全部利息收入与药明合联权益法利润，零重复计价。",
        },
        scenarios: {
          caption: "未来 12 个月 A 股目标价三情景标尺（锚定 FY2027E 与 30.35 亿股，A 股现价 ¥152.56）",
          cards: [
            {
              tag: "Bull 乐观（25%）",
              title: "12/18 OMB 豁免 + 口服 GLP-1 放量重估",
              headline: "¥213.8 / HK$251.2",
              tone: "bull",
              range: {
                min: 195,
                max: 230,
                scaleMax: 240,
                baseline: 152.56,
                baselineLabel: "A 股现价 ¥152.56",
                unit: "¥",
              },
              metrics: [
                { label: "FY2027E 营收 / Non-IFRS", value: "¥750 亿 / ¥295 亿" },
                { label: "目标估值倍数", value: "22.0x FY27E" },
                { label: "目标总市值", value: "¥6,490 亿" },
                { label: "A 股 / H 股空间", value: "+40.2% / +28.9%" },
              ],
              premise: "12/18 OMB 未点名或实质豁免；礼来口服小分子放量叠加新加坡一期投产，TIDES 维持 +35% 高增。",
              verdict: "地缘折价向全球同行（Lonza/三星）大幅收敛，即便右侧确认后追击仍有可观空间。",
            },
            {
              tag: "Base 基准（50%）",
              title: "5 年 Safe Harbor 缓冲 + 海外产能平稳承接",
              headline: "¥167.8 / HK$197.1",
              tone: "base",
              range: {
                min: 155,
                max: 180,
                scaleMax: 240,
                baseline: 152.56,
                baselineLabel: "A 股现价 ¥152.56",
                unit: "¥",
              },
              metrics: [
                { label: "FY2027E 营收 / Non-IFRS", value: "¥700 亿 / ¥268 亿" },
                { label: "目标估值倍数", value: "19.0x FY27E" },
                { label: "目标总市值", value: "¥5,092 亿" },
                { label: "概率加权期望（A / H）", value: "¥161.4 (+5.8%) / HK$189.7 (-2.7%)" },
              ],
              premise: "OMB 列单但走 5 年 Safe Harbor（或悬而未决），特拉华/新加坡按期落地，2027 增速自然换挡至 ~14%。",
              verdict: "现价 A 股仅余 +5.8% 期望回报、H 股为 -2.7% 负期望，事件落地前切忌在 H 股追高。",
            },
            {
              tag: "Bear 悲观（25%）",
              title: "OMB 强硬列单 + 美企提前 25% 转单",
              headline: "¥96.4 / HK$113.2",
              tone: "bear",
              range: {
                min: 86,
                max: 108,
                scaleMax: 240,
                baseline: 152.56,
                baselineLabel: "A 股现价 ¥152.56",
                unit: "¥",
              },
              metrics: [
                { label: "FY2027E 营收 / Non-IFRS", value: "¥510 亿 / ¥175 亿" },
                { label: "底线估值锚", value: "15x Core NOPAT + ¥450 亿" },
                { label: "目标总市值", value: "¥2,925 亿" },
                { label: "A 股 / H 股回撤", value: "-36.8% / -41.9%" },
              ],
              premise: "OMB 强硬列单并触发部分 MNC 提前 25% 转单，重资产去杠杆压低利润率，Core NOPAT 缩至 ¥165 亿。",
              verdict: "若情绪恐慌错杀跌向 ¥115–125（主业仅 ~13x）乃至百元关口，将构成极佳左侧赔率买点。",
            },
          ],
          gauges: {
            title: "买方每季必看 6 项核心 KPI 仪表盘",
            items: [
              { index: "01", label: "持续经营在手订单 (Backlog)", signal: "锚点 ¥767.4 亿（+36.4%）；连续两季增速破 10% 或环比负增触发红线" },
              { index: "02", label: "美国占比 & 海外基地交付", signal: "盯紧 77.1% 美国敞口向特拉华（2026 底）与新加坡（2027）过渡进度" },
              { index: "03", label: "商业化项目 & R→D 转化", signal: "锚点 103 个商业化项目、9M26 R→D 转化 314 个，验证漏斗健康度" },
              { index: "04", label: "TIDES 营收、分子数与 13 万升", signal: "锚点 9M26 ¥115.2 亿（+46.9%）、分子数 +86% 及产能利用率" },
              { index: "05", label: "Non-IFRS 毛利率 & 汇兑影响", signal: "锚点 54.8% 毛利率（红线 46%），紧盯财务费用隐藏汇兑损益（~¥9.49 亿）" },
              { index: "06", label: "总股本变动 & 真实股东回报", signal: "核查 30.35 亿股是否止扩，¥150 亿级 FCF 能否转为高分红 + 真注销" },
            ],
          },
        },
        appendix: {
          title: "展开核对：12/18 实操击球纪律、五大止损红线 与伟大公司 48.5/60 打分",
          intro: "B 类复利现金牛（6 大基因得分 48.5/60，5–10 年稳健 1.8x–2.5x 复利），严格执行以下交易与止损纪律：",
          items: [
            { label: "左侧黄金击球区（首选 A 股）", value: "A 股 ≤ ¥125（115–125 元）", note: "对应 ~15x FY26E Non-IFRS、剔除净现金/股权后主业仅 ~13x，已充分计价 -20% 北美冲击，果断分批建仓" },
            { label: "右侧确认追击区（首选 A 股）", value: "12/18 确认豁免 → ¥165–170", note: "即便高开 +10%，地缘折价解除后上看 ¥210–240 重估空间，赔率依然优异；一律买折价 A 股（603259.SH）" },
            { label: "止损红线 ① 地缘硬封锁", value: "取消/缩短 5 年 Safe Harbor", note: "OMB 列单且美国取消过渡期，引发 Top 20 MNC 公开宣布终止后期在研合作即无条件离场" },
            { label: "止损红线 ②③ 订单与毛利", value: "在手订单增速 <10% / 毛利 <46%", note: "持续经营 Backlog 连续两季同比 <10% 或环比负增；Non-IFRS 毛利率连续两季跌破 46%" },
            { label: "止损红线 ④⑤ 治理与汇率", value: "实控人再减持 ≥2% / 汇率破 6.20", note: "净现金 >450 亿背景下再度折价融资或大股东 ≥2% 减持；USD/CNY <6.20 叠加核心 GLP-1 客户 50%+ 转自建致 TIDES <15%" },
            { label: "伟大公司 6 基因与 2027 催化剂", value: "总分 48.5 / 60（B 类顶级现金牛）", note: "紧盯 2026-12-18 OMB 清单、2026 底特拉华投运、2027-03 年报指引、2027H1 Orforglipron 爬坡与新加坡一期投产" },
          ],
        },
      },
      en: {
        title: "Deduplicated SOTP, Scenario Ruler & Dec 18 Tactical Discipline",
        stance: "Deduplicated SOTP fair value ¥488.34B (A ¥160.9 / H HK$189.0); wait for a ≤¥125 panic dip or post-exemption breakout, and buy A-shares only",
        summary:
          "Eliminating SBC illusions and interest double-counting: Core EV of ¥441.60B (on ¥22.20B FY26E ex-SBC Core Owner NOPAT) plus ¥40.00B excess net cash and ¥6.74B post-tax 14.14% WuXi XDC totals ¥488.34B—within 0.3% of our ¥490.0B probability-weighted scenario EV.",
        formula: {
          title: "Strictly Deduplicated SOTP Equity Value (FY2026E Ex-SBC Core Owner NOPAT)",
          expression:
            "Equity Value = Core EV (¥441.60B) + Excess Net Cash (¥40.00B) + Post-Tax WuXi XDC 14.14% (¥6.74B) = ¥488.34B",
          variables: [
            {
              symbol: "Core EV (19.9x blended)",
              meaning: "Small Mol 13.3×17x (226.1) + TIDES 7.3×26x (189.8) + Testing 1.05×16x (16.8) + Bio 0.65×16x (10.4) − HQ 0.1×15x (-1.5)",
              value: "¥441.60B (Spot implies 18.8x)",
            },
            {
              symbol: "Core Owner NOPAT",
              meaning: "9M Core OP ¥19.94B ex-interest (+¥0.62B) + FX loss (-¥0.95B) → ¥20.27B ex-SBC EBIT taxed at 18.89%, annualized to ¥61.45B rev",
              value: "¥22.20B (reconciles to ¥24.2B Non-IFRS)",
            },
            {
              symbol: "Excess Net Cash (Deduplicated)",
              meaning: "Total cash & trading assets ¥53.48B − bank debt ¥7.98B − ¥5.49B operating/lease reserve",
              value: "¥40.00B",
            },
            {
              symbol: "WuXi XDC 14.14% (0.75x MTM)",
              meaning: "~179M shares × HK$59.0 × 0.8512 = ¥8.99B, haircut 25% for capital gains tax & block discount",
              value: "¥6.74B → A ¥160.9 / H HK$189.0",
            },
          ],
          note: "Zero double-counting verified: Core Owner NOPAT strictly excludes all interest income and WuXi XDC associate equity income.",
        },
        scenarios: {
          caption: "12-Month A-Share Target Price Ruler (Anchored to FY2027E & 3.035B Shares; Spot ¥152.56)",
          cards: [
            {
              tag: "Bull Case (25%)",
              title: "Dec 18 OMB Exemption + Oral GLP-1 Re-Rating",
              headline: "¥213.8 / HK$251.2",
              tone: "bull",
              range: {
                min: 195,
                max: 230,
                scaleMax: 240,
                baseline: 152.56,
                baselineLabel: "A-share Spot ¥152.56",
                unit: "¥",
              },
              metrics: [
                { label: "FY27E Rev / Non-IFRS", value: "¥75.0B / ¥29.5B" },
                { label: "Target Multiple", value: "22.0x FY27E" },
                { label: "Target Market Cap", value: "¥649.0B" },
                { label: "A / H Upside", value: "+40.2% / +28.9%" },
              ],
              premise: "OMB omits or exempts WuXi on Dec 18; oral GLP-1 ramps alongside Singapore Tuas launch as TIDES grows +35%.",
              verdict: "Geopolitical discount closes toward global peers (Lonza/Samsung), offering strong right-side breakout odds.",
            },
            {
              tag: "Base Case (50%)",
              title: "5-Year Safe Harbor + Smooth Offshore Ramp",
              headline: "¥167.8 / HK$197.1",
              tone: "base",
              range: {
                min: 155,
                max: 180,
                scaleMax: 240,
                baseline: 152.56,
                baselineLabel: "A-share Spot ¥152.56",
                unit: "¥",
              },
              metrics: [
                { label: "FY27E Rev / Non-IFRS", value: "¥70.0B / ¥26.8B" },
                { label: "Target Multiple", value: "19.0x FY27E" },
                { label: "Target Market Cap", value: "¥509.2B" },
                { label: "Prob-Weighted (A / H)", value: "¥161.4 (+5.8%) / HK$189.7 (-2.7%)" },
              ],
              premise: "OMB lists WuXi under the 5-year Safe Harbor (or defers); Delaware & Singapore open on schedule as growth moderates to ~14%.",
              verdict: "At spot, A-shares hold just +5.8% expected return and H-shares -2.7%—avoid chasing before Dec 18.",
            },
            {
              tag: "Bear Case (25%)",
              title: "Hard OMB Designation + 25% Early US Shifts",
              headline: "¥96.4 / HK$113.2",
              tone: "bear",
              range: {
                min: 86,
                max: 108,
                scaleMax: 240,
                baseline: 152.56,
                baselineLabel: "A-share Spot ¥152.56",
                unit: "¥",
              },
              metrics: [
                { label: "FY27E Rev / Non-IFRS", value: "¥51.0B / ¥17.5B" },
                { label: "Floor Valuation", value: "15x Core NOPAT + ¥45B" },
                { label: "Target Market Cap", value: "¥292.5B" },
                { label: "A / H Downside", value: "-36.8% / -41.9%" },
              ],
              premise: "Aggressive OMB listing sparks 25% early MNC transfers; fixed-cost deleverage cuts Core NOPAT to ¥16.5B.",
              verdict: "A panic flush to ¥115–125 (~13x ex-cash Core NOPAT) or ~¥100 creates an asymmetric left-side entry.",
            },
          ],
          gauges: {
            title: "6 Mandatory Quarterly KPI Gauges",
            items: [
              { index: "01", label: "Continuing Backlog Growth", signal: "Anchor ¥76.74B (+36.4%); Kill Switch if <10% YoY or negative QoQ for 2 quarters" },
              { index: "02", label: "US Mix & Offshore Ramp", signal: "Track 77.1% US exposure transitioning into Delaware (late 2026) & Singapore (2027)" },
              { index: "03", label: "Commercial Count & R→D", signal: "Anchor 103 commercial projects & 314 R→D conversions in 9M26" },
              { index: "04", label: "TIDES Rev, Mols & 130k L", signal: "Anchor ¥11.52B (+46.9%), +86% molecules & SPPS utilization" },
              { index: "05", label: "Non-IFRS GM & Hidden FX", signal: "Anchor 54.8% GM (46% Kill Switch) and hidden FX loss (~¥949M) inside finance expense" },
              { index: "06", label: "Share Count & Real Yield", signal: "Verify 3.035B shares stop expanding and ¥15B FCF flows into dividends + cancellations" },
            ],
          },
        },
        appendix: {
          title: "Tactical Entry Discipline, 5 Hard Kill Switches & 48.5/60 Great-Company Score",
          intro: "Class-B global cash compounder (48.5/60 across 6 Great-Company genes; 1.8x–2.5x 5–10 yr compounding potential) governed by strict entry & exit rules:",
          items: [
            { label: "Left-Side Entry Zone (A-Shares)", value: "≤ ¥125 (¥115–125 range)", note: "~15x FY26E Non-IFRS (~13x Core EV ex-cash/XDC); prices in a -20% US shock—scale in aggressively on panic" },
            { label: "Right-Side Breakout (A-Shares)", value: "Post-Exemption ¥165–170", note: "Even on a +10% gap-up after OMB clearance, re-rating to ¥210–240 preserves attractive odds; always buy discounted A-shares" },
            { label: "Kill Switch 1 · Hard Lockout", value: "5-Yr Safe Harbor Revoked", note: "OMB listing paired with Safe Harbor repeal/shortening causing Top-20 MNCs to terminate late-stage projects" },
            { label: "Kill Switch 2 & 3 · Backlog / GM", value: "Backlog <10% / GM <46%", note: "Continuing backlog <10% YoY or contracting QoQ for 2 quarters; Non-IFRS GM below 46% for 2 straight quarters" },
            { label: "Kill Switch 4 & 5 · Governance / FX", value: "Founder ≥2% Sale / FX <6.20", note: "Another ≥2% founder sale or dilutive equity raise with >¥45B net cash; USD/CNY <6.20 + GLP-1 insourcing pulling TIDES <15%" },
            { label: "Scorecard & 2027 Catalysts", value: "48.5 / 60 (Class-B Compounder)", note: "Watch Dec 18 OMB list, late-2026 Delaware launch, Mar-2027 FY26 results/guidance, H1-2027 Orforglipron ramp & Singapore Tuas" },
          ],
        },
      },
    },
  ],
};
