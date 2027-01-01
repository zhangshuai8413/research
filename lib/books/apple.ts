import type { Book } from "../types";

export const appleBook: Book = {
  id: "apple",
  shelf: "company",
  updated: "2026-12-13",
  frame: {
    zh: {
      title: "看懂苹果（NASDAQ: AAPL），先抓这 3 个大白话问题",
      points: [
        "1. 去年业绩大涨，为什么下季毛利率反而掉下去？2026 财年苹果卖出 4,788 亿美元（同比 +15.1%）、净赚 1,322 亿美元（+18.0%），但里面掺了 33 亿美元以上的一次性关税退税；退税没了、加上手机内存涨价，2027 财年 Q1 毛利率指引立刻回落到 45%–46%。",
        "2. 买设备的钱少了，为什么研发费反而暴涨？苹果账面资本开支（建厂买机器）大降 -28.9% 到 90.4 亿美元，看着像极度轻资产；实际上它是把 AI 算力改成向谷歌云和英伟达“租着用”，租金记进了研发费用（暴涨 +32.5% 到 457.7 亿美元），账外还签着 1,170 亿美元的刚性采购欠条。",
        "3. 好公司现在买贵不贵？按现价 $338.65 算，总市值高达 4.94 万亿美元、市盈率 37.7 倍，明显高于我们拆开各业务算出的合理价（$284.5/股）和 12 个月基准目标价（$318/股）。好公司但门票太贵，耐心等回调到 $270–$295 再动手。",
      ],
    },
    en: {
      title: "Read Apple (NASDAQ: AAPL) through three questions",
      points: [
        "FY26 revenue surged +15.1% to $478.8B and net income hit $132.2B (+18.0%), yet why is Q1 FY27 gross margin guided down to 45%–46% as $3.3B+ one-time IEEPA tariff refunds fade?",
        "Reported CapEx dropped -28.9% to $9.04B, so why did R&D jump +32.5% to $45.77B alongside $117.0B in off-balance-sheet purchase obligations?",
        "At $338.65 ($4.94T diluted cap, 37.7x TTM P/E), AAPL trades well above our $284.5 SOTP and $318 Base target—what price restores margin of safety?",
      ],
    },
    ja: {
      title: "アップル（NASDAQ: AAPL）を読む3つの問い",
      points: [
        "FY26売上高は+15.1%の$478.8B・純利益$132.2B（+18.0%）と好調ながら、$3.3B+の一過性IEEPA関税還付剥落とメモリ高騰により、Q1 FY27粗利率予想が45%–46%へ急低下する理由は？",
        "表面CapExが-28.9%の$9.04Bへ減少し軽量に見える一方、R&Dが+32.5%の$45.77Bへ急増し簿外購入義務が$117.0Bに達する背景は何か？",
        "現値$338.65（時価総額$4.94T・PER 37.7x）はSOTP $284.5・基本目標$318を大きく上回る――安全域が回復する押し目ゾーンはどこか？",
      ],
    },
    ko: {
      title: "애플(NASDAQ: AAPL)을 읽는 3가지 핵심 질문",
      points: [
        "FY26 매출 +15.1%($478.8B)·순이익 $132.2B(+18.0%) 호실적에도 $3.3B+ 일회성 IEEPA 관세 환급 소멸과 메모리 가격 상승으로 Q1 FY27 매출총이익률 가이던스가 45%–46%로 낮아지는 이유는?",
        "장부상 CapEx는 -28.9%($9.04B)로 줄어 경자산처럼 보이지만 R&D가 +32.5%($45.77B) 폭증하고 부외 구매 약정이 $117.0B에 달하는 실체는 무엇인가?",
        "현재가 $338.65(희석 시총 $4.94T, TTM PER 37.7x)는 SOTP $284.5 및 기본 목표 $318을 크게 상회한다—안전마진이 회복되는 매수 구간은 어디인가?",
      ],
    },
  },
  zh: {
    title: "苹果（AAPL）：4.94 万亿美元消费帝国，公司极好但门票太贵？",
    stance: "综合评分 79.2/100 的消费科技之王：2026 财年净赚 1,322 亿美元、现金流极稳，但 37.7 倍市盈率已透支复苏，叠加 1,170 亿美元账外采购承诺和 2027 年 1 月谷歌搜索分成反垄断庭审，建议等 $270–$295 再买",
    blurb:
      "基于 2026 年 12 月 11 日收盘价 $338.65 与 2026 财年年报（截至 2026-09-26），用大白话把苹果拆成四笔明账：① 4,788.3 亿美元收入怎么一步步变成 1,321.8 亿美元净利润；② 揭开六大财务暗礁（1,170 亿美元账外采购承诺、把买算力改成租云藏进研发费、33 亿美元以上一次性关税退税、12 月 8 日折叠屏新机 iPhone Duo 砍单与库存暴涨 +154%、无形资产摊销暴增与全球最低税）；③ 对比美股五大科技巨头看它贵在哪；④ 拆业务算出 $284.5 合理价与悲观 $245 / 基准 $318 / 乐观 $410 目标区间。",
  },
  en: {
    title: "Apple (AAPL): $4.94T Ecosystem Fortress, Six Red-Team Traps & $270–$295 Discipline",
    stance: "79.2/100 Gene Score franchise: $132.2B FY26 net income and 93.8% FCF conversion, yet 37.7x P/E prices in perfection ahead of $117B off-BS commitments and Jan 2027 DOJ TAC oral arguments—wait for $270–$295",
    blurb:
      "Anchored to Dec 11's $338.65 close and FY26 Form 10-K (ended Sep 26, 2026): zero-diff $478.83B → $132.18B profit Sankey, red-team audit of $117.0B off-BS obligations, CapEx-to-OpEx AI cloud leasing, $3.3B+ tariff refund illusion, Dec 8 iPhone Duo cut & +154% inventory surge, intangibles amortization cliff, and $284.5 SOTP / $245–$410 scenario ruler.",
  },
  ja: {
    title: "アップル（AAPL）：$4.94Tエコシステム要塞、6大レッドチーム暗礁と$270–$295規律",
    stance: "スコア79.2/100の消費テック王者：FY26純利益$132.2B・FCF転換率93.8%だが、PER 37.7xは$117B簿外義務と2027年1月DOJ TAC口頭弁論を前に割高――$270–$295待ち",
    blurb:
      "2026-12-11終値$338.65・FY26 10-K基準：$478.83B→$132.18Bゼロ差額サンキー図、$117.0B簿外購入義務・AIクラウド賃借によるCapExのOpEx化・$3.3B+関税還付錯覚・12/8 iPhone Duo減産と在庫+154%・無形資産償却の崖を検証し、SOTP $284.5と$245/$318/$410目標レンジを提示。",
  },
  ko: {
    title: "애플(AAPL): $4.94T 생태계 요새, 6대 레드팀 암초와 $270–$295 매복 규율",
    stance: "79.2/100점 소비테크 제왕: FY26 순이익 $132.2B·FCF 전환율 93.8%이나 PER 37.7x는 $117B 부외 약정과 2027년 1월 DOJ TAC 변론을 앞두고 고평가—$270–$295 대기",
    blurb:
      "2026-12-11 종가 $338.65 및 FY26 10-K 기준: $478.83B→$132.18B 제로차이 산키 다이어그램, $117.0B 부외 구매 약정·AI 클라우드 임차(CapEx의 OpEx화)·$3.3B+ 관세 환급 착시·12/8 iPhone Duo 감산 및 재고 +154%·무형자산 상각 절벽 점검과 SOTP $284.5 / $245–$410 시나리오 제시.",
  },
  chapters: [
    {
      id: "verdict",
      released: true,
      layout: "thesis",
      source: "Apple FY26 Form 10-K（截至 2026-09-26）；股价截至 2026-12-11 收盘 ($338.65，52 周 $243.42–$360.83)",
      zh: {
        title: "一页结论：评分 79.2 的消费帝国，公司极好但现在太贵",
        audioScript: [
          "欢迎边听边看这本苹果深度拆解。先给全书定个调：苹果是一家评分将近八十分的顶级消费帝国，基本面非常强，但眼下的股价实在太贵了。",
          "二零二六财年苹果交出了近五年最猛的营收增速，总收入逼近四千八百亿美元，同比增长一成半，每股收益大涨两成，自由现金流超过一千三百六十亿美元，现金转化率高达九成四。",
          "问题出在票价上。三百三十八美元出头的股价，把总市值推到了将近五万亿美元，市盈率高达三十七点七倍，如果扣掉一次性关税退税，实际接近三十八倍半。算下来自由现金流回报率不到三个点，分红加回购总回报率只剩两出头。",
          "面对一家好公司但昂贵票价的标的，最聪明的策略不是追高，也不是做空，而是底仓持有、管住手，耐心等它跌回二百七十到二百九十五美元的击球区再加仓。",
        ],
        stance: "现价 $338.65 对应 37.7 倍市盈率（扣掉退税约 38.5 倍）、自由现金流回报率仅 2.75%——好公司不追高，等 $270–$295 再买",
        summary:
          "2026 财年苹果交出近五年最强营收增速（4,788.34 亿美元，同比 +15.1%），每股收益大涨 +20.4% 到 $8.98，经营赚进现金 1,451.0 亿美元、自由现金流 1,360.6 亿美元（现金流转化率高达 93.8%）。但 4.941 万亿美元总市值（145.91 亿股）叠加 37.7 倍市盈率、分红加回购总回报率只剩 2.07%，几乎没有容错空间。",
        points: [
          {
            judge: "核心判断一：花 37.7 倍市盈率买 4.8% 的预期利润增速，性价比远不如其他科技巨头",
            contrast: {
              left: "$338.65 / 37.7 倍市盈率",
              leftLabel: "12/11 收盘（扣掉退税真实约 38.5 倍）",
              right: "2.75% / 2.07%",
              rightLabel: "自由现金流收益率 / 股东总回报率（分红+回购）",
            },
            anchor:
              "按稀释股本 145.91 亿股算总市值 4.941 万亿美元（基础股本 145.32 亿股 / 4.921 万亿），扣掉账上净现金 +568.2 亿美元（现金及理财 1,369.4 亿 − 负债 801.1 亿）后企业总价值 4.884 万亿美元。市场预期 2027 财年每股收益 $9.41（仅增 +4.8%，对应 36.0 倍市盈率），2028 财年 $10.60（+12.4%，31.9 倍），市现率（市值/自由现金流）高达 36.3 倍。",
            so: "对比微软约 22 倍、Meta 21.2 倍、英伟达 13.8 倍，苹果眼下是“最贵的标价买最慢的增速”，高估值全靠市场当它避险资产撑着。",
          },
          {
            judge: "核心判断二：2026 财年利润带着“一次性退税 + 假轻资产”两层美颜滤镜",
            contrast: {
              left: "33 亿美元+（约 $0.19/股）",
              leftLabel: "2026 财年一次性关税退税额外增厚",
              right: "45%–46%",
              rightLabel: "2027 财年 Q1 毛利率指引（去年全年 48.79%）",
            },
            anchor:
              "Q3（拉高毛利率 2 个百分点，约 22 亿美元）和 Q4（拉高 1 个百分点，约 11 亿美元 / +$0.05 每股收益）的美国关税退税，把苹果真实每股收益从约 $8.79 虚抬到了 $8.98；再加上手机内存芯片涨价（每涨 20% 压低毛利率约 1.1–1.35 个百分点），公司给的 2027 财年 Q1 毛利率指引直接掉到 45%–46%。",
            so: "千万别把去年 48.79% 当成以后每年的常态毛利率，2027 财年上半年要同时面对高基数和零件涨价。",
          },
          {
            judge: "核心判断三：好公司不追高，等回调到 $270–$295 再果断下手",
            contrast: {
              left: "$284.5 / $318",
              leftLabel: "拆业务合理价 / 12 个月基准目标（-6.1%）",
              right: "$270–$295",
              rightLabel: "理想买入区（约 2028 财年盈利的 26–28 倍）",
            },
            anchor:
              "把业务拆开算账：硬件净利 660 亿美元 × 20 倍（1.32 万亿）+ 服务净利 718 亿美元 × 38 倍（2.728 万亿）+ 净现金 570 亿 = 4.105 万亿美元（合 $284.5/股）。12 月 8 日折叠屏新机 iPhone Duo 砍单和 2027 年 1 月谷歌搜索分成反垄断庭审，都可能把股价砸出黄金坑。",
            so: "把它放进自选观察池（和礼来、摩根大通、美光并列），平时拿现金等着，跌进 $270–$295 区间再分批买。",
          },
        ],
        footnotes: [
          { id: "1", text: "市值核对（2026-12-11 收盘 $338.65）：基础股本 145.32 亿股 → 4.921 万亿美元；稀释股本约 145.91 亿股 → 4.941 万亿美元；净现金 +568.2 亿美元；企业总价值 4.884 万亿美元。" },
          { id: "2", text: "股东回报（2026 财年）：现金分红 $1.08/股（股息率 0.32%）+ 回购股票 863.9 亿美元（是 137.9 亿美元员工股权激励的 6.27 倍），分红加回购总回报率 2.07%。" },
        ],
      },
      en: {
        title: "One-Page Verdict: 79.2 Gene Score Icon—Great Company, Expensive Ticket",
        stance: "At $338.65 (37.7x TTM P/E, ~38.5x ex-refund) and 2.75% FCF yield, perfection is priced in—wait for $270–$295",
        summary:
          "Apple posted its strongest top-line growth in five years in FY26 ($478,834M, +15.1% YoY), lifting diluted EPS +20.4% to $8.98 with $136.06B FCF (93.8% conversion). Yet a $4.941T diluted market cap (14.591B shares) at 37.7x P/E and 2.07% total shareholder yield leaves minimal margin of safety.",
        points: [
          {
            judge: "Thesis #1: Paying 37.7x P/E for 4.8% FY27E EPS growth lags mega-cap peers",
            contrast: {
              left: "$338.65 / 37.7x P/E",
              leftLabel: "Dec 11 close (~38.5x ex-tariff refund)",
              right: "2.75% / 2.07%",
              rightLabel: "FCF yield / Total shareholder yield",
            },
            anchor:
              "Diluted cap of $4.941T (basic $4.921T on 14.532B shares) less +$56.82B net cash ($136.94B cash & securities − $80.11B debt) equals $4.884T EV. Street FY27E EPS of $9.41 (+4.8%, 36.0x) and FY28E $10.60 (+12.4%, 31.9x) price AAPL at 36.3x P/FCF.",
            so: "Compared with MSFT (~22x), META (21.2x), and NVDA (13.8x), Apple commands the highest multiple for the slowest near-term growth.",
          },
          {
            judge: "Thesis #2: FY26 margins carry a $3.3B+ one-time tariff refund illusion",
            contrast: {
              left: "$3.3B+ (~$0.19/sh)",
              leftLabel: "One-time IEEPA tariff refund boost",
              right: "45%–46%",
              rightLabel: "Q1 FY27 GM guide (vs. 48.79% FY26)",
            },
            anchor:
              "Q3 (+200bps, ~$2.2B) and Q4 (+100bps, ~$1.1B / +$0.05 EPS) tariff refunds inflated FY26 EPS from ~$8.79 normalized to $8.98. Combined with DRAM/NAND inflation (+20% cuts GM ~110–135bps), Q1 FY27 GM is guided down to 45%–46%.",
            so: "Do not extrapolate FY26's 48.79% gross margin—H1 FY27 faces both refund fade and memory cost pressure.",
          },
          {
            judge: "Thesis #3: Hold dry powder for $270–$295 ambush zone",
            contrast: {
              left: "$284.5 / $318",
              leftLabel: "SOTP anchor / 12M Base target (-6.1%)",
              right: "$270–$295",
              rightLabel: "Target ambush zone (~26–28x FY28E)",
            },
            anchor:
              "SOTP values Hardware ($66.0B×20x = $1,320B) + Services ($71.8B×38x = $2,728B) + Net Cash ($57B) = $4,105B ($284.5/sh). Dec 8 iPhone Duo cuts and Jan 2027 DOJ v. Google TAC oral arguments can create a disciplined entry.",
            so: "Place AAPL on the 4-stock ambush list alongside Lilly, JPMorgan, and Micron—deploy only in the $270–$295 band.",
          },
        ],
        footnotes: [
          { id: "1", text: "Dec 11, 2026 close $338.65: Basic 14.532B shares ($4.921T), Diluted ~14.591B ($4.941T), Net Cash +$56.82B, EV $4.884T." },
          { id: "2", text: "FY26 shareholder return: $1.08 dividend (0.32% yield) + $86.39B buybacks (6.27x SBC of $13.79B) = 2.07% total yield." },
        ],
      },
      ja: {
        title: "1ページ結論：スコア79.2の消費帝国――偉大な企業だがチケットは割高",
        stance: "現値$338.65はPER 37.7x（還付除き約38.5x）・FCF利回り2.75%――高値追いを避け$270–$295を待つ",
        summary:
          "FY26売上高は過去5年で最も強い+15.1%（$478,834M）、希薄化EPSは+20.4%の$8.98、FCFは$136.06B（転換率93.8%）と盤石だった。しかし$4.941Tの時価総額（14.591B株）でPER 37.7x・総還元利回り2.07%は許容誤差ゼロの水準だ。",
        points: [
          {
            judge: "核心判断1：PER 37.7xでFY27E増益+4.8%を買う構図――同業比でリスクリワード劣位",
            contrast: {
              left: "$338.65 / PER 37.7x",
              leftLabel: "12/11終値（還付除き実力約38.5x）",
              right: "2.75% / 2.07%",
              rightLabel: "FCF利回り / 総株主還元利回り",
            },
            anchor:
              "希薄化時価総額$4.941Tから純現金+$56.82Bを控除したEVは$4.884T。コンセンサスFY27E EPS $9.41（+4.8%、36.0x）・FY28E $10.60（+12.4%、31.9x）、P/FCFは36.3x。",
            so: "MSFT（~22x）・META（21.2x）・NVDA（13.8x）比で最高倍率かつ最低成長率。",
          },
          {
            judge: "核心判断2：FY26利益は「$3.3B+一時関税還付」の錯覚を含む",
            contrast: {
              left: "$3.3B+ (約$0.19/株)",
              leftLabel: "FY26一過性IEEPA関税還付の上振れ",
              right: "45%–46%",
              rightLabel: "Q1 FY27粗利率予想（FY26 48.79%比）",
            },
            anchor:
              "Q3（+200bps、約$2.2B）とQ4（+100bps、約$1.1B）の還付が実力EPS約$8.79を$8.98へ押し上げた。DRAM/NAND高騰（+20%で粗利-110〜135bps）と相まってQ1 FY27粗利率予想は45%–46%へ急低下。",
            so: "48.79%を新常態として外挿してはならず、FY27上期は高水準比較と原価圧迫に直面する。",
          },
          {
            judge: "核心判断3：優良企業でも高値追い厳禁――$270–$295の安全域を待つ",
            contrast: {
              left: "$284.5 / $318",
              leftLabel: "SOTP内在価値 / 12M基本目標(-6.1%)",
              right: "$270–$295",
              rightLabel: "規律ある押し目帯（FY28E約26–28x）",
            },
            anchor:
              "SOTPはハード$66.0B×20x＋サービス$71.8B×38x＋純現金$57B＝$4,105B（$284.5/株）。12/8 iPhone Duo減産や2027年1月DOJ v. Google TAC口頭弁論が押し目機会を生み得る。",
            so: "リリー・JPM・マイクロンと並ぶ4銘柄待機リストに収め、$270–$295到達時のみ段階投入。",
          },
        ],
        footnotes: [
          { id: "1", text: "2026-12-11終値$338.65：基本14.532B株（$4.921T）、希薄化約14.591B株（$4.941T）、純現金+$56.82B、EV $4.884T。" },
          { id: "2", text: "FY26株主還元：配当$1.08（利回り0.32%）＋自社株買い$86.39B（SBC $13.79Bの6.27倍）＝総還元利回り2.07%。" },
        ],
      },
      ko: {
        title: "한 페이지 결론: 점수 79.2 소비 제국—위대한 기업이나 비싼 티켓",
        stance: "현재가 $338.65는 TTM PER 37.7x(환급 제외 ~38.5x)·FCF 수익률 2.75%—$270–$295 매복 구간 대기",
        summary:
          "FY26 애플은 5년 내 최고 매출 성장(+15.1%, $478,834M), 희석 EPS +20.4%($8.98), FCF $136.06B(전환율 93.8%)을 달성했다. 그러나 $4.941T 시총(14.591B주)에서 PER 37.7x·총주주환원율 2.07%는 오차 허용 폭이 거의 없다.",
        points: [
          {
            judge: "핵심 판단 1: PER 37.7x로 FY27E +4.8% 성장을 사는 구도—빅테크 대비 손익비 열위",
            contrast: {
              left: "$338.65 / PER 37.7x",
              leftLabel: "12/11 종가 (관세환급 제외 ~38.5x)",
              right: "2.75% / 2.07%",
              rightLabel: "FCF 수익률 / 총주주환원율",
            },
            anchor:
              "희석 시총 $4.941T에서 순현금 +$56.82B를 뺀 EV는 $4.884T다. 컨센서스 FY27E EPS $9.41(+4.8%, 36.0x)·FY28E $10.60(+12.4%, 31.9x), P/FCF는 36.3x에 달한다.",
            so: "MSFT(~22x)·META(21.2x)·NVDA(13.8x) 대비 가장 비싼 배수로 가장 낮은 성장을 거래 중이다.",
          },
          {
            judge: "핵심 판단 2: FY26 마진에는 ‘$3.3B+ 일회성 관세 환급’ 착시가 포함",
            contrast: {
              left: "$3.3B+ (~$0.19/주)",
              leftLabel: "FY26 일회성 IEEPA 관세 환급 효과",
              right: "45%–46%",
              rightLabel: "Q1 FY27 GPM 가이던스 (FY26 48.79% 대비)",
            },
            anchor:
              "Q3(+200bps, ~$2.2B)와 Q4(+100bps, ~$1.1B) 관세 환급이 정상화 EPS ~$8.79를 $8.98로 끌어올렸다. DRAM/NAND 상승(+20% 시 GPM -110~135bps)까지 겹쳐 Q1 FY27 GPM 가이던스가 45%–46%로 급락했다.",
            so: "48.79%를 새 표준으로 외삽해선 안 되며 FY27 상반기 역기저와 원가 압박을 직면한다.",
          },
          {
            judge: "핵심 판단 3: 추격 매수 금지—$270–$295 안전마진 구간까지 대기",
            contrast: {
              left: "$284.5 / $318",
              leftLabel: "SOTP 내재가치 / 12M 기본 목표 (-6.1%)",
              right: "$270–$295",
              rightLabel: "목표 매복 구간 (FY28E 약 26–28x)",
            },
            anchor:
              "SOTP는 하드웨어 $66.0B×20x + 서비스 $71.8B×38x + 순현금 $57B = $4,105B($284.5/주)다. 12/8 iPhone Duo 감산과 2027년 1월 DOJ v. Google TAC 변론이 조정 기회를 줄 수 있다.",
            so: "릴리·JPM·마이크론과 함께 4종목 매복 리스트에 두고 $270–$295 진입 시 분할 매수한다.",
          },
        ],
        footnotes: [
          { id: "1", text: "2026-12-11 종가 $338.65: 기본 14.532B주($4.921T), 희석 ~14.591B주($4.941T), 순현금 +$56.82B, EV $4.884T." },
          { id: "2", text: "FY26 주주환원: 배당 $1.08(0.32%) + 자사주 매입 $86.39B(SBC $13.79B의 6.27배) = 총환원율 2.07%." },
        ],
      },
    },

    {
      id: "pnl-sankey",
      released: true,
      layout: "sankey",
      source: "Apple FY26 Form 10-K 合并利润表（截至 2026-09-26，零差额流向还原）",
      zh: {
        title: "2026 财年钱从哪来、花去哪：4,788 亿美元营收如何变成 1,322 亿净利？",
        audioScript: [
          "看屏幕上的收入与利润流向图，你可以一眼看穿苹果真正的印钞秘密：硬件负责圈人，软件服务负责收租。",
          "二零二六财年苹果卖硬件收进三千五百五十多亿美元，毛利率不到四成；卖软件服务虽然只收进一千两百三十三亿美元，占总收入刚过四分之一，却凭着高达七成六的恐怖毛利率，赚走了全公司四成以上的毛利。",
          "再往下看费用端，藏着一个值得警惕的变化：研发费用单年暴增了三成二，冲到四百五十七亿美元。这说明苹果虽然嘴上说轻资本做端侧人工智能，但租用外部云端算力和追赶大模型，依然在大幅吞噬研发预算。",
          "尽管如此，全公司依然交出了接近一千六百亿美元的营业利润，只是这份利润背后，对服务业务的依赖度已经高到了不容闪失的程度。",
        ],
        stance: "软件服务只占 25.8% 收入（1,233 亿美元），却靠 76.2% 的超高毛利率赚走了全公司 40.2% 的毛利（939 亿美元）",
        summary:
          "2026 财年苹果卖硬件收进 3,555.3 亿美元（+15.8%，毛利率 39.3%）、卖软件服务收进 1,233.0 亿美元（+13.0%，毛利率 76.2%），合计 4,788.3 亿美元；扣掉生产成本 2,452.3 亿美元，剩下毛利 2,336.0 亿美元（毛利率 48.79%）；再扣掉研发费 457.7 亿美元（暴增 +32.5%）和销售管理费 297.7 亿美元（+7.9%），营业利润 1,580.6 亿美元（营业利润率 33.01%）；算上其他净收益 +11.7 亿美元并缴税 270.6 亿美元（实际税率 17.00%）后，最终净赚 1,321.8 亿美元（净利率 27.60%）。",
        sankey: {
          caption: "苹果 2026 财年利润流向全景（单位：亿美元；每格流入完全等于流出）",
          nodes: [
            { id: "products", label: "硬件产品", value: 355.53, display: "$3,555 亿", column: 0, tone: "core", sublabel: "占 74.2% · 毛利率 39.3%" },
            { id: "services", label: "软件服务", value: 123.3, display: "$1,233 亿", column: 0, tone: "profit", sublabel: "占 25.8% · 毛利率 76.2%" },
            { id: "revenue", label: "总营收", value: 478.83, display: "$4,788 亿", column: 1, tone: "core", sublabel: "同比 +15.1%" },
            { id: "cogs", label: "生产与交付成本", value: 245.23, display: "$2,452 亿", column: 2, tone: "cost", sublabel: "占营收 51.2%" },
            { id: "gp", label: "总毛利", value: 233.6, display: "$2,336 亿", column: 2, tone: "profit", sublabel: "毛利率 48.79%" },
            { id: "rd", label: "研发费用", value: 45.77, display: "$458 亿", column: 3, tone: "cost", sublabel: "+32.5% · 占 9.56%" },
            { id: "sga", label: "销售与管理费", value: 29.77, display: "$298 亿", column: 3, tone: "cost", sublabel: "+7.9% · 占 6.22%" },
            { id: "opinc", label: "营业利润", value: 158.06, display: "$1,581 亿", column: 3, tone: "profit", sublabel: "营业利润率 33.01%" },
            { id: "taxnet", label: "净税负 (税 - 其他)", value: 25.89, display: "$259 亿", column: 4, tone: "cost", sublabel: "税 $271 亿 - 他 $12 亿" },
            { id: "ni", label: "最终净利润", value: 132.17, display: "$1,322 亿", column: 4, tone: "profit", sublabel: "净利率 27.60% · 每股 $8.98" },
          ],
          links: [
            { from: "products", to: "revenue", value: 355.53, tone: "core" },
            { from: "services", to: "revenue", value: 123.3, tone: "profit" },
            { from: "revenue", to: "cogs", value: 245.23, tone: "cost" },
            { from: "revenue", to: "gp", value: 233.6, tone: "profit" },
            { from: "gp", to: "rd", value: 45.77, tone: "cost" },
            { from: "gp", to: "sga", value: 29.77, tone: "cost" },
            { from: "gp", to: "opinc", value: 158.06, tone: "profit" },
            { from: "opinc", to: "taxnet", value: 25.89, tone: "cost" },
            { from: "opinc", to: "ni", value: 132.17, tone: "profit" },
          ],
          callout: {
            title: "硬件细分（3,555.3 亿美元）与真金白银现金流核对",
            body: "手机 iPhone 2,541.0 亿美元（+21.2%）+ 电脑 Mac 379.3 亿美元（+12.5%）+ 平板 iPad 279.3 亿美元（-0.3%）+ 手表耳机等穿戴配件 355.8 亿美元（-0.3%）= 3,555.3 亿美元；经营赚进现金 1,451.0 亿美元（+30.2%）− 建厂买设备 90.4 亿美元（-28.9%，仅占营收 1.9%）= 自由现金流 1,360.6 亿美元（转化率 93.8%）。",
            tone: "info",
          },
        },
      },
      en: {
        title: "FY26 P&L Sankey: How $478.8B Revenue Flows to $132.2B Net Income",
        stance: "Services represent just 25.8% of revenue ($123.3B) yet generate 40.2% of total gross profit ($93.9B) at a 76.2% margin",
        summary:
          "FY26 Products ($355.53B, +15.8%, 39.3% GM) and Services ($123.30B, +13.0%, 76.2% GM) total $478.83B. Less $245.23B COGS yields $233.60B gross profit (48.79%); deducting $45.77B R&D (+32.5%) and $29.77B SG&A (+7.9%) leaves $158.06B operating income (33.01%) and $132.18B net income (27.60%) after $27.06B tax (17.00% ETR) and +$1.17B other income.",
        sankey: {
          caption: "Apple FY26 Zero-Diff Income Statement Flow ($B; inflow = outflow at every node)",
          nodes: [
            { id: "products", label: "Products", value: 355.53, display: "$355.5B", column: 0, tone: "core", sublabel: "74.2% · 39.3% GM" },
            { id: "services", label: "Services", value: 123.3, display: "$123.3B", column: 0, tone: "profit", sublabel: "25.8% · 76.2% GM" },
            { id: "revenue", label: "Total Revenue", value: 478.83, display: "$478.8B", column: 1, tone: "core", sublabel: "+15.1% YoY" },
            { id: "cogs", label: "Cost of Sales", value: 245.23, display: "$245.2B", column: 2, tone: "cost", sublabel: "51.2% of Rev" },
            { id: "gp", label: "Gross Profit", value: 233.6, display: "$233.6B", column: 2, tone: "profit", sublabel: "48.79% GM" },
            { id: "rd", label: "R&D Expense", value: 45.77, display: "$45.8B", column: 3, tone: "cost", sublabel: "+32.5% · 9.56%" },
            { id: "sga", label: "SG&A Expense", value: 29.77, display: "$29.8B", column: 3, tone: "cost", sublabel: "+7.9% · 6.22%" },
            { id: "opinc", label: "Operating Income", value: 158.06, display: "$158.1B", column: 3, tone: "profit", sublabel: "33.01% OPM" },
            { id: "taxnet", label: "Net Tax (Tax - Oth)", value: 25.89, display: "$25.9B", column: 4, tone: "cost", sublabel: "$27.1B - $1.2B" },
            { id: "ni", label: "Net Income", value: 132.17, display: "$132.2B", column: 4, tone: "profit", sublabel: "27.60% · $8.98 EPS" },
          ],
          links: [
            { from: "products", to: "revenue", value: 355.53, tone: "core" },
            { from: "services", to: "revenue", value: 123.3, tone: "profit" },
            { from: "revenue", to: "cogs", value: 245.23, tone: "cost" },
            { from: "revenue", to: "gp", value: 233.6, tone: "profit" },
            { from: "gp", to: "rd", value: 45.77, tone: "cost" },
            { from: "gp", to: "sga", value: 29.77, tone: "cost" },
            { from: "gp", to: "opinc", value: 158.06, tone: "profit" },
            { from: "opinc", to: "taxnet", value: 25.89, tone: "cost" },
            { from: "opinc", to: "ni", value: 132.17, tone: "profit" },
          ],
          callout: {
            title: "Product Split ($355.53B) & Cash Flow Tie-Out",
            body: "iPhone $254.10B (+21.2%) + Mac $37.93B (+12.5%) + iPad $27.93B (-0.3%) + Wearables $35.58B (-0.3%) = $355.53B; OCF $145.10B (+30.2%) − CapEx $9.04B (-28.9%, 1.9% rev) = FCF $136.06B (93.8% conversion).",
            tone: "info",
          },
        },
      },
      ja: {
        title: "FY26 P&Lサンキー図：$478.8B売上高から$132.2B純利益への完全フロー",
        stance: "サービスは売上比率25.8%（$123.3B）ながら粗利率76.2%で全社粗利の40.2%（$93.9B）を創出",
        summary:
          "FY26製品売上$355.53B（+15.8%、粗利39.3%）＋サービス$123.30B（+13.0%、粗利76.2%）＝$478.83B。原価$245.23B控除後の粗利$233.60B（48.79%）からR&D $45.77B（+32.5%）と販管費$29.77B（+7.9%）を引き、営業利益$158.06B（33.01%）・純利益$132.18B（27.60%）へ到達。",
        sankey: {
          caption: "アップル FY26 損益計算書ゼロ差額フロー（$B；全ノード流入＝流出）",
          nodes: [
            { id: "products", label: "製品事業 Products", value: 355.53, display: "$355.5B", column: 0, tone: "core", sublabel: "74.2%・粗利39.3%" },
            { id: "services", label: "サービス Services", value: 123.3, display: "$123.3B", column: 0, tone: "profit", sublabel: "25.8%・粗利76.2%" },
            { id: "revenue", label: "売上高 Total Rev", value: 478.83, display: "$478.8B", column: 1, tone: "core", sublabel: "+15.1% YoY" },
            { id: "cogs", label: "売上原価 COGS", value: 245.23, display: "$245.2B", column: 2, tone: "cost", sublabel: "売上比51.2%" },
            { id: "gp", label: "売上総利益 GP", value: 233.6, display: "$233.6B", column: 2, tone: "profit", sublabel: "粗利率48.79%" },
            { id: "rd", label: "研究開発費 R&D", value: 45.77, display: "$45.8B", column: 3, tone: "cost", sublabel: "+32.5%・9.56%" },
            { id: "sga", label: "販管費 SG&A", value: 29.77, display: "$29.8B", column: 3, tone: "cost", sublabel: "+7.9%・6.22%" },
            { id: "opinc", label: "営業利益 OpInc", value: 158.06, display: "$158.1B", column: 3, tone: "profit", sublabel: "OPM 33.01%" },
            { id: "taxnet", label: "純税負担 (税-他)", value: 25.89, display: "$25.9B", column: 4, tone: "cost", sublabel: "税$27.1B-他$1.2B" },
            { id: "ni", label: "純利益 Net Income", value: 132.17, display: "$132.2B", column: 4, tone: "profit", sublabel: "27.60%・EPS $8.98" },
          ],
          links: [
            { from: "products", to: "revenue", value: 355.53, tone: "core" },
            { from: "services", to: "revenue", value: 123.3, tone: "profit" },
            { from: "revenue", to: "cogs", value: 245.23, tone: "cost" },
            { from: "revenue", to: "gp", value: 233.6, tone: "profit" },
            { from: "gp", to: "rd", value: 45.77, tone: "cost" },
            { from: "gp", to: "sga", value: 29.77, tone: "cost" },
            { from: "gp", to: "opinc", value: 158.06, tone: "profit" },
            { from: "opinc", to: "taxnet", value: 25.89, tone: "cost" },
            { from: "opinc", to: "ni", value: 132.17, tone: "profit" },
          ],
          callout: {
            title: "ハード内訳（$355.53B）とキャッシュフロー突合",
            body: "iPhone $254.10B（+21.2%）+ Mac $37.93B（+12.5%）+ iPad $27.93B（-0.3%）+ ウェアラブル$35.58B（-0.3%）＝$355.53B；営業CF $145.10B（+30.2%）− CapEx $9.04B（-28.9%、売上比1.9%）＝FCF $136.06B（転換率93.8%）。",
            tone: "info",
          },
        },
      },
      ko: {
        title: "FY26 손익 산키 다이어그램: $478.8B 매출이 $132.2B 순이익으로 흐르는 구조",
        stance: "서비스는 매출 비중 25.8%($123.3B)로 GPM 76.2%를 기록하며 전사 매출총이익의 40.2%($93.9B) 창출",
        summary:
          "FY26 제품 매출 $355.53B(+15.8%, GPM 39.3%) + 서비스 $123.30B(+13.0%, GPM 76.2%) = $478.83B. 원가 $245.23B 차감 후 총이익 $233.60B(48.79%)에서 R&D $45.77B(+32.5%)·판관비 $29.77B(+7.9%)를 빼면 영업이익 $158.06B(33.01%), 순이익 $132.18B(27.60%)에 도달한다.",
        sankey: {
          caption: "애플 FY26 손익계산서 제로차이 흐름 ($B; 모든 노드 유입 = 유출)",
          nodes: [
            { id: "products", label: "제품 사업 Products", value: 355.53, display: "$355.5B", column: 0, tone: "core", sublabel: "74.2% · GPM 39.3%" },
            { id: "services", label: "서비스 Services", value: 123.3, display: "$123.3B", column: 0, tone: "profit", sublabel: "25.8% · GPM 76.2%" },
            { id: "revenue", label: "총매출 Total Rev", value: 478.83, display: "$478.8B", column: 1, tone: "core", sublabel: "+15.1% YoY" },
            { id: "cogs", label: "매출원가 COGS", value: 245.23, display: "$245.2B", column: 2, tone: "cost", sublabel: "매출의 51.2%" },
            { id: "gp", label: "매출총이익 GP", value: 233.6, display: "$233.6B", column: 2, tone: "profit", sublabel: "GPM 48.79%" },
            { id: "rd", label: "연구개발비 R&D", value: 45.77, display: "$45.8B", column: 3, tone: "cost", sublabel: "+32.5% · 9.56%" },
            { id: "sga", label: "판관비 SG&A", value: 29.77, display: "$29.8B", column: 3, tone: "cost", sublabel: "+7.9% · 6.22%" },
            { id: "opinc", label: "영업이익 OpInc", value: 158.06, display: "$158.1B", column: 3, tone: "profit", sublabel: "OPM 33.01%" },
            { id: "taxnet", label: "순세부담 (세-기타)", value: 25.89, display: "$25.9B", column: 4, tone: "cost", sublabel: "세 $27.1B-기타 $1.2B" },
            { id: "ni", label: "순이익 Net Income", value: 132.17, display: "$132.2B", column: 4, tone: "profit", sublabel: "27.60% · EPS $8.98" },
          ],
          links: [
            { from: "products", to: "revenue", value: 355.53, tone: "core" },
            { from: "services", to: "revenue", value: 123.3, tone: "profit" },
            { from: "revenue", to: "cogs", value: 245.23, tone: "cost" },
            { from: "revenue", to: "gp", value: 233.6, tone: "profit" },
            { from: "gp", to: "rd", value: 45.77, tone: "cost" },
            { from: "gp", to: "sga", value: 29.77, tone: "cost" },
            { from: "gp", to: "opinc", value: 158.06, tone: "profit" },
            { from: "opinc", to: "taxnet", value: 25.89, tone: "cost" },
            { from: "opinc", to: "ni", value: 132.17, tone: "profit" },
          ],
          callout: {
            title: "하드웨어 세부($355.53B) 및 현금흐름 대조",
            body: "iPhone $254.10B(+21.2%) + Mac $37.93B(+12.5%) + iPad $27.93B(-0.3%) + 웨어러블 $35.58B(-0.3%) = $355.53B; OCF $145.10B(+30.2%) − CapEx $9.04B(-28.9%, 매출의 1.9%) = FCF $136.06B(전환율 93.8%).",
            tone: "info",
          },
        },
      },
    },

    {
      id: "red-team-sheet",
      released: true,
      layout: "sheet",
      source: "Apple FY26 10-K 附注（采购义务/无形资产/税率）及美股科技巨头 2026-12-11 收盘横向对标",
      zh: {
        title: "财报排雷与五巨头对比：为什么苹果毛利最低、标价却最贵？",
        audioScript: [
          "这一章我们把苹果放进美股五大科技巨头里同台对比，再翻开年报附注排雷，你会发现一个很扎心的反差：苹果的毛利率在五巨头里垫底，标价却最贵。",
          "苹果合并毛利率不到四成九，远低于微软、英伟达这些软件和芯片巨头，可它的市盈率却高达将近三十八倍。市场愿意给它这么高的溢价，靠的是过去轻资产、零包袱的惯性记忆。",
          "但翻开附注就能看见六颗隐藏暗雷：表外挂着高达一千一百七十亿美元的采购承诺欠条；存储芯片涨价叠加折叠屏减产，已经把下季毛利率指引压低到四成五到四成六；同时无形资产摊销和全球最低税率也在往上爬。",
          "所以千万别再用过去几乎不花钱的旧眼光去追高，这些成本压力会在二零二七财年逐季显现出来。",
        ],
        stance: "苹果毛利率（48.8%）在美股五大科技巨头里垫底，市盈率（37.7 倍）却最高，账外还藏着 1,170 亿美元采购欠条和费用飙升",
        summary:
          "把苹果放在 2026 年 12 月 11 日美股五大科技巨头里同台对比，再翻开年报附注里藏着的六大隐患——就会明白为什么不能再拿“几乎不花钱买设备的轻资产印钞机”老眼光去追高。",
        sheet: {
          caption: "2026-12-11 美股五大科技巨头估值与毛利率对比",
          kpis: [
            { label: "账外采购欠条", value: "$1,170 亿", note: "代工承诺 $897 亿（$827 亿 一年内到期）+ 其他 $273 亿", tone: "bad" },
            { label: "无形资产净值", value: "$202.8 亿", note: "同比 +82.8% · 明年摊销费跳涨 +35% 到 $66.2 亿", tone: "warn" },
            { label: "实际税率爬升", value: "17.00%", note: "全球最低税落地（从 15.61% 升到 17.00%）", tone: "warn" },
            { label: "库存飙升警报", value: "$145.4 亿", note: "同比 +154% · 叠加 12/8 折叠屏新机砍单", tone: "bad" },
          ],
          headers: ["现价 / 总市值", "市盈率倍数", "毛利率", "核心对比结论"],
          rows: [
            {
              label: "苹果 (AAPL)",
              badge: "本文标的",
              tone: "warn",
              cells: [
                { text: "$338.65 / $4.94 万亿", align: "right" },
                { text: "37.7x 过去 / 36.0x 明年", tone: "bad", align: "right" },
                { text: "48.79%", tone: "warn", align: "right" },
                { text: "增速最慢、标价最贵；租云算力费用藏进研发（+32.5%）", align: "left" },
              ],
            },
            {
              label: "微软 (MSFT)",
              cells: [
                { text: "$439.91 / $3.30 万亿", align: "right" },
                { text: "~22.0x", tone: "good", align: "right" },
                { text: "67.66%", tone: "good", align: "right" },
                { text: "企业云与办公软件护城河深，估值比苹果便宜超 40%", align: "left" },
              ],
            },
            {
              label: "谷歌 (GOOGL)",
              cells: [
                { text: "$268.85 / $3.29 万亿", align: "right" },
                { text: "~20–23x 明年", tone: "good", align: "right" },
                { text: "60.86%", tone: "good", align: "right" },
                { text: "自研 AI 芯片 + 租云给苹果 + 每年给苹果交约 $200 亿+ 默认搜索费", align: "left" },
              ],
            },
            {
              label: "脸书母公司 Meta (META)",
              cells: [
                { text: "$688.00 / $1.76 万亿", align: "right" },
                { text: "21.19x", tone: "good", align: "right" },
                { text: "81.03%", tone: "good", align: "right" },
                { text: "五巨头最高毛利率，AI 广告赚钱极猛，估值远低于苹果", align: "left" },
              ],
            },
            {
              label: "英伟达 (NVDA)",
              cells: [
                { text: "$132.82 / $3.21 万亿", align: "right" },
                { text: "13.8x", tone: "good", align: "right" },
                { text: "70%+", tone: "good", align: "right" },
                { text: "AI 算力芯片霸主，市盈率只有苹果的三分之一强", align: "left" },
              ],
            },
          ],
          callout: {
            title: "看穿障眼法：苹果并没有真的“不花钱做 AI”，只是改成了“租着用”",
            body: "2026 年 6 月苹果扩建私有云计算（Private Cloud Compute），改为大规模租用谷歌云和英伟达芯片，把 AI 算力开支从“买机器的资本开支”（下降 -28.9% 到 90.4 亿美元）腾挪进了“日常研发费用”（暴涨 +32.5% 到 457.7 亿美元）；再加上 1,170 亿美元账外采购承诺、无形资产大涨 +82.8% 导致 2027 财年摊销费暴增 +35% 到 66.17 亿美元，以及全球最低税（每多交 1 个百分点税率就少赚约 16.5 亿美元 / 约 $0.11 每股），真实利润质量正在承压。",
            tone: "warn",
          },
        },
        deepDives: [
          {
            tag: "估值反差",
            prompt: "苹果毛利率在五大科技巨头里垫底，为什么估值反而卖得最贵？",
            summary: "核心结论：市场把苹果当成“零 AI 资本开支负担的稳健消费品”给了 37.7 倍市盈率，但拆开财报附注就会发现，它只是把买算力变成了租算力，真实利润质量正在承压。",
            points: [
              {
                label: "横向比价：毛利最低，市盈率却翻倍",
                value: "48.79% 毛利率 · 37.7 倍市盈率",
                text: "微软（67.66% 毛利率、约 22 倍）、谷歌（60.86%、约 20–23 倍）、Meta（81.03%、21.19 倍）和英伟达（70%+、13.8 倍）的赚钱效率都远高于苹果，但苹果的估值却比它们贵出七成到一倍多。",
              },
              {
                label: "算力开支腾挪：买机器变成租云算力",
                value: "资本开支 -28.9% · 研发费 +32.5%",
                text: "苹果 2026 年 6 月扩建私有云计算，改为大规模租用谷歌云和英伟达芯片。结果账面上资本开支降到了 90.4 亿美元，但日常研发费用同比暴涨 32.5% 到 457.7 亿美元，钱一分没少花。",
              },
              {
                label: "附注暗账：表外锁单 + 摊销暴增 + 全球加税",
                value: "1,170 亿美元表外采购义务",
                text: "财报附注里藏着 1,170 亿美元表外采购承诺（其中 897 亿美元是芯片代工锁单）、无形资产大涨 82.8% 带来的 66.17 亿美元摊销费（+35%），以及全球最低税把税率从 15.61% 推向 17%。",
              },
            ],
            more: {
              buttonLabel: "继续深挖：六大附注排雷细目",
              title: "苹果 2026 财年年报附注六大暗账",
              intro: "这六笔账在新闻稿标题里几乎看不到，但会直接决定未来两年苹果的真实盈利弹性：",
              items: [
                { label: "芯片与供应链表外锁单", value: "1,170 亿美元", note: "含芯片代工 897 亿美元（12 个月内到期 827 亿美元）及其他采购 273 亿美元" },
                { label: "AI 算力租用腾挪", value: "研发 457.7 亿美元（+32.5%）", note: "资本开支虽降 28.9% 至 90.4 亿美元，但算力成本以租金形式进入费用端" },
                { label: "无形资产摊销悬崖", value: "2027 财年 66.17 亿美元（+35%）", note: "无形资产激增 82.8% 至 202.8 亿美元，未来每年都要从利润里扣摊销" },
                { label: "库存激增与新品砍单", value: "库存 145.4 亿美元（+154%）", note: "叠加 12 月 8 日折叠屏新机传闻砍单，需警惕年底渠道去库压力" },
                { label: "全球最低税拖累", value: "税率 15.61% → 17.00%", note: "税率每多涨 1 个百分点，苹果每年少赚约 16.5 亿美元（约 $0.11/股）" },
                { label: "现价与同行对比", value: "$338.65（4.94 万亿美元市值）", note: "对应 2027 财年 36.0 倍市盈率，对高毛利增长已无任何容错垫" },
              ],
            },
          },
        ],
      },
      en: {
        title: "Red-Team Audit & Big-5 Peer Comp: Six Hidden Traps Behind the 37.7x Multiple",
        stance: "Apple trades at the highest P/E (37.7x) on the lowest gross margin (48.8%) while carrying $117B off-BS obligations",
        summary:
          "Benchmarking Apple against Mega-Cap peers at Dec 11, 2026 closes—alongside six footnote findings from FY26 Form 10-K—exposes why the 'asset-light compounder' narrative warrants strict price discipline.",
        sheet: {
          caption: "Big-5 US Tech Peer Comparison (Dec 11, 2026 Close)",
          kpis: [
            { label: "Off-BS Obligations", value: "$117.0B", note: "Mfg $89.7B ($82.7B <12M) + Other $27.3B", tone: "bad" },
            { label: "Net Intangibles", value: "$20.28B", note: "+82.8% YoY · FY27 amort +35% to $6.62B", tone: "warn" },
            { label: "Effective Tax Rate", value: "17.00%", note: "OECD Pillar Two creep (15.61% → 17.00%)", tone: "warn" },
            { label: "Inventory Surge", value: "$14.54B", note: "+154% YoY · Dec 8 iPhone Duo cut", tone: "bad" },
          ],
          headers: ["Spot / Cap", "P/E Multiple", "Gross Margin", "Red-Team Takeaway"],
          rows: [
            {
              label: "Apple (AAPL)",
              badge: "Focus",
              tone: "warn",
              cells: [
                { text: "$338.65 / $4.94T", align: "right" },
                { text: "37.7x TTM / 36.0x 27E", tone: "bad", align: "right" },
                { text: "48.79%", tone: "warn", align: "right" },
                { text: "Slowest growth, richest multiple; AI spend shifted from CapEx to R&D (+32.5%)", align: "left" },
              ],
            },
            {
              label: "Microsoft (MSFT)",
              cells: [
                { text: "$439.91 / $3.30T", align: "right" },
                { text: "~22.0x", tone: "good", align: "right" },
                { text: "67.66%", tone: "good", align: "right" },
                { text: "Enterprise cloud/software moat at >40% multiple discount to AAPL", align: "left" },
              ],
            },
            {
              label: "Alphabet (GOOGL)",
              cells: [
                { text: "$268.85 / $3.29T", align: "right" },
                { text: "~20–23x 27E", tone: "good", align: "right" },
                { text: "60.86%", tone: "good", align: "right" },
                { text: "Owns TPUs, leases PCC cloud to Apple, pays ~$20B+ annual Safari TAC", align: "left" },
              ],
            },
            {
              label: "Meta (META)",
              cells: [
                { text: "$688.00 / $1.76T", align: "right" },
                { text: "21.19x", tone: "good", align: "right" },
                { text: "81.03%", tone: "good", align: "right" },
                { text: "Highest gross margin in Big Tech at nearly half Apple's P/E", align: "left" },
              ],
            },
            {
              label: "Nvidia (NVDA)",
              cells: [
                { text: "$132.82 / $3.21T", align: "right" },
                { text: "13.8x", tone: "good", align: "right" },
                { text: "70%+", tone: "good", align: "right" },
                { text: "AI silicon leader priced at barely a third of Apple's multiple", align: "left" },
              ],
            },
          ],
          callout: {
            title: "Red-Team Audit: The CapEx-to-OpEx Alibi & Hidden Headwinds",
            body: "In June 2026 Apple expanded Private Cloud Compute by renting Google Cloud & NVIDIA chips, shifting AI spend from CapEx (-28.9% to $9.04B) into R&D (+32.5% to $45.77B). Pair that with $117.0B off-BS purchase commitments, +82.8% intangibles ($20.28B → $6.617B FY27 amortization, +35%), and OECD Pillar Two tax creep (each +1pt ETR cuts NI ~$1.65B / ~$0.11/sh).",
            tone: "warn",
          },
        },
      },
      ja: {
        title: "レッドチーム監査＆Big-5比較：37.7x倍率の裏に潜む6つの財務暗礁",
        stance: "ビッグテック最低の粗利率（48.8%）で最高PER（37.7x）がつき、$117B簿外義務と償却の崖を内包",
        summary:
          "2026-12-11終値で米ビッグテック5社を横並び比較しFY26 10-K注記の6大発見を突き合わせると、「軽量キャッシュマシン」の旧来ラベルで高値追いできない理由が明確になる。",
        sheet: {
          caption: "2026-12-11 米ビッグテック5社 バリュエーション＆粗利率比較",
          kpis: [
            { label: "簿外購入義務", value: "$117.0B", note: "製造$89.7B ($82.7B <12M) + 他$27.3B", tone: "bad" },
            { label: "無形資産純額", value: "$20.28B", note: "+82.8% YoY・FY27償却+35%の$6.62B", tone: "warn" },
            { label: "実効税率上昇", value: "17.00%", note: "OECD Pillar Two（15.61%→17.00%）", tone: "warn" },
            { label: "在庫急増警報", value: "$14.54B", note: "+154% YoY・12/8 iPhone Duo減産", tone: "bad" },
          ],
          headers: ["株価 / 時価総額", "PER倍率", "粗利率", "レッドチーム比較要点"],
          rows: [
            {
              label: "Apple (AAPL)",
              badge: "本稿対象",
              tone: "warn",
              cells: [
                { text: "$338.65 / $4.94T", align: "right" },
                { text: "37.7x TTM / 36.0x 27E", tone: "bad", align: "right" },
                { text: "48.79%", tone: "warn", align: "right" },
                { text: "最低成長・最高倍率；AI投資をCapExからR&D（+32.5%）へ移転", align: "left" },
              ],
            },
            {
              label: "Microsoft (MSFT)",
              cells: [
                { text: "$439.91 / $3.30T", align: "right" },
                { text: "~22.0x", tone: "good", align: "right" },
                { text: "67.66%", tone: "good", align: "right" },
                { text: "法人クラウド＋ソフト高粗利堀、アップル比40%超割安", align: "left" },
              ],
            },
            {
              label: "Alphabet (GOOGL)",
              cells: [
                { text: "$268.85 / $3.29T", align: "right" },
                { text: "~20–23x 27E", tone: "good", align: "right" },
                { text: "60.86%", tone: "good", align: "right" },
                { text: "自社TPU保有＋アップルへPCC賃貸＋年$20B+のSafari TAC支払", align: "left" },
              ],
            },
            {
              label: "Meta (META)",
              cells: [
                { text: "$688.00 / $1.76T", align: "right" },
                { text: "21.19x", tone: "good", align: "right" },
                { text: "81.03%", tone: "good", align: "right" },
                { text: "5社最高粗利率ながらPERはアップルの約半分", align: "left" },
              ],
            },
            {
              label: "Nvidia (NVDA)",
              cells: [
                { text: "$132.82 / $3.21T", align: "right" },
                { text: "13.8x", tone: "good", align: "right" },
                { text: "70%+", tone: "good", align: "right" },
                { text: "AI計算覇者がアップルの約3分の1強の倍率で取引", align: "left" },
              ],
            },
          ],
          callout: {
            title: "レッドチーム検証：CapExのOpEx化という「軽量アリバイ」",
            body: "2026年6月にPrivate Cloud ComputeでGoogle Cloud/NVIDIA計算資源を大規模賃借したことで、AI支出はCapEx（-28.9%の$9.04B）からR&D（+32.5%の$45.77B）へ移行。$117.0B簿外義務、無形資産+82.8%に伴うFY27 $6.617B償却の崖（+35%）、OECD最低税（+1pt毎に純利益約-$1.65B）が重荷となる。",
            tone: "warn",
          },
        },
      },
      ko: {
        title: "레드팀 감사 & 빅테크 5강 비교: 37.7x 배수 뒤 6대 재무 암초",
        stance: "빅테크 최저 GPM(48.8%)으로 최고 PER(37.7x)을 받으며 $117B 부외 약정과 상각 절벽을 내포",
        summary:
          "2026-12-11 종가 기준 미국 빅테크 5사와 나란히 비교하고 FY26 10-K 주석 6대 레드팀 발견을 대조하면, ‘경자산 현금기계’라는 옛 라벨로 추격 매수할 수 없는 이유가 드러난다.",
        sheet: {
          caption: "2026-12-11 미국 빅테크 5사 밸류에이션 및 GPM 비교",
          kpis: [
            { label: "부외 구매 약정", value: "$117.0B", note: "제조 $89.7B ($82.7B <12M) + 기타 $27.3B", tone: "bad" },
            { label: "무형자산 순액", value: "$20.28B", note: "+82.8% YoY · FY27 상각 +35%($6.62B)", tone: "warn" },
            { label: "실효세율 상승", value: "17.00%", note: "OECD Pillar Two (15.61%→17.00%)", tone: "warn" },
            { label: "재고 급증 경보", value: "$14.54B", note: "+154% YoY · 12/8 iPhone Duo 감산", tone: "bad" },
          ],
          headers: ["현재가 / 시총", "PER 배수", "매출총이익률", "레드팀 비교 핵심"],
          rows: [
            {
              label: "Apple (AAPL)",
              badge: "분석 대상",
              tone: "warn",
              cells: [
                { text: "$338.65 / $4.94T", align: "right" },
                { text: "37.7x TTM / 36.0x 27E", tone: "bad", align: "right" },
                { text: "48.79%", tone: "warn", align: "right" },
                { text: "최저 성장·최고 배수; AI 지출이 CapEx에서 R&D(+32.5%)로 이동", align: "left" },
              ],
            },
            {
              label: "Microsoft (MSFT)",
              cells: [
                { text: "$439.91 / $3.30T", align: "right" },
                { text: "~22.0x", tone: "good", align: "right" },
                { text: "67.66%", tone: "good", align: "right" },
                { text: "기업 클라우드·SW 고마진 해자, 애플 대비 40% 이상 할인", align: "left" },
              ],
            },
            {
              label: "Alphabet (GOOGL)",
              cells: [
                { text: "$268.85 / $3.29T", align: "right" },
                { text: "~20–23x 27E", tone: "good", align: "right" },
                { text: "60.86%", tone: "good", align: "right" },
                { text: "자체 TPU 보유 + 애플 PCC 임대 + 연 ~$20B+ Safari TAC 지급", align: "left" },
              ],
            },
            {
              label: "Meta (META)",
              cells: [
                { text: "$688.00 / $1.76T", align: "right" },
                { text: "21.19x", tone: "good", align: "right" },
                { text: "81.03%", tone: "good", align: "right" },
                { text: "5사 최고 GPM에도 PER은 애플의 절반 수준", align: "left" },
              ],
            },
            {
              label: "Nvidia (NVDA)",
              cells: [
                { text: "$132.82 / $3.21T", align: "right" },
                { text: "13.8x", tone: "good", align: "right" },
                { text: "70%+", tone: "good", align: "right" },
                { text: "AI 연산 패권주가 애플의 3분의 1 남짓한 배수에 거래", align: "left" },
              ],
            },
          ],
          callout: {
            title: "레드팀 진단: CapEx의 OpEx화 ‘경자산 알리바이’",
            body: "2026년 6월 Private Cloud Compute 확장에서 구글 클라우드·엔비디아 칩을 대규모 임차해 AI 지출을 CapEx(-28.9%, $9.04B)에서 R&D(+32.5%, $45.77B)로 옮겼다. $117.0B 부외 약정, 무형자산 +82.8%에 따른 FY27 $6.617B 상각 절벽(+35%), OECD 글로벌 최저한세(+1%p당 순이익 ~-$1.65B)가 중첩된다.",
            tone: "warn",
          },
        },
      },
    },

    {
      id: "ecosystem-diagram",
      released: true,
      layout: "diagram",
      source: "Apple FY26 Form 10-K 分部架构、供应链地理转移及 DOJ v. Google 庭审公开卷宗",
      zh: {
        title: "生态护城河与供应链结构：25 亿台设备怎么养出高毛利收费站？",
        audioScript: [
          "屏幕上这张生态护城河结构图，画出了苹果最值钱的围墙花园：全球超过二十五亿台活跃设备，构成了粘性最强的消费生态。",
          "苹果的商业闭环非常优雅：先靠高频换机的手机、手表和耳机把用户锁在系统里，再靠应用商店、云存储和搜索分成这些高毛利服务源源不断收过路费。",
          "但今天这套闭环罕见地暴露在两大外部风险下。第一是算力短板，它一边要向谷歌云和英伟达租算力补课；第二是更致命的监管悬顶——二零二七年一月美国司法部针对谷歌默认搜索分成的反垄断上诉庭审即将落地。",
          "谷歌每年付给苹果超过两百亿美元的默认搜索过路费，几乎是纯利润。一旦这笔钱被司法裁决砍掉哪怕一半，苹果服务业务的高估值信仰就会瞬间动摇。",
        ],
        stance: "全球超 25 亿台活跃苹果设备仍是粘性最强的“围墙花园”，但利润命门系于谷歌每年 200 多亿美元的搜索过路费和供应链成本",
        summary:
          "苹果的赚钱结构很直白：“先卖高频换机的硬件把人留住 + 再靠 76.2% 毛利率的软件服务收过路费”。但现在它一边要向谷歌云和英伟达租 AI 算力，一边要在 2027 年 1 月面对美国司法部针对谷歌默认搜索分成（TAC）的反垄断上诉庭审，生态闭环罕见地暴露在外部风险里。",
        diagram: {
          mode: "architecture",
          caption: "苹果 2026 财年三层生意结构与外部依赖全景",
          groups: [
            {
              title: "一、硬件设备入口（$3,555 亿 / 毛利率 39.3%）",
              subtitle: "庞大的用户底盘与换机引擎",
              tone: "core",
              nodes: [
                { title: "iPhone 核心手机", badge: "同比 +21.2%", metric: "$2,541 亿", note: "占总营收 53.1%，但 12/8 折叠屏新机 iPhone Duo 砍单提示新品良率（约 60%）和需求分化。" },
                { title: "Mac / iPad / 穿戴配件", badge: "全家桶协同", metric: "$1,014.3 亿", note: "电脑 Mac $379.3 亿（+12.5%）领跑；平板 iPad $279.3 亿（-0.3%）与手表耳机 $355.8 亿（-0.3%）持平。" },
              ],
            },
            {
              title: "二、高毛利软件收费站（$1,233 亿 / 毛利率 76.2%）",
              subtitle: "贡献全公司 40.2% 的毛利",
              tone: "growth",
              nodes: [
                { title: "应用商店 / 云盘 / 会员订阅", badge: "稳健复利", metric: "$939.4 亿 毛利", note: "用户换机成本极高、续费极稳，拆业务估值给到 38 倍净利润（2.728 万亿美元）。" },
                { title: "谷歌默认搜索过路费 (TAC)", badge: "反垄断焦点", metric: "约 $200 亿–$240 亿/年", note: "几乎零成本的纯利润，占全公司税前利润 12.5%–15%；2027 年 1 月面临美国司法部上诉庭审。" },
              ],
            },
            {
              title: "三、账外产能承诺与租用 AI 算力",
              subtitle: "藏在账外的重资产与租金",
              tone: "risk",
              nodes: [
                { title: "账外制造采购承诺", badge: "刚性欠条", metric: "$1,170 亿", note: "代工采购承诺 $897 亿（其中 $827 亿 在 12 个月内到期）+ 其他承诺 $273 亿（$248.4 亿 超 1 年）。" },
                { title: "苹果私有云租用算力", badge: "算力租金", metric: "研发费 $457.7 亿", note: "租用谷歌云和英伟达芯片跑苹果 AI，虽让买机器开支变小，却把研发费用推高了 +32.5%。" },
              ],
            },
          ],
          relations: [
            { from: "iPhone 核心手机", to: "应用商店 / 云盘 / 会员订阅", label: "海量手机用户持续贡献 76.2% 高毛利服务", tone: "good" },
            { from: "谷歌默认搜索过路费 (TAC)", to: "苹果私有云租用算力", label: "谷歌既是苹果最大金主，也是苹果的 AI 云房东", tone: "warn" },
            { from: "账外制造采购承诺", to: "iPhone 核心手机", label: "内存涨价 + 145.4 亿美元高库存挤压毛利", tone: "warn" },
          ],
        },
      },
      en: {
        title: "Ecosystem Moat & Supply Architecture: Hardware Funnel Feeding the Services Tollbooth",
        stance: "An unmatched installed base anchors 76.2% Services margins, yet Google TAC and off-BS supply risks loom",
        summary:
          "Apple's business model pairs high-retention hardware ($355.5B) with a 76.2%-margin Services tollbooth ($123.3B)—but external AI cloud leasing and Jan 2027 DOJ TAC oral arguments introduce unusual external dependencies.",
        diagram: {
          mode: "architecture",
          caption: "Apple FY26 Three-Layer Ecosystem & Off-BS / Cloud Dependency Architecture",
          groups: [
            {
              title: "1. Hardware Funnel ($355.5B / 39.3% GM)",
              subtitle: "Installed-base & upgrade engine",
              tone: "core",
              nodes: [
                { title: "iPhone Flagship", badge: "+21.2% YoY", metric: "$254.10B", note: "53.1% of revenue; Dec 8 iPhone Duo cuts flag early ~60% yield & demand fade." },
                { title: "Mac / iPad / Wearables", badge: "Attach Layer", metric: "$101.43B", note: "Mac $37.93B (+12.5%); iPad $27.93B (-0.3%) & Wearables $35.58B (-0.3%)." },
              ],
            },
            {
              title: "2. Services Tollbooth ($123.3B / 76.2% GM)",
              subtitle: "40.2% of total gross profit",
              tone: "growth",
              nodes: [
                { title: "App Store / iCloud / Subs", badge: "Compounder", metric: "$93.94B GP", note: "Recurring lock-in supports 38x Services net-income multiple ($2,728B SOTP)." },
                { title: "Google Safari TAC", badge: "Legal Risk", metric: "~$20B–$24B/yr", note: "Near-100% margin (~12.5%–15% of pre-tax profit); faces Jan 2027 DOJ oral argument." },
              ],
            },
            {
              title: "3. Off-BS Supply & AI Cloud Base",
              subtitle: "Hidden capital intensity",
              tone: "risk",
              nodes: [
                { title: "Purchase Obligations", badge: "Off-BS", metric: "$117.0B", note: "$89.7B manufacturing ($82.7B <12M) + $27.3B other ($24.84B >1 yr)." },
                { title: "PCC Cloud Leasing", badge: "OpEx Shift", metric: "R&D $45.77B", note: "Renting Google Cloud & NVIDIA silicon kept CapEx down (-28.9%) while R&D jumped +32.5%." },
              ],
            },
          ],
          relations: [
            { from: "iPhone Flagship", to: "App Store / iCloud / Subs", label: "Installed base feeds 76.2% GM services", tone: "good" },
            { from: "Google Safari TAC", to: "PCC Cloud Leasing", label: "Dual link: top profit contributor & AI cloud landlord", tone: "warn" },
            { from: "Purchase Obligations", to: "iPhone Flagship", label: "Memory inflation + $14.54B inventory press GM", tone: "warn" },
          ],
        },
      },
      ja: {
        title: "エコシステム堀＆サプライチェーン構造：端末基盤が支える高粗利サービス徴収所",
        stance: "圧倒的な稼働端末基盤がサービス粗利76.2%を固定するが、Google TACと簿外供給リスクが急所",
        summary:
          "アップルの本質は「高リピート端末入口（$355.5B）＋粗利76.2%サービス徴収所（$123.3B）」だが、外部AIクラウド賃借と2027年1月DOJ TAC口頭弁論により外部依存が表面化している。",
        diagram: {
          mode: "architecture",
          caption: "アップル FY26 3層エコシステム＆簿外・クラウド依存アーキテクチャ",
          groups: [
            {
              title: "1. ハード端末入口 ($355.5B / 粗利39.3%)",
              subtitle: "稼働基盤＆買替サイクルエンジン",
              tone: "core",
              nodes: [
                { title: "iPhone主力フラッグシップ", badge: "+21.2% YoY", metric: "$254.10B", note: "売上の53.1%；12/8 iPhone Duo減産は初期歩留まり（~60%）と需要鈍化を示唆。" },
                { title: "Mac / iPad / ウェアラブル", badge: "エコシステム連携", metric: "$101.43B", note: "Mac $37.93B（+12.5%）牽引；iPad $27.93B（-0.3%）とウェアラブル$35.58B（-0.3%）は横ばい。" },
              ],
            },
            {
              title: "2. 高粗利サービス徴収所 ($123.3B / 粗利76.2%)",
              subtitle: "全社粗利の40.2%を創出",
              tone: "growth",
              nodes: [
                { title: "App Store / iCloud / サブスク", badge: "複利基盤", metric: "粗利 $93.94B", note: "高継続率とロックインが評価プレミアムを支え、SOTPで38x（$2,728B）付与。" },
                { title: "Google Safari TAC配分", badge: "規制リスク", metric: "年~$20B–$24B", note: "ほぼ100%利益（税前利益の12.5%–15%）；2027年1月DOJ控訴審口頭弁論に直面。" },
              ],
            },
            {
              title: "3. 簿外供給＆AIクラウド基盤",
              subtitle: "潜在的資本集約度と原価波及",
              tone: "risk",
              nodes: [
                { title: "簿外製造購入義務", badge: "簿外債務性", metric: "$117.0B", note: "製造$89.7B（$82.7Bが12カ月以内）＋その他$27.3B（$24.84Bが1年超）。" },
                { title: "PCCクラウド賃借", badge: "OpEx化", metric: "R&D $45.77B", note: "Google Cloud・NVIDIA計算資源の賃借でCapEx（-28.9%）を抑えつつR&Dが+32.5%急増。" },
              ],
            },
          ],
          relations: [
            { from: "iPhone主力フラッグシップ", to: "App Store / iCloud / サブスク", label: "端末基盤が粗利76.2%サービスへ送客", tone: "good" },
            { from: "Google Safari TAC配分", to: "PCCクラウド賃借", label: "最大収益源かつAIクラウド大家の二重関係", tone: "warn" },
            { from: "簿外製造購入義務", to: "iPhone主力フラッグシップ", label: "メモリ高騰＋在庫$14.54Bが粗利圧迫", tone: "warn" },
          ],
        },
      },
      ko: {
        title: "생태계 해자 & 공급망 구조: 하드웨어 설치 기반이 서비스 통행료를 고정",
        stance: "압도적 설치 기반이 76.2% 서비스 마진을 방어하나 구글 TAC와 부외 공급 리스크가 급소",
        summary:
          "애플의 본질은 ‘고충성 하드웨어 입구($355.5B) + 76.2% 마진 서비스 통행료($123.3B)’이나, 외부 AI 클라우드 임차와 2027년 1월 DOJ TAC 변론이 이례적 외부 의존성을 노출시켰다.",
        diagram: {
          mode: "architecture",
          caption: "애플 FY26 3계층 생태계 및 부외·클라우드 의존 아키텍처",
          groups: [
            {
              title: "1. 하드웨어 입구 ($355.5B / GPM 39.3%)",
              subtitle: "설치 기반 및 교체 주기 엔진",
              tone: "core",
              nodes: [
                { title: "iPhone 핵심 플래그십", badge: "+21.2% YoY", metric: "$254.10B", note: "매출의 53.1%; 12/8 iPhone Duo 감산은 초기 수율(~60%)과 수요 둔화 시사." },
                { title: "Mac / iPad / 웨어러블", badge: "생태계 시너지", metric: "$101.43B", note: "Mac $37.93B(+12.5%) 선도; iPad $27.93B(-0.3%)·웨어러블 $35.58B(-0.3%) 보합." },
              ],
            },
            {
              title: "2. 고마진 서비스 통행료 ($123.3B / GPM 76.2%)",
              subtitle: "전사 매출총이익의 40.2% 기여",
              tone: "growth",
              nodes: [
                { title: "App Store / iCloud / 구독", badge: "복리 기반", metric: "GPM $93.94B", note: "높은 유지율과 록인으로 SOTP 38x($2,728B) 멀티플 지지." },
                { title: "Google Safari TAC 배분", badge: "규제 초점", metric: "연 ~$20B–$24B", note: "사실상 100% 이익(세전이익의 12.5%–15%); 2027년 1월 DOJ 항소심 구두변론 직면." },
              ],
            },
            {
              title: "3. 부외 공급 및 AI 클라우드 기반",
              subtitle: "숨겨진 자본집약도와 원가 전이",
              tone: "risk",
              nodes: [
                { title: "부외 제조 구매 약정", badge: "부외 약정", metric: "$117.0B", note: "제조 $89.7B($82.7B 12개월 이내) + 기타 $27.3B($24.84B 1년 초과)." },
                { title: "PCC 클라우드 임차", badge: "OpEx 전환", metric: "R&D $45.77B", note: "구글 클라우드·엔비디아 칩 임차로 CapEx(-28.9%)는 줄었으나 R&D +32.5% 급증." },
              ],
            },
          ],
          relations: [
            { from: "iPhone 핵심 플래그십", to: "App Store / iCloud / 구독", label: "설치 기반이 76.2% 고마진 서비스로 유입", tone: "good" },
            { from: "Google Safari TAC 배분", to: "PCC 클라우드 임차", label: "최대 현금젖소이자 AI 클라우드 임대인", tone: "warn" },
            { from: "부외 제조 구매 약정", to: "iPhone 핵심 플래그십", label: "메모리 상승 + 재고 $14.54B 마진 압박", tone: "warn" },
          ],
        },
      },
    },

    {
      id: "capital-risks",
      released: true,
      layout: "flow",
      source: "Apple FY26 10-K、SEC Form 4 内部人交易、2026-09-01 CEO 交接公告及 2026-12-08 供应链报道",
      zh: {
        title: "回购变慢与四大逆风：股价太贵、新品砍单、摊销加税与换帅",
        audioScript: [
          "这一章要讲一个很多老股东都没意识到的数学真相：股价涨太贵，正在反过来拖慢苹果最强的每股盈利发动机。",
          "过去十年苹果股价便宜，每年靠大额回购就能稳稳把总股本缩掉三个多百分点，这是每股收益复利的重要推手。但现在市值飙到近五万亿美元，二零二六财年同样砸了八百六十四亿美元真金白银回购，却只能把总股数缩减一点六个百分点，缩股效率直接腰斩。",
          "屋漏偏逢连夜雨，除了回购效能衰减，苹果当下还同时迎面撞上四股逆风：新任首席执行官刚接班、内部高管清一色只卖不买、新品减产叠加上游内存涨价，以及一月的反垄断庭审。",
          "这四股逆风不会把苹果打垮，但足以把短期上涨空间死死压住，让追高资金非常难受。",
        ],
        stance: "股价太贵正在拖慢苹果最强的每股盈利发动机——每年砸 864 亿美元回购股票，如今只能把总股数缩减 -1.6%，比 2021 财年的 -3.2% 直接腰斩",
        summary:
          "过去十年苹果股价便宜，每年靠大额回购就能稳稳把总股本缩掉 3% 以上；但现在市值涨到 4.94 万亿美元，同样花 863.9 亿美元回购，能买回注销的股票少了一半。再加上新任 CEO 刚接班、高管只卖不买、以及 2027 年 1 月反垄断庭审，四股逆风压住了短期上涨空间。",
        flow: {
          caption: "苹果 2027 财年四大逆风与连锁影响",
          kickers: ["眼前卡点", "怎么传导", "对利润与股价的影响"],
          stages: [
            {
              title: "回购效果腰斩：股价涨到 37.7 倍后，花同样的钱买不回几股了",
              badge: "回购效率下降",
              tone: "mid",
              bottleneck: "2026 财年苹果仍花了 863.9 亿美元回购股票（是 137.9 亿美元员工股权激励的 6.27 倍），但股价太高导致每一美元能注销的股数大减。",
              catalyst: "全年净股本缩减率从 2021 财年的 -3.2% 腰斩到 2026 财年的 -1.6%，加上 0.32% 股息率，股东拿到手的总回报率只剩 2.07%。",
              result: "每股收益没法再靠回购轻松跑赢净利润 3–4 个百分点，高估值的安全垫变薄。",
              metric: "全年回购 $863.9 亿 · 净缩股 -1.6%（2021 财年为 -3.2%）· 总回报率 2.07%。",
            },
            {
              title: "12 月 8 日折叠屏新机砍单 + 145.4 亿美元库存暴增",
              badge: "硬件基本面警报",
              tone: "warn",
              bottleneck: "10 月 23 日刚开卖的折叠屏/双屏新机 iPhone Duo，不到两个月就传出砍单，初期良品率仅约 60%，高价需求也走弱。",
              catalyst: "期末库存同比暴增 +154% 到 145.4 亿美元，同时手机内存芯片涨价 +20% 吃掉约 1.1–1.35 个百分点毛利率。",
              result: "叠加 33 亿美元以上关税退税不再重来，2027 财年 Q1 毛利率指引下调到 45%–46%。",
              metric: "库存 $145.4 亿（同比 +154%）· 2027 财年 Q1 毛利率指引 45%–46%。",
            },
            {
              title: "无形资产摊销暴增 + 全球最低税落地",
              badge: "利润表慢刀子",
              tone: "warn",
              bottleneck: "并购和专利授权把账上无形资产推高 +82.8% 到 202.8 亿美元，同时经合组织（OECD）全球最低税正式生效。",
              catalyst: "每年要扣的无形资产摊销费从 37 亿 → 49 亿跳涨到 2027 财年的 66.17 亿美元（+35%）；实际税率也从 15.61% 升到 17.00%。",
              result: "税率每再涨 1 个百分点就会直接少赚约 16.5 亿美元（约 $0.11/股），持续压低长期净利率上限。",
              metric: "2027 财年摊销 $66.17 亿（+35%）· 实际税率 17.00%（每多 1% 少赚 $16.5 亿）。",
            },
            {
              title: "库克交班 + 高管零买入 + 2027 年 1 月反垄断庭审",
              badge: "治理与监管大考",
              tone: "long",
              bottleneck: "2026 年 9 月 1 日硬件主管 John Ternus 接任 CEO、库克转任执行董事长；巴菲特持股不动（2.279 亿股，占 1.57%），但过去一年公司高管买入 $0、卖出 $2.828 亿（其中 $1.573 亿是计划外主动减持）。",
              catalyst: "2027 年 1 月美国司法部诉谷歌案将就浏览器默认搜索分成（TAC）举行上诉辩论，直指苹果每年约 200–240 亿美元的纯利分成。",
              result: "一旦法院限制或叫停这笔过路费，苹果税前利润可能受冲击 12.5%–15%，这很可能是把股价砸进买入区的最大契机。",
              metric: "高管 $0 买 / $2.83 亿 卖 · 谷歌分成占税前利润 12.5%–15%。",
            },
          ],
        },
        deepDives: [
          {
            tag: "四大逆风",
            prompt: "苹果每年砸 864 亿美元回购股票，为什么护盘效果反而变弱了？",
            summary: "核心结论：股价太贵让回购缩股效率直接腰斩，与此同时硬件毛利承压、高管换帅和谷歌分成反垄断案四大逆风正在同期扎堆。",
            points: [
              {
                label: "回购变慢：市值翻倍把缩股率直接砍半",
                value: "缩股率从 -3.2% 降至 -1.6%",
                text: "2026 财年苹果掏出 863.9 亿美元回购（相当于员工股票奖金 137.9 亿美元的 6.27 倍），但在 4.94 万亿美元高市值下，总股东回报率（回购加分红）只剩 2.07%，推高每股收益的马力只有五年前的一半。",
              },
              {
                label: "成本与退税夹击：毛利率指引回落",
                value: "下季毛利率指引 45%–46%",
                text: "内存芯片涨价 20% 会直接吃掉 1.1 到 1.35 个百分点毛利，加上去年 33 亿美元以上的一次性关税退税不再重演、折叠屏早期良率仅约 60%，短期毛利率难逃回踩。",
              },
              {
                label: "交班与谷歌案：2027 年 1 月迎来关键庭审",
                value: "200–240 亿美元纯利分成悬而未决",
                text: "硬件老将 John Ternus 已接棒 CEO，高管过去一年零买入、净卖出 2.828 亿美元；而 2027 年 1 月谷歌反垄断案将辩论默认搜索分成，这笔钱占苹果税前利润的 12.5%–15%。",
              },
            ],
            more: {
              buttonLabel: "继续深挖：四大逆风量化账本",
              title: "未来 12 个月拖累苹果盈利的四股逆风",
              intro: "每一项单独看都伤不到苹果的根基，但叠加在 37.7 倍高估值上，很容易触发估值回调：",
              items: [
                { label: "回购效率腰斩", value: "2.07% 总股东回报率", note: "863.9 亿美元回购 + 0.32% 分红，远低于 4% 以上美债无风险利率" },
                { label: "摊销费三年连跳", value: "37 亿 → 49 亿 → 66.17 亿美元", note: "2025 至 2027 财年逐年抬升，持续吞噬营业利润" },
                { label: "高管与大股东动向", value: "高管 0 买 / 2.828 亿美元卖", note: "其中 1.573 亿美元为计划外主动减持；巴菲特持股稳在 2.279 亿股（1.57%）" },
                { label: "谷歌搜索分成风险", value: "每年 200–240 亿美元", note: "几乎零成本的纯利收入，一旦法院叫停或改签，税前利润将受 12.5%–15% 冲击" },
              ],
            },
          },
        ],
      },
      en: {
        title: "Capital Allocation Drag & Four Headwinds: Halved Shrinkage, Duo Cuts & DOJ Risk",
        stance: "Rich valuation is blunting Apple's EPS engine—$86.4B in buybacks now shrinks share count by only -1.6% vs. -3.2% in FY21",
        summary:
          "At a $4.94T market cap, buyback yield has halved just as operational and legal headwinds stack up: Dec 8 iPhone Duo cuts, +154% inventory, an intangibles amortization cliff, CEO transition, and Jan 2027 DOJ TAC oral arguments.",
        flow: {
          caption: "Four Core FY27 Headwinds & Causal Transmission",
          kickers: ["Friction", "Mechanism", "Valuation Impact"],
          stages: [
            {
              title: "Buyback Yield Halving at 37.7x Valuation",
              badge: "Capital Drag",
              tone: "mid",
              bottleneck: "FY26 buybacks hit $86.39B (6.27x SBC of $13.79B), yet high share prices buy far fewer shares per dollar.",
              catalyst: "Net share reduction halved from -3.2% in FY21 to -1.6% in FY26; paired with a 0.32% dividend, total shareholder yield is just 2.07%.",
              result: "Financial engineering can no longer add 3–4 pts of effortless EPS tailwind.",
              metric: "$86.39B buybacks · -1.6% net share reduction · 2.07% total yield.",
            },
            {
              title: "Dec 8 iPhone Duo Cut & +154% Inventory Surge",
              badge: "Hardware Warning",
              tone: "warn",
              bottleneck: "Production on the Oct 23-launched iPhone Duo was cut within two months amid ~60% early yield and demand fade.",
              catalyst: "Inventory jumped +154% to $14.54B while +20% DRAM/NAND inflation trims ~110–135bps from gross margin.",
              result: "As $3.3B+ IEEPA tariff refunds roll off, Q1 FY27 GM guidance drops to 45%–46%.",
              metric: "$14.54B inventory (+154% YoY) · 45%–46% Q1 FY27 GM guide.",
            },
            {
              title: "Intangibles Amortization Cliff & OECD Pillar Two",
              badge: "Silent Margin Drag",
              tone: "warn",
              bottleneck: "Net intangibles surged +82.8% ($11.09B → $20.28B) as OECD global minimum taxes take effect.",
              catalyst: "Amortization climbs from $3.7B → $4.9B → $6.617B in FY27 (+35%); ETR rose from 15.61% to 17.00%.",
              result: "Every additional +1pt ETR removes ~$1.65B net income (~$0.11/sh), capping margin upside.",
              metric: "$6.617B FY27 amort (+35%) · 17.00% ETR (-$1.65B per +1pt).",
            },
            {
              title: "CEO Transition, Zero Insider Buys & Jan 2027 DOJ TAC",
              badge: "Governance & Legal",
              tone: "long",
              bottleneck: "John Ternus took over as CEO on Sep 1, 2026 (Tim Cook Exec Chair); Berkshire holds steady at 227.9M shares (1.57%), while insiders logged $0 buys vs. $282.8M sells ($157.3M non-10b5-1).",
              catalyst: "Jan 2027 DOJ v. Google oral argument puts ~$20B–$24B in near-100%-margin Safari TAC revenue under legal scrutiny.",
              result: "Any adverse remedy threatens 12.5%–15% of pre-tax profit—the likeliest catalyst to pull AAPL into our buy zone.",
              metric: "$0 insider buys / $282.8M sells · TAC = 12.5%–15% pre-tax profit.",
            },
          ],
        },
      },
      ja: {
        title: "資本配分の減速と4大逆風：株数削減半減・新機種減産・CEO交代検証",
        stance: "高バリュエーションが最強のEPSエンジンを鈍化――年$86.4Bの自社株買いでも純株数削減は-1.6%（FY21の-3.2%から半減）",
        summary:
          "$4.94Tの高時価総額で自社株買い効率が半減した一方、12/8 iPhone Duo減産、在庫+154%、無形資産償却の崖、CEO交代、2027年1月DOJ口頭弁論が同時に重なる。",
        flow: {
          caption: "アップル FY27の4大逆風と業績・評価への波及経路",
          kickers: ["現状ボトルネック", "波及メカニズム", "財務・評価インパクト"],
          stages: [
            {
              title: "自社株買い効率の半減（PER 37.7xの反作用）",
              badge: "資本効率低下",
              tone: "mid",
              bottleneck: "FY26自社株買いは$86.39B（SBC $13.79Bの6.27倍）と巨額だが、高株価により1ドル当たり消却株数が激減。",
              catalyst: "純株数削減率はFY21の-3.2%からFY26は-1.6%へ半減。配当0.32%を合わせた総還元利回りは2.07%に低下。",
              result: "金融工学でEPS成長を+3〜4pt押し上げる追い風が剥落し、バリュエーションの許容誤差が縮小。",
              metric: "FY26自社株買い$86.39B・純株数-1.6%・総還元利回り2.07%。",
            },
            {
              title: "12/8 iPhone Duo減産＋在庫$14.54B急増",
              badge: "ハード警戒",
              tone: "warn",
              bottleneck: "10/23発売のiPhone Duoが2カ月足らずで減産報道。初期歩留まり約60%と高価格帯需要の失速が重なる。",
              catalyst: "期末在庫は+154%の$14.54Bへ急増し、DRAM/NAND +20%高騰が粗利率を約110–135bps圧迫。",
              result: "$3.3B+ IEEPA関税還付剥落と相まって、Q1 FY27粗利率予想は45%–46%へ急落。",
              metric: "在庫$14.54B（+154% YoY）・Q1 FY27粗利率予想45%–46%。",
            },
            {
              title: "無形資産償却の崖＋OECDグローバル最低税",
              badge: "静かな利益圧迫",
              tone: "warn",
              bottleneck: "無形資産純額が+82.8%（$11.09B→$20.28B）へ急増し、OECD Pillar Two最低税も本格適用。",
              catalyst: "年間償却費は$3.7B→$4.9BからFY27は$6.617B（+35%）へ急増；実効税率も15.61%→17.00%へ上昇。",
              result: "税率+1pt毎に純利益約-$1.65B（約-$0.11/株）が恒常的に削られ、純利益率の上限を抑制。",
              metric: "FY27償却$6.617B（+35%）・ETR 17.00%（+1pt毎に-$1.65B）。",
            },
            {
              title: "CEO交代・インサイダー買いゼロ・2027年1月DOJ TAC弁論",
              badge: "ガバナンス＆規制",
              tone: "long",
              bottleneck: "2026年9月1日にJohn Ternus CEO就任（Tim Cook執行会長）。バークシャーは227.9M株（1.57%）据え置きだが、直近1年のインサイダー売買は買い$0対売り$282.8M（非10b5-1任意売却$157.3M含む）。",
              catalyst: "2027年1月のDOJ v. Google控訴審口頭弁論が年約$20B–$24BのSafari検索配分（TAC）を直撃。",
              result: "不利な是正命令が出れば税前利益の12.5%–15%が影響し、押し目ゾーンへの最大トリガーになり得る。",
              metric: "インサイダー買い$0 / 売り$282.8M・TACは税前利益の12.5%–15%。",
            },
          ],
        },
      },
      ko: {
        title: "자본배분 둔화와 4대 역풍: 소각률 반토막·Duo 감산·DOJ 변론",
        stance: "고밸류에이션이 애플 최강 EPS 엔진을 둔화—연 $86.4B 자사주 매입에도 순주식수 감축률은 -1.6%(FY21 -3.2% 대비 반토막)",
        summary:
          "$4.94T 시총에서 자사주 소각 효율이 반토막 난 가운데 12/8 iPhone Duo 감산, 재고 +154%, 무형자산 상각 절벽, CEO 교체, 2027년 1월 DOJ TAC 변론이 겹쳤다.",
        flow: {
          caption: "애플 FY27 4대 핵심 역풍과 인과 전이",
          kickers: ["현황 병목", "전이 메커니즘", "재무·밸류에이션 영향"],
          stages: [
            {
              title: "PER 37.7x 고평가에 따른 자사주 소각 효율 반감",
              badge: "자본배분 둔화",
              tone: "mid",
              bottleneck: "FY26 자사주 매입은 $86.39B(SBC $13.79B의 6.27배)로 막대하나 높은 주가로 달러당 소각 주식수가 급감.",
              catalyst: "연간 순주식수 감축률이 FY21 -3.2%에서 FY26 -1.6%로 반감; 배당 0.32% 포함 총환원율은 2.07%에 불과.",
              result: "금융공학으로 EPS 성장률을 +3~4%p 끌어올리던 순풍이 약화되며 밸류에이션 오차 허용 폭 축소.",
              metric: "FY26 자사주 매입 $86.39B · 순감축 -1.6% · 총환원율 2.07%.",
            },
            {
              title: "12/8 iPhone Duo 감산 + $14.54B 재고 급증",
              badge: "하드웨어 경고",
              tone: "warn",
              bottleneck: "10/23 출시된 iPhone Duo가 두 달 만에 감산 보도; 초기 수율 ~60% 및 고가 수요 둔화 중첩.",
              catalyst: "기말 재고가 +154%($14.54B) 급증했고 DRAM/NAND +20% 상승이 GPM을 ~110–135bps 잠식.",
              result: "$3.3B+ IEEPA 관세 환급 소멸과 맞물려 Q1 FY27 GPM 가이던스가 45%–46%로 하향.",
              metric: "재고 $14.54B(+154% YoY) · Q1 FY27 GPM 가이던스 45%–46%.",
            },
            {
              title: "무형자산 상각 절벽 + OECD 글로벌 최저한세",
              badge: "손익 잠식 요인",
              tone: "warn",
              bottleneck: "무형자산 순액이 +82.8%($11.09B→$20.28B) 급증하고 OECD Pillar Two가 본격 시행.",
              catalyst: "연간 상각비가 $3.7B→$4.9B에서 FY27 $6.617B(+35%)로 급등; 실효세율도 15.61%→17.00% 상승.",
              result: "세율 +1%p 추가 상승마다 순이익 ~$1.65B(~$0.11/주) 감소로 장기 순이익률 상단 제한.",
              metric: "FY27 상각 $6.617B(+35%) · ETR 17.00%(+1%p당 -$1.65B).",
            },
            {
              title: "CEO 교체·내부자 매수 전무·2027년 1월 DOJ TAC 변론",
              badge: "지배구조·규제",
              tone: "long",
              bottleneck: "2026년 9월 1일 존 터너스 CEO 취임(팀 쿡 이사회 의장); 버크셔는 227.9M주(1.57%) 유지, 최근 1년 내부자 매수 $0 대 매도 $282.8M(비10b5-1 임의매도 $157.3M 포함).",
              catalyst: "2027년 1월 DOJ v. Google 항소심 구두변론이 연 ~$20B–$24B Safari 기본 검색 배분(TAC)을 정조준.",
              result: "불리한 시정명령 시 세전이익의 12.5%–15% 타격으로 매복 구간 조정의 최대 촉매가 될 수 있음.",
              metric: "내부자 매수 $0 / 매도 $282.8M · TAC = 세전이익 12.5%–15%.",
            },
          ],
        },
      },
    },

    {
      id: "valuation",
      released: true,
      layout: "scenarios",
      source: "Apple SOTP 拆解（$284.5/股）与 12M FY28E 三情景标尺（Bear $245 / Base $318 / Bull $410，锚定 2026-12-11 收盘 $338.65）",
      zh: {
        title: "合理估值 $284.5、三档目标价与 $270–$295 买入纪律",
        audioScript: [
          "最后一章我们把苹果按硬件和服务拆开算一笔明白账，定出清晰的买入纪律。",
          "分部加总下来：硬件主业给二十倍市盈率，服务业务给三十八倍高溢价，再加上账上五百七十亿美元净现金，合理总价值大约四点一万亿美元，折合每股二百八十四点五美元。",
          "放进三情景标尺里看，基准目标价三百一十八美元，比现价还低六个多百分点；悲观情景更是看到二百四十五美元，意味着现价的盈亏比非常不划算。",
          "最稳妥的操作就是留好现金，等二零二七年第一季度财报或者反垄断庭审的利空，把股价砸进二百七十到二百九十五美元的黄金击球区再分批出手。以上就是这本苹果深度拆解的全部口播导读。",
        ],
        stance: "基准目标 $318（比现价低 6.1%）和悲观目标 $245（低 27.7%）说明现价 $338.65 盈亏比不划算——耐心等 $270–$295 再买",
        summary:
          "按业务拆开算账：硬件净利 660 亿美元 × 20 倍（1.32 万亿）+ 服务净利 718 亿美元 × 38 倍（2.728 万亿）+ 账上净现金 570 亿 = 4.105 万亿美元（合 $284.5/股）。结合未来 12 个月悲观/基准/乐观三档推演，现价 $338.65 已经提前透支了乐观预期，最稳妥的做法是留好现金，等 2027 年 Q1 财报或反垄断庭审把股价砸进 $270–$295 再出手。",
        scenarios: {
          caption: "苹果 12 个月三档目标价标尺（锚定 2026-12-11 收盘 $338.65，拆业务合理价 $284.5）",
          cards: [
            {
              tag: "乐观情景",
              title: "AI 手机换机潮超预期 + 反垄断庭审平安落地 + 服务稳增 15%",
              headline: "$410.00 / 股",
              tone: "bull",
              range: { min: 385, max: 430, scaleMax: 460, baseline: 338.65, baselineLabel: "现价 $338.65", unit: "$" },
              metrics: [
                { label: "目标价 / 空间", value: "$410 (+21.1%)" },
                { label: "对应市盈率", value: "约 36–38 倍 (2028财年)" },
                { label: "核心催化剂", value: "AI 换机大周期" },
              ],
              premise: "苹果 AI 带动连续多年换机潮，内存涨价回落，且谷歌默认搜索分成协议每年照常续签不受冲击。",
              verdict: "继续享受避险高估值，市值冲向 6 万亿美元，但前提是几乎不能出任何岔子。",
            },
            {
              tag: "基准情景",
              title: "2027 财年盈利增速降到 +5% + 退税消退 + 市盈率回落到 30 倍",
              headline: "$318.00 / 股",
              tone: "base",
              range: { min: 295, max: 335, scaleMax: 460, baseline: 338.65, baselineLabel: "现价 $338.65", unit: "$" },
              metrics: [
                { label: "目标价 / 空间", value: "$318 (-6.1%)" },
                { label: "拆业务合理价", value: "$284.5 (-16.0%)" },
                { label: "估值算式", value: "30倍 × 2028财年 $10.45 + 净现金" },
              ],
              premise: "2027 财年每股收益 $9.41（+4.8%）、2028 财年基准 $10.45（市场一致预期 $10.60），随着高基数、加税和摊销增加，市盈率回归 30 倍。",
              verdict: "现价已经透支未来一年涨幅，不追高，严守 $270–$295 买入区。",
            },
            {
              tag: "悲观情景",
              title: "法院狠砍谷歌搜索分成 + 内存涨价与手机需求走弱",
              headline: "$245.00 / 股",
              tone: "bear",
              range: { min: 225, max: 265, scaleMax: 460, baseline: 338.65, baselineLabel: "现价 $338.65", unit: "$" },
              metrics: [
                { label: "目标价 / 空间", value: "$245 (-27.7%)" },
                { label: "核心冲击", value: "搜索分成受损 + 26 倍市盈率" },
                { label: "利润风险", value: "税前利润 -12.5%~15%" },
              ],
              premise: "法院禁止谷歌花钱买 Safari 默认搜索位（每股收益少 $1.10 降到 $9.40），加上折叠屏砍单蔓延和全球最低税，市盈率回落到 26 倍。",
              verdict: "真跌到 $245–$270 时，好公司的安全边际反而彻底打开，变成绝佳捡便宜机会。",
            },
          ],
          gauges: {
            title: "未来 4 个季度最该盯紧的 5 个信号",
            items: [
              { index: "01", label: "2027 年 1 月谷歌搜索分成反垄断庭审", signal: "紧盯法官口风，看每年约 200–240 亿美元的纯利分成会不会被一刀切" },
              { index: "02", label: "2027 财年 Q1 毛利率能不能守住 45%–46%", signal: "检验内存涨价、退税消失后，苹果的真实毛利率底线在哪" },
              { index: "03", label: "高库存消化与折叠屏新机良率", signal: "跟踪 145.4 亿美元高库存（+154%）能不能在年底旺季顺利卖完，防渠道积压" },
              { index: "04", label: "研发费占比与外部云租金", signal: "看研发费用（+32.5%）占营收比例会不会冲破 10%，防租云算力失控" },
              { index: "05", label: "理想买入价触发线（$270–$295）", signal: "贴近拆业务合理价 $284.5（约 26–28 倍 2028 财年盈利），跌到这再动用现金分批买" },
            ],
          },
        },
        deepDives: [
          {
            tag: "拆账估值",
            prompt: "拆开业务算，苹果的合理价 $284.5 是怎么一步步加出来的？",
            summary: "核心结论：把硬件、高毛利服务和净现金分开估值，苹果家底值 4.105 万亿美元（合每股 $284.5）；现价 $338.65 已经透支了近两年的涨幅，耐心等 $270–$295 才划算。",
            points: [
              {
                label: "硬件业务：稳健现金牛，给 20 倍市盈率",
                value: "660 亿美元净利 × 20 倍 = 1.32 万亿美元",
                text: "iPhone、Mac 和穿戴设备换机周期成熟，盈利稳但增速个位数，按优质消费硬件龙头给 20 倍市盈率最公允。",
              },
              {
                label: "服务业务：高毛利印钞机，给 38 倍市盈率",
                value: "718 亿美元净利 × 38 倍 = 2.728 万亿美元",
                text: "应用商店、云存储和搜索分成毛利率超七成，贡献了苹果三分之二的合理市值——但也最怕谷歌分成案出意外。",
              },
              {
                label: "三档赔率：现价往上空间小、往下坑深",
                value: "悲观 $245（-27.7%）· 中性 $318（-6.1%）",
                text: "即便按乐观情景看 $410（+21.1%），当前风险回报也不对称；等反垄断或宏观波动把股价砸到 $270–$295 区间再分批接货，安全垫最厚。",
              },
            ],
            more: {
              buttonLabel: "继续深挖：分部加总与三情景明细",
              title: "苹果合理价 $284.5 与未来 12 个月三情景标尺",
              intro: "所有估值均锚定 2026 年 12 月 11 日收盘价 $338.65：",
              items: [
                { label: "硬件业务估值", value: "1.32 万亿美元", note: "预计净利润 660 亿美元 × 20 倍市盈率" },
                { label: "服务业务估值", value: "2.728 万亿美元", note: "预计净利润 718 亿美元 × 38 倍市盈率" },
                { label: "账上净现金", value: "570 亿美元", note: "现金及等价物扣除有息负债后直接加回总市值" },
                { label: "分部加总合理价", value: "$284.5 / 股（4.105 万亿美元）", note: "比现价 $338.65 低约 16%，是理想的价值锚" },
                { label: "12 个月三情景目标", value: "悲观 $245 / 中性 $318 / 乐观 $410", note: "中性按 2028 财年每股收益 $10.45 × 30 倍加净现金估算" },
              ],
            },
          },
        ],
      },
      en: {
        title: "SOTP $284.5, Three-Scenario Ruler & $270–$295 Ambush Discipline",
        stance: "Base $318 (-6.1%) and Bear $245 (-27.7%) leave asymmetric downside at $338.65—stay patient for $270–$295",
        summary:
          "SOTP totals $4,105B ($284.5/sh): Hardware $66.0B×20x ($1,320B) + Services $71.8B×38x ($2,728B) + Net Cash $57B. Against Dec 11's $338.65 close, the risk-reward skews negative until macro or DOJ volatility brings AAPL into $270–$295.",
        scenarios: {
          caption: "12M Apple Target Price Ruler (vs. Dec 11, 2026 close $338.65; SOTP $284.5)",
          cards: [
            {
              tag: "Bull Case",
              title: "AI supercycle extends + benign DOJ ruling + 15% Services growth",
              headline: "$410.00 / sh",
              tone: "bull",
              range: { min: 385, max: 430, scaleMax: 460, baseline: 338.65, baselineLabel: "Spot $338.65", unit: "$" },
              metrics: [
                { label: "Target / Upside", value: "$410 (+21.1%)" },
                { label: "Implied Multiple", value: "~36–38x FY28E" },
                { label: "Key Catalyst", value: "AI upgrade supercycle" },
              ],
              premise: "On-device AI drives multi-year iPhone upgrades, memory inflation cools, and annual Safari TAC renewals stay intact.",
              verdict: "Defends a $6.0T safe-haven multiple, but requires near-flawless execution.",
            },
            {
              tag: "Base Case",
              title: "FY27 growth cools to +4.8% + refund fade trims GM + multiple resets to 30x",
              headline: "$318.00 / sh",
              tone: "base",
              range: { min: 295, max: 335, scaleMax: 460, baseline: 338.65, baselineLabel: "Spot $338.65", unit: "$" },
              metrics: [
                { label: "Target / Downside", value: "$318 (-6.1%)" },
                { label: "SOTP Anchor", value: "$284.5 (-16.0%)" },
                { label: "Valuation Basis", value: "30x FY28E $10.45 + net cash" },
              ],
              premise: "EPS lands near $9.41 FY27E (+4.8%) and $10.45 FY28E Base (vs. $10.60 Street) as tax and amortization creep normalize P/E to 30x.",
              verdict: "Spot already pulls forward a year of gains—keep powder dry for $270–$295.",
            },
            {
              tag: "Bear Case",
              title: "Adverse DOJ TAC remedy + memory squeeze + softer iPhone demand",
              headline: "$245.00 / sh",
              tone: "bear",
              range: { min: 225, max: 265, scaleMax: 460, baseline: 338.65, baselineLabel: "Spot $338.65", unit: "$" },
              metrics: [
                { label: "Target / Downside", value: "$245 (-27.7%)" },
                { label: "Core Shock", value: "TAC hit + 26x P/E" },
                { label: "Profit at Risk", value: "12.5%–15% pre-tax" },
              ],
              premise: "Courts curtail paid Safari default revenue (-$1.10 EPS to $9.40) while iPhone Duo weakness and Pillar Two taxes compress multiples to 26x.",
              verdict: "A pullback toward $245–$270 flips AAPL from expensive ticket to compelling entry.",
            },
          ],
          gauges: {
            title: "5 Mandatory Quarterly Watch Gauges",
            items: [
              { index: "01", label: "Jan 2027 DOJ v. Google TAC Oral Argument", signal: "Monitor appellate posture on ~$20B–$24B high-margin Safari revenue share" },
              { index: "02", label: "Q1 FY27 Gross Margin (45%–46% Guide)", signal: "Verify true margin floor after DRAM/NAND inflation and tariff refund fade" },
              { index: "03", label: "Inventory Digestion & iPhone Duo Yield", signal: "Track whether $14.54B inventory (+154%) clears cleanly post-holiday" },
              { index: "04", label: "R&D Intensity vs. PCC Cloud Leases", signal: "Watch if R&D (+32.5%) breaches 10% of revenue as external AI cloud rent scales" },
              { index: "05", label: "Ambush Trigger ($270–$295)", signal: "Deploy cash reserve around SOTP $284.5 (~26–28x FY28E)" },
            ],
          },
        },
      },
      ja: {
        title: "SOTP $284.5・3シナリオ目標株価 & $270–$295押し目待機規律",
        stance: "基本$318（-6.1%）・弱気$245（-27.7%）と現値$338.65は下値偏重――$270–$295まで忍耐強く待機",
        summary:
          "SOTPはハード$66.0B×20x（$1,320B）＋サービス$71.8B×38x（$2,728B）＋純現金$57B＝$4,105B（$284.5/株）。12カ月FY28E 3シナリオに照らすと現値は楽観を織り込み過ぎており、2027 Q1決算やDOJ弁論の調整で$270–$295へ押す好機を待つのが最善策。",
        scenarios: {
          caption: "アップル 12カ月目標株価レンジ（2026-12-11終値$338.65基準・SOTP $284.5）",
          cards: [
            {
              tag: "強気シナリオ Bull",
              title: "AI端末買替スーパーサイクル＋DOJ温和決着＋サービス15%成長",
              headline: "$410.00 / 株",
              tone: "bull",
              range: { min: 385, max: 430, scaleMax: 460, baseline: 338.65, baselineLabel: "現値 $338.65", unit: "$" },
              metrics: [
                { label: "目標株価 / 余地", value: "$410 (+21.1%)" },
                { label: "示唆倍率", value: "~36–38x FY28E" },
                { label: "主要カタリスト", value: "AI買替スーパーサイクル" },
              ],
              premise: "オンデバイスAI買替がFY28まで続き、メモリ価格沈静化とSafari TAC年次更新が無傷通過。",
              verdict: "避難先プレミアムを維持し時価総額$6.0Tへ接近するが、完璧な実行が条件。",
            },
            {
              tag: "基本シナリオ Base",
              title: "FY27増益+4.8%減速＋還付剥落＋倍率30xへの正常化",
              headline: "$318.00 / 株",
              tone: "base",
              range: { min: 295, max: 335, scaleMax: 460, baseline: 338.65, baselineLabel: "現値 $338.65", unit: "$" },
              metrics: [
                { label: "目標株価 / 余地", value: "$318 (-6.1%)" },
                { label: "SOTP内在軸", value: "$284.5 (-16.0%)" },
                { label: "評価根拠", value: "30x FY28E $10.45 + 純現金" },
              ],
              premise: "FY27E EPS $9.41（+4.8%）・FY28E基本$10.45（市場予想$10.60）のもと、税率・償却増でPERが30xへ回帰。",
              verdict: "現値は1年先の上昇を先取り済み。高値追いを避け$270–$295を厳守。",
            },
            {
              tag: "弱気シナリオ Bear",
              title: "DOJによるTAC制限＋メモリ高騰・iPhone需要減速",
              headline: "$245.00 / 株",
              tone: "bear",
              range: { min: 225, max: 265, scaleMax: 460, baseline: 338.65, baselineLabel: "現値 $338.65", unit: "$" },
              metrics: [
                { label: "目標株価 / 余地", value: "$245 (-27.7%)" },
                { label: "主要ショック", value: "TAC毀損 + PER 26x" },
                { label: "利益感応度", value: "税前利益 -12.5%〜15%" },
              ],
              premise: "排他的デフォルト検索配分の制限（-$1.10 EPS→$9.40）とiPhone Duo減産・増税が重なりPER 26xへ低下。",
              verdict: "$245–$270へ下落すれば逆に安全域が大きく開き、絶好の逆張り好機となる。",
            },
          ],
          gauges: {
            title: "今後4四半期必読の5大監視指標",
            items: [
              { index: "01", label: "2027年1月 DOJ v. Google TAC弁論", signal: "年約$20B–$24BのSafari検索配分に対する司法判断の方向性を注視" },
              { index: "02", label: "Q1 FY27粗利率（45%–46%予想）", signal: "メモリ高騰とIEEPA関税還付剥落後の実質粗利下限を検証" },
              { index: "03", label: "在庫消化＆iPhone Duo歩留まり", signal: "$14.54B在庫（+154%）が年末商戦で円滑に消化されるか監視" },
              { index: "04", label: "R&D比率 vs. PCCクラウド賃借", signal: "R&D（+32.5%）の売上比率が10%を超えAI賃借コストが膨張しないか確認" },
              { index: "05", label: "押し目トリガー（$270–$295）", signal: "SOTP $284.5近傍（FY28E約26–28x）到達時に待機資金を段階投入" },
            ],
          },
        },
      },
      ko: {
        title: "SOTP $284.5·3시나리오 목표가 & $270–$295 매복 규율",
        stance: "기본 $318(-6.1%)·약세 $245(-27.7%)로 현재가 $338.65는 하방 우위—$270–$295까지 인내심 대기",
        summary:
          "SOTP는 하드웨어 $66.0B×20x($1,320B) + 서비스 $71.8B×38x($2,728B) + 순현금 $57B = $4,105B($284.5/주)다. 12개월 FY28E 시나리오상 현재가는 낙관을 선반영했으므로 2027 Q1 실적이나 DOJ 변론 변동성으로 $270–$295 진입 시 대응한다.",
        scenarios: {
          caption: "애플 12개월 목표가 레인지 (2026-12-11 종가 $338.65 기준 · SOTP $284.5)",
          cards: [
            {
              tag: "강세 시나리오 Bull",
              title: "AI 교체 슈퍼사이클 + DOJ 온건 결론 + 서비스 15% 성장",
              headline: "$410.00 / 주",
              tone: "bull",
              range: { min: 385, max: 430, scaleMax: 460, baseline: 338.65, baselineLabel: "현재가 $338.65", unit: "$" },
              metrics: [
                { label: "목표가 / 여력", value: "$410 (+21.1%)" },
                { label: "적용 배수", value: "~36–38x FY28E" },
                { label: "핵심 촉매", value: "AI 교체 슈퍼사이클" },
              ],
              premise: "온디바이스 AI 교체 주기가 FY28까지 연장되고 메모리 안정화·Safari TAC 연차 갱신이 무사 통과.",
              verdict: "안전자산 프리미엄을 지키며 시총 $6.0T 접근, 단 무결점 실행이 전제.",
            },
            {
              tag: "기본 시나리오 Base",
              title: "FY27 성장 +4.8% 둔화 + 환급 소멸 + PER 30x 정상화",
              headline: "$318.00 / 주",
              tone: "base",
              range: { min: 295, max: 335, scaleMax: 460, baseline: 338.65, baselineLabel: "현재가 $338.65", unit: "$" },
              metrics: [
                { label: "목표가 / 여력", value: "$318 (-6.1%)" },
                { label: "SOTP 내재 기준", value: "$284.5 (-16.0%)" },
                { label: "평가 근거", value: "30x FY28E $10.45 + 순현금" },
              ],
              premise: "FY27E EPS $9.41(+4.8%)·FY28E 기본 $10.45(컨센서스 $10.60) 속 세율·상각 상승으로 PER 30x 회귀.",
              verdict: "현 주가는 향후 1년 상승분을 선반영; 추격 금지 및 $270–$295 대기.",
            },
            {
              tag: "약세 시나리오 Bear",
              title: "DOJ TAC 제한 + 메모리 압박 + iPhone 수요 둔화",
              headline: "$245.00 / 주",
              tone: "bear",
              range: { min: 225, max: 265, scaleMax: 460, baseline: 338.65, baselineLabel: "현재가 $338.65", unit: "$" },
              metrics: [
                { label: "목표가 / 여력", value: "$245 (-27.7%)" },
                { label: "핵심 충격", value: "TAC 타격 + PER 26x" },
                { label: "이익 민감도", value: "세전이익 -12.5%~15%" },
              ],
              premise: "독점 기본 검색 배분 제한(-$1.10 EPS→$9.40)과 iPhone Duo 부진·증세 중첩으로 PER 26x 하락.",
              verdict: "$245–$270 구간 진입 시 오히려 안전마진이 열리며 역발상 매수 기회 제공.",
            },
          ],
          gauges: {
            title: "향후 4분기 필수 점검 5대 지표",
            items: [
              { index: "01", label: "2027년 1월 DOJ v. Google TAC 변론", signal: "연 ~$20B–$24B 무원가 Safari 검색 배분에 대한 항소심 기류 점검" },
              { index: "02", label: "Q1 FY27 GPM (45%–46% 가이던스)", signal: "메모리 상승 및 IEEPA 관세 환급 소멸 후 실질 마진 바닥 확인" },
              { index: "03", label: "재고 소진 & iPhone Duo 수율", signal: "$14.54B 재고(+154%)의 연말 성수기 정상 소진 여부 추적" },
              { index: "04", label: "R&D 비중 vs PCC 클라우드 임차", signal: "R&D(+32.5%) 매출 비중 10% 돌파 및 AI 임차비 통제 여부 확인" },
              { index: "05", label: "매복 가격 트리거 ($270–$295)", signal: "SOTP $284.5 근방(FY28E 약 26–28x) 도달 시 대기 현금 풀 투입" },
            ],
          },
        },
      },
    },
  ],
};
