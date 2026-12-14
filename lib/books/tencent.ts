import type { Book } from "../types";

export const tencentBook: Book = {
  id: "tencent",
  shelf: "company",
  updated: "2026-12-13",
  frame: {
    zh: {
      title: "读腾讯控股（00700.HK / TCEHY）先抓这三问",
      points: [
        "股价自高点 HK$639.00 腰斩 -45.7% 至 HK$347.20、3Q26 自由现金流录得 -¥691 亿：是现金牛永久恶化，还是 ¥860 亿一次性算力预付款制造的账面休克？",
        "前三季度 ¥1,661.5 亿 AI 资本开支打破了旧“克制叙事”：对比美股云巨头 $1,400–$2,200 亿军备竞赛，腾讯 2.40%–3.00% 离岸人民币长债 + WorkBuddy $5 亿 ARR 的资本效率到底处于什么段位？",
        "严格剥离全部联营利润、对 ¥9,026 亿外部投资施加 38.8% 综合折价并按 91.57 亿全稀释股本平摊后，为什么现价对核心主业仅隐含 8.5x 2027E P/E（扣 SBC 9.5x）、对应 Base HK$526 给出 7:1 赔率？",
      ],
    },
    en: {
      title: "Read Tencent (00700.HK / TCEHY) through three questions",
      points: [
        "Shares plunged -45.7% from HK$639.00 to HK$347.20 as Q3 2026 reported FCF hit -¥69.1B: is the cash cow permanently broken, or is an ¥86.0B one-off compute prepayment masking +¥16.9B true FCF?",
        "9M26 CapEx of ¥166.15B ended the 'restrained CapEx' narrative—yet against US hyperscalers spending $140B–$220B at 6.5% debt costs, how disciplined is Tencent's $34B–$39B pace funded by 2.40%–3.00% RMB bonds alongside WorkBuddy's $500M ARR?",
        "After stripping 100% of associate income, applying a 38.8% blended haircut to ¥902.6B in external investments, and dividing by 9.157B fully diluted shares, why does the market imply just 8.5x 2027E P/E (9.5x post-SBC) for core ops—a 7:1 payoff to Base HK$526?",
      ],
    },
  },
  zh: {
    title: "腾讯控股：穿透 ¥1,662 亿 AI 休克与 8.5x 核心主业错杀",
    stance: "现金流休克 80% 属一次性算力预付款错配；剥离三层折价股权后核心主业仅 8.5x 27E P/E，对应 Base HK$526 具备罕见 7:1 非对称赔率",
    blurb:
      "基于 2026 Q3 季报、FY2025 年报、MTN 人民币债公告与 Prosus 1H FY27 披露：零差额拆解 3Q26 利润表与 40.2% 剔 AI 核心营利率，瀑布桥还原 -¥691 亿至 +¥169 亿真实 FCF，对照中美云厂 AI 资本纪律，复盘 Prosus 筹码倒挂，全景呈现微信 14.49 亿生态矩阵与严格去重 SOTP 估值标尺。",
  },
  en: {
    title: "Tencent: Through the ¥166B AI Shock to an 8.5x Core Mispricing",
    stance: "80% of the FCF shock stems from one-off compute prepayments; ex-discounted stakes, core ops trade at just 8.5x 27E P/E with a 7:1 payoff to HK$526",
    blurb:
      "Built from Q3 2026 results, FY25 annual report, MTN RMB bond filings, and Prosus 1H FY27 disclosures: zero-diff Q3 P&L & 40.2% ex-AI core OPM, -¥69.1B to +¥16.9B FCF bridge, CapEx vs FCF slope, China vs US cloud discipline, Prosus supply-absorption flow, WeChat 1.449B ecosystem matrix, and deduplicated SOTP scenarios.",
  },
  chapters: [
    // 1. One-Page Verdict (thesis)
    {
      id: "verdict",
      released: true,
      layout: "thesis",
      source: "腾讯控股 2026 Q3 业绩公告（2026-11-18）、FY2025 年报、MTN 发债公告、Prosus 1H FY27；收盘价截至 2026-12-11",
      zh: {
        title: "一页定调：暴跌 45.7% 后的 8.5x 核心主业与 7:1 非对称赔率",
        stance: "B+ 类被“AI 资本开支恐慌”深度错杀的超级现金牛：现价 HK$347.20 封死基本面下行（Bear HK$322 仅 -7.2%），直指 Base HK$526（+51.6%）",
        summary:
          "2026 下半年，腾讯亲手打破了过去两年“克制 CapEx + 千亿回购 + 丰厚净现金”的旧剧本，股价从 HK$639.00 腰斩至 HK$347.20（-45.7%，全稀释市值 HK$3.179 万亿 / ¥2.711 万亿 / $4,061 亿）。但穿透 3Q26 账本可见，市场把一次性算力锁单预付款线性外推为现金牛永久恶化，砸出了罕见的历史级错杀坑。",
        points: [
          {
            judge: "逆向分歧一：-¥691 亿 FCF 休克 80% 属一次性算力预付款，剔除后实为 +¥169 亿",
            contrast: {
              left: "-¥691 亿",
              leftLabel: "3Q26 账面官方 FCF（OCF 仅 ¥26 亿）",
              right: "+¥169 亿",
              rightLabel: "剔除 ¥860 亿算力预付款后的真实 FCF",
            },
            anchor:
              "为锁死高端 GPU 供给，腾讯 3Q26 向算力供应商支付了高达 ¥860 亿长期预付款（计入营运资金流出），把 ¥886 亿真实经营现金流压低至账面 ¥26 亿；CSO James Mitchell 已明示大额锁单达峰值，后续结构性回落甚至转流入。",
            so: "把一次性营运资金预付当成永久盈利崩塌，是 3Q26 财报最大的会计误读。",
          },
          {
            judge: "逆向分歧二：AI 投入远未失控——仅美股巨头 1/4–1/6 强度，WorkBuddy 已破 $5 亿 ARR",
            contrast: {
              left: "¥833 亿 (40.2%)",
              leftLabel: "剔除新 AI 投入的 3Q26 核心营利与 OPM",
              right: "$5 亿 ARR / +35%",
              rightLabel: "WorkBuddy 7 日年化 ARR 与腾讯云增速",
            },
            anchor:
              "即便年化 CapEx 达 ¥2,300–¥2,600 亿（$340–$390 亿），也仅是 Google/Amazon（$2,000–$2,200 亿）的 1/6，且用 2.40%–3.00% 人民币长债低息锁资；同时 WorkBuddy 破 1,000 万 DAU、覆盖中国百强企业 60%，增速超当年腾讯会议 2 倍。",
            so: "腾讯是用每年近 ¥600 亿自有税前利润内部孵化 AI，而非主业失去竞争力。",
          },
          {
            judge: "逆向分歧三：严苛去重 + 全稀释后，核心主业仅隐含 8.5x 2027E P/E（扣 SBC 9.5x）",
            contrast: {
              left: "8.5x / 9.5x",
              leftLabel: "现价隐含核心主业 27E P/E（含/扣 SBC）",
              right: "7.0 : 1 赔率",
              rightLabel: "Base HK$526 (+51.6%) vs Bear HK$322 (-7.2%)",
            },
            anchor:
              "100% 剔除分占联营收益、对 ¥9,026 亿外部投资施加 38.8% 综合折价（净值 ¥5,524 亿）、加回 ¥137 亿净债务并按 91.57 亿全稀释股本计算，核心主业较 Meta（~23.5x）折价逾 60%，全稀释市值较非上市字节跳动（$5,500–$6,000 亿）折价超三成。",
            so: "哪怕 2027E 核心净利保守守在 ¥2,400 亿且只给 9.0x 极端倍数，每股仍值 HK$345.6，基本面下行几乎封死。",
          },
        ],
        footnotes: [
          {
            id: "1",
            text: "基准行情（2026-12-11 收盘）：HK$347.20（52 周 HK$333.00–HK$639.00）；Q3 基础股本 90.11 亿股 / 全稀释股本 91.57 亿股（总市值 HK$3.179 万亿 / ¥2.711 万亿 / $4,061 亿）；汇率 USD/HKD 7.8285、CNY/HKD 1.1728、USD/CNY 6.6747。",
          },
          {
            id: "2",
            text: "巴菲特/芒格资本配置观察点：12/9–10 披露向育碧（Ubisoft）追加投资 $487M（>$450M），FCF 低谷期须严控非核心海外股权开支；12/10 摩根士丹利下调目标价至 HK$450（增持，熊/基/牛 HK$300/450/550）仍高于现价 +29.6%。FY25 末期股息 HK$5.30/股（1.53%）。",
          },
        ],
      },
      en: {
        title: "One-Page Verdict: 8.5x Core Business After a -45.7% Drop & 7:1 Odds",
        stance: "Class B+ cash-cow compounder mispriced by AI CapEx panic: at HK$347.20, Bear floor (HK$322, -7.2%) caps downside against Base HK$526 (+51.6%)",
        summary:
          "In 2H26, Tencent broke its own 'restrained CapEx + HK$80B–110B buyback + net cash' script, sending shares down -45.7% from HK$639.00 to HK$347.20 ($406.1B fully diluted cap on 9.157B shares). Dissecting the Q3 ledger shows the market extrapolated a one-off compute prepayment into permanent decay.",
        points: [
          {
            judge: "Variant #1: 80% of the -¥69.1B FCF shock is a one-off compute prepayment; true FCF is +¥16.9B",
            contrast: {
              left: "-¥69.1B",
              leftLabel: "Q3 2026 reported FCF (OCF just ¥2.6B)",
              right: "+¥16.9B",
              rightLabel: "True FCF excluding ¥86.0B compute prepayments",
            },
            anchor:
              "To lock scarce high-end GPU supply, Tencent paid ¥86.0B in upfront compute prepayments through operating working capital, compressing ¥88.6B true OCF to ¥2.6B on paper. CSO James Mitchell confirmed upfront prepayments have peaked and will fall sharply—even turning into inflows.",
            so: "Extrapolating a one-time working-capital lock-in as structural cash burn is the single biggest misread of Q3.",
          },
          {
            judge: "Variant #2: AI spend is 1/6th of US peers, cheap-funded in RMB, and already hitting $500M ARR",
            contrast: {
              left: "¥83.3B (40.2%)",
              leftLabel: "Q3 core Non-IFRS EBIT & OPM ex-new AI spend",
              right: "$500M ARR / +35%",
              rightLabel: "WorkBuddy 7-day annualized ARR & Cloud YoY",
            },
            anchor:
              "Even at a ¥230B–¥260B ($34B–$39B) CapEx run-rate, Tencent spends 1/6th of Google/Amazon ($200B–$220B) while borrowing 10Y/30Y RMB bonds at 2.40%–3.00%. Meanwhile, WorkBuddy crossed 10M DAU and 60% of China's top-100 firms—scaling 2x faster than Tencent Meeting.",
            so: "Tencent is self-incubating frontier AI out of ~¥60B/yr internal pretax profit while its core franchise compounds at 40.2% OPM.",
          },
          {
            judge: "Variant #3: Deduplicated & fully diluted, core ops trade at 8.5x 27E P/E (9.5x post-SBC)",
            contrast: {
              left: "8.5x / 9.5x",
              leftLabel: "Implied 27E core P/E (Non-IFRS / Post-SBC)",
              right: "7.0 : 1 Payoff",
              rightLabel: "Base HK$526 (+51.6%) vs Bear HK$322 (-7.2%)",
            },
            anchor:
              "Stripping 100% of associate earnings, applying a harsh 38.8% haircut to ¥902.6B external stakes (¥552.4B net), adding ¥13.7B net debt, and using 9.157B diluted shares prices core Tencent >60% below Meta (~23.5x) and >30% below private ByteDance ($550B–$600B).",
            so: "Even if 2027E core profit stalls at ¥240B and fetches a depressed 9.0x multiple, intrinsic value sits at HK$345.6—virtually at spot.",
          },
        ],
        footnotes: [
          {
            id: "1",
            text: "Market close (Dec 11, 2026): HK$347.20 (52W HK$333.00–HK$639.00); 9.011B basic / 9.157B diluted shares ($406.6B / ¥2.714T / HK$3.183T full cap); FX USD/HKD 7.8285, CNY/HKD 1.1728, USD/CNY 6.6747.",
          },
          {
            id: "2",
            text: "Buffett/Munger capital-allocation watchpoint: Dec 9–10's $487M (>$450M) Ubisoft investment requires discipline during an FCF trough; Morgan Stanley's Dec 10 PT cut (HK$480→HK$450, OW; Bear HK$300 / Base HK$450 / Bull HK$550) still sits +29.6% above spot. FY25 final dividend HK$5.30/sh (1.53%).",
          },
        ],
      },
    },

    // 2. Zero-Diff 3Q26 P&L & Core OPM Sheet (sheet)
    {
      id: "pnl-sheet",
      released: true,
      layout: "sheet",
      source: "腾讯控股 2026 Q3 未经审核业绩公告（截至 2026-09-30，四大分部营收/成本/毛利与合并利润表全线 0.00 差额轧平）",
      zh: {
        title: "零差额财报拆账：3Q26 ¥2,073.4 亿营收与 40.2% 核心营利率",
        stance: "表观 Non-IFRS 营利 -6% 纯因单季砸入 ¥152 亿前置 AI 投入——剥离后核心主业营利实为 ¥833 亿（+8%，OPM 高达 40.2%）",
        summary:
          "3Q26 腾讯四大分部营收、营业成本与毛利三端全部实现 0.00 差额精确轧平：合并营收 ¥2,073.36 亿（+8% YoY），毛利 ¥1,159.11 亿（毛利率稳守 55.90%）。营销服务（+19%）、腾讯云（+35%）与本土游戏（+11%）三箭齐发，证明主业造血纹丝不动。",
        sheet: {
          caption: "2026 Q3 腾讯控股四大分部营收/毛利及 IFRS → 核心主业营利零差额拆解（百万人民币）",
          kpis: [
            { label: "3Q26 合并总营收", value: "¥2,073.4 亿", note: "+8% YoY · 9M ¥6,085.8 亿", tone: "good" },
            { label: "合并毛利率", value: "55.90%", note: "毛利 ¥1,159.1 亿 (+7%)", tone: "good" },
            { label: "剔新 AI 核心营利", value: "¥833 亿", note: "+8% YoY · OPM 40.2%", tone: "good" },
            { label: "Non-IFRS 归母净利", value: "¥665.2 亿", note: "-6% YoY · 含 ¥152 亿 AI 投入", tone: "warn" },
          ],
          headers: ["3Q26 金额", "同比 / 占比", "毛利 (毛利率)", "核心业务驱动穿透"],
          rows: [
            {
              label: "增值服务 (VAS)",
              badge: "印钞机",
              tone: "good",
              indent: 0,
              cells: [
                { text: "¥98,326M", delta: "+3%", deltaTone: "good", tone: "good", align: "right" },
                { text: "47.42%", progress: 47, align: "right" },
                { text: "¥63,017M (64.09%)", tone: "good", align: "right" },
                "毛利率同比 +3pct，高毛利自研长青游戏占比提升",
              ],
            },
            {
              label: "├─ 本土市场游戏",
              indent: 1,
              cells: [
                { text: "¥47,600M", delta: "+11%", deltaTone: "good", align: "right" },
                { text: "22.96%", align: "right" },
                { text: "—", align: "right" },
                "《三角洲行动》《无畏契约手游》《王者荣耀》强驱动",
              ],
            },
            {
              label: "├─ 国际市场游戏",
              indent: 1,
              cells: [
                { text: "¥18,900M", delta: "-9%", deltaTone: "bad", align: "right" },
                { text: "9.12%", align: "right" },
                { text: "—", align: "right" },
                "固定汇率 -4%，主因 3Q25 Supercell 与海外大作高基数",
              ],
            },
            {
              label: "└─ 社交网络",
              indent: 1,
              cells: [
                { text: "¥31,826M", delta: "-1%", deltaTone: "neutral", align: "right" },
                { text: "15.35%", align: "right" },
                { text: "—", align: "right" },
                "小游戏平台服务费与 2.53 亿音乐/长视频付费会员稳健",
              ],
            },
            {
              label: "营销服务 (原广告)",
              badge: "第一引擎",
              tone: "good",
              indent: 0,
              cells: [
                { text: "¥43,049M", delta: "+19%", deltaTone: "good", tone: "good", align: "right" },
                { text: "20.76%", progress: 21, align: "right" },
                { text: "¥22,578M (52.45%)", tone: "warn", align: "right" },
                "视频号曝光 +50%；毛利率环比 57% 回落系 AI 推理与短剧成本",
              ],
            },
            {
              label: "金融科技及企业服务",
              badge: "云 +35%",
              tone: "good",
              indent: 0,
              cells: [
                { text: "¥63,655M", delta: "+9%", deltaTone: "good", tone: "good", align: "right" },
                { text: "30.70%", progress: 31, align: "right" },
                { text: "¥31,551M (49.57%)", align: "right" },
                "支付/消费贷稳增，腾讯云飙升 +35%（MaaS / GPU 租赁拉动）",
              ],
            },
            {
              label: "其他业务 (Others)",
              indent: 0,
              cells: [
                { text: "¥2,306M", delta: "-11%", deltaTone: "bad", align: "right" },
                { text: "1.11%", align: "right" },
                { text: "-¥1,235M (-53.6%)", tone: "bad", align: "right" },
                "影视/硬件及部分未分摊前置 AI 与生态运营成本",
              ],
            },
            {
              label: "= 合并总营收 / 毛利",
              badge: "0.00 差额",
              tone: "good",
              rowKind: "subtotal",
              cells: [
                { text: "¥207,336M", delta: "+8%", deltaTone: "good", tone: "highlight", align: "right" },
                { text: "100.00%", align: "right" },
                { text: "¥115,911M (55.90%)", tone: "highlight", align: "right" },
                "四大分部营收/成本(¥91,425M)/毛利三端 0.00 精确轧平",
              ],
            },
            {
              label: "= IFRS 经营盈利",
              indent: 1,
              cells: [
                { text: "¥59,147M", delta: "-7%", deltaTone: "bad", align: "right" },
                { text: "OPM 28.53%", align: "right" },
                { text: "研发 ¥32,362M (+42%)", tone: "warn", align: "right" },
                "115,911 − 其他损 543 − 销推 12,144 − 管行 44,077 = 59,147",
              ],
            },
            {
              label: "= Non-IFRS 经营盈利",
              badge: "表观承压",
              tone: "warn",
              indent: 1,
              cells: [
                { text: "¥68,073M", delta: "-6%", deltaTone: "bad", tone: "warn", align: "right" },
                { text: "OPM 32.83%", align: "right" },
                { text: "归母净利 ¥66,519M", align: "right" },
                "含 ¥88 亿联营收益（剔联营后核心净利 ¥577.2 亿）与 ¥78.3 亿 SBC",
              ],
            },
            {
              label: "= 剔新 AI 核心营利",
              badge: "真实底座",
              tone: "good",
              rowKind: "total",
              cells: [
                { text: "¥83,300M", delta: "+8%", deltaTone: "good", tone: "highlight", align: "right" },
                { text: "OPM 40.18%", align: "right" },
                { text: "单季新 AI 拖累 ¥152 亿", tone: "good", align: "right" },
                "核心主业 40.2% 营利率全球仅次微软/Meta，用自有盈利孵化 AI",
              ],
            },
          ],
          callout: {
            title: "买方双排雷：剥离联营防重复计价 + 扣回 SBC 验真实所有者盈利",
            body: "3Q26 Non-IFRS 归母净利（¥665.2 亿）加回了 ¥78.34 亿 SBC（占营收 3.78%）且含 ¥88 亿联营收益。在 SOTP 估值中必须 100% 剔除联营收益（当季核心净利 ¥577.2 亿 / 年化 ~¥2,350 亿）；即便再全扣年化 ~¥270 亿税后 SBC，2027E 真实所有者盈利仍达 ¥2,280 亿（现价隐含仅 9.5x）。",
            tone: "tip",
          },
        },
        appendix: {
          title: "展开核对：3Q26 完整合并利润表 & IFRS → Non-IFRS 精确调节表（百万人民币）",
          intro: "从 IFRS 经营盈利至归母净利润，以及 IFRS 至 Non-IFRS 全部 8 项调节均 0.00 差额精确轧平：",
          items: [
            {
              label: "IFRS 经营盈利 → 税前盈利",
              value: "59,147 → 74,191（差额 0.00）",
              note: "+利息收入 3,992 − 财务成本 3,487 + 联营盈利(IFRS) 4,482 + 投资及其他净收益 10,057 = ¥74,191M",
            },
            {
              label: "税前盈利 → IFRS 归母净利",
              value: "74,191 → 63,612（+0.8% YoY）",
              note: "−所得税 9,052（实际税率 12.20%）= 期内盈利 65,139；−非控制性权益 1,527 = ¥63,612M（基本 EPS ¥7.059 / 稀释 ¥6.947）",
            },
            {
              label: "IFRS → Non-IFRS 调节（增项）",
              value: "+7,834 + 3,123 + 909 + 429 + 221",
              note: "SBC +7,834 + 无形资产摊销 +3,123 + 减值拨备 +909 + SSV/CPP 捐赠 +429 + 其他 +221（合计 +¥12,516M）",
            },
            {
              label: "IFRS → Non-IFRS 调节（减项）",
              value: "−8,780 − 829 → 66,519（差额 0.00）",
              note: "−投资公司净收益 8,780 − 所得税影响 829 = Non-IFRS 归母净利 ¥66,519M（-6% YoY，稀释 Non-IFRS EPS ¥7.26）",
            },
          ],
        },
      },
      en: {
        title: "Zero-Diff P&L: Q3 2026 ¥207.3B Revenue & 40.2% Ex-AI Core OPM",
        stance: "Headline Non-IFRS EBIT dipped -6% solely due to ¥15.2B in upfront AI spend—ex-AI core EBIT actually grew +8% to ¥83.3B (40.2% OPM)",
        summary:
          "All four Tencent segments reconcile to consolidated revenue (¥207,336M, +8% YoY), COGS (¥91,425M), and gross profit (¥115,911M, 55.90% GM) with 0.00 residual. Marketing Services (+19%), Tencent Cloud (+35%), and Domestic Games (+11%) confirm an intact core engine.",
        sheet: {
          caption: "Q3 2026 Tencent Zero-Diff Segment P&L & Ex-AI Core EBIT Walkthrough (RMB Millions)",
          kpis: [
            { label: "Q3 Total Revenue", value: "¥207.34B", note: "+8% YoY · 9M ¥608.58B", tone: "good" },
            { label: "Gross Margin", value: "55.90%", note: "GP ¥115.91B (+7% YoY)", tone: "good" },
            { label: "Ex-AI Core EBIT", value: "¥83.3B", note: "+8% YoY · 40.2% OPM", tone: "good" },
            { label: "Non-IFRS Net Inc.", value: "¥66.52B", note: "-6% YoY · incl. ¥15.2B AI", tone: "warn" },
          ],
          headers: ["Q3 2026", "YoY / Mix", "GP (Margin)", "Core Driver Walkthrough"],
          rows: [
            {
              label: "Value-Added Services (VAS)",
              badge: "Cash Cow",
              tone: "good",
              indent: 0,
              cells: [
                { text: "¥98,326M", delta: "+3%", deltaTone: "good", tone: "good", align: "right" },
                { text: "47.42%", progress: 47, align: "right" },
                { text: "¥63,017M (64.09%)", tone: "good", align: "right" },
                "GM +3pct YoY on higher mix of high-margin self-developed games",
              ],
            },
            {
              label: "├─ Domestic Games",
              indent: 1,
              cells: [
                { text: "¥47,600M", delta: "+11%", deltaTone: "good", align: "right" },
                { text: "22.96%", align: "right" },
                { text: "—", align: "right" },
                "Delta Force, Valorant Mobile & Honor of Kings driving growth",
              ],
            },
            {
              label: "├─ International Games",
              indent: 1,
              cells: [
                { text: "¥18,900M", delta: "-9%", deltaTone: "bad", align: "right" },
                { text: "9.12%", align: "right" },
                { text: "—", align: "right" },
                "-4% cc; tough Q3 2025 comp from Supercell & flagship deferrals",
              ],
            },
            {
              label: "└─ Social Networks",
              indent: 1,
              cells: [
                { text: "¥31,826M", delta: "-1%", deltaTone: "neutral", align: "right" },
                { text: "15.35%", align: "right" },
                { text: "—", align: "right" },
                "Mini-game platform fees & 253M paid music/video subscriptions",
              ],
            },
            {
              label: "Marketing Services (Ads)",
              badge: "#1 Engine",
              tone: "good",
              indent: 0,
              cells: [
                { text: "¥43,049M", delta: "+19%", deltaTone: "good", tone: "good", align: "right" },
                { text: "20.76%", progress: 21, align: "right" },
                { text: "¥22,578M (52.45%)", tone: "warn", align: "right" },
                "Video Accounts impressions +50%; GM dipped from 57% on AI & mini-dramas",
              ],
            },
            {
              label: "FinTech & Business (FBS)",
              badge: "Cloud +35%",
              tone: "good",
              indent: 0,
              cells: [
                { text: "¥63,655M", delta: "+9%", deltaTone: "good", tone: "good", align: "right" },
                { text: "30.70%", progress: 31, align: "right" },
                { text: "¥31,551M (49.57%)", align: "right" },
                "Steady payments/wealth; Cloud surged +35% on MaaS & GPU rental",
              ],
            },
            {
              label: "Others",
              indent: 0,
              cells: [
                { text: "¥2,306M", delta: "-11%", deltaTone: "bad", align: "right" },
                { text: "1.11%", align: "right" },
                { text: "-¥1,235M (-53.6%)", tone: "bad", align: "right" },
                "Film/hardware plus unallocated upfront AI & ecosystem costs",
              ],
            },
            {
              label: "= Consolidated Total",
              badge: "0.00 Diff",
              tone: "good",
              rowKind: "subtotal",
              cells: [
                { text: "¥207,336M", delta: "+8%", deltaTone: "good", tone: "highlight", align: "right" },
                { text: "100.00%", align: "right" },
                { text: "¥115,911M (55.90%)", tone: "highlight", align: "right" },
                "Rev / COGS (¥91,425M) / GP reconcile with exact 0.00 residual",
              ],
            },
            {
              label: "= IFRS Operating Profit",
              indent: 1,
              cells: [
                { text: "¥59,147M", delta: "-7%", deltaTone: "bad", align: "right" },
                { text: "28.53% OPM", align: "right" },
                { text: "R&D ¥32,362M (+42%)", tone: "warn", align: "right" },
                "115,911 − Other 543 − S&M 12,144 − G&A 44,077 = 59,147",
              ],
            },
            {
              label: "= Non-IFRS Operating Profit",
              badge: "AI Drag",
              tone: "warn",
              indent: 1,
              cells: [
                { text: "¥68,073M", delta: "-6%", deltaTone: "bad", tone: "warn", align: "right" },
                { text: "32.83% OPM", align: "right" },
                { text: "Net Inc. ¥66,519M", align: "right" },
                "Includes ¥8.8B associates (ex-assoc core ¥57.72B) & ¥7.83B SBC",
              ],
            },
            {
              label: "= Ex-New AI Core EBIT",
              badge: "True Base",
              tone: "good",
              rowKind: "total",
              cells: [
                { text: "¥83,300M", delta: "+8%", deltaTone: "good", tone: "highlight", align: "right" },
                { text: "40.18% OPM", align: "right" },
                { text: "¥15.2B Q3 AI Spend", tone: "good", align: "right" },
                "40.2% core OPM trails only MSFT/Meta—self-funding AI buildout",
              ],
            },
          ],
          callout: {
            title: "Two Buy-Side Guardrails: Strip Associates & Deduct SBC",
            body: "Q3 Non-IFRS Net Profit (¥66.52B) adds back ¥7.83B SBC (3.78% of sales) and includes ¥8.8B Non-IFRS associate earnings. Our SOTP strips 100% of associate income (Q3 core ¥57.72B / ~¥235B run-rate); even deducting ~¥27B/yr after-tax SBC leaves ¥228B 2027E true owner earnings (9.5x implied).",
            tone: "tip",
          },
        },
        appendix: {
          title: "Reconciliation: Q3 Consolidated P&L & IFRS → Non-IFRS Schedule (RMB Millions)",
          intro: "Every line from IFRS EBIT to Attributable Net Profit and all 8 Non-IFRS adjustments tie cleanly with 0.00 diff:",
          items: [
            {
              label: "IFRS EBIT → Pretax Profit",
              value: "59,147 → 74,191 (0.00 diff)",
              note: "+Interest 3,992 − Finance costs 3,487 + IFRS Associates 4,482 + Investment/other gains 10,057 = ¥74,191M",
            },
            {
              label: "Pretax → IFRS Attributable NI",
              value: "74,191 → 63,612 (+0.8% YoY)",
              note: "−Tax 9,052 (12.20% ETR) = ¥65,139M period profit; −NCI 1,527 = ¥63,612M (Basic EPS ¥7.059 / Diluted ¥6.947)",
            },
            {
              label: "IFRS → Non-IFRS Additions",
              value: "+7,834 + 3,123 + 909 + 429 + 221",
              note: "SBC +7,834 + Intangibles amort +3,123 + Impairments +909 + SSV/CPP +429 + Others +221 (subtotal +¥12,516M)",
            },
            {
              label: "IFRS → Non-IFRS Deductions",
              value: "−8,780 − 829 → 66,519 (0.00 diff)",
              note: "−Investee net gains 8,780 − Tax effects 829 = Non-IFRS Attributable NI ¥66,519M (-6% YoY; Diluted EPS ¥7.26)",
            },
          ],
        },
      },
    },

    // 3. FCF Shock Restoration Bridge (bridge)
    {
      id: "fcf-bridge",
      released: true,
      layout: "bridge",
      source: "腾讯控股 2026 Q3 业绩公告现金流量表、资产负债表净债务附注及 3Q26 业绩电话会管理层纪要（CSO James Mitchell）",
      zh: {
        title: "现金流休克还原桥：账面 -¥691 亿 → 剔预付款实为 +¥169 亿",
        stance: "3Q26 自由现金流暴跌至 -¥691 亿并非盈利崩塌，而是 ¥860 亿长期算力锁单预付款一次性抽血所致——加回后真实 FCF 仍为正 +¥169 亿",
        summary:
          "3Q26 财报最吓坏市场的数字，是经营现金流（OCF）骤降至 ¥26 亿、官方自由现金流跌至 -¥691 亿，净头寸由净现金 ¥582 亿翻转为净债务 ¥137 亿。下桥将官方 FCF 四项明细与 ¥860 亿算力预付款精确衔接，零差额还原 +¥169 亿真实自由现金流。",
        bridge: {
          caption: "3Q26 腾讯自由现金流零差额还原桥（单位：亿元，exact 26 − 651 − 46 − 20 + 860 = +169）",
          steps: [
            {
              label: "1. 3Q26 账面经营现金流 (OCF)",
              value: 26,
              kind: "base",
              display: "+¥26 亿",
              note: "账面 OCF 断崖式跌至 ¥26 亿，系计入了高达 ¥860 亿算力供应商长期锁单预付款（营运资金流出）；剔除前真实 OCF 高达 ¥886 亿。",
            },
            {
              label: "2. − 资本开支付款 (现金 CapEx)",
              value: -651,
              kind: "sub",
              display: "-¥651 亿",
              note: "单季现金支付的服务器、GPU 与数据中心 CapEx（总资本开支口径 ¥814.33 亿），管理层指引此为阶段性高位平台。",
            },
            {
              label: "3. − 媒体内容付款 (Media Content)",
              value: -46,
              kind: "sub",
              display: "-¥46 亿",
              note: "腾讯视频长剧、体育版权及微短剧内容采购现金支出，属常态化内容投入。",
            },
            {
              label: "4. − 租赁负债付款（至此 = 官方 FCF -¥691 亿）",
              value: -20,
              kind: "sub",
              display: "-¥20 亿",
              note: "前四项精确轧平官方自由现金流：26 − 651 − 46 − 20 = -¥691 亿（引发 11 月中旬市场恐慌抛售的直接导火索）。",
            },
            {
              label: "5. + 加回：单季算力采购预付款",
              value: 860,
              kind: "add",
              display: "+¥860 亿",
              note: "CSO James Mitchell 在电话会明确确认：大额长期算力合约已锁定完毕，后续预付款流出将结构性骤降，部分季度甚至转为净流入。",
            },
            {
              label: "= 剔除预付款后真实自由现金流 (True FCF)",
              value: 169,
              kind: "total",
              display: "+¥169 亿",
              note: "精确轧平：-691 + 860 = +¥169 亿！即便在单季 ¥651 亿史无前例现金 CapEx 下，腾讯依然维持真实正自由现金流。",
            },
          ],
        },
        appendix: {
          title: "展开核对：2026-09-30 净债务精确勾稽（百万人民币，0.00 差额）",
          intro: "账面净现金由 2Q26 ¥582 亿翻转为 3Q26 净债务 ¥137.02 亿，我们的 SOTP 保守不加回 ¥860 亿预付款：",
          items: [
            {
              label: "现金及高流动性储备合计",
              value: "+¥525,727M（¥5,257.3 亿）",
              note: "现金及现金等价物 ¥231,717M + 定期存款及高流动性资金管理产品 ¥294,010M",
            },
            {
              label: "有息债务总计",
              value: "-¥539,429M（-¥5,394.3 亿）",
              note: "银行借款 ¥380,101M + 应付票据 ¥159,328M（含超低息长久期离岸债）",
            },
            {
              label: "账面净现金 / (净债务)",
              value: "-¥13,702M（-¥137.0 亿）",
              note: "525,727 − 539,429 = -13,702（差额 0.00）；外部 ¥9,026 亿股权与 2.40%–3.00% 人民币债确保流动性无忧",
            },
          ],
        },
      },
      en: {
        title: "FCF Shock Bridge: Reported -¥69.1B → True +¥16.9B Ex-Prepayments",
        stance: "Q3's -¥69.1B FCF headline wasn't earnings collapse—¥86.0B in upfront compute prepayments masked +¥16.9B of positive true FCF",
        summary:
          "The scariest print in Q3 2026 was operating cash flow plunging to ¥2.6B and official FCF dropping to -¥69.1B, flipping Tencent from ¥58.2B net cash to ¥13.7B net debt. This zero-diff waterfall bridges reported FCF straight back to +¥16.9B true FCF.",
        bridge: {
          caption: "Q3 2026 Tencent Free Cash Flow Zero-Diff Bridge (RMB 100M; exact 26 − 651 − 46 − 20 + 860 = +169)",
          steps: [
            {
              label: "1. Q3 Reported Operating Cash Flow",
              value: 26,
              kind: "base",
              display: "+¥2.6B",
              note: "Headline OCF plunged to ¥2.6B because ¥86.0B of long-term compute prepayments hit working capital; ex-prepayments, true OCF was ¥88.6B.",
            },
            {
              label: "2. − Operating CapEx Paid (Cash)",
              value: -651,
              kind: "sub",
              display: "-¥65.1B",
              note: "Cash outlays for GPUs, servers & data centers (vs ¥81.43B accrual CapEx), guided as a high-water plateau through 2027.",
            },
            {
              label: "3. − Media Content Paid",
              value: -46,
              kind: "sub",
              display: "-¥4.6B",
              note: "Routine cash outlays for Tencent Video dramas, sports rights, and mini-drama content.",
            },
            {
              label: "4. − Lease Paid (Subtotal = Reported FCF -¥69.1B)",
              value: -20,
              kind: "sub",
              display: "-¥2.0B",
              note: "First four items reconcile exactly to official FCF: 2.6 − 65.1 − 4.6 − 2.0 = -¥69.1B (the trigger behind November's sell-off).",
            },
            {
              label: "5. + Add Back: Compute Prepayments",
              value: 860,
              kind: "add",
              display: "+¥86.0B",
              note: "CSO James Mitchell confirmed major multi-year compute contracts are now locked—upfront outflows will structurally drop and even reverse.",
            },
            {
              label: "= True FCF Ex-Prepayments",
              value: 169,
              kind: "total",
              display: "+¥16.9B",
              note: "Exact zero-diff: -69.1 + 86.0 = +¥16.9B! Even under a record ¥65.1B cash CapEx quarter, Tencent stayed FCF-positive.",
            },
          ],
        },
        appendix: {
          title: "Balance-Sheet Check: Sept 30, 2026 Net Debt Reconciliation (RMB Millions, 0.00 Diff)",
          intro: "Headline net position flipped from ¥58.2B net cash (2Q26) to ¥13.70B net debt; our SOTP conservatively excludes the ¥86.0B prepayment asset:",
          items: [
            {
              label: "Cash & Liquid Deposits",
              value: "+¥525,727M (¥525.73B)",
              note: "Cash & equivalents ¥231,717M + term deposits & liquid treasury products ¥294,010M",
            },
            {
              label: "Total Interest-Bearing Debt",
              value: "-¥539,429M (-¥539.43B)",
              note: "Bank borrowings ¥380,101M + notes payable ¥159,328M (anchored by ultra-low-coupon long bonds)",
            },
            {
              label: "Net Cash / (Net Debt)",
              value: "-¥13,702M (-¥13.70B)",
              note: "525,727 − 539,429 = -13,702 (0.00 diff); ¥902.6B external equity & 2.40%–3.00% RMB debt eliminate liquidity stress",
            },
          ],
        },
      },
    },

    // 4. AI Arms-Race CapEx vs FCF Slope (chart: combo)
    {
      id: "capex-combo",
      released: true,
      layout: "chart",
      chart: "combo",
      source: "腾讯控股 FY2025 年报、2026 Q1 / Q2 / Q3 业绩公告（9M26 营收 ¥608.58B、总 CapEx ¥166.15B、FCF -¥26.2B）",
      zh: {
        title: "AI 军备竞赛斜率：资本开支狂飙 +527% vs. 自由现金流剪刀差",
        stance: "2026 Q1→Q3 单季 CapEx 从 ¥319 亿三连跳至 ¥814 亿，把表观 FCF 砸入深坑；但合并毛利率稳守 55.9%–57.8%，底盘毫无裂痕",
        summary:
          "将 2025 季均底座与 2026 前三季度拉通对比，腾讯向“战时 AI 基建”切换的金融张力跃然纸上：9M26 累计总 CapEx 达 ¥1,661.5 亿（+179% YoY，3Q26 同比暴增 +527%），叠加预付款将表观 FCF 从 +¥567 亿砸至 -¥691 亿；与此同时，9M26 营收稳增 +9%、毛利反增 +10%（毛利率 56.8%）。",
        comboChart: {
          caption: "FY25 季均参照 → 2026 Q3 单季总资本开支（左轴柱状，十亿元）vs. 官方自由现金流 FCF（右轴折线，十亿元）",
          categories: ["FY25 季均(参照)", "2026 Q1", "2026 Q2", "2026 Q3(峰值)"],
          barName: "单季总资本开支 (CapEx)",
          barValues: [19.9, 31.9, 52.8, 81.4],
          barSuffix: " 十亿元",
          lineName: "官方自由现金流 (FCF)",
          lineValues: [47.5, 56.7, -13.8, -69.1],
          lineSuffix: " 十亿元",
        },
        appendix: {
          title: "展开核对：2026 Q1–Q3 逐季经营底座 & 5 年 AI 服务器折旧墙敏感性压测",
          intro: "FY25 季均参照基于 9M25 隐含均值（9M26 ¥166.15B 同比 +179% → 9M25 季均 ¥19.9B，3Q25 基期 ¥13.0B）及 2025 单季 FCF 区间 ¥400–¥550 亿中枢：",
          items: [
            {
              label: "2026 Q1 → Q3 营收与毛利率",
              value: "¥196.5 → 204.8 → 207.3B",
              note: "9M 合计 ¥608.58B (+9%)；合并毛利 ¥113.5 → 116.2 → 115.9B（9M ¥345.61B, +10%, 毛利率稳守 56.8%）",
            },
            {
              label: "Non-IFRS 营利率 vs 剔 AI 底座",
              value: "38.5% → 36.9% → 32.8%",
              note: "表观营利 ¥75.6 → 75.6 → 68.1B（9M ~¥219.3B），但 3Q26 剔除 ¥15.2B 新 AI 投入后核心 OPM 仍高达 40.2%",
            },
            {
              label: "2026–2027 AI 折旧墙基准压测",
              value: "累计新增 ~¥4,500 亿 → 年折旧 ~¥400 亿",
              note: "按 5 年直线折旧推算 2027 新增年折旧 ¥350–¥450 亿，已显性计入本模型 2027E 核心净利 ¥2,550 亿（防盲目乐观）",
            },
            {
              label: "算力涨价 / 国产适配 +10% 冲击",
              value: "额外年折旧 +¥45 亿（-1.5% EBT）",
              note: "对 Base SOTP 每股影响不足 -HK$6，完全可被广告（年增量毛利 ~¥150 亿+）与云/WorkBuddy 规模杠杆吸收",
            },
          ],
        },
      },
      en: {
        title: "AI Arms-Race Slope: CapEx Surging +527% vs. FCF Divergence",
        stance: "Quarterly CapEx vaulted from ¥31.9B to ¥81.4B across Q1–Q3, pushing reported FCF deep into red—yet 55.9%–57.8% GM shows zero operational crack",
        summary:
          "Tracking FY25 quarterly run-rate into Q1–Q3 2026 highlights Tencent's sudden pivot to wartime AI buildout: 9M26 total CapEx surged +179% YoY to ¥166.15B (Q3 +527% YoY), pulling headline FCF from +¥56.7B down to -¥69.1B, while 9M revenue (+9%) and gross profit (+10%, 56.8% GM) stayed rock solid.",
        comboChart: {
          caption: "FY25 Quarterly Ref. → Q3 2026 Total CapEx (Left Bars, ¥B) vs. Reported Free Cash Flow (Right Line, ¥B)",
          categories: ["FY25 Avg (Ref.)", "2026 Q1", "2026 Q2", "2026 Q3 (Peak)"],
          barName: "Quarterly Total CapEx",
          barValues: [19.9, 31.9, 52.8, 81.4],
          barSuffix: "B RMB",
          lineName: "Reported FCF",
          lineValues: [47.5, 56.7, -13.8, -69.1],
          lineSuffix: "B RMB",
        },
        appendix: {
          title: "Quarterly Trajectory (Q1–Q3 2026) & 5-Year AI Depreciation Wall Stress Test",
          intro: "FY25 reference reflects implied 9M25 CapEx avg (¥166.15B / 2.79 / 3 = ¥19.9B; Q3 2025 base ¥13.0B) and midpoint of FY25's ¥40B–¥55B quarterly FCF:",
          items: [
            {
              label: "Q1 → Q3 Revenue & Gross Margin",
              value: "¥196.5 → 204.8 → 207.3B",
              note: "9M total ¥608.58B (+9%); GP ¥113.5 → 116.2 → 115.9B (9M ¥345.61B, +10%, rock-solid 56.8% GM)",
            },
            {
              label: "Non-IFRS OPM vs Ex-AI Core",
              value: "38.5% → 36.9% → 32.8%",
              note: "Headline EBIT ¥75.6 → 75.6 → 68.1B (9M ~¥219.3B), while ex-AI Q3 core OPM held at an elite 40.2%",
            },
            {
              label: "2026–27 AI Depreciation Wall",
              value: "~¥450B Build → ~¥40B/yr D&A",
              note: "5-year straight-line D&A adds ¥35B–¥45B/yr by 2027—explicitly baked into our conservative ¥255B 2027E core profit",
            },
            {
              label: "+10% Compute Unit Cost Shock",
              value: "+¥4.5B D&A (-1.5% Pretax)",
              note: "Less than -HK$6/sh SOTP impact—easily absorbed by Marketing Services (+¥15B+/yr incremental GP) and Cloud scale",
            },
          ],
        },
      },
    },

    // 5. China vs US Cloud AI Capital Discipline (compare)
    {
      id: "ai-vs-us",
      released: true,
      layout: "compare",
      source: "腾讯 2026 MTN 离岸人民币债公告、Alphabet/Amazon 2026 Q3 Form 10-Q、Meta/阿里/拼多多/字节 2026 Q3 公开数据",
      zh: {
        title: "中美云厂 AI 资本纪律对照：1/6 算力账单、2.4% 长债与 $5 亿 ARR",
        stance: "同样因 AI 基建出现短期 FCF 转负，美股云巨头拿着 19x–24x 估值烧 $1,400–$2,200 亿，腾讯却在 8.5x 核心估值上被当成破产处置",
        summary:
          "必须客观承认腾讯已告别“极度克制 CapEx”旧时代，但放进全球超级平台坐标系就会发现估值错价有多荒诞：腾讯年化 CapEx 仅 $340–$390 亿，用全球最低成本的人民币长债锁资，且已靠 WorkBuddy 跑出 $5 亿 ARR，估值却比美股同行折价逾 60%。",
        compare: {
          left: {
            name: "腾讯控股（00700.HK · 核心 8.5x P/E）",
            lines: [
              "资本强度克制得多：年化 CapEx $340–$390 亿（~¥2,300–2,600 亿），仅为 Google/Amazon 的 1/6、Meta 的 1/4",
              "超低息本币融资套利：2026 年 10 月发 ¥260 亿离岸 RMB 债（10Y 2.40% / 30Y 3.00%），比同期限美元债直省 370bps",
              "零高位增发稀释：手握 ¥9,026 亿外部股权安全垫（占全稀释市值 33.3%）且无短期偿债悬崖",
              "混合 AI 变现已跑通：WorkBuddy 破 1,000 万 DAU / 日耗 100 万亿 Token / 签下百强企 60% / 7 日年化 ARR 破 $5 亿",
              "盈利底座全球顶尖：腾讯云飙升 +35% YoY，剔除新 AI 投入核心主业 OPM 高达 40.2%",
            ],
          },
          right: {
            name: "美股云巨头（Meta / GOOGL / AMZN · 19x–24x P/E）",
            lines: [
              "军备竞赛全面失速：2026E 全年 CapEx 飙至 Meta $1,350–$1,450 亿（占营收 55–60%）、Alphabet $2,000 亿、Amazon $2,200 亿",
              "美元高息融资沉重：2026 美元债票息高达 6.10%–6.75%，长久期算力融资成本超过腾讯人民币债两倍",
              "现金流同步重挫与股权稀释：Alphabet 连两季 FCF 转负并增发 $800 亿/暂停回购，Amazon TTM FCF -$424 亿并发行 $130 亿可转债",
              "估值却享 2.5 倍溢价：2027E Forward P/E 仍稳守 Meta ~23.5x、Alphabet 19.4x、Amazon 23.9x",
              "本土对照同样错位：非上市字节跳动估值 $5,500–$6,000 亿+（~20–25x），腾讯 $4,066 亿全稀释市值反折价逾三成",
            ],
          },
        },
        appendix: {
          title: "展开核对：中美核心互联网与云巨头 2026 Q3 估值与融资全景对照",
          intro: "数据对齐至 2026 Q3 财报及 2026 年 12 月初公开市场收盘口径：",
          items: [
            {
              label: "腾讯控股 vs 字节跳动",
              value: "$4,066 亿 (9.4x/8.5x) vs $5,500–$6,000 亿 (~20–25x)",
              note: "腾讯 3Q 营收 ¥2,073 亿 (+8%)、云 +35%、广告 +19%；字节 1H26 ~ $1,200 亿 (+30%) 但无腾讯级股权安全垫",
            },
            {
              label: "阿里 / 拼多多 / 美团 / 网易",
              value: "11–13x / 6.5–7x / 15–18x / 13–15x",
              note: "阿里 $2,120 亿（阿里云 +53%）；拼多多 $1,190 亿（Q3 营收停滞 +0.1%）；美团 $515 亿；网易 $665 亿（Q3 -1.8%）",
            },
            {
              label: "2026 腾讯双币发债全貌",
              value: "¥260 亿 RMB 债 + $42.5 亿 USD 债",
              note: "10 月 ¥200 亿 10Y (2.40%) + ¥60 亿 30Y (3.00%)；6 月 $24.5 亿 + 10 月 $18 亿美元债 (6.10%–6.75%) 自然对冲海外资产",
            },
          ],
        },
      },
      en: {
        title: "China vs. US Cloud AI Discipline: 1/6th CapEx, 2.4% Debt & $500M ARR",
        stance: "US cloud titans burn $140B–$220B at 19x–24x P/E with negative FCF, while Tencent's 1/6th CapEx bill gets punished down to 8.5x core P/E",
        summary:
          "Tencent has undeniably left its ultra-frugal CapEx era behind—yet global peer context exposes an absurd mispricing. Spending $34B–$39B/yr funded via 2.40%–3.00% RMB bonds while already monetizing WorkBuddy at $500M ARR, Tencent trades at >60% below US hyperscalers.",
        compare: {
          left: {
            name: "Tencent (00700.HK · 8.5x Core P/E)",
            lines: [
              "Far lighter CapEx burden: $34B–$39B annualized (~¥230B–¥260B), just 1/6th of Google/Amazon and 1/4th of Meta",
              "Ultra-cheap RMB funding arbitrage: Oct 2026 ¥26B CNH bonds at 2.40% (10Y) / 3.00% (30Y)—saving 370bps vs USD debt",
              "Zero equity dilution: backed by ¥902.6B in external stakes (33.3% of full diluted cap) with no near-term maturity wall",
              "Hybrid AI monetization live: WorkBuddy hit 10M DAU, 100T daily tokens, 60% of China's top-100 firms & $500M 7-day ARR",
              "Elite profitability floor: Tencent Cloud accelerated to +35% YoY; ex-new AI core OPM stands at 40.2%",
            ],
          },
          right: {
            name: "US Hyperscalers (Meta / GOOGL / AMZN · 19x–24x P/E)",
            lines: [
              "Unchecked CapEx surge: 2026E CapEx hitting $135B–$145B at Meta (55–60% of sales), $200B at Alphabet & $220B at Amazon",
              "Heavy USD financing drag: 6.10%–6.75% USD bond yields—more than 2x Tencent's long-dated RMB funding cost",
              "Simultaneous cash squeeze & dilution: Alphabet posted 2 negative-FCF quarters + $80B issuance/buyback pause; Amazon TTM FCF -$42.4B + $13B converts",
              "Yet 2.5x valuation premium: 2027E Forward P/E holds at ~23.5x Meta, 19.4x Alphabet, and 23.9x Amazon",
              "Domestic mispricing too: private ByteDance fetches $550B–$600B+ (~20–25x), leaving $406.6B Tencent at a >30% discount",
            ],
          },
        },
        appendix: {
          title: "Global & China Tech Peer Comp Snapshot (Q3 2026 / Early Dec 2026)",
          intro: "Aligned to Q3 2026 filings and early-December 2026 market pricing:",
          items: [
            {
              label: "Tencent vs. ByteDance",
              value: "$406.6B (9.4x/8.5x) vs $550B–$600B (~20–25x)",
              note: "Tencent Q3 ¥207.3B (+8%), Cloud +35%, Ads +19%; ByteDance 1H26 ~$120B (+30%) without Tencent's ¥903B equity cushion",
            },
            {
              label: "BABA / PDD / Meituan / NTES",
              value: "11–13x / 6.5–7x / 15–18x / 13–15x",
              note: "Alibaba $212B (Cloud +53%); PDD $119B (Q3 sales stalled +0.1%); Meituan $51.5B; NetEase $66.5B (Q3 -1.8%)",
            },
            {
              label: "Tencent 2026 Dual-Currency Debt",
              value: "¥26B CNH + $4.25B USD Notes",
              note: "Oct ¥20B 10Y (2.40%) + ¥6B 30Y (3.00%); Jun $2.45B + Oct $1.8B USD notes (6.10%–6.75%) naturally hedging overseas assets",
            },
          ],
        },
      },
    },

    // 6. Prosus Supply-Absorption Reversal & Buyback Flow (flow)
    {
      id: "prosus-flow",
      released: true,
      layout: "flow",
      source: "Prosus 1H FY27 业绩文件（持 20.373 亿股 / 年 $50 亿回购）、腾讯 2026 Q3 回购公告、港股通持股与美国 DoD 1260H 复核",
      zh: {
        title: "筹码倒挂复盘：Prosus 年抛 $50 亿撞上回购骤降，砸出左侧黄金坑",
        stance: "3Q26 腾讯回购骤降至 HK$70 亿，自 2023 年以来首次跌破 Prosus 季均减持（吸收比 0.72x）——这是放大 45.6% 跌幅的微观元凶",
        summary:
          "2023–2025 年腾讯牛市的筹码底座是“注销式回购 2 倍吞掉 Prosus 减持 + SBC”。2026 Q3 随着 AI 预付款抽走现金，日均回购从 HK$5 亿砍至 HK$1 亿，触发红利资金出逃与筹码倒挂；但在 HK$347.20 处，低价缩股效率暴增 +72% 且南向资金日均超 10 亿港元逆势抄底。",
        flow: {
          caption: "从 Prosus 刚性减持供给 → 3Q26 回购跌破 1.0x 吸收线 → 低位缩股提效与南向承接的三段筹码传导",
          kickers: ["筹码卡点", "现实传导", "买方结论"],
          stages: [
            {
              title: "阶段一：Prosus 年度 $50 亿机械减持供血",
              badge: "结构性卖盘",
              tone: "warn",
              bottleneck:
                "截至 2026-09-30（1H FY27），第一大股东 Prosus 仍持有 20.373 亿股腾讯（占比约 22.4%）；为兑现自身每年 $50 亿（~HK$390 亿，约 HK$97 亿/季）回购承诺，半年内已抛售套现 $25 亿（10–11 月再耗资 $7.49 亿）。",
              catalyst:
                "2024–2025 年腾讯全年回购分别达 HK$1,120 亿与 HK$800.4 亿，供给-吸收比高达 2.1x 与 1.8x，不仅完全吞下 Prosus 卖压，还实现 -2.6% 与 -1.13% 真实净缩股。",
              result:
                "Prosus 机械减持虽构成持续供给，但每卖出一股都在永久性出清历史悬顶之剑——关键在于腾讯回购能否守住 1.0x 吸收底线。",
              metric: "Prosus 持 22.4% · 季均供给 ~HK$97 亿",
            },
            {
              title: "阶段二：3Q26 回购骤砍至 HK$70 亿，供给-吸收比跌破 1.0x",
              badge: "筹码天平反转",
              tone: "mid",
              bottleneck:
                "3Q26 腾讯为保算力预付款流动性，将日均回购由 6 月 HK$5 亿/日骤砍至 9 月 HK$1 亿/日，全季仅回购 HK$70 亿（注销 1,587 万股），供给-吸收比跌至 0.72x 警戒区。",
              catalyst:
                "叠加年化 ¥310 亿（~HK$364 亿，占营收 3.8%）SBC 费用，若全年回购降至 HK$400–450 亿，扣 SBC 后真实净缩股率将收窄至 -0.5% 至 -0.7%，叠加 1.52% 股息率，综合股东回报由 ~3.8% 骤降至 ~2.0%。",
              result:
                "叠加 DoD 1260H 清单压制欧美长线外资配置上限，红利/价值资金阶段性撤离，把股价从 HK$639 瀑布式砸向 HK$347.20（-45.7%）。",
              metric: "3Q 吸收比 0.72x · 9M 回购 ~HK$308 亿",
            },
            {
              title: "阶段三：低价缩股效率暴增 +72% 与南向资金逆势扫货",
              badge: "左侧黄金坑",
              tone: "fast",
              bottleneck:
                "短期内 Prosus 减持与 1260H 噪音仍压制海外资金回流速度（2026 年 6 月复核仍在 1260H 清单，但属美军采购清单而非 OFAC 投资禁令，Riot/Supercell 流水零受阻）。",
              catalyst:
                "同样 HK$400 亿回购资金在 HK$347.20 处可注销股数较 HK$600 高点暴增 +72%；马化腾持股逆势升至 8.82%（一股一票零减持）；南向港股通 12 月上旬频现单日超 10 亿港元强力抄底（整体持股稳守 19.5%）。",
              result:
                "一旦 4Q26 算力预付款回落释放 FCF 并推动 FY26 年报重申 HK$600 亿+ 回购计划（吸收比重站 1.5x+），筹码面将瞬间切换为强力逼空引擎。",
              metric: "低价缩股 +72% · 马化腾 8.82% · 南向日买 10 亿+",
            },
          ],
        },
        appendix: {
          title: "展开核对：2024–2026E 筹码吸收比详表 & DoD 1260H 三档地缘压力测试",
          intro: "海外敞口仅占合并营收 ~11%–12%、核心税后利润 ~13%，即便极端腰斩也仅损 27E 核心净利 9.1%：",
          items: [
            {
              label: "2024 / 2025 / 26Q1–Q3 回购轨迹",
              value: "1,120 / 800.4 / 76 → 162 → 70 亿港元",
              note: "供给-吸收比：2.1x (24) → 1.8x (25) → 0.80x (26Q1) → 1.67x (26Q2) → 0.72x (26Q3)；9M 共注销 ~6,557 万股",
            },
            {
              label: "地缘轻度冲击（海外营收 -15%）",
              value: "27E 核心净利 -¥60 亿 (-2.4%)",
              note: "1260H 情绪持续 + 芯片溢价（1.2x 去杠杆），对应 Base SOTP 仅 -HK$11/股（已充分计入现价）",
            },
            {
              label: "地缘中度冲击（海外营收 -30%）",
              value: "27E 核心净利 -¥130 亿 (-5.1%)",
              note: "美欧限制部分海外手游发行/支付（1.3x 去杠杆），对应 Base SOTP -HK$23/股（-4.4%）",
            },
            {
              label: "地缘极端尾部（海外营收 -50%）",
              value: "27E 核心净利 -¥232 亿 (-9.1%)",
              note: "强制低价剥离 Riot/Epic 权益（1.4x 去杠杆），对应 Base SOTP -HK$42/股（-8.0%），发生概率极低",
            },
          ],
        },
      },
      en: {
        title: "Flow Reversal: Prosus's $5B Selling vs. Q3 Buyback Dip Creates a Pit",
        stance: "Q3 buybacks plunged to HK$7.0B—falling below Prosus's ~HK$9.7B quarterly selling (0.72x ratio) for the first time since 2023",
        summary:
          "From 2023 to 2025, Tencent's buybacks absorbed ~2x of Prosus's selling plus SBC. In Q3 2026, compute prepayments cut daily buybacks from HK$500M to HK$100M, triggering dividend-fund outflows and a -45.7% slide—yet at HK$347.20, buyback share-retirement power jumps +72% as Southbound money buys >HK$1B/day.",
        flow: {
          caption: "Prosus Structural Supply → Q3 Buyback Dip Below 1.0x Absorption → Southbound Floor & Buyback Torque",
          kickers: ["Flow Bottleneck", "Market Transmission", "Buy-Side Verdict"],
          stages: [
            {
              title: "Stage 1: Prosus's Locked-In $5B/yr Mechanical Selling",
              badge: "Structural Supply",
              tone: "warn",
              bottleneck:
                "As of Sept 30, 2026 (1H FY27), Prosus still owned 2.0373B Tencent shares (~22.4%) and spent $2.5B in 6 months (plus $749M in Oct–Nov) to fund its locked $5.0B/yr (~HK$39B, or ~HK$9.7B/Q) self-buyback via daily Tencent trimmings.",
              catalyst:
                "In FY24–FY25, Tencent's HK$112B and HK$80.04B buybacks achieved 2.1x and 1.8x supply-absorption ratios, retiring -2.6% and -1.13% net shares post-SBC.",
              result:
                "Every share Prosus sells permanently clears a legacy overhang—so long as Tencent's own bid stays above the 1.0x absorption threshold.",
              metric: "Prosus 22.4% Stake · ~HK$9.7B/Q Supply",
            },
            {
              title: "Stage 2: Q3 Buybacks Slashed to HK$7.0B, Ratio Drops to 0.72x",
              badge: "Flow Inversion",
              tone: "mid",
              bottleneck:
                "To preserve liquidity during the ¥86B compute prepayment surge, Tencent cut daily buybacks from HK$500M (June) to HK$100M (Sept), spending just HK$7.0B (15.87M shares) in Q3—pushing absorption to 0.72x.",
              catalyst:
                "With ¥31B/yr (~HK$36.4B, 3.8% of rev) in SBC, full-year buybacks around HK$40B–45B compress net share shrink to -0.5% to -0.7%; combined with a 1.52% dividend yield, true shareholder yield dipped from ~3.8% to ~2.0%.",
              result:
                "Paired with DoD 1260H overhang capping Western funds, income/value rotation amplified the waterfall drop from HK$639 to HK$347.20 (-45.7%).",
              metric: "Q3 Ratio 0.72x · 9M Buybacks ~HK$30.8B",
            },
            {
              title: "Stage 3: +72% Share-Retirement Torque & Southbound Stepping In",
              badge: "Deep Value Pit",
              tone: "fast",
              bottleneck:
                "1260H (retained in June 2026 review) remains a DoD procurement/disclosure list—NOT an OFAC investment ban—leaving Riot and Supercell operations untouched, though Western flows stay cautious.",
              catalyst:
                "At HK$347.20, the exact same HK$40B buyback retires +72% more shares than at HK$600; Pony Ma's stake rose organically to 8.82% (one-share-one-vote); Southbound Connect repeatedly net-bought >HK$1B/day in early Dec (19.5% market share).",
              result:
                "Once Q4 prepayments unwind and FY26 results restore a HK$60B+ 2027 buyback guide (>1.5x absorption), positioning flips straight into a short-covering catalyst.",
              metric: "+72% Retire Torque · Pony Ma 8.82% · SB >HK$1B/d",
            },
          ],
        },
        appendix: {
          title: "Buyback Absorption Ledger (2024–2026E) & 3-Tier Geopolitical Stress Test",
          intro: "Overseas exposure is ~11%–12% of revenue and ~13% of core net profit—even a -50% tail shock trims 27E core profit by just 9.1%:",
          items: [
            {
              label: "Buyback Arc (24 / 25 / 26 Q1–Q3)",
              value: "HK$112B / 80.0B / 7.6 → 16.2 → 7.0B",
              note: "Absorption ratio: 2.1x (24) → 1.8x (25) → 0.80x (Q1) → 1.67x (Q2) → 0.72x (Q3); ~65.57M shares cancelled in 9M26",
            },
            {
              label: "Mild Geo Shock (-15% Overseas)",
              value: "-¥6.0B 27E Core NI (-2.4%)",
              note: "Persistent 1260H drag + chip markup (1.2x deleverage) = -HK$11/sh Base SOTP (already priced in)",
            },
            {
              label: "Moderate Geo Shock (-30% Overseas)",
              value: "-¥13.0B 27E Core NI (-5.1%)",
              note: "Targeted US/EU mobile publishing/payment friction (1.3x deleverage) = -HK$23/sh (-4.4%)",
            },
            {
              label: "Extreme Tail (-50% Overseas)",
              value: "-¥23.2B 27E Core NI (-9.1%)",
              note: "Forced discount divestiture of Riot/Epic (1.4x deleverage) = -HK$42/sh (-8.0%); very low probability",
            },
          ],
        },
      },
    },

    // 7. WeChat 1.449B Super-Ecosystem Matrix (diagram: architecture)
    {
      id: "ecosystem-diagram",
      released: true,
      layout: "diagram",
      source: "腾讯控股 2026 Q3 业绩公告与资产负债表（微信 14.49 亿 MAU、流动递延 ¥1,294 亿、外部投资 ¥9,026 亿）",
      zh: {
        title: "微信 14.49 亿超级生态矩阵：四大垄断引擎 + ¥9,026 亿股权垫",
        stance: "全球唯一同时锁死熟人社交、线下支付、职场沟通与小程序的国民操作系统——在 AI Agent 时代把分发成本压至趋近于零",
        summary:
          "当独立聊天 AI（元宝/豆包/ChatGPT）为高昂获客成本与留存焦虑时，腾讯把“微信小微 + WorkBuddy 办公 Agent + 视频号低 Ad Load + 游戏递延蓄水池”原生嵌套进 14.49 亿 MAU 微信母体，底部还垫着 ¥9,026 亿严格去重的外部投资金库。",
        diagram: {
          mode: "architecture",
          caption: "腾讯“微信母体 + 递延游戏库 + 低载视频号 + WorkBuddy 企业 AI + 股权金库”四层生态矩阵",
          groups: [
            {
              title: "超级母体与游戏蓄水池（S+ / S 级）",
              subtitle: "微信 14.49 亿 MAU (+2%) · 流动递延 ¥1,294 亿 (+17.3%)",
              tone: "core",
              nodes: [
                {
                  title: "微信 / WeChat 操作系统",
                  badge: "S+ 护城河",
                  metric: "14.49 亿 MAU",
                  note: "熟人社交图谱、高频支付与职场沟通无法被纯聊天 AI 替代，赋予新业务趋近于零的边际分发成本。",
                },
                {
                  title: "全球第一长青游戏矩阵",
                  badge: "64.1% 毛利",
                  metric: "Q3 ¥665 亿",
                  note: "本土 +11%（《三角洲行动》《无畏契约手游》《王者》）；流动递延 +17.3%（总递延 ¥1,313.9 亿）领先收入确认逾 12pct，锁死未来业绩缓冲。",
                },
              ],
            },
            {
              title: "低 Ad Load 视频号与交易闭环（A+ 级）",
              subtitle: "3Q26 营销服务 ¥430.5 亿 (+19% YoY) · 利润弹性第一引擎",
              tone: "growth",
              nodes: [
                {
                  title: "视频号 + 搜一搜广告",
                  badge: "3x 提频天花板",
                  metric: "3.5%–4.5% Ad Load",
                  note: "视频号总时长 +20%、广告曝光 +50%+；加载率不足抖音（14%–16%）与 Meta（15%+）三分之一，随时可温和释放对冲 AI 折旧。",
                },
                {
                  title: "微信小店 + 小微 AI 导购",
                  badge: "公私域闭环",
                  metric: "52.5% → 58% GM",
                  note: "AIM+ 混元定向引擎同步拉升 CTR 与 eCPM，打通支付与复购闭环；待 AI 算力爬坡后毛利率有望自 52.45% 修复至 55%–58%。",
                },
              ],
            },
            {
              title: "金融科技 + 腾讯云 + WorkBuddy（A 级）",
              subtitle: "3Q26 FBS ¥636.6 亿 (+9%) · 49.57% 毛利率",
              tone: "growth",
              nodes: [
                {
                  title: "WorkBuddy 企业 AI Agent",
                  badge: "订阅+Token",
                  metric: "$5 亿 ARR",
                  note: "DAU 破 1,000 万、日均 Token 超 100 万亿、签下中国百强企业 60%，增速超当年腾讯会议 2 倍，成功避开纯包月算力倒挂陷阱。",
                },
                {
                  title: "腾讯云与商业支付底座",
                  badge: "云 +35% YoY",
                  metric: "规模盈利",
                  note: "腾讯云 2025 年已实现全年规模盈利，MaaS/GPU 租赁与出海驱动 Q3 提速至 +35%；商业支付/消费贷/理财稳健沉淀。",
                },
              ],
            },
            {
              title: "严格去重外部股权安全垫（¥9,026 亿原值）",
              subtitle: "占全稀释市值 33.3% · 综合折价 38.8% 后仍值 ¥5,524 亿",
              tone: "capital",
              nodes: [
                {
                  title: "上市投资组合（公允价值）",
                  badge: "-30% 折价",
                  metric: "¥5,054 亿 → ¥3,538 亿",
                  note: "涵盖拼多多、Sea Ltd、快手、Spotify、UMG、富途、哔哩哔哩、贝壳等，扣减处置税负与大宗流动性折价。",
                },
                {
                  title: "非上市投资组合（账面价值）",
                  badge: "-50% 折价",
                  metric: "¥3,972 亿 → ¥1,986 亿",
                  note: "涵盖 Epic Games（虚幻引擎 + Fortnite）与全球游戏/AI 独角兽少数股权，预留充足估值回撤缓冲。",
                },
              ],
            },
          ],
          relations: [
            { from: "微信 14.49 亿 MAU", to: "WorkBuddy $5 亿 ARR", label: "零边际获客原生嵌套办公流", tone: "good" },
            { from: "递延 ¥1,294 亿 + 视频号", to: "40.2% 核心 OPM", label: "高可见度造血反哺 AI 基建", tone: "good" },
            { from: "¥9,026 亿外部股权", to: "HK$69/股资产垫", label: "占现价 19.8% 封死尾部风险", tone: "good" },
          ],
          callout: {
            title: "SOTP 严禁重复计价红线：并表子公司绝不混入外部投资",
            body: "Riot Games（100%）、Supercell（控股）、腾讯音乐（TME）与阅文集团均已全额并表计入主业利润，绝不重复计入 ¥9,026 亿外部投资组合；同时主业估值已 100% 剥离非并表联营利润（3Q26 ¥88 亿）。",
            tone: "warn",
          },
        },
      },
      en: {
        title: "WeChat 1.449B Ecosystem Matrix: Four Engines + ¥902.6B Equity Cushion",
        stance: "The world's only OS fusing personal social, offline payments, workplace chat & mini-programs—driving AI Agent distribution CAC near zero",
        summary:
          "While standalone AI chatbots burn cash on acquisition and churn, Tencent embeds Xiaowei, WorkBuddy enterprise Agents, low-ad-load Video Accounts, and a ¥129.4B game deferral reservoir natively inside 1.449B WeChat MAUs—backed by ¥902.6B in deduplicated external stakes.",
        diagram: {
          mode: "architecture",
          caption: "Tencent Four-Layer Super-Ecosystem: WeChat Core + Deferred Games + Low-Load Ads + WorkBuddy AI + Equity Vault",
          groups: [
            {
              title: "WeChat OS & Game Deferral Reservoir (S+ / S)",
              subtitle: "1.449B MAU (+2%) · Current Deferred Rev ¥129.4B (+17.3%)",
              tone: "core",
              nodes: [
                {
                  title: "Weixin / WeChat Social OS",
                  badge: "S+ Moat",
                  metric: "1.449B MAU",
                  note: "Social graph, daily payments, and workplace messaging cannot be replaced by standalone chat AI—giving Tencent near-zero CAC.",
                },
                {
                  title: "Global #1 Evergreen Games",
                  badge: "64.1% GM",
                  metric: "Q3 ¥66.5B",
                  note: "Domestic +11% (Delta Force, Valorant Mobile, HoK); current deferred rev +17.3% (total ¥131.39B) outpaces recognized sales by >12pct.",
                },
              ],
            },
            {
              title: "Low-Ad-Load Video Accounts & Commerce (A+)",
              subtitle: "Q3 Marketing Services ¥43.05B (+19% YoY) · #1 Profit Lever",
              tone: "growth",
              nodes: [
                {
                  title: "Video Accounts & WeChat Search",
                  badge: "3x Load Headroom",
                  metric: "3.5%–4.5% Load",
                  note: "Time spent +20%, ad impressions +50%+; ad load sits below 1/3rd of Douyin (14%–16%) and Meta (15%+), acting as an on-demand margin valve.",
                },
                {
                  title: "WeChat Shops + Xiaowei AI",
                  badge: "Closed Loop",
                  metric: "52.5% → 58% GM",
                  note: "AIM+ & Hunyuan lift CTR/eCPM inside payment-closed commerce; GM should rebound from 52.45% toward 55%–58% as AI utilization scales.",
                },
              ],
            },
            {
              title: "FinTech + Cloud + WorkBuddy Agent (A)",
              subtitle: "Q3 FBS ¥63.66B (+9%) · 49.57% Gross Margin",
              tone: "growth",
              nodes: [
                {
                  title: "WorkBuddy Enterprise Agent",
                  badge: "Sub + Token",
                  metric: "$500M ARR",
                  note: "10M+ DAU, 100T+ daily tokens, 60% of China's top-100 firms—scaling 2x faster than Tencent Meeting via hybrid usage pricing.",
                },
                {
                  title: "Tencent Cloud & Payments",
                  badge: "Cloud +35% YoY",
                  metric: "Profitable Scale",
                  note: "Cloud turned full-year profitable in FY25 and accelerated to +35% on MaaS/GPU rental; commercial payments & wealth stay steady.",
                },
              ],
            },
            {
              title: "Deduplicated External Investment Vault (¥902.6B)",
              subtitle: "33.3% of Full Cap · ¥552.4B Net After 38.8% Blended Haircut",
              tone: "capital",
              nodes: [
                {
                  title: "Listed Stakes (Fair Value)",
                  badge: "-30% Haircut",
                  metric: "¥505.4B → ¥353.8B",
                  note: "PDD, Sea Ltd, Kuaishou, Spotify, UMG, Futu, Bilibili & KE—discounted for potential tax, block liquidity & holding drag.",
                },
                {
                  title: "Unlisted Stakes (Carrying Value)",
                  badge: "-50% Haircut",
                  metric: "¥397.2B → ¥198.6B",
                  note: "Epic Games (Unreal Engine + Fortnite) plus global game/AI unicorns—heavily buffered for private-market illiquidity.",
                },
              ],
            },
          ],
          relations: [
            { from: "1.449B WeChat MAU", to: "WorkBuddy $500M ARR", label: "Near-zero CAC native workflow hook", tone: "good" },
            { from: "¥129.4B Deferrals + Ads", to: "40.2% Core OPM", label: "High-visibility cash funds AI CapEx", tone: "good" },
            { from: "¥902.6B Equity Vault", to: "HK$69/sh Cushion", label: "19.8% of spot caps tail downside", tone: "good" },
          ],
          callout: {
            title: "Strict Zero Double-Counting Red Line",
            body: "Consolidated subsidiaries—Riot Games (100%), Supercell, TME, and China Literature—sit inside core operating earnings and are NEVER added into the ¥902.6B investment book; conversely, 100% of associate income (¥8.8B in Q3) is stripped from core valuation.",
            tone: "warn",
          },
        },
      },
    },

    // 8. Strictly Deduplicated SOTP Flow (mermaid)
    {
      id: "sotp-mermaid",
      released: true,
      layout: "mermaid",
      source: "腾讯控股 2026 Q3 资产负债表、全稀释股本 91.57 亿股、CNY/HKD 1.1728 基准汇率与去重 SOTP 模型",
      zh: {
        title: "严格去重 SOTP 估值拆解流：四块拼图精准推演 HK$526.2",
        stance: "100% 剔除联营利润 + 外部投资综合打 6.1 折 + 扣净债务且不加回预付款 + 按 91.57 亿全稀释股本平摊，仍值 HK$526.2（+51.6%）",
        summary:
          "很多卖方 SOTP 把合并利润（含联营）与原值投资相加导致严重重复计价。下方极简拆解流执行四重买方纪律：核心主业 35,700 亿（2,550 亿 × 14.0x）+ 上市折价 3,538 亿 + 非上市折价 1,986 亿 − 净债务 137 亿 = 41,087 亿人民币，折合每股 526.2 港元。",
        mermaid: {
          title: "腾讯控股 Base 情景严格去重 SOTP 估值拆解流",
          caption: "四重保守纪律：100% 剥离联营利润、上市 -30% / 非上市 -50% 折价、净债不加回 ¥860 亿预付款、按 91.57 亿全稀释股本平摊",
          code: `flowchart LR
  Core["核心主业 35,700亿\n2,550亿 x 14x"] --> Total["去重总权益\n41,087亿 RMB"]
  Listed["上市股权 3,538亿\n打七折 (-30%)"] --> Total
  Unlisted["非上市 1,986亿\n打五折 (-50%)"] --> Total
  Debt["扣净债务 -137亿\n不加回预付款"] --> Total
  Total --> Target["目标价 526.2港元\n+51.6% (91.57亿股)"]

  class Core core
  class Listed,Unlisted capital
  class Debt risk
  class Total,Target growth`,
          callout: {
            title: "为什么说 HK$347.20 几乎封死了基本面下行空间？",
            body: "敏感性矩阵显示：即便 2027E 剔联营核心净利保守停滞在 ¥2,400 亿（较 2026E 仅微增 +2%），哪怕市场只给寒酸的 9.0x P/E，加上折价投资安全垫（HK$69/股）后每股价值仍达 HK$345.6，与现价 HK$347.20 几乎持平！",
            tone: "tip",
          },
        },
        appendix: {
          title: "展开核对：2027E 核心净利 × 核心 P/E 二维敏感性锚点（单位：HK$/股）",
          intro: "保持 Base 折价投资 ¥5,524 亿、净债务 -¥137 亿、汇率 1.1728 及 91.57 亿全稀释股本不变：",
          items: [
            {
              label: "¥2,250 亿（悲观折旧墙）",
              value: "9x: 328.4 ｜ 11x: 386.0 ｜ 14x: 472.4",
              note: "16x: HK$530.1 ｜ 18x: HK$587.7（即便盈利倒退至 2,250 亿，9x 极度恐慌仅距现价 -5.5%）",
            },
            {
              label: "¥2,400 亿（偏保守微增）",
              value: "9x: 345.6 ｜ 11x: 407.1 ｜ 14x: 499.3",
              note: "16x: HK$560.8 ｜ 18x: HK$622.3（9.0x 即几乎打平现价 HK$347.20）",
            },
            {
              label: "¥2,550 亿（基准预测中枢）",
              value: "9x: 362.9 ｜ 11x: 428.3 ｜ 14x: 526.2",
              note: "16x: HK$591.5 ｜ 18x: HK$656.9（现价 HK$347.20 隐含核心主业仅 8.5x P/E）",
            },
            {
              label: "¥2,700 / ¥2,850 亿（AI 强杠杆）",
              value: "14x: 553.1 / 580.0 ｜ 18x: 691.4 / 726.0",
              note: "若 WorkBuddy 与视频号 Ad Load 超预期释放，AI 重估将打开 700 港元以上空间",
            },
          ],
        },
      },
      en: {
        title: "Deduplicated SOTP Flow: Four Clean Blocks Building to HK$526.2",
        stance: "100% ex-associates + 38.8% investment haircut + unadjusted net debt ÷ 9.157B fully diluted shares still reaches HK$526.2 (+51.6%)",
        summary:
          "Many sell-side SOTPs double-count by pairing consolidated net income (including associates) with undiscounted equity stakes. This 6-node Base flow enforces strict buy-side discipline: RMB 3,570B core + RMB 353.8B listed + RMB 198.6B unlisted − RMB 13.7B net debt = RMB 4,108.7B (HKD 526.2/sh).",
        mermaid: {
          title: "Tencent Base Case Strictly Deduplicated SOTP Flow",
          caption: "Four strict rules: 100% ex-associates, -30% listed / -50% unlisted haircuts, no prepayment add-back to net debt, 9.157B diluted shares",
          code: `flowchart LR
  Core["Core Ops 3,570B\n255B x 14x"] --> Total["Net Equity\nRMB 4,108.7B"]
  Listed["Listed 353.8B\n-30% Haircut"] --> Total
  Unlisted["Unlisted 198.6B\n-50% Haircut"] --> Total
  Debt["Net Debt -13.7B\nNo Prepay Add"] --> Total
  Total --> Target["Target HKD 526.2\n+51.6% (9.16B sh)"]

  class Core core
  class Listed,Unlisted capital
  class Debt risk
  class Total,Target growth`,
          callout: {
            title: "Why HK$347.20 Effectively Floors Fundamental Downside",
            body: "Even if 2027E ex-associate core profit stalls at RMB 240B (+2% over 26E) and trades at a washed-out 9.0x P/E, adding the HK$69/sh discounted investment cushion yields HK$345.6—virtually matching today's HK$347.20 close.",
            tone: "tip",
          },
        },
        appendix: {
          title: "2027E Core Profit × Core P/E Sensitivity Matrix (HK$/Share)",
          intro: "Holding Base net investments (¥552.4B), net debt (-¥13.7B), FX 1.1728, and 9.157B diluted shares constant:",
          items: [
            {
              label: "¥225B (Bear D&A Wall)",
              value: "9x: 328.4 | 11x: 386.0 | 14x: 472.4",
              note: "16x: HK$530.1 | 18x: HK$587.7 (even with profit contraction, 9x sits just -5.5% below spot)",
            },
            {
              label: "¥240B (Conservative)",
              value: "9x: 345.6 | 11x: 407.1 | 14x: 499.3",
              note: "16x: HK$560.8 | 18x: HK$622.3 (9.0x essentially equals today's HK$347.20 spot)",
            },
            {
              label: "¥255B (Base Forecast)",
              value: "9x: 362.9 | 11x: 428.3 | 14x: 526.2",
              note: "16x: HK$591.5 | 18x: HK$656.9 (spot HK$347.20 implies just 8.5x core P/E)",
            },
            {
              label: "¥270B / ¥285B (AI Leverage)",
              value: "14x: 553.1 / 580.0 | 18x: 691.4 / 726.0",
              note: "WorkBuddy & Video Accounts ad-load upside unlocks HK$700+ AI re-rating territory",
            },
          ],
        },
      },
    },

    // 9. Three-Scenario Ruler, 6 Quarterly KPIs & Kill Switches (scenarios)
    {
      id: "valuation",
      released: true,
      layout: "scenarios",
      source: "腾讯控股三情景严格去重 SOTP 模型（Bear HK$322.1 / Base HK$526.2 / Bull HK$710.7，锚定 2026-12-11 收盘 HK$347.20）",
      zh: {
        title: "三情景目标价标尺、6 大季度 KPI 仪表盘与止损红线",
        stance: "Bear HK$322（-7.2%）封死底部、Base HK$526（+51.6%）兑现 7:1 赔率、Bull HK$711（+104.7%）重估 AI 生态，严守五大 Kill Switch",
        summary:
          "将 2027 年 AI 服务器转固折旧墙（+¥300 亿至 ¥400 亿）显性计入预测后，我们在 91.57 亿全稀释股本下划出三情景标尺：当前 HK$347.20 已深度落入左侧高赔率击球区；未来 6–12 个月聚焦 2027 年 3 月年报验证预付款回落与回购恢复。",
        formula: {
          title: "严格去重全稀释 SOTP 核心估值公式（91.57 亿股本 · 汇率 1.1728）",
          expression:
            "Target (HK$) = [ Core NP(27E 剔联营) × P/E + V(上市) × (1 − d1) + V(非上市) × (1 − d2) − Net Debt ] × 1.1728 ÷ 91.57 亿股",
          variables: [
            {
              symbol: "¥2,550 亿",
              meaning: "Base 2027E 剔联营核心 Non-IFRS 净利（26E ¥2,350 亿；已计入 AI 折旧增量；全扣 SBC 为 ¥2,280 亿）",
            },
            {
              symbol: "¥5,524 亿",
              meaning: "外部投资三层折价净值 = 上市 ¥5,054 亿 × 70%（¥3,538 亿）+ 非上市 ¥3,972 亿 × 50%（¥1,986 亿），综合折价 38.8%",
            },
            {
              symbol: "-¥137 亿",
              meaning: "3Q26 账面净债务（未加回 ¥860 亿算力预付款）；扣除后非主业净安全垫仍达 HK$69.0/股（占现价 19.8%）",
            },
          ],
          note: "Base 目标价 HK$526.2 较卖方一致目标价均值（~HK$570–610）更审慎，对应全扣 SBC 后核心 P/E 仅 15.7x，仍较 Meta（23.5x）折价 33%。",
        },
        scenarios: {
          caption: "12–18 个月全稀释目标价标尺（锚定 2026-12-11 收盘价 HK$347.20，已 100% 剔除联营利润并折价投资组合）",
          cards: [
            {
              tag: "乐观情景 Bull",
              title: "WorkBuddy 冲 $10 亿 ARR + 视频号提频 + 回购恢复，迎来 AI 重估",
              headline: "HK$710.7 / 股",
              tone: "bull",
              range: {
                min: 650,
                max: 740,
                scaleMax: 760,
                baseline: 347.2,
                baselineLabel: "现价 HK$347.20",
                unit: "HK$",
              },
              metrics: [
                { label: "27E 剔联营核心净利", value: "¥2,800 亿" },
                { label: "核心主业目标 P/E", value: "17.5x" },
                { label: "投资组合折价净值", value: "¥6,625 亿 (-20%/-35%)" },
                { label: "较现价上行空间", value: "+104.7%" },
              ],
              premise:
                "4Q26 预付款如期回落释放 FCF，WorkBuddy 迈向 $10 亿 ARR 且腾讯云保持 30%+ 高增，视频号 Ad Load 温和释放推动营销毛利率重返 56%+，总股权价值达 ¥55,488 亿（HK$65,076 亿）。",
              verdict: "从“CapEx 恐慌折价”全面切换为“中国 AI Agent 霸主重估”，重回并突破历史高点区间。",
            },
            {
              tag: "基准情景 Base",
              title: "算力预付款回落 + 核心主业稳健复利 + 估值温和修复至 14x",
              headline: "HK$526.2 / 股",
              tone: "base",
              range: {
                min: 480,
                max: 570,
                scaleMax: 760,
                baseline: 347.2,
                baselineLabel: "现价 HK$347.20",
                unit: "HK$",
              },
              metrics: [
                { label: "27E 剔联营核心净利", value: "¥2,550 亿" },
                { label: "核心主业目标 P/E", value: "14.0x (扣SBC 15.7x)" },
                { label: "投资组合折价净值", value: "¥5,524 亿 (-30%/-50%)" },
                { label: "较现价上行空间", value: "+51.6% (7:1 赔率)" },
              ],
              premise:
                "显性吸收 2027 新增 AI 折旧后核心净利稳步增至 ¥2,550 亿，2027 全年回购回升并覆盖 Prosus 减持，去重总股权价值达 ¥41,087 亿（HK$48,187 亿）。",
              verdict: "罕见的 B+ 类超级现金牛左侧击球区：极低回撤垫底，兼具 50%+ 估值修复与稳健复利弹性。",
            },
            {
              tag: "悲观情景 Bear",
              title: "AI 折旧墙压制利润 + 净债升至 ¥400 亿 + 港股情绪持续冰封",
              headline: "HK$322.1 / 股",
              tone: "bear",
              range: {
                min: 290,
                max: 355,
                scaleMax: 760,
                baseline: 347.2,
                baselineLabel: "现价 HK$347.20",
                unit: "HK$",
              },
              metrics: [
                { label: "27E 剔联营核心净利", value: "¥2,250 亿" },
                { label: "核心主业目标 P/E", value: "9.5x" },
                { label: "投资组合折价净值", value: "¥4,170 亿 (-45%/-65%)" },
                { label: "较现价下行空间", value: "-7.2% (净债 -¥400 亿)" },
              ],
              premise:
                "宏观消费疲软叠加 AI 变现慢于折旧爬坡，27E 核心净利回落至 ¥2,250 亿、外部投资遭苛刻折价且净债务扩至 ¥400 亿，去重总股权价值 ¥25,145 亿（HK$29,490 亿）。",
              verdict: "即便在多重极端悲观共振下，下行空间仍被锁死在个位数（-7.2%），安全边际极其丰厚。",
            },
          ],
          gauges: {
            title: "买方每季必盯 6 项核心 KPI 仪表盘",
            items: [
              {
                index: "01",
                label: "剔预付款真实 FCF & CapEx",
                signal: "验证 4Q26 算力预付款如期回落、单季现金 CapEx（¥651 亿）见顶企稳并重回正 FCF",
              },
              {
                index: "02",
                label: "剔新 AI 核心营利与 OPM",
                signal: "死守 38%–40% 核心营业利润率底线（3Q26 为 40.2%），验证主业造血未被通缩侵蚀",
              },
              {
                index: "03",
                label: "流动递延收入同比增速",
                signal: "盯紧 ¥1,294 亿（+17.3%）蓄水池，底线 >+8%，确保游戏业绩靠真实新流水而非吃老本",
              },
              {
                index: "04",
                label: "WorkBuddy ARR 与腾讯云",
                signal: "追踪 WorkBuddy 冲刺 $10 亿 ARR 与企业微信收费转化，腾讯云增速守住 >+20% 底线",
              },
              {
                index: "05",
                label: "营销服务增速与毛利率",
                signal: "观察视频号 Ad Load 温和释放能否压过 AI 折旧，推动毛利率自 52.45% 修复至 54%–56%",
              },
              {
                index: "06",
                label: "单季回购 vs Prosus 减持比",
                signal: "跟踪回购何时重站 1.0x Prosus 减持，并严控类似 12/9 $487M 育碧投资的非核心海外股权开支",
              },
            ],
          },
        },
        appendix: {
          title: "展开核对：五大无条件止损红线（Kill Switch）、伟大公司 6 基因（25.5/30）、催化剂与 10x 雷达",
          intro: "一旦触及任一 Kill Switch 即无条件降仓或认错，杜绝价值陷阱惯性：",
          items: [
            {
              label: "Kill Switch 1：AI FCF 失血",
              value: "连 2 季剔预付款 FCF 转负 / 净债 >¥1,500 亿",
              note: "4Q26 & 1Q27 剔除预付款后 FCF 连续为负，或资产负债表恶化至净债务突破 ¥1,500 亿",
            },
            {
              label: "Kill Switch 2：核心主业失速",
              value: "剔 AI 核心营利连 2 季负增 / 递延转负",
              note: "剔除新 AI 投入的核心 Non-IFRS 营业利润连续两季同比下滑，或流动递延收入同比转负",
            },
            {
              label: "Kill Switch 3：广告毛利坍塌",
              value: "增速 <+10% 且毛利率连 2 季 <48%",
              note: "视频号预算遭抖音/小红书抢食，AI 推理成本无法靠提效与 Ad Load 覆盖",
            },
            {
              label: "Kill Switch 4 & 5：回报与制裁",
              value: "27 回购 <HK$250 亿减息 / 纳入 NS-CMIC",
              note: "FY26 年报大幅削减回购与股息丧失资本纪律，或美国财政部正式将腾讯升级纳入 NS-CMIC 禁投清单",
            },
            {
              label: "伟大公司 6 大基因体检",
              value: "25.5 / 30（B+ 类复利压舱石）",
              note: "成本悬崖 3.5｜生态锁死 5.0｜多幕 S 曲线 4.5｜创始执行力 4.0｜经营杠杆临界点 4.5｜5–10 年赔率 4.0",
            },
            {
              label: "6–12 个月核心催化剂日历",
              value: "2027.03 年报 → Q1–Q2 → 2027 年中",
              note: "3 月 FY26 年报验预付款回落与 2027 回购指引 → Q1–Q2 WorkBuddy 冲 $10 亿 ARR → 年中视频号毛利率修复 55%+",
            },
            {
              label: "产业链 10x 候选雷达",
              value: "AI 算力互联 · Epic 生态 · 垂直 Agent",
              note: "① 高速光模块/液冷（中际旭创/新易盛/工业富联）；② 游戏引擎生态（Epic Games 潜在 IPO/心动/B 站）；③ 接入 WorkBuddy/小店的企业软件（金山办公/金蝶/微盟）",
            },
          ],
        },
      },
      en: {
        title: "Three-Scenario Valuation Ruler, 6 Quarterly KPIs & Kill Switches",
        stance: "Bear HK$322 (-7.2%) floors downside, Base HK$526 (+51.6%) delivers a 7:1 payoff, Bull HK$711 (+104.7%) re-rates AI—policed by 5 Kill Switches",
        summary:
          "With the 2027 AI server depreciation wall (+¥30B–¥40B/yr) explicitly modeled across 9.157B fully diluted shares, spot HK$347.20 sits squarely in an asymmetric deep-value zone. Key 6–12M catalysts begin with March 2027 FY26 results confirming prepayment unwind and buyback recovery.",
        formula: {
          title: "Strictly Deduplicated Fully Diluted SOTP Formula (9.157B Shares · FX 1.1728)",
          expression:
            "Target (HK$) = [ Core NP(27E ex-Assoc) × P/E + V(Listed) × (1 − d1) + V(Unlisted) × (1 − d2) − Net Debt ] × 1.1728 ÷ 9.157B sh",
          variables: [
            {
              symbol: "¥255.0B",
              meaning: "Base 2027E ex-associate core Non-IFRS NI (26E ¥235B; AI D&A baked in; post-SBC true owner NI ¥228B)",
            },
            {
              symbol: "¥552.4B",
              meaning: "Net discounted stakes = ¥505.4B listed × 70% (¥353.8B) + ¥397.2B unlisted × 50% (¥198.6B), blended -38.8% haircut",
            },
            {
              symbol: "-¥13.7B",
              meaning: "Q3 2026 net debt (no add-back for ¥86B prepayments); non-core net cushion still equals HK$69.0/sh (19.8% of spot)",
            },
          ],
          note: "Base HK$526.2 is more conservative than sell-side consensus (~HK$570–610), implying just 15.7x post-SBC core P/E—still a 33% discount to Meta (23.5x).",
        },
        scenarios: {
          caption: "12–18M Fully Diluted Target Price Ruler (Anchored to Dec 11 Close HK$347.20; 100% Ex-Associates & Haircut Investments)",
          cards: [
            {
              tag: "Bull Case",
              title: "WorkBuddy Toward $1B ARR + Ad-Load Release + Buyback Rebound",
              headline: "HK$710.7 / sh",
              tone: "bull",
              range: {
                min: 650,
                max: 740,
                scaleMax: 760,
                baseline: 347.2,
                baselineLabel: "Spot HK$347.20",
                unit: "HK$",
              },
              metrics: [
                { label: "27E Core NI (ex-Assoc)", value: "¥280.0B" },
                { label: "Target Core P/E", value: "17.5x" },
                { label: "Net Discounted Stakes", value: "¥662.5B (-20%/-35%)" },
                { label: "Upside vs. Spot", value: "+104.7%" },
              ],
              premise:
                "Q4 prepayments unwind cleanly, WorkBuddy nears $1B ARR with Cloud >30%, Video Accounts ad-load ticks up to restore 56%+ ad GM—lifting total equity to ¥5,548.8B (HK$6,507.6B).",
              verdict: "Transitions from CapEx-panic discount to China's premier AI Agent re-rating, surpassing prior highs.",
            },
            {
              tag: "Base Case",
              title: "Prepayments Unwind + Steady Core Compounding + 14x Re-Rating",
              headline: "HK$526.2 / sh",
              tone: "base",
              range: {
                min: 480,
                max: 570,
                scaleMax: 760,
                baseline: 347.2,
                baselineLabel: "Spot HK$347.20",
                unit: "HK$",
              },
              metrics: [
                { label: "27E Core NI (ex-Assoc)", value: "¥255.0B" },
                { label: "Target Core P/E", value: "14.0x (15.7x ex-SBC)" },
                { label: "Net Discounted Stakes", value: "¥552.4B (-30%/-50%)" },
                { label: "Upside vs. Spot", value: "+51.6% (7:1 Odds)" },
              ],
              premise:
                "Core profit grows steadily to ¥255.0B even after absorbing higher AI D&A, while 2027 buybacks recover above Prosus supply—yielding ¥4,108.7B (HK$4,818.7B) deduplicated equity.",
              verdict: "Rare Class B+ contrarian sweet spot: single-digit downside floor paired with +51% re-rating torque.",
            },
            {
              tag: "Bear Case",
              title: "AI D&A Drag + Net Debt to ¥40B + Persistent HK Multiple Freeze",
              headline: "HK$322.1 / sh",
              tone: "bear",
              range: {
                min: 290,
                max: 355,
                scaleMax: 760,
                baseline: 347.2,
                baselineLabel: "Spot HK$347.20",
                unit: "HK$",
              },
              metrics: [
                { label: "27E Core NI (ex-Assoc)", value: "¥225.0B" },
                { label: "Target Core P/E", value: "9.5x" },
                { label: "Net Discounted Stakes", value: "¥417.0B (-45%/-65%)" },
                { label: "Downside vs. Spot", value: "-7.2% (Net Debt -¥40B)" },
              ],
              premise:
                "Soft macro plus slower AI ROI drags 27E core profit down to ¥225.0B with steep investment haircuts and ¥40B net debt—still supporting ¥2,514.5B (HK$2,949.0B) equity value.",
              verdict: "Even under stacked bearish assumptions, downside stops at -7.2%—providing an exceptional margin of safety.",
            },
          ],
          gauges: {
            title: "6 Must-Track Quarterly Buy-Side KPIs",
            items: [
              {
                index: "01",
                label: "Ex-Prepay True FCF & CapEx",
                signal: "Verify Q4 compute prepayments unwind, cash CapEx (¥65.1B) plateaus, and reported FCF turns positive",
              },
              {
                index: "02",
                label: "Ex-AI Core EBIT & OPM",
                signal: "Hold the 38%–40% core OPM floor (Q3: 40.2%) to prove macro deflation isn't eroding the core franchise",
              },
              {
                index: "03",
                label: "Current Deferred Rev YoY",
                signal: "Track the ¥129.4B (+17.3%) reservoir above a >+8% floor to ensure fresh game billings sustain growth",
              },
              {
                index: "04",
                label: "WorkBuddy ARR & Cloud YoY",
                signal: "Monitor WorkBuddy's sprint toward $1B ARR and WeCom paid conversion; keep Cloud growth >+20%",
              },
              {
                index: "05",
                label: "Marketing Growth & Margin",
                signal: "Track Video Accounts ad-load release vs. AI D&A to lift segment GM from 52.45% back to 54%–56%",
              },
              {
                index: "06",
                label: "Buyback vs. Prosus Ratio",
                signal: "Watch buyback reclaim >1.0x Prosus supply while policing non-core overseas equity spend like Dec 9's $487M Ubisoft outlay",
              },
            ],
          },
        },
        appendix: {
          title: "Five Unconditional Kill Switches, 6-Gene Score (25.5/30), Catalysts & 10x Radar",
          intro: "Breaching any Kill Switch triggers immediate de-risking—no thesis drift allowed:",
          items: [
            {
              label: "Kill Switch 1: Structural Cash Bleed",
              value: "2Q Negative Ex-Prepay FCF / Debt >¥150B",
              note: "True FCF (ex-prepayments) negative in both 4Q26 & 1Q27, or net debt breaching ¥150B",
            },
            {
              label: "Kill Switch 2: Core Stall",
              value: "2Q Negative Ex-AI EBIT / Deferrals <0%",
              note: "Ex-AI core Non-IFRS EBIT contracting YoY for 2 straight quarters, or current deferred revenue turning negative",
            },
            {
              label: "Kill Switch 3: Ad Margin Collapse",
              value: "Ad Growth <+10% & GM <48% for 2Q",
              note: "Douyin/Xiaohongshu taking core ad budgets while AI inference costs outrun monetization",
            },
            {
              label: "Kill Switch 4 & 5: Capital & Sanctions",
              value: "27 Buyback <HK$25B + Div Cut / NS-CMIC",
              note: "Abandoning shareholder return discipline at FY26 results, or formal US Treasury escalation to NS-CMIC investment ban",
            },
            {
              label: "Great-Company 6-Gene Audit",
              value: "25.5 / 30 (Class B+ Ballast)",
              note: "Cost Cliff 3.5 | Ecosystem Lock-In 5.0 | Multi-Act TAM 4.5 | Founder Execution 4.0 | Leverage Inflection 4.5 | 5–10Y Odds 4.0",
            },
            {
              label: "6–12M Catalyst Calendar",
              value: "Mar 2027 FY26 → Q1–Q2 → Mid-2027",
              note: "Mar FY26 confirms prepayment drop & 2027 buybacks → Q1–Q2 WorkBuddy $1B ARR push → Mid-2027 ad GM rebound >55%",
            },
            {
              label: "Adjacent 10x Radar",
              value: "AI Optics/Liquid · Epic · Vertical SaaS",
              note: "(1) China AI optics & liquid cooling (Innolight/Eoptolink/FII); (2) Epic Games IPO / gaming ecosystem (XD/Bilibili); (3) WorkBuddy/WeChat Shop SaaS partners (Kingsoft/Kingdee/Weimob)",
            },
          ],
        },
      },
    },
  ],
};
