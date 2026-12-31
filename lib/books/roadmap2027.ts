import type { Book } from "../types";

export const roadmap2027Book: Book = {
  id: "roadmap2027",
  shelf: "allocation",
  updated: "2026-12-13",
  frame: {
    zh: {
      title: "看懂《2027 Q1 全球配置路线图》，先抓这 3 个大白话问题",
      points: [
        "1. 12 月 9 日美联储刚加息 0.25%（利率升到 4.00%–4.25%），10 年期美债利率飙到 4.92%–4.96%（盘中摸到 5.01%）——把钱存美债就能稳拿近 5%，此时买 17.5 倍市盈率的美股大盘（只比国债多赚 +0.76%）还划算吗？",
        "2. 台积电 11 月营收暴增 +63.5% 到 5,619.1 亿新台币，证明 AI 硬件生意依然火爆，那为什么还要给美股 AI 仓位设死 ≤40% 的上限，反而把 26% 仓位配给仅 7.8 倍市盈率的中港现金牛？",
        "3. 平衡型（目标 +31.55%、股息 2.23%）、进取型（+36.00%）与高息防御型（+27.99%、股息 4.53%）三套正好凑齐 100.0% 的实盘方案，普通人该怎么照着配？",
      ],
    },
    en: {
      title: "Read the 2027 Q1 Cross-Market Allocation Roadmap through three questions",
      points: [
        "With the Warsh Fed hiking 25 bps to 4.00%–4.25% on Dec 9 and the 10Y UST at 4.92%–4.96% (5.01% intraweek), how thin is SPX's +0.76% equity risk premium at 17.5x?",
        "TSMC's Nov 2026 revenue surged +63.5% YoY to NT$561.91B, yet why cap US AI at ≤40% while allocating 26% to 7.8x China/HK cash cows?",
        "How do our Balanced (+31.55% return, 2.23% yield), Aggressive (+36.00%), and Dividend Defensive (+27.99%, 4.53% yield) portfolios sum to 100.0%?",
      ],
    },
  },
  zh: {
    title: "2027 Q1 全球资产配置图：美债利率摸 5%，怎么把钱分进 5 个篮子？",
    stance: "用“7.8 倍中港现金牛 + 不超 40% 的 14.9 倍美股 AI 龙头 + 15.0 倍日本五大商社”对冲 4.96% 高利率，平衡组合目标回报 +31.55%",
    blurb:
      "基于 2026 年 12 月美联储加息至 4.00%–4.25% 与台积电 11 月营收大涨 +63.5% 的最新局面：把我们深度研究过的 24 只中美日台核心公司统一打成 100 分实力榜（礼来 93.3 第一、英伟达 90.0、博通 88.0、台积电 87.5），拆成 5 个互不相关的资产篮子与 3 套 100% 实盘方案，并给出 10% 美元短债专门蹲守回调的精准买入价。",
  },
  en: {
    title: "2027 Q1 Cross-Market Roadmap: 24-Stock Ladder & 5-Bucket Playbook at 5% UST",
    stance: "Pair 7.8x China/HK cash cows (+10.8% ERP) and 15x Japan Shosha with capped 14.9x US AI to target +31.55% in our Balanced portfolio",
    blurb:
      "Anchored to Dec 9's 25 bps Warsh Fed hike (4.00%–4.25%), 4.92%–4.96% 10Y UST yields, and TSMC's +63.5% Nov sales: normalizes 24 global names onto a 100-pt Gene Score ladder (#1 LLY 93.3, NVDA 90.0, AVGO 88.0, TSM 87.5), builds 5 orthogonal factor buckets, and specifies 3 exact 100% model portfolios.",
  },
  chapters: [
    {
      id: "macro-erp",
      released: true,
      layout: "thesis",
      source: "2026-12-09 FOMC 决议、10Y 美债收益率、TSMC 11/2026 月度营收及跨市场 ERP 测算",
      zh: {
        title: "大环境定调：美债稳拿 4.96% 利息，钱必须往更便宜的地方搬家",
        stance: "标普 500 买 17.5 倍市盈率只比美债多赚 +0.76%，而中港现金牛才 7.8 倍（比当地利率多赚 10.8%+）——别把鸡蛋全押美股，要分进 5 个互补的篮子",
        summary:
          "2026 年 12 月 9 日凯文·沃什领导的美联储加息 0.25%（利率升到 4.00%–4.25%），次日美国 11 月通胀数据（CPI）环比 -0.1%、同比 +3.7%，10 年期美国国债利率周内一度摸到 5.01%（收在 4.92%–4.96%）。同一天台积电公布 11 月营收 5,619.1 亿新台币（同比 +63.5%），证明 AI 算力需求依然爆表。当 AI 很火但无风险国债利息逼近 5% 时，美股大盘相对国债的超额收益（股权风险溢价 ERP）被压薄到只剩 +0.76%，资金必须搭配便宜的中港现金牛和硬资源资产来稳住组合。",
        points: [
          {
            judge: "核心矛盾一：4.96% 美债把大盘性价比榨干，美股只买 14.9 倍真高增长的 AI 龙头",
            contrast: {
              left: "标普 500：17.5 倍（超额收益 +0.76%）",
              leftLabel: "大盘盈利回报 5.71% 减掉 4.95% 美债利息",
              right: "美股 AI 篮子：14.9 倍（超额收益 +1.76%）",
              rightLabel: "靠 2027 年 +25%~+40% 盈利高增长硬扛高利率",
            },
            anchor:
              "无风险存国债都能拿近 5%，平庸的 17.5 倍美股大盘股根本没肉吃；而下半年回调后的美股 AI 核心篮子估值降到 14.9 倍，靠 +1.76% 超额收益加上 30%+ 的业绩增速，才能跑赢高利率。",
            so: "美股仓位死守 ≤40% 红线（平衡型配 36%），只买英伟达、台积电、博通、维谛（数据中心温控）等最硬的底座龙头。",
          },
          {
            judge: "核心矛盾二：7.8 倍中港现金牛（超额收益 +10.8%+）搭 15 倍日本五大商社（+4.7%+）",
            contrast: {
              left: "7.8 倍市盈率 / +10.8%+ 超额收益",
              leftLabel: "中港现金牛篮子（腾讯/阿里/宁德/美团）",
              right: "15.0 倍市盈率 / +4.7%+ 超额收益",
              rightLabel: "资源与日股篮子（丸红等商社/紫金/中海油）",
            },
            anchor:
              "中港核心好公司大跌后平均市盈率只有 7.8 倍（相当于每年盈利回报约 12.8%，比本地无风险利率高出 10.8% 以上）；日本五大商社（15.0 倍市盈率）和铜矿油气吃的是通胀和弱日元红利，走势跟硅谷科技股不重合。",
            so: "把中港现金牛（26%）和资源日股（17%）合起来配到 43%，给组合筑起一道高性价比、抗通胀的防火墙。",
          },
          {
            judge: "核心纪律三：留足 10% 美元短期国债（稳拿 4.15% 利息），专等四大好公司回调",
            contrast: {
              left: "4.15% 稳健利息托底",
              leftLabel: "第五个篮子：美元短期国债待机现金",
              right: "四条精准抄底线",
              rightLabel: "礼来 $1,180–1,250 · 苹果 $270–295 · 摩根大通 $240–265 · 美光 <$580–620",
            },
            anchor:
              "综合评分第一的礼来（93.3 分，12 月 11 日报 $1,374.86，口服药刚拿下糖尿病批准）以及苹果（79.2 分，等 $270–$295）、摩根大通、美光科技都是好公司但现价不便宜，绝不追高；留 10% 仓位买美元短债边拿 4.15% 利息，边等一季度利率波动砸出黄金坑。",
            so: "永远别在第一天把子弹全打光，留着现金等好公司打折，是跑赢大盘的核心纪律。",
          },
        ],
        deepDives: [
          {
            tag: "仓位风控铁律",
            prompt: "点开算清：台积电 11 月营收暴涨 +63.5%，为什么还要给美股 AI 设死 ≤40% 的硬上限？",
            summary: "核心结论：英伟达、台积电、博通、维谛看起来是四只不同股票，底层吃的却是同一笔云巨头资本开支预算——同涨同跌高度同源，把 AI 锁死在 ≤40%（平衡型实配 36%），才能把极端 AI 寒冬压测回撤压在个位数。",
            points: [
              {
                label: "同源风险：高利率下，AI 算力链一荣俱荣、一损俱损",
                value: "10 年美债 4.92%–4.96%（盘中 5.01%）",
                text: "当无风险美债利率逼近 5%，只要云巨头传出放缓资本开支或出口管制升级，芯片、封装、液冷会同步剧烈杀估值，满仓 AI 极易腰斩。",
              },
              {
                label: "对冲逻辑：用 7.8 倍中港现金牛 + 15 倍日本商社接住回撤",
                value: "中港超额回报 +10.8%+ ｜ 日股商社 +4.7%+",
                text: "中港核心现金牛估值不到美股大盘一半，铜矿油气与日本商社吃的是实物通胀红利，和硅谷算力周期几乎不重合。",
              },
            ],
          },
        ],
      },
      en: {
        title: "Macro Anchor: 4.96% UST Yields Force a Global ERP Re-Allocation",
        stance: "SPX at 17.5x offers just +0.76% ERP vs. +10.8%+ in 7.8x China/HK cash cows—diversify across 5 orthogonal buckets targeting +31.55%",
        summary:
          "On Dec 9, 2026, Kevin Warsh's FOMC hiked 25 bps to 4.00%–4.25%, followed on Dec 10 by US Nov CPI at -0.1% MoM / +3.7% YoY, while 10Y UST yields touched 5.01% (4.92%–4.96% close). Simultaneously, TSMC's Nov sales jumped +63.5% YoY to NT$561.91B, locking in AI strength. With SPX ERP squeezed to +0.76%, portfolios must balance capped US AI (14.9x) with 7.8x China/HK cash cows and 15x Japan Shosha.",
        points: [
          {
            judge: "Tension #1: 4.96% UST squeezes SPX (+0.76% ERP); US AI (14.9x) relies on EPS speed",
            contrast: {
              left: "SPX 17.5x (+0.76% ERP)",
              leftLabel: "5.71% earnings yield minus ~4.95% UST",
              right: "B1 US AI 14.9x (+1.76% ERP)",
              rightLabel: "25%–40% EPS growth offsets rate drag",
            },
            anchor:
              "At ~5% risk-free yields, broad index beta is unrewarding. Post-pullback US AI leaders trade at 14.9x blended forward P/E (+1.76% ERP) backed by 30%+ earnings growth.",
            so: "Cap US AI at ≤40% (36% in Balanced) and concentrate solely in tier-1 bottlenecks.",
          },
          {
            judge: "Tension #2: 7.8x China/HK Cash Cows (+10.8%+ ERP) & 15x Japan Shosha (+4.7%+ ERP)",
            contrast: {
              left: "7.8x PE / +10.8%+ ERP",
              leftLabel: "B2 China/HK (Tencent/BABA/CATL/Meituan)",
              right: "15.0x PE / +4.7%+ ERP",
              rightLabel: "B3 Resources & Japan (Zijin/CNOOC/Shosha)",
            },
            anchor:
              "China/HK cash cows sit at 7.8x P/E (>10.8% local ERP), while Japan trading houses (15.0x) and copper/oil producers add real-asset inflation protection uncorrelated with Silicon Valley CapEx.",
            so: "Combine B2 (26%) + B3 (17%) for a 43% high-ERP & real-asset counterweight.",
          },
          {
            judge: "Discipline #3: Hold 10% USD T-Bills (4.15%) for exact ambush triggers",
            contrast: {
              left: "4.15% Cash Floor",
              leftLabel: "B5 Short-duration T-Bills",
              right: "4 Ambush Triggers",
              rightLabel: "LLY $1,180–1,250 · AAPL $270–295 · JPM $240–265 · MU <$580–620",
            },
            anchor:
              "#1-ranked Eli Lilly (93.3; $1,374.86 on Dec 11 after Foundayo T2D approval) and newly covered Apple (79.2; ambush $270–$295), alongside JPM and MU, sit on our 10% 4.15% T-Bill ambush reserve for Q1 rate dips.",
            so: "Patience turns rate volatility from a risk into an entry weapon.",
          },
        ],
      },
    },

    {
      id: "gene-ladder",
      released: true,
      layout: "chart",
      chart: "bar",
      source: "2027 Q1 跨市场 24 股归一化 100 分基因天梯（全部覆盖标的统一标尺）",
      zh: {
        title: "24 家全球核心公司实力榜：礼来 93.3 分第一，前十强全超 85 分",
        stance: "把美、中港、日、台 24 家深度研究过的公司拉到同一把 100 分尺子上比拼：前五是礼来 93.3、英伟达 90.0、博通 88.0、台积电 87.5、宁德时代/亚马逊 86.7",
        summary:
          "按护城河深浅、赚钱效率、财务安全度与未来增长确定性打分并换算成 100 分制：全球药王礼来（93.3 分）和芯片霸主英伟达（90.0 分）稳居 90 分以上，博通、台积电、宁德时代、亚马逊、腾讯（涨跌赔率高达 7.0:1）、谷歌、AMD 超威、伯克希尔组成 85–88 分的第一梯队。",
        categories: [
          "礼来",
          "英伟达",
          "博通",
          "台积电",
          "宁德时代",
          "亚马逊",
          "腾讯",
          "谷歌",
          "AMD 超威",
          "伯克希尔",
          "维谛 (温控)",
          "药明康德",
          "阿里巴巴",
          "日本商社",
          "紫金矿业 H",
          "美的集团",
          "摩根大通",
          "山西汾酒",
          "美团",
          "牧原股份 H",
          "美光 (存储)",
          "中海油 H",
          "立讯精密 H",
          "英特尔",
        ],
        seriesName: "综合实力评分（满分 100 分）",
        suffix: " 分",
        appendix: {
          title: "展开核对：24 家公司完整得分与资产篮子归属",
          items: [
            { label: "第 1–8 名 (85.0–93.3 分)", value: "礼来 93.3 / 英伟达 90.0 / 博通 88.0 / 台积电 87.5 / 宁德时代 86.7 / 亚马逊 86.7 / 腾讯 85.0 / 谷歌 85.0", note: "腾讯同时拥有全场最高的 7.0:1 盈亏赔率" },
            { label: "第 9–16 名 (76.7–85.0 分)", value: "AMD 超威 85.0 / 伯克希尔 85.0 / 维谛 82.0 / 药明康德 80.8 / 阿里巴巴 79.2 / 日本商社 78.3 / 紫金矿业 H 76.7 / 美的 76.7", note: "涵盖 AI 算力配套、巴菲特压舱石、日本商社与中港价值修复" },
            { label: "第 17–24 名 (60.0–76.0 分)", value: "摩根大通 76.0 / 山西汾酒 75.0 / 美团 73.3 / 牧原股份 H 70.0 / 美光 65.0 / 中海油 H 63.3 / 立讯精密 H 63.3 / 英特尔 60.0", note: "摩根大通与美光必须耐心等回调买点；中海油 H 凭高分红入选防御篮子" },
          ],
        },
      },
      en: {
        title: "24-Stock Normalized Gene Ladder: Lilly (93.3) Leads the Global Universe",
        stance: "Standardized 100-pt Gene Score across 24 covered names: Top 5 are LLY 93.3, NVDA 90.0, AVGO 88.0, TSM 87.5, and CATL/AMZN 86.7",
        summary:
          "Normalizing all 24 researched equities onto a unified 100-point scale ranks Eli Lilly (93.3) and Nvidia (90.0) in the 90+ tier, followed by Broadcom (88.0), TSMC (87.5), CATL (86.7), Amazon (86.7), Tencent (85.0, 7.0:1 reward-to-risk), Alphabet (85.0), AMD (85.0), and Berkshire (85.0).",
        categories: [
          "LLY",
          "NVDA",
          "AVGO",
          "TSM",
          "CATL",
          "AMZN",
          "Tencent",
          "GOOGL",
          "AMD",
          "BRK.B",
          "VRT",
          "WuXi",
          "BABA",
          "Shosha",
          "Zijin-H",
          "Midea",
          "JPM",
          "Fenjiu",
          "Meituan",
          "Muyuan-H",
          "MU",
          "CNOOC-H",
          "Luxshare-H",
          "INTC",
        ],
        seriesName: "Normalized Gene Score (out of 100)",
        suffix: "",
        appendix: {
          title: "Complete 24-Stock Gene Score Registry",
          items: [
            { label: "Top 1–8 (85.0–93.3)", value: "LLY 93.3 / NVDA 90.0 / AVGO 88.0 / TSM 87.5 / CATL 86.7 / AMZN 86.7 / Tencent 85.0 / GOOGL 85.0", note: "Tencent pairs an 85.0 score with a standout 7.0:1 payoff ratio" },
            { label: "Ranks 9–16 (76.7–85.0)", value: "AMD 85.0 / BRK.B 85.0 / VRT 82.0 / WuXi 80.8 / Alibaba 79.2 / Shosha 78.3 / Zijin-H 76.7 / Midea 76.7", note: "Blends AI infrastructure, Berkshire defense, Shosha, and China value" },
            { label: "Ranks 17–24 (60.0–76.0)", value: "JPM 76.0 / Fenjiu 75.0 / Meituan 73.3 / Muyuan-H 70.0 / MU 65.0 / CNOOC-H 63.3 / Luxshare-H 63.3 / INTC 60.0", note: "JPM & MU wait for ambush zones; CNOOC-H anchors dividend yield" },
          ],
        },
      },
      values: [93.3, 90.0, 88.0, 87.5, 86.7, 86.7, 85.0, 85.0, 85.0, 85.0, 82.0, 80.8, 79.2, 78.3, 76.7, 76.7, 76.0, 75.0, 73.3, 70.0, 65.0, 63.3, 63.3, 60.0],
    },

    {
      id: "three-portfolios",
      released: true,
      layout: "sheet",
      source: "2027 Q1 五大正交因子桶与三套 100.0% 实盘模型组合",
      zh: {
        title: "五个互补篮子 & 三套正好凑满 100% 的实盘配置方案",
        stance: "平衡型预期回报 +31.55%（含 2.23% 现金分红）、进取型 +36.00%、高息防御型 +27.99%（含 4.53% 高分红），三套方案权重均精确合计 100.0%",
        summary:
          "按不同投资者的抗跌需求和分红偏好，把五个走势互补的资产篮子（美股 AI 算力、中港现金牛、资源与日本商社、防御与消费分红、美元短债现金）装成三套直接能落地的实盘方案。主推的平衡型把美股 AI 死守在 40% 以内（实配 36.0%），攻守最均衡。",
        sheet: {
          caption: "2027 Q1 三套全球实盘组合权重与预期收益对照（每列权重精确合计 100.0%）",
          kpis: [
            { label: "平衡型（主推荐）", value: "+31.55%", note: "12–18 个月预期总回报 · 2.23% 股息", tone: "good" },
            { label: "进取型（高弹性）", value: "+36.00%", note: "美股 AI 48% + 中港 33% 进攻配置", tone: "good" },
            { label: "高息防御型（稳健）", value: "+27.99%", note: "4.53% 高现金股息 · 美股 AI 仅 4%", tone: "good" },
            { label: "美元短债待机池", value: "4.15% 年息", note: "专等礼来 / 苹果 / 摩根大通 / 美光回调", tone: "neutral" },
          ],
          headers: ["平衡型 (推荐)", "进取型", "高息防御型", "具体买什么 & 在组合里的分工"],
          rows: [
            {
              label: "篮子一 · 美股 AI 与算力底座",
              badge: "平衡不超 40%",
              tone: "good",
              cells: [
                { text: "36.0%", tone: "highlight", align: "right" },
                { text: "48.0%", align: "right" },
                { text: "4.0%", align: "right" },
                "平衡：英伟达 9% + 台积电 9% + 博通 6% + 维谛 4% + 谷歌 4% + 亚马逊 4%；进取加配 AMD 5%；防御只留台积电 4%",
              ],
            },
            {
              label: "篮子二 · 中港互联网与电池现金牛",
              badge: "仅 7.8 倍市盈率",
              tone: "good",
              cells: [
                { text: "26.0%", tone: "good", align: "right" },
                { text: "33.0%", align: "right" },
                { text: "20.0%", align: "right" },
                "平衡：腾讯 11% + 阿里 6% + 宁德时代 A 股 6% + 美团 3%；赚超跌估值修复和现金流回暖的钱",
              ],
            },
            {
              label: "篮子三 · 铜矿、油气与日本五大商社",
              tone: "neutral",
              cells: [
                { text: "17.0%", align: "right" },
                { text: "13.0%", align: "right" },
                { text: "38.0%", tone: "good", align: "right" },
                "平衡：紫金矿业 H 7% + 中海油 H 6% + 日本商社(丸红) 4%；防御型重仓中海油 21% + 紫金 11% + 商社 6%",
              ],
            },
            {
              label: "篮子四 · 全球防御与消费高分红",
              cells: [
                { text: "11.0%", align: "right" },
                { text: "0.0%", align: "right" },
                { text: "23.0%", align: "right" },
                "平衡：伯克希尔 6% + 美的集团 5%；防御型：美的 14% + 山西汾酒/长江电力 9%",
              ],
            },
            {
              label: "篮子五 · 美元短期国债（待机现金）",
              badge: "稳拿 4.15% 利息",
              cells: [
                { text: "10.0%", align: "right" },
                { text: "6.0%", align: "right" },
                { text: "15.0%", align: "right" },
                "先赚 4.15% 无风险利息，专等回调买礼来 ($1,180–1,250)、苹果 ($270–295)、摩根大通 ($240–265)、美光 (<$580–620)",
              ],
            },
            {
              label: "= 组合合计权重 / 预期总回报",
              rowKind: "total",
              cells: [
                { text: "100.0% (+31.55%)", tone: "highlight", align: "right" },
                { text: "100.0% (+36.00%)", align: "right" },
                { text: "100.0% (+27.99%)", align: "right" },
                "组合现金股息率：平衡型 2.23%｜高息防御型 4.53%",
              ],
            },
          ],
          callout: {
            title: "实操顺序建议：先建 90% 股票底仓，留 10% 短债现金等打折",
            body: "眼下腾讯（85.0 分，注意盯紧 4.87 亿美元投育碧的克制纪律）、阿里（潜在空间 +50.7%，AI 云年化收入破百亿美元）、维谛（19.6 倍市盈率）和日本商社首选丸红（+25.8%）已经到了合适买价；同时给博通设好“约 500 亿美元 AI 租赁担保”止损警戒线；礼来、苹果（79.2 分）、摩根大通和美光则放进 10% 短债池里挂单等回调。",
            tone: "tip",
          },
        },
        deepDives: [
          {
            tag: "三档组合怎么选",
            prompt: "点开对号入座：平衡型、进取型、高息防御型三套 100% 方案，普通人到底该照哪套配？",
            summary: "核心结论：绝大多数上班族直接抄“平衡型”（预期 +31.55%、股息 2.23%）；能扛 30% 波动且看好 AI 算力爆发再选“进取型”；退休吃息或怕回撤直接选“高息防御型”（现金股息 4.53%）。",
            points: [
              {
                label: "平衡型（主推荐）：攻守最均衡，AI 死守 36%",
                value: "预期 +31.55% ｜ 现金股息 2.23%",
                text: "左手 36% 美股 AI 龙头（英伟达/台积电/博通等），右手 26% 中港现金牛 + 17% 铜油商社 + 11% 伯克希尔/美的，外加 10% 美元短债蹲回调。",
              },
              {
                label: "进取型 vs 高息防御型：按回撤承受力二选一",
                value: "进取 +36.00%（AI 48%）vs 防御 +27.99%（股息 4.53%）",
                text: "进取型把 AI + 中港拉满到 81%、零防御底仓，适合长线高波动承受者；高息防御型把中海油/紫金/商社/美的/长江电力配到 61%，AI 只留 4% 台积电，波动最小。",
              },
            ],
            more: {
              buttonLabel: "查看 10% 美元短债待机池的四大好公司精准抄底价",
              title: "第五篮子（4.15% 美元短债）四大伏击标的精确挂单区间",
              intro: "好公司不追高，以下四只优质标的现价偏贵，统一放进短债待机池等 Q1 利率波动砸出击球区：",
              items: [
                { label: "礼来（LLY · 评分第 1：93.3 分）", value: "精准伏击区：$1,180–$1,250", note: "口服减重药刚获批，质地全球第一，仅等估值回落至舒适区。" },
                { label: "苹果（AAPL · 评分 79.2 分）", value: "精准伏击区：$270–$295", note: "服务现金牛稳健，但当前高市盈率透支预期，耐心等回调。" },
                { label: "摩根大通（JPM · 评分 76.0 分）", value: "精准伏击区：$240–$265", note: "全球金融总旗舰，但市净率处历史高位，等待降息或信贷噪音砸坑。" },
                { label: "美光科技（MU · 评分 65.0 分）", value: "精准伏击区：<$580–$620", note: "强周期存储高点严禁追高，等待财报或扩产折旧担忧给出折扣。" },
              ],
            },
          },
        ],
      },
      en: {
        title: "5 Orthogonal Factor Buckets & 3 Exact 100.0% Model Portfolios",
        stance: "Balanced targets +31.55% (2.23% cash yield), Aggressive +36.00%, and Dividend Defensive +27.99% (4.53% yield)—all summing to 100.0%",
        summary:
          "Five low-correlation factor buckets assemble into three ready-to-execute model portfolios. Balanced respects a strict ≤40% cap on US AI (36.0%), pairs it with 26.0% China/HK cash cows and 17.0% Resources/Japan, and reserves 10.0% in 4.15% T-Bills.",
        sheet: {
          caption: "2027 Q1 Model Portfolios: Bucket Weights & Expected Return (Exact 100.0% Sum)",
          kpis: [
            { label: "Balanced (Core Pick)", value: "+31.55%", note: "12–18M total return · 2.23% yield", tone: "good" },
            { label: "Aggressive", value: "+36.00%", note: "48% B1 + 33% B2 growth tilt", tone: "good" },
            { label: "Dividend Defensive", value: "+27.99%", note: "4.53% cash yield · 4% B1", tone: "good" },
            { label: "T-Bill Ambush (B5)", value: "4.15% Yield", note: "Stalking LLY / AAPL / JPM / MU dips", tone: "neutral" },
          ],
          headers: ["Balanced (Pick)", "Aggressive", "Div. Defensive", "Holdings & Factor Role"],
          rows: [
            {
              label: "B1 · US AI & Compute",
              badge: "≤40% Cap",
              tone: "good",
              cells: [
                { text: "36.0%", tone: "highlight", align: "right" },
                { text: "48.0%", align: "right" },
                { text: "4.0%", align: "right" },
                "Balanced: NVDA 9% + TSM 9% + AVGO 6% + VRT 4% + GOOGL 4% + AMZN 4%; Aggr adds AMD 5%; Def keeps TSM 4%",
              ],
            },
            {
              label: "B2 · China/HK Cash Cows",
              badge: "7.8x P/E",
              tone: "good",
              cells: [
                { text: "26.0%", tone: "good", align: "right" },
                { text: "33.0%", align: "right" },
                { text: "20.0%", align: "right" },
                "Balanced: Tencent 11% + BABA 6% + CATL-A 6% + Meituan 3%; harvests >10.8% ERP",
              ],
            },
            {
              label: "B3 · Resources, Energy & Japan",
              cells: [
                { text: "17.0%", align: "right" },
                { text: "13.0%", align: "right" },
                { text: "38.0%", tone: "good", align: "right" },
                "Balanced: Zijin-H 7% + CNOOC-H 6% + Shosha 4%; Def loads CNOOC-H 21% + Zijin 11% + Shosha 6%",
              ],
            },
            {
              label: "B4 · Defensives & Staples",
              cells: [
                { text: "11.0%", align: "right" },
                { text: "0.0%", align: "right" },
                { text: "23.0%", align: "right" },
                "Balanced: BRK.B 6% + Midea 5%; Def: Midea 14% + Fenjiu/Yangtze 9%",
              ],
            },
            {
              label: "B5 · USD T-Bills / Ambush",
              badge: "4.15% Yield",
              cells: [
                { text: "10.0%", align: "right" },
                { text: "6.0%", align: "right" },
                { text: "15.0%", align: "right" },
                "4.15% carry waiting for LLY ($1,180–1,250), AAPL ($270–295), JPM ($240–265), MU (<$580–620)",
              ],
            },
            {
              label: "= Total Weight / Return",
              rowKind: "total",
              cells: [
                { text: "100.0% (+31.55%)", tone: "highlight", align: "right" },
                { text: "100.0% (+36.00%)", align: "right" },
                { text: "100.0% (+27.99%)", align: "right" },
                "Cash dividend yield: Balanced 2.23% | Div. Defensive 4.53%",
              ],
            },
          ],
          callout: {
            title: "Execution Order: Deploy 90% Equities Now + Keep 10% B5 Powder",
            body: "Tencent (85.0; monitor $487M Ubisoft spend), Alibaba (+50.7%; >$10B AI ARR), Vertiv (19.6x), and Japan Shosha Alpha #1 Marubeni (+25.8%) sit in buy zones today (with Broadcom's ~$50B AI lease guarantee Kill Switch active); keep LLY, AAPL (79.2), JPM, and MU on B5 GTC limit orders.",
            tone: "tip",
          },
        },
      },
    },

    {
      id: "erp-contrast",
      released: true,
      layout: "chart",
      chart: "combo",
      source: "五大配置区远期 P/E 与股权风险溢价 ERP 对比（基于 4.95% 10Y 美债基准）",
      zh: {
        title: "全球估值与超额收益对比：为什么敢把 26% 仓位放进中港现金牛？",
        stance: "标普 500 估值 17.5 倍只比国债多赚 +0.76%，而中港现金牛仅 7.8 倍市盈率、给出 +10.8%+ 的超额回报空间，日本五大商社 15.0 倍也有 +4.7%+ 空间",
        summary:
          "当无风险美债利息高达 4.92%–4.96% 时，比一比各地股票的市盈率（左轴柱子，越低越便宜）和相对国债的超额回报空间（右轴折线，越高越划算）就知道钱该往哪走：中港现金牛价格不到美股大盘的一半，性价比垫子却厚了 10 倍以上，是平衡组合扛住高利率冲击的压舱石。",
        comboChart: {
          caption: "四大配置区远期市盈率（左轴柱状，单位：倍）vs. 股票相对国债的超额回报 ERP（右轴折线，单位：%）",
          categories: ["美股标普 500", "美股 AI 算力桶", "日本五大商社", "中港现金牛桶"],
          barName: "远期市盈率 (倍)",
          barValues: [17.5, 14.9, 15.0, 7.8],
          barSuffix: " 倍",
          lineName: "超额回报空间 (ERP)",
          lineValues: [0.76, 1.76, 4.7, 10.8],
          lineSuffix: "%",
        },
      },
      en: {
        title: "Cross-Market ERP Wedge: Why 26% Goes to 7.8x China/HK Cash Cows",
        stance: "SPX at 17.5x yields +0.76% ERP, whereas B2 China/HK (7.8x) offers +10.8%+ ERP and B3 Shosha (15.0x) offers +4.7%+ ERP",
        summary:
          "With 10Y UST yields near 4.96%, comparing forward P/E (left bars) against Equity Risk Premium (right line) clarifies why global capital must diversify: China/HK cash cows trade at under half of SPX's multiple while offering >10x the ERP cushion.",
        comboChart: {
          caption: "Forward P/E (Left Bars, x) vs. Equity Risk Premium (Right Line, %)",
          categories: ["S&P 500", "B1 US AI", "B3 Japan Shosha", "B2 China/HK"],
          barName: "Forward P/E",
          barValues: [17.5, 14.9, 15.0, 7.8],
          barSuffix: "x",
          lineName: "Equity Risk Premium",
          lineValues: [0.76, 1.76, 4.7, 10.8],
          lineSuffix: "%",
        },
      },
    },
  ],
};
