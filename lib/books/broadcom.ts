import type { Book } from "../types";

export const broadcomBook: Book = {
  id: "broadcom",
  shelf: "company",
  updated: "2026-12-13",
  frame: {
    zh: {
      title: "看懂博通（NASDAQ: AVGO），先抓这 3 个大白话问题",
      points: [
        "1. 业绩翻倍暴涨，为什么算真实利润一定要先扣掉 83.3 亿美元？2026 财年 Q4 博通 AI 芯片收入暴增 +245% 到 223 亿美元，2027 财年 AI 预期直接上调到 1,250 亿美元；但博通每年发给员工的股票奖金（股权激励 SBC）高达 83.3 亿美元，卖方常用口径直接把这笔钱“抹掉不算”，只有把它老老实实当真成本扣掉，才能看清股东真正赚到多少钱。",
        "2. 谷歌把部分芯片分给联发科后，博通的饭碗还稳吗？虽然谷歌把第八代 AI 芯片（TPU v8）拆成两半（博通做高壁垒训练版 8t、联发科做推理版 8i），但博通转身拿下 OpenAI 10 吉瓦算力大单、Meta 2 纳米自研芯片和全球最快的高速以太网交换机（Tomahawk 6/7），依然是云大厂绕开“英伟达高价封闭生态”的最大总收费站。",
        "3. 账上商誉高、股价从高点跌了三成多，现在值不值得买？现价 $316.37 对应企业总价值 1.589 万亿美元（净负债很轻，仅 0.39 倍息税折旧前利润，但并购留下的商誉和无形资产高达 1,225 亿美元）。即使老老实实扣完员工股票奖金，2027 财年拆业务合理价仍有 $355.74，放眼 12–18 个月基准目标 $410.40（+29.7%）。",
      ],
    },
    en: {
      title: "Read Broadcom (NASDAQ: AVGO) through three questions",
      points: [
        "Q4 FY26 AI silicon surged +245% to $22.3B and FY27E AI guidance jumped to $125B (with Q1 guided to $38.7B, +100% YoY)—why is deducting $8.33B in annual SBC essential to seeing true Owner Earnings?",
        "Even after Google split TPU v8 between Broadcom (8t) and MediaTek (8i), how do OpenAI's 10 GW, Meta's 2nm MTIA, and Tomahawk 6/7 lock Broadcom in as the premier anti-'NVIDIA tax' tollbooth?",
        "With $28.60B net debt ($1,588.9B EV), $122.5B goodwill/intangibles, and FY27E post-SBC SOTP at $355.74 vs. $316.37 spot, how do the 12–18M $243/$410.4/$553.5 scenarios frame risk-reward?",
      ],
    },
    ja: {
      title: "ブロードコム（NASDAQ: AVGO）を読む3つの問い",
      points: [
        "Q4 FY26のAI半導体売上が+245%の$22.3B、FY27E AI見通しが$125B（Q1予想$38.7B、+100%）へ急拡大する中、なぜ年$8.33BのSBCを控除して初めて真のオーナー利益が見えるのか？",
        "GoogleがTPU v8をブロードコム（8t）とメディアテック（8i）に分割した後も、OpenAI 10 GW・Meta 2nm MTIA・Tomahawk 6/7が「反NVIDIA税の総徴収所」の地位をどう固めているか？",
        "純有利子負債$28.60B（EV $1,588.9B）・のれん無形資産$122.5Bのもと、FY27E SBC控除後SOTP $355.74（現値$316.37）に対し、12–18カ月$243/$410.4/$553.5のリスクリワードをどう読むか？",
      ],
    },
    ko: {
      title: "브로드컴(NASDAQ: AVGO)을 읽는 3가지 핵심 질문",
      points: [
        "Q4 FY26 AI 반도체 매출이 +245%($22.3B) 급증하고 FY27E AI 전망이 $125B(Q1 가이던스 $38.7B, +100%)로 상향된 가운데, 왜 연 $8.33B SBC를 차감해야 진짜 오너 이익이 보이는가?",
        "구글이 TPU v8을 브로드컴(8t)과 미디어텍(8i)으로 이원화한 뒤에도 OpenAI 10 GW·Meta 2nm MTIA·Tomahawk 6/7이 어떻게 ‘반(反)엔비디아세 통행료 징수소’ 지위를 지키는가?",
        "순부채 $28.60B(EV $1,588.9B)·영업권/무형자산 $122.5B 조건에서 FY27E SBC 차감 후 SOTP $355.74(현재가 $316.37) 대비 12–18개월 $243/$410.4/$553.5 시나리오의 손익비는 어떠한가?",
      ],
    },
  },
  zh: {
    title: "博通（AVGO）：1,250 亿美元 AI 大单在手，扣完股权激励还值不值得买？",
    stance: "综合评分 26.4/30 的算力核心股（算力铁三角占 25% 仓位）：Q4 AI 芯片暴涨 +245% 印证“定制 AI 芯片 + 高速网络交换机”双引擎，就算老实扣掉 83.3 亿美元员工股票奖金，基准目标 $410.40 仍有 +29.7% 上涨空间",
    blurb:
      "基于 2026 年 12 月 9 日收盘价 $316.37 与 Q4 财报，用大白话拆清博通四笔明账：① 把利润表拆成“官方账面 / 华尔街美化口径 / 扣完员工股票奖金的真实盈利”三本账；② 看懂营收从单季 193 亿翻倍冲向 387 亿美元的二次加速；③ 拆解谷歌芯片分流 vs OpenAI、Meta 大单和 500 亿美元账外算力租赁担保风险；④ 给出 $355.74 拆业务合理价与悲观 $243 / 基准 $410.4 / 乐观 $553.5 三档目标价。",
  },
  en: {
    title: "Broadcom (AVGO): $125B AI Outlook, 3-Track Post-SBC Ledger & $410 Base Target",
    stance: "6-Gene Score 26.4/30 (Class A/B Core, 25% of AI Trio): Q4 AI +245% validates custom XPU + Ethernet scaling, leaving +29.7% Base upside even after expensing $8.33B SBC",
    blurb:
      "Anchored to Dec 9's $316.37 close (~+3%–4% AH post Q4 FY26 8-K): zero-diff 3-track P&L (GAAP / Non-GAAP / Post-SBC Owner), quarterly ramp to $38.7B Q1 guide, Google TPU v8 split vs OpenAI/Meta/Tomahawk compare, $36.95B Owner FCF & share-count check, and $243/$410.4/$553.5 scenarios.",
  },
  ja: {
    title: "ブロードコム（AVGO）：$125B AI見通し、SBC控除3トラック損益と基本目標$410",
    stance: "6因子26.4/30（A/Bコア・AI三銃士25%枠）：Q4 AI +245%でカスタムXPU＋イーサネットの双輪を実証、$8.33B SBC控除後でも基本目標$410.4へ+29.7%の上昇余地",
    blurb:
      "2026-12-09終値$316.37（Q4 8-K後時間外+3%–4%）基準：GAAP/Non-GAAP/SBC控除オーナー利益の3トラックゼロ差額P&L、Q1予想$38.7Bへの加速曲線、TPU v8分割対OpenAI/Meta/Tomahawk比較、$36.95BオーナーFCFと株数検証、$243/$410.4/$553.5の3シナリオを収録。",
  },
  ko: {
    title: "브로드컴(AVGO): $125B AI 전망, SBC 차감 3트랙 손익과 기본 목표 $410",
    stance: "6팩터 26.4/30(A/B 코어·AI 3강 25% 비중): Q4 AI +245%로 커스텀 XPU+이더넷 쌍두마차 입증, $8.33B SBC 비용 처리 후에도 기본 $410.4(+29.7%) 상승 여력",
    blurb:
      "2026-12-09 종가 $316.37(Q4 FY26 8-K 발표 후 시간외 +3%–4%) 기준: GAAP/Non-GAAP/SBC 포함 오너 3트랙 제로차이 손익계산서, Q1 가이던스 $38.7B 가속 추이, 구글 TPU v8 분화 vs OpenAI/Meta/Tomahawk 비교, $36.95B 오너 FCF와 주식수 검증, $243/$410.4/$553.5 시나리오 제시.",
  },
  chapters: [
    // 1. One-Page Verdict (thesis)
    {
      id: "verdict",
      released: true,
      layout: "thesis",
      source: "Broadcom Q4 & FY26 Form 8-K（截至 2026-11-01）、2026-12-09 收盘价 $316.37（盘后 ~$326–$329）",
      zh: {
        title: "一页结论：绕开“英伟达税”的总收费站，扣完股票奖金依然划算",
        audioScript: [
          "欢迎边听边看这本博通深度拆解。先说全书最核心的定位：当四大云巨头拼命想绕开英伟达七成三高毛利的封闭生态时，全行业最肥的定制人工智能芯片和高速以太网交换机订单，正源源不断流进博通这个总收费站。",
          "二零二六财年第四季度，博通人工智能芯片收入同比暴增百分之两百四十五，冲上两百二十三亿美元，管理层更把二零二七财年人工智能收入预期大幅上调到一千两百五十亿美元，下季总营收指引直接翻倍冲向三百八十七亿美元。",
          "但读博通财报必须先过一道排雷关：博通每年发给员工的股票奖金高达八十三点三亿美元，华尔街常用口径直接把这笔钱抹掉不算，结果全年每股收益看起来虚高了超过一成。我们全书都坚持把股票奖金算进真实成本。",
          "就算老老实实扣完这笔巨额股票奖金，加上威睿软件八成三超高营业利润率兜底，以及掌门人陈福阳续约到二零三零年的强执行力，博通放眼未来一年半基准目标价仍看四百一十点四美元，相比现价三百一十六美元还有将近三成上涨空间。"
        ],
        stance: "综合评分 26.4/30（AI 算力铁三角建议配 25%，另配英伟达 50% + AMD 25%）：2027 财年 1,250 亿美元 AI 展望拉高天花板，基准目标 $410.40（+29.7%）",
        summary:
          "当四大云巨头拼命想绕开英伟达 73% 毛利率的封闭生态时，全行业最肥的“定制 AI 芯片（ASIC/XPU）”和“高速以太网交换机”订单正源源不断流向博通。2026 财年 Q4 博通半导体营收暴增 +140% 到 265.34 亿美元（其中 AI 芯片高达 223 亿、同比 +245%），管理层更把 2027 财年 AI 收入预期大幅上调到 1,250 亿美元，下季总营收指引直接冲向 387 亿美元（同比翻倍 +100%）。",
        points: [
          {
            judge: "核心判断一：定制 AI 芯片（75%）+ 高速网络（25%）引爆增长，软件 83% 利润率稳稳托底",
            contrast: {
              left: "1,250 亿美元 AI",
              leftLabel: "2027 财年 AI 收入预期（Q4 已达 223 亿，+245%）",
              right: "83% 营业利润率",
              rightLabel: "威睿（VMware）软件业务（超九成大客户已转订阅）",
            },
            anchor:
              "Q4 的 223 亿美元 AI 营收里，帮大厂做的定制 AI 芯片占约 75%（同比暴增 +270%）、AI 高速网络芯片占约 25%；同时企业软件业务收进 89.1 亿美元（+28%），营业利润率高达约 83%。再加上博通自己不建重资产晶圆厂（资本开支仅占营收 1.84%），扣完股票奖金后真实自由现金流率依然高达 34.7%。",
            so: "博通不是单纯卖芯片的，而是同时卡住了“大厂定制 AI 芯片 + 数据中心高速网线交换机 + 企业私有云软件”三个收费站。",
          },
          {
            judge: "核心判断二：拒绝美化财报——老实扣掉 83.3 亿美元员工股票奖金，真实净利比华尔街口径低 12%",
            contrast: {
              left: "$11.72 美化口径",
              leftLabel: "2026 财年华尔街常用每股收益（不含股票奖金）",
              right: "$10.31 真实口径",
              rightLabel: "老实扣掉 83.3 亿美元股票奖金后的每股收益",
            },
            anchor:
              "华尔街算博通市盈率时习惯把员工股权激励（SBC）踢出去，但 2026 财年博通发了高达 83.28 亿美元股票奖金（占营收 7.82%），全年花 124 亿美元分红 + 103 亿美元回购股票，才勉强抵消新发股本，总稀释股数同比还微增了 +0.68% 到 49.32 亿股。",
            so: "我们全篇估值都坚持把股票奖金算进真成本（对应真实每股收益 2027 财年 $17.94 / 2028 财年 $22.80），绝不拿注水利润骗自己。",
          },
          {
            judge: "核心判断三：铁腕 CEO 留任到 2030 年，同时盯紧大客户分单和 17.5% 大中华出货敞口",
            contrast: {
              left: "$355.74 合理价",
              leftLabel: "2027 财年拆业务合理价（已扣股票奖金）",
              right: "$410.40 基准目标",
              rightLabel: "未来 12–18 个月基准目标（+29.7%）",
            },
            anchor:
              "CEO 陈福阳（Hock Tan）续约到 2030 年（奖金直接绑定 900 亿/1,200 亿美元业绩目标）保证执行力；但谷歌把第八代 AI 芯片拆出一部分给联发科，说明大客户也在防被一家卡脖子；而且如果上游高带宽显存（HBM4）和台积电代工涨价 10% 且博通完全自己扛，毛利率会少 2.5 个百分点（每股收益少 $0.75）。",
            so: "按 2028 财年真实每股收益 $22.80 给 18 倍市盈率，基准目标 $410.40（+29.7%），三档概率加权值 $397.17（+25.5%）。",
          },
        ],
        footnotes: [
          { id: "1", text: "股价基准：2026-12-09 收盘 $316.37（当日 +1.39%，Q4 财报公布后盘后涨约 3%–4% 到 $326–$329；52 周区间 $278.00–$495.00，较 6 月 3 日高点已回调 -36.1%）。" },
          { id: "2", text: "股本与负债核对：账面稀释股本 48.82 亿股（市值 1.5445 万亿），调整后稀释股本 49.32 亿股（市值 1.5603 万亿）；净负债 286.0 亿美元（长债 572.2 亿 − 现金 286.2 亿），企业总价值 1.5889 万亿美元（净债仅 0.39 倍息税折旧前利润，非常轻）。" },
        ],
      },
      en: {
        title: "One-Page Verdict: The Anti-'NVIDIA Tax' Tollbooth on a Post-SBC Ruler",
        stance: "6-Gene Score 26.4/30 (Class A/B Core, 25% of AI Trio): $125B FY27E AI outlook resets the ceiling—offering +29.7% Base upside to $410.40 even after expensing $8.33B SBC",
        summary:
          "As hyperscalers race to bypass NVIDIA's 73% gross-margin stack, custom XPUs and high-speed Ethernet switching pour straight into Broadcom. Q4 FY26 semiconductor sales jumped +140% to $26.53B (AI $22.3B, +245% YoY), with Q1 FY27 guided to $38.7B (+100%) and FY27E AI raised to $125B.",
        points: [
          {
            judge: "Thesis #1: Custom XPU (75%) + AI Networking (25%) fire atop an 83% OPM software base",
            contrast: {
              left: "$125B AI",
              leftLabel: "FY27E AI guide raised (Q4 $22.3B +245%)",
              right: "83% OPM",
              rightLabel: "VMware software (>90% Top-10k VCF)",
            },
            anchor:
              "Within Q4's $22.3B AI sales, custom XPUs (~75%, +270% YoY) and AI networking (~25%) surged alongside $8.91B Infrastructure Software (+28% YoY, ~83% OPM). With CapEx at just 1.84% of sales, Owner FCF margin hits 34.7%.",
            so: "Broadcom collects tolls across custom silicon, Ethernet fabrics, and enterprise private cloud simultaneously.",
          },
          {
            judge: "Thesis #2: Keep $8.33B SBC inside expenses—Owner EPS trails Non-GAAP by 12%",
            contrast: {
              left: "$11.72 NG",
              leftLabel: "FY26 Headline Non-GAAP EPS",
              right: "$10.31 Owner",
              rightLabel: "Post-SBC Owner EPS ($8.33B expensed)",
            },
            anchor:
              "Street multiples exclude Broadcom's $8,328M FY26 SBC (7.82% of revenue), yet $12.4B dividends + $10.3B buybacks barely neutralized dilution as diluted shares ticked up +0.68% YoY to 4,932M.",
            so: "All our targets anchor to Post-SBC Owner Earnings ($17.94 FY27E / $22.80 FY28E) for clean peer comparison.",
          },
          {
            judge: "Thesis #3: Hock Tan through 2030 anchors execution; price in TPU split & 17.5% China mix",
            contrast: {
              left: "$355.74 SOTP",
              leftLabel: "FY27E Deduplicated SOTP (Post-SBC)",
              right: "$410.40 Base",
              rightLabel: "12–18M Base Target (+29.7%)",
            },
            anchor:
              "Hock Tan's extension to 2030 ($90B/$120B PSU hurdles) cements discipline, while Google splitting TPU v8 with MediaTek and +10% HBM4/TSMC cost sensitivity (-2.5 pts GM / -$0.75 EPS at 0% pass-through) keep multiples disciplined.",
            so: "Valuing FY28E Owner EPS ($22.80) at 18.0x yields $410.40 Base (+29.7%) and $397.17 probability-weighted (+25.5%).",
          },
        ],
        footnotes: [
          { id: "1", text: "Based on Dec 9, 2026 close of $316.37 (+1.39%; ~+3%–4% AH to ~$326–$329 post Q4 8-K; 52w $278.00–$495.00, -36.1% off June 3 peak)." },
          { id: "2", text: "Q4 GAAP diluted shares 4,882M ($1,544.5B); Non-GAAP diluted 4,932M ($1,560.3B cap). Net debt $28.60B ($57.22B LT debt − $28.62B cash) → EV = $1,588.9B (0.39x EBITDA)." },
        ],
      },
      ja: {
        title: "1ページ結論：反「NVIDIA税」の総徴収所、SBC控除後の真の成長尺度",
        stance: "6因子26.4/30（AI三銃士：NVDA 50% + AVGO 25% + AMD 25%）：FY27E AI $125Bが上限を刷新、基本目標$410.40（+29.7%）",
        summary:
          "ハイパースケーラー各社がNVIDIAの73%粗利エコシステム回避を急ぐほど、カスタムASIC（XPU）と高速イーサネットスイッチ需要はブロードコムへ集中する。Q4 FY26半導体売上は+140%の$26.53B（AI $22.3B、+245%）、FY27E AI見通しは$125B、Q1 FY27予想は$38.7B（+100%）へ引き上げられた。",
        points: [
          {
            judge: "核心判断1：カスタムXPU（75%）＋AIネットワーク（25%）が急伸、ソフトOPM 83%が下支え",
            contrast: {
              left: "$125B AI",
              leftLabel: "FY27E AI見通し上方修正（Q4 $22.3B +245%）",
              right: "OPM 83%",
              rightLabel: "VMwareソフト（上位1万社の90%超がVCF移行）",
            },
            anchor:
              "Q4 AI売上$22.3Bの内訳はXPU約75%（+270% YoY）・AIネットワーク約25%。インフラソフト$8.91B（+28%、OPM約83%）と軽量設備投資（売上の1.84%）が34.7%のオーナーFCF率を生む。",
            so: "カスタム半導体・Tomahawk相互接続・企業プライベートクラウドの三重徴収モデルを確立。",
          },
          {
            judge: "核心判断2：年$8.33BのSBCを費用計上――オーナーEPSはNon-GAAP比12%低い",
            contrast: {
              left: "$11.72 NG",
              leftLabel: "FY26表面Non-GAAP EPS（SBC除外）",
              right: "$10.31 Owner",
              rightLabel: "$8.33B SBC控除後のオーナーEPS",
            },
            anchor:
              "市場コンセンサスはFY26 SBC $8,328M（売上の7.82%）を除外するが、年間配当$12.4B＋自社株買い$10.3Bでも希薄化株数は前年比+0.68%（4,932M株）と微増した。",
            so: "本稿は全編でSBC控除後オーナー利益（FY27E $17.94 / FY28E $22.80）を評価軸に固定する。",
          },
          {
            judge: "核心判断3：Hock Tan 2030年続投が実行力を担保、TPU分割と中華圏17.5%を織り込む",
            contrast: {
              left: "$355.74 SOTP",
              leftLabel: "FY27E 重複排除SOTP（SBC控除後）",
              right: "$410.40 基本",
              rightLabel: "12–18カ月基本目標（+29.7%）",
            },
            anchor:
              "Hock Tan CEOの2030年までの続投（$90B/$120B PSU連動）が規律を担保する一方、GoogleのTPU 8i分流やHBM4/TSMC +10%コスト増（転嫁ゼロ時GM -2.5pt / EPS -$0.75）には保守倍率で備える。",
            so: "FY28EオーナーEPS $22.80×18.0xで基本目標$410.40（+29.7%）、確率加重$397.17（+25.5%）。",
          },
        ],
        footnotes: [
          { id: "1", text: "2026-12-09終値$316.37（+1.39%、Q4 8-K後時間外+3%–4%の~$326–$329；52週$278.00–$495.00、6/3高値比-36.1%）。" },
          { id: "2", text: "Q4 GAAP希薄化4,882M株（$1,544.5B）、Non-GAAP希薄化4,932M株（$1,560.3B）。純負債$28.60B（長期債$57.22B − 現金$28.62B）→ EV $1,588.9B（0.39x EBITDA）。" },
        ],
      },
      ko: {
        title: "한 페이지 결론: 반(反)‘엔비디아세’ 총통행료 징수소, SBC 차감 후 진짜 성장 척도",
        stance: "6팩터 26.4/30(AI 3강 NVDA 50% + AVGO 25% + AMD 25%): FY27E AI $125B로 천장 재설정, 기본 목표 $410.40(+29.7%)",
        summary:
          "하이퍼스케일러들이 엔비디아의 73% 마진 폐쇄 스택을 우회하려 할수록 커스텀 ASIC(XPU)과 고속 이더넷 스위치 주문은 브로드컴으로 몰린다. Q4 FY26 반도체 매출은 +140%($26.53B, AI $22.3B +245%) 급증했고 FY27E AI 전망은 $125B, Q1 FY27 가이던스는 $38.7B(+100%)로 상향됐다.",
        points: [
          {
            judge: "핵심 판단 1: 커스텀 XPU(75%) + AI 네트워킹(25%) 폭발, 소프트웨어 OPM 83%가 현금흐름 지지",
            contrast: {
              left: "$125B AI",
              leftLabel: "FY27E AI 전망 상향 (Q4 $22.3B +245%)",
              right: "OPM 83%",
              rightLabel: "VMware 소프트웨어 (상위 1만 사 90%+ VCF 전환)",
            },
            anchor:
              "Q4 AI 매출 $22.3B 중 XPU 약 75%(+270% YoY)·AI 네트워킹 약 25%가 급증했고, 인프라 소프트웨어 $8.91B(+28%, OPM ~83%)와 경량 CapEx(매출의 1.84%)가 34.7% 오너 FCF 마진을 만든다.",
            so: "커스텀 실리콘·Tomahawk 인터커넥트·기업 프라이빗 클라우드 삼중 통행료 구조를 구축했다.",
          },
          {
            judge: "핵심 판단 2: 연 $8.33B SBC를 비용에 포함—오너 EPS는 Non-GAAP 대비 12% 낮다",
            contrast: {
              left: "$11.72 NG",
              leftLabel: "FY26 표면 Non-GAAP EPS (SBC 제외)",
              right: "$10.31 Owner",
              rightLabel: "$8.33B SBC 차감 후 오너 EPS",
            },
            anchor:
              "시장 멀티플은 FY26 SBC $8,328M(매출의 7.82%)을 제외하지만, 연간 배당 $12.4B + 자사주 매입 $10.3B에도 희석 주식수는 전년 대비 +0.68%(4,932M주) 소폭 증가했다.",
            so: "전편 밸류에이션을 SBC 포함 오너 이익(FY27E $17.94 / FY28E $22.80)에 고정한다.",
          },
          {
            judge: "핵심 판단 3: 혹 탄 2030년 연임이 실행력 담보, TPU 분화·중화권 17.5% 리스크 반영",
            contrast: {
              left: "$355.74 SOTP",
              leftLabel: "FY27E 중복제거 SOTP (SBC 포함)",
              right: "$410.40 기본",
              rightLabel: "12–18개월 기본 목표 (+29.7%)",
            },
            anchor:
              "혹 탄 CEO 2030년 연임($90B/$120B PSU 연동)이 규율을 담보하는 한편, 구글 TPU 8i 이원화 및 HBM4/TSMC +10% 원가 충격(미전가 시 GPM -2.5pt / EPS -$0.75)을 감안해 보수적 멀티플을 적용한다.",
            so: "FY28E 오너 EPS $22.80×18.0x 기준 기본 목표 $410.40(+29.7%), 확률가중 $397.17(+25.5%).",
          },
        ],
        footnotes: [
          { id: "1", text: "2026-12-09 종가 $316.37(+1.39%, Q4 8-K 후 시간외 +3%–4% ~$326–$329; 52주 $278.00–$495.00, 6/3 고점 대비 -36.1%)." },
          { id: "2", text: "Q4 GAAP 희석 4,882M주($1,544.5B), Non-GAAP 희석 4,932M주($1,560.3B). 순부채 $28.60B(장기채 $57.22B − 현금 $28.62B) → EV $1,588.9B(0.39x EBITDA)." },
        ],
      },
    },

    // 2. Three-Track Zero-Diff P&L Sheet (sheet)
    {
      id: "pnl-sheet",
      released: true,
      layout: "sheet",
      source: "Broadcom Q4 & FY26 Form 8-K（GAAP / Non-GAAP / 含 SBC Owner 三轨全线 0.00 差额轧平）",
      zh: {
        title: "三本账看清真实利润：扣掉 83.3 亿美元股票奖金还剩多少？",
        audioScript: [
          "看屏幕上这张三本账利润对照表，看博通财报最容易被绕晕的地方，是历史并购留下的无形资产摊销和发给工程师的股票奖金混在了一起。",
          "第一本官方账面净利四百五十四点七亿美元，被每季二十亿美元的威睿历史并购摊销拉低了，那是过去的沉没成本；第二本华尔街口径净利五百七十九亿美元，虽然剔掉了并购摊销，却顺手把全年八十三点三亿美元的员工股票奖金也抹掉了，明显偏虚高。",
          "我们推荐盯紧第三本真实盈利账：只剔除历史并购摊销，把股票奖金老老实实算进成本，二零二六财年全年真实净利五百零九亿美元，每股十点三一美元，营业利润率依然高达将近六成，全年营收历史性突破一千零六十五亿美元。",
          "现金流也能印证这点：博通自己不建晶圆厂，资本开支不到营收两个百分点，扣掉股票奖金后真实自由现金流高达三百六十九点五亿美元。但去年花了一百零三亿美元回购股票，才勉强抵消员工发股，总股本还微增了零点六八个百分点，这也是必须把股票奖金当真成本扣掉的原因。"
        ],
        stance: "Q4 官方账面净利 157.2 亿（$3.22/股）、华尔街美化口径 192.7 亿（$3.91）、老实扣掉股票奖金的真实净利 175.6 亿（$3.56）；全年营收破千亿到 1,065.3 亿美元",
        summary:
          "看博通财报最容易被绕晕：并购留下的无形资产摊销（每季 20.05 亿美元，属于历史旧账）和发给员工的股票奖金（每季 20.41 亿美元，属于真实人力成本）混在了一起。下表把官方账面（GAAP）、华尔街口径（Non-GAAP）和“剔除旧账摊销但老实扣掉股票奖金”的真实盈利并排摆出来，一眼看清含金量。",
        sheet: {
          caption: "博通 2026 财年 Q4 与全年三本利润账核对（单位：亿美元，账目逐项核对）",
          kpis: [
            { label: "2026 财年总营收", value: "$1,065.31 亿", note: "同比 +66.7% · Q4 单季 $354.42 亿", tone: "good" },
            { label: "官方账面净利 (Q4 / 全年)", value: "$157.19 亿 / $454.66 亿", note: "每股收益 $3.22 / $9.31", tone: "good" },
            { label: "华尔街口径净利 (不含股票奖金)", value: "$192.72 亿 / $579.03 亿", note: "每股 $3.91 / $11.72（偏高估）", tone: "warn" },
            { label: "全年真实净利 (扣完股票奖金)", value: "$509.07 亿", note: "每股 $10.31 · 扣了 $83.28 亿 股权激励", tone: "good" },
          ],
          headers: ["26 财年 Q4 （亿美元）", "26 财年全年 （亿美元）", "白话拆解与核心看点"],
          rows: [
            {
              label: "半导体芯片业务",
              badge: "AI 暴增 +188%",
              tone: "good",
              indent: 1,
              cells: [
                { text: "$265.34 亿", delta: "+140%", deltaTone: "good", tone: "good", align: "right" },
                { text: "$748.97 亿", delta: "+103.2%", deltaTone: "good", align: "right" },
                "占全年营收 70.31%；全年 AI 约 $582 亿（+188%）+ 非 AI 约 $167 亿；Q4 AI 达 $223 亿",
              ],
            },
            {
              label: "企业基础设施软件 (含威睿)",
              indent: 1,
              cells: [
                { text: "$89.08 亿", delta: "+28%", deltaTone: "good", align: "right" },
                { text: "$316.34 亿", delta: "+17.0%", deltaTone: "good", align: "right" },
                "占全年营收 29.69%；超九成大客户已转订阅套餐，贡献约 83% 营业利润率稳压舱",
              ],
            },
            {
              label: "= 合并总营收",
              rowKind: "subtotal",
              cells: [
                { text: "$354.42 亿", tone: "highlight", align: "right" },
                { text: "$1,065.31 亿", tone: "highlight", align: "right" },
                "四季相加：Q1 $19,311 + Q2 $22,187 + Q3 $29,591 + Q4 $35,442 = $1,065.31 亿",
              ],
            },
            {
              label: "= 官方账面毛利 / 营业利润",
              indent: 1,
              cells: [
                { text: "$239.85 亿 / $194.36 亿", align: "right" },
                { text: "账面营业利润 $547.42 亿", align: "right" },
                "Q4 账面毛利率 67.67% / 营业利润率 54.84%（已扣 $20.05 亿 摊销和 $20.41 亿 股票奖金）",
              ],
            },
            {
              label: "= 华尔街口径营业利润 (抹掉股票奖金)",
              badge: "容易虚高",
              tone: "warn",
              indent: 1,
              cells: [
                { text: "$235.51 亿 (66.45%)", tone: "warn", align: "right" },
                { text: "$714 亿 (67.02%)", tone: "warn", align: "right" },
                "把 $20.05 亿 摊销 + $20.41 亿 股票奖金 + $6,900 万 重组费全加回去，容易高估真实盈利",
              ],
            },
            {
              label: "= 真实营业利润 (保留股票奖金成本)",
              badge: "推荐看这行",
              tone: "good",
              rowKind: "subtotal",
              cells: [
                { text: "$215.1 亿 (60.69%)", tone: "good", align: "right" },
                { text: "$630.72 亿 (59.21%)", tone: "good", align: "right" },
                "只剔除并购历史摊销和重组，把全年 $83.28 亿 员工股票奖金（占营收 7.82%）老实算作成本",
              ],
            },
            {
              label: "= 真实净利润 / 真实每股收益",
              rowKind: "total",
              cells: [
                { text: "$175.58 亿 ($3.56)", tone: "highlight", align: "right" },
                { text: "$509.07 亿 ($10.31)", tone: "highlight", align: "right" },
                "含 16% 股票奖金抵税效应（不计抵税为 $3.49 / $10.04）；对比华尔街口径 $192.72 亿 ($3.91)",
              ],
            },
          ],
          callout: {
            title: "现金流与回购真相：真实自由现金流 369.5 亿美元，分红+回购刚够抵消增发",
            body: "2026 财年经营赚进现金 472.39 亿美元 − 买设备资本开支 19.58 亿美元（仅占营收 1.84%）= 账面自由现金流 452.81 亿美元（42.51%）；再老实扣掉 83.28 亿美元股票奖金后，真正属于股东的自由现金流是 369.53 亿美元（34.69%）。全年分红 124 亿（Q4 宣布分红再涨 11% 到每季 $0.72 = 每年 $2.88，股息率 0.91%）+ 回购 103 亿，刚好抵消员工发股（总股数仍微增 +0.68%），公司新批了 200 亿美元回购额度。",
            tone: "tip",
          },
        },
      
        deepDives: [
          {
            "tag": "三本利润账",
            "prompt": "博通财报里又是摊销又是股票奖金，扣完真实成本到底赚了多少钱？",
            "summary": "核心结论：把并购留下的“历史旧账摊销”剔掉很合理，但把每年 $83.28 亿的员工股票奖金当成“零成本”就太虚了——老实扣掉后，2026 财年真实净赚 $509.07 亿（每股 $10.31）。",
            "points": [
              {
                "label": "第一本账（官方 GAAP）：被历史并购摊销拉低",
                "value": "全年净利 $454.66 亿（每股 $9.31）",
                "text": "当年收购威睿（VMware）等留下的无形资产，每季要扣 $20.05 亿账面摊销。这是过去买公司的沉没成本，不消耗今天的新现金。"
              },
              {
                "label": "第二本账（华尔街口径）：把股票奖金抹掉偏虚高",
                "value": "全年净利 $579.03 亿（每股 $11.72）",
                "text": "华尔街习惯把发给工程师的股票奖金（全年 $83.28 亿）也加回利润里，但这是实打实稀释股东权益的人力工资。"
              },
              {
                "label": "第三本账（真实盈利）：剔除旧账摊销 + 扣掉股票奖金",
                "value": "全年真实净利 $509.07 亿（每股 $10.31）",
                "text": "其中半导体芯片营收 $748.97 亿（AI 芯片暴涨 188% 至 $582 亿），叠加软件业务 83% 营业利润率兜底，利润含金量极高。"
              }
            ],
            "more": {
              "buttonLabel": "继续深挖：Q4 与全年三本账逐项对照",
              "title": "博通 2026 财年三口径利润核对明细",
              "intro": "对比三种口径，就能一眼看穿华尔街吹高盈利的水分在哪里：",
              "items": [
                {
                  "label": "全年总营收",
                  "value": "$1,065.31 亿（+66.7%）",
                  "note": "半导体 $748.97 亿（70.31%）+ 威睿软件 $316.34 亿（29.69%）"
                },
                {
                  "label": "官方账面净利 (GAAP)",
                  "value": "$454.66 亿（$9.31/股）",
                  "note": "Q4 单季 $157.19 亿（$3.22/股），含每季 $20.05 亿并购摊销"
                },
                {
                  "label": "华尔街口径 (不含 SBC)",
                  "value": "$579.03 亿（$11.72/股）",
                  "note": "剔除了 $83.28 亿员工股票奖金，真实投资人不能照单全收"
                },
                {
                  "label": "老实扣完 SBC 真实净利",
                  "value": "$509.07 亿（$10.31/股）",
                  "note": "Q4 单季 $175.6 亿（$3.56/股），估值一律以此为基准"
                }
              ]
            }
          }
        ],
      },
      en: {
        title: "3-Track Zero-Diff P&L: Seeing Through $8.33B SBC to Owner Earnings",
        stance: "Q4 GAAP NI $15.72B ($3.22), Non-GAAP $19.27B ($3.91), Post-SBC Owner $17.56B ($3.56); FY26 revenue clears $106.53B",
        summary:
          "Broadcom's GAAP earnings blend $2,005M/q M&A amortization with $2,041M/q SBC. Splitting Q4 and FY26 into GAAP, Non-GAAP, and Post-SBC Owner tracks isolates genuine cash profitability at 0.00 diff.",
        sheet: {
          caption: "Q4 & FY26 Broadcom 3-Track Zero-Diff P&L ($M, 0.00 diff)",
          kpis: [
            { label: "FY26 Revenue", value: "$106,531M", note: "+66.7% YoY · Q4 $35,442M", tone: "good" },
            { label: "Q4 / FY26 GAAP NI", value: "$15,719M / $45,466M", note: "EPS $3.22 / $9.31", tone: "good" },
            { label: "Q4 / FY26 NG NI", value: "$19,272M / $57,903M", note: "EPS $3.91 / $11.72 (ex-SBC)", tone: "warn" },
            { label: "FY26 Owner NI", value: "$50,907M", note: "EPS $10.31 · Keeps $8,328M SBC", tone: "good" },
          ],
          headers: ["Q4 FY26 ($M)", "FY26 Full Year ($M)", "Accounting Lens & Drivers"],
          rows: [
            {
              label: "Semiconductor Solutions",
              badge: "AI +188% YoY",
              tone: "good",
              indent: 1,
              cells: [
                { text: "$26,534M", delta: "+140%", deltaTone: "good", tone: "good", align: "right" },
                { text: "$74,897M", delta: "+103.2%", deltaTone: "good", align: "right" },
                "70.31% of FY26 sales; FY26 AI ~$58.2B (+188%) + Non-AI ~$16.7B; Q4 AI $22.3B",
              ],
            },
            {
              label: "Infrastructure Software",
              indent: 1,
              cells: [
                { text: "$8,908M", delta: "+28%", deltaTone: "good", align: "right" },
                { text: "$31,634M", delta: "+17.0%", deltaTone: "good", align: "right" },
                "29.69% of FY26 sales; >90% top-10k VCF conversion at ~83% OPM",
              ],
            },
            {
              label: "= Total Net Revenue",
              rowKind: "subtotal",
              cells: [
                { text: "$35,442M", tone: "highlight", align: "right" },
                { text: "$106,531M", tone: "highlight", align: "right" },
                "Q1 $19,311 + Q2 $22,187 + Q3 $29,591 + Q4 $35,442 = 106,531",
              ],
            },
            {
              label: "= GAAP GP / GAAP OP",
              indent: 1,
              cells: [
                { text: "$23,985M / $19,436M", align: "right" },
                { text: "GAAP OP $54,742M", align: "right" },
                "Q4 67.67% GM / 54.84% OPM (incl. $2,005M amort + $2,041M SBC)",
              ],
            },
            {
              label: "= Non-GAAP OP (ex-SBC)",
              badge: "Street Basis",
              tone: "warn",
              indent: 1,
              cells: [
                { text: "$23,551M (66.45%)", tone: "warn", align: "right" },
                { text: "$71,400M (67.02%)", tone: "warn", align: "right" },
                "Adds back $2,005M amort + $2,041M SBC + $69M restructuring",
              ],
            },
            {
              label: "= Owner OP (w/ SBC)",
              badge: "True Core Anchor",
              tone: "good",
              rowKind: "subtotal",
              cells: [
                { text: "$21,510M (60.69%)", tone: "good", align: "right" },
                { text: "$63,072M (59.21%)", tone: "good", align: "right" },
                "Adds back M&A amort/restructuring only; keeps $8,328M SBC (7.82% rev) as cost",
              ],
            },
            {
              label: "= Owner NI / Owner EPS",
              rowKind: "total",
              cells: [
                { text: "$17,558M ($3.56)", tone: "highlight", align: "right" },
                { text: "$50,907M ($10.31)", tone: "highlight", align: "right" },
                "Includes 16% SBC tax shield ($3.49 / $10.04 ex-shield) vs NG $19,272M ($3.91)",
              ],
            },
          ],
          callout: {
            title: "Cash Returns Reality: $36.95B Owner FCF; Buybacks Barely Offset SBC",
            body: "FY26 OCF $47,239M − CapEx $1,958M (1.84%) = $45,281M reported FCF (42.51%), or $36,953M Owner FCF (34.69%) net of SBC. Dividends ($12.4B; Q4 raised +11% to $0.72/q = $2.88/yr, 0.91% yield) + buybacks ($10.3B) barely offset dilution (+0.68% YoY shares); new $20B buyback authorized.",
            tone: "tip",
          },
        },
      },
      ja: {
        title: "3トラック・ゼロ差額P&L：$8.33B SBCフィルターを透かした真の収益力",
        stance: "Q4純利益はGAAP $15.72B（$3.22）、Non-GAAP $19.27B（$3.91）、SBC控除オーナー$17.56B（$3.56）；FY26売上は$106.53B突破",
        summary:
          "ブロードコム決算の難所は買収無形資産償却（$2,005M/四半期）と巨額SBC（$2,041M/四半期）が混在する点にある。GAAP・Non-GAAP・償却のみ戻しSBCを残すオーナー利益の3トラックで0.00差額検証した。",
        sheet: {
          caption: "Q4 FY26 & FY26通期 ブロードコム3トラック・ゼロ差額P&L（$百万、差額0.00）",
          kpis: [
            { label: "FY26 売上高", value: "$106,531M", note: "+66.7% YoY・Q4 $35,442M", tone: "good" },
            { label: "Q4 / FY26 GAAP純利益", value: "$15,719M / $45,466M", note: "EPS $3.22 / $9.31", tone: "good" },
            { label: "Q4 / FY26 NG純利益", value: "$19,272M / $57,903M", note: "EPS $3.91 / $11.72 (SBC除)", tone: "warn" },
            { label: "FY26 オーナー純利益", value: "$50,907M", note: "EPS $10.31・$8,328M SBC控除", tone: "good" },
          ],
          headers: ["Q4 FY26 ($M)", "FY26 通期 ($M)", "会計口径と主要ドライバー"],
          rows: [
            {
              label: "半導体ソリューション",
              badge: "AI +188% YoY",
              tone: "good",
              indent: 1,
              cells: [
                { text: "$26,534M", delta: "+140%", deltaTone: "good", tone: "good", align: "right" },
                { text: "$74,897M", delta: "+103.2%", deltaTone: "good", align: "right" },
                "FY26売上の70.31%；通期AI約$58.2B (+188%) + 非AI約$16.7B；Q4 AI $22.3B",
              ],
            },
            {
              label: "インフラソフトウェア",
              indent: 1,
              cells: [
                { text: "$8,908M", delta: "+28%", deltaTone: "good", align: "right" },
                { text: "$31,634M", delta: "+17.0%", deltaTone: "good", align: "right" },
                "FY26売上の29.69%；VMware VCF移行90%超、OPM約83%の安定基盤",
              ],
            },
            {
              label: "= 連結売上高合計",
              rowKind: "subtotal",
              cells: [
                { text: "$35,442M", tone: "highlight", align: "right" },
                { text: "$106,531M", tone: "highlight", align: "right" },
                "Q1 $19,311 + Q2 $22,187 + Q3 $29,591 + Q4 $35,442 = 106,531",
              ],
            },
            {
              label: "= GAAP 粗利 / GAAP 営業利益",
              indent: 1,
              cells: [
                { text: "$23,985M / $19,436M", align: "right" },
                { text: "GAAP OP $54,742M", align: "right" },
                "Q4 GAAP粗利率67.67% / OPM 54.84%（償却$2,005M＋SBC $2,041M含む）",
              ],
            },
            {
              label: "= Non-GAAP 営業利益 (SBC除)",
              badge: "セルサイド基準",
              tone: "warn",
              indent: 1,
              cells: [
                { text: "$23,551M (66.45%)", tone: "warn", align: "right" },
                { text: "$71,400M (67.02%)", tone: "warn", align: "right" },
                "償却$2,005M＋SBC $2,041M＋構造改革$69Mを全額足し戻し（過大評価気味）",
              ],
            },
            {
              label: "= オーナー営業利益 (SBC控除)",
              badge: "バイサイド基準",
              tone: "good",
              rowKind: "subtotal",
              cells: [
                { text: "$21,510M (60.69%)", tone: "good", align: "right" },
                { text: "$63,072M (59.21%)", tone: "good", align: "right" },
                "買収償却・構造改革のみ戻し、年間$8,328M SBC（売上7.82%）を実質費用計上",
              ],
            },
            {
              label: "= オーナー純利益 / EPS",
              rowKind: "total",
              cells: [
                { text: "$17,558M ($3.56)", tone: "highlight", align: "right" },
                { text: "$50,907M ($10.31)", tone: "highlight", align: "right" },
                "SBC税効果16%考慮（除外時$3.49 / $10.04）；対NG $19,272M ($3.91)",
              ],
            },
          ],
          callout: {
            title: "株主還元の実態：オーナーFCF $36.95B、自社株買いはSBC相殺が精一杯",
            body: "FY26営業CF $47,239M − CapEx $1,958M (1.84%) = 表面FCF $45,281M (42.51%)、SBC控除後オーナーFCFは$36,953M (34.69%)。配当$12.4B（Q4に+11%増配で$0.72/四半期=$2.88/年、利回り0.91%）＋自社株買い$10.3Bでも株数は+0.68%微増。新たに$20B自社株買い枠を承認。",
            tone: "tip",
          },
        },
      },
      ko: {
        title: "3트랙 제로차이 손익계산서: $8.33B SBC 필터 너머 진짜 수익력",
        stance: "Q4 순이익 GAAP $15.72B($3.22)·Non-GAAP $19.27B($3.91)·SBC 포함 오너 $17.56B($3.56); FY26 매출 $106.53B 돌파",
        summary:
          "브로드컴 실적의 함정은 M&A 무형자산 상각($2,005M/분기)과 거액 SBC($2,041M/분기)가 뒤섞여 있다는 점이다. GAAP·Non-GAAP·상각만 제외하고 SBC를 비용에 남긴 오너 이익 3트랙으로 오차 0.00 대조했다.",
        sheet: {
          caption: "Q4 FY26 & FY26 연간 브로드컴 3트랙 제로차이 손익계산서 ($백만, 오차 0.00)",
          kpis: [
            { label: "FY26 매출액", value: "$106,531M", note: "+66.7% YoY · Q4 $35,442M", tone: "good" },
            { label: "Q4 / FY26 GAAP 순이익", value: "$15,719M / $45,466M", note: "EPS $3.22 / $9.31", tone: "good" },
            { label: "Q4 / FY26 NG 순이익", value: "$19,272M / $57,903M", note: "EPS $3.91 / $11.72 (SBC 제외)", tone: "warn" },
            { label: "FY26 오너 순이익", value: "$50,907M", note: "EPS $10.31 · $8,328M SBC 반영", tone: "good" },
          ],
          headers: ["Q4 FY26 ($M)", "FY26 연간 ($M)", "회계 기준 및 핵심 요인"],
          rows: [
            {
              label: "반도체 솔루션",
              badge: "AI +188% YoY",
              tone: "good",
              indent: 1,
              cells: [
                { text: "$26,534M", delta: "+140%", deltaTone: "good", tone: "good", align: "right" },
                { text: "$74,897M", delta: "+103.2%", deltaTone: "good", align: "right" },
                "FY26 매출의 70.31%; 연간 AI ~$58.2B(+188%) + 비AI ~$16.7B; Q4 AI $22.3B",
              ],
            },
            {
              label: "인프라 소프트웨어",
              indent: 1,
              cells: [
                { text: "$8,908M", delta: "+28%", deltaTone: "good", align: "right" },
                { text: "$31,634M", delta: "+17.0%", deltaTone: "good", align: "right" },
                "FY26 매출의 29.69%; VMware VCF 전환율 >90%, OPM ~83% 안정 기반",
              ],
            },
            {
              label: "= 연결 총매출",
              rowKind: "subtotal",
              cells: [
                { text: "$35,442M", tone: "highlight", align: "right" },
                { text: "$106,531M", tone: "highlight", align: "right" },
                "Q1 $19,311 + Q2 $22,187 + Q3 $29,591 + Q4 $35,442 = 106,531",
              ],
            },
            {
              label: "= GAAP 매출총이익 / 영업이익",
              indent: 1,
              cells: [
                { text: "$23,985M / $19,436M", align: "right" },
                { text: "GAAP OP $54,742M", align: "right" },
                "Q4 GAAP GPM 67.67% / OPM 54.84% (상각 $2,005M + SBC $2,041M 포함)",
              ],
            },
            {
              label: "= Non-GAAP 영업이익 (SBC 제외)",
              badge: "셀사이드 기준",
              tone: "warn",
              indent: 1,
              cells: [
                { text: "$23,551M (66.45%)", tone: "warn", align: "right" },
                { text: "$71,400M (67.02%)", tone: "warn", align: "right" },
                "상각 $2,005M + SBC $2,041M + 구조조정 $69M 전액 환원 (과대계상 주의)",
              ],
            },
            {
              label: "= 오너 영업이익 (SBC 포함)",
              badge: "바이사이드 진척도",
              tone: "good",
              rowKind: "subtotal",
              cells: [
                { text: "$21,510M (60.69%)", tone: "good", align: "right" },
                { text: "$63,072M (59.21%)", tone: "good", align: "right" },
                "M&A 상각·구조조정만 제외, 연간 $8,328M SBC(매출 7.82%)는 실질 비용 처리",
              ],
            },
            {
              label: "= 오너 순이익 / 오너 EPS",
              rowKind: "total",
              cells: [
                { text: "$17,558M ($3.56)", tone: "highlight", align: "right" },
                { text: "$50,907M ($10.31)", tone: "highlight", align: "right" },
                "SBC 세금효과 16% 반영(제외 시 $3.49 / $10.04); 대비 NG $19,272M($3.91)",
              ],
            },
          ],
          callout: {
            title: "현금환원 실상: 오너 FCF $36.95B, 자사주 매입은 SBC 상쇄 수준",
            body: "FY26 OCF $47,239M − CapEx $1,958M(1.84%) = 표면 FCF $45,281M(42.51%), SBC 차감 오너 FCF는 $36,953M(34.69%). 배당 $12.4B(Q4 +11% 인상 $0.72/분기=$2.88/연, 배당률 0.91%) + 자사주 매입 $10.3B에도 희석 주식수는 +0.68% 증가. 신규 $20B 자사주 한도 승인.",
            tone: "tip",
          },
        },
      },
    },

    // 3. Quarterly Revenue & AI Acceleration (chart: combo)
    {
      id: "ai-ramp",
      released: true,
      layout: "chart",
      chart: "combo",
      source: "Broadcom FY26 Q1–Q4 实际财报、Q1 FY27 官方指引（$38.7B, AI $26.0B）及 FY27E $125B AI 展望",
      zh: {
        title: "增速二次加速：下季营收指引冲向 387 亿美元（同比翻倍），全年 AI 剑指 1,250 亿",
        audioScript: [
          "屏幕上这张柱状叠加折线图，画出了博通罕见的大象加速跑曲线。",
          "二零二六财年四个季度，博通单季总营收一步一个台阶，从第一季度的一百九十三亿美元，爬到第四季度的三百五十四亿美元；而二零二七财年第一季度官方指引直接冲向三百八十七亿美元，同比翻整整一倍。",
          "再看代表人工智能业务占比的折线，已经从年初的四成二一路飙升到下季指引的六成七以上，单季光人工智能芯片就卖两百六十亿美元，向全年一千两百五十亿美元的目标全速推进。",
          "很多人担心硬件占比拉高会稀释毛利率，但下季指引调整后综合毛利率仍稳在七成一左右，营业利润率高达六成六，说明高难度定制芯片和高速网络交换机的定价权非常扎实。"
        ],
        stance: "单季总营收从去年初的 193.1 亿美元翻倍冲向 387 亿美元，AI 业务占比一路飙升到 67.2%",
        summary:
          "博通正在上演罕见的“大象加速跑”：2026 财年四个季度营收一步一个台阶（193.1 亿 → 221.9 亿 → 295.9 亿 → 354.4 亿美元），2027 财年 Q1 指引继续冲向 387 亿美元（同比 +100%），其中光是 AI 芯片单季就卖 260 亿美元（占 67.2%），调整后毛利率约 71%、营业利润率约 66%。",
        comboChart: {
          caption: "博通单季总营收（左轴柱状，单位：十亿美元 $B）与 AI 收入占比（右轴折线，%）",
          categories: ["26财年Q1", "26财年Q2", "26财年Q3", "26财年Q4", "27财年Q1指引"],
          barName: "单季总营收（亿美元）",
          barValues: [19.31, 22.19, 29.59, 35.44, 38.70],
          barSuffix: "B",
          lineName: "AI 业务占总营收比例（%）",
          lineValues: [42.0, 48.0, 56.0, 62.9, 67.2],
          lineSuffix: "%",
        },
      },
      en: {
        title: "Second-Stage Acceleration: Q1 FY27E Guides $38.7B (+100%) Toward $125B AI",
        stance: "Quarterly sales double from $19.31B in Q1 FY26 to $38.7B guided in Q1 FY27E as AI expands to 67.2% of total revenue",
        summary:
          "Broadcom's top line stepped up sequentially every quarter in FY26 ($19.31B → $22.19B → $29.59B → $35.44B) and guides Q1 FY27E to $38.7B (+100% YoY, $26.0B AI, ~71% NG GM, ~66% NG OPM) on its way to a $125B FY27E AI outlook.",
        comboChart: {
          caption: "Q1 FY26–Q1 FY27E Quarterly Revenue (Left Bars, $B) vs. AI Mix % of Total Sales (Right Line, %)",
          categories: ["Q1 26", "Q2 26", "Q3 26", "Q4 26", "Q1 27E"],
          barName: "Total Revenue",
          barValues: [19.31, 22.19, 29.59, 35.44, 38.70],
          barSuffix: "B",
          lineName: "AI Revenue Mix",
          lineValues: [42.0, 48.0, 56.0, 62.9, 67.2],
          lineSuffix: "%",
        },
      },
      ja: {
        title: "成長の再加速：Q1 FY27E予想$38.7B（+100% YoY）、AIは$125Bへ",
        stance: "四半期売上はQ1 FY26 $19.31BからQ1 FY27E $38.7Bへ倍増し、AI構成比は67.2%まで急上昇",
        summary:
          "FY26の4四半期で売上は階段状に加速（$19.31B→$22.19B→$29.59B→$35.44B）。Q1 FY27ガイダンスは$38.7B（+100% YoY、うちAI $26.0B・構成比67.2%、NG粗利率約71%、NG OPM約66%）と$125B通期AI見通しへ直進する。",
        comboChart: {
          caption: "Q1 FY26–Q1 FY27E 四半期売上高（左軸棒、$B）vs. AI売上比率（右軸線、%）",
          categories: ["Q1 26", "Q2 26", "Q3 26", "Q4 26", "Q1 27E"],
          barName: "連結売上高",
          barValues: [19.31, 22.19, 29.59, 35.44, 38.70],
          barSuffix: "B",
          lineName: "AI売上構成比",
          lineValues: [42.0, 48.0, 56.0, 62.9, 67.2],
          lineSuffix: "%",
        },
      },
      ko: {
        title: "2차 성장 가속: Q1 FY27E 가이던스 $38.7B(+100% YoY), AI $125B 직행",
        stance: "분기 매출이 Q1 FY26 $19.31B에서 Q1 FY27E $38.7B로 2배 급증하며 AI 비중은 67.2% 도달",
        summary:
          "FY26 4개 분기 내내 매출이 계단식 상승($19.31B→$22.19B→$29.59B→$35.44B)한 데 이어 Q1 FY27 가이던스도 $38.7B(+100% YoY, AI $26.0B·비중 67.2%, NG GPM ~71%, NG OPM ~66%)를 제시하며 연간 $125B AI 전망을 뒷받침했다.",
        comboChart: {
          caption: "Q1 FY26–Q1 FY27E 분기 연결 매출(좌측 막대, $B) vs AI 매출 비중(우측 선, %)",
          categories: ["Q1 26", "Q2 26", "Q3 26", "Q4 26", "Q1 27E"],
          barName: "연결 총매출",
          barValues: [19.31, 22.19, 29.59, 35.44, 38.70],
          barSuffix: "B",
          lineName: "AI 매출 비중",
          lineValues: [42.0, 48.0, 56.0, 62.9, 67.2],
          lineSuffix: "%",
        },
      },
    },

    // 4. Customer Concentration, TPU v8 Split & Cost Sensitivity (compare)
    {
      id: "tpu-moat",
      released: true,
      layout: "compare",
      source: "Broadcom 客户路线图披露（Google TPU v8、OpenAI 10 GW、Meta MTIA、Tomahawk 6/7）及 FY25 地域披露",
      zh: {
        title: "左手顶级客户护城河，右手四大风险边界：分单、担保与地缘压测",
        audioScript: [
          "这一章左右对照，把博通最硬的客户护城河和最需要盯紧的四条风险边界摊在台面上。",
          "先看市场最担心的谷歌分单：谷歌确实把第八代人工智能芯片拆了一小块推理版给联发科，但最赚钱、壁垒最高的训练主力线依然牢牢留在博通手里；而且博通转身就拿下了十吉瓦的开放人工智能算力大单，还把美塔两纳米定制芯片锁单到二零二九年，叠加最新一代超高速以太网交换机霸权，产能排得满满当当。",
          "再看右侧两项压力测试：就算高带宽显存和台积电代工涨价一成且博通一分不转嫁，毛利率也只降二点五个百分点；大中华区出货敞口哪怕最极端砍半，对明年盈利影响也只有五个百分点出头。",
          "真正要竖起耳朵盯紧的暗雷，是第四季度新披露的账外信用担保：博通为两大人工智能客户租赁算力做信用兜底，到二零二七财年末这笔担保将升至约五百亿美元。顺周期能帮客户加速下单，但万一未来大客户违约，博通就得自己扛账单。"
        ],
        stance: "谷歌分出一小块订单给联发科，但博通马上拿下 OpenAI 10 吉瓦 + Meta 2 纳米大单；上游涨价 10% 最多只影响每股收益 -$0.75",
        summary:
          "谷歌把第八代 AI 芯片（TPU v8）拆成 8t（博通）和 8i（联发科）一度引发市场担心，但博通迅速用 OpenAI（10 吉瓦长期算力 + 自研芯片）、Meta（2 纳米定制芯片锁到 2029 年）和超高速以太网交换机（Tomahawk 6/7 + Jericho 4）填满了产能。不过投资者也要紧盯 Q4 新披露的约 500 亿美元账外算力租赁担保、上游涨价和 17.46% 的大中华出货敞口。",
        compare: {
          left: {
            name: "大客户矩阵与网络护城河",
            lines: [
              "谷歌第八代 AI 芯片 (TPU v8)：稳稳守住高难度的 8t 训练主力线（仅把 8i 推理版分给联发科）",
              "OpenAI + Meta 新大单：拿下 OpenAI 10 吉瓦长期算力与 Jalapeño 芯片，Meta 2 纳米定制芯片锁单至 2029 年",
              "高速以太网交换机霸权：Tomahawk 6（102.4T 带宽）正在放量，2027 年底 Tomahawk 7 + Jericho 4 接棒",
              "铁腕掌门人留任：CEO 陈福阳延任至 2030 年，奖金直接绑定 900 亿 / 1,200 亿美元业绩对赌",
            ],
          },
          right: {
            name: "成本、500 亿账外担保与地缘风险",
            lines: [
              "上游涨价压测：即便高带宽显存（HBM4）和台积电代工涨价 10% 且博通一分钱不转嫁，毛利率也只降 2.5 个百分点（每股收益 -$0.75）",
              "账外信用担保（Q4 新披露）：为两大 AI 客户算力租赁兜底的信用担保到 2027 财年末将升至约 500 亿美元（须防客户违约）",
              "历史并购商誉：账上商誉 979.95 亿 + 无形资产 245.32 亿 = 1,225 亿美元；但账外采购承诺只有 1.28 亿（极轻）",
              "地缘与出口压测：2025 财年中港出货占 17.46%（真本土约 8–11%），就算敏感出货砍半，2027 财年每股收益也仅少 -$0.91（-5.1%）",
            ],
          },
        },
      
        deepDives: [
          {
            "tag": "护城河与担保",
            "prompt": "谷歌把部分订单分给联发科，博通还背着 $500 亿担保，这算不算暴雷？",
            "summary": "核心结论：谷歌只把简单的推理芯片分了一小块给联发科，最赚钱的训练主力仍在博通；真正需要盯紧的不是分单，而是年底升至约 $500 亿的客户租赁信用担保。",
            "points": [
              {
                "label": "分单真相：留住最肥的训练主线，补进 OpenAI 和 Meta",
                "value": "OpenAI 10 吉瓦 + Meta 2 纳米锁单到 2029 年",
                "text": "谷歌 TPU v8 拆出的 8t 训练主力仍归博通，且公司迅速拿下了 OpenAI 与 Meta 超级大单，叠加 Tomahawk 6/7 交换机稳居垄断地位。"
              },
              {
                "label": "成本与地缘压力测试：最坏情况也只伤皮毛",
                "value": "上游涨 10% 仅少赚 $0.75/股",
                "text": "即便显存和台积电涨价 10% 且一分不转嫁，毛利率只降 2.5 个百分点；中港敏感出货就算砍半，2027 财年每股收益也仅少 $0.91（-5.1%）。"
              },
              {
                "label": "真正要盯的暗雷：Q4 新披露的账外算力担保",
                "value": "2027 财年末升至约 $500 亿",
                "text": "博通为两大 AI 客户租赁算力做信用兜底，顺周期帮大客户加速下单，但若客户未来付不起租金违约，博通就得自己扛下账单。"
              }
            ],
            "more": {
              "buttonLabel": "继续深挖：大客户订单与四大风险红线",
              "title": "博通业务护城河与潜在风险边界清单",
              "intro": "买博通不是闭眼躺赢，每季重点核对以下四条边界：",
              "items": [
                {
                  "label": "谷歌 TPU v8 分单边界",
                  "value": "守住 8t 训练主线（8i 推理归联发科）",
                  "note": "只要训练主力与高速SerDes不丢，单卡含金量依然最高"
                },
                {
                  "label": "以太网交换机壁垒",
                  "value": "Tomahawk 6 (102.4T) → 7 + Jericho 4",
                  "note": "AI 集群越大越需要高速无损网络，几乎没有平替"
                },
                {
                  "label": "账外算力租赁信用担保",
                  "value": "约 $500 亿（止损红线）",
                  "note": "若出现 >$50 亿违约减值或总额冲破 $1,000 亿，立刻减仓"
                },
                {
                  "label": "大中华出货敏感敞口",
                  "value": "表观 17.46%（真实本土约 8%–11%）",
                  "note": "已按极端砍半测算，对 2027 财年盈利影响可控在 -5.1%"
                }
              ]
            }
          }
        ],
      },
      en: {
        title: "Customer Flywheel vs. Risk Bounds: TPU v8 Split, China Mix & Cost Stress",
        stance: "MediaTek's TPU 8i entry is offset by OpenAI 10 GW, Meta 2nm MTIA, and Tomahawk 6/7 dominance; +10% wafer/HBM4 cost hits EPS by just -$0.75",
        summary:
          "Google splitting TPU v8 between Broadcom (8t) and MediaTek (8i) reflects hyperscaler dual-sourcing, yet OpenAI (10 GW + Jalapeño), Meta (2nm MTIA through 2029), and Tomahawk 6/7 + Jericho 4 Ethernet keep Broadcom's $125B FY27E AI pipeline full.",
        compare: {
          left: {
            name: "Multi-Hyperscaler Silicon & Ethernet Moat",
            lines: [
              "Google TPU v8: retains 8t flagship while MediaTek enters 8i inference",
              "OpenAI + Meta: 10 GW OpenAI deal & Jalapeño; Meta MTIA 2nm locked to 2029",
              "Ethernet switching: Tomahawk 6 (102.4T) ramping; Tomahawk 7 (late '27) & Jericho 4",
              "Execution anchor: Hock Tan extended to 2030 tied to $90B / $120B PSU goals",
            ],
          },
          right: {
            name: "Cost, Off-BS Guarantees & Geo Bounds",
            lines: [
              "+10% HBM4/TSMC cost with 0% pass-through = -2.5 pts GM (-$0.75 EPS)",
              "Off-BS Credit Guarantees (Q4 FY26): compute-lease credit guarantees for two AI customers will rise to ~$50B by end-FY2027 (counterparty tail risk)",
              "Goodwill $97,995M + Intangibles $24,532M = $122.5B; purchase commitments just $128M",
              "FY25 ship-to mix: China+HK 17.46% (~8–11% domestic); sensitive China -50% trims FY27E EPS by just -$0.91 (-5.1%)",
            ],
          },
        },
      },
      ja: {
        title: "多極顧客エコシステム vs. リスク境界：TPU v8分割・簿外保証・コスト耐性",
        stance: "TPU 8iの一部流出をOpenAI 10 GW・Meta 2nm・Tomahawk 6/7が補完；上流+10%値上げでもEPS影響は-$0.75",
        summary:
          "GoogleがTPU v8を8t（ブロードコム）と8i（メディアテック）に分けたものの、OpenAI（10 GW＋Jalapeño）、Meta（2nm MTIA 2029年契約）、Tomahawk 6/7＋Jericho 4が$125Bパイプラインを埋める。一方、HBM4/TSMCコスト増やQ4新開示の約$50B計算リース信用保証、中華圏17.46%出荷は定量監視が必須。",
        compare: {
          left: {
            name: "多極ハイパースケーラー＆イーサネット堀",
            lines: [
              "Google TPU v8：高付加価値の8t学習ラインを維持（8i推論のみメディアテック参入）",
              "OpenAI＋Meta：OpenAI 10 GW＆Jalapeño獲得、Meta MTIA 2nmを2029年まで確保",
              "イーサネット覇権：Tomahawk 6 (102.4T)量産、Tomahawk 7（27年末）＋Jericho 4へ継続",
              "経営コミット：Hock Tan 2030年続投、$90B / $120B段階PSU業績条件と連動",
            ],
          },
          right: {
            name: "コスト・簿外信用保証・地政学の定量上限",
            lines: [
              "上流コスト耐性：HBM4/TSMC +10%・転嫁0%でも粗利率-2.5pt（EPS -$0.75）にとどまる",
              "簿外信用保証（Q4新開示）：AI顧客2社向け計算リース信用保証がFY27末に約$50Bへ拡大（相手方テールリスク）",
              "のれん$97,995M＋無形資産$24,532M＝$122.5B；購入コミットメントは$128Mと極めて軽量",
              "地政学試算：FY25中港出荷17.46%（実質国内~8–11%）、感応出荷-50%でもFY27E EPS影響は-$0.91 (-5.1%)",
            ],
          },
        },
      },
      ko: {
        title: "다극 고객 생태계 vs 리스크 경계: TPU v8 이원화·부외 보증·원가 스트레스",
        stance: "TPU 8i 일부 분산을 OpenAI 10 GW·Meta 2nm·Tomahawk 6/7이 상쇄; 원가 +10% 충격 시 EPS 영향 -$0.75",
        summary:
          "구글이 TPU v8을 8t(브로드컴)와 8i(미디어텍)로 나눴지만 OpenAI(10 GW+Jalapeño), Meta(2nm MTIA 2029년), Tomahawk 6/7+Jericho 4가 $125B 파이프라인을 채운다. 다만 Q4 신규 공시된 ~$50B AI 임차 신용보증과 중화권 17.46% 출하 비중은 정량 점검이 필요하다.",
        compare: {
          left: {
            name: "멀티 하이퍼스케일러 실리콘 & 이더넷 해자",
            lines: [
              "Google TPU v8: 고부가 8t 핵심 라인 수성 (8i 추론만 미디어텍 이원화)",
              "OpenAI + Meta: OpenAI 10 GW·Jalapeño 수주, Meta MTIA 2nm 2029년까지 록인",
              "이더넷 스위칭 패권: Tomahawk 6(102.4T) 양산, Tomahawk 7(27년 말)+Jericho 4 연계",
              "리더십 앵커: 혹 탄 2030년 연임 및 $90B / $120B 단계별 PSU 성과 연동",
            ],
          },
          right: {
            name: "원가·부외 신용보증·지정학 정량 한계",
            lines: [
              "상류 원가 테스트: HBM4/TSMC +10%·미전가 시 GPM -2.5pt(EPS -$0.75) 수준",
              "부외 신용보증(Q4 신규 공시): AI 고객 2사 컴퓨팅 리스 신용보증이 FY27 말 ~$50B로 확대(거래상대방 테일 리스크)",
              "영업권 $97,995M + 무형자산 $24,532M = $122.5B; 구매 약정은 $128M로 극경량",
              "지정학 테스트: FY25 중·홍콩 출하 17.46%(실제 내수 ~8–11%), 민감 물량 -50% 시 FY27E EPS -$0.91(-5.1%)",
            ],
          },
        },
      },
    },

    // 5. Deduplicated SOTP & 12-18M Scenarios (scenarios)
    {
      id: "valuation",
      released: true,
      layout: "scenarios",
      source: "Broadcom FY27E 去重 SOTP（$355.74）、FY28E 三情景标尺（$243/$410.4/$553.5）与 6 基因 26.4/30",
      zh: {
        title: "拆业务估值、三档目标价与每季必盯 6 个信号",
        audioScript: [
          "最后一章我们把博通三块家底拆开定价，所有数字全部老老实实扣掉了员工股票奖金。",
          "二零二七财年博通预计真实净赚八百八十六亿美元：人工智能芯片给二十倍、威睿软件给二十二倍、传统芯片给十五倍，减去两百八十六亿美元净负债再除以四十九点三二亿股，当下拆业务合理价就值三百五十五点七四美元。",
          "放眼未来十二到十八个月：假设二零二八财年人工智能稳增三成五，真实每股收益站上二十二点八美元，只给十八倍温和市盈率，基准目标价四百一十点四美元，相比现价有近三成上涨空间；乐观情景看五百五十三点五美元，悲观情景有威睿软件八成三高利润率兜底，底价两百四十三美元，比纯硬件股抗跌得多。",
          "每季财报重点核对六个信号，除了两百六十亿美元人工智能单季兑现、七成毛利率底线和新批两百亿美元回购能否真正缩股，最核心的止损红线就是盯死那笔约五百亿美元的客户算力租赁担保，一旦出现超五十亿美元违约减值或总额冲破一千亿美元，立刻减仓风控。以上就是博通深度拆解的全部口播导读。"
        ],
        stance: "老实扣完员工股票奖金，2027 财年拆业务合理价值 $355.74；放眼 12–18 个月基准目标 $410.40（+29.7%），三档加权 $397.17（+25.5%）",
        summary:
          "用扣完股票奖金的真实盈利把业务拆开算账：2027 财年预计真实净赚 886 亿美元（每股 $17.94），其中 AI 芯片赚 596 亿 × 20 倍 = 1.192 万亿、软件赚 223 亿 × 22 倍 = 4,906 亿、非 AI 芯片赚 67 亿 × 15 倍 = 1,005 亿，减去 286 亿净负债再除以 49.32 亿股，每股值 $355.74。放眼 12–18 个月（2028 财年），基准目标 $410.40（+29.7%）。",
        formula: {
          title: "2027 财年拆业务估值公式（已扣股票奖金，49.32 亿股）",
          expression: "每股价值 = (AI芯片 $1.192 万亿 + 软件 $4,906 亿 + 非AI芯片 $1,005 亿 − 净负债 $286 亿) ÷ 49.32 亿股 = $355.74",
          variables: [
            { symbol: "$886 亿", meaning: "2027 财年扣完股票奖金的真实净利（每股 $17.94）：AI $596 亿 + 软件 $223 亿 + 非 AI $67 亿" },
            { symbol: "$410.40", meaning: "12–18 个月基准目标（2028 财年 AI 增 35%、总营收 $2,249 亿、真实每股收益 $22.80 × 18 倍）" },
            { symbol: "$397.17", meaning: "悲观/基准/乐观三档概率加权价（25%×$243 + 55%×$410.4 + 20%×$553.5），较现价 $316.37 有 +25.5% 空间" },
          ],
          note: "仓位定位：AI 算力铁三角（英伟达 50% + 博通 25% + AMD 25%）中攻守兼备的 25% 核心底仓，综合评分 26.4/30。",
        },
        scenarios: {
          caption: "未来 12–18 个月目标价标尺（锚定 2026-12-09 收盘 $316.37，全口径均已扣除员工股票奖金）",
          cards: [
            {
              tag: "乐观情景 (20% 概率)",
              title: "OpenAI 10 吉瓦 + Meta 2 纳米超预期放量，真实每股收益冲 $27.00",
              headline: "$553.50 / 股",
              tone: "bull",
              range: { min: 490, max: 575, scaleMax: 600, baseline: 316.37, baselineLabel: "现价 $316.37", unit: "$" },
              metrics: [
                { label: "2028 财年真实每股收益", value: "$27.00" },
                { label: "对应真实市盈率", value: "20.5x" },
                { label: "潜在上涨空间", value: "+75.0%" },
              ],
              premise: "定制 AI 推理芯片与下一代以太网交换机全面爆发，软件稳赚现金且全公司毛利率稳守 71%+。",
              verdict: "盈利和估值双击冲刺 $550+，成为 2 万亿美元级定制算力霸主。",
            },
            {
              tag: "基准情景 (55% 概率)",
              title: "2028 财年 AI 稳增 +35%（总营收 2,249 亿），真实每股收益 $22.80",
              headline: "$410.40 / 股",
              tone: "base",
              range: { min: 365, max: 445, scaleMax: 600, baseline: 316.37, baselineLabel: "现价 $316.37", unit: "$" },
              metrics: [
                { label: "2028 财年真实 / 美化每股收益", value: "$22.80 / $24.43" },
                { label: "对应真实市盈率", value: "18.0x" },
                { label: "潜在上涨空间", value: "+29.7%" },
              ],
              premise: "2027 财年 1,250 亿美元 AI 预期扎实兑现，2028 财年 AI 降速到 +35% 仍推动真实每股收益站上 $22.80。",
              verdict: "稳健核心路径，左手有软件现金流抗跌，右手吃定制 AI 芯片红利。",
            },
            {
              tag: "悲观情景 (25% 概率)",
              title: "大客户加速自研或分单 + 成本挤压，市盈率回落到 15 倍",
              headline: "$243.00 / 股",
              tone: "bear",
              range: { min: 215, max: 270, scaleMax: 600, baseline: 316.37, baselineLabel: "现价 $316.37", unit: "$" },
              metrics: [
                { label: "2028 财年真实每股收益", value: "$16.20" },
                { label: "对应真实市盈率", value: "15.0x" },
                { label: "潜在下跌风险", value: "-23.2%" },
              ],
              premise: "谷歌、Meta 进一步自研或切分订单，高带宽显存涨价挤压毛利且云大厂缩减开支。",
              verdict: "因为有威睿软件 83% 营业利润率兜底，-23.2% 的最大回撤明显比纯硬件股抗跌。",
            },
          ],
          gauges: {
            title: "每季财报必盯的 6 个核心指标与止损红线",
            items: [
              { index: "01", label: "下季 260 亿美元 AI 收入能不能兑现", signal: "验证全年 1,250 亿美元目标是否靠谱，看定制芯片（约 75%）和网络芯片（约 25%）是否齐头并进" },
              { index: "02", label: "全公司毛利率能不能守住 70%+", signal: "随着硬件占比升到 67%，紧盯综合毛利率有没有跌破 70%（下季指引约 71%）" },
              { index: "03", label: "新批 200 亿美元回购能不能真的缩股", signal: "看总股本能不能从去年的微增 +0.68% 真正变成负增长，不再被员工股票奖金稀释" },
              { index: "04", label: "大客户分单边界", signal: "紧盯谷歌第八代芯片分给联发科的比例，以及 OpenAI、Meta 2 纳米芯片流片进度" },
              { index: "05", label: "威睿软件 83% 营业利润率稳不稳", signal: "确保软件现金牛不失速，持续为芯片研发和现金分红输血" },
              { index: "06", label: "止损红线：约 500 亿美元 AI 租赁信用担保", signal: "一旦 2027 财年末这笔约 500 亿美元的算力租赁担保出现超 50 亿美元违约减值，或总额暴增超 1,000 亿美元，立刻减仓风控" },
            ],
          },
        },
      
        deepDives: [
          {
            "tag": "拆业务估值",
            "prompt": "把 AI 芯片、威睿软件和传统芯片拆开算，博通到底值多少钱？",
            "summary": "核心结论：老实扣完员工股票奖金后，2027 财年拆业务合理价就值 $355.74；看未来 12–18 个月，基准目标价 $410.40（+29.7%），概率加权值 $397.17。",
            "points": [
              {
                "label": "三块家底分开定价：AI 赚大头，软件当稳压器",
                "value": "AI $1.192 万亿 + 软件 $4,906 亿 + 非AI $1,005 亿",
                "text": "2027 财年真实净利 $886 亿：AI 芯片 $596 亿给 20 倍、威睿软件 $223 亿给 22 倍、非 AI 芯片 $67 亿给 15 倍，减掉 $286 亿净负债得 $355.74/股。"
              },
              {
                "label": "放眼 2028 财年：基准目标看 $410.40",
                "value": "真实每股收益 $22.80 × 18 倍 = $410.40",
                "text": "只要 2028 财年 AI 业务稳增 35%、总营收做到 $2,249 亿，哪怕只给 18 倍温和市盈率，现价 $316.37 也有近三成上涨空间。"
              },
              {
                "label": "仓位角色：算力铁三角里最稳的 25% 压舱石",
                "value": "概率加权期望价 $397.17（+25.5%）",
                "text": "不像纯 GPU 那样单押一家生态，博通靠定制 XPU 加高速网络交换机通吃巨头资本开支，适合长期拿住。"
              }
            ],
            "more": {
              "buttonLabel": "继续深挖：三情景目标价与铁三角配比",
              "title": "博通 2027–2028 财年全扣 SBC 估值标尺",
              "intro": "锚定 2026 年 12 月 9 日收盘价 $316.37，全口径均已扣除员工股票奖金：",
              "items": [
                {
                  "label": "悲观情景（25% 概率）",
                  "value": "$243.00 / 股",
                  "note": "AI 资本开支放缓或客户租赁担保出现违约减值"
                },
                {
                  "label": "2027 财年即时合理价",
                  "value": "$355.74 / 股",
                  "note": "AI $1.192 万亿 + 软件 $4,906 亿 + 非 AI $1,005 亿 − 净负债 $286 亿 ÷ 49.32 亿股"
                },
                {
                  "label": "基准情景（55% 概率）",
                  "value": "$410.40 / 股（+29.7%）",
                  "note": "2028 财年真实每股收益 $22.80 × 18 倍市盈率"
                },
                {
                  "label": "乐观情景（20% 概率）",
                  "value": "$553.50 / 股（+75.0%）",
                  "note": "OpenAI 10 吉瓦与 Meta 2 纳米超预期放量，真实 EPS 冲 $27.00 × 20.5 倍"
                }
              ]
            }
          }
        ],
      },
      en: {
        title: "Deduplicated SOTP, Scenarios & 6-Gene 26.4/30 Allocation Rules",
        stance: "FY27E Post-SBC SOTP sits at $355.74; 12–18M Base targets $410.40 (+29.7%), Prob-Weighted $397.17 (+25.5%)",
        summary:
          "Valuing FY27E Post-SBC Owner NI ($88.6B / $17.94 EPS) via SOTP—AI $59.6B×20x + Software $22.3B×22x + Non-AI $6.7B×15x minus $28.6B net debt over 4,932M shares—yields $355.74. Looking 12–18M out to FY28E ($22.80 Owner EPS × 18.0x) sets Base at $410.40 (+29.7%).",
        formula: {
          title: "FY27E Post-SBC Deduplicated SOTP (4,932M shares)",
          expression: "Value/sh = (AI $1,192.0B + Software $490.6B + Non-AI $100.5B − Net Debt $28.6B) ÷ 4,932M = $355.74",
          variables: [
            { symbol: "$88.6B", meaning: "FY27E Post-SBC Owner NI ($17.94/sh): AI $59.6B + Software $22.3B + Non-AI $6.7B" },
            { symbol: "$410.40", meaning: "12–18M Base (FY28E AI +35%, $224.9B rev, $22.80 Owner EPS × 18.0x)" },
            { symbol: "$397.17", meaning: "Prob-weighted target (25%×$243 + 55%×$410.4 + 20%×$553.5), +25.5% vs. $316.37" },
          ],
          note: "Portfolio role: 25% anchor of the AI Trio (50% NVDA + 25% AVGO + 25% AMD), scoring 26.4/30.",
        },
        scenarios: {
          caption: "12–18 Month Target Price Ruler (anchored to Dec 9, 2026 close $316.37; post-SBC)",
          cards: [
            {
              tag: "Bull Case (20%)",
              title: "OpenAI 10 GW + Meta 2nm ramp ahead of plan; $27.00 Owner EPS",
              headline: "$553.50 / sh",
              tone: "bull",
              range: { min: 490, max: 575, scaleMax: 600, baseline: 316.37, baselineLabel: "Spot $316.37", unit: "$" },
              metrics: [
                { label: "FY28E Owner EPS", value: "$27.00" },
                { label: "Target Post-SBC P/E", value: "20.5x" },
                { label: "Price Upside", value: "+75.0%" },
              ],
              premise: "Custom XPU & Tomahawk 7 surges while blended gross margin holds 71%+.",
              verdict: "Earnings and multiple expansion drive AVGO past a $2.5T valuation.",
            },
            {
              tag: "Base Case (55%)",
              title: "FY28E AI +35% ($224.9B total sales), $22.80 Owner EPS",
              headline: "$410.40 / sh",
              tone: "base",
              range: { min: 365, max: 445, scaleMax: 600, baseline: 316.37, baselineLabel: "Spot $316.37", unit: "$" },
              metrics: [
                { label: "FY28E Owner / NG EPS", value: "$22.80 / $24.43" },
                { label: "Target Post-SBC P/E", value: "18.0x" },
                { label: "Price Upside", value: "+29.7%" },
              ],
              premise: "$125B FY27E AI pipeline delivers smoothly before moderating to +35% in FY28E.",
              verdict: "High-quality compounding backed by both AI silicon and VMware cash flows.",
            },
            {
              tag: "Bear Case (25%)",
              title: "In-house customer shifts + HBM4 cost squeeze compress P/E to 15.0x",
              headline: "$243.00 / sh",
              tone: "bear",
              range: { min: 215, max: 270, scaleMax: 600, baseline: 316.37, baselineLabel: "Spot $316.37", unit: "$" },
              metrics: [
                { label: "FY28E Owner EPS", value: "$16.20" },
                { label: "Target Post-SBC P/E", value: "15.0x" },
                { label: "Downside Risk", value: "-23.2%" },
              ],
              premise: "Hyperscaler dual-sourcing deepens while input costs pinch margins.",
              verdict: "VMware's 83% OPM cushions downside (-23.2%) well below pure-play hardware.",
            },
          ],
          gauges: {
            title: "6 Mandatory Quarterly KPI Gauges & Kill Switches",
            items: [
              { index: "01", label: "Q1 FY27E $26.0B AI Delivery", signal: "Confirm $125B FY27 trajectory across ~75% XPU and ~25% networking" },
              { index: "02", label: "70%+ Gross Margin Floor", signal: "Watch hardware mix dilution as AI reaches 67%+ of revenue (Q1 guide ~71%)" },
              { index: "03", label: "SBC & Net Share Shrink", signal: "Verify new $20B buyback flips diluted share count from +0.68% into net contraction" },
              { index: "04", label: "Dual-Sourcing Boundaries", signal: "Track Google TPU 8t/8i split and OpenAI/Meta 2nm tape-out milestones" },
              { index: "05", label: "VMware 83% OPM Stability", signal: "Ensure software cash flow continues funding dividends and R&D" },
              { index: "06", label: "AI Lease Credit Guarantees (~$50B)", signal: "Kill Switch: de-risk immediately if end-FY27 ~$50B compute-lease guarantees suffer >$5B default/impairment or expand past $100B" },
            ],
          },
        },
      },
      ja: {
        title: "重複排除SOTP・3シナリオ目標株価 & 6因子26.4/30運用規律",
        stance: "FY27E SBC控除後SOTP $355.74；12–18カ月基本目標$410.40（+29.7%）、確率加重$397.17（+25.5%）",
        summary:
          "FY27E SBC控除後オーナー純利益$88.6B（$17.94/株）を事業別評価：AI $59.6B×20x＋ソフト$22.3B×22x＋非AI $6.7B×15xから純負債$28.6Bを差し引き4,932M株で除すと$355.74。12–18カ月先（FY28E $22.80×18.0x）の基本目標は$410.40（+29.7%）。",
        formula: {
          title: "FY27E SBC控除後・重複排除SOTP式（4,932M株）",
          expression: "1株価値 = (AI $1,192.0B + ソフト $490.6B + 非AI $100.5B − 純負債 $28.6B) ÷ 4,932M株 = $355.74",
          variables: [
            { symbol: "$88.6B", meaning: "FY27E SBC控除オーナー純利益（$17.94/株）：AI $59.6B + ソフト $22.3B + 非AI $6.7B" },
            { symbol: "$410.40", meaning: "12–18M基本目標（FY28E AI +35%、総売上$224.9B、オーナーEPS $22.80 × 18.0x）" },
            { symbol: "$397.17", meaning: "確率加重期待値（25%×$243 + 55%×$410.4 + 20%×$553.5）、$316.37比+25.5%" },
          ],
          note: "ポートフォリオ位置付け：AI三銃士（NVDA 50% + AVGO 25% + AMD 25%）の中核25%枠、6因子26.4/30。",
        },
        scenarios: {
          caption: "12–18カ月目標株価レンジ（2026-12-09終値$316.37基準・全口径SBC控除）",
          cards: [
            {
              tag: "強気シナリオ Bull (20%)",
              title: "OpenAI 10 GW＋Meta 2nmが想定超加速、オーナーEPS $27.00",
              headline: "$553.50 / 株",
              tone: "bull",
              range: { min: 490, max: 575, scaleMax: 600, baseline: 316.37, baselineLabel: "現値 $316.37", unit: "$" },
              metrics: [
                { label: "FY28E オーナーEPS", value: "$27.00" },
                { label: "目標SBC込PER", value: "20.5x" },
                { label: "上昇余地", value: "+75.0%" },
              ],
              premise: "推論ASICとTomahawk 7が全面拡大し、連結粗利率71%+を維持。",
              verdict: "増益と倍率拡大のダブル効果で$550超・時価総額2.5兆ドル圏へ。",
            },
            {
              tag: "基本シナリオ Base (55%)",
              title: "FY28E AI +35%（総売上$224.9B）、オーナーEPS $22.80",
              headline: "$410.40 / 株",
              tone: "base",
              range: { min: 365, max: 445, scaleMax: 600, baseline: 316.37, baselineLabel: "現値 $316.37", unit: "$" },
              metrics: [
                { label: "FY28E Owner / NG EPS", value: "$22.80 / $24.43" },
                { label: "目標SBC込PER", value: "18.0x" },
                { label: "上昇余地", value: "+29.7%" },
              ],
              premise: "FY27E $125B AI見通しを着実に達成し、FY28Eは+35%へ巡航化。",
              verdict: "ソフトのキャッシュ創出力とASIC成長性を兼ね備えた王道複利シナリオ。",
            },
            {
              tag: "弱気シナリオ Bear (25%)",
              title: "顧客内製化・二社購買拡大＋原価圧迫でPER 15.0xへ低下",
              headline: "$243.00 / 株",
              tone: "bear",
              range: { min: 215, max: 270, scaleMax: 600, baseline: 316.37, baselineLabel: "現値 $316.37", unit: "$" },
              metrics: [
                { label: "FY28E オーナーEPS", value: "$16.20" },
                { label: "目標SBC込PER", value: "15.0x" },
                { label: "下落リスク", value: "-23.2%" },
              ],
              premise: "Google/Metaの分散発注が進み、HBM4原価高とクラウド投資減速が重なる。",
              verdict: "VMware OPM 83%の下支えにより下落幅-23.2%は純粋ハード銘柄より抑制。",
            },
          ],
          gauges: {
            title: "四半期必読の6大KPI & キルスイッチ",
            items: [
              { index: "01", label: "Q1 FY27E $26.0B AI達成", signal: "$125B通期軌道とXPU(~75%)・ネットワーク(~25%)の同時拡大を検証" },
              { index: "02", label: "粗利率70%+防衛線", signal: "AIハード比率67%超に伴う連結粗利希薄化（Q1予想~71%）を監視" },
              { index: "03", label: "SBCと純株数削減", signal: "新$20B自社株買い枠で希薄化株数（+0.68%）を純減へ転じられるか確認" },
              { index: "04", label: "大口顧客の二社購買境界", signal: "Google TPU 8t/8i配分とOpenAI/Meta 2nmテープアウト進捗を追跡" },
              { index: "05", label: "VMware VCF OPM 83%維持", signal: "ソフトのキャッシュ創出がR&Dと増配を支え続けられるか点検" },
              { index: "06", label: "AIリース信用保証（~$50B）", signal: "キルスイッチ：FY27末約$50Bの保証で>$5Bの減損発生または>$100B超拡大なら即減額" },
            ],
          },
        },
      },
      ko: {
        title: "중복제거 SOTP·3시나리오 목표가 & 6팩터 26.4/30 운용 규율",
        stance: "FY27E SBC 포함 SOTP $355.74; 12–18개월 기본 목표 $410.40(+29.7%), 확률가중 $397.17(+25.5%)",
        summary:
          "FY27E SBC 차감 오너 순이익 $88.6B($17.94/주)를 SOTP로 합산—AI $59.6B×20x + 소프트웨어 $22.3B×22x + 비AI $6.7B×15x에서 순부채 $28.6B를 빼고 4,932M주로 나누면 $355.74다. 12–18개월(FY28E $22.80×18.0x) 기본 목표가는 $410.40(+29.7%)이다.",
        formula: {
          title: "FY27E SBC 포함 중복제거 SOTP 공식 (4,932M주)",
          expression: "주당가치 = (AI $1,192.0B + 소프트웨어 $490.6B + 비AI $100.5B − 순부채 $28.6B) ÷ 4,932M주 = $355.74",
          variables: [
            { symbol: "$88.6B", meaning: "FY27E SBC 포함 오너 순이익($17.94/주): AI $59.6B + 소프트웨어 $22.3B + 비AI $6.7B" },
            { symbol: "$410.40", meaning: "12–18M 기본 목표(FY28E AI +35%, 총매출 $224.9B, 오너 EPS $22.80 × 18.0x)" },
            { symbol: "$397.17", meaning: "확률가중 기대가(25%×$243 + 55%×$410.4 + 20%×$553.5), $316.37 대비 +25.5%" },
          ],
          note: "포트폴리오 역할: AI 3강(NVDA 50% + AVGO 25% + AMD 25%) 중 공수 겸비 25% 핵심 비중, 6팩터 26.4/30.",
        },
        scenarios: {
          caption: "12–18개월 목표가 레인지 (2026-12-09 종가 $316.37 기준 · 전 항목 SBC 포함)",
          cards: [
            {
              tag: "강세 시나리오 Bull (20%)",
              title: "OpenAI 10 GW + Meta 2nm 조기 확대, 오너 EPS $27.00",
              headline: "$553.50 / 주",
              tone: "bull",
              range: { min: 490, max: 575, scaleMax: 600, baseline: 316.37, baselineLabel: "현재가 $316.37", unit: "$" },
              metrics: [
                { label: "FY28E 오너 EPS", value: "$27.00" },
                { label: "목표 SBC 포함 PER", value: "20.5x" },
                { label: "상승 여력", value: "+75.0%" },
              ],
              premise: "커스텀 XPU·Tomahawk 7 수요 폭발 속 연결 GPM 71%+ 방어.",
              verdict: "실적·멀티플 동반 확장으로 $550 상회 및 시총 $2.5T 돌파.",
            },
            {
              tag: "기본 시나리오 Base (55%)",
              title: "FY28E AI +35%(총매출 $224.9B), 오너 EPS $22.80",
              headline: "$410.40 / 주",
              tone: "base",
              range: { min: 365, max: 445, scaleMax: 600, baseline: 316.37, baselineLabel: "현재가 $316.37", unit: "$" },
              metrics: [
                { label: "FY28E Owner / NG EPS", value: "$22.80 / $24.43" },
                { label: "목표 SBC 포함 PER", value: "18.0x" },
                { label: "상승 여력", value: "+29.7%" },
              ],
              premise: "FY27E $125B AI 가이던스 달성 후 FY28E +35% 안정 성장 지속.",
              verdict: "VMware 현금흐름과 ASIC 성장성을 겸비한 견실한 복리 경로.",
            },
            {
              tag: "약세 시나리오 Bear (25%)",
              title: "대형 고객 내재화·이원화 확대 + 원가 압박으로 PER 15.0x 하락",
              headline: "$243.00 / 주",
              tone: "bear",
              range: { min: 215, max: 270, scaleMax: 600, baseline: 316.37, baselineLabel: "현재가 $316.37", unit: "$" },
              metrics: [
                { label: "FY28E 오너 EPS", value: "$16.20" },
                { label: "목표 SBC 포함 PER", value: "15.0x" },
                { label: "하락 리스크", value: "-23.2%" },
              ],
              premise: "구글·메타 물량 분산 심화와 HBM4 원가 상승·클라우드 투자 둔화 중첩.",
              verdict: "VMware OPM 83% 완충 덕에 -23.2% 하락폭은 순수 하드웨어 대비 양호.",
            },
          ],
          gauges: {
            title: "분기 필수 점검 6대 KPI & 킬스위치",
            items: [
              { index: "01", label: "Q1 FY27E $26.0B AI 달성", signal: "$125B 연간 궤적 및 XPU(~75%)·네트워킹(~25%) 동반 성장 검증" },
              { index: "02", label: "GPM 70%+ 방어선", signal: "AI 하드웨어 비중 67%+ 확대에 따른 연결 마진 희석 폭(Q1 가이던스 ~71%) 점검" },
              { index: "03", label: "SBC 및 순주식수 감축", signal: "신규 $20B 자사주 한도로 희석 주식수(+0.68%)의 순감 전환 여부 확인" },
              { index: "04", label: "대형 고객 이원화 경계", signal: "구글 TPU 8t/8i 배분과 OpenAI·Meta 2nm 테이프아웃 일정 추적" },
              { index: "05", label: "VMware VCF OPM 83% 유지", signal: "소프트웨어 현금창출력이 R&D·배당을 지속 지지하는지 점검" },
              { index: "06", label: "AI 리스 신용보증 (~$50B)", signal: "킬스위치: FY27 말 ~$50B 컴퓨팅 리스 보증에서 >$5B 부실·손상 발생 또는 >$100B 초과 시 즉시 비중 축소" },
            ],
          },
        },
      },
    },
  ],
};
