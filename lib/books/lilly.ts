import type { Book } from "../types";

export const lillyBook: Book = {
  id: "lilly",
  shelf: "company",
  updated: "2026-12-13",
  frame: {
    zh: {
      title: "读礼来（NYSE: LLY）先抓这三问",
      points: [
        "10-Q 封面股本 940.75M（表观市值 $1.293T）与员工福利信托 50.0M 影子股怎么回事？扣除后真实经济稀释股本 893.44M（$1,228.36B）才是定价锚。",
        "Q3 2026 营收暴增 +39% 至 $243.97 亿、Tirzepatide 单季 $160.75 亿（65.89%），为何 Non-GAAP OPM（37.05%）与剔除 IPR&D 后的核心 OPM（54.19%）相差 17 个百分点？",
        "现价 $1,374.86 几乎精准贴近去重 SOTP $1,395 与加权期望 $1,445：重仓追高还是等 $1,180–$1,250 击球区？",
      ],
    },
    en: {
      title: "Read Eli Lilly (NYSE: LLY) through three questions",
      points: [
        "Why does the 10-Q cover show 940.75M shares ($1.293T optical cap) when 50.0M are Employee Benefit Trust shadow shares? Economic diluted shares of 893.44M ($1,228.36B cap) are the true anchor.",
        "Q3 2026 sales surged +39% to $24,397M with Tirzepatide at $16,075M (65.89% share)—why is Non-GAAP OPM (37.05%) 17 pts below Core ex-IPR&D OPM (54.19%)?",
        "At $1,374.86, LLY sits right on our $1,395 deduplicated SOTP and $1,445 weighted target: chase here or wait for the $1,180–$1,250 ambush zone?",
      ],
    },
  },
  zh: {
    title: "礼来（LLY）：$16.08B 单季双靶皇冠、三轨利润表与 $1,395 真实锚",
    stance: "全球基因评分第一（28.0/30，93.3 分）的代谢皇冠：Q3 营收 +39%、核心营利率 54.19%，但 $1,374.86 已充分定价 SOTP $1,395，建议以 $1,180–$1,250 为击球区",
    blurb:
      "基于 2026-12-11 收盘 $1,374.86 与 Q3 2026 Form 10-Q：拨开 50.0M 员工福利信托影子股迷雾还原 893.44M 经济股本，三轨对照 GAAP / Non-GAAP / Core ex-IPR&D 利润表，拆解 $24,397M 单季收入矩阵（Mounjaro $10.72B + Zepbound $5.35B + Foundayo $184M），用去重 SOTP 桥推导出 $1,395/股，并给出 2028E $960/$1,450/$1,920 标尺。",
  },
  en: {
    title: "Eli Lilly (LLY): $16.1B Quarterly Tirzepatide Crown, 3-Track P&L & $1,395 Fair Anchor",
    stance: "Top-ranked global franchise (28.0/30, 93.3 score): +39% Q3 revenue and 54.19% Core OPM, though $1,374.86 prices in our $1,395 SOTP—making $1,180–$1,250 the disciplined buy zone",
    blurb:
      "Anchored to Dec 11's $1,374.86 close and Q3 2026 Form 10-Q: strips 50.0M Employee Benefit Trust shadow shares to 893.44M economic diluted shares, reconciles GAAP / Non-GAAP / Core ex-IPR&D P&L tracks, breaks down $24,397M Q3 product mix, walks the $1,288B EV → $1,395/sh SOTP bridge, and sets $960/$1,450/$1,920 2028E scenarios.",
  },
  chapters: [
    {
      id: "verdict",
      released: true,
      layout: "thesis",
      source: "Eli Lilly Q3 2026 Form 10-Q；股价截至 2026-12-11 收盘 ($1,374.86，52 周 $850.51–$1,475.25)",
      zh: {
        title: "一页定调：基因评分 93.3 的全球药王，好公司但现价赔率中性",
        stance: "28.0/30 基因分全宇宙第一，但 $1,374.86 已贴近 $1,395 SOTP 中枢，守住 $1,180–$1,250 击球纪律",
        summary:
          "礼来是全球制药工业罕见的“量暴增 + 管线接力”双引擎：Q3 2026 营收达 $24,397M（+39% YoY，其中销量狂飙 +53%、价格 -15%），9 个月自由现金流达 $18,983M，且回购 $4,334M 达到 SBC（$562M）的 7.71 倍。但 12/11 收盘 $1,374.86 对应 893.44M 真实稀释股本已达 $1,228.36B 市值，恰好与我们的去重 SOTP $1,395/股齐平。",
        points: [
          {
            judge: "核心判断一：先除影子股——893.44M 经济稀释股本才是真实市值锚",
            contrast: {
              left: "940.75M 股 / $1.293T",
              leftLabel: "10-Q 封面表观股本（含 50.0M 影子股）",
              right: "893.44M 股 / $1,228.36B",
              rightLabel: "扣除员工福利信托后的经济稀释市值",
            },
            anchor:
              "10-Q 封面列示 940.75M 股会高估市值约 $66B，实际其中 50.0M 股由 Employee Benefit Trust 持有（账面成本 $3.0B，无外部经济索取权）。剔除后真实经济稀释股本为 893.44M，加上总债 $49.50B 减现金 $4.87B = $44.64B 净债，对应真实 EV $1,273.00B（另有战略投资 $4.10B）。",
            so: "所有估值倍数与 SOTP 必须锁死 893.44M 股本，否则每股内在价值会被系统性低估 5%。",
          },
          {
            judge: "核心判断二：量增 +53% 碾压 -15% 降价，口服与三靶管线接棒",
            contrast: {
              left: "$16,075M (65.89%)",
              leftLabel: "Q3 Tirzepatide 双药合计营收",
              right: "25.7% vs 20.3%",
              rightLabel: "Retatrutide TRIUMPH-5 减重对比 Zepbound",
            },
            anchor:
              "Mounjaro（$10,723M，+65%）与 Zepbound（$5,352M，+49%）合计占总营收 65.89%；口服小分子 Foundayo（orforglipron，$149/月）继 4/1 减重获批（Q3 已放量 $184M）后，于 12/11 凭 CNPV 试点与 5 项 ACHIEVE 三期再获 FDA 成人 2 型糖尿病批准；三靶 Retatrutide 在 TRIUMPH-5 80 周录得 25.7%（治疗方案估计量）/ 28.9%（77.4 磅，疗效估计量）减重，将于 Q1 2027 递交 NDA。",
            so: "礼来正用自研口服 + 三靶接力主动覆盖 2036 年专利悬崖，并砸下 $55B+ 制造产能构筑物理护城河。",
          },
          {
            judge: "核心判断三：股息率仅 ~0.58%，$1,374.86 不追高，等待 $1,180–$1,250",
            contrast: {
              left: "$1,395 / $1,445",
              leftLabel: "去重 SOTP 中枢 / 2028E 概率加权价",
              right: "$1,180–$1,250",
              rightLabel: "最佳左侧伏击击球区（约 20–21x Core）",
            },
            anchor:
              "尽管 Q1 2027 股息上调 +15% 至 $1.99/季，当前股息率仅 ~0.58%，且 $1,374.86 距离概率加权目标 $1,445（+5.1%）与 Base $1,450（+5.5%）空间极窄。",
            so: "在跨市场配置中先列入 10% 美元短债伏击池头号候选，仅在宏观波动回踩 $1,180–$1,250 时果断重仓。",
          },
        ],
        footnotes: [
          { id: "1", text: "Q3 2026 营收 $24,397M 地域拆解：美国 $15,136M（62.04%）+ 海外 $9,261M（37.96%）= $24,397M。" },
          { id: "2", text: "9M 2026 资本配置：OCF $27,420M − CapEx $8,437M = FCF $18,983M；回购 $4,334M 约为 SBC $562M（占营收 0.84%）的 7.71 倍。" },
        ],
      },
      en: {
        title: "One-Page Verdict: Top-Ranked 93.3 Global Pharma Crown—Fairly Priced at Spot",
        stance: "28.0/30 Gene Score leads our coverage, yet $1,374.86 sits right on $1,395 SOTP; keep dry powder for $1,180–$1,250",
        summary:
          "Eli Lilly pairs +53% volume growth (-15% price) with an unmatched metabolic pipeline: Q3 2026 revenue surged +39% YoY to $24,397M, 9M FCF hit $18,983M, and $4,334M buybacks covered SBC ($562M) 7.71x. However, Dec 11's $1,374.86 close ($1,228.36B economic cap on 893.44M shares) already prices in our $1,395 deduplicated SOTP.",
        points: [
          {
            judge: "Thesis #1: Strip the 50M Trust shadow shares—893.44M is the true denominator",
            contrast: {
              left: "940.75M / $1.293T",
              leftLabel: "10-Q cover shares (incl. 50M Trust)",
              right: "893.44M / $1,228.36B",
              rightLabel: "Economic diluted shares & market cap",
            },
            anchor:
              "Cover shares overstate equity value by ~$66B because 50.0M shares sit in an Employee Benefit Trust ($3.0B cost) with no external economic claim. Economic diluted shares of 893.44M plus $44.64B core net debt ($49.50B debt − $4.87B cash) give $1,273.00B EV (plus $4.10B strategic investments).",
            so: "Using 893.44M shares prevents a 5% artificial understatement of per-share SOTP.",
          },
          {
            judge: "Thesis #2: +53% volume crushes -15% pricing as oral & triple-agonist step up",
            contrast: {
              left: "$16,075M (65.89%)",
              leftLabel: "Q3 Tirzepatide combined sales",
              right: "25.7% vs. 20.3%",
              rightLabel: "Retatrutide TRIUMPH-5 vs. Zepbound",
            },
            anchor:
              "Mounjaro ($10,723M, +65%) and Zepbound ($5,352M, +49%) generate 65.89% of sales. Oral Foundayo (orforglipron, $149/mo; Apr 1 obesity approval, $184M in Q3) won Dec 11 FDA approval for adult Type 2 Diabetes via the CNPV pilot across 5 Phase 3 ACHIEVE trials, while Retatrutide posted 25.7% (treatment-regimen) / 28.9% (77.4 lbs, efficacy estimand) in TRIUMPH-5 ahead of a Q1 2027 NDA.",
            so: "Self-cannibalizing oral and triple-agonist launches plus $55B+ manufacturing scale fortify the moat well before 2036 LoE.",
          },
          {
            judge: "Thesis #3: ~0.58% yield & tight spot upside—wait for $1,180–$1,250",
            contrast: {
              left: "$1,395 / $1,445",
              leftLabel: "Deduplicated SOTP / Weighted 2028E",
              right: "$1,180–$1,250",
              rightLabel: "Target ambush zone (~20–21x Core)",
            },
            anchor:
              "Even after Q1 2027's +15% dividend hike to $1.99/qtr (~0.58% yield), spot $1,374.86 leaves only +5.1% to weighted $1,445 and +5.5% to Base $1,450.",
            so: "Keep LLY atop our 10% T-Bill ambush reserve list and deploy aggressively on any macro dip to $1,180–$1,250.",
          },
        ],
        footnotes: [
          { id: "1", text: "Q3 2026 geographic split: US $15,136M (62.04%) + Ex-US $9,261M (37.96%) = $24,397M." },
          { id: "2", text: "9M 2026 cash flow: OCF $27,420M − CapEx $8,437M = FCF $18,983M; $4,334M buybacks = 7.71x SBC ($562M, 0.84% of revenue)." },
        ],
      },
    },

    {
      id: "three-track-pnl",
      released: true,
      layout: "sheet",
      source: "Eli Lilly Q3 2026 Form 10-Q（GAAP、Non-GAAP 与剔除 Acquired IPR&D 后的 Core 经营口径三轨对照）",
      zh: {
        title: "三轨利润表穿透：为什么剔除 $41.8 亿 IPR&D 后 OPM 高达 54.19%？",
        stance: "Q3 账面 Non-GAAP 将 $4,181M 收购研发（9M $7,541M）保留在费用内；还原后内生主业 Core OPM 实为 54.19%",
        summary:
          "读礼来财报最容易踩的坑是直接拿 Non-GAAP EPS $7.48 当成内生盈利：礼来在 Non-GAAP 口径中保留了高达 $4,181M 的单季 Acquired IPR&D（9 个月累计 $7,541M，相当于把外部 BD 买管线的资本支出全额当期费用化）。下表三轨并列还原真实经营成色。",
        sheet: {
          caption: "Q3 2026 礼来三轨利润表对照（单位：$百万，EPS 基于 893.44M 股）",
          kpis: [
            { label: "Q3 合并营收", value: "$24,397M", note: "+39% YoY (量 +53% / 价 -15%)", tone: "good" },
            { label: "Core GM (ex-Amort)", value: "84.4%", note: "$20,592M · GAAP GM 83.9%", tone: "good" },
            { label: "Core OPM (ex-IPR&D)", value: "54.19%", note: "$13,220M · 9M 53.16%", tone: "good" },
            { label: "Q3 Core EPS", value: "$12.05", note: "Non-GAAP $7.48 / GAAP $7.22", tone: "good" },
          ],
          headers: ["GAAP 报告口径", "Non-GAAP 口径", "Core (剔除 IPR&D)"],
          rows: [
            {
              label: "营业收入 (Total Revenue)",
              rowKind: "subtotal",
              cells: [
                { text: "$24,397M", align: "right" },
                { text: "$24,397M", align: "right" },
                { text: "$24,397M", tone: "highlight", align: "right" },
              ],
            },
            {
              label: "毛利与毛利率 (Gross Profit / GM)",
              indent: 1,
              cells: [
                { text: "$20,464M (83.9%)", align: "right" },
                { text: "$20,592M (84.4%)", align: "right" },
                { text: "$20,592M (84.4%)", tone: "good", align: "right" },
              ],
            },
            {
              label: "内生研发费用 (R&D)",
              indent: 1,
              cells: [
                { text: "$4,247M (17.4%)", align: "right" },
                { text: "$4,247M (17.4%)", align: "right" },
                { text: "$4,247M (17.4%)", align: "right" },
              ],
            },
            {
              label: "销售管理费用 (SG&A)",
              indent: 1,
              cells: [
                { text: "$3,125M (12.8%)", align: "right" },
                { text: "$3,125M (12.8%)", align: "right" },
                { text: "$3,125M (12.8%)", align: "right" },
              ],
            },
            {
              label: "Acquired IPR&D（外购管线）",
              badge: "核心分歧项",
              tone: "warn",
              indent: 1,
              cells: [
                { text: "$4,181M", tone: "warn", align: "right" },
                { text: "$4,181M (保留)", tone: "warn", align: "right" },
                { text: "$0 (SOTP 单独扣除)", tone: "good", align: "right" },
              ],
            },
            {
              label: "= 营业利润与营利率 (OP / OPM)",
              rowKind: "subtotal",
              cells: [
                { text: "$8,608M (35.28%)", align: "right" },
                { text: "$9,039M (37.05%)", align: "right" },
                { text: "$13,220M (54.19%)", tone: "good", align: "right" },
              ],
            },
            {
              label: "= 净利润 (Net Income)",
              cells: [
                { text: "$6,451M", align: "right" },
                { text: "$6,679M", align: "right" },
                { text: "$10,763M", tone: "good", align: "right" },
              ],
            },
            {
              label: "= 稀释 EPS（9M 累计参考）",
              rowKind: "total",
              cells: [
                { text: "$7.22", align: "right" },
                { text: "$7.48 (9M $24.41)", align: "right" },
                { text: "$12.05 (9M $31.00)", tone: "highlight", align: "right" },
              ],
            },
          ],
          callout: {
            title: "9 个月累计锚定：Core NI $27,727M（$31.00/股）vs Non-GAAP $21,835M（$24.41/股）",
            body: "9M 2026 总营收 $67,170M，Core OPM 高达 53.16%；但我们不在 SOTP 中白白加回全部 BD 支出，而是直接扣除 -$35.0B 总部及经常性 BD 现值以防止虚增价值。",
            tone: "info",
          },
        },
      },
      en: {
        title: "Three-Track P&L: Why Core Operating Margin Hits 54.19% Ex-IPR&D",
        stance: "Non-GAAP keeps $4,181M Q3 Acquired IPR&D ($7,541M 9M) in expenses; stripping BD milestones reveals a 54.19% Core OPM",
        summary:
          "Headline Non-GAAP EPS ($7.48) understates Lilly's recurring drug-franchise profitability because management leaves $4,181M of Q3 Acquired IPR&D inside Non-GAAP expenses. The 3-track table below separates GAAP, Non-GAAP, and Core ex-IPR&D earnings cleanly.",
        sheet: {
          caption: "Q3 2026 Eli Lilly 3-Track P&L Comparison ($M; EPS on 893.44M shares)",
          kpis: [
            { label: "Q3 Revenue", value: "$24,397M", note: "+39% YoY (+53% vol / -15% px)", tone: "good" },
            { label: "Core GM (ex-Amort)", value: "84.4%", note: "$20,592M · GAAP GM 83.9%", tone: "good" },
            { label: "Core OPM (ex-IPR&D)", value: "54.19%", note: "$13,220M · 9M 53.16%", tone: "good" },
            { label: "Q3 Core EPS", value: "$12.05", note: "Non-GAAP $7.48 / GAAP $7.22", tone: "good" },
          ],
          headers: ["GAAP Reported", "Non-GAAP", "Core (ex-IPR&D)"],
          rows: [
            {
              label: "Total Revenue",
              rowKind: "subtotal",
              cells: [
                { text: "$24,397M", align: "right" },
                { text: "$24,397M", align: "right" },
                { text: "$24,397M", tone: "highlight", align: "right" },
              ],
            },
            {
              label: "Gross Profit / Margin",
              indent: 1,
              cells: [
                { text: "$20,464M (83.9%)", align: "right" },
                { text: "$20,592M (84.4%)", align: "right" },
                { text: "$20,592M (84.4%)", tone: "good", align: "right" },
              ],
            },
            {
              label: "Internal R&D",
              indent: 1,
              cells: [
                { text: "$4,247M (17.4%)", align: "right" },
                { text: "$4,247M (17.4%)", align: "right" },
                { text: "$4,247M (17.4%)", align: "right" },
              ],
            },
            {
              label: "SG&A",
              indent: 1,
              cells: [
                { text: "$3,125M (12.8%)", align: "right" },
                { text: "$3,125M (12.8%)", align: "right" },
                { text: "$3,125M (12.8%)", align: "right" },
              ],
            },
            {
              label: "Acquired IPR&D",
              badge: "Key Wedge",
              tone: "warn",
              indent: 1,
              cells: [
                { text: "$4,181M", tone: "warn", align: "right" },
                { text: "$4,181M (Kept)", tone: "warn", align: "right" },
                { text: "$0 (Deducted in SOTP)", tone: "good", align: "right" },
              ],
            },
            {
              label: "= Operating Income / OPM",
              rowKind: "subtotal",
              cells: [
                { text: "$8,608M (35.28%)", align: "right" },
                { text: "$9,039M (37.05%)", align: "right" },
                { text: "$13,220M (54.19%)", tone: "good", align: "right" },
              ],
            },
            {
              label: "= Net Income",
              cells: [
                { text: "$6,451M", align: "right" },
                { text: "$6,679M", align: "right" },
                { text: "$10,763M", tone: "good", align: "right" },
              ],
            },
            {
              label: "= Diluted EPS (9M Ref)",
              rowKind: "total",
              cells: [
                { text: "$7.22", align: "right" },
                { text: "$7.48 (9M $24.41)", align: "right" },
                { text: "$12.05 (9M $31.00)", tone: "highlight", align: "right" },
              ],
            },
          ],
          callout: {
            title: "9M 2026 Anchor: Core NI $27,727M ($31.00/sh) vs. Non-GAAP $21,835M ($24.41/sh)",
            body: "9M revenue reached $67,170M at a 53.16% Core OPM. To avoid double-counting BD upside, our SOTP deducts -$35.0B PV for HQ and recurring BD outlays.",
            tone: "info",
          },
        },
      },
    },

    {
      id: "product-mix",
      released: true,
      layout: "chart",
      chart: "bar",
      source: "Eli Lilly Q3 2026 Form 10-Q 分产品收入明细（合计 $24,397M）",
      zh: {
        title: "产品收入矩阵：双靶 $160.8 亿坐镇，肿瘤与阿尔茨海默多点开花",
        stance: "Mounjaro（$10.72B）+ Zepbound（$5.35B）= $16.08B（65.89%）；Jardiance 含 $410M 一次性 BI 里程碑",
        summary:
          "Q3 2026 礼来全部 13 个披露产品条线精确合计 $24,397M。除双靶胰岛素/减重神药外，Verzenio（$1,514M）与 Taltz（$856M）稳守肿瘤/自免基本盘，Kisunla 同比大增 +175% 至 $193M，口服 Foundayo 上市半年即贡献 $184M。",
        categories: [
          "Mounjaro",
          "Zepbound",
          "Other",
          "Jardiance*",
          "Verzenio",
          "Trulicity",
          "Taltz",
          "Humalog",
          "Jaypirca",
          "Ebglyss",
          "Kisunla",
          "Foundayo",
          "Omvoh",
        ],
        seriesName: "Q3 2026 单季营收 ($M)",
        suffix: "M",
        appendix: {
          title: "展开核对：Q3 2026 全部 13 项产品精确轧平明细",
          items: [
            { label: "Tirzepatide 双星 ($16,075M / 65.89%)", value: "Mounjaro $10,723M + Zepbound $5,352M", note: "Mounjaro 美国 $5.0B + 国际 $5.7B（+65% YoY）；Zepbound +49% YoY" },
            { label: "重点一次性与新药", value: "Jardiance $1,578M / Foundayo $184M", note: "Jardiance 含勃林格殷格翰 $410M 一次性里程碑；Foundayo 4/1 减重 + 12/11 T2D 双获批（$149/月）" },
            { label: "其余基石与管线合计", value: "$6,560M", note: "Other $1,953M + Verzenio $1,514M + Trulicity $904M + Taltz $856M + Humalog $593M + Jaypirca $231M + Ebglyss $202M + Kisunla $193M (+175%) + Omvoh $114M；总计 $24,397M" },
          ],
        },
      },
      en: {
        title: "Product Revenue Matrix: $16.08B Tirzepatide Core & Diversified Pipeline",
        stance: "Mounjaro ($10.72B) + Zepbound ($5.35B) hit 65.89% share; Jardiance includes a $410M one-time BI milestone",
        summary:
          "All 13 disclosed Q3 2026 product lines sum cleanly to $24,397M. Beyond Tirzepatide's dominance, Verzenio ($1,514M) and Taltz ($856M) anchor oncology/immunology, Kisunla surged +175% to $193M, and oral Foundayo hit $184M in its early launch.",
        categories: [
          "Mounjaro",
          "Zepbound",
          "Other",
          "Jardiance*",
          "Verzenio",
          "Trulicity",
          "Taltz",
          "Humalog",
          "Jaypirca",
          "Ebglyss",
          "Kisunla",
          "Foundayo",
          "Omvoh",
        ],
        seriesName: "Q3 2026 Revenue ($M)",
        suffix: "M",
        appendix: {
          title: "Exact Q3 2026 13-Line Product Tie-Out ($24,397M)",
          items: [
            { label: "Tirzepatide Duo ($16,075M / 65.89%)", value: "Mounjaro $10,723M + Zepbound $5,352M", note: "Mounjaro US $5.0B + Intl $5.7B (+65% YoY); Zepbound +49% YoY" },
            { label: "One-Off & New Oral Launch", value: "Jardiance $1,578M / Foundayo $184M", note: "Jardiance includes $410M BI milestone; Foundayo approved Apr 1 (obesity) + Dec 11 (T2D, $149/mo)" },
            { label: "Remaining Portfolio", value: "$6,560M", note: "Other $1,953M + Verzenio $1,514M + Trulicity $904M + Taltz $856M + Humalog $593M + Jaypirca $231M + Ebglyss $202M + Kisunla $193M (+175%) + Omvoh $114M" },
          ],
        },
      },
      values: [10723, 5352, 1953, 1578, 1514, 904, 856, 593, 231, 202, 193, 184, 114],
    },

    {
      id: "sotp-bridge",
      released: true,
      layout: "bridge",
      source: "礼来 8% WACC 去重 SOTP 模型（基于 893.44M 经济稀释股本，推导 $1,395/股）",
      zh: {
        title: "去重 SOTP 估值桥：8% WACC 下 $1,288B EV 如何算得 $1,395/股？",
        stance: "三大管线群加总减去 $35B 总部与经常性 BD 现值 = $1,288B EV，再调净债得 $1,246.5B（$1,395/股）",
        summary:
          "高成长药企最忌讳“把 BD 当一次性剔除却不扣经常性买管线成本”。本模型用 8% WACC 对 Tirzepatide、次世代代谢与非代谢管线独立估值后，明确扣减 -$35.0B 总部与经常性 BD 现值，得出 $1,288.0B 企业价值；再加回 $3.1B 投资折现、扣 $44.6B 核心净债务，精准锚定 $1,246.5B（$1,395/股）。",
        bridge: {
          caption: "礼来去重 SOTP 估值拆解桥（单位：$十亿，$B；635 + 430 + 258 − 35 + 3.1 − 44.6 = 1,246.5）",
          steps: [
            {
              label: "1. Tirzepatide 双靶特许权",
              value: 635.0,
              kind: "base",
              display: "$635.0B",
              note: "Mounjaro + Zepbound 现金牛（8% WACC 折现至 2036 年专利期后尾部），当前年化已超 $64B。",
            },
            {
              label: "2. + 次世代代谢管线 (口服/三靶)",
              value: 430.0,
              kind: "add",
              display: "+$430.0B",
              note: "Foundayo 口服 GLP-1（减重+12/11 T2D 双获批）与 Q1'27 递交 NDA 的 Retatrutide（TRIUMPH-5 25.7%/28.9%）。",
            },
            {
              label: "3. + 非代谢主业与早期 BD 资产",
              value: 258.0,
              kind: "add",
              display: "+$258.0B",
              note: "Verzenio、Taltz、Jaypirca、Ebglyss 及阿尔茨海默新星 Kisunla 等肿瘤/自免/神经管线。",
            },
            {
              label: "4. − 总部及经常性 BD 现值",
              value: -35.0,
              kind: "sub",
              display: "-$35.0B",
              note: "严守去重纪律：在 Core P&L 剔除 IPR&D 后，必须在 EV 中扣除 -$35.0B 经常性 BD 成本，合计 EV = $1,288.0B。",
            },
            {
              label: "5. + 战略投资净折现",
              value: 3.1,
              kind: "add",
              display: "+$3.1B",
              note: "账面 $4.10B 战略股权投资按流动性折价后计入 $3.1B。",
            },
            {
              label: "6. − 核心净债务",
              value: -44.6,
              kind: "sub",
              display: "-$44.6B",
              note: "$49.50B 总债务 − $4.87B 现金等价物（对应表内 $44.64B 核心净债务）。",
            },
            {
              label: "= 去重 SOTP 股权总值 ($1,395/股)",
              value: 1246.5,
              kind: "total",
              display: "$1,246.5B",
              note: "$1,246.5B ÷ 893.44M 经济稀释股本 = $1,395/股（较 12/11 收盘 $1,374.86 为 +1.5%）。",
            },
          ],
        },
      },
      en: {
        title: "Deduplicated SOTP Bridge: How $1,288B EV Maps to $1,395/Share at 8% WACC",
        stance: "Three franchise buckets less -$35B HQ/recurring BD PV yield $1,288B EV and $1,246.5B equity ($1,395/sh)",
        summary:
          "Stripping Acquired IPR&D from Core P&L requires deducting recurring BD cost at the EV level. Summing Tirzepatide ($635B), Next-Gen Metabolic ($430B), and Non-Metabolic ($258B) less -$35B HQ/BD PV produces $1,288.0B EV; adding $3.1B investments and subtracting $44.6B net debt equals $1,246.5B ($1,395/sh).",
        bridge: {
          caption: "Eli Lilly Deduplicated SOTP Bridge ($B; 635 + 430 + 258 − 35 + 3.1 − 44.6 = 1,246.5)",
          steps: [
            {
              label: "1. Tirzepatide Franchise",
              value: 635.0,
              kind: "base",
              display: "$635.0B",
              note: "Mounjaro + Zepbound NPV at 8% WACC through 2036 LoE and tail.",
            },
            {
              label: "2. + Next-Gen Metabolic (Oral/Triple)",
              value: 430.0,
              kind: "add",
              display: "+$430.0B",
              note: "Dual-label oral Foundayo (obesity + Dec 11 T2D) plus Retatrutide (25.7%/28.9% TRIUMPH-5; Q1'27 NDA).",
            },
            {
              label: "3. + Non-Metabolic & Early BD",
              value: 258.0,
              kind: "add",
              display: "+$258.0B",
              note: "Verzenio, Taltz, Jaypirca, Ebglyss, and Kisunla (+175% YoY).",
            },
            {
              label: "4. − HQ & Recurring BD PV",
              value: -35.0,
              kind: "sub",
              display: "-$35.0B",
              note: "Prevents double-counting Core ex-IPR&D earnings; nets to $1,288.0B EV.",
            },
            {
              label: "5. + Discounted Strategic Stakes",
              value: 3.1,
              kind: "add",
              display: "+$3.1B",
              note: "Conservative mark on $4.10B strategic investments.",
            },
            {
              label: "6. − Core Net Debt",
              value: -44.6,
              kind: "sub",
              display: "-$44.6B",
              note: "$49.50B total debt − $4.87B cash ($44.64B core net debt).",
            },
            {
              label: "= SOTP Equity Value ($1,395/sh)",
              value: 1246.5,
              kind: "total",
              display: "$1,246.5B",
              note: "$1,246.5B ÷ 893.44M economic shares = $1,395/sh (+1.5% vs. Dec 11 close $1,374.86).",
            },
          ],
        },
      },
    },

    {
      id: "valuation",
      released: true,
      layout: "scenarios",
      source: "礼来 2028E Core EPS 三情景标尺（$960 / $1,450 / $1,920，加权 $1,445）与 $1,180–$1,250 伏击纪律",
      zh: {
        title: "2028E 三情景标尺与 $1,180–$1,250 伏击纪律",
        stance: "加权期望 $1,445（+5.1%）提示现价赔率中性；耐住性子等 $1,180–$1,250 再扣扳机",
        summary:
          "以 2028E Core EPS 为标尺：基准情景按 $58 × 25.0x 给到 $1,450（+5.5%），乐观情景看 Foundayo 与 Retatrutide 放量冲击 $68.5 × 28.0x = $1,920（+39.7%），悲观情景考虑医保降价与竞品分流下压至 $46 × 20.9x = $960（-30.2%）。",
        scenarios: {
          caption: "2028E 礼来三情景目标价区间（锚定 2026-12-11 收盘 $1,374.86）",
          cards: [
            {
              tag: "乐观情景 Bull (25%)",
              title: "Foundayo 全球普及 + Retatrutide Q1'27 顺利获批放量",
              headline: "$1,920.00 / 股",
              tone: "bull",
              range: { min: 1780, max: 2020, scaleMax: 2150, baseline: 1374.86, baselineLabel: "现价 $1,374.86", unit: "$" },
              metrics: [
                { label: "2028E Core EPS", value: "$68.50" },
                { label: "目标 P/E 倍数", value: "28.0x" },
                { label: "潜在上行空间", value: "+39.7%" },
              ],
              premise: "口服 GLP-1 打开基层全科处方天花板，$55B+ 产能全面转化为毛利与现金流。",
              verdict: "全球医疗市值迈向 $1.7T，享受稀缺成长溢价。",
            },
            {
              tag: "基准情景 Base (55%)",
              title: "双靶稳步渗透 + 降价由销量全额对冲（加权期望 $1,445）",
              headline: "$1,450.00 / 股",
              tone: "base",
              range: { min: 1350, max: 1550, scaleMax: 2150, baseline: 1374.86, baselineLabel: "现价 $1,374.86", unit: "$" },
              metrics: [
                { label: "2028E Core EPS", value: "$58.00" },
                { label: "目标 P/E 倍数", value: "25.0x" },
                { label: "潜在空间", value: "+5.5%" },
              ],
              premise: "年降价 -10%~-15% 由国际市场与产能爬坡消化，Core OPM 维持 52%–54%。",
              verdict: "现价已充分反映基本面，等待 $1,180–$1,250 买出安全边际。",
            },
            {
              tag: "悲观情景 Bear (20%)",
              title: "美国医保谈判狠砍净价或竞品口服强冲击",
              headline: "$960.00 / 股",
              tone: "bear",
              range: { min: 850, max: 1080, scaleMax: 2150, baseline: 1374.86, baselineLabel: "现价 $1,374.86", unit: "$" },
              metrics: [
                { label: "2028E Core EPS", value: "$46.00" },
                { label: "目标 P/E 倍数", value: "20.9x" },
                { label: "潜在回撤", value: "-30.2%" },
              ],
              premise: "价格跌幅超 -20% 拖累毛利率与单药峰值预期，估值回归常规大药企。",
              verdict: "严守伏击区纪律，不在 25x+ 情绪高点硬接回撤风险。",
            },
          ],
          gauges: {
            title: "礼来每季必盯 4 大里程碑",
            items: [
              { index: "01", label: "Q1 2027 Retatrutide NDA", signal: "跟踪三靶减重 25.7% 数据的 FDA 受理与优先审评时间表" },
              { index: "02", label: "Foundayo 处方爬坡", signal: "12/11 T2D 获批后，观察 $149/月定价下减重+糖病联合放量斜率及商保覆盖" },
              { index: "03", label: "量价剪刀差", signal: "紧盯销量（+53%）能否持续覆盖价格侵蚀（-15%），守住 84% 毛利率" },
              { index: "04", label: "伏击价格触发器", signal: "若随美股大盘或利率波动回踩 $1,180–$1,250，启动 10% 现金池建仓" },
            ],
          },
        },
      },
      en: {
        title: "2028E Three-Scenario Ruler & $1,180–$1,250 Ambush Discipline",
        stance: "Probability-weighted $1,445 (+5.1%) means spot offers neutral odds; stay patient for $1,180–$1,250",
        summary:
          "Anchored to 2028E Core EPS: Base values $58 × 25.0x at $1,450 (+5.5%), Bull prices Foundayo and Retatrutide upside at $68.5 × 28.0x = $1,920 (+39.7%), and Bear stress-tests harsher US net pricing at $46 × 20.9x = $960 (-30.2%).",
        scenarios: {
          caption: "2028E Eli Lilly Target Price Ruler (vs. Dec 11, 2026 close $1,374.86)",
          cards: [
            {
              tag: "Bull Case (25%)",
              title: "Oral Foundayo mass adoption + smooth Q1'27 Retatrutide NDA",
              headline: "$1,920.00 / sh",
              tone: "bull",
              range: { min: 1780, max: 2020, scaleMax: 2150, baseline: 1374.86, baselineLabel: "Spot $1,374.86", unit: "$" },
              metrics: [
                { label: "2028E Core EPS", value: "$68.50" },
                { label: "Target P/E", value: "28.0x" },
                { label: "Upside", value: "+39.7%" },
              ],
              premise: "Oral GLP-1 unlocks primary-care volume as $55B+ capex converts into margin and FCF.",
              verdict: "Expands toward a $1.7T franchise on scarcity growth.",
            },
            {
              tag: "Base Case (55%)",
              title: "Steady global volume offsets price erosion (Weighted $1,445)",
              headline: "$1,450.00 / sh",
              tone: "base",
              range: { min: 1350, max: 1550, scaleMax: 2150, baseline: 1374.86, baselineLabel: "Spot $1,374.86", unit: "$" },
              metrics: [
                { label: "2028E Core EPS", value: "$58.00" },
                { label: "Target P/E", value: "25.0x" },
                { label: "Upside", value: "+5.5%" },
              ],
              premise: "-10% to -15% annual pricing stays offset by ex-US expansion and 52%–54% Core OPM.",
              verdict: "Fairly priced at spot; wait for $1,180–$1,250 to build margin of safety.",
            },
            {
              tag: "Bear Case (20%)",
              title: "Steeper US payer rebates or rival oral GLP-1 share loss",
              headline: "$960.00 / sh",
              tone: "bear",
              range: { min: 850, max: 1080, scaleMax: 2150, baseline: 1374.86, baselineLabel: "Spot $1,374.86", unit: "$" },
              metrics: [
                { label: "2028E Core EPS", value: "$46.00" },
                { label: "Target P/E", value: "20.9x" },
                { label: "Downside", value: "-30.2%" },
              ],
              premise: ">20% price erosion compresses margins and resets LLY toward large-cap pharma multiples.",
              verdict: "Avoid chasing above SOTP; let volatility bring the entry to you.",
            },
          ],
          gauges: {
            title: "4 Mandatory Quarterly Milestones",
            items: [
              { index: "01", label: "Q1 2027 Retatrutide NDA", signal: "Track FDA filing and priority review on 25.7%/28.9% TRIUMPH-5 weight-loss data" },
              { index: "02", label: "Foundayo Script Ramp", signal: "Post-Dec 11 T2D approval, monitor obesity + T2D volume slope at $149/mo and payer coverage" },
              { index: "03", label: "Volume-Price Spread", signal: "Ensure +53% volume continues outpacing -15% price erosion to defend 84% GM" },
              { index: "04", label: "Ambush Trigger", signal: "Deploy cash reserve if macro/rate volatility brings LLY into $1,180–$1,250" },
            ],
          },
        },
      },
    },
  ],
};
