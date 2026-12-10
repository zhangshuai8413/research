import type { Book } from "../types";

export const nvdaBook: Book = {
  id: "nvda",
  shelf: "company",
  updated: "2026-12-10",
  frame: {
    zh: {
      title: "读英伟达（NASDAQ: NVDA）先抓这三问",
      points: [
        "Q3 FY27 单季营收首破千亿美元（$1,158.4 亿，+103% YoY）、Q4 指引冲向 $1,300 亿，为何股价却从 $243.37 腰斩近半至 $132.82（-45.4%）？",
        "12/9 压哨补交 Q3 10-Q 确认零重述、黄仁勋获白宫背书复职并自罚 $1 年薪，但 PwC 撤回内控意见且摊开了 $5,180 亿采购承诺 + $1,180 亿信用担保——这是安然式骗局，还是治理风暴砸出的黄金坑？",
        "在含 SBC 的 13.8x FY27E / 9.6x FY28E 保守 P/E 下，面对毛利率短踩 71.5% 谷底与博通/AMD 推理分流，为何必须告别旧 25x、锚定 $186.70 基准与硬红线纪律？",
      ],
    },
    en: {
      title: "Read NVIDIA (NASDAQ: NVDA) through three questions",
      points: [
        "Q3 FY27 revenue cleared $100B for the first time ($115.84B, +103% YoY) and Q4 guides to $130B—why did NVDA plunge -45.4% from $243.37 to $132.82?",
        "The Dec 9 Q3 10-Q confirmed zero financial restatements and Jensen Huang's reinstatement at a $1 salary, yet PwC pulled its ICFR opinion and the footnotes revealed $518B purchase commitments + $118B credit guarantees—is this an Enron fraud or a governance-driven golden pit?",
        "At 13.8x FY27E and 9.6x conservative FY28E post-SBC P/E, with Q4 gross margin dipping to 71.5% and Broadcom/AMD nibbling at inference, why must buyers ditch the old 25x multiple and anchor to a $186.70 disciplined Base target?",
      ],
    },
  },
  zh: {
    title: "英伟达：10-Q 零重述排雷、$636B 央行账本与 9.6x 黄金坑",
    stance: "10-Q 零重述出清造假尾险，13.8x/9.6x 是结构性黄金坑，但 $636B 表外杠杆让英伟达永久告别旧 25x 轻资产估值",
    blurb:
      "基于 2026-12-09 压哨落地的 Q3 FY27 Form 10-Q 与 FY26 10-K：零差额拆解 $1,158.4 亿利润表与“含 SBC Non-GAAP 反低于 GAAP”真相，双轴呈现 Q1→Q4E 业绩斜率与 71.5% 毛利底，拉平 SBC 对标算力五巨头，硬刚 Vera Rubin vs. Helios/ASIC，瀑布桥穿透 $636B“AI 中央银行”风险网，复盘内控风暴，并给出三情景标尺与 Kill Switch。",
  },
  en: {
    title: "NVIDIA: Zero-Restatement 10-Q, $636B AI Bank & the 9.6x Golden Pit",
    stance: "Zero restatement clears fraud tail risk—making 13.8x/9.6x a structural golden pit—but $636B in off-BS commitments ends the old 25x asset-light multiple",
    blurb:
      "Built from the Dec 9 Q3 FY27 Form 10-Q and FY26 10-K: zero-diff $115.84B P&L (where post-SBC Non-GAAP sits below GAAP), Q1–Q4E ramp vs. 71.5% GM trough, post-SBC 5-giant scatter, Vera Rubin vs. Helios/ASIC compare, $636B 'AI Central Bank' waterfall bridge, ICFR storm causal flow, flywheel Mermaid, and $97.9/$186.7/$267.3 valuation scenarios.",
  },
  chapters: [
    // 1. One-Page Verdict (thesis)
    {
      id: "verdict",
      released: true,
      layout: "thesis",
      source: "NVIDIA Q3 FY27 Form 10-Q（2026-12-09 16:41 ET 补交）、FY26 10-K、11/17 业绩电话会；收盘价截至 2026-12-09",
      zh: {
        title: "一页定调：10-Q 零重述后的结构性黄金坑，但绝非旧 25x 英伟达",
        stance: "A/B 混合型核心基石：12/9 零重述落地出清“造假归零尾险”，$115–$140 具备极佳非对称赔率，但必须永久计提 25% 治理与信用折价",
        summary:
          "过去一个月英伟达上演了史上最极端的撕裂：基本面单季狂卖 $1,158.4 亿、Vera Rubin 首季爆出近 $200 亿；股价却因高管私人关系未申报、Megaspeed 传票与 10-Q 延迟从 $243.37 砸到 $132.82（-45.4%，总市值 $3.212 万亿）。12/9 压哨补交的 10-Q 给出了两半截然不同的真相：数字 100% 没造假，但英伟达正背着 $6,360 亿表外杠杆变成“AI 中央银行”。",
        points: [
          {
            judge: "逆向分歧一：12/9 10-Q 零重述排掉最致命尾险，把内控瑕疵当安然是恐慌错杀",
            contrast: {
              left: "0 重述 / PwC 留任",
              leftLabel: "12/9 10-Q 确认零错报 + 白宫背书复职",
              right: "-45.4% / 9.6x",
              rightLabel: "现价 $132.82 对应保守 FY28E P/E",
            },
            anchor:
              "市场把“高管私下没报备关系 + Speak Up 举报热线漏接（ICFR 重大缺陷）”错当成“安然/瑞幸式财务造假”来砸盘。12/9 10-Q 证实利润表与现金流和 11/17 公告分毫不差，黄仁勋自罚 $1 年薪至 FY28 并没收 $1.89 亿股权；即便未来吃下 $50–$150 亿出口合规顶格罚单，也仅相当于 1–3 周营业利润。",
            so: "欺诈与退市归零尾险已实质出清，把全球最赚钱机器砸到 9.6x 明年盈利（远低于标普 500 的 17.5x）属于典型的情绪冰点错杀。",
          },
          {
            judge: "逆向分歧二：别再幻想旧 25x——$6,360 亿表外承诺与担保重塑了风险底色",
            contrast: {
              left: "$518B + $118B",
              leftLabel: "表外采购承诺 + 信用担保（含俄亥俄 $105B）",
              right: "13.5x 目标中枢",
              rightLabel: "强制扣减 25% 治理与信用折价后估值",
            },
            anchor:
              "10-Q 附注藏着比 Megaspeed 更硬的实弹：英伟达表外背负 $5,180 亿未来采购承诺（其中 $3,900 亿锁晶圆与 HBM4、$1,020 亿云租约）和 $1,180 亿信用担保（替 OpenAI 俄亥俄 4.25 GW 园区兜底最高 $1,050 亿），外加 $1,098 亿生态股权与 $810 亿应收账款。",
            so: "从轻资产芯片厂异化为“AI 中央银行”，顺周期锁死产能，逆周期则会信用反噬——合理做法是在 13.5x 折价中枢赚 +40.6% 修复，而不是盲目喊回 25x。",
          },
          {
            judge: "黄金坑的安全垫：唯一含 SBC 的 Non-GAAP + 年化 $1,650 亿 FCF 与 $2,273 亿回购墙",
            contrast: {
              left: "13.8x / 9.6x",
              leftLabel: "FY27E ($9.59) / FY28E ($13.83) 含 SBC P/E",
              right: "$2,273 亿回购池",
              rightLabel: "现价可注销 7.1% 总股本（9M 已缩股 -1.04%）",
            },
            anchor:
              "FY27 起英伟达主动将股权激励费用（SBC，Q3 $20.9 亿）纳入 Non-GAAP，盈利含金量跃居科技巨头第一；9M 自由现金流高达 $1,138 亿，真金白银回购 $612 亿注销 3.03 亿股。哪怕 FY28 营收增速从管理层指引的 +75% 腰斩再腰斩到 +25% 且市场死给 11x，股价也仅跌 -4.8%（$126.50）。",
            so: "$115–$140 区间向下有厚实回购底、向上看 $186.70（+40.6%）至 $267.30（+101.3%），是教科书级非对称左侧击球区。",
          },
        ],
        footnotes: [
          { id: "1", text: "截至 2026-12-09 收盘 $132.82（当日 +2.3%，16:41 ET 补交 10-Q 后盘后再涨 ~+2.6% 至 ~$136.3）；按 Q3 稀释股本 241.86 亿股计总市值 $3.212 万亿，扣纯经营净现金 $21.14B 后 EV = $3.191 万亿。" },
          { id: "2", text: "FY27 起 Non-GAAP 不再剔除 SBC，同时剔除 $109.75B 战略股权的 ASC 321 浮盈噪音；SOTP 估值对该股权组合强制打 55 折（仅计 $60.4B）并预扣 $25B 罚款与担保准备金，严禁重复计价。" },
        ],
      },
      en: {
        title: "One-Page Verdict: A Post-10-Q Golden Pit, Not the Old 25x NVIDIA",
        stance: "Class A/B Core Anchor: Dec 9's zero-restatement 10-Q clears fraud tail risk—making $115–$140 an asymmetric buy, but with a permanent 25% governance & credit haircut",
        summary:
          "NVIDIA just lived through its sharpest fundamental-vs-sentiment split ever: Q3 revenue crossed $115.84B (+103% YoY) as Vera Rubin debuted near $20B, yet governance probes and a delayed 10-Q cut the stock -45.4% from $243.37 to $132.82 ($3.212T cap). The Dec 9 10-Q delivered two starkly different truths: zero accounting fraud, but $636B in off-BS commitments turning NVIDIA into an 'AI Central Bank.'",
        points: [
          {
            judge: "Variant #1: Zero restatement clears fraud risk—pricing ICFR flaws like Enron is panic mispricing",
            contrast: {
              left: "0 Restatements",
              leftLabel: "Dec 9 10-Q verified · PwC retained",
              right: "-45.4% / 9.6x",
              rightLabel: "Spot $132.82 on conservative FY28E P/E",
            },
            anchor:
              "Markets conflated executive conflict-of-interest lapses and a broken Speak Up hotline (ICFR material weaknesses) with Enron-style revenue fabrication. The Dec 9 10-Q matched Nov 17 numbers to the dollar, and Jensen Huang forfeited $189M in equity and took a $1 salary through FY28; even a $5B–$15B export fine equals just 1–3 weeks of EBIT.",
            so: "Fraud and delisting tail risks are off the table—dumping the world's strongest profit engine to 9.6x next year's earnings (vs. S&P 500 at 17.5x) is classic panic overshooting.",
          },
          {
            judge: "Variant #2: Forget 25x—$636B in off-BS commitments permanently changes the risk profile",
            contrast: {
              left: "$518B + $118B",
              leftLabel: "Purchase obligations + credit guarantees",
              right: "13.5x Target P/E",
              rightLabel: "Permanent 25% governance & credit haircut",
            },
            anchor:
              "The real shock inside the 10-Q footnotes isn't Megaspeed—it's balance-sheet transformation: $518B in future purchase commitments ($390B supply/HBM4 + $102B cloud leases), $118B in maximum credit guarantees (including $105B backing OpenAI's Ohio campus), $109.8B in equity stakes, and $81.0B in receivables.",
            so: "Acting as the 'AI Central Bank' locks up supply in a boom but invites circular-financing contagion in a bust—aim for a disciplined 13.5x re-rating (+40.6%), not the old 25x asset-light multiple.",
          },
          {
            judge: "Hard Valuation Floor: Post-SBC Non-GAAP + $165B Run-Rate FCF & a $227.3B Buyback Wall",
            contrast: {
              left: "13.8x / 9.6x",
              leftLabel: "FY27E ($9.59) / FY28E ($13.83) post-SBC P/E",
              right: "$227.3B Buyback",
              rightLabel: "Retires 7.1% of shares at spot (-1.04% YTD)",
            },
            anchor:
              "Starting FY27, NVIDIA includes SBC ($2.09B in Q3) inside Non-GAAP—the highest earnings quality in Big Tech. Nine-month FCF hit $113.8B with $61.2B in real share retirements (303M shares). Even if FY28 growth halves twice from +75% guidance to +25% at an 11x bear multiple, downside is just -4.8% ($126.50).",
            so: "Between $115 and $140, cash-flow buybacks cushion downside while Base ($186.70, +40.6%) to Bull ($267.30, +101.3%) offer textbook asymmetry.",
          },
        ],
        footnotes: [
          { id: "1", text: "Based on Dec 9, 2026 close of $132.82 (+2.3% regular session; ~+2.6% after-hours to ~$136.3 post 4:41 PM ET 10-Q); $3.212T market cap on 24.186B diluted shares; EV $3.191T net of $21.14B pure operating net cash." },
          { id: "2", text: "FY27 Non-GAAP includes SBC while excluding ASC 321 equity mark-to-market gains; our SOTP applies a 45% 3-layer haircut to the $109.75B equity book ($60.4B value) and deducts a $25B compliance/guarantee reserve." },
        ],
      },
    },

    // 2. Zero-Diff Q3 FY27 P&L Sheet (sheet)
    {
      id: "pnl-sheet",
      released: true,
      layout: "sheet",
      source: "NVIDIA Q3 FY27 Form 10-Q（截至 2026-10-25，利润表、法定分部、市场平台及 GAAP→Non-GAAP 全部 0.00 差额轧平）",
      zh: {
        title: "零差额利润表：Q3 $1,158.4 亿营收与“Non-GAAP 反低于 GAAP”真相",
        stance: "SG&A 仅占营收 1.47%、GAAP 营利率飙至 66.9%；主动把 SBC 算进 Non-GAAP 并剔除股权浮盈，盈利含金量科技股第一",
        summary:
          "看懂英伟达最新一季财报，只需盯住一个反常细节：全美股几乎所有科技股的 Non-GAAP 利润都比 GAAP 高出一大截，唯独英伟达 Q3 FY27 的 Non-GAAP 净利润（$648.7 亿 / $2.68）反而低于 GAAP（$652.9 亿 / $2.70）。原因正是 FY27 起公司不再把股权激励（SBC）剔出成本，同时主动挤干了 $12.44 亿战略股权浮盈噪音。",
        sheet: {
          caption: "Q3 FY27 英伟达十行零差额利润表穿透（截至 2026-10-25，单位：$百万，0.00 差额）",
          kpis: [
            { label: "Q3 合并总营收", value: "$115,844M", note: "+103% YoY · 单季首破千亿", tone: "good" },
            { label: "GAAP 营业利润", value: "$77,520M", note: "营利率 66.9% · SG&A 仅 1.47%", tone: "good" },
            { label: "GAAP 净利润", value: "$65,287M", note: "EPS $2.70 · 含 $1.32B 股权浮盈", tone: "good" },
            { label: "Non-GAAP 净利(含SBC)", value: "$64,870M", note: "EPS $2.68 · 剔浮盈反低于 GAAP", tone: "warn" },
          ],
          headers: ["Q3 金额", "占营收比", "一句话看懂"],
          rows: [
            {
              label: "数据中心 (Data Center)",
              badge: "破千亿里程碑",
              tone: "good",
              indent: 1,
              cells: [
                { text: "$107,610M", delta: "+110%", deltaTone: "good", tone: "good", align: "right" },
                { text: "92.9%", progress: 93, align: "right" },
                "计算 ~$86.5B（含 Rubin 首季 ~$20B）+ 网络 >$21.1B（年化超整个 AMD）",
              ],
            },
            {
              label: "边缘计算 (Edge Computing)",
              indent: 1,
              cells: [
                { text: "$8,234M", delta: "+42%", deltaTone: "good", align: "right" },
                { text: "7.1%", progress: 7, align: "right" },
                "FY27 新并口径：原游戏 RTX / 专业可视化 / 车载与物理 AI 底座",
              ],
            },
            {
              label: "= 合并总营收",
              rowKind: "subtotal",
              cells: [
                { text: "$115,844M", delta: "+103%", deltaTone: "good", tone: "highlight", align: "right" },
                { text: "100.0%", align: "right" },
                "市场平台与法定分部（C&N $106,044M + Graphics $9,800M）均 0.00 差额",
              ],
            },
            {
              label: "− 营业成本 (COGS)",
              indent: 1,
              cells: [
                { text: "-$29,168M", tone: "warn", align: "right" },
                { text: "25.2%", progress: 25, align: "right" },
                "余下 GAAP 毛利 $86,676M（74.82%），Blackwell Ultra 混利高位",
              ],
            },
            {
              label: "− 研发与管销 (R&D + SG&A)",
              badge: "人效奇迹",
              tone: "good",
              indent: 1,
              cells: [
                { text: "-$9,156M", align: "right" },
                { text: "7.9%", progress: 8, align: "right" },
                "研发 $7,454M (6.43%) + SG&A 仅 $1,702M (1.47%)，已含 $2,090M SBC",
              ],
            },
            {
              label: "= GAAP 营业利润",
              badge: "Non-GAAP $77,883M",
              tone: "good",
              rowKind: "subtotal",
              cells: [
                { text: "$77,520M", tone: "good", align: "right" },
                { text: "66.9%", progress: 67, align: "right" },
                "86,676 − 9,156 = 77,520（0.00 差额）；Non-GAAP 仅加回 $363M 摊销",
              ],
            },
            {
              label: "+ 利息与股权重估净额",
              badge: "含浮盈噪音",
              tone: "warn",
              indent: 1,
              cells: [
                { text: "+$1,497M", tone: "warn", status: "warn", align: "right" },
                { text: "+1.3%", align: "right" },
                "利息净收 +$182M（$581M − $399M）+ 股权投资净浮盈等 +$1,315M",
              ],
            },
            {
              label: "− 所得税费用",
              indent: 1,
              cells: [
                { text: "-$13,730M", align: "right" },
                { text: "-11.9%", align: "right" },
                "有效税率 17.38%（税前利润 $79,017M = 77,520 + 1,497）",
              ],
            },
            {
              label: "= GAAP 净利润",
              badge: "0.00 差额",
              tone: "good",
              rowKind: "subtotal",
              cells: [
                { text: "$65,287M", tone: "good", align: "right" },
                { text: "56.4%", progress: 56, align: "right" },
                "EPS $2.70（24,186M 稀释股本）；79,017 − 13,730 = 65,287",
              ],
            },
            {
              label: "= 含 SBC Non-GAAP 净利",
              badge: "买方真底盘",
              tone: "good",
              rowKind: "total",
              cells: [
                { text: "$64,870M", tone: "highlight", align: "right" },
                { text: "56.0%", progress: 56, align: "right" },
                "EPS $2.68；剔除 -$1,244M 股权浮盈 +$363M 经营调整 +$464M 税效",
              ],
            },
          ],
          callout: {
            title: "一句话看懂最高含金量财报：保留 $20.9 亿 SBC，主动挤掉 $12.4 亿炒股浮盈",
            body: "当同行仍在用剔除 SBC 美化 Non-GAAP 时，英伟达从 FY27 起反其道而行之——把全部 SBC 留作刚性成本，同时把 $1,098 亿战略持股带来的剧烈浮盈从 Non-GAAP 剔除。因此 $2.68 是比 GAAP $2.70 更干、更稳的真实主业盈利尺子。",
            tone: "tip",
          },
        },
        appendix: {
          title: "展开核对：双口径营收、GAAP→Non-GAAP 精确调节与 9M 现金回报账本（$M）",
          intro: "核验法定分部、客户结构、利润调节与真金白银注销式缩股（全线 0.00 差额）：",
          items: [
            { label: "Q3 法定分部营收零差额", value: "$106,044M + $9,800M = $115,844M", note: "Compute & Networking 占 91.54% + Graphics 占 8.46% = 100.00%（9M 累计 $293,681M，已超 FY26 全年 $215,938M 达 36%）" },
            { label: "Q3 数据中心客户切分", value: "云巨头 $60.1B vs. AI云/企业 $47.5B", note: "Hyperscale 同比 +71%（占总营收 51.9%，自有现金流压舱）；AI 云/主权/企业 +195%（占 41.0%，含部分 Neocloud 信用敞口）" },
            { label: "GAAP → Non-GAAP 净利调节", value: "$65,287 − $881 + $464 = $64,870M", note: "税前净调整 -$881M = 并购等经营加回 +$363M − 剥离股权净浮盈 -$1,244M；加对应税效 +$464M 精确轧平（0.00 差额）" },
            { label: "9M FY27 现金流与真缩股", value: "FCF $113.82B · 回购 $61.17B", note: "9M OCF $122.68B (+84.4%) − CapEx $8.86B = FCF $113.82B；回购注销 3.03 亿股 + 分红 $12.32B，9M 稀释股本同比真缩减 -1.04%（剩余回购授权 $227.3B）" },
          ],
        },
      },
      en: {
        title: "Zero-Diff P&L: $115.84B Revenue & Why Post-SBC Non-GAAP Trails GAAP",
        stance: "SG&A is just 1.47% of sales and GAAP OPM hits 66.9%; keeping SBC inside Non-GAAP while stripping equity gains yields the cleanest earnings in Big Tech",
        summary:
          "To grasp NVIDIA's earnings quality, look at one rare inversion: almost every tech peer reports higher Non-GAAP profit than GAAP, yet NVIDIA's Q3 FY27 Non-GAAP net income ($64.87B / $2.68) sits below GAAP ($65.29B / $2.70). Starting FY27, NVIDIA keeps $2.09B of quarterly SBC inside Non-GAAP while stripping out $1.24B of volatile equity mark-to-market gains.",
        sheet: {
          caption: "Q3 FY27 NVIDIA 10-Row Zero-Diff P&L Walkthrough (ended Oct 25, 2026; $M, 0.00 diff)",
          kpis: [
            { label: "Q3 Total Revenue", value: "$115,844M", note: "+103% YoY · First $100B+ Q", tone: "good" },
            { label: "GAAP Operating Inc.", value: "$77,520M", note: "66.9% OPM · SG&A only 1.47%", tone: "good" },
            { label: "GAAP Net Income", value: "$65,287M", note: "$2.70 EPS · Incl. $1.32B equity gain", tone: "good" },
            { label: "Non-GAAP NI (w/ SBC)", value: "$64,870M", note: "$2.68 EPS · Below GAAP ex-gains", tone: "warn" },
          ],
          headers: ["Q3 ($M)", "% of Rev", "Plain-English Takeaway"],
          rows: [
            {
              label: "Data Center",
              badge: "$100B+ First",
              tone: "good",
              indent: 1,
              cells: [
                { text: "$107,610M", delta: "+110%", deltaTone: "good", tone: "good", align: "right" },
                { text: "92.9%", progress: 93, align: "right" },
                "Compute ~$86.5B (Rubin ~$20B debut) + Networking >$21.1B (>all of AMD annualized)",
              ],
            },
            {
              label: "Edge Computing",
              indent: 1,
              cells: [
                { text: "$8,234M", delta: "+42%", deltaTone: "good", align: "right" },
                { text: "7.1%", progress: 7, align: "right" },
                "FY27 consolidated platform: GeForce RTX, ProVis, Auto & Physical AI base",
              ],
            },
            {
              label: "= Total Net Revenue",
              rowKind: "subtotal",
              cells: [
                { text: "$115,844M", delta: "+103%", deltaTone: "good", tone: "highlight", align: "right" },
                { text: "100.0%", align: "right" },
                "Reconciles 0.00 diff to Reportable Segments (C&N $106,044M + Graphics $9,800M)",
              ],
            },
            {
              label: "− Cost of Revenue",
              indent: 1,
              cells: [
                { text: "-$29,168M", tone: "warn", align: "right" },
                { text: "25.2%", progress: 25, align: "right" },
                "Leaves $86,676M GAAP Gross Profit (74.82%) at Blackwell Ultra peak mix",
              ],
            },
            {
              label: "− R&D and SG&A",
              badge: "OpEx Miracle",
              tone: "good",
              indent: 1,
              cells: [
                { text: "-$9,156M", align: "right" },
                { text: "7.9%", progress: 8, align: "right" },
                "R&D $7,454M (6.43%) + SG&A $1,702M (1.47%); already includes $2,090M SBC",
              ],
            },
            {
              label: "= GAAP Operating Inc.",
              badge: "NG $77,883M",
              tone: "good",
              rowKind: "subtotal",
              cells: [
                { text: "$77,520M", tone: "good", align: "right" },
                { text: "66.9%", progress: 67, align: "right" },
                "86,676 − 9,156 = 77,520 (0.00 diff); Non-GAAP adds back just $363M M&A amort.",
              ],
            },
            {
              label: "+ Interest & Equity Gains",
              badge: "M2M Noise",
              tone: "warn",
              indent: 1,
              cells: [
                { text: "+$1,497M", tone: "warn", status: "warn", align: "right" },
                { text: "+1.3%", align: "right" },
                "Net interest +$182M ($581M − $399M) + ASC 321 equity gains/other +$1,315M",
              ],
            },
            {
              label: "− Income Tax Expense",
              indent: 1,
              cells: [
                { text: "-$13,730M", align: "right" },
                { text: "-11.9%", align: "right" },
                "17.38% effective tax rate on $79,017M pre-tax income (77,520 + 1,497)",
              ],
            },
            {
              label: "= GAAP Net Income",
              badge: "0.00 Diff",
              tone: "good",
              rowKind: "subtotal",
              cells: [
                { text: "$65,287M", tone: "good", align: "right" },
                { text: "56.4%", progress: 56, align: "right" },
                "$2.70 diluted EPS on 24,186M shares; 79,017 − 13,730 = 65,287",
              ],
            },
            {
              label: "= Post-SBC Non-GAAP NI",
              badge: "True Core Anchor",
              tone: "good",
              rowKind: "total",
              cells: [
                { text: "$64,870M", tone: "highlight", align: "right" },
                { text: "56.0%", progress: 56, align: "right" },
                "$2.68 EPS; strips -$1,244M equity gains + $363M op adj. + $464M tax effect",
              ],
            },
          ],
          callout: {
            title: "Earnings Quality Leader: Keeps $2.09B SBC In, Strips $1.24B Equity Noise Out",
            body: "While peers still exclude SBC to inflate Non-GAAP, NVIDIA treats SBC as a real expense starting FY27 and strips volatile mark-to-market gains from its $109.8B equity book—making $2.68 cleaner and more conservative than GAAP $2.70.",
            tone: "tip",
          },
        },
        appendix: {
          title: "Reconciliation: Dual-Basis Segments, GAAP→Non-GAAP & 9M Cash Returns ($M)",
          intro: "Exact zero-diff reconciliation of segments, customer split, Non-GAAP bridge, and real share shrinkage:",
          items: [
            { label: "Q3 Reportable Segments", value: "$106,044M + $9,800M = $115,844M", note: "Compute & Networking 91.54% + Graphics 8.46% = 100.00%; 9M sales $293,681M already beat FY26 full year ($215,938M) by 36%" },
            { label: "Q3 Data Center Mix", value: "Hyperscale $60.1B vs AI Clouds $47.5B", note: "Hyperscale +71% YoY (51.9% of total, self-funded cash flows); AI Clouds/Sovereign/Enterprise +195% YoY (41.0%, includes Neocloud exposure)" },
            { label: "GAAP → Non-GAAP Net Inc.", value: "$65,287 − $881 + $464 = $64,870M", note: "Pre-tax adj -$881M (+$363M M&A/other − $1,244M net equity gains) + $464M tax effect reconciles at 0.00 diff" },
            { label: "9M FY27 FCF & Buybacks", value: "$113.82B FCF · $61.17B Buybacks", note: "9M OCF $122.68B (+84.4%) − CapEx $8.86B = $113.82B FCF; 303M shares retired + $12.32B dividends cut diluted share count -1.04% YoY ($227.3B auth left)" },
          ],
        },
      },
    },

    // 3. Revenue Ramp & Gross Margin Defense (chart: combo)
    {
      id: "rubin-combo",
      released: true,
      layout: "chart",
      chart: "combo",
      source: "NVIDIA FY27 Q1–Q3 实际财报、Q4 FY27 官方指引（$130B ±3%，GM 71.0%–72.0%）及 FY28 毛利 72%–73% 展望",
      zh: {
        title: "业绩斜率与毛利保卫战：Q1→Q4E 阶梯狂飙 vs. 71.5% 谷底真相",
        stance: "Q4 毛利率环比骤降 -330 bps 至 71.5% 不是价格战崩盘，而是 Vera Rubin 爬坡 + HBM4 初期溢价 + 整机架外部件并表的阵痛底",
        summary:
          "FY27 四个季度走出罕见的“收入垂直起飞、毛利短踩一脚”剪刀差：营收从 Q1 的 $816.2 亿直冲 Q4 指引的 $1,300 亿（含第 14 周，且中国计算营收按 $0 计），全年逼近 $4,237 亿（+96%）；而随着 Vera Rubin NVL72 取代 Blackwell Ultra 成为出货主力，毛利率在 Q4 探底 71.5% 后，管理层定调 FY28 稳在 72%–73%。",
        comboChart: {
          caption: "FY27 Q1–Q4E 单季总营收（左轴柱状，$B）vs. 含 SBC Non-GAAP 毛利率（右轴折线，%）",
          categories: ["Q1 FY27", "Q2 FY27", "Q3 FY27", "Q4 FY27E 指引"],
          barName: "合并总营收",
          barValues: [81.62, 96.22, 115.84, 130.0],
          barSuffix: "B",
          lineName: "Non-GAAP 毛利率",
          lineValues: [75.0, 75.0, 74.9, 71.5],
          lineSuffix: "%",
        },
        appendix: {
          title: "展开核对：FY26A–FY29E 四年保守财务模型与上游涨价 +10% 敏感性测试",
          intro: "管理层展望 FY28 增速 ~+75%，但本报告 Base Case 主动大幅打折至 +45.2%（$615B），并压测 HBM4/台积电涨价弹性：",
          items: [
            { label: "合并营收（FY26A→29E）", value: "$215.9 → $423.7 → $615.0 → $725.0B", note: "FY28E 保守 +45.2%（DC $578B 占 94%：计算 $462B + 网络 $116B；边缘 $37B）" },
            { label: "含 SBC 毛利率 / 营利率", value: "GM 73.9% → 72.5% → 72.0%", note: "Non-GAAP 营利率维持 65.7% (27E) → 64.0% (28E) → 63.0% (29E)，仍碾压全行业" },
            { label: "含 SBC 净利与 FCF", value: "28E 净利 $326.4B / FCF $265.0B", note: "FY27E FCF ~$165B 受 AR/存货吸收；FY28E 正常化后 FCF 率回升至 43%+（FY29E $330B）" },
            { label: "真缩股与含 SBC EPS", value: "$4.57 → $9.59 → $13.83 → $16.46", note: "稀释股本由 245 亿 → 242 亿 → 236 亿 → 230 亿股（年化回购 $85B–$110B 驱动 ~2.5% 缩股）" },
            { label: "上游涨价 +10% 压测", value: "0% 转嫁仅损 GM ~2.0 pct", note: "HBM4（占 BOM 42%–48%）+ TSMC/CoWoS-L（30%–35%）同涨 10% 且完全不提价，仅压低 FY28E EPS -$0.43（-3.1%）；传导 50% 则仅损 ~1.0 pct" },
          ],
        },
      },
      en: {
        title: "Revenue Slope & Margin Defense: Q1–Q4E Surge vs. the 71.5% Trough",
        stance: "Q4's -330 bps gross-margin dip to 71.5% isn't a price war—it's early Vera Rubin yield learning, HBM4 premiums, and full-rack pass-through parts",
        summary:
          "FY27 traces a striking divergence: quarterly sales climb vertically from $81.62B in Q1 to $130.0B guided for Q4 (including week 14 and $0 China DC compute), lifting full-year sales near $423.7B (+96%). As Vera Rubin NVL72 overtakes Blackwell Ultra, gross margin dips to a 71.5% trough in Q4 before stabilizing at 72%–73% in FY28.",
        comboChart: {
          caption: "FY27 Q1–Q4E Total Revenue (Left Bars, $B) vs. Post-SBC Non-GAAP Gross Margin (Right Line, %)",
          categories: ["Q1 FY27", "Q2 FY27", "Q3 FY27", "Q4 FY27E Guide"],
          barName: "Total Revenue",
          barValues: [81.62, 96.22, 115.84, 130.0],
          barSuffix: "B",
          lineName: "Non-GAAP GM",
          lineValues: [75.0, 75.0, 74.9, 71.5],
          lineSuffix: "%",
        },
        appendix: {
          title: "4-Year Conservative Base Model (FY26A–FY29E) & +10% Upstream Cost Stress Test",
          intro: "We haircut management's ~+75% FY28 outlook down to +45.2% ($615B) and stress-test HBM4/TSMC inflation:",
          items: [
            { label: "Total Revenue (26A→29E)", value: "$215.9 → $423.7 → $615.0 → $725.0B", note: "Conservative +45.2% in FY28E (DC $578B at 94%: Compute $462B + Networking $116B; Edge $37B)" },
            { label: "Post-SBC GM / OPM", value: "GM 73.9% → 72.5% → 72.0%", note: "Non-GAAP OPM holds 65.7% (27E) → 64.0% (28E) → 63.0% (29E)—still unmatched across tech" },
            { label: "Post-SBC NI & FCF", value: "28E NI $326.4B / FCF $265.0B", note: "FY27E FCF ~$165B absorbs ramp working capital; FY28E rebounds past 43% FCF margin ($330B in 29E)" },
            { label: "Share Shrink & EPS", value: "$4.57 → $9.59 → $13.83 → $16.46", note: "Diluted shares shrink 24.5B → 24.2B → 23.6B → 23.0B via $85B–$110B/yr buybacks (~2.5%/yr)" },
            { label: "+10% Input Cost Stress", value: "0% Pass-Through = ~2.0 pct GM", note: "A +10% jump in HBM4 (42%–48% of BOM) + TSMC/CoWoS-L (30%–35%) with zero pass-through trims FY28E EPS by just -$0.43 (-3.1%); 50% pass-through = ~1.0 pct GM" },
          ],
        },
      },
    },

    // 4. AI Compute 5-Giant Valuation Scatter (chart: scatter)
    {
      id: "peer-scatter",
      released: true,
      layout: "chart",
      chart: "scatter",
      source: "NVIDIA Q3 FY27、Broadcom Q4 FY26、AMD/Marvell/Intel 2026 Q3 财报及截至 2026-12-09 对齐含 SBC / 全权证估值口径",
      zh: {
        title: "算力五巨头估值象限：拉平 SBC 后，9.6x 英伟达孤悬右下黄金区",
        stance: "把 SBC 与权证拉回同一把尺子后，拥有最高毛利与最快现金增速的英伟达（9.6x FY28E），估值竟比全部对手低 45%–70%",
        summary:
          "市场上很多估值对比藏着“口径猫腻”：博通表观 16.2x 没扣 $83.3 亿年 SBC（扣完是 17.6x），AMD 表观 24.3x 没算 3.2 亿股权证与 SBC（全权证 29.0x / 扣 SBC ~33x），唯有英伟达已主动把 SBC 计入 Non-GAAP。拉平口径放进“毛利率定价权 × 远期 P/E”象限，错杀剪刀差一目了然。",
        scatterChart: {
          caption: "2026 年 12 月 AI 算力五巨头：Non-GAAP 毛利率（横轴 %）vs. 拉平口径后远期 P/E（纵轴 x，CY27E/FY28E）",
          xLabel: "Non-GAAP 毛利率（生态定价权）",
          xSuffix: "%",
          yLabel: "拉平口径远期 P/E（含 SBC/权证）",
          ySuffix: "x",
          xMid: 60,
          yMid: 22,
          quadrants: ["高壁垒高溢价", "高弹性重估区", "低估值周期区", "垄断错杀黄金区"],
          points: [
            { label: "NVIDIA (NVDA)", x: 74.9, y: 9.6, size: 100, highlight: true, note: "市值 $3.21T · DC +110% · 含 SBC FY27E 13.8x / FY28E Base 9.6x" },
            { label: "Broadcom (AVGO)", x: 72.6, y: 17.6, size: 58, note: "市值 $1.56T · AI +245% ($22.3B) · 表观 16.2x / 含 SBC 17.6x" },
            { label: "AMD (全权证)", x: 56.0, y: 29.0, size: 38, note: "全权证市值 $855B（现实 $718B）· DC +97% · 表观 24.3x / 全权证 29.0x" },
            { label: "Marvell (MRVL)", x: 61.0, y: 24.0, size: 16, note: "市值 ~$130B · AWS Trainium 定制 + 1.6T 光电 DSP · 22x–26x" },
            { label: "Intel (INTC)", x: 42.5, y: 35.0, size: 22, note: "市值 ~$321B · 代工亏损扭曲合并盈利 · 34x–36x" },
          ],
        },
        appendix: {
          title: "展开核对：五巨头同框全口径估值表与盈利含金量穿透（2026-12-09 同步）",
          intro: "严格对齐全库口径（同步 AVGO Q4 FY26、AMD 权证穿透与标普 500 17.5x 基准）：",
          items: [
            { label: "NVIDIA ($132.82 / $3.21T)", value: "13.8x (27E) / 9.6x (28E Base)", note: "唯一含 SBC 的 Non-GAAP；Q3 DC $107.6B (+110%)、GAAP 营利率 66.9%，折价源于治理风暴与 $636B 表外敞口" },
            { label: "Broadcom ($316.37 / $1.56T)", value: "16.2x 表观 / 17.6x 含 SBC", note: "Q4 FY26 营收 $35.44B、AI 芯片暴增 +245% 至 $22.3B（FY27 展望 $125B）；需扣回每年 $8.33B SBC" },
            { label: "AMD ($428.69 / $718B–$855B)", value: "24.3x 表观 / 29.0x 全权证", note: "Q3 DC +97%（Q4E +50% QoQ），享反“英伟达税”小基数翻倍弹性，但须穿透 3.2 亿股权证与 $2B/yr SBC（扣完 ~33x）" },
            { label: "Marvell & Intel", value: "MRVL ~24x / INTC ~35x", note: "MRVL 聚焦 AWS Trainium 定制与 1.6T 光互连（单一客户波动大）；INTC 晶圆代工巨亏扭曲 P/E" },
          ],
        },
      },
      en: {
        title: "5-Giant Valuation Scatter: Post-SBC, 9.6x NVIDIA Sits Alone in the Golden Quadrant",
        stance: "Once SBC and warrants are put on the same ruler, NVIDIA—with peak margins and cash generation—trades 45%–70% cheaper than every rival",
        summary:
          "Headline P/E tables hide major accounting gaps: Broadcom's 16.2x excludes $8.33B in annual SBC (17.6x post-SBC), and AMD's 24.3x ignores 320M warrants and SBC (29.0x post-warrant / ~33x post-SBC). Only NVIDIA puts SBC inside Non-GAAP—exposing an extreme dislocation in the bottom-right quadrant.",
        scatterChart: {
          caption: "Dec 2026 AI Compute Leaders: Non-GAAP Gross Margin (x, %) vs. Apples-to-Apples Forward P/E (y, x; CY27E/FY28E)",
          xLabel: "Non-GAAP Gross Margin (Pricing Power)",
          xSuffix: "%",
          yLabel: "Aligned Forward P/E (Post-SBC / Warrants)",
          ySuffix: "x",
          xMid: 60,
          yMid: 22,
          quadrants: ["High Moat / High P/E", "Share-Torque Zone", "Cyclical Value", "Monopoly Mispricing"],
          points: [
            { label: "NVIDIA (NVDA)", x: 74.9, y: 9.6, size: 100, highlight: true, note: "$3.21T cap · DC +110% · Post-SBC 13.8x FY27E / 9.6x FY28E Base" },
            { label: "Broadcom (AVGO)", x: 72.6, y: 17.6, size: 58, note: "$1.56T cap · AI +245% ($22.3B) · 16.2x headline / 17.6x post-SBC" },
            { label: "AMD (Post-Warrant)", x: 56.0, y: 29.0, size: 38, note: "$855B post-warrant ($718B spot) · DC +97% · 24.3x / 29.0x post-warrant" },
            { label: "Marvell (MRVL)", x: 61.0, y: 24.0, size: 16, note: "~$130B cap · AWS Trainium ASIC + 1.6T optical DSP · 22x–26x" },
            { label: "Intel (INTC)", x: 42.5, y: 35.0, size: 22, note: "~$321B cap · Foundry losses distort consolidated P/E · 34x–36x" },
          ],
        },
        appendix: {
          title: "Synchronized 5-Giant Comp Table & Earnings Quality Check (Dec 9, 2026)",
          intro: "Aligned across the research library (AVGO Q4 FY26, AMD warrants, S&P 500 at 17.5x):",
          items: [
            { label: "NVIDIA ($132.82 / $3.21T)", value: "13.8x (27E) / 9.6x (28E Base)", note: "Sole post-SBC Non-GAAP reporter; $107.6B Q3 DC (+110%) & 66.9% GAAP OPM, discounted for governance & $636B off-BS leverage" },
            { label: "Broadcom ($316.37 / $1.56T)", value: "16.2x Headline / 17.6x Post-SBC", note: "Q4 FY26 sales $35.44B with AI surging +245% to $22.3B (FY27 $125B outlook); requires deducting $8.33B/yr SBC" },
            { label: "AMD ($428.69 / $718B–$855B)", value: "24.3x Headline / 29.0x Warrant", note: "Q3 DC +97% (Q4E +50% QoQ); enjoys anti-'NVIDIA tax' share torque but must price 320M warrants + $2B/yr SBC (~33x)" },
            { label: "Marvell & Intel", value: "MRVL ~24x / INTC ~35x", note: "MRVL rides AWS Trainium & 1.6T optics with single-customer cyclicality; INTC foundry losses distort P/E" },
          ],
        },
      },
    },

    // 5. Vera Rubin vs. AMD Helios & Custom ASICs (compare)
    {
      id: "rubin-vs-helios",
      released: true,
      layout: "compare",
      source: "NVIDIA Vera Rubin NVL72 Q3 披露、AMD Helios/MI455X 规格、Broadcom Q4 FY26 AI ASIC 进展",
      zh: {
        title: "架构硬碰硬：Vera Rubin 封闭全栈税 vs. AMD Helios & 定制 ASIC 反扑",
        stance: "前沿训练份额（>85%）不可撼动，但标准化推理份额必然温和让渡至 65%–70%——65% 的万亿美元市场依然远大于 90% 的两千亿市场",
        summary:
          "把 AI 算力战争拆成“训练”与“推理”两张桌子，就不再被多空口号绕晕：在万卡预训练与复杂强化学习上，NVLink 6 + 1 年一代架构节奏仍是无解护城河；而在固定架构推理上，云厂自研 ASIC（省掉 73% 英伟达税）和显存容量反超的 AMD Helios 必然切走 30%–35% 蛋糕。",
        compare: {
          left: {
            name: "NVIDIA Vera Rubin（NVL72 封闭全栈）",
            lines: [
              "1 年一代“节奏绞杀”：Rubin 首季狂卖 ~$200 亿，到货点亮仅需 1 个月",
              "互联霸权墙：NVLink 6（3.6 TB/s）+ 单季破 $210 亿网络帝国，训练份额 >85%",
              "显存与毛利：单卡 288 GB HBM4（~22 TB/s），哪怕毛利稳在 72% 仍高出 AMD 16+ pct",
              "软件生命周期：可编程 GPU 吃满 5 年算子演进，不惧 MoE/长思维链突变",
              "战略软肋：高昂“英伟达税”倒逼云巨头在推理端扶植 ASIC 与 AMD 二供",
            ],
          },
          right: {
            name: "AMD Helios（MI455X）+ 云厂定制 ASIC",
            lines: [
              "显存与制程反超：MI455X 率先落地 2nm + 432 GB HBM4（+50%）/ 23.3 TB/s 带宽",
              "ASIC 推理低价刃：TPU/Trainium（博通 AI 单季 +245%）固定推理 TCO 低 25%–40%",
              "战略大单破冰：OpenAI/Meta 12 GW 权证长约确立 AMD 通用 GPU 第二极核",
              "致命硬伤：ASIC 流片周期长达 24–30 个月难追新算法；首代 UALink 训练落后 1–2 代",
              "终局份额边界：预计 FY29 ASIC 占 20%–25%、AMD 占 12%–15%，NVDA 稳守 62%–68%",
            ],
          },
        },
        appendix: {
          title: "展开核对：全球半导体“三地极核”物理护城河与核心风险边界",
          intro: "识别哪些环节永远移不出美台韩闭环，以及英伟达真正的物理命门：",
          items: [
            { label: "美国生态极核", value: "CUDA 500 万开发者 + EDA", note: "20 年软硬协同闭环 + 年化人均创收 ~$1,000 万 / 人均净利超 $550 万的组织密度，竞争对手堆人头也追不上" },
            { label: "台湾制造与封装极核", value: "TSMC N3/N2 + CoWoS-L", note: "最前沿 Rubin/Feynman 与 CoWoS-L 核心产能至 2028 年仍高度锁死在台湾本岛，台海地缘是全行业最大物理尾险" },
            { label: "韩国高带宽内存极核", value: "SK 海力士 / 三星 HBM4", note: "HBM4 占 Rubin 芯片模组成本 42%–48%，迫使英伟达单季将供应承诺由 $279B 飙增至 $390B 锁货" },
          ],
        },
      },
      en: {
        title: "Architecture Showdown: Vera Rubin Closed Stack vs. Helios & Custom ASICs",
        stance: "Frontier training (>85% share) remains untouchable while inference naturally diversifies to 65%–70%—and 65% of a $1T market beats 90% of a $200B one",
        summary:
          "Splitting AI silicon into training vs. inference clears away the noise: in 10k-GPU pre-training and RL, NVLink 6 and annual cadence are unassailable. In standardized inference, hyperscaler ASICs (avoiding the 73% 'NVIDIA tax') and memory-rich AMD Helios will legitimately capture 30%–35% of the pie.",
        compare: {
          left: {
            name: "NVIDIA Vera Rubin (NVL72 Closed Stack)",
            lines: [
              "Annual cadence squeeze: Rubin sold ~$20B in debut quarter; ~1-month cluster turn-on",
              "Interconnect fortress: NVLink 6 (3.6 TB/s) + >$21B/q networking keep training >85%",
              "Margin moat: 288 GB HBM4 (~22 TB/s); even a 72% steady GM beats AMD by 16+ pts",
              "Algorithm longevity: programmable GPUs absorb MoE & test-time shifts over 5-yr lives",
              "Soft spot: closed rack & 'NVIDIA tax' compel hyperscalers to fund ASIC & AMD rivals",
            ],
          },
          right: {
            name: "AMD Helios (MI455X) + Custom ASICs",
            lines: [
              "Memory & node edge: MI455X leads on 2nm + 432 GB HBM4 (+50%) & 23.3 TB/s bandwidth",
              "ASIC cost weapon: TPU/Trainium (AVGO AI +245% YoY) cut fixed-inference TCO 25%–40%",
              "Locked-in #2 pole: OpenAI/Meta 12 GW warrants anchor AMD as the open GPU counterweight",
              "Physical limits: ASICs take 24–30m to tape out; gen-1 UALink trails 1–2 gens in training",
              "FY29 share boundary: ASICs 20%–25% & AMD 12%–15%, leaving NVIDIA a 62%–68% giant",
            ],
          },
        },
        appendix: {
          title: "Global Semiconductor Tri-Core Chokepoints & True Physical Tail Risks",
          intro: "Separating movable assembly from irreplaceable US–Taiwan–Korea silicon bottlenecks:",
          items: [
            { label: "US Architecture & Software", value: "5M CUDA Devs + US EDA", note: "20-year stack lock-in plus ~$10M annualized revenue and >$5.5M net income per employee—unmatched org leverage" },
            { label: "Taiwan Wafer & Packaging", value: "TSMC N3/N2 + CoWoS-L", note: "Leading Rubin/Feynman wafers & CoWoS-L stay anchored in Taiwan through 2028—making Taiwan Strait tension the core physical tail risk" },
            { label: "Korea HBM4 Memory Stack", value: "SK Hynix / Samsung HBM4", note: "HBM4 makes up 42%–48% of Rubin module BOM, driving NVIDIA's supply commitments up from $279B to $390B in a single quarter" },
          ],
        },
      },
    },

    // 6. "AI Central Bank" Risk Ledger Bridge (bridge)
    {
      id: "ai-bank-bridge",
      released: true,
      layout: "bridge",
      source: "NVIDIA Q3 FY27 Form 10-Q 资产负债表、股权投资、未来采购承诺（$518B）与最大信用担保（$118B）附注",
      zh: {
        title: "“AI 中央银行”风险账本：从 $53.5B 现金与 $109.8B 股权到 -$505.1B 净敞口桥",
        stance: "表内净现金只有 $21.1B，表外却压上了 $518B 采购承诺 + $118B 俄亥俄担保——顺周期是核武器，逆周期是估值天花板",
        summary:
          "翻开 12/9 补交的 Q3 10-Q 附注，英伟达已经不再是人们印象里“只收现金、零包袱”的轻资产芯片厂。下桥以百万美元零差额串联账面现金、债务、生态股权与两大表外巨兽：表内金融缓冲合计 $130.9B，减去 $636.0B 表外承诺与担保后，净敞口达 -$505.1B——虽能靠年化 $165B→$265B FCF 滚动覆盖，但彻底解释了为何华尔街拒绝再给 25x。",
        bridge: {
          caption: "Q3 FY27 “AI 中央银行”表内外净金融与承诺敞口零差额桥（单位：$M，53,510 − 32,370 + 109,747 − 518,000 − 118,000 = -505,113）",
          steps: [
            {
              label: "1. 现金与可售债（流动性底座）",
              value: 53510,
              kind: "base",
              display: "$53.5B",
              note: "账面现金及等价物 $29.09B + 可售债务证券 $24.42B，是应对短期波动的第一层现金垫。",
            },
            {
              label: "2. − 长期有息债务",
              value: -32370,
              kind: "sub",
              display: "-$32.4B",
              note: "短期债务已清零（$0）；扣减长期债后，纯经营净现金仅 +$21.14B（SOTP 1:1 计入）。",
            },
            {
              label: "3. + 战略生态股权投资组合",
              value: 109747,
              kind: "add",
              display: "+$109.8B",
              note: "上市股权 $44.22B（CoreWeave/Intel 等）+ 非上市 $65.53B（OpenAI/Anthropic/xAI 等）；因与 AI 周期高度同频，SOTP 强制打 55 折仅认 $60.4B。",
            },
            {
              label: "4. − 表外未来采购承诺",
              value: -518000,
              kind: "sub",
              display: "-$518.0B",
              note: "含 $390B 多年期 HBM4/晶圆保底锁单（单季暴增 $111B）+ $102B 云/机房租约 + $26B 其他采购，相当于 1.22 倍 FY27E 全年营收。",
            },
            {
              label: "5. − 表外最大信用担保",
              value: -118000,
              kind: "sub",
              display: "-$118.0B",
              note: "首次披露巨额增项：核心为向 SB Energy 俄亥俄 OpenAI 4.25 GW 园区提供最高 $105B 20 年租约担保（FY29 起随完工分批生效）。",
            },
            {
              label: "= 表内外净财务与表外承诺敞口",
              value: -505113,
              kind: "total",
              display: "-$505.1B",
              note: "精确零差额轧平（-$505,113M）。并非即期负债，但标志着英伟达已背上周期尾部杠杆，必须永久折价估值并严盯 FCF 覆盖率。",
            },
          ],
        },
        appendix: {
          title: "展开核对：SOTP 去重非主业净值、$81B 应收账款与“循环融资”定量边界",
          intro: "拒绝口号式指控“朗讯重演”，用 10-Q 硬数据划清真实主业与杠杆敞口的量化边界：",
          items: [
            { label: "SOTP 严格去重非主业净值", value: "+$56.5B（非 $130.9B）", note: "纯经营净现金 +$21.1B + 三层折价股权 +$60.4B（$109.75B 扣税负/流动性/周期相关性打 55 折）− 罚款与担保准备金 -$25.0B = +$56.5B" },
            { label: "循环融资定量切分", value: "高风险敞口约 13%–19%", note: "Q3 数据中心 $107.6B 中，$60.1B（55.9%）来自微软/谷歌/亚马逊/Meta 等现金牛云巨头；涉及股权+担保的 Neocloud 高风险收入约 $15B–$22B/季" },
            { label: "应收账款（A/R）与集中度", value: "$81.0B · DSO 60→64 天", note: "占单季营收 70%；前两大 A/R 客户占 35%（18%+17%），前三大直接营收客户占 36%（14%+11%+11%）；须盯防向 Neocloud 变相赊销" },
            { label: "存货（Inventories）", value: "$39.7B（环比 +$8.1B）", note: "较上季 $31.6B 增 +25.6%，匹配 Q4 $130B 营收指引（Vera Rubin 爬坡备货），暂属良性" },
          ],
        },
      },
      en: {
        title: "'AI Central Bank' Risk Ledger: From $53.5B Cash & $109.8B Equity to -$505.1B Net",
        stance: "Pure operating net cash is only $21.1B against $518B in purchase commitments + $118B in Ohio guarantees—a boom-time moat, but a permanent multiple cap",
        summary:
          "The Dec 9 10-Q footnotes shatter the myth of an asset-light, zero-burden chipmaker. This zero-diff bridge connects cash, debt, strategic equity, and both off-BS giants: $130.9B of on-balance-sheet financial buffers minus $636.0B in off-BS obligations leaves -$505.1B in net commitment exposure—covered by $165B→$265B annual FCF, yet ending the 25x era.",
        bridge: {
          caption: "Q3 FY27 'AI Central Bank' On- & Off-BS Net Exposure Zero-Diff Bridge ($M; 53,510 − 32,370 + 109,747 − 518,000 − 118,000 = -505,113)",
          steps: [
            {
              label: "1. Cash & Marketable Debt",
              value: 53510,
              kind: "base",
              display: "$53.5B",
              note: "$29.09B cash & equivalents + $24.42B marketable debt securities—first liquidity cushion.",
            },
            {
              label: "2. − Long-Term Debt",
              value: -32370,
              kind: "sub",
              display: "-$32.4B",
              note: "Zero short-term debt; leaves just +$21.14B in pure operating net cash (1:1 in SOTP).",
            },
            {
              label: "3. + Strategic Equity Portfolio",
              value: 109747,
              kind: "add",
              display: "+$109.8B",
              note: "$44.22B public (CoreWeave, Intel) + $65.53B private (OpenAI, Anthropic, xAI). Highly cyclical with core AI sales—haircut 45% to $60.4B in SOTP.",
            },
            {
              label: "4. − Off-BS Purchase Commitments",
              value: -518000,
              kind: "sub",
              display: "-$518.0B",
              note: "$390B multi-year HBM4/wafer supply obligations (+$111B QoQ) + $102B cloud/DC leases + $26B other = 1.22x FY27E full-year revenue.",
            },
            {
              label: "5. − Max Credit Guarantees",
              value: -118000,
              kind: "sub",
              display: "-$118.0B",
              note: "Headline surprise: up to $105B backing SB Energy's 4.25 GW Ohio campus leased 20 years to OpenAI (phasing in from FY29).",
            },
            {
              label: "= Net On-/Off-BS Exposure",
              value: -505113,
              kind: "total",
              display: "-$505.1B",
              note: "Zero-diff exact (-$505,113M). Not immediate debt, but adds real downcycle tail leverage—justifying a permanent governance/credit multiple haircut.",
            },
          ],
        },
        appendix: {
          title: "Forensic Check: Deduplicated SOTP Net Assets, $81B A/R & Round-Tripping Split",
          intro: "Quantifying circular-financing boundaries instead of shouting 'Lucent 2.0':",
          items: [
            { label: "Deduplicated SOTP Non-Op Value", value: "+$56.5B (not $130.9B)", note: "Pure net cash +$21.1B + 55%-valued equity +$60.4B (45% tax/illiquidity/correlation haircut) − $25.0B fine/guarantee reserve = +$56.5B" },
            { label: "Round-Tripping Boundary", value: "~13%–19% Higher-Risk Mix", note: "Of $107.6B Q3 DC sales, $60.1B (55.9%) came from self-funded hyperscalers; equity/guarantee-linked Neocloud sales represent ~$15B–$22B/q" },
            { label: "Receivables & Concentration", value: "$81.0B · DSO 60→64 Days", note: "70% of quarterly sales; top 2 A/R customers = 35% (18%+17%), top 3 revenue customers = 36% (14%+11%+11%)—watch closely for credit stretch" },
            { label: "Inventories", value: "$39.7B (+$8.1B QoQ)", note: "Up +25.6% from $31.6B to fulfill the $130B Q4 Vera Rubin ramp—healthy staging for now" },
          ],
        },
      },
    },

    // 7. 10-Q Delay & ICFR Governance Storm Causal Flow (flow)
    {
      id: "icfr-flow",
      released: true,
      layout: "flow",
      source: "2026-12-04 Form NT 10-Q、2026-12-09 Form 10-Q 法律与内控附注、高管薪酬备案及出口合规三档压测",
      zh: {
        title: "10-Q 延迟与内控风暴复盘：Megaspeed 传票 → 零重述落地 → 治理折价",
        stance: "审计师留任 + 零财务重述划清了与安然/SMCI 的生死界线，出口顶格罚单也不到半季 FCF，但治理折价需 4 季零新雷修复",
        summary:
          "想判断是否能抄底，必须把过去 30 天搅动 1.5 万亿美元市值的黑天鹅逐层拆开：11/8 传出高管关系丑闻、12/4 公告 10-Q 难产引发暴跌、12/9 压哨补交彻底摊牌。沿着下面三段因果流，可以清晰区分“程序丑闻+罚款”与“账本造假”。",
        flow: {
          caption: "从 11/8 Megaspeed 调查引爆 → 12/9 压哨补交零重述排雷 → 监管罚款与永久治理折价的三段因果链",
          kickers: ["导火索与卡点", "现实落地与核验", "买方核心裁决"],
          stages: [
            {
              title: "阶段一：Megaspeed 传票、高管未申报与 12/4 延迟 10-Q",
              badge: "11/8–12/4 恐慌砸盘",
              tone: "warn",
              bottleneck: "11/8 曝出黄仁勋（涉新加坡 Megaspeed 前高管）与原销售主管 Ajay Puri（涉 SMCI 前高管）未申报私人关系；黄仁勋一度停职 11 天，12/4 提交 Form NT 10-Q 承认内控重大缺陷，单日暴跌近 -8%（蒸发 ~$2,810 亿）。",
              catalyst: "白宫高官评估确认黄仁勋未违法且无国家安全风险后董事会促其复职；同时 SEC、DOJ（含 2025/12 联邦大陪审团传票）、商务部、多州检察官及台湾 ODM（Q3 占 $303 亿）出口合规核查五路推进。",
              result: "股价自 $243.37 最大回撤 -46.6% 至 $129.86，市场把“内控程序瑕疵”恐慌定价成了“财务造假”。",
              metric: "最大回撤 -46.6% · 12/4 单日蒸发 ~$281B",
            },
            {
              title: "阶段二：12/9 压哨补交 10-Q——零重述落地，PwC 撤回 ICFR 但留任",
              badge: "12/9 造假尾险出清",
              tone: "fast",
              bottleneck: "PwC 撤销对 FY26 10-K 内控有效性（ICFR）的审计意见，直指“高层基调”失守与 Speak Up 举报热线向披露委员会升级失灵。",
              catalyst: "12/9 16:41 ET 落地的 10-Q 明确确认历史与 Q3 全部数字 100% 零重述，且 PwC 继续留任审计师；黄仁勋没收 $1.89 亿未归属股权，自愿降薪至 $1 至 FY28 末（零奖金/零新股）并切断 Megaspeed 全部业务。",
              result: "与安然（造假归零）和 SMCI（安永愤然辞职 -85%）截然不同，更接近 ADM（零损合并净利）——最致命的退市/骗局尾险已排清。",
              metric: "财务重述 0 · PwC 留任 · 没收 $1.89 亿股权 + $1 年薪",
            },
            {
              title: "阶段三：五路监管罚款边界、出口三档压测与治理折价纪律",
              badge: "2–4 季折价消化",
              tone: "mid",
              bottleneck: "多部门调查、台湾 ODM 受控出货核查与特拉华股东派生诉讼仍需 2–4 个季度结案，公司提示潜在罚款“合理可能且具重大性”。",
              catalyst: "Q4 $1,300 亿指引已将中国数据中心计算清零；即便把剩余亚洲敏感转口及边缘敞口（FY28E 基准 $65B）极端腰斩 -50%，对 FY28E EPS（$13.83）经常性影响仅 -$0.77（-5.6%），顶格罚款 $15B–$25B 也不到单季 FCF（$43.8B）的一半。",
              result: "合规罚款是皮外伤，但超级创始人制衡失灵须永久计入 25% 治理+信用折价，直至连续 4 季零新雷且 PwC 恢复内控意见。",
              metric: "敏感敞口 -50% 仅损 EPS -5.6% · 顶格罚单 < 半季 FCF",
            },
          ],
        },
        appendix: {
          title: "展开核对：历史内控案例生死对照表 & 出口管制三档压测（对 FY28E EPS 冲击）",
          intro: "用历史先例与定量压测锚定心理边界，避免被新闻标题带偏节奏：",
          items: [
            { label: "安然 / 瑞幸 vs. SMCI", value: "-95%~-100% / -85%", note: "安然/瑞幸系全面虚构收入；SMCI 最致命杀伤是安永（EY）辞任审计师；两者均与 NVDA 零重述 + PwC 留任有本质区别" },
            { label: "ADM（2024）vs. NVDA", value: "ADM -35% 企稳 / NVDA -45%", note: "ADM 确认合并净利零受损且 EY 留任后迅速筑底；NVDA 同样零重述且 PwC 留任，仅需消化罚款与治理折价" },
            { label: "出口管制轻/中度压测", value: "-15% → $13.60 / -30% → $13.37", note: "对 $65B 亚洲敏感转口与剩余中国敞口压测（边际净利率 56%）：轻度损 EPS -1.7%（罚 $2B–$5B），中度损 -3.3%（罚 $5B–$10B）" },
            { label: "出口管制极端封锁（-50%）", value: "FY28E EPS $13.06 (-5.6%)", note: "营收净减 -$32.5B、经常性净利 -$18.2B（EPS -$0.77）+ 一次性顶格罚款 $15B–$25B，仍不到单季 FCF 一半" },
          ],
        },
      },
      en: {
        title: "10-Q Delay & ICFR Storm: Megaspeed Subpoena → Zero Restatement → Governance Haircut",
        stance: "PwC staying on + zero restatements draw a bright line vs. Enron/SMCI; even max export fines cost less than half a quarter's FCF, but governance healing takes 4 clean quarters",
        summary:
          "To decide whether this selloff is buyable, separate headline fear from accounting fact across the 30-day chain: Nov 8 conflict disclosures, Dec 4 delayed 10-Q panic, and Dec 9's zero-restatement filing. This causal flow draws the boundary between process failure and fraud.",
        flow: {
          caption: "From Nov 8 Megaspeed Probe → Dec 9 Zero-Restatement Filing → Regulatory Fine & Valuation Haircut",
          kickers: ["Trigger", "Verified Reality", "Buy-Side Verdict"],
          stages: [
            {
              title: "Stage 1: Megaspeed Subpoena, Undisclosed Ties & Dec 4 NT 10-Q",
              badge: "Nov 8–Dec 4 Panic",
              tone: "warn",
              bottleneck: "Nov 8 reports revealed undisclosed personal ties involving Jensen Huang (ex-Megaspeed exec) and former sales EVP Ajay Puri (ex-SMCI exec). Huang took an 11-day hiatus, and Dec 4's delayed 10-Q disclosed ICFR material weaknesses, wiping ~$281B (-8%) in one day.",
              catalyst: "Senior White House officials confirmed no legal or national-security breach, prompting Huang's reinstatement; meanwhile SEC, DOJ (Dec 2025 grand jury subpoena), Commerce, state probes, and a Taiwan ODM ($30.3B Q3 sales) export review remain active.",
              result: "NVDA plunged -46.6% peak-to-trough ($243.37 → $129.86) as markets priced a process lapse like full-blown accounting fraud.",
              metric: "-46.6% Max Drawdown · -$281B on Dec 4",
            },
            {
              title: "Stage 2: Dec 9 10-Q Filing — Zero Restatements & PwC Stays On",
              badge: "Dec 9 Fraud Cleared",
              tone: "fast",
              bottleneck: "PwC withdrew reliance on its FY26 ICFR opinion, citing failures in 'tone at the top' and Speak Up hotline escalation to the disclosure committee.",
              catalyst: "Filed at 4:41 PM ET on the final grace day, the 10-Q confirmed zero historical misstatements and PwC remained auditor; Huang forfeited ~$189M in unvested equity, cut pay to $1 through FY28 (zero bonus/equity), and severed all Megaspeed ties.",
              result: "Unlike Enron (fraud) or SMCI (EY resigned, -85%), NVIDIA mirrors ADM (intact consolidated profit)—clearing the existential fraud tail risk.",
              metric: "0 Restatements · PwC Retained · $189M Forfeited + $1 Pay",
            },
            {
              title: "Stage 3: Export-Control Fine Bounds & Permanent Governance Haircut",
              badge: "2–4Q Overhang",
              tone: "mid",
              bottleneck: "Multi-agency probes, Taiwan controlled-shipment audits, and Delaware derivative lawsuits will take 2–4 quarters to settle, with material fines deemed 'reasonably possible.'",
              catalyst: "Q4's $130B guide already assumes $0 China DC compute. Even halving (-50%) the remaining $65B sensitive Asian/edge exposure shaves just -$0.77 (-5.6%) off FY28E EPS ($13.83), and a $15B–$25B max fine is under half of Q3 FCF ($43.8B).",
              result: "Fines are manageable, but weak board oversight warrants a permanent 25% governance/credit discount until 4 clean quarters and ICFR remediation.",
              metric: "-50% Sensitive Sales = -5.6% EPS · Max Fine < 0.5Q FCF",
            },
          ],
        },
        appendix: {
          title: "Historical Precedent Matrix & 3-Tier Export-Control Stress Test (FY28E EPS)",
          intro: "Anchoring fear against historical ICFR precedents and hard quantitative export stress tests:",
          items: [
            { label: "Enron / Luckin vs. SMCI", value: "-95%~-100% / -85%", note: "Enron/Luckin fabricated revenue; SMCI's killer blow was EY resigning—fundamentally different from NVDA's zero restatements + retained PwC" },
            { label: "ADM (2024) vs. NVDA", value: "ADM -35% Floor / NVDA -45%", note: "ADM stabilized quickly once consolidated net income proved intact and EY stayed; NVDA clears the same zero-restatement bar" },
            { label: "Mild / Moderate Export Stress", value: "-15% → $13.60 / -30% → $13.37", note: "On $65B sensitive Asian/edge base (56% incremental net margin): mild cuts EPS -1.7% ($2B–$5B fine); moderate cuts -3.3% ($5B–$10B fine)" },
            { label: "Extreme Blockade (-50%)", value: "FY28E EPS $13.06 (-5.6%)", note: "-$32.5B revenue / -$18.2B recurring NI (-$0.77 EPS) plus $15B–$25B one-time fine—still less than half a quarter of FCF" },
          ],
        },
      },
    },

    // 8. Full-Stack Moat & AI Central Bank Flywheel (mermaid)
    {
      id: "flywheel-mermaid",
      released: true,
      layout: "mermaid",
      source: "NVIDIA Vera Rubin 全栈架构、Spectrum-X/NVLink 网络营收披露（>$21B/季）及生态投资/担保附注",
      zh: {
        title: "全栈护城河与 AI 央行传导环：印钞飞轮的正面与反面",
        stance: "单季破 $210 亿的网络帝国 + CUDA 闭环造就超级现金流，但把现金变成生态股权与信用担保，也在顺逆周期双向放大波动",
        summary:
          "一张 6 节点极简图看透今天的英伟达：上半环是人类科技史上最暴力的全栈垄断飞轮（台积电/HBM4 锁单 → NVL72 与网络全栈 → CUDA 锁死 → 超级现金流）；下半环则是新长出的“AI 中央银行”传导链——顺周期借股权与担保放大算力需求，逆周期则会把客户信用风险倒灌回估值折价。",
        mermaid: {
          title: "英伟达全栈护城河与 AI 央行双向传导环",
          caption: "实线为全栈垄断正循环，虚线为生态股权与信用担保在逆周期下的估值折价传导",
          code: `flowchart LR
  CAP["台积电HBM4锁单"] --> RACK["NVL72全栈机架"]
  RACK --> CUDA["CUDA软件锁死"]
  CUDA --> CASH["超级现金流引擎"]
  CASH --> BANK["股权与信用担保"]
  BANK -->|"正循环锁大单"| RACK
  BANK -.->|"逆周期信用反噬"| RISK["治理与信用折价"]

  class CAP,RACK core
  class CUDA,CASH growth
  class BANK capital
  class RISK risk`,
          callout: {
            title: "全公司最被低估的隐形帝国：单季破 $210 亿的 AI 网络互连业务",
            body: "市场总盯着 GPU 单卡竞争，却忽略英伟达网络业务（NVLink Switch + InfiniBand + Spectrum-X 以太网）Q3 单季营收已突破 $211 亿（年化超 $840 亿，比整个 AMD 还大！）且毛利率高达 76%–80%。即便推理芯片面临 ASIC 分流，只要集群需要高速互连，英伟达仍稳抽全栈税。",
            tone: "tip",
          },
        },
      },
      en: {
        title: "Full-Stack Moat & AI Bank Loop: Both Sides of the Profit Engine",
        stance: "A >$21B/quarter networking empire + CUDA lock-in print unmatched FCF—but recycling it into equity stakes and guarantees amplifies both booms and busts",
        summary:
          "Six nodes explain modern NVIDIA: the core loop runs from locked TSMC/HBM4 supply through NVL72 racks and CUDA into super FCF, while the new 'AI Central Bank' loop recycles capital into customer equity and guarantees—boosting demand in booms, yet imposing a permanent credit discount in downturns.",
        mermaid: {
          title: "NVIDIA Full-Stack Moat & AI Central Bank Feedback Loop",
          caption: "Solid arrows trace the full-stack demand flywheel; dashed arrow marks downcycle credit contagion into valuation",
          code: `flowchart LR
  CAP["TSMC + HBM4 Lock"] --> RACK["NVL72 Full Stack"]
  RACK --> CUDA["CUDA Software Moat"]
  CUDA --> CASH["Super FCF Engine"]
  CASH --> BANK["Equity + Guarantees"]
  BANK -->|"Demand Flywheel"| RACK
  BANK -.->|"Downcycle Contagion"| RISK["Credit Discount"]

  class CAP,RACK core
  class CUDA,CASH growth
  class BANK capital
  class RISK risk`,
          callout: {
            title: "The Most Underrated Hidden Empire: >$21B/Quarter AI Networking",
            body: "While debates fixate on standalone GPUs, NVIDIA's networking arm (NVLink Switch + InfiniBand + Spectrum-X) already cleared $21.1B in Q3 alone ($84B+ annualized—larger than all of AMD) at 76%–80% gross margins, serving as its strongest anti-ASIC moat.",
            tone: "tip",
          },
        },
      },
    },

    // 9. Three-Scenario Valuation Ruler, 6 KPIs & Kill Switch (scenarios)
    {
      id: "valuation",
      released: true,
      layout: "scenarios",
      source: "NVIDIA FY28E 严格去重 SOTP（$186.41）、三情景目标价（$97.9/$186.7/$267.3，锚定 $132.82）及无条件 Kill Switch",
      zh: {
        title: "三情景估值标尺、价格击球区与每季必盯 6 项 KPI",
        stance: "基准情景 $186.70（+40.6%）、概率加权期望 $180.62（+36.0%，盈亏比 >2.5:1）；$115–$140 分 3 批建仓，配 50/25/25 算力铁三角",
        summary:
          "把全报告最硬的纪律收束到一把尺子上：永久放弃旧 25x 溢价，按保守 FY28E（+45% 增长、含 SBC EPS $13.83）乘以扣减 25% 折价后的 13.5x，基准目标 $186.70 与严格去重 SOTP（$186.41）高度收敛；即便增速腰斩再腰斩到 +25% 且给 11x 熊市倍数，股价也仅 $126.50（-4.8%），下行垫极厚。",
        formula: {
          title: "严格去重 SOTP 内在价值公式（锚定 FY28E Base，永久扣减治理/信用折价）",
          expression: "每股价值 = (三大主业 $4,342.8B + 净现金 $21.1B + 折价股权 $60.4B − 风险准备金 $25.0B) ÷ 236.0 亿股 = $186.41",
          variables: [
            { symbol: "$4,342.8B", meaning: "三大主业折价合集：DC 计算 12.5x ($3,050.0B) + 网络 16x ($1,041.6B) + 边缘 16x ($251.2B)" },
            { symbol: "+$56.5B", meaning: "去重非主业净值：纯经营净现金 $21.1B + 55 折生态股权 $60.4B − 罚款/担保准备金 $25.0B" },
            { symbol: "$180.62", meaning: "概率加权期望价（25%×$97.9 + 55%×$186.7 + 20%×$267.3），相对 $132.82 空间 +36.0%" },
          ],
          note: "击球区纪律：<$115 满格重仓；$115–$140 左侧分 3 批建仓（先建 50% 留 50% 防二次回踩）；$175–$200 兑现持有；>$235 逢高锁利；算力铁三角配比 NVDA 50% + AVGO 25% + AMD 25%。",
        },
        scenarios: {
          caption: "12–18 个月目标价区间标尺（锚定 2026-12-09 收盘价 $132.82，全口径含 SBC）",
          cards: [
            {
              tag: "乐观情景 Bull (20%)",
              title: "美债回落 <4.5%、PwC 恢复内控、Rubin+Feynman 兑现 +65%",
              headline: "$267.30 / 股",
              tone: "bull",
              range: {
                min: 221,
                max: 280,
                scaleMax: 300,
                baseline: 132.82,
                baselineLabel: "现价 $132.82",
                unit: "$",
              },
              metrics: [
                { label: "FY28E 营收 / 毛利率", value: "$700.0B / 73.5%" },
                { label: "FY28E 含 SBC EPS", value: "$16.20" },
                { label: "目标远期 P/E", value: "16.5x" },
                { label: "股价上行空间", value: "+101.3%" },
              ],
              premise: "10Y 美债回落缓解估值压制，监管温和结案且内控修复，业绩逼近管理层 +75% 展望，估值回归标普/博通底线。",
              verdict: "估值与盈利双击翻倍，5 年凭借复利 + 真缩股 + 物理 AI 具备 2.5x–3.5x 复利潜力。",
            },
            {
              tag: "基准情景 Base (55%)",
              title: "10-Q 恐慌消化 + 可控罚款结案，Rubin 稳健放量（+45%）",
              headline: "$186.70 / 股",
              tone: "base",
              range: {
                min: 155,
                max: 215,
                scaleMax: 300,
                baseline: 132.82,
                baselineLabel: "现价 $132.82",
                unit: "$",
              },
              metrics: [
                { label: "FY28E 营收 / 毛利率", value: "$615.0B / 72.5%" },
                { label: "FY28E 含 SBC EPS", value: "$13.83" },
                { label: "目标远期 P/E（折价）", value: "13.5x" },
                { label: "股价上行空间", value: "+40.6%" },
              ],
              premise: "合规以 $2B–$8B 可控罚款结案，FY28 毛利率守住 72.5%，同时永久维持 25% 治理与 $636B 表外信用折价。",
              verdict: "高确定性主升路径：现价 $132.82 处于 9.6x 黄金击球区，靠盈利增长与风险出清赚 +41% 稳健收益。",
            },
            {
              tag: "悲观情景 Bear (25%)",
              title: "10Y 美债破 5.3% + 云厂大砍 CapEx + 信用违约三杀",
              headline: "$97.90 / 股",
              tone: "bear",
              range: {
                min: 85,
                max: 121,
                scaleMax: 300,
                baseline: 132.82,
                baselineLabel: "现价 $132.82",
                unit: "$",
              },
              metrics: [
                { label: "FY28E 营收 / 毛利率", value: "$440.0B / 68.0%" },
                { label: "FY28E 含 SBC EPS", value: "$8.90" },
                { label: "目标远期 P/E", value: "11.0x" },
                { label: "潜在回撤空间", value: "-26.3%" },
              ],
              premise: "高利率锁死融资导致云巨头削减 2027 CapEx，叠加商务部重罚与 Neocloud 违约，营收增速近乎归零（+4%）且毛利失守 68%。",
              verdict: "极端情景回撤约 -26%，但 $2,273 亿回购池与 $9+/股真盈利封杀崩盘尾险；触发 Kill Switch 坚决止损。",
            },
          ],
          gauges: {
            title: "买方每季必盯 6 项核心 KPI 仪表盘",
            items: [
              { index: "01", label: "计算 vs. 网络增速", signal: "紧盯网络业务稳守 $21B+/季（Anti-ASIC 护城河），验证 Vera Rubin 接棒放量" },
              { index: "02", label: "含 SBC 毛利率防线", signal: "验证 Q4 71.5% 为周期谷底，FY28 能否如期回稳至 72%–73%（红线 <69%）" },
              { index: "03", label: "应收 DSO 与客户集中", signal: "盯死 64 天 DSO 与前两大 A/R 35% 占比，防范向高杠杆 Neocloud 变相赊销" },
              { index: "04", label: "表外承诺与股权减值", signal: "逐季审计 $518B 采购承诺、$118B 信用担保及 $109.8B 战略股权减值变动" },
              { index: "05", label: "FCF 与真缩股节奏", signal: "核验 FCF 冲向 $165B→$265B，及 $227.3B 回购授权能否维持 ~2.5%/年真缩股" },
              { index: "06", label: "监管结案与内控整改", signal: "追踪 SEC/DOJ/商务部罚款落地金额、台湾核查结果与 PwC 恢复 ICFR 意见节点" },
            ],
          },
        },
        appendix: {
          title: "展开核对：伟大公司 6 基因（27.0/30）、五大无条件 Kill Switch、催化剂与产业链 10x 雷达",
          intro: "一旦触发以下任意一条红线，无条件推翻“黄金坑”结论并坚决降仓/止损：",
          items: [
            { label: "伟大公司 6 大基因", value: "27.0 / 30（A/B 混合基石）", note: "成本悬崖 4.9｜软硬生态 5.0｜四幕 S 曲线 4.9｜执行/治理 3.8（内控扣 1.2）｜经营杠杆 4.8｜5–10 年赔率 3.6（$3.2T 基数）" },
            { label: "Kill Switch 1：造假与换所", value: "强制重述 / PwC 辞任", note: "监管调查挖出实质性收入虚增导致历史重述、PwC 辞任审计师，或黄仁勋因新增违法证据被撤换" },
            { label: "Kill Switch 2：毛利崩溃", value: "连 2 季 GM < 69.0%", note: "含 SBC Non-GAAP 毛利率连续两季跌破 69.0%，证明 HBM4 成本失控或陷入恶性价格战" },
            { label: "Kill Switch 3：AI 央行爆雷", value: "DSO >75 天 / 担保赔付", note: "DSO 连 2 季破 75 天且 FCF 转化率 <30%，或 OpenAI/CoreWeave 违约触发 $118B 担保赔付或单季股权减值 >$15B" },
            { label: "Kill Switch 4 & 5：承诺与失速", value: "毁约减值 >$10B / Q4 <$124B", note: "$518B 承诺遇需求拐点致单季存货/毁约减值 >$10B；或 Q4 营收 <$124B、Q1 FY28 剔除 14 周同比骤降 <35%" },
            { label: "敏感性厚垫锚点", value: "+25% 降速 × 11x = $126.50", note: "即便 FY28 增速腰斩再腰斩至 +25%（EPS $11.50）且市场死给 11x 熊市估值，相对 $132.82 仅跌 -4.8%" },
            { label: "催化剂 & 产业链 10x 雷达", value: "VRT · MU/SKH · FN/COHR", note: "催化剂：12/10 CPI → 1 月云厂 CapEx → 2 月底 Q4/10-K → 3 月 GTC 2027。雷达：① Vertiv（800VDC/液冷）；② Micron/SK 海力士（HBM4 锁单）；③ Fabrinet/Coherent（1.6T 光模块/CPO）" },
          ],
        },
      },
      en: {
        title: "Three-Scenario Valuation Ruler, Strike Zones & 6 Quarterly KPIs",
        stance: "Base target $186.70 (+40.6%) & probability-weighted $180.62 (+36.0%, >2.5:1 R/R); scale in 3 tranches at $115–$140 inside a 50/25/25 AI Trio",
        summary:
          "Everything boils down to one disciplined ruler: permanently retire the old 25x multiple and value conservative FY28E (+45% growth, $13.83 post-SBC EPS) at a 25%-haircut 13.5x—landing at $186.70, matching our deduplicated SOTP ($186.41). Even if growth slows to +25% at an 11x bear multiple, downside is just -4.8% ($126.50).",
        formula: {
          title: "Deduplicated FY28E Base SOTP Formula (Permanent Governance & Credit Haircut)",
          expression: "Value/sh = (3 Core Units $4,342.8B + Net Cash $21.1B + Haircut Equity $60.4B − Reserve $25.0B) ÷ 23.60B sh = $186.41",
          variables: [
            { symbol: "$4,342.8B", meaning: "Core units: DC Compute 12.5x ($3,050.0B) + Networking 16x ($1,041.6B) + Edge 16x ($251.2B)" },
            { symbol: "+$56.5B", meaning: "Deduplicated non-op net: pure net cash $21.1B + 55%-haircut equity $60.4B − $25.0B fine/guarantee reserve" },
            { symbol: "$180.62", meaning: "Probability-weighted target (25%×$97.9 + 55%×$186.7 + 20%×$267.3), +36.0% vs. $132.82" },
          ],
          note: "Strike zones: <$115 max overweight; $115–$140 3-tranche buy (50% starter, 50% dry powder); $175–$200 hold/rebalance; >$235 trim. AI Trio: 50% NVDA + 25% AVGO + 25% AMD.",
        },
        scenarios: {
          caption: "12–18 Month Target Price Ruler (anchored to Dec 9, 2026 close $132.82; post-SBC EPS)",
          cards: [
            {
              tag: "Bull Case (20%)",
              title: "10Y UST <4.5%, PwC restores ICFR, Rubin+Feynman hit +65%",
              headline: "$267.30 / sh",
              tone: "bull",
              range: {
                min: 221,
                max: 280,
                scaleMax: 300,
                baseline: 132.82,
                baselineLabel: "Spot $132.82",
                unit: "$",
              },
              metrics: [
                { label: "FY28E Rev / GM", value: "$700.0B / 73.5%" },
                { label: "FY28E Post-SBC EPS", value: "$16.20" },
                { label: "Target Forward P/E", value: "16.5x" },
                { label: "Price Upside", value: "+101.3%" },
              ],
              premise: "Easier yields, mild regulatory settlement, ICFR remediation, and delivery near management's +75% outlook restore an S&P/AVGO floor multiple.",
              verdict: "Double-engine re-rating (+101%); 5Y compounding via buybacks & Physical AI offers 2.5x–3.5x potential.",
            },
            {
              tag: "Base Case (55%)",
              title: "10-Q fear fades, manageable fine, steady +45% Rubin ramp",
              headline: "$186.70 / sh",
              tone: "base",
              range: {
                min: 155,
                max: 215,
                scaleMax: 300,
                baseline: 132.82,
                baselineLabel: "Spot $132.82",
                unit: "$",
              },
              metrics: [
                { label: "FY28E Rev / GM", value: "$615.0B / 72.5%" },
                { label: "FY28E Post-SBC EPS", value: "$13.83" },
                { label: "Target P/E (Haircut)", value: "13.5x" },
                { label: "Price Upside", value: "+40.6%" },
              ],
              premise: "Probes settle for $2B–$8B, FY28 GM holds 72.5%, while markets keep a permanent 25% discount for governance & $636B off-BS exposure.",
              verdict: "High-conviction base path: spot $132.82 at 9.6x FY28E offers +41% return without relying on multiple mania.",
            },
            {
              tag: "Bear Case (25%)",
              title: "10Y UST >5.3%, hyperscaler CapEx cut & Neocloud credit hit",
              headline: "$97.90 / sh",
              tone: "bear",
              range: {
                min: 85,
                max: 121,
                scaleMax: 300,
                baseline: 132.82,
                baselineLabel: "Spot $132.82",
                unit: "$",
              },
              metrics: [
                { label: "FY28E Rev / GM", value: "$440.0B / 68.0%" },
                { label: "FY28E Post-SBC EPS", value: "$8.90" },
                { label: "Target Forward P/E", value: "11.0x" },
                { label: "Downside Risk", value: "-26.3%" },
              ],
              premise: "Tight rates stall 2027 cloud CapEx alongside heavy Commerce fines and Neocloud defaults, flattening sales (+4%) and cracking 68% GM.",
              verdict: "-26% bear drawdown cushioned by $227.3B buybacks and ~$9/sh real earnings; honor Kill Switches strictly.",
            },
          ],
          gauges: {
            title: "6 Mandatory Quarterly KPI Gauges",
            items: [
              { index: "01", label: "Compute vs. Networking", signal: "Confirm networking holds >$21B/q (anti-ASIC moat) and smooth Vera Rubin ramp" },
              { index: "02", label: "Post-SBC Gross Margin", signal: "Verify Q4 71.5% is the trough and FY28 recovers to 72%–73% (red line <69%)" },
              { index: "03", label: "A/R DSO & Concentration", signal: "Watch 64-day DSO and 35% top-2 A/R share to prevent hidden Neocloud credit stretch" },
              { index: "04", label: "Off-BS & Equity Marks", signal: "Audit $518B purchase obligations, $118B guarantees & $109.8B equity impairments" },
              { index: "05", label: "FCF & Real Share Shrink", signal: "Track FCF scaling $165B→$265B and ~$227.3B buybacks driving ~2.5%/yr shrink" },
              { index: "06", label: "Probes & ICFR Healing", signal: "Monitor SEC/DOJ/Commerce settlement totals, Taiwan export audit & PwC ICFR restoration" },
            ],
          },
        },
        appendix: {
          title: "6-Gene Scorecard (27.0/30), 5 Hard Kill Switches, Catalysts & 10x Ecosystem Radar",
          intro: "Any single red line below unconditionally invalidates the golden-pit thesis:",
          items: [
            { label: "Great Company 6 Genes", value: "27.0 / 30 (Class A/B Core)", note: "Cost Cliff 4.9 | Full-Stack 5.0 | 4-Act TAM 4.9 | Exec/Gov 3.8 (-1.2 ICFR) | Op Leverage 4.8 | 5–10Y Payoff 3.6 ($3.2T base)" },
            { label: "Kill Switch 1: Fraud / Auditor", value: "Restatement / PwC Exit", note: "Probes uncover revenue fabrication forcing restatements, PwC resigns, or new legal breaches force Jensen Huang out" },
            { label: "Kill Switch 2: Margin Break", value: "2Q Post-SBC GM < 69.0%", note: "Non-GAAP GM stays below 69.0% for 2 straight quarters, signaling HBM4 loss of control or price-war erosion" },
            { label: "Kill Switch 3: AI Bank Crack", value: "DSO >75d / Guarantee Call", note: "DSO >75 days for 2Q with FCF conversion <30%, or OpenAI/CoreWeave default triggers $118B guarantee payout or >$15B equity write-down" },
            { label: "Kill Switch 4 & 5: Stall", value: "Write-down >$10B / Q4 <$124B", note: "Demand cliff triggers >$10B inventory/cancellation charges on $518B commitments; or Q4 misses <$124B / Q1 ex-wk14 slows <35%" },
            { label: "Downside Math Anchor", value: "+25% Growth × 11x = $126.50", note: "Even if FY28 growth slows to +25% ($11.50 EPS) at an 11x bear multiple, spot $132.82 dips just -4.8%" },
            { label: "Catalysts & 10x Radar", value: "VRT · MU/SKH · FN/COHR", note: "Catalysts: Dec 10 CPI → Jan cloud CapEx → Late-Feb Q4/10-K → Mar GTC 2027. Radar: 1) Vertiv (800VDC/liquid cooling); 2) Micron/SK Hynix (HBM4); 3) Fabrinet/Coherent (1.6T optics/CPO)" },
          ],
        },
      },
    },
  ],
};
