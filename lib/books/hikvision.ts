import type { Book } from "../types";

export const hikvisionBook: Book = {
  id: "hikvision",
  shelf: "company",
  updated: "2026-12-31",
  frame: {
    zh: {
      title: "读海康威视先抓这三问",
      points: [
        "熬过 3 年地方财政紧缩与制裁消化后，2026 前三季度扣非净利狂飙 41.5% 创五年新高，反转含金量有多高？",
        "市场最怕的“政企回款恶化”空头逻辑，为什么被期末应收账款逆势大降 14.5 亿彻底证伪？",
        "现价 16.2 倍 2027E 市盈率 + 前瞻近 4% 股息率 + 机器人/汽车电子利润收割，回调买点在哪里？",
      ],
    },
    en: {
      "title": "Three questions to anchor Hikvision",
      "points": [
        "After three years of local-fiscal tightening and sanctions digestion, 9M 2026 recurring net profit surged 41.5% to a 5-year high—how clean is this turnaround?",
        "How did a RMB 1.45B drop in accounts receivable completely shatter the market's favorite bear thesis on government-client collections?",
        "At 16.2x 2027E P/E with a ~4% forward dividend yield and robotics/auto-electronics harvesting profits, where is the pullback buy zone?"
      ]
    },
    ja: {
      "title": "海康威視（ハイクビジョン）を読む前に押さえる3つの問い",
      "points": [
        "3年間の地方財政引き締めと制裁消化を経て、2026年1〜9月期の非経常控除後純利益が41.5%急増し5年ぶり高水準——反転の質はどこまで高いか？",
        "市場が最も恐れた「政企向け回収悪化」の弱気論は、なぜ売掛金14.5億元逆行減少という実績で完全に論破されたのか？",
        "2027E PER 16.2倍＋予想配当利回り約4%＋ロボット・車載電子の収益刈り取り——押し目買いの水準はどこか？"
      ]
    },
    ko: {
      "title": "하이크비전을 읽기 전 먼저 잡아야 할 세 가지 질문",
      "points": [
        "3년간의 지방재정 긴축과 제재 소화를 거쳐 2026년 3분기 누적 비경상 제외 순이익이 41.5% 급증하며 5년래 최고치를 기록했는데, 반등의 질은 어떠한가?",
        "시장이 가장 우려하던 '정부·기업 수금 악화' 공매도 논리는 왜 기말 매출채권 14.5억 위안 역감소로 완전히 반증됐는가?",
        "2027E PER 16.2배 + 선행 배당수익률 약 4% + 로봇·전장 사업 이익 수확기 진입—조정 시 매수 구간은 어디인가?"
      ]
    },
  },
  zh: {
    title: "海康威视（002415.SZ）：扣非净利狂飙 41.5% + 应收逆势大降，AIoT 现金牛全面反转",
    stance: "业绩与回款双反转彻底证伪空头逻辑，16.2 倍前瞻市盈率配近 4% 股息率，赔率 1.65:1 明确买入",
    blurb: "拆解 2026 三季报 98.3% 高纯度盈利反转、应收压降 14.46 亿排雷铁证、创新业务收割期及 ¥46.5 基准目标价。",
  },
  en: {
    "title": "Hikvision (002415.SZ): Recurring Profit Up 41.5% + Receivables Shrinking—Full AIoT Cash-Cow Reversal",
    "stance": "Simultaneous earnings and collections turnaround shatters the bear case; 16.2x forward P/E with ~4% yield offers 1.65:1 payoff—clear Buy",
    "blurb": "Dissecting 9M 2026's 98.3% core-profit surge, the RMB 1.446B receivables drop, harvesting innovative businesses, and a ¥46.5 base target."
  },
  ja: {
    "title": "海康威視（002415.SZ）：控除後純利益+41.5%＆売掛金逆行縮小、AIoTキャッシュカウが全面反転",
    "stance": "業績と回収の同時反転で弱気論を完全否定。予想PER 16.2倍に約4%配当利回り、リスクリワード比1.65:1で明確な「買い」",
    "blurb": "2026年3Qの純度98.3%高純度反転、売掛金14.46億元圧縮の決定打、革新事業の収穫期突入、基準目標株価¥46.5を徹底解剖する。"
  },
  ko: {
    "title": "하이크비전(002415.SZ): 비경상 제외 순이익 41.5% 급증 + 매출채권 역감소, AIoT 현금창출원의 전면 반전",
    "stance": "실적과 수금 동시 반전으로 약세 논리 완전 반증. 선행 PER 16.2배에 약 4% 배당수익률, 손익비 1.65:1 명확한 매수",
    "blurb": "2026년 3분기 98.3% 고순도 실적 반전, 매출채권 14.46억 위안 축소 증거, 혁신 사업 수확기 및 기준 목표주가 ¥46.5를 분석한다."
  },
  chapters: [
    {
      id: "verdict",
      released: true,
      layout: "thesis",
      source: "海康威视 2026 年三季报官方公告（2026-10-16）与 2026-12-31 A 股收盘行情",
      zh: {
        title: "先给结论：业绩与回款双反转确立，正在从“传统安防”重估为“高红利 AIoT 龙头”",
        stance: "现价 ¥37.77（2027E 仅 16.2 倍）处右侧反转初期，回调至 ¥33–¥37.5 即高胜率买点",
        summary:
          "熬过长达 3 年的地方政府财政紧缩（PBG 承压）、地产下行与欧美制裁消化后，海康威视 2026 前三季度交出无可挑剔的全面反转答卷：营收重回双位数（+12.6% 至 740.44 亿），扣非归母净利狂飙 +41.52% 至 126.96 亿，最关键的是期末应收账款逆势压降 14.46 亿，彻底击碎空头逻辑。",
        points: [
          {
            judge: "五年最强盈利反转：扣非增速高达 41.52%，盈利纯度 98.3%",
            contrast: {
              left: "+38.55%",
              leftLabel: "2026 前三季度归母净利增速（129.11 亿）",
              right: "+41.52%",
              rightLabel: "扣非归母净利增速（126.96 亿，纯度 98.3%）",
            },
            anchor: "告别连续 3 年个位数停滞，营收重回 +12.60% 稳健增长，叠加费用率大幅压降与减值收窄，全年归母净利剑指 180 亿（每股收益 ¥2.04）。",
            so: "这不是靠一次性补贴凑出的反弹，而是主业毛利扩张与控费带来的真金白银反转。",
          },
          {
            judge: "最强排雷铁证：营收增 12.6%，应收账款反而压降 14.46 亿",
            contrast: {
              left: "298.12 亿",
              leftLabel: "上年度末应收账款余额",
              right: "283.66 亿",
              rightLabel: "2026 Q3 期末应收账款（净减少 -14.46 亿）",
            },
            anchor: "过去空头最担心地方政府缺钱导致海康应收变坏账；如今化债落地叠加公司主动收缩低质量垫资项目，应收逆势压降 4.9%，自由现金流显著改善。",
            so: "回款质量的质变，直接解除了压在海康估值头顶三年的最大折价枷锁。",
          },
          {
            judge: "前瞻股息率冲向 4% + 16.2 倍低估值，进可攻退可守",
            contrast: {
              left: "3.44%",
              leftLabel: "当前静态股息率（超 10 年国债近 2 个百分点）",
              right: "3.8%–4.2%",
              rightLabel: "2026 年报净利大增后隐含前瞻股息率",
            },
            anchor: "海康历史上分红率常年保持 50%–65% 以上，现价 ¥37.77 对应 2027E 归母 205 亿仅 16.2 倍市盈率，回归 20 倍合理中枢即对应基准目标价 ¥46.5（+23.1%）。",
            so: "对国内险资与长线红利成长资金而言，具备罕见的“成长 + 高息”双保险。",
          },
        ],
        deepDives: [
          {
            prompt: "美国实体清单制裁了好几年，海康为什么还能实现营收双位数与净利大涨 38%？",
            tag: "地缘韧性拆解",
            points: [
              {
                label: "供应链全面国产化",
                value: "彻底脱敏",
                text: "经过多年切换，海康已完成核心芯片与光学元器件的全供应链国产化替代，生产交付不再受单一海外供应商卡脖子。",
              },
              {
                label: "非美海外市场高增",
                value: "毛利高于国内",
                text: "在亚非拉、中东、东南亚与拉美等非美新兴市场持续攻城略地，海外业务占比稳步提升且毛利率显著优于国内。",
              },
              {
                label: "国内转向企业数字化",
                value: "EBG + 创新业务",
                text: "摆脱对传统地方政府安防（PBG）的单一依赖，转向工业视觉、企业数字化与汽车电子等高成长赛道。",
              },
            ],
          },
        ],
      },
      en: {
        "title": "Bottom Line: Earnings & Collections Rebound Confirmed—Re-Rating From Security Hardware to High-Yield AIoT Leader",
        "stance": "At ¥37.77 (16.2x 2027E P/E), shares are in early right-side reversal; pullbacks to ¥33–¥37.5 are high-conviction buys",
        "summary": "After enduring three years of local-government fiscal tightening (PBG drag), property weakness, and Western sanctions digestion, Hikvision delivered a spotless 9M 2026 turnaround: revenue returned to double digits (+12.6% to RMB 74.044B), recurring net profit surged 41.52% to RMB 12.696B, and—most decisively—accounts receivable fell RMB 1.446B against rising sales, demolishing the bear narrative.",
        "points": [
          {
            "judge": "Strongest earnings turnaround in five years: recurring profit up 41.52% at 98.3% purity",
            "contrast": {
              "left": "+38.55%",
              "leftLabel": "9M 2026 net profit growth (RMB 12.911B)",
              "right": "+41.52%",
              "rightLabel": "Recurring net profit growth (RMB 12.696B; 98.3% purity)"
            },
            "anchor": "Ending three years of single-digit stagnation, revenue resumed +12.60% growth while expense discipline and lower impairments put full-year net profit on track for RMB 18.0B (EPS ¥2.04).",
            "so": "This isn't a subsidy-padded bounce—it's genuine gross-margin expansion and operating leverage."
          },
          {
            "judge": "Ultimate risk-clearing proof: revenue rose 12.6% while receivables shrank RMB 1.446B",
            "contrast": {
              "left": "RMB 29.812B",
              "leftLabel": "Prior year-end accounts receivable",
              "right": "RMB 28.366B",
              "rightLabel": "Q3 2026 accounts receivable (net drop -RMB 1.446B)"
            },
            "anchor": "Bears long feared cash-strapped local governments would turn Hikvision's receivables into bad debt. Local debt-resolution progress plus deliberate pruning of low-quality credit projects cut receivables 4.9% and boosted FCF.",
            "so": "A structural upgrade in cash collection removes the single biggest valuation shackle hanging over Hikvision for three years."
          },
          {
            "judge": "Forward dividend yield heading toward 4% at 16.2x P/E—offense plus defense",
            "contrast": {
              "left": "3.44%",
              "leftLabel": "Current static yield (~200 bps over 10Y CGB)",
              "right": "3.8%–4.2%",
              "rightLabel": "Implied forward yield after FY26 profit jump"
            },
            "anchor": "With a 50%–65%+ historical payout ratio, spot ¥37.77 prices 2027E net profit of RMB 20.5B at just 16.2x P/E. Mean-reversion to 20x yields a ¥46.5 base target (+23.1%).",
            "so": "For domestic insurers and dividend-growth mandates, Hikvision offers a rare combination of growth and ~4% income."
          }
        ],
        "deepDives": [
          {
            "prompt": "After years on the US Entity List, how did Hikvision still deliver double-digit revenue and +38% net profit?",
            "tag": "Geopolitical Resilience",
            "points": [
              {
                "label": "Full Supply-Chain Localization",
                "value": "Fully De-Risked",
                "text": "Years of component transitions completed full domestic substitution across core chips and optics, removing single-supplier foreign bottlenecks."
              },
              {
                "label": "Non-US Overseas Surge",
                "value": "Higher Margin Than Domestic",
                "text": "Rapid expansion across the Middle East, Southeast Asia, Latin America, and Africa steadily lifted overseas share at margins well above domestic levels."
              },
              {
                "label": "Pivot to Enterprise Digitization",
                "value": "EBG + Innovative Units",
                "text": "Reduced reliance on traditional municipal security (PBG) in favor of industrial vision, enterprise digitization, and automotive electronics."
              }
            ]
          }
        ]
      },
      ja: {
        "title": "結論：業績と回収の同時反転が確定、「従来型監視」から「高配当AIoT首位」へ再評価",
        "stance": "現値¥37.77（2027E PER 16.2倍）は順張り反転の初期段階、¥33〜¥37.5への押し目は高勝率の買い場",
        "summary": "3年間に及ぶ地方財政引き締め（PBG低迷）・不動産調整・欧米制裁消化を乗り越え、海康威視は2026年1〜9月期に非の打ち所がない全面反転を示した。売上高は2桁成長（+12.6%の740.44億元）へ復帰し、非経常控除後純利益は+41.52%の126.96億元へ急伸、さらに期末売掛金が14.46億元逆行減少したことで弱気論を完全に粉砕した。",
        "points": [
          {
            "judge": "過去5年で最強の利益反転：非経常控除後+41.52%、純度98.3%",
            "contrast": {
              "left": "+38.55%",
              "leftLabel": "2026年1〜9月期 親会社純利益成長率（129.11億元）",
              "right": "+41.52%",
              "rightLabel": "非経常控除後純利益成長率（126.96億元、純度98.3%）"
            },
            "anchor": "3年連続の1桁停滞を脱し売上高が+12.60%へ回帰。販管費率の大幅圧縮と減損縮小が重なり、通期純利益は180億元（EPS ¥2.04）を射程に捉える。",
            "so": "一過性の補助金頼みではなく、本業の粗利拡大とコスト規律が生んだ正真正銘の反転だ。"
          },
          {
            "judge": "最強のリスク払拭証拠：売上+12.6%の中で売掛金が14.46億元逆行減少",
            "contrast": {
              "left": "298.12億元",
              "leftLabel": "前期末の売掛金残高",
              "right": "283.66億元",
              "rightLabel": "2026年Q3末の売掛金（純減 -14.46億元）"
            },
            "anchor": "かつて弱気派が最も懸念した地方財政悪化による不良債権化は、地方債務処理の進展と低採算立替案件の自主縮小により売掛金4.9%減・FCF大幅改善という結果で覆された。",
            "so": "回収の質の劇的改善により、過去3年間バリュエーションを抑え込んできた最大の足枷が外れた。"
          },
          {
            "judge": "予想配当利回り4%圏＋予想PER 16.2倍、攻守兼備の妙味",
            "contrast": {
              "left": "3.44%",
              "leftLabel": "現在の静的配当利回り（10年国債を約200bp上回る）",
              "right": "3.8%–4.2%",
              "rightLabel": "2026年本決算の大幅増益後に見込まれる予想配当利回り"
            },
            "anchor": "過去通年で配当性向50%〜65%超を維持。現値¥37.77は2027E純利益205億元ベースでPER 16.2倍に過ぎず、適正20倍への回帰で基準目標株価¥46.5（+23.1%）。",
            "so": "国内保険資金や長期配当成長マネーにとって希少な「成長＋高配当」の二重の保険を備える。"
          }
        ],
        "deepDives": [
          {
            "prompt": "米国エンティティリスト制裁下で何年も経つのに、なぜ2桁増収・38%増益を達成できたのか？",
            "tag": "地政学レジリエンス",
            "points": [
              {
                "label": "サプライチェーン完全国産化",
                "value": "制裁耐性を確立",
                "text": "長年の切り替えを経て基幹半導体・光学部品の国産代替を完了し、単一海外サプライヤーへの依存ボトルネックを解消。"
              },
              {
                "label": "非米・海外新興市場の高成長",
                "value": "国内を上回る粗利率",
                "text": "中東・東南アジア・中南米・アフリカなど非米新興市場でシェア拡大を続け、国内より高い粗利率で海外比率を着実に引き上げ。"
              },
              {
                "label": "国内は企業DXへ軸足移行",
                "value": "EBG＋革新事業",
                "text": "従来の地方政府向け監視（PBG）依存から脱却し、産業用マシンビジョン・企業デジタル化・車載電子などの高成長領域へシフト。"
              }
            ]
          }
        ]
      },
      ko: {
        "title": "결론부터: 실적과 수금 동시 반전 확정, '전통 보안'에서 '고배당 AIoT 선도주'로 재평가",
        "stance": "현재가 ¥37.77(2027E PER 16.2배)은 추세 반전 초입, ¥33–¥37.5 조정 시 고승률 매수 기회",
        "summary": "3년간의 지방정부 재정 긴축(PBG 부진), 부동산 침체, 서구 제재 소화를 견뎌낸 하이크비전이 2026년 3분기 누적 흠잡을 데 없는 전면 반전을 입증했다. 매출이 두 자릿수(+12.6%, 740.44억 위안)로 복귀하고 비경상 제외 순이익이 41.52% 급증(126.96억 위안)했으며, 무엇보다 기말 매출채권이 14.46억 위안 역감소하며 공매도 논리를 완전히 무너뜨렸다.",
        "points": [
          {
            "judge": "5년래 최강 실적 반전: 비경상 제외 순이익 +41.52%, 이익 순도 98.3%",
            "contrast": {
              "left": "+38.55%",
              "leftLabel": "2026년 3분기 누적 지배순이익 증가율(129.11억 위안)",
              "right": "+41.52%",
              "rightLabel": "비경상 제외 순이익 증가율(126.96억 위안, 순도 98.3%)"
            },
            "anchor": "3년 연속 한 자릿수 정체를 끝내고 매출이 +12.60%로 복귀했으며, 비용률 대폭 절감과 손상 축소가 맞물려 연간 지배순이익 180억 위안(EPS ¥2.04)을 겨냥한다.",
            "so": "일회성 보조금으로 만든 반등이 아니라 본업 마진 확장과 비용 통제가 만든 진성 반전이다."
          },
          {
            "judge": "최강 리스크 해소 증거: 매출 12.6% 증가에도 매출채권은 14.46억 위안 역감소",
            "contrast": {
              "left": "298.12억 위안",
              "leftLabel": "전년 말 매출채권 잔액",
              "right": "283.66억 위안",
              "rightLabel": "2026년 3분기 말 매출채권(순감 -14.46억 위안)"
            },
            "anchor": "과거 약세론자들이 가장 우려하던 지방정부 부실채권 리스크는 지방부채 해소 진전과 저질 선투자 프로젝트 축소로 매출채권 4.9% 감소 및 FCF 대폭 개선으로 반증됐다.",
            "so": "수금 질의 근본적 개선이 지난 3년간 밸류에이션을 누르던 최대 할인 족쇄를 풀어냈다."
          },
          {
            "judge": "선행 배당수익률 4% 육박 + PER 16.2배 저평가, 공수 겸비 매력",
            "contrast": {
              "left": "3.44%",
              "leftLabel": "현재 정적 배당수익률(10년 국채 대비 약 +200bp)",
              "right": "3.8%–4.2%",
              "rightLabel": "2026년 실적 급증 반영 시 선행 배당수익률"
            },
            "anchor": "역사적으로 50%~65% 이상 배당성향을 유지해 왔다. 현재가 ¥37.77은 2027E 순이익 205억 위안 대비 PER 16.2배에 불과하며, 적정 20배 회귀 시 기준 목표주가 ¥46.5(+23.1%)다.",
            "so": "국내 보험 자금과 장기 배당성장 자금에 드문 '성장 + 고배당' 이중 안전판을 제공한다."
          }
        ],
        "deepDives": [
          {
            "prompt": "미국 제재 리스트 등재 수년 만에 어떻게 매출 두 자릿수·순이익 38% 성장을 이뤘는가?",
            "tag": "지정학 회복력",
            "points": [
              {
                "label": "공급망 전면 국산화",
                "value": "완전 탈민감화",
                "text": "수년간의 전환을 거쳐 핵심 칩과 광학 부품의 전 공급망 국산 대체를 완료해 해외 단일 공급사 병목을 해소했다."
              },
              {
                "label": "비미국 해외 신흥시장 고성장",
                "value": "내수 대비 높은 마진",
                "text": "중동·동남아·중남미·아프리카 등 비미국 신흥시장에서 꾸준히 점유율을 넓히며 내수보다 높은 마진으로 해외 비중을 키웠다."
              },
              {
                "label": "내수 기업 디지털 전환 피벗",
                "value": "EBG + 혁신 사업",
                "text": "전통 지방정부 보안(PBG) 단일 의존에서 벗어나 산업용 머신비전·기업 디지털화·자동차 전장 등 고성장 트랙으로 전환했다."
              }
            ]
          }
        ]
      },
    },
    {
      id: "pnl-sheet",
      released: true,
      layout: "sheet",
      source: "海康威视 2026 年三季报官方 PDF（2026-10-16）与盈利预测",
      zh: {
        title: "核心账本体检：高纯度净利暴涨 + 应收逆势瘦身",
        stance: "三季报几乎找不出财务瑕疵，2026 全年净利冲向 180 亿、2027 迈向 205 亿",
        summary:
          "把 2026 前三季度利润表、应收账款变化与今明两年盈利预测排在一张账单上，海康威视的“基本面质变”一目了然。",
        sheet: {
          caption: "海康威视 2026 三季报核心对账与 2026–2027E 盈利锚（单位：人民币亿元）",
          headers: ["核心金额 / 指标", "对比基准（同比或上年末）", "买方质量拆解"],
          rows: [
            {
              label: "营业收入（9M 2026）",
              tone: "good",
              cells: ["740.44", "+12.60% 同比", "结束 3 年个位数停滞，重回双位数稳健增长"],
            },
            {
              label: "归母净利润（9M 2026）",
              tone: "good",
              cells: ["129.11", "+38.55% 同比", "创近 5 年同期最高增速，控费与减值收窄共振"],
            },
            {
              label: "扣非归母净利润（9M 2026）",
              tone: "good",
              cells: ["126.96", "+41.52%（纯度 98.3%）", "完全由核心主业毛利扩张与运营提效驱动"],
            },
            {
              label: "应收账款期末余额",
              tone: "good",
              cells: ["283.66", "较上年末 -14.46 亿（-4.9%）", "最强排雷铁证：营收大增而应收反降，回款质变"],
            },
            {
              label: "2026E 全年归母净利预测",
              tone: "info",
              cells: ["~180.0（EPS ¥2.04）", "现价 18.5 倍 P/E", "结合 Q4 传统旺季，支撑前瞻股息率升至 3.8%–4.2%"],
            },
            {
              label: "2027E 全年归母净利预测",
              tone: "good",
              rowKind: "total",
              cells: ["~205.0（EPS ¥2.33）", "+13.9% / 16.2 倍 P/E", "EBG + 海外新兴市场 + 创新业务全面进入收割期"],
            },
          ],
        },
        deepDives: [
          {
            prompt: "海康的“高分红 + 低负债”底盘到底有多稳？",
            tag: "红利与资产负债表",
            points: [
              {
                label: "历史分红基因",
                value: "50%–65%+ 派息率",
                text: "常年保持极低有息负债与充沛净现金，资本开支收缩叠加应收压降，自由现金流持续增厚。",
              },
              {
                label: "股债利差优势",
                value: "超 10 年国债 +200 个基点",
                text: "当前 3.44% 静态股息率已大幅跑赢 1.50% 的中国 10 年期国债，2026 年报提息后对险资吸引力更强。",
              },
            ],
          },
        ],
      },
      en: {
        "title": "Core Ledger Audit: High-Purity Profit Surge + Shrinking Receivables",
        "stance": "Virtually blemish-free 9M report puts 2026E net profit at RMB 18.0B and 2027E at RMB 20.5B",
        "summary": "Lining up 9M 2026 P&L, receivables contraction, and 2026–2027E earnings anchors makes Hikvision's fundamental inflection unmistakable.",
        "sheet": {
          "caption": "Hikvision 9M 2026 Core Audit & 2026–2027E Earnings Anchors (RMB Billions)",
          "headers": [
            "Key Figure / Metric",
            "Benchmark (YoY or Prior YE)",
            "Buy-Side Quality Audit"
          ],
          "rows": [
            {
              "label": "Revenue (9M 2026)",
              "tone": "good",
              "cells": [
                "74.044",
                "+12.60% YoY",
                "Ends 3 years of single-digit drift; back to solid double-digit growth"
              ]
            },
            {
              "label": "Net Profit (9M 2026)",
              "tone": "good",
              "cells": [
                "12.911",
                "+38.55% YoY",
                "Fastest 9M growth in 5 years; cost discipline + lower impairments"
              ]
            },
            {
              "label": "Recurring Net Profit (9M 2026)",
              "tone": "good",
              "cells": [
                "12.696",
                "+41.52% (98.3% purity)",
                "Driven purely by core gross-margin expansion and efficiency"
              ]
            },
            {
              "label": "Accounts Receivable (Period-End)",
              "tone": "good",
              "cells": [
                "28.366",
                "-RMB 1.446B vs. YE (-4.9%)",
                "Strongest proof: sales jumped while receivables fell—collection upgrade"
              ]
            },
            {
              "label": "2026E Full-Year Net Profit",
              "tone": "info",
              "cells": [
                "~18.0 (EPS ¥2.04)",
                "18.5x P/E at spot",
                "With Q4 seasonal peak, supports forward yield rising to 3.8%–4.2%"
              ]
            },
            {
              "label": "2027E Full-Year Net Profit",
              "tone": "good",
              "rowKind": "total",
              "cells": [
                "~20.5 (EPS ¥2.33)",
                "+13.9% / 16.2x P/E",
                "EBG + emerging overseas + innovative units enter full harvest phase"
              ]
            }
          ]
        },
        "deepDives": [
          {
            "prompt": "How solid is Hikvision's high-dividend, low-leverage foundation?",
            "tag": "Dividends & Balance Sheet",
            "points": [
              {
                "label": "Dividend DNA",
                "value": "50%–65%+ Payout",
                "text": "Consistently low interest-bearing debt and ample net cash; tighter CapEx plus shrinking receivables keep thickening free cash flow."
              },
              {
                "label": "Equity-Bond Yield Spread",
                "value": "+200 bps vs. 10Y CGB",
                "text": "The 3.44% static yield already beats China's 1.50% 10-year sovereign yield handsomely; a FY26 dividend hike widens appeal for insurers."
              }
            ]
          }
        ]
      },
      ja: {
        "title": "主要財務診断：高純度の純利益急増＋売掛金の逆行スリム化",
        "stance": "財務上の瑕疵が見当たらない3Q決算、2026年通期180億元・2027年205億元へ",
        "summary": "2026年1〜9月期損益・売掛金変化・今来期予想を一覧にすると、海康威視の「ファンダメンタルズの質的変化」が一目瞭然となる。",
        "sheet": {
          "caption": "海康威視 2026年3Q主要照合と2026–2027E利益基準（単位：億元）",
          "headers": [
            "主要金額／指標",
            "比較基準（前年比・前期末比）",
            "バイサイド品質診断"
          ],
          "rows": [
            {
              "label": "売上高（9M 2026）",
              "tone": "good",
              "cells": [
                "740.44",
                "+12.60% 前年比",
                "3年間の1桁停滞を脱し、堅調な2桁成長へ復帰"
              ]
            },
            {
              "label": "親会社帰属純利益（9M 2026）",
              "tone": "good",
              "cells": [
                "129.11",
                "+38.55% 前年比",
                "過去5年同期で最高伸び率、費用抑制と減損縮小が共鳴"
              ]
            },
            {
              "label": "非経常控除後純利益（9M 2026）",
              "tone": "good",
              "cells": [
                "126.96",
                "+41.52%（純度 98.3%）",
                "中核事業の粗利拡大と運営効率化による純粋な増益"
              ]
            },
            {
              "label": "売掛金期末残高",
              "tone": "good",
              "cells": [
                "283.66",
                "前期末比 -14.46億元（-4.9%）",
                "最強の証拠：増収下で売掛金が減少、回収の質が激変"
              ]
            },
            {
              "label": "2026E通期 親会社純利益予想",
              "tone": "info",
              "cells": [
                "~180.0（EPS ¥2.04）",
                "現値 PER 18.5倍",
                "Q4繁忙期を加味し、予想配当利回りの3.8%〜4.2%上昇を裏付け"
              ]
            },
            {
              "label": "2027E通期 親会社純利益予想",
              "tone": "good",
              "rowKind": "total",
              "cells": [
                "~205.0（EPS ¥2.33）",
                "+13.9% / PER 16.2倍",
                "EBG＋海外新興市場＋革新事業が全面収穫期へ"
              ]
            }
          ]
        },
        "deepDives": [
          {
            "prompt": "海康威視の「高配当＋低負債」基盤はどれほど盤石か？",
            "tag": "配当とB/S",
            "points": [
              {
                "label": "高配当のDNA",
                "value": "配当性向50%〜65%超",
                "text": "通年で極めて低い有利子負債と潤沢な純現金を維持。設備投資抑制と売掛金縮小でFCFが一段と厚みを増す。"
              },
              {
                "label": "株式・国債利回り格差",
                "value": "10年国債比 +200bp",
                "text": "現在の静的利回り3.44%でも1.50%の中国10年国債を大幅上回り、2026年本決算の増配で保険資金への訴求力がさらに高まる。"
              }
            ]
          }
        ]
      },
      ko: {
        "title": "핵심 재무제표 점검: 고순도 순이익 급증 + 매출채권 역감소 다이어트",
        "stance": "재무적 흠결이 거의 없는 3분기 실적, 2026년 연간 180억 위안·2027년 205억 위안 겨냥",
        "summary": "2026년 3분기 누적 손익, 매출채권 변화 및 2026~2027년 실적 전망을 한 표에 정리하면 하이크비전의 '펀더멘털 질적 전환'이 한눈에 드러난다.",
        "sheet": {
          "caption": "하이크비전 2026년 3분기 핵심 대조 및 2026–2027E 이익 기준(단위: 억 위안)",
          "headers": [
            "핵심 금액 / 지표",
            "비교 기준(전년비·전년말비)",
            "바이사이드 품질 분석"
          ],
          "rows": [
            {
              "label": "매출액(9M 2026)",
              "tone": "good",
              "cells": [
                "740.44",
                "+12.60% 전년비",
                "3년간의 한 자릿수 정체 종료, 두 자릿수 안정 성장 복귀"
              ]
            },
            {
              "label": "지배주주 순이익(9M 2026)",
              "tone": "good",
              "cells": [
                "129.11",
                "+38.55% 전년비",
                "최근 5년 동기 최고 성장률, 비용 통제·손상 축소 공명"
              ]
            },
            {
              "label": "비경상 제외 순이익(9M 2026)",
              "tone": "good",
              "cells": [
                "126.96",
                "+41.52% (순도 98.3%)",
                "핵심 본업 마진 확장과 운영 효율화가 100% 견인"
              ]
            },
            {
              "label": "매출채권 기말 잔액",
              "tone": "good",
              "cells": [
                "283.66",
                "전년말비 -14.46억 위안(-4.9%)",
                "최강 증거: 매출 급증 속 매출채권 역감소, 수금 질적 전환"
              ]
            },
            {
              "label": "2026E 연간 지배순이익 전망",
              "tone": "info",
              "cells": [
                "~180.0 (EPS ¥2.04)",
                "현재가 PER 18.5배",
                "4분기 전통 성수기 감안 시 선행 배당수익률 3.8%~4.2% 지지"
              ]
            },
            {
              "label": "2027E 연간 지배순이익 전망",
              "tone": "good",
              "rowKind": "total",
              "cells": [
                "~205.0 (EPS ¥2.33)",
                "+13.9% / PER 16.2배",
                "EBG + 해외 신흥시장 + 혁신 사업 전면 수확기 진입"
              ]
            }
          ]
        },
        "deepDives": [
          {
            "prompt": "하이크비전의 '고배당 + 저부채' 기반은 얼마나 탄탄한가?",
            "tag": "배당 및 재무상태표",
            "points": [
              {
                "label": "역사적 배당 DNA",
                "value": "50%~65%+ 배당성향",
                "text": "극도로 낮은 이자부 부채와 풍부한 순현금을 상시 유지하며, 설비투자 축소와 매출채권 감소로 FCF가 지속 확대 중이다."
              },
              {
                "label": "주식-국채 금리차 우위",
                "value": "10년 국채 대비 +200bp",
                "text": "현재 정적 배당수익률 3.44%만으로도 중국 10년 국채(1.50%)를 크게 상회하며 2026년 배당 증액 시 보험 자금 매력이 더욱 커진다."
              }
            ]
          }
        ]
      },
    },
    {
      id: "moat-engines",
      released: true,
      layout: "compare",
      source: "海康威视业务架构与创新业务矩阵公开披露",
      zh: {
        title: "业务跃迁：从“摄像头硬件”升级为“观澜大模型 + 创新业务集群”",
        stance: "传统安防提供全球规模底座，机器人、汽车电子与热成像接棒利润增长引擎",
        summary:
          "如果还把海康威视当成一家卖监控摄像头的公司，就会严重低估它的第二曲线——旗下多块创新业务已在 2026 年集体跨过投入期、步入盈利收割期。",
        compare: {
          left: {
            name: "核心底座：全球物联感知 + 观澜大模型",
            lines: [
              "全球无可匹敌的物联感知与光学制造规模底座，已完成全供应链国产化",
              "非美海外市场（中东、东南亚、拉美、非洲）持续高增且毛利率高于国内",
              "观澜行业大模型深度下沉工业质检、能源电力巡检与智慧园区核心场景",
              "推动客户从“买单机硬件”升级为“买高毛利软硬一体解决方案”",
            ],
          },
          right: {
            name: "爆发第二曲线：五大创新业务进入收割期",
            lines: [
              "海康机器人：机器视觉与 AMR 移动机器人对标基恩士部分产线自动化场景",
              "海康汽车电子：智能座舱与 ADAS 车载摄像头全面放量，绑定国产车企出海",
              "海康微影（热成像）与海康睿影：工业测温、安检与医疗影像高毛利细分赛道",
              "萤石网络等消费与智能家居业务稳健贡献现金流，形成多元抗周期矩阵",
            ],
          },
        },
      },
      en: {
        "title": "Business Evolution: From Camera Hardware to Guanlan AI Models + Innovative Business Cluster",
        "stance": "Core security supplies global scale; robotics, auto electronics, and thermal imaging take over profit growth",
        "summary": "Viewing Hikvision merely as a surveillance-camera vendor badly undervalues its second curve—multiple innovative subsidiaries crossed the investment phase in 2026 and entered profit harvesting.",
        "compare": {
          "left": {
            "name": "Core Base: Global AIoT Sensing + Guanlan Foundation Models",
            "lines": [
              "Unrivaled global IoT sensing and optical manufacturing scale, now 100% domestically supplied",
              "Non-US overseas markets (Middle East, SE Asia, LatAm, Africa) grow fast at higher margins than domestic",
              "Guanlan vertical AI models penetrate industrial QA, energy-grid inspection, and smart campuses",
              "Upgrades customers from standalone hardware boxes to higher-margin integrated software-hardware solutions"
            ]
          },
          "right": {
            "name": "Breakout Second Curve: Five Innovative Units Harvesting Profit",
            "lines": [
              "Hikrobot: machine vision and AMRs competing in factory automation segments alongside Keyence",
              "HikAuto: smart cockpit and ADAS automotive cameras scaling rapidly with Chinese OEM exports",
              "Hikmicro (thermal imaging) & Hikrayin: high-margin industrial thermography, security inspection, and medical imaging",
              "EZVIZ smart home and consumer units contribute steady cash flow across a diversified, cycle-resistant matrix"
            ]
          }
        }
      },
      ja: {
        "title": "事業の跳躍：「監視カメラ」から「観瀾AIモデル＋革新事業群」へ進化",
        "stance": "従来型セキュリティが世界的規模の土台を支え、ロボット・車載電子・サーマルイメージングが利益成長を牽引",
        "summary": "海康威視を単なる監視カメラメーカーとみなせば、第2曲線を大きく過小評価することになる。傘下の複数革新事業は2026年に一斉に投資期を越え、収益刈り取り期へ入った。",
        "compare": {
          "left": {
            "name": "中核基盤：グローバルIoTセンシング＋観瀾大規模モデル",
            "lines": [
              "世界無比のIoTセンシング・光学製造規模を誇り、サプライチェーン完全国産化を達成",
              "非米海外市場（中東・東南アジア・中南米・アフリカ）が高成長を続け国内を上回る粗利率を確保",
              "産業特化型「観瀾」AIモデルが工場外観検査・電力巡回・スマートパークの現場へ深く浸透",
              "顧客を単体ハード購入から高粗利のソフト・ハード一体ソリューション購入へ引き上げ"
            ]
          },
          "right": {
            "name": "爆発する第2曲線：5大革新事業が収穫期へ突入",
            "lines": [
              "海康ロボット：マシンビジョンとAMR自律搬送ロボットでキーエンス領域の一部工場自動化に対抗",
              "海康汽車電子：スマートコックピット・ADAS車載カメラが中国完成車メーカーの輸出増と連動し急拡大",
              "海康微影（サーマル）・海康睿影：産業用温度計測・保安検査・医療画像の高粗利ニッチ領域",
              "蛍石ネットワーク等のスマートホーム事業も安定CFを創出し、多角的な景気耐性マトリクスを形成"
            ]
          }
        }
      },
      ko: {
        "title": "사업 도약: 'CCTV 하드웨어'에서 '관란 AI 모델 + 혁신 사업 클러스터'로 진화",
        "stance": "전통 보안이 글로벌 규모의 토대를 지키고, 로봇·자동차 전장·열화상이 이익 성장 엔진을 이어받는다",
        "summary": "하이크비전을 단순 감시카메라 회사로만 보면 제2곡선을 심각하게 저평가하게 된다. 산하 다수 혁신 사업부가 2026년 일제히 투자기를 지나 이익 수확기에 진입했다.",
        "compare": {
          "left": {
            "name": "핵심 토대: 글로벌 AIoT 센싱 + 관란 산업용 대형 모델",
            "lines": [
              "글로벌 독보적 IoT 센싱·광학 제조 규모 기반을 보유하고 전 공급망 국산화 완료",
              "비미국 해외 시장(중동·동남아·중남미·아프리카)이 내수보다 높은 마진으로 고속 성장 지속",
              "관란 산업용 AI 모델이 산업 품질검사·전력 순찰·스마트 캠퍼스 핵심 현장에 깊숙이 침투",
              "고객의 구매를 단품 하드웨어에서 고마진 소프트웨어·하드웨어 통합 솔루션으로 업그레이드"
            ]
          },
          "right": {
            "name": "폭발하는 제2곡선: 5대 혁신 사업 수확기 진입",
            "lines": [
              "하이크로봇: 머신비전과 AMR 자율주행 로봇으로 키엔스 일부 공장 자동화 영역에 도전",
              "하이크오토: 스마트 콕핏 및 ADAS 차량용 카메라가 중국 완성차 수출과 맞물려 본격 증량",
              "하이크마이크로(열화상)·하이크레이인: 산업용 온도 측정·보안 검색·의료 영상 고마진 틈새 시장",
              "이즈비즈(EZVIZ) 등 스마트홈 사업이 안정적 현금흐름을 기여하며 다원적 경기 방어 매트릭스 구축"
            ]
          }
        }
      },
    },
    {
      id: "rerating-flow",
      released: true,
      layout: "flow",
      source: "海康威视 2027 估值重估路径推演",
      zh: {
        title: "重估路线图：从 16 倍传统安防向 20–23 倍 AIoT 龙头跃迁",
        stance: "盯紧 2 月业绩快报破 180 亿 + 4 月年报分红提振与应收继续压降",
        summary:
          "海康当前接近 52 周高点 ¥39.18，但估值仍处在历史中下沿。只要 2027 上半年两项硬指标落地，戴维斯双击仍未走完。",
        flow: {
          caption: "海康威视估值重估三步催化与证伪红线",
          kickers: ["前期压制", "反转催化", "重估兑现"],
          stages: [
            {
              title: "第一步：业绩快报坐实 180 亿全年盈利反转",
              badge: "2027.02 催化窗",
              tone: "fast",
              bottleneck: "市场仍需确认 Q4 传统旺季没有出现突发性减值或政府项目延迟验收。",
              catalyst: "2027 年 2 月业绩快报验证 2026 全年归母净利突破 180 亿（同比 +30%+）。",
              result: "彻底确立 3 年调整期结束，吸引机构从低配回补至标配。",
              metric: "全年每股收益锚定 ¥2.04，对应现价 18.5 倍。",
            },
            {
              title: "第二步：年报抛出 4% 级别高股息 + 应收再瘦身",
              badge: "2027.04 核心催化",
              tone: "mid",
              bottleneck: "部分资金仍疑虑 Q3 应收下降 14.5 亿只是单季季节性波动。",
              catalyst: "2026 正式年报确认应收账款持续压降，并维持 55%–60%+ 高派息率，股息率逼近 4%。",
              result: "险资与红利策略资金大举流入，把估值锚从传统安防切换至高息科技白马。",
              metric: "基准目标价 ¥46.5（20 倍 2027E，+23.1%）。",
            },
            {
              title: "第三步：工业 AIoT 大模型与机器人/汽车电子估值释放",
              badge: "中期成长双击",
              tone: "long",
              bottleneck: "传统安防标签长期压制市盈率难以突破 20 倍天花板。",
              catalyst: "观澜大模型落地工业质检 + 机器人与汽车电子收入利润占比持续抬升。",
              result: "2027 净利冲向 225 亿并享 23 倍科技溢价，乐观情景看 ¥58.7（+55.4%）。",
              metric: "研发费率需保持稳定，严防盲目压缩研发导致 AI 视觉掉队。",
            },
            {
              title: "证伪红线：应收反弹破 330 亿或欧美二次制裁波及新兴市场",
              badge: "⚠️ 否决红线",
              tone: "warn",
              bottleneck: "若地方财政恶化令应收再度飙升突破 330 亿，或国内大华/华为/宇视重启价格战。",
              catalyst: "叠加欧美二次制裁升级冲击中东/拉美/东南亚出海渠道。",
              result: "2027 净利停滞 180 亿、市盈率压回 16 倍，股价回撤测试 ¥32.5 支撑。",
              metric: "五大否决红线任一触发即果断减仓。",
            },
          ],
        },
      },
      en: {
        "title": "Re-Rating Roadmap: Climbing From 16x Legacy Security to 20–23x AIoT Leader",
        "stance": "Track Feb preliminary earnings topping RMB 18B + April annual dividend hike and further receivables drop",
        "summary": "Shares sit near their ¥39.18 52-week high, yet valuation remains in the lower-middle historical band. Two H1 2027 proofs keep the Davis Double Play intact.",
        "flow": {
          "caption": "Hikvision Three-Step Re-Rating Catalysts & Veto Red Lines",
          "kickers": [
            "Prior Overhang",
            "Reversal Catalyst",
            "Re-Rating Payoff"
          ],
          "stages": [
            {
              "title": "Step 1: Preliminary Results Lock In RMB 18B Full-Year Turnaround",
              "badge": "Feb 2027 Catalyst Window",
              "tone": "fast",
              "bottleneck": "Investors still want confirmation that peak Q4 saw no surprise impairments or delayed government acceptances.",
              "catalyst": "Feb 2027 preliminary report verifies FY26 net profit topping RMB 18B (+30%+ YoY).",
              "result": "Definitively closes the 3-year downturn, prompting institutions to rebuild from underweight to benchmark.",
              "metric": "FY26 EPS anchored at ¥2.04 (18.5x at spot)."
            },
            {
              "title": "Step 2: Annual Report Delivers ~4% Yield + Further Receivables Reduction",
              "badge": "Apr 2027 Core Catalyst",
              "tone": "mid",
              "bottleneck": "Some skeptics wonder if Q3's RMB 1.45B receivables drop was merely seasonal.",
              "catalyst": "FY26 annual report confirms sustained receivables compression plus a 55%–60%+ payout, pushing yield near 4%.",
              "result": "Insurers and dividend funds pile in, re-anchoring Hikvision from legacy security to high-yield tech blue chip.",
              "metric": "Base target ¥46.5 (20x 2027E, +23.1%)."
            },
            {
              "title": "Step 3: Industrial AIoT & Robotics/Auto-Electronics Multiple Expansion",
              "badge": "Medium-Term Double Play",
              "tone": "long",
              "bottleneck": "The 'legacy security' label has long capped P/E at 20x.",
              "catalyst": "Commercial traction for Guanlan industrial models plus rising profit share from robotics and auto electronics.",
              "result": "2027 net profit reaches RMB 22.5B at a 23x tech multiple—bull case ¥58.7 (+55.4%).",
              "metric": "R&D ratio must stay disciplined; avoid cutting R&D and falling behind in AI vision."
            },
            {
              "title": "Falsification Red Line: Receivables Rebound >RMB 33B or Secondary Sanctions Hit EM",
              "badge": "⚠️ Veto Red Line",
              "tone": "warn",
              "bottleneck": "Local-fiscal relapse pushes receivables back above RMB 33B, or Dahua/Huawei/Uniview reignite a domestic price war.",
              "catalyst": "Compounded by secondary US/EU sanctions disrupting Middle East, LatAm, or SE Asia channels.",
              "result": "2027 net profit stalls at RMB 18B and P/E slips back to 16x, testing ¥32.5 support.",
              "metric": "Trim decisively if any of the five veto red lines trigger."
            }
          ]
        }
      },
      ja: {
        "title": "再評価ロードマップ：16倍の従来型監視から20〜23倍のAIoT首位へ跳躍",
        "stance": "2月業績速報の180億元突破＋4月本決算の増配と売掛金一段圧縮を注視",
        "summary": "株価は52週高値¥39.18付近にあるが、バリュエーションは依然として過去レンジの下位〜中位。2027年上期に2つの実証が揃えばデイビス・ダブルはなお継続する。",
        "flow": {
          "caption": "海康威視 バリュエーション再評価の3段階カタリストと反証レッドライン",
          "kickers": [
            "従来の抑圧要因",
            "反転カタリスト",
            "再評価の実現"
          ],
          "stages": [
            {
              "title": "第1段階：業績速報で通期180億元の利益反転を確定",
              "badge": "2027.02 カタリスト窓",
              "tone": "fast",
              "bottleneck": "Q4繁忙期に突発減損や自治体案件の検収遅延がないか市場はまだ確認待ち。",
              "catalyst": "2027年2月の業績速報で2026年通期純利益180億元突破（前年比+30%超）を実証。",
              "result": "3年間の調整終了を完全に確立し、機関投資家のアンダーウェイト解消を誘発。",
              "metric": "通期EPS ¥2.04基準、現値でPER 18.5倍。"
            },
            {
              "title": "第2段階：本決算で4%級の高配当と売掛金の一段圧縮を提示",
              "badge": "2027.04 核心カタリスト",
              "tone": "mid",
              "bottleneck": "Q3の売掛金14.5億元減は単季の季節変動に過ぎないのではとの疑念が一部に残る。",
              "catalyst": "2026年正式本決算で売掛金継続縮小と55%〜60%超の高配当性向を確認、利回りが4%へ接近。",
              "result": "保険資金と高配当戦略マネーが大挙流入し、評価軸を高配当テック優良株へ転換。",
              "metric": "基準目標株価¥46.5（2027E PER 20倍、+23.1%）。"
            },
            {
              "title": "第3段階：産業AIoT大規模モデルとロボット／車載電子の成長再評価",
              "badge": "中期成長ダブルプレイ",
              "tone": "long",
              "bottleneck": "従来型セキュリティのレッテルが長期にわたりPER 20倍の天井を形成。",
              "catalyst": "観瀾モデルの工場検査実装＋ロボット・車載電子の売上・利益構成比が継続上昇。",
              "result": "2027年純利益225億元かつテックプレミアム23倍へ、強気シナリオは¥58.7（+55.4%）。",
              "metric": "研究開発費率を安定維持し、安易なR&D削減によるAI視覚での後退を厳戒。"
            },
            {
              "title": "反証レッドライン：売掛金330億元再突破または欧米二次制裁の新興国波及",
              "badge": "⚠️ 否決レッドライン",
              "tone": "warn",
              "bottleneck": "地方財政再悪化で売掛金が330億元超へ急反発、あるいは大華・華為・宇視が国内価格戦を再開。",
              "catalyst": "欧米の二次制裁強化で中東・中南米・東南アジアの販路が打撃を受ける展開。",
              "result": "2027年純利益は180億元で停滞、PER 16倍へ後退し株価は¥32.5支持線を試す。",
              "metric": "5大否決レッドラインのいずれかに抵触すれば即座に減倉。"
            }
          ]
        }
      },
      ko: {
        "title": "재평가 로드맵: 16배 전통 보안에서 20~23배 AIoT 선도주로 도약",
        "stance": "2월 잠정실적 180억 위안 돌파 + 4월 연간 배당 확대와 매출채권 추가 축소 주시",
        "summary": "주가는 52주 고점 ¥39.18 부근이나 밸류에이션은 여전히 과거 중하단이다. 2027년 상반기 두 가지 핵심 검증이 안착하면 데이비스 더블은 이어진다.",
        "flow": {
          "caption": "하이크비전 밸류에이션 재평가 3단계 촉매 및 반증 레드라인",
          "kickers": [
            "기존 억압 요인",
            "반전 촉매",
            "재평가 실현"
          ],
          "stages": [
            {
              "title": "1단계: 잠정실적으로 연간 180억 위안 실적 반전 확정",
              "badge": "2027.02 촉매 창",
              "tone": "fast",
              "bottleneck": "4분기 성수기에 돌발 손상이나 정부 프로젝트 검수 지연이 없는지 시장이 최종 확인 대기.",
              "catalyst": "2027년 2월 잠정실적에서 2026년 연간 지배순이익 180억 위안 돌파(전년비 +30%+) 입증.",
              "result": "3년 조정기 종료를 완전히 확정하며 기관의 비중 축소에서 중립·확대 전환 유도.",
              "metric": "연간 EPS ¥2.04 기준, 현재가 PER 18.5배."
            },
            {
              "title": "2단계: 연간 실적에서 4%대 고배당 + 매출채권 추가 축소 발표",
              "badge": "2027.04 핵심 촉매",
              "tone": "mid",
              "bottleneck": "3분기 매출채권 14.5억 위안 감소가 일시적 계절 요인일 수 있다는 의구심 일부 잔존.",
              "catalyst": "2026년 공식 연간 실적에서 매출채권 지속 축소와 55%~60%+ 고배당성향 유지, 배당수익률 4% 육박.",
              "result": "보험·배당 자금이 대거 유입되며 밸류에이션 기준이 전통 보안에서 고배당 테크 블루칩으로 전환.",
              "metric": "기준 목표주가 ¥46.5(2027E 20배, +23.1%)."
            },
            {
              "title": "3단계: 산업 AIoT 대형 모델과 로봇·전장 사업 밸류에이션 해방",
              "badge": "중기 성장 더블플레이",
              "tone": "long",
              "bottleneck": "전통 보안 꼬리표가 장기간 PER 20배 상단을 제약.",
              "catalyst": "관란 모델의 산업 품질검사 안착 + 로봇·자동차 전장 매출·이익 비중 지속 상승.",
              "result": "2027년 순이익 225억 위안 달성 및 테크 프리미엄 23배 부여, 낙관 시나리오 ¥58.7(+55.4%).",
              "metric": "R&D 비율 안정 유지 필수, 무리한 R&D 축소로 AI 비전 경쟁력 약화 경계."
            },
            {
              "title": "반증 레드라인: 매출채권 330억 위안 재돌파 또는 서구 2차 제재의 신흥시장 파급",
              "badge": "⚠️ 거부 레드라인",
              "tone": "warn",
              "bottleneck": "지방재정 재악화로 매출채권이 330억 위안을 돌파하거나 다화·화웨이·유니뷰가 가격 전쟁 재개.",
              "catalyst": "서구 2차 제재 강화로 중동·중남미·동남아 수출 채널 타격 동반.",
              "result": "2027년 순이익 180억 위안 정체, PER 16배로 후퇴하며 주가 ¥32.5 지지선 테스트.",
              "metric": "5대 거부 레드라인 중 하나라도 촉발 시 과감히 비중 축소."
            }
          ]
        }
      },
    },
    {
      id: "valuation",
      released: true,
      layout: "scenarios",
      source: "海康威视 2026-12-31 收盘价 ¥37.77 及 2027E 盈利模型",
      zh: {
        title: "12 个月三情景标尺与买入纪律",
        stance: "现价 ¥37.77 处于右侧反转初期，赔率 1.65:1，评级买入（回撤 ¥33.0–¥37.5 果断加仓）",
        summary:
          "当前总市值 3,329.6 亿（总股本约 88.15 亿股），对应 2027E 基准净利 205 亿仅 16.2 倍市盈率。下有近 4% 前瞻股息率与低负债净现金护体，上有业绩与估值双重修复空间。",
        scenarios: {
          caption: "海康威视 12 个月目标价标尺（竖线锚定 2026-12-31 收盘价 ¥37.77）",
          cards: [
            {
              tag: "乐观情景 · AIoT + 机器人/车电爆发",
              title: "净利达 225 亿并重估 23 倍科技中枢，上行空间超五成",
              headline: "¥58.7",
              tone: "bull",
              range: {
                min: 53,
                max: 58.7,
                scaleMax: 65,
                baseline: 37.77,
                baselineLabel: "现价 ¥37.77",
                unit: " 元",
              },
              metrics: [
                { label: "2027E 归母净利", value: "225 亿元" },
                { label: "目标市盈率", value: "23.0 倍" },
                { label: "潜在空间", value: "+55.4%" },
              ],
              premise: "观澜大模型商业化加速，机器人与汽车电子爆发，打破传统安防估值天花板。",
              verdict: "从周期反转迈向科技成长重估。",
            },
            {
              tag: "基准情景 · 业绩回款双升 + 高息重估",
              title: "2027 净利稳健达 205 亿，回归 20 倍合理估值中枢",
              headline: "¥46.5",
              tone: "base",
              range: {
                min: 43,
                max: 46.5,
                scaleMax: 65,
                baseline: 37.77,
                baselineLabel: "现价 ¥37.77",
                unit: " 元",
              },
              metrics: [
                { label: "2027E 归母净利", value: "205 亿元" },
                { label: "目标市盈率", value: "20.0 倍" },
                { label: "潜在空间", value: "+23.1%" },
              ],
              premise: "国内 EBG + 非美海外 + 创新业务驱动营收增 12%，应收持续压降且分红提振。",
              verdict: "赔率 1.65:1，现价即可分批配置，若回撤至 ¥33.0–¥37.5 属于黄金买点。",
            },
            {
              tag: "悲观情景 · 财政回款反复 + 制裁升级",
              title: "净利停滞 180 亿，估值压回 16 倍防守下沿",
              headline: "¥32.5",
              tone: "bear",
              range: {
                min: 30,
                max: 32.5,
                scaleMax: 65,
                baseline: 37.77,
                baselineLabel: "现价 ¥37.77",
                unit: " 元",
              },
              metrics: [
                { label: "2027E 归母净利", value: "180 亿元" },
                { label: "目标市盈率", value: "16.0 倍" },
                { label: "潜在空间", value: "-14.0%" },
              ],
              premise: "地方财政回款再度转差叠加欧美制裁波及海外新兴市场渠道。",
              verdict: "4% 级别股息率与极低负债率有效封堵深跌空间。",
            },
          ],
          gauges: {
            title: "未来 6–12 个月必盯 4 根验证指针",
            items: [
              { index: "1", label: "2026 年度业绩快报（2027.02）", signal: "核验全年归母净利是否顺利跨过 180 亿大关。" },
              { index: "2", label: "2026 正式年报与分红（2027.04）", signal: "检验每股分红增幅能否把前瞻股息率推向 4%，且期末应收账款继续压降。" },
              { index: "3", label: "应收账款 330 亿红线", signal: "严防应收账款增速再次跑赢营收或突破 330 亿警戒线。" },
              { index: "4", label: "创新业务与研发投入纪律", signal: "跟踪机器人/汽车电子利润贡献及研发费率保持稳定。" },
            ],
          },
        },
      },
      en: {
        "title": "12-Month Scenario Ruler & Buying Discipline",
        "stance": "At ¥37.77 in early right-side reversal with 1.65:1 payoff—rated Buy (add decisively on ¥33.0–¥37.5 dips)",
        "summary": "At a RMB 332.96B market cap (~8.815B shares), Hikvision trades at just 16.2x 2027E base net profit of RMB 20.5B. Downside is cushioned by a ~4% forward yield and net-cash balance sheet, while upside combines earnings growth and multiple expansion.",
        "scenarios": {
          "caption": "Hikvision 12-Month Target Price Ruler (Baseline: Dec 31, 2026 close ¥37.77)",
          "cards": [
            {
              "tag": "Bull Case · AIoT + Robotics/Auto Breakout",
              "title": "Net profit hits RMB 22.5B at a 23x tech multiple—over 55% upside",
              "headline": "¥58.7",
              "tone": "bull",
              "range": {
                "min": 53,
                "max": 58.7,
                "scaleMax": 65,
                "baseline": 37.77,
                "baselineLabel": "Spot ¥37.77",
                "unit": " RMB"
              },
              "metrics": [
                {
                  "label": "2027E Net Profit",
                  "value": "RMB 22.5B"
                },
                {
                  "label": "Target P/E",
                  "value": "23.0x"
                },
                {
                  "label": "Implied Upside",
                  "value": "+55.4%"
                }
              ],
              "premise": "Guanlan AI commercialization accelerates alongside robotics and auto-electronics breakouts, shattering the 20x security cap.",
              "verdict": "Transitions from cyclical turnaround to secular tech-growth re-rating."
            },
            {
              "tag": "Base Case · Profit & Collections Up + Yield Re-Rating",
              "title": "2027 net profit reaches RMB 20.5B, re-rating to 20x fair value",
              "headline": "¥46.5",
              "tone": "base",
              "range": {
                "min": 43,
                "max": 46.5,
                "scaleMax": 65,
                "baseline": 37.77,
                "baselineLabel": "Spot ¥37.77",
                "unit": " RMB"
              },
              "metrics": [
                {
                  "label": "2027E Net Profit",
                  "value": "RMB 20.5B"
                },
                {
                  "label": "Target P/E",
                  "value": "20.0x"
                },
                {
                  "label": "Implied Upside",
                  "value": "+23.1%"
                }
              ],
              "premise": "Domestic EBG + non-US overseas + innovative units drive +12% revenue, while receivables keep shrinking and dividends rise.",
              "verdict": "1.65:1 payoff—build in tranches at spot; any pullback to ¥33.0–¥37.5 is a golden entry."
            },
            {
              "tag": "Bear Case · Collection Relapse + Tougher Sanctions",
              "title": "Net profit stalls at RMB 18.0B, compressing P/E back to 16x floor",
              "headline": "¥32.5",
              "tone": "bear",
              "range": {
                "min": 30,
                "max": 32.5,
                "scaleMax": 65,
                "baseline": 37.77,
                "baselineLabel": "Spot ¥37.77",
                "unit": " RMB"
              },
              "metrics": [
                {
                  "label": "2027E Net Profit",
                  "value": "RMB 18.0B"
                },
                {
                  "label": "Target P/E",
                  "value": "16.0x"
                },
                {
                  "label": "Implied Downside",
                  "value": "-14.0%"
                }
              ],
              "premise": "Local-fiscal collections deteriorate again alongside tighter Western sanctions hitting emerging overseas channels.",
              "verdict": "A ~4% dividend yield and ultra-low leverage firmly cap deeper downside."
            }
          ],
          "gauges": {
            "title": "4 Essential Gauges Over the Next 6–12 Months",
            "items": [
              {
                "index": "1",
                "label": "FY26 Preliminary Results (Feb 2027)",
                "signal": "Verify full-year net profit clears the RMB 18.0B milestone cleanly."
              },
              {
                "index": "2",
                "label": "FY26 Annual Report & Dividend (Apr 2027)",
                "signal": "Confirm DPS growth lifts forward yield toward 4% while receivables keep shrinking."
              },
              {
                "index": "3",
                "label": "RMB 33B Accounts Receivable Red Line",
                "signal": "Guard against receivables growing faster than sales again or breaching RMB 33B."
              },
              {
                "index": "4",
                "label": "Innovative Units & R&D Discipline",
                "signal": "Track robotics/auto-electronics profit share and steady R&D investment intensity."
              }
            ]
          }
        }
      },
      ja: {
        "title": "12カ月3シナリオ目標株価と買い規律",
        "stance": "現値¥37.77は順張り反転初期、リスクリワード比1.65:1で「買い」（¥33.0〜¥37.5押し目で果敢に積み増し）",
        "summary": "時価総額3,329.6億元（発行済株式数約88.15億株）は2027E基準純利益205億元ベースでPERわずか16.2倍。下値は約4%の予想配当利回りと低負債・純現金が守り、上値は業績と倍率の同時修復余地を備える。",
        "scenarios": {
          "caption": "海康威視 12カ月目標株価レンジ（基準線：2026-12-31終値 ¥37.77）",
          "cards": [
            {
              "tag": "強気シナリオ・AIoT＋ロボット／車載電子爆発",
              "title": "純利益225億元かつテック水準23倍へ再評価、上昇余地5割超",
              "headline": "¥58.7",
              "tone": "bull",
              "range": {
                "min": 53,
                "max": 58.7,
                "scaleMax": 65,
                "baseline": 37.77,
                "baselineLabel": "現値 ¥37.77",
                "unit": " 元"
              },
              "metrics": [
                {
                  "label": "2027E 親会社純利益",
                  "value": "225億元"
                },
                {
                  "label": "目標PER",
                  "value": "23.0倍"
                },
                {
                  "label": "想定上昇余地",
                  "value": "+55.4%"
                }
              ],
              "premise": "観瀾大規模モデルの商用化加速とロボット・車載電子の急伸が、従来型セキュリティのPER天井を突破。",
              "verdict": "シクリカル反転からテック成長株への評価転換を実現。"
            },
            {
              "tag": "基準シナリオ・業績回収の同時改善＋高配当再評価",
              "title": "2027年純利益205億元を着実達成、適正PER 20倍へ回帰",
              "headline": "¥46.5",
              "tone": "base",
              "range": {
                "min": 43,
                "max": 46.5,
                "scaleMax": 65,
                "baseline": 37.77,
                "baselineLabel": "現値 ¥37.77",
                "unit": " 元"
              },
              "metrics": [
                {
                  "label": "2027E 親会社純利益",
                  "value": "205億元"
                },
                {
                  "label": "目標PER",
                  "value": "20.0倍"
                },
                {
                  "label": "想定上昇余地",
                  "value": "+23.1%"
                }
              ],
              "premise": "国内EBG＋非米海外＋革新事業が売上12%増を牽引し、売掛金縮小と増配が続く。",
              "verdict": "リスクリワード比1.65:1。現値から分割構築可、¥33.0〜¥37.5への押し目は黄金の買い場。"
            },
            {
              "tag": "弱気シナリオ・財政回収再悪化＋制裁強化",
              "title": "純利益180億元に停滞し、PERはディフェンス下限16倍へ後退",
              "headline": "¥32.5",
              "tone": "bear",
              "range": {
                "min": 30,
                "max": 32.5,
                "scaleMax": 65,
                "baseline": 37.77,
                "baselineLabel": "現値 ¥37.77",
                "unit": " 元"
              },
              "metrics": [
                {
                  "label": "2027E 親会社純利益",
                  "value": "180億元"
                },
                {
                  "label": "目標PER",
                  "value": "16.0倍"
                },
                {
                  "label": "想定下落余地",
                  "value": "-14.0%"
                }
              ],
              "premise": "地方財政回収の再悪化に加え、欧米制裁が海外新興市場チャネルへ波及。",
              "verdict": "4%級の配当利回りと極低負債比率が深押しを強固に防ぐ。"
            }
          ],
          "gauges": {
            "title": "今後6〜12カ月で必携の4つの検証指標",
            "items": [
              {
                "index": "1",
                "label": "2026年通期業績速報（2027.02）",
                "signal": "通期親会社純利益が180億元の関門を順調に突破するか検証。"
              },
              {
                "index": "2",
                "label": "2026年正式本決算と配当（2027.04）",
                "signal": "増配により予想配当利回りが4%へ接近し、期末売掛金が一段縮小するか確認。"
              },
              {
                "index": "3",
                "label": "売掛金330億元レッドライン",
                "signal": "売掛金伸び率が再び売上を上回る、または330億元警戒線を突破する兆候を厳戒。"
              },
              {
                "index": "4",
                "label": "革新事業とR&D規律",
                "signal": "ロボット／車載電子の利益寄与と研究開発費率の安定維持を追跡。"
              }
            ]
          }
        }
      },
      ko: {
        "title": "12개월 3가지 시나리오 목표주가 및 매수 원칙",
        "stance": "현재가 ¥37.77은 추세 반전 초입, 손익비 1.65:1, 투자의견 매수(¥33.0–¥37.5 조정 시 적극 추가 매수)",
        "summary": "현재 시가총액 3,329.6억 위안(총주식수 약 88.15억 주)은 2027E 기준 순이익 205억 위안 대비 PER 16.2배에 불과하다. 하방은 약 4% 선행 배당수익률과 저부채 순현금이 방어하고, 상방은 실적과 밸류에이션 동시 회복 여력이 열려 있다.",
        "scenarios": {
          "caption": "하이크비전 12개월 목표주가 기준선(2026-12-31 종가 ¥37.77)",
          "cards": [
            {
              "tag": "낙관 시나리오 · AIoT + 로봇/전장 폭발",
              "title": "순이익 225억 위안 달성 및 테크 23배 재평가, 상승여력 55% 초과",
              "headline": "¥58.7",
              "tone": "bull",
              "range": {
                "min": 53,
                "max": 58.7,
                "scaleMax": 65,
                "baseline": 37.77,
                "baselineLabel": "현재가 ¥37.77",
                "unit": " 위안"
              },
              "metrics": [
                {
                  "label": "2027E 지배순이익",
                  "value": "225억 위안"
                },
                {
                  "label": "목표 PER",
                  "value": "23.0배"
                },
                {
                  "label": "잠재 상승여력",
                  "value": "+55.4%"
                }
              ],
              "premise": "관란 대형 모델 상용화 가속과 로봇·전장 폭발이 전통 보안 밸류에이션 천장을 돌파.",
              "verdict": "경기 반전에서 테크 성장 재평가로 격상."
            },
            {
              "tag": "기준 시나리오 · 실적·수금 동반 개선 + 고배당 재평가",
              "title": "2027년 순이익 205억 위안 안착, 적정 PER 20배 회귀",
              "headline": "¥46.5",
              "tone": "base",
              "range": {
                "min": 43,
                "max": 46.5,
                "scaleMax": 65,
                "baseline": 37.77,
                "baselineLabel": "현재가 ¥37.77",
                "unit": " 위안"
              },
              "metrics": [
                {
                  "label": "2027E 지배순이익",
                  "value": "205억 위안"
                },
                {
                  "label": "목표 PER",
                  "value": "20.0배"
                },
                {
                  "label": "잠재 상승여력",
                  "value": "+23.1%"
                }
              ],
              "premise": "내수 EBG + 비미국 해외 + 혁신 사업이 매출 12% 성장을 견인, 매출채권 축소 및 배당 증액 지속.",
              "verdict": "손익비 1.65:1. 현재가 분할 편입 가능하며 ¥33.0–¥37.5 조정 시 황금 매수 기회."
            },
            {
              "tag": "비관 시나리오 · 재정 수금 재악화 + 제재 격화",
              "title": "순이익 180억 위안 정체, 방어 하단 PER 16배로 후퇴",
              "headline": "¥32.5",
              "tone": "bear",
              "range": {
                "min": 30,
                "max": 32.5,
                "scaleMax": 65,
                "baseline": 37.77,
                "baselineLabel": "현재가 ¥37.77",
                "unit": " 위안"
              },
              "metrics": [
                {
                  "label": "2027E 지배순이익",
                  "value": "180억 위안"
                },
                {
                  "label": "목표 PER",
                  "value": "16.0배"
                },
                {
                  "label": "잠재 하락여력",
                  "value": "-14.0%"
                }
              ],
              "premise": "지방재정 수금 재악화 및 서구 제재의 해외 신흥시장 채널 파급.",
              "verdict": "4%대 배당수익률과 극저부채비율이 추가 급락을 효과적으로 차단."
            }
          ],
          "gauges": {
            "title": "향후 6~12개월 필수 점검 지표 4가지",
            "items": [
              {
                "index": "1",
                "label": "2026년 연간 잠정실적(2027.02)",
                "signal": "연간 지배순이익 180억 위안 돌파 여부 검증."
              },
              {
                "index": "2",
                "label": "2026년 공식 연간 실적 및 배당(2027.04)",
                "signal": "주당배당금 증가로 선행 배당수익률 4% 도달 및 기말 매출채권 추가 축소 확인."
              },
              {
                "index": "3",
                "label": "매출채권 330억 위안 레드라인",
                "signal": "매출채권 증가율이 매출을 다시 상회하거나 330억 위안 경계선을 넘는지 철저 감시."
              },
              {
                "index": "4",
                "label": "혁신 사업 및 R&D 규율",
                "signal": "로봇/자동차 전장 이익 기여도 및 R&D 비율 안정 유지 추적."
              }
            ]
          }
        }
      },
    },
  ],
};
