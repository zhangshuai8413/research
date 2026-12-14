import type { Book } from "../types";

export const roadmap2027Book: Book = {
  id: "roadmap2027",
  shelf: "allocation",
  updated: "2026-12-13",
  frame: {
    zh: {
      title: "读《2027 Q1 跨市场配置路线图》先抓这三问",
      points: [
        "12/9 沃什美联储刚加息 25bp 至 4.00%–4.25%、10Y 美债飙至 4.92%–4.96%（周内触及 5.01%），标普 17.5x 的股权风险溢价（ERP +0.76%）还剩多少吸引力？",
        "台积电 11 月营收暴增 +63.5% 至 NT$5,619.1 亿锁死 AI 硬件景气度，为什么仍要给美股 AI 桶设死 ≤40% 硬上限，而把 26% 仓位配给 7.8x PE 的中港现金牛？",
        "平衡型（+31.55% 预期回报、2.23% 股息）、进取型（+36.00%）与股息防御型（+27.99%、4.53% 股息）三套 100.0% 精确组合如何落地执行？",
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
    title: "2027 Q1 跨市场配置路线图：5.01% 美债下的 24 股天梯与五桶策略",
    stance: "以“7.8x 中港现金牛（ERP 10.8%+）+ 14.9x 美股 AI 算力硬约束 + 15.0x 日本商社”对冲 4.96% 美债利率，平衡组合目标 +31.55%",
    blurb:
      "基于 2026-12-10 沃什美联储加息 25bp 至 4.00%–4.25% 与台积电 11 月营收 +63.5% 最新锚点：归一化 24 只跨市场核心标的 100 分基因天梯（礼来 93.3 居首、英伟达 90.0、博通 88.0、台积电 87.5），拆解五大正交因子桶与三套 100% 精确配置模型，并给出 10% 美债伏击池的价格触发器。",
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
        title: "宏观总纲：4.96% 无风险利率逼出跨市场 ERP 大搬家",
        stance: "标普 17.5x 仅剩 +0.76% ERP，而中国/港股核心桶 7.8x 享 +10.8%+ 溢价——必须用正交因子分散而非押注单一贝塔",
        summary:
          "2026 年 12 月 9 日凯文·沃什执掌的 FOMC 加息 25bp 至 4.00%–4.25%，次日 12/10 公布的美国 11 月 CPI 录得 -0.1% MoM / +3.7% YoY，10 年期美债收益率周内触及 5.01%（收于 4.92%–4.96%）。同一天，台积电公布 11 月营收 NT$561.91B（+63.5% YoY）提前锁死 Q4 超预期。当 AI 景气极强但无风险利率逼近 5% 时，标普 500 的股权风险溢价（ERP）被压缩至 +0.76%，迫使资金寻找高 ERP 现金牛与硬资源对冲。",
        points: [
          {
            judge: "核心矛盾一：美债 4.96% 吞噬标普 +0.76% 溢价，AI 桶买的是 14.9x 真成长",
            contrast: {
              left: "SPX 17.5x (+0.76% ERP)",
              leftLabel: "美股大盘盈利收益率 5.71% − 4.95% 美债",
              right: "B1 AI 桶 14.9x (+1.76% ERP)",
              rightLabel: "2027E 增速 +25%~+40% 对冲利率压制",
            },
            anchor:
              "在 5% 利率面前，平庸的 17.5x 大盘股毫无吸引力；而经过 H2 回撤的 B1 美股 AI 核心桶整体估值降至 14.9x，用 +1.76% ERP 叠加 30%+ 盈利增速硬扛利率逆风。",
            so: "美股仓位严守 ≤40% 硬上限（平衡型 36%），只买英伟达、台积电、博通、Vertiv 等极核。",
          },
          {
            judge: "核心矛盾二：7.8x 中港现金牛（+10.8%+ ERP）与 15x 日本商社（+4.7%+ ERP）",
            contrast: {
              left: "7.8x PE / +10.8%+ ERP",
              leftLabel: "B2 中港现金牛（腾讯/阿里/宁德/美团）",
              right: "15.0x PE / +4.7%+ ERP",
              rightLabel: "B3 日股商社与资源（丸红/紫金/海油）",
            },
            anchor:
              "中港核心资产经历深蹲后综合 P/E 仅 7.8x（盈利收益率 ~12.8%，即使对标本地利率仍享有 >10.8% 超额 ERP）；日本五大商社（15.0x PE）受益 161 日元汇兑与通胀，与美股科技呈现低相关。",
            so: "用 B2（26%）+ B3（17%）合计 43% 仓位构建高 ERP 与实体资源防火墙。",
          },
          {
            judge: "核心纪律三：留足 10% 美元短债（4.15%）专等四大伏击价格",
            contrast: {
              left: "4.15% 现金底座",
              leftLabel: "B5 美元短债无风险利息垫底",
              right: "三大精确击球线",
              rightLabel: "LLY $1,180–1,250 · AAPL $270–295 · JPM $240–265 · MU <$580–620",
            },
            anchor:
              "礼来（93.3 分，12/11 报 $1,374.86 且 Foundayo 获 T2D 批准）与新纳入的苹果（79.2 分，伏击 $270–$295）、JPM 及美光均不追高；保留 10% 美元短债赚取 4.15% 票息并静候 Q1 利率波动黄金坑。",
            so: "不把所有子弹打在第一天，是跨市场组合跑赢大盘的核心纪律。",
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
        title: "24 股归一化基因天梯：礼来 93.3 夺魁，前十强均超 85 分",
        stance: "把美、中港、日、台 24 只核心研报标的拉齐至 100 分制：前五为礼来 93.3、英伟达 90.0、博通 88.0、台积电 87.5、宁德/亚马逊 86.7",
        summary:
          "统一商业模式护城河、资本回报、财务健壮度与增长能见度六大基因并归一化至 100 分：药王礼来（93.3）与英伟达（90.0）站稳 90 分俱乐部，博通、台积电、宁德时代、亚马逊、腾讯（7.0:1 赔率）、谷歌、AMD、伯克希尔构成 85–88 分黄金中坚。",
        categories: [
          "礼来 LLY",
          "英伟达 NVDA",
          "博通 AVGO",
          "台积电 TSM",
          "宁德 CATL",
          "亚马逊 AMZN",
          "腾讯 0700",
          "谷歌 GOOGL",
          "AMD",
          "伯克希尔 BRK",
          "Vertiv VRT",
          "药明康德",
          "阿里 BABA",
          "日本商社",
          "紫金 H",
          "美的",
          "摩根大通 JPM",
          "山西汾酒",
          "美团 3690",
          "牧原 H",
          "美光 MU",
          "中海油 H",
          "立讯 H",
          "英特尔 INTC",
        ],
        seriesName: "归一化基因评分 (满分 100)",
        suffix: "",
        appendix: {
          title: "展开核对：24 只标的完整分值与桶位归属",
          items: [
            { label: "Top 1–8 (85.0–93.3)", value: "LLY 93.3 / NVDA 90.0 / AVGO 88.0 / TSM 87.5 / CATL 86.7 / AMZN 86.7 / Tencent 85.0 / GOOGL 85.0", note: "腾讯同时拥有全场顶尖 7.0:1 盈亏赔率" },
            { label: "9–16 名 (76.7–85.0)", value: "AMD 85.0 / BRK.B 85.0 / VRT 82.0 / WuXi 80.8 / Alibaba 79.2 / Shosha 78.3 / Zijin-H 76.7 / Midea 76.7", note: "覆盖 AI 二线、防御压舱、资源商社与中港价值修复" },
            { label: "17–24 名 (60.0–76.0)", value: "JPM 76.0 / Fenjiu 75.0 / Meituan 73.3 / Muyuan-H 70.0 / MU 65.0 / CNOOC-H 63.3 / Luxshare-H 63.3 / INTC 60.0", note: "JPM 与 MU 需严格等待击球区；CNOOC-H 凭高股息入选防御桶" },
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
        title: "五大正交因子桶 & 三套 100.0% 模型组合权重矩阵",
        stance: "平衡型预期回报 +31.55%（2.23% 股息）、进取型 +36.00%、股息防御型 +27.99%（4.53% 股息），均严守 100.0% 合计",
        summary:
          "根据风险承受力与现金流诉求，把五大正交因子桶（B1 美股 AI 算力、B2 中港现金牛、B3 资源能源与日股、B4 防御与消费基石、B5 美元短债伏击池）装配为三套即插即用实盘组合，平衡型严格锁死 B1 ≤40%（实配 36.0%）。",
        sheet: {
          caption: "2027 Q1 三套跨市场实盘组合分桶权重与预期收益对比（精确合计 100.0%）",
          kpis: [
            { label: "平衡型 (主推荐)", value: "+31.55%", note: "12–18M 总回报 · 2.23% 现金股息", tone: "good" },
            { label: "进取型", value: "+36.00%", note: "B1 48% + B2 33% 进攻配置", tone: "good" },
            { label: "股息防御型", value: "+27.99%", note: "4.53% 高现金股息 · B1 仅 4%", tone: "good" },
            { label: "美债伏击池 (B5)", value: "4.15% Yield", note: "待机 LLY / AAPL / JPM / MU 黄金坑", tone: "neutral" },
          ],
          headers: ["平衡型 (推荐)", "进取型", "股息防御型", "核心持仓明细与角色"],
          rows: [
            {
              label: "B1 · 美股 AI 与算力底座",
              badge: "平衡 ≤40%",
              tone: "good",
              cells: [
                { text: "36.0%", tone: "highlight", align: "right" },
                { text: "48.0%", align: "right" },
                { text: "4.0%", align: "right" },
                "平衡：NVDA 9% + TSM 9% + AVGO 6% + VRT 4% + GOOGL 4% + AMZN 4%；进取加配 AMD 5%；防御仅留 TSM 4%",
              ],
            },
            {
              label: "B2 · 中港互联网与电池现金牛",
              badge: "7.8x PE",
              tone: "good",
              cells: [
                { text: "26.0%", tone: "good", align: "right" },
                { text: "33.0%", align: "right" },
                { text: "20.0%", align: "right" },
                "平衡：腾讯 11% + 阿里 6% + 宁德-A 6% + 美团 3%；享受 +10.8%+ ERP 与 FCF 修复",
              ],
            },
            {
              label: "B3 · 资源、能源与日本商社",
              tone: "neutral",
              cells: [
                { text: "17.0%", align: "right" },
                { text: "13.0%", align: "right" },
                { text: "38.0%", tone: "good", align: "right" },
                "平衡：紫金-H 7% + 中海油-H 6% + 五大商社(丸红) 4%；防御型重仓海油 21% + 紫金 11% + 商社 6%",
              ],
            },
            {
              label: "B4 · 跨市场防御与消费红利",
              cells: [
                { text: "11.0%", align: "right" },
                { text: "0.0%", align: "right" },
                { text: "23.0%", align: "right" },
                "平衡：伯克希尔 BRK.B 6% + 美的 5%；防御型：美的 14% + 汾酒/长电 9%",
              ],
            },
            {
              label: "B5 · 美元短债 / 伏击现金池",
              badge: "4.15% 票息",
              cells: [
                { text: "10.0%", align: "right" },
                { text: "6.0%", align: "right" },
                { text: "15.0%", align: "right" },
                "无风险 4.15% 收益垫底，专待 LLY ($1,180–1,250)、AAPL ($270–295)、JPM ($240–265)、MU (<$580–620)",
              ],
            },
            {
              label: "= 组合合计权重 / 预期总回报",
              rowKind: "total",
              cells: [
                { text: "100.0% (+31.55%)", tone: "highlight", align: "right" },
                { text: "100.0% (+36.00%)", align: "right" },
                { text: "100.0% (+27.99%)", align: "right" },
                "现金股息率：平衡 2.23%｜股息防御 4.53%",
              ],
            },
          ],
          callout: {
            title: "执行顺序建议：先建 90% 权益底仓 + 保留 10% B5 短债伏击",
            body: "当前腾讯（85.0 分，盯防 $487M 育碧投资纪律）、阿里（+50.7%，AI ARR >$10B）、Vertiv（19.6x）与日本商社 Alpha #1 丸红（+25.8%）已入击球区，同时博通增设 ~$50B AI 租赁担保 Kill Switch；礼来、苹果（79.2 分）、JPM 与美光放入 10% 短债伏击单。",
            tone: "tip",
          },
        },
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
        title: "跨市场估值与 ERP 剪刀差：为何 26% 仓位敢配中港？",
        stance: "标普 17.5x 仅给 +0.76% ERP，而 B2 中港桶以 7.8x P/E 给出 +10.8%+ ERP，B3 商社 15.0x 给出 +4.7%+ ERP",
        summary:
          "当无风险美债高达 4.92%–4.96% 时，静态估值（左轴）与超额风险溢价 ERP（右轴）的剪刀差决定跨市场资金流向：B2 中港现金牛以不到标普一半的估值提供了逾 10 倍的 ERP 安全垫，成为平衡型组合吸收利率冲击的压舱石。",
        comboChart: {
          caption: "跨市场核心桶远期 P/E（左轴柱状，x）vs. 股权风险溢价 ERP（右轴折线，%）",
          categories: ["标普 SPX", "B1 美股 AI", "B3 日本商社", "B2 中港现金牛"],
          barName: "远期市盈率 P/E",
          barValues: [17.5, 14.9, 15.0, 7.8],
          barSuffix: "x",
          lineName: "股权风险溢价 ERP",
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
