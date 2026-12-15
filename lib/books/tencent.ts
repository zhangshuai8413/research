import type { Book } from "../types";

export const tencentBook: Book = {
  id: "tencent",
  shelf: "company",
  updated: "2026-12-13",
  frame: {
    zh: {
      title: "看懂腾讯控股（00700.HK），先抓这 3 个大白话问题",
      points: [
        "1. 股价从高点 HK$639.00 腰斩快一半（-45.7%）跌到 HK$347.20，Q3 账面自由现金流突然变成 -691 亿元：是腾讯这台印钞机彻底坏了，还是单季先付了 860 亿元“买算力定金”制造的假象？",
        "2. 前三季度砸了 1,661.5 亿元建 AI 机房，打破了过去“省钱回购”的老剧本：比起美国云巨头一年烧 1,400–2,200 亿美元，腾讯靠 2.40%–3.00% 超低息人民币债券锁资金、企业办公 AI 助手 WorkBuddy 已跑出 5 亿美元年化收入，花钱效率到底怎么样？",
        "3. 把参股公司利润全剔掉、把手里的 9,026 亿对外投资股票狠打 6.1 折（折价 38.8%），再按最保守的 91.57 亿全稀释总股本一除，为什么现在买腾讯核心主业只要 8.5 倍 2027 年市盈率（扣掉员工发股激励也才 9.5 倍），涨跌赔率高达 7 比 1？",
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
    title: "腾讯控股：单季现金流暴跌 -691 亿，是印钞机坏了还是被错杀到 8.5 倍？",
    stance: "现金流骤降八成是因为一次性付了 860 亿算力定金；把外部持股狠打折扣掉后，核心主业只卖 8.5 倍市盈率，对基准目标价 HK$526 具备罕见 7:1 赔率",
    blurb:
      "基于 2026 年 Q3 财报、FY2025 年报、离岸人民币发债公告与大股东 Prosus 披露，用大白话拆透腾讯：① 零差额算清 Q3 利润表与剔除新 AI 投入后高达 40.2% 的主业营业利润率；② 瀑布桥把 -691 亿账面现金流还原回 +169 亿真实自由现金流；③ 对比中美云巨头 AI 烧钱纪律与大股东减持筹码；④ 拆解微信 14.49 亿月活生态与去重分部估值标尺。",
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
        title: "一页结论：暴跌 45.7% 后的腾讯，主业只卖 8.5 倍市盈率、涨跌赔率 7 比 1",
        stance: "被“AI 烧钱恐慌”深度错杀的超级现金牛：现价 HK$347.20 往下空间极小（悲观底价 HK$322 仅跌 -7.2%），往上基准目标 HK$526（+51.6%）",
        summary:
          "2026 年下半年，腾讯亲手打破了过去两年“省钱建机房 + 千亿回购 + 满手现金”的老剧本，股价从 HK$639.00 腰斩到 HK$347.20（-45.7%，按全稀释总股本算市值 3.179 万亿港元 / 2.711 万亿元人民币 / 4,061 亿美元）。但翻开 Q3 账本就会发现，市场把一次性“买算力定金”误当成了赚钱能力永久恶化，砸出了罕见的大折扣坑。",
        points: [
          {
            judge: "核心真相一：-691 亿现金流休克八成是“预付算力定金”，扣掉后其实净赚 +169 亿现金",
            contrast: {
              left: "-691 亿元",
              leftLabel: "Q3 账面官方自由现金流（经营现金流仅 26 亿）",
              right: "+169 亿元",
              rightLabel: "加回 860 亿算力预付款后的真实自由现金流",
            },
            anchor:
              "为了提前锁死紧缺的高端 AI 显卡供给，腾讯 Q3 一口气向算力供应商预付了 860 亿元长期定金（在会计上直接算进日常资金流出），把原本高达 886 亿元的真实经营现金流压成了账面 26 亿元。公司首席战略官詹姆士·米歇尔已明确表示，大额锁单高峰已过，后续预付款会大幅回落甚至转为资金回流。",
            so: "把一次性交定金误读成“印钞机永久漏水”，是 Q3 财报引发市场恐慌的最大误判。",
          },
          {
            judge: "核心真相二：AI 花钱远没失控——只有美股巨头的 1/4 到 1/6，办公 AI 已跑出 5 亿美元年化收入",
            contrast: {
              left: "833 亿元（利润率 40.2%）",
              leftLabel: "剔除新 AI 投入后的 Q3 主业营业利润",
              right: "5 亿美元年化 / 云 +35%",
              rightLabel: "办公 AI 助手 WorkBuddy 年化收入与腾讯云增速",
            },
            anchor:
              "就算全年建机房买芯片花到 2,300–2,600 亿元（340–390 亿美元），也只是谷歌/亚马逊（2,000–2,200 亿美元）的六分之一，而且腾讯用 2.40%–3.00% 的超低息人民币长期债券锁定资金；与此同时，腾讯企业办公 AI 助手 WorkBuddy 日活已破 1,000 万、拿下中国百强企业 60%，扩张速度比当年腾讯会议快 2 倍。",
            so: "腾讯是在用每年近 600 亿元自有税前利润内部养 AI，主业赚钱能力一点没丢。",
          },
          {
            judge: "核心真相三：挤干水分按全稀释股本算，核心主业只卖 8.5 倍 2027 年市盈率（扣股权激励 9.5 倍）",
            contrast: {
              left: "8.5 倍 / 9.5 倍",
              leftLabel: "现价隐含主业 2027 年市盈率（含/扣员工股权激励）",
              right: "7.0 : 1 涨跌赔率",
              rightLabel: "基准 HK$526 (+51.6%) 对比 悲观 HK$322 (-7.2%)",
            },
            anchor:
              "把参股公司利润 100% 剔除、把 9,026 亿外部持股狠打 6.1 折（净值 5,524 亿）、加回 137 亿净债务并按 91.57 亿全稀释股本一除，腾讯核心主业估值比 Meta（约 23.5 倍）便宜超 60%，全稀释总市值比未上市的字节跳动（5,500–6,000 亿美元）还便宜三成多。",
            so: "哪怕 2027 年核心净利保守原地踏步在 2,400 亿元，且市场只给寒酸的 9.0 倍市盈率，每股仍值 HK$345.6，往下几乎跌不动了。",
          },
        ],
        footnotes: [
          {
            id: "1",
            text: "基准行情（2026 年 12 月 11 日收盘）：HK$347.20（近一年区间 HK$333.00–HK$639.00）；Q3 基础股本 90.11 亿股 / 全稀释股本 91.57 亿股（总市值 3.179 万亿港元 / 2.711 万亿元人民币 / 4,061 亿美元）；汇率美元/港元 7.8285、人民币/港元 1.1728、美元/人民币 6.6747。",
          },
          {
            id: "2",
            text: "资本纪律观察点：12 月 9–10 日披露向法国游戏公司育碧追加投资 4.87 亿美元（超 4.5 亿美元），在现金流低谷期须严控非核心海外花钱；12 月 10 日摩根士丹利把目标价调至 HK$450（增持，悲观/基准/乐观 HK$300/450/550）仍比现价高 +29.6%。FY25 末期分红 HK$5.30/股（股息率 1.53%）。",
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
        title: "零差额财报拆账：Q3 卖了 2,073.4 亿元，主业营业利润率仍高达 40.2%",
        stance: "账面经调整营业利润看似下滑 -6%，纯属单季多砸了 152 亿 AI 前置投入——剔掉这笔投入，老本行营业利润其实涨了 +8% 到 833 亿元（营业利润率 40.2%）",
        summary:
          "2026 年 Q3 腾讯四大板块的营收、成本和毛利严丝合缝零差额对账：总营收 2,073.36 亿元（同比 +8%），毛利 1,159.11 亿元（毛利率稳守 55.90%）。广告营销（+19%）、腾讯云（+35%）和国内游戏（+11%）三驾马车全线提速，证明老本行造血稳如泰山。",
        sheet: {
          caption: "2026 Q3 腾讯四大板块收入、毛利及剔除 AI 投入后的主业利润明细（单位：百万人民币 ¥M，零差额）",
          kpis: [
            { label: "Q3 合并总营收", value: "¥2,073.4 亿", note: "同比 +8% · 前 9 月 6,085.8 亿", tone: "good" },
            { label: "合并毛利率", value: "55.90%", note: "毛利 1,159.1 亿 (+7%)", tone: "good" },
            { label: "剔除新 AI 主业营利", value: "¥833 亿", note: "同比 +8% · 营业利润率 40.2%", tone: "good" },
            { label: "经调整归母净利", value: "¥665.2 亿", note: "同比 -6% · 含 152 亿 AI 投入", tone: "warn" },
          ],
          headers: ["Q3 营收 (百万元)", "占比 / 利润率", "毛利 (毛利率)", "业务赚钱拆解"],
          rows: [
            {
              label: "增值服务（游戏与社交会员）",
              badge: "印钞机",
              tone: "good",
              indent: 0,
              cells: [
                { text: "¥98,326M", delta: "+3%", deltaTone: "good", tone: "good", align: "right" },
                { text: "47.42%", progress: 47, align: "right" },
                { text: "¥63,017M (64.09%)", tone: "good", align: "right" },
                "毛利率同比升 3 个百分点，高毛利自研长青游戏卖得更好",
              ],
            },
            {
              label: "├─ 国内市场游戏",
              indent: 1,
              cells: [
                { text: "¥47,600M", delta: "+11%", deltaTone: "good", align: "right" },
                { text: "22.96%", align: "right" },
                { text: "—", align: "right" },
                "《三角洲行动》《无畏契约手游》《王者荣耀》强力拉动",
              ],
            },
            {
              label: "├─ 国际市场游戏",
              indent: 1,
              cells: [
                { text: "¥18,900M", delta: "-9%", deltaTone: "bad", align: "right" },
                { text: "9.12%", align: "right" },
                { text: "—", align: "right" },
                "按固定汇率 -4%，主要是去年同期 Supercell 等海外大作基数太高",
              ],
            },
            {
              label: "└─ 社交网络（小游戏/音乐/视频）",
              indent: 1,
              cells: [
                { text: "¥31,826M", delta: "-1%", deltaTone: "neutral", align: "right" },
                { text: "15.35%", align: "right" },
                { text: "—", align: "right" },
                "微信小游戏平台抽成与 2.53 亿音乐/长视频付费会员稳健",
              ],
            },
            {
              label: "营销服务（微信视频号等广告）",
              badge: "增长第一引擎",
              tone: "good",
              indent: 0,
              cells: [
                { text: "¥43,049M", delta: "+19%", deltaTone: "good", tone: "good", align: "right" },
                { text: "20.76%", progress: 21, align: "right" },
                { text: "¥22,578M (52.45%)", tone: "warn", align: "right" },
                "视频号广告曝光暴增 +50%；毛利率从 57% 回落是因为 AI 算力和短剧成本",
              ],
            },
            {
              label: "金融科技及企业服务（支付+腾讯云）",
              badge: "云业务 +35%",
              tone: "good",
              indent: 0,
              cells: [
                { text: "¥63,655M", delta: "+9%", deltaTone: "good", tone: "good", align: "right" },
                { text: "30.70%", progress: 31, align: "right" },
                { text: "¥31,551M (49.57%)", align: "right" },
                "微信支付与理财稳增，腾讯云飙升 +35%（大模型云服务与显卡租赁拉动）",
              ],
            },
            {
              label: "其他业务（影视/硬件等）",
              indent: 0,
              cells: [
                { text: "¥2,306M", delta: "-11%", deltaTone: "bad", align: "right" },
                { text: "1.11%", align: "right" },
                { text: "-¥1,235M (-53.6%)", tone: "bad", align: "right" },
                "影视/硬件以及部分未分摊的前置 AI 与生态投入成本",
              ],
            },
            {
              label: "= 合并总营收 / 毛利",
              badge: "零差额对账",
              tone: "good",
              rowKind: "subtotal",
              cells: [
                { text: "¥207,336M", delta: "+8%", deltaTone: "good", tone: "highlight", align: "right" },
                { text: "100.00%", align: "right" },
                { text: "¥115,911M (55.90%)", tone: "highlight", align: "right" },
                "四大板块营收、成本(914.25 亿)、毛利三端 0.00 差额精确对上",
              ],
            },
            {
              label: "= 财报原版营业利润 (IFRS)",
              indent: 1,
              cells: [
                { text: "¥59,147M", delta: "-7%", deltaTone: "bad", align: "right" },
                { text: "营业利润率 28.53%", align: "right" },
                { text: "研发费用 323.62 亿 (+42%)", tone: "warn", align: "right" },
                "115,911 − 其他净损 543 − 销售推广 12,144 − 行政管理 44,077 = 59,147",
              ],
            },
            {
              label: "= 经调整营业利润 (Non-IFRS)",
              badge: "账面受 AI 拖累",
              tone: "warn",
              indent: 1,
              cells: [
                { text: "¥68,073M", delta: "-6%", deltaTone: "bad", tone: "warn", align: "right" },
                { text: "营业利润率 32.83%", align: "right" },
                { text: "经调整净利 665.19 亿", align: "right" },
                "含 88 亿参股公司利润（扣掉后纯主业净利 577.2 亿）与 78.3 亿员工发股激励",
              ],
            },
            {
              label: "= 剔除新 AI 投入的主业营业利润",
              badge: "真实印钞底座",
              tone: "good",
              rowKind: "total",
              cells: [
                { text: "¥83,300M", delta: "+8%", deltaTone: "good", tone: "highlight", align: "right" },
                { text: "营业利润率 40.18%", align: "right" },
                { text: "单季新 AI 投入 152 亿", tone: "good", align: "right" },
                "40.2% 主业营业利润率全球仅次微软/Meta，用自有盈利稳稳养 AI",
              ],
            },
          ],
          callout: {
            title: "算估值前先排两个雷：剔掉参股公司利润 + 扣掉员工股票奖金",
            body: "Q3 经调整归母净利（665.2 亿元）加回了 78.34 亿员工发股激励（占营收 3.78%），还包含 88 亿参股公司分来的利润。算分部估值时必须 100% 剔掉参股利润（防止跟外部股权重复算两遍，剔除后当季主业净利 577.2 亿 / 年化约 2,350 亿）；哪怕再把每年约 270 亿税后员工发股激励全扣成真成本，2027 年真实归属股东盈利仍有 2,280 亿（现价也才 9.5 倍）。",
            tone: "tip",
          },
        },
        appendix: {
          title: "展开核对：Q3 完整利润表 & 财报原版 → 经调整口径精确调节表（百万人民币）",
          intro: "从财报原版营业利润到归母净利润，以及 8 项口径调节全部零差额精确对上：",
          items: [
            {
              label: "财报原版营业利润 → 税前利润",
              value: "59,147 → 74,191（差额 0.00）",
              note: "+利息收入 3,992 − 财务成本 3,487 + 参股公司盈利(原版) 4,482 + 投资及其他净收益 10,057 = ¥74,191M",
            },
            {
              label: "税前利润 → 财报原版归母净利",
              value: "74,191 → 63,612（同比 +0.8%）",
              note: "−所得税 9,052（实际税率 12.20%）= 期内盈利 65,139；−少数股东损益 1,527 = ¥63,612M（基本每股收益 ¥7.059 / 稀释 ¥6.947）",
            },
            {
              label: "原版 → 经调整口径（加回项）",
              value: "+7,834 + 3,123 + 909 + 429 + 221",
              note: "员工股权激励 +7,834 + 无形资产摊销 +3,123 + 减值拨备 +909 + 社会责任捐赠 +429 + 其他 +221（合计 +¥12,516M）",
            },
            {
              label: "原版 → 经调整口径（扣减项）",
              value: "−8,780 − 829 → 66,519（差额 0.00）",
              note: "−投资公司净收益 8,780 − 所得税影响 829 = 经调整归母净利 ¥66,519M（同比 -6%，稀释经调整每股收益 ¥7.26）",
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
        title: "现金流休克还原桥：账面 -691 亿，加回预付定金其实净赚 +169 亿",
        stance: "Q3 自由现金流掉到 -691 亿根本不是生意崩盘，而是单季先付了 860 亿算力定金——把这笔预付款加回来，腾讯依然净赚 +169 亿活钱",
        summary:
          "2026 年 Q3 财报最吓人的数字，是经营现金流骤降到 26 亿元、账面自由现金流跌到 -691 亿元，账上从净现金 582 亿翻成了净负债 137 亿。下面这座瀑布桥把四项明细和 860 亿算力定金严丝合缝接起来，一眼还原 +169 亿真实自由现金流。",
        bridge: {
          caption: "2026 Q3 腾讯自由现金流零差额还原桥（单位：亿元，精确算式：26 − 651 − 46 − 20 + 860 = +169）",
          steps: [
            {
              label: "1. Q3 账面经营现金流",
              value: 26,
              kind: "base",
              display: "+¥26 亿",
              note: "账面经营现金流断崖式跌到 26 亿，是因为扣掉了高达 860 亿元的长期算力锁单预付款；没扣这笔定金前，真实经营现金流高达 886 亿。",
            },
            {
              label: "2. − 现金买服务器与建机房 (资本开支)",
              value: -651,
              kind: "sub",
              display: "-¥651 亿",
              note: "单季真金白银付出去买显卡、服务器和建机房的钱（含未付账单口径共 814.33 亿），管理层表示这已经是阶段性高位平台。",
            },
            {
              label: "3. − 买剧集与体育版权支出",
              value: -46,
              kind: "sub",
              display: "-¥46 亿",
              note: "腾讯视频采购长剧、体育转播权和微短剧的常规现金支出。",
            },
            {
              label: "4. − 支付租赁负债（至此 = 官方自由现金流 -691 亿）",
              value: -20,
              kind: "sub",
              display: "-¥20 亿",
              note: "前四项加减正好等于官方公布的自由现金流：26 − 651 − 46 − 20 = -691 亿元（这就是 11 月中旬引发恐慌抛售的导火索）。",
            },
            {
              label: "5. + 加回：单季算力采购预付定金",
              value: 860,
              kind: "add",
              display: "+¥860 亿",
              note: "首席战略官詹姆士·米歇尔在业绩会明确确认：大额长期算力合同已锁定完毕，接下来预付款会大幅减少，部分季度甚至变成资金回流。",
            },
            {
              label: "= 剔除预付款后的真实自由现金流",
              value: 169,
              kind: "total",
              display: "+¥169 亿",
              note: "精确对账：-691 + 860 = +169 亿元！哪怕单季砸下史无前例的 651 亿买服务器，腾讯依然靠自己净赚真金白银。",
            },
          ],
        },
        appendix: {
          title: "展开核对：截至 2026 年 9 月 30 日净负债精确对账（百万人民币，零差额）",
          intro: "账面从 Q2 的净现金 582 亿翻成 Q3 的净负债 137.02 亿，我们算估值时非常保守，并没有把 860 亿预付款加回成现金：",
          items: [
            {
              label: "现金及高流动性存款合计",
              value: "+¥525,727M（5,257.3 亿元）",
              note: "现金及等价物 2,317.17 亿 + 定期存款与高流动性理财产品 2,940.10 亿",
            },
            {
              label: "有息借款与债券总计",
              value: "-¥539,429M（-5,394.3 亿元）",
              note: "银行借款 3,801.01 亿 + 应付票据债券 1,593.28 亿（含超低息长期离岸人民币债）",
            },
            {
              label: "账面净现金 / (净负债)",
              value: "-¥13,702M（-137.0 亿元）",
              note: "525,727 − 539,429 = -13,702（差额 0.00）；外部 9,026 亿持股加 2.40%–3.00% 低息债，资金链完全无忧",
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
        title: "AI 军备竞赛走势：建机房开支暴增 +527%，账面自由现金流被砸出深坑",
        stance: "2026 年 Q1 到 Q3 单季买芯片建机房开支从 319 亿三连跳到 814 亿，把账面现金流拉进负区间；但毛利率稳守 55.9%–57.8%，主业底盘丝毫没裂",
        summary:
          "把 2025 年季均水平和 2026 年前三季度放一起看，就能明白腾讯切入“战时 AI 基建”有多猛：前 9 个月总资本开支 1,661.5 亿元（同比 +179%，Q3 单季暴增 +527%），叠加预付定金把账面自由现金流从 +567 亿砸到 -691 亿；但同期营收稳涨 +9%、毛利反增 +10%（毛利率 56.8%）。",
        comboChart: {
          caption: "2025 季均参照 → 2026 Q3 单季资本开支（左轴柱状，单位：十亿元）vs. 账面自由现金流（右轴折线，单位：十亿元）",
          categories: ["2025 季均参照", "2026 Q1", "2026 Q2", "2026 Q3 (峰值)"],
          barName: "单季总资本开支（买芯片建机房）",
          barValues: [19.9, 31.9, 52.8, 81.4],
          barSuffix: " 十亿元",
          lineName: "账面自由现金流 (FCF)",
          lineValues: [47.5, 56.7, -13.8, -69.1],
          lineSuffix: " 十亿元",
        },
        appendix: {
          title: "展开核对：2026 Q1–Q3 逐季经营底盘 & 5 年 AI 服务器折旧压力测试",
          intro: "2025 季均参照按 2025 前 9 个月推算均值（2026 前 9 月 1,661.5 亿同比 +179% → 2025 季均 199 亿，去年 Q3 为 130 亿）及 2025 单季自由现金流 400–550 亿中枢测算：",
          items: [
            {
              label: "2026 Q1 → Q3 营收与毛利率",
              value: "1,965 → 2,048 → 2,073 亿元",
              note: "前 9 月合计 6,085.8 亿 (+9%)；合并毛利 1,135 → 1,162 → 1,159 亿（前 9 月 3,456.1 亿，+10%，毛利率稳守 56.8%）",
            },
            {
              label: "经调整营业利润率 vs 剔 AI 底座",
              value: "38.5% → 36.9% → 32.8%",
              note: "账面经调整营利 756 → 756 → 681 亿（前 9 月约 2,193 亿），但 Q3 剔掉 152 亿新 AI 投入后主业营业利润率仍达 40.2%",
            },
            {
              label: "2026–2027 AI 服务器折旧压力测试",
              value: "累计新增约 4,500 亿 → 每年折旧约 400 亿",
              note: "按 5 年平均折旧算，2027 年会多出 350–450 亿折旧费用，我们已老老实实扣进 2027 年核心净利预测（2,550 亿）里，绝不盲目乐观",
            },
            {
              label: "算力涨价 / 国产芯片适配 +10% 冲击",
              value: "每年多扣折旧 +45 亿（约 -1.5% 税前利润）",
              note: "对基准目标价影响不到 -HK$6/股，完全能被广告（年增量毛利约 150 亿+）和云/办公 AI 增长消化掉",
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
        title: "中美云巨头 AI 烧钱对比：只花 1/6 的钱、借 2.4% 超低息债，估值却便宜 60%",
        stance: "同样因为建 AI 机房导致短期现金流转负，美股云巨头顶着 19–24 倍市盈率一年烧 1,400–2,200 亿美元，腾讯只花 1/6 的钱却被杀到 8.5 倍",
        summary:
          "必须承认腾讯已经告别过去“极度省钱建机房”的老阶段，但放进全球科技巨头里一比，就能看出港股错杀有多离谱：腾讯一年资本开支约 340–390 亿美元，借的是全球最便宜的 2.40%–3.00% 人民币长债，而且企业办公 AI 助手 WorkBuddy 已经跑出 5 亿美元年化收入，核心估值却比美股同行打折超 60%。",
        compare: {
          left: {
            name: "腾讯控股（00700.HK · 主业仅 8.5 倍市盈率）",
            lines: [
              "花钱克制得多：年化资本开支 340–390 亿美元（约 2,300–2,600 亿元），只有谷歌/亚马逊的 1/6、Meta 的 1/4",
              "超低息借钱优势：2026 年 10 月发行 260 亿元离岸人民币债（10 年期利息 2.40% / 30 年期 3.00%），比同期限美元债省了 3.7% 利息",
              "零高位增发抽血：手里握着 9,026 亿元外部持股家底（占全稀释市值 33.3%），没有短期还债压力",
              "企业 AI 已经收钱：WorkBuddy 办公助手日活破 1,000 万、日均消耗 100 万亿 Token、签下中国百强企业 60%、年化收入破 5 亿美元",
              "老本行底盘世界顶尖：腾讯云增速飙到 +35%，剔除新 AI 投入后的主业营业利润率高达 40.2%",
            ],
          },
          right: {
            name: "美股云巨头（Meta / 谷歌 / 亚马逊 · 19–24 倍市盈率）",
            lines: [
              "军备竞赛狂砸钱：2026 年全年资本开支飙到 Meta 1,350–1,450 亿美元（占营收 55%–60%）、谷歌 2,000 亿美元、亚马逊 2,200 亿美元",
              "美元高息债沉重：2026 年美元债利息高达 6.10%–6.75%，借长钱建机房的成本是腾讯人民币债的两倍多",
              "现金流照样吃紧还增发：谷歌连着两季自由现金流转负并增发 800 亿美元/暂停回购，亚马逊近 12 个月自由现金流 -424 亿美元并发 130 亿可转债",
              "估值却贵出 2.5 倍：2027 年远期市盈率稳稳停在 Meta 约 23.5 倍、谷歌 19.4 倍、亚马逊 23.9 倍",
              "国内对比同样倒挂：未上市的字节跳动估值 5,500–6,000 亿美元+（约 20–25 倍），腾讯 4,066 亿美元全稀释市值反而便宜超三成",
            ],
          },
        },
        appendix: {
          title: "展开核对：中美核心互联网与云巨头 2026 Q3 估值与发债对照",
          intro: "数据对齐至 2026 Q3 财报及 2026 年 12 月初公开市场收盘口径：",
          items: [
            {
              label: "腾讯控股 vs 字节跳动",
              value: "4,066 亿美元 (9.4倍/8.5倍) vs 5,500–6,000 亿美元 (约 20–25倍)",
              note: "腾讯 Q3 营收 2,073 亿 (+8%)、云 +35%、广告 +19%；字节上半年营收约 1,200 亿美元 (+30%)，但没有腾讯近万亿的外部股权安全垫",
            },
            {
              label: "阿里 / 拼多多 / 美团 / 网易",
              value: "11–13 倍 / 6.5–7 倍 / 15–18 倍 / 13–15 倍",
              note: "阿里市值 2,120 亿美元（阿里云 +53%）；拼多多 1,190 亿美元（Q3 营收停滞 +0.1%）；美团 515 亿美元；网易 665 亿美元（Q3 -1.8%）",
            },
            {
              label: "2026 年腾讯双币发债全貌",
              value: "260 亿人民币债 + 42.5 亿美元债",
              note: "10 月发 200 亿 10 年期 (2.40%) + 60 亿 30 年期 (3.00%) 人民币债；6 月 24.5 亿 + 10 月 18 亿美元债 (6.10%–6.75%) 自然对冲海外资产",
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
        title: "大股东卖盘复盘：Prosus 每年抛 50 亿美元撞上回购骤降，砸出低价坑",
        stance: "Q3 腾讯自己回购骤降到 70 亿港元，自 2023 年以来首次没接住大股东 Prosus 每季约 97 亿的卖盘（接盘比降到 0.72 倍）——这是放大 45.7% 跌幅的直接推手",
        summary:
          "2023–2025 年腾讯稳步上涨的筹码底气，是“自己花钱买回注销股票的力度，是大股东卖盘的 2 倍”。2026 年 Q3 为了省钱交算力预付款，日均回购从 5 亿港元砍到 1 亿港元，吓跑了吃分红的保守资金；但跌到 HK$347.20 后，同样花钱能注销的股数暴增 +72%，南向港股通资金正每天超 10 亿港元逆势抄底。",
        flow: {
          caption: "从大股东固定减持 → Q3 腾讯回购没接住卖盘 → 低价回购效率暴增与南向资金托底的三步传导",
          kickers: ["资金卡点", "市场反应", "投资者结论"],
          stages: [
            {
              title: "第一步：大股东 Prosus 每年固定卖 50 亿美元腾讯股票",
              badge: "固定卖盘",
              tone: "warn",
              bottleneck:
                "截至 2026 年 9 月底，第一大股东南非大股东旗下 Prosus 仍持有 20.373 亿股腾讯（占 22.4%）；为了筹钱给自己做每年 50 亿美元（约 390 亿港元，平均每季 97 亿港元）的回购，半年内已卖出 25 亿美元（10–11 月又卖了 7.49 亿美元）。",
              catalyst:
                "2024–2025 年腾讯全年回购高达 1,120 亿与 800.4 亿港元，接盘力度是大股东卖盘的 2.1 倍与 1.8 倍，不仅全数吃下卖单，还把总股本真实缩减了 -2.6% 和 -1.13%。",
              result:
                "大股东卖盘虽然烦人，但每卖一股都在永久减少头顶上的抛压——关键看腾讯自己的回购能不能守住 1 倍接盘线。",
              metric: "大股东持股 22.4% · 每季固定卖约 97 亿港元",
            },
            {
              title: "第二步：Q3 腾讯回购骤砍到 70 亿港元，接盘比跌破 1 倍",
              badge: "买盘短缺",
              tone: "mid",
              bottleneck:
                "Q3 为了留现金付 860 亿算力定金，腾讯把每天回购金额从 6 月的 5 亿港元砍到 9 月的 1 亿港元，全季只买了 70 亿港元（注销 1,587 万股），接盘比跌到 0.72 倍警戒区。",
              catalyst:
                "加上每年约 310 亿元（约 364 亿港元，占营收 3.8%）的员工发股激励，如果全年回购降到 400–450 亿港元，扣完员工发股后净缩股率缩窄到 -0.5% 至 -0.7%，加上 1.52% 分红，股东综合年回报从约 3.8% 降到约 2.0%。",
              result:
                "叠加美国国防部 1260H 名单限制欧美长线资金加仓，吃红利的保守资金集中离场，把股价从 HK$639 一路砸到 HK$347.20（-45.7%）。",
              metric: "Q3 接盘比 0.72 倍 · 前 9 月回购约 308 亿港元",
            },
            {
              title: "第三步：低价回购效率暴增 +72%，南向资金逆势扫货",
              badge: "底部筹码换手",
              tone: "fast",
              bottleneck:
                "短期大股东减持和 1260H 名单噪音仍会拖慢欧美资金回流（2026 年 6 月复核仍在名单内，但那只是美军采购限制名单，并非美财政部投资禁令，拳头游戏和 Supercell 照常运营赚钱）。",
              catalyst:
                "同样花 400 亿港元回购，在 HK$347.20 能买回注销的股数比在 HK$600 高位多出整整 +72%；马化腾持股逆势升到 8.82%（同股同权零减持）；南向港股通 12 月上旬频现单日净买超 10 亿港元抄底（持股稳守 19.5%）。",
              result:
                "一旦 Q4 算力预付款回落、明年 3 月年报恢复 600 亿港元+ 的年度回购计划（接盘比重回 1.5 倍以上），筹码面就会瞬间转强。",
              metric: "低价缩股效率 +72% · 马化腾 8.82% · 南向日买 10 亿+",
            },
          ],
        },
        appendix: {
          title: "展开核对：2024–2026 回购接盘比详表 & 地缘风险三档压力测试",
          intro: "海外收入只占腾讯总营收约 11%–12%、核心税后利润约 13%，即便最极端腰斩也只影响 2027 年核心净利 9.1%：",
          items: [
            {
              label: "2024 / 2025 / 26Q1–Q3 回购轨迹",
              value: "1,120 / 800.4 / 76 → 162 → 70 亿港元",
              note: "接盘比：2.1倍 (24年) → 1.8倍 (25年) → 0.80倍 (26Q1) → 1.67倍 (26Q2) → 0.72倍 (26Q3)；前 9 月共注销约 6,557 万股",
            },
            {
              label: "轻度摩擦（海外营收降 15%）",
              value: "27 年核心净利少赚 60 亿 (-2.4%)",
              note: "名单情绪发酵 + 芯片采购加价，对基准目标价仅影响 -HK$11/股（现价早已提前跌完）",
            },
            {
              label: "中度摩擦（海外营收降 30%）",
              value: "27 年核心净利少赚 130 亿 (-5.1%)",
              note: "欧美限制部分海外手游发行或支付渠道，对基准目标价影响 -HK$23/股（-4.4%）",
            },
            {
              label: "极端尾部（海外营收腰斩 50%）",
              value: "27 年核心净利少赚 232 亿 (-9.1%)",
              note: "被迫低价剥离拳头游戏/Epic 股权，对基准目标价影响 -HK$42/股（-8.0%），发生概率极低",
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
        title: "微信 14.49 亿月活超级生态：四大赚钱引擎 + 9,026 亿对外持股家底",
        stance: "全球唯一把熟人聊天、线下支付、职场办公和小程序全装进同一个 App 的国民底座——推任何 AI 新产品几乎不用花拉新广告费",
        summary:
          "当独立 AI 聊天软件还在砸大钱买流量、愁留存时，腾讯直接把“微信小微助手 + 企业办公 AI（WorkBuddy）+ 广告还没放满的视频号 + 1,294 亿游戏预收蓄水池”原生塞进 14.49 亿月活的微信里，账上还垫着 9,026 亿对外投资股票金库。",
        diagram: {
          mode: "architecture",
          caption: "腾讯“微信底座 + 游戏预收蓄水池 + 视频号广告 + 办公 AI + 9,026 亿外部持股”四层全景图",
          groups: [
            {
              title: "国民社交底座 & 游戏预收蓄水池（最稳压舱石）",
              subtitle: "微信 14.49 亿月活 (+2%) · 流动递延收入 1,294 亿 (+17.3%)",
              tone: "core",
              nodes: [
                {
                  title: "微信 / WeChat 国民底座",
                  badge: "顶级护城河",
                  metric: "14.49 亿月活",
                  note: "熟人关系链、每天买菜付款和上班沟通都没法被纯聊天 AI 取代，推新功能几乎零获客成本。",
                },
                {
                  title: "全球第一长青游戏库",
                  badge: "64.1% 高毛利",
                  metric: "Q3 卖 665 亿",
                  note: "国内游戏 +11%（《三角洲行动》《无畏契约手游》《王者》）；玩家充完值还没算进营收的“蓄水池”暴涨 +17.3%（总递延 1,313.9 亿），提前锁死未来业绩。",
                },
              ],
            },
            {
              title: "广告还没放满的视频号 & 微信小店（利润增长第一引擎）",
              subtitle: "Q3 营销广告 430.5 亿 (同比 +19%) · 利润弹性最大",
              tone: "growth",
              nodes: [
                {
                  title: "视频号 + 搜一搜广告",
                  badge: "广告位还有 3 倍空间",
                  metric: "仅 3.5%–4.5% 广告占比",
                  note: "视频号观看总时长 +20%、广告曝光 +50%+；每刷 100 条只插 3–4 条广告，不到抖音（14%–16%）和 Meta（15%+）的三分之一，随时能温和加量对冲 AI 折旧。",
                },
                {
                  title: "微信小店 + 小微 AI 导购",
                  badge: "聊天到成交闭环",
                  metric: "毛利率 52.5% → 58%",
                  note: "混元大模型帮广告主精准投流提升点击率和单价，打通支付复购；等 AI 算力跑满后，广告毛利率有望从 52.45% 回到 55%–58%。",
                },
              ],
            },
            {
              title: "微信支付 + 腾讯云 + WorkBuddy 办公 AI（企业服务引擎）",
              subtitle: "Q3 金融与企业服务 636.6 亿 (+9%) · 毛利率 49.57%",
              tone: "growth",
              nodes: [
                {
                  title: "WorkBuddy 企业办公 AI 助手",
                  badge: "订阅 + 按量收费",
                  metric: "5 亿美元年化收入",
                  note: "日活破 1,000 万、日均消耗超 100 万亿 Token、拿下中国百强企业 60%，扩张速度是当年腾讯会议的 2 倍，按量计费避免亏本。",
                },
                {
                  title: "腾讯云与商业支付底座",
                  badge: "云业务 +35%",
                  metric: "已实现全年规模盈利",
                  note: "腾讯云 2025 年已全面盈利，靠大模型云服务、显卡租赁和出海把 Q3 增速拉到 +35%；微信支付与理财稳稳沉淀现金。",
                },
              ],
            },
            {
              title: "严格去重的外部持股金库（原值 9,026 亿元）",
              subtitle: "占全稀释市值 33.3% · 综合狠打 6.1 折后仍值 5,524 亿元",
              tone: "capital",
              nodes: [
                {
                  title: "上市公司股权（按市价）",
                  badge: "保守打 7 折",
                  metric: "5,054 亿 → 3,538 亿",
                  note: "持有拼多多、Sea、快手、Spotify、环球音乐、富途、B 站、贝壳等，提前扣掉卖股交税和大宗打折。",
                },
                {
                  title: "未上市公司股权（按账面）",
                  badge: "保守打 5 折",
                  metric: "3,972 亿 → 1,986 亿",
                  note: "持有 Epic Games（虚幻引擎与《堡垒之夜》）及全球游戏/AI 独角兽股权，腰斩打折留足安全垫。",
                },
              ],
            },
          ],
          relations: [
            { from: "微信 14.49 亿月活", to: "WorkBuddy 5 亿美元年化", label: "零广告费直接嵌进上班场景", tone: "good" },
            { from: "游戏蓄水池 + 视频号", to: "40.2% 主业营业利润率", label: "稳健赚活钱反哺 AI 机房", tone: "good" },
            { from: "9,026 亿对外持股", to: "每股 69 港元家底垫", label: "占现价 19.8% 兜住底部风险", tone: "good" },
          ],
          callout: {
            title: "算估值绝不重复算两遍的红线：并表子公司绝不放进外部投资",
            body: "拳头游戏（100% 控股）、Supercell、腾讯音乐和阅文集团都已经并进腾讯主业利润里算过一遍，绝不会重复塞进 9,026 亿外部持股里；反过来，算主业估值时也已把非并表参股公司分来的利润（Q3 为 88 亿）100% 剔除干净。",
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
        title: "拆业务算总价（严格去重）：四块拼图精准算出每股值 HK$526.2",
        stance: "参股利润 100% 剔掉 + 外部持股打 6.1 折 + 扣掉净负债且不加回预付款 + 按 91.57 亿全稀释股本平摊，仍值 HK$526.2（比现价高 +51.6%）",
        summary:
          "很多券商报告把“含参股公司的总利润”和“原价外部股票”直接相加，把同一份资产算了两遍。下面这张分部加总估值（SOTP）图严守四条保守红线：核心主业 35,700 亿（2,550 亿 × 14 倍）+ 上市股权打 7 折 3,538 亿 + 非上市打 5 折 1,986 亿 − 净负债 137 亿 = 41,087 亿元，合每股 526.2 港元。",
        mermaid: {
          title: "腾讯控股基准情景：四块资产去重相加流程图",
          caption: "四重保守纪律：100% 剔除参股利润、上市打 7 折 / 非上市打 5 折、净负债不加回 860 亿预付款、按 91.57 亿全稀释股本平摊",
          code: `flowchart LR
  Core["核心主业 35,700亿\n2,550亿 x 14倍"] --> Total["去重总价值\n41,087亿元"]
  Listed["上市股权 3,538亿\n保守打七折"] --> Total
  Unlisted["非上市 1,986亿\n保守打五折"] --> Total
  Debt["扣净负债 -137亿\n不加回预付款"] --> Total
  Total --> Target["基准价 526.2港元\n+51.6% (91.57亿股)"]

  class Core core
  class Listed,Unlisted capital
  class Debt risk
  class Total,Target growth`,
          callout: {
            title: "为什么说 HK$347.20 几乎跌不动了？",
            body: "算一笔最保守的底账：哪怕 2027 年剔掉参股后的核心净利原地踏步在 2,400 亿元（只比 2026 年微涨 +2%），哪怕市场只给寒酸的 9.0 倍市盈率，加上打折后的外部持股家底（每股 69 港元），腾讯每股依然值 HK$345.6，跟今天 HK$347.20 几乎打平！",
            tone: "tip",
          },
        },
        appendix: {
          title: "展开核对：2027 年主业净利 × 市盈率不同组合对应的合理股价（单位：港元/股）",
          intro: "保持基准打折投资 5,524 亿、净负债 -137 亿、汇率 1.1728 及 91.57 亿全稀释股本不变：",
          items: [
            {
              label: "2,250 亿元（悲观折旧拖累）",
              value: "9倍: 328.4 ｜ 11倍: 386.0 ｜ 14倍: 472.4",
              note: "16倍: HK$530.1 ｜ 18倍: HK$587.7（哪怕盈利倒退到 2,250 亿，9 倍极度恐慌价也只比现价低 -5.5%）",
            },
            {
              label: "2,400 亿元（偏保守微增）",
              value: "9倍: 345.6 ｜ 11倍: 407.1 ｜ 14倍: 499.3",
              note: "16倍: HK$560.8 ｜ 18倍: HK$622.3（只给 9.0 倍就几乎打平今天 HK$347.20 的现价）",
            },
            {
              label: "2,550 亿元（基准预测中枢）",
              value: "9倍: 362.9 ｜ 11倍: 428.3 ｜ 14倍: 526.2",
              note: "16倍: HK$591.5 ｜ 18倍: HK$656.9（今天 HK$347.20 只相当于主业 8.5 倍市盈率）",
            },
            {
              label: "2,700 / 2,850 亿元（AI 放量超预期）",
              value: "14倍: 553.1 / 580.0 ｜ 18倍: 691.4 / 726.0",
              note: "如果办公 AI 和视频号广告放量超预期，估值重估有望打开 700 港元以上空间",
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
        title: "三档目标价标尺、每季必盯 6 个信号 & 5 条止损红线",
        stance: "悲观底价 HK$322（-7.2%）托住下方，基准 HK$526（+51.6%）给出 7:1 赔率，乐观 HK$711（+104.7%）看 AI 重估，同时定死 5 条无条件止损红线",
        summary:
          "把 2027 年 AI 服务器折旧增加（多扣 300–400 亿元）老老实实算进盈利预测后，按 91.57 亿全稀释股本划出三档合理价：当前 HK$347.20 已经深度跌进高赔率区间；未来 6–12 个月重点盯 2027 年 3 月年报，验证算力预付款回落与回购恢复。",
        formula: {
          title: "拆业务全稀释估值公式（按 91.57 亿全稀释股本 · 汇率 1.1728 算）",
          expression:
            "目标价 (港元) = [ 2027年主业净利(不含参股) × 市盈率 + 上市股权打折后 + 非上市股权打折后 − 净负债 ] × 1.1728 ÷ 91.57 亿股",
          variables: [
            {
              symbol: "2,550 亿元",
              meaning: "基准 2027 年不含参股的经调整核心净利（2026 预计 2,350 亿；已扣掉新增 AI 服务器折旧；若再全扣员工股权激励为 2,280 亿）",
            },
            {
              symbol: "5,524 亿元",
              meaning: "外部持股打折后净值 = 上市持股 5,054 亿 × 70%（3,538 亿）+ 非上市持股 3,972 亿 × 50%（1,986 亿），综合打 6.1 折（折价 38.8%）",
            },
            {
              symbol: "-137 亿元",
              meaning: "Q3 账面净负债（保守不加回 860 亿算力预付款）；扣完后光外部持股净家底仍值每股 HK$69.0（占今天股价 19.8%）",
            },
          ],
          note: "基准目标价 HK$526.2 比券商一致平均目标价（约 HK$570–610）更保守，哪怕全扣员工股权激励也只对应 15.7 倍市盈率，仍比 Meta（23.5 倍）便宜 33%。",
        },
        scenarios: {
          caption: "未来 12–18 个月全稀释目标价标尺（对比 2026 年 12 月 11 日收盘价 HK$347.20，已 100% 剔除参股利润并打折外部持股）",
          cards: [
            {
              tag: "乐观情景",
              title: "办公 AI 冲 10 亿美元年化 + 视频号适度加广告 + 回购恢复，迎来 AI 重估",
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
                { label: "2027 年主业净利", value: "2,800 亿元" },
                { label: "主业合理市盈率", value: "17.5 倍" },
                { label: "打折后外部持股", value: "6,625 亿 (打8折/6.5折)" },
                { label: "较现价上涨空间", value: "+104.7%" },
              ],
              premise:
                "Q4 算力预付款如期回落释放现金流，WorkBuddy 迈向 10 亿美元年化收入且腾讯云守住 30%+ 增速，视频号温和加广告把营销毛利率拉回 56%+，总股权价值 55,488 亿元（65,076 亿港元）。",
              verdict: "从“建机房恐慌打折”彻底切换为“中国 AI 生态霸主重估”，重回并突破历史高点。",
            },
            {
              tag: "基准情景",
              title: "算力预付款回落 + 核心主业稳步赚钱 + 市盈率温和修复到 14 倍",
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
                { label: "2027 年主业净利", value: "2,550 亿元" },
                { label: "主业合理市盈率", value: "14.0 倍 (扣股权激励 15.7 倍)" },
                { label: "打折后外部持股", value: "5,524 亿 (打7折/5折)" },
                { label: "较现价上涨空间", value: "+51.6% (7:1 赔率)" },
              ],
              premise:
                "消化完 2027 年新增 AI 折旧后主业净利稳步涨到 2,550 亿元，2027 全年回购回升重新接住大股东卖盘，去重总股权价值 41,087 亿元（48,187 亿港元）。",
              verdict: "罕见的超级现金牛打折买点：向下空间极薄，向上有 50%+ 的估值修复与稳健复利。",
            },
            {
              tag: "悲观情景",
              title: "AI 折旧拖累利润 + 净负债升到 400 亿 + 港股情绪持续低迷",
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
                { label: "2027 年主业净利", value: "2,250 亿元" },
                { label: "主业合理市盈率", value: "9.5 倍" },
                { label: "打折后外部持股", value: "4,170 亿 (打5.5折/3.5折)" },
                { label: "较现价下跌空间", value: "-7.2% (净负债 -400 亿)" },
              ],
              premise:
                "宏观消费偏弱加上 AI 变现慢于折旧，2027 年主业净利回落到 2,250 亿元、外部持股遭更狠打折且净负债扩到 400 亿，去重总股权价值仍有 25,145 亿元（29,490 亿港元）。",
              verdict: "哪怕多重倒霉事一起发生，往下也只剩个位数跌幅（-7.2%），安全垫非常厚。",
            },
          ],
          gauges: {
            title: "持仓腾讯，每季必盯这 6 个核心信号",
            items: [
              {
                index: "01",
                label: "剔除预付款后的真实自由现金流",
                signal: "盯紧 Q4 算力预付款是不是真降下来了、单季现金资本开支（651 亿）见顶企稳并重新赚回正自由现金流",
              },
              {
                index: "02",
                label: "剔除新 AI 投入的主业营业利润率",
                signal: "死守 38%–40% 的核心营业利润率底线（Q3 为 40.2%），确认老本行赚钱能力没被大环境拖垮",
              },
              {
                index: "03",
                label: "游戏预收款“蓄水池”增速",
                signal: "盯紧 1,294 亿元（+17.3%）流动递延收入，底线 >+8%，确保游戏增长靠新玩家充钱而不是吃老本",
              },
              {
                index: "04",
                label: "办公 AI 年化收入与腾讯云增速",
                signal: "看 WorkBuddy 能不能冲向 10 亿美元年化收入、企业微信付费率涨没涨，腾讯云增速守住 >+20%",
              },
              {
                index: "05",
                label: "微信广告增速与毛利率修复",
                signal: "看视频号温和加广告能不能盖过 AI 折旧，把营销毛利率从 52.45% 拉回 54%–56%",
              },
              {
                index: "06",
                label: "单季回购能不能重新接住大股东卖盘",
                signal: "盯紧腾讯回购何时重回大股东减持的 1 倍以上，并管住类似 12 月 9 日 4.87 亿美元投育碧的海外花钱冲动",
              },
            ],
          },
        },
        appendix: {
          title: "展开核对：5 条无条件止损红线、6 大实力基因（25.5/30）、催化剂日历与产业链线索",
          intro: "一旦触碰下面任何一条止损红线，不管股价跌了多少都必须减仓或认错，绝不死扛：",
          items: [
            {
              label: "止损红线 1：真实自由现金流持续失血",
              value: "连 2 季真实现金流转负 / 净负债破 1,500 亿",
              note: "Q4 和明年 Q1 剔除预付款后自由现金流仍连续为负，或净负债恶化突破 1,500 亿元",
            },
            {
              label: "止损红线 2：核心老本行失速",
              value: "主业营利连 2 季负增长 / 游戏蓄水池转负",
              note: "剔除新 AI 投入的核心营业利润连续两季同比下滑，或游戏流动递延收入同比转负",
            },
            {
              label: "止损红线 3：微信广告毛利塌方",
              value: "广告增速 <+10% 且毛利率连 2 季 <48%",
              note: "视频号预算被抖音/小红书抢走，AI 推理电费算力成本盖不住广告变现",
            },
            {
              label: "止损红线 4 & 5：失信回报或禁投制裁",
              value: "27 年回购 <250 亿且砍分红 / 美财政部禁投",
              note: "FY26 年报大幅削减回购与股息丢掉股东纪律，或美国财政部把腾讯升级列入禁止美国人持有的 NS-CMIC 禁投清单",
            },
            {
              label: "伟大公司 6 大基因体检",
              value: "25.5 / 30（优质复利压舱石）",
              note: "成本优势 3.5｜生态锁死 5.0｜多曲线接力 4.5｜管理层执行力 4.0｜利润杠杆 4.5｜5–10 年赔率 4.0",
            },
            {
              label: "未来 6–12 个月关键时间节点",
              value: "2027.03 年报 → Q1–Q2 → 2027 年中",
              note: "3 月年报验证算力预付款回落与 2027 回购计划 → Q1–Q2 办公 AI 冲 10 亿美元年化 → 年中视频号广告毛利率回到 55%+",
            },
            {
              label: "产业链延伸观察线索",
              value: "AI 算力光模块 · 游戏引擎生态 · 微信办公软件",
              note: "① 高速光模块/液冷（中际旭创/新易盛/工业富联）；② 游戏引擎生态（Epic Games 潜在上市/心动/B 站）；③ 接入 WorkBuddy/微信小店的企业软件（金山办公/金蝶/微盟）",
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
