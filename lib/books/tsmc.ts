import type { Book } from "../types";

export const tsmcBook: Book = {
  id: "tsmc",
  shelf: "company",
  updated: "2026-12-13",
  frame: {
    zh: {
      title: "看懂台积电（美股 TSM / 台股 2330.TW），先抓这 3 个大白话问题",
      points: [
        "1. 赚得像印钞机，为什么市盈率只有 14 倍多？2026 年 Q3 台积电单季营收冲到 1.49 万亿台币（467.2 亿美元）、毛利率 66.4%、净利润暴涨 +68.7%，10–11 月合计卖出 1.15 万亿台币（11 月单月 +63.5%）已提前锁死 Q4 超预期。坐拥 41% 净资产收益率的“AI 算力总厂”，美股却只卖 14.6 倍明年市盈率（台股仅 14.0 倍），核心原因就是市场提前扣掉了台海地缘折价。",
        "2. 海外建厂那么贵、台湾又涨电价，高毛利率守得住吗？美国亚利桑那、日本熊本、德国德累斯顿三座海外厂对全公司毛利率的拖累，将从 2–3 个百分点扩到 3–4 个百分点，加上台湾电价翻倍（拖累 ≥1 个百分点）和明年 800 亿美元建厂开支——靠 2 纳米顶级芯片（3 万美元/片）和 AI 先进封装（CoWoS-L）持续提价，能不能把常态毛利率死守在 62%–65%？",
        "3. 美股和台股买哪个更划算？外资持股降到约 68%（21 年新低），把美股存托凭证（ADR）相对台股的溢价从去年 25%+ 挤干到了如今的 +4.43%（美股 $335.10 vs 台股 NT$2,120）。就算永久扣掉 25%–30% 台海折价，美股和台股到底值多少钱、该买哪一边？",
      ],
    },
    en: {
      title: "Read TSMC (NYSE: TSM / TWSE: 2330.TW) through three questions",
      points: [
        "Q3 2026 revenue surged to NT$1,494.24B ($46.72B) at 66.4% gross margin and +68.7% net profit, while Oct+Nov sales hit NT$1,148.80B (Nov NT$561.91B, +63.5% YoY), locking in a Q4 beat—why does a 41%-ROE 'Central Bank of Compute' trade at just 14.6x FY27E P/E (14.0x in Taipei)?",
        "With Arizona, Kumamoto, and Dresden fab dilution widening from 2–3pct to 3–4pct, Taiwan power costs doubling (≥1pct drag), and FY27E CapEx nearing $80B—can N2 ($30k/wafer) and CoWoS-L pricing defend a 62%–65% structural gross margin?",
        "Foreign ownership hit a 21-year low (~68%), crushing the ADR premium from 25%+ down to +4.43% (TSM $335.10 vs. 2330.TW NT$2,120): after a permanent 25%–30% Taiwan Strait discount, how should investors value and pick between TSM and 2330.TW?",
      ],
    },
    ja: {
      title: "TSMC（NYSE: TSM / TWSE: 2330.TW）を読み解く3つの核心論点",
      points: [
        "1. 2026年Q3の売上高はNT$1,494.24B（$46.72B）、売上総利益率66.4%、純利益+68.7%へ急伸し、10〜11月累計売上高もNT$1,148.80B（11月単月NT$561.91B、前年比+63.5%）とQ4上振れを確定——ROE 41%を誇る「AI計算力の中央銀行」が、なぜ2027年予想PER 14.6倍（台湾株14.0倍）で放置されているのか？",
        "2. 米国アリゾナ・日本熊本・独ドレスデンの海外3拠点による粗利率希薄化が2〜3ptから3〜4ptへ拡大し、台湾の電力料金倍増（1pt以上の逆風）と2027年設備投資$80Bが迫るなか——N2（ウェハ単価$30k）とCoWoS-Lの継続値上げで、定常粗利率62%〜65%を守り抜けるか？",
        "3. 外国人持ち株比率が21年ぶり低水準（約68%）まで低下し、ADRプレミアムは昨年の25%超から+4.43%（TSM $335.10 vs 2330.TW NT$2,120）へ縮小——25%〜30%の台湾海峡ディスカウントを恒久的に織り込んだ上で、TSMと2330.TWの適正価値と選択基準をどう定めるか？",
      ],
    },
    ko: {
      title: "TSMC(NYSE: TSM / TWSE: 2330.TW)를 읽는 3가지 핵심 질문",
      points: [
        "1. 2026년 3분기 매출은 NT$1,494.24B($46.72B), 매출총이익률 66.4%, 순이익 +68.7%로 급증했고, 10~11월 합산 매출도 NT$1,148.80B(11월 단월 NT$561.91B, 전년 대비 +63.5%)로 4분기 어닝 서프라이즈를 선확정했다. ROE 41%의 'AI 연산 중앙은행'이 왜 2027년 선행 PER 14.6배(대만 본주 14.0배)에 거래되는가?",
        "2. 미국 애리조나·일본 구마모토·독일 드레스덴 해외 3대 팹의 매출총이익률 희석 폭이 2~3%p에서 3~4%p로 확대되고, 대만 산업용 전기요금 2배 인상(1%p 이상 부담)과 2027년 $80B 설비투자(CapEx)가 겹치는 가운데—N2(웨이퍼당 $30k)와 CoWoS-L 가격 인상으로 정상 매출총이익률 62%~65%를 방어할 수 있는가?",
        "3. 외국인 지분율이 21년 만의 최저치(약 68%)로 낮아지며 ADR 프리미엄이 지난해 25% 이상에서 +4.43%(TSM $335.10 vs 2330.TW NT$2,120)로 압축되었다. 25%~30%의 대만해협 지정학 할인을 영구 반영하더라도 TSM과 2330.TW의 적정가치와 선택 기준은 무엇인가?",
      ],
    },
  },
  zh: {
    title: "台积电：66% 毛利率、只卖 14.6 倍市盈率的“AI 算力总厂”",
    stance: "2 纳米芯片（3 万美元/片）和 AI 先进封装的垄断提价权，足以消化海外建厂 3–4 个百分点的毛利拖累；就算永久打 7.5 折算地缘风险，14.6 倍远期市盈率仍是全球 AI 产业链最稳的压舱石",
    blurb:
      "基于 2026 年 Q3 财报与 10–11 月官方营收（11 月 5,619.1 亿台币，同比 +63.5%），用大白话拆透台积电：① 1.49 万亿台币单季营收怎么炼出 51.1% 净利率（并挤掉 Q2 卖老股的一次性浮盈）；② AI 高性能计算占 68% 与 2 纳米首季破 8% 的升级图谱；③ 对比全球六大半导体巨头看清 30% 台海折价；④ 拆解海外三厂成本、800 亿建厂现金流与英特尔/三星追赶真相；⑤ 给出美股/台股双轨目标价。",
  },
  en: {
    title: "TSMC: The 66%-Margin Central Bank of Compute at 14.6x",
    stance: "N2 ($30k/wafer) + CoWoS-L pricing absorbs 3–4pct overseas fab dilution; even after a 25%–30% Taiwan Strait discount, 14.6x FY27E P/E is AI's premier ballast",
    blurb:
      "Built from Q3 2026 Form 6-K and official Oct–Nov sales (Nov NT$561.91B, +63.5% YoY): zero-diff NT$1.49T P&L Sankey stripping Q2's VIS gain, HPC 68% & 2nm 8% stacked ramp, 6-giant valuation scatter, overseas-dilution margin bridge, foundry moat compare vs Intel 18A/Samsung SF2, global fab & $80B CapEx sheet, ADR flywheel Mermaid, and dual-track scenarios.",
  },
  ja: {
    title: "TSMC：粗利率66%・予想PER 14.6倍の「AI計算力の中央銀行」",
    stance: "N2（$30k/枚）とCoWoS-Lの独占的価格決定力が海外拠点の粗利希薄化3〜4ptを吸収。25%〜30%の台湾海峡ディスカウントを恒久控除しても、14.6倍の予想PERはAIサプライチェーン随一の安定軸",
    blurb:
      "2026年Q3 Form 6-Kおよび10〜11月公式売上（11月NT$561.91B、前年比+63.5%）に基づく徹底分析：①Q2のVIS売却益を剥離したNT$1.49T損益サンキー図、②HPC 68%・2nm初動8%のプロセス移行推移、③世界半導体6強のバリュエーション比較、④海外3拠点の粗利ブリッジ、⑤Intel 18A/Samsung SF2との参入障壁比較、⑥海外工場と$80B設備投資・FCFサイクル表、⑦ADRスプレッド構造図、⑧米株/台湾株の二軸シナリオ目標株価。",
  },
  ko: {
    title: "TSMC: 매출총이익률 66%·선행 PER 14.6배의 'AI 연산 중앙은행'",
    stance: "N2(웨이퍼당 $30k)와 CoWoS-L의 독점적 가격 결정력이 해외 팹 희석 3~4%p를 흡수하며, 25%~30%의 대만해협 지정학 할인을 영구 반영해도 2027년 PER 14.6배는 글로벌 AI 밸류체인의 최상위 핵심 자산",
    blurb:
      "2026년 3분기 Form 6-K와 10~11월 공식 월간 매출(11월 NT$561.91B, 전년 대비 +63.5%)을 바탕으로 ① 2분기 VIS 지분 매각 일회성 이익을 제거한 NT$1.49T 손익 생키(Sankey), ② HPC 68% 및 2nm 첫 분기 8% 공정 믹스 전환, ③ 글로벌 반도체 6대 거인 밸류에이션 산점도, ④ 해외 팹 희석 마진 브리지, ⑤ Intel 18A·삼성 SF2 대비 해자 비교, ⑥ 해외 팹 및 $80B CapEx·FCF 사이클 시트, ⑦ ADR 프리미엄 구조도, ⑧ 미국 ADR/대만 본주 이원화 목표주가를 제시한다.",
  },
  chapters: [
    // 1. Core Verdict (thesis)
    {
      id: "verdict",
      released: true,
      layout: "thesis",
      source: "台积电 Q3 2026 Form 6-K（2026-10-15）、2026 年 10–11 月官方营收公告（12-10 披露 11 月 NT$561.91B）；收盘价与汇率（33.033）截至 2026-12-09",
      zh: {
        title: "一页结论：66% 毛利、41% 净资产回报率的芯片总厂，为什么只卖 14.6 倍？",
        audioScript: [
          "欢迎边听边看这本台积电深度拆解。先说全书最核心的结论：台积电是全球科技组合的第一压舱石，它把六成六的毛利率和四成一的净资产回报率做成了日常，却因为地缘情绪压制，只卖十四点六倍明年市盈率。",
          "二零二六年的台积电早就不是普通的周期代工厂，而是整个人工智能时代的算力总厂。第三季度单季营收接近一点五万亿台币，折合四百六十七亿美元，同比增长超过四成一，净利润更是大涨近七成。",
          "更有意思的是月度高频数据：十月和十一月两个月加起来，就已经提前锁定了第四季度近七成的营收目标，景气度根本没有减速。可外资持股比例却被地缘担忧压到了二十一年新低。",
          "所以今天三百三十五美元出头的美股价格，同时给你两份钱：一份是稳健的业绩内生增长，另一份是情绪回摆后的估值修复。",
        ],
        stance: "全球科技组合第一压舱石：顶级赚钱能力碰上地缘情绪压制，造就了罕见的错配——现价 $335.10 既有稳健业绩增长，也有估值修复空间",
        summary:
          "2026 年的台积电早已不是普通的周期代工厂，而是全球 AI 时代的“算力总厂”：Q3 单季营收 1.494 万亿台币（467.2 亿美元，同比 +41.2%）、毛利率 66.4%、净利润 7,630.6 亿台币（+68.7%），10 月卖出 5,868.9 亿（+59.7%）、11 月再卖 5,619.1 亿（+63.5%、环比 -4.3%），前两个月就完成了 Q4 目标的 67.8%。但截至 2026 年 12 月 9 日收盘，美股报 $335.10（台股报 NT$2,120），只卖明年预期盈利的 14.6 倍。",
        points: [
          {
            judge: "核心判断一：垄断提价权完胜海外建厂成本，常态毛利率永久抬升到 62%–65%",
            contrast: {
              left: "66.4% 毛利率",
              leftLabel: "2026 Q3 实际（2 纳米首季放量仅微降 1.3 个点）",
              right: "-3~4个点 / -1个点",
              rightLabel: "海外三厂中后期毛利拖累 + 台湾电价拖累",
            },
            anchor:
              "看空者总盯着管理层早年保守说的“53% 底线”，担心海外建厂拖垮利润；但实际上 2 纳米芯片每片晶圆卖 3 万美元以上（比 3 纳米暴涨 50%–66%），AI 先进封装（CoWoS-L）持续提价 10%–20%，美国亚利桑那工厂还向客户额外收 15%–30%“美国制造溢价”，完全盖过了 4–5 个百分点的成本逆风，把常态毛利率牢牢锁在 62%–65%。",
            so: "10 月单月就完成了 Q4 指引中枢（533 亿美元）的 34.6%，加上 12 月美元走强（汇率 33.03 优于指引 31.8），Q4 冲破 543 亿美元上限和 67% 毛利率几乎板上钉钉。",
          },
          {
            judge: "核心判断二：14.6 倍市盈率已经提前扣掉了 5,000–6,500 亿美元的“地缘保险费”",
            contrast: {
              left: "14.6 倍 / 14.0 倍",
              leftLabel: "美股 / 台股 2027 年市盈率（净资产收益率 41%）",
              right: "21.4 倍 / 16.2 倍",
              rightLabel: "阿斯麦（56% 毛利）/ 博通的远期市盈率",
            },
            anchor:
              "台积电毛利率比欧洲光刻机霸主阿斯麦（ASML）高整整 10 个百分点、盈利增速快近一倍，市盈率却便宜了 6.8 倍——背后正是外资持股跌到约 68%（21 年新低）带来的 27%–34% 永久台海风险折价；现价 $335.10 已经过度悲观地计入了“AI 见顶 + 地缘危机”。",
            so: "就算我们老老实实保留 25% 永久地缘折价、只给 18 倍市盈率，再加上账上 904 亿美元净现金，基准目标价仍有 $425（+26.8%），3–5 年具备翻倍到三倍的稳健复利潜力。",
          },
          {
            judge: "核心判断三：美股溢价从 25% 挤干到 +4.43%，零稀释且自由现金流暴增超 3 倍",
            contrast: {
              left: "+4.43% 美股溢价",
              leftLabel: "比 2025 年 20%–26%+ 的泡沫几乎挤干净",
              right: "4,766 亿台币 ($149亿)",
              rightLabel: "Q3 单季自由现金流 · 季分红跳涨到 NT$9.00/股",
            },
            anchor:
              "2026 年外资卖出、台湾本土 ETF 接盘，把美股相对台股的溢价压回了近五年最低；同时账上净现金高达 2.985 万亿台币（按现汇约 904 亿美元），靠回购注销抵消员工激励，总股本完全零稀释（259.3 亿普通股 / 51.86 亿份美股 ADR）。",
            so: "有台股账户的投资者买 2330.TW 依然便宜 4.24%；只有美元账户的投资者，在当前 4.43% 低溢价下直接买美股 TSM 已经非常划算。",
          },
        ],
        footnotes: [
          {
            id: "1",
            text: "收盘与市值核对（2026-12-09）：美股 TSM $335.10（总市值 1.7378 万亿美元 / 企业价值 1.6474 万亿）、台股 2330.TW NT$2,120.00（市值 54.97 万亿台币 / 1.6641 万亿美元），汇率 33.033，1 份美股 ADR = 5 股台股；中国大陆收入占比已降到 5%（北美占 79%）。",
          },
          {
            id: "2",
            text: "剔除 2026 年 5 月减持世界先进（VIS）8.1% 股权带来的一次性 632 亿台币（$0.39/份 ADR）浮盈后，2026 年核心每股收益约 $16.95（19.7 倍），2027 年市场一致预期 $23.00（我们基准模型用更保守的 $22.66）。",
          },
        ],
      },
      en: {
        title: "One-Page Verdict: Why Does a 66%-GM, 41%-ROE 'Compute Central Bank' Trade at 14.6x?",
        stance: "Class B+ premier portfolio ballast: unmatched fundamentals vs. geopolitical compression create a rare compounder + re-rating setup at $335.10",
        summary:
          "In 2026, TSMC has transcended cyclical foundry status to become the AI era's 'Central Bank of Compute': Q3 revenue hit NT$1,494.24B ($46.72B, +41.2% USD YoY) at 66.4% gross margin and NT$763.06B net profit (+68.7% YoY), followed by Oct NT$586.89B (+59.7%) and Dec 10's official Nov print of NT$561.91B (+63.5% YoY, -4.3% MoM). Yet at $335.10 (2330.TW NT$2,120), TSM trades at just 14.6x FY27E P/E.",
        points: [
          {
            judge: "Variant #1: Monopoly pricing beats structural drags—locking normal GM at 62%–65%",
            contrast: {
              left: "66.4% Gross Margin",
              leftLabel: "Q3 2026 actual (N2 8% ramp trimmed only 1.3pct)",
              right: "-3–4pct / -1pct",
              rightLabel: "Mid/late overseas fab dilution + Taiwan power drag",
            },
            anchor:
              "Bears still anchor on management's conservative 53%+ floor and fear overseas fabs will crush margins. In reality, N2 ($30,000+/wafer, +50%–66% vs. N3), CoWoS-L (+10%–20% hikes), and Arizona's 15%–30% regional pricing premium fully absorb ~4–5pct of structural drags, lifting steady-state GM to 62%–65%.",
            so: "Oct+Nov combined revenue hit NT$1,148.80B (67.8% of Q4's NT$1,694.94B midpoint)—with USD/TWD at 33.03 (vs. 31.8 guided), beating the $54.3B top end is locked in.",
          },
          {
            judge: "Variant #2: 14.6x already deducts a $500B–$650B 'geopolitical insurance fee'",
            contrast: {
              left: "14.6x / 14.0x",
              leftLabel: "TSM ADR / TWSE FY27E P/E (41% ROE)",
              right: "21.4x / 16.2x",
              rightLabel: "ASML (56% GM) / Broadcom forward multiples",
            },
            anchor:
              "TSMC earns +10pct higher gross margins and nearly double ASML's earnings growth yet trades 6.8x cheaper—driven by foreign ownership sliding to a 21-year low (~68%) and a 27%–34% Taiwan Strait discount. At $335.10, the market over-prices both an AI peak and tail geopolitics.",
            so: "Even preserving a permanent 25% discount (18x P/E) plus $90.4B net cash yields a $425 Base target (+26.8%) and a high-odds 2x–3x 3–5Y compounding path.",
          },
          {
            judge: "Flow & Cash Fortress: ADR spread crushed from 25% to +4.43%, zero dilution, 3x+ FCF",
            contrast: {
              left: "+4.43% ADR Spread",
              leftLabel: "Compressed from 2025 highs of 20%–26%+",
              right: "NT$476.6B ($14.9B)",
              rightLabel: "Q3 FCF (+3x YoY) · Quarterly div raised to NT$9.00",
            },
            anchor:
              "Foreign selling met domestic Taiwan ETF inflows in 2026, squeezing the ADR premium to a 5-year trough. Meanwhile, net cash reached NT$2,985.4B ($93.6B at Q3 FX / $90.4B spot) with RSA buyback-and-cancellations keeping basic ≈ diluted shares at 25.93B (5.186B ADRs).",
            so: "Investors with Taipei access still save 4.24% in 2330.TW, while USD funds can now buy NYSE: TSM directly at a modest 4.43% liquidity premium.",
          },
        ],
        footnotes: [
          {
            id: "1",
            text: "Dec 9, 2026 close: TSM $335.10 (ADR cap $1,737.8B / EV $1,647.4B), 2330.TW NT$2,120.00 (local cap NT$54.97T / $1,664.1B), USD/TWD 33.033, 1 ADR = 5 common shares; China revenue is down to 5% (North America 79%).",
          },
          {
            id: "2",
            text: "Stripping May 2026's one-off NT$63.2B ($0.39/ADR) gain from paring the VIS stake by 8.1%, FY26E core ADR EPS is ~$16.95 (19.7x) and FY27E consensus centers on $23.00 (Base model $22.66).",
          },
        ],
      },
      ja: {
        title: "1ページ結論：粗利率66%・ROE 41%の「計算力の中央銀行」がなぜPER 14.6倍なのか？",
        stance: "グローバル・テック資産の筆頭アンカー：圧倒的な収益力と地政学リスクによる評価圧縮が交差する稀なミスプライシング——現値$335.10は業績成長と評価見直しの両面を狙える水準",
        summary:
          "2026年のTSMCは単なる市況型ファウンドリを超え、AI時代の「計算力の中央銀行」へ進化した。Q3売上高はNT$1,494.24B（$46.72B、ドル建て前年比+41.2%）、粗利率66.4%、純利益NT$763.06B（+68.7%）に達し、10月NT$586.89B（+59.7%）、12月10日発表の11月NT$561.91B（前年比+63.5%、前月比-4.3%）と2カ月でQ4ガイダンス中央値の67.8%を消化済み。それでも2026年12月9日終値$335.10（2330.TWはNT$2,120）は2027年予想PER 14.6倍にとどまる。",
        points: [
          {
            judge: "核心判断①：独占的値上げ力が構造コスト増を凌駕——定常粗利率は62%〜65%へ恒久切り上げ",
            contrast: {
              left: "粗利率 66.4%",
              leftLabel: "2026年Q3実績（2nm初動8%立ち上げでも-1.3ptのみ）",
              right: "-3〜4pt / -1pt",
              rightLabel: "海外3拠点の中後期希薄化＋台湾電力コスト増",
            },
            anchor:
              "弱気派は経営陣の保守的な「53%以上」下限に固執し、海外工場による利益圧迫を懸念する。だが実態はN2（$30,000+/枚、N3比+50%〜66%）、CoWoS-L（+10%〜20%値上げ）、さらにアリゾナ工場の「米国製造プレミアム（+15%〜30%）」が4〜5ptの逆風を完全に吸収し、定常粗利率を62%〜65%に固定している。",
            so: "10〜11月合算売上高はNT$1,148.80B（Q4中央値NT$1,694.94Bの67.8%）。足元の為替USD/TWD 33.03（会社想定31.8）も追い風となり、Q4上限$54.3Bと粗利率67%の突破はほぼ確実。",
          },
          {
            judge: "核心判断②：14.6倍のPERはすでに$500B〜$650Bの「地政学保険料」を前払い済み",
            contrast: {
              left: "14.6倍 / 14.0倍",
              leftLabel: "TSM ADR / 台湾株 2027年予想PER（ROE 41%）",
              right: "21.4倍 / 16.2倍",
              rightLabel: "ASML（粗利率56%）/ Broadcomの予想PER",
            },
            anchor:
              "TSMCはASMLより粗利率が10pt高く利益成長も約2倍でありながら、PERは6.8倍も割安に放置されている。背景にあるのは外国人持ち株比率の21年ぶり低水準（約68%）と27%〜34%の台湾海峡ディスカウントであり、$335.10は「AIピークアウト＋地政学危機」を二重に織り込み過ぎている。",
            so: "25%の恒久ディスカウント（PER 18倍）を維持しネットキャッシュ$90.4Bを加算しても、基本目標株価は$425（+26.8%）。3〜5年スパンで2〜3倍を狙える堅実な複利銘柄。",
          },
          {
            judge: "需給と現金要塞：ADRプレミアムは25%から+4.43%へ縮小、希薄化ゼロでFCFは3倍超へ",
            contrast: {
              left: "+4.43% ADRプレミアム",
              leftLabel: "2025年の20%〜26%超バブルから5年ぶり低水準へ",
              right: "NT$476.6B ($14.9B)",
              rightLabel: "Q3単季FCF（前年比3倍超）・四半期配当NT$9.00へ増配",
            },
            anchor:
              "2026年は外国人売りを台湾国内ETF資金が吸収し、ADR乖離を5年ぶり低水準まで圧縮。一方、ネットキャッシュはNT$2,985.4B（Q3末レート$93.6B / 足元為替$90.4B）へ積み上がり、自社株買い消却で発行済株式数も25.93B株（5.186B ADR）と完全ゼロ希薄化を維持。",
            so: "台湾株口座があれば2330.TWが依然4.24%割安。ドル口座のみの投資家にとっても、+4.43%の低プレミアムならNYSE: TSMの直接購入が十分合理的。",
          },
        ],
        footnotes: [
          {
            id: "1",
            text: "2026年12月9日終値基準：TSM $335.10（ADR時価総額$1,737.8B / EV $1,647.4B）、2330.TW NT$2,120.00（時価総額NT$54.97T / $1,664.1B）、USD/TWD 33.033、1 ADR＝普通株5株。中国本土売上比率は5%まで低下（北米79%）。",
          },
          {
            id: "2",
            text: "2026年5月のVIS（世界先進）8.1%売却に伴う一過性評価益NT$63.2B（$0.39/ADR）を除いた2026年コアADR EPSは約$16.95（19.7倍）、2027年市場コンセンサスは$23.00（当社基本モデル$22.66）。",
          },
        ],
      },
      ko: {
        title: "한 페이지 결론: 매출총이익률 66%·ROE 41%의 '연산 중앙은행'이 왜 PER 14.6배인가?",
        stance: "글로벌 테크 포트폴리오 최우선 핵심 자산: 압도적 펀더멘털과 지정학 할인의 극단적 괴리—현 주가 $335.10은 실적 성장과 멀티플 리레이팅을 동시에 노릴 수 있는 구간",
        summary:
          "2026년 TSMC는 전통적인 경기순환형 파운드리를 넘어 AI 시대의 '연산 중앙은행'으로 자리매김했다. 3분기 매출은 NT$1,494.24B($46.72B, 달러 기준 전년 대비 +41.2%), 매출총이익률 66.4%, 순이익 NT$763.06B(+68.7%)을 기록했고, 10월 NT$586.89B(+59.7%)에 이어 12월 10일 발표된 11월 매출도 NT$561.91B(전년 대비 +63.5%, 전월 대비 -4.3%)로 두 달 만에 4분기 가이던스 중간값의 67.8%를 채웠다. 그럼에도 12월 9일 종가 $335.10(2330.TW NT$2,120)은 2027년 선행 PER 14.6배에 불과하다.",
        points: [
          {
            judge: "핵심 판단 1: 독점적 가격 결정력이 비용 역풍을 압도—정상 매출총이익률 62%~65% 안착",
            contrast: {
              left: "매출총이익률 66.4%",
              leftLabel: "2026년 3분기 실적(N2 첫 분기 8% 양산에도 -1.3%p 그쳐)",
              right: "-3~4%p / -1%p",
              rightLabel: "해외 3대 팹 중후기 희석 + 대만 전력비 부담",
            },
            anchor:
              "약세론자들은 경영진의 보수적 하단(53%+)에 매달려 해외 팹의 마진 훼손을 우려한다. 그러나 실제로는 N2(웨이퍼당 $30,000+, N3 대비 +50%~66%), CoWoS-L(+10%~20% 인상), 애리조나 팹의 '미국 현지 생산 프리미엄(+15%~30%)'이 4~5%p의 구조적 비용 부담을 완전히 상쇄하며 정상 마진을 62%~65%로 끌어올렸다.",
            so: "10~11월 합산 매출이 NT$1,148.80B(4분기 중간값 NT$1,694.94B의 67.8%)에 달하고 원/대만달러 대비 강달러(USD/TWD 33.03 vs 가이던스 31.8)까지 겹쳐 4분기 상단 $54.3B 및 매출총이익률 67% 돌파가 유력하다.",
          },
          {
            judge: "핵심 판단 2: PER 14.6배는 이미 $500B~$650B의 '지정학 보험료'를 선반영",
            contrast: {
              left: "14.6배 / 14.0배",
              leftLabel: "TSM ADR / 대만 본주 2027년 PER(ROE 41%)",
              right: "21.4배 / 16.2배",
              rightLabel: "ASML(매출총이익률 56%) / Broadcom 선행 PER",
            },
            anchor:
              "TSMC는 유럽 노광장비 독점 기업 ASML보다 매출총이익률이 10%p 높고 이익 성장률도 거의 2배지만, PER은 오히려 6.8배 저렴하다. 외국인 지분율이 21년 만의 최저치(약 68%)로 낮아지며 27%~34%의 대만해협 지정학 할인이 적용된 결과이며, $335.10은 AI 피크아웃과 지정학 리스크를 과도하게 중복 반영했다.",
            so: "영구적인 25% 지정학 할인(PER 18배)을 보수적으로 유지하고 순현금 $90.4B를 더해도 기본 목표주가는 $425(+26.8%)이며, 3~5년 관점에서 2~3배 복리 성장이 가능한 구조다.",
          },
          {
            judge: "수급·현금 요새: ADR 프리미엄 25%→+4.43% 압축, 지분 희석 제로 및 FCF 3배 급증",
            contrast: {
              left: "+4.43% ADR 프리미엄",
              leftLabel: "2025년 20%~26%+ 과열에서 5년 저점으로 축소",
              right: "NT$476.6B ($14.9B)",
              rightLabel: "3분기 단월 FCF(전년 대비 3배+) · 분기 배당 NT$9.00 상향",
            },
            anchor:
              "2026년 외국인 매도 물량을 대만 내수 ETF 자금이 받아내며 ADR 괴리율이 5년 저점으로 좁혀졌다. 동시에 순현금은 NT$2,985.4B(3분기 말 환율 $93.6B / 현물 환율 $90.4B)에 달하며, 자사주 매입·소각으로 발행주식수 25.93B주(5.186B ADR)의 완전한 무희석을 유지 중이다.",
            so: "대만 주식 계좌가 있다면 2330.TW가 여전히 4.24% 저렴하며, 달러 전용 계좌 투자자도 현재 +4.43%의 낮은 프리미엄에서는 NYSE: TSM 직접 매수가 충분히 합리적이다.",
          },
        ],
        footnotes: [
          {
            id: "1",
            text: "2026년 12월 9일 종가 기준: TSM $335.10(ADR 시가총액 $1,737.8B / EV $1,647.4B), 2330.TW NT$2,120.00(본주 시가총액 NT$54.97T / $1,664.1B), 환율 USD/TWD 33.033, 1 ADR = 보통주 5주. 중국 본토 매출 비중은 5%까지 축소(북미 79%).",
          },
          {
            id: "2",
            text: "2026년 5월 VIS(세계선진) 지분 8.1% 축소에 따른 일회성 평가이익 NT$63.2B($0.39/ADR)를 제외한 2026년 핵심 ADR EPS는 약 $16.95(19.7배), 2027년 컨센서스는 $23.00(당사 기본 모델 $22.66).",
          },
        ],
      },
    },

    // 2. Zero-Diff Q3 2026 P&L Flow (sankey)
    {
      id: "pnl-sankey",
      released: true,
      layout: "sankey",
      source: "台积电 Q3 2026 Form 6-K 合并利润表（截至 2026-09-30，全线零差额轧平）及 Q2 VIS 股权处置公告",
      zh: {
        title: "单季利润流向：1.49 万亿台币营收如何炼出 51.1% 的恐怖净利率？",
        audioScript: [
          "屏幕上的四列利润流向图，展示了全球制造业最夸张的一张印钞账本：单季近一点五万亿台币的收入，最后竟然炼出了超过五成一的净利润率。",
          "你可以重点看两个数字。第一是下游结构：人工智能高性能计算芯片单季狂卖超过一万亿台币，已经占到全公司收入的六成八，彻底取代手机成了第一引擎。",
          "第二是惊人的成本与费用控制：生产成本只占三成三出头，里面还包含超过两千两百亿台币的设备折旧；研发和管理费用加起来不到八个百分点，硬生生挤出了将近五成九的营业利润率。",
          "更夸张的是账上躺着巨额现金，单季光是利息收入就赚了三百四十多亿台币，直接抵掉了一大块税负。这种盈利质量，在重资产制造业里几乎没有对手。",
        ],
        stance: "AI 高性能计算芯片单季狂赚 1.02 万亿台币（占 68%），生产成本只花 33.6%、日常费用仅 7.8%，造就全球制造业前所未见的 58.7% 营业利润率",
        summary:
          "把台积电 2026 年 Q3 利润表摊成四列流向图：三大下游应用精准汇总成 1.494 万亿台币（467.2 亿美元）营收；扣掉 5,018.6 亿生产成本（含 2,202 亿设备折旧）和 1,159.3 亿研发与管理费后，营业利润高达 8,764.5 亿（营业利润率 58.7%）；账上巨额存款还赚了 345.9 亿利息抵掉一部分税款，最终净赚 7,630.6 亿台币（净利率 51.1%，每份美股 ADR 赚 $4.60）。",
        sankey: {
          caption: "台积电 2026 Q3 利润流向全景（单位：亿台币；每格流入完全等于流出）",
          nodes: [
            { id: "hpc", label: "AI 与高性能计算", value: 1016.08, display: "NT$10,161 亿", sublabel: "占 68.0% · 环比 +22%", column: 0, tone: "profit" },
            { id: "phone", label: "智能手机芯片", value: 313.79, display: "NT$3,138 亿", sublabel: "占 21.0% · 环比 +10%", column: 0, tone: "core" },
            { id: "other_p", label: "汽车 / 物联网 / 其他", value: 164.37, display: "NT$1,644 亿", sublabel: "占 11.0% · 车用 +23%", column: 0, tone: "neutral" },
            { id: "rev", label: "合并总营收", value: 1494.24, display: "NT$14,942.4 亿", sublabel: "$467.2 亿 · 同比 +50.9%", column: 1, tone: "core" },
            { id: "cogs", label: "生产成本", value: 501.86, display: "NT$5,018.6 亿", sublabel: "占 33.6% · 含折旧 2,202 亿", column: 2, tone: "cost" },
            { id: "opex", label: "研发与管理费用", value: 115.93, display: "NT$1,159.3 亿", sublabel: "占 7.8% · 研发 890 亿 / 管销 270 亿", column: 2, tone: "cost" },
            { id: "op", label: "营业利润", value: 876.45, display: "NT$8,764.5 亿", sublabel: "营业利润率 58.7% · 毛利率 66.4%", column: 2, tone: "profit" },
            { id: "tax_net", label: "净税负（税 − 利息收入）", value: 113.39, display: "NT$1,133.9 亿", sublabel: "税 1,480 亿 − 利息收入 346 亿", column: 3, tone: "cost" },
            { id: "ni", label: "最终净利润", value: 763.06, display: "NT$7,630.6 亿", sublabel: "净利率 51.1% · 同比 +68.7%", column: 3, tone: "profit" },
          ],
          links: [
            { from: "hpc", to: "rev", value: 1016.08, tone: "profit" },
            { from: "phone", to: "rev", value: 313.79, tone: "core" },
            { from: "other_p", to: "rev", value: 164.37, tone: "neutral" },
            { from: "rev", to: "cogs", value: 501.86, tone: "cost" },
            { from: "rev", to: "opex", value: 115.93, tone: "cost" },
            { from: "rev", to: "op", value: 876.45, tone: "profit" },
            { from: "op", to: "tax_net", value: 113.39, tone: "cost" },
            { from: "op", to: "ni", value: 763.06, tone: "profit" },
          ],
          callout: {
            title: "看财报避坑：必须把 Q2 卖老股赚的一次性 632 亿台币浮盈剥干净",
            body: "2026 年 5 月台积电减持旗下世界先进（VIS）8.1% 股权（持股从 27.1% 降到约 19%），触发会计准则一次性重估收益 632 亿台币（$0.39/份美股），把 Q2 账面净利虚抬到了 7,065.6 亿（净利率 55.6%）。扣掉这笔横财后，Q2 主业真实净利是 6,433.6 亿（$3.92/份），这样才能看清 Q3 主业利润其实环比猛增了 +18.6%！",
            tone: "warn",
          },
        },
        appendix: {
          title: "展开核对：Q3 精确利润表、Q2 卖股收益剥离与 10–11 月营收检验",
          intro: "以百万台币为单位的精确核对明细：",
          items: [
            {
              label: "Q3 利润表精确核对（百万台币）",
              value: "1,494,243 → 763,058（完全对账）",
              note: "营收 1,494,243 − 成本 501,864 = 毛利 992,379 (66.41%)；− 费用 116,436（研发 88,980 / 管理 22,964 / 营销 4,493）+ 其他 503 = 营业利润 876,445 (58.65%)；+ 利息等营外收入 34,586 = 税前 911,031；− 税 147,973 (16.24%) = 净利 763,058",
            },
            {
              label: "Q2 减持世界先进一次性收益剥离",
              value: "7,065.6 亿 − 632 亿 = 6,433.6 亿",
              note: "Q2 账面每股 NT$27.25（$4.31/份美股）扣掉重估浮盈 NT$2.44（$0.39）= 真实每股 NT$24.81（$3.92），真实净利率 50.6% 与 Q3 的 51.1% 严丝合缝",
            },
            {
              label: "10–11 月官方营收锁死 Q4 超预期",
              value: "11 月 NT$5,619.1 亿（同比 +63.5%）",
              note: "11 月环比 -4.3%，前 11 月累计 5.0475 万亿台币（+45.3%）；10+11 月合计 1.1488 万亿 = Q4 指引中枢（1.6949 万亿）的 67.8%，超 543 亿美元上限已锁定",
            },
            {
              label: "营销费仅 0.30% 且股本零稀释",
              value: "营销 0.30% · 259.3 亿股零稀释",
              note: "绝对垄断品根本不用打广告（全球大厂排队抢产能）；公司回购注销抵消员工发股，潜在稀释不到 0.01%",
            },
          ],
        },
      },
      en: {
        title: "Zero-Diff P&L Flow: How Q3's NT$1.49T Revenue Forges a 51.1% Net Margin",
        stance: "HPC alone delivered NT$1.02T (68% mix), while COGS took just 33.6% and OpEx 7.8%—forging an unmatched 58.7% manufacturing EBIT margin",
        summary:
          "Mapping Q3 2026 Form 6-K into a 4-stage conserved flow: end-market platforms sum cleanly to NT$1,494.24B ($46.72B), leaving NT$876.45B EBIT (58.7%) after NT$501.86B COGS (incl. NT$220.2B D&A) and NT$115.93B net OpEx, with NT$34.59B cash interest cushioning tax to deliver NT$763.06B net profit (EPS NT$29.43 / $4.60 ADR).",
        sankey: {
          caption: "Q3 2026 TSMC Platform Mix → Net Revenue → Cost/OpEx/EBIT → Net Tax & Net Income Flow (NT$ Billion)",
          nodes: [
            { id: "hpc", label: "HPC (AI Compute)", value: 1016.08, display: "NT$1,016.1B", sublabel: "68.0% · +22% QoQ", column: 0, tone: "profit" },
            { id: "phone", label: "Smartphone SoC", value: 313.79, display: "NT$313.8B", sublabel: "21.0% · +10% QoQ", column: 0, tone: "core" },
            { id: "other_p", label: "Auto / IoT / Other", value: 164.37, display: "NT$164.4B", sublabel: "11.0% · Auto +23% QoQ", column: 0, tone: "neutral" },
            { id: "rev", label: "Net Revenue", value: 1494.24, display: "NT$1,494.24B", sublabel: "$46.72B · +50.9% YoY", column: 1, tone: "core" },
            { id: "cogs", label: "Cost of Revenue", value: 501.86, display: "NT$501.86B", sublabel: "33.6% · D&A 220.2B", column: 2, tone: "cost" },
            { id: "opex", label: "Net Operating Exp.", value: 115.93, display: "NT$115.93B", sublabel: "7.8% · R&D 89.0B / SG&A 27.0B", column: 2, tone: "cost" },
            { id: "op", label: "Operating Income", value: 876.45, display: "NT$876.45B", sublabel: "58.7% OPM · 66.4% GM", column: 2, tone: "profit" },
            { id: "tax_net", label: "Net Tax (Tax − Int.)", value: 113.39, display: "NT$113.39B", sublabel: "Tax 148.0B − Non-Op 34.6B", column: 3, tone: "cost" },
            { id: "ni", label: "Net Income", value: 763.06, display: "NT$763.06B", sublabel: "51.1% NM · +68.7% YoY", column: 3, tone: "profit" },
          ],
          links: [
            { from: "hpc", to: "rev", value: 1016.08, tone: "profit" },
            { from: "phone", to: "rev", value: 313.79, tone: "core" },
            { from: "other_p", to: "rev", value: 164.37, tone: "neutral" },
            { from: "rev", to: "cogs", value: 501.86, tone: "cost" },
            { from: "rev", to: "opex", value: 115.93, tone: "cost" },
            { from: "rev", to: "op", value: 876.45, tone: "profit" },
            { from: "op", to: "tax_net", value: 113.39, tone: "cost" },
            { from: "op", to: "ni", value: 763.06, tone: "profit" },
          ],
          callout: {
            title: "Forensic Strip-Out: Deduct 100% of Q2's One-Off NT$63.2B VIS Revaluation Gain",
            body: "In May 2026, TSMC sold ~8.1% of associate VIS (dropping its stake from 27.1% to ~19% below the 20% equity-method threshold), booking a non-operating NT$63.2B ($0.39/ADR) windfall that inflated Q2 GAAP net profit to NT$706.56B (55.6% NM). Stripping it reveals true Q2 core profit of NT$643.36B ($3.92/ADR)—showing Q3 core profit accelerated +18.6% QoQ.",
            tone: "warn",
          },
        },
        appendix: {
          title: "Reconciliation: Q3 Form 6-K Tie-Out, Q2 VIS Strip-Out & Oct Sales Check",
          intro: "Exact NT$ million reconciliation (only OpEx sub-lines and EBIT carry official 1M rounding):",
          items: [
            {
              label: "Q3 Exact P&L Tie-Out (NT$M)",
              value: "1,494,243 → 763,058 (0.00 diff)",
              note: "Rev 1,494,243 − COGS 501,864 = GP 992,379 (66.41%); − OpEx 116,436 (R&D 88,980 / G&A 22,964 / Mktg 4,493) + Other 503 = EBIT 876,445 (58.65%); + Non-Op 34,586 = EBT 911,031; − Tax 147,973 (16.24%) = NI 763,058",
            },
            {
              label: "Q2 2026 VIS One-Off Strip-Out",
              value: "706.56B − 63.20B = 643.36B",
              note: "Reported Q2 EPS NT$27.25 ($4.31/ADR) less NT$2.44 ($0.39/ADR) VIS gain = Core EPS NT$24.81 ($3.92/ADR); 50.6% core NM aligns cleanly with Q3's 51.1%",
            },
            {
              label: "Oct–Nov 2026 Official Sales Lock Q4 Beat",
              value: "Nov NT$561.91B (+63.5% YoY)",
              note: "-4.3% MoM; Jan–Nov cumulative NT$5,047.52B (+45.3% YoY); Oct+Nov NT$1,148.80B = 67.8% of Q4 midpoint (NT$1,694.94B), locking in a beat above $54.3B top end",
            },
            {
              label: "0.30% Marketing & Zero Dilution",
              value: "Mktg 0.30% · 25.93B Flat Shares",
              note: "Monopoly products need zero marketing; open-market RSA buybacks and cancellations keep dilution below 0.01%",
            },
          ],
        },
      },
      ja: {
        title: "損益フロー完全一致図：NT$1.49Tの単季売上高はどう51.1%の純利益率を生むか",
        stance: "HPC単体でNT$1.02T（構成比68%）を稼ぎ出し、売上原価は33.6%、販管・開発費は7.8%にとどまる——世界製造業で前例のない営業利益率58.7%",
        summary:
          "2026年Q3 Form 6-Kを4段階の完全一致フローで可視化すると、3大用途が売上高NT$1,494.24B（$46.72B）へ収束。売上原価NT$501.86B（減価償却NT$220.2B含む）と純営業費用NT$115.93Bを差し引いた営業利益はNT$876.45B（営業利益率58.7%）に達し、潤沢な現金が生む利息収入NT$34.59Bが税負担を軽減して最終純利益NT$763.06B（純利益率51.1%、EPS NT$29.43 / $4.60 ADR）を生み出した。",
        sankey: {
          caption: "TSMC 2026年Q3 損益フロー全景（単位：NT$B・各ノード流入流出ゼロ差額）",
          nodes: [
            { id: "hpc", label: "HPC（AI計算）", value: 1016.08, display: "NT$1,016.1B", sublabel: "68.0% · 前四半期比 +22%", column: 0, tone: "profit" },
            { id: "phone", label: "スマートフォンSoC", value: 313.79, display: "NT$313.8B", sublabel: "21.0% · 前四半期比 +10%", column: 0, tone: "core" },
            { id: "other_p", label: "車載 / IoT / その他", value: 164.37, display: "NT$164.4B", sublabel: "11.0% · 車載 +23%", column: 0, tone: "neutral" },
            { id: "rev", label: "連結売上高", value: 1494.24, display: "NT$1,494.24B", sublabel: "$46.72B · 前年比 +50.9%", column: 1, tone: "core" },
            { id: "cogs", label: "売上原価", value: 501.86, display: "NT$501.86B", sublabel: "33.6% · 減価償却 220.2B", column: 2, tone: "cost" },
            { id: "opex", label: "純営業費用", value: 115.93, display: "NT$115.93B", sublabel: "7.8% · R&D 89.0B / 販管 27.0B", column: 2, tone: "cost" },
            { id: "op", label: "営業利益", value: 876.45, display: "NT$876.45B", sublabel: "営業利益率 58.7% · 粗利率 66.4%", column: 2, tone: "profit" },
            { id: "tax_net", label: "実質税負（税−受取利息）", value: 113.39, display: "NT$113.39B", sublabel: "税金 148.0B − 営業外 34.6B", column: 3, tone: "cost" },
            { id: "ni", label: "最終純利益", value: 763.06, display: "NT$763.06B", sublabel: "純利益率 51.1% · 前年比 +68.7%", column: 3, tone: "profit" },
          ],
          links: [
            { from: "hpc", to: "rev", value: 1016.08, tone: "profit" },
            { from: "phone", to: "rev", value: 313.79, tone: "core" },
            { from: "other_p", to: "rev", value: 164.37, tone: "neutral" },
            { from: "rev", to: "cogs", value: 501.86, tone: "cost" },
            { from: "rev", to: "opex", value: 115.93, tone: "cost" },
            { from: "rev", to: "op", value: 876.45, tone: "profit" },
            { from: "op", to: "tax_net", value: 113.39, tone: "cost" },
            { from: "op", to: "ni", value: 763.06, tone: "profit" },
          ],
          callout: {
            title: "財務監査の注意点：Q2のVIS売却に伴う一過性評価益NT$63.2Bを完全控除",
            body: "2026年5月にTSMCは関連会社VISの株式約8.1%を売却（持ち株比率27.1%→約19%へ低下し持分法対象外へ）、営業外にNT$63.2B（$0.39/ADR）の一過性再評価益を計上したことでQ2のGAAP純利益がNT$706.56B（純利益率55.6%）へ嵩上げされた。これを差し引いたQ2真の実力純利益はNT$643.36B（$3.92/ADR）であり、Q3本業純利益は実は前四半期比+18.6%へ急加速している。",
            tone: "warn",
          },
        },
        appendix: {
          title: "詳細検算：Q3 Form 6-K 損益突合・Q2 VIS売却益剥離・10〜11月売上検証",
          intro: "NT$百万単位での厳密な突合明細：",
          items: [
            {
              label: "Q3 損益計算書 厳密突合（NT$M）",
              value: "1,494,243 → 763,058（差額ゼロ）",
              note: "売上高1,494,243 − 売上原価501,864 ＝ 売上総利益992,379 (66.41%)；− 営業費用116,436（R&D 88,980 / 管理22,964 / 販促4,493）＋ その他503 ＝ 営業利益876,445 (58.65%)；＋ 営業外34,586 ＝ 税前911,031；− 法人税147,973 (16.24%) ＝ 純利益763,058",
            },
            {
              label: "2026年Q2 VIS一過性評価益の控除",
              value: "706.56B − 63.20B = 643.36B",
              note: "Q2公表EPS NT$27.25（$4.31/ADR）からVIS評価益NT$2.44（$0.39）を控除＝コアEPS NT$24.81（$3.92）。コア純利益率50.6%はQ3の51.1%と滑らかに連続",
            },
            {
              label: "10〜11月公式売上がQ4上振れを確定",
              value: "11月 NT$561.91B（前年比 +63.5%）",
              note: "前月比-4.3%、1〜11月累計NT$5,047.52B（+45.3%）。10＋11月合計NT$1,148.80BはQ4中央値（NT$1,694.94B）の67.8%に達し、上限$54.3B突破が確定圏",
            },
            {
              label: "販促費率0.30%・株式希薄化ゼロ",
              value: "販促費 0.30% · 25.93B株で希薄化なし",
              note: "絶対独占品ゆえ営業販促が不要。市場買付による自社株消却で従業員報酬株を相殺し、希薄化は0.01%未満",
            },
          ],
        },
      },
      ko: {
        title: "무오차 손익 흐름: 3분기 NT$1.49T 매출은 어떻게 51.1% 순이익률을 만들어내는가?",
        stance: "HPC 단독으로 NT$1.02T(비중 68%)를 창출하며 매출원가 33.6%, 판관·연구비 7.8%에 그쳐 글로벌 제조업 사상 유례없는 영업이익률 58.7% 달성",
        summary:
          "2026년 3분기 Form 6-K 손익계산서를 4단계 무오차 흐름으로 분해하면, 3대 응용처 매출이 NT$1,494.24B($46.72B)로 정확히 합산된다. 매출원가 NT$501.86B(감가상각 NT$220.2B 포함)과 순영업비용 NT$115.93B를 차감한 영업이익은 NT$876.45B(영업이익률 58.7%)이며, 막대한 현금에서 발생한 이자수익 NT$34.59B가 법인세 부담을 덜어 최종 순이익 NT$763.06B(순이익률 51.1%, EPS NT$29.43 / $4.60 ADR)를 달성했다.",
        sankey: {
          caption: "TSMC 2026년 3분기 응용처 → 매출 → 원가/비용/영업이익 → 순세금·순이익 흐름 (단위: NT$B)",
          nodes: [
            { id: "hpc", label: "HPC (AI 연산)", value: 1016.08, display: "NT$1,016.1B", sublabel: "68.0% · 전분기 대비 +22%", column: 0, tone: "profit" },
            { id: "phone", label: "스마트폰 SoC", value: 313.79, display: "NT$313.8B", sublabel: "21.0% · 전분기 대비 +10%", column: 0, tone: "core" },
            { id: "other_p", label: "차량용 / IoT / 기타", value: 164.37, display: "NT$164.4B", sublabel: "11.0% · 차량용 +23%", column: 0, tone: "neutral" },
            { id: "rev", label: "연결 총매출", value: 1494.24, display: "NT$1,494.24B", sublabel: "$46.72B · 전년 대비 +50.9%", column: 1, tone: "core" },
            { id: "cogs", label: "매출원가", value: 501.86, display: "NT$501.86B", sublabel: "33.6% · 감가상각 220.2B", column: 2, tone: "cost" },
            { id: "opex", label: "순영업비용", value: 115.93, display: "NT$115.93B", sublabel: "7.8% · R&D 89.0B / 판관 27.0B", column: 2, tone: "cost" },
            { id: "op", label: "영업이익", value: 876.45, display: "NT$876.45B", sublabel: "영업이익률 58.7% · 매출총이익률 66.4%", column: 2, tone: "profit" },
            { id: "tax_net", label: "순세금 (세금 − 이자수익)", value: 113.39, display: "NT$113.39B", sublabel: "법인세 148.0B − 영업외 34.6B", column: 3, tone: "cost" },
            { id: "ni", label: "최종 순이익", value: 763.06, display: "NT$763.06B", sublabel: "순이익률 51.1% · 전년 대비 +68.7%", column: 3, tone: "profit" },
          ],
          links: [
            { from: "hpc", to: "rev", value: 1016.08, tone: "profit" },
            { from: "phone", to: "rev", value: 313.79, tone: "core" },
            { from: "other_p", to: "rev", value: 164.37, tone: "neutral" },
            { from: "rev", to: "cogs", value: 501.86, tone: "cost" },
            { from: "rev", to: "opex", value: 115.93, tone: "cost" },
            { from: "rev", to: "op", value: 876.45, tone: "profit" },
            { from: "op", to: "tax_net", value: 113.39, tone: "cost" },
            { from: "op", to: "ni", value: 763.06, tone: "profit" },
          ],
          callout: {
            title: "실적 검증 주의: 2분기 VIS 지분 매각 일회성 평가이익 NT$63.2B 완전 제거 필수",
            body: "2026년 5월 TSMC는 관계사 VIS 지분 약 8.1%를 매각(지분율 27.1%→약 19%로 지분법 적용 제외)하며 일회성 영업외 평가이익 NT$63.2B($0.39/ADR)를 인식해 2분기 GAAP 순이익이 NT$706.56B(순이익률 55.6%)로 부풀려졌다. 이를 제외한 2분기 실질 핵심 순이익은 NT$643.36B($3.92/ADR)이며, 3분기 본업 순이익은 실제로 전분기 대비 +18.6% 급증했다.",
            tone: "warn",
          },
        },
        appendix: {
          title: "세부 대조: 3분기 Form 6-K 손익 검증, 2분기 VIS 제거 및 10~11월 매출 점검",
          intro: "NT$백만 단위 무오차 정밀 대조 내역:",
          items: [
            {
              label: "3분기 손익계산서 정밀 대조 (NT$M)",
              value: "1,494,243 → 763,058 (차이 0.00)",
              note: "매출 1,494,243 − 원가 501,864 = 매출총이익 992,379 (66.41%); − 영업비용 116,436(R&D 88,980 / 관리 22,964 / 마케팅 4,493) + 기타 503 = 영업이익 876,445 (58.65%); + 영업외 34,586 = 세전이익 911,031; − 법인세 147,973 (16.24%) = 순이익 763,058",
            },
            {
              label: "2026년 2분기 VIS 일회성 이익 제거",
              value: "706.56B − 63.20B = 643.36B",
              note: "2분기 공시 EPS NT$27.25($4.31/ADR)에서 VIS 평가이익 NT$2.44($0.39) 차감 = 핵심 EPS NT$24.81($3.92). 핵심 순이익률 50.6%가 3분기 51.1%와 자연스럽게 연결",
            },
            {
              label: "10~11월 공식 매출로 4분기 상회 확정",
              value: "11월 NT$561.91B (전년 대비 +63.5%)",
              note: "전월 대비 -4.3%, 1~11월 누적 NT$5,047.52B(+45.3%); 10+11월 합계 NT$1,148.80B = 4분기 중간값(NT$1,694.94B)의 67.8%로 상단 $54.3B 돌파 유력",
            },
            {
              label: "마케팅비 0.30% 및 지분 희석 제로",
              value: "마케팅 0.30% · 25.93B주 무희석",
              note: "절대 독점 제품이라 판촉비가 사실상 불필요하며, 장내 자사주 매입·소각으로 임직원 주식보상을 상쇄해 희석률 0.01% 미만 유지",
            },
          ],
        },
      },
    },

    // 3. Technology Node & Platform Mix Shift (chart: stacked)
    {
      id: "node-stacked",
      released: true,
      layout: "chart",
      chart: "stacked",
      source: "台积电 FY2025 Form 20-F、Q3 2026 Form 6-K 制程节点与平台拆分、2027E N2/CoWoS 扩产追踪",
      zh: {
        title: "产品升级图谱：AI 芯片占 68%，最新 2 纳米首季就卖破 8%",
        audioScript: [
          "看这张制程升级堆叠图，你能一眼看懂台积电为什么能越卖越贵。把二零二五年、二零二六年三季度和二零二七年预测放在一起对比，是一场教科书级的产品换代涨价。",
          "最赚钱的七纳米及以下先进制程，已经占到总收入的七成九，贡献了超过八成五的毛利。其中最新量产的二纳米工艺，每片晶圆报价高达三万美元，刚量产第一个季度就冲破了总营收的百分之八，相当于单季卖了三十七亿美元。",
          "往下看，三纳米持续满产，而五纳米的设备折旧已经快要提完了，正在变成纯印钞机。这三代顶尖工艺合起来撑起了近七成江山。",
          "客户格局也迎来了历史性交替：英伟达以大约两成二的营收占比，正式超越苹果，成为台积电的头号金主。这意味着台积电彻底告别了只靠手机换机周期吃饭的旧时代。",
        ],
        stance: "最赚钱的先进制程（7 纳米及以下）已占 79% 营收、贡献超 85% 毛利；2 纳米刚量产第一季就卖出约 37 亿美元，台积电彻底告别“只靠苹果手机吃饭”",
        summary:
          "把 2025 年、2026 Q3 和 2027 年预计的芯片制程占比铺开对比，就能看见一场史诗级涨价升级：最新 2 纳米芯片（每片晶圆约 3 万美元）在 Q3 刚量产就冲到 8% 营收，加上满产的 3 纳米（33%）和设备折旧快提完的 5 纳米印钞机（28%），三大顶尖工艺合计占 69%；下游应用里，AI 高性能计算从 58% 飙到 68%，英伟达（约 22%）历史性超过苹果成了台积电头号金主。",
        stackedChart: {
          caption: "台积电各代芯片工艺占晶圆总营收比例（%，100% 堆叠对比）",
          categories: ["2025年实际（先进占74%）", "2026年Q3（先进占79%）", "2027年预估（先进占84%）"],
          suffix: "%",
          asPercent: true,
          series: [
            { name: "2纳米 / 下一代 A16（3万美元+皇冠）", values: [0, 8, 20] },
            { name: "3纳米（全面满产）", values: [24, 33, 34] },
            { name: "5纳米（折旧出清印钞机）", values: [36, 28, 22] },
            { name: "7纳米（稳态现金流）", values: [14, 10, 8] },
            { name: "16纳米及以上（车规/成熟工艺）", values: [26, 21, 16] },
          ],
        },
        appendix: {
          title: "展开核对：下游应用占比、2026 季度增速与 AI 先进封装（CoWoS）四巨头配额",
          intro: "从下游客户结构、季度收入爬坡和先进封装产能三个维度核对：",
          items: [
            {
              label: "下游应用占比（2025年 → 2026 Q3）",
              value: "AI 高性能计算 58% → 68%（环比 +22%）",
              note: "智能手机 29% → 21%（环比 +10%）、物联网 5% → 4%、汽车 5% → 4%（+23%）、消费电子 1% → 1%、其他 2% → 2%（合计 100.0%）",
            },
            {
              label: "2026 年四个季度营收爬坡",
              value: "$359 亿 → $402 亿 → $467 亿 → $533 亿*",
              note: "前 9 个月累计 1,228.2 亿美元已经超过 2025 全年（1,224.2 亿）；毛利率全程稳在 66.2% / 67.7% / 66.4% / 66.0%（Q4 指引中枢）",
            },
            {
              label: "AI 先进封装 (CoWoS-L) 月产能与客户配额",
              value: "26 年底 12–13 万片 → 27 年底 17–20 万片/月",
              note: "估算份额：英伟达 50%–60%（下一代 Rubin 芯片）、博通 15%–20%（谷歌/Meta 定制芯片）、AMD 10%–13%、苹果/亚马逊等 12%–18%",
            },
            {
              label: "晶圆定价阶梯",
              value: "2纳米约 $3 万 / 下一代 A16 $3.3–3.5 万",
              note: "2 纳米比 3 纳米（$1.8 万–$2 万）直接暴涨 50%–66%；先进工艺每年常规涨价 5%–10% 且几乎不打折，先进封装涨价 10%–20%",
            },
          ],
        },
      },
      en: {
        title: "Node & Platform Shift: HPC Hits 68% & 2nm Clears 8% in Launch Quarter",
        stance: "Advanced nodes (≤7nm) climbed to 79% of wafer sales (>85% of gross profit), as N2 pulled ~$3.7B in its debut quarter and ended smartphone cyclicality",
        summary:
          "Stacking FY2025A, Q3 2026A, and FY2027E wafer mix to 100% captures an unprecedented pricing upgrade: N2 (Nanosheet GAA at ~$30,000/wafer) jumped to 8% in its very first volume quarter alongside fully loaded N3 (33%) and depreciated N5 (28%)—putting leading nodes at 69% of sales while HPC hit 68% and NVIDIA (~22%) overtook Apple as #1 customer.",
        stackedChart: {
          caption: "TSMC Wafer Revenue Mix by Technology Node (100% Zero-Diff: FY2025A → Q3 2026A → FY2027E)",
          categories: ["FY2025A (Adv. 74%)", "Q3 2026A (Adv. 79%)", "FY2027E (Adv. 84%)"],
          suffix: "%",
          asPercent: true,
          series: [
            { name: "2nm / A16 ($30k+ Crown)", values: [0, 8, 20] },
            { name: "3nm (N3E/N3P Full Load)", values: [24, 33, 34] },
            { name: "5nm (Depreciated Cash Cow)", values: [36, 28, 22] },
            { name: "7nm (Steady Cash Flow)", values: [14, 10, 8] },
            { name: "≥16nm (Auto/Specialty)", values: [26, 21, 16] },
          ],
        },
        appendix: {
          title: "Platform Mix (0.00 Diff), Q1–Q4E Revenue Ramp & CoWoS Customer Quotas",
          intro: "Cross-checking platform diversification, quarterly acceleration, and CoWoS-L allocation:",
          items: [
            {
              label: "Platform Mix (FY25 → Q3 26)",
              value: "HPC 58% → 68% (+22% QoQ)",
              note: "Smartphone 29% → 21% (+10% QoQ), IoT 5% → 4%, Auto 5% → 4% (+23% QoQ), DCE 1% → 1%, Others 2% → 2% (sums cleanly to 100.0%)",
            },
            {
              label: "2026 Q1–Q4E Acceleration",
              value: "$35.9B → $40.2B → $46.7B → $53.3B*",
              note: "9M 2026 ($122.82B) already topped full-year FY25 ($122.42B); GM held rock-steady at 66.2% / 67.7% / 66.4% / 66.0% (Q4 mid)",
            },
            {
              label: "CoWoS-L Capacity & Share",
              value: "120–130k (YE26) → 170–200k wpm (YE27)",
              note: "Estimated allocation: NVIDIA 50%–60% (Vera Rubin), Broadcom 15%–20% (TPU/MTIA), AMD 10%–13% (MI455X/Helios), Apple/AWS/others 12%–18%",
            },
            {
              label: "Node Pricing Ladder",
              value: "N2 ~$30k / A16 $33–35k",
              note: "N2 leaps +50%–66% over N3E ($18k–$20k), backed by 5%–10% annual advanced-node hikes and 10%–20% CoWoS-L increases",
            },
          ],
        },
      },
      ja: {
        title: "プロセス高度化推移：HPCが68%へ急拡大、最新2nmは量産初季で8%突破",
        stance: "高採算の先端プロセス（7nm以下）が売上高の79%・粗利益の85%超を占める構造へ。2nmは初季だけで約$3.7Bを売り上げ、スマホ依存サイクルを完全に脱却",
        summary:
          "2025年実績・2026年Q3・2027年予想のウェハ売上構成比を100%積み上げで並べると、歴史的な単価上昇シフトが浮かび上がる。最新2nm（Nanosheet GAA、約$30,000/枚）が量産初季で8%へ到達し、フル稼働の3nm（33%）と償却一巡の5nmキャッシュカウ（28%）を合わせた先端3世代で69%を占有。用途別でもHPCが58%から68%へ跳ね上がり、NVIDIA（約22%）がAppleを抜き筆頭顧客となった。",
        stackedChart: {
          caption: "TSMC プロセス世代別ウェハ売上構成比（100%積み上げ：FY2025A → Q3 2026A → FY2027E）",
          categories: ["FY2025A（先端74%）", "Q3 2026A（先端79%）", "FY2027E（先端84%）"],
          suffix: "%",
          asPercent: true,
          series: [
            { name: "2nm / A16（$30k+ 最高峰）", values: [0, 8, 20] },
            { name: "3nm（N3E/N3P フル稼働）", values: [24, 33, 34] },
            { name: "5nm（償却一巡の収益源）", values: [36, 28, 22] },
            { name: "7nm（安定キャッシュ創出）", values: [14, 10, 8] },
            { name: "16nm以上（車載・成熟世代）", values: [26, 21, 16] },
          ],
        },
        appendix: {
          title: "詳細検算：用途別構成比・2026年四半期推移・CoWoS-L顧客別割当",
          intro: "用途多角化、四半期売上加速、先端パッケージ能力の3軸チェック：",
          items: [
            {
              label: "用途別売上構成比（FY25 → Q3 26）",
              value: "HPC 58% → 68%（前四半期比 +22%）",
              note: "スマートフォン 29% → 21%（+10%）、IoT 5% → 4%、車載 5% → 4%（+23%）、DCE 1% → 1%、その他 2% → 2%（合計100.0%）",
            },
            {
              label: "2026年 Q1〜Q4E 売上高加速",
              value: "$35.9B → $40.2B → $46.7B → $53.3B*",
              note: "9カ月累計$122.82Bで早くもFY25通期（$122.42B）を超過。粗利率は66.2% / 67.7% / 66.4% / 66.0%（Q4中央値）と高水準維持",
            },
            {
              label: "CoWoS-L 月産能力と顧客配分",
              value: "26年末 120–130k → 27年末 170–200k枚/月",
              note: "推計配分：NVIDIA 50%–60%（Vera Rubin）、Broadcom 15%–20%（TPU/MTIA）、AMD 10%–13%（MI455X/Helios）、Apple/AWS等 12%–18%",
            },
            {
              label: "ウェハ単価ラダー",
              value: "N2 約$30k / A16 $33–35k",
              note: "N2はN3E（$18k–$20k）比で+50%〜66%の大幅値上げ。先端世代は年率5%〜10%、CoWoS-Lは10%〜20%の継続値上げが浸透",
            },
          ],
        },
      },
      ko: {
        title: "공정·플랫폼 믹스 전환: HPC 비중 68% 돌파 및 2nm 첫 분기 8% 안착",
        stance: "고수익 선단 공정(7nm 이하)이 웨이퍼 매출의 79%·매출총이익의 85% 이상을 차지하며, 2nm가 양산 첫 분기에 약 $3.7B를 기록해 스마트폰 사이클 의존에서 완전 탈피",
        summary:
          "FY2025A, 2026년 3분기, FY2027E 웨이퍼 매출 비중을 100% 누적 비교하면 전례 없는 단가 상향 사이클이 드러난다. 최신 N2(Nanosheet GAA, 웨이퍼당 약 $30,000)가 양산 첫 분기 만에 8%에 도달했고, 풀가동 중인 N3(33%)와 감가상각이 마무리된 N5 캐시카우(28%)를 합한 선단 3대 공정이 69%를 점유한다. 응용처별로는 HPC가 58%에서 68%로 치솟으며 NVIDIA(약 22%)가 Apple을 제치고 최대 고객으로 올라섰다.",
        stackedChart: {
          caption: "TSMC 공정 세대별 웨이퍼 매출 비중 (100% 누적: FY2025A → Q3 2026A → FY2027E)",
          categories: ["FY2025A (선단 74%)", "Q3 2026A (선단 79%)", "FY2027E (선단 84%)"],
          suffix: "%",
          asPercent: true,
          series: [
            { name: "2nm / A16 ($30k+ 최선단)", values: [0, 8, 20] },
            { name: "3nm (N3E/N3P 풀가동)", values: [24, 33, 34] },
            { name: "5nm (감가상각 완료 캐시카우)", values: [36, 28, 22] },
            { name: "7nm (안정적 현금흐름)", values: [14, 10, 8] },
            { name: "16nm 이상 (차량용/성숙 공정)", values: [26, 21, 16] },
          ],
        },
        appendix: {
          title: "세부 대조: 플랫폼 믹스, 2026년 분기 매출 가속 및 CoWoS-L 고객별 할당",
          intro: "응용처 다변화, 분기별 성장 가속, 첨단 패키징 캐파 3축 점검:",
          items: [
            {
              label: "응용처별 매출 비중 (FY25 → Q3 26)",
              value: "HPC 58% → 68% (전분기 대비 +22%)",
              note: "스마트폰 29% → 21%(+10%), IoT 5% → 4%, 차량용 5% → 4%(+23%), DCE 1% → 1%, 기타 2% → 2%(합계 100.0%)",
            },
            {
              label: "2026년 1~4분기 매출 가속",
              value: "$35.9B → $40.2B → $46.7B → $53.3B*",
              note: "3분기 누적($122.82B)이 이미 FY25 연간($122.42B)을 추월했으며, 매출총이익률은 66.2% / 67.7% / 66.4% / 66.0%(4분기 중간값)로 견고",
            },
            {
              label: "CoWoS-L 월 캐파 및 고객 배분",
              value: "26년 말 120–130k → 27년 말 170–200k장/월",
              note: "추정 배분: NVIDIA 50%–60%(Vera Rubin), Broadcom 15%–20%(TPU/MTIA), AMD 10%–13%(MI455X/Helios), Apple/AWS 등 12%–18%",
            },
            {
              label: "공정별 웨이퍼 단가 사다리",
              value: "N2 약 $30k / A16 $33–35k",
              note: "N2는 N3E($18k–$20k) 대비 +50%~66% 도약하며, 선단 공정 연 5%~10%·CoWoS-L 10%~20%의 구조적 가격 인상이 뒷받침",
            },
          ],
        },
      },
    },

    // 4. Global Semiconductor 6-Giant Valuation Scatter (chart: scatter)
    {
      id: "peer-scatter",
      released: true,
      layout: "chart",
      chart: "scatter",
      source: "TSMC / NVIDIA / Broadcom / ASML / AMD / Intel 2026 Q3/Q4 财报及 2026 年 12 月同步市场估值",
      zh: {
        title: "全球半导体六巨头同台对比：一眼看穿 30% 台海折价",
        audioScript: [
          "这一章的六巨头散点图，把光刻机霸主阿斯麦、芯片代工双雄和三大算力芯片设计厂放进同一个坐标系，横轴是明年远期市盈率，纵轴是最新毛利率。",
          "最刺眼的错配就在台积电身上：它的毛利率高达六十六点四，比光刻机绝对垄断者阿斯麦还高出整整十个百分点，净资产回报率超过四成，明年盈利增速还能达到三成五。",
          "可市场给欧洲阿斯麦二十一点四倍市盈率，却把台积电死死按在十四点六倍。这中间凭空少掉的将近三成估值，就是华尔街扣掉的台海地缘折价。",
          "买股票不是假装风险不存在，而是看这份风险有没有被过度定价。当绝对垄断的算力总厂被按周期股打七折卖的时候，赔率就已经倒向了耐心买家。",
        ],
        stance: "台积电毛利率（66.4%）比阿斯麦高 10 个百分点、净资产收益率 41% 且明年盈利增 +35%，市盈率却只有 14.6 倍——正落在“高壁垒便宜区”",
        summary:
          "把全球半导体产业链的六大巨头——光刻机霸主（阿斯麦）、芯片代工（台积电/英特尔）、AI 芯片设计（英伟达/博通/AMD）——按“2027 年远期市盈率（横轴）”和“最新毛利率（纵轴）”画在同一张图里，台积电被扣掉的 27%–34% 地缘折价一目了然：同样是绝对垄断，欧洲阿斯麦卖 21.4 倍，台积电被死死按在 14.6 倍。",
        scatterChart: {
          caption: "2026 年 12 月全球半导体六巨头对比：2027 年预期市盈率（横轴，倍）vs. 最新毛利率（纵轴，%，气泡越大市值越大）",
          xLabel: "2027 年预期市盈率 (倍)",
          xSuffix: "x",
          yLabel: "最新毛利率 (%)",
          ySuffix: "%",
          xMid: 20,
          yMid: 60,
          quadrants: [
            "高毛利高溢价区",
            "高壁垒便宜区（核心甜点区）",
            "低毛利低估值区",
            "低毛利高弹性区",
          ],
          points: [
            { label: "台积电 TSMC", x: 14.6, y: 66.4, size: 72, highlight: true, note: "市值 $17,380 亿（台股 14.0 倍 / $16,640 亿）· 净资产收益率约 41% · 隐含 27%–34% 台海折价" },
            { label: "英伟达 NVDA", x: 13.8, y: 74.9, size: 100, note: "市值 $32,120 亿 · 2028 年仅 9.6 倍 · 净资产收益率超 90% · 与台积电一荣俱荣" },
            { label: "博通 AVGO", x: 16.2, y: 72.6, size: 66, note: "市值 $15,600 亿 · 扣股权激励 17.6 倍 · Q4 AI 芯片 $223 亿 (+245%) · 无地缘折价" },
            { label: "阿斯麦 ASML", x: 21.4, y: 56.0, size: 38, note: "市值约 $5,080 亿 · 欧洲光刻机霸主，毛利比台积电低 10 个点却贵 6.8 倍" },
            { label: "AMD", x: 24.3, y: 56.0, size: 46, note: "市值 $7,180 亿（含权证 $8,550 亿 / 29 倍）· 盈利弹性大但有 3.2 亿权证稀释" },
            { label: "英特尔 INTC", x: 35.0, y: 43.0, size: 30, note: "市值约 $3,260 亿 · 远期 35–60 倍+ · 代工部门单季亏 18.5 亿，靠美国本土概念撑估值" },
          ],
        },
        appendix: {
          title: "展开核对：27%–34% 台海折价怎么算出来的，以及三档地缘压力测试",
          intro: "对照没有地缘折价的阿斯麦和博通（20–22 倍），14.6 倍相当于提前扣了 5,000–6,500 亿美元保险费：",
          items: [
            {
              label: "隐含台海风险折价率",
              value: "27.0% – 33.6%（约 $5,000–$6,500 亿）",
              note: "1 − (14.6 ÷ [20.0–22.0]) ≈ 27.0%–33.6%；外资持股同步降到约 68%（2005 年以来 21 年最低）",
            },
            {
              label: "压测一：中国大陆 5% 收入极端清零",
              value: "2027 年每股收益仅少 -$0.85~-$1.00 (约 4%)",
              note: "Q3 地区占比：北美 79%、亚太 10%、中国大陆仅 5%、日本 3%、欧非中东 3%；北美 AI 需求早已完全覆盖",
            },
            {
              label: "压测二：贸易摩擦或 25% 芯片关税",
              value: "毛利多降 1–2 个点 · 估值压到 11–12 倍",
              note: "芯片关税由英伟达、苹果等北美客户承担；如果情绪恐慌把股价砸到 $250–$275，反而是长线绝佳买点",
            },
            {
              label: "压测三：台海极端物理封锁（尾部黑天鹅）",
              value: "全球科技股蒸发 15 万亿美元+ 的系统性冲击",
              note: "未来 5 年 80% 以上最先进产能仍留在台湾；极端情况下只剩 15% 海外厂和 936 亿净现金，只能靠控制单股仓位上限来防",
            },
          ],
        },
      },
      en: {
        title: "Global Semi 6-Giant Scatter: Exposing the 30% Taiwan Strait Discount",
        stance: "With 66.4% gross margin (+10pct over ASML), 41% ROE, and +35% FY27E profit growth, TSM sits deep in the high-moat value pocket at 14.6x",
        summary:
          "Plotting the semiconductor chain—equipment (ASML), manufacturing (TSMC/Intel), and AI compute design (NVDA/AVGO/AMD)—by FY2027E P/E vs. latest gross margin exposes a 27%–34% geopolitical discount: both ASML and TSMC hold near-monopolies, yet European ASML trades at 21.4x while TSMC is capped at 14.6x.",
        scatterChart: {
          caption: "Dec 2026 Global Semi 6-Giants: FY2027E Forward P/E (x) vs. Latest Gross Margin (%, bubble = market cap)",
          xLabel: "FY2027E Forward P/E",
          xSuffix: "x",
          yLabel: "Latest Gross Margin",
          ySuffix: "%",
          xMid: 20,
          yMid: 60,
          quadrants: [
            "High Margin / Premium",
            "High Moat / Deep Value (Sweet Spot)",
            "Low Margin / Low Multiple",
            "Low Margin / Option Premium",
          ],
          points: [
            { label: "TSMC", x: 14.6, y: 66.4, size: 72, highlight: true, note: "$1,738B cap (TWSE 14.0x / $1,664B) · ~41% ROE · 27%–34% Strait discount" },
            { label: "NVDA", x: 13.8, y: 74.9, size: 100, note: "$3,212B cap · 9.6x FY28E · ~90%+ ROE · Governance discount; rises with TSMC" },
            { label: "AVGO", x: 16.2, y: 72.6, size: 66, note: "$1,560B cap · 17.6x incl. SBC · Q4 AI $22.3B (+245%) · No geo haircut" },
            { label: "ASML", x: 21.4, y: 56.0, size: 38, note: "~$508B cap · ~42%–55% ROE · Lower GM than TSMC yet +6.8x higher multiple" },
            { label: "AMD", x: 24.3, y: 56.0, size: 46, note: "$718B cap ($855B / 29x post-warrant) · High FY27E EPS beta with 320M warrants" },
            { label: "INTC", x: 35.0, y: 43.0, size: 30, note: "~$326B cap · 35x–60x+ fwd · Foundry loses $1.85B/q; US sovereignty option" },
          ],
        },
        appendix: {
          title: "Quantifying the Taiwan Strait Discount (27%–34%) & 3-Axis Stress Test",
          intro: "Benchmarked against a georisk-free 20.0x–22.0x fair multiple (ASML/AVGO), 14.6x deducts $500B–$650B upfront:",
          items: [
            {
              label: "Implied Taiwan Strait Haircut",
              value: "27.0% – 33.6% (~$500–650B)",
              note: "1 − (14.6x ÷ [20.0x–22.0x]) ≈ 27.0%–33.6%, echoed by foreign ownership hitting a 21-year low of ~68%",
            },
            {
              label: "Axis 1: China 5% Export Cut to Zero",
              value: "FY27E EPS Hit Only -$0.85–$1.00 (~4%)",
              note: "Q3 geo mix: North America 79%, APAC 10%, China 5%, Japan 3%, EMEA 3%; US AI demand easily absorbs any China restriction",
            },
            {
              label: "Axis 2: Gray-Zone Friction / 25% Tariff",
              value: "-1–2pct Extra GM · Multiple 11–12x",
              note: "US customers (NVDA/AAPL) absorb chip tariffs; fear-driven pullbacks to $250–$275 represent long-term buying zones",
            },
            {
              label: "Axis 3: Physical Strait Blockade (Tail)",
              value: "$15T+ Global Tech Systemic Shock",
              note: ">80% of N2/A16/CoWoS stays in Taiwan over 5 years; only ~15% overseas fabs + $93.6B net cash remain—manage solely via position cap",
            },
          ],
        },
      },
      ja: {
        title: "世界半導体6強バリュエーション比較：30%の台湾海峡ディスカウントを可視化",
        stance: "粗利率66.4%（ASML比+10pt）・ROE 41%・2027年増益率+35%でありながら予想PER 14.6倍——TSMCは「高参入障壁・割安ゾーン」の最深部に位置",
        summary:
          "半導体サプライチェーン6強——露光装置（ASML）、受託製造（TSMC/Intel）、AIチップ設計（NVDA/AVGO/AMD）——を「2027年予想PER（横軸）」と「直近粗利率（縦軸）」でマッピングすると、27%〜34%の地政学ディスカウントが一目瞭然となる。同じく独占的地位を握る欧州ASMLが21.4倍で評価される一方、TSMCは14.6倍に抑え込まれている。",
        scatterChart: {
          caption: "2026年12月 世界半導体6強比較：2027年予想PER（倍）vs 直近粗利率（%、バブル径＝時価総額）",
          xLabel: "2027年予想PER (倍)",
          xSuffix: "x",
          yLabel: "直近粗利率 (%)",
          ySuffix: "%",
          xMid: 20,
          yMid: 60,
          quadrants: [
            "高粗利・プレミアム圏",
            "高参入障壁・割安圏（中核スイートスポット）",
            "低粗利・低倍率圏",
            "低粗利・オプション期待圏",
          ],
          points: [
            { label: "TSMC", x: 14.6, y: 66.4, size: 72, highlight: true, note: "時価総額$1,738B（台湾株14.0倍 / $1,664B）· ROE約41% · 27%–34%台湾海峡ディスカウント" },
            { label: "NVDA", x: 13.8, y: 74.9, size: 100, note: "時価総額$3,212B · FY28E 9.6倍 · ROE 90%超 · ガバナンス割引あるもTSMCと一蓮托生" },
            { label: "AVGO", x: 16.2, y: 72.6, size: 66, note: "時価総額$1,560B · SBC控除後17.6倍 · Q4 AI売上$22.3B (+245%) · 地政学割引なし" },
            { label: "ASML", x: 21.4, y: 56.0, size: 38, note: "時価総額約$508B · ROE約42%–55% · 粗利率はTSMCより10pt低いのにPERは+6.8倍割高" },
            { label: "AMD", x: 24.3, y: 56.0, size: 46, note: "時価総額$718B（ワラント込み$855B / 29倍）· 業績弾性は高いが3.2億株ワラント希薄化" },
            { label: "INTC", x: 35.0, y: 43.0, size: 30, note: "時価総額約$326B · 先行35–60倍+ · ファウンドリ四半期赤字$1.85B、米国国策オプション頼み" },
          ],
        },
        appendix: {
          title: "詳細検算：台湾海峡ディスカウント（27%〜34%）の算出と3段階ストレステスト",
          intro: "地政学割引のないASML・AVGO（適正20.0〜22.0倍）と比べると、14.6倍は$500B〜$650Bの保険料を先払い済み：",
          items: [
            {
              label: "織り込み済み台湾海峡ディスカウント",
              value: "27.0% – 33.6%（約$500–650B）",
              note: "1 − (14.6 ÷ [20.0–22.0]) ≈ 27.0%–33.6%。外国人持ち株比率も2005年以来21年ぶり低水準（約68%）へ低下",
            },
            {
              label: "ストレステスト①：中国本土5%売上の完全消失",
              value: "2027年EPS影響は-$0.85〜-$1.00（約4%）のみ",
              note: "Q3地域別比率：北米79%、アジア太平洋10%、中国本土5%、日本3%、EMEA 3%。北米AI需要で容易に吸収可能",
            },
            {
              label: "ストレステスト②：グレーゾーン摩擦・25%半導体関税",
              value: "粗利率-1〜2pt追加圧迫 · PER 11〜12倍",
              note: "関税負担はNVDAやAppleら北米顧客側が吸収。パニック売りによる$250〜$275への下落は長期の絶好の買い場",
            },
            {
              label: "ストレステスト③：台湾海峡の物理的封鎖（テールリスク）",
              value: "世界テック株$15T超消失のシステミック危機",
              note: "今後5年も最先端能力の80%超は台湾に残留。最悪時は海外15%＋ネットキャッシュ$93.6Bのみ残存——単一銘柄の組入上限管理で対処",
            },
          ],
        },
      },
      ko: {
        title: "글로벌 반도체 6대 거인 밸류에이션 비교: 30% 대만해협 할인의 민낯",
        stance: "매출총이익률 66.4%(ASML 대비 +10%p)·ROE 41%·2027년 이익성장률 +35%에도 선행 PER 14.6배—TSMC는 '고해자 저평가 핵심 구간'에 위치",
        summary:
          "장비(ASML), 파운드리(TSMC/Intel), AI 칩 설계(NVDA/AVGO/AMD) 등 글로벌 반도체 6대 거인을 '2027년 선행 PER(가로축)'과 '최근 매출총이익률(세로축)' 평면에 배치하면 27%~34%의 지정학 할인이 선명하게 드러난다. 동일한 독점 지위를 가진 유럽 ASML은 21.4배를 받는 반면 TSMC는 14.6배에 묶여 있다.",
        scatterChart: {
          caption: "2026년 12월 글로벌 반도체 6대 거인: 2027년 선행 PER(배) vs 최근 매출총이익률(%, 버블 크기 = 시가총액)",
          xLabel: "2027년 선행 PER (배)",
          xSuffix: "x",
          yLabel: "최근 매출총이익률 (%)",
          ySuffix: "%",
          xMid: 20,
          yMid: 60,
          quadrants: [
            "고마진·프리미엄 구간",
            "고해자·저평가 구간 (핵심 스위트스팟)",
            "저마진·저밸류 구간",
            "저마진·옵션 프리미엄 구간",
          ],
          points: [
            { label: "TSMC", x: 14.6, y: 66.4, size: 72, highlight: true, note: "시총 $1,738B(대만 본주 14.0배 / $1,664B) · ROE 약 41% · 대만해협 할인 27%~34%" },
            { label: "NVDA", x: 13.8, y: 74.9, size: 100, note: "시총 $3,212B · FY28E 9.6배 · ROE 90%+ · 거버넌스 할인 존재하나 TSMC와 동반 성장" },
            { label: "AVGO", x: 16.2, y: 72.6, size: 66, note: "시총 $1,560B · SBC 포함 17.6배 · 4분기 AI $22.3B (+245%) · 지정학 할인 없음" },
            { label: "ASML", x: 21.4, y: 56.0, size: 38, note: "시총 약 $508B · ROE 약 42%~55% · 마진은 TSMC보다 10%p 낮은데 PER은 +6.8배 고평가" },
            { label: "AMD", x: 24.3, y: 56.0, size: 46, note: "시총 $718B(워런트 포함 $855B / 29배) · 실적 탄력성 높으나 320M 워런트 희석 부담" },
            { label: "INTC", x: 35.0, y: 43.0, size: 30, note: "시총 약 $326B · 선행 35~60배+ · 파운드리 분기 적자 $1.85B, 미국 자국 공급망 옵션 프리미엄" },
          ],
        },
        appendix: {
          title: "세부 대조: 대만해협 할인율(27%~34%) 산출 근거 및 3단계 지정학 스트레스 테스트",
          intro: "지정학 할인이 없는 ASML·AVGO(적정 20.0~22.0배) 대비 14.6배는 $500B~$650B의 보험료를 선차감한 수준이다:",
          items: [
            {
              label: "내재 대만해협 지정학 할인율",
              value: "27.0% – 33.6% (약 $500–650B)",
              note: "1 − (14.6 ÷ [20.0–22.0]) ≈ 27.0%–33.6%. 외국인 지분율도 2005년 이후 21년 최저치(약 68%)로 동반 하락",
            },
            {
              label: "테스트 1: 중국 본토 매출 5% 완전 증발",
              value: "2027년 EPS 타격 -$0.85~-$1.00 (약 4%)에 불과",
              note: "3분기 지역 비중: 북미 79%, 아태 10%, 중국 5%, 일본 3%, EMEA 3%. 북미 AI 수요가 규제 공백을 완전히 대체",
            },
            {
              label: "테스트 2: 회색지대 마찰 및 25% 반도체 관세",
              value: "마진 -1~2%p 추가 압박 · PER 11~12배",
              note: "관세 부담은 NVDA·Apple 등 북미 고객사가 흡수. 심리적 공포로 $250~$275까지 급락 시 장기 매수 기회",
            },
            {
              label: "테스트 3: 대만해협 물리적 봉쇄 (극단적 테일 리스크)",
              value: "글로벌 테크 시총 $15T+ 증발하는 시스템 충격",
              note: "향후 5년간 N2/A16/CoWoS의 80% 이상이 대만에 잔류. 최악의 경우 해외 15% + 순현금 $93.6B만 남으므로 단일 종목 비중 상한으로만 관리",
            },
          ],
        },
      },
    },

    // 5. Gross Margin Battle Bridge (bridge)
    {
      id: "margin-bridge",
      released: true,
      layout: "bridge",
      source: "台积电 Q3 2026 业绩电话会（CFO 黄仁昭海外厂 3–4pct 稀释与电价指引）及 FY2027E 基准毛利率模型",
      zh: {
        title: "毛利率拆解桥：海外建厂贵、台湾电价涨，为什么毛利率还能稳守 64.5%？",
        audioScript: [
          "空头最喜欢拿两件事吓唬人：美国和日本建厂太贵，会拖累毛利率三到四个百分点；台湾电价翻倍，再拖累一个百分点。他们据此推论，台积电毛利率迟早跌回五成五。",
          "但屏幕上这张毛利率拆解桥，把账一笔一笔算清楚了。海外厂拖累扩大，并不是因为工厂越管越差，而是海外产能规模越建越大、占比升到一成半到两成后的自然权重效应。",
          "更重要的是，台积电手里握着两张提价王牌：二纳米新品的代差溢价，加上美国本土产能的地域加价，合计能拉回二点六个百分点的毛利。",
          "一加一减算下来，二零二七年台积电毛利率依然能稳稳守在六十四点五左右，比管理层早年定下的五成三保守底线足足高出十一个半百分点。",
        ],
        stance: "海外工厂对毛利的拖累扩大，不是因为越做越差，而是海外厂越建越大、占比升到 15%–20% 后的“权重效应”；2 纳米和美国加价足以稳守 64.5%",
        summary:
          "看空者最爱拿“海外厂拖累 3–4 个百分点 + 台湾电价翻倍拖累 1 个百分点”吓唬人，说台积电毛利率会跌回 55%。下面这张拆解图把 2026 Q3 的 66.4% 一步步推算到 2027 年的 64.5%：靠新品提价和地域加价（+2.6 个百分点）吸收大半成本压力，仍比管理层早年说的 53% 保守底线高出 11.5 个百分点。",
        bridge: {
          caption: "台积电毛利率变化拆解：2026 Q3 实际（66.4%）→ 2027 年基准预期（64.5%，严丝合缝对账）",
          steps: [
            {
              label: "1. 2026 Q3 实际毛利率起点",
              value: 664,
              kind: "base",
              display: "66.4%",
              note: "2 纳米刚开始量产仅微降 1.3 个百分点；3 纳米、5 纳米满负荷生产打下历史超高起点。",
            },
            {
              label: "2. + 2 纳米（$3万/片）与先进封装提价",
              value: 16,
              kind: "add",
              display: "+1.6个点",
              note: "2 纳米（每片 3 万美元+，比 3 纳米贵 50%–66%）占比冲向 20%，叠加先进芯片每年涨价 5%–10% 和先进封装涨价 10%–20%。",
            },
            {
              label: "3. + 5 纳米折旧结束与美国本土加价",
              value: 10,
              kind: "add",
              display: "+1.0个点",
              note: "5 纳米老产线折旧高峰已过、纯赚现金；同时对要求“美国制造”的亚利桑那客户加收 15%–30% 地域溢价。",
            },
            {
              label: "4. − 海外三座工厂权重放大拖累",
              value: -35,
              kind: "sub",
              display: "-3.5个点",
              note: "管理层指引拖累从初期 2–3 个点扩到中后期 3–4 个点（取中值 -3.5）：本质是海外营收占比从约 6% 升到 15%–20% 拉低了平均值。",
            },
            {
              label: "5. − 台湾电价翻倍与新设备折旧",
              value: -10,
              kind: "sub",
              display: "-1.0个点",
              note: "台湾工业电价多轮上调拖累 ≥1.0 个点，加上 2027 年 800 亿美元买的新机器陆续开始计提折旧。",
            },
            {
              label: "= 2027 年基准常态毛利率",
              value: 645,
              kind: "total",
              display: "64.5%",
              note: "精确算平：66.4 + 1.6 + 1.0 − 3.5 − 1.0 = 64.5%（比管理层保守底线 53% 高出 11.5 个百分点，2028 年仍稳守 63.0%）。",
            },
          ],
        },
        formula: {
          title: "为什么海外厂越做越好，对总毛利率的拖累反而变大？（权重算术真相）",
          expression: "海外毛利拖累 ≈ 海外收入占比 (17%) × (海外厂毛利率 45% − 台湾本土 68%) ≈ -3.9个百分点",
          variables: [
            { symbol: "6% → 17%", meaning: "2026 到 2029 年海外三座工厂占总收入的权重扩大近 3 倍，这是拖累从 2–3 个点升到 3–4 个点的数学原因" },
            { symbol: "+1% 美元", meaning: "台积电 98% 收入收美元、大部分成本花台币：美元每升值 1%，毛利率直接多赚约 +0.4 个点（12 月汇率 33.03 是大利好）" },
            { symbol: "+10% 成本", meaning: "即便光刻机、电价、硅片全线涨价 10%，静态也只抬高总成本 3.3 个点，芯片涨价 4%–5% 就能 100% 赚回来" },
          ],
        },
        deepDives: [
          {
            tag: "毛利拆解",
            prompt: "海外建厂贵、台湾又涨电价，为什么台积电毛利率还能稳在 64.5%？",
            summary: "核心结论：海外厂拖累变大只是因为收入占比从 6% 涨到近 17% 的算术结果，不是良率崩了；靠 2 纳米和先进封装涨价，台积电轻松对冲掉绝大部分成本上涨。",
            points: [
              {
                label: "拖累变大的真相：不是厂变差，是海外盘子变大",
                value: "海外占比 6% → 15%–20%（拖累 -3.5 个百分点）",
                text: "美国和日本厂毛利率约 45%，比台湾本土 68% 低一截；随着海外三座厂陆续量产，占比扩大近 3 倍，自然把综合毛利率往下拉 3.5 个百分点。",
              },
              {
                label: "涨价和老厂回血：轻松补回 +2.6 个百分点",
                value: "2 纳米每片 $3 万 · 美国厂加价 15%–30%",
                text: "2 纳米芯片和先进封装全线涨价贡献 +1.6 个百分点，加上 5 纳米老设备折旧期满、美国厂向客户收“本土制造溢价”再补回 +1.0 个百分点。",
              },
              {
                label: "电价与汇率防线：涨价 4%–5% 就能全额转嫁",
                value: "美元涨 1% → 毛利 +0.4 个百分点",
                text: "就算光刻机、硅片和台湾电价全线涨 10%，静态只抬高总成本 3.3 个百分点；台积电给芯片涨价 4%–5% 就能全赚回来，更何况 98% 收入收美元，强美元还是顺风。",
              },
            ],
            more: {
              buttonLabel: "继续深挖：66.4% 到 64.5% 毛利率逐项账本",
              title: "台积电 2026 Q3 到 2027 年毛利率稳态拆解",
              intro: "空头常把海外折旧和电价简单相加喊出毛利跌回 55%，但按真实权重加减后，稳态仍远高于管理层 53% 的长期底线：",
              items: [
                { label: "起点：2026 年 Q3 实际毛利率", value: "66.4%", note: "AI 芯片满载与高阶封装推动创纪录高点" },
                { label: "加分项：2 纳米与先进封装涨价", value: "+1.6 个百分点", note: "2 纳米定格 $3 万/片，CoWoS-L 封装紧缺持续提价" },
                { label: "加分项：5 纳米折旧期满 + 海外加价", value: "+1.0 个百分点", note: "老产线变纯利，亚利桑那厂对美系客户收取 15%–30% 区域溢价" },
                { label: "减分项：海外厂收入占比扩大", value: "-3.5 个百分点", note: "海外占比从 6% 升至 15%–20%，拉低综合权重" },
                { label: "减分项：台湾电价与 800 亿美元扩产折旧", value: "-1.0 个百分点", note: "电价翻倍与新设备陆续转固的常态成本抬升" },
                { label: "终点：2027 年中性稳态毛利率", value: "64.5%", note: "依然高出管理层保守长期底线（53%）足足 11.5 个百分点" },
              ],
            },
          },
        ],
      },
      en: {
        title: "Gross Margin Bridge: How Pricing Power Anchors 64.5% Against Overseas Drag",
        stance: "Widening overseas dilution reflects mix weighting (15%–20% share), not failing yields—N2 & regional pricing hold normal GM at 64.5%",
        summary:
          "Bears add 3–4pct overseas fab dilution and 1pct Taiwan power inflation to argue margins will slide back to 55%. This zero-diff bridge walks Q3 2026's 66.4% base step-by-step to our 64.5% FY2027E Base norm—still +11.5pct above management's conservative 53% long-term floor.",
        bridge: {
          caption: "Zero-Diff Gross Margin Bridge: Q3 2026A (66.4%) → FY2027E Base Norm (64.5%, exact 0.1pct integer units)",
          steps: [
            {
              label: "1. Q3 2026 Actual GM Base",
              value: 664,
              kind: "base",
              display: "66.4%",
              note: "N2 initial ramp trimmed only 1.3pct QoQ; full N3/N5 utilization sets an unprecedented starting base.",
            },
            {
              label: "2. + N2 ($30k) & CoWoS-L Pricing",
              value: 16,
              kind: "add",
              display: "+1.6pct",
              note: "N2 ($30,000+/wafer, +50%–66% vs. N3) scales toward 20% mix alongside 5%–10% annual node hikes and 10%–20% CoWoS-L increases.",
            },
            {
              label: "3. + N5 Roll-Off & Geo Pricing",
              value: 10,
              kind: "add",
              display: "+1.0pct",
              note: "Peak N5 depreciation rolls off while 'Geographic Value Pricing' charges +15%–30% regional premiums for Arizona Made-in-USA wafers.",
            },
            {
              label: "4. − Overseas Mix-Weighting Drag",
              value: -35,
              kind: "sub",
              display: "-3.5pct",
              note: "Management guides dilution from 2–3pct to 3–4pct (-3.5pct mid) as overseas share rises from ~6% to ~15%–20% of revenue.",
            },
            {
              label: "5. − Taiwan Power & CapEx D&A",
              value: -10,
              kind: "sub",
              display: "-1.0pct",
              note: "Doubled Taipower industrial tariffs exert ≥1.0pct drag alongside rising depreciation from 2027E's $80B CapEx wave.",
            },
            {
              label: "= FY2027E Base Normal GM",
              value: 645,
              kind: "total",
              display: "64.5%",
              note: "Exact zero-diff: 66.4 + 1.6 + 1.0 − 3.5 − 1.0 = 64.5% (+11.5pct above the 53% floor; FY28E holds 63.0%).",
            },
          ],
        },
        formula: {
          title: "Why Dilution Widens Even as Overseas Yields Improve (Mix-Weighting Math)",
          expression: "Consolidated Drag ≈ Overseas Share (17%) × (Overseas GM 45% − Taiwan GM 68%) ≈ -3.9pct",
          variables: [
            { symbol: "6% → 17%", meaning: "Tripling overseas revenue weight from 2026 to 2029 mathematically widens consolidated drag from 2–3pct to 3–4pct" },
            { symbol: "+1% USD", meaning: "98% USD sales vs. TWD cost base: each +1% USD rise lifts GM by ~+0.4pct (Dec FX 33.03 is a clear Q4 tailwind)" },
            { symbol: "+10% Costs", meaning: "A 10% across-the-board hike in EUV/power/wafers lifts total cost only 3.3pct—100% offset by a 4%–5% wafer price hike" },
          ],
        },
      },
      ja: {
        title: "粗利率ブリッジ：海外工場コストと台湾電力高騰下でも64.5%を守れる理由",
        stance: "海外拠点の粗利希薄化拡大は歩留まり悪化ではなく、海外売上構成比が15%〜20%へ拡大する「ウェイト効果」——N2と地域別値上げが64.5%の定常水準を死守",
        summary:
          "弱気派は「海外工場3〜4pt希薄化＋台湾電力倍増1pt」を足し合わせ、粗利率の55%回帰を主張する。本ブリッジは2026年Q3実績66.4%から2027年基本予想64.5%への推移を0.1pt単位で完全突合——経営陣の保守的下限53%を依然+11.5pt上回る収益構造を実証する。",
        bridge: {
          caption: "粗利率ゼロ差額ブリッジ：2026年Q3実績（66.4%）→ 2027年基本予想（64.5%、0.1pt単位で完全一致）",
          steps: [
            {
              label: "1. 2026年Q3 実績粗利率（起点）",
              value: 664,
              kind: "base",
              display: "66.4%",
              note: "N2初期量産による押し下げは前四半期比1.3ptにとどまり、N3/N5フル稼働が歴史的な高起点を形成。",
            },
            {
              label: "2. + N2（$30k）およびCoWoS-L値上げ",
              value: 16,
              kind: "add",
              display: "+1.6pt",
              note: "N2（$30,000+/枚、N3比+50%〜66%）が構成比20%へ拡大し、先端世代年5%〜10%・CoWoS-L 10%〜20%の値上げが寄与。",
            },
            {
              label: "3. + N5償却一巡と米国製造プレミアム",
              value: 10,
              kind: "add",
              display: "+1.0pt",
              note: "N5の減価償却ピーク通過に加え、アリゾナ産ウェハへ+15%〜30%の「地域価値プレミアム」を課金。",
            },
            {
              label: "4. − 海外3拠点のウェイト拡大希薄化",
              value: -35,
              kind: "sub",
              display: "-3.5pt",
              note: "会社ガイダンスの希薄化幅が2〜3ptから3〜4pt（中央値-3.5pt）へ拡大。主因は海外売上比率の約6%→15%〜20%上昇。",
            },
            {
              label: "5. − 台湾電力料金倍増と新設備償却",
              value: -10,
              kind: "sub",
              display: "-1.0pt",
              note: "台湾電力の段階的値上げ（1.0pt以上の逆風）に加え、2027年$80B投資に伴う新規償却費が立ち上がる。",
            },
            {
              label: "= 2027年基本・定常粗利率",
              value: 645,
              kind: "total",
              display: "64.5%",
              note: "完全一致：66.4 + 1.6 + 1.0 − 3.5 − 1.0 = 64.5%（保守的下限53%比+11.5pt、2028年も63.0%を維持）。",
            },
          ],
        },
        formula: {
          title: "海外工場の採算が改善しても全社希薄化が広がる理由（加重平均の算数）",
          expression: "全社希薄化 ≈ 海外売上比率 (17%) × (海外粗利率 45% − 台湾粗利率 68%) ≈ -3.9pt",
          variables: [
            { symbol: "6% → 17%", meaning: "2026〜2029年に海外3拠点の売上ウェイトが約3倍へ増えるため、数学的に希薄化が2〜3ptから3〜4ptへ拡大" },
            { symbol: "+1% USD", meaning: "売上の98%がドル建て・大半のコストが台湾ドル建て。ドルが1%上昇するごとに粗利率が約+0.4pt改善（12月為替33.03は大きな追い風）" },
            { symbol: "+10% コスト", meaning: "EUV装置・電力・シリコンウェハが一律10%高騰しても総原価上昇は3.3ptのみ——ウェハ4%〜5%の値上げで100%相殺可能" },
          ],
        },
      },
      ko: {
        title: "매출총이익률 브리지: 해외 팹 비용과 전기료 급등 속에서도 64.5%를 지키는 이유",
        stance: "해외 팹 마진 희석 확대는 수율 부진이 아니라 해외 매출 비중이 15%~20%로 커지는 '가중치 효과'—N2와 지역 프리미엄 가격이 정상 마진 64.5%를 방어",
        summary:
          "약세론자들은 해외 팹 희석 3~4%p와 대만 전기료 인상 1%p를 더해 마진이 55%로 추락할 것이라 주장한다. 이 무오차 브리지는 2026년 3분기 실적 66.4%에서 2027년 기본 전망치 64.5%까지의 경로를 단계별로 분해하며, 경영진의 보수적 하단(53%)을 여전히 +11.5%p 상회하는 구조를 보여준다.",
        bridge: {
          caption: "무오차 매출총이익률 브리지: 2026년 3분기 실적(66.4%) → 2027년 기본 전망(64.5%, 0.1%p 단위 완전 일치)",
          steps: [
            {
              label: "1. 2026년 3분기 실제 매출총이익률 기준점",
              value: 664,
              kind: "base",
              display: "66.4%",
              note: "N2 초기 양산 부담은 전분기 대비 1.3%p에 그쳤으며, N3/N5 풀가동이 역대급 출발점을 구축.",
            },
            {
              label: "2. + N2 ($30k) 및 CoWoS-L 가격 인상",
              value: 16,
              kind: "add",
              display: "+1.6%p",
              note: "N2($30,000+/장, N3 대비 +50%~66%) 비중이 20%로 확대되고 선단 공정 연 5%~10%·CoWoS-L 10%~20% 인상이 가세.",
            },
            {
              label: "3. + N5 감가상각 종료 및 미국 현지 프리미엄",
              value: 10,
              kind: "add",
              display: "+1.0%p",
              note: "N5 구형 라인의 감가상각 피크가 지나고, 애리조나 미국산 웨이퍼에 +15%~30%의 '지역 가치 프리미엄'을 부과.",
            },
            {
              label: "4. − 해외 3대 팹 매출 가중치 확대 희석",
              value: -35,
              kind: "sub",
              display: "-3.5%p",
              note: "경영진 가이던스 희석 폭이 2~3%p에서 3~4%p(중간값 -3.5%p)로 확대. 본질은 해외 매출 비중의 6%→15%~20% 상승.",
            },
            {
              label: "5. − 대만 전력비 2배 인상 및 신규 감가상각",
              value: -10,
              kind: "sub",
              display: "-1.0%p",
              note: "대만 산업용 전기요금 단계적 인상(1.0%p 이상 부담)과 2027년 $80B 설비투자에 따른 감가상각 증가 반영.",
            },
            {
              label: "= 2027년 기본 정상 매출총이익률",
              value: 645,
              kind: "total",
              display: "64.5%",
              note: "무오차 합산: 66.4 + 1.6 + 1.0 − 3.5 − 1.0 = 64.5%(보수적 하단 53% 대비 +11.5%p, 2028년에도 63.0% 방어).",
            },
          ],
        },
        formula: {
          title: "해외 팹 수율이 개선돼도 전사 마진 희석이 커지는 이유 (가중평균 산술)",
          expression: "전사 마진 희석 ≈ 해외 매출 비중 (17%) × (해외 마진 45% − 대만 마진 68%) ≈ -3.9%p",
          variables: [
            { symbol: "6% → 17%", meaning: "2026~2029년 해외 3대 팹의 매출 비중이 약 3배로 확대되면서 수학적으로 희석 폭이 2~3%p에서 3~4%p로 확대" },
            { symbol: "+1% USD", meaning: "매출의 98%가 달러 결제·원가 대부분이 대만달러 구조: 달러 1% 강세마다 매출총이익률 약 +0.4%p 개선(12월 환율 33.03은 강력한 호재)" },
            { symbol: "+10% 원가", meaning: "EUV·전력·실리콘 웨이퍼 가격이 일괄 10% 올라도 총원가 상승은 3.3%p에 불과해 웨이퍼 4%~5% 인상으로 100% 상쇄 가능" },
          ],
        },
      },
    },

    // 6. Foundry Monopoly Moat vs Intel & Samsung (compare)
    {
      id: "foundry-compare",
      released: true,
      layout: "compare",
      source: "台积电 Q3 2026 业绩会、Counterpoint Research、Intel Q3 2026 10-Q 与三星 SF2 良率/报价追踪",
      zh: {
        title: "对手追得上吗？台积电 2 纳米 + 先进封装 vs. 英特尔与三星",
        audioScript: [
          "很多人会问：英特尔最新工艺良率爬上七成、还拿了五年外部大单，三星二纳米甚至喊出两万美元低价抢单，台积电的垄断是不是要松动了？",
          "算一笔芯片大厂的良率经济账，你就能看穿对手的天花板。对英伟达和苹果来说，晶圆报价便宜三成根本不划算，只要良率低十几个百分点，整颗顶级芯片报废带来的算力交付延迟，损失比省下的代工费大十倍。",
          "对手砸上千亿美元也追不上的，其实不是光刻机，而是三样东西：永远不和客户抢饭碗的纯代工信用、超高良品率的工艺诀窍，以及台湾两小时高铁圈里随叫随到的工程师集群。",
          "所以英特尔和三星最多能充当大客户用来压价的备选，或者接走部分非旗舰单子，短期内根本撼动不了台积电的顶级旗舰垄断。",
        ],
        stance: "对手砸上千亿美元也追不上的不是光刻机，而是“永不和客户抢饭碗 + 超高良品率 + 台湾两小时工程师集群”；英特尔和三星最多用来压价，抢不走旗舰大单",
        summary:
          "2026 年英特尔最先进工艺（18A）良率爬到 70% 并签下首张 5 年外部大单、三星 2 纳米（SF2）喊出 2 万美元低价拿下特斯拉 AI6 芯片，市场一度担心台积电垄断动摇。但只要算一笔大厂的“良率经济账”，就会明白对手的真实天花板在哪。",
        compare: {
          left: {
            name: "台积电双垄断王牌（2 纳米 + AI 先进封装 · 72%+ 份额）",
            lines: [
              "只做代工、永不和客户竞争：英伟达（约 22%）、苹果（16%–20%）、AMD、博通才敢提前 3 年把最核心的芯片图纸交给台积电一起打磨",
              "稳健赚钱路线：2 纳米用成熟光刻机率先量产、首季营收破 8%（约 3 万美元/片）；2027 年推下一代 A16（背面供电，$3.3–3.5 万/片），不瞎烧折旧且准时交货",
              "AI 先进封装 (CoWoS-L) 垄断 90%+ 顶级算力：月产能从 26 年底 12–13 万片冲向 27 年底 17–20 万片，只把低毛利环节外包出去",
              "十万工程师与台湾两小时产业圈：2026 年人均创收破 220 万美元、人均净利超 110 万美元；新竹到高雄两小时高铁圈 30 分钟解决良率故障，别国 15 年难复制",
              "AI 芯片大战稳赢的庄家：不管最后是英伟达显卡赢，还是博通、谷歌定制芯片赢，全都要找台积电代工缴过路费",
            ],
          },
          right: {
            name: "英特尔与三星二供追击（Intel 18A & 三星 SF2）",
            lines: [
              "英特尔代工仍在巨亏：18A 良率虽到 70% 并拿到首张外部长单，但 Q3 外部代工收入只占 6.1%（4.06 亿美元），代工部门单季仍巨亏 18.5 亿美元（2028 年才望止血）",
              "豪赌昂贵新设备 + 接封装溢单：下一代 14A 押注极贵的新光刻机推高折旧风险；低成本封装（EMIB-T）能承接台积电做不完的溢出单，但抢不走顶级 AI 主单",
              "三星靠 2 万美元低价流血抢单：良率约 60%、比台积电便宜三分之一拿下特斯拉 AI6，但三星自己也卖手机和芯片，顶级大厂始终防着它偷学技术",
              "大厂算透“良率总账”：一颗卖 4 万多美元的 AI 芯片或几千万颗苹果手机芯片，良率低 15% 造成的报废和延迟上市损失，远超每片晶圆省下的 1 万美元",
              "真实角色定位：英特尔和三星本质是云巨头用来“压制台积电别无限涨价的谈判筹码 + 接次旗舰溢单”——只有苹果/英伟达主力芯片真转单才算拉响警报",
            ],
          },
        },
        deepDives: [
          {
            tag: "护城河对比",
            prompt: "英特尔和三星也能买最贵的光刻机，为什么还是追不上台积电？",
            summary: "核心结论：对手买得到机器，但买不到“不和客户抢生意”的信任、顶级良率算出来的总账，以及台湾两小时高铁圈的极限人效。",
            points: [
              {
                label: "良率总账：省 1 万美元晶圆费，亏掉几百万芯片",
                value: "英特尔 ~70% · 三星 ~60% 良率",
                text: "三星把 2 纳米芯片压到 $2 万/片（比台积电便宜三分之一）抢下特斯拉 AI6，但对一颗卖 $4 万多的 AI 显卡或几千万部苹果手机来说，良率低 15 个百分点带来的报废和延期损失，远超每片省下的 $1 万。",
              },
              {
                label: "信任红线：纯代工绝不自己做芯片抢客户饭碗",
                value: "先进封装 CoWoS-L 份额 90%+",
                text: "英特尔和三星自己都卖芯片或手机，苹果、英伟达、AMD 永远防着核心设计泄密；台积电只代工不竞争，顺带把 2 纳米、A16 和 CoWoS-L 封装全套锁死。",
              },
              {
                label: "对手真实位置：大厂的“压价筹码”和“溢单备胎”",
                value: "英特尔代工单季亏 18.5 亿美元",
                text: "英特尔 Q3 外部代工收入只占 6.1%（4.06 亿美元），2028 年前难止血；两家目前只能接台积电做不完的次旗舰和低成本封装溢单，动摇不了旗舰主单。",
              },
            ],
            more: {
              buttonLabel: "继续深挖：三强代工硬指标对比",
              title: "台积电 vs 英特尔 18A vs 三星 SF2 核心硬账",
              intro: "判断台积电护城河有没有裂口，盯紧旗舰客户主力芯片是否转单即可：",
              items: [
                { label: "台积电 2 纳米 / A16 进度", value: "2 纳米已占 8% · A16 定价 $3.3–3.5 万", note: "2 纳米首季即贡献 8% 营收，CoWoS 月产能 2026 年底 12–13 万片、2027 年底冲 17–20 万片" },
                { label: "台积电集群人效", value: "人均创收 220 万美元 / 净利 110 万美元+", note: "台湾两小时工程师支援圈，海外建厂十年内难以复制" },
                { label: "英特尔 18A 现状", value: "良率 ~70% · 外部收入 4.06 亿美元", note: "外部代工仅占 6.1%，代工部单季亏损 18.5 亿美元，14A 押注高价新光刻机风险更大" },
                { label: "三星 SF2 现状", value: "良率 ~60% · $2 万/片流血价", note: "低价拿下特斯拉 AI6，但自有手机与 Exynos 芯片冲突让顶级大厂保持距离" },
              ],
            },
          },
        ],
      },
      en: {
        title: "Foundry Moat Showdown: TSMC N2/A16 + CoWoS-L vs. Intel 18A & Samsung SF2",
        stance: "Rivals can buy EUV tools, not pure-play trust, yield math, or Taiwan's 2-hour fab cluster—second sources cap pricing hikes but can't take flagships",
        summary:
          "With Intel 18A reaching 70% yield (and landing a first 5-year external 18A-P contract) and Samsung SF2 pitching $20,000 wafers to win Tesla AI6, investors ask if TSMC's monopoly is cracking. Unit-yield economics show exactly where TSMC's moat ends and dual-sourcing begins.",
        compare: {
          left: {
            name: "TSMC Dual Monopoly (N2 / A16 + CoWoS-L · 72%+ Share)",
            lines: [
              "Zero-conflict Pure-Play DNA: never competes with clients, letting NVIDIA (~22%), Apple (~16%–20%), AMD, and Broadcom co-design top-secret architectures 3 years ahead via DTCO",
              "Economics-first roadmap: N2 hit 8% of wafer revenue in Q3 2026 using mature Low-NA EUV + GAA (~$30k/wafer); A16 (Super Power Rail, $33k–$35k) arrives in 2027 without reckless depreciation",
              "CoWoS-L locks 90%+ of top AI packaging: reticle size scales 5.5x → 14x as capacity surges to 120–130k wpm (YE26) and 170–200k wpm (YE27), outsourcing only oS steps to Xintec/ASE",
              "Nighthawk engineering & Taiwan cluster: FY26E implies >$2.2M revenue and >$1.1M net profit per employee; Hsinchu/Tainan/Kaohsiung close yield bugs in 30 minutes—uncopyable in India/SEA for 15+ years",
              "House always wins across AI wars: whether NVIDIA GPUs, AMD MI455X, or Broadcom/Google TPUs win share, every winner pays TSMC's N2/N3/CoWoS toll",
            ],
          },
          right: {
            name: "US & Korea Second Sources (Intel 18A/EMIB-T & Samsung SF2)",
            lines: [
              "Intel Foundry still trapped in IDM losses: 18A reached ~70% yield with its first 5-year external 18A-P deal, yet Q3 external foundry sales were just 6.1% ($406M) amid a $1.85B quarterly loss (breakeven not before 2028)",
              "Intel 14A High-NA gamble & EMIB-T spillover: betting on pricey High-NA EUV from day one adds depreciation risk; lower-cost EMIB-T catches CoWoS overflow but doesn't displace flagship CoWoS-L",
              "Samsung SF2's $20,000 discount push: yields near ~60% at ~1/3 below N2 pricing won Tesla AI6, yet structural conflict with Samsung's own Exynos/mobile silicon keeps top fabless firms cautious",
              "Flagship yield math favors TSMC decisively: on a $40,000+ AI GPU or high-volume iPhone SoC, a 15pct yield gap destroys far more value in dead dies and launch delays than a $10,000 wafer discount saves",
              "True competitive boundary: Intel and Samsung serve as bargaining chips to limit endless hikes and absorb overflow—only a Tier-1 flagship defection triggers a moat Kill Switch",
            ],
          },
        },
      },
      ja: {
        title: "ファウンドリ参入障壁対決：TSMC N2/A16＋CoWoS-L vs Intel 18A・Samsung SF2",
        stance: "競合が巨額投資でEUV装置を買えても、「顧客と競合しない純粋専業の信頼・歩留まり経済学・台湾2時間エンジニア圏」は買えない——二番手は値上げ牽制止まり",
        summary:
          "2026年にIntel 18Aが歩留まり70%到達（初の5年外部大型契約獲得）、Samsung SF2が$20,000の低価格攻勢でTesla AI6を受注し、市場ではTSMC独占の揺らぎが議論された。だが先端チップの「歩留まり総コスト」を計算すれば、競合の現実的な上限は明確に見えてくる。",
        compare: {
          left: {
            name: "TSMCの二重独占（N2 / A16 ＋ CoWoS-L · シェア72%超）",
            lines: [
              "利益相反ゼロの純粋ファウンドリDNA：顧客と一切競合しないため、NVIDIA（約22%）・Apple（16%〜20%）・AMD・Broadcomが3年先の極秘設計図を託して共同最適化（DTCO）できる",
              "採算重視のロードマップ：2nmは熟成Low-NA EUV＋GAA（約$30k/枚）でQ3に売上8%突破、2027年は背面給電A16（$33k〜$35k）を投入し過度な償却負担を回避",
              "CoWoS-Lが最先端AIパッケージの90%超を独占：月産能力は26年末120〜130k枚→27年末170〜200k枚へ拡大、低粗利の後工程のみ外部委託",
              "ナイトホーク開発陣と台湾2時間産業クラスター：FY26Eは1人当たり売上$2.2M超・純利益$1.1M超、新竹〜高雄の高鉄圏で歩留まり異常を30分で収束——他国で15年再現不能",
              "AIチップ戦争の「胴元」構造：NVIDIA GPUが勝とうがAMD MI455XやBroadcom/Google TPUが伸びようが、勝者は全員TSMCへN2/N3/CoWoSの通行料を払う",
            ],
          },
          right: {
            name: "米韓二番手の追撃（Intel 18A/EMIB-T & Samsung SF2）",
            lines: [
              "Intel Foundryは依然IDM赤字の泥沼：18A歩留まり約70%・初の外部5年契約を獲得したが、Q3外部ファウンドリ売上は6.1%（$406M）にとどまり四半期赤字$1.85B（黒字化は2028年以降）",
              "Intel 14AのHigh-NA賭けとEMIB-T溢れ需要：初手から高額High-NA EUVを採用し償却リスク増大。低コストEMIB-TはCoWoSの溢れ案件を拾うが主力CoWoS-Lは奪えない",
              "Samsung SF2の$20,000出血値引き：歩留まり約60%・N2比約3分の1安でTesla AI6を獲得したが、自社Exynos・スマホ事業との構造的利益相反ゆえトップ顧客の警戒は解けず",
              "フラッグシップ歩留まりの冷徹な算数：単価$40,000超のAI GPUや数千万個規模のiPhone SoCでは、15ptの歩留まり差による不良ダイ・発売遅延損失がウェハ$10,000の値引きを遥かに上回る",
              "真の競争境界線：IntelとSamsungは「TSMCの無制限値上げを抑える交渉カード＋準主力案件の受け皿」——Tier-1主力チップの本格離脱がない限り独占は揺るがない",
            ],
          },
        },
      },
      ko: {
        title: "파운드리 해자 정면 대결: TSMC N2/A16 + CoWoS-L vs Intel 18A·삼성 SF2",
        stance: "경쟁사가 수십조 원을 들여 EUV 장비를 사들여도 '고객과 경쟁하지 않는 순수 파운드리 신뢰·수율 경제학·대만 2시간 엔지니어 클러스터'는 복제 불가—2벤더는 가격 견제에 그친다",
        summary:
          "2026년 Intel 18A가 수율 70%에 도달(첫 5년 외부 계약 수주)하고 삼성 SF2가 웨이퍼당 $20,000 저가 공세로 Tesla AI6를 수주하며 TSMC 독점 균열 우려가 제기됐다. 그러나 빅테크의 '수율 총비용'을 계산해보면 경쟁사의 실질적 한계가 명확히 드러난다.",
        compare: {
          left: {
            name: "TSMC 이중 독점 (N2 / A16 + CoWoS-L · 점유율 72%+)",
            lines: [
              "이해상충 제로의 순수 파운드리 DNA: 고객과 절대 경쟁하지 않기에 NVIDIA(약 22%)·Apple(16%~20%)·AMD·Broadcom이 3년 앞선 핵심 설계도를 맡기고 공동 최적화(DTCO)를 진행",
              "수익성 중심 로드맵: N2는 성숙 Low-NA EUV + GAA(약 $30k/장)로 3분기 매출 8% 돌파, 2027년 후면전력공급 A16($33k~$35k)을 무리한 감가상각 없이 정시 투입",
              "CoWoS-L이 최상위 AI 패키징 90%+ 장악: 월 캐파가 26년 말 120~130k장에서 27년 말 170~200k장으로 급증하며 저마진 후공정만 외주 처리",
              "나이트호크 엔지니어링과 대만 2시간 클러스터: FY26E 기준 1인당 매출 $2.2M+·순이익 $1.1M+, 신주~가오슝 고속철 생활권에서 30분 내 수율 이슈 해결—해외 15년 내 복제 불가",
              "AI 칩 전쟁의 절대 승자: NVIDIA GPU가 이기든 AMD MI455X나 Broadcom/Google TPU가 점유율을 늘리든 모든 승자가 TSMC에 N2/N3/CoWoS 통행세를 지불",
            ],
          },
          right: {
            name: "미·한 2벤더 추격 (Intel 18A/EMIB-T & 삼성 SF2)",
            lines: [
              "Intel Foundry의 대규모 적자 지속: 18A 수율 약 70% 및 첫 5년 외부 계약에도 3분기 외부 파운드리 매출은 6.1%($406M)에 불과하며 분기 적자 $1.85B 지속(손익분기점 2028년 이후)",
              "Intel 14A High-NA 도박 및 EMIB-T 낙수 물량: 초고가 High-NA EUV 선제 도입으로 감가상각 부담 가중; 저가 EMIB-T는 CoWoS 초과 물량만 흡수할 뿐 플래그십 대체 불가",
              "삼성 SF2의 $20,000 출혈 할인: 수율 약 60%·N2 대비 약 1/3 저렴한 단가로 Tesla AI6를 수주했으나, 자체 Exynos·스마트폰 사업과의 이해상충으로 최상위 팹리스의 경계심 잔존",
              "플래그십 수율 경제학의 압도적 격차: 칩당 $40,000+ AI GPU나 초대량 iPhone SoC에서는 15%p 수율 격차로 인한 불량 다이·출시 지연 손실이 웨이퍼 $10,000 절감을 압도",
              "실질적 경쟁 경계: Intel과 삼성은 TSMC의 가격 인상을 견제하는 협상 카드 및 차선 물량 소화용—Tier-1 주력 플래그십 이탈 전까지는 해자 훼손 없음",
            ],
          },
        },
      },
    },

    // 7. Global Fabs & CapEx Cycle Audit (sheet)
    {
      id: "overseas-sheet",
      released: true,
      layout: "sheet",
      source: "台积电 Fab 21 / JASM / ESMC 建厂进展、Q3 2026 Form 6-K 资产负债表与 FY2022–FY2028E 资本周期模型",
      zh: {
        title: "全球建厂账本与 800 亿美元扩产真相：钱花得多，但现金流反而井喷",
        audioScript: [
          "看这张全球建厂账本和七年资本开支周期表，里面藏着一个非常反直觉的真相：台积电花钱越来越多，自由现金流反而井喷了。",
          "二零二七年台积电的建厂支出预计冲到八百亿美元，听起来吓人，但你把它除以总营收就会发现，投资强度只有三成五不到，远低于二零二二年行业过热时将近四成八的危险水位。",
          "原因很简单，人工智能把收入盘子撑得比建厂速度还快。所以台积电不仅不缺钱，未来三年合计还能吐出超过两千零八十亿美元的自由现金流。",
          "真正需要提前盯防的暗礁在二零二八年：届时每年固定折旧将高达五百亿美元，如果遇到人工智能资本开支退潮、工厂开工率掉下来，固定折旧就会反噬利润率。",
        ],
        stance: "2027 年建厂支出虽冲到 800 亿美元，但只占总营收的 34.8%（远低于 2022 年过热时的 47.8%），不仅不会缺钱，未来 3 年自由现金流还要井喷超 2,080 亿美元",
        summary:
          "把台积电在美国、日本、德国建厂的成本账，和 2022–2028 年七年建厂支出周期放在同一张表里，一个反直觉的真相就浮现了：因为 AI 让营收涨得比建厂支出还快，投资强度牢牢守在 30%–35% 的健康区间，唯一需要提防的是 2028 年每年 500 亿美元固定折旧下的工厂开工率底线。",
        sheet: {
          caption: "台积电海外三座芯片厂成本账 & 2022–2028 年建厂支出与自由现金流周期（单位：亿美元）",
          kpis: [
            { label: "Q3 账面净现金", value: "$936 亿", note: "2.985 万亿台币 · 按现汇 $904 亿", tone: "good" },
            { label: "2026 年建厂支出", value: "$620 亿", note: "指引 $600–$640 亿 · 占营收 35.2%", tone: "good" },
            { label: "2027 年投资强度", value: "34.8%", note: "$800 亿 建厂支出 ÷ $2,300 亿 营收", tone: "good" },
            { label: "未来 3 年累计自由现金流", value: "$2,080 亿+", note: "$480 亿 → $650 亿 → $950 亿 连续井喷", tone: "good" },
          ],
          headers: ["规模 / 工艺进度", "成本溢价 / 投资强度", "毛利影响或现金流 （亿美元）", "战略价值与排雷结论"],
          rows: [
            {
              label: "一、全球三大海外芯片厂账本",
              rowKind: "section",
              cells: ["工艺与 2026 年底进度", "造价成本比台湾贵多少", "毛利影响与对冲", "股权、政府补贴与作用"],
            },
            {
              label: "美国亚利桑那厂 (Fab 21)",
              badge: "头号成本源",
              tone: "warn",
              indent: 1,
              cells: [
                { text: "4 纳米满产 · 3/2 纳米冲刺", status: "warn" },
                { text: "贵 +30% 至 +50%", tone: "bad", progress: 45, align: "right" },
                { text: "主要拖累源", delta: "美国制造加价+15~30%", deltaTone: "good" },
                "100% 独资；拿美国芯片法案补贴 + 25% 抵税，防关税的本土盾牌",
              ],
            },
            {
              label: "日本熊本厂 (JASM)",
              badge: "进展最快",
              tone: "good",
              indent: 1,
              cells: [
                { text: "12–28 纳米顺畅 · 6/7 纳米推进", status: "good" },
                { text: "贵 +10% 至 +15%", tone: "good", progress: 15, align: "right" },
                { text: "影响温和", delta: "良率接近台湾", deltaTone: "good" },
                "索尼/电装/丰田入股 + 日本政府巨额现金补贴，最快赚钱",
              ],
            },
            {
              label: "德国德累斯顿厂 (ESMC)",
              badge: "27年底起量",
              tone: "neutral",
              indent: 1,
              cells: [
                { text: "12–28 纳米车规/工业芯片", status: "neutral" },
                { text: "贵 +20% 至 +30%", tone: "warn", progress: 25, align: "right" },
                { text: "27–28 年体现", delta: "股东保底包销", deltaTone: "neutral" },
                "台积电占 70% + 博世/英飞凌/恩智浦各 10%，拿欧盟约 50% 补贴",
              ],
            },
            {
              label: "二、2022–2028 年建厂支出与现金流周期",
              rowKind: "section",
              cells: ["年营收 / 建厂支出 （亿美元）", "投资强度 (支出/营收)", "经营现金 / 自由现金 （亿美元）", "分红安全度与盯防点"],
            },
            {
              label: "2022 年（上轮过热峰值）",
              badge: "过热警示",
              tone: "bad",
              indent: 1,
              cells: [
                { text: "$759 亿 / $363 亿", align: "right" },
                { text: "47.8%", tone: "bad", progress: 48, align: "right" },
                { text: "$540 亿 / $177 亿", align: "right" },
                "当年扩厂太猛（年分红约 $95 亿），引发 2023 年全行业去库存阵痛",
              ],
            },
            {
              label: "2025 年（AI 全面起飞）",
              indent: 1,
              cells: [
                { text: "$1,224 亿 / $410 亿", align: "right" },
                { text: "33.5%", tone: "good", progress: 34, align: "right" },
                { text: "$725 亿 / $315 亿", align: "right" },
                "投资强度降了 14 个点，全年分红涨到约 $165 亿（约 NT$20/股）",
              ],
            },
            {
              label: "2026 年预估（含 Q3 实际）",
              badge: "现金井喷",
              tone: "good",
              indent: 1,
              cells: [
                { text: "$1,761 亿 / $620 亿", delta: "+43.9%", deltaTone: "good", align: "right" },
                { text: "35.2%", tone: "good", progress: 35, align: "right" },
                { text: "$1,100 亿 / $480 亿", sparkline: [17.7, 31.5, 48.0, 65.0, 95.0], tone: "good", align: "right" },
                "Q3 单季自由现金流飙到 $149 亿，季分红从 NT$7 跳涨到 NT$9（年化 NT$36）",
              ],
            },
            {
              label: "2027 年基准预估",
              badge: "不缺现金",
              tone: "info",
              rowKind: "subtotal",
              cells: [
                { text: "$2,300 亿 / $800 亿", delta: "+30.6%", deltaTone: "good", align: "right" },
                { text: "34.8%", tone: "highlight", progress: 35, align: "right" },
                { text: "$1,450 亿 / $650 亿", tone: "good", align: "right" },
                "就算砸 $800 亿 扩厂，自由现金流仍大涨；年分红约 $290 亿 仅占现金流 45%",
              ],
            },
            {
              label: "2028 年基准预估",
              badge: "盯紧折旧",
              tone: "good",
              rowKind: "total",
              cells: [
                { text: "$2,780 亿 / $850 亿", delta: "+20.9%", deltaTone: "good", align: "right" },
                { text: "30.6%", tone: "good", progress: 31, align: "right" },
                { text: "$1,800 亿 / $950 亿", tone: "highlight", align: "right" },
                "年分红约 $360 亿（NT$48/股）极稳，唯一要盯紧 $500 亿 年折旧下 80% 开工率",
              ],
            },
          ],
          callout: {
            title: "唯一必须盯紧的重资产暗雷：滞后到来的 5 年设备折旧",
            body: "2026 Q3 单季折旧费为 2,202 亿台币（年化约 276 亿美元）；随着今年 620 亿和明年 800 亿新设备陆续投产，2027–2028 年每年固定折旧将跳涨到 380–500 亿美元（每年多出 100 亿+ 固定成本）。只要 AI 需求保持 20%+ 增长就能轻松消化；但若 2028 年云大厂突然砍单导致工厂开工率跌破 80%，巨额折旧就会让利润明显承压。",
            tone: "warn",
          },
        },
        appendix: {
          title: "展开核对：Q3 现金流明细与 2025–2028 年核心盈利预测",
          intro: "账上现金、单季现金流及四年基准盈利预测核对：",
          items: [
            {
              label: "2026 Q3 现金与净现金",
              value: "现金 40,169.8 亿 − 债务 10,315.8 亿 = 29,854 亿 台币",
              note: "现金及理财共 4.017 万亿台币（1,260 亿美元）；净现金按 Q3 汇率（31.88）合 936 亿美元，按现汇（33.033）合 904 亿美元",
            },
            {
              label: "2026 Q3 单季自由现金流",
              value: "经营现金 9,197.7 亿 − 建厂 4,432.1 亿 = 4,765.6 亿 台币",
              note: "折合单季 149 亿美元自由现金流；当季现金分红 1,555.9 亿台币（49 亿美元）只占单季自由现金流的 32.6%，涨息空间很大",
            },
            {
              label: "2025–2028 年核心净利润预测",
              value: "25年 $546 亿 → 26年 $879 亿 → 27年 $1,175 亿 → 28年 $1,380 亿",
              note: "营业利润 $622 亿 → $1,030 亿 → $1,300 亿 → $1,529 亿（营业利润率 50.8% → 58.5% → 56.5% → 55.0%）；26 年已扣掉卖老股一次性收益",
            },
            {
              label: "2025–2028 年核心每份美股收益",
              value: "$10.65 → $16.95 → $22.66 → $26.61",
              note: "按 51.86 亿份零稀释美股 ADR 计算；现价 $335.10 对应 26 年 19.8 倍 / 27 年 14.8 倍 / 28 年 12.6 倍",
            },
          ],
        },
        deepDives: [
          {
            tag: "扩产周期",
            prompt: "一年豪砸 800 亿美元建厂买设备，为什么台积电手里的活钱反而越来越多？",
            summary: "核心结论：800 亿美元绝对值听着吓人，但占 2,300 亿美元营收的比例只有 34.8%，远比 2022 年泡沫期（47.8%）克制；真正要防的是两年后如果订单下滑带来的折旧惯性。",
            points: [
              {
                label: "强度其实在下降：赚钱速度跑赢花钱速度",
                value: "资本开支占比 34.8%（2022 年为 47.8%）",
                text: "2027 年营收冲向 2,300 亿美元，800 亿美元建厂预算只花掉三分之一出头，比上一轮过热周期温和得多，根本不是盲目烧钱。",
              },
              {
                label: "现金奶牛：三年攒下超 2,080 亿美元活钱",
                value: "自由现金流 480 亿 → 650 亿 → 950 亿美元",
                text: "扣光巨额建厂开支后，台积电自由现金流反而连年创新高，Q3 净现金达 904 亿美元（2.985 万亿台币），季度分红顺势从 7 台币提到 9 台币。",
              },
              {
                label: "唯一隐患：滞后五年的折旧账单",
                value: "年折旧或从 276 亿升至 380–500 亿美元",
                text: "晶圆厂设备按 5 年计提折旧。只要产能利用率稳在 80% 以上，折旧就毫无压力；万一 2028 年 AI 需求急刹车、利用率跌破 80%，这笔刚性折旧就会反咬利润。",
              },
            ],
            more: {
              buttonLabel: "继续深挖：扩产周期与现金家底",
              title: "台积电 2026–2028 年资本周期与分红账本",
              intro: "看懂重资产芯片厂，核心是对比“建厂花钱强度”和“折旧滞后节奏”：",
              items: [
                { label: "2027 年建厂预算强度", value: "800 亿 ÷ 2,300 亿 = 34.8%", note: "远低于 2022 年过热期的 47.8%，属于有单才扩的纪律性投入" },
                { label: "三年累计自由现金流", value: "2,080 亿美元以上", note: "2026 年 480 亿 → 2027 年 650 亿 → 2028 年 950 亿美元" },
                { label: "账上净现金家底", value: "2.985 万亿台币（约 904 亿美元）", note: "按 Q3 财报汇率折 936 亿美元，按最新汇率折 904 亿美元" },
                { label: "分红节奏升级", value: "季配 7 → 9 台币（年配 36 台币）", note: "扩产期照样大举提分红，证明现金流极度宽裕" },
                { label: "2027–2028 年折旧预警线", value: "年折旧 380–500 亿美元", note: "较当前年化 276 亿美元显著抬升，死盯产能利用率是否跌破 80%" },
              ],
            },
          },
        ],
      },
      en: {
        title: "Global Fabs & CapEx Cycle Audit: Overseas Economics × The $80B Myth",
        stance: "Even as FY27E CapEx hits $80B, capital intensity holds at 34.8% (far below 2022's overheated 47.8%)—delivering $208B+ cumulative 3-year FCF",
        summary:
          "Placing TSMC's US/Japan/Germany fab economics beside its FY22–FY28E capital cycle busts the 'FCF valley' myth: revenue growth outpaces CapEx to keep capital intensity inside a 30%–35% sweet spot—leaving 2028's $50B fixed depreciation load under an 80% utilization test as the sole heavy-asset risk to monitor.",
        sheet: {
          caption: "TSMC Global Fab Cost Economics & FY2022–FY2028E Capital Intensity / FCF Cycle",
          kpis: [
            { label: "Q3 Net Cash", value: "$93.6B", note: "NT$2,985.4B · $90.4B spot FX", tone: "good" },
            { label: "FY2026E CapEx", value: "$62.0B", note: "Guide $60–64B · 35.2% int.", tone: "good" },
            { label: "FY2027E Intensity", value: "34.8%", note: "$80B CapEx ÷ $230B Rev", tone: "good" },
            { label: "26–28E Cumul. FCF", value: "$208B+", note: "$48B → $65B → $95B surge", tone: "good" },
          ],
          headers: ["Scale / Node Ramp", "Cost Prem. / Intensity", "Dilution or Cash ($B)", "Strategic & Risk Verdict"],
          rows: [
            {
              label: "I. Global Overseas Fab Ledger",
              rowKind: "section",
              cells: ["Node & YE26 Status", "Unit Cost vs. Taiwan", "GM Dilution Mechanism", "Ownership, Subsidies & Role"],
            },
            {
              label: "Arizona Fab 21 (USA)",
              badge: "#1 Drag",
              tone: "warn",
              indent: 1,
              cells: [
                { text: "N4 Full · N3/N2 Build", status: "warn" },
                { text: "+30% to +50%", tone: "bad", progress: 45, align: "right" },
                { text: "Primary Drag", delta: "+15–30% Pricing", deltaTone: "good" },
                "100% owned; US CHIPS grant + 25% ITC; Made-in-USA geopolitical shield",
              ],
            },
            {
              label: "Kumamoto JASM (Japan)",
              badge: "Fastest Ramp",
              tone: "good",
              indent: 1,
              cells: [
                { text: "12–28nm Live · 6/7nm Next", status: "good" },
                { text: "+10% to +15%", tone: "good", progress: 15, align: "right" },
                { text: "Mild Drag", delta: "Near-TW Yield", deltaTone: "good" },
                "JV w/ Sony/Denso/Toyota + generous cash grants; fastest to profit",
              ],
            },
            {
              label: "Dresden ESMC (Germany)",
              badge: "Late-27 Ramp",
              tone: "neutral",
              indent: 1,
              cells: [
                { text: "12–28nm Auto/Ind.", status: "neutral" },
                { text: "+20% to +30%", tone: "warn", progress: 25, align: "right" },
                { text: "Hits 27–28", delta: "JV Take-or-Pay", deltaTone: "neutral" },
                "70% TSMC + Bosch/Infineon/NXP (10% each); ~50% EU/German subsidy",
              ],
            },
            {
              label: "II. FY2022–FY2028E CapEx & FCF Cycle",
              rowKind: "section",
              cells: ["Revenue / CapEx ($B)", "Intensity (CapEx/Rev)", "OCF / FCF ($B)", "Dividend Cushion & Watchpoint"],
            },
            {
              label: "FY2022 (Old Cycle Peak)",
              badge: "Overheated",
              tone: "bad",
              indent: 1,
              cells: [
                { text: "$75.9B / $36.3B", align: "right" },
                { text: "47.8%", tone: "bad", progress: 48, align: "right" },
                { text: "$54.0B / $17.7B", align: "right" },
                "Prior over-investment peak (~$9.5B div) before 2023 digestion",
              ],
            },
            {
              label: "FY2025A (AI Lift-Off)",
              indent: 1,
              cells: [
                { text: "$122.4B / $41.0B", align: "right" },
                { text: "33.5%", tone: "good", progress: 34, align: "right" },
                { text: "$72.5B / $31.5B", align: "right" },
                "Intensity fell -14pct; annual dividend climbed to ~$16.5B (~NT$20)",
              ],
            },
            {
              label: "FY2026E (w/ Q3 Actual)",
              badge: "FCF Boom",
              tone: "good",
              indent: 1,
              cells: [
                { text: "$176.1B / $62.0B", delta: "+43.9%", deltaTone: "good", align: "right" },
                { text: "35.2%", tone: "good", progress: 35, align: "right" },
                { text: "$110.0B / $48.0B", sparkline: [17.7, 31.5, 48.0, 65.0, 95.0], tone: "good", align: "right" },
                "Q3 FCF surged to $14.9B; quarterly div raised NT$7 → NT$9 (NT$36/yr)",
              ],
            },
            {
              label: "FY2027E (Base Model)",
              badge: "No Valley",
              tone: "info",
              rowKind: "subtotal",
              cells: [
                { text: "$230.0B / $80.0B", delta: "+30.6%", deltaTone: "good", align: "right" },
                { text: "34.8%", tone: "highlight", progress: 35, align: "right" },
                { text: "$145.0B / $65.0B", tone: "good", align: "right" },
                "No FCF trough even at $80B CapEx; ~$29B div takes just 45% of FCF",
              ],
            },
            {
              label: "FY2028E (Cash gusher)",
              badge: "Watch D&A",
              tone: "good",
              rowKind: "total",
              cells: [
                { text: "$278.0B / $85.0B", delta: "+20.9%", deltaTone: "good", align: "right" },
                { text: "30.6%", tone: "good", progress: 31, align: "right" },
                { text: "$180.0B / $95.0B", tone: "highlight", align: "right" },
                "~$36B div (NT$48/sh) ultra-safe; watch 80% utilization on $50B D&A",
              ],
            },
          ],
          callout: {
            title: "The Sole Heavy-Asset Minefield: A Lagging 5-Year Depreciation Cliff",
            body: "Q3 2026 D&A ran at NT$220.2B (~$27.6B annualized). As 2026's $62B and 2027's $80B equipment capitalizes, annual depreciation will climb to $38B–$50B (+$10B+/yr fixed cost). Sustained 20%+ AI growth easily absorbs it, but a 2028 cloud pause pushing utilization below 80% would trigger sharp negative operating leverage.",
            tone: "warn",
          },
        },
        appendix: {
          title: "Q3 Balance Sheet/FCF Zero-Diff & FY25A–FY28E Full Base Model",
          intro: "Exact Q3 balance-sheet/cash-flow tie-out alongside the 4-year Base Case financial model:",
          items: [
            {
              label: "Q3 2026 Cash & Net Cash",
              value: "Cash 4,016.98B − Debt 1,031.58B = 2,985.40B",
              note: "Cash & equiv. NT$3,621.89B + marketable securities 394.80B (total 4,016.98B / $126.0B); net cash $93.6B at Q3 FX (31.88) or $90.4B at spot FX (33.033)",
            },
            {
              label: "Q3 2026 Zero-Diff FCF",
              value: "OCF 919.77B − CapEx 443.21B = 476.56B",
              note: "$14.9B quarterly FCF; cash dividends paid (NT$155.59B / $4.9B) took only 32.6% of Q3 FCF, leaving ample room for hikes",
            },
            {
              label: "FY25A–FY28E Core EBIT & NI",
              value: "$54.6B → $87.9B → $117.5B → $138.0B NI",
              note: "EBIT $62.2B → $103.0B → $130.0B → $152.9B (OPM 50.8% → 58.5% → 56.5% → 55.0%); FY26E core NI strips Q2's VIS gain",
            },
            {
              label: "FY25A–FY28E Core Diluted ADR EPS",
              value: "$10.65 → $16.95 → $22.66 → $26.61",
              note: "On 5.186B zero-dilution equivalent ADRs; $335.10 spot implies 19.8x 26E / 14.8x 27E / 12.6x 28E",
            },
          ],
        },
      },
      ja: {
        title: "海外工場台帳と$80B設備投資の真実：巨額投資下でもFCFが急膨張する理由",
        stance: "2027年の設備投資が$80Bに達しても投資強度は34.8%（2022年過熱期の47.8%より遥かに健全）にとどまり、今後3年の累計FCFは$208B超へ急拡大",
        summary:
          "米・日・独の海外3工場の採算台帳とFY22〜FY28Eの資本投資サイクルを同一シートで突き合わせると、「FCFの谷」論が錯覚であることが分かる。AIによる売上成長が設備投資を上回るため投資強度は30%〜35%の健全圏を維持し、監視すべき重資産リスクは2028年の年間$50B減価償却下での稼働率80%防衛線のみとなる。",
        sheet: {
          caption: "TSMC 海外3拠点コスト経済性 & FY2022–FY2028E 投資強度・FCFサイクル（単位：$B）",
          kpis: [
            { label: "Q3 ネットキャッシュ", value: "$93.6B", note: "NT$2,985.4B · 足元為替$90.4B", tone: "good" },
            { label: "FY2026E 設備投資", value: "$62.0B", note: "ガイダンス$60–64B · 強度35.2%", tone: "good" },
            { label: "FY2027E 投資強度", value: "34.8%", note: "$80B投資 ÷ $230B売上", tone: "good" },
            { label: "26–28E 累計FCF", value: "$208B+", note: "$48B → $65B → $95Bへ連続拡大", tone: "good" },
          ],
          headers: ["規模 / プロセス進捗", "コスト割高 / 投資強度", "希薄化またはキャッシュ ($B)", "戦略価値とリスク判定"],
          rows: [
            {
              label: "Ⅰ. 海外3大ファブ採算台帳",
              rowKind: "section",
              cells: ["ノードと2026年末進捗", "台湾比の単位コスト", "粗利希薄化とヘッジ", "出資比率・補助金・戦略役割"],
            },
            {
              label: "米国アリゾナ工場 (Fab 21)",
              badge: "最大コスト源",
              tone: "warn",
              indent: 1,
              cells: [
                { text: "N4フル稼働 · N3/N2建設", status: "warn" },
                { text: "+30% 〜 +50%", tone: "bad", progress: 45, align: "right" },
                { text: "主たる希薄化源", delta: "+15〜30%米国加価", deltaTone: "good" },
                "100%独資。米CHIPS補助金＋25%税額控除、関税回避の現地盾",
              ],
            },
            {
              label: "日本熊本工場 (JASM)",
              badge: "立ち上げ最速",
              tone: "good",
              indent: 1,
              cells: [
                { text: "12–28nm順調 · 6/7nm推進", status: "good" },
                { text: "+10% 〜 +15%", tone: "good", progress: 15, align: "right" },
                { text: "影響は軽微", delta: "歩留まり台湾並み", deltaTone: "good" },
                "ソニー・デンソー・トヨタ出資＋日本政府の大型現金補助で黒字化最速",
              ],
            },
            {
              label: "独ドレスデン工場 (ESMC)",
              badge: "27年末量産",
              tone: "neutral",
              indent: 1,
              cells: [
                { text: "12–28nm 車載・産業用", status: "neutral" },
                { text: "+20% 〜 +30%", tone: "warn", progress: 25, align: "right" },
                { text: "27–28年に顕在化", delta: "合弁引取保証", deltaTone: "neutral" },
                "TSMC 70%＋ボッシュ/インフィニオン/NXP各10%、EU補助金約50%",
              ],
            },
            {
              label: "Ⅱ. FY2022–FY2028E 設備投資・FCFサイクル",
              rowKind: "section",
              cells: ["売上高 / 設備投資 ($B)", "投資強度 (投資/売上)", "営業CF / FCF ($B)", "配当余力と監視ポイント"],
            },
            {
              label: "FY2022（前回過熱ピーク）",
              badge: "過熱警戒",
              tone: "bad",
              indent: 1,
              cells: [
                { text: "$75.9B / $36.3B", align: "right" },
                { text: "47.8%", tone: "bad", progress: 48, align: "right" },
                { text: "$54.0B / $17.7B", align: "right" },
                "過剰投資ピーク（年間配当約$9.5B）後に2023年の在庫調整へ突入",
              ],
            },
            {
              label: "FY2025A（AI本格離陸）",
              indent: 1,
              cells: [
                { text: "$122.4B / $41.0B", align: "right" },
                { text: "33.5%", tone: "good", progress: 34, align: "right" },
                { text: "$72.5B / $31.5B", align: "right" },
                "投資強度が14pt低下し、年間配当は約$16.5B（約NT$20/株）へ増額",
              ],
            },
            {
              label: "FY2026E（Q3実績込み）",
              badge: "FCF急伸",
              tone: "good",
              indent: 1,
              cells: [
                { text: "$176.1B / $62.0B", delta: "+43.9%", deltaTone: "good", align: "right" },
                { text: "35.2%", tone: "good", progress: 35, align: "right" },
                { text: "$110.0B / $48.0B", sparkline: [17.7, 31.5, 48.0, 65.0, 95.0], tone: "good", align: "right" },
                "Q3単季FCFが$14.9Bへ急増、四半期配当NT$7→NT$9（年率NT$36）",
              ],
            },
            {
              label: "FY2027E（基本モデル）",
              badge: "谷なし",
              tone: "info",
              rowKind: "subtotal",
              cells: [
                { text: "$230.0B / $80.0B", delta: "+30.6%", deltaTone: "good", align: "right" },
                { text: "34.8%", tone: "highlight", progress: 35, align: "right" },
                { text: "$145.0B / $65.0B", tone: "good", align: "right" },
                "$80B投資下でもFCF大幅増。年間配当約$29BはFCFの45%にとどまる",
              ],
            },
            {
              label: "FY2028E（現金噴出）",
              badge: "償却監視",
              tone: "good",
              rowKind: "total",
              cells: [
                { text: "$278.0B / $85.0B", delta: "+20.9%", deltaTone: "good", align: "right" },
                { text: "30.6%", tone: "good", progress: 31, align: "right" },
                { text: "$180.0B / $95.0B", tone: "highlight", align: "right" },
                "年間配当約$36B（NT$48/株）は盤石。$50B償却下の稼働率80%のみ要監視",
              ],
            },
          ],
          callout: {
            title: "唯一の重資産リスク：遅れてやって来る5年設備償却の壁",
            body: "2026年Q3の減価償却費はNT$220.2B（年率約$27.6B）。2026年の$62Bと2027年の$80B投資が順次稼働すると、年間償却費は$38B〜$50B（毎年+$10B超の固定費増）へ跳ね上がる。AI需要が年20%超伸びる限り余裕で吸収できるが、2028年にクラウド投資が一服し稼働率が80%を割れば逆レバレッジが顕在化する。",
            tone: "warn",
          },
        },
        appendix: {
          title: "詳細検算：Q3貸借対照表・FCF突合およびFY25A–FY28E基本業績モデル",
          intro: "Q3の現金・FCF完全一致明細と4年間の基本業績予測：",
          items: [
            {
              label: "2026年Q3 現金およびネットキャッシュ",
              value: "現金 4,016.98B − 負債 1,031.58B = 2,985.40B",
              note: "現預金NT$3,621.89B＋有価証券394.80B（計NT$4,016.98B / $126.0B）。ネットキャッシュはQ3為替（31.88）で$93.6B、足元為替（33.033）で$90.4B",
            },
            {
              label: "2026年Q3 ゼロ差額FCF",
              value: "営業CF 919.77B − 設備投資 443.21B = 476.56B",
              note: "単季FCF $14.9B。当季配当支払（NT$155.59B / $4.9B）はFCFの32.6%に過ぎず増配余地は極めて大きい",
            },
            {
              label: "FY25A–FY28E コア営業利益・純利益",
              value: "純利益 $54.6B → $87.9B → $117.5B → $138.0B",
              note: "営業利益 $62.2B → $103.0B → $130.0B → $152.9B（OPM 50.8% → 58.5% → 56.5% → 55.0%）。FY26EはVIS売却益を控除",
            },
            {
              label: "FY25A–FY28E コア希薄化後ADR EPS",
              value: "$10.65 → $16.95 → $22.66 → $26.61",
              note: "希薄化ゼロの5.186B ADR換算。現値$335.10は26E 19.8倍 / 27E 14.8倍 / 28E 12.6倍",
            },
          ],
        },
      },
      ko: {
        title: "글로벌 팹 원장 및 $80B CapEx 사이클 검증: 대규모 투자 속 FCF 폭발의 진실",
        stance: "2027년 설비투자가 $80B로 늘어도 투자 강도는 34.8%(2022년 과열기 47.8% 대비 훨씬 건전)에 머물며 향후 3년 누적 FCF는 $208B+ 급증",
        summary:
          "미국·일본·독일 해외 3대 팹의 원가 구조와 FY22~FY28E 자본투자 사이클을 한 표에 놓고 보면 'FCF 침체' 우려는 기우임이 드러난다. AI 매출 성장이 CapEx 증가 속도를 앞질러 투자 강도를 30%~35% 적정 구간에 가두고 있으며, 유일하게 점검할 중자산 리스크는 2028년 연 $50B 감가상각 하의 가동률 80% 방어선뿐이다.",
        sheet: {
          caption: "TSMC 해외 3대 팹 원가 경제성 및 FY2022–FY2028E 자본집약도·FCF 사이클 ($B)",
          kpis: [
            { label: "3분기 순현금", value: "$93.6B", note: "NT$2,985.4B · 현물환율 $90.4B", tone: "good" },
            { label: "FY2026E CapEx", value: "$62.0B", note: "가이던스 $60–64B · 강도 35.2%", tone: "good" },
            { label: "FY2027E 투자강도", value: "34.8%", note: "$80B CapEx ÷ $230B 매출", tone: "good" },
            { label: "26–28E 누적 FCF", value: "$208B+", note: "$48B → $65B → $95B 연속 급증", tone: "good" },
          ],
          headers: ["규모 / 공정 진척", "원가 프리미엄 / 강도", "희석 또는 현금 ($B)", "전략 가치 및 리스크 판정"],
          rows: [
            {
              label: "Ⅰ. 글로벌 3대 해외 팹 원장",
              rowKind: "section",
              cells: ["공정 및 26년 말 현황", "대만 대비 단가", "마진 희석 및 헤지", "지분·보조금·전략적 역할"],
            },
            {
              label: "미국 애리조나 팹 (Fab 21)",
              badge: "최대 원가원",
              tone: "warn",
              indent: 1,
              cells: [
                { text: "N4 풀가동 · N3/N2 구축", status: "warn" },
                { text: "+30% ~ +50%", tone: "bad", progress: 45, align: "right" },
                { text: "주된 희석 요인", delta: "+15~30% 현지 가산", deltaTone: "good" },
                "100% 단독 지분; 미국 CHIPS 보조금 + 25% 세액공제, 관세 방어막",
              ],
            },
            {
              label: "일본 구마모토 팹 (JASM)",
              badge: "최속 램프업",
              tone: "good",
              indent: 1,
              cells: [
                { text: "12–28nm 순항 · 6/7nm 추진", status: "good" },
                { text: "+10% ~ +15%", tone: "good", progress: 15, align: "right" },
                { text: "영향 경미", delta: "대만급 수율 근접", deltaTone: "good" },
                "소니·덴소·도요타 합작 + 일본 정부 대규모 현금 보조금, 최단기 흑자",
              ],
            },
            {
              label: "독일 드레스덴 팹 (ESMC)",
              badge: "27년 말 가동",
              tone: "neutral",
              indent: 1,
              cells: [
                { text: "12–28nm 차량·산업용", status: "neutral" },
                { text: "+20% ~ +30%", tone: "warn", progress: 25, align: "right" },
                { text: "27–28년 반영", delta: "합작 물량 보장", deltaTone: "neutral" },
                "TSMC 70% + 보쉬/인피니언/NXP 각 10%; EU·독일 약 50% 보조금",
              ],
            },
            {
              label: "Ⅱ. FY2022–FY2028E CapEx·FCF 사이클",
              rowKind: "section",
              cells: ["매출 / CapEx ($B)", "투자강도 (CapEx/매출)", "영업CF / FCF ($B)", "배당 여력 및 점검 포인트"],
            },
            {
              label: "FY2022 (직전 과열 정점)",
              badge: "과열 경고",
              tone: "bad",
              indent: 1,
              cells: [
                { text: "$75.9B / $36.3B", align: "right" },
                { text: "47.8%", tone: "bad", progress: 48, align: "right" },
                { text: "$54.0B / $17.7B", align: "right" },
                "과잉 투자 정점(연 배당 약 $9.5B) 이후 2023년 재고 조정 겪음",
              ],
            },
            {
              label: "FY2025A (AI 본격 도약)",
              indent: 1,
              cells: [
                { text: "$122.4B / $41.0B", align: "right" },
                { text: "33.5%", tone: "good", progress: 34, align: "right" },
                { text: "$72.5B / $31.5B", align: "right" },
                "투자강도 14%p 하락, 연간 배당 약 $16.5B(약 NT$20/주)로 증액",
              ],
            },
            {
              label: "FY2026E (3분기 실적 반영)",
              badge: "FCF 급증",
              tone: "good",
              indent: 1,
              cells: [
                { text: "$176.1B / $62.0B", delta: "+43.9%", deltaTone: "good", align: "right" },
                { text: "35.2%", tone: "good", progress: 35, align: "right" },
                { text: "$110.0B / $48.0B", sparkline: [17.7, 31.5, 48.0, 65.0, 95.0], tone: "good", align: "right" },
                "3분기 단월 FCF $14.9B 돌파, 분기 배당 NT$7 → NT$9(연 NT$36)",
              ],
            },
            {
              label: "FY2027E (기본 모델)",
              badge: "침체 없음",
              tone: "info",
              rowKind: "subtotal",
              cells: [
                { text: "$230.0B / $80.0B", delta: "+30.6%", deltaTone: "good", align: "right" },
                { text: "34.8%", tone: "highlight", progress: 35, align: "right" },
                { text: "$145.0B / $65.0B", tone: "good", align: "right" },
                "$80B 투자에도 FCF 대폭 증가; 연 배당 약 $29B는 FCF의 45% 수준",
              ],
            },
            {
              label: "FY2028E (현금 분출)",
              badge: "감가 점검",
              tone: "good",
              rowKind: "total",
              cells: [
                { text: "$278.0B / $85.0B", delta: "+20.9%", deltaTone: "good", align: "right" },
                { text: "30.6%", tone: "good", progress: 31, align: "right" },
                { text: "$180.0B / $95.0B", tone: "highlight", align: "right" },
                "연 배당 약 $36B(NT$48/주) 초안정; $50B 감가상각 하 가동률 80% 주시",
              ],
            },
          ],
          callout: {
            title: "유일한 중자산 지뢰밭: 시차를 두고 도래하는 5년 설비 감가상각 절벽",
            body: "2026년 3분기 감가상각비는 NT$220.2B(연환산 약 $27.6B)다. 2026년 $62B·2027년 $80B 설비가 순차 가동되면 연간 감가상각비는 $38B~$50B(매년 +$10B+ 고정비 증가)로 뛴다. AI 수요가 연 20%+ 성장하면 무난히 흡수하지만, 2028년 클라우드 발주 공백으로 가동률이 80%를 하회하면 영업 역레버리지가 부각된다.",
            tone: "warn",
          },
        },
        appendix: {
          title: "세부 대조: 3분기 재무상태표·FCF 무오차 검증 및 FY25A–FY28E 기본 재무 모델",
          intro: "3분기 현금·FCF 정밀 대조 및 4개년 기본 실적 전망:",
          items: [
            {
              label: "2026년 3분기 현금 및 순현금",
              value: "현금 4,016.98B − 부채 1,031.58B = 2,985.40B",
              note: "현금성자산 NT$3,621.89B + 단기금융상품 394.80B(총 NT$4,016.98B / $126.0B). 순현금은 3분기 환율(31.88) 기준 $93.6B, 현물환율(33.033) 기준 $90.4B",
            },
            {
              label: "2026년 3분기 무오차 FCF",
              value: "영업CF 919.77B − CapEx 443.21B = 476.56B",
              note: "분기 FCF $14.9B. 당분기 현금배당(NT$155.59B / $4.9B)은 FCF의 32.6%에 불과해 배당 상향 여력 충분",
            },
            {
              label: "FY25A–FY28E 핵심 영업이익·순이익",
              value: "순이익 $54.6B → $87.9B → $117.5B → $138.0B",
              note: "영업이익 $62.2B → $103.0B → $130.0B → $152.9B(OPM 50.8% → 58.5% → 56.5% → 55.0%); FY26E 핵심 순이익은 VIS 매각익 제외",
            },
            {
              label: "FY25A–FY28E 핵심 희석 ADR EPS",
              value: "$10.65 → $16.95 → $22.66 → $26.61",
              note: "무희석 5.186B ADR 환산 기준; 현 주가 $335.10은 26E 19.8배 / 27E 14.8배 / 28E 12.6배",
            },
          ],
        },
      },
    },

    // 8. Pricing Flywheel & ADR Premium Friction (mermaid)
    {
      id: "adr-mermaid",
      released: true,
      layout: "mermaid",
      source: "台积电纯代工飞轮、2025–2026 TSM ADR 溢价（25% → 4.43%）追踪、外资持股（~68%）及魏哲家治理体检",
      zh: {
        title: "商业飞轮与美股/台股怎么选：美股溢价从 25% 挤干到 4.43%",
        audioScript: [
          "这一章的商业飞轮图和两地价差对比，解决一个很实际的交易问题：该买美股还是台股？",
          "先看飞轮本身：因为只做代工、绝不自己设计芯片和客户竞争，全球所有人工智能大单都放心交给台积电，汇聚成六成六的高毛利和两代工艺领先，形成正向闭环。",
          "再看两地价差：过去两年因为美股指数基金狂买、加上台股转美股受额度限制，美股台积电长期比台股贵出一成五到两成六，买美股非常吃亏。",
          "但二零二六年外资大举抛售、台湾本土指数基金接盘，硬生生把美股溢价挤干到了只有百分之四点四三。跨境泡沫消失后，美股和台股的买点首次全面对齐。",
        ],
        stance: "只代工不抢客户汇聚全球 AI 订单、换来 66% 毛利和两代工艺领先；而外资持股创 21 年新低（68%）把美股溢价压到 4.43%，消灭了跨境泡沫",
        summary:
          "过去两年因为美股指数基金狂买加上台股转美股受额度限制，台积电美股（TSM）长期比台股（2330.TW）贵 15%–26%+。2026 年外资抛售、台湾本土 ETF 接盘，把两地价差压回 +4.43%，美股和台股的买点首次全面对齐。",
        mermaid: {
          title: "台积电“纯代工赚钱飞轮”与海外盾牌 / 两地筹码闭环",
          caption: "永不和客户竞争换来全行业 AI 订单，转化为 66% 高毛利和两代技术领先，并支撑海外建厂与低溢价筹码格局",
          code: `flowchart LR
  A["纯代工零冲突\n永不与客户竞争"] --> B["顶流算力汇聚\n英伟达+苹果+AMD"]
  B --> C["2纳米与先进封装\n66%毛利印钞机"]
  C --> D["重研发扩产\n领先对手两代"]
  D --> A
  C --> E["海外建厂盾牌\n地域加价对冲"]
  C --> F["美股溢价4.43%\n外资68%筑底"]

  class A,B core
  class C,D growth
  class E risk
  class F capital`,
          callout: {
            title: "买美股还是买台股？溢价超 15% 无脑买台股，现在 4.43% 两边都划算",
            body: "2024–2025 年美股溢价一度飙到 20%–26%+，盲追美股等于平白多花四分之一冤枉钱；截至 2026 年 12 月 9 日溢价已收窄到 +4.43%（美股折合台股 NT$2,213.87 vs 台股现价 NT$2,120.00）。有台股账户的买 2330.TW 依然便宜 4.24% 且股息率略高；纯美元账户在 4.43% 低溢价下直接买美股 TSM 就很合适，省去换汇麻烦。",
            tone: "tip",
          },
        },
        appendix: {
          title: "展开核对：美股转换限制、魏哲家接班、股东名单与联营公司去重",
          intro: "两地价差原理、治理结构与估值去重规则：",
          items: [
            {
              label: "美股 ADR 不能自由兑换",
              value: "1 份美股 = 5 股台股（增发需审批）",
              note: "把台股换成新发美股受台湾监管额度限制，导致过去美股筹码稀缺、多次逼空套利基金",
            },
            {
              label: "掌门人魏哲家与接班梯队",
              value: "董事长兼 CEO（执行力顶级）",
              note: "主导了 2 纳米与先进封装提价和全球建厂补贴谈判；高管严格一股一权，未来 2–3 年关注 73 岁魏哲家向联席营运长交棒",
            },
            {
              label: "大股东底仓与外资 21 年冰点",
              value: "台湾国发基金 6.38% · 外资降至约 68%",
              note: "贝莱德、资本集团、先锋领航、新加坡和挪威主权基金长期锁仓；巴菲特 2022 Q4 纯因地缘闪卖正是 30% 折价的注脚",
            },
            {
              label: "旗下参股公司严禁重复算钱",
              value: "世界先进 ~19% · 精材 ~41% · 创意 ~34.8%",
              note: "三家参股公司对应市值合计不到台积电的 0.5%，利润已进合并报表，估值不重复加计",
            },
          ],
        },
      },
      en: {
        title: "Pricing Flywheel & ADR Friction: From 25% Froth Back to 4.43%",
        stance: "Pure-play trust pools global AI demand into 66% margins and a 2-gen lead, while 21-year-low foreign ownership (68%) wrung ADR froth down to 4.43%",
        summary:
          "For two years, passive ETF inflows and FSC conversion friction kept TSM ADRs 15%–26%+ above 2330.TW, blowing up arbitrage shorts. In 2026, foreign selling met domestic Taiwan ETF buying to crush the spread back to +4.43%—restoring clean entry across both listings.",
        mermaid: {
          title: "TSMC Pure-Play Pricing Flywheel, Global Fab Shield & ADR Flow",
          caption: "Zero-conflict trust aggregates AI demand into 66% margins and a 2-generation lead, funding global fabs amid a compressed 4.43% ADR spread",
          code: `flowchart LR
  A["Pure-Play Trust\nNever Competes"] --> B["AI Demand Hub\nNVDA+AAPL+AMD"]
  B --> C["N2 & CoWoS Lock\n66% GM Engine"]
  C --> D["CapEx & R&D Loop\n2-Gen Lead"]
  D --> A
  C --> E["Global Fab Shield\nRegional Pricing"]
  C --> F["ADR Spread 4.43%\nForeign 68% Low"]

  class A,B core
  class C,D growth
  class E risk
  class F capital`,
          callout: {
            title: "Share-Class Rule: Always Buy 2330.TW Above 15% Spread; Both Work at 4.43%",
            body: "Chasing TSM ADRs at 20%–26%+ premiums in 2025 meant overpaying by a quarter for identical cash flows. At Dec 9's +4.43% spread (NT$2,213.87 implied vs. NT$2,120.00), Taipei-enabled accounts still save 4.24% in 2330.TW, while USD-only portfolios can cleanly own NYSE: TSM for liquidity and options without FX friction.",
            tone: "tip",
          },
        },
        appendix: {
          title: "ADR Conversion Friction, C.C. Wei Governance, 13F Flow & Associate Deduplication",
          intro: "Cross-border mechanics, post-Morris Chang leadership audit, and strict SOTP discipline:",
          items: [
            {
              label: "Asymmetric Fungibility & Squeezes",
              value: "1 ADR = 5 Shares (FSC Quota)",
              note: "Creating new ADRs from 2330.TW requires strict FSC approval, while cancelling ADRs shrinks US float—triggering brutal 2025 short-ADR/long-TW squeezes",
            },
            {
              label: "C.C. Wei's Pragmatic Dominance",
              value: "Chairman & CEO (Class-S Fit)",
              note: "Unified leadership drove value-based N2/CoWoS hikes and global subsidy diplomacy; insiders own ~0.23% (one-share-one-vote); track 2–3Y succession planning for age-73 Wei",
            },
            {
              label: "Ownership & 21-Year Foreign Trough",
              value: "NDF 6.38% · Foreign ~68% Low",
              note: "BlackRock ~3.4%–5.1%, Capital Group ~4.8%–5.0%, Vanguard ~4.0%, GIC/NBIM ~2%–3%+ anchor the register; Buffett's 2022 Q4 geopolitical exit personified the 30% haircut",
            },
            {
              label: "Strict Associate Deduplication",
              value: "VIS ~19% · Xintec ~41% · GUC ~34.8%",
              note: "Combined attributable stake is <0.5% of TSMC's cap with profits/CoWoS synergies already in consolidated earnings—zero double-counting in SOTP",
            },
          ],
        },
      },
      ja: {
        title: "純粋専業フライホイールとADR乖離：25%バブルから+4.43%への正常化",
        stance: "顧客非競合の信頼が世界のAI需要を粗利率66%と2世代先行へ変換——さらに外国人比率21年ぶり低水準（68%）がADRプレミアムを4.43%まで圧縮し過熱を解消",
        summary:
          "過去2年間、米国パッシブETF資金と台湾当局の転換枠制限により、TSM ADRは2330.TWに対し15%〜26%超の高プレミアムが常態化していた。2026年は外国人売りと台湾国内ETF買いが交錯しスプレッドが+4.43%へ縮小——米株・台湾株双方でクリーンなエントリー環境が整った。",
        mermaid: {
          title: "TSMC「純粋ファウンドリ収益フライホイール」と海外盾・ADR需給構造",
          caption: "顧客非競合の信頼がAI需要を集約し、66%粗利率と2世代先行を生み出し、海外拠点と低プレミアム需給を支える",
          code: `flowchart LR
  A["純粋専業の信頼
顧客と非競合"] --> B["AI需要の集約
NVDA+AAPL+AMD"]
  B --> C["N2・CoWoS独占
粗利率66%エンジン"]
  C --> D["巨額投資・R&D
2世代先行"]
  D --> A
  C --> E["海外ファブ盾
地域別プレミアム"]
  C --> F["ADR乖離4.43%
外国人68%底打ち"]

  class A,B core
  class C,D growth
  class E risk
  class F capital`,
          callout: {
            title: "銘柄選択ルール：乖離15%超なら迷わず2330.TW、4.43%の今は双方合理的",
            body: "2025年の20%〜26%超プレミアム局面でADRを買うのは同一キャッシュフローに4分の1余計に払う行為だった。12月9日時点の+4.43%（ADR換算NT$2,213.87 vs 2330.TW NT$2,120.00）なら、台湾株口座保有者は依然4.24%割安な2330.TWが有利だが、ドル建て運用者は流動性とオプション市場を活かせるNYSE: TSMの直接保有が十分合理的。",
            tone: "tip",
          },
        },
        appendix: {
          title: "詳細検算：ADR転換制約・魏哲家ガバナンス・株主構成と関連会社重複排除",
          intro: "クロスボーダー需給の仕組み、ポスト張忠謀の経営体制、厳格なSOTP重複排除ルール：",
          items: [
            {
              label: "非対称なADR転換と踏み上げ構造",
              value: "1 ADR = 普通株5株（FSC枠制限）",
              note: "2330.TWからの新規ADR発行は台湾金管会（FSC）の厳格な枠承認が必要で、過去にADRショート勢の激しい踏み上げを誘発",
            },
            {
              label: "魏哲家（C.C. Wei）会長兼CEOの実務統治",
              value: "会長兼CEO（S級実行力）",
              note: "N2/CoWoSの価値ベース値上げと各国補助金交渉を主導。一株一議決権を堅持、73歳の魏氏から共同COO陣への今後2〜3年の承継計画を注視",
            },
            {
              label: "主要株主と外国人比率21年ぶり低水準",
              value: "台湾国発基金 6.38% · 外国人約68%",
              note: "BlackRock・Capital Group・Vanguard・GIC・NBIMが中核を保有。バフェット氏の2022年Q4地政学売却こそ30%ディスカウントの象徴",
            },
            {
              label: "関連会社の厳格な重複排除",
              value: "VIS 約19% · Xintec 約41% · GUC 約34.8%",
              note: "3社の持分価値合計はTSMC時価総額の0.5%未満で利益も連結反映済み——SOTPでの二重計上は一切行わない",
            },
          ],
        },
      },
      ko: {
        title: "순수 파운드리 플라이휠과 ADR 괴리: 25% 과열에서 +4.43%로의 정상화",
        stance: "고객 비경쟁 신뢰가 글로벌 AI 수요를 66% 마진과 2세대 격차로 전환—외국인 지분 21년 최저치(68%)가 ADR 프리미엄을 4.43%로 압축해 거품을 제거",
        summary:
          "지난 2년간 미국 패시브 ETF 유입과 대만 당국의 전환 한도 제한으로 TSM ADR은 2330.TW 대비 15%~26%+ 프리미엄이 고착돼 있었다. 2026년 외국인 매도와 대만 내수 ETF 매수가 맞물리며 스프레드가 +4.43%로 축소돼 양 시장 모두 깔끔한 진입 구간이 열렸다.",
        mermaid: {
          title: "TSMC 순수 파운드리 가격 결정 플라이휠 및 해외 팹·ADR 수급 구조",
          caption: "이해상충 없는 신뢰가 글로벌 AI 수요를 66% 마진과 2세대 기술 우위로 전환하며 해외 팹과 낮은 ADR 괴리를 지지",
          code: `flowchart LR
  A["순수 파운드리 신뢰
고객과 비경쟁"] --> B["AI 수요 집중
NVDA+AAPL+AMD"]
  B --> C["N2·CoWoS 독점
66% 마진 엔진"]
  C --> D["설비투자·R&D 순환
2세대 격차"]
  D --> A
  C --> E["해외 팹 방패
지역별 가산가격"]
  C --> F["ADR 괴리 4.43%
외국인 68% 바닥"]

  class A,B core
  class C,D growth
  class E risk
  class F capital`,
          callout: {
            title: "종목 선택 원칙: 괴리 15% 초과 시 무조건 2330.TW, 4.43%인 지금은 둘 다 합리적",
            body: "2025년 20%~26%+ 프리미엄에서 TSM ADR을 추격 매수하는 것은 동일한 현금흐름에 1/4을 더 지불하는 격이었다. 12월 9일 기준 +4.43%(ADR 환산 NT$2,213.87 vs 본주 NT$2,120.00)에서는 대만 계좌 보유자가 여전히 4.24% 저렴한 2330.TW로 유리하지만, 달러 전용 포트폴리오는 유동성과 옵션 활용이 편한 NYSE: TSM 직접 매수가 합리적이다.",
            tone: "tip",
          },
        },
        appendix: {
          title: "세부 대조: ADR 전환 제약, 웨이저자 거버넌스, 주주 구성 및 관계사 중복 제거",
          intro: "교차 상장 수급 구조, 포스트 모리스 창 경영진 감사 및 엄격한 SOTP 중복 배제 원칙:",
          items: [
            {
              label: "비대칭 ADR 전환과 숏스퀴즈 구조",
              value: "1 ADR = 보통주 5주 (FSC 한도)",
              note: "2330.TW에서 신규 ADR을 발행하려면 대만 금감위(FSC) 승인이 필요해 2025년 ADR 공매도 세력의 대규모 숏스퀴즈를 초래",
            },
            {
              label: "웨이저자(C.C. Wei) 회장 겸 CEO 리더십",
              value: "회장 겸 CEO (S급 실행력)",
              note: "N2/CoWoS 가치 기반 가격 인상과 글로벌 보조금 협상을 주도. 1주 1의결권 원칙 고수, 73세 웨이 회장의 향후 2~3년 승계 구도 주시",
            },
            {
              label: "주요 주주 및 외국인 지분 21년 저점",
              value: "대만 국가발전기금 6.38% · 외국인 약 68%",
              note: "BlackRock·Capital Group·Vanguard·GIC·NBIM이 장기 보유. 버핏의 2022년 4분기 지정학 매도가 30% 할인의 상징적 사례",
            },
            {
              label: "관계사 지분 엄격한 중복 배제",
              value: "VIS 약 19% · Xintec 약 41% · GUC 약 34.8%",
              note: "3사 합산 지분가치는 TSMC 시가총액의 0.5% 미만이며 실적도 연결 반영 완료—SOTP에서 이중 계상 금지",
            },
          ],
        },
      },
    },

    // 9. Dual-Track Valuation, 6 KPIs & Kill Switches (scenarios)
    {
      id: "valuation",
      released: true,
      layout: "scenarios",
      source: "台积电 FY2027E 双轨估值模型（51.86 亿 ADR / 259.3 亿普通股，锚定 2026-12-09 收盘 TSM $335.10 / 2330.TW NT$2,120）",
      zh: {
        title: "美股/台股三档目标价、每季必盯 6 指标与止损红线",
        audioScript: [
          "最后一章我们落到估值标尺和交易纪律上。我们既不盲从华尔街拍脑袋喊出的二十五到三十倍高价，也不像空头那样拿周期股低倍去错杀。",
          "在永久扣掉两成五地缘折价的苛刻前提下，锚定二零二七年核心盈利，再算上账上九百多亿美元的净现金安全垫，美股基准目标价看四百二十五美元，台股看两千六百九十台币，相比现价大约有两成七的上行空间，外加接近两个点的现金股息。",
          "三档情景概率加权后的期望价在四百一十六美元附近，胜率和赔率非常均衡。日常跟踪只需紧盯屏幕上的六项核心指标，重点看二纳米与先进封装提价兑现、海外厂毛利拖累边界，以及云巨头资本开支指引。以上就是这本台积电深度拆解的全部口播导读。",
        ],
        stance: "就算永久打 7.5 折算地缘风险，基准目标仍看 $425（台股 NT$2,690 / +26.8%）、三档概率加权 $416（+24.1% 再加 1.7% 股息），胜率和赔率兼得",
        summary:
          "我们既不盲从卖方拍脑袋喊 25–30 倍（华尔街目标 $557–$590），也不像空头那样拿周期股低倍错杀台积电：锚定 2027 年核心盈利、永久保留 25% 地缘折价，再加上账上 904 亿美元（每份美股 $17.4）净现金安全垫，同步给出美股和台股三档目标价。",
        formula: {
          title: "2027 年美股估值算式（51.86 亿份美股 ADR）",
          expression: "每股价值 = (2027 年核心净利润 × 扣完地缘折价的市盈率 + 净现金 $904 亿) ÷ 51.86 亿份",
          variables: [
            { symbol: "$1,175 亿", meaning: "2027 年基准核心净利润（营收 $2,300 亿 / 毛利率 64.5% / 每份美股核心收益 $22.66）" },
            { symbol: "18.0 倍市盈率", meaning: "已永久打 7.5 折算台海风险的基准倍数（明显低于欧洲阿斯麦的 21.4 倍）" },
            { symbol: "$17.4 / 份", meaning: "按现汇算的净现金 $904 亿（2.985 万亿台币 ÷ 33.033）÷ 51.86 亿份；参股公司不重复加计" },
            { symbol: "$416.00", meaning: "三档概率加权目标价（25%×$525 + 55%×$425 + 20%×$255），空间 +24.1% 再加 1.7% 股息" },
          ],
          note: "台股 2330.TW 按 4.43% 价差和 33.033 汇率换算：悲观 NT$1,615 / 基准 NT$2,690 / 乐观 NT$3,320（加权 NT$2,632）。",
        },
        scenarios: {
          caption: "未来 12–18 个月美股 TSM 目标价标尺（锚定 2026-12-09 收盘 $335.10，同步标注台股目标价）",
          cards: [
            {
              tag: "乐观情景 (25% 概率)",
              title: "AI 算力建设延续到 2028，2 纳米放量 + 先进封装再涨价 15%",
              headline: "$525.00 / ADR",
              tone: "bull",
              range: {
                min: 495,
                max: 545,
                scaleMax: 560,
                baseline: 335.1,
                baselineLabel: "现价 $335.10",
                unit: "$",
              },
              metrics: [
                { label: "2027 年每份核心收益", value: "$25.50" },
                { label: "主业倍数 + 净现金", value: "20.0 倍 + $17.4" },
                { label: "对应台股 2330.TW", value: "NT$3,320" },
                { label: "潜在上涨空间", value: "+56.7%" },
              ],
              premise: "2 纳米产能翻倍依然供不应求，先进封装继续提价，外资从 68% 冰点回流把主业市盈率推回 20 倍。",
              verdict: "业绩上修叠加估值修复，冲向华尔街 $557–$590 乐观共识。",
            },
            {
              tag: "基准情景 (55% 概率)",
              title: "营收增 +31% 到 2,300 亿，顶住海外厂拖累稳守 64.5% 毛利率",
              headline: "$425.00 / ADR",
              tone: "base",
              range: {
                min: 395,
                max: 455,
                scaleMax: 560,
                baseline: 335.1,
                baselineLabel: "现价 $335.10",
                unit: "$",
              },
              metrics: [
                { label: "2027 年每份核心收益", value: "$22.66" },
                { label: "主业倍数 + 净现金", value: "18.0 倍 + $17.4" },
                { label: "对应台股 2330.TW", value: "NT$2,690" },
                { label: "潜在上涨空间", value: "+26.8% (+1.7% 股息)" },
              ],
              premise: "充分算进海外三厂 3–4 个点拖累和 800 亿扩厂折旧，仍永久保留 25% 地缘折价给 18 倍。",
              verdict: "最稳的压舱石：往下有 41% 净资产收益率和现金托底，往上享 3–5 年稳健复利。",
            },
            {
              tag: "悲观情景 (20% 概率)",
              title: "2027 下半年云厂暂停扩建 + 折旧攀升 + 台海摩擦升温",
              headline: "$255.00 / ADR",
              tone: "bear",
              range: {
                min: 230,
                max: 280,
                scaleMax: 560,
                baseline: 335.1,
                baselineLabel: "现价 $335.10",
                unit: "$",
              },
              metrics: [
                { label: "2027 年每份核心收益", value: "$19.50" },
                { label: "含现金目标市盈率", value: "13.0 倍" },
                { label: "对应台股 2330.TW", value: "NT$1,615" },
                { label: "潜在下跌风险", value: "-23.9%" },
              ],
              premise: "AI 建设短期歇脚加上海外拖累 4.5 个点令毛利率跌破 60%，地缘杂音把市盈率压到 13 倍。",
              verdict: "只要没发生实质封锁，$250 附近有 900 亿+ 净现金和持续上涨的现金分红构筑铁底。",
            },
          ],
          gauges: {
            title: "每季财报必盯的 6 个核心信号",
            items: [
              { index: "01", label: "总毛利率与海外厂拖累", signal: "死守 ≥62% 安全线，紧盯海外三厂长期拖累有没有冲破 4 个百分点警戒线" },
              { index: "02", label: "2 纳米占总营收比例", signal: "跟踪 8% → 15% → 25%+ 爬坡速度，以及 2027 下半年下一代 A16 能否准时量产" },
              { index: "03", label: "AI 先进封装 (CoWoS-L) 月产能", signal: "瞄准 2026 年底 12–13 万片/月、2027 年底 17–20 万片/月及提价是否兑现" },
              { index: "04", label: "AI 芯片增速与地区结构", signal: "监控 AI 高性能计算（占 68%）环比增速，以及北美 79% / 大陆 5% 的抗制裁格局" },
              { index: "05", label: "折旧占营收比例", signal: "单季折旧占营收稳守 <18%（Q3 为 14.7%），严防工厂开工率跌破 80%" },
              { index: "06", label: "美股溢价与外资持股", signal: "溢价 <8% 可直接买美股，>15% 换回台股；观察外资 68% 持股何时见底回流" },
            ],
          },
        },
        appendix: {
          title: "展开核对：五大止损红线、伟大公司评分（52.5/60）、催化剂与产业链机会",
          intro: "无条件止损纪律、未来 6–12 个月关键事件及上下游高弹性延伸机会：",
          items: [
            {
              label: "伟大公司 6 项综合评分",
              value: "52.5 / 60（顶级伟大公司）",
              note: "技术悬崖 9.5｜生态锁死 9.0｜成长空间 9.0｜工程执行 9.0｜经营杠杆 8.5｜5–10 年赔率 7.5（体量大 + 地缘尾险）",
            },
            {
              label: "止损红线 1：台海实质封锁",
              value: "军事封锁 / 跨海峡断航",
              note: "直接阻断台湾本土 85%+ 先进产能，属于不可分散的系统性冲击 → 触发即无条件降仓风控",
            },
            {
              label: "止损红线 2：AI 砍单 + 折旧反噬",
              value: "AI 芯片连 2 季环比下滑 + 毛利率 <58%",
              note: "2027–2028 年若云大厂砍单叠加 500 亿美元年折旧击穿 58% 毛利率，立刻重估底线",
            },
            {
              label: "止损红线 3：海外建厂成本失控",
              value: "海外长期毛利拖累指引 >5.0 个点",
              note: "亚利桑那多期成本失控且客户拒绝接受美国制造加价，打破 62%–65% 常态假设",
            },
            {
              label: "止损红线 4 & 5：主力丢单或降价",
              value: "顶级大厂主力转单 / 开工率 <80%",
              note: "苹果、英伟达、AMD 主力芯片（>20% 份额）正式转去英特尔或三星，或年度谈判出现净降价",
            },
            {
              label: "未来 6–12 个月关键事件",
              value: "2026.12 – 2027 下半年",
              note: "12/10 已兑现 11 月营收大涨 +63.5% → 2027 年 1 月业绩会官宣 27 年建厂预算（$750–$850 亿）与增速指引 → 上半年 2 纳米翻倍交付苹果/AMD 新芯片 → 下半年 A16 量产",
            },
            {
              label: "产业链高弹性延伸线索",
              value: "光互连 (CPO) · 玻璃基板封装 · AI 测试",
              note: "① 光电共封装激光器与硅光链（Coherent/Lumentum/台链）；② 下一代面板级玻璃基板设备；③ AI 先进芯片测试与探针卡（爱德万/旺矽）",
            },
          ],
        },
        deepDives: [
          {
            tag: "台海折价",
            prompt: "台积电业绩这么猛，为什么市盈率只有 14.6 倍？这 30% 的折价怎么算？",
            summary: "核心结论：当前股价其实已经提前扣掉了 5,000–6,500 亿美元的地缘风险折价；就算永远保留 25% 的保守折扣、只给 18 倍市盈率，合理目标价依然值 $425（上涨空间 +26.8%）。",
            points: [
              {
                label: "折价算术：现价已经提前打了个七折",
                value: "14.6 倍市盈率 vs 国际同行 21.4 倍",
                text: "拿同为垄断设备的阿斯麦（ASML，约 21.4 倍）做尺子，台积电 14.6 倍估值相当于市场已经把 27%–34%（约 5,000–6,500 亿美元市值）的地缘担忧直接扣进股价里了。",
              },
              {
                label: "目标价公式：保留永久折扣照样值 $425",
                value: "1,175 亿美元净利 × 18 倍 + 904 亿净现金",
                text: "我们不幻想台海折价消失，只给 2027 年 1,175 亿美元核心净利润 18 倍市盈率（保留 25% 永久折价），加上 904 亿美元净现金、除以 51.86 亿份美股 ADR，得出中性目标价 $425（对应台股 2,690 台币）。",
              },
              {
                label: "美股 vs 台股：ADR 溢价已挤干水分",
                value: "ADR 溢价从 25%+ 缩至 +4.43%",
                text: "以前买美股 TSM 要比台湾原股多付 25% 以上冤枉钱，现在溢价已经回落到 4.43%，美股投资人可以直接按接近原价上车。",
              },
            ],
            more: {
              buttonLabel: "继续深挖：三情景目标价与概率加权",
              title: "台积电双轨估值标尺（美股 ADR / 台股原股）",
              intro: "锚定 2026 年 12 月 9 日收盘价（美股 $335.10 / 台股 2,120 台币），三档情景赔率清晰：",
              items: [
                { label: "悲观情景（AI 急刹车或地缘升级）", value: "$255 / 1,615 台币", note: "较现价约 -23.9%，对应盈利下修与估值进一步压缩" },
                { label: "中性基准（18 倍核心净利 + 净现金）", value: "$425 / 2,690 台币（+26.8%）", note: "(1,175 亿美元 × 18 + 904 亿美元) ÷ 51.86 亿份 ADR" },
                { label: "乐观情景（AI 超级周期 + 折价收敛）", value: "$525 / 3,320 台币（+56.7%）", note: "2 纳米与 A16 放量超预期，估值向 21 倍靠拢" },
                { label: "概率加权期望价", value: "$416 / 2,632 台币", note: "向上赔率显著大于向下风险，美股 ADR 溢价仅 +4.43%" },
              ],
            },
          },
        ],
      },
      en: {
        title: "Dual-Track Valuation Ruler, 6 Quarterly KPIs & Hard Kill Switches",
        stance: "Even after a permanent 25% geo haircut, Base targets $425 (2330.TW NT$2,690 / +26.8%) and probability-weighted fair value sits at $416 (+24.1% + 1.7% yield)",
        summary:
          "Rejecting sell-side 25x–30x extrapolation ($557–$590 consensus) and bear cyclical multiples alike, we anchor on FY2027E core earnings with a permanent 25% Taiwan Strait discount plus $90.4B ($17.4/ADR) net cash—mapping clear ADR and Taipei price rulers alongside hard exit rules.",
        formula: {
          title: "FY2027E Deduplicated Dual-Track Valuation Formula (5.186B Equiv. ADRs)",
          expression: "TSM ADR Value = (FY2027E Core Net Income × Geo-Adjusted P/E + Net Cash $90.4B) ÷ 5.186B ADRs",
          variables: [
            { symbol: "$117.5B", meaning: "Base core net income ($230B rev / 64.5% GM / $22.66 core ADR EPS)" },
            { symbol: "18.0x P/E", meaning: "Base core multiple preserving a permanent 25% Strait discount (vs. ASML 21.4x)" },
            { symbol: "$17.4 / ADR", meaning: "Spot net cash $90.4B (NT$2,985.4B ÷ 33.033) ÷ 5.186B ADRs; zero double-counting for VIS/Xintec/GUC" },
            { symbol: "$416.00", meaning: "Probability-weighted target (25% Bull $525 + 55% Base $425 + 20% Bear $255): +24.1% + 1.7% dividend" },
          ],
          note: "TWSE 2330.TW targets translate at 4.43% ADR spread and 33.033 FX: Bear NT$1,615 / Base NT$2,690 / Bull NT$3,320 (expected NT$2,632).",
        },
        scenarios: {
          caption: "12–18 Month TSM ADR Target Price Ruler (anchored to Dec 9, 2026 close $335.10, with TWSE 2330.TW equivalents)",
          cards: [
            {
              tag: "Bull Case (25%)",
              title: "AI CapEx runs through 2028; N2 surges & CoWoS hikes +15%",
              headline: "$525.00 / ADR",
              tone: "bull",
              range: {
                min: 495,
                max: 545,
                scaleMax: 560,
                baseline: 335.1,
                baselineLabel: "Spot $335.10",
                unit: "$",
              },
              metrics: [
                { label: "FY27E Core ADR EPS", value: "$25.50" },
                { label: "Core P/E + Net Cash", value: "20.0x + $17.4" },
                { label: "TWSE 2330.TW Target", value: "NT$3,320" },
                { label: "Implied Upside", value: "+56.7%" },
              ],
              premise: "Doubled N2 output sells out with further CoWoS-L hikes as foreign funds rebuild from 68%, re-rating core P/E to 20x.",
              verdict: "Earnings upgrades meet discount compression, approaching Wall Street's $557–$590 consensus.",
            },
            {
              tag: "Base Case (55%)",
              title: "Revenue +31% to $230B; GM defends 64.5% past overseas drag",
              headline: "$425.00 / ADR",
              tone: "base",
              range: {
                min: 395,
                max: 455,
                scaleMax: 560,
                baseline: 335.1,
                baselineLabel: "Spot $335.10",
                unit: "$",
              },
              metrics: [
                { label: "FY27E Core ADR EPS", value: "$22.66" },
                { label: "Core P/E + Net Cash", value: "18.0x + $17.4" },
                { label: "TWSE 2330.TW Target", value: "NT$2,690" },
                { label: "Implied Upside", value: "+26.8% (+1.7% div)" },
              ],
              premise: "Fully models 3–4pct overseas dilution and $80B CapEx depreciation while retaining a 25% permanent Strait haircut (18x).",
              verdict: "Class B+ premier ballast: 41% ROE cushions downside while supporting a steady 2x–3x 3–5Y compounding path.",
            },
            {
              tag: "Bear Case (20%)",
              title: "2027H2 cloud CapEx pause + D&A jump + Strait friction",
              headline: "$255.00 / ADR",
              tone: "bear",
              range: {
                min: 230,
                max: 280,
                scaleMax: 560,
                baseline: 335.1,
                baselineLabel: "Spot $335.10",
                unit: "$",
              },
              metrics: [
                { label: "FY27E Core ADR EPS", value: "$19.50" },
                { label: "All-In Target Multiple", value: "13.0x P/E" },
                { label: "TWSE 2330.TW Target", value: "NT$1,615" },
                { label: "Downside Risk", value: "-23.9%" },
              ],
              premise: "Cloud digestion plus 4.5pct overseas drag pulls GM below 60%, while geopolitical friction compresses valuation to 13x.",
              verdict: "Short of a blockade, $90B+ net cash and progressive NT$36–40 dividends anchor a hard floor near $250.",
            },
          ],
          gauges: {
            title: "6 Mandatory Quarterly KPI Gauges",
            items: [
              { index: "01", label: "Gross Margin & Overseas Drag", signal: "Defend ≥62% GM floor; red-alert if overseas dilution guidance exceeds 4pct" },
              { index: "02", label: "N2 Wafer Revenue Share", signal: "Track 8% → 15% → 25%+ ramp slope and on-time 2027H2 A16 (SPR) launch" },
              { index: "03", label: "CoWoS-L Monthly Capacity", signal: "Verify expansion toward 120–130k wpm (YE26) and 170–200k wpm (YE27)" },
              { index: "04", label: "HPC Momentum & Geo Mix", signal: "Watch HPC (68%) QoQ growth and North America 79% / China 5% resilience" },
              { index: "05", label: "D&A vs. Revenue Spread", signal: "Keep quarterly D&A/Revenue <18% (Q3 14.7%) and utilization >80%" },
              { index: "06", label: "ADR Spread & Foreign Flow", signal: "Buy TSM <8% spread, switch to 2330.TW >15%; watch 68% foreign inflection" },
            ],
          },
        },
        appendix: {
          title: "5 Hard Kill Switches, 6-Gene Scorecard (52.5/60), Catalysts & 10x Radar",
          intro: "Unconditional exit triggers, 6–12 month catalyst calendar, and adjacent ecosystem 10x leads:",
          items: [
            {
              label: "Great Company 6 Genes",
              value: "52.5 / 60 (Elite Compounder)",
              note: "Capability Cliff 9.5 | Ecosystem Lock 9.0 | Multi-Act TAM 9.0 | Execution 9.0 | Op Leverage 8.5 | 5–10Y Payoff 7.5 ($1.74T base + tail geo)",
            },
            {
              label: "Kill Switch 1: Strait Blockade",
              value: "Military Blockade / Shipping Halt",
              note: "Disrupts 85%+ of Taiwan advanced fabs—an undiversifiable systemic shock requiring immediate risk reduction",
            },
            {
              label: "Kill Switch 2: AI Pause + D&A Hit",
              value: "2Q Neg. HPC QoQ + GM <58%",
              note: "Hyperscaler order cuts colliding with $50B annual depreciation below 58% GM trigger immediate floor re-underwriting",
            },
            {
              label: "Kill Switch 3: Overseas Overrun",
              value: "Long-Term Dilution Guide >5.0pct",
              note: "Arizona cost overruns breaking past 5pct without regional pricing offset invalidate the 62%–65% margin thesis",
            },
            {
              label: "Kill Switch 4 & 5: Defection / Cuts",
              value: "Tier-1 Flagship Loss / Util. <80%",
              note: "Apple/NVIDIA/AMD moving >20% of a flagship node to Intel 14A or Samsung SF2, or net annual wafer price cuts",
            },
            {
              label: "Next 6–12 Month Catalysts",
              value: "Dec 2026 – 2027 H2",
              note: "Dec 10 confirmed Nov sales NT$561.91B (+63.5% YoY; Oct+Nov 67.8% of Q4 midpoint locks beat) → Mid-Jan Q4 call (2027 CapEx $75–85B & growth guide) → Q1–Q2 doubled N2 for A20/MI455X → H2 A16 volume ramp",
            },
            {
              label: "Adjacent 10x Radar",
              value: "CPO Optics · Glass CoPoS · AI Test",
              note: "1) COUPE silicon-photonics lasers/optics (Coherent/Lumentum/TW chain); 2) CoPoS glass-core substrates & TGV tools; 3) Advanced SLT/probe-card leaders (Advantest/MPI)",
            },
          ],
        },
      },
      ja: {
        title: "米株・台湾株の二軸目標株価、四半期6大KPI＆無条件撤退ライン",
        stance: "25%の地政学ディスカウントを恒久適用しても、基本目標株価は$425（2330.TW NT$2,690 / +26.8%）、確率加重適正値は$416（+24.1%＋配当利回り1.7%）",
        summary:
          "セルサイドの強気な25〜30倍外挿（目標$557〜$590）にも弱気派のシクリカル低倍率にも与せず、2027年コア純利益に恒久25%の台湾海峡割引（PER 18倍）とネットキャッシュ$90.4B（$17.4/ADR）を加算して米株・台湾株の明確な目標レンジと撤退規律を定める。",
        formula: {
          title: "FY2027E 重複排除・二軸バリュエーション算式（5.186B ADR換算）",
          expression: "TSM ADR価値 ＝ (FY2027Eコア純利益 × 地政学調整後PER ＋ ネットキャッシュ$90.4B) ÷ 5.186B ADR",
          variables: [
            { symbol: "$117.5B", meaning: "基本ケース2027年コア純利益（売上$230B / 粗利率64.5% / コアADR EPS $22.66）" },
            { symbol: "PER 18.0倍", meaning: "25%の台湾海峡ディスカウントを恒久維持した基本倍率（欧州ASML 21.4倍より保守的）" },
            { symbol: "$17.4 / ADR", meaning: "足元為替ネットキャッシュ$90.4B（NT$2,985.4B ÷ 33.033）÷ 5.186B ADR。VIS/Xintec/GUCの二重計上なし" },
            { symbol: "$416.00", meaning: "確率加重目標株価（強気25%×$525 ＋ 基本55%×$425 ＋ 弱気20%×$255）：+24.1%＋配当1.7%" },
          ],
          note: "台湾株2330.TW換算（ADR乖離4.43%・為替33.033基準）：弱気NT$1,615 / 基本NT$2,690 / 強気NT$3,320（加重NT$2,632）。",
        },
        scenarios: {
          caption: "今後12〜18カ月 TSM ADR目標株価スケール（2026年12月9日終値$335.10基準・2330.TW換算併記）",
          cards: [
            {
              tag: "強気シナリオ (25%)",
              title: "AI投資が2028年まで継続、N2急拡大＋CoWoS再値上げ+15%",
              headline: "$525.00 / ADR",
              tone: "bull",
              range: {
                min: 495,
                max: 545,
                scaleMax: 560,
                baseline: 335.1,
                baselineLabel: "現値 $335.10",
                unit: "$",
              },
              metrics: [
                { label: "FY27E コアADR EPS", value: "$25.50" },
                { label: "コアPER＋ネットキャッシュ", value: "20.0倍 + $17.4" },
                { label: "台湾株 2330.TW目標", value: "NT$3,320" },
                { label: "想定上値余地", value: "+56.7%" },
              ],
              premise: "倍増したN2能力が完売しCoWoS-L再値上げが浸透、外国人資金が68%底から回帰しコアPER 20倍へ切り上がる。",
              verdict: "業績上方修正とディスカウント縮小が重なり、ウォール街強気コンセンサス（$557〜$590）へ接近。",
            },
            {
              tag: "基本シナリオ (55%)",
              title: "売上+31%の$230Bへ成長、海外希薄化を吸収し粗利率64.5%堅持",
              headline: "$425.00 / ADR",
              tone: "base",
              range: {
                min: 395,
                max: 455,
                scaleMax: 560,
                baseline: 335.1,
                baselineLabel: "現値 $335.10",
                unit: "$",
              },
              metrics: [
                { label: "FY27E コアADR EPS", value: "$22.66" },
                { label: "コアPER＋ネットキャッシュ", value: "18.0倍 + $17.4" },
                { label: "台湾株 2330.TW目標", value: "NT$2,690" },
                { label: "想定上値余地", value: "+26.8% (+1.7% 配当)" },
              ],
              premise: "海外3拠点の3〜4pt希薄化と$80B投資償却をフルに織り込み、恒久25%地政学割引（18倍）を維持。",
              verdict: "最上級の安定軸：ROE 41%と現金が下値を支え、3〜5年で2〜3倍を狙う堅実な複利パス。",
            },
            {
              tag: "弱気シナリオ (20%)",
              title: "2027年下期クラウド投資一服＋償却負担増＋台湾海峡摩擦激化",
              headline: "$255.00 / ADR",
              tone: "bear",
              range: {
                min: 230,
                max: 280,
                scaleMax: 560,
                baseline: 335.1,
                baselineLabel: "現値 $335.10",
                unit: "$",
              },
              metrics: [
                { label: "FY27E コアADR EPS", value: "$19.50" },
                { label: "現金込み目標PER", value: "13.0倍" },
                { label: "台湾株 2330.TW目標", value: "NT$1,615" },
                { label: "想定下値リスク", value: "-23.9%" },
              ],
              premise: "クラウド調整と海外希薄化4.5ptで粗利率が60%割れ、地政学ノイズが評価倍率を13倍へ押し下げる。",
              verdict: "物理的封鎖がない限り、$90B超のネットキャッシュと連続増配（年NT$36〜40）が$250近辺に強固な下値を形成。",
            },
          ],
          gauges: {
            title: "毎四半期決算で必携の6大チェック指標",
            items: [
              { index: "01", label: "全社粗利率と海外拠点希薄化", signal: "粗利率62%以上の防衛線を確認。海外希薄化ガイダンスが4pt超へ拡大すれば警戒" },
              { index: "02", label: "N2ウェハ売上構成比", signal: "8% → 15% → 25%+の立ち上がり速度と2027年下期A16（SPR）の定時量産を追跡" },
              { index: "03", label: "CoWoS-L 月産能力", signal: "2026年末120–130k枚/月・2027年末170–200k枚/月への増強と値上げ浸透を検証" },
              { index: "04", label: "HPCモメンタムと地域比率", signal: "HPC（68%）の前四半期比成長と北米79%・中国5%の対制裁耐性を監視" },
              { index: "05", label: "減価償却費の対売上比率", signal: "四半期償却/売上を18%未満（Q3は14.7%）に抑え、稼働率80%割れを厳重警戒" },
              { index: "06", label: "ADR乖離と外国人持ち株比率", signal: "乖離8%未満はTSM可、15%超は2330.TWへ切替。外国人比率68%の反転時期を観察" },
            ],
          },
        },
        appendix: {
          title: "詳細検算：5大無条件撤退ライン・6大遺伝子評価（52.5/60）・カタリスト＆関連機会",
          intro: "無条件の損切り規律、今後6〜12カ月の重要イベント、周辺サプライチェーンの注目テーマ：",
          items: [
            {
              label: "偉大な企業 6大遺伝子スコア",
              value: "52.5 / 60（超一流複利企業）",
              note: "技術断崖 9.5｜生態ロック 9.0｜成長余地 9.0｜実行力 9.0｜営業レバレッジ 8.5｜5–10年倍率 7.5（大型時価総額＋地政学テール）",
            },
            {
              label: "撤退ライン①：台湾海峡の物理的封鎖",
              value: "軍事封鎖 / 海峡航路途絶",
              note: "台湾本土の先端能力85%超を直接遮断する分散不能なシステミック危機——発生時は無条件で即時減額",
            },
            {
              label: "撤退ライン②：AI減速＋償却逆レバレッジ",
              value: "HPC 2四半期連続減収 ＋ 粗利率58%割れ",
              note: "ハイパースケーラー発注減と年$50B償却が重なり粗利率58%を割り込めば即座に下値を再査定",
            },
            {
              label: "撤退ライン③：海外工場コスト制御不能",
              value: "長期海外希薄化ガイダンス >5.0pt",
              note: "アリゾナ等のコスト超過が5ptを超え地域別値上げも通らなければ62%〜65%粗利前提が崩壊",
            },
            {
              label: "撤退ライン④・⑤：主力顧客離脱または値下げ",
              value: "Tier-1主力離脱 / 稼働率 <80%",
              note: "Apple/NVIDIA/AMDの主力ノード20%超がIntel 14A・Samsung SF2へ流出、または年間純値下げが発生",
            },
            {
              label: "今後6〜12カ月のカタリスト",
              value: "2026年12月 – 2027年下期",
              note: "12/10の11月売上+63.5%確定 → 2027年1月決算会見（27年CapEx $75–85B・成長ガイダンス） → 上期N2倍増（A20/MI455X） → 下期A16量産",
            },
            {
              label: "周辺サプライチェーン10倍候補レーダー",
              value: "CPO光接続 · ガラス基板CoPoS · AIテスト",
              note: "①COUPEシリコンフォトニクス（Coherent/Lumentum/台湾系）、②CoPoSガラス基板・TGV装置、③先端SLT/プローブカード大手（アドバンテスト/MPI）",
            },
          ],
        },
      },
      ko: {
        title: "미·대만 이원화 목표주가, 분기 6대 KPI 및 무조건 손절 라인",
        stance: "영구적인 25% 지정학 할인을 적용해도 기본 목표주가는 $425(2330.TW NT$2,690 / +26.8%), 확률가중 적정가치는 $416(+24.1% + 배당 1.7%)",
        summary:
          "셀사이드의 낙관적 25~30배 적용($557~$590)과 약세론자의 경기민감 저배수를 모두 배제하고, 2027년 핵심 순이익에 영구 25% 대만해협 할인(PER 18배)과 순현금 $90.4B($17.4/ADR)를 더해 미국 ADR과 대만 본주 목표주가 및 손절 기준을 제시한다.",
        formula: {
          title: "FY2027E 중복 배제·이원화 밸류에이션 공식 (5.186B ADR 기준)",
          expression: "TSM ADR 가치 = (FY2027E 핵심 순이익 × 지정학 조정 PER + 순현금 $90.4B) ÷ 5.186B ADR",
          variables: [
            { symbol: "$117.5B", meaning: "기본 시나리오 2027년 핵심 순이익(매출 $230B / 매출총이익률 64.5% / 핵심 ADR EPS $22.66)" },
            { symbol: "PER 18.0배", meaning: "영구 25% 대만해협 할인을 유지한 기본 멀티플(유럽 ASML 21.4배 대비 보수적)" },
            { symbol: "$17.4 / ADR", meaning: "현물환율 순현금 $90.4B(NT$2,985.4B ÷ 33.033) ÷ 5.186B ADR; VIS/Xintec/GUC 이중 계상 없음" },
            { symbol: "$416.00", meaning: "확률가중 목표주가(강세 25%×$525 + 기본 55%×$425 + 약세 20%×$255): +24.1% + 배당 1.7%" },
          ],
          note: "대만 본주 2330.TW 환산(ADR 괴리 4.43%·환율 33.033 기준): 약세 NT$1,615 / 기본 NT$2,690 / 강세 NT$3,320(가중 NT$2,632).",
        },
        scenarios: {
          caption: "향후 12~18개월 TSM ADR 목표주가 척도 (2026년 12월 9일 종가 $335.10 기준 · 2330.TW 환산 병기)",
          cards: [
            {
              tag: "강세 시나리오 (25%)",
              title: "AI 설비투자 2028년까지 연장, N2 급증 + CoWoS 추가 +15% 인상",
              headline: "$525.00 / ADR",
              tone: "bull",
              range: {
                min: 495,
                max: 545,
                scaleMax: 560,
                baseline: 335.1,
                baselineLabel: "현 주가 $335.10",
                unit: "$",
              },
              metrics: [
                { label: "FY27E 핵심 ADR EPS", value: "$25.50" },
                { label: "핵심 PER + 순현금", value: "20.0배 + $17.4" },
                { label: "대만 2330.TW 목표가", value: "NT$3,320" },
                { label: "기대 상승 여력", value: "+56.7%" },
              ],
              premise: "2배 증설된 N2 물량이 완판되고 CoWoS-L 추가 인상이 관철되며 외국인 자금이 68% 저점에서 유입돼 핵심 PER 20배로 리레이팅.",
              verdict: "실적 상향과 할인 축소가 맞물리며 월가 낙관 컨센서스($557~$590)에 근접.",
            },
            {
              tag: "기본 시나리오 (55%)",
              title: "매출 +31%($230B) 성장, 해외 팹 희석 흡수하며 마진 64.5% 방어",
              headline: "$425.00 / ADR",
              tone: "base",
              range: {
                min: 395,
                max: 455,
                scaleMax: 560,
                baseline: 335.1,
                baselineLabel: "현 주가 $335.10",
                unit: "$",
              },
              metrics: [
                { label: "FY27E 핵심 ADR EPS", value: "$22.66" },
                { label: "핵심 PER + 순현금", value: "18.0배 + $17.4" },
                { label: "대만 2330.TW 목표가", value: "NT$2,690" },
                { label: "기대 상승 여력", value: "+26.8% (+1.7% 배당)" },
              ],
              premise: "해외 3대 팹 3~4%p 희석과 $80B CapEx 감가상각을 전액 반영하고도 영구 25% 지정학 할인(18배)을 유지.",
              verdict: "최상위 포트폴리오 핵심 축: ROE 41%와 순현금이 하방을 지지하며 3~5년 2~3배 복리 성장 경로 제공.",
            },
            {
              tag: "약세 시나리오 (20%)",
              title: "2027년 하반기 클라우드 투자 숨고르기 + 감가상각 급증 + 해협 마찰",
              headline: "$255.00 / ADR",
              tone: "bear",
              range: {
                min: 230,
                max: 280,
                scaleMax: 560,
                baseline: 335.1,
                baselineLabel: "현 주가 $335.10",
                unit: "$",
              },
              metrics: [
                { label: "FY27E 핵심 ADR EPS", value: "$19.50" },
                { label: "현금 포함 목표 PER", value: "13.0배" },
                { label: "대만 2330.TW 목표가", value: "NT$1,615" },
                { label: "예상 하락 리스크", value: "-23.9%" },
              ],
              premise: "클라우드 숨고르기와 해외 희석 4.5%p로 매출총이익률이 60%를 하회하고 지정학 잡음으로 멀티플이 13배까지 압축.",
              verdict: "물리적 봉쇄가 없다면 $90B+ 순현금과 점진적 배당 인상(연 NT$36~40)이 $250 부근에 단단한 하방을 구축.",
            },
          ],
          gauges: {
            title: "매 분기 실적에서 반드시 점검할 6대 핵심 신호",
            items: [
              { index: "01", label: "전사 매출총이익률 및 해외 희석", signal: "62% 이상 방어선 확인; 해외 팹 희석 가이던스가 4%p 초과 시 경보" },
              { index: "02", label: "N2 웨이퍼 매출 비중", signal: "8% → 15% → 25%+ 램프업 속도와 2027년 하반기 A16(SPR) 정시 양산 추적" },
              { index: "03", label: "CoWoS-L 월간 캐파", signal: "2026년 말 120–130k장/월·2027년 말 170–200k장/월 증설 및 판가 인상 확인" },
              { index: "04", label: "HPC 모멘텀 및 지역 비중", signal: "HPC(68%) 전분기 대비 성장률과 북미 79% / 중국 5% 제재 내성 모니터링" },
              { index: "05", label: "매출 대비 감가상각 비율", signal: "분기 감가상각/매출 18% 미만(3분기 14.7%) 유지 및 가동률 80% 하회 경계" },
              { index: "06", label: "ADR 괴리율 및 외국인 수급", signal: "괴리 8% 미만 시 TSM 매수, 15% 초과 시 2330.TW 전환; 외국인 68% 반등 시점 주시" },
            ],
          },
        },
        appendix: {
          title: "세부 대조: 5대 무조건 손절 라인, 6대 유전자 점수(52.5/60), 카탈리스트 및 밸류체인 기회",
          intro: "무조건 리스크 축소 트리거, 향후 6~12개월 핵심 일정 및 주변 생태계 고탄력 종목군:",
          items: [
            {
              label: "위대한 기업 6대 유전자 평가",
              value: "52.5 / 60 (최상위 복리 기업)",
              note: "기술 절벽 9.5 | 생태계 락인 9.0 | 다중 성장축 9.0 | 실행력 9.0 | 영업 레버리지 8.5 | 5–10년 손익비 7.5(대형 시총 + 지정학 테일)",
            },
            {
              label: "손절 라인 1: 대만해협 물리적 봉쇄",
              value: "군사 봉쇄 / 해협 해상 운송 중단",
              note: "대만 본토 선단 캐파 85%+를 직접 차단하는 분산 불가 시스템 충격—발생 시 무조건 비중 축소",
            },
            {
              label: "손절 라인 2: AI 발주 공백 + 감가상각 역풍",
              value: "HPC 2분기 연속 역성장 + 마진 <58%",
              note: "빅테크 발주 축소가 연 $50B 감가상각과 충돌해 매출총이익률 58%를 하회하면 즉시 하방 재산정",
            },
            {
              label: "손절 라인 3: 해외 팹 원가 통제 실패",
              value: "장기 해외 희석 가이던스 >5.0%p",
              note: "애리조나 원가 초과가 5%p를 넘고 지역 프리미엄 전가도 실패하면 62%~65% 정상 마진 가설 붕괴",
            },
            {
              label: "손절 라인 4·5: 주력 고객 이탈 또는 단가 인하",
              value: "Tier-1 플래그십 이탈 / 가동률 <80%",
              note: "Apple/NVIDIA/AMD 주력 노드의 20% 이상이 Intel 14A·삼성 SF2로 이탈하거나 연간 순단가 인하 발생",
            },
            {
              label: "향후 6~12개월 핵심 카탈리스트",
              value: "2026년 12월 – 2027년 하반기",
              note: "12/10 11월 매출 +63.5% 확인 → 2027년 1월 실적발표(27년 CapEx $75–85B·성장 가이던스) → 상반기 N2 2배 증설(A20/MI455X) → 하반기 A16 양산",
            },
            {
              label: "주변 밸류체인 10배 후보 레이더",
              value: "CPO 광인터커넥트 · 유리기판 CoPoS · AI 테스트",
              note: "1) COUPE 실리콘 포토닉스(Coherent/Lumentum/대만 체인); 2) CoPoS 유리기판·TGV 장비; 3) 첨단 SLT/프로브카드 선도주(어드반테스트/MPI)",
            },
          ],
        },
      },
    },
  ],
};
