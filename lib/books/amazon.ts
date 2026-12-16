import type { Book } from "../types";

export const amazonBook: Book = {
  id: "amazon",
  shelf: "company",
  updated: "2026-12-09",
  frame: {
    zh: {
      title: "读亚马逊（NASDAQ: AMZN）先抓这三问",
      points: [
        "2026 全年砸 $2,200 亿资本开支、TTM 自由现金流跌至 -$424 亿、长期债 9 个月翻近三倍至 $1,731 亿——这是盲目军备竞赛，还是有 $5,780 亿已签约 RPO 托底的确定性工业建厂？",
        "利润表浮盈 $683.6 亿与藏在资产负债表 AOCI 的 $1,403 亿可转债浮盈，给亚马逊垫了多厚的 Anthropic 影子家底？“既当金主又当算力房东”的戴维斯双杀又在哪？",
        "现价 $255.26 仅 23.9x 2027E 共识 P/E（远低于沃尔玛 38x–43x）：扣掉 Anthropic 税后净值与 AWS 后，市场只给零售+$800 亿广告算了约 10x 营业利润——赔率到底多厚？",
      ],
    },
    en: {
      title: "Read Amazon (NASDAQ: AMZN) through three questions",
      points: [
        "$220B in 2026 cash CapEx, -$42.4B TTM free cash flow, and $173.1B long-term debt—is this reckless spending, or an industrial build-out underwritten by $578B of contracted AWS RPO?",
        "How thick is Amazon's shadow balance sheet across P&L preferred gains ($68.4B) and AOCI convertible gains ($140.3B) in Anthropic—and where does the round-tripping double-whammy lurk?",
        "At $255.26 (23.9x 2027E consensus P/E vs. Walmart's 38x–43x), stripping after-tax Anthropic equity and AWS leaves retail + $80B ads at ~10x EBIT—how asymmetric is the payoff?",
      ],
    },
  },
  zh: {
    title: "亚马逊：穿透 $2,200 亿基建迷雾与影子账本",
    stance: "表面是负自由现金流与暴增债务，底层是 $5,780 亿 RPO 工业建厂、$2,300 亿影子家底与 10 倍零售倒挂",
    blurb:
      "基于 2026 Q3 10-Q、12 月 $130 亿可转债及 Anthropic 上市行情：用桑基图全景拆解 $2,019.44 亿七大收入，双轴拆解利润新高与 CapEx 死亡谷，双坐标系揭开沃尔玛 40 倍倒挂，穿透 $4,658 亿广义刚性债租与 Capped Call，锚定 $255.26 给出 SOTP 三情景标尺。",
  },
  en: {
    title: "Amazon: Past the $220B CapEx Fog & Shadow Ledger",
    stance: "Headline FCF is -$42.4B, yet $578B AWS RPO, a $230B Anthropic cushion, and 10x implied retail EBIT create rare asymmetry",
    blurb:
      "Built from Q3 2026 10-Q, Dec $13B convertible notes, and Anthropic's IPO: zero-diff $201.94B revenue Sankey, CapEx-vs-OCF combo, cloud & Walmart dual-benchmark sheet, twin-base flywheel, $465.8B debt/lease bridge, Capped Call vs SBC dilution, round-tripping & FTC Mermaid flow, and SOTP scenarios.",
  },
  chapters: [
    // 1. Core Verdict (thesis)
    {
      id: "verdict",
      released: true,
      layout: "thesis",
      source: "Amazon Q3 2026 Form 10-Q（2026-10-30）、2026-12 可转债公告、Anthropic 上市数据；收盘价截至 2026-12-07",
      zh: {
        title: "一页定调：$2,200 亿建厂、$2,300 亿影子家底与 10 倍零售倒挂",
        stance: "不是资本开支失控的烧钱陷阱，而是手握 $5,780 亿已签约 RPO 与全美最厚影子资产负债表的 B+ 类双底座复利巨无霸",
        summary:
          "把亚马逊想成一家同时开了“全国电力公司（AWS）”和“百万机器人快递超市（零售+广告）”的超级集团：截至 2026-12-07 收盘 $255.26（全稀释 109.29 亿股，市值 $2.79 万亿），表观 2026E P/E 19.9x 被 Anthropic 浮盈扭曲，真正锚点是 23.9x 2027E 共识 P/E（核心主业隐含 EV 约 $2.63 万亿）。",
        points: [
          {
            judge: "逆向分歧一：亚马逊藏着全美最厚的“影子资产负债表”，净债被覆盖三倍",
            contrast: {
              left: "$2,300 亿",
              leftLabel: "Anthropic 股权税后+15% 折价净值",
              right: "$719 亿",
              rightLabel: "纯金融净负债（含 12 月可转债）",
            },
            anchor:
              "市场盯着长期债 9 个月暴增 $1,075 亿至 $1,731 亿，却忽略了 10-Q 中优先股（$925 亿）与藏在 AOCI 的可转债（$1,462 亿）；Anthropic 11 月上市（市值 ~$1.72 万亿–$1.75 万亿）后税前经济价值达 ~$3,500 亿，按 23% 税负 + 15% 流动性/循环折价后仍值 ~$2,300 亿。",
            so: "净金融负债仅占 TTM OCF（$1,683 亿）的 0.43x，叠加影子股权足以把净债清零三遍。",
          },
          {
            judge: "逆向分歧二：$2,200 亿 CapEx 不是赌博，是有 $5,780 亿 RPO 托底的工业建厂",
            contrast: {
              left: "+39.3% / 38.65%",
              leftLabel: "AWS Q3 增速 / 营业利润率（ARR $1,840 亿）",
              right: "$5,780 亿 RPO",
              rightLabel: "已签约未履约云订单积压（指引 27-28 保持 40%+）",
            },
            anchor:
              "AWS 已连续 6 季加速，Q3 单季营业利润 $177.73 亿贡献全集团 63.3% 营业利润；自研 Trainium3 预售一空，Trainium4 更直接兼容 NVIDIA NVLink Fusion，把“英伟达税”转化为自家毛利护盾。",
            so: "当订单积压覆盖 2.6 倍全年 CapEx，短期 FCF 死亡谷反而是 2028 年折旧爬坡后收割印钞机的门票。",
          },
          {
            judge: "估值倒挂：扣掉 Anthropic 与 AWS，零售+$800 亿广告仅卖 ~10x 营业利润",
            contrast: {
              left: "~10x EBIT",
              leftLabel: "AMZN 零售+广告隐含估值（单季营利 $103 亿）",
              right: "38x–43x P/E",
              rightLabel: "沃尔玛 $1.01 万亿市值（单季营利仅 $77.7 亿）",
            },
            anchor:
              "剔除 Anthropic 税后净值（$2,300 亿）并加回净金融负债（$720 亿），核心主业 EV 约 $2.63 万亿；若单给 AWS 22x 2027E EBIT（$2.13 万亿），剩余零售+广告+Prime+Leo+Zoox 仅合 ~$4,960 亿（约 10x 2027E 零售营业利润）。",
            so: "在 $255.26 买亚马逊，相当于合理价买 AWS，外加打 3 折买一台利润比沃尔玛高 33% 的零售广告印钞机。",
          },
        ],
        footnotes: [
          { id: "1", text: "基础股本 108.13 亿股（2026-10-21 10-Q 封面，对应市值 $2.76 万亿）；Q3 加权稀释股本 109.29 亿股（对应市值 $2.79 万亿）。" },
          { id: "2", text: "组合定性：B+ 类（云基础设施 + 站内广告 + 机器人履约三引擎复利基石，附带低轨卫星 Leo 与无人车 Zoox 免费期权）。" },
        ],
      
        deepDives: [
          {
            "tag": "影子家底与倒挂",
            "prompt": "亚马逊的“$2,300 亿影子家底”和“零售只卖 10 倍倒挂”到底怎么算的？",
            "summary": "核心结论：Anthropic 上市后亚马逊持股税后打折仍值 $2,300 亿（够把净债清零三遍）；把云业务和股权剥出来后，利润比沃尔玛高三成的零售加广告只卖约 10 倍营业利润。",
            "points": [
              {
                "label": "影子家底：Anthropic 股权把净负债盖住三倍",
                "value": "税后折价净值 $2,300 亿 vs. 纯净债 $719 亿",
                "text": "大家盯着长期债涨到 $1,731 亿发慌，却漏掉亚马逊手里藏着估值约 $1.72–$1.75 万亿的 Anthropic 股权（税前值 ~$3,500 亿，扣完税再打 85 折仍值 $2,300 亿）。"
              },
              {
                "label": "零售倒挂：利润比沃尔玛高 33%，估值只有人家零头",
                "value": "隐含零售仅 ~10 倍 EBIT vs. 沃尔玛 38–43 倍 PE",
                "text": "剔除 $2,300 亿股权、加回 $720 亿净债，核心主业企业价值约 $2.63 万亿；单给 AWS 22 倍营利就值 $2.13 万亿，剩下单季赚 $103 亿营利的零售+广告只算了 $4,960 亿。"
              },
              {
                "label": "一眼看穿：花合理价买 AWS，三折白捡零售广告印钞机",
                "value": "现价 $255.26 · 对应 2027 共识 23.9 倍 PE",
                "text": "表观 2026 年 19.9 倍市盈率掺了股权浮盈水分不能直接用，但拆开主业一算，亚马逊反而是科技巨头里少有的低估双引擎。"
              }
            ],
            "more": {
              "buttonLabel": "继续深挖：影子资产与零售倒挂拆解账",
              "title": "亚马逊现价 $255.26 背后的隐形家底",
              "intro": "按全稀释 109.29 亿股（总市值 $2.79 万亿）一步步剥离出最便宜的那块肉：",
              "items": [
                {
                  "label": "Anthropic 股权税后折价净值",
                  "value": "$2,300 亿",
                  "note": "税前经济价值 ~$3,500 亿，按 23% 税率 + 15% 流动性折价保守计入"
                },
                {
                  "label": "纯金融净负债（含 12 月新债）",
                  "value": "$719 亿",
                  "note": "仅占近 12 个月经营现金流 $1,683 亿的 0.43 倍，影子股权可覆盖 3.2 倍"
                },
                {
                  "label": "AWS 云业务单独估价",
                  "value": "$2.13 万亿（22 倍 2027E EBIT）",
                  "note": "Q3 同比加速至 +39.3%，营业利润率 38.65%，已签积压订单 $5,780 亿"
                },
                {
                  "label": "剩余零售+广告+会员隐含价",
                  "value": "~$4,960 亿（约 10 倍 EBIT）",
                  "note": "单季营业利润 $103 亿，远超沃尔玛的 $77.7 亿（沃尔玛市值 $1.01 万亿）"
                }
              ]
            }
          }
        ],
      },
      en: {
        title: "One-Page Verdict: $220B Build-Out, $230B Shadow Cushion & 10x Retail",
        stance: "Not an out-of-control CapEx burn—a Class-B+ twin-base compounder backed by $578B RPO and America's thickest shadow balance sheet",
        summary:
          "Picture a utility running both the nation's cloud power grid (AWS) and a million-robot fulfillment superstore: at $255.26 (Dec 7 close; 10.929B diluted shares; $2.79T cap), headline 19.9x 2026E P/E is distorted by Anthropic gains, leaving 23.9x 2027E consensus P/E ($2.63T implied core EV) as the true anchor.",
        points: [
          {
            judge: "Variant #1: A $230B after-tax Anthropic cushion covers net financial debt 3.2x",
            contrast: {
              left: "$230B",
              leftLabel: "Anthropic stake after 23% tax + 15% haircut",
              right: "$71.9B",
              rightLabel: "Pure net financial debt (incl. Dec convert)",
            },
            anchor:
              "Markets fixate on long-term debt jumping +$107.5B in 9 months to $173.1B while overlooking Q3 book Anthropic holdings ($92.5B preferred + $146.2B AOCI convertibles = $238.7B). Post-Nov IPO (~$1.72T–$1.75T cap), pre-tax economic value sits near $350B, or ~$230B after tax and liquidity/round-tripping discounts.",
            so: "Net financial debt is only 0.43x TTM OCF ($168.3B), and the shadow stake clears it three times over.",
          },
          {
            judge: "Variant #2: $220B CapEx is industrial contracting backed by $578B AWS RPO",
            contrast: {
              left: "+39.3% / 38.65%",
              leftLabel: "AWS Q3 YoY growth / OPM ($184B ARR)",
              right: "$578B RPO",
              rightLabel: "Contracted cloud backlog (40%+ 27–28E guide)",
            },
            anchor:
              "AWS accelerated for 6 straight quarters, generating $17.77B Q3 EBIT (63.3% of group operating profit). Custom Trainium3 is sold out and Trainium4 natively integrates NVIDIA NVLink Fusion, turning the 'NVIDIA tax' into structural margin defense.",
            so: "With contracted backlog covering 2.6x annual CapEx, today's FCF valley is the ticket to 2028 cash harvesting.",
          },
          {
            judge: "Valuation inversion: Retail + $80B ads trades at ~10x EBIT vs. Walmart's 40x P/E",
            contrast: {
              left: "~10x EBIT",
              leftLabel: "Implied AMZN retail+ads ($10.3B Q3 EBIT)",
              right: "38x–43x P/E",
              rightLabel: "Walmart $1.01T cap ($7.77B Q3 EBIT)",
            },
            anchor:
              "Stripping $230B after-tax Anthropic equity and adding $72B net debt leaves $2.63T core EV. Valuing AWS alone at 22x 2027E EBIT ($2.13T) leaves North America/International retail, $80B ads, Prime, Leo, and Zoox priced at ~$496B (~10x 2027E retail EBIT).",
            so: "At $255.26, investors pay a fair price for AWS and get a retail-ad engine earning 33% more than Walmart at a 70% discount.",
          },
        ],
        footnotes: [
          { id: "1", text: "10.813B basic shares (Oct 21, 2026 10-Q cover = $2.76T cap); 10.929B Q3 diluted shares ($2.79T cap)." },
          { id: "2", text: "Portfolio role: Class B+ compounder (Cloud + Ads + Robotics core) with free long-term call options in Amazon Leo and Zoox." },
        ],
      },
    },

    // 2. Zero-Diff 2026 Q3 Revenue & Profit Flow (sankey)
    {
      id: "segments",
      released: true,
      layout: "sankey",
      source: "Amazon.com, Inc. Form 10-Q for Q3 2026（截至 2026-09-30，三大分部与七大产品双口径差额均为 0.00）",
      zh: {
        title: "全景账本：2026 Q3 $2,019.44 亿收入与营业利润全景流向",
        stance: "服务类收入占比已突破 63.3%，AWS 用 22.8% 的营收扛起了全集团 63.3% 的营业利润",
        summary:
          "把亚马逊财报当纯电商看已经彻底过时：2026 Q3 七大业务精确汇入 $2,019.44 亿 净销售额（+12%，差额 0.00），其中 3P 卖家、AWS、广告与订阅四大高杠杆服务占比达 63.3%，推升单季合并营业利润创历史新高至 $280.76 亿（OPM 13.90%）。",
        sankey: {
          caption: "2026 Q3 亚马逊七大产品收入 → 合并净销售额 → 营业利润 / 费用全景桑基流向（单位：百万美元）",
          nodes: [
            { id: "online", label: "1P 线上自营", value: 68470, display: "$684.7 亿", sublabel: "33.9% · +2%（总额法流量底座）", column: 0, tone: "neutral" },
            { id: "tp", label: "3P 卖家服务", value: 46492, display: "$464.9 亿", sublabel: "23.0% · +9%（净额法佣金+FBA）", column: 0, tone: "core" },
            { id: "aws", label: "AWS 云计算", value: 45984, display: "$459.8 亿", sublabel: "22.8% · +39.3% · 营利率 38.65%", column: 0, tone: "profit" },
            { id: "ads", label: "数字广告", value: 19637, display: "$196.4 亿", sublabel: "9.7% · 年化 ~$800 亿（估 55%+ OPM）", column: 0, tone: "profit" },
            { id: "sub", label: "Prime 订阅", value: 14006, display: "$140.1 亿", sublabel: "6.9% · +11% · 高粘性会员锁客", column: 0, tone: "core" },
            { id: "phys", label: "实体店及其他", value: 7355, display: "$73.6 亿", sublabel: "3.6% · Whole Foods $57.1 亿 + 其他 $16.5 亿", column: 0, tone: "neutral" },
            { id: "rev", label: "合并净销售额", value: 201944, display: "$2,019.4 亿", sublabel: "+12% 同比 · 全口径核对", column: 1, tone: "core" },
            { id: "op", label: "合并营业利润", value: 28076, display: "$280.8 亿", sublabel: "OPM 13.90% · AWS 占 63.3%", column: 2, tone: "profit" },
            { id: "cogs", label: "营业成本", value: 94573, display: "$945.7 亿", sublabel: "46.83%", column: 2, tone: "cost" },
            { id: "tech", label: "技术与基建", value: 34814, display: "$348.1 亿", sublabel: "17.24%（含 AI/服务器折旧）", column: 2, tone: "cost" },
            { id: "fulfill", label: "履约与营销管理", value: 44481, display: "$444.8 亿", sublabel: "履约 $300 亿 + 营销/G&A/其他 $145 亿", column: 2, tone: "cost" },
          ],
          links: [
            { from: "online", to: "rev", value: 68470, tone: "neutral" },
            { from: "tp", to: "rev", value: 46492, tone: "core" },
            { from: "aws", to: "rev", value: 45984, tone: "profit" },
            { from: "ads", to: "rev", value: 19637, tone: "profit" },
            { from: "sub", to: "rev", value: 14006, tone: "core" },
            { from: "phys", to: "rev", value: 7355, tone: "neutral" },
            { from: "rev", to: "op", value: 28076, tone: "profit" },
            { from: "rev", to: "cogs", value: 94573, tone: "cost" },
            { from: "rev", to: "tech", value: 34814, tone: "cost" },
            { from: "rev", to: "fulfill", value: 44481, tone: "cost" },
          ],
          callout: {
            title: "三大报告分部相加与总营收完全吻合",
            body: "2026 Q3 北美营收 $1,128.52 亿（+6%，营利 $87.23 亿 / OPM 7.73%）+ 国际 $431.08 亿（+5%，营利 $15.8 亿 / OPM 3.67%）+ AWS $459.84 亿（+39.3%，营利 $177.73 亿 / OPM 38.65%）= $2,019.44 亿 营收与 $280.76 亿 营业利润。AWS 9M 营业利润 $485.55 亿已超 2025 全年（$456 亿）。",
            tone: "tip",
          },
        },
        appendix: {
          title: "展开核对：2026 9M 三大分部与合并利润表逐项核对明细（亿美元）",
          intro: "依据 2026 Q3 Form 10-Q，三大分部与合并利润表从营收至净利润逐项严丝合缝核对：",
          items: [
            { label: "9M 2026 三大分部营收", value: "$5,840.69 亿", note: "北美 $3,331.72 亿 (57.04%) + 国际 $1,250.94 亿 (21.42%) + AWS $1,258.03 亿 (21.54%)，差额 0.00" },
            { label: "9M 2026 三大分部营业利润", value: "$793.89 亿 (13.59%)", note: "北美 $261.13 亿 (7.84%) + 国际 $47.21 亿 (3.77%) + AWS $485.55 亿 (38.60%，占 61.16%)" },
            { label: "Q3 营业利润 → 净利润", value: "$206.85 亿 ($1.89/股)", note: "OP $280.76 亿 + 利息收入 $11.87 亿 − 利息费用 $16.91 亿 − 其他净损 $7.03 亿 = EBT $268.69 亿；减税 $61.8 亿 (23%) − 权益法 $400 万 = $206.85 亿" },
            { label: "9M 营业利润 → 净利润", value: "$1,135.89 亿 (含浮盈)", note: "OP $793.89 亿 + 利息净额 -$1.88 亿 + 其他净收益 $683.59 亿（含 $628.53 亿 Anthropic 优先股浮盈）= EBT $1,475.6 亿；减税 $339.39 亿 − 权益法 $3,200 万 = $1,135.89 亿" },
          ],
        },
        footnotes: [
          { id: "1", text: "履约与营销管理合计 $444.81 亿 = 履约 $299.97 亿 + 营销 $116.49 亿 + G&A $27.01 亿 + 其他营业费用净额 $1.34 亿；加 COGS $945.73 亿 与技术 $348.14 亿 = $1,738.68 亿 总费用。" },
          { id: "2", text: "服务类收入占比 = 1 − (1P 线上自营 33.91% + 实体店 2.83%) = 63.27%。" },
        ],
      },
      en: {
        title: "Zero-Diff Ledger: Q3 2026 $201.94B Revenue & EBIT Flow",
        stance: "Services now exceed 63.3% of revenue, and AWS delivers 63.3% of group operating profit on just 22.8% of sales",
        summary:
          "Treating Amazon as a pure retailer is obsolete: all seven Q3 2026 lines reconcile with 0.00 residual to $201,944M net sales (+12% YoY), with high-leverage services (3P, AWS, Ads, Subscriptions) driving record consolidated EBIT of $28,076M (13.90% OPM).",
        sankey: {
          caption: "Q3 2026 Amazon Product Categories → Consolidated Revenue → Operating Profit & Expense Breakdown ($M)",
          nodes: [
            { id: "online", label: "1P Online Stores", value: 68470, display: "$68.47B", sublabel: "33.9% · +2% (Gross traffic base)", column: 0, tone: "neutral" },
            { id: "tp", label: "3P Seller Services", value: 46492, display: "$46.49B", sublabel: "23.0% · +9% (Net fees + FBA)", column: 0, tone: "core" },
            { id: "aws", label: "AWS Cloud & AI", value: 45984, display: "$45.98B", sublabel: "22.8% · +39.3% · 38.65% OPM", column: 0, tone: "profit" },
            { id: "ads", label: "Advertising", value: 19637, display: "$19.64B", sublabel: "9.7% · ~$80B run-rate (~55%+ OPM)", column: 0, tone: "profit" },
            { id: "sub", label: "Subscriptions", value: 14006, display: "$14.01B", sublabel: "6.9% · +11% · Prime lock-in", column: 0, tone: "core" },
            { id: "phys", label: "Physical & Other", value: 7355, display: "$7.36B", sublabel: "3.6% · Whole Foods $5.71B + Other $1.65B", column: 0, tone: "neutral" },
            { id: "rev", label: "Total Net Sales", value: 201944, display: "$201.94B", sublabel: "+12% YoY · 0.00 diff", column: 1, tone: "core" },
            { id: "op", label: "Operating Income", value: 28076, display: "$28.08B", sublabel: "13.90% OPM · AWS 63.3% share", column: 2, tone: "profit" },
            { id: "cogs", label: "Cost of Sales", value: 94573, display: "$94.57B", sublabel: "46.83%", column: 2, tone: "cost" },
            { id: "tech", label: "Tech & Infra", value: 34814, display: "$34.81B", sublabel: "17.24% (AI & server D&A)", column: 2, tone: "cost" },
            { id: "fulfill", label: "Fulfillment & SG&A", value: 44481, display: "$44.48B", sublabel: "Fulfillment $30.0B + S&M/G&A $14.5B", column: 2, tone: "cost" },
          ],
          links: [
            { from: "online", to: "rev", value: 68470, tone: "neutral" },
            { from: "tp", to: "rev", value: 46492, tone: "core" },
            { from: "aws", to: "rev", value: 45984, tone: "profit" },
            { from: "ads", to: "rev", value: 19637, tone: "profit" },
            { from: "sub", to: "rev", value: 14006, tone: "core" },
            { from: "phys", to: "rev", value: 7355, tone: "neutral" },
            { from: "rev", to: "op", value: 28076, tone: "profit" },
            { from: "rev", to: "cogs", value: 94573, tone: "cost" },
            { from: "rev", to: "tech", value: 34814, tone: "cost" },
            { from: "rev", to: "fulfill", value: 44481, tone: "cost" },
          ],
          callout: {
            title: "Three Reporting Segments Also Reconcile to 0.00",
            body: "Q3 2026 North America $112,852M (+6%, EBIT $8,723M / 7.73% OPM) + International $43,108M (+5%, EBIT $1,580M / 3.67% OPM) + AWS $45,984M (+39.3%, EBIT $17,773M / 38.65% OPM) = $201,944M sales and $28,076M EBIT. 9M AWS EBIT ($48.56B) already beat full-year 2025 ($45.6B).",
            tone: "tip",
          },
        },
        appendix: {
          title: "Reconciliation: 9M 2026 Segments & Consolidated P&L ($M)",
          intro: "Every line from Q3 2026 Form 10-Q ties with zero residual:",
          items: [
            { label: "9M 2026 Segment Revenue", value: "$584,069M", note: "NA $333,172M (57.04%) + Intl $125,094M (21.42%) + AWS $125,803M (21.54%); 0.00 diff" },
            { label: "9M 2026 Segment EBIT", value: "$79,389M (13.59%)", note: "NA $26,113M (7.84%) + Intl $4,721M (3.77%) + AWS $48,555M (38.60%, 61.16% of total)" },
            { label: "Q3 EBIT → Net Income", value: "$20,685M ($1.89/sh)", note: "EBIT $28,076M + Int Inc $1,187M − Int Exp $1,691M − Other $703M = EBT $26,869M; Tax $6,180M (23%) − Equity $4M = $20,685M" },
            { label: "9M EBIT → Net Income", value: "$113,589M (incl. gains)", note: "EBIT $79,389M − Net Int $188M + Other $68,359M (incl. $62,853M Anthropic pref gain) = EBT $147,560M; Tax $33,939M − Equity $32M = $113,589M" },
          ],
        },
        footnotes: [
          { id: "1", text: "Fulfillment & SG&A ($44,481M) = Fulfillment $29,997M + S&M $11,649M + G&A $2,701M + Other opex $134M; total OpEx = $173,868M." },
          { id: "2", text: "Service mix = 1 − (Online stores 33.91% + Physical stores 2.83%) = 63.27%." },
        ],
      },
    },

    // 3. Quarterly CapEx vs OCF Combo (chart: combo)
    {
      id: "capex-valley",
      released: true,
      layout: "chart",
      chart: "combo",
      source: "Amazon Q1 / Q2 / Q3 2026 Form 10-Q 现金流量表与 Q4 官方指引（Gross CapEx 三季加总差额 0.00）",
      zh: {
        title: "冰火两重天：利润率三连跳 vs. $1,757 亿 CapEx 砸出 FCF 深坑",
        stance: "利润表全线创历史新高（OPM 13.90%），现金流却因单季 $772.6 亿算力建厂跌入 -$424 亿 TTM FCF 死亡谷",
        summary:
          "想象一家生意爆棚的工厂，每赚 1 块钱现金流（OCF），还要再借 8 毛钱建新厂房：2026 前三季度亚马逊经营现金流高达 $1,138.4 亿（TTM $1,683 亿），但总资本开支狂飙 +90.3% 至 $1,756.7 亿（全年净 CapEx 指引 $2,200 亿），直接把 TTM 自由现金流从去年 +$148 亿砸成 -$424 亿。",
        comboChart: {
          caption: "2026 Q1–Q3 亚马逊单季总资本开支（柱状，亿美元）vs. 单季经营现金流 OCF（折线，亿美元）",
          categories: ["2026 Q1", "2026 Q2", "2026 Q3"],
          barName: "单季总资本开支 Gross CapEx",
          barValues: [442.0, 542.1, 772.6],
          barSuffix: " 亿美元",
          lineName: "单季经营现金流 OCF",
          lineValues: [260.3, 453.9, 424.2],
          lineSuffix: " 亿美元",
        },
        appendix: {
          title: "展开核对：2026 Q1–Q4E 盈利加速、折旧爬坡与 FCF 死亡谷全表",
          intro: "单季 Gross CapEx（44,203 + 54,208 + 77,259 = $1,756.7 亿）与 OCF（26,032 + 45,387 + 42,422 = $1,138.41 亿）均与前 9 个月累计严丝合缝：",
          items: [
            { label: "2026 Q1 → Q3 合并营收", value: "$1,815 → $2,006 → $2,019 亿", note: "9M 合计 $5,840.7 亿；Q4 官方指引 $2,400–$2,470 亿（+12%–16%）" },
            { label: "2026 Q1 → Q3 营业利润 / OPM", value: "13.14% → 13.69% → 13.90%", note: "Q1 $238.5 亿 → Q2 $274.6 亿 → Q3 $280.8 亿；Q4 指引 $285–$335 亿（去年 $250 亿）" },
            { label: "TTM 自由现金流轨迹", value: "+$12 → -$76 → -$424 亿", note: "9M 净 CapEx $1,721.9 亿（扣处置回款 $34.8 亿），全年净 CapEx 指引 ~$2,200 亿且 2027E 更高" },
            { label: "AI 服务器折旧年限逆转", value: "6 年缩回 5 年（2025-01 起）", note: "9M 2026 全集团 D&A 达 $589.9 亿（年化 ~$800 亿），2027–2028 年折旧将跃升至 $1,150–$1,400 亿/年" },
          ],
        },
      
        deepDives: [
          {
            "tag": "现金流深谷",
            "prompt": "一年狂砸 $2,200 亿建厂把自由现金流砸成 -$424 亿，这是大雷还是护城河？",
            "summary": "核心结论：这不是乱烧钱的大雷，而是手握 $5,780 亿已签约云订单的“有单建厂”；但代价是 2027–2028 年折旧会跳到 $1,150–$1,400 亿/年，短期现金流必须熬过深谷。",
            "points": [
              {
                "label": "冰火两重天：利润率创历史新高，现金流跌进深坑",
                "value": "营业利润率 13.90% · TTM 自由现金流 -$424 亿",
                "text": "前三季度经营现金流高达 $1,138.4 亿，但因为单季算力建厂支出飙到 $772.6 亿（前 9 月合计 $1,756.7 亿），把自由现金流砸成了大额负数。"
              },
              {
                "label": "为什么不是盲目赌博：订单积压盖住 2.6 倍建厂钱",
                "value": "AWS 已签未履约订单 $5,780 亿",
                "text": "AWS 连续 6 季加速到 +39.3%，自研芯片 Trainium3 预售一空、Trainium4 直接兼容英伟达互联，先签下大客户长单再盖机房，确定性远高于空转烧钱。"
              },
              {
                "label": "真正要熬的苦日子：折旧年限缩回 5 年",
                "value": "年折旧将从 ~$800 亿飙至 $1,150–$1,400 亿",
                "text": "亚马逊主动把 AI 服务器折旧从 6 年缩回 5 年，未来两年利润表要硬扛超千亿美元折旧，只有 AWS 增速保持 35% 以上才能轻松消化。"
              }
            ],
            "more": {
              "buttonLabel": "继续深挖：Q1–Q3 建厂支出与折旧爬坡账",
              "title": "亚马逊 2026 资本开支与自由现金流深谷追踪",
              "intro": "看清利润表和现金流量表为什么在 2026 年彻底劈叉：",
              "items": [
                {
                  "label": "2026 Q1 → Q3 单季营业利润率",
                  "value": "13.14% → 13.69% → 13.90%",
                  "note": "Q3 营业利润 $280.8 亿，Q4 官方指引继续冲向 $285–$335 亿"
                },
                {
                  "label": "2026 Q1 → Q3 单季总资本开支",
                  "value": "$442 亿 → $542 亿 → $772.6 亿",
                  "note": "前 9 月总支出 $1,756.7 亿（+90.3%），全年净支出指引 ~$2,200 亿"
                },
                {
                  "label": "近 12 个月自由现金流轨迹",
                  "value": "+$12 亿 → -$76 亿 → -$424 亿",
                  "note": "建厂速度短期跑赢 $1,683 亿经营现金流，形成典型“自由现金流深谷”"
                },
                {
                  "label": "2027–2028 年折旧压力测试",
                  "value": "年折旧 $1,150–$1,400 亿",
                  "note": "服务器折旧缩至 5 年，须盯紧 AWS 营业利润率能否守住 37%"
                }
              ]
            }
          }
        ],
      },
      en: {
        title: "Fire & Ice: Record 13.9% OPM vs. $175.7B CapEx Cash Valley",
        stance: "P&L margins hit all-time highs while a $77.3B Q3 CapEx surge drives TTM free cash flow down to -$42.4B",
        summary:
          "Think of a booming factory reinvesting every dollar of operating cash plus 80 cents of debt into new plants: 9M 2026 OCF reached $113.84B ($168.3B TTM), yet Gross CapEx jumped +90.3% to $175.67B (full-year net guide $220B), flipping TTM FCF from +$14.8B a year ago to -$42.4B.",
        comboChart: {
          caption: "Q1–Q3 2026 Amazon Quarterly Gross CapEx (Bars, $100M) vs. Operating Cash Flow (Line, $100M)",
          categories: ["2026 Q1", "2026 Q2", "2026 Q3"],
          barName: "Quarterly Gross CapEx",
          barValues: [442.0, 542.1, 772.6],
          barSuffix: " ($100M)",
          lineName: "Quarterly OCF",
          lineValues: [260.3, 453.9, 424.2],
          lineSuffix: " ($100M)",
        },
        appendix: {
          title: "Reconciliation: Q1–Q4E Profit Trajectory & Depreciation Cliff",
          intro: "Quarterly Gross CapEx ($44.20B + $54.21B + $77.26B = $175.67B) and OCF ($26.03B + $45.39B + $42.42B = $113.84B) tie to 9M filings:",
          items: [
            { label: "Q1 → Q3 Net Sales", value: "$181.5B → $200.6B → $201.9B", note: "9M $584.1B; Q4 guidance $240B–$247B (+12%–16% YoY)" },
            { label: "Q1 → Q3 EBIT & OPM", value: "13.14% → 13.69% → 13.90%", note: "Q1 $23.85B → Q2 $27.46B → Q3 $28.08B; Q4 EBIT guide $28.5B–$33.5B (vs $25.0B prior yr)" },
            { label: "TTM Free Cash Flow", value: "+$1.2B → -$7.6B → -$42.4B", note: "9M Net CapEx $172.19B (net of $3.48B proceeds); FY26 guide ~$220B and 'significantly higher' in 2027" },
            { label: "Server Useful-Life Cut", value: "6 yrs → 5 yrs (Jan 2025)", note: "9M 2026 D&A hit $58.99B (~$80B run-rate), stepping up to $115B–$140B/yr by 2027–2028" },
          ],
        },
      },
    },

    // 4. Dual-Axis Peer Comp (sheet)
    {
      id: "peers",
      released: true,
      layout: "sheet",
      source: "Alphabet / Microsoft / Meta / Walmart / Shopify / PDD 2026 Q3 财报及 2026 年 12 月初公开市值",
      zh: {
        title: "双坐标系对标：云四巨头卡位战 vs. 沃尔玛 40 倍荒诞倒挂",
        stance: "剥离 AWS 后，亚马逊零售+广告单季营业利润比沃尔玛高 33%，却因混在重资本报表里被打了三折",
        summary:
          "单一坐标系看亚马逊必生误判：放到云巨头里，AWS 以 $460 亿单季营收稳居全球第一、增速加速至 +39.3%；放到零售巨头里，北美+国际单季营业利润 $103 亿（OPM 6.61%）远超沃尔玛（$77.7 亿 / 4.11%），后者市值却已突破 $1.01 万亿（38x–43x P/E）。",
        sheet: {
          caption: "2026 Q3 / 12 月初双坐标系横向对标（云巨头 + 零售/电商标杆，拉平总额法/净额法）",
          kpis: [
            { label: "AWS 全球公有云地位", value: "#1 ($460 亿/季)", note: "+39.3% 同比 · OPM 38.65%", tone: "good" },
            { label: "AMZN 2027E P/E", value: "23.9x", note: "低于微软 26x、远低于沃尔玛 40x", tone: "good" },
            { label: "2026 CapEx 指引", value: "$2,200 亿", note: "全球科技巨头之首", tone: "warn" },
            { label: "零售+广告 vs 沃尔玛", value: "$103 亿 vs $78 亿", note: "单季营利比 WMT 高 +33%", tone: "good" },
          ],
          headers: ["总市值", "27E P/E", "单季营收 / 云营收", "利润率 & 增速", "护城河与核心压制"],
          rows: [
            {
              label: "Amazon (AMZN)",
              sublabel: "云+零售+广告双底座",
              badge: "焦点",
              tone: "info",
              cells: [
                { text: "$2.79 万亿", align: "right" },
                { text: "23.9x", tone: "good", align: "right" },
                { text: "$2,019 亿 / AWS $460 亿", align: "right" },
                { text: "AWS 38.7% · +39.3%", tone: "good", status: "good" },
                "Trainium3 售罄 + 百万机器人 + Anthropic；压制在 $2,200 亿 CapEx",
              ],
            },
            {
              label: "Alphabet (GOOGL)",
              sublabel: "搜索+GCP+TPU v7/v8",
              badge: "云 #3",
              tone: "neutral",
              cells: [
                { text: "~$3.5 万亿", align: "right" },
                { text: "~19.4x", tone: "good", align: "right" },
                { text: "$1,276 亿 / GCP $307 亿", align: "right" },
                { text: "GCP 36.2% · +103%", tone: "good", status: "good" },
                "TPU 商用外销最强 + Anthropic/SpaceX 股权；26 CapEx $2,000 亿",
              ],
            },
            {
              label: "Microsoft (MSFT)",
              sublabel: "企业软件+Azure",
              badge: "云 #2",
              tone: "neutral",
              cells: [
                { text: "~$3.34–3.8 万亿", align: "right" },
                { text: "~26–27x", align: "right" },
                { text: "$923 亿 / Azure ~$332 亿", align: "right" },
                { text: "集团 OPM 49.8% · +48%", tone: "good", status: "good" },
                "OpenAI ~27% 权益；Maia 自研芯片进度偏慢，26 CapEx ~$1,730 亿",
              ],
            },
            {
              label: "Walmart (WMT)",
              sublabel: "全渠道自营总额法",
              badge: "估值倒挂",
              tone: "warn",
              cells: [
                { text: "~$1.01 万亿", align: "right" },
                { text: "38x–43x", tone: "bad", align: "right" },
                { text: "$1,888 亿 (+5.2%)", align: "right" },
                { text: "OPM 4.11% ($77.7 亿)", tone: "warn", status: "warn" },
                "4,600 门店前置仓；单季营利比 AMZN 零售低 25% 却给 $1 万亿",
              ],
            },
            {
              label: "Shopify (SHOP)",
              sublabel: "纯 SaaS/支付净额法",
              badge: "异类标杆",
              tone: "neutral",
              cells: [
                { text: "~$1,820 亿", align: "right" },
                { text: "59x–74x", align: "right" },
                { text: "$37.4 亿 (+32%)", align: "right" },
                { text: "OPM 15.2% ($5.7 亿)", status: "good" },
                "轻资产独立站 OS、不抢商家流量；印证长尾需求但不撼动 Prime 心智",
              ],
            },
            {
              label: "PDD Holdings (PDD)",
              sublabel: "跨境低价平台净额法",
              badge: "对手承压",
              tone: "neutral",
              cells: [
                { text: "~$1,190 亿", align: "right" },
                { text: "6.5x–7.0x", align: "right" },
                { text: "~$161 亿 (+0.1%)", align: "right" },
                { text: "OPM 28.8% (~$46 亿)", status: "warn" },
                "美国取消 $800 小额免税后 Temu 转向本土备货，撞上 AMZN 机器人仓墙",
              ],
            },
          ],
          callout: {
            title: "跨境低价冲击终局已明：一旦进入“本土备货”，无人打得过百万机器人仓",
            body: "2025–2026 年美国全面取消 $800 de minimis 免税待遇后，Temu 被迫涨价并转向美国本土半托管备货，PDD Q3 营收增速骤降至 +0.1% 同比；而亚马逊一边用 Amazon Haul 接住 $20 以下白牌小件，一边用当日达机器人网络与 Prime 锁死高毛利品牌复购。",
            tone: "info",
          },
        },
      },
      en: {
        title: "Dual-Axis Peer Comp: Cloud Titans vs. Walmart's 40x Inversion",
        stance: "Ex-AWS, Amazon's retail + ads earns 33% more quarterly EBIT than Walmart—yet trades at a 70% discount inside a CapEx-heavy P&L",
        summary:
          "Amazon demands two benchmarks: in cloud, AWS remains #1 ($46.0B/qtr, accelerating to +39.3%); in retail, North America + International earned $10.30B Q3 EBIT (6.61% OPM)—crushing Walmart's $7.77B (4.11% OPM), even as Walmart commands a $1.01T market cap (38x–43x P/E).",
        sheet: {
          caption: "Q3 2026 / Early-Dec Dual-Axis Peer Comp (Cloud Hyperscalers + Global Retail/Platform Leaders)",
          kpis: [
            { label: "AWS Global Rank", value: "#1 ($46.0B/q)", note: "+39.3% YoY · 38.65% OPM", tone: "good" },
            { label: "AMZN 2027E P/E", value: "23.9x", note: "Below MSFT 26x & WMT 40x", tone: "good" },
            { label: "2026 CapEx Guide", value: "$220B", note: "Highest among Big Tech", tone: "warn" },
            { label: "Retail EBIT vs WMT", value: "$10.3B vs $7.8B", note: "+33% higher quarterly EBIT", tone: "good" },
          ],
          headers: ["Mkt Cap", "27E P/E", "Q3 Rev / Cloud", "Margin & Growth", "Moat vs. Key Overhang"],
          rows: [
            {
              label: "Amazon (AMZN)",
              sublabel: "Cloud + Retail + Ads",
              badge: "Focus",
              tone: "info",
              cells: [
                { text: "$2.79T", align: "right" },
                { text: "23.9x", tone: "good", align: "right" },
                { text: "$201.9B / AWS $46.0B", align: "right" },
                { text: "AWS 38.7% · +39.3%", tone: "good", status: "good" },
                "Trainium3 sold out + 1M robots + Anthropic; overhang is $220B CapEx",
              ],
            },
            {
              label: "Alphabet (GOOGL)",
              sublabel: "Search + GCP + TPU",
              badge: "Cloud #3",
              tone: "neutral",
              cells: [
                { text: "~$3.50T", align: "right" },
                { text: "~19.4x", tone: "good", align: "right" },
                { text: "$127.6B / GCP $30.7B", align: "right" },
                { text: "GCP 36.2% · +103%", tone: "good", status: "good" },
                "Leading external TPU sales + Anthropic/SpaceX stakes; $200B CapEx",
              ],
            },
            {
              label: "Microsoft (MSFT)",
              sublabel: "Enterprise + Azure",
              badge: "Cloud #2",
              tone: "neutral",
              cells: [
                { text: "~$3.34–3.8T", align: "right" },
                { text: "~26–27x", align: "right" },
                { text: "$92.3B / Azure ~$33.2B", align: "right" },
                { text: "Group OPM 49.8% · +48%", tone: "good", status: "good" },
                "~27% OpenAI stake; slower Maia silicon ramp; ~$173B CapEx",
              ],
            },
            {
              label: "Walmart (WMT)",
              sublabel: "1P Omnichannel Gross",
              badge: "Inverted",
              tone: "warn",
              cells: [
                { text: "~$1.01T", align: "right" },
                { text: "38x–43x", tone: "bad", align: "right" },
                { text: "$188.8B (+5.2%)", align: "right" },
                { text: "OPM 4.11% ($7.77B)", tone: "warn", status: "warn" },
                "4,600 store hubs; 25% less Q3 EBIT than AMZN retail yet valued at $1T",
              ],
            },
            {
              label: "Shopify (SHOP)",
              sublabel: "Pure SaaS/Pay Net",
              badge: "Alt Model",
              tone: "neutral",
              cells: [
                { text: "~$182B", align: "right" },
                { text: "59x–74x", align: "right" },
                { text: "$3.74B (+32%)", align: "right" },
                { text: "OPM 15.2% ($0.57B)", status: "good" },
                "Asset-light merchant OS; proves DTC resilience without breaking Prime",
              ],
            },
            {
              label: "PDD Holdings (PDD)",
              sublabel: "Cross-border Net",
              badge: "Stalling",
              tone: "neutral",
              cells: [
                { text: "~$119B", align: "right" },
                { text: "6.5x–7.0x", align: "right" },
                { text: "~$16.1B (+0.1%)", align: "right" },
                { text: "OPM 28.8% (~$4.6B)", status: "warn" },
                "De minimis repeal pushed Temu into US local warehousing against AMZN robots",
              ],
            },
          ],
          callout: {
            title: "Cross-Border Low-Price Threat Settled: Local Warehousing Hits Amazon's Robot Wall",
            body: "With the US abolishing the $800 de minimis exemption in 2025–2026, Temu had to raise prices and shift to US local warehousing—contributing to PDD's Q3 revenue deceleration to +0.1% YoY. Amazon flanks sub-$20 items via Amazon Haul while locking branded repeat orders inside same-day robotics.",
            tone: "info",
          },
        },
      },
    },

    // 5. Twin-Base Monopoly Architecture (diagram: architecture)
    {
      id: "flywheel",
      released: true,
      layout: "diagram",
      source: "AWS re:Invent 披露、Amazon Robotics 2026 公开数据、Amazon Leo 与 Zoox 商业化进展",
      zh: {
        title: "双底座耦合架构：自研芯片套利 × 百万机器人物理护城河",
        stance: "纯软件大模型抢不走亚马逊的购物入口——因为聊天框没法在四小时内把牙膏和处方药送到你家门口",
        summary:
          "亚马逊在数字世界靠 AWS 与自研芯片收全球 AI 基础设施税，在物理世界靠 100 万+ 机器人把履约速度与单件成本压到极限，把搜索意图和 $800 亿闭环广告牢牢锁在 App 内部，再附赠低轨卫星与无人驾驶两张远期彩票。",
        diagram: {
          mode: "architecture",
          caption: "亚马逊“数字算力底座 + 物理履约底座 + 闭环变现 + 前沿期权”四层垄断飞轮",
          groups: [
            {
              title: "数字底座：AWS 云与自研芯片（S+ 级）",
              subtitle: "ARR $1,840 亿 · RPO $5,780 亿 · 38.65% OPM",
              tone: "core",
              nodes: [
                { title: "Trainium2 / Rainier", badge: "TCO -30~40%", metric: "50 万颗", note: "联合 Anthropic 建成全球最大级非英伟达训练集群，实证前沿模型工程可行性。" },
                { title: "Trainium3 / Trainium4", badge: "破壁兼容", metric: "3nm / NVLink", note: "Trainium3 144GB HBM3e 预售一空；Trainium4 原生支持 NVIDIA NVLink Fusion 混合组网。" },
                { title: "Amazon Bedrock", badge: "中立超市", metric: "多模型编排", note: "同时托管 Claude 5.x、OpenAI、Llama 与自研 Nova，既赚算力钱又收 API 过路费。" },
              ],
            },
            {
              title: "物理底座：Prime + 百万机器人履约（S 级）",
              subtitle: "北美 OPM 跃升至 7.73% · 国际转正至 3.77%",
              tone: "growth",
              nodes: [
                { title: "百万机器人集群", badge: "去人力拐点", metric: "100 万+ 台", note: "300+ 履约中心覆盖 ~75% 订单环节，Sequoia 入库提速 75%，Vulcan 触觉臂攻克易碎抓取。" },
                { title: "Prime 捆绑飞轮", badge: "零边际获客", metric: "次日/当日达", note: "物流年费顺带打包 Video、Music、RxPass 药房，切入流媒体与医疗几乎零获客成本。" },
              ],
            },
            {
              title: "高毛利变现：闭环广告与 Rufus AI",
              subtitle: "单季 $196.37 亿 · 年化 ~$800 亿",
              tone: "capital",
              nodes: [
                { title: "站内搜索 + Prime Video 广告", badge: "利润蓄水池", metric: "估 50–60% OPM", note: "全网最高购买转化意图流量，叠加零增量内容成本的 Prime Video 贴片，直接托举零售利润率。" },
                { title: "Rufus AI 导购闭环", badge: "免疫截流", metric: "App 内转化", note: "总结评论并对比参数，将生成式 AI 购物意图截留在履约最稳的封闭交易闭环内。" },
              ],
            },
            {
              title: "免费看涨期权：太空宽带与无人车（SOTP 记 $0）",
              subtitle: "当期全额费用化，远期千亿级期权",
              tone: "risk",
              nodes: [
                { title: "Amazon Leo 低轨卫星", badge: "百星在轨", metric: "$20 亿 制造基地", note: "原 Kuiper 更名，追加 $20 亿西雅图量产基地瞄准 2028，唯一能制衡 Starlink 的双寡头候补。" },
                { title: "Zoox 原生无人车", badge: "拉斯维加斯收费", metric: "接入 Uber", note: "无方向盘原生双向车型获联邦安全豁免并开启公众付费载客，向旧金山/奥斯汀/迈阿密扩张。" },
              ],
            },
          ],
          relations: [
            { from: "Trainium3/4", to: "AWS 38.7% OPM", label: "绕开英伟达税对冲高折旧", tone: "good" },
            { from: "100 万+ 机器人", to: "北美 OPM 7.73%", label: "打破 150 万员工线性扩张", tone: "good" },
            { from: "Prime + 广告", to: "OCF $1,683 亿", label: "持续造血反哺 AI 算力建厂", tone: "good" },
          ],
          callout: {
            title: "为什么外部 AI 聊天框抢不走亚马逊的生意？",
            body: "就算用户在 ChatGPT 或 Gemini 里花 3 分钟比完扫地机参数，最后点击购买依然会回到履约最快、退货最省心的 Prime 生态——物理仓网+百万机器人构成了纯软件公司无法跨越的真实摩擦力护城河。",
            tone: "tip",
          },
        },
      },
      en: {
        title: "Twin-Base Architecture: Custom Silicon × 1M-Robot Fulfillment",
        stance: "External AI chatbots cannot steal Amazon's checkout—a text box cannot deliver toothpaste and prescriptions in four hours",
        summary:
          "Digitally, AWS and Trainium collect the global AI infrastructure tax; physically, 1M+ warehouse robots crush cost-to-serve and lock shopping intent plus $80B of high-margin ads inside Prime, while throwing in satellite broadband and robotaxis for free.",
        diagram: {
          mode: "architecture",
          caption: "Amazon's Four-Layer Twin-Base Flywheel: Cloud Silicon + Robotics Logistics + Closed-Loop Ads + Free Options",
          groups: [
            {
              title: "Digital Base: AWS & Custom Silicon (S+)",
              subtitle: "$184B ARR · $578B RPO · 38.65% OPM",
              tone: "core",
              nodes: [
                { title: "Trainium2 / Rainier", badge: "30–40% TCO edge", metric: "~500k chips", note: "Built one of the largest non-NVIDIA frontier training clusters with Anthropic (Claude 5.x)." },
                { title: "Trainium3 / Trainium4", badge: "NVLink Fusion", metric: "3nm / 144GB", note: "Trainium3 sold out; Trainium4 natively supports NVIDIA NVLink Fusion for seamless mixed racks." },
                { title: "Amazon Bedrock", badge: "Neutral Hub", metric: "Multi-model", note: "Hosts Claude, OpenAI, Llama & Nova—monetizing both raw compute and enterprise API orchestration." },
              ],
            },
            {
              title: "Physical Base: Prime + 1M+ Robots (S)",
              subtitle: "North America OPM 7.73% · International 3.77%",
              tone: "growth",
              nodes: [
                { title: "1M+ Robotics Fleet", badge: "Labor Decoupling", metric: "~75% orders", note: "300+ fulfillment centers; Sequoia speeds stowing 75%, Vulcan tactile arms pick fragile top/bottom bins." },
                { title: "Prime Bundle Engine", badge: "~0 CAC", metric: "Same-day", note: "Shipping subscription bundles Video, Music & RxPass, letting Amazon enter streaming & pharmacy at near-zero CAC." },
              ],
            },
            {
              title: "High-Margin Monetization: Ads & Rufus AI",
              subtitle: "$19.64B Q3 · ~$80B Run-Rate",
              tone: "capital",
              nodes: [
                { title: "Sponsored + Prime Video Ads", badge: "Profit Pool", metric: "~50–60% OPM", note: "Highest-intent purchase search plus near-zero incremental cost Prime Video slots power retail margin expansion." },
                { title: "Rufus AI Shopping", badge: "Anti-Disintermediation", metric: "Closed Loop", note: "Summarizes reviews and compares specs directly inside Amazon App, trapping generative commerce intent." },
              ],
            },
            {
              title: "Free Call Options: Space & Autonomy ($0 in SOTP)",
              subtitle: "Fully expensed in today's P&L",
              tone: "risk",
              nodes: [
                { title: "Amazon Leo Satellites", badge: "100+ in Orbit", metric: "$2B Factory", note: "Renamed from Kuiper; Seattle manufacturing hub targets 2028 scale as the sole credible Starlink rival." },
                { title: "Zoox Robotaxis", badge: "Paid Rides Live", metric: "Las Vegas", note: "Purpose-built bidirectional vehicle won federal exemption, launched paid public rides, and integrates with Uber." },
              ],
            },
          ],
          relations: [
            { from: "Trainium3/4", to: "AWS 38.7% OPM", label: "Avoids NVIDIA tax to absorb D&A", tone: "good" },
            { from: "1M+ Robots", to: "NA OPM 7.73%", label: "Breaks linear headcount scaling", tone: "good" },
            { from: "Prime + Ads", to: "$168.3B TTM OCF", label: "Self-funds AI infrastructure build", tone: "good" },
          ],
          callout: {
            title: "Why AI Chatbots Won't Disintermediate Amazon",
            body: "Even if shoppers compare specs in ChatGPT or Gemini, fulfillment speed and frictionless returns pull the checkout back to Prime—a physical moat of 1M+ robots and regional hubs that pure software cannot replicate.",
            tone: "tip",
          },
        },
      },
    },

    // 6. Shadow Balance Sheet & Generalized Debt Bridge (bridge)
    {
      id: "anthropic-shadow",
      released: true,
      layout: "bridge",
      source: "Amazon Q3 2026 Form 10-Q Note 4（债务与租赁）、Fair Value 附注及 2026-12 可转债公告",
      zh: {
        title: "财务排雷：广义 $4,658 亿刚性债租 vs. Anthropic 双轨影子账本",
        stance: "表内债、12 月可转债加表内外租约高达 $4,658 亿；但纯金融净债仅 $719 亿，且被 Anthropic 税后净值覆盖 3.2 倍",
        summary:
          "看亚马逊资产负债表必须做两道穿透：负债端不能只看“长期借款”，要把 10-Q Note 4 里藏在表外的 $1,649 亿未起租数据中心租约一并亮底；资产端则必须把进利润表的优先股（$925 亿）和藏在 AOCI 的可转债（$1,462 亿）合并还原真实家底。",
        bridge: {
          caption: "截至 2026 Q3（+12 月新债）纯金融净负债全口径调节桥（单位：亿美元，exact 1,731 + 130 − 1,142 = 719）",
          steps: [
            {
              label: "1. 表内长期有息债务",
              value: 1731,
              kind: "base",
              display: "$1,731 亿",
              note: "账面值 $1,731.3 亿（面值 $1,809 亿），9 个月暴增 +$1,075 亿（多币种债+定贷+担保信贷）。",
            },
            {
              label: "2. 加：12 月新发可转债",
              value: 130,
              kind: "add",
              display: "+$130 亿",
              note: "2030 到期 0.75% 低息可转债（最高 $150 亿），配 $524.96 Capped Call，年省息 $4.5–5.0 亿。",
            },
            {
              label: "3. 减：广义现金及有价证券",
              value: -1142,
              kind: "sub",
              display: "-$1,142 亿",
              note: "现金 $557.8 亿 + 短期有价证券 $584.6 亿 = $1,142.4 亿高流动性现金池。",
            },
            {
              label: "= 纯金融净负债",
              value: 719,
              kind: "total",
              display: "$719 亿",
              note: "四项核对：1,731 + 130 − 1,142 = 719（0.43x TTM OCF），被 Anthropic 税后折价净值 $2,300 亿覆盖 3.2x！",
            },
          ],
        },
        formula: {
          title: "9M 2026 主业去噪净利润 & Anthropic 影子股权折现公式",
          expression: "9M 主业净利 = ($793.89 亿 OP + $36.17 亿 息收 − $38.05 亿 息支) × (1 − 23%) = $609.85 亿 (~$610 亿)",
          variables: [
            { symbol: "$683.6 亿", meaning: "9M 利润表 Other income 非经营项（含 $628.5 亿 Anthropic 优先股浮盈），估值必须 100% 剥离" },
            { symbol: "$1,403 亿", meaning: "藏在资产负债表 AOCI 的 Anthropic 可转债（AFS Debt，账面 $1,462 亿）未实现收益，未进利润表" },
            { symbol: "$2,300 亿", meaning: "IPO 后税前经济价值 ~$3,500 亿 × (1 − 23% 税) × (1 − 15% 流动性/12% 上限/循环折价) = $2,291 亿" },
          ],
          note: "表内租约 $1,148 亿 + Note 4 表外未起租租约 $1,649 亿（近 70% 在 2030 年后到期）使广义债务+租赁承诺达 $4,658 亿，但经营租金已在 EBIT 中扣减，用 EV/EBIT 估值时不可重复扣除。",
        },
        appendix: {
          title: "展开核对：Anthropic 双轨会计错配表 & 广义 $4,658 亿债租清单",
          intro: "清晰区分进入利润表的优先股、藏在 AOCI 的可转债，以及表内外长期租赁承诺：",
          items: [
            { label: "Anthropic 优先股（Class N）", value: "$925 亿（9 月底）", note: "权益工具：+$628.5 亿浮盈直入利润表 Other income；IPO 后约 19 亿股（~14.6% 直接持股）" },
            { label: "Anthropic 可转债（AFS）", value: "$1,462 亿（9 月底）", note: "可供出售债务：+$1,403 亿浮盈藏于 AOCI 未进利润表；潜在可转 ~17 亿股（合计 ~35–36 亿股，受 12% 治理上限约束）" },
            { label: "表内已确认租赁负债", value: "$1,148 亿", note: "经营租约 $1,003 亿 + 融资租约 $145 亿（租金已在各分部营业利润中扣除）" },
            { label: "表外未起租租赁承诺", value: "$1,649 亿", note: "10-Q Note 4 关键表外雷区：近 70%（$1,148 亿）在 2030 年后到期，锁定长期刚性数据中心租金" },
          ],
        },
      },
      en: {
        title: "Forensic Audit: $465.8B Debt & Leases vs. Anthropic Shadow Ledger",
        stance: "On- and off-balance-sheet obligations total $465.8B, yet pure net financial debt is just $71.9B—covered 3.2x by after-tax Anthropic equity",
        summary:
          "Reading Amazon's balance sheet requires two x-rays: on liabilities, Note 4 hides $164.9B of uncommenced data-center leases; on assets, GAAP splits Anthropic between P&L preferred stock ($92.5B) and AOCI convertible notes ($146.2B), hiding the true net-worth cushion.",
        bridge: {
          caption: "Q3 2026 (+Dec Convert) Pure Net Financial Debt Zero-Diff Bridge ($100M scale; exact 1,731 + 130 − 1,142 = 719)",
          steps: [
            {
              label: "1. Long-Term Debt (Carrying)",
              value: 1731,
              kind: "base",
              display: "$173.1B",
              note: "$173.13B carrying ($180.9B face), up +$107.5B in 9 months across multi-currency bonds, term loans & credit lines.",
            },
            {
              label: "2. Add: Dec 0.75% Convert",
              value: 130,
              kind: "add",
              display: "+$13.0B",
              note: "2030 convertible notes (up to $15B) paired with $524.96 Capped Call, saving $450M–$500M cash interest/yr.",
            },
            {
              label: "3. Less: Cash & Marketable Sec.",
              value: -1142,
              kind: "sub",
              display: "-$114.2B",
              note: "$55.78B cash & equivalents + $58.46B marketable securities = $114.24B liquidity pool.",
            },
            {
              label: "= Pure Net Financial Debt",
              value: 719,
              kind: "total",
              display: "$71.9B",
              note: "Exact zero-diff: 1,731 + 130 − 1,142 = 719 (0.43x TTM OCF)—covered 3.2x by ~$230B after-tax Anthropic value.",
            },
          ],
        },
        formula: {
          title: "9M 2026 Core Operating Net Income & Shadow Equity Haircut",
          expression: "9M Core NI = ($79,389M EBIT + $3,617M Int Inc − $3,805M Int Exp) × (1 − 23%) = $60,985M (~$61.0B)",
          variables: [
            { symbol: "$68.36B", meaning: "9M Other income (incl. $62.85B Anthropic preferred revaluation)—100% stripped from operating valuation" },
            { symbol: "$140.3B", meaning: "Unrealized gain on Anthropic AFS convertible notes ($146.2B book) parked inside AOCI, bypassing the P&L" },
            { symbol: "$230B", meaning: "~$350B post-IPO economic value × (1 − 23% tax) × (1 − 15% liquidity/cap/round-trip discount) = $229.1B" },
          ],
          note: "Adding $114.8B on-BS leases and $164.9B off-BS uncommenced leases yields $465.8B total commitments, but operating rent is already expensed inside EBIT—avoid double-penalizing in EV/EBIT multiples.",
        },
        appendix: {
          title: "Schedule: Dual-Track Anthropic Accounting & $465.8B Obligations",
          intro: "Complete separation of P&L preferred stock, AOCI convertibles, and on-/off-balance-sheet leases:",
          items: [
            { label: "Anthropic Preferred (Class N)", value: "$92.5B (Q3 book)", note: "Equity security: +$62.85B gain hit 9M P&L Other income; ~1.9B Class N shares (~14.6% direct) post-IPO" },
            { label: "Anthropic Convertibles (AFS)", value: "$146.2B (Q3 book)", note: "AFS debt: +$140.3B gain sits in AOCI off-P&L; ~1.7B potential shares (~3.5–3.6B total, 12% governance cap)" },
            { label: "On-BS Lease Liabilities", value: "$114.8B", note: "$100.3B operating + $14.5B finance leases (operating lease expense already deducted in segment EBIT)" },
            { label: "Off-BS Uncommenced Leases", value: "$164.9B", note: "10-Q Note 4 watch item: ~70% ($114.8B) matures after 2030, locking long-term data-center rent" },
          ],
        },
      },
    },

    // 7. Governance, Capped Call vs SBC Dilution (compare)
    {
      id: "governance-debt",
      released: true,
      layout: "compare",
      source: "Amazon 2026 DEF 14A 委托书（2026-04-09）、2026-12 可转债公告、Q3 2026 10-Q 股本与现金流明细",
      zh: {
        title: "资本工程 vs. 稀释警报：0.75% 可转债盾牌与 Mag7 最弱回购",
        stance: "治理透明度与可转债金融工程堪称教科书，但零分红 + 零回购 + 年化 $210 亿 SBC 让亚马逊持续处于净稀释",
        summary:
          "就像一位极度节俭、精于低息借钱的实业家，却每年习惯给高管和工程师发 $210 亿新股而不肯回购注销：左侧是 Andy Jassy 一股一权治理与 0.75% Capped Call 的精明套利，右侧则是 Mag7 中最薄弱的股东直接回报纪律。",
        compare: {
          left: {
            name: "精明资本工程与治理优势（做对了什么）",
            lines: [
              "一股一权最优透明度：无双层超级投票权；Bezos 持股 ~8.2%–8.8%（>8.84 亿股）按 10b5-1 平滑减持资助 Blue Origin",
              "CEO 周期高度适配：Andy Jassy 2025 基本年薪仅 $36.5 万（总薪酬 ~$210 万），利益全绑长期 RSU；3 年把北美 OPM 拉至 7.84%",
              "0.75% 2030 可转债套利：12 月发 $130 亿（最高 $150 亿），比同期限直债省息 350–400 个基点（每年省现金利息 $4.5–5.0 亿）",
              "$524.96 Capped Call 防稀释盾：斥资 $13.85 亿买封顶看涨期权，在股价翻倍至 $524.96（市值超 $5.7 万亿）前几乎零股本稀释",
            ],
          },
          right: {
            name: "真实股本稀释警报（最薄弱的短板）",
            lines: [
              "年化 SBC 高达 ~$210 亿：2026 9M 股权激励费用 $154.76 亿（Q3 单季 $54.06 亿，占营收 2.65%），绝对值依然庞大",
              "零分红 + 近乎零回购：2025 9M 与 2026 9M 现金股息与公开回购均为 $0，现金全数留存砸向 AI 算力基建",
              "持续净稀释状态：Q3 加权稀释股本达 109.29 亿股（基础 107.97 亿股），年化总股本持续膨胀约 +1.2%–1.5%",
              "买方估值铁律：严禁剔除 SBC 算“调整后自由现金流”，且 2027E 远期 EPS 必须强制按 110.9 亿稀释股本折算",
            ],
          },
        },
      },
      en: {
        title: "Capital Engineering vs. Dilution: 0.75% Capped Call & Zero Buybacks",
        stance: "One-share-one-vote governance and convertible arbitrage are textbook, yet $0 buybacks against $21B SBC mean steady net dilution",
        summary:
          "Picture a frugal builder who borrows at 0.75% while issuing $21B of new shares to staff every year without buying back a single share: on the left sits elite governance and Capped Call engineering; on the right sits Mag7's weakest direct capital-return discipline.",
        compare: {
          left: {
            name: "Capital Engineering & Governance Edge",
            lines: [
              "One-share-one-vote governance: no super-voting stock; Jeff Bezos (~8.2%–8.8%, >884M shares) sells predictably via 10b5-1 plans for Blue Origin",
              "High CEO cycle fit: Andy Jassy's $365k base salary (~$2.1M total FY25 pay) ties wealth to long-term RSUs; lifted NA OPM to 7.84% in 3 years",
              "0.75% 2030 convertible arbitrage: $13B raised in Dec (up to $15B), saving 350–400 bps vs straight debt ($450M–$500M annual cash interest saved)",
              "$524.96 Capped Call shield: $1.385B overlay lifts effective dilution hurdle +100% above issue price ($5.7T+ cap)—near-zero dilution for years",
            ],
          },
          right: {
            name: "Net Dilution Warning (Weakest in Mag7)",
            lines: [
              "~$21B annualized SBC: 9M 2026 stock-based comp totaled $15.48B ($5.41B in Q3, 2.65% of sales)—a massive ongoing real economic cost",
              "$0 dividends & $0 buybacks: both 9M 2025 and 9M 2026 saw zero dividends and zero open-market buybacks as cash funds AI plants",
              "Persistent share creep: Q3 diluted shares reached 10.929B (vs 10.797B basic), compounding annual share dilution at +1.2%–1.5%",
              "Buy-side rule: never add back SBC to fabricate 'adjusted FCF', and model 2027E EPS strictly on 11.09B diluted shares",
            ],
          },
        },
      },
    },

    // 8. Round-Tripping, Depreciation Cliff & FTC Antitrust (mermaid)
    {
      id: "risks-flow",
      released: true,
      layout: "mermaid",
      source: "Anthropic S-1 及 2026-12-15 解禁日历、FTC v. Amazon（2027-03-29 开庭）、10-Q 折旧变更附注",
      zh: {
        title: "三大风险传导链：循环融资双杀、折旧悬崖与 FTC 庭审",
        stance: "偿债危机几乎不存在（极端寒冬利息覆盖仍 >14x），真正的杀估值雷区在 Anthropic 解禁共振与 2027-03 FTC 庭审",
        summary:
          "如果把 2026–2027 年的亚马逊比作高速行驶的重载列车，刹车失灵的风险不在债务违约，而在三条同步触发的估值压力链：Anthropic 解禁引发的股权+订单双杀、$2,200 亿 CapEx 叠 5 年折旧年限引发的折旧墙，以及 2027 年 3 月 29 日开庭的 FTC 反垄断大审。",
        mermaid: {
          title: "亚马逊三大风险传导与压力测试拓扑（2026.12–2028）",
          caption: "左起三条核心冲击源分别作用于影子股权、AWS 利润率与零售 FBA 绑定机制，最终汇入估值倍数与自由现金流压力",
          code: `flowchart LR
  ANT["<b>Anthropic 解禁</b><br/>12/15 阶梯解禁"] -->|"既当金主又当房东"| DOUBLE["<b>戴维斯双杀</b><br/>股权跌 + RPO 放缓"]
  CAP["<b>$2,200 亿+ CapEx</b><br/>折旧缩至 5 年"] -->|"27-28 D&A $1,150-1,400 亿"| CLIFF["<b>折旧墙压制</b><br/>27E EPS 回落"]
  FTC["<b>FTC 反垄断大审</b><br/>2027-03-29 开庭"] -->|"55% 轻判 / 35% 限绑定"| FBA["<b>Buy Box / FBA</b><br/>零售 OPM -0~120 个基点"]
  DOUBLE --> VAL(["<b>估值回撤 25-35%</b><br/>但利息覆盖 >14x"])
  CLIFF --> VAL
  FBA --> VAL

  class ANT,CAP,FTC risk
  class DOUBLE,CLIFF,FBA capital
  class VAL core`,
          callout: {
            title: "极端 AI 寒冬压测：不会爆雷，但会杀估值 25%–35%",
            body: "即便 2027 年 AWS 增速从 40%+ 腰斩至 20%、OPM 因高折旧跌至 28%，AWS 营业利润仍有 ~$615 亿，叠加零售+广告 ~$450 亿，全集团 EBIT 仍超 $1,065 亿（利息覆盖 >14x），绝无偿债风险——但 FCF 持续为负会让估值被杀至 15x–17x。",
            tone: "warn",
          },
        },
        appendix: {
          title: "展开核对：上游要素/利率/关税敏感性 & FTC 庭审三档情景",
          intro: "逐项量化外部成本要素冲击与 2027 年 3 月 FTC 反垄断判决概率分布：",
          items: [
            { label: "AI 算力/电力成本 +10%", value: "-$45 亿至 -$60 亿税前利", note: "拖累 AWS OPM ~2.5 个百分点；靠 Trainium3/4 + 核电 PPA + 紧缺定价权对冲" },
            { label: "利率上行 +100 个基点", value: "短期 -$5~10 亿 / 滚续 -$18 亿", note: "0.75% 可转债 + 多币种定息发债 + $1,142 亿现金利息收入提供缓冲" },
            { label: "美国全面关税（成本 +15%）", value: "-$30 亿至 -$65 亿税前利", note: "3P 卖家承压为主且按 GMV 抽佣；取消 de minimis 反重创 Temu/Shein" },
            { label: "FTC 轻度情景（55% 概率）", value: "EPS 影响 < -2%", note: "参照 Google 搜索反垄断先例仅施以行为救济，靴子落地反成利好" },
            { label: "FTC 中度 / 极端（35% / 10%）", value: "EPS -6%~-9% / 上诉拉锯", note: "中度限制 FBA-Prime 绑定（OPM -80~120 个基点）；极端结构性分拆将进入 2–4 年上诉" },
          ],
        },
      },
      en: {
        title: "Three Risk Chains: Round-Tripping, Depreciation Cliff & FTC Trial",
        stance: "Solvency is rock-solid (>14x interest coverage even in an AI winter); real drawdown risks sit in Anthropic lockups and the March 2027 FTC trial",
        summary:
          "Think of Amazon in 2026–2027 as a heavy freight train at full speed: the risk isn't bankruptcy, but three synchronized multiple-compression triggers—Anthropic's Dec 15 lockup wave, a $115B–$140B depreciation wall from 5-year server lives, and the March 29, 2027 FTC antitrust trial.",
        mermaid: {
          title: "Amazon's Three Risk Transmission Chains (Dec 2026 – 2028)",
          caption: "Three catalysts—Anthropic lockups, 5-year AI depreciation, and FTC remedies—converge on valuation multiples rather than solvency",
          code: `flowchart LR
  ANT["<b>Anthropic Lockups</b><br/>Dec 15 Tranches"] -->|"Investor + Landlord"| DOUBLE["<b>Double Whammy</b><br/>Stake Drop + RPO Slow"]
  CAP["<b>$220B+ CapEx</b><br/>5-Yr Server Life"] -->|"27-28 D&A $115-140B"| CLIFF["<b>D&A Wall</b><br/>27E EPS Dip"]
  FTC["<b>FTC Trial</b><br/>Mar 29, 2027"] -->|"55% Light / 35% Curb"| FBA["<b>Buy Box / FBA</b><br/>Retail -0~120bps"]
  DOUBLE --> VAL(["<b>25-35% De-Rating</b><br/>Still >14x Int. Cover"])
  CLIFF --> VAL
  FBA --> VAL

  class ANT,CAP,FTC risk
  class DOUBLE,CLIFF,FBA capital
  class VAL core`,
          callout: {
            title: "AI Winter Stress Test: Zero Solvency Threat, 25%–35% Multiple Risk",
            body: "Even if AWS growth halves from 40%+ to 20% and OPM drops to 28% under heavy depreciation, AWS still generates ~$61.5B EBIT plus ~$45B from retail/ads = $106.5B group EBIT (>14x interest coverage). Debt is safe, but negative FCF could compress multiples to 15x–17x.",
            tone: "warn",
          },
        },
        appendix: {
          title: "Quantified Sensitivities: Power/Rates/Tariffs & FTC Trial Probabilities",
          intro: "Static annual pretax impacts and probability-weighted FTC antitrust outcomes:",
          items: [
            { label: "AI Power / Hardware +10%", value: "-$4.5B to -$6.0B EBT", note: "~2.5pct AWS OPM drag; hedged via Trainium3/4, nuclear PPAs, and tight-supply pricing" },
            { label: "Refinancing Rates +100 bps", value: "-$0.5–1.0B ST / -$1.8B LT", note: "Cushioned by 0.75% converts, fixed multi-currency notes, and $114.2B cash yield" },
            { label: "Broad US Tariffs (+15% COGS)", value: "-$3.0B to -$6.5B EBT", note: "3P sellers absorb inventory cost while AMZN takes % GMV; de minimis repeal hurts Temu/Shein" },
            { label: "FTC Light Outcome (55%)", value: "< -2% EPS impact", note: "Google Search precedent: behavioral remedies only, turning trial conclusion into a relief rally" },
            { label: "FTC Mid / Extreme (35% / 10%)", value: "-6%~-9% EPS / Appeals", note: "Mid curbs FBA-Prime tie (-80–120bps retail OPM); structural breakup faces 2–4 yrs of appeals" },
          ],
        },
      },
    },

    // 9. Deduplicated SOTP Valuation, Scenarios & 6 KPIs (scenarios)
    {
      id: "valuation",
      released: true,
      layout: "scenarios",
      source: "Amazon 2027E 去重 SOTP 模型、三情景推演、伟大公司 6 大基因（52/60）与 Kill Switch（110.9 亿股，基准价 $255.26）",
      zh: {
        title: "去重 SOTP 估值、三情景标尺与每季必看 6 大 KPI",
        stance: "剥离利润表浮盈、按 110.9 亿稀释股与 23x/22x EBIT 审慎定价：基准目标价 $312.26（+22.3%），乐观 $383.20，悲观 $205.60",
        summary:
          "彻底抛弃被 Anthropic 扭曲的 2026 GAAP P/E，锚定 2027E 营业利润与 110.9 亿远期稀释股本（已计入 1.5% 年度 SBC 膨胀），给 AWS 23x EBIT、零售+广告 22x EBIT、Anthropic 税后 15% 折价 $2,300 亿并预留 $1,000 亿净金融负债缓冲，得出清晰非对称赔率。",
        formula: {
          title: "2027E 严格去重 SOTP 估值公式（110.9 亿远期稀释股本）",
          expression: "Equity Value = AWS ($970亿 × 23x) + 零售与广告 ($500亿 × 22x) + 隐形股权 ($2,320亿) − 净金融负债 ($1,000亿) = $34,630亿 ($312.26/股)",
          variables: [
            { symbol: "$22,310 亿", meaning: "AWS（2027E 营收 $2,620 亿 +42%、OPM 37.0% 含高折旧、EBIT $970 亿 × 23x，仍低于 MSFT/GCP）" },
            { symbol: "$11,000 亿", meaning: "北美+国际零售与广告（营收 $7,030 亿、OPM 7.1%、EBIT $500 亿 × 22x，远低于沃尔玛 ~28x EBIT）" },
            { symbol: "$2,320 亿", meaning: "隐形资产去重净值：Anthropic 税后+15% 折价 $2,300 亿 + Rivian $20 亿（Leo / Zoox 保守记 $0）" },
            { symbol: "-$1,000 亿", meaning: "2027E 预估纯金融净负债（当前 $719 亿 + 预留 2027 CapEx 债务缓冲）；租金已在 EBIT 中扣减不重复扣" },
          ],
          note: "2027E 常态化 EPS 按 23% 有效税率并扣除 $25–$45 亿净利息费用审慎测算（Base $9.96，略保守于卖方一致预期 $10.67）。",
        },
        scenarios: {
          caption: "12–18 个月目标价区间标尺（锚定 2026-12-07 收盘价 $255.26，110.9 亿稀释股本）",
          cards: [
            {
              tag: "乐观情景 Bull",
              title: "AWS 45%+ 稳居 39% OPM，FTC 轻判 + ANT 稳居 $2 万亿+",
              headline: "$383.20 / 股",
              tone: "bull",
              range: {
                min: 350,
                max: 405,
                scaleMax: 420,
                baseline: 255.26,
                baselineLabel: "现价 $255.26",
                unit: "$",
              },
              metrics: [
                { label: "2027E 合并 EBIT", value: "$1,620 亿" },
                { label: "2027E 常态 EPS", value: "$11.07" },
                { label: "SOTP 目标市值", value: "$4.25 万亿" },
                { label: "股价上行空间", value: "+50.1%" },
              ],
              premise: "Trainium3/4 放量消化折旧，零售+广告 OPM 升至 7.8%，FTC 仅行为救济落地，ANT 稳住 $2 万亿+。",
              verdict: "盈利与估值双击，迈向 5–8 年 $6 万亿–$8 万亿 市值俱乐部。",
            },
            {
              tag: "基准情景 Base",
              title: "AWS 42% 消化折旧，去重 SOTP 稳健修复",
              headline: "$312.26 / 股",
              tone: "base",
              range: {
                min: 286,
                max: 338,
                scaleMax: 420,
                baseline: 255.26,
                baselineLabel: "现价 $255.26",
                unit: "$",
              },
              metrics: [
                { label: "2027E 合并 EBIT", value: "$1,470 亿" },
                { label: "2027E 常态 EPS", value: "$9.96" },
                { label: "SOTP 目标市值", value: "$3.46 万亿" },
                { label: "股价上行空间", value: "+22.3%" },
              ],
              premise: "AWS 增速 ~42%（OPM 37%），零售+广告 OPM 7.1%，FTC 仅行为约束，ANT 折价计 $2,300 亿。",
              verdict: "B+ 类高确定性复利核心：5–8 年有望实现 2.5x–3.5x（年化 15%–18%）。",
            },
            {
              tag: "悲观情景 Bear",
              title: "AI 算力降速至 25% + ANT 腰斩双杀 + FTC 重罚",
              headline: "$205.60 / 股",
              tone: "bear",
              range: {
                min: 185,
                max: 230,
                scaleMax: 420,
                baseline: 255.26,
                baselineLabel: "现价 $255.26",
                unit: "$",
              },
              metrics: [
                { label: "2027E 合并 EBIT", value: "$1,180 亿" },
                { label: "2027E 常态 EPS", value: "$7.88" },
                { label: "SOTP 目标市值", value: "$2.28 万亿" },
                { label: "潜在回撤空间", value: "-19.5%" },
              ],
              premise: "企业 AI ROI 放缓压低 AWS 增速至 25% / OPM 至 30%，ANT 解禁暴跌 50%，FTC 限制 FBA 绑定。",
              verdict: "短期回撤约 20%，但零售+$800 亿广告现金流与 $1,000 亿+ 经营底盘封死下行深渊。",
            },
          ],
          gauges: {
            title: "买方每季必看 6 项核心 KPI 跟踪仪表盘",
            items: [
              { index: "01", label: "AWS 增速 & 营业利润率", signal: "26Q3 +39.3% / 38.65%；绿灯门槛 ≥35% 增速且 OPM ≥35%" },
              { index: "02", label: "AWS 未履约合同（RPO）", signal: "26Q3 $5,780 亿；要求环比持续正增长，校验 $2,200 亿 CapEx 需求" },
              { index: "03", label: "北美零售 OPM", signal: "26Q3 7.73%；要求守住 ≥7.0%，验证百万机器人结构红利" },
              { index: "04", label: "数字广告增速与体量", signal: "26Q3 $196.4 亿（+11%–12%）；剔除 Prime Day 扰动要求 ≥+15%" },
              { index: "05", label: "CapEx 节奏 & 净金融负债", signal: "9M Gross $1,757 亿 / 净债 $719 亿；紧盯 CapEx/OCF 拐点向下" },
              { index: "06", label: "稀释股本增速 & SBC 比", signal: "109.29 亿股 / 2.65%；要求年股本膨胀 ≤1.5% 且 SBC ≤2.8%" },
            ],
          },
        },
        appendix: {
          title: "展开核对：伟大公司 6 大基因（52/60）、五大止损红线、催化剂与 10x 雷达",
          intro: "B+ 类复利压舱石完整体检、无条件证伪红线与上下游 10x 候选线索：",
          items: [
            { label: "伟大公司 6 大基因", value: "52 / 60（极高优）", note: "成本悬崖 8.5｜软硬生态锁死 9.5｜多幕 S 曲线 9.5｜极客执行力 8.5｜经营杠杆 8.5｜5–10 年赔率 7.5（受 $2.79 万亿 体量约束）" },
            { label: "止损红线 1：AWS 失速", value: "增速连 2 季 <25%", note: "或 AWS 营业利润率跌破 30.0%，说明 $2,200 亿重资产折旧开始反噬利润" },
            { label: "止损红线 2：Anthropic 双杀", value: "ANT <$6,000 亿 且 RPO 负增", note: "股权资产大幅缩水叠加云订单积压环比转负，循环融资逻辑证伪" },
            { label: "止损红线 3：稀释失控", value: "TTM FCF <-$800 亿 + 裸增发", note: "或无 Capped Call 保护直接增发普通股、年度稀释股本增速突破 2.5%" },
            { label: "止损红线 4 & 5：FTC & 广告", value: "北美 OPM <5% / 广告 <8%", note: "法院禁用核心 FBA-Prime 联动致北美 OPM 连 2 季 <5%，或广告增速 <8% 且 3P 转负" },
            { label: "未来 12 个月催化剂日历", value: "2026.12 – 2027 Q3", note: "12/15 ANT 解禁承压测试 → 2027-02 Q4 财报与 2027 CapEx 指引 → 2027-03-29 FTC 开庭 → Q2–Q3 Trainium4/Leo/Zoox 放量" },
            { label: "产业链 10x 候选雷达", value: "MRVL/ALAB · SYM · RKLB", note: "① Marvell/Astera Labs（Trainium ASIC 与高速互连）；② Symbotic（倒逼非亚马逊零售商采购仓储机器人）；③ Rocket Lab（太空宽带发射运力瓶颈）" },
          ],
        },
      
        deepDives: [
          {
            "tag": "去重估值",
            "prompt": "剔除 Anthropic 浮盈水分后，亚马逊基准目标价 $312.26 是怎么算的？",
            "summary": "核心结论：抛弃失真的 2026 年账面市盈率，按 2027 年营业利润拆开给 AWS 23 倍、零售广告 22 倍，加上打折后的隐形股权并预留 $1,000 亿净债，算出基准价 $312.26（+22.3%）。",
            "points": [
              {
                "label": "AWS 引擎：扛住高折旧仍值 $2.23 万亿",
                "value": "2027E 营业利润 $970 亿 × 23 倍",
                "text": "即便把 2027 年高折旧全算进去（营业利润率保守压到 37.0%），AWS 营收冲到 $2,620 亿（+42%），给 23 倍仍低于微软云和谷歌云。"
              },
              {
                "label": "零售 + 广告引擎：比沃尔玛便宜一大截的 $1.10 万亿",
                "value": "2027E 营业利润 $500 亿 × 22 倍",
                "text": "零售加高毛利站内广告营收破 $7,030 亿、营业利润率 7.1%，按 22 倍估值远低于沃尔玛约 28 倍营业利润的估值水平。"
              },
              {
                "label": "不玩虚的：加隐形股权、预留扩产新债、用远期稀释股本",
                "value": "悲观 $205.60 · 基准 $312.26 · 乐观 $383.20",
                "text": "直接按 110.9 亿远期稀释股本（含每年 1.5% 股票奖金稀释）并预留 $1,000 亿净负债缓冲，把低轨卫星和自动驾驶白送记 $0，向上赔率依然超过 22%。"
              }
            ],
            "more": {
              "buttonLabel": "继续深挖：去重分部估值与三档情景",
              "title": "亚马逊 2027 年去重 SOTP 估值账本",
              "intro": "锚定收盘价 $255.26，所有数字均按 110.9 亿远期稀释股本折算：",
              "items": [
                {
                  "label": "AWS 云业务",
                  "value": "$22,310 亿",
                  "note": "2027E 营收 $2,620 亿 × 37% 营业利润率 = $970 亿 × 23 倍"
                },
                {
                  "label": "北美+国际零售与广告",
                  "value": "$11,000 亿",
                  "note": "2027E 营收 $7,030 亿 × 7.1% 营业利润率 = $500 亿 × 22 倍"
                },
                {
                  "label": "隐形股权 − 预留净金融负债",
                  "value": "+$1,320 亿",
                  "note": "Anthropic $2,300 亿 + Rivian $20 亿 − 预留净负债 $1,000 亿（Leo/Zoox 记 $0）"
                },
                {
                  "label": "= 基准目标价（12–18 个月）",
                  "value": "$312.26 / 股（+22.3%）",
                  "note": "乐观 $383.20（+50.1%）/ 悲观 $205.60（-19.5%），赔率向上倾斜"
                }
              ]
            }
          }
        ],
      },
      en: {
        title: "Deduplicated SOTP, Scenario Ruler & 6 Quarterly KPIs",
        stance: "Stripping P&L equity noise on 11.09B diluted shares: Base $312.26 (+22.3%), Bull $383.20 (+50.1%), Bear $205.60 (-19.5%)",
        summary:
          "Discard Anthropic-distorted 2026 GAAP P/E and anchor on 2027E operating income across 11.09B forward diluted shares (baking in 1.5% SBC dilution): 23x EBIT for AWS, 22x EBIT for Retail+Ads, $230B after-tax Anthropic equity, less a $100B net-debt buffer.",
        formula: {
          title: "2027E Strict Deduplicated SOTP Formula (11.09B Diluted Shares)",
          expression: "Equity Value = AWS ($97B × 23x) + Retail & Ads ($50B × 22x) + Hidden Equity ($232B) − Net Debt ($100B) = $3,463B ($312.26/sh)",
          variables: [
            { symbol: "$2,231B", meaning: "AWS (2027E rev $262B +42%, 37.0% OPM incl. D&A, $97B EBIT × 23x—still a discount to MSFT/GCP)" },
            { symbol: "$1,100B", meaning: "NA + Intl Retail & Ads ($703B rev, 7.1% OPM, $50B EBIT × 22x—well below Walmart's ~28x EBIT)" },
            { symbol: "$232B", meaning: "Deduplicated hidden assets: $230B after-tax/15%-haircut Anthropic + $2B Rivian ($0 for Leo & Zoox)" },
            { symbol: "-$100B", meaning: "2027E pure net financial debt ($71.9B current + CapEx buffer); operating rent is already inside EBIT" },
          ],
          note: "2027E normalized EPS applies 23% tax plus -$2.5B to -$4.5B net interest (Base $9.96, more conservative than $10.67 consensus).",
        },
        scenarios: {
          caption: "12–18 Month Target Price Ruler (anchored to Dec 7, 2026 close $255.26 on 11.09B diluted shares)",
          cards: [
            {
              tag: "Bull Case",
              title: "AWS 45%+ at 39% OPM, light FTC ruling & ANT >$2T",
              headline: "$383.20 / sh",
              tone: "bull",
              range: {
                min: 350,
                max: 405,
                scaleMax: 420,
                baseline: 255.26,
                baselineLabel: "Spot $255.26",
                unit: "$",
              },
              metrics: [
                { label: "2027E Group EBIT", value: "$162.0B" },
                { label: "2027E Norm. EPS", value: "$11.07" },
                { label: "SOTP Target Cap", value: "$4.25T" },
                { label: "Price Upside", value: "+50.1%" },
              ],
              premise: "Trainium3/4 absorbs D&A, retail+ads OPM reaches 7.8%, FTC ends with behavioral tweaks, ANT holds $2.0T+.",
              verdict: "Earnings and multiple expansion toward a $6T–$8T 5–8 year club.",
            },
            {
              tag: "Base Case",
              title: "AWS ~42% digests D&A; deduplicated SOTP re-rates",
              headline: "$312.26 / sh",
              tone: "base",
              range: {
                min: 286,
                max: 338,
                scaleMax: 420,
                baseline: 255.26,
                baselineLabel: "Spot $255.26",
                unit: "$",
              },
              metrics: [
                { label: "2027E Group EBIT", value: "$147.0B" },
                { label: "2027E Norm. EPS", value: "$9.96" },
                { label: "SOTP Target Cap", value: "$3.46T" },
                { label: "Price Upside", value: "+22.3%" },
              ],
              premise: "AWS ~42% growth (37% OPM), retail+ads 7.1% OPM, behavioral FTC outcome, Anthropic valued at $230B net.",
              verdict: "High-conviction Class-B+ compounder targeting 2.5x–3.5x over 5–8 years (15%–18% IRR).",
            },
            {
              tag: "Bear Case",
              title: "AWS slows to 25% + ANT halves + tough FTC ruling",
              headline: "$205.60 / sh",
              tone: "bear",
              range: {
                min: 185,
                max: 230,
                scaleMax: 420,
                baseline: 255.26,
                baselineLabel: "Spot $255.26",
                unit: "$",
              },
              metrics: [
                { label: "2027E Group EBIT", value: "$118.0B" },
                { label: "2027E Norm. EPS", value: "$7.88" },
                { label: "SOTP Target Cap", value: "$2.28T" },
                { label: "Downside Risk", value: "-19.5%" },
              ],
              premise: "Enterprise AI digestion slows AWS to 25% / 30% OPM, ANT lockup drops stock 50%, FTC restricts FBA-Prime tie.",
              verdict: "~20% pullback bounded by $80B ads and resilient retail cash generation.",
            },
          ],
          gauges: {
            title: "6 Mandatory Quarterly KPI Gauges",
            items: [
              { index: "01", label: "AWS Growth & OPM", signal: "Q3 +39.3% / 38.65%; green threshold ≥35% YoY and ≥35% OPM" },
              { index: "02", label: "AWS Backlog (RPO)", signal: "Q3 $578B; require sequential expansion to validate $220B CapEx" },
              { index: "03", label: "North America OPM", signal: "Q3 7.73%; hold ≥7.0% to prove robotics structural leverage" },
              { index: "04", label: "Advertising Growth", signal: "Q3 $19.64B (+11%–12%); require ≥+15% ex-Prime Day timing" },
              { index: "05", label: "CapEx / OCF & Net Debt", signal: "9M Gross $175.7B / Net Debt $71.9B; track CapEx/OCF inflection" },
              { index: "06", label: "Share Creep & SBC %", signal: "10.929B shares / 2.65%; cap dilution ≤1.5%/yr and SBC ≤2.8%" },
            ],
          },
        },
        appendix: {
          title: "6-Gene Scorecard (52/60), 5 Hard Kill Switches, Catalysts & 10x Radar",
          intro: "Class-B+ compounder audit, non-negotiable exit triggers, and supply-chain 10x leads:",
          items: [
            { label: "Great Company 6 Genes", value: "52 / 60 (Elite)", note: "Cost Cliff 8.5 | Ecosystem Lock-In 9.5 | Multi-Act TAM 9.5 | Execution 8.5 | Op Leverage 8.5 | 5–10Y Payoff 7.5 ($2.79T base)" },
            { label: "Kill Switch 1: AWS Stall", value: "<25% YoY for 2Q", note: "Or AWS OPM falls below 30.0%, proving $220B+ depreciation is eating profits" },
            { label: "Kill Switch 2: ANT Double-Hit", value: "ANT <$600B & RPO QoQ <0", note: "Simultaneous equity collapse and shrinking cloud backlog breaks round-trip safety" },
            { label: "Kill Switch 3: Dilution Break", value: "TTM FCF <-$80B + Equity", note: "Uncapped straight equity issuance or annual diluted share growth >2.5%" },
            { label: "Kill Switch 4 & 5: FTC & Ads", value: "NA OPM <5% / Ads <8%", note: "Court breaks FBA-Prime tie pushing NA OPM <5% for 2Q, or Ads <8% with negative 3P" },
            { label: "Next 12M Catalysts", value: "Dec 2026 – Q3 2027", note: "Dec 15 ANT lockup → Feb Q4 earnings & 2027 CapEx guide → Mar 29 FTC trial → Q2–Q3 Trainium4/Leo/Zoox ramps" },
            { label: "Adjacent 10x Radar", value: "MRVL/ALAB · SYM · RKLB", note: "1) Marvell/Astera Labs (Trainium ASIC & interconnects); 2) Symbotic (non-AMZN warehouse robotics); 3) Rocket Lab (Leo launch bottleneck)" },
          ],
        },
      },
    },
  ],
};
