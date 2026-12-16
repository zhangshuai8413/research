import type { Book } from "../types";

export const usH2Book: Book = {
  id: "us-h2",
  shelf: "allocation",
  updated: "2026-12-09",
  frame: {
    zh: {
      title: "读《美股 2026 H2 复盘与 AI 见底路线图》先抓这三问",
      points: [
        "10/6 标普触及 7,844.52 高点后，为何短短两个月出现 SPX -12%、纳指 QQQ -19.8%、费城半导体 SOX -35% 至 -37% 的深蹲？",
        "是 AI 叙事破灭，还是再通胀（CPI 3.7% / Brent $92）、$7,000 亿–$8,000 亿 CapEx 折旧潮与 Neocloud 私人信贷风险五大约束共振？",
        "五层见底信号走到第几步，2027 年标普 7,800–8,700 目标背后 Bear / Base / Bull 三情景怎么走？",
      ],
    },
    en: {
      title: "Read the US Market H2 2026 & AI Bottoming Roadmap through three questions",
      points: [
        "After SPX peaked at 7,844.52 on Oct 6, why did SPX drop -12%, QQQ -19.8%, and SOX -35% to -37% in two months?",
        "Is AI broken—or are 5 macro/credit constraints (3.7% CPI, $700B–$800B CapEx D&A, OpenAI $50B ARR miss, SaaSpocalypse, tax-loss selling) colliding?",
        "Where do we stand across the 5-layer bottoming checklist, and how do 2027 SPX scenarios frame 6,300–8,800?",
      ],
    },
  },
  zh: {
    title: "美股 2026 H2 复盘与 AI 见底路线图：SOX -37% 后的五层出清信号",
    stance: "结构性牛市的中期压力测试：SPX 7,257（17.5x）已低于 5 年均值 19.7x，2027 年大行一致看涨 7,800–8,700，重点盯住 5% 美债与信贷拐点",
    blurb:
      "基于 2026-12-08 收盘（SPX 7,257.08、QQQ $649.69、Nasdaq 24,026.11、VIX 21.83、10Y 美债 5.01%）：复盘 10 月至今跨板块回撤烈度（SOX -35%~-37% vs 软件 IGV -4.5%~-6.5%），拆解再通胀、$7,000–$8,000 亿 CapEx 折旧与 Oracle/Neocloud 信贷五大压制，并构建五层见底路线图与 2027 标普三情景。",
  },
  en: {
    title: "US Market H2 2026 Review & AI Bottoming Roadmap: After SOX's -37% Reset",
    stance: "Mid-cycle stress test, not an AI bust: SPX at 7,257 (17.5x vs. 19.7x 5Y avg) sets up 2027 Street targets of 7,800–8,700 once 5% UST cools",
    blurb:
      "Anchored to Dec 8 closes (SPX 7,257.08, QQQ $649.69, Nasdaq 24,026.11, VIX 21.83, 10Y UST 5.01%): maps H2 drawdowns across SOX (-37%), QQQ (-19.8%), and IGV (-6.5%), dissects 5 macro/AI credit constraints, and lays out a 5-layer bottoming framework plus 2027 SPX scenarios.",
  },
  chapters: [
    {
      id: "drawdown-verdict",
      released: true,
      layout: "thesis",
      source: "2026-12-08 美股收盘数据（SPX 7,257.08、QQQ $649.69、VIX 21.83、10Y 美债 5.01%）及 H2 板块回撤统计",
      zh: {
        title: "H2 复盘总论：芯片杀回 15x、标普跌破五年均值 17.5x，真摔还是假摔？",
        stance: "非基本面崩塌，而是 5.01% 美债利率 + $8,000 亿 CapEx 折旧焦虑 + 税损抛售驱动的估值去泡沫",
        summary:
          "自 2026 年 10 月 6 日标普 500 见顶 7,844.52 以来，美股经历了一轮精准打击高 Beta AI 硬件的剧烈清洗：标普最大回撤 -11.6% 至 -12%，纳指 QQQ 于 11 月 20 日最大回撤 -19.8%，费城半导体 SOX 更是深挫 -35% 至 -37%（前瞻估值杀至 ~15x）。与此同时，SPX 17.5x 已明显低于 5 年均值（19.7x）与 10 年均值（19.1x）。",
        points: [
          {
            judge: "复盘一：硬件杀成 15x，反而是软件（IGV -4.5%~-6.5%）最抗跌",
            contrast: {
              left: "SOX -35% 至 -37%",
              leftLabel: "半导体设备/算力估值压回 ~15x",
              right: "IGV -4.5% 至 -6.5%",
              rightLabel: "经历年初 SaaSpocalypse 后率先止跌",
            },
            anchor:
              "本轮 H2 调整高度集中在算力与存储硬件链条，VIX 升至 21.83，10Y 美债冲破 5.01%；而年初先跌透的软件板块（IGV）回撤仅 -4.5% 至 -6.5%，展现资金高低切换。",
            so: "半导体 15x 估值已充分计价明年增速放缓担忧，不再适合在 12 月税损季恐慌割肉。",
          },
          {
            judge: "复盘二：12 月 4 日 NVDA 10-Q 延迟与年底税损抛售放大短期踩踏",
            contrast: {
              left: "12/4 10-Q 延迟扰动",
              leftLabel: "叠加机构年底 Tax-Loss Harvesting",
              right: "17.5x vs 19.7x (5Y)",
              rightLabel: "SPX 估值较 5 年均值折价 2.2x",
            },
            anchor:
              "在 QQQ 回撤近 20%、投资者锁定年内亏损抵税的 12 月窗口，任何风吹草动（如 12/4 NVDA 10-Q 延迟披露细节）都会被杠杆平仓放大，但标普整体估值已回落至历史折价带。",
            so: "年底流动性踩踏往往构筑次年 Q1 反弹的左侧情绪低点。",
          },
          {
            judge: "复盘三：华尔街 2027 年共识依然看多至 7,800–8,700",
            contrast: {
              left: "GS / MS: 8,700",
              leftLabel: "高盛 $415 EPS · 大摩 $420 EPS",
              right: "JPM 8,200 / BofA 7,800",
              rightLabel: "摩根大通 $430 EPS · 美银 $420 EPS",
            },
            anchor:
              "四大顶级卖方对 2027 年标普 EPS 一致落在 $415–$430，对应目标位在 7,800–8,700 之间，核心分歧仅在于 5% 利率下估值倍数能给到 18.5x 还是 20.5x。",
            so: "只要 AI 商业化未证伪，7,257 点具备向上 +7% 至 +20% 的指数级修复基础。",
          },
        ],
      },
      en: {
        title: "H2 Review: SOX at 15x & SPX at 17.5x—Valuation Reset, Not AI Collapse",
        stance: "Driven by 5.01% UST yields, $700B–$800B CapEx depreciation fears, and tax-loss selling—leaving SPX 2.2x below its 19.7x 5Y average",
        summary:
          "Since SPX peaked at 7,844.52 on Oct 6, 2026, markets staged a sharp hardware de-rating: SPX fell -11.6% to -12%, QQQ dropped -19.8% into Nov 20, and SOX tumbled -35% to -37% (~15x forward P/E). At 7,257.08, SPX trades at 17.5x—well below its 5Y (19.7x) and 10Y (19.1x) averages.",
        points: [
          {
            judge: "Takeaway #1: Semiconductors took the brunt (-37%) while software (IGV -6.5%) held firm",
            contrast: {
              left: "SOX -35% to -37%",
              leftLabel: "Reset back toward ~15x forward P/E",
              right: "IGV -4.5% to -6.5%",
              rightLabel: "Resilient after early-year SaaSpocalypse",
            },
            anchor:
              "With VIX at 21.83 and 10Y UST hitting 5.01%, H2 selling targeted crowded AI silicon while previouslywashed-out software held up.",
            so: "15x semiconductor valuations already bake in deceleration fears.",
          },
          {
            judge: "Takeaway #2: Dec 4 NVDA 10-Q delay & tax-loss harvesting amplified December selling",
            contrast: {
              left: "Dec 4 10-Q Delay",
              leftLabel: "Collided with year-end tax-loss selling",
              right: "17.5x vs. 19.7x (5Y)",
              rightLabel: "SPX trades 2.2x below 5-year norm",
            },
            anchor:
              "Tax-loss harvesting in December mechanically magnifies negative headlines, creating classic oversold sentiment.",
            so: "Late-December liquidity pressure historically sets up Q1 mean reversion.",
          },
          {
            judge: "Takeaway #3: Street 2027 SPX targets cluster at 7,800–8,700 ($415–$430 EPS)",
            contrast: {
              left: "GS / MS: 8,700",
              leftLabel: "GS $415 EPS · MS $420 EPS",
              right: "JPM 8,200 / BofA 7,800",
              rightLabel: "JPM $430 EPS · BofA $420 EPS",
            },
            anchor:
              "Major banks converge on $415–$430 2027 EPS, disagreeing mostly on whether 5% rates cap multiples at 18.5x or allow 20.5x.",
            so: "From 7,257, index-level upside remains +7% to +20% once rate volatility cools.",
          },
        ],
      },
    },

    {
      id: "five-constraints",
      released: true,
      layout: "sheet",
      source: "H2 2026 压制美股与 AI 板块的五大宏观、资本开支与信贷约束拆解",
      zh: {
        title: "五大压制约束：从 3.7% 再通胀到 $8,000 亿 折旧与 Neocloud 信贷",
        stance: "压垮算力估值的不是需求消失，而是“加息再通胀 + 折旧海啸 + AI 应用货币化滞后”的三重挤压",
        summary:
          "为什么台积电营收暴增 +63.5% 美股算力却在 H2 暴跌？因为五大硬约束同时发力：再通胀倒逼沃什加息、$7,000 亿–$8,000 亿 资本开支引发 2027–2029 折旧潮担忧、OpenAI ~$500 亿 ARR（较原计划低 20%）与 Oracle CDS/Neocloud 私人信贷风险暴露、SaaSpocalypse 余波以及年底税损抛售。",
        sheet: {
          caption: "2026 H2 美股与 AI 板块五大核心约束矩阵",
          kpis: [
            { label: "再通胀读数", value: "CPI ~3.7%", note: "Core PCE ~3.3% · Brent ~$92", tone: "bad" },
            { label: "云厂 CapEx 规模", value: "$7,000–$8,000 亿", note: "2027–2029 D&A 折旧浪潮", tone: "warn" },
            { label: "OpenAI ARR 预期差", value: "~$500 亿 ARR", note: "较原定激进计划低约 -20%", tone: "warn" },
            { label: "10Y 美债峰值", value: "5.01%", note: "VIX 升至 21.83", tone: "bad" },
          ],
          headers: ["核心数据锚点", "传导机制", "解除信号"],
          rows: [
            {
              label: "1. 再通胀与沃什美联储加息",
              badge: "一级宏观压制",
              tone: "bad",
              cells: [
                { text: "CPI 3.7% / PCE 3.3% / Brent $92", tone: "bad" },
                "12/9 沃什 FOMC 加息至 4.00%–4.25%，10Y 美债冲上 5.01% 直接压缩长久期科技股倍数",
                "油价回落至 $80 以下且核心 PCE 拐头下行",
              ],
            },
            {
              label: "2. 超大规模 CapEx 与 D&A 折旧浪潮",
              badge: "盈利担忧",
              tone: "warn",
              cells: [
                { text: "$7,000 亿–$8,000 亿 年化开支", tone: "warn" },
                "市场担忧 2027–2029 年巨额 GPU 折旧集中入表，吞噬云巨头自由现金流与利润率",
                "云业务营收/AI ARR 增速证明 ROIC > 资本成本",
              ],
            },
            {
              label: "3. AI 变现差与 Neocloud 私人信贷风险",
              badge: "信用传导",
              tone: "warn",
              cells: [
                { text: "OpenAI ~$500 亿 ARR (-20%)", tone: "warn" },
                "OpenAI 收入略低于激进预期，叠加 Oracle CDS 走阔与高杠杆 Neocloud 私人信贷再融资压力",
                "Oracle/CoreWeave 等信用利差收窄、融资成本稳定",
              ],
            },
            {
              label: "4. SaaSpocalypse 软件商业模式冲击",
              cells: [
                { text: "IGV H2 -4.5% 至 -6.5%", tone: "neutral" },
                "AI Agent 替代按席位（Seat-based）收费模式的恐惧虽已消化大半，仍压制传统软件估值上限",
                "软件公司证明按用量/Agent 结果收费实现净留存扩张",
              ],
            },
            {
              label: "5. NVDA 10-Q 延迟与年底税损抛售",
              cells: [
                { text: "12/4 扰动 + QQQ -19.8%", tone: "neutral" },
                "12 月机构锁定亏损抵税与合规细节延迟叠加，放大短期被动抛压",
                "1 月份资金再配置窗口（January Effect）开启",
              ],
            },
          ],
        },
      
        deepDives: [
          {
            "tag": "为什么大跌",
            "prompt": "台积电业绩狂涨 +63.5%，为什么下半年美股 AI 股反而暴跌？",
            "summary": "核心结论：不是 AI 需求突然没了，而是“5% 高利率杀估值 + $7,000–$8,000 亿扩产折旧潮 + 算力信贷担忧”三座大山同时压下来。",
            "points": [
              {
                "label": "第一座山：通胀抬头逼出加息，10 年美债冲破 5%",
                "value": "CPI 3.7% · 油价 $92 · 美债 5.01%",
                "text": "无风险利率一冲上 5%，高估值的科技股估值倍数首当其冲被压缩，得等油价回到 $80 下方才松绑。"
              },
              {
                "label": "第二座山：云巨头砸 $7,000–$8,000 亿后的折旧焦虑",
                "value": "2027–2029 年固定折旧集中爬坡",
                "text": "市场开始计较：这么多显卡买回去，OpenAI 年化收入约 $500 亿（比最激进预期低两成）能不能迅速赚回成本？"
              },
              {
                "label": "第三座山：高杠杆算力租户信贷与年底税损砸盘",
                "value": "恐慌指数 VIX 升至 21.83",
                "text": "年末机构集中卖亏损仓位抵税，放大了短期情绪踩踏，但往往也砸出左侧黄金坑。"
              }
            ]
          }
        ],
      },
      en: {
        title: "Five Structural Constraints: From 3.7% Reflation to Neocloud Credit",
        stance: "AI demand didn't break—markets choked on 5.01% UST yields, $700B–$800B CapEx D&A fears, and private-credit risk",
        summary:
          "Why did AI silicon plunge -37% even as TSMC sales surged +63.5%? Five simultaneous constraints squeezed multiples: 3.7% CPI reflation, 2027–2029 depreciation waves on $700B–$800B hyperscaler CapEx, OpenAI's ~$50B ARR (-20% vs. plan) alongside Oracle CDS/Neocloud credit fears, SaaSpocalypse, and Dec tax-loss selling.",
        sheet: {
          caption: "H2 2026 US Equity & AI Five-Constraint Matrix",
          kpis: [
            { label: "Reflation", value: "CPI ~3.7%", note: "Core PCE ~3.3% · Brent ~$92", tone: "bad" },
            { label: "Hyperscaler CapEx", value: "$700–800B", note: "2027–2029 D&A overhang", tone: "warn" },
            { label: "OpenAI ARR Miss", value: "~$50B ARR", note: "-20% vs. aggressive plan", tone: "warn" },
            { label: "10Y UST Peak", value: "5.01%", note: "VIX at 21.83", tone: "bad" },
          ],
          headers: ["Key Metric", "Transmission", "Clearing Signal"],
          rows: [
            {
              label: "1. Reflation & Warsh Fed Hikes",
              badge: "Macro Drag",
              tone: "bad",
              cells: [
                { text: "CPI 3.7% / PCE 3.3% / Brent $92", tone: "bad" },
                "Dec 9 hike to 4.00%–4.25% & 5.01% 10Y UST compress long-duration tech multiples",
                "Brent <$80 & Core PCE rollover",
              ],
            },
            {
              label: "2. $700B–$800B CapEx & D&A Wave",
              badge: "Margin Fear",
              tone: "warn",
              cells: [
                { text: "$700B–$800B Annual Spend", tone: "warn" },
                "Fears that 2027–2029 depreciation squeezes cloud FCF and margins",
                "Cloud/AI ARR proves ROIC > cost of capital",
              ],
            },
            {
              label: "3. AI Monetization & Neocloud Credit",
              badge: "Credit Watch",
              tone: "warn",
              cells: [
                { text: "OpenAI ~$50B ARR (-20%)", tone: "warn" },
                "Slower-than-hyped OpenAI ARR + Oracle CDS widening & Neocloud private-credit scrutiny",
                "Tightening Oracle/Neocloud credit spreads",
              ],
            },
            {
              label: "4. SaaSpocalypse Aftermath",
              cells: [
                { text: "IGV -4.5% to -6.5%", tone: "neutral" },
                "Seat-based SaaS disruption fears cap multiples despite early washout",
                "Net retention gains on agentic/usage pricing",
              ],
            },
            {
              label: "5. NVDA 10-Q Delay & Tax-Loss Selling",
              cells: [
                { text: "Dec 4 Delay + QQQ -19.8%", tone: "neutral" },
                "Year-end institutional tax-loss harvesting amplifies headline volatility",
                "January fresh-capital reallocation",
              ],
            },
          ],
        },
      },
    },

    {
      id: "bottoming-flow",
      released: true,
      layout: "flow",
      source: "美股 AI 见底五层出清路线图（情绪→利率→信贷→基本面→资金）",
      zh: {
        title: "五层见底路线图：从税损情绪底到信贷与利率真底",
        stance: "第一层（超卖情绪）已至，第二至第四层需在 Q1 依次验证 10Y 美债止步 5%、Oracle CDS 企稳与云厂 CapEx 不砍单",
        summary:
          "美股底部从来不是一天砸出来的，而是五层信号依次出清的过程。当前我们已走到第 1 层（VIX 21.83 + QQQ -19.8% + 12 月税损尾声），真正的右侧主升浪需要看到 10Y 美债回落至 4.6% 下方、Neocloud 信用利差收敛以及 1 月云厂财报确认 2027 CapEx 稳健。",
        flow: {
          caption: "美股与 AI 见底 5 层信号推进路线图",
          kickers: ["当前状态/瓶颈", "关键触发催化", "过关结果"],
          stages: [
            {
              title: "第 1 层 · 情绪与税损出清",
              badge: "进行中 (12月)",
              tone: "fast",
              bottleneck: "QQQ -19.8%、SOX -37%、12 月税损抛压最后两周",
              catalyst: "圣诞后税损结束 + VIX 从 21.83 回落至 18 以下",
              result: "构筑交易性左侧情绪底，适合分批接回 15x 硬件核心",
              metric: "VIX <18 / QQQ 守住 11/20 低点",
            },
            {
              title: "第 2 层 · 利率与通胀筑顶",
              badge: "关键门闩",
              tone: "warn",
              bottleneck: "10Y 美债触及 5.01%、Brent $92、CPI 3.7%",
              catalyst: "油价降温 + 核心 PCE 脱离 3.3% 粘性，沃什停止鹰派加息",
              result: "解除标普 17.5x 倍数上限封锁，打开向 19x 修复通道",
              metric: "10Y UST <4.65%",
            },
            {
              title: "第 3 层 · 信贷与 Neocloud 稳定",
              badge: "中期验证",
              tone: "mid",
              bottleneck: "Oracle CDS 走阔与杠杆算力租户私人信贷风险",
              catalyst: "头部云厂长单背书 + AI 推理需求消化算力闲置担忧",
              result: "打消“2000 年电信泡沫式信贷违约”悲观叙事",
              metric: "Oracle CDS 收窄",
            },
            {
              title: "第 4 层 · 基本面 CapEx 与 ROIC",
              badge: "1月财报季",
              tone: "mid",
              bottleneck: "市场质疑 $7,000 亿–$8,000 亿 开支能否覆盖 2027–2029 D&A",
              catalyst: "Q4 云厂财报确认 2027 CapEx 稳健增长且云利润率未崩",
              result: "配合 TSMC +63.5% 营收铁证，确立盈利继续上修",
              metric: "2027 SPX EPS >$415",
            },
            {
              title: "第 5 层 · 资金跨年再配置",
              badge: "Q1 主升窗口",
              tone: "long",
              bottleneck: "当前仓位过轻或偏向纯货币基金防御",
              catalyst: "1 月养老金/共同基金新财年配置回流 14.9x AI 龙头",
              result: "完成从“跌估值”向“赚盈利”的稳健多头切换",
              metric: "SPX 站回 7,800+",
            },
          ],
        },
      
        deepDives: [
          {
            "tag": "五层抄底信号",
            "prompt": "美股这一轮到底跌到位了吗？怎么判断什么时候该出手？",
            "summary": "核心结论：情绪超卖和年底税损（第 1 层）已到尾声，适合左侧分批接回便宜硬件；但真正大涨（右侧主升浪）必须等 10 年美债回落到 4.65% 以下。",
            "points": [
              {
                "label": "第 1 层（已到位）：纳指回撤近两成 + 年底税损尾声",
                "value": "QQQ -19.8% · 半导体指数 -37%",
                "text": "圣诞后税损抛压一结束、恐慌指数跌回 18 以下，情绪底就基本探明，可以左侧分批捡 15 倍左右的算力核心。"
              },
              {
                "label": "第 2 层（最关键门闩）：10 年期美债掉头回落",
                "value": "盯紧 10Y 美债 < 4.65%",
                "text": "只要油价降温和核心通胀回落让美债收益率退守 4.65% 下方，标普估值的天花板就会立刻打开。"
              },
              {
                "label": "第 3–4 层（中期确认）：信贷企稳 + 1 月云厂不砍单",
                "value": "1 月财报季验 2027 建厂预算",
                "text": "只要头部云大厂财报确认 2027 年资本开支照常推进，AI 崩盘论就会不攻自破。"
              }
            ]
          }
        ],
      },
      en: {
        title: "Five-Layer Bottoming Roadmap: From Tax-Loss Washout to Rate & Credit Relief",
        stance: "Layer 1 (sentiment) is underway; durable upside requires 10Y UST <4.65%, Oracle CDS stabilization, and Jan cloud CapEx confirmation",
        summary:
          "Durable market bottoms clear in sequence across five layers. December's -19.8% QQQ drawdown and tax-loss selling handle Layer 1; sustained recovery toward 7,800–8,700 unlocks as 10Y yields cool, Neocloud credit spreads tighten, and January earnings validate 2027 ROIC.",
        flow: {
          caption: "5-Layer US Equity & AI Bottoming Checklist",
          kickers: ["Current Bottleneck", "Key Catalyst", "Unlock Result"],
          stages: [
            {
              title: "Layer 1 · Sentiment & Tax-Loss Exhaustion",
              badge: "Active (Dec)",
              tone: "fast",
              bottleneck: "QQQ -19.8%, SOX -37%, final weeks of year-end tax-loss harvesting",
              catalyst: "Tax-loss selling ends; VIX recedes from 21.83 below 18",
              result: "Forms tradable left-side floor for 15x AI hardware",
              metric: "VIX <18",
            },
            {
              title: "Layer 2 · Yields & Reflation Peak",
              badge: "Primary Gate",
              tone: "warn",
              bottleneck: "10Y UST at 5.01%, Brent ~$92, CPI ~3.7%",
              catalyst: "Energy cooling + Core PCE easing below 3.3% pauses Warsh hikes",
              result: "Lifts SPX multiple cap above 17.5x toward 19x",
              metric: "10Y UST <4.65%",
            },
            {
              title: "Layer 3 · Credit & Neocloud Calm",
              badge: "Mid-Term Check",
              tone: "mid",
              bottleneck: "Oracle CDS widening & private-credit compute-lease scrutiny",
              catalyst: "Investment-grade hyperscaler guarantees stabilize credit spreads",
              result: "Removes systemic 2000-telecom-bust analogies",
              metric: "Tighter Oracle CDS",
            },
            {
              title: "Layer 4 · Jan CapEx & ROIC Proof",
              badge: "Jan Earnings",
              tone: "mid",
              bottleneck: "$700B–$800B CapEx vs. 2027–2029 D&A margin fears",
              catalyst: "Q4 reports confirm steady 2027 budgets & resilient cloud margins",
              result: "Pairs with TSMC +63.5% sales to lock in $415+ SPX EPS",
              metric: "SPX EPS >$415",
            },
            {
              title: "Layer 5 · Q1 Capital Re-Deployment",
              badge: "Q1 Rally Window",
              tone: "long",
              bottleneck: "Elevated cash/money-market positioning after H2 scare",
              catalyst: "January institutional inflows chase 14.9x AI bottlenecks",
              result: "Transitions rally from multiple repair to earnings compounding",
              metric: "SPX >7,800",
            },
          ],
        },
      },
    },

    {
      id: "spx-scenarios",
      released: true,
      layout: "scenarios",
      source: "2027 年标普 500（SPX）三情景目标区间（锚定 2026-12-08 收盘 7,257.08）",
      zh: {
        title: "2027 年标普 500 三情景标尺：6,300 / 8,050 / 8,600",
        stance: "基准 55% 概率看 7,800–8,300（中值 8,050，+10.9%）；悲观硬着陆下探 6,300–6,700，乐观软着陆冲刺 8,400–8,800",
        summary:
          "结合四大华尔街投行 2027 目标（GS 8,700 / MS 8,700 / JPM 8,200 / BofA 7,800），我们把 2027 年 SPX 拆成三情景：基准情景（55% 概率）对应通胀温和回落、AI 盈利兑现，标普升至 7,800–8,300；若再通胀逼出连续加息或信贷事件，悲观下探 6,300–6,700。",
        scenarios: {
          caption: "2027 年标普 500 目标点位区间标尺（锚定 12/8 收盘 7,257.08）",
          cards: [
            {
              tag: "乐观情景 Bull (25%)",
              title: "油价回落 + AI 应用变现提速，对标 GS/MS 8,700 阵营",
              headline: "8,400 – 8,800 点",
              tone: "bull",
              range: { min: 8400, max: 8800, scaleMax: 9200, baseline: 7257, baselineLabel: "现点位 7,257", unit: "" },
              metrics: [
                { label: "2027E SPX EPS", value: "$425–$430" },
                { label: "目标 P/E", value: "20.0x–20.5x" },
                { label: "潜在上行", value: "+15.8% ~ +21.3%" },
              ],
              premise: "10Y 美债回落至 4.3%–4.5%，Neocloud 信用风险消除且大模型商业化加速。",
              verdict: "AI 硬件与软件共振重启，指数冲破前期 7,844 高点。",
            },
            {
              tag: "基准情景 Base (55%)",
              title: "高利率下靠盈利推升指数，对齐 BofA 7,800 / JPM 8,200",
              headline: "7,800 – 8,300 点",
              tone: "base",
              range: { min: 7800, max: 8300, scaleMax: 9200, baseline: 7257, baselineLabel: "现点位 7,257", unit: "" },
              metrics: [
                { label: "2027E SPX EPS", value: "$415–$420" },
                { label: "目标 P/E", value: "18.8x–19.8x" },
                { label: "潜在上行", value: "+7.5% ~ +14.4%" },
              ],
              premise: "沃什加息周期在 4.25% 附近见顶，10Y 美债稳在 4.5%–4.8%，云巨头 CapEx 稳步落地。",
              verdict: "结构性慢牛行情，选股（14.9x AI 极核）显著跑赢大盘。",
            },
            {
              tag: "悲观情景 Bear (20%)",
              title: "再通胀失控继续加息或 Neocloud 私人信贷爆雷",
              headline: "6,300 – 6,700 点",
              tone: "bear",
              range: { min: 6300, max: 6700, scaleMax: 9200, baseline: 7257, baselineLabel: "现点位 7,257", unit: "" },
              metrics: [
                { label: "2027E SPX EPS", value: "$385–$395" },
                { label: "目标 P/E", value: "16.0x–17.0x" },
                { label: "潜在回撤", value: "-7.7% ~ -13.2%" },
              ],
              premise: "Brent 突破 $105 逼迫联邦基金利率破 4.75%，云厂削减 CapEx 引发连锁去杠杆。",
              verdict: "必须靠 B2 中港（26%）+ B3 资源（17%）+ B5 短债（10%）对冲美股贝塔。",
            },
          ],
          gauges: {
            title: "跨年美股必盯 4 大先行指针",
            items: [
              { index: "01", label: "10Y 美债 5.0% 关口", signal: "站稳 5.0% 以上超过两周将触发二次杀估值，回落 <4.65% 则全面转多" },
              { index: "02", label: "Brent 原油 $92 线", signal: "能源是再通胀核心变量，跌破 $82 将迅速缓解沃什美联储压力" },
              { index: "03", label: "Oracle CDS 与 Neocloud", signal: "紧盯高杠杆算力租赁商融资利差，防止局部信用风险外溢" },
              { index: "04", label: "1 月云厂 CapEx 指引", signal: "微软/谷歌/亚马逊/Meta 1 月底财报直接裁决 2027 折旧与订单真伪" },
            ],
          },
        },
      },
      en: {
        title: "2027 S&P 500 Scenarios: 6,300 / 8,050 / 8,600",
        stance: "Base (55%) targets 7,800–8,300 (+7.5% to +14.4%); Bear stress-tests 6,300–6,700 and Bull reaches 8,400–8,800",
        summary:
          "Synthesizing Wall Street 2027 targets (GS 8,700, MS 8,700, JPM 8,200, BofA 7,800): Base case (55%) sees earnings carry SPX to 7,800–8,300 as yields stabilize, Bull (25%) reaches 8,400–8,800 on disinflation, and Bear (20%) drops to 6,300–6,700 if reflation or credit breaks.",
        scenarios: {
          caption: "2027 S&P 500 Target Range Ruler (vs. Dec 8 close 7,257.08)",
          cards: [
            {
              tag: "Bull Case (25%)",
              title: "Disinflation + faster AI monetization (GS/MS 8,700 camp)",
              headline: "8,400 – 8,800",
              tone: "bull",
              range: { min: 8400, max: 8800, scaleMax: 9200, baseline: 7257, baselineLabel: "Spot 7,257", unit: "" },
              metrics: [
                { label: "2027E SPX EPS", value: "$425–$430" },
                { label: "Target P/E", value: "20.0x–20.5x" },
                { label: "Upside", value: "+15.8% to +21.3%" },
              ],
              premise: "10Y UST cools to 4.3%–4.5% as AI software monetization broadens.",
              verdict: "Hardware and software rally together past the 7,844 peak.",
            },
            {
              tag: "Base Case (55%)",
              title: "Earnings-led grind higher (BofA 7,800 / JPM 8,200)",
              headline: "7,800 – 8,300",
              tone: "base",
              range: { min: 7800, max: 8300, scaleMax: 9200, baseline: 7257, baselineLabel: "Spot 7,257", unit: "" },
              metrics: [
                { label: "2027E SPX EPS", value: "$415–$420" },
                { label: "Target P/E", value: "18.8x–19.8x" },
                { label: "Upside", value: "+7.5% to +14.4%" },
              ],
              premise: "Fed funds plateaus near 4.25%, 10Y UST holds 4.5%–4.8%, and cloud CapEx holds.",
              verdict: "Stock-picker's market where 14.9x AI bottlenecks beat broad beta.",
            },
            {
              tag: "Bear Case (20%)",
              title: "Runaway reflation or Neocloud private-credit shock",
              headline: "6,300 – 6,700",
              tone: "bear",
              range: { min: 6300, max: 6700, scaleMax: 9200, baseline: 7257, baselineLabel: "Spot 7,257", unit: "" },
              metrics: [
                { label: "2027E SPX EPS", value: "$385–$395" },
                { label: "Target P/E", value: "16.0x–17.0x" },
                { label: "Downside", value: "-7.7% to -13.2%" },
              ],
              premise: "Brent >$105 pushes Fed funds >4.75% and triggers hyperscaler CapEx cuts.",
              verdict: "Cross-market diversification (China/HK + Resources + T-Bills) absorbs drawdown.",
            },
          ],
          gauges: {
            title: "4 Leading Gauges Into Q1 2027",
            items: [
              { index: "01", label: "10Y UST 5.0% Line", signal: "Sustained >5.0% pressures multiples; <4.65% unlocks broad relief" },
              { index: "02", label: "Brent Crude $92", signal: "Drop below $82 eases Warsh Fed tightening risk" },
              { index: "03", label: "Oracle CDS & Neocloud", signal: "Watch compute-lease credit spreads for contagion" },
              { index: "04", label: "Jan Cloud CapEx Guides", signal: "Late-Jan MSFT/GOOGL/AMZN/META reports settle 2027 D&A fears" },
            ],
          },
        },
      },
    },
  ],
};
