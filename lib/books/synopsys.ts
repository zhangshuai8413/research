import type { Book } from "../types";

export const synopsysBook: Book = {
  id: "synopsys",
  shelf: "company",
  updated: "2026-12-31",
  frame: {
    zh: {
      title: "看懂新思科技（SNPS），先抓这 3 个大白话问题",
      points: [
        "1. 行情软件显示新思科技市盈率高达 100 倍，是不是贵得离谱？天大的会计假象！并购物理仿真霸主 Ansys 带来 16.13 亿美元非现金无形资产摊销，还原真实盈利后 FY27E Non-GAAP 市盈率仅 21.6 倍，哪怕把股权激励 100% 当真实费用硬扣也才 27.6 倍。",
        "2. 吞并 Ansys 后的整合进展和负债风险怎么样？教科书级完美整合：FY26 营收暴增 38.6% 至 97.74 亿美元，自由现金流翻倍冲上 30.36 亿美元，仅用一年就把净负债从 105.2 亿暴砍 39% 至 64.3 亿，在手积压订单更创纪录飙至 140 亿美元。",
        "3. 为什么说 $411.41（距高点回调 23.7%）是美股硬科技罕见的左侧黄金坑？老二 Cadence 营收只有新思的 58%，市值（747 亿美元）却几乎与新思（783 亿美元）持平——买新思基准目标 $555（+34.9%），赔率高达 2.79:1。",
      ],
    },
  },
  zh: {
    title: "新思科技（SNPS）：100 倍市盈率是会计假象，21.6 倍抄底“芯片到系统”软件霸主",
    stance: "吞并 Ansys 整合超预期（FCF 翻倍至 30.4 亿美元、净负债一年暴降 39%），FY27E Non-GAAP 仅 21.6 倍（硬扣 SBC 27.6 倍）；基准目标 $555（+34.9%），现价 $411.41 赔率 2.79:1",
    blurb:
      "基于 2026 年 12 月 30 日 $411.41 报价与 FY2026 官方年报（2026-12-08），拆清四笔明账：① 穿透 16.13 亿美元无形资产摊销，还原 21.6 倍 Non-GAAP / 27.6 倍含 SBC 真实估值；② 为什么新思营收比 Cadence 大 70% 市值却几乎相同；③ 一年暴降 40.9 亿净负债的恐怖现金流与 Agentic AI 收费升级；④ 三情景目标价与 5 条证伪红线。",
  },
  chapters: [
    {
      id: "verdict",
      released: true,
      layout: "thesis",
      source: "新思科技 Q4 & FY2026 官方年报（2026-12-08）；行情截至 2026-12-30（$411.41）",
      zh: {
        title: "一页结论：市场被 100 倍表观市盈率吓跑，留出 2.79:1 罕见赔率",
        stance: "FY26 自由现金流翻倍至 30.36 亿美元、积压订单飙至 140 亿美元；现价 $411.41 处于 $380–$430 左侧黄金击球区",
        summary:
          "完成对物理仿真霸主 Ansys 的世纪并购后，新思科技成为全球唯一打通“芯片设计（EDA）到整机物理仿真（Systems）”的超级工程软件垄断巨头。尽管 FY26 年报各项核心指标全面爆表，但受并购摊销扭曲 GAAP 利润及市场担忧并购负债影响，股价仍较 52 周高点深跌 23.7%，形成了美股硬科技软件中极其罕见的错误定价。",
        points: [
          {
            judge: "核心判断一：剔除非现金摊销，21.6 倍 Non-GAAP / 27.6 倍含 SBC 是地板价",
            contrast: {
              left: "21.6x（含 SBC 27.6x）",
              leftLabel: "新思科技 FY27E 真实估值（营收 $111.5 亿）",
              right: "54.1x GAAP P/E",
              rightLabel: "老二 Cadence（市值 $747 亿，营收仅新思 58%）",
            },
            anchor:
              "并购 Ansys 带来 16.13 亿美元非现金无形资产摊销，把表观 GAAP 市盈率扭曲到 100 倍。但按 FY27 官方指引 Non-GAAP EPS $19.08（+23.7%）算仅 21.6 倍；即便把占营收 8.7%（约 9.7 亿美元）的股权激励 100% 硬扣，真实所有者盈利也高达 28.5 亿美元（$14.92/股），仅 27.6 倍。",
            so: "营收规模比 Cadence 大 70%、全栈护城河更深，市值却几乎一样，这是赤裸裸的估值剪刀差。",
          },
          {
            judge: "核心判断二：自由现金流翻倍冲上 30.4 亿美元，净负债一年暴砍 39%",
            contrast: {
              left: "$30.36 亿（+125%）",
              leftLabel: "FY26 自由现金流（FCF 利润率 31.1%）",
              right: "$105.2 亿 → $64.3 亿",
              rightLabel: "净负债仅用一年暴降 $40.9 亿（-38.9%）",
            },
            anchor:
              "市场此前最怕 Ansys 并购负债压垮资产负债表、拖延回购。结果新思靠高达 31.1% 的 FCF 利润率，一年就将净负债/调整后营利压到 1.57 倍，预计 2027 年底前即可降至 0.8 倍以下并重启常态化回购。",
            so: "华尔街最担心的“高负债鬼故事”已经提前一年宣告破产。",
          },
          {
            judge: "核心判断三：AI 智能体工程 + 3D 封装物理仿真，打开全新定价权",
            contrast: {
              left: "~$140 亿美元",
              leftLabel: "期末在手积压订单（较 Q3 暴增 31 亿）",
              right: "100+ 活跃项目",
              rightLabel: "Synopsys Autopilot / AgentEngineer 客户落地",
            },
            anchor:
              "2nm、Chiplet 与 3D 先进封装让芯片热力学与电磁干扰成为流片生死线，新思把 EDA 与 Ansys 物理仿真原生打通，并推出 AgentEngineer（覆盖英伟达、英特尔、联发科等超百个项目），推动收费模式从“按人头”升级为“按算力与结果”。",
            so: "AI 非但没有消灭 EDA，反而把芯片与物理系统设计的复杂度和收费天花板成倍拉高。",
          },
        ],
        deepDives: [
          {
            tag: "GAAP 与真实盈利桥接",
            prompt: "点开算账：GAAP 营利率只有 20.7%，Non-GAAP 却高达 44.0%，中间 23.3 个百分点水分有多大？",
            summary: "核心结论：中间 23.3 个百分点中，13.9 个百分点是完全不流出现金的并购无形资产摊销、0.7 个百分点是一次性重组费，真正必须硬扣的只有 8.7 个百分点的股权激励（SBC）。扣完后真实所有者营利率高达 35.3%！",
            points: [
              {
                label: "无形资产摊销（13.9%）属于纯会计噪音",
                value: "商誉 $268.2 亿 + 无形资产 $110.5 亿",
                text: "纯软件并购必然产生巨额无形资产摊销，不消耗一分钱现金，FY26 30.36 亿美元的真金白银 FCF 就是铁证。",
              },
              {
                label: "买方严格口径：把 8.7% SBC 100% 当真费用扣",
                value: "FY27E Owner EPS $14.92 → 27.6x Owner P/E",
                text: "我们绝不拿 Non-GAAP 忽悠自己，哪怕把税后约 $4.16/股的 SBC 全部扣除，27.6 倍依然远低于全球顶级工业软件估值中枢。",
              },
            ],
            more: {
              buttonLabel: "查看 FY27E 利润率零误差桥接表",
              title: "新思科技 FY2027E 营业利润率与盈利口径桥接",
              items: [
                { label: "GAAP 营业利润率（官方指引）", value: "20.7%", note: "对应 GAAP 营业利润 ~$23.08 亿（+125%）" },
                { label: "加回：并购无形资产摊销（非现金）", value: "+13.9%", note: "Ansys 世纪并购会计摊销" },
                { label: "加回：一次性整合重组费用", value: "+0.7%", note: "整合尾声一次性支出" },
                { label: "买方严格所有者营业利润率（已含 SBC）", value: "35.3%", note: "对应税后 Owner EPS ~$14.92（27.6x）" },
                { label: "再加回：股权激励 SBC（8.7%）", value: "44.0% Non-GAAP", note: "对应 Non-GAAP EPS $19.08（21.6x）" },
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
      source: "新思科技 Q4 & FY2026 官方年报（2026-12-08）",
      zh: {
        title: "FY26 业绩与 FY27 指引：营收冲向 111.5 亿，Non-GAAP 营利率飙至 44%",
        stance: "FY26 营收 97.74 亿（Ansys 贡献 30.30 亿 + 内生 EDA 增 11%），FY27 指引营收 +14.1%、Non-GAAP EPS +23.7%",
        summary:
          "新思科技交出了软件并购史上最干净的整合答卷：FY26 Non-GAAP 营业利润率同比大涨 4.5 个百分点至 41.8%，Q4 单季更飙至 43.6%，高速接口 IP（UCIe/PCIe/HBM）单季营收暴涨 29% 至 5.23 亿美元。管理层预计 FY27 利润率继续扩张至 44.0%。",
        sheet: {
          caption: "新思科技 FY2026 实际业绩与 FY2027 官方指引（单位：百万美元，除 EPS 外）",
          kpis: [
            { label: "FY27E 营收指引", value: "$111.5 亿", note: "同比 +14.1%，积压订单达 $140 亿", tone: "good" },
            { label: "FY27E Non-GAAP EPS", value: "$19.08", note: "同比 +23.7%，现价仅 21.6 倍", tone: "good" },
            { label: "FY26 / FY27E FCF", value: "$30.4 亿 / $31 亿", note: "FCF 利润率超 31%，极速去杠杆", tone: "good" },
          ],
          headers: ["Q4 FY26", "FY26 实际", "FY26 同比", "FY27 指引中值"],
          rows: [
            { label: "总营收（Total Revenue）", cells: ["2,612.4 (+15.9%)", "9,774.0", "+38.6%", "11,150 (+14.1%)"], tone: "good" },
            { label: "时间订阅产品（Time-based）", cells: ["1,066.6", "3,966.6", "+13.7%", "高黏性经常性底座"] },
            { label: "预付产品（Upfront）", cells: ["693.7", "2,646.7", "+31.6%", "含 IP 与硬件仿真"] },
            { label: "维护与服务（Maint & Svc）", cells: ["852.0", "3,160.6", "+103.4%", "Ansys 并表大幅增厚"], tone: "good" },
            { label: "Non-GAAP 营业利润率", cells: ["43.6%", "41.8%", "+4.5 个百分点", "44.0% (+2.2 个百分点)"], rowKind: "total" },
            { label: "Non-GAAP 稀释 EPS（美元）", cells: ["$4.42 (+52.4%)", "$15.43", "+19.5%", "$19.08 (+23.7%)"], rowKind: "total" },
            { label: "买方严格 Owner EPS（扣 SBC）", cells: ["—", "~$11.80", "—", "~$14.92（27.6x）"], tone: "good" },
          ],
        },
      },
    },
    {
      id: "growth",
      released: true,
      layout: "chart",
      chart: "combo",
      source: "新思科技 FY2025–FY2026 年报、FY2027 指引及 FY2028E 买方预测",
      zh: {
        title: "盈利爆发曲线：FY28E 营收破 126 亿美元，营利率迈向 45.5%",
        stance: "规模效应叠加 Ansys 交叉销售，FY28E Non-GAAP EPS 冲向 $22.20、硬扣 SBC 后 Owner EPS 达 $17.90，净负债降至 35 亿",
        summary:
          "随着并购整合协同释放与 Agentic AI 工具变现，新思科技正进入利润率持续扩张与债务利息持续下降的戴维斯双击通道，预计 2027 年底前即可重启大规模股票回购。",
        comboChart: {
          caption: "新思科技总营收（柱体，亿美元）与 Non-GAAP 营业利润率（折线，%）演进",
          categories: ["FY25 实际", "FY26 实际", "FY27E 指引", "FY28E 预测"],
          barName: "总营收",
          barValues: [70.5, 97.7, 111.5, 126.0],
          barSuffix: " 亿",
          lineName: "Non-GAAP OPM",
          lineValues: [37.3, 41.8, 44.0, 45.5],
          lineSuffix: "%",
        },
        mermaid: {
          caption: "新思科技“芯片 EDA + Ansys 物理仿真 + AI 智能体”三层垄断飞轮",
          code: `flowchart LR
  A["数字 EDA + 高速接口 IP（全球第一）"] --> D["140 亿美元创纪录积压订单"]
  B["Ansys 物理/热/电磁仿真（30.3 亿引擎）"] --> D
  C["AgentEngineer 智能体（100+ 客户）"] --> D
  D --> E["每年 30 亿+ 自由现金流 → 极速去杠杆"]
  E --> F["2027 年底恢复回购 + 估值向 Cadence 收敛"]`,
        },
      },
    },
    {
      id: "redflags",
      released: true,
      layout: "flow",
      source: "新思科技年报风险披露与地缘出口管制跟踪",
      zh: {
        title: "三大风险排雷：对华出口管制、内生增速底线与 SBC 纪律",
        stance: "唯一真正的外部灰犀牛是美国对华 EDA 出口管制升级；其余整合与负债风险已在 FY26 财报中大幅出清",
        summary:
          "中国区在 9M FY26 依然贡献了 22.2% 的增长，是重要现金流来源。投资新思科技必须把地缘管制风险摆在桌面最显眼的位置，同时严控股权激励占比不反弹。",
        flow: {
          caption: "新思科技三大核心风险穿透核验",
          stages: [
            {
              title: "风险一：美国对华 EDA / IP 出口管制升级至一刀切禁令",
              badge: "最大外部灰犀牛",
              tone: "warn",
              bottleneck: "若美方彻底切断对中国大陆所有非先进制程 EDA 与 IP 授权，将直接冲击新思 12%–15% 的营收。",
              catalyst: "当前 21.6 倍 Non-GAAP 估值已较 Cadence 折价超 30%，部分计入了地缘折价。",
              result: "高度关注华盛顿出口管制新规动向，将其列为头号证伪开关。",
              metric: "潜在营收敞口 ~12%–15%",
            },
            {
              title: "风险二：内生 EDA 增速失守高个位数或被 Cadence 抢份额",
              badge: "护城河检验线",
              tone: "mid",
              bottleneck: "若 AI 芯片流片放缓或 Ansys 整合导致核心研发团队流失，内生增速可能滑坡。",
              catalyst: "FY26 内生 EDA 仍稳增 11%、Q4 IP 暴增 29%、积压单季大增 31 亿。",
              result: "只要内生 EDA 增速守在 8% 以上，龙头统治力即稳如泰山。",
              metric: "当前 +11% vs 警戒线 8%",
            },
            {
              title: "风险三：SBC 占营收反弹突破 10% 或去杠杆停滞",
              badge: "财务纪律红线",
              tone: "fast",
              bottleneck: "科技软件公司容易用高额股权激励掩盖真实人工成本，吞噬股东回报。",
              catalyst: "FY27 指引 SBC 占比稳控在 8.7%，净负债已从 105 亿骤降至 64.3 亿。",
              result: "盯紧 2027 年净负债跌破 45 亿关口及回购重启时间表。",
              metric: "SBC 红线 10% · 净负债目标 <$45 亿",
            },
          ],
        },
      },
    },
    {
      id: "valuation",
      released: true,
      layout: "scenarios",
      source: "FY2028E Non-GAAP / 含 SBC Owner EPS 估值模型；锚定 2026-12-30 收盘价 $411.41",
      zh: {
        title: "贵不贵与击球区：基准目标 $555（+34.9%），现价已入左侧黄金坑",
        stance: "现价 $411.41 对应熊/基/牛目标 $360 / $555 / $714，向上 +34.9% vs 向下 -12.5%，赔率高达 2.79:1",
        summary:
          "按 FY28E Non-GAAP EPS $22.20 给予 25 倍合理市盈率（对应严格含 SBC 的 Owner EPS $17.90 为 31 倍），12 个月基准目标价 $555（+34.9%）。当前 $411.41 已完全落入 $380–$430 左侧黄金击球区，是美股硬科技软件板块极具确定性的估值修复大肉。",
        scenarios: {
          caption: "锚定现价 $411.41：未来 12 个月三情景目标价标尺",
          cards: [
            {
              tag: "熊市情景 · 极窄回撤",
              title: "对华出口管制升级 + AI 流片放缓",
              headline: "$360（-12.5%）",
              tone: "bear",
              range: { min: 360, max: 360, scaleMax: 750, baseline: 411.41, baselineLabel: "现价 $411.41", unit: "美元" },
              metrics: [
                { label: "FY28E Non-GAAP / Owner", value: "$19.50 / $15.50" },
                { label: "目标倍数", value: "18.5x / 23x Owner" },
              ],
              premise: "中国区业务大幅收缩叠加宏观逆风，估值压至 18.5 倍历史底。",
              verdict: "向下仅 12.5% 空间，30 亿+ 现金流封死深跌。",
            },
            {
              tag: "基准情景 · 估值剪刀差收敛",
              title: "Ansys 协同 + AI 智能体变现 + 修复至 25 倍",
              headline: "$555（+34.9%）",
              tone: "base",
              range: { min: 555, max: 555, scaleMax: 750, baseline: 411.41, baselineLabel: "现价 $411.41", unit: "美元" },
              metrics: [
                { label: "FY28E Non-GAAP / Owner", value: "$22.20 / $17.90" },
                { label: "目标倍数", value: "25.0x / 31x Owner" },
              ],
              premise: "整合协同与去杠杆持续兑现，市场逐步消除并购折价。",
              verdict: "现价 $411.41 赔率高达 2.79:1，强烈建议左侧分批建仓。",
            },
            {
              tag: "牛市情景 · 向 Cadence 看齐",
              title: "重启大规模回购 + 估值向 30 倍靠拢",
              headline: "$714（+73.5%）",
              tone: "bull",
              range: { min: 714, max: 714, scaleMax: 750, baseline: 411.41, baselineLabel: "现价 $411.41", unit: "美元" },
              metrics: [
                { label: "FY28E Non-GAAP / Owner", value: "$23.80 / $19.40" },
                { label: "目标倍数", value: "30.0x / 36.8x Owner" },
              ],
              premise: "重估为“物理 AI 工程平台”，估值倍数向 Cadence 全面收敛。",
              verdict: "迎来超七成戴维斯双击大行情。",
            },
          ],
          gauges: {
            title: "5 条核心证伪红线（触及即重估）",
            items: [
              { index: "01", label: "对华一刀切禁令", signal: "美国对华 EDA/IP 出口管制升级至全面断供（冲击 12%–15% 营收）" },
              { index: "02", label: "内生 EDA 失速", signal: "有机 EDA 营收增速跌破 8%，份额遭 Cadence 明显侵蚀" },
              { index: "03", label: "Ansys 整合翻车", signal: "核心研发团队流失或交叉销售不及预期，下修 FY27 111.5 亿指引" },
              { index: "04", label: "SBC 失控膨胀", signal: "股权激励占营收比例反弹突破 10%" },
              { index: "05", label: "去杠杆停滞", signal: "FY27 净负债无法降至 45 亿美元以下，推迟回购重启" },
            ],
          },
        },
        deepDives: [
          {
            tag: "未来 12 个月关键催化",
            prompt: "点开看日历：哪几个节点会逼着市场修正“100 倍市盈率”的错觉？",
            summary: "核心结论：2027 年 3 月上旬 Q1 FY27 季报（指引营收 28.5 亿、Non-GAAP EPS $5.27）将首次验证整合后 18% 高增与 44% 营利率，叠加净负债跌破 50 亿美元关口，估值修复一触即发。",
            points: [
              {
                label: "2027 年 3 月上旬：Q1 FY27 季报",
                value: "指引营收 $28.5 亿 / EPS $5.27",
                text: "验证高增与 44% OPM 兑现度，直接击碎市场对并购整合摩擦的最后疑虑。",
              },
              {
                label: "2027 年上半年：净负债跌破 $50 亿 + 回购重启信号",
                value: "AgentEngineer 商业化数据披露",
                text: "一旦释放重启回购信号并披露 AI 智能体增量 ARR，市场将把新思从“工具股”重估为“物理 AI 平台”。",
              },
            ],
          },
        ],
      },
    },
  ],
};
