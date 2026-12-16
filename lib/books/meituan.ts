import type { Book } from "../types";

export const meituanBook: Book = {
  id: "meituan",
  shelf: "company",
  updated: "2026-12-10",
  frame: {
    zh: {
      title: "读美团（03690.HK）先抓这三问",
      points: [
        "3Q26 营收 ¥1,155.56 亿（+21.6%）、GAAP 净利 ¥20.7 亿，为何剔除 FVTPL 与其他收益后纯经营利润竟是 -¥3.71 亿，且 OCI 里还藏着 -¥122 亿 公允亏损？",
        "账面 ¥688 亿 净现金扣掉租约、商家/用户备付金缺口（¥192.8 亿）与叮咚买菜 $7.17 亿（¥48 亿）后，真实自由净现金仅剩 ¥392.2 亿（缩水 43%），安全垫还够厚吗？",
        "剔除自由净现金与硬科技股权（宇树/理想/智谱按 45% 折价计 ¥310 亿），核心主业 EV 仅 ¥2,928 亿（9.9× 2028E 含 SBC 利润），HK$67.80 是陷阱还是 HK$99.1（+46.2%）反转起点？",
      ],
    },
    en: {
      title: "Read Meituan (03690.HK) through three questions",
      points: [
        "3Q26 sales rose +21.6% to ¥115,555.9M and GAAP NI hit ¥2,070.5M—why was pure operating profit ex-FVTPL/other gains -¥371.4M alongside a -¥12.2B OCI loss?",
        "After deducting leases, a ¥19.28B merchant/user float shortfall, and $717M Dingdong cash, optical net cash (¥68.8B) shrinks -43% to ¥39.22B—does the floor hold?",
        "Ex-free cash and 45%-discounted tech stakes (¥31.0B), Core EV is ¥292.8B ($43.9B)—just 9.9× 2028E owner profit. Is HK$67.80 a trap or a +46.2% Base setup to HK$99.1?",
      ],
    },
  },
  zh: {
    title: "美团（03690.HK）：9.9x 核心 EV、五大财报陷阱与 HK$99.1 反转标尺",
    stance: "73.3 分高赔率困境反转：3Q26 即时零售 UE 仅 ¥0.08–0.15 且沙特 Keeta 首季盈利，核心主业隐含 9.9x 2028E 含 SBC 利润，Base 看 HK$99.1（+46.2%）",
    blurb:
      "基于 2026-12-09 收盘 HK$67.80 与 3Q26 财报（截至 2026-09-30）：逐项拆解 ¥1,155.56 亿 收入与 ¥27.41 亿 营业利润，揭露 FVTPL 虚增、-¥122 亿 OCI 亏损、净现金缩水 43% 至 ¥392.2 亿 五大陷阱，测算骑手社保 ¥0.15/单真实成本与外卖 50:40:10 格局，并给出 Bear HK$47.5 / Base HK$99.1 / Bull HK$147.7 标尺。",
  },
  en: {
    title: "Meituan (03690.HK): 9.9x Core EV, 5 Accounting Traps & HK$99.1 Recovery",
    stance: "73.3/100 contrarian turnaround: 3Q26 delivery UE troughs at ¥0.08–0.15 as Keeta Saudi turns profitable—pricing Core EV at 9.9x 2028E owner profit vs. HK$99.1 Base (+46.2%)",
    blurb:
      "Anchored to Dec 9's HK$67.80 close and 3Q26 results (ended Sep 30, 2026): zero-diff ¥115,555.9M P&L tie-out, forensic unmasking of 5 accounting traps (FVTPL boost, -¥12.2B OCI loss, -43% free net cash cut to ¥39.22B), ¥0.15/order rider social-security math, Keeta Saudi profitability, and HK$47.5 / HK$99.1 / HK$147.7 scenarios.",
  },
  chapters: [
    {
      id: "verdict",
      released: true,
      layout: "thesis",
      source: "美团 3Q26 财报（截至 2026-09-30）；股价截至 2026-12-09 收盘 HK$67.80（52 周 HK$61.05–$108.00）",
      zh: {
        title: "一页定调：熬过最惨补贴季的本地生活寡头，Core EV 仅 9.9× 2028E",
        stance: "现价 HK$67.80 市值 ¥3,631 亿（$544 亿），扣自由净现金 ¥392 亿 与硬科技股权 ¥310 亿 后，主业只卖 ¥2,928 亿（9.9× 2028E）",
        summary:
          "美团正站在 2026 年补贴大战最黑暗的底部出口：日均 ~8,400 万单维持 50:40:10 份额领先（GTV 份额 >60%），Q3 单均盈利（UE）虽压至 ¥0.08–0.15 极限低谷，但沙特 Keeta 已在 3Q26 实现单季盈利，巴西亦果断暂停止血。相比 DoorDash（$767 亿 市值），美团扣除真金白银净现金与宇树/理想/智谱等股权后，核心主业仅 ¥2,928 亿（$439 亿）。",
        points: [
          {
            judge: "核心判断一：先排完五颗会计地雷，再买才不会踩空",
            contrast: {
              left: "¥688 亿 表观净现金",
              leftLabel: "毛现金 ¥1,575 亿 − 有息债 ¥887 亿",
              right: "¥392.2 亿 真实自由现金",
              rightLabel: "扣租约/商家备付金缺口/叮咚后缩水 -43%",
            },
            anchor:
              "3Q26 GAAP 营业利润 ¥27.41 亿 其实靠 +¥23.47 亿 FVTPL 收益与 +¥10.16 亿 其他收益撑起，纯经营实为 -¥3.71 亿；此外 OCI 里藏了 -¥122 亿 投资公允浮亏，且净现金扣掉租约 ¥55 亿、商家/用户备付金缺口 ¥192.8 亿 与叮咚 $7.17 亿（¥48 亿）后仅剩 ¥392.2 亿。",
            so: "必须用除水后的 ¥392.2 亿 自由净现金做 SOTP，决不拿 ¥688 亿 虚高现金欺骗自己。",
          },
          {
            judge: "核心判断二：骑手社保全落地 + UE 从 ¥0.10 爬回 ¥0.80–1.00，2028E 利润可算清",
            contrast: {
              left: "¥0.08–0.15 (3Q26 UE)",
              leftLabel: "含骑手社保真实成本 ¥0.15/单（¥44.4 亿/年）",
              right: "¥0.65 → ¥0.80–1.00",
              rightLabel: "2027E → 2028E UE 均值回归路径",
            },
            anchor:
              "2026 年骑手社保已按 ¥0.15/单（全年 ¥44.4 亿）充分计入成本底座；随着阿里/京东补贴边际退潮，2027E UE 修复至 ¥0.65、2028E 修复至 ¥0.80–1.00，对应 2028E 含 SBC 真实归母利润 ¥295 亿。",
            so: "当前 ¥2,928 亿 核心 EV 仅相当于 9.9× 2028E 含 SBC 真实利润——这是罕见的底部定价。",
          },
          {
            judge: "核心判断三：硬科技股权矩阵打 45% 折价仍值 ¥310 亿，守住 3% 反转仓位",
            contrast: {
              left: "¥564 亿 硬科技股权",
              leftLabel: "宇树 ¥235 亿 + 理想 ¥97 亿 + 智谱 ¥52 亿 + 未上市 ¥180 亿",
              right: "HK$99.1 Base (+46.2%)",
              rightLabel: "6.28B 稀释股本 · SOTP 总股权 ¥5,309 亿",
            },
            anchor:
              "即便对宇树科技（688836.SH）、理想汽车、智谱（02513.HK）及未上市组合统一狠砍 45% 流动性折价（计 ¥310 亿），叠加 13.5x CLC（¥4,871 亿）、新业务 ¥550 亿 与扣减 SBC/总部现值 -¥814 亿，Base 仍达 HK$99.1（+46.2%）。",
            so: "净股本年化微幅摊薄 +0.95%（SBC ¥60 亿/年 > 回购），定位为 3% 权重的困境反转期权。",
          },
        ],
        footnotes: [
          { id: "1", text: "股本锚点：基本股本 6.17B 股，稀释股本 6.28B 股；按 HK$67.80 计稀释市值 HK$4,258 亿 / ¥3,631 亿 / $544 亿（vs DoorDash $767 亿）。" },
          { id: "2", text: "自由净现金逐项推导：毛现金 ¥1,575 亿（现金 ¥1,041 亿 + 短投 ¥534 亿）− 债务 ¥887 亿 = ¥688 亿 − 租约 ¥55 亿 − 商家/用户备付金缺口 ¥192.8 亿（¥292 亿+¥120.3 亿−受限 ¥219.5 亿）− 叮咚 ¥48 亿 = ¥392.2 亿。" },
        ],
      },
      en: {
        title: "One-Page Verdict: Local-Commerce Leader at 9.9x Core EV Beyond Peak Subsidies",
        stance: "At HK$67.80 (¥363.1B cap), stripping ¥39.22B free net cash and ¥31.0B tech stakes leaves Core EV at ¥292.8B (9.9x 2028E owner profit) vs. HK$99.1 Base (+46.2%)",
        summary:
          "Meituan is emerging from the fiercest subsidy trough of 2026: holding a 50:40:10 order share (~84M daily orders, >60% GTV) while 3Q26 delivery UE scraped bottom at ¥0.08–0.15, Keeta Saudi turned profitable in 3Q26, and Brazil expansion paused. Ex-free cash and discounted hard-tech stakes, Core EV is ¥292.8B ($43.9B vs. DoorDash $76.7B).",
        points: [
          {
            judge: "Thesis #1: Defuse all 5 accounting traps before sizing the rebound",
            contrast: {
              left: "¥68.8B Optical Net Cash",
              leftLabel: "Gross ¥157.5B − Debt ¥88.7B",
              right: "¥39.22B Free Net Cash",
              rightLabel: "-43% cut for float shortfall, leases & Dingdong",
            },
            anchor:
              "3Q26 GAAP OP (¥2,740.6M) relied on +¥2,347.3M FVTPL and +¥1,015.9M other gains (pure operating profit was -¥371.4M), while -¥12.2B sat in OCI losses. Deducting ¥5.5B leases, ¥19.28B merchant/user float shortfall, and ¥4.8B Dingdong cash cuts net cash by 43% to ¥39.22B.",
            so: "Anchoring SOTP to ¥39.22B free net cash prevents overpaying for restricted float.",
          },
          {
            judge: "Thesis #2: Rider social security is priced in; UE recovery drives 2028E ¥29.5B",
            contrast: {
              left: "¥0.08–0.15 (3Q26 UE)",
              leftLabel: "Absorbs ¥0.15/order rider social security (¥4.44B/yr)",
              right: "¥0.65 → ¥0.80–1.00",
              rightLabel: "2027E → 2028E unit-economics path",
            },
            anchor:
              "With ¥0.15/order social-security costs already embedded in 2026, moderating rival subsidies lift UE toward ¥0.65 (2027E) and ¥0.80–1.00 (2028E), supporting ¥29.5B in 2028E incl-SBC owner profit.",
            so: "At ¥292.8B Core EV, the core franchise trades at just 9.9x 2028E owner earnings.",
          },
          {
            judge: "Thesis #3: 45%-discounted tech portfolio adds ¥31.0B; Base HK$99.1 (+46.2%)",
            contrast: {
              left: "¥56.4B Tech Stakes",
              leftLabel: "Unitree ¥23.5B + Li Auto ¥9.7B + Zhipu ¥5.2B + Private ¥18B",
              right: "HK$99.1 Base (+46.2%)",
              rightLabel: "¥530.9B SOTP equity / 6.28B shares",
            },
            anchor:
              "Marking ¥56.4B in hard-tech stakes down 45% to ¥31.0B alongside 13.5x CLC (¥487.1B), ¥55B New Initiatives, and -¥81.4B SBC/HQ PV yields HK$99.1 (+46.2%).",
            so: "Net share dilution (+0.95%/yr as SBC ¥6B > buybacks) warrants a disciplined 3% China/HK turnaround weight.",
          },
        ],
        footnotes: [
          { id: "1", text: "Shares: 6.17B basic / 6.28B diluted; HK$425.8B / ¥363.1B / $54.4B cap at HK$67.80 (vs. DoorDash $76.7B)." },
          { id: "2", text: "Free net cash: ¥157.5B gross cash (¥104.1B + ¥53.4B) − ¥88.7B debt = ¥68.8B − ¥5.5B lease − ¥19.28B float shortfall (¥29.2B + ¥12.03B − ¥21.95B restricted) − ¥4.8B Dingdong = ¥39.22B." },
        ],
      },
    },

    {
      id: "pnl-traps",
      released: true,
      layout: "sheet",
      source: "美团 3Q26 财报（截至 2026-09-30，收入/分部利润/纯经营还原零差额表，单位：RMB 百万）",
      zh: {
        title: "3Q26 全口径利润表 & 财报除水：为什么纯经营利润实为 -¥3.71 亿？",
        stance: "核心本地商业赚回 ¥57.04 亿（7.29% OPM），但新业务与总部合计 -¥29.63 亿，剔除 FVTPL 与其他收益后主业微亏 -¥3.71 亿",
        summary:
          "3Q26 美团合并营收同比增长 +21.6% 至 ¥1,155.56 亿（商品零售大增 +75.8% 摊薄毛利率），分部合计严丝合缝落至 ¥27.41 亿 GAAP 营业利润。但逐行揭开营业利润内部构成，FVTPL 公允变动（+¥23.47 亿）与其他收益（+¥10.16 亿）才是盈利正数的真正来源。",
        sheet: {
          caption: "3Q26 美团两分部收入、利润及纯经营利润逐项核对明细（单位：亿元）",
          kpis: [
            { label: "3Q26 合并总营收", value: "¥1,155.56 亿", note: "+21.6% 同比", tone: "good" },
            { label: "核心本地商业 OP", value: "+¥57.04 亿", note: "7.29% 营利率 · 补贴谷底", tone: "neutral" },
            { label: "GAAP / Non-IFRS NI", value: "¥2,070.5 / ¥18.5 亿", note: "Adj. EBITDA ¥45.81 亿", tone: "neutral" },
            { label: "纯经营 OP (ex-FVTPL)", value: "-¥3.71 亿", note: "剔 ¥23.47 亿 + ¥10.16 亿", tone: "warn" },
          ],
          headers: ["3Q26 营收 （亿元）", "营业利润 （亿元）", "占比与会计陷阱穿透"],
          rows: [
            {
              label: "核心本地商业 (CLC)",
              badge: "基本盘",
              tone: "good",
              indent: 1,
              cells: [
                { text: "¥782.82 亿", delta: "+16.8%", deltaTone: "good", align: "right" },
                { text: "+¥57.04 亿", align: "right" },
                "7.29% OPM｜商家 ¥434.07 亿 + 配送 ¥288.74 亿 + 商品 ¥42.61 亿 (+75.8%) + 其他 ¥17.4 亿",
              ],
            },
            {
              label: "新业务 (New Initiatives)",
              badge: "沙特盈利",
              tone: "neutral",
              indent: 1,
              cells: [
                { text: "¥372.74 亿", delta: "+32.9%", deltaTone: "good", align: "right" },
                { text: "-¥13.12 亿", align: "right" },
                "-3.52% OPM｜Keeta 沙特于 3Q26 首季盈利、巴西已暂停扩亏，小象超市高增摊薄毛利率",
              ],
            },
            {
              label: "未分配项目 (含 SBC)",
              indent: 1,
              cells: [
                { text: "—", align: "right" },
                { text: "-¥16.51 亿", align: "right" },
                "总部管理及全公司股权激励摊销（年化 SBC ~¥60 亿，年净股本摊薄 +0.95%）",
              ],
            },
            {
              label: "= 合并总营收 / GAAP OP",
              rowKind: "subtotal",
              cells: [
                { text: "¥1,155.56 亿", delta: "+21.6%", deltaTone: "good", tone: "highlight", align: "right" },
                { text: "¥27.41 亿", tone: "highlight", align: "right" },
                "5,704.0 − 1,312.0 − 1,651.4 = 2,740.6（账目吻合）；GAAP NI ¥20.7 亿",
              ],
            },
            {
              label: "− FVTPL 收益 & 其他收益",
              badge: "会计陷阱 #1",
              tone: "warn",
              indent: 1,
              cells: [
                { text: "—", align: "right" },
                { text: "-¥33.63 亿", tone: "warn", align: "right" },
                "含 FVTPL 公允变动收益 ¥23.47 亿 + 其他收益 ¥10.16 亿（含小额差异归并）",
              ],
            },
            {
              label: "= 纯经营营业利润 (剔除投资收益)",
              rowKind: "total",
              cells: [
                { text: "—", align: "right" },
                { text: "-¥3.71 亿", tone: "bad", align: "right" },
                "实证 Q3 补贴大战下主业微亏；另有 -¥122 亿 FVOCI 亏损（智谱/宇树重估）藏在 OCI",
              ],
            },
          ],
          callout: {
            title: "骑手社保真实成本已锁定：¥0.15/单（¥44.4 亿/年）",
            body: "2026 年全年按实际覆盖估算骑手社保成本为 ¥0.15/单（¥44.4 亿/年），已完全吸收在当前 UE ¥0.08–0.15 的谷底盈利能力中，不再是未知黑天鹅。",
            tone: "info",
          },
        },
      
        deepDives: [
          {
            "tag": "财报除水",
            "prompt": "美团 Q3 账面明明赚了 ¥27.4 亿营业利润，为什么说纯主业其实微亏 ¥3.7 亿？",
            "summary": "核心结论：账面盈利全靠投资浮盈（+¥23.5 亿）和政府补贴等其他收益（+¥10.2 亿）撑着——扣掉这两笔非经营进账，主业在激烈补贴战下其实微亏 -¥3.71 亿。",
            "points": [
              {
                "label": "利润拆解：外卖基本盘还在赚钱，但被新业务和总部吃光",
                "value": "核心本地商业 +¥57.04 亿 · 新业务与总部 -¥29.63 亿",
                "text": "受零售补贴拖累，核心本地商业营业利润率压低到了 7.29% 的谷底。"
              },
              {
                "label": "两笔非经营进账撑起账面正数",
                "value": "公允价值变动 +¥23.47 亿 + 其他收益 +¥10.16 亿",
                "text": "把这两笔不能当饭吃的浮盈和杂项收益剔干净，就能看到补贴战最惨烈时主业其实处于微亏边缘。"
              }
            ]
          }
        ],
      },
      en: {
        title: "3Q26 Zero-Diff P&L & Traps: Why Pure Operating Profit Was -¥371.4M",
        stance: "CLC earned +¥5,704.0M (7.29% OPM), but stripping +¥2,347.3M FVTPL and +¥1,015.9M other gains leaves pure operating profit at -¥371.4M",
        summary:
          "3Q26 revenue grew +21.6% YoY to ¥115,555.9M (merchandise retail +75.8% diluting GM), tying cleanly to ¥2,740.6M GAAP OP. Forensic adjustment reveals FVTPL (+¥2,347.3M) and other gains (+¥1,015.9M) carried GAAP profit above zero, alongside a -¥12.2B FVOCI loss hidden in OCI.",
        sheet: {
          caption: "3Q26 Meituan Segment P&L & Pure-Operating Tie-Out (RMB M)",
          kpis: [
            { label: "3Q26 Total Revenue", value: "¥115,555.9M", note: "+21.6% YoY", tone: "good" },
            { label: "CLC Operating Profit", value: "+¥5,704.0M", note: "7.29% OPM · Subsidy trough", tone: "neutral" },
            { label: "GAAP / Non-IFRS NI", value: "¥2,070.5 / ¥1,850.3M", note: "Adj. EBITDA ¥4,580.6M", tone: "neutral" },
            { label: "Pure Operating Profit", value: "-¥371.4M", note: "Ex-FVTPL ¥2,347.3M & other ¥1,015.9M", tone: "warn" },
          ],
          headers: ["3Q26 Rev (¥M)", "OP (¥M)", "Mix & Accounting Forensics"],
          rows: [
            {
              label: "Core Local Commerce (CLC)",
              badge: "Core Anchor",
              tone: "good",
              indent: 1,
              cells: [
                { text: "¥78,282.0M", delta: "+16.8%", deltaTone: "good", align: "right" },
                { text: "+¥5,704.0M", align: "right" },
                "7.29% OPM | Merchant ¥43,407M + Delivery ¥28,874M + Goods ¥4,261M (+75.8%) + Other ¥1,740M",
              ],
            },
            {
              label: "New Initiatives",
              badge: "Saudi Profit",
              tone: "neutral",
              indent: 1,
              cells: [
                { text: "¥37,273.9M", delta: "+32.9%", deltaTone: "good", align: "right" },
                { text: "-¥1,312.0M", align: "right" },
                "-3.52% OPM | Keeta Saudi profitable in 3Q26; Brazil paused; grocery mix trims GM",
              ],
            },
            {
              label: "Unallocated (incl. SBC)",
              indent: 1,
              cells: [
                { text: "—", align: "right" },
                { text: "-¥1,651.4M", align: "right" },
                "Corporate overhead & SBC (~¥6B/yr; +0.95% net annual share dilution)",
              ],
            },
            {
              label: "= Total Rev / GAAP OP",
              rowKind: "subtotal",
              cells: [
                { text: "¥115,555.9M", delta: "+21.6%", deltaTone: "good", tone: "highlight", align: "right" },
                { text: "¥2,740.6M", tone: "highlight", align: "right" },
                "5,704.0 − 1,312.0 − 1,651.4 = 2,740.6 (0.00 diff); GAAP NI ¥2,070.5M",
              ],
            },
            {
              label: "− FVTPL & Other Gains",
              badge: "Trap #1",
              tone: "warn",
              indent: 1,
              cells: [
                { text: "—", align: "right" },
                { text: "-¥3,363.2M", tone: "warn", align: "right" },
                "FVTPL gains ¥2,347.3M + other gains ¥1,015.9M",
              ],
            },
            {
              label: "= Pure Operating Profit",
              rowKind: "total",
              cells: [
                { text: "—", align: "right" },
                { text: "-¥371.4M", tone: "bad", align: "right" },
                "Confirms slight core operating loss at subsidy peak; -¥12.2B FVOCI loss in OCI",
              ],
            },
          ],
          callout: {
            title: "Rider Social Security Quantified: ¥0.15/Order (¥4.44B/yr)",
            body: "Realistic 2026 social-security burden of ¥0.15/order (¥4.44B annualized) is already absorbed inside Q3's ¥0.08–0.15 trough UE.",
            tone: "info",
          },
        },
      },
    },

    {
      id: "cash-sotp-bridge",
      released: true,
      layout: "bridge",
      source: "美团 3Q26 净现金除水推导（¥39.22B）与去重 SOTP 估值桥（Base ¥530.9B / HK$99.1）",
      zh: {
        title: "去重 SOTP 估值桥：真实自由净现金 ¥392 亿 + 硬科技 ¥310 亿 → HK$99.1",
        stance: "严守除水纪律（净现金砍 -43%、科技股权打 45% 折价、扣 -¥814 亿 SBC/总部现值），SOTP 仍给出 HK$99.1（+46.2%）",
        summary:
          "美团估值分歧全在两处：一是 ¥688 亿 账面净现金扣掉商家/用户备付金缺口（¥192.8 亿）与叮咚买菜（¥48 亿）后仅剩 ¥392.2 亿；二是宇树科技（688836.SH ~¥235 亿）、理想（~¥97 亿）、智谱（02513.HK ~¥52 亿）与未上市（~¥180 亿）合计 ¥564 亿 科技股权打 45% 折价计 ¥310 亿。去重加总得 ¥5,309 亿（HK$99.1/股）。",
        bridge: {
          caption: "美团 Base 去重 SOTP 估值桥（单位：亿元；487.1 + 55.0 − 81.4 + 39.2 + 31.0 = 530.9）",
          steps: [
            {
              label: "1. 核心本地商业 (CLC: ¥440 亿 × 0.82 × 13.5x)",
              value: 487.1,
              kind: "base",
              display: "¥4,871 亿",
              note: "假设 2028E UE 修复至 ¥0.80–1.00，税前核心利润 ¥440 亿（税后 18% 税率乘 13.5x）。",
            },
            {
              label: "2. + 新业务估值 (小象 + Keeta 沙特)",
              value: 55.0,
              kind: "add",
              display: "+¥550 亿",
              note: "Keeta 沙特已在 3Q26 单季盈利、巴西止血，小象超市高增支撑独立估值。",
            },
            {
              label: "3. − 总部费用 & 年化 ¥60 亿 SBC 现值",
              value: -81.4,
              kind: "sub",
              display: "-¥814 亿",
              note: "严格扣除未分配总部费用与永久性股权激励（SBC ~¥60 亿/年）资本化负值。",
            },
            {
              label: "4. + 除水后真实自由净现金",
              value: 39.2,
              kind: "add",
              display: "+¥392 亿",
              note: "由 ¥688 亿 表观净现金扣除 ¥55 亿 租约、¥192.8 亿 备付金缺口与 ¥48 亿 叮咚现金，精准 ¥392.2 亿。",
            },
            {
              label: "5. + 硬科技股权投资 (45% 折价)",
              value: 31.0,
              kind: "add",
              display: "+¥310 亿",
              note: "宇树 ¥235 亿 + 理想 ¥97 亿 + 智谱 ¥52 亿 + 未上市 ¥180 亿 = ¥564 亿 × 55% = ¥310 亿。",
            },
            {
              label: "= Base SOTP 股权总值 (HK$99.1/股)",
              value: 530.9,
              kind: "total",
              display: "¥5,309 亿",
              note: "按 6.28B 稀释股本与 CNY/HKD 1.1728 折算为 HK$99.1/股（较现价 HK$67.80 +46.2%）。",
            },
          ],
        },
      
        deepDives: [
          {
            "tag": "现金挤水与科技股",
            "prompt": "美团账面 ¥688 亿净现金为什么要狠砍 43%？那怎么还能算出 HK$99.1？",
            "summary": "核心结论：先老实扣掉商家用户备付金缺口（¥192.8 亿）、租约和收购叮咚现金，净现金只认 ¥392 亿；但即便如此苛刻，核心外卖修复加上打 55 折的硬科技持股仍值 HK$99.1。",
            "points": [
              {
                "label": "净现金狠挤水分：商家和用户的钱绝不乱算",
                "value": "账面 ¥688 亿 → 真实自由净现金 ¥392.2 亿",
                "text": "扣掉 ¥55 亿租约、¥192.8 亿备付金缺口和 ¥48 亿叮咚买菜现金，挤干每一分水分。"
              },
              {
                "label": "隐藏硬科技股权：宇树 + 理想 + 智谱打 55 折仍值 ¥310 亿",
                "value": "原值 ¥564 亿 → 狠打 45% 折价计 ¥310 亿",
                "text": "叠加上外卖单均盈利修复至 ¥0.8–1.0（核心商业估 ¥4,871 亿）以及沙特 Keeta 盈利、扣掉 ¥814 亿总部与股票奖金现值，仍比现价 HK$67.80 高 +46.2%。"
              }
            ]
          }
        ],
      },
      en: {
        title: "Deduplicated SOTP Bridge: ¥39.2B Free Cash + ¥31.0B Tech → HK$99.1",
        stance: "Even after cutting net cash by -43%, marking tech stakes down 45%, and deducting -¥81.4B SBC/HQ PV, SOTP reaches HK$99.1 (+46.2%)",
        summary:
          "Stripping ¥19.28B merchant/user float shortfall and ¥4.8B Dingdong outlay leaves ¥39.22B free cash; discounting ¥56.4B in Unitree, Li Auto, Zhipu, and private stakes by 45% adds ¥31.0B. Combined with 13.5x CLC (¥487.1B), ¥55B New Initiatives, and -¥81.4B SBC/HQ PV, SOTP totals ¥530.9B (HK$99.1/sh).",
        bridge: {
          caption: "Meituan Deduplicated Base SOTP Bridge (RMB B; 487.1 + 55.0 − 81.4 + 39.2 + 31.0 = 530.9)",
          steps: [
            {
              label: "1. Core Local Commerce (¥44B × 0.82 × 13.5x)",
              value: 487.1,
              kind: "base",
              display: "¥487.1B",
              note: "Assumes 2028E UE normalizes to ¥0.80–1.00 (¥44B pre-tax × 0.82 after-tax × 13.5x).",
            },
            {
              label: "2. + New Initiatives (Keeta + Grocery)",
              value: 55.0,
              kind: "add",
              display: "+¥55.0B",
              note: "Keeta Saudi turned profitable in 3Q26 while Brazil paused.",
            },
            {
              label: "3. − HQ Overhead & ¥6B/yr SBC PV",
              value: -81.4,
              kind: "sub",
              display: "-¥81.4B",
              note: "Capitalized deduction for unallocated corporate overhead and ongoing SBC.",
            },
            {
              label: "4. + Free Net Cash (Ex-Float)",
              value: 39.2,
              kind: "add",
              display: "+¥39.2B",
              note: "¥68.8B net cash less ¥5.5B leases, ¥19.28B float shortfall, and ¥4.8B Dingdong.",
            },
            {
              label: "5. + Hard-Tech Stakes (45% Discount)",
              value: 31.0,
              kind: "add",
              display: "+¥31.0B",
              note: "Unitree ¥23.5B + Li Auto ¥9.7B + Zhipu ¥5.2B + Private ¥18B = ¥56.4B × 55%.",
            },
            {
              label: "= Base SOTP Equity (HK$99.1/sh)",
              value: 530.9,
              kind: "total",
              display: "¥530.9B",
              note: "Across 6.28B diluted shares = HK$99.1/sh (+46.2% vs. HK$67.80).",
            },
          ],
        },
      },
    },

    {
      id: "valuation",
      released: true,
      layout: "scenarios",
      source: "美团 2028E 三情景标尺（Bear HK$47.5 / Base HK$99.1 / Bull HK$147.7，锚定 HK$67.80）",
      zh: {
        title: "三情景估值标尺 & 份额/UE 跟踪哨",
        stance: "Bear HK$47.5 (-29.9%) / Base HK$99.1 (+46.2%) / Bull HK$147.7 (+117.8%)，下行有底、向上看补贴退坡弹性",
        summary:
          "美团当前 Core EV 仅 9.9× 2028E 含 SBC 利润：只要外卖日单维持 50% 份额且 2027–2028 年 UE 爬回 ¥0.65→¥0.80–1.00，基准修复至 HK$99.1（+46.2%）水到渠成；若补贴战拖入持久战则下探 Bear HK$47.5（-29.9%），反之若硬科技上市重估叠加海外超预期则看 Bull HK$147.7。",
        scenarios: {
          caption: "12–18 个月美团（03690.HK）目标价区间（锚定 2026-12-09 收盘 HK$67.80）",
          cards: [
            {
              tag: "乐观情景 Bull (25%)",
              title: "补贴战全面收兵（UE >¥1.10）+ 宇树/智谱股权重估",
              headline: "HK$147.70 / 股",
              tone: "bull",
              range: { min: 132, max: 160, scaleMax: 170, baseline: 67.8, baselineLabel: "现价 HK$67.80", unit: "HK$" },
              metrics: [
                { label: "隐含 2028E 倍数", value: "18x+ CLC" },
                { label: "潜在上行空间", value: "+117.8%" },
                { label: "催化引擎", value: "Keeta + 硬科技套现" },
              ],
              premise: "外卖与到店利润率全面恢复，叠加宇树/智谱高估值变现催化分红回购。",
              verdict: "重返千亿美元级本地生活+AI 具身生态溢价。",
            },
            {
              tag: "基准情景 Base (55%)",
              title: "UE 修复至 ¥0.80–1.00，对齐去重 SOTP ¥5,309 亿",
              headline: "HK$99.10 / 股",
              tone: "base",
              range: { min: 88, max: 110, scaleMax: 170, baseline: 67.8, baselineLabel: "现价 HK$67.80", unit: "HK$" },
              metrics: [
                { label: "Core EV/28E 利润", value: "9.9x → 13.5x" },
                { label: "潜在上行空间", value: "+46.2%" },
                { label: "SOTP 总股值", value: "¥5,309 亿" },
              ],
              premise: "维持 50:40:10 行业份额，2027E UE 达 ¥0.65、2028E 达 ¥0.80–1.00。",
              verdict: "跨市场 B2 现金牛桶 3% 仓位的困境反转优选。",
            },
            {
              tag: "悲观情景 Bear (20%)",
              title: "阿里/京东重启无底线补贴，UE 长期锁死 <¥0.30",
              headline: "HK$47.50 / 股",
              tone: "bear",
              range: { min: 42, max: 54, scaleMax: 170, baseline: 67.8, baselineLabel: "现价 HK$67.80", unit: "HK$" },
              metrics: [
                { label: "潜在回撤", value: "-29.9%" },
                { label: "底线支撑", value: "¥392 亿 自由现金" },
                { label: "额外拖累", value: "+0.95% 股本摊薄" },
              ],
              premise: "外卖单均盈利无法修复叠加新业务扩亏，估值按公用事业底部 8x 定价。",
              verdict: "若日均份额跌破 45% 或新业务季度亏损重扩至 >¥30 亿，果断止损。",
            },
          ],
          gauges: {
            title: "美团每季必盯 4 项核心指针",
            items: [
              { index: "01", label: "外卖日单份额与 UE", signal: "紧盯 ~8,400 万日单与 50% 份额守门线，追踪 UE 从 ¥0.08–0.15 向 ¥0.65 爬坡" },
              { index: "02", label: "纯经营营业利润转正", signal: "剔除 FVTPL 与其他收益后何时由 -¥3.71 亿 真正转正" },
              { index: "03", label: "Keeta 中东扩利与新业务减亏", signal: "确认沙特盈利持续性及新业务整体亏损收敛至 -¥10 亿 以内" },
              { index: "04", label: "宇树/智谱市值与 OCI", signal: "跟踪硬科技持仓市值变化及公司何时重启覆盖 SBC 的回购" },
            ],
          },
        },
      },
      en: {
        title: "Three-Scenario Valuation Ruler & Share/UE Gauges",
        stance: "Bear HK$47.5 (-29.9%) / Base HK$99.1 (+46.2%) / Bull HK$147.7 (+117.8%)—skewed upside as subsidies normalize",
        summary:
          "With Core EV priced at just 9.9x 2028E owner profit, holding 50% order share while UE recovers from ¥0.08–0.15 toward ¥0.65 (2027E) and ¥0.80–1.00 (2028E) supports HK$99.1 (+46.2%), whereas renewed price wars cap Bear at HK$47.5 (-29.9%).",
        scenarios: {
          caption: "12–18 Month Meituan (03690.HK) Target Ruler (vs. Dec 9 close HK$67.80)",
          cards: [
            {
              tag: "Bull Case (25%)",
              title: "Subsidy truce (UE >¥1.10) + hard-tech stake monetization",
              headline: "HK$147.70 / sh",
              tone: "bull",
              range: { min: 132, max: 160, scaleMax: 170, baseline: 67.8, baselineLabel: "Spot HK$67.80", unit: "HK$" },
              metrics: [
                { label: "Implied 2028E", value: "18x+ CLC" },
                { label: "Upside", value: "+117.8%" },
                { label: "Catalyst", value: "Keeta + Tech Gains" },
              ],
              premise: "Delivery and in-store margins rebound cleanly while Unitree/Zhipu stakes monetize.",
              verdict: "Re-rates toward global local-commerce platform multiples.",
            },
            {
              tag: "Base Case (55%)",
              title: "UE normalizes to ¥0.80–1.00 (SOTP ¥530.9B)",
              headline: "HK$99.10 / sh",
              tone: "base",
              range: { min: 88, max: 110, scaleMax: 170, baseline: 67.8, baselineLabel: "Spot HK$67.80", unit: "HK$" },
              metrics: [
                { label: "Core EV/28E", value: "9.9x → 13.5x" },
                { label: "Upside", value: "+46.2%" },
                { label: "SOTP Equity", value: "¥530.9B" },
              ],
              premise: "Holds 50:40:10 share as UE recovers to ¥0.65 in 2027E and ¥0.80–1.00 in 2028E.",
              verdict: "3% contrarian China/HK recovery weight.",
            },
            {
              tag: "Bear Case (20%)",
              title: "Prolonged price war pins UE <¥0.30",
              headline: "HK$47.50 / sh",
              tone: "bear",
              range: { min: 42, max: 54, scaleMax: 170, baseline: 67.8, baselineLabel: "Spot HK$67.80", unit: "HK$" },
              metrics: [
                { label: "Downside", value: "-29.9%" },
                { label: "Floor Support", value: "¥39.2B Free Cash" },
                { label: "Drag", value: "+0.95% dilution" },
              ],
              premise: "Alibaba/JD escalate subsidies indefinitely, trapping core margins.",
              verdict: "Cut if order share falls <45% or New Initiatives losses re-widen >¥3B/qtr.",
            },
          ],
          gauges: {
            title: "4 Mandatory Quarterly KPIs",
            items: [
              { index: "01", label: "Order Share & UE", signal: "Defend ~84M daily orders (50% share) as UE climbs from ¥0.08–0.15 toward ¥0.65" },
              { index: "02", label: "Pure Operating Profit", signal: "Watch ex-FVTPL operating profit flip cleanly back into the black" },
              { index: "03", label: "Keeta & New Initiatives", signal: "Verify sustained Saudi profitability and group New Initiatives loss <¥1B" },
              { index: "04", label: "Tech Stakes & Buybacks", signal: "Monitor Unitree/Zhipu valuations and buybacks offsetting ¥6B/yr SBC" },
            ],
          },
        },
      },
    },
  ],
};
