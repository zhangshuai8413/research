import type { Book } from "../types";

export const crowdstrikeBook: Book = {
  id: "crowdstrike",
  shelf: "company",
  updated: "2026-12-31",
  frame: {
    zh: {
      title: "看懂 CrowdStrike（CRWD），先抓这 3 个大白话问题",
      points: [
        "1. 439 亿美元全股票吞下 Zscaler，股价飙到 $281.29，现在追进去能躺赢吗？千万别追高！这是一门无可挑剔的顶级网安生意，但当前票价已经疯狂透支：对应 FY27E ARR 高达 41 倍、对应自由现金流高达 145 倍，哪怕按合并后最乐观的 FY28 备考口径还要 95 倍 FCF！",
        "2. 2024 年蓝屏宕机的阴影彻底过去了吗？不仅彻底过去，还越打越猛！Q3 期末 ARR 冲上 62.6 亿美元（连续 5 季加速至 +27%），单季净新增 ARR 暴增 58% 至创纪录的 4.19 亿美元，AI 智能体安全新品 Falcon Guardian 首年就破 1 亿美元 ARR！",
        "3. 表观 19 亿美元自由现金流有多少水分？巨大！公司每年股权激励（SBC）高达 13 亿美元+（占营收约 25%），剔除 SBC 后真实所有者自由现金流只有 5.5–6.5 亿美元；基准目标 $220（-21.8%），坚决不追高，耐心等 $170–$200 左侧区间！",
      ],
    },
  },
  zh: {
    title: "CrowdStrike（CRWD）：439 亿吞并 Zscaler 打造全栈网安帝国，41 倍 ARR 坚决不追高",
    stance: "Q3 净新增 ARR 暴增 58%、收购 Zscaler 补齐零信任拼图，但 41x ARR / 145x FCF 零容错率；基准目标 $220（-21.8%），坚决不追高，等 $170–$200 左侧坑",
    blurb:
      "基于 2026 年 12 月 31 日 $281.29 报价与 Q3 FY27 季报，拆清四笔明账：① 439 亿美元全股票收购 Zscaler 打造百亿营收全栈网安帝国的终局逻辑；② 连续 5 季加速的 ARR 与 Falcon Guardian 首年破亿背后的 AI 安全税；③ 剔除 13 亿+ 巨额 SBC 后的真实所有者现金流排雷；④ 反垄断风险与三情景目标价。",
  },
  chapters: [
    {
      id: "verdict",
      released: true,
      layout: "thesis",
      source: "CrowdStrike Holdings Q3 FY27 SEC 8-K（2026-11-23）；行情截至 2026-12-31（$281.29）",
      zh: {
        title: "一页结论：伟大公司、极端泡沫票价，宁可踏空也绝不接最后一棒",
        stance: "现价 $281.29 距 52 周高点仅 -2.0%，总市值 2,804 亿美元（合并 Zscaler 备考破 3,240 亿），基准目标 $220（-21.8%）",
        summary:
          "CrowdStrike 不仅彻底走出 2024 年蓝屏阴霾，更在 2026 年 11 月抛出网安史上最震撼的世纪并购——以 439 亿美元全股票收购零信任巨头 Zscaler。基本面几乎满分，但 41 倍 EV/ARR、145 倍 FCF（剔除 SBC 超 200 倍）的极端定价已彻底透支未来多年增长，任何反垄断延期或整合摩擦都将引发剧烈杀估值。",
        points: [
          {
            judge: "核心判断一：连续 5 季 ARR 加速 + 439 亿吞并 Zscaler，基本面封神",
            contrast: {
              left: "$62.6 亿（+27%）",
              leftLabel: "Q3 FY27 期末 ARR，连续 5 个季度增速反弹",
              right: "$4.19 亿（+58%）",
              rightLabel: "单季净新增 ARR 创历史新高，全年增速指引上调至 +45%",
            },
            anchor:
              "端点安全霸主（CRWD）叠加零信任网络霸主（Zscaler，换股比例 1.135:1），合并后年化营收直奔 95–100 亿美元，正面碾压 Palo Alto 与微软安全。同时 AI 智能体安全新品 Falcon Guardian 首年即破 1 亿美元 ARR，印证网安是 AI 时代的刚性伴生税。",
            so: "生意质地与护城河无可挑剔，是 AI Agent 时代当之无愧的安全操作系统。",
          },
          {
            judge: "核心判断二：穿透巨额股权激励（SBC），真实所有者现金流被严重高估",
            contrast: {
              left: "$18.5–$19.5 亿",
              leftLabel: "FY27 全年表观自由现金流预期（Q3 利润率 30.0%）",
              right: "$5.5–$6.5 亿",
              rightLabel: "扣除 ~13 亿+ SBC 后的真实所有者自由现金流",
            },
            anchor:
              "Q3 Non-GAAP 营业利润高达 4.055 亿美元，但 GAAP 营业利润仍是 -80 万美元——中间高达 4.063 亿美元的落差主要来自占营收约 25% 的巨额股权激励！合并 Zscaler 后，两家高 SBC 公司的年化股权激励将进一步突破 20 亿美元，并新增超 350 亿美元商誉与无形资产。",
            so: "只看 Non-GAAP 和表观 FCF 会严重低估持续隐性稀释对股东回报的侵蚀。",
          },
          {
            judge: "核心判断三：30 倍远期市销率 + 负偏度赔率，坚决不追高",
            contrast: {
              left: "~95x（备考 FY28E FCF）",
              leftLabel: "合并 Zscaler 后约 3,240 亿备考市值对应估值",
              right: "$220（-21.8%）",
              rightLabel: "基准目标价明显低于现价 $281.29，熊市底看 $165（-41.3%）",
            },
            anchor:
              "历史上几乎没有任何体量超过 3,000 亿美元的软件巨头能长期维持 30 倍远期市销率。哪怕并购顺利获批、备考增速维持 25%，只要市场回归 22 倍市销率 / 70 倍 FCF 的理性龙头估值，股价就会向 $220 回落。",
            so: "把 CrowdStrike 放进顶级观察池，耐心等反垄断审查或大盘回调砸出 $170–$200 左侧坑。",
          },
        ],
        deepDives: [
          {
            tag: "SBC 穿透与 Zscaler 交易审计",
            prompt: "点开排雷：为什么 GAAP 几乎不赚钱，Non-GAAP 却赚了 4 亿美元？",
            summary: "核心结论：Q3 单季 GAAP 营业利润 -0.8M vs Non-GAAP 营业利润 +405.5M，4.063 亿美元差额几乎全靠把员工股权激励（SBC）加回去；合并 Zscaler 后年化 SBC 将破 20 亿美元！",
            points: [
              {
                label: "严扣 SBC 后的真实估值超 200 倍",
                value: "表观 EV/FCF ~145x vs 扣 SBC 所有者 FCF >200x",
                text: "虽然 Q3 靠利息收入实现 GAAP 归母净利首次转正（+$24.9M），但主业 GAAP 营业利润仍未转正，高 SBC 稀释不可忽视。",
              },
              {
                label: "$439 亿全股票收购 Zscaler 的双刃剑",
                value: "独立净现金 +$46 亿 vs 新增商誉 >$350 亿",
                text: "截至 2026-10-31 账面现金 53.7 亿、长期债券仅 7.5 亿，独立资产负债表很干净；但全股票并购 Zscaler 将带来超 350 亿美元商誉与巨大的跨团队整合挑战。",
              },
            ],
            more: {
              buttonLabel: "查看 Q3 FY27 核心数据与 Zscaler 并购关键条款",
              title: "CrowdStrike Q3 FY27 财务与并购穿透清单",
              items: [
                { label: "独立市值 / 合并备考市值", value: "$2,804 亿 / ~$3,240 亿", note: "换股比例 1.135 CRWD 换 1 ZS（~$439 亿）" },
                { label: "账面现金 / 长期债务", value: "$53.7 亿 / ~$7.5 亿", note: "独立净现金约 +$46 亿" },
                { label: "Q3 GAAP vs Non-GAAP 营业利润", value: "-$0.8M vs +$405.5M", note: "差额 $406.3M，SBC 占营收约 25%" },
                { label: "Falcon Guardian（AI 安全新品）", value: "首年 ARR 破 $1 亿", note: "验证企业 AI 智能体安全刚需" },
              ],
            },
          },
        ],
      },
    },
    {
      id: "results",
      released: true,
      layout: "sheet",
      source: "CrowdStrike Q3 FY27 Official SEC 8-K（截至 2026-10-31，单位：百万美元 US GAAP）",
      zh: {
        title: "Q3 FY27 业绩拆解：订阅毛利 79% + 现金流暴增 60%，唯独 SBC 扎眼",
        stance: "总营收 15.83 亿美元（+28.3%）、单季 FCF 4.74 亿美元（+60%），Q4 期末 ARR 冲向 67.15 亿美元",
        summary:
          "从业务增长与现金流看，Q3 FY27 是一份无懈可击的答卷：订阅毛利率高达 79%（Non-GAAP 82%），GAAP 归母净利正式转正至 +2,490 万美元；但买方必须同步盯死 4.06 亿美元的季度 Non-GAAP 调节项（SBC）。",
        sheet: {
          caption: "CrowdStrike Q3 FY27 利润表对账与 Q4 / FY27 指引（单位：百万美元）",
          kpis: [
            { label: "期末 ARR", value: "$62.6 亿", note: "同比 +27%，连续 5 季增速加速", tone: "good" },
            { label: "单季净新增 ARR", value: "$4.19 亿", note: "同比暴增 +58%，创历史新高", tone: "good" },
            { label: "Non-GAAP 调节差额", value: "$406.3M", note: "主要为 SBC，占单季营收约 25%", tone: "warn" },
          ],
          headers: ["Q3 FY27 实际", "同比变动", "Q4 / FY27 指引与买方质量注释"],
          rows: [
            { label: "订阅营收（Subscription）", cells: ["1,502.9", "+28.6%", "GAAP 订阅毛利率 79%（Non-GAAP 82%）"], tone: "good" },
            { label: "专业服务营收", cells: ["80.5", "+22.8%", "事件响应与安全咨询导流入口"] },
            { label: "总营收（Total Revenue）", cells: ["1,583.4", "+28.3%", "Q4 指引 1,638–1,644；FY27 全年 ~$60.8 亿"], rowKind: "total" },
            { label: "GAAP 毛利润（毛利率）", cells: ["1,202.2（75.9%）", "+29.6%", "营业费用 1,202.9（S&M 558.5 + R&D 450.0 + G&A 194.4）"] },
            { label: "GAAP 营业利润", cells: ["-0.8", "接近盈亏平衡", "去年同期 -62.2，主业距 GAAP 盈利一步之遥"], tone: "warn" },
            { label: "Non-GAAP 营业利润", cells: ["405.5", "+53.3%", "Q4 指引 438.1–441.5；含巨额 SBC 加回"], rowKind: "total" },
            { label: "GAAP / Non-GAAP 归母净利", cells: ["+24.9 / 354.9", "转正 / +44.6%", "Non-GAAP EPS $0.34（Q4 指引 $0.36）"] },
            { label: "单季 OCF / FCF", cells: ["665.2 / 474.4", "FCF +60%", "FCF 利润率 30.0%；全年 FCF 预计 $18.5–$19.5 亿"], tone: "good" },
          ],
        },
      },
    },
    {
      id: "growth",
      released: true,
      layout: "chart",
      chart: "combo",
      source: "CrowdStrike 独立 FY27E 与合并 Zscaler 后 FY28E 备考模型",
      zh: {
        title: "合并终局：备考营收破百亿美元，但 3,240 亿市值仍太贵",
        stance: "合并 Zscaler 后 FY28E 备考营收将达 105–110 亿美元、备考 FCF 达 33–35 亿美元，但现价仍高达 95 倍备考 FCF",
        summary:
          "哪怕把 Zscaler 全部并表、并给予高增长预期，合并体在当前股价下依然高达 ~30 倍 FY28E EV/Sales 与 ~95 倍 EV/FCF，留给估值继续扩张的空间几乎为零。",
        comboChart: {
          caption: "CrowdStrike 营收跃升路径（柱体，亿美元）与现价隐含 EV/FCF（折线，倍）",
          categories: ["FY27E 独立口径", "FY28E 合并备考"],
          barName: "总营收",
          barValues: [60.8, 107.5],
          barSuffix: " 亿美元",
          lineName: "现价隐含 EV/FCF",
          lineValues: [145, 95],
          lineSuffix: "x",
        },
        mermaid: {
          caption: "CrowdStrike + Zscaler“全栈网安帝国”合并终局与估值约束",
          code: `flowchart LR
  A["CrowdStrike（端点/云/身份/AI 代理安全）"] --> C["$439 亿全股票合并 · 备考市值 ~$3,240 亿"]
  B["Zscaler（零信任网络交换 SSE/ZTNA）"] --> C
  C --> D["FY28E 备考营收 ~$107.5 亿 · FCF ~$34 亿"]
  D --> E["现价隐含 30x Sales / 95x FCF → 零容错率"]`,
        },
      },
    },
    {
      id: "redflags",
      released: true,
      layout: "flow",
      source: "CrowdStrike 反垄断审查、超大规模并购整合与微软竞争追踪",
      zh: {
        title: "三大风险排雷：DOJ 反垄断狙击、439 亿并购整合阵痛与微软低价捆绑",
        stance: "在 41 倍 ARR 的悬崖边上，只要 DOJ 发起二次审查或销售团队动荡，股价就可能瞬间回撤 30%–40%",
        summary:
          "高估值本身就是最大的风险放大器。未来 12 个月，反垄断审批、两大网安巨头的销售整合、以及微软 M365+Copilot 捆绑反扑，任何一项出岔子都会引发估值剧烈均值回归。",
        flow: {
          caption: "CrowdStrike 三大核心风险穿透核验",
          stages: [
            {
              title: "验真一：美国 DOJ / 欧盟反垄断机构否决或苛刻阻挠 Zscaler 收购",
              badge: "2027 Q1 首场大考",
              tone: "warn",
              bottleneck: "两大网安巨头合体体量庞大，若触发 DOJ 二次审查（Second Request）甚至被否决，高溢价并购预期将瞬间瓦解。",
              catalyst: "端点安全与零信任网络属于互补而非直接重叠，长期获批概率存在但耗时难料。",
              result: "紧盯 2027 年 1–2 月反垄断申报与股东投票进展。",
              metric: "关键节点：2027 年 1–2 月 DOJ 动向",
            },
            {
              title: "验真二：439 亿巨额并购引发研发与销售团队动荡，ARR 失速",
              badge: "整合执行大考",
              tone: "mid",
              bottleneck: "软件史上超 400 亿美元的并购极少一帆风顺，若销售重叠摩擦导致大客户续约率下滑、净新增 ARR 跌破 20%，杀估值将极其惨烈。",
              catalyst: "Falcon Flex 弹性订阅合约已证明公司极强的平台交叉销售能力。",
              result: "2027 下半年交割后死盯净新增 ARR 增速与 FCF 增厚兑现度。",
              metric: "增速红线：ARR 增速跌破 20%",
            },
            {
              title: "验真三：高 SBC 长期不降（>22%）+ 微软捆绑低价反扑",
              badge: "盈利质量与竞争红线",
              tone: "fast",
              bottleneck: "若 SBC 长期超 22% 令 GAAP OPM 无法迈过 15%，或微软借 M365+Copilot 挤压中端预算，30 倍市销率将彻底站不住脚。",
              catalyst: "高端企业客户对单一生态锁定存在天然戒心，仍偏好独立中立的网安龙头。",
              result: "坚持不追高，把所有不确定性折算进 $170–$200 左侧买入价里。",
              metric: "SBC 红线：占营收 >22%",
            },
          ],
        },
      },
    },
    {
      id: "valuation",
      released: true,
      layout: "scenarios",
      source: "CrowdStrike 合并 Zscaler 后 FY2028E 备考估值模型；锚定 2026-12-31 收盘价 $281.29",
      zh: {
        title: "贵不贵与击球区：基准目标 $220（-21.8%），坚决不追高、等 $170–$200",
        stance: "现价 $281.29 对应熊/基/牛目标 $165 / $220 / $315，赔率为负偏度，只有跌入 $170–$200 才值得左侧动手",
        summary:
          "哪怕在最顺滑的基准情景下——Zscaler 收购顺利获批、备考增速维持 25%——只要估值从 30 倍备考市销率理性回归至 22 倍（70 倍备考 FCF），12 个月目标价也只有 $220（-21.8%）。好公司不等于好价格，严守纪律、静待泡沫降温。",
        scenarios: {
          caption: "锚定现价 $281.29：未来 12 个月三情景目标价标尺（FY28E 备考口径）",
          cards: [
            {
              tag: "熊市情景 · 审查受阻 + 杀估值",
              title: "DOJ 阻挠并购或整合动荡 + ARR 跌破 20% + 杀至 17x Sales",
              headline: "$165（-41.3%）",
              tone: "bear",
              range: { min: 165, max: 165, scaleMax: 330, baseline: 281.29, baselineLabel: "现价 $281.29", unit: "美元" },
              metrics: [
                { label: "备考 EV/Sales", value: "17.0x" },
                { label: "备考 EV/FCF", value: "~55x" },
              ],
              premise: "反垄断审查受阻或销售整合失速，泡沫估值迎来剧烈出清。",
              verdict: "跌入 $170 附近反而成为十年一遇的左侧黄金买点。",
            },
            {
              tag: "基准情景 · 回归理性龙头估值",
              title: "收购获批 + 增速稳守 25% + 估值回归 22x Sales / 70x FCF",
              headline: "$220（-21.8%）",
              tone: "base",
              range: { min: 220, max: 220, scaleMax: 330, baseline: 281.29, baselineLabel: "现价 $281.29", unit: "美元" },
              metrics: [
                { label: "备考 EV/Sales", value: "22.0x" },
                { label: "备考 EV/FCF", value: "~70x" },
              ],
              premise: "基本面按剧本完美兑现，但市场不再为 3,200 亿美元巨头支付 30 倍市销率。",
              verdict: "现价下行空间大于上行空间，坚决不追高。",
            },
            {
              tag: "牛市情景 · AI 泡沫延续",
              title: "Agentic 安全引爆 30%+ 增速 + 维持 31x Sales / 100x FCF",
              headline: "$315（+12.0%）",
              tone: "bull",
              range: { min: 315, max: 315, scaleMax: 330, baseline: 281.29, baselineLabel: "现价 $281.29", unit: "美元" },
              metrics: [
                { label: "备考 EV/Sales", value: "31.0x" },
                { label: "备考 EV/FCF", value: "~100x" },
              ],
              premise: "AI 智能体安全需求全面井喷，市场继续给予稀缺软件龙头极致泡沫溢价。",
              verdict: "即便极度乐观上行也仅 +12%，盈亏比完全不划算。",
            },
          ],
          gauges: {
            title: "5 条核心证伪红线（触及即重估）",
            items: [
              { index: "01", label: "反垄断亮红灯", signal: "美国 DOJ 或欧盟否决或附加苛刻条件阻挠 Zscaler 收购" },
              { index: "02", label: "并购整合失速", signal: "销售与研发动荡致大客户续约下滑、净新增 ARR 增速 <20%" },
              { index: "03", label: "SBC 居高不下", signal: "股权激励长期超营收 22%，GAAP 营业利润率难破 15%" },
              { index: "04", label: "微软捆绑反扑", signal: "Microsoft Security 借 M365+Copilot 低价明显抢走中端预算" },
              { index: "05", label: "内核事故重演", signal: "再度发生重大内核级系统宕机或安全漏洞摧毁品牌信任" },
            ],
          },
        },
        deepDives: [
          {
            tag: "未来 12 个月关键催化日历",
            prompt: "点开看日历：什么事件最可能砸出 $170–$200 的上车良机？",
            summary: "核心结论：2027 年 1–2 月反垄断审查风声与 3 月初全年财报指引，是最容易引发高估值剧烈波动的窗口。",
            points: [
              {
                label: "2027 年 1–2 月：Zscaler 并购反垄断申报与股东投票",
                value: "盯紧是否触发 DOJ 二次审查",
                text: "任何监管问询或交割延期新闻，都可能让 41 倍 ARR 的拥挤筹码迅速踩踏。",
              },
              {
                label: "2027 年 3 月上旬 & 下半年：Q4 FY27 财报 + 交割落地",
                value: "验证年末 ARR 破 $67.2 亿与 Falcon Guardian 增速",
                text: "追踪 FY28 独立指引与交割后首年备考 FCF 增厚是否如期兑现。",
              },
            ],
          },
        ],
      },
    },
  ],
};
