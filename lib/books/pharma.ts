import type { Book } from "../types";

export const pharmaBook: Book = {
  id: "pharma",
  shelf: "industry",
  updated: "2026-12-03",
  frame: {
    zh: {
      title: "2026年底读医药，先抓这三问",
      points: [
        "卖给谁：美国以全球 ~4% 人口扛品牌药利润大头，同分子美国价值常为中国的 10—30 倍。",
        "自己拿多少：2026H1 中国 License-out 破千亿美元，但首付仅 5%—6%；真正分水岭是自建美国商业化（百济）或全球复杂分子卖水（CXO）。",
        "什么会证伪：2026-12-18 BIOSECURE OMB 清单落地冲击北美订单、COINS 规则封杀 NewCo 股权结构，或恒瑞/百济研发资本化与 SBC 失控。",
      ],
    },
    en: {
      title: "Three questions for pharma in late 2026",
      points: [
        "Who pays: the US holds ~4% of global population yet funds most branded-drug profits—a single molecule is worth 10–30× more in the US than in China.",
        "How much you keep: China H1 2026 license-outs topped $100B, yet upfronts sit at 5–6%; the real divide is owning US commercial (BeOne) or complex-molecule CXO shovels.",
        "What falsifies: the Dec 18, 2026 BIOSECURE OMB list cutting US CXO orders, COINS rules blocking equity NewCos, or runaway R&D capitalization / SBC dilution.",
      ],
    },
  },
  zh: {
    title: "全球医药：支付天花板、出海算术与 10x 基因",
    stance: "天花板由支付方决定，不由科学决定；标题 BD 金额必须打折",
    blurb:
      "基准日 2026-12-03。用飞书风价值传导图、2026Q3 龙头排雷多维表、百济合并对齐营收桥、CXO 北美三档地缘压测、双轨技术流程图与 止损红线，拆透全球医药利润池与中国药企的超级牛股公式。",
  },
  en: {
    title: "Global Pharma: Payer Ceilings, Outbound Math & 10× Genes",
    stance: "Payers set the ceiling, not science; headline BD deal values need a steep discount",
    blurb:
      "As of 2026-12-03. Architecture maps, 2026 Q3 leader red-flag sheets, BeOne's zero-gap revenue bridge, 3-tier US CXO geopolitical stress tests, dual-track modality flowcharts, and Kill Switch guardrails.",
  },
  chapters: [
    {
      id: "lens",
      released: true,
      layout: "thesis",
      source: "IQVIA Early Bird（2026-03）；白宫 MFN Fact Sheet；2026-11-14 国家医保/商保双目录；各公司 2026Q3 财报",
      zh: {
        title: "十条结论先抓五条：天花板由支付方决定",
        stance: "医药能把技术兑成定价权，但商业上限被支付方分母锁死",
        summary:
          "中国过去五年证明了“能不能做出好分子”；接下来五年只回答三问：卖给谁 → 谁付钱 → 自己能拿走多少。下面五张卡片是全书的阅读锚点。",
        points: [
          {
            judge: "利润池在美国，出海是算术题",
            contrast: {
              left: "4%",
              leftLabel: "美国人口占全球",
              right: "10—30×",
              rightLabel: "同分子美/中价值倍数",
            },
            anchor: "2025 全球药市约 1.7 万亿美元；卫生总费用/GDP 美国约 17% vs 中国约 7%。",
            so: "单品国内峰值多在 30—80 亿人民币，美国动辄 50—200 亿美元；纯内销创新药天然养不出万亿市值。",
          },
          {
            judge: "超级牛股五因子乘法：礼来登顶，诺和企稳",
            contrast: {
              left: "$1.23–1.31 万亿",
              leftLabel: "礼来市值（2026-12）",
              right: "~$1,800 亿",
              rightLabel: "诺和市值（巅峰 $6,500 亿）",
            },
            anchor: "未满足需求 × 疗效代差 × 长专利 × 自建商业化 × 领域深耕。礼来 Q3 再次上调全年指引至 910—920 亿美元；诺和借口服 Wegovy 将指引上修至 -2%—+2%。",
            so: "乘法公式里任一项打折都会带来剧烈杀估值；赢家通吃，输家则从成长叙事切入深度价值修复。",
          },
          {
            judge: "BD 金额破千亿，但价值捕获仍低",
            contrast: {
              left: "$997–1100亿",
              leftLabel: "2026H1 License-out 总额",
              right: "5%—6%",
              rightLabel: "已披露首付款占比",
            },
            anchor: "2026H1 全球 TOP10 BD 中国占 8 席，但首付仅 50—64.5 亿美元；一次性 BD 收益必须给 0 倍 PE。",
            so: "真正分水岭是第三条路——自建美国商业化（百济 Q3 百悦泽美国单季首破 10 亿美元）。",
          },
          {
            judge: "中国医保双轨纠偏，但绝对天花板仍在",
            contrast: {
              left: "51种",
              leftLabel: "2026-11 基本医保新增1类新药",
              right: "28种",
              rightLabel: "商保创新药目录累计品种",
            },
            anchor: "2026-11-14 国家医保局发布“双目录”，基本医保新增 107 种（总数 3,331 种），第十二批集采明确“不再唯低价论”。",
            so: "政策托底、不再一刀切，但商业健康险实际赔付占比未起量前，不可高估纯内销峰值。",
          },
          {
            judge: "AI 提速真实，但价值分布与市场叙事错位",
            contrast: {
              left: "临床前",
              leftLabel: "AI 已明确提速环节",
              right: "90%+",
              rightLabel: "研发失败成本留在临床期",
            },
            anchor: "人体生物学不可预测性尚未被 AI 攻破，纯 AI 制药平台不拥有终极资产。",
            so: "先兑现业绩的是 CXO 卖水人与 AI+Biotech 混合体，纯 AI 平台最易沦为估值陷阱。",
          },
        ],
        deepDives: [
          {
            "tag": "利润池法则",
            "prompt": "同样一个新药分子，为什么在美国卖出的商业价值能比中国高出 10 到 30 倍？",
            "summary": "核心结论：全球医药市场约 $1.7 万亿，美国只占全球 4% 人口，却用占 GDP 17% 的医疗支出（中国约 7%）和商保高定价撑起了全球最肥的创新药利润池——中国重磅药峰值常见 ¥30–80 亿，而美国重磅药峰值可达 $50–200 亿。",
            "points": [
              {
                "label": "市值天花板：真正能出万亿药企的只有全球化大单品",
                "value": "礼来 $1.23–1.31 万亿 vs 诺和诺德 ~$1,800 亿",
                "text": "礼来凭 GLP-1 迭代优势把 FY26 营收指引推向 $910–920 亿，稳坐万亿美元宝座；诺和诺德因管线竞争失速从 $6,500 亿巅峰大幅回撤，证明医药股的核心是“专利期内的全球单品统治力”。"
              },
              {
                "label": "中国药企的超级牛股公式",
                "value": "国内工程师红利研发 + 美国/全球商业化变现",
                "text": "只靠国内医保放量的药企很难突破估值天花板，能把分子卖进美国市场（自建团队或高额授权出海）的企业，才能实现 10 倍级市值跃迁。"
              }
            ]
          }
        ],
      },
      en: {
        title: "Five rules first: payers set the ceiling",
        stance: "Pharma turns science into pricing power, yet payer budgets cap the upside",
        summary:
          "China spent five years proving it can make good molecules. The next five answer three questions: who buys, who pays, and how much you keep.",
        points: [
          {
            judge: "The profit pool sits in the US—outbound is pure math",
            contrast: {
              left: "4%",
              leftLabel: "US share of world pop.",
              right: "10–30×",
              rightLabel: "US vs China molecule value",
            },
            anchor: "Global Rx market ~$1.7T (2025); health spend/GDP is ~17% in the US vs ~7% in China.",
            so: "Domestic peak sales cluster at RMB 3–8B vs $5–20B in the US; domestic-only pharma cannot build trillion-dollar caps.",
          },
          {
            judge: "Five-factor multiplication: Lilly crowns, Novo stabilizes",
            contrast: {
              left: "$1.23–1.31T",
              leftLabel: "Eli Lilly cap (Dec 2026)",
              right: "~$180B",
              rightLabel: "Novo cap (peak $650B)",
            },
            anchor: "Unmet need × efficacy gap × patent × own commercial × focus. Lilly raised FY26 revenue guide to $91–92B; Novo lifted guide to -2% to +2% on oral Wegovy.",
            so: "Because the formula multiplies, any cracked factor crushes multiples; winners take most, losers reset to deep value.",
          },
          {
            judge: "Headline BD tops $100B, yet value capture stays thin",
            contrast: {
              left: "$99.7–110B",
              leftLabel: "H1 2026 license-out total",
              right: "5%–6%",
              rightLabel: "Disclosed upfront share",
            },
            anchor: "China took 8 of the top 10 global BD deals in H1 2026, yet upfronts were only $5–6.5B; one-off BD income deserves 0× P/E.",
            so: "The real divide is owning US commercial—BeOne's Brukinsa just crossed $1B in a single US quarter (Q3 2026).",
          },
          {
            judge: "China dual-track reimbursement heals, yet the cap stays",
            contrast: {
              left: "51",
              leftLabel: "Class-1 drugs added (Nov 2026)",
              right: "28",
              rightLabel: "Commercial-insurance list total",
            },
            anchor: "On Nov 14, 2026, NHSA added 107 drugs to NRDL (3,331 total) and expanded the commercial innovative drug list to 28.",
            so: "Policy now sets a floor rather than slashing blindly, yet until commercial insurance scales, domestic peaks remain capped.",
          },
          {
            judge: "AI speed is real, but value accrues in the wrong place",
            contrast: {
              left: "Pre-clinical",
              leftLabel: "Where AI cuts time today",
              right: "90%+",
              rightLabel: "Failure cost in human trials",
            },
            anchor: "Human biology remains unpredictable; standalone AI drug platforms do not own clinical assets.",
            so: "CXO shovel-sellers and AI+Biotech hybrids capture value first; pure-play AI platforms remain valuation traps.",
          },
        ],
      },
    },
    {
      id: "value-chain",
      released: true,
      layout: "diagram",
      source: "全球医药产业深度调研（2026-12-03）第 1、2、11、13 章",
      zh: {
        title: "全球医药价值传导图：从美国利润池到中国四条路",
        stance: "同一块美国支付利润池，经由 MFN、BIOSECURE 与 COINS 过滤后，分化出截然不同的价值捕获率",
        summary:
          "把全球医药拆成四层泳道：顶层是美国支付与政策重构，中层是中国药企的三条出海商业路径与 CXO 卖水人，底层则是 2026 年底正在落地的地缘合规双红线。",
        diagram: {
          mode: "architecture",
          caption: "全球医药利润池 → 政策重构 → 中国药企四条路径价值传导架构（2026-12-03）",
          groups: [
            {
              title: "顶层：美国支付利润池与定价重构",
              subtitle: "全行业估值中枢的系统性锚点",
              tone: "core",
              nodes: [
                {
                  title: "美国商保 + Medicare",
                  badge: "利润核心",
                  metric: "4% 人口 ≈ 50% 品牌药利润",
                  note: "卫生费用/GDP 约 17%，赋予全球头对头优效分子 10—30× 于中国的商业价值。",
                },
                {
                  title: "MFN 与 IRA 谈判重构",
                  badge: "2026 落地",
                  metric: "17 家 MNC / 86% 市场",
                  note: "2026-05 完成 MFN 签署、TrumpRx 上线、IRA 首次纳入 Part B，倒逼 MNC 降本增效。",
                },
              ],
            },
            {
              title: "路径①②③：中国创新药三条出海商业模式",
              subtitle: "决定“自己能拿走多少”的分水岭",
              tone: "growth",
              nodes: [
                {
                  title: "路径①：纯 License-out",
                  badge: "COINS 豁免",
                  metric: "首付 5%—6%",
                  note: "交易最顺畅、现金流确定，但远期大头留给 MNC，易陷“BD 壳型 Biotech”脉冲行情。",
                },
                {
                  title: "路径②：NewCo / Co-Co",
                  badge: "恒瑞样本",
                  metric: "首付 + 股权期权",
                  note: "保留部分海外股权上行（如恒瑞 Kailera），但股权结构正面临美国 COINS 重点审查。",
                },
                {
                  title: "路径③：自建美国商业化",
                  badge: "百济唯一完整样本",
                  metric: "Q3 美单季 >$10亿",
                  note: "多年高投入换取美国处方集直销权，拿走产品利润大头，是超级牛股公式的必要条件。",
                },
              ],
            },
            {
              title: "路径④：全球化 CXO / CDMO 卖水人",
              subtitle: "不赌单一分子成败，赚全球研发与复杂分子外包的钱",
              tone: "capital",
              nodes: [
                {
                  title: "小分子/多肽 CRDMO",
                  badge: "药明康德",
                  metric: "Q1–Q3 扣非 +73.0%",
                  note: "TIDES 复杂分子产能卡位全球 GLP-1 瓶颈，剥离股权处置后主业高增获硬核验证。",
                },
                {
                  title: "生物药/ADC/TCE CDMO",
                  badge: "药明生物",
                  metric: "未完成订单 $251亿",
                  note: "综合项目 1,064 个，MNC 因 MFN 压缩内部研发后外包率提升的直接受益方。",
                },
              ],
            },
            {
              title: "底层约束：2026 年底地缘合规双红线",
              subtitle: "从“叙事恐慌”进入“法定落地窗口”",
              tone: "risk",
              nodes: [
                {
                  title: "BIOSECURE 法案（NDAA）",
                  badge: "已立法生效",
                  metric: "OMB 清单 2026-12-18 截止",
                  note: "2025-12-18 签署成法，OMB 挂钩 DOD 1260H 指定 BCCs，直接决定 CXO 北美订单折价。",
                },
                {
                  title: "COINS 规则 + 中方技术出口登记",
                  badge: "双向收紧",
                  metric: "纯授权豁免 / 股权严审",
                  note: "美方紧盯 NewCo 股权，中方收紧细胞基因治疗/siRNA 核心平台出海登记。",
                },
              ],
            },
          ],
          relations: [
            { from: "MFN 与 IRA 谈判重构", to: "全球化 CXO 卖水人", label: "MNC 削减自建产能 → 提升复杂分子外包率", tone: "good" },
            { from: "美国商保 + Medicare", to: "路径③：自建美国商业化", label: "头对头代差数据 → 捕获 50%—65% 全球峰值", tone: "good" },
            { from: "BIOSECURE / COINS", to: "CXO 与 NewCo", label: "北美敞口 58%—65% 须计提持续地缘折价与三档压测", tone: "warn" },
          ],
          callout: {
            title: "买方框架一句话",
            body: "纯 License-out 赚的是“研发外包溢价”，只有自建美国商业化（百济）与全球高壁垒复杂分子卖水（CXO）能穿越单品周期；但两条路分别受制于 SBC/单品依赖 与 BIOSECURE 地缘红线。",
            tone: "info",
          },
        },
      },
      en: {
        title: "Global pharma value map: from US profit pool to China's four paths",
        stance: "Filtered through MFN, BIOSECURE, and COINS, the same US profit pool yields wildly different value capture",
        summary:
          "Four swimlanes frame the industry: US payer & pricing reset on top, China's three outbound drug paths plus CXO shovel-sellers in the middle, and two statutory geopolitical guardrails at the bottom.",
        diagram: {
          mode: "architecture",
          caption: "US Payer Pool → Policy Reset → China Pharma Four-Path Architecture (2026-12-03)",
          groups: [
            {
              title: "Top: US Payer Pool & Pricing Reset",
              subtitle: "The systemic anchor for global pharma multiples",
              tone: "core",
              nodes: [
                {
                  title: "US Commercial + Medicare",
                  badge: "Profit Core",
                  metric: "4% pop. ≈ 50% brand profit",
                  note: "~17% health spend/GDP grants head-to-head superior drugs 10–30× China commercial value.",
                },
                {
                  title: "MFN & IRA Reset",
                  badge: "2026 Enacted",
                  metric: "17 MNCs / 86% share",
                  note: "MFN signed May 2026, TrumpRx live, IRA Part B added—pushing MNCs to cut internal overhead.",
                },
              ],
            },
            {
              title: "Paths 1–3: China Innovative Drug Outbound Models",
              subtitle: "The divide on how much value stays onshore",
              tone: "growth",
              nodes: [
                {
                  title: "Path 1: Pure License-out",
                  badge: "COINS Exempt",
                  metric: "5%–6% upfront",
                  note: "Cleanest regulatory lane and fast cash, but MNCs keep the tail; breeds event-driven shells.",
                },
                {
                  title: "Path 2: NewCo / Co-Co",
                  badge: "Hengrui Model",
                  metric: "Upfront + equity",
                  note: "Retains overseas equity upside (e.g., Kailera), yet faces heightened US COINS outbound review.",
                },
                {
                  title: "Path 3: Own US Commercial",
                  badge: "BeOne Only",
                  metric: ">$1B Q3 US sales",
                  note: "Years of burn to own US formulary access and capture the bulk of product profit.",
                },
              ],
            },
            {
              title: "Path 4: Global CXO / CDMO Shovel-Sellers",
              subtitle: "Paid on global R&D spend rather than single-molecule bets",
              tone: "capital",
              nodes: [
                {
                  title: "Small-Mol / TIDES CRDMO",
                  badge: "WuXi AppTec",
                  metric: "9M26 core +73.0%",
                  note: "Peptide/oligo capacity solves global GLP-1 bottlenecks; core profit surges even ex-equity gains.",
                },
                {
                  title: "Biologics / ADC / TCE CDMO",
                  badge: "WuXi Bio",
                  metric: "$25.1B backlog",
                  note: "1,064 integrated projects; direct beneficiary as MFN nudges MNCs to outsource complex manufacturing.",
                },
              ],
            },
            {
              title: "Guardrails: Late-2026 Statutory Geopolitical Lines",
              subtitle: "Shifting from headlines to hard statutory deadlines",
              tone: "risk",
              nodes: [
                {
                  title: "BIOSECURE Act (FY26 NDAA)",
                  badge: "Signed Law",
                  metric: "OMB list due Dec 18, 2026",
                  note: "Enacted Dec 18, 2025; OMB/1260H BCC designations directly govern US CXO order retention.",
                },
                {
                  title: "COINS Rule + China Export Filing",
                  badge: "Two-Way Squeeze",
                  metric: "Pure BD OK / Equity Reviewed",
                  note: "US Treasury scrutinizes equity NewCos while China tightens CGT/siRNA core-platform filings.",
                },
              ],
            },
          ],
          relations: [
            { from: "MFN & IRA Reset", to: "Global CXO Shovel-Sellers", label: "MNC margin squeeze → higher complex-molecule outsourcing", tone: "good" },
            { from: "US Commercial + Medicare", to: "Path 3: Own US Commercial", label: "Head-to-head win → capture 50–65% of global peak", tone: "good" },
            { from: "BIOSECURE / COINS", to: "CXO & NewCo", label: "58–65% US exposure requires permanent discount & 3-tier stress test", tone: "warn" },
          ],
          callout: {
            title: "Buy-side takeaway",
            body: "Pure license-out earns R&D arbitrage; only owning US commercial (BeOne) or complex-molecule CXO shovels can compound across cycles—yet each carries distinct guardrails (SBC/concentration vs BIOSECURE).",
            tone: "info",
          },
        },
      },
    },
    {
      id: "pricing",
      released: true,
      layout: "timeline",
      source: "白宫 Fact Sheet；FY2026 NDAA（P.L. 119-60）；国家医保局 2026-11-14 公告；财政部 COINS 拟议规则",
      zh: {
        title: "2025—2026 政策与定价重构时间线",
        stance: "美国定价重构、BIOSECURE 立法落地与中国医保双目录在 12 个月内密集交汇",
        summary:
          "这不是零散新闻，而是全球医药定价与供应链规则的一次系统性重写。每一个时间节点都直接改写了估值模型的分母或折现率。",
        timeline: [
          {
            when: "2025.12.18",
            what: "美国《生物安全法案》（BIOSECURE）纳入 FY2026 国防授权法案（NDAA, P.L. 119-60）签署生效：改为 OMB 跨部门机制并挂钩 DOD 1260H 清单指定 BCCs，设一年初始清单窗口。",
          },
          {
            when: "2026.01",
            what: "美国 IRA 第三轮 Medicare 药价谈判名单公布（15 个高支出品种），首次将 Part B 院内注射生物药纳入范围，最高公平价格自 2028 年生效。",
          },
          {
            when: "2026.02.05",
            what: "白宫 TrumpRx.gov 直销比价平台上线上线，首批纳入 40—43 个品种，以“100% 品牌药进口关税”为筹码向跨国药企施压。",
          },
          {
            when: "2026.05.05",
            what: "17 家头部跨国药企全部签署 MFN（最惠国定价）协议，覆盖美国品牌药市场约 86%，换取三年关税豁免，“美国溢价”首次被系统摆上谈判桌。",
          },
          {
            when: "2026.07",
            what: "中国第十二批国家药品集采明确“量价相宜、不再唯低价论”，仿制药极端内卷边际纠偏，但定价权仍维持类公用事业水平。",
          },
          {
            when: "2026.11.14",
            what: "国家医保局正式发布 2026 版基本医保与商保创新药“双目录”：基本医保新增 107 种（含 51 种 1 类创新药，创历史新高），商保目录新增 12 种（累计 28 种）并打通商保→医保衔接机制。",
          },
          {
            when: "2026.12.18（临近窗口）",
            what: "BIOSECURE 法案生效满一年，OMB 发布初始受关注生物技术公司（BCCs）清单截止日；同步盯紧美国 COINS 规则对含股权 NewCo 的终版定性。",
          },
        ],
      },
      en: {
        title: "2025–2026 policy & pricing reset timeline",
        stance: "US pricing reform, BIOSECURE enactment, and China's dual drug lists converged within 12 months",
        summary:
          "These are not isolated headlines—they systematically rewrite pricing denominators and geopolitical discount rates across global pharma.",
        timeline: [
          {
            when: "Dec 18, 2025",
            what: "BIOSECURE Act enacted inside FY2026 NDAA (P.L. 119-60): shifts from naming firms directly to an OMB interagency process tied to DOD 1260H lists, with a 1-year initial list deadline.",
          },
          {
            when: "Jan 2026",
            what: "IRA Round 3 Medicare negotiation list names 15 high-spend drugs, pulling hospital-administered Part B biologics into price caps for the first time (effective 2028).",
          },
          {
            when: "Feb 5, 2026",
            what: "TrumpRx.gov launches with ~40–43 initial drugs as the White House uses 100% branded-drug tariff threats as negotiating leverage.",
          },
          {
            when: "May 5, 2026",
            what: "17 major MNCs sign MFN agreements covering ~86% of the US branded market in exchange for 3-year tariff relief—putting the 'US premium' formally on the table.",
          },
          {
            when: "Jul 2026",
            what: "China's 12th VBP round drops 'lowest-price-only' rules to curb extreme generic deflation, though generic pricing power remains utility-like.",
          },
          {
            when: "Nov 14, 2026",
            what: "NHSA publishes 2026 dual lists: NRDL adds 107 drugs (record 51 Class-1 innovative drugs); commercial innovative list adds 12 (28 total) with a bridge into NRDL.",
          },
          {
            when: "Dec 18, 2026 (Catalyst)",
            what: "One-year statutory deadline for OMB's initial BIOSECURE BCC list; meanwhile watch final US Treasury COINS rules on equity-backed NewCos.",
          },
        ],
      },
    },
    {
      id: "beone-bridge",
      released: true,
      layout: "bridge",
      source: "百济神州 2026 半年报（2026-08-05）及 2026 三季报（2026-11-05）",
      zh: {
        title: "百济神州营收逐项拆解：单品捕获与 SBC 排雷",
        stance: "百悦泽独扛 72.6% 总营收且 Q3 美国首破 10 亿美元，但估值必须扣除高额 SBC 稀释",
        summary:
          "按合并口径完整拆解百济 2026H1 合并总营收 22,220 百万元（222.20 亿元）：产品收入 21,797 百万元 + 合作及其他 423 百万元 = 22,220 百万元（差额为 0）。Q3 势头继续加速，前三季度营收 349.93 亿、归母净利 60.55 亿，年内第三次上调全年指引至 463—470 亿元。",
        bridge: {
          caption: "百济神州 2026H1 合并营业总收入合并口径瀑布拆解（单位：百万元人民币）",
          steps: [
            {
              label: "百悦泽® (BTK)",
              value: 16127,
              kind: "base",
              display: "16,127",
              note: "占总营收 72.6%，同比 +28.7%；2026Q3 单季达 94.24 亿，其中美国单季首破 10 亿美元（~68.16 亿）。",
            },
            {
              label: "百泽安® (PD-1)",
              value: 2984,
              kind: "add",
              display: "+2,984",
              note: "占总营收 13.4%，同比 +12.9%；Q3 单季 16.40 亿（+20.3%），实体瘤现金流基石。",
            },
            {
              label: "安进授权产品",
              value: 2065,
              kind: "add",
              display: "+2,065",
              note: "占总营收 9.3%，同比 +19.6%；Q3 单季 11.33 亿，中国商业化团队杠杆补充。",
            },
            {
              label: "其他及新上市产品",
              value: 621,
              kind: "add",
              display: "+621",
              note: "含百悦达®（BCL2）与安泰适®（DLL3/CD3）等放量初期品种，产品小计 21,797 百万元。",
            },
            {
              label: "合作及其他收入",
              value: 423,
              kind: "add",
              display: "+423",
              note: "研发合作与授权摊销；补齐后与合并总营收完全对齐。",
            },
            {
              label: "H1 合并总营收",
              value: 22220,
              kind: "total",
              display: "22,220",
              note: "排雷锚点：H1 归母净利 32.71 亿 vs 经调整净利 58.63 亿，SBC 等差额达 25.92 亿（占营收 11.7%），不可盲目给经调整利润高 PE。",
            },
          ],
        },
        deepDives: [
          {
            "tag": "出海标杆拆解",
            "prompt": "百济神州为什么能成为中国创新药出海的标杆？看它财报时又该防哪一个坑？",
            "summary": "核心结论：百济靠泽布替尼（百悦泽）打穿了欧美血液瘤市场，2026 前三季度营收 ¥349.93 亿、归母净利转正至 ¥60.55 亿，并第三次上调全年指引至 ¥463–470 亿；但估值时必须把高额股权激励（SBC）扣干净，不能只看经调整利润。",
            "points": [
              {
                "label": "核心大单品：百悦泽单季在美首破 10 亿美元大关",
                "value": "H1 ¥161.27 亿（占 72.6%）/ Q3 单季 ¥94.24 亿",
                "text": "百悦泽头对头击败海外原研药后持续抢份额，Q3 美国单季收入首超 $10 亿（约 ¥68.16 亿），配合替雷利珠单抗（H1 ¥29.84 亿）形成稳定现金牛。"
              },
              {
                "label": "必看排雷项：高额 SBC 稀释真实每股盈利",
                "value": "估值务必使用扣除 SBC 后的 GAAP 口径",
                "text": "创新药企普遍给研发和海外商业化团队发大量期权，如果直接用剔除 SBC 的 Non-GAAP 利润给高倍数，会严重高估老股东实际到手的回报。"
              }
            ]
          }
        ],
      },
      en: {
        title: "BeOne zero-gap revenue bridge: Brukinsa engine & SBC audit",
        stance: "Brukinsa carries 72.6% of sales and crossed $1B in Q3 US revenue—yet valuation must price in heavy SBC",
        summary:
          "Zero-difference reconciliation of BeOne's H1 2026 revenue (RMB 22,220M): product sales RMB 21,797M + collaboration/other RMB 423M = RMB 22,220M (gap = 0). Momentum accelerated in Q3 (9M revenue RMB 34.99B, net profit RMB 6.06B), prompting a third FY26 guide hike to RMB 46.3–47.0B.",
        bridge: {
          caption: "BeOne Medicines H1 2026 Consolidated Revenue Bridge (RMB millions, zero gap)",
          steps: [
            {
              label: "Brukinsa (BTK)",
              value: 16127,
              kind: "base",
              display: "16,127",
              note: "72.6% of revenue (+28.7% YoY); Q3 hit RMB 9.42B with US single-quarter sales topping $1B for the first time.",
            },
            {
              label: "Tevimbra (PD-1)",
              value: 2984,
              kind: "add",
              display: "+2,984",
              note: "13.4% of revenue (+12.9% YoY); Q3 reached RMB 1.64B (+20.3%), anchoring solid-tumor cash flow.",
            },
            {
              label: "Amgen in-licensed",
              value: 2065,
              kind: "add",
              display: "+2,065",
              note: "9.3% of revenue (+19.6% YoY); Q3 RMB 1.13B, leveraging China commercial infrastructure.",
            },
            {
              label: "Other / new launches",
              value: 621,
              kind: "add",
              display: "+621",
              note: "Early ramp of Sonrotoclax (BCL2) & tarlatamab; brings product revenue to exactly RMB 21,797M.",
            },
            {
              label: "Collaboration & other",
              value: 423,
              kind: "add",
              display: "+423",
              note: "R&D collaboration and licensing amortization; closes the bridge to consolidated revenue with zero gap.",
            },
            {
              label: "H1 Total Revenue",
              value: 22220,
              kind: "total",
              display: "22,220",
              note: "Red-flag check: H1 GAAP net profit RMB 3.27B vs Adj. RMB 5.86B leaves a RMB 2.59B SBC/non-cash gap (11.7% of revenue).",
            },
          ],
        },
      },
    },
    {
      id: "leaders",
      released: true,
      layout: "sheet",
      source: "礼来/诺和/百济/恒瑞/药明康德 2026Q3 财报；药明生物 2025 年报及 2026 半年报",
      zh: {
        title: "2026Q3 全球与中国龙头排雷多维表",
        stance: "穿透表观净利幻觉：剥离一次性股权收益、拆开研发资本化与 SBC 吞噬",
        summary:
          "把全球双雄与中国四大标杆放进同一张买方多维表：不仅看增速，更把每一家的核心会计排雷锚点直接摆在台面上。",
        sheet: {
          caption: "全球与中国医药核心龙头 2026Q3 / H1 经营与会计排雷总表",
          kpis: [
            { label: "礼来 FY26 营收指引", value: "$910–920亿", note: "Q3 营收 $244亿 (+39%) 再度上调", tone: "good" },
            { label: "百济百悦泽 Q3 美国", value: ">$10亿/季", note: "全年指引三次上调至 463–470 亿", tone: "good" },
            { label: "恒瑞研发资本化率", value: "24.11%", note: "17.23亿资本化 ≈ 归母净利 24.9%", tone: "warn" },
            { label: "药明康德 Q1–Q3 扣非", value: "164.77亿", note: "+73.0%（已剔 31.08亿联营处置收益）", tone: "good" },
          ],
          headers: ["最新业绩（2026Q3 / H1）", "核心盈利与指引", "会计排雷 / 风险锚点", "组合角色"],
          rows: [
            {
              label: "礼来 Eli Lilly",
              sublabel: "LLY · 市值 $1.23–1.31 万亿",
              badge: "A类标杆",
              tone: "good",
              cells: [
                "Q3 营收 $244亿（+39%），净利 $65亿",
                "FY26 指引上调至 $910–920亿；Non-GAAP EPS $35–36",
                "估值溢价极高；紧盯口服 orforglipron 放量与产能爬坡",
                "A 类：10x 时代级标杆",
              ],
            },
            {
              label: "诺和诺德 Novo",
              sublabel: "NVO · 市值 ~$1,800 亿",
              badge: "C类修复",
              tone: "info",
              cells: [
                "Q3 经调整营收 792亿丹麦克朗（+4% CER）",
                "FY26 指引二度上调至 -2%—+2% CER；FCF 600–700亿克朗",
                "司美在中/印/墨/加到期；靠口服 Wegovy 企稳防守",
                "C 类：深度价值修复",
              ],
            },
            {
              label: "百济神州 BeOne",
              sublabel: "ONC / 06160 / 688235",
              badge: "A类核心",
              tone: "good",
              cells: [
                "Q1–Q3 营收 349.93亿（+26.8%）；Q3 127.74亿",
                "Q1–Q3 归母 60.55亿（+432%）；全年指引 463–470亿",
                "百悦泽占营收 ~73% 单品集中；H1 SBC 等差额 25.92亿（11.7%）",
                "A 类：中国唯一美国直销",
              ],
            },
            {
              label: "恒瑞医药",
              sublabel: "600276.SH / 01276.HK",
              badge: "B类排雷",
              tone: "warn",
              cells: [
                "Q1–Q3 营收 244.09亿（+5.3%）；创新药 138.71亿占 64.6%",
                "Q1–Q3 归母 69.23亿（+20.4%）；许可确认 27.81亿",
                "研发资本化率升至 24.11%（17.23亿）；H股募资 102.85亿摊薄",
                "B 类：现金牛 + BD 期权",
              ],
            },
            {
              label: "药明康德",
              sublabel: "603259.SH / 02359.HK",
              badge: "B类卖水",
              tone: "good",
              cells: [
                "Q1–Q3 营收 455.37亿（+38.6%，9个月超 25全年）",
                "归母 193.98亿（+60.6%）；扣非 164.77亿（+73.0%）",
                "含 31.08亿出售药明合联等一次性收益（占归母 15.1%）；盯防 OMB 清单",
                "B 类：高壁垒复杂分子",
              ],
            },
            {
              label: "药明生物",
              sublabel: "02269.HK",
              badge: "B类地缘",
              tone: "warn",
              cells: [
                "2025 收益 217.9亿（+16.7%）；2026H1 117.87亿（+18.4%）",
                "2026H1 IFRS 毛利率 46.2%；经调整归母约 33亿（+38.4%）",
                "未完成订单 $251亿、1,064 项目；但北美收入占 58.1% 面临地缘折价",
                "B 类：生物药 CDMO",
              ],
            },
          ],
          callout: {
            title: "排雷铁律：先还原口径，再谈估值",
            body: "恒瑞 24.11% 研发资本化、百济 11.7% SBC 差额、药明康德 31.08 亿联营股权处置、以及壳型 Biotech 一次性 BD 首付——四项会计口径不拉平，静态 PE 全部失真。",
            tone: "warn",
          },
        },
      },
      en: {
        title: "2026 Q3 global & China leader red-flag scorecard",
        stance: "Strip headline illusions: isolate one-off equity gains, R&D capitalization, and SBC dilution",
        summary:
          "Global leaders and China's four benchmarks side-by-side—putting accounting red flags directly next to growth and guidance.",
        sheet: {
          caption: "Global & China Pharma Leaders: 2026 Q3 / H1 Performance & Accounting Red Flags",
          kpis: [
            { label: "Lilly FY26 Revenue Guide", value: "$91–92B", note: "Q3 $24.4B (+39%), raised again", tone: "good" },
            { label: "BeOne Q3 US Brukinsa", value: ">$1B/qtr", note: "FY26 guide hiked 3rd time to RMB 46.3–47B", tone: "good" },
            { label: "Hengrui R&D Cap. Rate", value: "24.11%", note: "RMB 1.72B cap. ≈ 24.9% of net profit", tone: "warn" },
            { label: "WuXi AppTec 9M Core", value: "RMB 16.48B", note: "+73.0% YoY (ex-RMB 3.11B equity gain)", tone: "good" },
          ],
          headers: ["Latest Results (2026 Q3 / H1)", "Earnings & Guidance", "Accounting / Risk Anchor", "Portfolio Role"],
          rows: [
            {
              label: "Eli Lilly",
              sublabel: "LLY · Cap $1.23–1.31T",
              badge: "Class A",
              tone: "good",
              cells: [
                "Q3 rev $24.4B (+39%), net income $6.5B",
                "FY26 guide hiked to $91–92B; Non-GAAP EPS $35–36",
                "Rich multiple; watch oral orforglipron ramp & capacity",
                "Class A: 10× global standard",
              ],
            },
            {
              label: "Novo Nordisk",
              sublabel: "NVO · Cap ~$180B",
              badge: "Class C",
              tone: "info",
              cells: [
                "Q3 adj. sales DKK 79.2B (+4% CER)",
                "FY26 guide raised twice to -2%–+2% CER; FCF DKK 60–70B",
                "Sema expiry in CN/IN/MX/CA; oral Wegovy aids stabilization",
                "Class C: Deep-value repair",
              ],
            },
            {
              label: "BeOne Medicines",
              sublabel: "ONC / 06160 / 688235",
              badge: "Class A",
              tone: "good",
              cells: [
                "9M26 rev RMB 34.99B (+26.8%); Q3 RMB 12.77B",
                "9M26 net profit RMB 6.06B (+432%); FY26 guide RMB 46.3–47B",
                "Brukinsa ~73% concentration; H1 SBC/non-cash gap RMB 2.59B (11.7%)",
                "Class A: Only China US-direct",
              ],
            },
            {
              label: "Hengrui Pharma",
              sublabel: "600276.SH / 01276.HK",
              badge: "Class B",
              tone: "warn",
              cells: [
                "9M26 rev RMB 24.41B (+5.3%); innovative 64.6% of drug sales",
                "9M26 net profit RMB 6.92B (+20.4%); BD rev RMB 2.78B",
                "R&D cap. rate up to 24.11% (RMB 1.72B); RMB 10.29B H-share dilution",
                "Class B: Cash cow + BD option",
              ],
            },
            {
              label: "WuXi AppTec",
              sublabel: "603259.SH / 02359.HK",
              badge: "Class B",
              tone: "good",
              cells: [
                "9M26 rev RMB 45.54B (+38.6%, already above FY25)",
                "Net profit RMB 19.40B (+60.6%); Core RMB 16.48B (+73.0%)",
                "Includes RMB 3.11B WuXi XDC disposal gain (15.1%); watch OMB list",
                "Class B: Complex-mol shovels",
              ],
            },
            {
              label: "WuXi Biologics",
              sublabel: "02269.HK",
              badge: "Class B",
              tone: "warn",
              cells: [
                "FY25 rev RMB 21.79B (+16.7%); H1 2026 RMB 11.79B (+18.4%)",
                "H1 IFRS GM 46.2%; Adj. attr. profit ~RMB 3.3B (+38.4%)",
                "$25.1B backlog & 1,064 projects; 58.1% US rev carries geo discount",
                "Class B: Biologics CDMO",
              ],
            },
          ],
          callout: {
            title: "Red-flag discipline: normalize before pricing",
            body: "Hengrui's 24.11% R&D capitalization, BeOne's 11.7% SBC gap, WuXi AppTec's RMB 3.11B equity disposal gain, and shell Biotechs' one-off BD upfronts—skip any one and headline P/E misleads.",
            tone: "warn",
          },
        },
      },
    },
    {
      id: "cxo-stress",
      released: true,
      layout: "sheet",
      source: "FY2026 NDAA（P.L. 119-60）；美国财政部 COINS 拟议规则；药明系年报北美占比披露",
      zh: {
        title: "CXO 地缘压测：BIOSECURE 与北美营收三档冲击",
        stance: "北美占头部 CXO 收入 58%—65%，不赌消息面，直接用 -15% / -30% / -50% 三档量化 EPS 底线",
        summary:
          "BIOSECURE 已于 2025-12-18 随 FY2026 NDAA 生效，OMB 初始 BCCs 清单截止窗口就在 2026-12-18。重资产折旧与固定研发人力意味着一旦北美切单，利润跌幅将按 1.4×—1.6× 经营杠杆放大。",
        sheet: {
          caption: "中国头部 CXO 北美单一敏感市场三档地缘冲击测算（基准假设：北美占总营收 60%）",
          kpis: [
            { label: "北美营收敞口", value: "58%—65%", note: "如药明生物 2025 北美占 58.1%", tone: "warn" },
            { label: "OMB 清单截止日", value: "2026-12-18", note: "NDAA 生效满一年法定节点", tone: "bad" },
            { label: "固定成本经营杠杆", value: "1.4×—1.6×", note: "折旧与固定人工放大下滑弹性", tone: "warn" },
            { label: "COINS 纯授权边界", value: "纯 BD 豁免", note: "股权/NewCo 面临重点审查", tone: "neutral" },
          ],
          headers: ["北美营收冲击", "合并总营收变动", "归母净利/EPS 静态冲击", "估值与仓位应对"],
          rows: [
            {
              label: "轻度摩擦",
              sublabel: "存量豁免 + 新单放缓",
              badge: "可对冲",
              tone: "info",
              cells: [
                { text: "−15%", status: "good", tone: "neutral", progress: 85 },
                { text: "−9.0%", delta: "温和", deltaTone: "neutral", align: "right" },
                { text: "−13% 至 −15%", tone: "warn", align: "right" },
                "欧洲/非美订单 + 爱尔兰/新加坡基地对冲，恐慌杀估值可关注安全边际",
              ],
            },
            {
              label: "中度脱钩",
              sublabel: "联邦资助大客逐步切单",
              badge: "估值下移",
              tone: "warn",
              cells: [
                { text: "−30%", status: "warn", tone: "warn", progress: 70 },
                { text: "−18.0%", delta: "承压", deltaTone: "bad", align: "right" },
                { text: "−26% 至 −30%", tone: "warn", align: "right" },
                "估值中枢永久下移至 12—15× 制造业倍数，仅靠股息与回购托底",
              ],
            },
            {
              label: "极端封锁",
              sublabel: "列入 BCCs 且加速清退",
              badge: "止损红线",
              tone: "bad",
              cells: [
                { text: "−50%", status: "bad", tone: "bad", progress: 50 },
                { text: "−30.0%", delta: "断崖", deltaTone: "bad", align: "right" },
                { text: "−45% 至 −55%", tone: "bad", align: "right" },
                "产能利用率骤降引发资产减值，触发无条件止损回避、绝不博反弹",
              ],
            },
          ],
          callout: {
            title: "BIOSECURE vs COINS：看清两条法案的精确打击面",
            body: "BIOSECURE 盯的是“联邦资金供应链（CXO 制造）”；COINS 对外投资规则明确豁免“纯资产 License-out”，但把枪口对准“含股权/认股权证的 NewCo 与合资架构”。两类资产的地缘风险完全不同，切勿混为一谈。",
            tone: "warn",
          },
        },
        formula: {
          title: "CXO 地缘冲击 EPS 静态测算公式",
          expression: "ΔEPS% ≈ 北美营收占比 (60%) × 北美订单降幅 × 固定成本经营杠杆 (1.4×–1.6×)",
          variables: [
            { symbol: "60%", meaning: "头部 CXO 北美营收基准敞口（58%–65%）" },
            { symbol: "1.4×–1.6×", meaning: "重资产折旧与固定研发人力带来的负向经营杠杆" },
          ],
        },
      },
      en: {
        title: "CXO geopolitical stress test: BIOSECURE 3-tier US shock",
        stance: "With 58–65% of revenue in North America, replace headline guessing with -15% / -30% / -50% EPS math",
        summary:
          "BIOSECURE became law inside the FY2026 NDAA on Dec 18, 2025, with OMB's initial BCC list due Dec 18, 2026. Heavy fixed depreciation and staff amplify any US revenue drop by 1.4×–1.6× operating leverage.",
        sheet: {
          caption: "3-Tier North America Geopolitical Stress Test for Leading China CXOs (Base: 60% US revenue share)",
          kpis: [
            { label: "North America Exposure", value: "58%–65%", note: "e.g., WuXi Bio FY25 NA 58.1%", tone: "warn" },
            { label: "OMB List Deadline", value: "Dec 18, 2026", note: "1-year statutory NDAA cutoff", tone: "bad" },
            { label: "Operating De-leverage", value: "1.4×–1.6×", note: "Fixed depreciation amplifies EPS hit", tone: "warn" },
            { label: "COINS Rule Boundary", value: "Pure BD OK", note: "Equity/NewCos face Treasury review", tone: "neutral" },
          ],
          headers: ["US Revenue Shock", "Consolidated Rev.", "Net Profit / EPS Hit", "Valuation & Action"],
          rows: [
            {
              label: "Mild Friction",
              sublabel: "Grandfathered + slower wins",
              badge: "Manageable",
              tone: "info",
              cells: [
                { text: "−15%", status: "good", tone: "neutral", progress: 85 },
                { text: "−9.0%", delta: "Mild", deltaTone: "neutral", align: "right" },
                { text: "−13% to −15%", tone: "warn", align: "right" },
                "EU/non-US wins + Ireland/Singapore sites offset; panic sell-offs create value entry",
              ],
            },
            {
              label: "Mid Decoupling",
              sublabel: "Federally funded clients exit",
              badge: "De-rating",
              tone: "warn",
              cells: [
                { text: "−30%", status: "warn", tone: "warn", progress: 70 },
                { text: "−18.0%", delta: "Heavy", deltaTone: "bad", align: "right" },
                { text: "−26% to −30%", tone: "warn", align: "right" },
                "Multiple permanently resets to 12–15× manufacturing P/E; dividends/buybacks set floor",
              ],
            },
            {
              label: "Hard Cutoff",
              sublabel: "BCC listing + forced exit",
              badge: "Kill Switch",
              tone: "bad",
              cells: [
                { text: "−50%", status: "bad", tone: "bad", progress: 50 },
                { text: "−30.0%", delta: "Cliff", deltaTone: "bad", align: "right" },
                { text: "−45% to −55%", tone: "bad", align: "right" },
                "Utilization collapse triggers asset impairments; triggers unconditional exit—no bottom-fishing",
              ],
            },
          ],
          callout: {
            title: "BIOSECURE vs COINS: distinct targets",
            body: "BIOSECURE targets federally funded supply chains (CXOs); Treasury's COINS rule exempts pure asset license-outs while scrutinizing equity-backed NewCos. Price each risk separately.",
            tone: "warn",
          },
        },
        formula: {
          title: "Static EPS Stress-Test Formula",
          expression: "ΔEPS% ≈ US Revenue Share (60%) × US Order Drop × Operating Leverage (1.4×–1.6×)",
          variables: [
            { symbol: "60%", meaning: "Leading China CXO North America revenue share (58%–65%)" },
            { symbol: "1.4×–1.6×", meaning: "Fixed facility depreciation and R&D headcount de-leverage" },
          ],
        },
      },
    },
    {
      id: "modalities",
      released: true,
      layout: "diagram",
      source: "IQVIA Early Bird（2026-03）；礼来 Orna/Kelonia 收购公开披露；药明生物管线年报",
      zh: {
        title: "下一个十年双轨技术主线：工程化供给 vs 降维重构",
        stance: "中国在代谢供给侧与下一代 ADC 靠“1→10 工程化”全球领跑；在自免体内 CAR-T 则首次与全球同步起跑",
        summary:
          "避开同质化 me-too 与司美生物类似药价格战，未来五年最可能诞生超级牛股的两条技术演进主线清晰分化。",
        diagram: {
          mode: "flowchart",
          caption: "下一个十年医药双轨技术演进与价值捕获路径（2026—2030）",
          tracks: [
            {
              title: "轨道一：中国工程化优势主线（代谢下一代 + 双抗 ADC）",
              subtitle: "从 1 到 10 世界第一：比治疗窗、多靶点与多肽产能",
              tone: "core",
              steps: [
                {
                  step: "STEP 1",
                  title: "避开司美仿制红海",
                  badge: "防守排雷",
                  metric: "到期降价 ~80%",
                  note: "印度已演示到期当天 50 品牌混战；国内司美类似药权重归零。",
                },
                {
                  step: "STEP 2",
                  title: "下一代代谢 / 双抗 ADC",
                  badge: "工程化领跑",
                  metric: "252 ADC / 196 双多抗",
                  note: "切入口服 GLP-1、肌肉保护、双靶/三靶及拉开治疗窗的双抗/双载荷 ADC。",
                },
                {
                  step: "STEP 3",
                  title: "警惕海外 BD 买方市场",
                  badge: "定价权检验",
                  metric: "同靶点 <20 家在研",
                  note: "同靶点 8 家排队找 MNC 会把首付卷死；必须向一线适应症与 Co-Co 升级。",
                },
              ],
            },
            {
              title: "轨道二：范式跃迁主线（自免 TCE/体内 CAR-T + 核药基建）",
              subtitle: "把肿瘤重武器降维到千万级慢病，并用基建打赢核药",
              tone: "risk",
              steps: [
                {
                  step: "STEP 1",
                  title: "MNC 百亿美元卡位",
                  badge: "资本信号",
                  metric: "礼来累计 ~$100亿",
                  note: "2026 礼来接连收购 Orna（自免）与 Kelonia（肿瘤），体内 CAR-T 军备竞赛打响。",
                },
                {
                  step: "STEP 2",
                  title: "中国局部同步领跑",
                  badge: "早期期权",
                  metric: "免清淋 / 成本降 >50%",
                  note: "非病毒 LNP-mRNA 路径中国率先完成 SLE 人体验证；TCE 提供现货化门诊方案。",
                },
                {
                  step: "STEP 3",
                  title: "核药 RDC 基建决胜",
                  badge: "制造与冷链",
                  metric: "同位素 + 核药房网点",
                  note: "核药胜负不在分子原创，而在 Ac-225/Lu-177 自主产能与全国冷链核药房密度。",
                },
              ],
            },
          ],
          callout: {
            title: "仓位与证据等级匹配",
            body: "轨道一已进入业绩与三期读出兑现期，可按产品现金流与概率 rNPV 定价；轨道二（体内 CAR-T）截至 2026 年底人体样本量仍极小，必须按早期期权控制仓位，严禁按 DCF 追高。",
            tone: "tip",
          },
        },
      },
      en: {
        title: "Next-decade dual tech tracks: 1→10 engineering vs paradigm shifts",
        stance: "China leads globally in 1→10 engineering (next-gen metabolic & ADCs) and runs neck-and-neck in autoimmune in vivo CAR-T",
        summary:
          "Skip crowded me-too pipelines and semaglutide biosimilar price wars; two distinct technology tracks house the next decade's 10× candidates.",
        diagram: {
          mode: "flowchart",
          caption: "Dual-Track Pharma Modality Evolution & Value Capture (2026–2030)",
          tracks: [
            {
              title: "Track 1: China Engineering Edge (Next-Gen Metabolic & Bispecific ADCs)",
              subtitle: "World-class 1→10 execution: therapeutic index, multi-targets, peptide capacity",
              tone: "core",
              steps: [
                {
                  step: "STEP 1",
                  title: "Skip Sema Biosimilars",
                  badge: "Red-Ocean Filter",
                  metric: "~80% price drop",
                  note: "India proved day-one expiry triggers 50-brand deflation; assign near-zero weight onshore.",
                },
                {
                  step: "STEP 2",
                  title: "Next-Gen GLP-1 & ADCs",
                  badge: "Engineering Lead",
                  metric: "252 ADCs / 196 BsAbs",
                  note: "Focus on oral GLP-1, muscle preservation, dual/triple agonists, and wider-index bispecific ADCs.",
                },
                {
                  step: "STEP 3",
                  title: "Watch BD Buyer's Market",
                  badge: "Pricing Check",
                  metric: "<20 peers per target",
                  note: "Eight Chinese firms pitching the same target crushes upfronts; move to 1L settings & Co-Co.",
                },
              ],
            },
            {
              title: "Track 2: Paradigm Shifts (Autoimmune TCE / In Vivo CAR-T & RDC)",
              subtitle: "Deploying oncology weapons into tens-of-millions autoimmune markets plus isotope infra",
              tone: "risk",
              steps: [
                {
                  step: "STEP 1",
                  title: "$10B MNC Arms Race",
                  badge: "Capital Signal",
                  metric: "Lilly ~$10B committed",
                  note: "2026 acquisitions of Orna (autoimmune) and Kelonia (oncology) kick off in vivo CAR-T.",
                },
                {
                  step: "STEP 2",
                  title: "China Co-Leading Early",
                  badge: "Early Option",
                  metric: "No lymphodepletion",
                  note: "China posted global first-in-human non-viral LNP-mRNA SLE proofs; TCE offers off-the-shelf scale.",
                },
                {
                  step: "STEP 3",
                  title: "RDC Isotope Infrastructure",
                  badge: "Cold-Chain Moat",
                  metric: "Ac-225 / Lu-177",
                  note: "Radiopharma is won on domestic isotope capacity and nationwide nuclear-pharmacy density.",
                },
              ],
            },
          ],
          callout: {
            title: "Match position size to evidence grade",
            body: "Track 1 is entering Phase III and commercial delivery (price via rNPV); Track 2 (in vivo CAR-T) still has tiny human sample sizes as of late 2026—size strictly as call options, not DCF.",
            tone: "tip",
          },
        },
      },
    },
    {
      id: "mirrors",
      released: true,
      layout: "compare",
      source: "日本 MHLW 薬価改定文件；Pharmexcil / NITI Aayog（2026）；罗氏/诺和基金会年报",
      zh: {
        title: "国际镜鉴：为什么中国既不是日本，也不是印度",
        stance: "老龄化同时放大需求与压缩支付；中国真正的护城河是工程师密度与上游发酵极核，不是仿制药铺货机",
        summary:
          "拿瑞士/丹麦看“耐心资本”，拿日本看“通缩药价与杠杆出海”，拿印度看“全球药房的天花板”，就能精准锚定中国药企在全球价值链上的真实位置。",
        compare: {
          left: {
            name: "瑞士/丹麦 & 日本镜鉴（资本耐心 vs 支付通缩）",
            lines: [
              "瑞/丹四件套：早期专利窗口 + 化工溢出 + 基金会控股（扛 20 年无产出）+ 小国被迫全球化",
              "日本教训：1990 年代起药价改定成为三十年通缩机器，导致 Drug Loss 与本土研发萎缩",
              "老龄化悖论：日本 65+ 占比 ~29%、中国 ~22%，老龄化同时扩大需求与压缩医保分母",
              "武田警示：用百亿美元高杠杆并购（Shire）强行出海，换来多年还债与估值压制",
            ],
          },
          right: {
            name: "印度镜鉴 & 中国真实卡位（铺货机 vs 分子工程）",
            lines: [
              "印度 FY2026 出口约 $311亿（仅礼来营收指引三分之一），供给美国 ~40% 仿制药处方却利润极薄",
              "司美印度到期当天 50 品牌混战、降价 80%——证明仿制药执行力再强也逃不出通缩天花板",
              "上游极核不可替代：印度发酵类 API 仍 ~65%+ 依赖中国，PLI 补贴五年未能改写成本曲线",
              "中国正确出路：放弃仿制药铺货竞争，押注 ADC/双抗 1→10 分子工程、复杂分子 CDMO 与高壁垒制剂出海",
            ],
          },
        },
      },
      en: {
        title: "Global mirrors: why China is neither Japan nor India",
        stance: "Aging expands demand while squeezing payers; China's edge is molecule engineering and API cores, not generic shelf-fill",
        summary:
          "Switzerland/Denmark teach patient capital, Japan warns against deflationary pricing and debt-fueled M&A, and India defines the ceiling of a generic-export empire.",
        compare: {
          left: {
            name: "Swiss/Danish & Japan Mirrors (Patience vs Deflation)",
            lines: [
              "Swiss/Danish kit: early patent window + chem spillover + foundation control (20-yr horizon) + born global",
              "Japan warning: 30 years of biennial price cuts bred Drug Loss and hollowed domestic R&D",
              "Aging paradox: 65+ share ~29% in Japan, ~22% in China—aging grows scripts while shrinking payer capacity",
              "Takeda lesson: debt-heavy M&A (Shire) to escape domestic deflation left years of deleveraging drag",
            ],
          },
          right: {
            name: "India Mirror & China's Real Slot (Generics vs Engineering)",
            lines: [
              "India FY26 exports ~$31.1B (~1/3 of Lilly's guide), filling ~40% of US generic scripts at thin margins",
              "India sema day-one: ~50 brands and ~80% price collapse—world-class execution trapped in deflation",
              "Irreplaceable API core: India remains ~65%+ reliant on China fermentation APIs despite 5 years of PLI",
              "China's winning lane: skip generic price wars; double down on 1→10 ADC/bispecific engineering & complex CDMO",
            ],
          },
        },
      },
    },
    {
      id: "northstar",
      released: true,
      layout: "horizons",
      source: "全球医药产业深度调研（2026-12-03）第 13.1、13.7 节",
      zh: {
        title: "核心组合角色与产业链 10x 候选雷达",
        stance: "既用财务排雷守住“不亏大钱”，更用经营杠杆临界点与产业链雷达捕获 5—10 年复利机器",
        summary:
          "把医药资产按组合角色分层配置，并顺着物理供给瓶颈向产业链上下游延伸，提前布局尚未被充分定价的隐形冠军。",
        horizons: {
          caption: "医药长期复利组合三层配置与 10x 候选雷达（长期核心组合框架）",
          tiers: [
            {
              horizon: "B 类 · 压舱石现金牛",
              altitude: "稳健复利 / 严守排雷底线",
              title: "恒瑞医药 & 全球化 CXO（药明系）",
              vision: "高 ROE、强现金流与多管线/千级项目漏斗平抑单一分子成败风险，在估值错杀时提供左侧安全垫。",
              milestones: [
                "恒瑞：创新药占比已达 64.6%，但必须盯防研发资本化率（24.1%）与 BD 确认波动",
                "药明康德：剥离 31.08 亿股权收益后扣非主业仍 +73%，验证复杂分子硬壁垒",
                "药明生物：251 亿美元未完成订单，须持续以 2026-12-18 OMB 清单做地缘压测",
              ],
              unlock: "核心纪律：按扣非 FCF + 股东回报率定价，不把一次性 BD 收益外推成常年利润",
              tone: "near",
            },
            {
              horizon: "A 类 · 10x 时代级颠覆者",
              altitude: "经营杠杆黄金拐点 / 非对称赔率",
              title: "礼来、百济神州与下一代自免/双抗龙头",
              vision: "跨过“多年重研发亏损 → 全球放量毛利 85%—90%”的临界点，叠加多幕 S 曲线接力，跑出 5—10 年十倍市值。",
              milestones: [
                "五因子乘法满分 10 分，须 ≥8 分且单品峰值 ≥$50亿、自留价值 ≥50%、独占期 ≥7 年",
                "百济：百悦泽 Q3 美国首破 $10亿，下一棒看 BTK 降解剂（BGB-16673）与 BCL2 接力",
                "自免体内 CAR-T / 双抗 ADC：按临床头对头优效数据分步加仓，严控早期叙事溢价",
              ],
              unlock: "解锁前提：美国市场头对头优效数据 + 自建商业化或高权益 Co-Co + SBC 占比逐季收敛",
              tone: "mid",
            },
            {
              horizon: "产业链 10x 隐形雷达",
              altitude: "物理瓶颈 / 上游卡脖子替代",
              title: "核药同位素、多肽/LNP 递送与国产科学仪器",
              vision: "无论哪家终端药企赢下下一代分子大战，卖给全行业高转换成本物理瓶颈与耗材的上游龙头，具备更隐蔽的复利弹性。",
              milestones: [
                "核药（RDC）上游：Ac-225 / Lu-177 自主加速器产能 + 全国冷链核药房区域垄断网络",
                "多肽/核酸上游：固相合成填料介质、长效偶联辅料与肝外靶向 LNP 递送载体",
                "生命科学仪器与耗材：层析介质、培养基、一次性反应器借 China+N 产能出海替代",
              ],
              unlock: "观察信号：海外大客户验证通过、耗材复购占比突破 50%、毛利率维持 60%+ 护城河",
              tone: "far",
            },
          ],
        },
      },
      en: {
        title: "North Star portfolio roles & 10× supply-chain radar",
        stance: "Use accounting red flags to avoid big losses, and operating-leverage inflections to capture 10× compounders",
        summary:
          "Assign every pharma asset an explicit portfolio role (Class A/B/C) and scan upstream physical bottlenecks for underpriced compounders.",
        horizons: {
          caption: "Three-Tier Pharma Portfolio Architecture & 10× Adjacent Radar (Lens 11)",
          tiers: [
            {
              horizon: "Class B · Core Cash Cows",
              altitude: "Steady Compounding / Red-Flag Floor",
              title: "Hengrui & Global CXOs (WuXi)",
              vision: "High ROE, strong FCF, and deep pipelines/project funnels dampen single-drug binary risk and offer contrarian entry on macro dips.",
              milestones: [
                "Hengrui: innovative drugs hit 64.6% of sales, yet monitor 24.1% R&D cap. rate & BD lumpiness",
                "WuXi AppTec: core profit +73% ex-RMB 3.11B equity gain proves complex-molecule moat",
                "WuXi Bio: $25.1B backlog, gated by Dec 18, 2026 OMB BIOSECURE list stress test",
              ],
              unlock: "Discipline: value on core FCF + shareholder yield; never capitalize one-off BD upfronts",
              tone: "near",
            },
            {
              horizon: "Class A · 10× Disruptors",
              altitude: "Operating-Leverage Inflection",
              title: "Eli Lilly, BeOne & Next-Gen Autoimmune/ADC",
              vision: "Cross the threshold from heavy R&D burn to 85–90% gross-margin global ramp, stacked with multi-act S-curves.",
              milestones: [
                "Five-factor gate ≥8/10: peak ≥$5B, value capture ≥50%, exclusivity ≥7 years",
                "BeOne: Q3 US Brukinsa >$1B; next act hinges on BTK degrader (BGB-16673) & BCL2",
                "In vivo CAR-T / bispecific ADCs: scale strictly on head-to-head clinical proof, not hype",
              ],
              unlock: "Unlock: US head-to-head superiority + own commercial/Co-Co + converging SBC/revenue ratio",
              tone: "mid",
            },
            {
              horizon: "10× Supply-Chain Radar",
              altitude: "Physical Bottlenecks / Upstream Shovels",
              title: "RDC Isotopes, Peptide/LNP Media & Bio-Tools",
              vision: "Whoever wins the next modality race, upstream owners of high-switching-cost bottlenecks and consumables compound quietly.",
              milestones: [
                "Radiopharma infra: domestic Ac-225/Lu-177 accelerator supply + cold-chain nuclear pharmacies",
                "Peptide/oligo upstream: solid-phase synthesis resins, linkers, and extra-hepatic LNP delivery",
                "Life-science tools & consumables: chromatography resins, media, single-use reactors going global",
              ],
              unlock: "Signals: global MNC validation, >50% recurring consumables mix, sustained 60%+ gross margins",
              tone: "far",
            },
          ],
        },
      },
    },
    {
      id: "scenarios",
      released: true,
      layout: "scenarios",
      source: "全球医药产业深度调研（2026-12-03）第 19 章",
      zh: {
        title: "2026—2030 三情景推演与 止损红线",
        stance: "盯死四个自变量（美国药价、BD 结构、国内商保、地缘）与五条可量化无条件止损红线",
        summary:
          "无论宏观走入哪一种情景，三条底线都不变：① 国内 7% 分母养不出纯内销千亿超牛；② CXO 是行业 β 最优表达但须给地缘折价；③ 只有首付款是真现金，潜在总额不可按面值入模。",
        scenarios: {
          caption: "中国创新药与 CXO 板块 2026—2030 三情景估值标尺（锚定恒生医疗保健 PE 基准 ~30×）",
          cards: [
            {
              tag: "悲观情景 · 20%—25%",
              title: "MFN 法典化 + 地缘脱钩",
              headline: "恒生医疗 PE 回落 <20×",
              tone: "bear",
              range: {
                min: 14,
                max: 20,
                scaleMax: 60,
                baseline: 30,
                baselineLabel: "当前 ~30×",
                unit: "× PE",
              },
              metrics: [
                { label: "美国品牌药净价", value: "-15% 至 -25%" },
                { label: "年 License-out", value: "$500–700亿" },
                { label: "CXO 营收增速", value: "降至个位数" },
              ],
              premise: "MFN 通过国会立法永久化，BIOSECURE 触发深度切单或 COINS 全面封杀含股权出海，商保未起量。",
              verdict: "壳型 Biotech 大面积归零，仅极少数拥有美国直销或强现金流的龙头幸存。",
            },
            {
              tag: "基准情景 · 50%—55%",
              title: "分化兑现 · 结构升级",
              headline: "恒生医疗 PE 30—40×",
              tone: "base",
              range: {
                min: 30,
                max: 40,
                scaleMax: 60,
                baseline: 30,
                baselineLabel: "当前 ~30×",
                unit: "× PE",
              },
              metrics: [
                { label: "美国品牌药净价", value: "温和 -5%—-10%" },
                { label: "首付款占比", value: "升至 8%—12%" },
                { label: "CXO 营收增速", value: "10%—20%" },
              ],
              premise: "MFN 维持行政协议、BIOSECURE 缓冲温和、商保双目录逐年扩容，国内创新药峰值上移至 50—120 亿。",
              verdict: "3—5 家跑出 500—1,500 亿营收级全球化药企，板块由“预期修复”切换至“扣非业绩兑现”。",
            },
            {
              tag: "乐观情景 · 20%—25%",
              title: "多样本美国直销 + 商保破局",
              headline: "恒生医疗 PE 45—55×",
              tone: "bull",
              range: {
                min: 45,
                max: 55,
                scaleMax: 60,
                baseline: 30,
                baselineLabel: "当前 ~30×",
                unit: "× PE",
              },
              metrics: [
                { label: "年 License-out", value: "突破 $2,000亿" },
                { label: "国内单品峰值", value: "上探 150亿+" },
                { label: "CXO 营收增速", value: "20%—30%" },
              ],
              premise: "MFN 立法受阻、中美临床数据互认改善，出现第 2、3 个百济级美国自主上市商业化样本，商保成为真正第二支付方。",
              verdict: "诞生 2—3 家市值超 5,000 亿人民币的全球化制药巨头，中国医药资产进入全球核心配置。",
            },
          ],
          gauges: {
            title: "买方无条件止损证伪红线（触发即推翻原假设）",
            items: [
              {
                index: "01",
                label: "百济美国增速红线",
                signal: "百悦泽美国季度同比连续两季 <15%，或 BTK 降解剂/BCL2 关键临床失败且 SBC 占比未收敛 → 降级为 B 类估值。",
              },
              {
                index: "02",
                label: "BD 质量与资本化红线",
                signal: "COINS 终版全面封杀 NewCo 且行业首付占比连两季 <4%；或恒瑞研发资本化率 >30% 伴随减值 → 剥离期权按费用化重算 PE。",
              },
              {
                index: "03",
                label: "CXO 地缘切单红线",
                signal: "2026-12-18 OMB 清单触发严格限制且北美在手/新签订单同比转负 >15% → 无条件止损回避，绝不博反弹。",
              },
              {
                index: "04",
                label: "国内商保兑现红线",
                signal: "2027 年商保创新药目录实际商保赔付占创新药总盘仍 <5% → 证伪“第二支付方”，下修纯内销峰值假设。",
              },
              {
                index: "05",
                label: "美国利润池系统红线",
                signal: "MFN 经国会法典化（不可逆）且导致美国品牌药净价中枢下移 >15% → 系统性下调全球医药估值中枢 20%—30%。",
              },
            ],
          },
        },
      },
      en: {
        title: "2026–2030 scenarios & Kill Switch guardrails",
        stance: "Track four independent variables (US pricing, BD structure, China commercial pay, geopolitics) plus five hard Kill Switches",
        summary:
          "Three truths hold across every scenario: China's ~7% health-spend ceiling cannot mint domestic-only mega-caps; CXOs are the cleanest industry beta with a geopolitical discount; only upfront cash is real.",
        scenarios: {
          caption: "China Innovative Pharma & CXO 2026–2030 Valuation Ruler (Hang Seng Healthcare P/E baseline ~30×)",
          cards: [
            {
              tag: "Bear · 20%–25%",
              title: "Codified MFN + Hard Decoupling",
              headline: "HS Healthcare P/E <20×",
              tone: "bear",
              range: {
                min: 14,
                max: 20,
                scaleMax: 60,
                baseline: 30,
                baselineLabel: "Now ~30×",
                unit: "× P/E",
              },
              metrics: [
                { label: "US net drug prices", value: "-15% to -25%" },
                { label: "Annual license-out", value: "$50–70B" },
                { label: "CXO rev growth", value: "Single-digit" },
              ],
              premise: "MFN becomes permanent statute, BIOSECURE drives deep order exits or COINS blocks NewCos, commercial insurance stalls.",
              verdict: "Shell Biotechs wipe out; only a handful of US-direct or cash-rich leaders survive.",
            },
            {
              tag: "Base · 50%–55%",
              title: "Divergence & Core Delivery",
              headline: "HS Healthcare P/E 30–40×",
              tone: "base",
              range: {
                min: 30,
                max: 40,
                scaleMax: 60,
                baseline: 30,
                baselineLabel: "Now ~30×",
                unit: "× P/E",
              },
              metrics: [
                { label: "US net drug prices", value: "Mild -5% to -10%" },
                { label: "Upfront share", value: "Rises to 8%–12%" },
                { label: "CXO rev growth", value: "10%–20%" },
              ],
              premise: "MFN stays executive-only, BIOSECURE stays measured, China dual lists expand domestic peaks to RMB 5–12B.",
              verdict: "3–5 firms scale to RMB 50–150B revenue; sector shifts from multiple repair to core earnings delivery.",
            },
            {
              tag: "Bull · 20%–25%",
              title: "Multi-Sample US Direct + Commercial Pay",
              headline: "HS Healthcare P/E 45–55×",
              tone: "bull",
              range: {
                min: 45,
                max: 55,
                scaleMax: 60,
                baseline: 30,
                baselineLabel: "Now ~30×",
                unit: "× P/E",
              },
              metrics: [
                { label: "Annual license-out", value: ">$200B" },
                { label: "Domestic peak", value: "RMB 15B+" },
                { label: "CXO rev growth", value: "20%–30%" },
              ],
              premise: "MFN legislation stalls, 2nd and 3rd China firms launch directly in the US, and commercial insurance becomes a true second payer.",
              verdict: "2–3 global Chinese pharma giants top RMB 500B market cap and enter global core allocations.",
            },
          ],
          gauges: {
            title: "Buy-side unconditional Kill Switches (trigger = thesis broken)",
            items: [
              {
                index: "01",
                label: "BeOne US growth line",
                signal: "Brukinsa US YoY <15% for two quarters, or BTK degrader/BCL2 fails while SBC stays elevated → downgrade to Class B.",
              },
              {
                index: "02",
                label: "BD quality & cap. line",
                signal: "Final COINS blocks NewCos with upfront share <4% for 2 quarters; or Hengrui R&D cap. >30% with write-downs → strip options.",
              },
              {
                index: "03",
                label: "CXO US order cutoff",
                signal: "Dec 18, 2026 OMB list triggers strict bans and US backlog/new orders drop >15% YoY → exit unconditionally.",
              },
              {
                index: "04",
                label: "Commercial-pay reality",
                signal: "2027 commercial-insurance payouts remain <5% of total innovative-drug spend → cut domestic peak assumptions.",
              },
              {
                index: "05",
                label: "US profit-pool floor",
                signal: "MFN codified into permanent law cutting US net brand prices >15% → reset global pharma multiples down 20–30%.",
              },
            ],
          },
        },
      },
    },
  ],
};
