import type { Book } from "../types";

export const alibabaBook: Book = {
  id: "alibaba",
  shelf: "company",
  updated: "2026-12-13",
  frame: {
    zh: {
      title: "读阿里巴巴（BABA / 09988.HK）先抓这三问",
      points: [
        "股价腰斩 -51.6% 至 $87.61 / HK$85.45，FY27 Q2 调整后 EBITA 暴增 +260% 至 ¥326.36 亿，究竟是真反转还是财务魔术？",
        "AI 云营收加速至 +53%（外部 +64%，AI ARR 破 $100 亿）且盈利 ¥88.38 亿，为何 1H 自由现金流却骤降至 -¥791.4 亿、AI Labs 单季再亏 ¥105.03 亿？",
        "8 月 HK$800 亿配售（19.916B 普通股 / 2.490B ADS）与两笔可转债摊薄后，去重 SOTP 为何指向 Base $132.0 / HK$129.2（+50.7%）？",
      ],
    },
    en: {
      title: "Read Alibaba (BABA / 09988.HK) through three questions",
      points: [
        "Down -51.6% to $87.61 / HK$85.45 while FY27 Q2 Adj. EBITA jumped +260% to ¥32,636M—real operational inflection or accounting noise?",
        "AI Cloud surged +53% (+64% external, >$10B AI ARR) earning ¥8,838M, yet 1H FCF turned -¥79.14B and AI Labs lost ¥10,503M in a single quarter—why?",
        "After August's HK$80B share placement (19.916B shares / 2.490B ADS) and two CBs, how does deduplicated SOTP still land at $132.0 / HK$129.2 (+50.7%)?",
      ],
    },
  },
  zh: {
    title: "阿里巴巴（BABA / 9988）：AI 云 +53% 裂变、-¥79.1B 现金流与 $132 去重价值",
    stance: "79.2 分强现金牛+AI 期权：剥离 ¥870.7 亿投资重估与 ¥1181.6 亿半年 CapEx 烧钱后，电商止跌+AI 云利润翻倍驱动 SOTP Base $132.0（+50.7%）",
    blurb:
      "基于 2026-12-11 收盘 $87.61 / HK$85.45 与 FY27 Q2 财报（截至 2026-09-30）：四分部零差额拆解 ¥271,519M 营收与 ¥32,636M 调整后 EBITA，戳穿 GAAP 净利 ¥64,420M 背后的 ¥87,068M 重估泡沫，穿透 1H -¥79.14B FCF 与 HK$80B 配售股本，并给出 Bear $70.6 / Base $132.0 / Bull $199.9 三情景标尺。",
  },
  en: {
    title: "Alibaba (BABA / 9988): +53% AI Cloud Inflection, -¥79.1B FCF & $132 SOTP",
    stance: "79.2/100 score: stripping ¥87.1B investment gains and ¥118.2B 1H CapEx reveals stabilizing e-commerce and doubling Cloud EBITA—supporting $132.0 / HK$129.2 (+50.7%)",
    blurb:
      "Anchored to Dec 11's $87.61 / HK$85.45 close and FY27 Q2 results (ended Sep 30, 2026): zero-diff 4-segment tie-out (¥271,519M sales, ¥32,636M Adj. EBITA), forensic unwrap of GAAP NI (¥64,420M) vs. Owner NI (¥17,045M), 1H FCF (-¥79.14B) and HK$80B placement dilution, plus Bear $70.6 / Base $132.0 / Bull $199.9 scenarios.",
  },
  chapters: [
    {
      id: "verdict",
      released: true,
      layout: "thesis",
      source: "阿里巴巴 FY27 Q2 财报（截至 2026-09-30）、11/30 股本披露及 2026-12-11 收盘价 ($87.61 / HK$85.45)",
      zh: {
        title: "一页定调：腰斩后的 BABA 是“电商现金牛 + +53% AI 云”的错杀期权",
        stance: "现价 $87.61 / HK$85.45（-51.6%）只给了电商残值，几乎白送外部 +64% 增速、年化破 $100 亿的 AI 云",
        summary:
          "阿里巴巴正处于从“消费平台”向“全栈 AI 算力基建”惊险一跃的阵痛期：1H FY27 资本开支狂砸 ¥118.16B 导致自由现金流转负（-¥79.14B），叠加 8 月 HK$800 亿增发（马云买 >HK$6 亿、蔡崇信+吴泳铭 >HK$2 亿），股价从高点 $181.10 腰斩至 $87.61。但基本面已现双拐点：即时零售减亏助电商 EBITA 暴增 +243%，AI 云外部收入飙升 +64% 且利润翻倍。",
        points: [
          {
            judge: "核心判断一：剔除 ¥870.7 亿投资泡沫后，主业利润实打实翻倍",
            contrast: {
              left: "¥64,420M GAAP NI",
              leftLabel: "含 ¥87,068M 投资重估收益（虚胖）",
              right: "¥17,045M Owner NI",
              rightLabel: "Non-GAAP ¥19,909M 扣 SBC ¥2,864M",
            },
            anchor:
              "GAAP 净利暴增 +213% 有水分，但聚焦经营核心：四大分部 Adj. EBITA 暴增 +260% 至 ¥32,636M（12.02%），其中电商组 +¥38,851M（+243%）、AI 云 +¥8,838M（+121%），完全扛住了 AI Labs 研发投入（-¥10,503M）。",
            so: "既不信虚胖的 GAAP 净利润，也别被 -¥79.1B 自由现金流吓跑——那是主动把现金换成算力 GPU 资产。",
          },
          {
            judge: "核心判断二：AI 云与算力已是真增长引擎，外部 +64% 且 ARR 破 $100 亿",
            contrast: {
              left: "+53% / +64% 外增",
              leftLabel: "AI 云 Q2 营收 ¥60,973M（14.49% 利润率）",
              right: "¥118.16B 1H CapEx",
              rightLabel: "半年烧掉接近去年全年 ¥126.06B 开支",
            },
            anchor:
              "AI 云及算力集团单季营收 ¥60,973M（+53% YoY），外部客户加速至 +64%，AI 相关产品 ARR 突破 $10B（$100 亿，须与 CY2030 $100B 外部云远期目标严格区分），EBITA 利润率跃升至 14.49%（¥8,838M）。同时 Q2 业绩会预警：受美国出口管制影响，FY28 云增速或回落至 30%–45%，20GW 算力目标亦可能下修。",
            so: "当市场给 64% 增速的北美云厂 25–30x 时，BABA 整体按 SOTP 仅用 15x 给 AI 云，隐含巨大重估弹性。",
          },
          {
            judge: "核心判断三：配售与可转债后按 2.490B ADS 定价，Base 指向 $132.0",
            contrast: {
              left: "19.916B / 2.490B",
              leftLabel: "最新总普通股 / 稀释 ADS（含 8 月配售 710M）",
              right: "$132.0 / HK$129.2",
              rightLabel: "去重 SOTP Base 目标价（+50.7%）",
            },
            anchor:
              "计入 8 月 HK$112.70 配售 710M 股与 2031（$5B 0.5%，$105.04 转股/$161.60 上限）及 2032（$3.2B 0%，$193.15 转股）可转债，并把非库存理财（¥127.77B）从股权投资剥离后，扣除 40% 折价的股权/蚂蚁资产，Base SOTP 仍达 ¥2,193.58B（$132.0/ADS）。",
            so: "回购/SBC 降至 0.52×（$221M/季）短期削弱了分红魅力，但 50%+ 的估值安全垫让 BABA 成为港股现金牛核心仓（6% 权重）。",
          },
        ],
        footnotes: [
          { id: "1", text: "汇率锚点：USD/CNY 6.6747、USD/HKD 7.8285、CNY/HKD 1.1728；市值 HK$1.702T / ¥1.451T / $217.4B–$218B。" },
          { id: "2", text: "股权穿透：Q2 含权益法收益 ¥3,254M（其中蚂蚁集团单季贡献 ¥4,280M），剔除权益法后纯经营 Owner NI 为 ¥13,791M。" },
        ],
      },
      en: {
        title: "One-Page Verdict: -51.6% Mispricing on an E-Commerce Cash Cow + 53% AI Cloud",
        stance: "At $87.61 / HK$85.45, the market prices BABA at distressed retail multiples while giving away a >$10B ARR AI Cloud growing +64% externally",
        summary:
          "Alibaba is navigating a capital-intensive pivot from consumer marketplace to full-stack AI compute: 1H FY27 CapEx surged to ¥118.16B (pushing FCF to -¥79.14B) alongside August's HK$80B share placement (Jack Ma bought >HK$600M; Tsai+Wu >HK$200M), knocking shares -51.6% off highs. Yet core EBITA jumped +260% to ¥32,636M as Cloud doubled profit.",
        points: [
          {
            judge: "Thesis #1: Strip the ¥87.1B revaluation noise—operating EBITA genuinely surged +260%",
            contrast: {
              left: "¥64,420M GAAP NI",
              leftLabel: "Inflated by ¥87,068M investment gains",
              right: "¥17,045M Owner NI",
              rightLabel: "Non-GAAP ¥19,909M less SBC ¥2,864M",
            },
            anchor:
              "While GAAP net income (+213%) is distorted by investment marks, operating momentum is unmistakable: Adj. EBITA rose +260% YoY to ¥32,636M (12.02% margin) as E-Commerce earned +¥38,851M (+243%) and AI Cloud +¥8,838M (+121%), easily absorbing -¥10,503M in AI Labs.",
            so: "Don't chase GAAP NI, and don't panic over -¥79.1B FCF—cash is converting directly into AI GPU infrastructure.",
          },
          {
            judge: "Thesis #2: AI Cloud & Compute is an authentic >$10B ARR hypergrowth engine",
            contrast: {
              left: "+53% / +64% Ext",
              leftLabel: "AI Cloud Q2 rev ¥60,973M (14.49% margin)",
              right: "¥118.16B 1H CapEx",
              rightLabel: "6-month spend nearly matches FY26's ¥126.06B",
            },
            anchor:
              "AI Cloud & Compute reached ¥60,973M (+53% YoY; +64% external) with AI ARR surpassing $10B (distinct from CY2030's $100B external Cloud target) and EBITA margin expanding to 14.49% (¥8,838M). On the Q2 call, management cautioned that US export rules could moderate FY28 Cloud growth to 30%–45% and prompt a downward revision of its 20GW compute target.",
            so: "Valuing Cloud at just 15x FY28E EBITA in our SOTP still unlocks substantial re-rating upside.",
          },
          {
            judge: "Thesis #3: Post-placement 2.490B ADS denominator supports $132.0 / HK$129.2 Base",
            contrast: {
              left: "19.916B / 2.490B",
              leftLabel: "Latest shares / ADS (incl. 710M placement)",
              right: "$132.0 / HK$129.2",
              rightLabel: "Deduplicated Base SOTP (+50.7%)",
            },
            anchor:
              "Accounting for August's 710M placement at HK$112.70, both CBs (2031 $5B @ $105.04/$161.60 capped call; 2032 $3.2B @ $193.15), and stripping ¥127.77B wealth-mgmt products from equity holdings, Base SOTP stands at ¥2,193.58B ($132.0/ADS).",
            so: "Lower buyback/SBC (0.52x at $221M/qtr) trims near-term yield, making BABA a 6% high-upside China/HK core holding.",
          },
        ],
        footnotes: [
          { id: "1", text: "FX: USD/CNY 6.6747, USD/HKD 7.8285, CNY/HKD 1.1728. Market cap HK$1.702T / ¥1.451T / ~$218B." },
          { id: "2", text: "Q2 equity-method income ¥3,254M (incl. Ant Group ¥4,280M); ex-equity-method Owner NI = ¥13,791M." },
        ],
      },
    },

    {
      id: "segment-pnl",
      released: true,
      layout: "sheet",
      source: "阿里巴巴 FY27 Q2 财报（截至 2026-09-30，四分部零差额轧平表，单位：RMB 百万）",
      zh: {
        title: "四分部零差额拆解：电商扛利润、AI 云翻倍、AI Labs 烧百亿",
        stance: "总营收 ¥271,519M（+10% YoY）、Adj. EBITA ¥32,636M（+260%，12.02%），扣 SBC 与摊销得 GAAP 营业利润 ¥29,116M",
        summary:
          "阿里最新四大业务板块架构一目了然：电商集团单季赚回 ¥38,851M（+243%），AI 云及算力以 +53% 增速贡献 ¥8,838M（+121%），两大造血引擎硬生生扛住 AI Labs（-¥10,503M）与 All Others（-¥3,301M）合计 138 亿的战略投入，并全部精确轧平。",
        sheet: {
          caption: "FY27 Q2 阿里巴巴四分部收入与利润零差额明细（RMB 百万）",
          kpis: [
            { label: "Q2 合并总营收", value: "¥271,519M", note: "+10% YoY", tone: "good" },
            { label: "Q2 Adj. EBITA", value: "¥32,636M", note: "+260% YoY · 12.02% 利润率", tone: "good" },
            { label: "AI 云外部增速", value: "+64% YoY", note: "整体 +53% · AI ARR >$10B", tone: "good" },
            { label: "Owner NI (ex-SBC)", value: "¥17,045M", note: "Non-GAAP ¥19,909M (+92%)", tone: "good" },
          ],
          headers: ["Q2 营收 (¥M)", "Adj. EBITA (¥M)", "利润率与核心拆解"],
          rows: [
            {
              label: "电商集团 (E-Commerce Group)",
              badge: "第一现金牛",
              tone: "good",
              indent: 1,
              cells: [
                { text: "¥197,237M", delta: "+2%", deltaTone: "neutral", align: "right" },
                { text: "+¥38,851M", delta: "+243%", deltaTone: "good", tone: "good", align: "right" },
                "19.70% 利润率｜CMR ¥75,033M (-5% 表观/+1% 可比) + 即时零售 ¥58,757M (+22%) + AIDC ¥25,723M (-8%) + 直营/菜鸟等 ¥37,724M",
              ],
            },
            {
              label: "AI 云及算力 (AI Cloud & Compute)",
              badge: "+53% 极核",
              tone: "good",
              indent: 1,
              cells: [
                { text: "¥60,973M", delta: "+53%", deltaTone: "good", tone: "good", align: "right" },
                { text: "+¥8,838M", delta: "+121%", deltaTone: "good", tone: "good", align: "right" },
                "14.49% 利润率｜外部客户加速 +64%，AI ARR 破 $10B，算力规模效应显现",
              ],
            },
            {
              label: "AI 实验室及应用 (AI Labs & Apps)",
              badge: "研发烧钱期",
              tone: "warn",
              indent: 1,
              cells: [
                { text: "¥4,435M", align: "right" },
                { text: "-¥10,503M", tone: "warn", align: "right" },
                "通义大模型研发与千问等 C 端 AI 应用投入，SOTP 中单列负值扣减",
              ],
            },
            {
              label: "所有其他 (All Others)",
              indent: 1,
              cells: [
                { text: "¥27,714M", align: "right" },
                { text: "-¥3,301M", align: "right" },
                "盒马、大文娱等非核心资产继续减亏收缩",
              ],
            },
            {
              label: "未分配项目 & 分部抵消",
              indent: 1,
              cells: [
                { text: "¥542M / (¥19,382M)", align: "right" },
                { text: "-¥1,249M", align: "right" },
                "未分配营收 +¥542M 减去内部抵消 -¥19,382M",
              ],
            },
            {
              label: "= 合并总营收 / Adj. EBITA",
              rowKind: "subtotal",
              cells: [
                { text: "¥271,519M", delta: "+10%", deltaTone: "good", tone: "highlight", align: "right" },
                { text: "¥32,636M", delta: "+260%", deltaTone: "good", tone: "highlight", align: "right" },
                "12.02% 合并 EBITA 利润率（分部加总 0.00 差额）",
              ],
            },
            {
              label: "− SBC 费用 & 无形资产摊销",
              indent: 1,
              cells: [
                { text: "—", align: "right" },
                { text: "-¥3,520M", align: "right" },
                "股权激励 SBC ¥2,864M + 无形资产摊销 ¥656M",
              ],
            },
            {
              label: "= GAAP 营业利润 (Operating Income)",
              rowKind: "total",
              cells: [
                { text: "¥271,519M", align: "right" },
                { text: "¥29,116M", delta: "+443%", deltaTone: "good", tone: "good", align: "right" },
                "32,636 − 2,864 − 656 = 29,116（10.72% GAAP OPM）",
              ],
            },
          ],
          callout: {
            title: "警惕五大会计陷阱：别把 ¥644 亿 GAAP 净利当经营现金",
            body: "Q2 GAAP 净利 ¥64,420M 含高达 ¥87,068M 的投资公允重估收益；真实 Non-GAAP 净利为 ¥19,909M（+92%），再扣 ¥2,864M SBC 后 Owner NI 仅 ¥17,045M（不含权益法收益 ¥3,254M 则为 ¥13,791M）。",
            tone: "warn",
          },
        },
      },
      en: {
        title: "4-Segment Zero-Diff Tie-Out: E-Commerce Funds AI Labs as Cloud Doubles",
        stance: "Revenue hits ¥271,519M (+10%) and Adj. EBITA surges +260% to ¥32,636M (12.02%), bridging cleanly to ¥29,116M GAAP OP",
        summary:
          "Alibaba's 4-group structure reconciles to the million: E-Commerce (¥38,851M, +243%) and AI Cloud (¥8,838M, +121%) generate ¥47.7B in EBITA, easily absorbing -¥10,503M in AI Labs and -¥3,301M in All Others.",
        sheet: {
          caption: "FY27 Q2 Alibaba 4-Segment Revenue & EBITA Reconciliation (RMB M)",
          kpis: [
            { label: "Q2 Revenue", value: "¥271,519M", note: "+10% YoY", tone: "good" },
            { label: "Q2 Adj. EBITA", value: "¥32,636M", note: "+260% YoY · 12.02% margin", tone: "good" },
            { label: "External Cloud Growth", value: "+64% YoY", note: "Total +53% · AI ARR >$10B", tone: "good" },
            { label: "Owner NI (ex-SBC)", value: "¥17,045M", note: "Non-GAAP ¥19,909M (+92%)", tone: "good" },
          ],
          headers: ["Q2 Rev (¥M)", "Adj. EBITA (¥M)", "Margin & Segment Breakdown"],
          rows: [
            {
              label: "E-Commerce Group",
              badge: "Cash Engine",
              tone: "good",
              indent: 1,
              cells: [
                { text: "¥197,237M", delta: "+2%", deltaTone: "neutral", align: "right" },
                { text: "+¥38,851M", delta: "+243%", deltaTone: "good", tone: "good", align: "right" },
                "19.70% margin | CMR ¥75,033M (-5% opt / +1% comp) + Instant ¥58,757M (+22%) + AIDC ¥25,723M (-8%) + Direct/Cainiao ¥37,724M",
              ],
            },
            {
              label: "AI Cloud & Compute",
              badge: "+53% Core",
              tone: "good",
              indent: 1,
              cells: [
                { text: "¥60,973M", delta: "+53%", deltaTone: "good", tone: "good", align: "right" },
                { text: "+¥8,838M", delta: "+121%", deltaTone: "good", tone: "good", align: "right" },
                "14.49% margin | External cloud +64% YoY, AI ARR >$10B on rising GPU utilization",
              ],
            },
            {
              label: "AI Labs & Apps",
              badge: "Invest Phase",
              tone: "warn",
              indent: 1,
              cells: [
                { text: "¥4,435M", align: "right" },
                { text: "-¥10,503M", tone: "warn", align: "right" },
                "Foundation models & Qwen consumer apps; valued as a separate drag in SOTP",
              ],
            },
            {
              label: "All Others",
              indent: 1,
              cells: [
                { text: "¥27,714M", align: "right" },
                { text: "-¥3,301M", align: "right" },
                "Non-core assets continuing loss reduction",
              ],
            },
            {
              label: "Unallocated & Eliminations",
              indent: 1,
              cells: [
                { text: "¥542M / (¥19,382M)", align: "right" },
                { text: "-¥1,249M", align: "right" },
                "Unallocated +¥542M less inter-segment eliminations -¥19,382M",
              ],
            },
            {
              label: "= Total Rev / Adj. EBITA",
              rowKind: "subtotal",
              cells: [
                { text: "¥271,519M", delta: "+10%", deltaTone: "good", tone: "highlight", align: "right" },
                { text: "¥32,636M", delta: "+260%", deltaTone: "good", tone: "highlight", align: "right" },
                "12.02% consolidated EBITA margin (0.00 segment diff)",
              ],
            },
            {
              label: "− SBC & Amortization",
              indent: 1,
              cells: [
                { text: "—", align: "right" },
                { text: "-¥3,520M", align: "right" },
                "SBC ¥2,864M + intangible amortization ¥656M",
              ],
            },
            {
              label: "= GAAP Operating Profit",
              rowKind: "total",
              cells: [
                { text: "¥271,519M", align: "right" },
                { text: "¥29,116M", delta: "+443%", deltaTone: "good", tone: "good", align: "right" },
                "32,636 − 2,864 − 656 = 29,116 (10.72% GAAP OPM)",
              ],
            },
          ],
          callout: {
            title: "Watch the Accounting Traps: GAAP NI (¥64.4B) Is Not Operating Cash",
            body: "GAAP NI (¥64,420M) was inflated by ¥87,068M in investment revaluation gains. Non-GAAP NI was ¥19,909M (+92%), and Owner NI ex-SBC was ¥17,045M (¥13,791M ex-equity method).",
            tone: "warn",
          },
        },
      },
    },

    {
      id: "balance-sotp",
      released: true,
      layout: "bridge",
      source: "阿里巴巴 FY27 Q2 资产负债表 & FY28E 去重 SOTP 模型（2.490B 稀释 ADS，汇率 USD/CNY 6.6747）",
      zh: {
        title: "资产负债表除水与 FY28E 去重 SOTP 估值桥：¥2.19 万亿（$132.0）",
        stance: "剔除受限现金 ¥406.4 亿、理财 ¥1,277.7 亿与 40% 股权折价后，SOTP 净值仍高达 $132.0 / HK$129.2",
        summary:
          "阿里账上现金与股权资产庞杂，最易重复计算（例如把理财既算现金又算股权投资）。下桥严守资产去重：现金 ¥487.93B 减债务 ¥267.21B 得 ¥220.72B 净现金，股权投资 ¥470.33B 扣掉 ¥127.77B 理财后剩 ¥342.56B 再加权益法 ¥192.56B 按 40% 折价计 ¥3,210.8 亿，叠加 FY28E 业务净值得出 $132.0/ADS。",
        bridge: {
          caption: "阿里巴巴 FY28E 去重 SOTP 估值桥（单位：RMB 十亿 ¥B；1,162.5 + 780.0 − 180.0 − 50.0 + 160.0 + 321.08 = 2,193.58）",
          steps: [
            {
              label: "1. 电商集团 (FY28E ¥155.0B × 7.5x)",
              value: 1162.5,
              kind: "base",
              display: "¥1,162.5B",
              note: "仅按成熟公用事业级 7.5x 税前 EBITA 估值，充分折价即时零售与海外 AIDC 波动。",
            },
            {
              label: "2. + AI 云及算力 (FY28E ¥52.0B × 15x)",
              value: 780.0,
              kind: "add",
              display: "+¥780.0B",
              note: "外部 +64% 增速、利润率向 15%+ 迈进的国内第一 AI 云基建，15x 仍显著低于海外可比。",
            },
            {
              label: "3. − AI Labs & 其他业务折现扣除",
              value: -230.0,
              kind: "sub",
              display: "-¥230.0B",
              note: "严肃扣除 AI Labs 研发亏损拖累 (-¥180.0B) 与其他非核心分部折价 (-¥50.0B)。",
            },
            {
              label: "4. + 自由净现金及可转债调整",
              value: 160.0,
              kind: "add",
              display: "+¥160.0B",
              note: "锚定表内 ¥220.72B 净现金（现金 ¥487.93B 不含 ¥40.64B 受限 − 债务 ¥267.21B）及 FY27–28 盈余现金调节（¥160.0B / ¥1,600 亿）。",
            },
            {
              label: "5. + 股权投资及蚂蚁 (40% 折价)",
              value: 321.08,
              kind: "add",
              display: "+¥321.08B",
              note: "去重扣 ¥127.77B 理财后非库存股权 ¥342.56B + 权益法 ¥192.56B（含蚂蚁 Q2 贡献 ¥4,280M）按 60% 变现价值计 ¥321.08B（¥3,210.8 亿）。",
            },
            {
              label: "= Base SOTP 股权总值 ($132.0/ADS)",
              value: 2193.58,
              kind: "total",
              display: "¥2,193.58B",
              note: "对应 2.490B 稀释 ADS 为 $132.0 / HK$129.2（较现价 $87.61 / HK$85.45 上行 +50.7%）。",
            },
          ],
        },
        appendix: {
          title: "展开核对：股本摊薄与两笔可转债触发线",
          items: [
            { label: "最新股本 (2026-11-30)", value: "19.916B 普通股 / 2.490B ADS", note: "含 8 月低位 HK$80B 配售 710M 股（@HK$112.70，巴菲特/芒格资本配置扣分项）；Bull 按 2.499B ADS" },
            { label: "两笔高关注可转债", value: "2031 $5B 0.5% / 2032 $3.2B 0%", note: "2031 转股价 $105.04（capped call 上限 $161.60）；2032 转股价 $193.15" },
            { label: "1H FY27 资本开支与 FCF", value: "CapEx ¥118.16B / FCF -¥79.14B", note: "半年 CapEx 逼近 FY26 全年 ¥126.06B；回购/SBC 降至 0.52×（$221M/季）" },
          ],
        },
      },
      en: {
        title: "Clean Balance Sheet & FY28E Deduplicated SOTP Bridge: $132.0 / HK$129.2",
        stance: "After stripping restricted cash, wealth-mgmt products, and a 40% holding discount, Base SOTP reaches $132.0 / HK$129.2 (+50.7%)",
        summary:
          "Avoiding double-counting is critical in Alibaba's balance sheet: we strip ¥40.64B restricted cash from net cash (¥220.72B) and remove ¥127.77B wealth-mgmt products from equity holdings before applying a 40% liquidity discount. Combined with conservative 7.5x E-Commerce and 15x Cloud multiples, SOTP lands at $132.0/ADS.",
        bridge: {
          caption: "Alibaba FY28E Deduplicated SOTP Bridge (RMB B; 1,162.5 + 780.0 − 180.0 − 50.0 + 160.0 + 321.08 = 2,193.58)",
          steps: [
            {
              label: "1. E-Commerce (FY28E ¥155.0B × 7.5x)",
              value: 1162.5,
              kind: "base",
              display: "¥1,162.5B",
              note: "Valued at utility-grade 7.5x EBITA despite +243% Q2 profit rebound.",
            },
            {
              label: "2. + AI Cloud (FY28E ¥52.0B × 15x)",
              value: 780.0,
              kind: "add",
              display: "+¥780.0B",
              note: "15x EBITA for China's #1 AI cloud growing +64% externally with >$10B AI ARR.",
            },
            {
              label: "3. − AI Labs & All Others Drag",
              value: -230.0,
              kind: "sub",
              display: "-¥230.0B",
              note: "Explicitly deducts AI Labs (-¥180.0B) and All Others (-¥50.0B).",
            },
            {
              label: "4. + Free Net Cash & Cash Adj.",
              value: 160.0,
              kind: "add",
              display: "+¥160.0B",
              note: "Anchored to ¥220.72B reported net cash (¥487.93B ex-restricted − ¥267.21B debt) plus FY27–28 cash bridge.",
            },
            {
              label: "5. + Equity & Ant (40% Discount)",
              value: 321.08,
              kind: "add",
              display: "+¥321.08B",
              note: "Ex-wealth-mgmt equity ¥342.56B + equity-method ¥192.56B (Ant Q2 share ¥4,280M) at 60%.",
            },
            {
              label: "= Base SOTP Equity ($132.0/ADS)",
              value: 2193.58,
              kind: "total",
              display: "¥2,193.58B",
              note: "Across 2.490B diluted ADS = $132.0 / HK$129.2 (+50.7% vs. $87.61 / HK$85.45).",
            },
          ],
        },
        appendix: {
          title: "Share Count, August Placement & Convertible Bond Triggers",
          items: [
            { label: "Issued Shares (Nov 30, 2026)", value: "19.916B ord / 2.490B ADS", note: "Post-Aug depressed-price HK$80B placement (710M @ HK$112.70, Buffett/Munger capital-allocation penalty); Bull 2.499B ADS" },
            { label: "Convertible Bonds", value: "2031 $5B 0.5% / 2032 $3.2B 0%", note: "2031 conv $105.04 ($161.60 capped call); 2032 conv $193.15" },
            { label: "1H FY27 CapEx & FCF", value: "CapEx ¥118.16B / FCF -¥79.14B", note: "Buyback/SBC ratio fell to 0.52x ($221M/qtr) to prioritize GPU CapEx" },
          ],
        },
      },
    },

    {
      id: "valuation",
      released: true,
      layout: "scenarios",
      source: "阿里巴巴 Bear $70.6 / Base $132.0 / Bull $199.9 三情景标尺（锚定 $87.61 / HK$85.45）",
      zh: {
        title: "三情景估值标尺与核心观察指标",
        stance: "Bear $70.6 (-19.4%) / Base $132.0 (+50.7%) / Bull $199.9 (+128.2%)，赔率明显偏向多头",
        summary:
          "经过 -51.6% 回撤后，市场几乎按最悲观的熊市情景（$70.6 / HK$69.1，仅剩 -19.4% 下行）定价阿里巴巴；一旦 AI 云商业化与电商 CMR 保持稳健，Base 修复至 $132.0（+50.7%）具备极佳风险收益比，Bull 情景看 AI 算力重估更可达 $199.9 / HK$195.6。",
        scenarios: {
          caption: "12–18 个月阿里巴巴 ADS 目标价区间（锚定 2026-12-11 收盘 $87.61 / HK$85.45）",
          cards: [
            {
              tag: "乐观情景 Bull (25%)",
              title: "AI 云利润率冲破 18% + 电商重拾双位数增长（2.499B ADS）",
              headline: "$199.90 / HK$195.60",
              tone: "bull",
              range: { min: 175, max: 215, scaleMax: 230, baseline: 87.61, baselineLabel: "现价 $87.61", unit: "$" },
              metrics: [
                { label: "ADS 对应港股", value: "HK$195.60" },
                { label: "AI 云估值倍增", value: "25x+ EBITA" },
                { label: "潜在上行空间", value: "+128.2%" },
              ],
              premise: "CapEx 转化为外部 AI 算力高毛利订阅，蚂蚁重启资本化催化净值重估。",
              verdict: "戴维斯双击重现中国科技旗舰溢价。",
            },
            {
              tag: "基准情景 Base (55%)",
              title: "电商稳守 7.5x 现金牛 + AI 云 15x 稳步兑现（2.490B ADS）",
              headline: "$132.00 / HK$129.20",
              tone: "base",
              range: { min: 118, max: 145, scaleMax: 230, baseline: 87.61, baselineLabel: "现价 $87.61", unit: "$" },
              metrics: [
                { label: "ADS 对应港股", value: "HK$129.20" },
                { label: "SOTP 总股权", value: "¥2,193.58B" },
                { label: "潜在上行空间", value: "+50.7%" },
              ],
              premise: "即时零售持续减亏、AI 云外部保持 +40%–50% 增速，CapEx 见顶回落后 FCF 修复。",
              verdict: "当前组合 6% 权重的中港核心修复配置。",
            },
            {
              tag: "悲观情景 Bear (20%)",
              title: "价格战重启拖累 CMR + AI 算力投资回报低于预期",
              headline: "$70.60 / HK$69.10",
              tone: "bear",
              range: { min: 62, max: 78, scaleMax: 230, baseline: 87.61, baselineLabel: "现价 $87.61", unit: "$" },
              metrics: [
                { label: "ADS 对应港股", value: "HK$69.10" },
                { label: "下行空间", value: "-19.4%" },
                { label: "安全垫来源", value: "净现金 + 电商底" },
              ],
              premise: "消费疲弱叠加拼多多/抖音竞争加剧，AI Labs 亏损扩大吞噬自由现金流。",
              verdict: "向下仅 -19.4% 空间证明 2.6:1 以上赔率优势。",
            },
          ],
          gauges: {
            title: "阿里每季必盯 4 项核心指标",
            items: [
              { index: "01", label: "AI 云外部增速 & 利润率", signal: "盯防出口管制下 FY28 云增速能否守住 30%–45% 及 20GW 算力指引变化，EBITA 利润率稳守 14%–15%" },
              { index: "02", label: "CMR 可比增速", signal: "验证电商 +1% 可比增速能否转正加速至 +3%–5%，决定现金牛底座成色" },
              { index: "03", label: "CapEx 与 FCF 拐点", signal: "跟踪 CapEx 拐点及回购/SBC（0.52×）何时恢复 >1×，杜绝再次低位配股稀释" },
              { index: "04", label: "AI Labs 减亏纪律", signal: "警惕单季亏损突破 -¥12B 且缺乏商业化变现路径" },
            ],
          },
        },
      },
      en: {
        title: "Three-Scenario Valuation Ruler & Core Tracking Gauges",
        stance: "Bear $70.6 (-19.4%) / Base $132.0 (+50.7%) / Bull $199.9 (+128.2%)—asymmetric upside after a -51.6% drop",
        summary:
          "At $87.61, the market prices Alibaba barely above our Bear floor ($70.6 / HK$69.1, -19.4%). Steady Cloud monetization and stabilizing CMR lift Base SOTP to $132.0 (+50.7%), while an AI re-rating unlocks $199.9 (+128.2%).",
        scenarios: {
          caption: "12–18 Month BABA ADS Target Price Ruler (vs. Dec 11, 2026 close $87.61 / HK$85.45)",
          cards: [
            {
              tag: "Bull Case (25%)",
              title: "Cloud margin >18% + e-commerce acceleration (2.499B ADS)",
              headline: "$199.90 / HK$195.60",
              tone: "bull",
              range: { min: 175, max: 215, scaleMax: 230, baseline: 87.61, baselineLabel: "Spot $87.61", unit: "$" },
              metrics: [
                { label: "HK Equivalent", value: "HK$195.60" },
                { label: "Cloud Re-Rating", value: "25x+ EBITA" },
                { label: "Upside", value: "+128.2%" },
              ],
              premise: "GPU CapEx monetizes into sticky enterprise AI ARR while Ant valuation recovers.",
              verdict: "Full re-rating back toward global cloud-platform multiples.",
            },
            {
              tag: "Base Case (55%)",
              title: "7.5x E-Commerce + 15x AI Cloud SOTP (2.490B ADS)",
              headline: "$132.00 / HK$129.20",
              tone: "base",
              range: { min: 118, max: 145, scaleMax: 230, baseline: 87.61, baselineLabel: "Spot $87.61", unit: "$" },
              metrics: [
                { label: "HK Equivalent", value: "HK$129.20" },
                { label: "SOTP Equity", value: "¥2,193.58B" },
                { label: "Upside", value: "+50.7%" },
              ],
              premise: "Instant commerce losses shrink, external Cloud stays >40%, and FCF rebounds as CapEx peaks.",
              verdict: "High-conviction 6% core China/HK value-plus-AI weight.",
            },
            {
              tag: "Bear Case (20%)",
              title: "Renewed price war + sub-par AI CapEx payback",
              headline: "$70.60 / HK$69.10",
              tone: "bear",
              range: { min: 62, max: 78, scaleMax: 230, baseline: 87.61, baselineLabel: "Spot $87.61", unit: "$" },
              metrics: [
                { label: "HK Equivalent", value: "HK$69.10" },
                { label: "Downside", value: "-19.4%" },
                { label: "Floor Support", value: "Net cash + Retail" },
              ],
              premise: "Weak macro and rising AI Labs burn keep FCF negative for longer.",
              verdict: "Limited -19.4% floor creates >2.6:1 reward-to-risk.",
            },
          ],
          gauges: {
            title: "4 Mandatory Quarterly KPIs",
            items: [
              { index: "01", label: "External Cloud Growth & Margin", signal: "Track whether FY28 Cloud holds 30%–45% under US export rules & 20GW guide alongside 14%–15% EBITA margin" },
              { index: "02", label: "Comparable CMR", signal: "Watch +1% comp CMR accelerate toward +3%–5%" },
              { index: "03", label: "CapEx & FCF Inflection", signal: "Track CapEx plateau and when buyback/SBC (0.52x) recovers >1x without further low-price dilution" },
              { index: "04", label: "AI Labs Loss Discipline", signal: "Flag if quarterly burn exceeds -¥12B without monetization traction" },
            ],
          },
        },
      },
    },
  ],
};
