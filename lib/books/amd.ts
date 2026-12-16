import type { Book } from "../types";

export const amdBook: Book = {
  id: "amd",
  shelf: "company",
  updated: "2026-12-09",
  frame: {
    zh: {
      title: "读超威半导体（NASDAQ: AMD）先抓这三问",
      points: [
        "2026 Q3 营收跳至 $133.77 亿（数据中心 +97%）、Q4 指引冲向 $170 亿，为何股价却自高点 $658.52 重挫 -34.9% 至 $428.69？",
        "向 OpenAI 与 Meta 各发 1.6 亿股（合计 3.2 亿股）$0.01 绩效认股权证，是“花钱买收入”的循环陷阱，还是苏姿丰击穿 CUDA 垄断的阳谋？穿透稀释与 SBC 后真实 P/E 到底是多少？",
        "面对 15x 的 NVIDIA 与 19x 的 Broadcom，AMD 在 Helios 2nm 机架与 EPYC Venice 放量周期中，$377 审慎底座与 $508 共识基准该怎么定价、怎么配仓？",
      ],
    },
    en: {
      title: "Read AMD (NASDAQ: AMD) through three questions",
      points: [
        "Q3 2026 revenue surged to $13.38B (Data Center +97%) and Q4 guides to $17.0B—why did AMD stock drop -34.9% from $658.52 to $428.69?",
        "Are the 320M $0.01 performance warrants granted to OpenAI and Meta a bad round-tripping gimmick, or Lisa Su's masterstroke to crack CUDA—and what is AMD's true P/E after full warrant dilution and SBC?",
        "Against 15x NVIDIA and 19x Broadcom, how should investors frame AMD's $377 conservative floor vs. $508 consensus target during the Helios 2nm rack ramp?",
      ],
    },
  },
  zh: {
    title: "超威半导体：3.2 亿股权证迷雾与 AI 算力第二极核",
    stance: "以股换单不是骗局而是破壁 CUDA 的顶级阳谋，但估值必须强制按 19.95 亿全权证股本 + 扣 SBC 重算",
    blurb:
      "基于 2026 Q3 10-Q、12 GW OpenAI/Meta 权证协议与 World Labs 交割：全口径多维利润表拆透 Q3 利润与递延税对冲，双轴呈现 Q1→Q4E 爆发与 FAD 四年杠杆，散点对标 AI 算力五巨头，硬刚 Helios vs. Vera Rubin，桥接 16.6→19.95 亿股本稀释，并给出价格击球区与三核配比。",
  },
  en: {
    title: "AMD: 320M Warrants & the #2 AI Compute Pole",
    stance: "Equity-for-scale is a bold CUDA-breaking masterstroke—but valuation must enforce 1.995B post-warrant shares and deduct SBC",
    blurb:
      "Built from Q3 2026 10-Q, 12 GW OpenAI/Meta warrants, and the World Labs closing: zero-diff Q3 P&L sheet, Q1–Q4E ramp & 4-year FAD model, 5-giant scatter, Helios vs. Vera Rubin compare, 1.66B→1.995B share dilution bridge, supply/geo stress flow, ecosystem Mermaid, and strike-zone scenarios.",
  },
  chapters: [
    // 1. Core Verdict (thesis)
    {
      id: "verdict",
      released: true,
      layout: "thesis",
      source: "AMD Q3 2026 Form 10-Q（2026-11-03）、OpenAI/Meta 权证公告、World Labs 交割公告；收盘价截至 2026-12-07",
      zh: {
        title: "一页定调：破壁 CUDA 的阳谋，与必须重算的全权证估值账",
        stance: "A- 类处于经营杠杆临界点的 AI 算力第二极核：35% 深度回调至 $428.69 后泡沫已大部挤干，但必须严守全稀释 + 扣 SBC 纪律",
        summary:
          "把 AMD 的 3.2 亿股绩效认股权证想象成“让两大顶级大厨（OpenAI/Meta）入股自家新开的重型厨房”——只有他们真买满 12 GW 算力且把股价干到 $600 才能全额拿股。截至 2026-12-07 收盘 $428.69，现实市值 $7,181 亿（16.75 亿股），穿透全部权证后隐含全稀释市值 $8,552 亿（19.95 亿股）。",
        points: [
          {
            judge: "逆向分歧一：3.2 亿股权证不是“坏循环融资”，而是击穿 CUDA 的最顶级阳谋",
            contrast: {
              left: "12 GW + $600",
              leftLabel: "OpenAI/Meta 全额归属的双重硬门槛",
              right: "$10.97 亿亏损",
              rightLabel: "Q3 营业外非现金重估（不损经营现金）",
            },
            anchor:
              "面对 NVIDIA 20 年 CUDA 铜墙铁壁，单靠卖卡永远打不破生态锁死；苏姿丰把 OpenAI 与 Meta 绑成“准 8% 股东”，强迫两大模型厂派出千人工程师军团共建 ROCm 7 开源栈，换来千亿美元级 Helios 交付底座与永续软件护城河。",
            so: "Q3 利润表 -$10.97 亿权证重估亏损纯属非现金会计噪音（且被 +$5.55 亿递延税收益对冲半数），切忌误判为主业恶化。",
          },
          {
            judge: "逆向分歧二：拒绝 24.3x 幻觉，强制按 19.95 亿股 + 扣 SBC 重算真实 P/E",
            contrast: {
              left: "24.3x P/E",
              leftLabel: "华尔街表观 2027E（16.6 亿未归属股本）",
              right: "29.0x / ~33x",
              rightLabel: "全权证 Non-GAAP / 再扣 $27 亿 SBC 真实 P/E",
            },
            anchor:
              "截至 Q3 末 3.2 亿股权证尚无一股归属，完全未计入 16.60 亿 GAAP 稀释分母；加上 11 月全股收购 World Labs 新发 0.15 亿股与每年 $20 亿+ SBC，AMD 已从温和缩股逆转为激进股权扩张期。",
            so: "正因穿透后估值并不算“白菜价”，股价才在财报超预期后从 $658 回调 35%；但回落到 $428.69 后泡沫已基本挤干。",
          },
          {
            judge: "硬件与双底盘：MI455X 显存带宽首超 Rubin + EPYC 46.2% 营收霸权",
            contrast: {
              left: "432GB / 23.3 TB/s",
              leftLabel: "MI455X 显存容量与带宽（2nm）",
              right: "46.2% 份额",
              rightLabel: "EPYC 服务器 CPU 营收市占（Venice 爆单）",
            },
            anchor:
              "AI Agent 爆发把数据中心 CPU:GPU 配比从 1:8 拉回 1:1，2nm EPYC Venice 2027 出货直指 675 万颗（超 NVIDIA Vera）；叠加 Embedded 40.9% 营利率印钞机与 Q4 $170 亿（+66% 同比）强指引，S 曲线斜率已从 PPT 照进财报。",
            so: "在 $360–$430 恐慌区具备极佳 18–24 个月非对称赔率，但严禁在 $600+ 权证解锁情绪高潮追高。",
          },
        ],
        footnotes: [
          { id: "1", text: "现实股本 16.75 亿股 = Q3 加权稀释 16.60 亿股 + 2026-11-13 全股收购 World Labs（~$82 亿）新发 ~0.15 亿股。" },
          { id: "2", text: "管理层 FAD 3–5 年长期目标：数据中心营收破 $1,000 亿、Non-GAAP 毛利率 55%–58%、营利率 >35%、FCF 利润率 >25%、EPS >$20。" },
        ],
      },
      en: {
        title: "One-Page Verdict: CUDA-Breaking Masterstroke, Post-Warrant Pricing",
        stance: "Class A- #2 AI compute challenger at peak operating leverage: the 35% drop to $428.69 wrung out froth, but price on 1.995B shares + post-SBC",
        summary:
          "Think of AMD's 320M penny warrants as giving the world's two top chefs (OpenAI & Meta) equity in your new kitchen—vesting only if they buy 12 GW of gear and push the stock to $600. At $428.69 (Dec 7 close), current cap is $718.1B (1.675B shares), rising to $855.2B on 1.995B post-warrant shares.",
        points: [
          {
            judge: "Variant #1: 320M warrants aren't bad round-tripping—they crack CUDA's moat",
            contrast: {
              left: "12 GW + $600",
              leftLabel: "Dual vesting gate for OpenAI & Meta",
              right: "$1.10B Charge",
              rightLabel: "Q3 non-cash mark-to-market (no cash drain)",
            },
            anchor:
              "Selling standalone GPUs could never breach NVIDIA's 20-year CUDA wall. Turning OpenAI and Meta into quasi-8% owners compels both frontier labs to commit thousands of engineers to co-build ROCm 7, securing a $100B+ Helios backlog and durable software lock-in.",
            so: "Q3's -$1,097M non-cash warrant remeasurement (half-hedged by a +$555M tax benefit) is accounting noise, not operational decay.",
          },
          {
            judge: "Variant #2: Reject headline 24.3x P/E—enforce 1.995B shares + SBC deduction",
            contrast: {
              left: "24.3x P/E",
              leftLabel: "Sell-side 2027E on 1.66B pre-warrant shares",
              right: "29.0x / ~33x",
              rightLabel: "Post-warrant Non-GAAP / Post-SBC true P/E",
            },
            anchor:
              "Zero warrant shares had vested by Q3 end, leaving them completely outside the 1.66B GAAP denominator. Combined with 15M new shares for World Labs and $2B+ annual SBC, AMD has flipped from mild buybacks to aggressive equity-funded expansion.",
            so: "That hidden dilution explains the -35% pullback from $658 after a beat-and-raise; at $428.69, valuation froth is largely cleared.",
          },
          {
            judge: "Hardware & CPU floor: MI455X tops Rubin HBM4 + EPYC holds 46.2% share",
            contrast: {
              left: "432GB / 23.3 TB/s",
              leftLabel: "MI455X HBM4 capacity & bandwidth (2nm)",
              right: "46.2% Share",
              rightLabel: "EPYC server CPU revenue share (Venice ramp)",
            },
            anchor:
              "AI Agents are reversing CPU:GPU ratios from 1:8 back toward 1:1, driving 6.75M projected 2027 EPYC Venice shipments (ahead of NVIDIA Vera). Paired with 40.9% OPM Embedded and a $17.0B (+66% YoY) Q4 guide, the S-curve is now in reported numbers.",
            so: "The $360–$430 panic zone offers compelling 18–24M asymmetry, while chasing above $600 invites warrant-unlock supply.",
          },
        ],
        footnotes: [
          { id: "1", text: "Current 1.675B shares = 1.660B Q3 diluted shares + ~15M shares issued Nov 13, 2026 for the ~$8.2B all-stock World Labs deal." },
          { id: "2", text: "Management FAD 3–5Y targets: Data Center >$100B, Non-GAAP GM 55%–58%, OPM >35%, FCF margin >25%, Non-GAAP EPS >$20." },
        ],
      },
    },

    // 2. Zero-Diff 2026 Q3 P&L Breakdown (sheet)
    {
      id: "pnl-sankey",
      released: true,
      layout: "sheet",
      source: "AMD Q3 2026 Form 10-Q（截至 2026-09-26，分部营收/分部营利/GAAP 净利润全线 0.00 差额轧平）",
      zh: {
        title: "全口径利润表：2026 Q3 $133.77 亿营收 → 权证与递延税全穿透",
        stance: "实体经营强悍（数据中心营利率飙至 33.7%），但历史并购摊销、SBC 与 $10.97 亿权证重估撕裂了 GAAP 与 Non-GAAP",
        summary:
          "AMD 是美股半导体中 GAAP 与 Non-GAAP 剪刀差最剧烈的标的：2026 Q3 三大分部精确加总至 $133.77 亿 营收（+45% 同比，差额 0.00），毛利 $72.1 亿 扣除研发、管销与无形资产摊销后录得 $28.32 亿 GAAP 营业利润（Non-GAAP 达 $39.23 亿；扣 SBC 真实主业营业利润 $34 亿）。",
        sheet: {
          caption: "2026 Q3 AMD 利润表十行速览（从分部营收至 GAAP 净利润，逐项核对）",
          kpis: [
            { label: "Q3 合并营收", value: "$133.77 亿", note: "+45% 同比 · DC 占 63.9%", tone: "good" },
            { label: "GAAP 营业利润", value: "$28.32 亿", note: "扣 SBC 真主业 $34 亿", tone: "good" },
            { label: "权证重估亏损", value: "-$10.97 亿", note: "非现金 · 计入营业外", tone: "bad" },
            { label: "GAAP 净利润", value: "$24.28 亿", note: "+$5.55 亿 税益缓冲半数亏损", tone: "warn" },
          ],
          headers: ["Q3 金额", "占营收比", "一句话看懂"],
          rows: [
            {
              label: "数据中心 DC",
              badge: "主引擎",
              tone: "good",
              indent: 1,
              cells: [
                { text: "$85.46 亿", delta: "+97%", deltaTone: "good", tone: "good", align: "right" },
                { text: "63.9%", progress: 64, align: "right" },
                "营利 $28.82 亿（营利率 33.7%），绝对增长主力",
              ],
            },
            {
              label: "客户端与游戏",
              indent: 1,
              cells: [
                { text: "$37.22 亿", delta: "-8%", deltaTone: "bad", align: "right" },
                { text: "27.8%", progress: 28, align: "right" },
                "PC +7%（$29.49 亿）稳健，游戏主机（$7.73 亿）进入末期",
              ],
            },
            {
              label: "嵌入式 FPGA",
              badge: "现金牛",
              tone: "good",
              indent: 1,
              cells: [
                { text: "$11.09 亿", delta: "+29%", deltaTone: "good", align: "right" },
                { text: "8.3%", progress: 8, align: "right" },
                "营利率高达 40.9%（$4.53 亿），走出库存周期",
              ],
            },
            {
              label: "= 合并总营收",
              rowKind: "subtotal",
              cells: [
                { text: "$133.77 亿", delta: "+45%", deltaTone: "good", tone: "highlight", align: "right" },
                { text: "100.0%", align: "right" },
                "三大分部营收相加与总营收完全吻合",
              ],
            },
            {
              label: "− 营业成本 COGS",
              indent: 1,
              cells: [
                { text: "-$61.67 亿", tone: "warn", align: "right" },
                { text: "46.1%", progress: 46, align: "right" },
                "余下 GAAP 毛利 $72.1 亿（53.9% / Non-GAAP 56.0%）",
              ],
            },
            {
              label: "− 研发、管销与摊销",
              indent: 1,
              cells: [
                { text: "-$43.78 亿", align: "right" },
                { text: "32.7%", progress: 33, align: "right" },
                "研发 $28.03 亿 + 管销 $12.98 亿 + 历史并购摊销 $2.77 亿",
              ],
            },
            {
              label: "= GAAP 营业利润",
              badge: "真主业 $34 亿",
              tone: "good",
              rowKind: "subtotal",
              cells: [
                { text: "$28.32 亿", delta: "+123%", deltaTone: "good", tone: "good", align: "right" },
                { text: "21.2%", progress: 21, align: "right" },
                "Non-GAAP $39.23 亿；扣 $5.23 亿 SBC 后真营利 $34 亿",
              ],
            },
            {
              label: "− 利息与权证重估",
              badge: "非现金亏损",
              tone: "bad",
              indent: 1,
              cells: [
                { text: "-$9.64 亿", tone: "bad", status: "bad", align: "right" },
                { text: "-7.2%", align: "right" },
                "含 -$10.97 亿 权证亏损 + 利息 -$6,200 万 + 其他 +$1.95 亿",
              ],
            },
            {
              label: "+ 递延税益与联营",
              badge: "税益对冲",
              tone: "good",
              indent: 1,
              cells: [
                { text: "+$5.6 亿", tone: "good", status: "good", align: "right" },
                { text: "+4.2%", align: "right" },
                "递延所得税收益 +$5.55 亿（-29.7% 税率）缓冲半数权证损",
              ],
            },
            {
              label: "= GAAP 归母净利润",
              badge: "账目吻合",
              tone: "good",
              rowKind: "total",
              cells: [
                { text: "$24.28 亿", delta: "+95%", deltaTone: "good", tone: "highlight", align: "right" },
                { text: "18.2%", align: "right" },
                "EPS $1.46 · Non-GAAP $2.09 · 扣 SBC 真实 ~$1.78",
              ],
            },
          ],
          callout: {
            title: "一句话看懂三轨 EPS：$1.46 太低，$2.09 偏高，真实看 ~$1.78",
            body: "GAAP $1.46 被营业外非现金权证重估压低；卖方 Non-GAAP $2.09 又忽略了每年 $20 亿的 SBC 稀释。加回历史摊销与权证噪音、保留 SBC 后的真实所有者盈利约 $29.5 亿（EPS ~$1.78），是最公允的估值尺子。",
            tone: "tip",
          },
        },
        appendix: {
          title: "展开核对：2026 Q3 & 9M 精确分部营业利润与真实所有者盈利调节（$M）",
          intro: "区分“可剔除的历史 Xilinx 摊销”与“绝不能剔除的真金白银 SBC”：",
          items: [
            { label: "Q3 分部营利 → GAAP OP", value: "$39.08 亿 − $10.76 亿 = $28.32 亿", note: "DC $28.82 亿 + C&G $5.73 亿 + Embedded $4.53 亿 = $39.08 亿；减 All Other（摊销 $5.34 亿 + SBC $5.23 亿 + 并购 $1,900 万）= $28.32 亿" },
            { label: "9M 2026 精确分部营收", value: "$351.66 亿（已超 FY25 全年）", note: "DC $210.39 亿 (59.83%) + C&G $111.68 亿 (31.76%) + Embedded $29.59 亿 (8.41%)，差额 0.00" },
            { label: "9M 2026 精确分部营利", value: "$94.91 亿 − $31.93 亿 = $62.98 亿", note: "DC $65.84 亿 + C&G $17.3 亿 + Embedded $11.77 亿 − All Other $31.93 亿 = GAAP OP $62.98 亿，差额 0.00" },
            { label: "买方真实所有者盈利（Q3）", value: "OP $34 亿 / NI ~$29.5 亿", note: "Non-GAAP OP $39.23 亿 − SBC $5.23 亿 = $34 亿；Non-GAAP NI $34.71 亿 直接扣税前 SBC（未计税盾偏保守）≈ $29.5 亿（EPS ~$1.78）" },
          ],
        },
      },
      en: {
        title: "Zero-Diff P&L: Q3 2026 $13.38B Revenue, Warrant Loss & Tax Hedge",
        stance: "Core operations are surging (33.7% DC OPM), while Xilinx amortization, SBC, and a $1.10B warrant charge split GAAP from Non-GAAP",
        summary:
          "AMD carries one of the widest GAAP-to-Non-GAAP spreads in semiconductors: Q3 2026 segments sum cleanly to $13,377M (+45% YoY, 0.00 diff), flowing through $7,210M gross profit to $2,832M GAAP EBIT ($3,923M Non-GAAP; $3,400M true owner EBIT post-SBC).",
        sheet: {
          caption: "Q3 2026 AMD 10-Row Zero-Diff P&L Walkthrough ($M)",
          kpis: [
            { label: "Q3 Total Revenue", value: "$13,377M", note: "+45% YoY · DC 63.9%", tone: "good" },
            { label: "GAAP Operating Inc.", value: "$2,832M", note: "Post-SBC Owner $3,400M", tone: "good" },
            { label: "Warrant Charge", value: "-$1,097M", note: "Non-cash · below EBIT", tone: "bad" },
            { label: "GAAP Net Income", value: "$2,428M", note: "+$555M tax hedge cushions 50%", tone: "warn" },
          ],
          headers: ["Q3 ($M)", "% of Rev", "Plain-English Takeaway"],
          rows: [
            {
              label: "Data Center",
              badge: "Engine",
              tone: "good",
              indent: 1,
              cells: [
                { text: "$8,546M", delta: "+97%", deltaTone: "good", tone: "good", align: "right" },
                { text: "63.9%", progress: 64, align: "right" },
                "$2,882M EBIT (33.7% OPM); primary growth engine",
              ],
            },
            {
              label: "Client & Gaming",
              indent: 1,
              cells: [
                { text: "$3,722M", delta: "-8%", deltaTone: "bad", align: "right" },
                { text: "27.8%", progress: 28, align: "right" },
                "Client +7% ($2,949M); Gaming ($773M) late-cycle",
              ],
            },
            {
              label: "Embedded FPGA",
              badge: "Cash Cow",
              tone: "good",
              indent: 1,
              cells: [
                { text: "$1,109M", delta: "+29%", deltaTone: "good", align: "right" },
                { text: "8.3%", progress: 8, align: "right" },
                "40.9% OPM ($453M); inventory digestion complete",
              ],
            },
            {
              label: "= Total Net Revenue",
              rowKind: "subtotal",
              cells: [
                { text: "$13,377M", delta: "+45%", deltaTone: "good", tone: "highlight", align: "right" },
                { text: "100.0%", align: "right" },
                "All 3 segments reconcile cleanly (0.00 diff)",
              ],
            },
            {
              label: "− Cost of Sales (COGS)",
              indent: 1,
              cells: [
                { text: "-$6,167M", tone: "warn", align: "right" },
                { text: "46.1%", progress: 46, align: "right" },
                "Leaves $7,210M GAAP Gross Profit (53.9% / 56.0% NG)",
              ],
            },
            {
              label: "− R&D, MG&A & Amort.",
              indent: 1,
              cells: [
                { text: "-$4,378M", align: "right" },
                { text: "32.7%", progress: 33, align: "right" },
                "R&D $2,803M + MG&A $1,298M + M&A amort. $277M",
              ],
            },
            {
              label: "= GAAP Operating Inc.",
              badge: "Owner $3,400M",
              tone: "good",
              rowKind: "subtotal",
              cells: [
                { text: "$2,832M", delta: "+123%", deltaTone: "good", tone: "good", align: "right" },
                { text: "21.2%", progress: 21, align: "right" },
                "Non-GAAP $3,923M; less $523M SBC = $3,400M owner EBIT",
              ],
            },
            {
              label: "− Interest & Warrants",
              badge: "Non-Cash Hit",
              tone: "bad",
              indent: 1,
              cells: [
                { text: "-$964M", tone: "bad", status: "bad", align: "right" },
                { text: "-7.2%", align: "right" },
                "-$1,097M warrant charge + -$62M interest + $195M other",
              ],
            },
            {
              label: "+ Tax Benefit & Equity",
              badge: "Tax Hedge",
              tone: "good",
              indent: 1,
              cells: [
                { text: "+$560M", tone: "good", status: "good", align: "right" },
                { text: "+4.2%", align: "right" },
                "+$555M deferred tax benefit (-29.7% rate) offsets half the hit",
              ],
            },
            {
              label: "= GAAP Net Income",
              badge: "0.00 Diff",
              tone: "good",
              rowKind: "total",
              cells: [
                { text: "$2,428M", delta: "+95%", deltaTone: "good", tone: "highlight", align: "right" },
                { text: "18.2%", align: "right" },
                "EPS $1.46 · Non-GAAP $2.09 · Post-SBC Owner ~$1.78",
              ],
            },
          ],
          callout: {
            title: "Three-Track EPS in One Line: $1.46 Too Low, $2.09 Too High, ~$1.78 True",
            body: "GAAP $1.46 is dragged by non-cash warrant mark-to-market; Non-GAAP $2.09 ignores ~$2B/yr of real SBC dilution. Adding back legacy amortization and warrant noise while keeping SBC yields ~$2,950M owner earnings (~$1.78/sh).",
            tone: "tip",
          },
        },
        appendix: {
          title: "Reconciliation: Q3 & 9M Exact Segment EBIT and Owner Earnings ($M)",
          intro: "Separating historical Xilinx amortization (add back) from recurring SBC (deduct):",
          items: [
            { label: "Q3 Segment → GAAP OP", value: "$3,908M − $1,076M = $2,832M", note: "DC $2,882M + C&G $573M + Embedded $453M = $3,908M; less All Other ($534M amort + $523M SBC + $19M M&A) = $2,832M" },
            { label: "9M 2026 Exact Revenue", value: "$35,166M (>FY25 full year)", note: "DC $21,039M (59.83%) + C&G $11,168M (31.76%) + Embedded $2,959M (8.41%); 0.00 diff" },
            { label: "9M 2026 Exact EBIT", value: "$9,491M − $3,193M = $6,298M", note: "DC $6,584M + C&G $1,730M + Embedded $1,177M − All Other $3,193M = $6,298M; 0.00 diff" },
            { label: "Q3 True Owner Earnings", value: "OP $3,400M / NI ~$2,950M", note: "Non-GAAP OP $3,923M − $523M SBC = $3,400M; Non-GAAP NI $3,471M less pre-tax SBC (conservative, ex-tax shield) ≈ $2,950M ($1.78/sh)" },
          ],
        },
      },
    },

    // 3. Quarterly Inflection & 4-Year FAD Model (chart: combo)
    {
      id: "ramp-combo",
      released: true,
      layout: "chart",
      chart: "combo",
      source: "AMD 2026 Q1–Q3 10-Q、Q4 2026 官方指引（$17.0B ±3%）及 Financial Analyst Day（FAD）长期财务框架",
      zh: {
        title: "指数级放量拐点：Q1→Q4E 阶梯跳升与 2028 千亿数据中心推演",
        stance: "Q4 单季营收跳向 $170 亿（+66% 同比）、数据中心环比暴增 ~50%，管理层 2027 展望 >80% 增速直奔 FAD 千亿大关",
        summary:
          "2026 年的 AMD 正跨过最暴力的经营杠杆临界点：前三季度营收已超 2025 全年，Q4 Helios 首批放量直接把数据中心单季拉到 ~$128 亿（年化破 $510 亿）；按基准模型推演，2027–2028 年总营收冲刺 $950 亿 → $1,280 亿，FCF 利润率将从 12.5% 井喷至 26.2%。",
        comboChart: {
          caption: "2026 Q1–Q4E 单季总营收（左轴柱状，$B）vs. 数据中心占比（右轴折线，%）",
          categories: ["26 Q1", "26 Q2", "26 Q3", "26 Q4E 指引"],
          barName: "合并总营收",
          barValues: [10.25, 11.54, 13.38, 17.0],
          barSuffix: "B",
          lineName: "数据中心占比",
          lineValues: [56.6, 58.2, 63.9, 75.4],
          lineSuffix: "%",
        },
        appendix: {
          title: "展开核对：2025A–2028E 四年动态经营杠杆模型 vs. 管理层 FAD 目标",
          intro: "基准情景（Base Case）完整展示“2026 备货现金谷底 → 2027–2028 盈利与 FCF 双爆发”轨迹：",
          items: [
            { label: "合并总营收（25A→28E）", value: "$34.6 → $52.2 → $95.0 → $1,280 亿", note: "2027E 同比 +82%（吻合管理层 >80% 展望）；FAD 长期 CAGR >35%" },
            { label: "数据中心营收与占比", value: "$16.6 → $33.9 → $72.5 → $1,020 亿", note: "占比从 48.0% 跃升至 79.7%，2028 跨越 FAD >$1,000 亿 千亿里程碑" },
            { label: "Non-GAAP 营利率 / 净利", value: "22.2% → 28.6% → 35.5% → 37.0%", note: "Non-GAAP 净利 $6.84 → $13.5 → $29.5 → $410 亿；扣 SBC 真实净利达 $268 亿 (27E) / $378 亿 (28E)" },
            { label: "自由现金流 FCF（利润率）", value: "$4.6 → $6.5 → $21.5 → $335 亿", note: "备货正常化后 FCF 利润率从 12.5% 飙至 22.6% (27E) / 26.2% (28E，达标 FAD >25%)" },
            { label: "双轨 EPS（表观 / 全权证 / 扣 SBC）", value: "27E: $17.61 / $15.40 / $13.99", note: "2028E 全稀释 Non-GAAP EPS 达 $20.55（穿透权证仍破 $20！），扣 SBC 真实 EPS $18.95（现价 22.6x）" },
          ],
        },
      },
      en: {
        title: "Inflection Slope: Q1–Q4E Ramp & the $100B Data Center Path",
        stance: "Q4 revenue jumps to $17.0B (+66% YoY) as Data Center leaps ~50% QoQ, tracking management's >80% 2027 growth outlook",
        summary:
          "AMD is crossing its steepest operating-leverage inflection: 9M sales already topped FY25, and Q4's initial Helios ramp lifts Data Center to ~$12.8B ($51B+ run-rate). Our 4-year Base model scales revenue to $95B (27E) and $128B (28E) as FCF margin rebounds from 12.5% to 26.2%.",
        comboChart: {
          caption: "Q1–Q4E 2026 Total Revenue (Left Bars, $B) vs. Data Center Mix (Right Line, %)",
          categories: ["26 Q1", "26 Q2", "26 Q3", "26 Q4E Guide"],
          barName: "Total Revenue",
          barValues: [10.25, 11.54, 13.38, 17.0],
          barSuffix: "B",
          lineName: "Data Center Mix",
          lineValues: [56.6, 58.2, 63.9, 75.4],
          lineSuffix: "%",
        },
        appendix: {
          title: "4-Year Base Model (FY25A–FY28E) vs. Management FAD Long-Term Targets",
          intro: "Mapping the transition from 2026 working-capital absorption to 2027–2028 FCF harvesting:",
          items: [
            { label: "Total Revenue (25A→28E)", value: "$34.6 → $52.2 → $95.0 → $128.0B", note: "+82% in 2027E (matching >80% management outlook); FAD target >35% CAGR" },
            { label: "Data Center Rev & Mix", value: "$16.6 → $33.9 → $72.5 → $102.0B", note: "Mix climbs from 48.0% to 79.7%, crossing FAD's >$100B threshold in 2028E" },
            { label: "Non-GAAP OPM / Net Inc.", value: "22.2% → 28.6% → 35.5% → 37.0%", note: "Non-GAAP NI $6.84 → $13.5 → $29.5 → $41.0B; post-SBC owner NI $26.8B (27E) / $37.8B (28E)" },
            { label: "Free Cash Flow (% Margin)", value: "$4.6 → $6.5 → $21.5 → $33.5B", note: "FCF margin inflects from 12.5% to 22.6% (27E) and 26.2% (28E, beating FAD >25%)" },
            { label: "Dual EPS (Headline / Warrant / Owner)", value: "27E: $17.61 / $15.40 / $13.99", note: "2028E post-warrant Non-GAAP EPS hits $20.55 (topping $20 even after dilution); owner EPS $18.95 (22.6x spot)" },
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
      source: "NVIDIA Q3 FY27、Broadcom / Intel / Marvell / AMD 2026 Q3 财报及 2026 年 12 月初市场估值",
      zh: {
        title: "AI 算力五巨头估值象限：15x 英伟达 vs. 29x 全权证 AMD",
        stance: "NVIDIA 凭 74% 垄断毛利只卖 15x，资金愿给 56% 毛利的 AMD 29x，赌的是“从 8% 抢到 20%”的市占率翻倍弹性",
        summary:
          "把五家 AI 算力龙头放进“毛利率定价权（横轴）× 2027E Forward P/E（纵轴）”二维象限，能一眼看清资金的真实算盘：NVIDIA 体量已达年化 $4,300 亿被给了见顶防线估值（15x），而 AMD 作为唯一通用 GPU 第二供应源，享有反“英伟达税”的战略买盘与基数翻倍弹性。",
        scatterChart: {
          caption: "2026 年 12 月 AI 算力五巨头：Non-GAAP 毛利率（横轴 %）vs. 2027E Forward P/E（纵轴 x；AMD 取全权证口径）",
          xLabel: "Non-GAAP 毛利率（生态定价权）",
          xSuffix: "%",
          yLabel: "2027E Forward P/E",
          ySuffix: "x",
          xMid: 60,
          yMid: 24,
          quadrants: ["高壁垒高溢价", "高弹性重估区", "低估值周期区", "垄断低估区"],
          points: [
            { label: "NVIDIA (NVDA)", x: 74, y: 15, size: 100, note: "市值 ~$3.16 万亿 · DC 单季 $1,076 亿 (+110%) · CUDA 垄断税" },
            { label: "Broadcom (AVGO)", x: 77, y: 18.5, size: 68, note: "市值 ~$1.46 万亿 · AI ASIC 同比 +221% · TPU/MTIA 霸主" },
            { label: "AMD (全权证)", x: 56, y: 29, size: 46, highlight: true, note: "全权证市值 $8,550 亿（现实 $7,180 亿）· 开放全栈第二极核 + EPYC 46%" },
            { label: "Marvell (MRVL)", x: 61, y: 24, size: 22, note: "市值 ~$1,300 亿 · AWS Trainium 定制 + 1.6T 光电 DSP" },
            { label: "Intel (INTC)", x: 42.5, y: 35, size: 30, note: "市值 ~$3,210 亿 · 代工亏损扭曲 P/E，服务器 CPU 持续失血" },
          ],
        },
        appendix: {
          title: "展开核对：为什么资金愿给 AMD 高于 NVIDIA 的倍数？五维拆解",
          intro: "客观认清 AMD 的进攻弹性与 55%–56% 开放硬件毛利率上限：",
          items: [
            { label: "1. 市占率翻倍弹性", value: "8%–10% → 18%–22%", note: "NVIDIA 占 85%+ 份额基数高达 $4.3 万亿/年；AMD 刚破 $500 亿/年，抢下第二供应源即自带 2x–3x 份额红利" },
            { label: "2. 反“英伟达税”刚需", value: "云巨头绝不容单一 90% 垄断", note: "自研 ASIC 周期长达 2–3 年难追新算子，AMD 是唯一可编程通用 GPU 机架级制衡者" },
            { label: "3. AI Agent 逆转 CPU 地位", value: "EPYC 46.2% 营收市占", note: "Agent 沙箱把 CPU:GPU 拉回 1:1；2nm Venice 2027 出货预计 675 万颗反超 NVIDIA Vera（575 万颗）" },
            { label: "4. 毛利率天花板清醒认知", value: "55%–56% vs. 74%–77%", note: "开放机架硬件难拿 CUDA 垄断税，盈利弹性靠费用率摊薄（DC 营利率已从 21.7% 飙至 33.7%）" },
            { label: "5. ZT Systems 留脑去壳", value: "$440 亿 买进 / $300 亿 卖厂", note: "保留千名超大规模机架设计工程师、剥离低毛利制造给 Sanmina，保全 55% 毛利且提速 Helios 12–18 个月" },
          ],
        },
      },
      en: {
        title: "AI Compute 5-Giant Scatter: 15x NVIDIA vs. 29x Post-Warrant AMD",
        stance: "NVIDIA trades at 15x on 74% monopoly margins; investors pay 29x for 56%-GM AMD to capture share doubling from 8% to 20%",
        summary:
          "Plotting Non-GAAP Gross Margin (x-axis) against 2027E Forward P/E (y-axis) exposes the market's calculus: NVIDIA's $430B+ run-rate earns a peak-cycle 15x multiple, while AMD commands a strategic second-source premium and small-base share torque.",
        scatterChart: {
          caption: "Dec 2026 AI Silicon Leaders: Non-GAAP Gross Margin (x, %) vs. 2027E Forward P/E (y, x; AMD post-warrant)",
          xLabel: "Non-GAAP Gross Margin (Pricing Power)",
          xSuffix: "%",
          yLabel: "2027E Forward P/E",
          ySuffix: "x",
          xMid: 60,
          yMid: 24,
          quadrants: ["High Moat / High P/E", "Share-Torque Zone", "Cyclical Value", "Monopoly Value"],
          points: [
            { label: "NVIDIA (NVDA)", x: 74, y: 15, size: 100, note: "~$3.16T cap · $107.6B Q3 DC (+110%) · CUDA full-stack tax" },
            { label: "Broadcom (AVGO)", x: 77, y: 18.5, size: 68, note: "~$1.46T cap · AI ASIC +221% YoY · TPU/MTIA powerhouse" },
            { label: "AMD (Post-Warrant)", x: 56, y: 29, size: 46, highlight: true, note: "$855B post-warrant cap ($718B current) · #2 open full-stack + 46% EPYC" },
            { label: "Marvell (MRVL)", x: 61, y: 24, size: 22, note: "~$130B cap · AWS Trainium ASIC + 1.6T optical DSP" },
            { label: "Intel (INTC)", x: 42.5, y: 35, size: 30, note: "~$321B cap · Foundry losses distort P/E; server CPU share eroding" },
          ],
        },
        appendix: {
          title: "Five-Dimension Deep Dive: Why Capital Pays More for AMD Than NVIDIA",
          intro: "Weighing AMD's share-gain torque against its 55%–56% open-hardware margin ceiling:",
          items: [
            { label: "1. Small-Base Share Torque", value: "8%–10% → 18%–22%", note: "NVIDIA's 85%+ share ($430B/yr) caps incremental multiple; AMD doubling share off $50B/yr drives 2x–3x independent upside" },
            { label: "2. Anti-'NVIDIA Tax' Mandate", value: "Hyperscalers need #2 GPU", note: "Custom ASICs take 2–3 years and lag new operators; AMD is the sole programmable GPU rack counterweight" },
            { label: "3. AI Agent CPU Reversal", value: "46.2% EPYC Rev Share", note: "Agent sandboxes push CPU:GPU back to 1:1; 2nm Venice projected at 6.75M units in 2027 vs NVIDIA Vera's 5.75M" },
            { label: "4. Honest Margin Ceiling", value: "55%–56% vs. 74%–77%", note: "Open racks cannot charge CUDA's 74% tax; profit expansion comes from OpEx leverage (DC OPM 21.7% → 33.7%)" },
            { label: "5. ZT Systems Asset-Light Split", value: "$4.4B Buy / $3.0B Fab Sale", note: "Kept 1,000+ rack engineers while selling low-margin factories to Sanmina—defending 55% GM and cutting Helios TTM 12–18m" },
          ],
        },
      },
    },

    // 5. Helios vs Vera Rubin Head-to-Head (compare)
    {
      id: "helios-vs-rubin",
      released: true,
      layout: "compare",
      source: "AMD Helios / MI455X 架构披露、Mercury Research 2026 末数据、NVIDIA Vera Rubin NVL72 公开规格",
      zh: {
        title: "72 卡液冷整机架硬刚：AMD Helios vs. NVIDIA Vera Rubin",
        stance: "AMD 首次在 2nm 制程、432GB HBM4 容量（+50%）与 23.3 TB/s 带宽正面反超，但 UALink 与万卡训练软件栈仍需大考",
        summary:
          "AI 算力之争已从单卡决斗升级为 72 卡液冷整机架的系统战争。打个比方：Helios 像一辆货箱大了 50%、且零件全部开放标准的重卡，特别适合超大参数推理与长上下文；而 Vera Rubin 则是全套自研封闭变速箱的 F1 赛车，软件调优和万卡互联成熟度仍领先 1–2 年。",
        compare: {
          left: {
            name: "AMD Helios（72 × MI455X）",
            lines: [
              "制程先发：率先落地 TSMC 2nm + CDNA 5 架构",
              "显存反超：单卡 432 GB HBM4（+50%）/ 23.3 TB/s 带宽",
              "CPU 无缝兼容：2nm 256 核 EPYC Venice，零迁移成本",
              "开放生态：OCP 液冷机架 + ROCm 7（推理日零兼容）",
              "核心短板：首代 UALink 与万卡预训练软件落后 1–2 年",
            ],
          },
          right: {
            name: "NVIDIA Vera Rubin（NVL72）",
            lines: [
              "交付碾压：TSMC 3nm/定制节点，首季狂卖近 $200 亿",
              "显存略逊：单卡 288 GB HBM4 / ~22.0 TB/s 带宽",
              "互联金标准：NVLink 6（3.6 TB/s/卡）万卡训练最稳",
              "软件霸权：20 年 CUDA 锁死生态，撑起 74% 高毛利",
              "战略软肋：封闭机柜 + 高昂“英伟达税”倒逼客户扶二供",
            ],
          },
        },
      
        deepDives: [
          {
            "tag": "整机架对决",
            "prompt": "AMD Helios 显存比英伟达大 50%，为什么还是有很多大厂不敢直接全换？",
            "summary": "核心结论：Helios 像一辆货箱大了 50%、零件全开放的重卡，跑大模型推理极划算；但英伟达 Vera Rubin 像调校了 20 年的 F1 赛车，万卡联合训练和软件生态仍领先 1–2 年。",
            "points": [
              {
                "label": "硬件反超：2 纳米抢跑 + 显存大一半",
                "value": "单卡 432 GB 显存（+50%）",
                "text": "MI455X 率先用上台积电 2 纳米，单卡显存和 23.3 TB/s 带宽双双反超 Vera Rubin（288 GB），非常适合装下超大参数模型做长文本推理。"
              },
              {
                "label": "CPU 搭档：不用改代码直接升级",
                "value": "256 核 EPYC Venice 无缝兼容",
                "text": "服务器 CPU 本来就是 AMD 的强项，云大厂从老一代平滑升级到 2 纳米 EPYC 几乎零迁移成本，顺带拉动整机架捆绑出货。"
              },
              {
                "label": "真正的短板：万卡训练软件还落后一截",
                "value": "首代 UALink 晚熟 1–2 年",
                "text": "英伟达 NVLink 6 与 CUDA 锁死了万卡级大模型从零训练的稳定性；AMD 现阶段更现实的切入点是“推理降本 + 云大厂扶二供降英伟达税”。"
              }
            ],
            "more": {
              "buttonLabel": "继续深挖：72 卡整机架硬指标对比",
              "title": "AMD Helios vs. 英伟达 Vera Rubin 核心差距",
              "intro": "AI 算力已经从比单卡算力变成比整柜液冷交付和软件稳定性：",
              "items": [
                {
                  "label": "芯片制造工艺",
                  "value": "Helios 2 纳米 vs. Rubin 3 纳米定制",
                  "note": "AMD 首次在旗舰 AI 芯片制程上抢先一代"
                },
                {
                  "label": "单卡 HBM4 显存",
                  "value": "432 GB vs. 288 GB",
                  "note": "AMD 多出 50%，推理吞吐和长上下文优势明显"
                },
                {
                  "label": "卡间高速互联",
                  "value": "首代 UALink vs. NVLink 6 (3.6 TB/s)",
                  "note": "英伟达封闭互联在万卡集群训练中更稳定"
                },
                {
                  "label": "软件与生态壁垒",
                  "value": "开放 ROCm 7 vs. 20 年 CUDA",
                  "note": "推理已可日零迁移，但超大规模预训练软件仍需追赶"
                }
              ]
            }
          }
        ],
      },
      en: {
        title: "72-GPU Liquid-Cooled Rack Showdown: Helios vs. Vera Rubin",
        stance: "AMD leaps ahead on 2nm, 432GB HBM4 (+50%), and 23.3 TB/s bandwidth—but UALink and mega-cluster training software still face proof tests",
        summary:
          "AI silicon has moved from single cards to 72-GPU liquid-cooled racks. Think of Helios as an open-standard heavy hauler with a 50% larger memory bay built for giant MoE inference, while Vera Rubin is a closed-drivetrain F1 car still 1–2 years ahead in 10k-GPU training software.",
        compare: {
          left: {
            name: "AMD Helios (72 × MI455X)",
            lines: [
              "Leading node: first to TSMC 2nm + CDNA 5 architecture",
              "Memory lead: 432 GB HBM4 (+50%) & 23.3 TB/s bandwidth",
              "x86 host CPU: 2nm 256-core EPYC Venice, zero migration",
              "Open stack: OCP modular rack + ROCm 7 inference parity",
              "Key gap: gen-1 UALink & 10k-GPU training trail by 1–2 yrs",
            ],
          },
          right: {
            name: "NVIDIA Vera Rubin (NVL72)",
            lines: [
              "Ramp power: TSMC 3nm/custom, ~$20B shipped in Q1 ramp",
              "Memory trailed: 288 GB HBM4 & ~22.0 TB/s per GPU",
              "Interconnect gold: NVLink 6 (3.6 TB/s) rules mega-clusters",
              "CUDA fortress: 20-year lock-in sustains 74% gross margin",
              "Soft spot: closed rack & 'NVIDIA tax' drive #2-source demand",
            ],
          },
        },
      },
    },

    // 6. Share Dilution Bridge (bridge)
    {
      id: "warrant-bridge",
      released: true,
      layout: "bridge",
      source: "AMD Q3 2026 Form 10-Q 权证附注、2026-11-13 World Labs 交割公告、FY2025 Form 10-K 承诺附注",
      zh: {
        title: "股本稀释桥：16.60 亿 → 19.95 亿全权证阶梯与五大财报地雷",
        stance: "从 Q3 账面 16.60 亿股到满载 19.95 亿股存在 +20.2% 潜在扩张——估值分母不对齐，必中“假低估值”陷阱",
        summary:
          "很多投资者直接拿卖方 16.60 亿股算 24.3x P/E，却漏掉了刚刚全股交割的 World Labs（+0.15 亿股）和 OpenAI/Meta 合计 3.20 亿股 $0.01 认股权证。下桥将四级股本阶梯精确相加至 19.95 亿股（严丝合缝），并在附注亮清商誉、权证负债与回购真相。",
        bridge: {
          caption: "AMD 终局全权证稀释股本全口径阶梯桥（单位：百万股，exact 1,660 + 15 + 160 + 160 = 1,995）",
          steps: [
            {
              label: "1. Q3 2026 GAAP 稀释股本",
              value: 1660,
              kind: "base",
              display: "16.60 亿股",
              note: "卖方默认分母（基础流通股 ~16.40 亿股），尚不含 World Labs 与任何未归属权证；对应现价市值 $7,116 亿。",
            },
            {
              label: "2. + World Labs 全股交割",
              value: 15,
              kind: "add",
              display: "+0.15 亿股",
              note: "2026-11-13 完成 ~$82 亿全股收购李飞飞 World Labs，已交割必须 100% 计入现时股本（16.75 亿股 / $7,181 亿）。",
            },
            {
              label: "3. + OpenAI 6 GW 权证",
              value: 160,
              kind: "add",
              display: "+1.60 亿股",
              note: "2025-10 授予，行权价 $0.01，与 1–6 GW 采购及最高 $600 股价挂钩（Base 按 75% 概率折算 +1.20 亿股）。",
            },
            {
              label: "4. + Meta 6 GW 权证",
              value: 160,
              kind: "add",
              display: "+1.60 亿股",
              note: "2026-02 授予，同样 1–6 GW + $600 股价门槛；若全额归属，OpenAI 与 Meta 将各持 ~8% 成为超级战略股东。",
            },
            {
              label: "= 终局全权证稀释股本",
              value: 1995,
              kind: "total",
              display: "19.95 亿股",
              note: "四级相加：1,660 + 15 + 160 + 160 = 1,995（+20.2% 扩张），对应 $428.69 全稀释市值 $8,552 亿（Bull 必用分母）。",
            },
          ],
        },
        appendix: {
          title: "展开核对：认股权证双轨会计边界、商誉跃升与回购萎缩账本",
          intro: "逐项拆解 3.2 亿股权证会计分类、SBC 吞噬、商誉风险与 DEF 14A 治理核查：",
          items: [
            { label: "权证负债与会计分类边界", value: "$11.97 亿 负债 / ~$45 亿 待确认", note: "负债分类工具的公允价值重估（Q3 -$10.97 亿）入 Other income/expense（不扣表观营收），且触发 +$5.55 亿 递延税收益；剩余 ~$45 亿 授予日公允价值随 12 GW 达标按 ASC 606 客户激励摊销" },
            { label: "净缩股 → 净稀释全面逆转", value: "9M 回购仅 $2.21 亿 vs. $19.9 亿 SBC", note: "虽有 $92 亿剩余回购授权，但现金优先保备货；每年 $20 亿+ SBC 令真实所有者 EPS 比 Non-GAAP 低 14%–15%" },
            { label: "商誉跃升与 World Labs 赌注", value: "$254.7 亿 → ~$330 亿+", note: "李飞飞任 EVP 兼首席科学家卡位 Physical AI，但短期无规模营收，属 100% 股权换 3–5 年期权（9M 研发已增 +34% 至 $77.28 亿）" },
            { label: "治理与 13F 筹码锚点", value: "无双层投票权 / 贝莱德 ~9.3%", note: "苏姿丰 FY25 总薪酬 ~$5,520 万（2026 DEF 14A），按 10b5-1 常规减持但仍重仓数百万股；警惕 S-3 货架注册下权证达标后的套现抛压" },
          ],
        },
      
        deepDives: [
          {
            "tag": "股本稀释",
            "prompt": "OpenAI 和 Meta 拿走的 3.2 亿股超低价权证，到底会怎么摊薄普通股东？",
            "summary": "核心结论：别只拿账面 16.60 亿股算便宜估值！算上刚交割的 World Labs 和两家巨头的 3.2 亿股 $0.01 权证，终局股本会膨胀到 19.95 亿股（+20.2%）。",
            "points": [
              {
                "label": "隐形增发：两家巨头各拿 1.60 亿股“白送期权”",
                "value": "行权价仅 $0.01 · 共 3.20 亿股",
                "text": "OpenAI 和 Meta 各自签了最高 6 GW 采购与 $600 股价门槛对赌；一旦全部达标行权，两家巨头将各占 AMD 约 8% 股份。"
              },
              {
                "label": "并购摊薄 + 回购停滞：真实稀释超预期",
                "value": "9 个月仅回购 $2.21 亿 vs. 股票奖金 $19.9 亿",
                "text": "全股收购 World Labs 先加了 0.15 亿股，加上现金全拿去备货、几乎不回购，每年 $20 亿以上员工股票奖金让真实盈利比美化口径低 14%–15%。"
              },
              {
                "label": "递延税与权证浮亏：别被单季账面利润吓到",
                "value": "权证重估 -$10.97 亿 · 递延税对冲 +$5.55 亿",
                "text": "权证按市价重估会制造非现金账面波动，既不代表主业变差，也不会直接从营收里扣光现金，估值必须用动态股本 19.15–19.95 亿股。"
              }
            ],
            "more": {
              "buttonLabel": "继续深挖：16.60 亿到 19.95 亿股本阶梯",
              "title": "AMD 全权证稀释股本与四大财务暗账",
              "intro": "所有估值倍数必须统一换算到同一分母，才不会落入“假低市盈率”陷阱：",
              "items": [
                {
                  "label": "Q3 账面稀释股本",
                  "value": "16.60 亿股",
                  "note": "对应现价市值约 $7,116 亿，未含新并购与权证"
                },
                {
                  "label": "+ World Labs 全股交割",
                  "value": "+0.15 亿股（至 16.75 亿股）",
                  "note": "约 $82 亿全股收购，已交割必须 100% 计入现时股本"
                },
                {
                  "label": "+ OpenAI & Meta 权证",
                  "value": "+3.20 亿股（各 1.60 亿股）",
                  "note": "中性情景按 75% 归属计入（19.15 亿股），乐观满载 19.95 亿股"
                },
                {
                  "label": "商誉与未确认激励",
                  "value": "商誉升至 $330 亿+ · 待摊 ~$45 亿",
                  "note": "随 12 GW 交付分期抵扣或摊销，需盯紧每季利润率波动"
                }
              ]
            }
          }
        ],
      },
      en: {
        title: "Share Dilution Bridge: 1.66B → 1.995B Post-Warrant Ladder",
        stance: "Full warrant vesting expands AMD's share count by +20.2%—failing to align the denominator creates a 'cheap P/E' mirage",
        summary:
          "Sell-side consensus still divides by 1.66B pre-warrant shares for a 24.3x P/E, omitting 15M new World Labs shares and 320M penny warrants for OpenAI and Meta. This bridge reconciles all four dilution tiers cleanly to 1.995B shares (0.00 diff).",
        bridge: {
          caption: "AMD Full Post-Warrant Diluted Share Count Zero-Diff Bridge (M shares; exact 1,660 + 15 + 160 + 160 = 1,995)",
          steps: [
            {
              label: "1. Q3 2026 GAAP Diluted",
              value: 1660,
              kind: "base",
              display: "1.660B sh",
              note: "Consensus default (~1.64B basic), excluding World Labs and all unvested warrants ($711.6B cap at $428.69).",
            },
            {
              label: "2. + World Labs All-Stock",
              value: 15,
              kind: "add",
              display: "+15M sh",
              note: "~$8.2B all-stock acquisition closed Nov 13, 2026; must be 100% included in current shares (1.675B / $718.1B cap).",
            },
            {
              label: "3. + OpenAI 6 GW Warrants",
              value: 160,
              kind: "add",
              display: "+160M sh",
              note: "Oct 2025 grant at $0.01 strike tied to 1–6 GW milestones & up to $600 share price (75% weighted = +120M in Base).",
            },
            {
              label: "4. + Meta 6 GW Warrants",
              value: 160,
              kind: "add",
              display: "+160M sh",
              note: "Feb 2026 grant with matching 1–6 GW & $600 hurdles; full vesting makes OpenAI & Meta ~8% strategic owners each.",
            },
            {
              label: "= Post-Warrant Full Diluted",
              value: 1995,
              kind: "total",
              display: "1.995B sh",
              note: "Exact zero-diff: 1,660 + 15 + 160 + 160 = 1,995 (+20.2%), implying $855.2B full cap at $428.69 (mandatory Bull denominator).",
            },
          ],
        },
        appendix: {
          title: "Forensic Ledger: Warrant Accounting Boundary, Goodwill & Governance",
          intro: "Clarifying liability remeasurement vs. ASC 606 revenue incentives, SBC drag, and 13F ownership:",
          items: [
            { label: "Warrant Accounting Boundary", value: "$1,197M Liab. / ~$4.5B Unrecog.", note: "Liability mark-to-market (Q3 -$1,097M) hits Other income/expense (leaving revenue intact) with +$555M tax offset; ~$4.5B grant-date FV amortizes via ASC 606 customer-incentive rules as GW tranches vest" },
            { label: "Buyback Reversal & SBC", value: "$221M 9M Buyback vs $1.99B SBC", note: "$9.2B authorization remains unused to preserve ramp liquidity; recurring SBC trims true owner EPS 14%–15% below Non-GAAP" },
            { label: "Goodwill & World Labs Bet", value: "$25.47B → ~$33B+", note: "Dr. Fei-Fei Li joins as EVP & Chief Scientist for Physical AI, but near-zero revenue today makes it a 3–5Y equity-funded option (9M R&D +34% to $7.73B)" },
            { label: "Governance & 13F Anchors", value: "One-Share-One-Vote / BLK ~9.3%", note: "Lisa Su FY25 total pay ~$55.2M (2026 DEF 14A) with regular 10b5-1 sales yet multi-million share stake; monitor S-3 shelf resale risk once warrants vest" },
          ],
        },
      },
    },

    // 7. Physical Bottlenecks, Inventory Surge & China Stress Test (flow)
    {
      id: "supply-geo",
      released: true,
      layout: "flow",
      source: "AMD FY2025 Form 10-K（中国敞口与 $122 亿保底采购附注）、Q3 2026 10-Q 资产负债表与现金流",
      zh: {
        title: "三道现实考题：台积电/HBM4 卡脖子、百亿存货谷底与地缘压测",
        stance: "中国区即便极端腰斩也仅损 FY2027E EPS 5%–6%；真正的生死线在于 TSMC N2/CoWoS 配额与 $114.6 亿高价存货周转",
        summary:
          "作为纯 Fabless 设计巨头，AMD 就像没有自家厨房的顶级餐厅——菜谱再惊艳，也得在台积电 2nm 与 HBM4 巨头门口排在 NVIDIA 和苹果后面。本页串起上游采购锁单、Q3 超级备货现金谷底与中国区三档地缘压测三条传导链。",
        flow: {
          caption: "从上游晶圆/内存物理瓶颈 → 超级备货期 FCF 吸收 → 中美地缘三档压测的三段因果链",
          kickers: ["瓶颈与卡点", "现实传导与对冲", "买方核心结论"],
          stages: [
            {
              title: "阶段一：TSMC N2/CoWoS 与 HBM4 上游税",
              badge: "物理硬约束",
              tone: "warn",
              bottleneck: "MI455X BOM 中 HBM4 占 45%–50%、TSMC N2+CoWoS 占 30%–35%，排队顺位紧随体量 12 倍的 NVIDIA 与苹果；FY25 末账外已签 $122 亿不可撤销采购承诺（2026 履约 $85 亿），正扩容至数百亿。",
              catalyst: "若 2027 晶圆与 HBM4 综合涨价 +10%，即便仅向大客户传导一半，也仅压低综合毛利率 ~1.3–1.6 个百分点（EPS -$0.55~-$0.70 / ~3.5%）。",
              result: "涨价只是皮外伤，真正致命的是封装/HBM4 物理配额短缺导致 12 GW 交付延期与权证爬坡推迟。",
              metric: "$122 亿保底单 · +10% 涨价仅损 3.5% EPS",
            },
            {
              title: "阶段二：Q3 存货狂增 $30 亿砸出 FCF 谷底",
              badge: "超级备货期",
              tone: "mid",
              bottleneck: "Q3 单季 FCF 骤降至 $5.54 亿（OCF $12.02 亿 − CapEx $6.48 亿），8 月发债 $47.5 亿补流（总债升至 $70.8 亿，净现金仍达 $87.0 亿）。",
              catalyst: "穿透资产负债表可见：Q3 单季存货飙升 $30 亿至 $114.6 亿（较年底 +44.7%），专为兑现 Q4 $170 亿营收（单季跳增 $36 亿）与 Helios 发货；9M 累计 FCF 仍大增 +36.1% 至 $46.78 亿。",
              result: "眼下属健康备货，但 $115 亿高价 HBM4 存货放大了尾部风险——必须用 Q4/27Q1 交付与 DIO 周转严密验证非良率积压。",
              metric: "存货 $114.6 亿 (+44.7%) · 9M FCF $46.8 亿",
            },
            {
              title: "阶段三：22.4% 中国敞口三档地缘压力测试",
              badge: "风险已大幅稀释",
              tone: "fast",
              bottleneck: "FY25 中国（含港）营收 $77.51 亿（占 22.4%），2025 年因 MI308 出口管制计提 $4.40 亿净存货跌价。",
              catalyst: "2026–2027 北美五大云巨头爆发将中国占比自然稀释至 ~13%–15%（基准 $120 亿）。按边际净利率 28% 压测：-15% / -30% / -50% 分别拖累 2027E 全稀释 EPS -$0.26 / -$0.53 / -$0.88。",
              result: "即便中国区极端腰斩（-50%），对 2027E EPS 冲击仅 5%–6%，不动摇 Helios 主逻辑；真正尾部核弹是台海晶圆中断（全行业系统风险）。",
              metric: "中国 -50% 仅损 EPS $0.88 (~5–6%)",
            },
          ],
        },
      },
      en: {
        title: "Three Real-World Tests: TSMC/HBM4 Supply, $11.5B Inventory & China",
        stance: "Even a -50% China shock trims 2027E EPS by only 5%–6%; the real make-or-break sits in TSMC N2/HBM4 quotas and $11.46B inventory burn-off",
        summary:
          "As a pure Fabless designer, AMD is a world-class chef without its own kitchen—queuing behind NVIDIA and Apple at TSMC 2nm and HBM4 foundries. This flow connects off-BS wafer commitments, Q3's FCF trough, and 3-tier China decoupling stress tests.",
        flow: {
          caption: "Supply-Chain Physics → Hyper-Ramp Working Capital → Geopolitical Stress Transmission",
          kickers: ["Bottleneck", "Real-World Mechanics", "Buy-Side Verdict"],
          stages: [
            {
              title: "Stage 1: TSMC N2/CoWoS & HBM4 Upstream Tax",
              badge: "Physical Wall",
              tone: "warn",
              bottleneck: "HBM4 makes up 45%–50% of MI455X BOM and TSMC N2/CoWoS 30%–35%. YE25 off-BS unconditional purchase obligations already hit $12.2B ($8.5B due FY26) and are scaling into tens of billions.",
              catalyst: "A +10% wafer/HBM4 price hike (assuming 50% pass-through) shaves just ~1.3–1.6pct off FY27E GM (~$0.55–$0.70 or ~3.5% EPS impact).",
              result: "Pricing is manageable; the existential threat is physical CoWoS/HBM4 quota shortages delaying 12 GW rack deliveries.",
              metric: "$12.2B Take-or-Pay · +10% Cost = -3.5% EPS",
            },
            {
              title: "Stage 2: $3B Q3 Inventory Surge Creates FCF Valley",
              badge: "Hyper-Ramp",
              tone: "mid",
              bottleneck: "Q3 FCF fell to $554M ($1.20B OCF − $648M CapEx), prompting a $4.75B Aug senior-note issuance (total debt $7.08B; net cash still $8.70B).",
              catalyst: "Balance-sheet check shows Q3 inventories jumped +$3.0B QoQ to $11.46B (+44.7% YTD) to fulfill Q4's $17.0B guide (+$3.6B QoQ); 9M FCF still climbed +36.1% YoY to $4.68B.",
              result: "Healthy pre-staging today, but $11.5B of pricey HBM4 inventory raises write-down risk if yields stumble—verify via Q4/27Q1 DIO turnover.",
              metric: "$11.46B Inventory (+44.7%) · 9M FCF $4.68B",
            },
            {
              title: "Stage 3: 22.4% China Exposure 3-Tier Stress Test",
              badge: "Diluted Risk",
              tone: "fast",
              bottleneck: "China/HK accounted for 22.4% ($7.75B) of FY25 revenue, with $440M net FY25 MI308 export-control inventory charges.",
              catalyst: "North American Helios hyperscaler scale naturally dilutes China to ~13%–15% (~$12B base in 27E). At 28% incremental net margin, -15% / -30% / -50% cuts reduce post-warrant EPS by -$0.26 / -$0.53 / -$0.88.",
              result: "Even an extreme -50% China shock trims 2027E EPS by only 5%–6%; the true tail risk is Taiwan Strait wafer disruption (sector-wide).",
              metric: "-50% China Shock = -$0.88 EPS (~5–6%)",
            },
          ],
        },
      },
    },

    // 8. Multi-Act S-Curve & CUDA-Breaking Flywheel (mermaid)
    {
      id: "ecosystem-mermaid",
      released: true,
      layout: "mermaid",
      source: "AMD Helios 路线图、OpenAI/Meta 12 GW 合作、World Labs（李飞飞）物理 AI 整合披露",
      zh: {
        title: "破壁飞轮：从 EPYC 现金牛到 Helios + World Labs 物理 AI",
        stance: "教科书级三幕 S 曲线跃迁：PC/主机（百亿）→ EPYC 服务器 CPU（千亿）→ Helios 算力机架 + 物理 AI（万亿终局）",
        summary:
          "2009 年断臂剥离晶圆厂绑定台积电，让 AMD 完成了对 Intel 的百年逆袭；2025–2026 年苏姿丰再用“ZT 留脑去壳 + 3.2 亿股权证绑大厂 + 李飞飞空间智能”三连击，把单点芯片升级为能自我强化的开源全栈生态。",
        mermaid: {
          title: "AMD 2nm 开放机架破壁 CUDA 与物理 AI 飞轮",
          caption: "以 TSMC 2nm/Chiplet 与 EPYC 现金牛为底座，借 12 GW 绩效权证倒逼 ROCm 7 生态成熟，再向 World Labs 物理 AI 破圈",
          code: `flowchart LR
  FAB["TSMC 2nm<br/>轻资产极核"] --> HW["Venice + MI455X<br/>432GB HBM4"]
  HW --> RACK["Helios 72卡机架<br/>ZT设计 · Sanmina代工"]
  RACK -->|"3.2亿权证"| LABS["OpenAI + Meta<br/>12 GW 订单"]
  LABS --> ROCM["ROCm 7 破壁<br/>吸引云厂跟进"]
  RACK --> WL["World Labs $82 亿<br/>物理 AI 入口"]
  WL --> ROCM

  class FAB,HW core
  class RACK,ROCM growth
  class LABS capital
  class WL risk`,
          callout: {
            title: "为什么说“留脑卖壳 ZT Systems”是教科书级并购？",
            body: "2025 年 3 月 $44 亿收购 ZT Systems 后，AMD 迅速将重资产、低毛利的制造工厂以 ~$30 亿卖给 Sanmina 并签为首选代工，仅留下千余名超大规模机架系统工程师——既没稀释 55% 毛利率，又把 Helios 上市提速 12–18 个月。",
            tone: "tip",
          },
        },
      },
      en: {
        title: "CUDA-Breaking Flywheel: EPYC Cash Cow → Helios → Physical AI",
        stance: "Textbook multi-act TAM expansion: PC/Consoles ($10B+) → EPYC CPUs ($100B+) → Helios AI Racks + World Labs Physical AI ($1T+)",
        summary:
          "Shedding its fabs in 2009 to partner with TSMC let AMD topple Intel; in 2025–2026, Lisa Su combined the asset-light ZT Systems split, 320M customer warrants, and Fei-Fei Li's World Labs to turn discrete chips into a self-reinforcing open stack.",
        mermaid: {
          title: "AMD 2nm Open-Rack CUDA-Breaking & Physical AI Flywheel",
          caption: "Anchored by TSMC 2nm/Chiplet and EPYC cash flow, 12 GW warrants catalyze ROCm 7 adoption and extend into Physical AI",
          code: `flowchart LR
  FAB["TSMC 2nm<br/>Asset-Light"] --> HW["Venice + MI455X<br/>432GB HBM4"]
  HW --> RACK["Helios 72-GPU<br/>ZT + Sanmina"]
  RACK -->|"320M Warrants"| LABS["OpenAI + Meta<br/>12 GW Lock-In"]
  LABS --> ROCM["ROCm 7 Open<br/>Oracle / Azure"]
  RACK --> WL["World Labs $8.2B<br/>Physical AI"]
  WL --> ROCM

  class FAB,HW core
  class RACK,ROCM growth
  class LABS capital
  class WL risk`,
          callout: {
            title: "Why the ZT Systems 'Keep the Brains, Sell the Factory' Split Shines",
            body: "After buying ZT Systems for $4.4B in March 2025, AMD divested low-margin manufacturing to Sanmina for ~$3.0B while retaining 1,000+ hyperscale rack engineers—defending its 55% gross margin and accelerating Helios time-to-market by 12–18 months.",
            tone: "tip",
          },
        },
      },
    },

    // 9. Dual-Track Valuation, Strike Zone & 6 KPIs (scenarios)
    {
      id: "valuation",
      released: true,
      layout: "scenarios",
      source: "AMD 2027E 审慎 SOTP 底座（$376.6）与三情景标尺（$264/$508/$684）、价格击球区与 Kill Switch（基准价 $428.69）",
      zh: {
        title: "双轨估值阶梯、价格击球区与每季必看 6 大 KPI",
        stance: "审慎去泡沫底座在 $377（已触现价安全垫），共识交付基准看 $508.20（+18.5%），满载乐观 $684；实操配 50/25/25 算力铁三角",
        summary:
          "将 6.1 共识模型（$950 亿 营收 / $295 亿 Non-GAAP 净利 / $268 亿 扣 SBC 真实净利）与 6.2 审慎 SOTP 底座（$860 亿 营收 / 19.15 亿动态股本 → $376.6）无缝串联：现价 $428.69 已落入 $360–$430 分批左侧建仓区，对应 2028E 全稀释 P/E 仅 20.9x。",
        formula: {
          title: "审慎去泡沫底座（$860 亿 营收）vs. 共识基准（$950 亿 营收）双轨公式",
          expression: "审慎底座 = (四大主业 $7,068 亿 + World Labs $57 亿 + 净现金 $87 亿) ÷ 19.15 亿股 = $376.6 / 股",
          variables: [
            { symbol: "$7,068 亿", meaning: "四大主业分部合计：AI GPU $4,598 亿（38x）+ EPYC $1,690 亿（26x）+ 嵌入式 $420 亿（24x）+ 客户端/游戏 $360 亿（16x）" },
            { symbol: "$508.20", meaning: "共识基准 Base：兑现 $950 亿 营收 / $295 亿 Non-GAAP 净利 ÷ 19.15 亿股 × 33x（扣 SBC 真实净利 $268 亿）" },
            { symbol: "50 / 25 / 25", meaning: "AI 算力铁三角配比：NVIDIA 50%（15x 压舱）+ Broadcom 25%（19x ASIC）+ AMD 25%（份额翻倍弹性）" },
          ],
          note: "击球区纪律：<$350 黄金重仓；$360–$430 分批建仓；$480–$550 持有观察；>$620 逢高止盈（防范 $600 权证解锁抛压）。",
        },
        scenarios: {
          caption: "12–18 个月全稀释目标价标尺（锚定 2026-12-07 收盘价 $428.69，已强制扣入动态权证股本）",
          cards: [
            {
              tag: "乐观情景 Bull",
              title: "12 GW 加速拉货 + Oracle/Azure 扩单，营收破 $1,120 亿",
              headline: "$684.00 / 股",
              tone: "bull",
              range: {
                min: 594,
                max: 700,
                scaleMax: 720,
                baseline: 428.69,
                baselineLabel: "现价 $428.69",
                unit: "$",
              },
              metrics: [
                { label: "27E Non-GAAP / 真净利", value: "$360 亿 / $331 亿" },
                { label: "动态全权证股本", value: "20.00 亿股" },
                { label: "目标全稀释 P/E", value: "38.0x (真 41.3x)" },
                { label: "股价上行空间", value: "+59.6%" },
              ],
              premise: "OpenAI+Meta 加速提货叠加非权证云大厂跟进，ROCm 7 获广泛生态背书，3.2 亿股权证全额归属。",
              verdict: "兑现 2028 千亿数据中心愿景，5–10 年冲刺 $2 万亿–$3 万亿 俱乐部。",
            },
            {
              tag: "共识基准 Base",
              title: "Helios 如期放量 + Venice 满产，营收对齐 $950 亿",
              headline: "$508.20 / 股",
              tone: "base",
              range: {
                min: 462,
                max: 550,
                scaleMax: 720,
                baseline: 428.69,
                baselineLabel: "现价 $428.69",
                unit: "$",
              },
              metrics: [
                { label: "27E Non-GAAP / 真净利", value: "$295 亿 / $268 亿" },
                { label: "动态股本（75% 权证）", value: "19.15 亿股" },
                { label: "目标全稀释 P/E", value: "33.0x (真 36.3x)" },
                { label: "股价上行空间", value: "+18.5%" },
              ],
              premise: "MI455X/Helios 良率零延误交付，EPYC Venice 满产；若仅做到 $860 亿 保守底座则回归 $376.6 支撑位。",
              verdict: "A- 类高弹性进攻仓，当前 $428.69 已处于 3 批金字塔左侧布局甜点区。",
            },
            {
              tag: "悲观情景 Bear",
              title: "HBM4/CoWoS 卡脖子或 UALink 延期，杀回硬件周期",
              headline: "$264.00 / 股",
              tone: "bear",
              range: {
                min: 230,
                max: 300,
                scaleMax: 720,
                baseline: 428.69,
                baselineLabel: "现价 $428.69",
                unit: "$",
              },
              metrics: [
                { label: "27E Non-GAAP / 真净利", value: "$210 亿 / $186 亿" },
                { label: "动态股本（少量归属）", value: "17.50 亿股" },
                { label: "目标全稀释 P/E", value: "22.0x (真 24.8x)" },
                { label: "潜在回撤空间", value: "-38.4%" },
              ],
              premise: "2027 数据中心仅 ~$500 亿、Helios 良率跳票致权证难达标，市场剥离 AI 第二极核溢价。",
              verdict: "单票波动极大，必须严格控仓并通过 NVIDIA+Broadcom 三核组合分散风险。",
            },
          ],
          gauges: {
            title: "买方每季必盯 6 项核心 KPI 清单",
            items: [
              { index: "01", label: "数据中心营收与营利率", signal: "验证向 $130 亿→$180 亿/季 与 35%–40% 营利率冲刺（Q4 指引 ~$128 亿）" },
              { index: "02", label: "GW 发货与已归属权证", signal: "追踪 OpenAI/Meta 1 GW 验收节点，动态更新稀释分母与权证损益" },
              { index: "03", label: "存货与周转天数 DIO", signal: "盯紧 $114.6 亿高价 HBM4 存货能否顺利转化为 Q4/27Q1 营收与现金" },
              { index: "04", label: "单季 FCF 与现金转换", signal: "验证走出 Q3 $5.54 亿超级备货谷底，迈向 2027E 22%+ FCF 利润率" },
              { index: "05", label: "毛利率 vs. 扣 SBC 营利", signal: "死守 Non-GAAP 毛利率 55% 中枢，防止机架放量+折让失血" },
              { index: "06", label: "EPYC 份额与嵌入式", signal: "守住 EPYC 46%+ 服务器 CPU 霸权与 Embedded 40%+ 现金牛安全垫" },
            ],
          },
        },
        appendix: {
          title: "展开核对：伟大公司 6 大基因（25.5/30）、五大止损红线、催化剂与 10x 雷达",
          intro: "A- 类进攻型成长核心仓的退出红线与 Helios 产业链上下游高弹性线索：",
          items: [
            { label: "伟大公司 6 大基因", value: "25.5 / 30（A- 级）", note: "成本悬崖 4.0｜生态锁死 3.5｜多幕 S 曲线 4.8｜硬核 CEO 4.8｜经营杠杆临界点 4.8｜5–10 年赔率 3.6（起点市值偏大）" },
            { label: "止损红线 1：交付跳票", value: "Q4 DC <$115 亿 / 1GW 延 2Q", note: "Q4 大幅 Miss +50% 环比指引，或 27H1 OpenAI/Meta 首批 1 GW 延期超 2 季" },
            { label: "止损红线 2：毛利失守", value: "GM <52% / DC OPM <28%", note: "Non-GAAP 毛利率连 2 季跌破 52% 或数据中心营利率跌破 28%" },
            { label: "止损红线 3：存货与 FCF", value: "存货 >$150 亿 且 FCF 转负", note: "出现 MI455X 良率缺陷或客户退单引发的实质性存货减值" },
            { label: "止损红线 4 & 5：CPU & 稀释", value: "EPYC <42% / 再发 >5% 权证", note: "服务器 CPU 份额连 2 季跌破 42%，或再次向第三方大举派发零成本权证" },
            { label: "未来 12 个月催化剂", value: "2027.02 – 2027 H2", note: "2 月初 Q4 财报验 $170 亿 指引 → Q1–Q2 首批 1 GW 验收 → 年中 MI500/ROCm 8/World Labs 演示 → H2 Oracle 5 万卡上线" },
            { label: "产业链 10x 候选雷达", value: "ALAB · COHR/CRDO · SANM", note: "① Astera Labs（UALink/PCIe 6.0 互连卖水人）；② Coherent/Credo（1.6T 光模块与 AEC 通吃三巨头）；③ Sanmina（接手 ZT 工厂的 Helios 整机架代工重估）" },
          ],
        },
      
        deepDives: [
          {
            "tag": "双轨估值",
            "prompt": "扣除稀释后，AMD 的去泡沫安全底座 $377 和目标价 $508 是怎么算的？",
            "summary": "核心结论：把四大业务拆开按去泡沫口径算，安全底座在 $376.6；若 2027 年营收兑现 $950 亿，按动态 19.15 亿股算基准目标值 $508.20（+18.5%）。",
            "points": [
              {
                "label": "去泡沫底座：现价已踩在左脚安全垫上",
                "value": "审慎分部估值 $376.6 / 股",
                "text": "按 $860 亿保守营收算，四大主业值 $7,068 亿，加上 World Labs $57 亿和净现金 $87 亿，除以 19.15 亿股得 $376.6；$360–$430 适合分批左侧布局。"
              },
              {
                "label": "2027 共识基准：扣完股票奖金再给 33 倍",
                "value": "目标 $508.20 / 股（+18.5%）",
                "text": "若 $950 亿营收落地、美化净利 $295 亿（老实扣完股票奖金为 $268 亿），除以 19.15 亿股给 33 倍估值就是 $508.20。"
              },
              {
                "label": "上车纪律与 $600 止盈雷达",
                "value": "50% 英伟达 + 25% 博通 + 25% AMD",
                "text": "现价 $428.69 对应 2028 年全稀释市盈率约 20.9 倍；跌破 $350 重仓，涨过 $620 要防范 $600 权证解锁后的套现抛压。"
              }
            ],
            "more": {
              "buttonLabel": "继续深挖：三情景目标价与击球区",
              "title": "AMD 12–18 个月全稀释三情景标尺",
              "intro": "锚定收盘价 $428.69，均已把权证稀释算进分母：",
              "items": [
                {
                  "label": "悲观情景（交付延期 / 权证未满）",
                  "value": "$290 附近",
                  "note": "若 UALink 或软件卡壳导致 12 GW 缩水，估值向 25 倍收缩"
                },
                {
                  "label": "审慎去泡沫底座",
                  "value": "$376.60 / 股",
                  "note": "按 $860 亿营收 ÷ 19.15 亿股，是左侧分批买的核心参考锚"
                },
                {
                  "label": "共识基准（$950 亿营收）",
                  "value": "$508.20 / 股（+18.5%）",
                  "note": "2027 年净利 $295 亿（扣 SBC 后 $268 亿）÷ 19.15 亿股"
                },
                {
                  "label": "乐观情景（$1,120 亿营收）",
                  "value": "$684.00 / 股（+59.6%）",
                  "note": "3.2 亿股权证全额归属（20.00 亿股）× 38 倍目标市盈率"
                }
              ]
            }
          }
        ],
      },
      en: {
        title: "Dual-Track Valuation Ladder, Strike Zones & 6 Quarterly KPIs",
        stance: "Conservative SOTP floor sits at $377, consensus Base targets $508.20 (+18.5%), Bull reaches $684; pair inside a 50/25/25 AI Trio",
        summary:
          "Bridging the 6.1 Base model ($95B rev / $29.5B Non-GAAP NI / $26.8B post-SBC owner NI) with the 6.2 Conservative SOTP floor ($86B rev / 1.915B shares → $376.6): at $428.69, AMD sits squarely in the $360–$430 phased accumulation zone at just 20.9x 2028E post-warrant P/E.",
        formula: {
          title: "Conservative Floor ($86B Rev) vs. Consensus Base ($95B Rev) Formula",
          expression: "Floor = (4 Core Units $706.8B + World Labs $5.7B + Net Cash $8.7B) ÷ 1.915B sh = $376.6 / sh",
          variables: [
            { symbol: "$706.8B", meaning: "Core SOTP: AI GPU $459.8B (38x) + EPYC $169.0B (26x) + Embedded $42.0B (24x) + Client/Gaming $36.0B (16x)" },
            { symbol: "$508.20", meaning: "Consensus Base: $95B rev / $29.5B Non-GAAP NI ÷ 1.915B sh × 33x (post-SBC owner NI $26.8B)" },
            { symbol: "50 / 25 / 25", meaning: "AI Trio portfolio: 50% NVIDIA (15x anchor) + 25% Broadcom (19x ASIC) + 25% AMD (share-gain beta)" },
          ],
          note: "Strike zones: <$350 heavy buy; $360–$430 phased buy; $480–$550 hold/trim; >$620 trim ahead of $600 warrant unlock supply.",
        },
        scenarios: {
          caption: "12–18 Month Post-Warrant Target Price Ruler (anchored to Dec 7, 2026 close $428.69)",
          cards: [
            {
              tag: "Bull Case",
              title: "12 GW pulls forward + Oracle/Azure upside past $112B rev",
              headline: "$684.00 / sh",
              tone: "bull",
              range: {
                min: 594,
                max: 700,
                scaleMax: 720,
                baseline: 428.69,
                baselineLabel: "Spot $428.69",
                unit: "$",
              },
              metrics: [
                { label: "27E Non-GAAP / Owner NI", value: "$36.0B / $33.1B" },
                { label: "Full-Warrant Shares", value: "2.000B sh" },
                { label: "Target Diluted P/E", value: "38.0x (41.3x own)" },
                { label: "Price Upside", value: "+59.6%" },
              ],
              premise: "Accelerated OpenAI+Meta pull-ins plus non-warrant hyperscaler expansion validate ROCm 7; all 320M warrants vest.",
              verdict: "Locks in $100B+ Data Center trajectory toward a $2T–$3T 5–10Y club.",
            },
            {
              tag: "Consensus Base",
              title: "On-time Helios ramp + full Venice utilization at $95B rev",
              headline: "$508.20 / sh",
              tone: "base",
              range: {
                min: 462,
                max: 550,
                scaleMax: 720,
                baseline: 428.69,
                baselineLabel: "Spot $428.69",
                unit: "$",
              },
              metrics: [
                { label: "27E Non-GAAP / Owner NI", value: "$29.5B / $26.8B" },
                { label: "Dynamic Shares (75% W.)", value: "1.915B sh" },
                { label: "Target Diluted P/E", value: "33.0x (36.3x own)" },
                { label: "Price Upside", value: "+18.5%" },
              ],
              premise: "Zero yield delays on MI455X/Helios and full EPYC Venice ramp; slower $86B delivery finds support near $376.6.",
              verdict: "Class A- offensive core; $428.69 sits inside the 3-tranche accumulation window.",
            },
            {
              tag: "Bear Case",
              title: "HBM4/CoWoS pinch or UALink slip resets multiple to hardware",
              headline: "$264.00 / sh",
              tone: "bear",
              range: {
                min: 230,
                max: 300,
                scaleMax: 720,
                baseline: 428.69,
                baselineLabel: "Spot $428.69",
                unit: "$",
              },
              metrics: [
                { label: "27E Non-GAAP / Owner NI", value: "$21.0B / $18.6B" },
                { label: "Dynamic Shares (Low W.)", value: "1.750B sh" },
                { label: "Target Diluted P/E", value: "22.0x (24.8x own)" },
                { label: "Downside Risk", value: "-38.4%" },
              ],
              premise: "2027 DC misses near ~$50B as Helios yields slip and warrant tranches stall, stripping the #2 AI premium.",
              verdict: "High single-name volatility demands sizing discipline inside the NVIDIA/Broadcom/AMD trio.",
            },
          ],
          gauges: {
            title: "6 Mandatory Quarterly KPI Gauges",
            items: [
              { index: "01", label: "Data Center Rev & OPM", signal: "Track ramp from $13B→$18B/q and 35%–40% OPM (Q4 guide ~$12.8B)" },
              { index: "02", label: "GW Deliveries & Vesting", signal: "Monitor OpenAI/Meta 1 GW acceptance, updating diluted share count" },
              { index: "03", label: "Inventory & DIO Turns", signal: "Verify $11.46B HBM4 build converts cleanly into Q4/27Q1 sales & cash" },
              { index: "04", label: "Quarterly FCF Recovery", signal: "Confirm exit from Q3's $554M trough toward 22%+ 2027E FCF margin" },
              { index: "05", label: "GM vs. Post-SBC OPM", signal: "Defend 55% Non-GAAP GM while tracking real SBC-deducted margins" },
              { index: "06", label: "EPYC Share & Embedded", signal: "Hold 46%+ server CPU revenue share and 40%+ Embedded cash cushion" },
            ],
          },
        },
        appendix: {
          title: "6-Gene Scorecard (25.5/30), 5 Hard Kill Switches, Catalysts & 10x Radar",
          intro: "Class A- growth-core exit rules and Helios ecosystem bottleneck leads:",
          items: [
            { label: "Great Company 6 Genes", value: "25.5 / 30 (Class A-)", note: "Cost Cliff 4.0 | Ecosystem 3.5 | Multi-Act TAM 4.8 | CEO Execution 4.8 | Op Leverage 4.8 | 5–10Y Payoff 3.6 (large base)" },
            { label: "Kill Switch 1: Delivery Slip", value: "Q4 DC <$11.5B / 1GW +2Q", note: "Major Q4 miss vs +50% QoQ guide, or 27H1 initial 1 GW Helios slips >2 quarters" },
            { label: "Kill Switch 2: Margin Break", value: "GM <52% / DC OPM <28%", note: "Non-GAAP GM <52% for 2 consecutive quarters or DC OPM drops below 28%" },
            { label: "Kill Switch 3: Inventory Shock", value: "Inv >$15B & Neg. FCF", note: "Material MI455X write-down driven by yield defects or customer cancellations" },
            { label: "Kill Switch 4 & 5: CPU & Warrants", value: "EPYC <42% / >5% New W.", note: "EPYC revenue share slips <42% for 2Q, or management grants another >5% zero-cost warrant deal" },
            { label: "Next 12M Catalysts", value: "Feb 2027 – 2027 H2", note: "Early Feb Q4 print ($17B) → Q1–Q2 1 GW lighting → Mid-27 MI500/ROCm 8/World Labs demo → H2 Oracle 50k-GPU go-live" },
            { label: "Adjacent 10x Radar", value: "ALAB · COHR/CRDO · SANM", note: "1) Astera Labs (UALink/PCIe 6.0 retimers); 2) Coherent/Credo (1.6T optics & AEC across NVDA/AMD/ASIC); 3) Sanmina (Helios rack EMS re-rating)" },
          ],
        },
      },
    },
  ],
};
