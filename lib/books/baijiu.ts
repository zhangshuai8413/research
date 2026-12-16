import type { Book } from "../types";

export const baijiuBook: Book = {
  id: "baijiu",
  shelf: "industry",
  updated: "2026-12-08",
  frame: {
    zh: {
      title: "读 A 股白酒严选与山西汾酒（600809.SH）先抓这三问",
      points: [
        "10 年期国债跌至 1.55%–1.60%、科技股高位剧烈回撤，A 股白酒是 4%–7% 的红利压舱石，还是缩量时代的价值陷阱？",
        "洋河 Q3 单季亏 ¥7.71 亿、五粮液追溯调减营收 ¥303 亿、老窖单季 -57%——残酷 K 型出清下，为什么只有茅台、山西汾酒与今世缘配做底仓？",
        "现价 ~¥143（13–14x PE）、承诺 ≥65% 分红且 Q3 山西大本营逆势 +14.44%，山西汾酒抵御“消费税后移”灰犀牛的安全边际有多厚？",
      ],
    },
    en: {
      title: "Read A-Share Baijiu & Shanxi Fenjiu (600809.SH) through three questions",
      points: [
        "With 10Y CGB yields down to 1.55%–1.60% after a sharp tech drawdown, is A-share baijiu a 4%–7% dividend ballast or a shrinking value trap?",
        "In a brutal K-shaped shakeout (Yanghe Q3 loss ¥771M, Wuliangye ¥30.3B restatement, Laojiao Q3 −57%), why do only Moutai, Shanxi Fenjiu, and King’s Luck pass the screen?",
        "At ~¥143 (13–14x P/E) with a ≥65% payout floor and Q3 Shanxi home-base +14.44% growth, how thick is Shanxi Fenjiu’s margin of safety against an excise-tax retail shift?",
      ],
    },
  },
  zh: {
    title: "A 股白酒严选与山西汾酒：红利压舱石指南",
    stance: "1.55% 国债利率下的杠铃防御端：避开后视镜高息陷阱，严选茅台、汾酒与今世缘",
    blurb:
      "基于 2025 年报、2026 三季报与 12 月上旬快照：横评 7 大白酒龙头、用散点象限撕开洋河亏损与五粮液 ¥303 亿重述假象，深度解剖山西汾酒全价格带护城河、¥283.82 亿合并对齐利润桥、消费税后移压测与三情景估值标尺。",
  },
  en: {
    title: "A-Share Baijiu & Shanxi Fenjiu: The Dividend Ballast",
    stance: "Barbell defense in a 1.55% bond-yield world: dodge rearview yield traps and own Moutai, Fenjiu, and King’s Luck",
    blurb:
      "Built on FY2025 & 9M 2026 filings (early-Dec 2026 snapshot): 7-leader stress-test sheet, dividend-vs-Q3 quadrant scatter, Shanxi Fenjiu light-aroma moat, zero-diff ¥28.38B P&L bridge, excise-tax audit, barbell playbook, and Bull/Base/Bear rulers.",
  },
  chapters: [
    {
      id: "barbell",
      released: true,
      layout: "thesis",
      source: "2026 年 12 月上旬中国 10 年期国债收益率、A 股 7 大白酒龙头 2026 三季报与分红承诺公告",
      zh: {
        title: "杠铃防御论：科技股剧烈回撤后的红利压舱石",
        stance: "白酒已从高成长消费股切换为 13x–19x PE、3.6%–7.3% 股息率的红利价值资产，但 K 型出清下仅三类标的配做压舱石",
        summary:
          "截至 2026 年 12 月上旬，中国 10 年期国债收益率跌至 1.55%–1.60%，AI/硬科技高位剧烈回调触发年末机构高低切换。配置优质白酒不是放弃进攻，而是在组合中建起 B 类现金流防弹衣——赚取 4%–6%+ 现金股息与温和估值修复，并用分红为科技股暴跌提供逆向补仓子弹。",
        points: [
          {
            judge: "极低利率下的确定性利差套利：股息率高出国债 +200 至 +550 个基点",
            contrast: {
              left: "1.55%–1.60%",
              leftLabel: "2026 年 12 月中国 10Y 国债收益率",
              right: "3.6%–7.3%",
              rightLabel: "A 股 7 大白酒龙头预估股息率",
            },
            anchor:
              "绝大多数 A 股科技股几乎不分红，风偏退潮时回撤动辄 40%–60%；而真实 FCF 支撑的白酒龙头每跌 10% 股息率自动抬升约 0.5 个百分点，跌至 5%–6% 附近即吸引险资与社保兜底。",
            so: "将 30%–40% 权益仓位配置为红利压舱石（其中约一半给优质白酒），既平抑净值回撤，又守住不割肉在底部的心理防线。",
          },
          {
            judge: "行业正处第 3 阶段“报表出清期”，盲买高股息极易踩雷",
            contrast: {
              left: "+3.78% / +31.59%",
              leftLabel: "茅台 / 今世缘 2026Q3 净利同比",
              right: "-48% ~ 亏 ¥7.71 亿",
              rightLabel: "五粮液 / 老窖 / 古井 / 洋河 Q3 表现",
            },
            anchor:
              "白酒总产量已较 2016 年峰值（1,358 万千升）跌去逾七成，叠加去酒桌化与主动去库，2026Q3 报表集中出清：洋河单季亏 ¥7.71 亿，五粮液前期追溯调减 9M25 营收 ¥303 亿。",
            so: "彻底告别“闭眼买都赚钱”的普涨 β，只买零短债、现金流充沛、品牌势能未损的头部寡头，严防“后视镜高息陷阱”。",
          },
          {
            judge: "严选定调：只有三类核心标的配进“黄金压舱池”",
            contrast: {
              left: "65%–75%+",
              leftLabel: "龙头锁定的 2024–2027 分红率下限",
              right: "13x–19x",
              rightLabel: "近十年 10%–20% 极低估值分位",
            },
            anchor:
              "在 13x–15x 估值底叠加地方国资高分红诉求下，只有三类模型具备穿越周期能力：① 绝对定海神针（贵州茅台，中期派息 ¥320 亿）；② 攻守兼备清香全国化寡头（山西汾酒，≥65% 分红）；③ 逆势双增苏酒 α 黑马（今世缘）。",
            so: "估值底已探明、业绩底在 2026Q3–2027Q1 确认；无地产大放水，须立足“高股息护城河 + 分批左侧布局 + 温和修复”。",
          },
        ],
        appendix: {
          title: "展开核对：2026 年底白酒 4 阶段周期坐标与日韩欧美终局镜鉴",
          intro:
            "后地产时代白酒不再看商品房销售面积，核心切换为 M1/CPI、新商务宴请、无风险利率利差与缩量集中 α，全球烈酒演进指向“顶层奢侈品 + 大众日韩化”双轨终局：",
          items: [
            {
              label: "当前周期坐标：阶段 3（报表出清）",
              value: "2025H2–2026 底",
              note: "阶段 1（21–23 估值杀 50x→25x）→ 阶段 2（24–25 批价倒挂）→ 阶段 3（26Q3 报表暴雷、13x–16x 磨底）→ 阶段 4（预计 27H2 补库修复）",
            },
            {
              label: "商业模式两本账",
              value: "毛利 74%–91% / R&D <0.5%",
              note: "无技术代差归零风险，但须盯防销售费用率（茅台 3%–4%、汾酒 ~10%–13%）及区分“厂内升值基酒”与“渠道压货成品酒”",
            },
            {
              label: "韩国 & 日本镜鉴",
              value: "真露降度至 16° / 三得利 Highball",
              note: "去权力酒桌 + 老龄化压缩 500–800 元纯面子酒，利好顶层礼赠（茅台）与低度/纯净可调饮的清香大众底座（玻汾/汾酒）",
            },
            {
              label: "欧美烟草剧本映射（70%–80% 可复制）",
              value: "12x–15x 低估复投甜区",
              note: "茅台 + 汾酒对标菲莫国际（高息 + 结构增量），五粮液 + 老窖对标奥驰亚；唯一铁律是低位买入并坚持股息再投资",
            },
          ],
        },
        footnotes: [
          { id: "1", text: "宏观利率参考 2026 年 12 月上旬中国 10 年期国债收益率（1.55%–1.60% 区间）。" },
          { id: "2", text: "贵州茅台 2026 年中期派发现金红利每股 25.6 元（含税），合计约 320 亿元，并执行 2024–2026 年 ≥75% 分红规划。" },
        ],
        deepDives: [
          {
            "tag": "哑铃策略逻辑",
            "prompt": "白酒行业还在周期底部磨底，为什么现在反而是配置高股息白酒当“压舱石”的好窗口？",
            "summary": "核心结论：2026 年 12 月十年期国债收益率已降到 1.55%–1.60%，而七大白酒龙头股息率高达 3.6%–7.3%（超额利差 +200 至 +550 个基点）、市盈率仅 13–19 倍，跌得越深股息垫越厚。",
            "points": [
              {
                "label": "天然安全垫：股价每跌 10%，股息率自动抬升约 0.5 个百分点",
                "value": "超额利差 +200–550 个基点",
                "text": "与几乎不分红的成长股不同，真金白银靠自由现金流分红的白酒龙头一旦跌到 5%–6% 股息率区间，就会自然吸引险资和社保资金进场托底。"
              },
              {
                "label": "仓位定位：占权益组合 30%–40% 的稳健底仓",
                "value": "高股息底仓中约一半配优质白酒",
                "text": "哑铃一端拿高弹性科技成长，另一端拿高股息白酒收息并等待 2027 年周期反转，进可吃估值修复、退可拿 4%–5% 现金分红。"
              }
            ]
          }
        ],
      },
      en: {
        title: "Barbell Defense: Dividend Ballast After the Tech Drawdown",
        stance: "Baijiu has shifted from high-growth consumer to a 13x–19x P/E, 3.6%–7.3% yield value asset—yet only three archetypes deserve ballast capital",
        summary:
          "With China’s 10Y government bond yield sliding to 1.55%–1.60% in early Dec 2026 and crowded tech/AI names correcting sharply, allocating to elite baijiu is not giving up offense—it builds a Class-B cash-flow shield earning 4%–6%+ cash yields plus modest re-rating while funding contrarian tech buys.",
        points: [
          {
            judge: "Deterministic yield spread in a 1.55% bond world: +200bp to +550bp over CGBs",
            contrast: {
              left: "1.55%–1.60%",
              leftLabel: "Dec 2026 China 10Y CGB yield",
              right: "3.6%–7.3%",
              rightLabel: "Est. dividend yield of 7 baijiu leaders",
            },
            anchor:
              "Most A-share tech stocks pay negligible dividends and suffer 40%–60% drawdowns when risk appetite fades. Every 10% drop in FCF-backed baijiu lifts dividend yield by ~0.5pct, drawing insurers and pension funds near 5%–6%.",
            so: "Parking 30%–40% of equities in high-dividend ballast (roughly half in elite baijiu) dampens volatility and prevents panic selling at market troughs.",
          },
          {
            judge: "Stage-3 earnings washout: buying backward-looking yield blindly is a minefield",
            contrast: {
              left: "+3.78% / +31.59%",
              leftLabel: "Moutai / King’s Luck Q3 profit YoY",
              right: "−48% to −¥771M",
              rightLabel: "Wuliangye / Laojiao / Gujing / Yanghe Q3",
            },
            anchor:
              "National baijiu output is down >70% from its 2016 peak (13.58M kL). In Q3 2026, active destocking triggered a K-shaped washout: Yanghe lost ¥771M in a single quarter and Wuliangye restated 9M25 revenue down by ¥30.3B.",
            so: "The rising-tide beta era is over. Restrict ballast capital to zero-short-debt franchises with intact brand velocity and dodge rearview yield traps.",
          },
          {
            judge: "The Buy-Side Filter: only three archetypes qualify for the ballast core",
            contrast: {
              left: "65%–75%+",
              leftLabel: "Locked 2024–2027 payout floors",
              right: "13x–19x",
              rightLabel: "10th–20th percentile 10Y P/E trough",
            },
            anchor:
              "Local SOE fiscal needs align tightly with shareholder dividends. Only three profiles pass: (1) absolute anchor Kweichow Moutai (¥32.0B interim dividend); (2) nationwide light-aroma leader Shanxi Fenjiu (≥65% payout floor); and (3) counter-cyclical Jiangsu alpha King’s Luck.",
            so: "The valuation trough is in while earnings bottom across 2026Q3–2027Q1; without a property stimulus boom, scale in tranches for yield + steady repair.",
          },
        ],
        appendix: {
          title: "Cycle Coordinates & Global Spirits Endgame (Korea, Japan, US Tobacco)",
          intro:
            "Post-property baijiu is driven by M1/CPI, new-economy corporate dining, CGB yield spreads, and shrinking-pool consolidation—converging on a barbell endgame:",
          items: [
            {
              label: "Cycle Position: Stage 3 (Earnings Washout)",
              value: "2025H2–Late 2026",
              note: "Stage 1 (21–23 P/E compression 50x→25x) → Stage 2 (24–25 price inversion) → Stage 3 (26Q3 report washout at 13x–16x) → Stage 4 (est. 27H2 restocking)",
            },
            {
              label: "Unit Economics Two Ledgers",
              value: "74%–91% GM / <0.5% R&D",
              note: "Zero tech-obsolescence risk, but watch SG&A ratio (Moutai 3%–4%, Fenjiu ~10%–13%) and separate appreciating plant base liquor from clogged dealer stock",
            },
            {
              label: "Korea & Japan Playbook",
              value: "Soju → 16° / Suntory Highball",
              note: "Declining forced-drinking banquets squeeze ¥500–800 prestige-banquet tiers, favoring ultra-luxury gifting (Moutai) and mixable light-aroma daily bases (Bofen/Fenjiu)",
            },
            {
              label: "Western Tobacco Parallel (70%–80% fit)",
              value: "12x–15x Reinvestment Zone",
              note: "Moutai + Fenjiu mirror Philip Morris (yield + structural share gains); Wuliangye + Laojiao mirror Altria—valid only when bought at 12x–15x with dividend reinvestment",
            },
          ],
        },
        footnotes: [
          { id: "1", text: "China 10Y CGB yield stood in the 1.55%–1.60% range in early December 2026." },
          { id: "2", text: "Kweichow Moutai declared a 2026 interim cash dividend of ¥25.6/share (~¥32.0B total) under its ≥75% 2024–2026 payout commitment." },
        ],
      },
    },
    {
      id: "landscape",
      released: true,
      layout: "sheet",
      source: "A 股 7 大白酒公司 2026 三季报（截至 2026-09-30）、2026-12 上旬行情快照及分红回报公告",
      zh: {
        title: "7 大白酒龙头全景对标与 2026Q3 压力测试表",
        stance: "表观股息率最高的不等于最安全：茅台、汾酒、今世缘居首选梯队，洋河单季转亏成典型排雷样本",
        summary:
          "将 2026 年 12 月上旬股价市值、9M2026 业绩、Q3 单季增速与分红承诺并排摊开：只有贵州茅台（Q3 +3.78%）与今世缘（Q3 +31.59%）逆势正增；五粮液与老窖凭保底分红承诺呈现出 ~7% 表观高息，但 Q3 利润近乎腰斩；洋河 Q3 单季亏损 ¥7.71 亿直接击穿高息叙事。",
        sheet: {
          caption: "A 股 7 大白酒龙头财务韧性、估值股息与分红覆盖全维度排雷表（2026 年 12 月上旬）",
          kpis: [
            { label: "10Y 国债收益率", value: "1.55%–1.60%", note: "龙头股息利差 +200–550 个基点", tone: "good" },
            { label: "茅台 2026 中期派息", value: "¥320 亿", note: "每股 ¥25.6 · Q3 净利 +3.78%", tone: "good" },
            { label: "山西汾酒估值 / 承诺", value: "13–14x PE", note: "25–27 年 ≥65% 分红 · 省内 +14.4%", tone: "good" },
            { label: "高息排雷警示", value: "洋河亏 ¥7.71 亿", note: "五粮液重述 9M25 营收 -¥303 亿", tone: "bad" },
          ],
          headers: ["市值 / 股价", "9M26 营收（同比）", "9M26 净利（同比）", "Q3 单季净利", "PE / 预估股息", "分红承诺与评级"],
          rows: [
            {
              label: "贵州茅台",
              sublabel: "600519.SH",
              badge: "首选压舱石",
              tone: "good",
              cells: [
                { text: "~¥18,913 亿", delta: "~¥1,495", deltaTone: "neutral", align: "right" },
                { text: "¥1,332.84 亿", delta: "+1.82%", deltaTone: "good", status: "good", align: "right" },
                { text: "¥644.67 亿", delta: "−0.25%", deltaTone: "neutral", status: "good", align: "right" },
                { text: "+3.78%", tone: "good", status: "good", align: "right" },
                { text: "15–19x", delta: "3.6%–4.2%", deltaTone: "good", align: "right" },
                "24–26 年 ≥75%（中期 ¥320 亿）· 极高安全度",
              ],
            },
            {
              label: "山西汾酒",
              sublabel: "600809.SH",
              badge: "性价比首选",
              tone: "good",
              cells: [
                { text: "~¥1,750 亿", delta: "~¥143", deltaTone: "neutral", align: "right" },
                { text: "¥283.82 亿", delta: "−13.80%", deltaTone: "bad", status: "warn", align: "right" },
                { text: "¥83.38 亿", delta: "−26.89%", deltaTone: "bad", status: "warn", align: "right" },
                { text: "−34.52%", delta: "省内 +14.4%", deltaTone: "good", tone: "highlight", align: "right" },
                { text: "13–14x", delta: "4.5%–5.6%", deltaTone: "good", tone: "good", align: "right" },
                "25–27 年 ≥65% · 净现比 95.2% 高安全度",
              ],
            },
            {
              label: "今世缘",
              sublabel: "603369.SH",
              badge: "逆势 α 黑马",
              tone: "good",
              cells: [
                { text: "~¥425 亿", delta: "~¥34.5", deltaTone: "neutral", align: "right" },
                { text: "¥86.66 亿", delta: "−2.42%", deltaTone: "neutral", status: "good", align: "right" },
                { text: "¥25.03 亿", delta: "−1.80%", deltaTone: "neutral", status: "good", align: "right" },
                { text: "+31.59%", delta: "OCF +134%", deltaTone: "good", tone: "good", status: "good", align: "right" },
                { text: "~13x", delta: "3.6%–3.8%", deltaTone: "good", align: "right" },
                "常态 40%–50% · 逆势收割江苏份额",
              ],
            },
            {
              label: "五粮液",
              sublabel: "000858.SZ",
              badge: "博弈修复",
              tone: "warn",
              cells: [
                { text: "~¥2,850 亿", delta: "~¥74.2", deltaTone: "neutral", align: "right" },
                { text: "¥328.58 亿", delta: "+7.25%*", deltaTone: "neutral", status: "warn", align: "right" },
                { text: "¥97.11 亿", delta: "+49.98%*", deltaTone: "neutral", status: "warn", align: "right" },
                { text: "−48.25%", tone: "warn", status: "bad", align: "right" },
                { text: "14–16x", delta: "6.8%–7.0%*", deltaTone: "neutral", tone: "warn", align: "right" },
                "≥70% 且 ≥¥200 亿 · 重述低基数，盯覆盖压力",
              ],
            },
            {
              label: "泸州老窖",
              sublabel: "000568.SZ",
              badge: "深度左侧",
              tone: "warn",
              cells: [
                { text: "~¥1,200 亿", delta: "~¥84.8", deltaTone: "neutral", align: "right" },
                { text: "¥146.68 亿", delta: "−36.58%", deltaTone: "bad", status: "bad", align: "right" },
                { text: "¥56.71 亿", delta: "−47.31%", deltaTone: "bad", status: "bad", align: "right" },
                { text: "−57.03%", tone: "bad", status: "bad", align: "right" },
                { text: "13–14x", delta: "6.8%–7.3%*", deltaTone: "neutral", tone: "warn", align: "right" },
                "26 年 ≥75% 且 ≥¥85 亿 · 盯盈利覆盖保底额",
              ],
            },
            {
              label: "古井贡酒",
              sublabel: "000596.SZ",
              badge: "观望跟踪",
              tone: "neutral",
              cells: [
                { text: "~¥530 亿", delta: "~¥112.4", deltaTone: "neutral", align: "right" },
                { text: "¥127.70 亿", delta: "−22.25%", deltaTone: "bad", status: "warn", align: "right" },
                { text: "¥22.60 亿", delta: "−42.94%", deltaTone: "bad", status: "bad", align: "right" },
                { text: "−68.04%", tone: "bad", status: "bad", align: "right" },
                { text: "~15x", delta: "~4.1%", deltaTone: "neutral", align: "right" },
                "常态稳健 · 省内稳固但出清较深，先观望",
              ],
            },
            {
              label: "洋河股份",
              sublabel: "002304.SZ",
              badge: "坚决回避",
              tone: "bad",
              cells: [
                { text: "~¥530 亿", delta: "~¥35.4", deltaTone: "neutral", align: "right" },
                { text: "¥118.22 亿", delta: "−34.65%", deltaTone: "bad", status: "bad", align: "right" },
                { text: "¥18.31 亿", delta: "−53.94%", deltaTone: "bad", status: "bad", align: "right" },
                { text: "亏损 ¥7.71 亿", delta: "营收 −61.1%", deltaTone: "bad", tone: "bad", status: "bad", align: "right" },
                { text: "~20x+", delta: "4.1%*(存疑)", deltaTone: "bad", tone: "bad", align: "right" },
                "盈利骤降 · 典型后视镜高股息价值陷阱",
              ],
            },
          ],
          callout: {
            title: "排雷必读：五粮液“高增”假象与 ~7% 高息覆盖警报",
            body: "五粮液 9M2026 营收 +7.25%、净利 +49.98% 纯属 2026 年 4 月底会计差错追溯更正（将 9M25 营收由 ¥609.45 亿调减 ¥303 亿至 ¥306.38 亿）制造的低基数假象，其 Q3 净利实降 −48.25%。五粮液（≥¥200 亿）与老窖（≥¥85 亿）的 ~7% 高息须紧盯 2026 全年利润能否足额覆盖。",
            tone: "warn",
          },
        },
        footnotes: [
          { id: "1", text: "五粮液 2026 年 4 月底披露前期会计差错更正，将 2025 前三季度营收由 609.45 亿元追溯调减至 306.38 亿元（调减约 303 亿元）。" },
          { id: "2", text: "各家 9M2026 与 Q3 单季财务数据均取自截至 2026 年 9 月 30 日的三季度报告及经营公告。" },
        ],
      },
      en: {
        title: "7-Leader Baijiu Dividend & Q3 2026 Stress-Test Sheet",
        stance: "Highest headline yield does not equal safest: Moutai, Fenjiu, and King’s Luck lead the screen while Yanghe’s Q3 loss exposes yield traps",
        summary:
          "Line up early-Dec 2026 valuations, 9M26 results, Q3 profit inflection, and payout floors across China’s 7 flagship distillers: only Moutai (Q3 +3.78%) and King’s Luck (+31.59%) grew profit; Wuliangye and Laojiao show ~7% headline yields yet saw Q3 profit halve; Yanghe swung to a ¥771M Q3 loss.",
        sheet: {
          caption: "A-Share 7-Leader Baijiu Earnings Resilience, Valuation & Dividend Safety Matrix (Early Dec 2026)",
          kpis: [
            { label: "China 10Y CGB Yield", value: "1.55%–1.60%", note: "Baijiu spread +200–550bp", tone: "good" },
            { label: "Moutai Interim Div.", value: "¥32.0B", note: "¥25.6/sh · Q3 NP +3.78%", tone: "good" },
            { label: "Fenjiu P/E & Floor", value: "13–14x P/E", note: "≥65% payout · Shanxi +14.4%", tone: "good" },
            { label: "Yield-Trap Alert", value: "Yanghe −¥771M", note: "Wuliangye −¥30.3B restatement", tone: "bad" },
          ],
          headers: ["Mkt Cap / Price", "9M26 Rev (YoY)", "9M26 NP (YoY)", "Q3 Net Profit", "P/E / Est. Yield", "Payout Floor & Verdict"],
          rows: [
            {
              label: "Kweichow Moutai",
              sublabel: "600519.SH",
              badge: "Core Anchor",
              tone: "good",
              cells: [
                { text: "~¥1.89T", delta: "~¥1,495", deltaTone: "neutral", align: "right" },
                { text: "¥133.28B", delta: "+1.82%", deltaTone: "good", status: "good", align: "right" },
                { text: "¥64.47B", delta: "−0.25%", deltaTone: "neutral", status: "good", align: "right" },
                { text: "+3.78%", tone: "good", status: "good", align: "right" },
                { text: "15–19x", delta: "3.6%–4.2%", deltaTone: "good", align: "right" },
                "24–26 ≥75% (¥32.0B interim) · Highest safety",
              ],
            },
            {
              label: "Shanxi Fenjiu",
              sublabel: "600809.SH",
              badge: "Top Value Pick",
              tone: "good",
              cells: [
                { text: "~¥175.0B", delta: "~¥143", deltaTone: "neutral", align: "right" },
                { text: "¥28.38B", delta: "−13.80%", deltaTone: "bad", status: "warn", align: "right" },
                { text: "¥8.34B", delta: "−26.89%", deltaTone: "bad", status: "warn", align: "right" },
                { text: "−34.52%", delta: "Shanxi +14.4%", deltaTone: "good", tone: "highlight", align: "right" },
                { text: "13–14x", delta: "4.5%–5.6%", deltaTone: "good", tone: "good", align: "right" },
                "25–27 ≥65% · 95.2% OCF/NP · High safety",
              ],
            },
            {
              label: "King’s Luck",
              sublabel: "603369.SH",
              badge: "Alpha Winner",
              tone: "good",
              cells: [
                { text: "~¥42.5B", delta: "~¥34.5", deltaTone: "neutral", align: "right" },
                { text: "¥8.67B", delta: "−2.42%", deltaTone: "neutral", status: "good", align: "right" },
                { text: "¥2.50B", delta: "−1.80%", deltaTone: "neutral", status: "good", align: "right" },
                { text: "+31.59%", delta: "OCF +134%", deltaTone: "good", tone: "good", status: "good", align: "right" },
                { text: "~13x", delta: "3.6%–3.8%", deltaTone: "good", align: "right" },
                "40%–50% regular · Taking Jiangsu share",
              ],
            },
            {
              label: "Wuliangye",
              sublabel: "000858.SZ",
              badge: "Tactical Gamble",
              tone: "warn",
              cells: [
                { text: "~¥285.0B", delta: "~¥74.2", deltaTone: "neutral", align: "right" },
                { text: "¥32.86B", delta: "+7.25%*", deltaTone: "neutral", status: "warn", align: "right" },
                { text: "¥9.71B", delta: "+49.98%*", deltaTone: "neutral", status: "warn", align: "right" },
                { text: "−48.25%", tone: "warn", status: "bad", align: "right" },
                { text: "14–16x", delta: "6.8%–7.0%*", deltaTone: "neutral", tone: "warn", align: "right" },
                "≥70% & ≥¥20.0B floor · Restated base, watch cover",
              ],
            },
            {
              label: "Luzhou Laojiao",
              sublabel: "000568.SZ",
              badge: "Deep Left-Side",
              tone: "warn",
              cells: [
                { text: "~¥120.0B", delta: "~¥84.8", deltaTone: "neutral", align: "right" },
                { text: "¥14.67B", delta: "−36.58%", deltaTone: "bad", status: "bad", align: "right" },
                { text: "¥5.67B", delta: "−47.31%", deltaTone: "bad", status: "bad", align: "right" },
                { text: "−57.03%", tone: "bad", status: "bad", align: "right" },
                { text: "13–14x", delta: "6.8%–7.3%*", deltaTone: "neutral", tone: "warn", align: "right" },
                "FY26 ≥75% & ≥¥8.5B floor · Watch profit cover",
              ],
            },
            {
              label: "Gujing Distillery",
              sublabel: "000596.SZ",
              badge: "Wait & Watch",
              tone: "neutral",
              cells: [
                { text: "~¥53.0B", delta: "~¥112.4", deltaTone: "neutral", align: "right" },
                { text: "¥12.77B", delta: "−22.25%", deltaTone: "bad", status: "warn", align: "right" },
                { text: "¥2.26B", delta: "−42.94%", deltaTone: "bad", status: "bad", align: "right" },
                { text: "−68.04%", tone: "bad", status: "bad", align: "right" },
                { text: "~15x", delta: "~4.1%", deltaTone: "neutral", align: "right" },
                "Steady payout · Deep Q3 washout, stay sidelined",
              ],
            },
            {
              label: "Yanghe Brewery",
              sublabel: "002304.SZ",
              badge: "Strict Avoid",
              tone: "bad",
              cells: [
                { text: "~¥53.0B", delta: "~¥35.4", deltaTone: "neutral", align: "right" },
                { text: "¥11.82B", delta: "−34.65%", deltaTone: "bad", status: "bad", align: "right" },
                { text: "¥1.83B", delta: "−53.94%", deltaTone: "bad", status: "bad", align: "right" },
                { text: "Loss ¥771M", delta: "Rev −61.1%", deltaTone: "bad", tone: "bad", status: "bad", align: "right" },
                { text: "~20x+", delta: "4.1%*(At Risk)", deltaTone: "bad", tone: "bad", align: "right" },
                "Profit collapse · Classic rearview yield trap",
              ],
            },
          ],
          callout: {
            title: "Red-Flag Note: Wuliangye’s Base Illusion & ~7% Floor-Payout Risk",
            body: "Wuliangye’s headline 9M26 growth (+7.25% rev, +49.98% NP) reflects its Apr 2026 restatement cutting 9M25 revenue by ¥30.3B (¥60.95B → ¥30.64B); Q3 profit actually fell −48.25%. Both Wuliangye (≥¥20.0B) and Laojiao (≥¥8.5B) face payout-coverage scrutiny if FY26 earnings undershoot floors.",
            tone: "warn",
          },
        },
        footnotes: [
          { id: "1", text: "Per Wuliangye’s late-April 2026 accounting error correction filing, 9M25 revenue was restated down by ~¥30.3B from ¥60.95B to ¥30.64B." },
          { id: "2", text: "All 9M26 and Q3 2026 financial metrics are sourced from company Q3 2026 reports ended September 30, 2026." },
        ],
      },
    },
    {
      id: "yield-scatter",
      released: true,
      layout: "chart",
      chart: "scatter",
      source: "A 股 7 大白酒龙头 2026 三季报 Q3 单季净利增速、动态 PE 与预估股息率（2026 年 12 月上旬）",
      zh: {
        title: "四象限验真：Q3 盈利韧性 vs 股息率（剥离高息陷阱）",
        stance: "横轴看 Q3 真实盈利韧性，纵轴看股息安全垫：汾酒独占攻守甜区，茅台与今世缘立稳右侧，洋河与古井落入左下排雷区",
        summary:
          "单看 PE（大多挤在 13x–16x）根本分不清真复利与价值陷阱；将 Q3 单季净利同比与预估股息率交叉映射后，7 家龙头瞬间分化为四个截然不同的配置象限（气泡大小对应总市值）。",
        scatterChart: {
          caption: "A 股 7 大白酒龙头：2026Q3 净利同比（%）vs 预估股息率（%），气泡按总市值缩放",
          xLabel: "2026Q3 单季净利同比",
          xSuffix: "%",
          yLabel: "预估股息率",
          ySuffix: "%",
          xMid: -40,
          yMid: 4.4,
          quadrants: [
            "核心攻守优选区",
            "高息左侧博弈区（盯覆盖）",
            "价值陷阱 / 排雷区",
            "逆势正增 / 压舱稳健区",
          ],
          points: [
            {
              label: "山西汾酒",
              x: -34.5,
              y: 5.1,
              size: 1750,
              highlight: true,
              note: "13–14x PE · 4.5%–5.6% 股息 · 省内 Q3 +14.4%",
            },
            {
              label: "贵州茅台",
              x: 3.8,
              y: 3.9,
              size: 18913,
              note: "15–19x PE · 3.6%–4.2% 股息 · 中期派息 ¥320 亿",
            },
            {
              label: "今世缘",
              x: 31.6,
              y: 3.7,
              size: 425,
              note: "~13x PE · Q3 营收 +15.5% · OCF +134%",
            },
            {
              label: "五粮液",
              x: -48.3,
              y: 6.8,
              size: 2850,
              note: "14–16x PE · 6.8%–7.0%* 股息 · 盯 ¥200 亿保底",
            },
            {
              label: "泸州老窖",
              x: -57.0,
              y: 7.3,
              size: 1200,
              note: "13–14x PE · 6.8%–7.3%* 股息 · 盯 ¥85 亿保底",
            },
            {
              label: "古井贡酒",
              x: -68.0,
              y: 4.1,
              size: 530,
              note: "~15x PE · 9M 净利 −42.9% · 观望跟踪",
            },
            {
              label: "洋河股份",
              x: -100.0,
              y: 4.1,
              size: 530,
              note: "~20x+ PE · Q3 单季亏 ¥7.71 亿（转亏记 −100%）· 回避",
            },
          ],
        },
        appendix: {
          title: "展开核对：2026E 动态 PE vs 股息率 vs 10Y 国债利差对照",
          intro: "以中国 10 年期国债收益率中枢 1.58%（1.55%–1.60%）为无风险锚，拆解 7 家龙头的估值与利差成色：",
          items: [
            { label: "山西汾酒（600809）", value: "13–14x PE / 4.5%–5.6%", note: "超额利差 +292 至 +402 个基点；兼具 65% 分红承诺与 2027 周期反转弹性" },
            { label: "贵州茅台（600519）", value: "15–19x PE / 3.6%–4.2%", note: "超额利差 +202 至 +262 个基点；全行业唯一 9M 营收正增 + Q3 净利正增的定海神针" },
            { label: "今世缘（603369）", value: "~13x PE / 3.6%–3.8%", note: "估值最低且 Q3 净利逆势 +31.59%，属典型低估值 α 成长" },
            { label: "五粮液 / 泸州老窖", value: "13–16x PE / 6.8%–7.3%*", note: "名义利差超 +520 个基点，但建立在保底分红额假设上，须核验 2026 年报真实利润覆盖度" },
            { label: "洋河股份（002304）", value: "~20x+ PE / 4.1%*(存疑)", note: "Q3 由盈转亏（−¥7.71 亿），估值被动抬升、股息率沦为后视镜幻觉" },
          ],
        },
      },
      en: {
        title: "Quadrant Reality Check: Q3 Profit Resilience vs Dividend Yield",
        stance: "P/E multiples cluster tightly at 13x–16x—plotting Q3 profit YoY against dividend yield cleanly separates compounders from rearview yield traps",
        summary:
          "Looking at headline P/E alone cannot tell a durable cash cow from a deteriorating franchise. Mapping Q3 2026 net profit YoY against estimated dividend yield (bubble size = market cap) splits the 7 leaders into four distinct action quadrants.",
        scatterChart: {
          caption: "7 A-Share Baijiu Leaders: Q3 2026 Net Profit YoY (%) vs Est. Dividend Yield (%), sized by market cap",
          xLabel: "2026Q3 Net Profit YoY",
          xSuffix: "%",
          yLabel: "Est. Dividend Yield",
          ySuffix: "%",
          xMid: -40,
          yMid: 4.4,
          quadrants: [
            "Core Offense-Defense Sweet Spot",
            "Deep-Left High-Yield Gamble",
            "Value Trap / Red-Flag Zone",
            "Resilient Anchor / Alpha Zone",
          ],
          points: [
            {
              label: "Shanxi Fenjiu",
              x: -34.5,
              y: 5.1,
              size: 1750,
              highlight: true,
              note: "13–14x P/E · 4.5%–5.6% yield · Shanxi Q3 +14.4%",
            },
            {
              label: "Kweichow Moutai",
              x: 3.8,
              y: 3.9,
              size: 18913,
              note: "15–19x P/E · 3.6%–4.2% yield · ¥32.0B interim div.",
            },
            {
              label: "King’s Luck",
              x: 31.6,
              y: 3.7,
              size: 425,
              note: "~13x P/E · Q3 rev +15.5% · 9M OCF +134%",
            },
            {
              label: "Wuliangye",
              x: -48.3,
              y: 6.8,
              size: 2850,
              note: "14–16x P/E · 6.8%–7.0%* yield · Watch ¥20B floor",
            },
            {
              label: "Luzhou Laojiao",
              x: -57.0,
              y: 7.3,
              size: 1200,
              note: "13–14x P/E · 6.8%–7.3%* yield · Watch ¥8.5B floor",
            },
            {
              label: "Gujing Distillery",
              x: -68.0,
              y: 4.1,
              size: 530,
              note: "~15x P/E · 9M NP −42.9% · Stay sidelined",
            },
            {
              label: "Yanghe Brewery",
              x: -100.0,
              y: 4.1,
              size: 530,
              note: "~20x+ P/E · Q3 loss ¥771M (capped at −100%) · Avoid",
            },
          ],
        },
        appendix: {
          title: "Valuation Breakdown: P/E vs Dividend Yield vs 10Y CGB Spread",
          intro: "Benchmarked against the 1.58% midpoint of China’s 10Y CGB yield (1.55%–1.60%):",
          items: [
            { label: "Shanxi Fenjiu (600809)", value: "13–14x P/E / 4.5%–5.6%", note: "+292bp to +402bp spread; combines ≥65% payout floor with top 2027 recovery torque" },
            { label: "Kweichow Moutai (600519)", value: "15–19x P/E / 3.6%–4.2%", note: "+202bp to +262bp spread; sole peer posting both positive 9M revenue and Q3 profit" },
            { label: "King’s Luck (603369)", value: "~13x P/E / 3.6%–3.8%", note: "Cheapest P/E alongside +31.59% Q3 profit surge—pure regional alpha" },
            { label: "Wuliangye / Laojiao", value: "13–16x P/E / 6.8%–7.3%*", note: ">+520bp headline spread relies on absolute payout floors; verify FY26 earnings coverage" },
            { label: "Yanghe Brewery (002304)", value: "~20x+ P/E / 4.1%*(At Risk)", note: "Swung to a ¥771M Q3 loss; P/E inflated as earnings collapsed—rearview yield mirage" },
          ],
        },
      },
    },
    {
      id: "fenjiu-moat",
      released: true,
      layout: "diagram",
      source: "山西汾酒（600809.SH）2025 年报、2026 三季报、2025–2027 现金分红规划公告",
      zh: {
        title: "山西汾酒深度架构：清香全国化寡头与零短债护城河",
        stance: "独占清香型超 70% 高端心智，用“玻汾底座 + 青花双翼 + 山西大本营 + 零短债”跑赢次高端寒冬",
        summary:
          "为什么次高端里偏偏山西汾酒最抗打？浓香红海内卷、酱香受茅台压制，唯有汾酒独享清香型全国化寡头红利，既靠 50 元玻汾承接大众自饮与年轻化调饮，又凭华润混改、零短债与 ≥65% 分红承诺构筑极强防御力。",
        diagram: {
          mode: "architecture",
          caption: "山西汾酒（600809.SH）“品类极核 → 全价格带金字塔 → 区域与治理 → 零短债分红闭环”架构",
          groups: [
            {
              title: "品类独占极核（不可替代）",
              subtitle: "清香唯一全国化寡头 · 顺应低度化",
              tone: "core",
              nodes: [
                {
                  title: "清香型绝对霸主",
                  badge: "心智 >70%",
                  metric: "零同香型强敌",
                  note: "避开浓香五强内卷与酱香茅台压制，独享三大香型之一清香全国化红利",
                },
                {
                  title: "天然适配年轻化与调饮",
                  badge: "日韩化顺风",
                  metric: "酒体纯净 / 低醉",
                  note: "最易降度与 DIY 调饮（桂花汾酒、冰红茶+玻汾），90/00 后切入阻力最低",
                },
              ],
            },
            {
              title: "全价格带抗周期金字塔",
              subtitle: "玻汾托底 + 青花拉升毛利",
              tone: "growth",
              nodes: [
                {
                  title: "青花 20 / 青花 30 复兴版",
                  badge: "400–1,000 元",
                  metric: "毛利率 75%+",
                  note: "青花 20 终端价稳守 370–400 元，依托“汾享礼遇”数字化返利避免价格倒挂踩踏",
                },
                {
                  title: "玻汾 + 老白汾 / 巴拿马",
                  badge: "40–300 元",
                  metric: "百亿级光瓶底座",
                  note: "弱周期反而放量承接消费降级，牢牢锁死全国数百万烟酒店货架与高频开瓶现金流",
                },
              ],
            },
            {
              title: "大本营验证 & 华润混改治理",
              subtitle: "终端需求无恙 · 战略定力领先",
              tone: "capital",
              nodes: [
                {
                  title: "山西大本营逆势验证",
                  badge: "Q3 +14.44%",
                  metric: "单季 ¥26.01 亿",
                  note: "9M 省内 ¥105.39 亿（占 37.13%）；省外主动控量去库（Q3 −29.7%）非品牌老化",
                },
                {
                  title: "华润混改 + 袁清茂稳舵",
                  badge: "华创鑫睿 9.17%",
                  metric: "第二大股东稳定",
                  note: "导入雪花终端掌控力与数字化费用核销，推进“汾酒复兴纲领”第二阶段不折腾",
                },
              ],
            },
            {
              title: "极致资产负债表与股东回报",
              subtitle: "零短债 · 零稀释 · ≥65% 分红",
              tone: "risk",
              nodes: [
                {
                  title: "零短债 + 厚实基酒家底",
                  badge: "短债 ¥0.00",
                  metric: "现金 ¥68.68 亿",
                  note: "Q3 末基酒存货 ¥143.62 亿，总股本锁死 12.20 亿股，零增发与可转债摊薄",
                },
                {
                  title: "白纸黑字高分红契约",
                  badge: "25–27 年 ≥65%",
                  metric: "FY25 派 ¥80.03 亿",
                  note: "2025 每股派 ¥6.56（分红率 65.35%），9M26 净现比高达 95.2% 保障派息兑现",
                },
              ],
            },
          ],
          relations: [
            { from: "玻汾百亿底座", to: "老白汾 & 青花双翼", label: "培育清香口感，向上输送客群", tone: "good" },
            { from: "青花 75%+ 高毛利", to: "零短债高 FCF", label: "9M 净现比 95.2% 真金造血", tone: "good" },
            { from: "华润混改 + 数字化渠道", to: "长江以南全国化 + ≥65% 分红", label: "主动去库保价盘，兑现股东回报", tone: "good" },
          ],
          callout: {
            title: "买方逆向分歧",
            body: "市场把 Q3 省外 −29.67% 误读为“全国化触顶”，却忽视了 Q3 山西大本营逆势 +14.44% 与 9M 净现比 95.2%。省外大降是管理层主动挤泡沫的“休克疗法”，2027 春节去库见底后，汾酒将是次高端里最先走出反转弹性的龙头。",
            tone: "tip",
          },
        },
        mermaid: {
          title: "山西汾酒全价格带商业飞轮",
          caption: "从 50 元玻汾大众高频入口向上拉升至青花高毛利矩阵，沉淀零短债现金流并反哺 ≥65% 高分红与全国化陈列",
          code: `flowchart LR
  A["玻汾百亿底座"] --> B["老白汾腰部"]
  B --> C["青花高毛利"]
  C --> D["零短债FCF"]
  D --> E["65%高分红"]
  E --> A`,
        },
      },
      en: {
        title: "Shanxi Fenjiu Architecture: Light-Aroma Moat & Zero-Debt Core",
        stance: "Controlling >70% high-end light-aroma mindshare with a Bofen-to-Qinghua ladder, +14.44% Q3 Shanxi base, and zero short-term debt",
        summary:
          "While strong-aroma leaders battle in a crowded red ocean and sauce-aroma sits under Moutai’s shadow, Shanxi Fenjiu enjoys an uncontested nationwide light-aroma monopoly—pairing a ¥50 Bofen mass base with Qinghua margins, CR mixed-ownership discipline, and a ≥65% payout commitment.",
        diagram: {
          mode: "architecture",
          caption: "Shanxi Fenjiu (600809.SH) Architecture: Category Monopoly → Price Pyramid → Governance → Cash Return Loop",
          groups: [
            {
              title: "Uncontested Category Monopoly",
              subtitle: "Sole national light-aroma oligopoly",
              tone: "core",
              nodes: [
                {
                  title: "Light-Aroma Hegemony",
                  badge: ">70% Mindshare",
                  metric: "Zero Peer Overlap",
                  note: "Avoids 5-way strong-aroma wars and Moutai’s sauce-aroma shadow, owning light aroma nationwide",
                },
                {
                  title: "Youth & Mixology Tailwind",
                  badge: "Low-ABV Fit",
                  metric: "Clean Finish",
                  note: "Purest profile for lower-proof formats and DIY cocktails (e.g., Bofen + iced tea), lowest friction for Gen-Z",
                },
              ],
            },
            {
              title: "Counter-Cyclical Price Pyramid",
              subtitle: "Bofen floor + Qinghua margin engine",
              tone: "growth",
              nodes: [
                {
                  title: "Qinghua 20 & Qinghua 30",
                  badge: "¥400–1,000",
                  metric: "75%+ Gross Margin",
                  note: "Qinghua 20 street price holds ¥370–400; 'Fenxiang Liyu' digital scan rebates prevent channel price collapse",
                },
                {
                  title: "Bofen + Laobaifen / Panama",
                  badge: "¥40–300",
                  metric: "¥10B+ Mass Base",
                  note: "Captures down-trading in weak cycles, locking shelf space across millions of liquor shops nationwide",
                },
              ],
            },
            {
              title: "Home-Base Proof & CR Governance",
              subtitle: "Intact end-demand · Disciplined strategy",
              tone: "capital",
              nodes: [
                {
                  title: "Shanxi Base Defies Downturn",
                  badge: "Q3 +14.44%",
                  metric: "Q3 ¥2.60B",
                  note: "9M Shanxi rev ¥10.54B (37.13% mix); Q3 outside-Shanxi −29.7% reflects deliberate destocking, not brand decay",
                },
                {
                  title: "China Resources Mixed-Ownership",
                  badge: "CR 9.17% Stake",
                  metric: "Stable #2 Holder",
                  note: "CR Beer’s retail execution and digital expense tracking anchor Chairman Yuan Qingmao’s Revival Phase II",
                },
              ],
            },
            {
              title: "Fortress Balance Sheet & Payouts",
              subtitle: "Zero short debt · Zero dilution · ≥65% floor",
              tone: "risk",
              nodes: [
                {
                  title: "Zero Debt + Base-Liquor Vault",
                  badge: "ST Debt ¥0",
                  metric: "Cash ¥6.87B",
                  note: "¥14.36B base-liquor inventory at Q3; share count locked at 1.220B with zero equity or CB dilution",
                },
                {
                  title: "Contractual Dividend Floor",
                  badge: "25–27 ≥65%",
                  metric: "FY25 Div ¥8.00B",
                  note: "Paid ¥6.56/sh in FY25 (65.35% payout); 95.2% 9M26 OCF/NP conversion backs cash payouts",
                },
              ],
            },
          ],
          relations: [
            { from: "¥10B+ Bofen Base", to: "Laobaifen & Qinghua Wings", label: "Educates palate & upgrades consumers", tone: "good" },
            { from: "75%+ Qinghua Margin", to: "Zero-Debt FCF", label: "95.2% 9M cash conversion", tone: "good" },
            { from: "CR Channel Discipline", to: "South-China Expansion + ≥65% Div", label: "Protects pricing & funds returns", tone: "good" },
          ],
          callout: {
            title: "Buy-Side Variant Perception",
            body: "Consensus misreads Q3 outside-Shanxi −29.67% as national saturation, overlooking Q3 Shanxi home-base +14.44% and 95.2% OCF/NP conversion. Proactive channel purging positions Fenjiu to rebound first in sub-premium once 2027 Spring Festival inventory clears.",
            tone: "tip",
          },
        },
        mermaid: {
          title: "Shanxi Fenjiu Full-Ladder Flywheel",
          caption: "High-frequency ¥50 Bofen recruits drinkers up the ladder into high-margin Qinghua, generating zero-debt FCF for ≥65% payouts and nationwide shelf strength",
          code: `flowchart LR
  A["Bofen Base"] --> B["Mid-Tier"]
  B --> C["Qinghua"]
  C --> D["Zero Debt"]
  D --> E["65% Payout"]
  E --> A`,
        },
      },
    },
    {
      id: "fenjiu-bridge",
      released: true,
      layout: "bridge",
      source: "山西汾酒（600809.SH）2026 年三季报合并利润表、分部拆解与现金流量表（严格零差额勾稽）",
      zh: {
        title: "完整财务拆解：山西汾酒 9M2026 ¥283.82 亿利润传导桥",
        stance: "综合毛利率稳守 74.01%，税金及附加（17.27%）是最大刚性成本，逆势加码销售费用致净利降幅大于营收，但净现比高达 95.2%",
        summary:
          "按 2026 前三季度合并利润表逐项对齐合并口径：营收 ¥283.82 亿扣除营业成本 ¥73.75 亿、税金及附加 ¥49.02 亿、销售费用 ¥36.20 亿、管理费用 ¥9.60 亿与研发财务净额 ¥1.05 亿，加上其他/投资净收益 ¥1.00 亿，精确落地利润总额 ¥115.20 亿（差额 0.00）。",
        bridge: {
          caption: "山西汾酒 9M2026 营业总收入 → 利润总额盈利拆解瀑布桥（单位：人民币亿元，内部按百万元口径对齐）",
          steps: [
            {
              label: "营业总收入",
              value: 28382,
              kind: "base",
              display: "¥283.82 亿",
              note: "同比 −13.80%，主动控量降速换取渠道健康；产品与区域双口径完全对齐。",
            },
            {
              label: "营业成本",
              value: -7375,
              kind: "sub",
              display: "−¥73.75 亿",
              note: "占营收 25.99%，综合毛利率仍高达 74.01%（仅微降 1.0 个百分点）。",
            },
            {
              label: "税金及附加",
              value: -4902,
              kind: "sub",
              display: "−¥49.02 亿",
              note: "占营收 17.27%（核心为消费税），远超粮食包材的单一最大刚性支出。",
            },
            {
              label: "销售费用",
              value: -3620,
              kind: "sub",
              display: "−¥36.20 亿",
              note: "占营收 12.75%，同比 +9.93%，行业寒冬期逆势补贴终端扫码动销。",
            },
            {
              label: "管理费用",
              value: -960,
              kind: "sub",
              display: "−¥9.60 亿",
              note: "占营收 3.38%，费用管控极佳，同比基本持平。",
            },
            {
              label: "研发与财务净额",
              value: -105,
              kind: "sub",
              display: "−¥1.05 亿",
              note: "占营收 0.37%，其中财务费用为负（零短债实现利息净收入）。",
            },
            {
              label: "其他及投资净收益",
              value: 100,
              kind: "add",
              display: "+¥1.00 亿",
              note: "占营收 0.35%，无大额炒股浮盈或一次性非经常噪音。",
            },
            {
              label: "利润总额",
              value: 11520,
              kind: "total",
              display: "¥115.20 亿",
              note: "283.82 − 169.62 + 1.00 = 115.20 亿（差额 0.00）；税后归母净利 ¥83.38 亿（−26.89%）。",
            },
          ],
        },
        appendix: {
          title: "展开核对：产品/区域双口径营收合并明细表与 95.2% 现金流质量",
          intro: "9M2026 营业总收入 ¥283.82 亿按产品与区域两个维度均实现 合并口径完全对齐，且经营现金流显著跑赢利润表：",
          items: [
            {
              label: "产品口径勾稽（9M26 / FY25）",
              value: "¥283.82 亿 / ¥387.18 亿",
              note: "9M26：汾酒系列 278.17（98.01%，−13.54%）+ 其他酒类 4.10（−36.63%）+ 其他业务 1.55 = 283.82 亿（FY25：374.41 + 11.51 + 1.26 = 387.18 亿）",
            },
            {
              label: "区域口径勾稽（9M26）",
              value: "¥283.82 亿（差额 0.00）",
              note: "山西省内 105.39 亿（37.13%，−4.23%，Q3 单季 +14.44%）+ 省外 176.88 亿（62.32%，−18.91%）+ 其他业务 1.55 亿",
            },
            {
              label: "归母净利与经营现金流（OCF）",
              value: "净利 ¥83.38 亿 / OCF ¥79.34 亿",
              note: "9M 净现比高达 95.2%（FY25 为 73.6%，90.14 / 122.46）；OCF 同比仅降 11.67%，现金回笼远好于利润表",
            },
            {
              label: "合同负债穿透真实回款",
              value: "¥269.88 亿（Δ−¥13.94 亿）",
              note: "合同负债由 25 年末 ¥70.07 亿主动降至 Q3 末 ¥56.13 亿；283.82 − 13.94 = 269.88 亿，系主动减轻大商压货",
            },
          ],
        },
      },
      en: {
        title: "Zero-Diff Ledger: Shanxi Fenjiu 9M26 ¥28.38B Profit Bridge",
        stance: "74.01% gross margin held firm; excise taxes (17.27%) and counter-cyclical sales spend widened the profit dip, yet cash conversion hit 95.2%",
        summary:
          "Exact zero-diff 9M 2026 P&L waterfall: ¥28.38B revenue less ¥7.38B COGS, ¥4.90B taxes & surcharges, ¥3.62B sales expense, ¥0.96B admin, and ¥0.11B R&D/net finance, plus ¥0.10B other/investment income equals exactly ¥11.52B pre-tax profit (0.00 residual).",
        bridge: {
          caption: "Shanxi Fenjiu 9M 2026 Revenue → Pre-Tax Profit Zero-Diff Bridge (RMB billions; reconciled to exact ¥1M units)",
          steps: [
            {
              label: "Total Revenue",
              value: 28382,
              kind: "base",
              display: "¥28.38B",
              note: "−13.80% YoY on deliberate volume restraint; zero-diff across product and regional splits.",
            },
            {
              label: "Cost of Sales",
              value: -7375,
              kind: "sub",
              display: "−¥7.38B",
              note: "25.99% of revenue—blended gross margin stayed robust at 74.01% (down only 1.0pct).",
            },
            {
              label: "Taxes & Surcharges",
              value: -4902,
              kind: "sub",
              display: "−¥4.90B",
              note: "17.27% of revenue (chiefly excise tax)—the largest rigid cost, far exceeding grain/packaging.",
            },
            {
              label: "Selling Expense",
              value: -3620,
              kind: "sub",
              display: "−¥3.62B",
              note: "12.75% of revenue (+9.93% YoY) as Fenjiu stepped up retail scan subsidies during the downturn.",
            },
            {
              label: "Admin Expense",
              value: -960,
              kind: "sub",
              display: "−¥0.96B",
              note: "3.38% of revenue—tight cost discipline, roughly flat year-on-year.",
            },
            {
              label: "R&D & Net Finance",
              value: -105,
              kind: "sub",
              display: "−¥0.11B",
              note: "0.37% of revenue; net finance expense is negative (net interest income on zero short debt).",
            },
            {
              label: "Other / Inv. Income",
              value: 100,
              kind: "add",
              display: "+¥0.10B",
              note: "0.35% of revenue—clean earnings with no equity-trading noise.",
            },
            {
              label: "Pre-Tax Profit",
              value: 11520,
              kind: "total",
              display: "¥11.52B",
              note: "28.382 − 16.962 + 0.100 = ¥11.520B (0.00 diff); attributable net profit ¥8.34B (−26.89%).",
            },
          ],
        },
        appendix: {
          title: "Reconciliation: Product & Regional Revenue Splits + 95.2% Cash Quality",
          intro: "Both product and regional splits sum to ¥28.38B with 0.00 residual, while operating cash flow significantly outpaced net income:",
          items: [
            {
              label: "Product Split (9M26 / FY25)",
              value: "¥28.38B / ¥38.72B",
              note: "9M26: Fenjiu series ¥27.82B (98.01%, −13.54%) + Other liquor ¥0.41B (−36.63%) + Other ¥0.16B = ¥28.38B (FY25: 37.44 + 1.15 + 0.13 = ¥38.72B)",
            },
            {
              label: "Regional Split (9M26)",
              value: "¥28.38B (0.00 diff)",
              note: "Shanxi ¥10.54B (37.13%, −4.23%, Q3 +14.44%) + Outside Shanxi ¥17.69B (62.32%, −18.91%) + Other ¥0.16B",
            },
            {
              label: "Net Profit vs Operating Cash Flow",
              value: "NP ¥8.34B / OCF ¥7.93B",
              note: "95.2% OCF/NP ratio (up from 73.6% in FY25: ¥9.01B / ¥12.25B); OCF dipped only −11.67% YoY",
            },
            {
              label: "True Cash-Collection Revenue",
              value: "¥26.99B (ΔCL −¥1.39B)",
              note: "Contract liabilities fell from ¥7.01B (YE25) to ¥5.61B (Q3 26); 28.38 − 1.39 = ¥26.99B on deliberate dealer relief",
            },
          ],
        },
      },
    },
    {
      id: "traps",
      released: true,
      layout: "flow",
      source: "洋河/五粮液/泸州老窖/山西汾酒 2025 年报、2026 三季报及五粮液 2026-04 会计差错更正公告",
      zh: {
        title: "白酒三大买方排雷审计：高息陷阱、重述假象与消费税压测",
        stance: "远离“利润坍塌导致的伪高息”，识破 ¥303 亿重述低基数幻觉，并提前给消费税后移算清 −6.7% 至 −9.6% 账单",
        summary:
          "白酒底部最危险的不是估值贵，而是踩进三种伪装成“便宜高息”的财务地雷。本节用三段因果链穿透表象：从洋河亏损与保底分红透支风险，到五粮液会计差错追溯低基数，再到最大政策灰犀牛——消费税征收环节后移的量化静态压测。",
        flow: {
          caption: "A 股白酒 2026 年底三大核心排雷因果审计链",
          kickers: ["触发与表象", "账本穿透与压力传导", "买方排雷结论"],
          stages: [
            {
              title: "排雷一：后视镜高股息陷阱（>100% 派息透支风险）",
              badge: "高危陷阱",
              tone: "warn",
              bottleneck:
                "行情软件按历史分红或绝对保底承诺显示 4.1%–7.3% 高股息（洋河 4.1%*、五粮液 6.8%–7.0%*、老窖 6.8%–7.3%*），极易诱使散户当固收重仓。",
              catalyst:
                "2026Q3 洋河营收暴跌 −61.10%、单季亏损 ¥7.71 亿；五粮液（保底 ≥¥200 亿）与老窖（保底 ≥¥85 亿）Q3 净利分别大降 −48.25% 与 −57.03%，全年利润一旦低于保底额，将被迫超 100% 派息透支留存收益或下修预期。",
              result:
                "坚决剔除洋河；对五粮液与老窖严控左侧仓位，必须等 2027 年 4 月年报验证利润对保底分红的真实覆盖度。",
              metric: "洋河 Q3 亏 ¥7.71 亿",
            },
            {
              title: "排雷二：会计重述制造的“低基数高增”幻觉",
              badge: "财报失真",
              tone: "mid",
              bottleneck:
                "看 F10 财务摘要，五粮液 9M2026 营收 +7.25%（¥328.58 亿）、归母净利 +49.98%（¥97.11 亿），表面增速竟高居 7 大龙头榜首。",
              catalyst:
                "穿透公告发现，公司于 2026 年 4 月底披露前期会计差错更正，将 2025 前三季度营收由 ¥609.45 亿大幅追溯调减 ¥303 亿至 ¥306.38 亿；剥离基数扰动后，2026Q3 单季净利实际骤降 −48.25%。",
              result:
                "切勿用同比百分比误判基本面反转！治理与信披折价需要数个季度干净报表与稳定批价（普五 730–760 元）来修复。",
              metric: "9M25 营收调减 ¥303 亿",
            },
            {
              title: "排雷三：消费税征收环节后移（最大政策灰犀牛）",
              badge: "可量化冲击",
              tone: "long",
              bottleneck:
                "现行白酒消费税 100% 归中央且在生产端按 20% 从价 + 0.5 元/斤征收；2025 年汾酒仅消费税即达 ¥58.02 亿（占营收 15.0%）。若后移至批零端，零售价高于出厂价将扩大税基。",
              catalyst:
                "在渠道加价率 35%（基准）至 50%（极端）、酒企被迫承担 50% 新增税负的中性情景下，考虑 25% 所得税抵税效应，对汾酒年化归母净利的静态一次性冲击为 −6.7% 至 −9.6%。",
              result:
                "静态冲击并非灭顶之灾；且后移将彻底封堵中小杂牌酒厂逃税空间，产酒大省与消费大省博弈下大概率渐进试点，长期反而加速向茅台与汾酒集中。",
              metric: "中性净利冲击 −6.7%",
            },
          ],
        },
        formula: {
          title: "消费税征收环节后移：酒企归母净利润静态压力测试公式",
          expression: "ΔNet Profit = −新增总税负 × 酒企承担比例 × (1 − 25% 所得税)",
          variables: [
            { symbol: "消费税基数", meaning: "山西汾酒 FY2025 消费税 ¥58.02 亿（占营收 15.0%），现行生产端 20% 从价 + 0.5 元/斤" },
            { symbol: "加价率 35% / 承担 50%", meaning: "基准中性假设，静态一次性压制年化归母净利润 −6.7%（极端加价 50% 为 −9.6%）" },
          ],
          note: "反向护城河效应：税负规范化大幅抬高区域杂牌合规成本，加速缩量市场份额向高毛利龙头集中。",
        },
        appendix: {
          title: "展开核对：汾酒消费税敏感性矩阵（3×4）与基酒去重铁律",
          intro: "不同渠道加价率（零售/出厂）与酒企承担比例下，对山西汾酒年化归母净利润的静态冲击测算，附另外两项汾酒专属排雷：",
          items: [
            { label: "加价 25%（轻度情景）", value: "0% / −2.9% / −4.8% / −6.7%", note: "依次对应酒企承担比例：0%（消费者全担）/ 30% / 50%（中性）/ 70%（悲观）" },
            { label: "加价 35%（基准情景）", value: "0% / −4.0% / −6.7% / −9.4%", note: "中性假设（酒企承担 50%）静态冲击 −6.7%，估值已部分计价" },
            { label: "加价 50%（极端压力）", value: "0% / −5.8% / −9.6% / −13.4%", note: "即便极端加价 + 承担 70%，冲击仍在 −13.4% 可测范围内" },
            { label: "基酒存货去重铁律", value: "账面 ¥143.62 亿（潜在 >¥500 亿）", note: "陈年基酒价值已体现在未来 74%+ 利润表高毛利率中，SOTP 估值严禁重复计价" },
          ],
        },
        deepDives: [
          {
            "tag": "高息排雷",
            "prompt": "有些白酒股账面股息率超过 6% 甚至 7%，为什么不能闭着眼按股息率从高到低买？",
            "summary": "核心结论：高股息背后藏着三颗雷——利润大跌导致“分红超过利润”的后视镜陷阱、历史重述制造的低基数假象，以及消费税后移带来的 6.7%–9.6% 静态利润冲击。",
            "points": [
              {
                "label": "雷区一：后视镜高息陷阱（利润覆盖不了保底分红）",
                "value": "洋河 Q3 亏 ¥7.71 亿 / 泸州老窖净利 -57.03%",
                "text": "洋河三季度营收暴跌 61.10% 并转亏，五粮液（承诺 ≥¥200 亿分红）Q3 净利 -48.25%，泸州老窖（≥¥85 亿）Q3 净利 -57.03%，名义高股息一旦利润撑不住就会面临分红下调。"
              },
              {
                "label": "雷区二：会计重述错觉与消费税压测",
                "value": "五粮液 ¥303 亿重述 / 税改静态 -6.7% 至 -9.6%",
                "text": "看同比增速前必须剔除五粮液历史 ¥303 亿重述带来的低基数幻觉；同时若消费税从生产端后移至零售端，渠道议价弱的酒企会承受更大盈利压缩。"
              }
            ]
          }
        ],
      },
      en: {
        title: "Three-Stage Forensic Red-Flag Audit: Yield Traps, Restatements & Tax",
        stance: "Avoid collapsed-earnings yield mirages, strip out Wuliangye’s ¥30.3B restatement distortion, and pre-price a −6.7% to −9.6% excise-tax hit",
        summary:
          "The biggest risk at a baijiu trough is not high multiples—it is stepping into three traps disguised as cheap yield. This forensic audit dissects >100% payout-floor risk, Wuliangye’s accounting low-base mirage, and an excise-tax retail-shift stress test.",
        flow: {
          caption: "Three forensic audit chains on A-share baijiu (Late 2026)",
          kickers: ["Headline Trigger", "Forensic Transmission", "Buy-Side Verdict"],
          stages: [
            {
              title: "Audit 1: Rearview High-Dividend Trap (>100% Payout Risk)",
              badge: "High Danger",
              tone: "warn",
              bottleneck:
                "Screeners show tempting 4.1%–7.3% yields (Yanghe 4.1%*, Wuliangye 6.8%–7.0%*, Laojiao 6.8%–7.3%*) based on trailing payouts or absolute RMB floors.",
              catalyst:
                "In Q3 2026 Yanghe revenue plunged −61.10% into a ¥771M quarterly loss. Wuliangye (≥¥20.0B floor) and Laojiao (≥¥8.5B floor) saw Q3 profits fall −48.25% and −57.03%, risking >100% payouts out of retained earnings or floor cuts if FY26 profit misses.",
              result:
                "Eliminate Yanghe outright; cap Wuliangye/Laojiao to small watchlist stakes until April 2027 FY26 filings confirm real earnings cover.",
              metric: "Yanghe Q3 −¥771M",
            },
            {
              title: "Audit 2: Accounting Restatement Low-Base Mirage",
              badge: "Base Distortion",
              tone: "mid",
              bottleneck:
                "Headline 9M 2026 tables make Wuliangye look like the fastest grower (+7.25% rev to ¥32.86B, +49.98% net profit to ¥9.71B).",
              catalyst:
                "Filing footnotes reveal an April 2026 accounting error correction that restated 9M 2025 revenue down by ~¥30.3B (from ¥60.95B to ¥30.64B). Stripping the lowered base, Q3 2026 net profit actually fell −48.25%.",
              result:
                "Never mistake restatement optics for operational recovery; governance discounts require clean quarters and stable Puwu pricing (¥730–760).",
              metric: "9M25 Rev −¥30.3B",
            },
            {
              title: "Audit 3: Excise Tax Retail-Shift Stress Test",
              badge: "Quantified Risk",
              tone: "long",
              bottleneck:
                "Baijiu excise tax (20% ad valorem + ¥0.5/500g at production) goes 100% to the central government; Fenjiu paid ¥5.80B in FY25 (15.0% of revenue). Shifting collection to retail widens the taxable price base.",
              catalyst:
                "Under a 35% (base) to 50% (stress) channel markup and 50% producer tax-sharing assumption (net of 25% corporate tax shield), Fenjiu’s one-off annualized profit impact is −6.7% to −9.6%.",
              result:
                "Manageable—not existential. Fiscal bargaining between producing and consuming provinces favors gradual pilots, while stricter retail collection wipes out tax-evading small distillers.",
              metric: "Base NP Hit −6.7%",
            },
          ],
        },
        formula: {
          title: "Excise-Tax Retail Shift: Static Net Profit Sensitivity Formula",
          expression: "ΔNet Profit = −Incremental Tax Burden × Producer Share × (1 − 25% CIT)",
          variables: [
            { symbol: "Tax Base", meaning: "Fenjiu FY25 excise tax was ¥5.80B (15.0% of revenue) under 20% ad valorem + ¥0.5/500g at production" },
            { symbol: "35% Markup / 50% Share", meaning: "Neutral base case yields a −6.7% one-off net profit hit (−9.6% at 50% markup)" },
          ],
          note: "Silver lining: retail tax enforcement eliminates gray-market local brands, accelerating share gains for high-margin leaders.",
        },
        appendix: {
          title: "Sensitivity Matrix (3×4) & Base-Liquor Deduplication Rule",
          intro: "Static annualized net profit impact on Shanxi Fenjiu across channel markups and producer burden shares (0% / 30% / 50% / 70%):",
          items: [
            { label: "25% Markup (Mild)", value: "0% / −2.9% / −4.8% / −6.7%", note: "Producer shares: 0% (consumer pays all) / 30% / 50% (neutral) / 70% (bear)" },
            { label: "35% Markup (Base)", value: "0% / −4.0% / −6.7% / −9.4%", note: "Neutral 50% producer burden implies −6.7% static hit—largely priced in at 13–14x P/E" },
            { label: "50% Markup (Stress)", value: "0% / −5.8% / −9.6% / −13.4%", note: "Even extreme 50% markup at 70% producer burden caps static hit at −13.4%" },
            { label: "Base-Liquor Deduplication", value: "¥14.36B Book (>¥50B Retail)", note: "Aged base liquor is monetized via future 74%+ gross margins—never double-count in SOTP" },
          ],
        },
      },
    },
    {
      id: "playbook",
      released: true,
      layout: "compare",
      source: "买方杠铃资产配置框架、山西汾酒 2025–2027 分红规划及 2026Q3 财报对标",
      zh: {
        title: "杠铃组合实操：防御锚“黄金三剑客” vs 排雷回避清单",
        stance: "切忌科技股地板割肉后一把梭哈白酒：用 30%–40% 红利端配齐“茅 50% / 汾 35% / 缘 15%”，3 批建仓拒绝价值陷阱",
        summary:
          "白酒在组合中扮演 B 类稳健复利压舱石，而非博弈 10x 的短线筹码。将“可重仓防御锚”与“严控/回避清单”左右切分，辅以汾酒 ≥65% 分红治理契约与 3 批网格建仓纪律，彻底杜绝两头挨打。",
        compare: {
          left: {
            name: "🟢 防御压舱锚：黄金三剑客（占红利端核心）",
            lines: [
              "50% 贵州茅台（600519）：绝对定海神针，9M 营收 +1.82%、Q3 净利 +3.78%，飞天批价稳守 1,700–1,800 元，2026 中期派息 ¥320 亿（24–26 年 ≥75%）锁定组合下限。",
              "35% 山西汾酒（600809）：攻守兼备性价比首选，13–14x PE + 4.5%–5.6% 股息率；华润（9.17%）混改稳舵、零短债零稀释、白纸黑字承诺 2025–2027 年现金分红 ≥65%，兼具 2027 周期反转最大弹性。",
              "15% 今世缘（603369）：逆势 α 黑马，~13x PE 下 Q3 营收 +15.54%、净利 +31.59%、9M 经营现金流 +134%，趁洋河失速收割江苏本土份额。",
              "杠铃纪律：权益总仓位 30%–40% 配红利压舱（白酒占其中约一半，另搭银行/水电/煤炭），剩余 60%–70% 留给核心科技成长或现金机动，以 3 批网格建仓、持有 2–3 年股息再投资。",
            ],
          },
          right: {
            name: "🔴 排雷与谨慎观察清单（拒绝后视镜陷阱）",
            lines: [
              "洋河股份（002304）— 坚决回避：2026Q3 营收暴跌 −61.10%、单季亏损 ¥7.71 亿，缺乏核心价格带定价权，表观 4.1% 股息率沦为典型价值陷阱。",
              "五粮液（000858）— 严控小仓位观察：2026 年 4 月底追溯调减 9M25 营收 ¥303 亿引发信披折价，Q3 净利 −48.25%，需等 2026 年报验真 ≥¥200 亿保底分红是否透支利润。",
              "泸州老窖（000568）— 深度左侧待验证：9M 净利 −47.31%、Q3 −57.03%，虽然 6.8%–7.3% 表观股息率诱人，但须盯防 ≥¥85 亿保底额与真实盈利的覆盖缺口。",
              "古井贡酒（000596）与交易忌讳：古井 Q3 净利 −68.04% 暂作观望；同时严禁“科技股底部割肉 + 追高反弹白酒”一把梭哈，绝不用短线炒题材心态操作红利底仓。",
            ],
          },
        },
        appendix: {
          title: "展开核对：3 批建仓节奏与 8 个草根周期向上领先信号",
          intro: "日常草根观察通常领先财报 1–2 个季度，配合 3 批分步建仓纪律把握阶段 3→4 切换：",
          items: [
            { label: "3 批建仓节奏", value: "底仓 1/3 + 回踩 5%–10% 分两批补", note: "当前建 1/3 底仓；若年底至春节前因消费税传闻或风格回摆回调 5%–10%（如汾酒 125–135 元），分批补齐" },
            { label: "价格与渠道信号（①–③）", value: "烟酒店 + 电商破发 + 今日酒价", note: "烟酒店不再打折甩货；电商百亿补贴破发倒挂收窄；飞天/普五/青花 20 批价连续 2–3 个月止跌抬升" },
            { label: "场景与投放信号（④–⑥）", value: "工作日包间 + 婚宴升档 + 梯媒", note: "中高端酒楼包间重新难订；婚宴用酒由百元重回 300–500 元；电梯屏与机场高铁白酒广告重新密集投放" },
            { label: "宏观与体感信号（⑦–⑧）", value: "M1 回暖 + 民企与金融财富体感", note: "实业/外贸老板恢复出差请客谈订单；股市/理财赚钱效应带动家庭自饮从 50 元向 150–300 元升档" },
          ],
        },
      },
      en: {
        title: "Barbell Portfolio Playbook: Defensive Anchor vs Value-Trap Avoid List",
        stance: "Never panic-sell tech at lows to chase a baijiu bounce—scale 30%–40% into dividend ballast with a 50% Moutai / 35% Fenjiu / 15% King’s Luck core",
        summary:
          "Baijiu serves as a Class-B compounding anchor rather than a 10x momentum trade. Separating investable anchors (backed by Fenjiu’s ≥65% payout governance) from rearview traps enforces discipline across market rotations.",
        compare: {
          left: {
            name: "🟢 Defensive Anchor: The Golden Trio (Ballast Core)",
            lines: [
              "50% Kweichow Moutai (600519): Ultimate anchor—9M rev +1.82%, Q3 profit +3.78%, Feitian spot steady at ¥1,700–1,800, ¥32.0B interim dividend (≥75% floor through 2026) locks downside.",
              "35% Shanxi Fenjiu (600809): Top offense-defense value—13–14x P/E + 4.5%–5.6% yield, CR (9.17%) mixed-ownership governance, zero short debt/dilution, contractual ≥65% payout floor (2025–2027), and highest 2027 rebound torque.",
              "15% King’s Luck (603369): Counter-cyclical alpha—~13x P/E with Q3 rev +15.54%, profit +31.59%, and 9M OCF +134%, capturing Jiangsu share as Yanghe stumbles.",
              "Barbell Discipline: Allocate 30%–40% of total equities to dividend ballast (roughly half in elite baijiu plus banks/utilities/coal), keeping 60%–70% for core tech growth or dry powder; scale in 3 tranches for a 2–3 year dividend-reinvestment horizon.",
            ],
          },
          right: {
            name: "🔴 Value-Trap Avoid List & Caution Criteria",
            lines: [
              "Yanghe Brewery (002304) — Strict Avoid: Q3 revenue crashed −61.10% into a ¥771M loss; lacking pricing power in its core band turns its 4.1% trailing yield into a classic value trap.",
              "Wuliangye (000858) — Small Watchlist Only: The ¥30.3B 9M25 revenue restatement carries a governance discount and Q3 profit fell −48.25%; wait for FY26 earnings to verify ≥¥20.0B floor coverage.",
              "Luzhou Laojiao (000568) — Deep Left-Side Watch: 9M profit −47.31% and Q3 −57.03%; despite a 6.8%–7.3% headline yield, verify whether FY26 profit covers the ≥¥8.5B floor without draining reserves.",
              "Gujing (000596) & Execution Taboos: Gujing’s −68.04% Q3 drop warrants patience; never all-in swap from beaten-down tech into bouncing baijiu or trade dividend anchors with short-term momentum habits.",
            ],
          },
        },
        appendix: {
          title: "3-Tranche Entry Cadence & 8 Grassroots Cycle-Turning Signals",
          intro: "Channel checks typically lead reported baijiu earnings by 1–2 quarters—pair them with 3-tranche scaling:",
          items: [
            { label: "3-Tranche Scaling", value: "1/3 Starter + 2 Adds on 5%–10% Dips", note: "Build 1/3 now; deploy tranches 2 & 3 on tax-headline or style pullbacks (e.g., Fenjiu ¥125–135)" },
            { label: "Price & Channel Checks (1–3)", value: "Shops + E-Com Subsidies + Spot", note: "Liquor shops stop liquidating; e-commerce below-factory discounts narrow; Feitian/Puwu/Qinghua 20 spot stabilizes for 2–3 months" },
            { label: "Occasion & Ad Checks (4–6)", value: "Banquet Rooms + Weddings + Ads", note: "Weekday upscale dining rooms fill up; wedding budgets upgrade to ¥300–500; elevator/airport baijiu ad spend returns" },
            { label: "Macro & Sentiment (7–8)", value: "M1 Recovery + Wealth Effect", note: "Factory/export owners resume client travel dinners; improved equity/wealth sentiment lifts home drinking from ¥50 to ¥150–300" },
          ],
        },
      },
    },
    {
      id: "valuation",
      released: true,
      layout: "scenarios",
      source: "山西汾酒（600809.SH）2027E 三情景估值模型、6 大季度 KPI 与 2027 催化剂日历（基准价 ¥143，总股本 12.20 亿股）",
      zh: {
        title: "山西汾酒三情景估值标尺、季度 KPI 与证伪红线",
        stance: "基准目标价 ¥151.5 叠加 ~4.0%–4.5% 股息，1–2 年综合年化回报 10%–15%；回调至 ¥125–135（~13x PE / 近 5% 息）为重仓击球区",
        summary:
          "锚定现价 ¥143（总股本 12.20 亿股，市值 ~¥1,745 亿）：预计 2026E 主动去库净利 ~¥98–102 亿（65% 下限保底分红 ¥65 亿 / 每股 ¥5.33 / 静态底息 3.73%），2027E 修复至 ¥108–115 亿。用三情景标尺、公式卡、6 大 KPI 与 4 条无条件止损红线锁死赔率。",
        scenarios: {
          caption: "山西汾酒 2027E 归母净利三情景目标价标尺（锚定现价 ¥143，总股本 12.20 亿股）",
          cards: [
            {
              tag: "乐观情景 Bull",
              title: "顺周期消费复苏 + 长江以南放量超预期",
              headline: "¥204.9 / 股",
              tone: "bull",
              range: {
                min: 190,
                max: 218,
                scaleMax: 230,
                baseline: 143,
                baselineLabel: "现价 ¥143",
                unit: "¥",
              },
              metrics: [
                { label: "2027E 归母净利", value: "¥125.0 亿" },
                { label: "目标 Forward P/E", value: "20.0x" },
                { label: "目标总市值", value: "¥2,500 亿" },
                { label: "股价空间 / 成本股息率", value: "+43.3% / 5.02%" },
              ],
              premise: "M1/CPI 温和回升带动商务与宴席全面回暖，长江以南放量超预期，消费税落地温和。",
              verdict: "业绩修复与估值重回 20x 形成戴维斯双击，叠加 5% 成本股息率总回报近 +50%。",
            },
            {
              tag: "基准情景 Base",
              title: "2027 春节去库完成，省外转正 + 红利中枢修复",
              headline: "¥151.5 / 股",
              tone: "base",
              range: {
                min: 142,
                max: 162,
                scaleMax: 230,
                baseline: 143,
                baselineLabel: "现价 ¥143",
                unit: "¥",
              },
              metrics: [
                { label: "2027E 归母净利", value: "¥112.0 亿" },
                { label: "目标 Forward P/E", value: "16.5x" },
                { label: "目标总市值", value: "¥1,848 亿" },
                { label: "股价空间 / 成本股息率", value: "+5.9% / 4.36%" },
              ],
              premise: "2027 春节去库收尾、省外恢复正增长、按 68% 派息每股 ¥6.24；估值向红利现金牛中枢修复。",
              verdict: "现价持有 1–2 年综合年化回报 10%–15%；若回踩 ¥125–135（~13x / 近 5% 息）为极佳击球区。",
            },
            {
              tag: "悲观情景 Bear",
              title: "宏观持续通缩 + 青花 20 失守 + 消费税全额承压",
              headline: "¥88.5 / 股",
              tone: "bear",
              range: {
                min: 80,
                max: 98,
                scaleMax: 230,
                baseline: 143,
                baselineLabel: "现价 ¥143",
                unit: "¥",
              },
              metrics: [
                { label: "2027E 归母净利", value: "¥90.0 亿" },
                { label: "目标 Forward P/E", value: "12.0x" },
                { label: "目标总市值", value: "¥1,080 亿" },
                { label: "回撤空间 / 成本股息率", value: "−38.1% / 3.35%" },
              ],
              premise: "宏观需求持续通缩、青花 20 批价跌破 350 元、消费税后移新增税负全额由酒企承担。",
              verdict: "估值压缩至欧美烟草/烈酒底部 12x；须提前触发止损红线防范永久性本金损失。",
            },
          ],
          gauges: {
            title: "每季必看 6 项硬核 KPI 跟踪仪表盘",
            items: [
              { index: "01", label: "营收 + Δ合同负债", signal: "穿透蓄水池调节，核验真实动销回款（9M26 为 ¥269.88 亿）" },
              { index: "02", label: "净现比（OCF / 归母净利）", signal: "盯紧是否稳守 85% 以上（9M26 高达 95.2%，低于 65% 亮红灯）" },
              { index: "03", label: "省内 vs 省外营收增速", signal: "守住山西大本营（Q3 +14.44%），盯省外何时由负转正" },
              { index: "04", label: "核心大单品批价", signal: "飞天茅台守住 1,700 元、青花 20 终端稳守 360–400 元" },
              { index: "05", label: "毛利率与销售费用率剪刀差", signal: "9M 毛利 74.01% / 销售费率 12.75%，看费用是否换回真实开瓶" },
              { index: "06", label: "实际分红率与每股派息", signal: "核验 2025–2027 ≥65% 承诺兑现度（26E 保底约 ¥5.33/股）" },
            ],
          },
        },
        formula: {
          title: "山西汾酒双轨估值与股息安全垫定价公式",
          expression: "目标价 = (2027E 归母净利 × Forward P/E) ÷ 12.20 亿股；成本股息率 = (归母净利 × 分红率) ÷ (12.20 亿 × ¥143)",
          variables: [
            { symbol: "12.20 亿股", meaning: "精确总股本 1,219,964,222 股（零增发、零可转债摊薄）" },
            { symbol: "2026E 保底息", meaning: "净利 ¥100 亿 × 65% = ¥65 亿（¥5.33/股 → 静态底息 3.73%；维持 ¥75–80 亿则 4.3%–4.6%）" },
            { symbol: "2027E 基准息", meaning: "净利 ¥112 亿 × 68% = ¥76.16 亿（¥6.24/股 → 对应现价成本股息率 4.36%）" },
          ],
          note: "去重纪律：账面 ¥143.62 亿基酒存货已通过利润表 74%+ 毛利率体现，绝不叠加计入目标市值。",
        },
        appendix: {
          title: "展开核对：4 条无条件止损红线、2027 催化剂与资产负债表快照",
          intro: "一旦触发以下任一证伪红线，无条件减仓或离场；同时按三个关键时间窗口跟踪催化兑现：",
          items: [
            {
              label: "红线 ①②（价盘与大本营）",
              value: "青花 20 <¥330 或 省内 <−10%",
              note: "青花 20 实际成交价连续两季跌破 330 元伴抛货；或山西省内营收连两季同比低于 −10%",
            },
            {
              label: "红线 ③④（分红与现金流）",
              value: "分红率 <65% 或 净现比 <65%",
              note: "公司毁约将 2025–2027 分红率降至 65% 以下；或全年 OCF/归母净利破 65% 且新增大额短债",
            },
            {
              label: "2027 三大催化剂窗口",
              value: "1–2 月春节 / 4 月报 / 两会税改",
              note: "① 春节盯飞天/青花 20/国缘四开开瓶率与批价；② 4 月底验真 FY26 分红预案与 Q1 去库尾声；③ 跟踪消费税后移试点细则",
            },
            {
              label: "2026Q3 末资产负债与筹码底牌",
              value: "现金 ¥68.68 亿 · 短债 ¥0.00",
              note: "货币资金 ¥68.68 亿（较 25 末 −¥28.99 亿含 ¥80.03 亿派息）、存货 ¥143.62 亿、合同负债 ¥56.13 亿、华创鑫睿稳定持股 9.17%",
            },
          ],
        },
      },
      en: {
        title: "Shanxi Fenjiu Valuation Rulers, 6 Quarterly KPIs & Kill Switches",
        stance: "Base target ¥151.5 plus ~4.0%–4.5% yield offers 10%–15% 1–2yr annualized return; ¥125–135 (~13x P/E / ~5% yield) is the heavy-hit zone",
        summary:
          "Anchored at ~¥143 (1.220B shares, ~¥174.5B cap): 2026E destocking net profit is projected at ¥9.8–10.2B (65% floor dividend ¥6.5B / ¥5.33/sh / 3.73% floor yield), rebounding to ¥10.8–11.5B in 2027E. Guard the odds with scenario rulers, pricing formula, 6 KPIs, and 4 hard Kill Switches.",
        scenarios: {
          caption: "Shanxi Fenjiu 2027E Target Price Ruler (anchored to spot ¥143 on 1.220B shares)",
          cards: [
            {
              tag: "Bull Case",
              title: "Pro-cyclical rebound & South-China breakout",
              headline: "¥204.9 / sh",
              tone: "bull",
              range: {
                min: 190,
                max: 218,
                scaleMax: 230,
                baseline: 143,
                baselineLabel: "Spot ¥143",
                unit: "¥",
              },
              metrics: [
                { label: "2027E Net Profit", value: "¥12.50B" },
                { label: "Target Forward P/E", value: "20.0x" },
                { label: "Target Market Cap", value: "¥250.0B" },
                { label: "Upside / Yield on Cost", value: "+43.3% / 5.02%" },
              ],
              premise: "M1/CPI recovery lifts corporate & banquet demand, South-China volume beats, and excise tax stays mild.",
              verdict: "Earnings recovery plus multiple expansion to 20x delivers a ~50% total return with 5% yield on cost.",
            },
            {
              tag: "Base Case",
              title: "2027 CNY destock done, ex-Shanxi turns positive",
              headline: "¥151.5 / sh",
              tone: "base",
              range: {
                min: 142,
                max: 162,
                scaleMax: 230,
                baseline: 143,
                baselineLabel: "Spot ¥143",
                unit: "¥",
              },
              metrics: [
                { label: "2027E Net Profit", value: "¥11.20B" },
                { label: "Target Forward P/E", value: "16.5x" },
                { label: "Target Market Cap", value: "¥184.8B" },
                { label: "Upside / Yield on Cost", value: "+5.9% / 4.36%" },
              ],
              premise: "Channel stock clears by CNY 2027, ex-Shanxi grows again, 68% payout yields ¥6.24/sh as P/E normalizes.",
              verdict: "10%–15% annualized 1–2yr total return from spot; dips to ¥125–135 (~13x / ~5% yield) are prime buy zones.",
            },
            {
              tag: "Bear Case",
              title: "Deflation + Qinghua 20 breakdown + full tax hit",
              headline: "¥88.5 / sh",
              tone: "bear",
              range: {
                min: 80,
                max: 98,
                scaleMax: 230,
                baseline: 143,
                baselineLabel: "Spot ¥143",
                unit: "¥",
              },
              metrics: [
                { label: "2027E Net Profit", value: "¥9.00B" },
                { label: "Target Forward P/E", value: "12.0x" },
                { label: "Target Market Cap", value: "¥108.0B" },
                { label: "Downside / Yield on Cost", value: "−38.1% / 3.35%" },
              ],
              premise: "Prolonged macro deflation, Qinghua 20 breaks below ¥350, and producers absorb 100% of retail-shift tax.",
              verdict: "Compresses to global tobacco/spirits trough 12x; enforce Kill Switches early to prevent permanent loss.",
            },
          ],
          gauges: {
            title: "6 Mandatory Quarterly KPI Gauges",
            items: [
              { index: "01", label: "Rev + ΔContract Liab.", signal: "Strip channel-buffer smoothing to read true pull-through (9M26 ¥26.99B)" },
              { index: "02", label: "OCF / Net Profit Ratio", signal: "Confirm cash conversion stays >85% (9M26 95.2%; Kill Switch <65%)" },
              { index: "03", label: "Shanxi vs Ex-Shanxi YoY", signal: "Defend Shanxi base (Q3 +14.44%) and watch ex-Shanxi turn positive" },
              { index: "04", label: "Core SKU Spot Prices", signal: "Feitian holds ¥1,700; Qinghua 20 holds ¥360–400 street price" },
              { index: "05", label: "GM vs Selling Ratio", signal: "9M GM 74.01% vs 12.75% sales spend—verify promos drive bottle openings" },
              { index: "06", label: "Actual Payout & DPS", signal: "Verify ≥65% payout floor (26E floor ~¥5.33/sh) is honored in full" },
            ],
          },
        },
        formula: {
          title: "Shanxi Fenjiu Dual-Track Valuation & Dividend Floor Formula",
          expression: "Target Price = (2027E Net Profit × Forward P/E) ÷ 1.220B Shares; Yield on Cost = (Net Profit × Payout) ÷ (1.220B × ¥143)",
          variables: [
            { symbol: "1.220B Shares", meaning: "Exact share count 1,219,964,222 (zero equity issuance or convertible dilution)" },
            { symbol: "2026E Floor Yield", meaning: "¥10.0B NP × 65% = ¥6.5B (¥5.33/sh → 3.73% floor; ¥7.5–8.0B steady payout → 4.3%–4.6%)" },
            { symbol: "2027E Base Yield", meaning: "¥11.2B NP × 68% = ¥7.62B (¥6.24/sh → 4.36% yield on ¥143 cost)" },
          ],
          note: "Deduplication rule: ¥14.36B base-liquor inventory is monetized via 74%+ future margins—never added on top of P/E valuation.",
        },
        appendix: {
          title: "4 Hard Kill Switches, 2027 Catalyst Calendar & Q3 Balance Sheet",
          intro: "Any single Kill Switch below invalidates the thesis and triggers an unconditional trim or exit:",
          items: [
            {
              label: "Kill Switches 1 & 2 (Price & Base)",
              value: "Qinghua 20 <¥330 or Shanxi <−10%",
              note: "Qinghua 20 street price breaks ¥330 for 2 straight quarters with dumping, or Shanxi rev falls >10% for 2 quarters",
            },
            {
              label: "Kill Switches 3 & 4 (Payout & Cash)",
              value: "Payout <65% or OCF/NP <65%",
              note: "Management breaches the 2025–2027 ≥65% payout commitment, or annual OCF/NP drops <65% alongside new short-term debt",
            },
            {
              label: "2027 Catalyst Windows",
              value: "Jan–Feb CNY / Apr Results / Tax Watch",
              note: "(1) CNY bottle-opening & spot check on Feitian/Qinghua 20/Guoyuan; (2) Late-Apr FY26 payout & Q1 destock proof; (3) Two Sessions excise-tax pilot rules",
            },
            {
              label: "Q3 2026 Balance Sheet & Chips",
              value: "Cash ¥6.87B · ST Debt ¥0.00",
              note: "Cash ¥6.87B (−¥2.90B YTD after ¥8.00B dividend), inventory ¥14.36B, contract liab ¥5.61B, China Resources steady at 9.17%",
            },
          ],
        },
      },
    },
  ],
};
