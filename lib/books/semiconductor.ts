import type { Book } from "../types";

export const semiconductorBook: Book = {
  id: "semiconductor",
  shelf: "industry",
  updated: "2026-12-03",
  frame: {
    zh: {
      title: "2026年底读中国半导体，先抓这三问",
      points: [
        "外部底线变了：11月 BIS 封堵东南亚远程租卡，大厂 2027 预算正从“试探”转向“真搬家”。",
        "主线变了：从单一上游设备材料，升级为「国产 AI 算力 + 昇腾超节点」与「制造/HBM/设备」双主线共振。",
        "什么会证伪：2027Q1 大厂招标不及预期、中芯 CapEx/毛利率拐头、或次新 GPU 解禁与情绪过热。",
      ],
    },
    en: {
      title: "Three questions for China semis in late 2026",
      points: [
        "The external line moved: Nov BIS rules closed SE Asia cloud rental, pushing 2027 Big Tech budgets onshore.",
        "The theme upgraded: from upstream tools alone to dual tracks—domestic AI compute/SuperPoDs plus fabs, HBM, and tools.",
        "What falsifies: soft Q1 2027 domestic tenders, SMIC capex/margin roll-over, or crowded unlocks in newly listed GPUs.",
      ],
    },
  },
  zh: {
    title: "中国半导体：国产替代与国产算力",
    stance: "海外租卡被一刀切后，从“备胎逻辑”进入“双主线业绩兑现期”",
    blurb:
      "基准日 2026-12-03。用时间线、飞书风架构图、2026三季报横评多维表、双轨流程图与证伪红线，拆透 BIS 禁令、大厂 2027 预算搬家、华为昇腾超节点、国产 HBM 与 ETF 实操组合。",
  },
  en: {
    title: "China Semis: Localization & Domestic Compute",
    stance: "With offshore GPU rental cut off, domestic semis move from backup plan to dual-track delivery",
    blurb:
      "As of 2026-12-03. Timelines, architecture maps, 2026 Q3 leader scorecards, SuperPoD & HBM flowcharts, Kill Switches, and an A-share ETF playbook.",
  },
  chapters: [
    {
      id: "shock",
      released: true,
      layout: "timeline",
      source: "BIS 2026-11-16 远程算力暂行最终规则；美国国会 2026-12-01/03 听证；路透社 2026-11/12 报道",
      zh: {
        title: "2026年底美国芯片动荡：为什么“中间路线”彻底死了",
        stance: "丑闻只是引信，本质是华盛顿把 AI 算力改造成准军工资产、并用法律锁死出口禁令",
        summary:
          "2026年11月至12月初，美国中期选举民主党掌权、黄仁勋闪电离职与11天复职、BIS 封堵海外远程租卡以及国会近 12 小时宣誓听证接连引爆。对英伟达与 AMD 是合规折价，对中国大厂则是彻底放弃海外绕道幻想的发令枪。",
        timeline: [
          {
            when: "2026.11 上旬",
            what: "美国中期选举落幕，民主党拿下国会主导权；两党鹰派加速推动将 AI OVERWATCH Act 挂钩国防授权法案（NDAA），压缩白宫放松管制的自由裁量权。",
          },
          {
            when: "2026.11.12",
            what: "英伟达 CEO 黄仁勋因个人风波及关联人士（新加坡 Megaspeed 前高管 Alice Huang）涉国安争议突然辞职，英伟达创下 2008 年以来最差单周表现。",
          },
          {
            when: "2026.11.16（19日生效）",
            what: "美国商务部（BIS）发布远程算力出口管制新规：海外数据中心向中国实体提供超 1,200 万 TPP（约 750 张 H100 或 330 张 B200）算力须申请许可，现有租约仅留 90 天清理窗口；新加坡、马来、印尼、泰国、巴西被列为高转运风险区。",
          },
          {
            when: "2026.11.23",
            what: "在白宫沟通（副总统万斯致电董事会）与股东声援下，英伟达董事会全票迎回黄仁勋复职；公司被迫向非美云厂商推行 Fleet Intelligence 硬件定位追踪。",
          },
          {
            when: "2026.12.01 & 12.03",
            what: "黄仁勋接受众议院近 12 小时闭门宣誓听证（首次改口承认看到芯片走私流入中国报告，被批“故意视而不见”）并出席参议院银行委员会公开听证；SOX 当日超跌反弹 4.7%，但华尔街持续计提监管折价。",
          },
          {
            when: "2026.12 上旬",
            what: "路透披露腾讯（原 300 亿预算拟分流高达一半）、字节、阿里重估 2027 算力预算转向国产；DeepSeek 开源昇腾生产级推理代码（DeepInfer），国内半导体在 11.27 稳市政策底后迎来基本面共振反弹。",
          },
        ],
      },
      en: {
        title: "Late-2026 U.S. chip shock: why the middle ground died",
        stance: "The scandal was the spark; the substance is turning AI compute into a quasi-defense asset locked by statute",
        summary:
          "Between Nov and early Dec 2026, a Democratic Congress, Jensen Huang's 11-day exit/return, BIS's remote-cloud ban, and a 12-hour House deposition hit in sequence—adding a regulatory discount to NVDA/AMD while forcing Chinese hyperscalers to abandon offshore rental workarounds.",
        timeline: [
          {
            when: "Early Nov 2026",
            what: "Democrats win congressional control in U.S. midterms; bipartisan hawks push to attach the AI OVERWATCH Act to the NDAA to curb executive discretion on chip exports.",
          },
          {
            when: "Nov 12, 2026",
            what: "Nvidia CEO Jensen Huang abruptly resigns amid personal misconduct and national-security probes tied to Singapore cloud firm Megaspeed, sparking Nvidia's worst week since 2008.",
          },
          {
            when: "Nov 16 (eff. Nov 19)",
            what: "BIS issues the Remote Access IFR: overseas data centers supplying >12M TPP (~750 H100s or ~330 B200s) to China-linked entities need licenses, with a 90-day wind-down window; Singapore, Malaysia, Indonesia, Thailand, and Brazil flagged as diversion hubs.",
          },
          {
            when: "Nov 23, 2026",
            what: "After White House outreach (VP Vance calling the board) and investor backing, Nvidia's board unanimously reinstates Huang; Nvidia mandates Fleet Intelligence GPU location tracking for non-U.S. neoclouds.",
          },
          {
            when: "Dec 1 & Dec 3, 2026",
            what: "Huang sits for a ~12-hour closed-door House deposition—acknowledging under oath reports of chip smuggling to China—and faces Senate Banking hearings. SOX rallies 4.7% on relief, yet a lasting regulatory discount remains.",
          },
          {
            when: "Early Dec 2026",
            what: "Reuters reports Tencent (up to half of its RMB 30B+ 2027 Nvidia budget), ByteDance, and Alibaba are shifting 2027 spend onshore; DeepSeek open-sources DeepInfer for Ascend 950DT, catalyzing China's semiconductor rebound.",
          },
        ],
      },
    },
    {
      id: "chain",
      released: true,
      layout: "diagram",
      source: "A 股半导体国产替代与国产算力深度调研（2026-12-03）§三、§四",
      zh: {
        title: "双主线全景：AI 算力超节点 + 上游卖铲人",
        stance: "2026年底不再是单一上游设备逻辑，而是下游算力/超节点与上游制造/HBM/设备的双主线共振",
        summary:
          "大厂数百亿预算回流后，行业核心矛盾从“有没有需求”变成“能不能造出来、连得上”。看懂下面四层泳道，就能分清每家公司赚的是扩产的钱、算力订单的钱，还是单柜价值量跃升的钱。",
        diagram: {
          mode: "architecture",
          caption: "中国半导体与国产算力四层架构图（2026-12-03）",
          groups: [
            {
              title: "需求端与硬指标锚点",
              subtitle: "预算搬家 + 政策刚需",
              tone: "capital",
              nodes: [
                {
                  title: "互联网大厂 2027 预算",
                  badge: "刚性转单",
                  metric: "腾讯 300 亿拟分流高达一半",
                  note: "BIS 封堵东南亚租卡后，腾讯/字节/阿里把海外预算系统性切向国产卡与自研芯片。",
                },
                {
                  title: "国资智算与运营商集采",
                  badge: "硬指标",
                  metric: "国产化率 50%–70%",
                  note: "与立项审批、能耗 PUE 批复及财政补贴直接挂钩，锁定政企与运营商万卡大单。",
                },
              ],
            },
            {
              title: "芯片主链条（谁设计 / 谁制造 / 谁封装）",
              subtitle: "下游弹性 + 产能瓶颈",
              tone: "core",
              nodes: [
                {
                  title: "AI 算力芯片设计",
                  badge: "弹性最大",
                  metric: "国产 GPU 四小龙全上市",
                  note: "华为昇腾 + 寒武纪 + 海光 + 燧原/摩尔线程/沐曦/壁仞，全面进入商业化复购淘汰赛。",
                },
                {
                  title: "晶圆制造（Foundry）",
                  badge: "绝对瓶颈",
                  metric: "中芯 Q3 毛利率 29.9%",
                  note: "中芯国际与华虹公司是产能基石，先进制程良率直接决定全行业国产 AI 芯片出货上限。",
                },
                {
                  title: "先进封装与高端载板",
                  badge: "迂回破局",
                  metric: "2.5D/3D + W2W 混合键合",
                  note: "长电/通富承接先进封装，深南电路/兴森科技提供高阶 PCB 与 IC 封装基板。",
                },
              ],
            },
            {
              title: "上游“卖铲人”（高壁垒 / 低国产化率）",
              subtitle: "不赌单一芯片赢家",
              tone: "growth",
              nodes: [
                {
                  title: "前道设备与精密零部件",
                  badge: "确定性高",
                  metric: "大基金三期 3,440 亿输血",
                  note: "北方华创、中微、拓荆、华海清科、中科飞测及富创精密，吃全行业扩产与去美化红利。",
                },
                {
                  title: "材料与 EDA/IP 工具",
                  badge: "长坡厚雪",
                  metric: "高端光刻胶/EDA 仍低位",
                  note: "沪硅、立昂微、天岳先进、雅克、鼎龙持续耗材放量；华大九天（301269）领跑国产 EDA。",
                },
              ],
            },
            {
              title: "2026 新增增量层：超节点配套 + 国产 HBM",
              subtitle: "最容易出预期差",
              tone: "risk",
              nodes: [
                {
                  title: "昇腾超节点（SuperPoD）硬件",
                  badge: "单柜价值量跃升",
                  metric: "Hi-ONE NPO + 全液冷",
                  note: "以集群互联换单卡差距，放大光模块/NPO、高速铜缆（华丰）、液冷（英维克）与高密电源需求。",
                },
                {
                  title: "国产存储与 HBM 破局",
                  badge: "攻克内存墙",
                  metric: "长鑫 HBM3E 冲刺 2027 量产",
                  note: "长鑫 DRAM 份额全球第四 + 长江存储 Xtacking 混合键合协同，拉动封测与键合设备。",
                },
              ],
            },
          ],
          relations: [
            { from: "需求端硬指标", to: "AI 算力芯片", label: "50%–70% 集采 + 大厂预算搬家", tone: "good" },
            { from: "AI 算力芯片", to: "晶圆制造与封装", label: "订单回流考验先进制程与 HBM 供给", tone: "warn" },
            { from: "晶圆制造与封装", to: "上游设备/材料", label: "扩产 CapEx 转化为持续设备与耗材订单", tone: "good" },
            { from: "单卡制程受限", to: "超节点配套层", label: "以规模与光铜互联换算力密度", tone: "neutral" },
          ],
          callout: {
            title: "买方核心结论",
            body: "过去只买上游设备就能赢；2026年底必须用“双主线视角”看半导体：下游看谁跨过大厂工程硬指标拿到万卡复购，上游看谁卡在先进制造、HBM 封装与高壁垒设备瓶颈上。",
            tone: "tip",
          },
        },
        deepDives: [
          {
            tag: "国产化率天花板",
            prompt: "点开看真相：大厂预算真搬家后，为什么说“钱能转、产能难转”？国产化率天花板卡在哪？",
            summary: "核心结论：需求端已经被 50%–70% 硬指标和 BIS 禁令彻底打开，但真正卡死国产 AI 芯片放量上限的不是“没订单”，而是先进制程良率、高端光刻胶/EDA 以及国产 HBM 内存墙三道物理关卡。",
            points: [
              {
                label: "需求已不是问题：预算搬家 + 国资硬指标双托底",
                value: "国资集采 50%–70% ｜ 腾讯 300 亿拟分流高达一半",
                text: "海外租卡被一刀切后，互联网大厂与运营商的国产算力采购从“买几百张测试”变成“万卡集群刚需”。",
              },
              {
                label: "真实天花板在供给端：先进制造良率 + 国产 HBM 带宽",
                value: "中芯 Q3 毛利率 29.9% ｜ 长鑫 HBM3E 冲刺 2027",
                text: "先进光刻受限意味着全行业国产 AI 芯片总出货量受制于国内晶圆厂先进制程良率与 HBM 堆叠产能，这也是华为用超节点互联迂回破局的根本原因。",
              },
            ],
          },
        ],
      },
      en: {
        title: "Dual-track map: AI SuperPoDs + upstream shovels",
        stance: "Late 2026 is no longer just an upstream-tools trade—AI compute/SuperPoDs and fabs/HBM/tools are resonating together",
        summary:
          "As billions in Big Tech budgets shift onshore, the core question flips from 'is there demand?' to 'who can fab, package, and interconnect at scale?' These four swimlanes separate capex beneficiaries from compute-order winners.",
        diagram: {
          mode: "architecture",
          caption: "China Semiconductor & Domestic Compute 4-Layer Architecture (2026-12-03)",
          groups: [
            {
              title: "Demand & Hard Quotas",
              subtitle: "Budget shift + policy floor",
              tone: "capital",
              nodes: [
                {
                  title: "Big Tech 2027 Budgets",
                  badge: "Forced Shift",
                  metric: "Tencent eyeing up to 50% of RMB 30B+",
                  note: "After BIS cut off SE Asia GPU rental, Tencent, ByteDance, and Alibaba are reallocating budgets to domestic silicon.",
                },
                {
                  title: "State AIDC & Telco Tenders",
                  badge: "Hard Quota",
                  metric: "50%–70% Localization",
                  note: "Tied directly to PUE power permits, project approvals, and fiscal subsidies for 10k-GPU clusters.",
                },
              ],
            },
            {
              title: "Core Silicon Chain (Design / Fab / OSAT)",
              subtitle: "Downstream torque + supply ceiling",
              tone: "core",
              nodes: [
                {
                  title: "AI Compute Fabless",
                  badge: "Highest Torque",
                  metric: "All 4 GPU Dragons Listed",
                  note: "Huawei Ascend, Cambricon, Hygon, Enflame, Moore Threads, MetaX, and Biren enter commercial scale-up.",
                },
                {
                  title: "Wafer Foundry",
                  badge: "True Bottleneck",
                  metric: "SMIC Q3 GM 29.9%",
                  note: "SMIC and Hua Hong anchor domestic capacity; leading-edge yield caps total domestic AI chip output.",
                },
                {
                  title: "Advanced Packaging & Substrates",
                  badge: "Detour Lever",
                  metric: "2.5D/3D + W2W Bonding",
                  note: "JCET and TFME scale advanced packaging; Shennan Circuits and Fastprint supply high-layer PCBs and IC substrates.",
                },
              ],
            },
            {
              title: "Upstream Shovels (High Moat / Low Localization)",
              subtitle: "No single-chip winner bet",
              tone: "growth",
              nodes: [
                {
                  title: "WFE & Precision Parts",
                  badge: "High Certainty",
                  metric: "Big Fund III RMB 344B",
                  note: "NAURA, AMEC, Piotech, Hwatsing, Skyverse, and Fortune Precision ride industry-wide fab expansion.",
                },
                {
                  title: "Materials & EDA/IP",
                  badge: "Long Slope",
                  metric: "ArF Resist / EDA Still Low",
                  note: "NSIG, Lion, SICC, Yoke, and Dinglong enjoy recurring consumable demand; Empyrean (301269) leads domestic EDA.",
                },
              ],
            },
            {
              title: "2026 New Alpha: SuperPoD Hardware + Domestic HBM",
              subtitle: "Highest expectations gap",
              tone: "risk",
              nodes: [
                {
                  title: "Ascend SuperPoD Interconnect & Cooling",
                  badge: "Rack Content Up",
                  metric: "Hi-ONE NPO + Full Liquid",
                  note: "System scale offsets single-die gaps, lifting optical/NPO, copper connectors (Huafeng), liquid cooling (Envicool), and high-density power.",
                },
                {
                  title: "Domestic Memory & HBM",
                  badge: "Memory Wall",
                  metric: "CXMT HBM3E Targeting 2027",
                  note: "CXMT (#4 global DRAM) plus YMTC Xtacking hybrid-bonding synergy drive packaging and bonding-tool demand.",
                },
              ],
            },
          ],
          relations: [
            { from: "Demand & Quotas", to: "AI Compute Fabless", label: "50%–70% tenders + Big Tech budget shift", tone: "good" },
            { from: "AI Compute Fabless", to: "Foundry & OSAT", label: "Onshore orders test fab yield & HBM supply", tone: "warn" },
            { from: "Foundry & OSAT", to: "Upstream Shovels", label: "Fab capex converts into tool & material orders", tone: "good" },
            { from: "Single-Die Limits", to: "SuperPoD Hardware", label: "Cluster scale & interconnect offset process gap", tone: "neutral" },
          ],
          callout: {
            title: "Buy-side takeaway",
            body: "Buying upstream tools alone worked in 2023–24; in late 2026 you need both lenses—downstream winners passing Big Tech engineering gates, and upstream bottlenecks in fabs, HBM packaging, and WFE.",
            tone: "tip",
          },
        },
      },
    },
    {
      id: "policy",
      released: true,
      layout: "sheet",
      source: "央行 2026 科创再贷款；财政部/发改委年度集成电路清单；大基金三期；路透社 2026-11/12 调研",
      zh: {
        title: "中国“政策市 + 银行金融”硬托底与大厂四条生死线",
        stance: "国家用信用锁死了头部企业“不会缺钱倒下”的底线，大厂用四条工程硬指标筛出真赢家",
        summary:
          "半导体极度烧钱且周期长。2026年国家已搭出“央行低息再贷款 + 财政贴息 + 国有大行 AIC 股权直投 + 大基金三期 + 财税清单”全生命周期托底，而互联网大厂则用四条技术硬指标决定百亿预算到底给谁。",
        sheet: {
          caption: "政策/银行金融托底工具与大厂工程硬指标总表（2026-12-03）",
          kpis: [
            { label: "国资智算硬指标", value: "50%–70%", note: "与审批/PUE/补贴挂钩", tone: "good" },
            { label: "大基金三期", value: "3,440 亿", note: "定向设备/封装/HBM", tone: "good" },
            { label: "央行科创再贷款", value: "1.2–1.4 万亿", note: "首纳 AI/GPU + 1.5% 贴息", tone: "good" },
            { label: "大厂预算转单", value: "高达 50%", note: "腾讯 300 亿预算拟分流", tone: "warn" },
          ],
          headers: ["核心量化内容", "执行机制与约束", "最直接受益环节", "战略意义"],
          rows: [
            {
              label: "智算与信创采购硬指标",
              sublabel: "政府 / 运营商",
              badge: "L3 硬指标",
              tone: "good",
              cells: [
                "国资/运营商看齐 70%，商业补贴智算约 50%",
                "与项目立项、电力/PUE 批复及算力券直接挂钩",
                "海光信息、华为昇腾整机链、国产 AI 芯片",
                "需求端最硬的底盘",
              ],
            },
            {
              label: "央行科创再贷款 + 贴息",
              sublabel: "货币政策工具",
              badge: "低息输血",
              tone: "good",
              cells: [
                "总额度扩容至 1.2–1.4 万亿元，中央财政贴息约 1.5%",
                "2026 首次明确纳入 AI 软硬件（GPU/算力）采购；看专利与研发占比放贷",
                "晶圆厂扩产、智算中心建设、高研发民营芯片厂",
                "大幅压低融资成本",
              ],
            },
            {
              label: "国有大行 AIC 股权直投",
              sublabel: "工农中建交",
              badge: "耐心资本",
              tone: "info",
              cells: [
                "试点扩容，银行系资金抱团直投一级硬科技股权",
                "打破“银行只能放贷不能投股”的旧局限，现身长鑫、中芯系股东名单",
                "重资产晶圆制造、国产存储与先进封装龙头",
                "补齐 10 年周期股权资金",
              ],
            },
            {
              label: "大基金三期 + 财税清单",
              sublabel: "财政与资本市场",
              badge: "减税+绿色通道",
              tone: "good",
              cells: [
                "3,440 亿大基金 + 所得税两免三减半/15% + 增值税加计抵减",
                "科创板包容未盈利硬科技上市 + “并购六条” + 债券市场科技板",
                "清单内头部制造/设备/材料厂及国产 GPU 次新股",
                "锁死头部企业现金流底线",
              ],
            },
            {
              label: "大厂工程四条生死线",
              sublabel: "腾讯 / 字节 / 阿里",
              badge: "商业化门槛",
              tone: "warn",
              cells: [
                "①每百万Token成本 ②CUDA/模型迁移成本 ③万卡MFU稳定性 ④季度稳定交付量",
                "过不了四关只能做小规模测试，拿不到核心生产集群万卡复购大单",
                "华为昇腾（全能）、寒武纪（字节）、燧原（腾讯）、海光（政企+云）",
                "决定 2027 真正赢家",
              ],
            },
          ],
          callout: {
            title: "警惕政策红利的马太效应",
            body: "国家清单、银行白名单与大厂工程门槛高度向头部集中。缺乏核心技术、拿不到先进制程产能配额的小厂不仅吃不到红利，反而在“并购六条”与行业洗牌中加速出清。",
            tone: "warn",
          },
        },
      },
      en: {
        title: "China's policy & bank floor vs. Big Tech's four gates",
        stance: "State credit puts a floor under top firms' survival; Big Tech's four engineering gates pick the real winners",
        summary:
          "Semiconductors burn cash over decade-long cycles. By late 2026, China built a full-lifecycle financial shield—PBOC relending, fiscal subsidies, state-bank AIC equity, Big Fund III, and tax lists—while hyperscalers enforce four strict engineering gates.",
        sheet: {
          caption: "State/Bank Financial Shield & Big Tech Engineering Thresholds (2026-12-03)",
          kpis: [
            { label: "State AIDC Quota", value: "50%–70%", note: "Tied to PUE & subsidies", tone: "good" },
            { label: "Big Fund Phase III", value: "RMB 344B", note: "WFE / packaging / HBM", tone: "good" },
            { label: "PBOC Relending", value: "RMB 1.2–1.4T", note: "Adds AI/GPU + 1.5% subsidy", tone: "good" },
            { label: "Big Tech Realloc.", value: "Up to 50%", note: "Of Tencent's RMB 30B+ plan", tone: "warn" },
          ],
          headers: ["Core Quantitative Terms", "Enforcement & Mechanism", "Primary Beneficiaries", "Strategic Role"],
          rows: [
            {
              label: "AIDC & Xinchuang Quotas",
              sublabel: "State / Telcos",
              badge: "L3 Hard Quota",
              tone: "good",
              cells: [
                "~70% for gov/SOE/telco tenders; ~50% for subsidized commercial AIDCs",
                "Linked directly to project approval, PUE power permits, and compute vouchers",
                "Hygon, Huawei Ascend server chain, domestic AI chips",
                "Hardest demand floor",
              ],
            },
            {
              label: "PBOC Relending + Subsidy",
              sublabel: "Monetary Tool",
              badge: "Cheap Credit",
              tone: "good",
              cells: [
                "Expanded to RMB 1.2–1.4T, paired with ~1.5% central fiscal interest subsidy",
                "First time AI software/hardware (GPUs) explicitly included; patent & R&D-based credit",
                "Fab expansion, AIDC builds, high-R&D private chipmakers",
                "Slashes funding costs",
              ],
            },
            {
              label: "Big-5 Bank AIC Equity",
              sublabel: "Patient Capital",
              badge: "Direct Equity",
              tone: "info",
              cells: [
                "Expanded pilot lets state-bank AICs co-invest directly in hard-tech equity",
                "Breaks debt-only limits; AICs now sit on cap tables of CXMT & SMIC-linked fabs",
                "Capital-intensive foundries, domestic memory, advanced packaging",
                "Fills 10-year equity gap",
              ],
            },
            {
              label: "Big Fund III + Tax Lists",
              sublabel: "Fiscal & Markets",
              badge: "Tax + IPO Lane",
              tone: "good",
              cells: [
                "RMB 344B fund + 2-free-3-half / 15% CIT + VAT super-deduction",
                "STAR Market pre-profit IPO lane + M&A Six Rules + Sci-Tech bond board",
                "Listed top fabs/tools/materials & newly listed GPU startups",
                "Locks in survival floor",
              ],
            },
            {
              label: "Big Tech's 4 Hard Gates",
              sublabel: "Tencent / Byte / Ali",
              badge: "Commercial Bar",
              tone: "warn",
              cells: [
                "1) Cost/M-tokens 2) CUDA/model migration 3) 10k-GPU MFU stability 4) Quarterly volume",
                "Fail any gate and you stay stuck in small pilots instead of core cluster reorders",
                "Ascend (all-round), Cambricon (Byte), Enflame (Tencent), Hygon (SOE+cloud)",
                "Decides 2027 winners",
              ],
            },
          ],
          callout: {
            title: "Beware winner-take-all concentration",
            body: "National tax lists, bank whitelists, and hyperscaler gates concentrate heavily on leaders. Subscale fabless firms without fab allocation or proven stacks face rapid shakeout.",
            tone: "warn",
          },
        },
      },
    },
    {
      id: "financials",
      released: true,
      layout: "sheet",
      source: "各上市公司 2026 年三季报（2026Q1–Q3）公开披露数据",
      zh: {
        title: "七大核心龙头 2026 三季报财务横评：谁在兑现真利润",
        stance: "同样是半导体反弹，有人净利润暴增 131%、有人毛利率大涨，也有人正处“增收不增利”阵痛期",
        summary:
          "脱离财报谈国产替代极易踩雷。把芯片设计、制造、封测、设备、PCB/载板、高速连接器 7 家核心锚点公司 2026 年三季报拉到同一张表里，四类盈利画像一目了然。",
        sheet: {
          caption: "A 股半导体与算力核心龙头 2026 年三季报横评（单位：人民币亿元 / %）",
          kpis: [
            { label: "寒武纪前三季净利", value: "37.15 亿", note: "同比 +131.49%", tone: "good" },
            { label: "中芯 Q3 毛利率", value: "29.9%", note: "环比 +4.6 个百分点", tone: "good" },
            { label: "深南电路前三季净利", value: "41.29 亿", note: "同比 +77.54%", tone: "good" },
            { label: "华丰科技前三季净利", value: "1.96 亿", note: "同比 -11.97%（观察）", tone: "warn" },
          ],
          headers: ["所属环节", "2026 前三季营收（同比）", "2026 前三季归母净利（同比）", "毛利率表现", "买方画像定性"],
          rows: [
            {
              label: "寒武纪",
              sublabel: "688256",
              badge: "盈利爆发",
              tone: "good",
              cells: [
                "AI 算力芯片",
                { text: "95.26 亿", delta: "+106.76%", deltaTone: "good", status: "good" },
                { text: "37.15 亿", delta: "+131.49%", deltaTone: "good", tone: "good", status: "good" },
                { text: "56.53%", delta: "Q3 58.69%", deltaTone: "good", align: "right" },
                "跨过盈亏平衡，大厂云端推理订单全面兑现",
              ],
            },
            {
              label: "海光信息",
              sublabel: "688041",
              badge: "高毛利高增",
              tone: "good",
              cells: [
                "CPU / DCU",
                { text: "149.55 亿", delta: "+57.58%", deltaTone: "good", status: "good" },
                { text: "28.47 亿", delta: "+45.12%", deltaTone: "good", tone: "good", status: "good" },
                { text: "56.59%", delta: "Q3 单季", deltaTone: "neutral", align: "right" },
                "吃透政企/金融/运营商 70% 国产化硬指标",
              ],
            },
            {
              label: "深南电路",
              sublabel: "002916",
              badge: "剪刀差扩大",
              tone: "good",
              cells: [
                "高端 PCB / 载板",
                { text: "257.74 亿", delta: "+53.84%", deltaTone: "good", status: "good" },
                { text: "41.29 亿", delta: "+77.54%", deltaTone: "good", tone: "good", status: "good" },
                { text: "32.58%", align: "right" },
                "AI 服务器 PCB + 封装基板双轮高景气兑现",
              ],
            },
            {
              label: "中芯国际",
              sublabel: "688981 / 00981.HK",
              badge: "周期反转",
              tone: "good",
              cells: [
                "晶圆代工",
                { text: "606.18 亿", delta: "+22.43%", deltaTone: "good", status: "good" },
                { text: "73.14 亿", delta: "+91.57%", deltaTone: "good", tone: "good", status: "good" },
                { text: "29.9%", delta: "+4.6 个百分点环比", deltaTone: "good", align: "right" },
                "产能利用率爬坡，利润弹性远大于营收",
              ],
            },
            {
              label: "长电科技",
              sublabel: "600584",
              badge: "景气修复",
              tone: "info",
              cells: [
                "先进封装 OSAT",
                { text: "309.52 亿", delta: "+7.96%", deltaTone: "good", status: "good" },
                { text: "16.17 亿", delta: "+69.58%", deltaTone: "good", tone: "good", status: "good" },
                { text: "17.48%", delta: "+3.23 个百分点同比", deltaTone: "good", align: "right" },
                "营收创同期新高，封测周期反转拉动净利",
              ],
            },
            {
              label: "北方华创",
              sublabel: "002371",
              badge: "高研发压舱",
              tone: "neutral",
              cells: [
                "半导体设备平台",
                { text: "314.67 亿", delta: "+15.26%", deltaTone: "good", status: "neutral" },
                { text: "53.92 亿", delta: "+5.10%", deltaTone: "neutral", status: "neutral" },
                { text: "39.44%", delta: "−1.97 个百分点", deltaTone: "bad", align: "right" },
                "高基数叠加研发+17.4%与新品导入，短期增速放缓但底座极稳",
              ],
            },
            {
              label: "华丰科技",
              sublabel: "688629",
              badge: "增收不增利",
              tone: "warn",
              cells: [
                "超节点高速连接器",
                { text: "20.53 亿", delta: "+23.75%", deltaTone: "good", status: "warn" },
                { text: "1.96 亿", delta: "−11.97%", deltaTone: "bad", tone: "warn", status: "bad" },
                { text: "26.05%", delta: "Q3 25.5%", deltaTone: "neutral", align: "right" },
                "放量初期利润承压，后续紧盯毛利率拐点",
              ],
            },
          ],
          callout: {
            title: "财务横评读法",
            body: "12月市场已从 11 月底的普涨超跌进入缩量分化。高毛利且利润增速跑赢营收的公司（寒武纪、深南电路、中芯、长电）抗波动能力显著强于“增收不增利”的纯弹性题材。",
            tone: "info",
          },
        },
        deepDives: [
          {
            tag: "谁先赚到真钱",
            prompt: "点开分清：设备、材料、制造、AI 芯片设计四个环节，到底谁最稳、谁弹性最大？",
            summary: "核心结论：看 2026 三季报成绩单最诚实——AI 芯片设计与高端 PCB 爆发力最强（寒武纪净利 +131%、深南电路 +78%），晶圆制造与封测吃稼动率反转弹性（中芯 +92%、长电 +70%），而上游设备属于“确定性压舱石”但高基数下增速最平稳。",
            points: [
              {
                label: "弹性第一梯队：下游 AI 芯片设计与高端 PCB/载板",
                value: "寒武纪净利 +131.5% ｜ 深南电路 +77.5%",
                text: "跨过盈亏平衡点后毛利率高达 56% 以上，大厂一放单利润直接翻倍，但高度依赖 2027Q1 招标复购验真。",
              },
              {
                label: "周期反转梯队：晶圆代工与先进封测",
                value: "中芯净利 +91.6% ｜ 长电 +69.6%",
                text: "重资产产线一旦跨过稼动率盈亏线，多卖一片晶圆几乎全是纯利，利润增速远超营收增速。",
              },
              {
                label: "确定性压舱梯队：上游设备与持续耗材（材料）",
                value: "北方华创 9M 净利 53.92 亿（+5.1%）",
                text: "不赌哪家芯片厂赢，只要国内扩产就买设备与材料；短期受高基数和 17.4% 研发投入压制增速，但长期底座最稳。",
              },
            ],
          },
        ],
      },
      en: {
        title: "7 core leaders: 2026 Q1–Q3 earnings scorecard",
        stance: "Beneath the sector bounce, profits diverge sharply—from +131% net-income breakouts to margin-compression growing pains",
        summary:
          "Putting 7 anchor names across AI design, foundry, OSAT, WFE, substrates, and connectors side by side on actual 2026 Q3 filings immediately separates real earnings delivery from multiple expansion.",
        sheet: {
          caption: "China Semiconductor Core Leaders — 2026 Q1–Q3 Reported Financials (RMB Billions / %)",
          kpis: [
            { label: "Cambricon 9M NI", value: "RMB 3.72B", note: "+131.49% YoY", tone: "good" },
            { label: "SMIC Q3 GM", value: "29.9%", note: "+4.6pct QoQ", tone: "good" },
            { label: "Shennan 9M NI", value: "RMB 4.13B", note: "+77.54% YoY", tone: "good" },
            { label: "Huafeng 9M NI", value: "RMB 0.20B", note: "-11.97% YoY (Watch)", tone: "warn" },
          ],
          headers: ["Segment", "9M26 Revenue (YoY)", "9M26 Net Income (YoY)", "Gross Margin", "Buy-Side Profile"],
          rows: [
            {
              label: "Cambricon",
              sublabel: "688256",
              badge: "Profit Breakout",
              tone: "good",
              cells: [
                "AI Compute",
                { text: "9.53B", delta: "+106.76%", deltaTone: "good", status: "good" },
                { text: "3.72B", delta: "+131.49%", deltaTone: "good", tone: "good", status: "good" },
                { text: "56.53%", delta: "Q3 58.69%", deltaTone: "good", align: "right" },
                "Past breakeven; cloud inference orders converting into profit",
              ],
            },
            {
              label: "Hygon",
              sublabel: "688041",
              badge: "High-Margin Growth",
              tone: "good",
              cells: [
                "CPU / DCU",
                { text: "14.96B", delta: "+57.58%", deltaTone: "good", status: "good" },
                { text: "2.85B", delta: "+45.12%", deltaTone: "good", tone: "good", status: "good" },
                { text: "56.59%", delta: "Q3", deltaTone: "neutral", align: "right" },
                "Directly captures 70% SOE/telco/finance localization quotas",
              ],
            },
            {
              label: "Shennan Circuits",
              sublabel: "002916",
              badge: "Operating Leverage",
              tone: "good",
              cells: [
                "AI PCB / Substrates",
                { text: "25.77B", delta: "+53.84%", deltaTone: "good", status: "good" },
                { text: "4.13B", delta: "+77.54%", deltaTone: "good", tone: "good", status: "good" },
                { text: "32.58%", align: "right" },
                "AI server PCBs + IC substrates delivering strong profit leverage",
              ],
            },
            {
              label: "SMIC",
              sublabel: "688981 / 00981.HK",
              badge: "Cycle Inflection",
              tone: "good",
              cells: [
                "Wafer Foundry",
                { text: "60.62B", delta: "+22.43%", deltaTone: "good", status: "good" },
                { text: "7.31B", delta: "+91.57%", deltaTone: "good", tone: "good", status: "good" },
                { text: "29.9%", delta: "+4.6pct QoQ", deltaTone: "good", align: "right" },
                "Rising utilization driving outsized bottom-line elasticity",
              ],
            },
            {
              label: "JCET",
              sublabel: "600584",
              badge: "OSAT Recovery",
              tone: "info",
              cells: [
                "Advanced OSAT",
                { text: "30.95B", delta: "+7.96%", deltaTone: "good", status: "good" },
                { text: "1.62B", delta: "+69.58%", deltaTone: "good", tone: "good", status: "good" },
                { text: "17.48%", delta: "+3.23pct YoY", deltaTone: "good", align: "right" },
                "Record 9M revenue; packaging cycle recovery lifts net margin",
              ],
            },
            {
              label: "NAURA",
              sublabel: "002371",
              badge: "R&D Anchor",
              tone: "neutral",
              cells: [
                "WFE Platform",
                { text: "31.47B", delta: "+15.26%", deltaTone: "good", status: "neutral" },
                { text: "5.39B", delta: "+5.10%", deltaTone: "neutral", status: "neutral" },
                { text: "39.44%", delta: "−1.97pct", deltaTone: "bad", align: "right" },
                "High base + R&D (+17.4%) & new tool qualification slow near-term pace",
              ],
            },
            {
              label: "Huafeng Tech",
              sublabel: "688629",
              badge: "Margin Watch",
              tone: "warn",
              cells: [
                "SuperPoD Connectors",
                { text: "2.05B", delta: "+23.75%", deltaTone: "good", status: "warn" },
                { text: "0.20B", delta: "−11.97%", deltaTone: "bad", tone: "warn", status: "bad" },
                { text: "26.05%", delta: "Q3 25.5%", deltaTone: "neutral", align: "right" },
                "Early ramp compression; monitor gross-margin inflection closely",
              ],
            },
          ],
          callout: {
            title: "How to read the scorecard",
            body: "After late-November's broad bounce, December trading is selective. High-margin compounders with profit outgrowing sales hold up far better than early-ramp names with compressed margins.",
            tone: "info",
          },
        },
      },
    },
    {
      id: "names",
      released: true,
      layout: "sheet",
      source: "A 股与港股交易所公开披露（2026-12-03 核验代码，不构成个股推荐）",
      zh: {
        title: "全产业链标的地图：补齐 GPU 四小龙与昇腾超节点",
        stance: "沿链看位置与壁垒，不按热搜盲目点名单",
        summary:
          "本表全面修正历史代码与归类误差（如立昂微 605358 / 天岳先进 688234 / 华大九天 301269 / 华虹公司 688347），并纳入 2025–2026 年全部上市的国产 GPU 四小龙与华为昇腾超节点硬件链。",
        sheet: {
          caption: "中国半导体与国产算力 8 大核心环节标的地图（2026-12-03）",
          kpis: [
            { label: "国产 GPU 四小龙", value: "4/4 已上市", note: "科创板 3 家 + 港股 1 家", tone: "good" },
            { label: "国产 EDA 龙头", value: "301269", note: "华大九天（已纠偏补齐）", tone: "neutral" },
            { label: "华为算力选股铁律", value: "硬壁垒优先", note: "硬件看增量，集成看毛利", tone: "warn" },
          ],
          headers: ["核心定位", "代表性标的（已核验代码）", "关键跟踪锚点"],
          rows: [
            {
              label: "AI 算力芯片设计",
              sublabel: "弹性最大",
              badge: "大厂转单",
              tone: "good",
              cells: [
                "承接大厂 2027 预算与智算集采",
                "寒武纪 688256、海光信息 688041、燧原科技-U 688801、摩尔线程-U 688795、沐曦股份-U 688802、壁仞科技 06082.HK",
                "2027Q1 招标复购 + 产能配额",
              ],
            },
            {
              label: "昇腾超节点配套",
              sublabel: "2026 新增主线",
              badge: "单柜增量",
              tone: "good",
              cells: [
                "NPO 光互联 / 高速铜缆 / 全液冷 / 高密电源 / 整机",
                "光：华工 000988、光迅 002281、中际旭创 300308；铜：华丰 688629；液冷/电源：英维克 002837、申菱 301018、麦格米特 002851；整机：高新发展 000628、拓维 002261、神州数码 000034",
                "硬件看单柜价值量，整机看毛利率",
              ],
            },
            {
              label: "晶圆制造 Foundry",
              sublabel: "全行业基石",
              badge: "产能天花板",
              tone: "info",
              cells: [
                "先进制程良率 + 特色工艺满载",
                "中芯国际 688981 / 00981.HK、华虹公司 688347 / 01347.HK、华润微 688396、士兰微 600460",
                "产能利用率、毛利率与年度 CapEx",
              ],
            },
            {
              label: "先进封装与载板",
              sublabel: "OSAT + Substrate",
              badge: "迂回破局",
              tone: "good",
              cells: [
                "2.5D/3D、Chiplet、高端服务器 PCB 与 IC 封装基板",
                "长电科技 600584、通富微电 002156、华天科技 002185、深南电路 002916、兴森科技 002432",
                "先进封装收入占比与载板良率",
              ],
            },
            {
              label: "设备与核心零部件",
              sublabel: "上游卖铲人",
              badge: "确定性高",
              tone: "good",
              cells: [
                "刻蚀/薄膜/清洗/CMP/量检测/精密腔体零部件",
                "北方华创 002371、中微公司 688012、拓荆科技 688072、华海清科 688120、盛美上海 688082、中科飞测 688361、富创精密 688409",
                "头部晶圆厂新签订单与合同负债",
              ],
            },
            {
              label: "半导体材料",
              sublabel: "持续耗材",
              badge: "两极分化",
              tone: "neutral",
              cells: [
                "大硅片 / SiC 衬底 / 前驱体 / CMP 抛光垫 / 靶材 / 光刻胶",
                "沪硅产业 688126、立昂微 605358、天岳先进 688234、雅克科技 002409、南大光电 300346、鼎龙股份 300054、江丰电子 300666",
                "高端品类验证进度与晶圆稼动率",
              ],
            },
            {
              label: "存储与国产 HBM 链",
              sublabel: "长鑫 / 长江存储",
              badge: "内存墙破局",
              tone: "good",
              cells: [
                "DRAM/NAND 涨价 + HBM3/3E 攻关与模组接口",
                "兆易创新 603986、澜起科技 688008、普冉股份 688766、聚辰股份 688123、江波龙、佰维存储、德明利",
                "长鑫 HBM3E 良率与存储合约价",
              ],
            },
            {
              label: "EDA 与 IP 工具",
              sublabel: "软件卡脖子",
              badge: "长坡厚雪",
              tone: "neutral",
              cells: [
                "全流程 EDA 追赶 + 半导体 IP 授权与定制服务",
                "华大九天 301269、概伦电子 688206、广立微 301095、芯原股份 688521",
                "数字全流程突破与并购整合进度",
              ],
            },
          ],
          callout: {
            title: "别把“泛华为概念”混为一谈",
            body: "A 股华为链横跨四条线：昇腾 AI 算力（本表核心）、鸿蒙软件、鸿蒙智行汽车、消费电子。做芯片与算力主线时，切勿把纯主题软件或低毛利代理商当成高壁垒算力硬件。",
            tone: "tip",
          },
        },
      },
      en: {
        title: "Full-chain ticker map: GPU Four Dragons & Ascend SuperPoDs",
        stance: "Map by moat and position along the chain—never by trending ticker lists",
        summary:
          "All legacy ticker/category errors are fixed (Lion 605358, SICC 688234, Empyrean 301269, Hua Hong 688347), adding all four newly listed domestic GPU makers and Huawei Ascend SuperPoD hardware suppliers.",
        sheet: {
          caption: "China Semiconductor & Domestic Compute 8-Segment Map (2026-12-03, informational only)",
          kpis: [
            { label: "GPU Four Dragons", value: "4/4 Listed", note: "3 on STAR + 1 on HKEX", tone: "good" },
            { label: "Domestic EDA Leader", value: "301269", note: "Empyrean (verified)", tone: "neutral" },
            { label: "Huawei Chain Rule", value: "Moat First", note: "Hardware content > reseller", tone: "warn" },
          ],
          headers: ["Core Role", "Representative Names (Verified Codes)", "Key Tracking Anchor"],
          rows: [
            {
              label: "AI Compute Fabless",
              sublabel: "Highest Torque",
              badge: "Big Tech Shift",
              tone: "good",
              cells: [
                "Captures 2027 hyperscaler budgets & state tenders",
                "Cambricon 688256, Hygon 688041, Enflame 688801, Moore Threads 688795, MetaX 688802, Biren 06082.HK",
                "Q1 2027 reorders + fab allocation",
              ],
            },
            {
              label: "Ascend SuperPoD Chain",
              sublabel: "2026 New Alpha",
              badge: "Rack Content",
              tone: "good",
              cells: [
                "NPO optics / copper / liquid cooling / power / servers",
                "Optics: HGTECH 000988, Accelink 002281, Innolight 300308; Copper: Huafeng 688629; Cooling/Power: Envicool 002837, Shenling 301018, Megmeet 002851; Servers: Gaoxin 000628, Talkweb 002261, Digital China 000034",
                "Hardware content vs. integrator margins",
              ],
            },
            {
              label: "Wafer Foundries",
              sublabel: "Industry Anchor",
              badge: "Supply Ceiling",
              tone: "info",
              cells: [
                "Leading-edge yield + specialty node utilization",
                "SMIC 688981 / 00981.HK, Hua Hong 688347 / 01347.HK, CR Micro 688396, Silan 600460",
                "Utilization, GM & annual CapEx",
              ],
            },
            {
              label: "OSAT & IC Substrates",
              sublabel: "Packaging Detour",
              badge: "2.5D/3D",
              tone: "good",
              cells: [
                "Chiplet, 2.5D/3D, AI server PCBs & ABF/CSP substrates",
                "JCET 600584, TFME 002156, Huatian 002185, Shennan Circuits 002916, Fastprint 002432",
                "Advanced packaging mix & yield",
              ],
            },
            {
              label: "WFE & Precision Parts",
              sublabel: "Upstream Shovels",
              badge: "High Certainty",
              tone: "good",
              cells: [
                "Etch, dep, clean, CMP, metrology & precision chambers",
                "NAURA 002371, AMEC 688012, Piotech 688072, Hwatsing 688120, ACMR 688082, Skyverse 688361, Fortune Precision 688409",
                "Top fab order intake & contract liabilities",
              ],
            },
            {
              label: "Semiconductor Materials",
              sublabel: "Recurring Opex",
              badge: "Bifurcated",
              tone: "neutral",
              cells: [
                "300mm wafers, SiC substrates, precursors, CMP pads, targets, resists",
                "NSIG 688126, Lion 605358, SICC 688234, Yoke 002409, Nata 300346, Dinglong 300054, Konfoong 300666",
                "High-end qualification & fab utilization",
              ],
            },
            {
              label: "Memory & Domestic HBM",
              sublabel: "CXMT / YMTC",
              badge: "Memory Wall",
              tone: "good",
              cells: [
                "DRAM/NAND upcycle + HBM3/3E push & interface chips",
                "GigaDevice 603986, Montage 688008, Puya 688766, Giantec 688123, Longsys, Biwin, Demingli",
                "CXMT HBM3E yield & memory contract prices",
              ],
            },
            {
              label: "EDA & IP Tools",
              sublabel: "Software Bottleneck",
              badge: "Long Slope",
              tone: "neutral",
              cells: [
                "Full-flow EDA catch-up + silicon IP & custom ASIC services",
                "Empyrean 301269, Primarius 688206, Semitronix 301095, VeriSilicon 688521",
                "Digital full-flow progress & M&A",
              ],
            },
          ],
          callout: {
            title: "Separate Ascend compute from generic Huawei themes",
            body: "Huawei concepts span 4 distinct chains: Ascend AI compute (this table), HarmonyOS software, smart EVs, and consumer electronics. Do not confuse low-margin resellers with high-moat compute hardware.",
            tone: "tip",
          },
        },
      },
    },
    {
      id: "superpod",
      released: true,
      layout: "diagram",
      source: "华为 2026 昇腾超节点发布；ISSCC 混合键合论文；长鑫/长江存储公开进展",
      zh: {
        title: "破局双轨：昇腾超节点系统创新 vs 国产 HBM 存储突围",
        stance: "先进光刻被卡死后，中国半导体用“超节点互联”和“混合键合 HBM”走出两条工程破局路线",
        summary:
          "为什么单卡制程落后海外一代以上，国产算力依然能在 2026 年底承接真实大模型线上流量？答案在两条并行的技术突围路线：系统级超节点架构与三维混合键合定制 HBM。",
        diagram: {
          mode: "flowchart",
          caption: "国产算力两大物理瓶颈的工程突围路线图（2026–2027）",
          tracks: [
            {
              title: "轨道一：华为昇腾超节点（SuperPoD）——以系统规模与互联换单卡差距",
              subtitle: "算力密度破局",
              tone: "core",
              steps: [
                {
                  step: "01 痛点",
                  title: "单卡制程与互联受限",
                  badge: "物理约束",
                  note: "先进光刻受限导致单颗 NPU 算力与功耗比落后海外旗舰一代以上。",
                },
                {
                  step: "02 架构",
                  title: "CloudMatrix 超节点 + 灵衢总线",
                  badge: "昇腾 950/960",
                  metric: "4,000+ 至十万卡集群",
                  note: "用高速灵衢总线把成百上千颗 NPU 拧成一台超级计算机，拉高集群 MFU。",
                },
                {
                  step: "03 硬件",
                  title: "Hi-ONE NPO 光引擎 + 全液冷",
                  badge: "单柜价值量暴增",
                  metric: "单引擎 7.2T",
                  note: "引入近封装光学（NPO）、224G 高速铜缆与全液冷正交机柜，引爆配套硬件。",
                },
                {
                  step: "04 闭环",
                  title: "DeepSeek DeepInfer 商用验证",
                  badge: "2026.12 里程碑",
                  note: "昇腾 950DT 承接真实线上大模型推理流量，跨过“可用且经济”拐点。",
                },
              ],
            },
            {
              title: "轨道二：长鑫 + 长江存储——以混合键合与扩产攻克 AI 内存墙",
              subtitle: "存储带宽破局",
              tone: "risk",
              steps: [
                {
                  step: "01 痛点",
                  title: "海外锁死 HBM 产能",
                  badge: "内存墙",
                  note: "SK 海力士/三星/美光 HBM 产能被海外巨头锁死，带宽成为国产 AI 芯片最大短板。",
                },
                {
                  step: "02 制造",
                  title: "长鑫 DRAM 放量 + 送样 HBM3",
                  badge: "全球第四",
                  metric: "份额逼近 8%–9.5%",
                  note: "受益 DDR5/LPDDR5X 涨价业绩爆发，已向国内 AI 芯片厂送样 HBM3 并推进 HBM3E。",
                },
                {
                  step: "03 封装",
                  title: "W2W 混合键合 + 定制 HBM",
                  badge: "Xtacking 协同",
                  metric: "4096位宽 / 5层堆叠",
                  note: "长鑫 DRAM + 长江存储/封测厂 TSV 与晶圆对晶圆（W2W）键合协同，走出自主封装路径。",
                },
                {
                  step: "04 目标",
                  title: "2027 冲刺 12 层 HBM3E 量产",
                  badge: "核心催化",
                  note: "持续拉动国内键合设备（拓荆）、前驱体（雅克）、封测（长电/通富）与大硅片订单。",
                },
              ],
            },
          ],
          callout: {
            title: "技术路线对选股的直接映射",
            body: "只要单卡制程追赶仍需时间，“超节点配套（光/铜/液冷/电源/载板）”和“国产 HBM 键合与封装链”就是未来 2–3 年确定性最高的结构性增量赛道。",
            tone: "info",
          },
        },
      },
      en: {
        title: "Two technical detours: Ascend SuperPoDs vs. domestic HBM",
        stance: "Blocked on EUV lithography, China semis break through via cluster-level SuperPoDs and hybrid-bonded HBM",
        summary:
          "How can domestic silicon handle live frontier-model inference despite trailing on single-die process nodes? Through two parallel engineering detours: rack-scale SuperPoD interconnect and 3D hybrid-bonded custom HBM.",
        diagram: {
          mode: "flowchart",
          caption: "Two Engineering Breakout Tracks for China AI Silicon (2026–2027)",
          tracks: [
            {
              title: "Track 1: Huawei Ascend SuperPoD — offsetting single-die gaps with cluster scale",
              subtitle: "Compute Density",
              tone: "core",
              steps: [
                {
                  step: "01 Limit",
                  title: "Single-die process lag",
                  badge: "Litho Cap",
                  note: "Restricted leading-edge tools leave individual NPUs a generation behind U.S. flagships.",
                },
                {
                  step: "02 Arch",
                  title: "CloudMatrix + UnifiedBus",
                  badge: "Ascend 950/960",
                  metric: "4k to 100k-GPU scale",
                  note: "High-speed UnifiedBus binds hundreds of NPUs into one logical supercomputer to lift MFU.",
                },
                {
                  step: "03 BOM",
                  title: "Hi-ONE NPO + Full Liquid",
                  badge: "Rack Value Up",
                  metric: "7.2T per engine",
                  note: "Near-packaged optics (NPO), 224G copper, and orthogonal full-liquid racks lift hardware content.",
                },
                {
                  step: "04 Proof",
                  title: "DeepSeek DeepInfer Live",
                  badge: "Dec 2026 Milestone",
                  note: "Ascend 950DT handles live online model inference at top-tier economics, crossing commercial breakeven.",
                },
              ],
            },
            {
              title: "Track 2: CXMT + YMTC — breaking the AI memory wall via hybrid bonding",
              subtitle: "Bandwidth Detour",
              tone: "risk",
              steps: [
                {
                  step: "01 Limit",
                  title: "Foreign HBM locked up",
                  badge: "Memory Wall",
                  note: "SK Hynix, Samsung, and Micron HBM supply is locked by overseas hyperscalers.",
                },
                {
                  step: "02 Fab",
                  title: "CXMT DRAM & HBM3 Sampling",
                  badge: "#4 Global DRAM",
                  metric: "~8%–9.5% share",
                  note: "DDR5/LPDDR5X upcycle fuels profits; CXMT samples HBM3 and ramps HBM3E validation.",
                },
                {
                  step: "03 Pack",
                  title: "W2W Hybrid Bonding + Custom HBM",
                  badge: "Xtacking Synergy",
                  metric: "4096-bit / 5-layer",
                  note: "CXMT DRAM pairs with YMTC/OSAT TSV and wafer-to-wafer bonding for custom high-bandwidth stacks.",
                },
                {
                  step: "04 Goal",
                  title: "2027 12-Hi HBM3E Volume",
                  badge: "Key Catalyst",
                  note: "Drives sustained demand for bonding tools (Piotech), precursors (Yoke), OSATs, and 300mm wafers.",
                },
              ],
            },
          ],
          callout: {
            title: "Direct investment implication",
            body: "As long as single-die parity takes time, SuperPoD hardware (optics, copper, liquid cooling, power, substrates) and domestic HBM bonding/packaging represent the highest-conviction incremental content winners.",
            tone: "info",
          },
        },
      },
    },
    {
      id: "risks",
      released: true,
      layout: "sheet",
      source: "A 股半导体国产替代与国产算力深度调研（2026-12-03）§七",
      zh: {
        title: "2027 关键时间窗与买方“证伪红线（Kill Switch）”",
        stance: "好逻辑不等于闭眼买：必须把“看错就走”的量化红线提前写在交易前",
        summary:
          "半导体是强周期叠加地缘博弈的高波动赛道。2027年一季度将密集迎来美国新国会履职、BIS 90天窗口到期与大厂真实招标验真，以下 5 条红线一旦触发即说明逻辑受损或情绪见顶。",
        sheet: {
          caption: "2027 年关键催化剂窗口与 5 条可量化证伪红线（Kill Switch）",
          kpis: [
            { label: "窗口一", value: "2027.01", note: "美国新国会履职 + A股年报预告", tone: "warn" },
            { label: "窗口二", value: "2027.02 中", note: "BIS 90天远程算力清理到期", tone: "warn" },
            { label: "窗口三", value: "2027 Q1–Q2", note: "大厂国产卡招标与昇腾 960 交付", tone: "good" },
          ],
          headers: ["核心风险类型", "可观测的量化证伪红线", "触发后的风控操作"],
          rows: [
            {
              label: "大厂订单证伪",
              sublabel: "需求端",
              badge: "高危",
              tone: "bad",
              cells: [
                "预算意向未能转化为实际合同",
                "2027Q1 腾讯/字节/阿里实际落地国产卡招标规模远低于“分流 30%–50%”预期",
                "减仓高估值纯 AI 芯片设计股，切回上游设备与宽基 ETF",
              ],
            },
            {
              label: "制造产能证伪",
              sublabel: "供给端",
              badge: "高危",
              tone: "bad",
              cells: [
                "“钱能转、产能难转”瓶颈恶化",
                "中芯国际年度 CapEx 指引意外大幅下修，或产能利用率/毛利率连续两季拐头向下",
                "警惕全产业链扩产降温，同步降低设备与制造仓位",
              ],
            },
            {
              label: "增收不增利恶化",
              sublabel: "盈利质量",
              badge: "中危",
              tone: "warn",
              cells: [
                "低壁垒环节陷入价格战内卷",
                "超节点配套（连接器/液冷/整机）连续两季营收高增但毛利率持续下滑、OCF 为负",
                "剔除低壁垒代理与内卷标的，仅保留高毛利硬科技龙头",
              ],
            },
            {
              label: "筹码过热与解禁",
              sublabel: "交易结构",
              badge: "高危",
              tone: "warn",
              cells: [
                "12月分化期与次新股估值消化",
                "半导体/电子单日成交额占全 A 比例创极端高位，叠加国产 GPU 次新股集中解禁减持",
                "严格分批止盈，切忌大阳线情绪高潮追高",
              ],
            },
            {
              label: "外部断供外溢",
              sublabel: "地缘政治",
              badge: "黑天鹅",
              tone: "bad",
              cells: [
                "美日荷制裁向存量成熟制程外溢",
                "美国联合盟友对存量成熟制程设备维护服务或核心零部件实施全面断供",
                "短期规避受限制造端，防御性观察国产零部件替代进度",
              ],
            },
          ],
          callout: {
            title: "节奏提醒",
            body: "2026年11月底已走出一波政策底+超跌急涨，12月初进入缩量分化。把仓位节奏拉长到 2027 Q1–Q2 看订单和财报验真，比在情绪脉冲日一把梭哈胜率高得多。",
            tone: "warn",
          },
        },
      },
      en: {
        title: "2027 catalyst calendar & quantitative Kill Switches",
        stance: "A strong thesis is not a blind hold—define exact exit triggers before deploying capital",
        summary:
          "Semiconductors combine violent inventory cycles with geopolitical headlines. Q1 2027 brings a new U.S. Congress, the BIS 90-day cutoff, and real hyperscaler tender verification. Any of these five red lines demands immediate de-risking.",
        sheet: {
          caption: "2027 Catalyst Windows & 5 Quantitative Kill Switches",
          kpis: [
            { label: "Window 1", value: "Jan 2027", note: "New U.S. Congress + A-share pre-ann.", tone: "warn" },
            { label: "Window 2", value: "Mid-Feb 2027", note: "BIS 90-day cloud cutoff expires", tone: "warn" },
            { label: "Window 3", value: "Q1–Q2 2027", note: "Big Tech tenders & Ascend 960 ramp", tone: "good" },
          ],
          headers: ["Risk Vector", "Observable Kill Switch", "Disciplined Action"],
          rows: [
            {
              label: "Big Tech Order Miss",
              sublabel: "Demand",
              badge: "High Risk",
              tone: "bad",
              cells: [
                "Budget intent fails to convert to POs",
                "Q1 2027 Tencent/ByteDance/Alibaba domestic GPU tenders fall well short of 30%–50% shift",
                "Trim high-multiple pure AI design names; rotate to WFE / ETFs",
              ],
            },
            {
              label: "Fab Capacity Stall",
              sublabel: "Supply",
              badge: "High Risk",
              tone: "bad",
              cells: [
                "Money moves onshore, wafers cannot",
                "SMIC unexpectedly cuts annual CapEx guidance or utilization/GM drops two straight quarters",
                "De-risk both foundry and upstream WFE exposure",
              ],
            },
            {
              label: "Profitless Growth",
              sublabel: "Quality",
              badge: "Medium",
              tone: "warn",
              cells: [
                "Price wars erode hardware margins",
                "SuperPoD suppliers post 2 straight quarters of strong revenue with falling GM & negative OCF",
                "Cut low-moat integrators; keep only high-margin component leaders",
              ],
            },
            {
              label: "Crowding & Unlocks",
              sublabel: "Positioning",
              badge: "High Risk",
              tone: "warn",
              cells: [
                "Selective tape + IPO lockup cliffs",
                "Semiconductor share of total A-share turnover hits extremes alongside GPU IPO unlock waves",
                "Scale out into strength; never chase vertical breakout candles",
              ],
            },
            {
              label: "Sanction Spillover",
              sublabel: "Geopolitics",
              badge: "Tail Risk",
              tone: "bad",
              cells: [
                "Controls expand to mature-node service",
                "U.S./Japan/Netherlands cut off maintenance or core parts for existing mature-node fabs",
                "Step back from exposed fabs near-term; track domestic parts",
              ],
            },
          ],
          callout: {
            title: "Pacing discipline",
            body: "After late-November's policy-driven surge, December is a selective digestion phase. Stagger entries across Q1–Q2 2027 as actual orders and earnings print.",
            tone: "warn",
          },
        },
      },
    },
    {
      id: "playbook",
      released: true,
      layout: "thesis",
      source: "A 股半导体 ETF 公开规模数据（2026-12）；A 股投研排雷与 Skill 蓝图",
      zh: {
        title: "A 股实操打法：5 项财报排雷 + ETF 核心卫星组合",
        stance: "80% 普通投资者首选 ETF 吃行业 Beta；选个股先过 5 道 A 股专属排雷关",
        summary:
          "中国市场是“政策市 + 资金博弈市 + 产业周期市”。无论是买 ETF 还是精选个股，都需要一套本土化的排雷纪律与工具搭配。",
        points: [
          {
            judge: "核心 + 卫星 ETF 组合（最省心打法）",
            contrast: {
              left: "588200 / 159995",
              leftLabel: "核心底仓 70%（科创芯片 / 全产业链）",
              right: "562590",
              rightLabel: "卫星进攻 30%（上游半导体设备）",
            },
            anchor:
              "588200（嘉实科创芯片，约 390–470 亿）吃 20cm 国产算力弹性；562590（华夏半导体设备，约 55–65 亿）纯度最高吃卖铲人确定性；稳健可选 159995（华夏芯片，220–260 亿）或 512480（国联安半导体，150–190 亿）。无股票账户买对应场外联接基金（长拿 A、波段 C）。",
            so: "分 3–5 批逢回调低吸，绝不在大阳线情绪高潮一把梭哈。",
          },
          {
            judge: "主动管理基金备选与三大避坑点",
            anchor:
              "2026年市场关注度高的代表如永赢先锋半导体智选、国泰半导体制造精选（浮动费率/重仓设备）、汇安趋势动力（极致设备存储）、诺安益鑫（海光/寒武纪）。但公募主动半导体前十大重仓高度同质化。",
            so: "除非认可特定基金经理的择时与子行业轮动能力，否则高管理费往往跑不赢低费率 ETF。",
          },
          {
            judge: "选个股必过 5 道 A 股专属排雷关",
            anchor:
              "① 剥离政府补助看扣非净利；② 查研发费用资本化率防粉饰利润；③ 穿透存货与预付款（锁产能先行指标 vs 滞销减值）；④ 核对经营现金流（OCF）与应收账款账期；⑤ 查未来 3–6 个月限售股解禁、减持与股权质押率。",
            so: "先排雷、再看订单弹性，避免在“纸面富贵”或解禁前夜接盘。",
          },
          {
            judge: "中国“政策市”投研工具升级（4 个本土 Skill）",
            anchor:
              "美股 10-K/13F 框架在 A 股必须叠加本土视角：接入 AkShare / Tushare MCP 取数底座，并补齐政策含金量 L1/L2/L3 解码、A 股财报排雷与中标验证、ETF/两融/解禁筹码博弈、以及政策与财报窗口日历四大模块。",
            so: "把“听消息炒主题”升级为可复用的买方系统化流程。",
          },
        ],
      },
      en: {
        title: "A-share playbook: 5 red-flag checks + core-satellite ETFs",
        stance: "Most investors are better off capturing sector beta via ETFs; stock pickers must clear 5 A-share red flags first",
        summary:
          "China's equity market blends policy cycles, liquidity positioning, and industrial fundamentals. Disciplined execution requires both the right ETF vehicle and localized financial checks.",
        points: [
          {
            judge: "Core + Satellite ETF Allocation",
            contrast: {
              left: "588200 / 159995",
              leftLabel: "70% Core (STAR Chip / Full Chain)",
              right: "562590",
              rightLabel: "30% Satellite (Upstream WFE)",
            },
            anchor:
              "588200 (Harvest STAR Chip, ~RMB 39–47B) captures 20% daily-limit AI compute torque; 562590 (ChinaAMC Semi Equipment, ~RMB 5.5–6.5B) isolates upstream shovels; 159995 (~RMB 22–26B) and 512480 (~RMB 15–19B) offer broad full-chain liquidity. Off-exchange feeder funds (Class A long-term, Class C swing) mirror the same baskets.",
            so: "Scale in over 3–5 pullbacks; never chase vertical breakout sessions.",
          },
          {
            judge: "Active Funds: Three Pitfalls to Watch",
            anchor:
              "High-profile 2026 active funds (e.g., Maxwealth Pioneer Semi, Guotai Semi Mfg Select, Huian Trend Momentum, Lion Yixin) largely crowd into the same top-10 equipment and AI chip names.",
            so: "Unless you have conviction in a manager's sub-sector timing, higher fees and size drag rarely beat low-cost ETFs.",
          },
          {
            judge: "5 A-Share Financial Red-Flag Checks",
            anchor:
              "1) Strip government subsidies to see recurring net profit; 2) Check R&D capitalization ratios; 3) Separate inventory/prepayments for fab lock-ins from obsolescence risk; 4) Verify OCF vs. SOE/gov receivables; 5) Audit 3–6 month IPO unlock schedules, insider sales, and share pledges.",
            so: "Screen out paper profits and lockup cliffs before sizing any single stock.",
          },
          {
            judge: "Upgrading Research for China's Policy Market",
            anchor:
              "Pair U.S.-style fundamentals with AkShare/Tushare data feeds and 4 localized research modules: L1/L2/L3 policy decoding, A-share red-flag & tender checks, ETF/margin/unlock positioning, and a policy/earnings catalyst calendar.",
            so: "Turn headline chasing into a repeatable buy-side workflow.",
          },
        ],
      },
    },
  ],
};
