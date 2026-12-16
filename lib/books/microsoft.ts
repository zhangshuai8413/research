import type { Book } from "../types";

export const microsoftBook: Book = {
  id: "microsoft",
  shelf: "company",
  updated: "2026-12-16",
  frame: {
    zh: {
      title: "看懂微软（NASDAQ: MSFT），先抓这 3 个大白话问题",
      points: [
        "1. 股价从高点跌了 21.3%，到底是黄金坑还是基本面变坏？2027 财年 Q1 营收 922.8 亿美元（同比 +18.8%）、Azure 云首次单拆就交出 331.7 亿美元（+48.2%），但里面有 100 亿美元（占 Azure 三成）来自 OpenAI，一旦这位大客户放缓，云增速就会被直接拉下来。",
        "2. 微软账上怎么从“净现金巨无霸”变成了“净负债 419 亿美元”？资本开支今年要冲向 1,700 亿美元，表内融资租赁跳涨到 710 亿美元，表外还有 3,646 亿美元未起租的数据中心长约，折旧洪峰未来会吃掉约 5 个百分点的毛利率。",
        "3. 25.4 倍真实市盈率现在值不值得买？靠着 Office（M365）和身份安全底座 60% 的高营业利润率，加上自研芯片、投资 Anthropic 50 亿美元对冲，现价 $439.91 已进入观察区（基准目标 $519，+18.0%），更舒服的重仓位置在 $390–$415。",
      ],
    },
    en: {
      title: "Read Microsoft (NASDAQ: MSFT) through three questions",
      points: [
        "Down 21.3% from its 52-week high, is MSFT a bargain or a trap? FY27 Q1 revenue rose +18.8% to $92.28B and newly broken-out Azure surged +48.2% to $33.17B—yet $10.0B (30.1% of Azure) came from OpenAI alone.",
        "How did Microsoft flip from net cash to -$41.9B net debt? FY27 CapEx is guided toward $170B alongside $71.0B in on-balance-sheet finance leases and $364.6B in uncommenced off-balance-sheet data-center leases, setting up a ~500 bps depreciation drag on gross margin.",
        "Is 25.4x Core TTM P/E (22.6x FY27E) attractive? Backed by M365's cash cow, Maia 300 custom silicon, and a $5B Anthropic hedge, $439.91 enters the watch zone (Base $519, +18.0%), with an ideal heavy-entry band at $390–$415.",
      ],
    },
  },
  zh: {
    title: "微软（MSFT）：3.28 万亿美元云端帝国的 OpenAI 浓度与租赁冰山",
    stance: "综合评分 80.0/100 的企业云软件霸主：Azure 单季暴涨 +48.2% 且核心市盈率回落至 22.6 倍，但须穿透 OpenAI 三成云占比与 3,646 亿美元表外租赁承诺——现价进入观察区，重仓等 $390–$415",
    blurb:
      "基于 2026 年 12 月 11 日收盘价 $439.91 与 2027 财年 Q1 财报（截至 2026-09-30），拆解微软四笔明账：① 922.8 亿美元收入怎么流向 459.2 亿美元营业利润；② 穿透三大暗雷（OpenAI 占 Azure 30.1% 与 72 亿美元应收、3,646 亿美元未起租租赁冰山与净负债转负、非经常性股权浮盈抬高账面利润）；③ 同台对比五大云与软件巨头；④ 悲观 $338 / 基准 $519 / 乐观 $649 目标价与四条撤退红线。",
  },
  en: {
    title: "Microsoft (MSFT): $3.28T Cloud Titan Caught Between OpenAI Concentration & a $365B Lease Iceberg",
    stance: "80.0/100 Gene Score enterprise leader: Azure jumped +48.2% and Core FY27E P/E sits at 22.6x, yet 30.1% OpenAI Azure share and $364.6B off-BS leases demand discipline—watch zone now, heavy buy at $390–$415",
    blurb:
      "Anchored to Dec 11's $439.91 close and FY27 Q1 Form 10-Q (ended Sep 30, 2026): full $92.28B → $45.92B operating income Sankey, red-team audit of OpenAI concentration, $364.6B uncommenced leases, GAAP-to-Core EPS bridge, 5-peer matrix, and Bear $338 / Base $519 / Bull $649 valuation.",
  },
  chapters: [
    {
      id: "verdict",
      released: true,
      layout: "thesis",
      source: "Microsoft FY27 Q1 Form 10-Q（截至 2026-09-30，2026-10-28 披露）；股价截至 2026-12-11 收盘 ($439.91，52 周 $349.20–$559.15)",
      zh: {
        title: "一页结论：评分 80.0 的企业软件之王，回撤 21% 后值不值得下手？",
        stance: "现价 $439.91 对应 2027 财年核心盈利 22.6 倍、2028 财年 20.0 倍——已进入左侧观察区，更稳的重仓击球点在 $390–$415",
        summary:
          "按 2026 年 12 月 11 日收盘价 $439.91（较 52 周高点 $559.15 回撤 -21.3%）计算，微软稀释总市值 3.276 万亿美元（稀释股本 74.46 亿股），加上 419 亿美元净债务后企业总价值 3.318 万亿美元。过去 12 个月账面市盈率 23.0 倍（每股 $19.15），但剔除 OpenAI 和 Anthropic 等股权浮盈后的真实核心市盈率为 25.4 倍（每股 $17.32），扣掉员工股权激励后的自由现金流倍数高达 68.9 倍（475 亿美元）。",
        points: [
          {
            judge: "核心判断一：Azure 单季狂飙 +48.2%，但三成收入绑在 OpenAI 一棵树上",
            contrast: {
              left: "$331.7 亿（+48.2%）",
              leftLabel: "FY27 Q1 Azure 首次独立披露收入",
              right: "$100 亿（占 30.1%）",
              rightLabel: "同期来自 OpenAI 的关联收入",
            },
            anchor:
              "2027 财年 Q1 微软把业务重组成“智能体与基础设施”（营收 768.0 亿美元，占 83.2%）和“设备与消费”（154.8 亿美元，占 16.8%）两大板块。Azure 指引 Q2 维持 49%–50% 固定汇率高增，但同期微软确认 OpenAI 收入 100 亿美元（占总营收 10.8%）、应收账款 72 亿美元（占总应收 11.6%）；12 月 11–12 日《华尔街日报》爆出 OpenAI 11 月企业收入落后季度目标 42%，令市场集中抛售。",
            so: "别只看 48.2% 的亮眼云增速——剔除 OpenAI 后，微软商业未履约订单（RPO）增速会从 +84% 直接掉到 +25%。",
          },
          {
            judge: "核心判断二：微软正在从“轻资产印钞机”变成“重资产算力电网”",
            contrast: {
              left: "$1,700 亿",
              leftLabel: "FY27 全年资本开支指引（含融资租赁）",
              right: "$3,646 亿",
              rightLabel: "表外未起租数据中心租赁承诺（同比 3.43 倍）",
            },
            anchor:
              "固定资产净值从 2022 财年的 744 亿美元膨胀 4.66 倍到 3,468 亿美元；账上现金 645 亿美元，减去 355 亿美元债务和 710 亿美元表内融资租赁，已转为净负债 -419 亿美元。Q1 折旧摊销跳涨 +44.2% 至 117.4 亿美元（占营收 12.7%），后续将爬向 15.5%–17.0%，带来约 5 个百分点的毛利率压力。",
            so: "过去 12 个月经营现金流高达 1,959 亿美元，但现金资本开支吃掉 1,359 亿美元，自由现金流缩至 600 亿美元——估值中枢必须下移来补偿重资产风险。",
          },
          {
            judge: "核心判断三：Office 现金牛 + 多模型对冲托底，重仓纪律锁定 $390–$415",
            contrast: {
              left: "$519（+18.0%）",
              leftLabel: "12 个月基准目标价（23 倍 FY28E 核心盈利）",
              right: "$390–$415",
              rightLabel: "理想重仓买入区（约 18–19 倍 FY28E）",
            },
            anchor:
              "即便 OpenAI 放缓，微软手握 M365 云（单季 277.8 亿美元，同比 +17.2%，付费 Copilot 超 3,000 万席）、E7 套装与 Agent 365（超 5,000 万企业智能体），并已用 50 亿美元入股 Anthropic（换取 300 亿美元 Azure 承诺）、推出 7 款自研 MAI 模型和 Maia 300 芯片（每瓦算力 +40%）主动去单一依赖。",
            so: "现价 $439.91 已具配置价值，可先建观察仓；若 OpenAI 噪音继续砸盘至 $390–$415，将是极具安全边际的重仓窗口。",
          },
        ],
        footnotes: [
          { id: "1", text: "市值核对（2026-12-11 收盘 $439.91）：基础股本 74.27 亿股，稀释股本 74.46 亿股 → 稀释市值 3.276 万亿美元；净债务 419 亿美元 → 企业总价值 3.318 万亿美元。" },
          { id: "2", text: "股息与股本纪律：季息 $0.98（年化 $3.92，股息率 0.89%）；Q1 员工股权激励 31.34 亿美元（仅占营收 3.40%），稀释总股本同比缩减 -0.27%。" },
        ],
      },
      en: {
        title: "One-Page Verdict: 80.0 Gene Score Enterprise Titan—Watch Zone After a 21% Pullback",
        stance: "At $439.91 (22.6x FY27E / 20.0x FY28E Core EPS), MSFT enters the watch zone—reserve heavy sizing for $390–$415",
        summary:
          "At Dec 11's $439.91 close (-21.3% from $559.15 high), Microsoft carries a $3.276T diluted market cap (7,446M shares) and $3.318T EV ($41.9B net debt). Trailing GAAP P/E is 23.0x ($19.15 EPS), but stripping OpenAI/Anthropic equity gains lifts Core TTM P/E to 25.4x ($17.32), while TTM FCF ex-SBC ($47.5B) trades at 68.9x.",
        points: [
          {
            judge: "Thesis #1: Azure surged +48.2% YoY, yet 30.1% hinges on OpenAI",
            contrast: {
              left: "$33.17B (+48.2%)",
              leftLabel: "FY27 Q1 standalone Azure revenue",
              right: "$10.0B (30.1% share)",
              rightLabel: "Q1 revenue booked from OpenAI",
            },
            anchor:
              "Under its new reporting structure, Agents & Infra ($76.80B, 83.2%) and Devices & Consumer ($15.48B, 16.8%) totaled $92.28B. Azure guides 49%–50% CC in Q2, but OpenAI represents $10.0B of Q1 sales (10.8% total) and $7.2B of receivables (11.6% AR); Dec 11–12 WSJ reports of a 42% November enterprise miss at OpenAI triggered the selloff.",
            so: "Look past headline +48.2% growth—excluding OpenAI, Commercial RPO growth drops from +84% to +25%.",
          },
          {
            judge: "Thesis #2: Capital intensity is turning software cash flows into a power utility",
            contrast: {
              left: "$170B",
              leftLabel: "FY27 CapEx guide (incl. finance leases)",
              right: "$364.6B",
              rightLabel: "Off-BS uncommenced leases (3.43x YoY)",
            },
            anchor:
              "Net PP&E expanded 4.66x from $74.4B (FY22) to $346.8B (FY27 Q1). Cash of $64.5B against $35.5B debt and $71.0B finance leases flipped net cash to -$41.9B net debt, while Q1 D&A surged +44.2% to $11.74B (12.7% of sales, heading toward 15.5%–17.0% and ~500 bps GM drag).",
            so: "With $135.9B cash CapEx absorbing most of $195.9B TTM OCF ($60.0B FCF), MSFT cannot command asset-light multiples.",
          },
          {
            judge: "Thesis #3: M365 cash cow & multi-model hedges anchor $519 Base ($390–$415 buy band)",
            contrast: {
              left: "$519 (+18.0%)",
              leftLabel: "12M Base target (23x FY28E Core + $12)",
              right: "$390–$415",
              rightLabel: "Ideal heavy-buy zone (~18–19x FY28E)",
            },
            anchor:
              "M365 Cloud ($27.78B, +17.2%, >30M paid Copilot seats), M365 E7 + Agent 365 (>50M agents), a $5B Anthropic stake ($30B Azure commit), 7 in-house MAI models, and Maia 300 (+40% tokens/W) actively de-risk OpenAI dependence.",
            so: "Start nibbling in the watch zone, and keep dry powder for $390–$415 if OpenAI headlines pressure the stock further.",
          },
        ],
        footnotes: [
          { id: "1", text: "Dec 11, 2026 close $439.91: Basic 7,427M shares, Diluted 7,446M ($3.276T cap), Net Debt $41.9B, EV $3.318T." },
          { id: "2", text: "Capital discipline: $0.98/qtr dividend ($3.92/yr, 0.89% yield); Q1 SBC $3.134B (3.40% of rev); diluted shares -0.27% YoY." },
        ],
      },
    },

    {
      id: "pnl-sankey",
      released: true,
      layout: "sankey",
      source: "Microsoft FY27 Q1 Form 10-Q 分部与产品线明细（截至 2026-09-30）",
      zh: {
        title: "FY27 Q1 收入与利润流向：新分部架构下 922.8 亿美元怎么变成 459.2 亿营利？",
        stance: "智能体与基础设施板块贡献 83.2% 营收和 88.3% 营业利润（营业利润率 52.8%），但基础设施成本飙涨 +34.9% 已拉低毛利率 2.4 个百分点",
        summary:
          "2027 财年 Q1 微软合并营收 922.8 亿美元（同比 +18.8%），其中智能体与基础设施 768.0 亿美元（+24.5%）、设备与消费 154.8 亿美元（-3.2%）。扣除营业成本 297.2 亿美元（+23.6%）后实现毛利 625.6 亿美元（毛利率 67.8%）；再扣除严控后的营业费用 166.4 亿美元（仅增 +6.2%），营业利润达到 459.2 亿美元（+21.0%，营业利润率高达 49.8%）。",
        sankey: {
          caption: "微软 FY27 Q1 收入与营业利润全流向（单位：亿美元；每格流入完全等于流出）",
          nodes: [
            { id: "agents", label: "智能体与基础设施", value: 767.95, display: "$768.0 亿", column: 0, tone: "core", sublabel: "+24.5% · 占 83.2%" },
            { id: "devices", label: "设备与消费", value: 154.84, display: "$154.8 亿", column: 0, tone: "neutral", sublabel: "-3.2% · 占 16.8%" },
            { id: "rev", label: "合并总营收", value: 922.79, display: "$922.8 亿", column: 1, tone: "core", sublabel: "同比 +18.8%" },
            { id: "cor", label: "营业成本", value: 297.2, display: "$297.2 亿", column: 2, tone: "cost", sublabel: "+23.6% · 折旧加速" },
            { id: "gp", label: "合并毛利", value: 625.59, display: "$625.6 亿", column: 2, tone: "profit", sublabel: "毛利率 67.8%" },
            { id: "opex", label: "研发与销管费用", value: 166.44, display: "$166.4 亿", column: 3, tone: "cost", sublabel: "仅增 +6.2% · 控费极严" },
            { id: "oi", label: "合并营业利润", value: 459.15, display: "$459.2 亿", column: 3, tone: "profit", sublabel: "营业利润率 49.8% (+21%)" },
          ],
          links: [
            { from: "agents", to: "rev", value: 767.95, tone: "core" },
            { from: "devices", to: "rev", value: 154.84, tone: "neutral" },
            { from: "rev", to: "cor", value: 297.2, tone: "cost" },
            { from: "rev", to: "gp", value: 625.59, tone: "profit" },
            { from: "gp", to: "opex", value: 166.44, tone: "cost" },
            { from: "gp", to: "oi", value: 459.15, tone: "profit" },
          ],
          callout: {
            title: "八大产品线全拆解（加总恰好等于 922.8 亿美元）",
            body: "Azure 云 331.7 亿（+48.2%，占 35.9%）+ M365 云 277.8 亿（+17.2%，占 30.1%）+ 办公与服务器许可 84.1 亿（-3.1%）+ 搜索广告 65.5 亿（+10.3%，剔除获客成本 +12%）+ Xbox 游戏 53.8 亿（-2.3%）+ 行业方案 53.4 亿（+9.1%）+ Windows 硬件 35.5 亿（-22.0%）+ 前沿与支持 21.1 亿（+4.3%）= 922.8 亿美元。",
            tone: "info",
          },
        },
      },
      en: {
        title: "FY27 Q1 P&L Sankey: How $92.28B Revenue Flows to $45.92B Operating Income",
        stance: "Agents & Infra generates 83.2% of sales and 88.3% of operating profit (52.8% OPM), yet +34.9% COGS inflation cut segment GM by 2.4 pts",
        summary:
          "FY27 Q1 revenue reached $92.28B (+18.8% YoY), split between Agents & Infra ($76.80B, +24.5%) and Devices & Consumer ($15.48B, -3.2%). After $29.72B COGS (+23.6%), gross profit hit $62.56B (67.8% GM); disciplined OpEx of $16.64B (+6.2%) drove $45.92B operating income (+21.0%, 49.8% OPM).",
        sankey: {
          caption: "Microsoft FY27 Q1 Revenue to Operating Income Flow ($B; exact tie-out)",
          nodes: [
            { id: "agents", label: "Agents & Infra", value: 767.95, display: "$76.80B", column: 0, tone: "core", sublabel: "+24.5% · 83.2%" },
            { id: "devices", label: "Devices & Consumer", value: 154.84, display: "$15.48B", column: 0, tone: "neutral", sublabel: "-3.2% · 16.8%" },
            { id: "rev", label: "Total Revenue", value: 922.79, display: "$92.28B", column: 1, tone: "core", sublabel: "+18.8% YoY" },
            { id: "cor", label: "Cost of Revenue", value: 297.2, display: "$29.72B", column: 2, tone: "cost", sublabel: "+23.6% · D&A drag" },
            { id: "gp", label: "Gross Profit", value: 625.59, display: "$62.56B", column: 2, tone: "profit", sublabel: "67.8% GM" },
            { id: "opex", label: "Operating Expenses", value: 166.44, display: "$16.64B", column: 3, tone: "cost", sublabel: "+6.2% · tight cost" },
            { id: "oi", label: "Operating Income", value: 459.15, display: "$45.92B", column: 3, tone: "profit", sublabel: "49.8% OPM (+21%)" },
          ],
          links: [
            { from: "agents", to: "rev", value: 767.95, tone: "core" },
            { from: "devices", to: "rev", value: 154.84, tone: "neutral" },
            { from: "rev", to: "cor", value: 297.2, tone: "cost" },
            { from: "rev", to: "gp", value: 625.59, tone: "profit" },
            { from: "gp", to: "opex", value: 166.44, tone: "cost" },
            { from: "gp", to: "oi", value: 459.15, tone: "profit" },
          ],
          callout: {
            title: "Eight-Line Product Breakdown (Sums Exactly to $92,279M)",
            body: "Azure $33.17B (+48.2%, 35.9%) + M365 Cloud $27.78B (+17.2%, 30.1%) + Prod/Server Lic $8.41B (-3.1%) + Search & Ads $6.55B (+10.3%, ex-TAC +12%) + Xbox $5.38B (-2.3%) + Industry Solutions $5.34B (+9.1%) + Windows OEM/Devices $3.55B (-22.0%) + Frontier/Support $2.11B (+4.3%) = $92.28B.",
            tone: "info",
          },
        },
      },
    },

    {
      id: "eps-bridge",
      released: true,
      layout: "bridge",
      source: "Microsoft FY26 Form 10-K 与 FY27 Q1 Form 10-Q 非经常性损益附注",
      zh: {
        title: "利润排雷：FY26 账面 EPS 暴涨 +31.6%，剥掉股权浮盈真实只涨 +17.1%",
        stance: "OpenAI 改制收益 65.3 亿美元、Anthropic 等股权浮盈 43.9 亿美元和衍生品收益 18.7 亿美元，把账面盈利凭空拔高了 $1.39/股",
        summary:
          "很多看盘软件直接拿 23.0 倍账面市盈率去和历史比，却忘了 2026 财年微软净利润里掺进了超过 127 亿美元的非经营性投资收益。把这些跟卖软件和卖云无关的账面浮盈一层层剥干净后，微软 2026 财年真实核心每股收益是 $16.56（同比 +17.1%），过去 12 个月真实核心每股收益为 $17.32（对应 25.4 倍市盈率）。",
        bridge: {
          caption: "微软 FY26 每股收益拆水：从账面 GAAP 到真实核心盈利（美元/股）",
          steps: [
            {
              label: "FY26 账面 GAAP 每股收益",
              value: 17.95,
              kind: "base",
              display: "$17.95",
              note: "账面同比大涨 +31.6%，但包含巨额股权改制与公允价值重估收益。",
            },
            {
              label: "− OpenAI 改制公益公司（PBC）一次性收益",
              value: 0.72,
              kind: "sub",
              display: "−$0.72",
              note: "税前 65.3 亿美元一次性会计重估，属于纸面收益而非经营现金流。",
            },
            {
              label: "− Anthropic 等股权公允价值浮盈",
              value: 0.47,
              kind: "sub",
              display: "−$0.47",
              note: "税前 43.91 亿美元（其中 Anthropic 贡献 32 亿美元），随一级市场估值波动。",
            },
            {
              label: "− 衍生品及其他非主业投资收益",
              value: 0.2,
              kind: "sub",
              display: "−$0.20",
              note: "税前 18.67 亿美元衍生品收益，不可当作常态软件利润外推。",
            },
            {
              label: "= FY26 真实核心每股收益（Core EPS）",
              value: 16.56,
              kind: "total",
              display: "$16.56",
              note: "真实经营同比 +17.1%；滚动至 FY27 Q1 过去 12 个月核心 EPS 为 $17.32（对应 25.4 倍）。",
            },
          ],
        },
        deepDives: [
          {
            tag: "利润拆水",
            prompt: "为什么看微软的估值不能直接看炒股软件上的 23 倍市盈率？",
            summary: "核心结论：微软早年押中 OpenAI 和 Anthropic，2026 财年光账面投资收益就超过 127 亿美元，把市盈率往下“压低”了 2.4 倍。",
            points: [
              {
                label: "三重纸面浮盈：全都没变成日常经营现金",
                value: "合计税前 127.9 亿美元",
                text: "包括 OpenAI 改制带来的 65.3 亿美元会计收益、以 Anthropic（32 亿美元）为主的 43.9 亿美元股权浮盈，以及 18.7 亿美元衍生品收益。",
              },
              {
                label: "真实增速还原：+31.6% 其实只是 +17.1%",
                value: "核心 EPS $16.56（TTM $17.32）",
                text: "剥掉投资浮盈后，微软主业依然稳健，但增速是扎实的中双位数（+17.1%），并不是表面上看起来的三成暴走。",
              },
              {
                label: "未来还有税局暗账：289 亿美元税务争议",
                value: "美国国税局转移定价争议",
                text: "2026 财年年报继续挂着 289 亿美元的美国国税局历史税务争议，虽然大概率通过长期谈判折中解决，但仍是资产负债表的潜在减项。",
              },
            ],
            more: {
              buttonLabel: "继续深挖：三口径市盈率与税务细目",
              title: "微软盈利口径核对与税局争议底账",
              intro: "估值时建议统一锚定剔除投资浮盈后的 Core EPS，避免被一级市场估值起落误导：",
              items: [
                { label: "TTM 账面 GAAP 市盈率", value: "23.0 倍（EPS $19.15）", note: "包含全部股权与改制浮盈，最容易产生“很便宜”的错觉" },
                { label: "TTM 剔除 OpenAI 口径", value: "24.4 倍（EPS $18.04）", note: "仍保留部分其他股权与衍生品收益" },
                { label: "TTM 真实核心市盈率", value: "25.4 倍（EPS $17.32）", note: "完全剥离非主业投资收益，最适合横向对比软件同行" },
                { label: "美国国税局（IRS）争议", value: "289 亿美元", note: "涉及历史海外利润转移定价，持续列示于 FY26 10-K 或有负债附注" },
              ],
            },
          },
        ],
      },
      en: {
        title: "Earnings Quality Bridge: Stripping $12.8B of Equity Gains From FY26 GAAP EPS",
        stance: "OpenAI PBC restructuring ($6.53B), equity gains ($4.39B, led by Anthropic's $3.2B), and derivatives ($1.87B) added ~$1.39/sh to FY26 EPS",
        summary:
          "Headline screeners show 23.0x trailing GAAP P/E, masking $12.79B of non-operating investment gains in FY26. Stripping these one-offs reveals FY26 Core EPS of $16.56 (+17.1% YoY vs. +31.6% GAAP) and TTM Core EPS of $17.32 (25.4x Core P/E).",
        bridge: {
          caption: "Microsoft FY26 EPS Bridge: Reported GAAP to Normalized Core EPS ($/share)",
          steps: [
            {
              label: "FY26 Reported GAAP EPS",
              value: 17.95,
              kind: "base",
              display: "$17.95",
              note: "+31.6% headline YoY growth inflated by non-operating equity revaluations.",
            },
            {
              label: "− OpenAI PBC Restructuring Gain",
              value: 0.72,
              kind: "sub",
              display: "−$0.72",
              note: "$6.53B pre-tax accounting gain from OpenAI's Public Benefit Corp conversion.",
            },
            {
              label: "− Equity Fair-Value Gains (Anthropic etc.)",
              value: 0.47,
              kind: "sub",
              display: "−$0.47",
              note: "$4.39B pre-tax (including $3.2B Anthropic mark-up); volatile non-cash income.",
            },
            {
              label: "− Derivatives & Other Non-Core Gains",
              value: 0.2,
              kind: "sub",
              display: "−$0.20",
              note: "$1.87B pre-tax derivative gains; exclude from recurring software valuation.",
            },
            {
              label: "= FY26 Normalized Core EPS",
              value: 16.56,
              kind: "total",
              display: "$16.56",
              note: "True core growth +17.1% YoY; TTM Core EPS through FY27 Q1 stands at $17.32 (25.4x).",
            },
          ],
        },
      },
    },

    {
      id: "risks-flow",
      released: true,
      layout: "flow",
      source: "Microsoft FY27 Q1 Form 10-Q（租赁与关联方附注）、WSJ 2026-12-11/12 报道",
      zh: {
        title: "三大暗礁与四重对冲：OpenAI 失速、租赁冰山与微软的后手",
        stance: "OpenAI 占 Azure 三成且表外挂着 3,646 亿美元租赁长约，但微软已经悄悄铺好 Anthropic、自研芯片与按用量收费三道防线",
        summary:
          "把微软当下最大的担忧摊开来看：一边是头号大客户 OpenAI 出现商业化降速苗头，另一边是未来几年刚性的数据中心折旧与租赁账单。决定微软未来两年是“估值修复”还是“利润率滑坡”，全看右侧对冲机制能否跑赢左侧拖累。",
        flow: {
          caption: "微软 2027 财年核心风险传导与管理层对冲防线",
          kickers: ["风险源头", "传导机制", "微软的对冲后手"],
          stages: [
            {
              title: "OpenAI 关联集中度与回款考验",
              badge: "头号风险",
              tone: "warn",
              bottleneck: "FY27 Q1 来自 OpenAI 收入达 100 亿美元（占 Azure 30.1%）、应收账款 72 亿美元（回款周期约 65 天）；12 月媒体爆出其 11 月企业收入落后目标 42%、ARR 停滞于 500 亿美元、GPT-6.2 Astra 在 GitHub 等平台用量骤降 95%。",
              catalyst: "微软商业未履约订单总额 6,770 亿美元（同比 +73%），但一旦剔除 OpenAI，订单增速会从 +84% 骤降至 +25%。",
              result: "微软以 50 亿美元入股 Anthropic 换取 300 亿美元 Azure 算力承诺，并推出 7 款自研 MAI 模型，主动削弱对单一模型商的绑定。",
              metric: "OpenAI 占 Azure 30.1% · 应收 $72 亿 · Anthropic 绑定 $300 亿云承诺。",
            },
            {
              title: "3,646 亿美元表外租赁冰山与折旧悬崖",
              badge: "利润率考验",
              tone: "warn",
              bottleneck: "表内融资租赁已跳升至 710 亿美元（让微软由净现金转为净负债 -419 亿美元），表外尚未起租的数据中心租赁承诺更同比暴涨 3.43 倍到 3,646 亿美元。",
              catalyst: "FY27 资本开支指引高达 1,700 亿美元，Q1 折旧摊销同比猛增 +44.2% 至 117.4 亿美元（占营收 12.7%），正朝 15.5%–17.0% 攀升。",
              result: "Maia 300 自研芯片实现每瓦算力提升 +40%，降低对英伟达显卡溢价的依赖；同时研发与销管费用增速死守在 +6.2%，硬扛约 5 个百分点的折旧压力。",
              metric: "表外租赁 $3,646 亿 · 折旧预计吃掉约 5 个百分点毛利率 · Maia 300 省电 +40%。",
            },
            {
              title: "软件席位从“按人头”转向“按智能体用量”",
              badge: "商业模式升级",
              tone: "mid",
              bottleneck: "如果 AI 帮企业裁掉 20% 员工，传统按人头卖的 Office 账号（M365）会面临席位萎缩。",
              catalyst: "微软借 Entra ID 企业身份权限底座，顺势推出高客单价 M365 E7 套装与 Agent 365 平台。",
              result: "M365 云单季稳增 +17.2% 至 277.8 亿美元，付费 Copilot 突破 3,000 万席、企业智能体突破 5,000 万个，把“少雇人”转化为“多买智能体算力”。",
              metric: "M365 云 $277.8 亿 (+17.2%) · Copilot >3,000 万席 · Agent >5,000 万个。",
            },
          ],
        },
        deepDives: [
          {
            tag: "租赁冰山",
            prompt: "3,646 亿美元的“表外未起租租赁”到底是什么？会不会把微软拖垮？",
            summary: "核心结论：这是微软签好合同、但机房还没建完交钥匙的数据中心长期租约；它不会让微软破产，但会在未来 3–5 年变成刚性折旧和租金，锁死自由现金流弹性。",
            points: [
              {
                label: "为什么资产负债表上现在看不到它？",
                value: "机房未交付前只记在附注",
                text: "按会计准则，数据中心在动工建设阶段还没移交给微软使用，因此 3,646 亿美元暂时只写在财报附注里；一旦交钥匙通电，就会立刻搬进资产负债表变成负债和折旧。",
              },
              {
                label: "账面现金结构已经发生质变",
                value: "净现金转净负债 -419 亿美元",
                text: "目前表内融资租赁已经高达 710 亿美元，加上 355 亿美元传统债券，已经超过了账上 645 亿美元现金；微软不再是以前那个“躺着数钱的轻资产软件公司”。",
              },
              {
                label: "为什么又不必过度恐慌违约？",
                value: "年化经营现金流近 2,000 亿美元",
                text: "微软过去 12 个月经营现金流高达 1,959 亿美元，M365 和企业身份底座是极稳的印钞机；真正受影响的是估值倍数上限（从 35 倍软件股向 22–25 倍科技基建股回归），而非偿债安全。",
              },
            ],
            more: {
              buttonLabel: "继续深挖：微软资产负债与现金流底账",
              title: "微软重资产化核心数据对照（截至 FY27 Q1）",
              intro: "用四组硬数字看清微软从轻资产软件迈向重资产算力基建的完整轨迹：",
              items: [
                { label: "固定资产净值膨胀", value: "744 亿 → 3,468 亿美元", note: "FY22 至 FY27 Q1 累计放大 4.66 倍" },
                { label: "表内现金与负债", value: "现金 645 亿 vs 债 355 亿 + 租赁 710 亿", note: "净负债 -419 亿美元，历史性告别净现金状态" },
                { label: "表外未起租租赁承诺", value: "3,646 亿美元（同比 3.43 倍）", note: "交钥匙后将分批转入表内，锁定未来多年折旧斜率" },
                { label: "过去 12 个月现金流", value: "OCF 1,959 亿 − 现金 CapEx 1,359 亿 = FCF 600 亿", note: "再扣员工股权激励后 FCF 为 475 亿美元（对应 68.9 倍）" },
              ],
            },
          },
        ],
      },
      en: {
        title: "Three Red Flags & Hedging Playbook: OpenAI Concentration vs. Lease Iceberg",
        stance: "OpenAI drives 30.1% of Azure and $364.6B in off-BS leases loom, yet Anthropic, MAI models, and Maia 300 cushion the blow",
        summary:
          "Microsoft's risk-reward turns on a tug-of-war: near-term OpenAI demand jitters and fixed data-center depreciation on one side versus M365's agent monetization and multi-model hedging on the other.",
        flow: {
          caption: "FY27 Core Risks, Transmission & Management Hedges",
          kickers: ["Risk Source", "Transmission", "Microsoft's Hedge"],
          stages: [
            {
              title: "OpenAI Concentration & Receivables Watch",
              badge: "Top Risk",
              tone: "warn",
              bottleneck: "OpenAI generated $10.0B in FY27 Q1 (30.1% of Azure) with $7.2B AR (~65d DSO); Dec 11–12 WSJ reports flagged a 42% Nov enterprise miss, stalled $50B ARR, and a 95% drop in GPT-6.2 Astra usage at key coding venues.",
              catalyst: "Total Commercial RPO stands at $677B (+73%), but ex-OpenAI RPO growth falls from +84% to +25%.",
              result: "A $5B Anthropic stake ($30B Azure commit) plus 7 proprietary MAI models diversify model risk across Azure.",
              metric: "30.1% of Azure · $7.2B AR · $30B Anthropic Azure commitment.",
            },
            {
              title: "$364.6B Uncommenced Lease Iceberg & Depreciation Cliff",
              badge: "Margin Test",
              tone: "warn",
              bottleneck: "On-BS finance leases reached $71.0B (pushing net debt to -$41.9B), while off-BS uncommenced leases surged 3.43x YoY to $364.6B.",
              catalyst: "FY27 CapEx guidance of $170B lifts D&A (+44.2% to $11.74B, 12.7% of rev) toward 15.5%–17.0% (~500 bps GM drag).",
              result: "Maia 300 custom silicon (+40% tokens/W) curbs merchant GPU tax while tight OpEx (+6.2%) defends operating margins.",
              metric: "$364.6B off-BS leases · ~500 bps GM drag · Maia 300 +40% perf/W.",
            },
            {
              title: "Per-Seat to Per-Agent Enterprise Transition",
              badge: "Business Model",
              tone: "mid",
              bottleneck: "AI productivity threatens legacy per-seat Office growth if enterprises trim white-collar headcount.",
              catalyst: "Anchored by Entra ID identity lock-in, Microsoft rolled out M365 E7 and Agent 365 metered governance.",
              result: "M365 Cloud grew +17.2% to $27.78B with >30M paid Copilot seats and >50M active enterprise agents.",
              metric: "M365 Cloud $27.78B (+17.2%) · >30M Copilot · >50M agents.",
            },
          ],
        },
      },
    },

    {
      id: "peers-sheet",
      released: true,
      layout: "sheet",
      source: "2026-12-11 美股收盘价与各公司最新季报口径汇总",
      zh: {
        title: "五大云与软件巨头横评：微软的 46.8% 营业利润率值多少溢价？",
        stance: "谷歌更便宜（14.0 倍）、亚马逊增速稳，但微软以近 50% 的营业利润率和最低的资本开支现金消耗比守住企业软件质量第一梯队",
        summary:
          "把微软放进 2026 年 12 月 11 日的五大云与企业软件阵营里比较：它既不像甲骨文那样资本开支远超经营现金流（174.1%）导致股价腰斩 -61.2%，也没有像纯软件商 Salesforce 那样陷入低增速泥潭。",
        sheet: {
          caption: "2026-12-11 全球五大云与软件巨头财务质量与估值对比",
          kpis: [
            { label: "微软核心市盈率", value: "25.4 倍", note: "账面 23.0 倍 · 2027 财年预期 22.6 倍", tone: "neutral" },
            { label: "常态营业利润率", value: "46.8%", note: "FY27 Q1 单季高达 49.8%，冠绝五强", tone: "good" },
            { label: "资本开支 / 经营现金流", value: "63.4%", note: "远稳健于甲骨文的 174.1%", tone: "good" },
            { label: "员工股权激励占比", value: "3.40%", note: "极其克制，稀释股本同比缩减 -0.27%", tone: "good" },
          ],
          headers: ["现价 / 总市值", "市盈率", "营业利润率", "核心特征与对比结论"],
          rows: [
            {
              label: "微软 (MSFT)",
              badge: "本文标的",
              tone: "info",
              cells: [
                { text: "$439.91 / $3.276 万亿", align: "right" },
                { text: "23.0x 账面 / 25.4x 核心", tone: "neutral", align: "right" },
                { text: "46.8% (Q1 49.8%)", tone: "good", align: "right" },
                { text: "利润率最高、控费最严；资本开支占 OCF 63.4%，OpenAI 集中度为主要折价项", align: "left" },
              ],
            },
            {
              label: "谷歌 (GOOGL)",
              cells: [
                { text: "$268.85 / $3.412 万亿", align: "right" },
                { text: "14.0x", tone: "good", align: "right" },
                { text: "32.0%", tone: "good", align: "right" },
                { text: "自研 TPU 全栈优势强、估值最低，但含非经营股权浮盈干扰", align: "left" },
              ],
            },
            {
              label: "亚马逊 (AMZN)",
              cells: [
                { text: "$252.39 / $2.813 万亿", align: "right" },
                { text: "20.4x", tone: "good", align: "right" },
                { text: "11.2%", tone: "neutral", align: "right" },
                { text: "AWS 体量最大且有零售底座，但资本开支规模居云巨头之首", align: "left" },
              ],
            },
            {
              label: "甲骨文 (ORCL)",
              cells: [
                { text: "$97.18 (-61.2%)", align: "right" },
                { text: "15.2x", tone: "warn", align: "right" },
                { text: "重债承压", tone: "bad", align: "right" },
                { text: "资本开支/OCF 高达 174.1%，过度押注单一算力客户导致股价深跌", align: "left" },
              ],
            },
            {
              label: "Salesforce (CRM)",
              cells: [
                { text: "$164.55", align: "right" },
                { text: "14.6x", tone: "neutral", align: "right" },
                { text: "毛利 77.7%", tone: "good", align: "right" },
                { text: "纯 SaaS 席位受 AI 挤压估值压至 14.6 倍，凸显微软拥有底座的优势", align: "left" },
              ],
            },
          ],
        },
      },
      en: {
        title: "Five-Peer Cloud & Software Comp: Why 46.8% OPM Commands a Quality Floor",
        stance: "Alphabet trades cheaper (14.0x) and Amazon scales retail, yet Microsoft pairs industry-leading 46.8% OPM with far healthier CapEx/OCF than Oracle",
        summary:
          "At Dec 11, 2026 closes, Microsoft sits between hyperscale infrastructure discipline and pure-play SaaS pressure—avoiding Oracle's 174.1% CapEx/OCF leverage trap and Salesforce's seat-compression multiple.",
        sheet: {
          caption: "Big-5 Cloud & Enterprise Software Comparison (Dec 11, 2026 Close)",
          kpis: [
            { label: "Core TTM P/E", value: "25.4x", note: "23.0x GAAP · 22.6x FY27E Core", tone: "neutral" },
            { label: "Operating Margin", value: "46.8%", note: "49.8% in FY27 Q1 — highest in group", tone: "good" },
            { label: "CapEx / OCF", value: "63.4%", note: "Far healthier than Oracle's 174.1%", tone: "good" },
            { label: "SBC Discipline", value: "3.40%", note: "Diluted share count -0.27% YoY", tone: "good" },
          ],
          headers: ["Spot / Cap", "P/E", "Margin", "Key Differentiator"],
          rows: [
            {
              label: "Microsoft (MSFT)",
              badge: "Focus",
              tone: "info",
              cells: [
                { text: "$439.91 / $3.276T", align: "right" },
                { text: "23.0x GAAP / 25.4x Core", tone: "neutral", align: "right" },
                { text: "46.8% OPM", tone: "good", align: "right" },
                { text: "Top profitability & OpEx control; 63.4% CapEx/OCF; OpenAI overhang", align: "left" },
              ],
            },
            {
              label: "Alphabet (GOOGL)",
              cells: [
                { text: "$268.85 / $3.412T", align: "right" },
                { text: "14.0x", tone: "good", align: "right" },
                { text: "32.0% OPM", tone: "good", align: "right" },
                { text: "Strongest custom TPU stack and lowest headline P/E (aided by equity gains)", align: "left" },
              ],
            },
            {
              label: "Amazon (AMZN)",
              cells: [
                { text: "$252.39 / $2.813T", align: "right" },
                { text: "20.4x", tone: "good", align: "right" },
                { text: "11.2% OPM", tone: "neutral", align: "right" },
                { text: "Largest AWS scale + retail flywheel, highest gross CapEx spend", align: "left" },
              ],
            },
            {
              label: "Oracle (ORCL)",
              cells: [
                { text: "$97.18 (-61.2%)", align: "right" },
                { text: "15.2x", tone: "warn", align: "right" },
                { text: "Levered", tone: "bad", align: "right" },
                { text: "174.1% CapEx/OCF over-extension triggered severe multiple derating", align: "left" },
              ],
            },
            {
              label: "Salesforce (CRM)",
              cells: [
                { text: "$164.55", align: "right" },
                { text: "14.6x", tone: "neutral", align: "right" },
                { text: "77.7% GM", tone: "good", align: "right" },
                { text: "Pure-play SaaS seat pressure highlights value of MSFT's cloud + identity stack", align: "left" },
              ],
            },
          ],
        },
      },
    },

    {
      id: "valuation",
      released: true,
      layout: "scenarios",
      source: "Microsoft FY27E/FY28E 核心盈利模型（锚定 2026-12-11 收盘价 $439.91）",
      zh: {
        title: "三情景目标价（$338 / $519 / $649）与四条止损撤退红线",
        stance: "基准情景看 $519（+18.0%），现价已具备配置吸引力；但若 OpenAI 噪音砸出 $390–$415 坑位，盈亏比将彻底拉满",
        summary:
          "按剔除股权浮盈后的真实核心盈利推演：2027 财年核心每股收益预计 $19.49（现价 22.6 倍），2028 财年 $22.05（20.0 倍）。给主业 23 倍市盈率，加上折价后的 AI 股权投资每股 $12，得出 12 个月基准目标价 $519（+18.0%）。",
        scenarios: {
          caption: "微软 12 个月三情景目标价标尺（锚定 2026-12-11 收盘 $439.91）",
          cards: [
            {
              tag: "乐观情景",
              title: "Azure 持续 45%+ 高增 + Copilot 与 Agent 365 放量 + 估值回升 26 倍",
              headline: "$649.00 / 股",
              tone: "bull",
              range: { min: 610, max: 670, scaleMax: 700, baseline: 439.91, baselineLabel: "现价 $439.91", unit: "$" },
              metrics: [
                { label: "目标价 / 空间", value: "$649 (+47.5%)" },
                { label: "估值算式", value: "$24.20 × 26 倍 + $20 股权" },
                { label: "核心催化", value: "非 OpenAI 云需求爆发" },
              ],
              premise: "Anthropic 与企业级 AI 工作负载填满算力，Maia 300 有效稳住毛利率，M365 E7 带动单客收入跃升。",
              verdict: "重夺 26 倍高质量科技复合增速溢价，股价创历史新高。",
            },
            {
              tag: "基准情景",
              title: "OpenAI 增速温和换挡 + M365 稳健托底 + 折旧消化后守住 23 倍",
              headline: "$519.00 / 股",
              tone: "base",
              range: { min: 495, max: 540, scaleMax: 700, baseline: 439.91, baselineLabel: "现价 $439.91", unit: "$" },
              metrics: [
                { label: "目标价 / 空间", value: "$519 (+18.0%)" },
                { label: "估值算式", value: "$22.05 × 23 倍 + $12 股权" },
                { label: "重仓击球区", value: "$390–$415" },
              ],
              premise: "FY27E 核心 EPS $19.49、FY28E $22.05，Azure 增速平滑过渡至 35%–40%，营业利润率在折旧高峰期仍稳守 45% 以上。",
              verdict: "现价具备稳健双位数回报，回调至 $390–$415 可果断重仓。",
            },
            {
              tag: "悲观情景",
              title: "OpenAI 商业化崩盘引发算力空置 + 折旧击穿利润率至 43% 下方",
              headline: "$338.00 / 股",
              tone: "bear",
              range: { min: 315, max: 360, scaleMax: 700, baseline: 439.91, baselineLabel: "现价 $439.91", unit: "$" },
              metrics: [
                { label: "目标价 / 空间", value: "$338 (-23.2%)" },
                { label: "估值算式", value: "$18.80 × 18 倍 + $0 股权" },
                { label: "最大风险", value: "大客户减值 + 估值杀至 18 倍" },
              ],
              premise: "OpenAI 出现大规模违约或资产减值，叠加 3,646 亿美元租赁刚性折旧压垮自由现金流，市场把股权投资归零估值。",
              verdict: "一旦触发下方四条撤退红线，必须果断降仓，严禁无底线摊平。",
            },
          ],
          gauges: {
            title: "必须死守的 4 条撤退红线（触发即重估逻辑）",
            items: [
              { index: "01", label: "Azure 失速红线", signal: "Azure 固定汇率增速跌破 35%，且剔除 OpenAI 后的商业订单（RPO）增速跌破 15%" },
              { index: "02", label: "利润率与现金流失守", signal: "合并营业利润率连续 2 个季度跌破 43%，或 FY27 全年自由现金流转负" },
              { index: "03", label: "OpenAI 信用与减值警报", signal: "OpenAI 应收账款周转天数突破 90 天，或微软计提超 50 亿美元关联资产减值" },
              { index: "04", label: "M365 现金牛底座动摇", signal: "M365 云营收同比增速跌破 11%，说明按智能体收费未能对冲席位缩减" },
            ],
          },
        },
        deepDives: [
          {
            tag: "估值纪律",
            prompt: "为什么基准价看 $519（+18%），却建议重仓等到 $390–$415？",
            summary: "核心结论：悲观情景下微软有 -23.2%（$338）的回撤风险，现价 $439.91 的上行与下行空间大约 1 比 1.3，只有等回踩 $390–$415，赔率才会翻正到 2.5 比 1 以上。",
            points: [
              {
                label: "现价赔率：适合先买观察仓，不适合一把梭哈",
                value: "+18.0% 上行 vs -23.2% 下行",
                text: "22.6 倍明年核心市盈率已经比过去五年均值便宜，但短期 OpenAI 新闻面和年底折旧担忧还没出清，容易出现情绪二次下杀。",
              },
              {
                label: "为什么 $390–$415 是黄金击球区？",
                value: "对应 FY28E 17.7–18.8 倍",
                text: "跌到 $400 附近时，即便把 OpenAI 股权按零算，单靠主业就能给到接近 30% 的基准修复空间，而向下到悲观线 $338 只剩约 15% 缓冲。",
              },
              {
                label: "持仓纪律：用四条硬指标防“温水煮青蛙”",
                value: "紧盯 35% 云增速 / 43% 营利率 / 90 天回款",
                text: "只要 Azure 剔除 OpenAI 后需求扎实、M365 守住 11%+ 增速，任何情绪杀跌都是送筹码；反之若触发红线则立刻止损。",
              },
            ],
            more: {
              buttonLabel: "继续深挖：FY27E–FY28E 估值三情景底表",
              title: "微软 12 个月三情景估值参数核对",
              intro: "全部情景均基于剔除一次性投资浮盈后的核心每股收益（Core EPS）：",
              items: [
                { label: "悲观情景（$338 / -23.2%）", value: "FY28E $18.80 × 18 倍 + $0", note: "假设 OpenAI 违约冲击算力利用率，投资组合按零计价" },
                { label: "基准情景（$519 / +18.0%）", value: "FY28E $22.05 × 23 倍 + $12", note: "主业稳健消化折旧，AI 股权折价按每股 $12 计入" },
                { label: "乐观情景（$649 / +47.5%）", value: "FY28E $24.20 × 26 倍 + $20", note: "Agent 365 与多模型云需求共振，恢复高质量成长溢价" },
                { label: "操作区间", value: "观察区 $435–$445 / 重仓区 $390–$415", note: "严守四条撤退红线，不赌单边消息面" },
              ],
            },
          },
        ],
      },
      en: {
        title: "Three-Scenario Target ($338 / $519 / $649) & Four Exit Triggers",
        stance: "Base $519 (+18.0%) puts $439.91 in the watch zone, while $390–$415 restores a >2.5:1 risk-reward skew",
        summary:
          "Modeling normalized Core EPS of $19.49 (FY27E, 22.6x) and $22.05 (FY28E, 20.0x): applying 23x to core earnings plus $12/sh discounted equity stakes yields a $519 Base target (+18.0%).",
        scenarios: {
          caption: "Microsoft 12M Target Price Ruler (vs. Dec 11, 2026 close $439.91)",
          cards: [
            {
              tag: "Bull Case",
              title: "45%+ Azure durability + Agent 365 monetization + 26x re-rating",
              headline: "$649.00 / sh",
              tone: "bull",
              range: { min: 610, max: 670, scaleMax: 700, baseline: 439.91, baselineLabel: "Spot $439.91", unit: "$" },
              metrics: [
                { label: "Target / Upside", value: "$649 (+47.5%)" },
                { label: "Formula", value: "$24.20 × 26x + $20 stakes" },
                { label: "Key Catalyst", value: "Broad non-OpenAI AI demand" },
              ],
              premise: "Anthropic and enterprise workloads fill capacity, Maia 300 stabilizes GM, and M365 E7 drives ARPU expansion.",
              verdict: "Reclaims a 26x compounder multiple and sets fresh highs.",
            },
            {
              tag: "Base Case",
              title: "Smooth OpenAI normalization + M365 floor + 23x Core multiple",
              headline: "$519.00 / sh",
              tone: "base",
              range: { min: 495, max: 540, scaleMax: 700, baseline: 439.91, baselineLabel: "Spot $439.91", unit: "$" },
              metrics: [
                { label: "Target / Upside", value: "$519 (+18.0%)" },
                { label: "Formula", value: "$22.05 × 23x + $12 stakes" },
                { label: "Heavy Buy Zone", value: "$390–$415" },
              ],
              premise: "FY27E Core EPS $19.49 and FY28E $22.05 as Azure moderates to 35%–40% and OPM holds >45% through depreciation.",
              verdict: "Attractive double-digit return from here; scale aggressively at $390–$415.",
            },
            {
              tag: "Bear Case",
              title: "OpenAI distress + idle compute + OPM breaks below 43%",
              headline: "$338.00 / sh",
              tone: "bear",
              range: { min: 315, max: 360, scaleMax: 700, baseline: 439.91, baselineLabel: "Spot $439.91", unit: "$" },
              metrics: [
                { label: "Target / Downside", value: "$338 (-23.2%)" },
                { label: "Formula", value: "$18.80 × 18x + $0 stakes" },
                { label: "Core Shock", value: "Impairment + 18x de-rating" },
              ],
              premise: "OpenAI impairments combine with rigid $364.6B lease depreciation to compress FCF and zero out equity stake credit.",
              verdict: "Respect the four hard exit triggers below rather than averaging down blindly.",
            },
          ],
          gauges: {
            title: "4 Hard Exit Triggers (Thesis-Break Signals)",
            items: [
              { index: "01", label: "Azure & RPO Stall", signal: "Azure CC growth drops <35% AND ex-OpenAI Commercial RPO falls <15%" },
              { index: "02", label: "Margin & FCF Breach", signal: "Consolidated OPM <43% for two consecutive quarters OR negative FY27 FCF" },
              { index: "03", label: "OpenAI Credit Stress", signal: "OpenAI AR DSO exceeds 90 days OR related-party asset impairment exceeds $5B" },
              { index: "04", label: "M365 Cash Cow Erosion", signal: "M365 Cloud YoY growth slips below 11%, signaling seat compression outweighs agent uplift" },
            ],
          },
        },
      },
    },
  ],
};
