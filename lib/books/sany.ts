import type { Book } from "../types";

export const sanyBook: Book = {
  id: "sany",
  shelf: "company",
  updated: "2026-12-31",
  frame: {
    zh: {
      title: "读三一重工先抓这三问",
      points: [
        "熬过国内地产挖机大萧条后，2026 前三季度营收大增 18.6%、应收账款暴力压降近三成，含金量有多高？",
        "表观归母净利 80.04 亿但扣非仅 67.24 亿，中间那 12.8 亿非经常性差额该怎么穿透估值？",
        "重回 157.86 亿严口径净现金堡垒 + 2027 承诺分红率 ≥50%，现价 ¥19.26 赔率值不值得买？",
      ],
    },
    en: {
      "title": "Three questions to anchor Sany Heavy Industry",
      "points": [
        "After surviving China's property-driven excavator slump, 9M 2026 revenue jumped 18.6% while receivables plunged nearly 30%—how real is the cleanup?",
        "Headline net profit hit RMB 8.004B vs. RMB 6.724B recurring—how should you look through that RMB 1.28B non-recurring gap when valuing shares?",
        "Back to a RMB 15.786B strict net-cash fortress with a ≥50% 2027 dividend pledge, does ¥19.26 offer compelling risk/reward?"
      ]
    },
    ja: {
      "title": "三一重工を読む前に押さえる3つの問い",
      "points": [
        "中国不動産発の建機不況を乗り越え、2026年1〜9月期は売上+18.6%・売掛金約3割圧縮——財務浄化の質はどこまで本物か？",
        "表面純利益80.04億元に対し非経常控除後は67.24億元——12.8億元の非経常差額をどう割り引いて評価すべきか？",
        "厳格純現金157.86億元の要塞へ復帰＋2027年配当性向≥50%公約——現値¥19.26のリスクリワードは買いに値するか？"
      ]
    },
    ko: {
      "title": "산이중공업을 읽기 전 먼저 잡아야 할 세 가지 질문",
      "points": [
        "중국 부동산발 굴착기 불황을 견뎌낸 뒤 2026년 3분기 누적 매출이 18.6% 급증하고 매출채권이 약 30% 급감했는데, 체질 개선의 진정성은 어느 정도인가?",
        "표면 지배순이익 80.04억 위안 대비 비경상 제외 순이익은 67.24억 위안—12.8억 위안의 비경상 격차를 어떻게 걸러내 평가할 것인가?",
        "엄격 순현금 157.86억 위안 요새 복귀 + 2027년 배당성향 ≥50% 공약—현재가 ¥19.26의 손익비는 매수할 가치가 있는가?"
      ]
    },
  },
  zh: {
    title: "三一重工（600031.SH）：应收猛降 29% + 承诺 50% 高分红，穿透 12.8 亿扣非差",
    stance: "海外占比超六成完成全球替代，资产负债表重回 158 亿净现金安全堡垒，现价 ¥19.26 落入左侧建仓区",
    blurb: "拆解 2026 三季报 +18.6% 营收与应收压降 72.6 亿排雷、12.8 亿非经常性收益核查、对标卡特彼勒及 ¥24 基准目标价。",
  },
  en: {
    "title": "Sany Heavy Industry (600031.SH): Receivables Slashed 29% + 50% Payout Pledge—Looking Through the RMB 1.28B Core Gap",
    "stance": "Over 60% overseas mix completes global substitution while RMB 15.8B net cash fortifies the balance sheet; ¥19.26 sits in the left-side buy zone",
    "blurb": "Dissecting 9M 2026's +18.6% sales and RMB 7.26B receivables cut, auditing the RMB 1.28B non-recurring gap, benchmarking Caterpillar, and a ¥24 base target."
  },
  ja: {
    "title": "三一重工（600031.SH）：売掛金29%圧縮＋配当性向50%公約、12.8億元の控除後ギャップを透視",
    "stance": "海外売上比率6割超でグローバル代替を達成し、158億元純現金の安全要塞へ復帰。現値¥19.26は押し目買付圏に収まる",
    "blurb": "2026年3Qの+18.6%増収と売掛金72.6億元圧縮の検証、12.8億元非経常益の精査、キャタピラー比較、基準目標株価¥24を徹底解剖する。"
  },
  ko: {
    "title": "산이중공업(600031.SH): 매출채권 29% 급감 + 50% 고배당 공약, 12.8억 위안 비경상 격차를 투시하다",
    "stance": "해외 비중 60% 초과로 글로벌 대체를 완성하고 158억 위안 순현금 요새로 복귀. 현재가 ¥19.26은 좌측 매수 구간 진입",
    "blurb": "2026년 3분기 +18.6% 매출과 매출채권 72.6억 위안 축소 점검, 12.8억 위안 비경상 수익 검증, 캐터필러 비교 및 기준 목표주가 ¥24를 분석한다."
  },
  chapters: [
    {
      id: "verdict",
      released: true,
      layout: "thesis",
      source: "三一重工 2026 年三季报（2026-10-30）、2026-12-30 回报行动方案及 2026-12-31 收盘行情",
      zh: {
        title: "先给结论：应收大瘦身 + 50% 分红承诺，全球工程机械替代龙头进入买区",
        stance: "现价 ¥19.26（2027E 15.6 倍市盈率）处于 ¥17.0–¥19.5 建仓区上沿，赔率 1.60:1，评级买入",
        summary:
          "三一重工已成功穿越 2021–2024 年国内地产挖机大萧条，彻底切换为“海外高毛利占比超 60%”的全球化工业巨头。2026 前三季度营收大增 18.62% 至 784.13 亿、期末应收账款暴力压降 72.58 亿（-29.4%）、严口径净现金回升至 157.86 亿，叠加 12 月 30 日官宣 2027 年分红率不低于 50%，基本面与治理双双迎来质变。",
        points: [
          {
            judge: "史诗级资产负债表瘦身：应收猛砍 72.58 亿，重回 157.9 亿净现金",
            contrast: {
              left: "-29.4%",
              leftLabel: "期末应收账款骤降（246.66 亿 → 174.08 亿）",
              right: "+157.86 亿",
              rightLabel: "严口径账面净现金（271.27 亿现金 − 113.41 亿借款）",
            },
            anchor: "长期借款从 26.37 亿大降 83.7% 至仅 4.30 亿，过去最令市场畏惧的低首付信用销售与坏账包袱已加速出清。",
            so: "工程机械最致命的信用杠杆风险大幅收敛，估值底盘比上一轮周期扎实得多。",
          },
          {
            judge: "2026-12-30 重磅承诺：2027 目标 12% ROE、28% 毛利率、分红 ≥50%",
            contrast: {
              left: "≥50%",
              leftLabel: "2027 年度承诺现金分红占归母比例",
              right: "~3.2%",
              rightLabel: "对应 2027E 归母 128 亿的前瞻股息率（超 64 亿分红）",
            },
            anchor: "2023–2025 年公司已累计现金分红 91.53 亿（占同期归母 48.45%）并回购 26.25 亿，新承诺把股东回报制度化、透明化。",
            so: "高分红纪律直接对标国际一流工业巨头，显著提升长线机构持股意愿。",
          },
          {
            judge: "唯一必须穿透的暗雷：表观归母与扣非存在 12.80 亿差额",
            contrast: {
              left: "80.04 亿",
              leftLabel: "9M 2026 表观归母净利润（同比 +12.22%）",
              right: "67.24 亿",
              rightLabel: "9M 2026 扣非归母净利润（非经常占比 16.0%）",
            },
            anchor: "政府补助与金融资产收益贡献了 12.80 亿非经常性利得，估值必须紧盯扣非主业盈利能否在 2027 年加速向 115 亿+ 靠拢，绝不能盲目外推表观数字。",
            so: "扣除水分后，2027E 基准目标价 ¥24.0（+24.6%）依然对应 1.60:1 的稳健赔率。",
          },
        ],
        deepDives: [
          {
            prompt: "为什么说三一重工的盈利底盘已经和国内房地产脱钩了？",
            tag: "出海结构拆解",
            points: [
              {
                label: "海外占比超 60%",
                value: "毛利率 >30%",
                text: "亚非拉矿山/基建与欧洲电动化工程机械成为增长主引擎，海外高毛利（>30%）有效拉升集团综合毛利率至 27.99%。",
              },
              {
                label: "国内地产拖累见底",
                value: "切换更新周期",
                text: "国内挖机销量已从高点出清数年，新开工边际拖累几乎归零，国内小挖与老旧设备更新需求开始触底回升。",
              },
              {
                label: "对标卡特彼勒代差",
                value: "电动化 + 性价比",
                text: "在电动挖机、无人矿卡、交付速度与性价比上具备显著优势，持续在全球新兴市场与欧洲抢占老牌巨头份额。",
              },
            ],
          },
        ],
      },
      en: {
        "title": "Bottom Line: Massive Receivables Cleanup + 50% Payout Pledge Put This Global Equipment Leader in the Buy Zone",
        "stance": "At ¥19.26 (15.6x 2027E P/E)—the upper edge of the ¥17.0–¥19.5 buy zone—payoff stands at 1.60:1; rated Buy",
        "summary": "Sany Heavy Industry has moved decisively past China's 2021–2024 property-driven excavator depression, transforming into a globalized industrial leader with >60% high-margin overseas revenue. In 9M 2026, revenue surged 18.62% to RMB 78.413B, receivables dropped RMB 7.258B (-29.4%), and strict net cash climbed back to RMB 15.786B. Paired with Dec 30's official pledge of a ≥50% dividend payout for 2027, both fundamentals and governance have inflected.",
        "points": [
          {
            "judge": "Historic balance-sheet cleanup: receivables cut RMB 7.258B, restoring RMB 15.79B net cash",
            "contrast": {
              "left": "-29.4%",
              "leftLabel": "Accounts receivable drop (RMB 24.666B → RMB 17.408B)",
              "right": "+RMB 15.786B",
              "rightLabel": "Strict net cash (RMB 27.127B cash − RMB 11.341B debt)"
            },
            "anchor": "Long-term debt fell 83.7% from RMB 2.637B to just RMB 0.430B, accelerating the exit from low-down-payment credit sales and legacy bad-debt overhangs.",
            "so": "Construction machinery's deadliest credit-leverage risk has shrunk sharply, creating a far sturdier floor than in prior cycles."
          },
          {
            "judge": "Dec 30 governance milestone: 2027 targets of 12% ROE, 28% gross margin, and ≥50% payout",
            "contrast": {
              "left": "≥50%",
              "leftLabel": "Pledged 2027 cash dividend payout ratio",
              "right": "~3.2%",
              "rightLabel": "Forward yield on 2027E RMB 12.8B profit (>RMB 6.4B payout)"
            },
            "anchor": "Across 2023–2025, Sany already paid RMB 9.153B in cash dividends (48.45% of cumulative net profit) and repurchased RMB 2.625B; the new pledge institutionalizes shareholder returns.",
            "so": "Explicit payout discipline benchmarks directly against global industrial blue chips, lifting institutional sponsorship."
          },
          {
            "judge": "The one caveat to look through: a RMB 1.280B gap between headline and recurring profit",
            "contrast": {
              "left": "RMB 8.004B",
              "leftLabel": "9M 2026 headline net profit (+12.22% YoY)",
              "right": "RMB 6.724B",
              "rightLabel": "9M 2026 recurring net profit (16.0% non-recurring share)"
            },
            "anchor": "Subsidies and financial gains contributed RMB 1.280B in non-recurring items. Valuation must track whether recurring core profit catches up toward RMB 11.5B+ in 2027 rather than extrapolating headline numbers blindly.",
            "so": "Even after stripping out non-recurring fluff, the ¥24.0 base target (+24.6%) still delivers a solid 1.60:1 payoff."
          }
        ],
        "deepDives": [
          {
            "prompt": "Why has Sany's profit floor decoupled from China's domestic real-estate cycle?",
            "tag": "Overseas Mix",
            "points": [
              {
                "label": ">60% Overseas Share",
                "value": ">30% Gross Margin",
                "text": "Mining/infrastructure across Asia-Africa-LatAm plus European electrification lead growth, with >30% overseas gross margins lifting blended margin to 27.99%."
              },
              {
                "label": "Domestic Drag Bottomed",
                "value": "Replacement Cycle Pivot",
                "text": "After years of clearing domestic excavator volumes, incremental property drag is near zero while mini-excavators and aging fleet replacements are turning up."
              },
              {
                "label": "Narrowing the Gap vs. Caterpillar",
                "value": "Electrification + Value",
                "text": "Clear edges in electric excavators, autonomous mining trucks, delivery speed, and cost-performance keep winning share across emerging markets and Europe."
              }
            ]
          }
        ]
      },
      ja: {
        "title": "結論：売掛金の大圧縮＋配当性向50%公約、グローバル建機代替の首領が買付圏へ",
        "stance": "現値¥19.26（2027E PER 15.6倍）は¥17.0〜¥19.5買付圏の上限、リスクリワード比1.60:1で「買い」評価",
        "summary": "三一重工は2021〜2024年の中国不動産発ショベル不況を完全に乗り越え、「高粗利の海外売上比率60%超」のグローバル工業巨人へ脱皮した。2026年1〜9月期は売上+18.62%の784.13億元、期末売掛金72.58億元圧縮（-29.4%）、厳格純現金157.86億元へ回復。さらに12月30日に2027年配当性向50%以上を公式公約し、業績とガバナンスが同時に質的転換を迎えた。",
        "points": [
          {
            "judge": "歴史的なB/Sスリム化：売掛金72.58億元削減、157.9億元純現金へ復帰",
            "contrast": {
              "left": "-29.4%",
              "leftLabel": "期末売掛金の急減（246.66億元 → 174.08億元）",
              "right": "+157.86億元",
              "rightLabel": "厳格純現金（現金271.27億元 − 借入金113.41億元）"
            },
            "anchor": "長期借入金も26.37億元から83.7%減の4.30億元へ縮小し、かつて市場が最も恐れた低頭金与信販売・不良債権の負の遺産が急速に一掃された。",
            "so": "建機最大の急所である信用レバレッジリスクが大幅縮小し、前サイクルよりはるかに強固な下値基盤を築いた。"
          },
          {
            "judge": "2026年12月30日の重要公約：2027年ROE 12%・粗利率28%・配当性向≥50%",
            "contrast": {
              "left": "≥50%",
              "leftLabel": "2027年度に公約した現金配当性向",
              "right": "約3.2%",
              "rightLabel": "2027E純利益128億元ベースの予想配当利回り（配当64億元超）"
            },
            "anchor": "2023〜2025年に累計91.53億元配当（同期純利益の48.45%）＋26.25億元自社株買いを実行済みであり、新公約が株主還元を制度化・透明化した。",
            "so": "高配当規律は世界一流工業大手と肩を並べ、長期機関投資家の保有意欲を明確に高める。"
          },
          {
            "judge": "唯一透視すべき注意点：表面純利益と非経常控除後の12.80億元ギャップ",
            "contrast": {
              "left": "80.04億元",
              "leftLabel": "9M 2026 表面親会社純利益（前年比+12.22%）",
              "right": "67.24億元",
              "rightLabel": "9M 2026 非経常控除後純利益（非経常比率16.0%）"
            },
            "anchor": "補助金・金融資産益が12.80億元の非経常益を押し上げた。評価にあたっては表面数字を盲信せず、2027年に控除後本業利益が115億元超へ追いつくかを厳しく監視すべきだ。",
            "so": "非経常分を差し引いても、基準目標株価¥24.0（+24.6%）は1.60:1の堅実なリスクリワードを維持する。"
          }
        ],
        "deepDives": [
          {
            "prompt": "なぜ三一重工の収益基盤はすでに中国国内不動産から切り離されたと言えるのか？",
            "tag": "海外構造の解剖",
            "points": [
              {
                "label": "海外売上比率60%超",
                "value": "粗利率 >30%",
                "text": "アジア・アフリカ・中南米の鉱山／インフラと欧州電動建機が主エンジンとなり、30%超の海外粗利が全社粗利率を27.99%へ押し上げた。"
              },
              {
                "label": "国内不動産の重荷が底打ち",
                "value": "更新サイクルへ転換",
                "text": "国内ショベル販売は数年の調整を経て新規着工の限界悪影響がほぼゼロになり、小型機と老朽設備の更新需要が底打ち反発を始めた。"
              },
              {
                "label": "キャタピラー対比の世代優位",
                "value": "電動化＋コスパ",
                "text": "電動ショベル・無人鉱山ダンプ・納期・コスパで明確な優位を持ち、新興市場と欧州で老舗大手のシェアを継続奪取。"
              }
            ]
          }
        ]
      },
      ko: {
        "title": "결론부터: 매출채권 대폭 축소 + 50% 배당 공약, 글로벌 건설기계 대체 선도주 매수 구간 진입",
        "stance": "현재가 ¥19.26(2027E PER 15.6배)은 ¥17.0–¥19.5 매수 구간 상단, 손익비 1.60:1, 투자의견 매수",
        "summary": "산이중공업은 2021~2024년 중국 부동산발 굴착기 대불황을 성공적으로 통과해 '해외 고마진 비중 60% 초과'의 글로벌 산업 거인으로 탈바꿈했다. 2026년 3분기 누적 매출이 18.62% 급증한 784.13억 위안, 기말 매출채권 72.58억 위안 급감(-29.4%), 엄격 순현금 157.86억 위안 회복에 더해 12월 30일 2027년 배당성향 50% 이상 공약까지 발표하며 펀더멘털과 지배구조 모두 질적 도약을 이뤘다.",
        "points": [
          {
            "judge": "역대급 재무상태표 다이어트: 매출채권 72.58억 위안 감축, 157.9억 위안 순현금 복귀",
            "contrast": {
              "left": "-29.4%",
              "leftLabel": "기말 매출채권 급감(246.66억 → 174.08억 위안)",
              "right": "+157.86억 위안",
              "rightLabel": "엄격 순현금(현금 271.27억 − 차입금 113.41억 위안)"
            },
            "anchor": "장기차입금도 26.37억 위안에서 83.7% 급감한 4.30억 위안으로 줄어, 과거 시장이 가장 두려워했던 저계약금 신용판매와 부실채권 부담이 빠르게 해소됐다.",
            "so": "건설기계 최대 약점인 신용 레버리지 리스크가 대폭 축소되며 이전 사이클보다 훨씬 단단한 바닥을 형성했다."
          },
          {
            "judge": "2026년 12월 30일 핵심 공약: 2027년 목표 ROE 12%, 매출총이익률 28%, 배당성향 ≥50%",
            "contrast": {
              "left": "≥50%",
              "leftLabel": "2027년도 공약 현금배당성향",
              "right": "약 3.2%",
              "rightLabel": "2027E 순이익 128억 위안 기준 선행 배당수익률(배당 64억 위안+)"
            },
            "anchor": "2023~2025년 누적 현금배당 91.53억 위안(동기 순이익의 48.45%) 및 자사주 매입 26.25억 위안을 집행한 데 이어 새 공약으로 주주환원을 제도화했다.",
            "so": "고배당 규율이 글로벌 일류 산업 블루칩에 부합하며 장기 기관 투자자의 보유 의지를 크게 높인다."
          },
          {
            "judge": "반드시 투시할 유일한 주의점: 표면 순이익과 비경상 제외 간 12.80억 위안 격차",
            "contrast": {
              "left": "80.04억 위안",
              "leftLabel": "9M 2026 표면 지배순이익(전년비 +12.22%)",
              "right": "67.24억 위안",
              "rightLabel": "9M 2026 비경상 제외 순이익(비경상 비중 16.0%)"
            },
            "anchor": "정부 보조금과 금융자산 수익이 12.80억 위안의 비경상 이익을 더했다. 표면 숫자를 단순 외삽하지 말고 2027년 비경상 제외 본업 이익이 115억 위안+로 추격하는지 점검해야 한다.",
            "so": "거품을 걷어내도 기준 목표주가 ¥24.0(+24.6%)은 1.60:1의 견조한 손익비를 유지한다."
          }
        ],
        "deepDives": [
          {
            "prompt": "왜 산이중공업의 이익 기반이 중국 부동산과 이미 탈동조화됐다고 보는가?",
            "tag": "해외 구조 분석",
            "points": [
              {
                "label": "해외 비중 60% 초과",
                "value": "매출총이익률 >30%",
                "text": "아시아·아프리카·중남미 광산/인프라와 유럽 전동화 장비가 성장 주축으로, 30% 초과 해외 마진이 전사 매출총이익률을 27.99%로 끌어올렸다."
              },
              {
                "label": "내수 부동산 부담 바닥 통과",
                "value": "교체 주기로 전환",
                "text": "국내 굴착기 판매가 수년간 바닥을 다져 신규 착공의 추가 악영향이 사실상 제로에 가깝고, 소형 굴착기와 노후 장비 교체 수요가 반등을 시작했다."
              },
              {
                "label": "캐터필러 대비 세대 우위",
                "value": "전동화 + 가성비",
                "text": "전기 굴착기, 무인 광산 트럭, 납기 속도, 가성비에서 뚜렷한 우위를 바탕으로 글로벌 신흥시장과 유럽에서 기존 거인의 점유율을 지속 잠식 중이다."
              }
            ]
          }
        ]
      },
    },
    {
      id: "balance-sheet",
      released: true,
      layout: "sheet",
      source: "三一重工 2026 年三季报官方公告（截至 2026-09-30）",
      zh: {
        title: "三季报与净现金审计：12.8 亿扣非差排雷 + 157.86 亿净现金",
        stance: "利润表要扣掉 16% 非经常性水分，资产负债表则交出近十年最干净答卷",
        summary:
          "把利润表、应收账款瘦身与严口径净现金核验放在同一张账本里，既看见三一重工的治理与风控大进步，也牢牢守住盈利纯度的红线。",
        sheet: {
          caption: "三一重工 2026 年三季报核心利润与资产负债表审计（单位：人民币亿元）",
          headers: ["2026 前三季度 / 期末", "对比基准", "买方质量与排雷说明"],
          rows: [
            {
              label: "营业总收入（主营营收）",
              tone: "good",
              cells: ["784.13（781.10）", "+18.62%（+18.81%）", "国内更新需求触底回升 + 海外矿机与电动化高增"],
            },
            {
              label: "综合毛利率",
              tone: "good",
              cells: ["27.99%", "2027 目标 28.00%", "海外超 30% 高毛利结构稳稳托起集团盈利水平"],
            },
            {
              label: "归母净利润 vs. 扣非归母",
              tone: "warn",
              cells: ["80.04 / 67.24", "非经常差额 12.80 亿", "排雷点：非经常占比达 16.0%，须盯紧扣非主业追赶"],
            },
            {
              label: "应收账款期末余额",
              tone: "good",
              cells: ["174.08", "较前期 246.66（-29.4%）", "重大加分：绝对值骤降 72.58 亿，历史包袱加速出清"],
            },
            {
              label: "货币资金 vs. 短长借款合计",
              tone: "good",
              cells: ["+271.27 / -113.41", "长债仅 4.30 亿（-83.7%）", "短债 109.11 亿常规周转，长债大幅清零优化债务结构"],
            },
            {
              label: "严口径账面净现金",
              tone: "good",
              rowKind: "total",
              cells: ["+157.86", "重回净现金堡垒", "叠加高分红与回购后仍握近 158 亿净现金，安全垫厚实"],
            },
          ],
        },
        deepDives: [
          {
            prompt: "工程机械最怕的“表外按揭/融资租赁担保”风险还在吗？",
            tag: "表外风险排雷",
            points: [
              {
                label: "国内风险大幅收敛",
                value: "严控信用销售",
                text: "公司主动告别过去“零首付”恶性扩张，配合近 30% 的应收账款压降，国内坏账违约风险已显著下降。",
              },
              {
                label: "海外回款仍须盯盘",
                value: "新兴市场经销商",
                text: "随着海外占比突破 60%，后续年报附注必须重点核验亚非拉等新兴市场经销商的回款周期与汇兑敞口。",
              },
            ],
          },
        ],
      },
      en: {
        "title": "9M & Net-Cash Audit: RMB 1.28B Non-Recurring Check + RMB 15.786B Net Cash",
        "stance": "Strip out 16% non-recurring fluff on the P&L, while the balance sheet delivers its cleanest print in a decade",
        "summary": "Reviewing P&L, receivables contraction, and strict net cash in one ledger highlights both Sany's governance leap and the earnings-purity red line to enforce.",
        "sheet": {
          "caption": "Sany Heavy Industry 9M 2026 Core P&L & Balance-Sheet Audit (RMB Billions)",
          "headers": [
            "9M 2026 / Period-End",
            "Benchmark",
            "Buy-Side Quality & Risk Notes"
          ],
          "rows": [
            {
              "label": "Total Revenue (Core Revenue)",
              "tone": "good",
              "cells": [
                "78.413 (78.110)",
                "+18.62% (+18.81%)",
                "Domestic replacement turning up + strong overseas mining & EV sales"
              ]
            },
            {
              "label": "Blended Gross Margin",
              "tone": "good",
              "cells": [
                "27.99%",
                "2027 target 28.00%",
                ">30% overseas gross margins firmly lift group profitability"
              ]
            },
            {
              "label": "Headline vs. Recurring Net Profit",
              "tone": "warn",
              "cells": [
                "8.004 / 6.724",
                "RMB 1.280B gap",
                "Watchpoint: 16.0% non-recurring share; verify core profit catch-up"
              ]
            },
            {
              "label": "Accounts Receivable (Period-End)",
              "tone": "good",
              "cells": [
                "17.408",
                "vs. 24.666 (-29.4%)",
                "Major positive: RMB 7.258B cut clears legacy credit overhang fast"
              ]
            },
            {
              "label": "Cash vs. ST & LT Borrowings",
              "tone": "good",
              "cells": [
                "+27.127 / -11.341",
                "LT debt just 0.430 (-83.7%)",
                "ST debt RMB 10.911B routine working capital; LT debt nearly cleared"
              ]
            },
            {
              "label": "Strict Book Net Cash",
              "tone": "good",
              "rowKind": "total",
              "cells": [
                "+15.786",
                "Back to net-cash fortress",
                "Nearly RMB 15.8B net cash even after rich dividends & buybacks"
              ]
            }
          ]
        },
        "deepDives": [
          {
            "prompt": "Does off-balance-sheet mortgage/lease guarantee risk—construction machinery's classic trap—still linger?",
            "tag": "Off-Balance-Sheet Check",
            "points": [
              {
                "label": "Domestic Risk Sharply Reduced",
                "value": "Tight Credit Controls",
                "text": "Sany exited zero-down-payment credit wars; combined with the ~30% receivables cut, domestic default exposure has dropped materially."
              },
              {
                "label": "Monitor Overseas Collections",
                "value": "EM Distributors",
                "text": "With overseas share above 60%, upcoming annual report footnotes must be audited closely for emerging-market distributor aging and FX exposure."
              }
            ]
          }
        ]
      },
      ja: {
        "title": "3Q・純現金監査：12.8億元の控除後差額精査＋157.86億元の純現金",
        "stance": "P/Lは16%の非経常分を差し引く必要があるが、B/Sは過去10年で最もクリーンな内容",
        "summary": "損益・売掛金圧縮・厳格純現金を一つの帳簿に並べると、ガバナンスとリスク管理の大きな前進と、守るべき利益純度のレッドラインが同時に見える。",
        "sheet": {
          "caption": "三一重工 2026年3Q主要損益・貸借対照表監査（単位：億元）",
          "headers": [
            "2026年1〜9月期 / 期末",
            "比較基準",
            "バイサイド品質・リスク解説"
          ],
          "rows": [
            {
              "label": "営業総収入（主営売上）",
              "tone": "good",
              "cells": [
                "784.13（781.10）",
                "+18.62%（+18.81%）",
                "国内更新需要の底打ち反発＋海外鉱山機・電動化の高成長"
              ]
            },
            {
              "label": "総合粗利率",
              "tone": "good",
              "cells": [
                "27.99%",
                "2027年目標 28.00%",
                "海外30%超の高粗利構造がグループ収益力を堅固に下支え"
              ]
            },
            {
              "label": "親会社純利益 vs. 非経常控除後",
              "tone": "warn",
              "cells": [
                "80.04 / 67.24",
                "非経常差額 12.80億元",
                "要注意：非経常比率16.0%、控除後本業利益の追い上げを要検証"
              ]
            },
            {
              "label": "売掛金期末残高",
              "tone": "good",
              "cells": [
                "174.08",
                "前期246.66比（-29.4%）",
                "大加点：絶対額72.58億元急減、過去の重荷が急速に一掃"
              ]
            },
            {
              "label": "現預金 vs. 短長借入金合計",
              "tone": "good",
              "cells": [
                "+271.27 / -113.41",
                "長債わずか4.30億元（-83.7%）",
                "短債109.11億元は通常運転資金、長債ほぼ完済で債務構造最適化"
              ]
            },
            {
              "label": "厳格帳簿純現金",
              "tone": "good",
              "rowKind": "total",
              "cells": [
                "+157.86",
                "純現金要塞へ復帰",
                "高配当と自社株買い後も約158億元の純現金を保有し安全域が厚い"
              ]
            }
          ]
        },
        "deepDives": [
          {
            "prompt": "建機最大の地雷である「オフバランス割賦・リース保証リスク」はまだ残っているか？",
            "tag": "オフバランス検証",
            "points": [
              {
                "label": "国内リスクは大幅収束",
                "value": "与信販売を厳格管理",
                "text": "かつての「頭金ゼロ」消耗戦から完全に決別し、約30%の売掛金圧縮と相まって国内の貸倒リスクは顕著に低下。"
              },
              {
                "label": "海外回収は引き続き要監視",
                "value": "新興国代理店",
                "text": "海外比率60%突破に伴い、今後の本決算注記ではアジア・アフリカ・中南米代理店の回収期間と為替エクスポージャーを重点確認する必要がある。"
              }
            ]
          }
        ]
      },
      ko: {
        "title": "3분기 및 순현금 점검: 12.8억 위안 비경상 격차 검증 + 157.86억 위안 순현금",
        "stance": "손익계산서는 16% 비경상 거품을 걷어내야 하지만, 재무상태표는 최근 10년래 가장 깨끗한 성적표",
        "summary": "손익, 매출채권 축소, 엄격 순현금을 한 장부에 올려놓으면 산이중공업의 지배구조·리스크 관리 도약과 함께 지켜야 할 이익 순도 레드라인이 선명해진다.",
        "sheet": {
          "caption": "산이중공업 2026년 3분기 핵심 손익 및 재무상태표 점검(단위: 억 위안)",
          "headers": [
            "2026년 3분기 누적 / 기말",
            "비교 기준",
            "바이사이드 품질 및 리스크 해설"
          ],
          "rows": [
            {
              "label": "총매출액(주력 매출)",
              "tone": "good",
              "cells": [
                "784.13 (781.10)",
                "+18.62% (+18.81%)",
                "내수 교체 수요 바닥 반등 + 해외 광산기계·전동화 고성장"
              ]
            },
            {
              "label": "종합 매출총이익률",
              "tone": "good",
              "cells": [
                "27.99%",
                "2027년 목표 28.00%",
                "해외 30% 초과 고마진 구조가 그룹 수익성을 탄탄히 지지"
              ]
            },
            {
              "label": "지배순이익 vs. 비경상 제외",
              "tone": "warn",
              "cells": [
                "80.04 / 67.24",
                "비경상 격차 12.80억 위안",
                "주의: 비경상 비중 16.0%, 비경상 제외 본업 추격 여부 점검 필수"
              ]
            },
            {
              "label": "매출채권 기말 잔액",
              "tone": "good",
              "cells": [
                "174.08",
                "전기 246.66 대비(-29.4%)",
                "대형 가점: 절대액 72.58억 위안 급감, 과거 부실 부담 빠른 해소"
              ]
            },
            {
              "label": "현금성 자산 vs. 단·장기차입금 합계",
              "tone": "good",
              "cells": [
                "+271.27 / -113.41",
                "장기차입금 4.30억 위안(-83.7%)",
                "단기 109.11억 위안은 통상 운전자금, 장기차입 대폭 해소로 구조 최적화"
              ]
            },
            {
              "label": "엄격 장부 순현금",
              "tone": "good",
              "rowKind": "total",
              "cells": [
                "+157.86",
                "순현금 요새 복귀",
                "고배당·자사주 매입 이후에도 약 158억 위안 순현금 보유, 안전마진 두터움"
              ]
            }
          ]
        },
        "deepDives": [
          {
            "prompt": "건설기계 최대 리스크인 '부외 할부·금융리스 지급보증' 위험은 여전히 남아 있는가?",
            "tag": "부외 리스크 점검",
            "points": [
              {
                "label": "내수 리스크 대폭 수렴",
                "value": "신용판매 엄격 통제",
                "text": "과거 '무계약금' 출혈 확장에서 벗어나 약 30% 매출채권 감축과 맞물려 국내 부실 채무불이행 위험이 크게 낮아졌다."
              },
              {
                "label": "해외 수금은 지속 점검 필요",
                "value": "신흥시장 딜러",
                "text": "해외 비중이 60%를 넘은 만큼 향후 연간 보고서 주석에서 아시아·아프리카·중남미 딜러의 회수 주기와 환율 노출을 집중 점검해야 한다."
              }
            ]
          }
        ]
      },
    },
    {
      id: "global-compare",
      released: true,
      layout: "compare",
      source: "三一重工 2027 行动方案与全球工程机械竞争格局",
      zh: {
        title: "全球替代对标：三一重工 vs. 卡特彼勒（CAT）",
        stance: "卡特彼勒胜在百年全球服务网络，三一靠电动化、灯塔工厂与性价比加速突围",
        summary:
          "三一重工的长期估值天花板，取决于它能否从“中国周期股”彻底进化成“全球化工业装备蓝筹”。把三一与全球标杆卡特彼勒并排对照，差距与机会都很清晰。",
        compare: {
          left: {
            name: "三一重工的核心突围武器",
            lines: [
              "海外占比超 60%，亚非拉矿山/基建与欧洲电动化成为高毛利主力引擎",
              "9M 2026 研发费率 4.73%，2027 年计划提至 5.50%，重仓电动化与无人矿卡",
              "数智化灯塔工厂把制造成本压到全球极低水平，交付速度远快于欧美同行",
              "2027 目标 12% ROE + 28% 毛利率 + ≥50% 分红，治理向全球一线看齐",
            ],
          },
          right: {
            name: "必须正视的差距与风险边界",
            lines: [
              "相比卡特彼勒成熟的欧美高毛利后市场配件与维保服务，三一海外服务网仍在补课",
              "欧美潜在贸易壁垒与关税加码可能放缓三一在发达市场的渗透斜率",
              "海外新兴市场（亚非拉）货币汇率剧烈波动会直接扰动汇兑损益与毛利",
              "表观归母含 16% 非经常性收益，盈利透明度与纯度仍需持续向国际蓝筹靠拢",
            ],
          },
        },
      },
      en: {
        "title": "Global Substitution Benchmark: Sany Heavy Industry vs. Caterpillar (CAT)",
        "stance": "Caterpillar wins on a century-old global service network; Sany breaks through via electrification, lighthouse plants, and value",
        "summary": "Sany's long-term valuation ceiling depends on evolving from a Chinese cyclical into a global industrial blue chip. Side by side against Caterpillar, both its weapons and remaining gaps stand out clearly.",
        "compare": {
          "left": {
            "name": "Sany's Core Breakout Weapons",
            "lines": [
              ">60% overseas mix, led by high-margin Asia-Africa-LatAm mining/infra and European electrification",
              "9M 2026 R&D ratio of 4.73% slated to rise to 5.50% in 2027, betting heavily on EVs and autonomous mining trucks",
              "Digital lighthouse factories drive globally ultra-low manufacturing costs and far faster delivery than Western rivals",
              "2027 pledges of 12% ROE, 28% gross margin, and ≥50% payout align governance with global Tier-1 peers"
            ]
          },
          "right": {
            "name": "Gaps & Risk Boundaries to Respect",
            "lines": [
              "Overseas aftermarket parts and maintenance network still lags Caterpillar's mature, high-margin Western franchise",
              "Potential US/EU tariffs and trade barriers could slow Sany's penetration slope in developed markets",
              "Sharp currency swings across emerging markets (Asia-Africa-LatAm) directly impact FX gains/losses and margins",
              "16% non-recurring share in headline profit means earnings purity still needs to converge with global blue chips"
            ]
          }
        }
      },
      ja: {
        "title": "グローバル代替ベンチマーク：三一重工 vs. キャタピラー（CAT）",
        "stance": "キャタピラーは100年の世界的サービス網で勝り、三一は電動化・灯台工場・コスパで突破を図る",
        "summary": "三一重工の長期バリュエーション上限は、「中国シクリカル株」から「グローバル工業ブルーチップ」へ脱皮できるかに懸かる。キャタピラーと並べると武器と課題が鮮明だ。",
        "compare": {
          "left": {
            "name": "三一重工の中核突破武器",
            "lines": [
              "海外比率60%超、アジア・アフリカ・中南米の鉱山／インフラと欧州電動化が高粗利の主力エンジン",
              "9M 2026研究開発費率4.73%を2027年に5.50%へ引き上げ計画、電動化と無人鉱山ダンプに集中投資",
              "デジタル灯台工場で製造コストを世界最低水準へ圧縮、欧米同業を圧倒する納期スピード",
              "2027年目標ROE 12%・粗利率28%・配当≥50%でガバナンスを世界トップ水準へ引き上げ"
            ]
          },
          "right": {
            "name": "直視すべきギャップとリスク境界",
            "lines": [
              "キャタピラーの成熟した欧米高粗利アフターマーケット部品・保守網に比べ、海外サービス網はまだ途上",
              "欧米の貿易障壁・関税引き上げが先進国市場での浸透スピードを鈍化させる懸念",
              "新興国（アジア・アフリカ・中南米）通貨の激しい為替変動が為替差損益と粗利を直接揺さぶる",
              "表面純利益の16%が非経常益であり、利益の透明性・純度で国際ブルーチップへの接近がなお課題"
            ]
          }
        }
      },
      ko: {
        "title": "글로벌 대체 벤치마크: 산이중공업 vs. 캐터필러(CAT)",
        "stance": "캐터필러는 백년 글로벌 서비스망이 강점, 산이는 전동화·등대공장·가성비로 돌파",
        "summary": "산이중공업의 장기 밸류에이션 천장은 '중국 경기민감주'에서 '글로벌 산업 장비 블루칩'으로 완전히 진화할 수 있느냐에 달렸다. 캐터필러와 나란히 비교하면 무기와 과제가 선명하다.",
        "compare": {
          "left": {
            "name": "산이중공업의 핵심 돌파 무기",
            "lines": [
              "해외 비중 60% 초과, 아시아·아프리카·중남미 광산/인프라와 유럽 전동화가 고마진 주력 엔진",
              "9M 2026 R&D 비율 4.73%를 2027년 5.50%로 상향 계획, 전동화 및 무인 광산 트럭 집중 투자",
              "디지털 등대공장으로 제조원가를 글로벌 최저 수준으로 낮추고 서구 경쟁사 대비 압도적 납기 속도 구현",
              "2027년 목표 ROE 12% + 매출총이익률 28% + 배당 ≥50%로 지배구조를 글로벌 1선 수준으로 격상"
            ]
          },
          "right": {
            "name": "직시해야 할 격차와 리스크 경계",
            "lines": [
              "캐터필러의 성숙한 서구 고마진 애프터마켓 부품·정비망 대비 산이의 해외 서비스망은 아직 보완 단계",
              "미·유럽의 잠재 무역장벽 및 관세 인상이 선진시장 침투 속도를 둔화시킬 가능성",
              "신흥시장(아시아·아프리카·중남미) 통화 급변동이 환손익과 마진을 직접 교란",
              "표면 순이익의 16%가 비경상 수익이어서 이익 투명성과 순도를 글로벌 블루칩 수준으로 끌어올릴 필요"
            ]
          }
        }
      },
    },
    {
      id: "rerating-flow",
      released: true,
      layout: "flow",
      source: "三一重工 2027 提质增效行动方案与行业周期推演",
      zh: {
        title: "2027 兑现路线图：从“去包袱”到“海内外共振 + 高息重估”",
        stance: "盯紧春季挖机销量 + 4 月年报扣非净利追赶，就是最硬的验证发令枪",
        summary:
          "管理层已经把 2027 年的考卷明牌写在公告里（12% ROE、28% 毛利率、50% 分红率），未来一年投资人只需按季度逐项对账验收。",
        flow: {
          caption: "三一重工 2027 业绩与估值重估三步路径及否决红线",
          kickers: ["当前基线", "验证节点", "盈利与重估"],
          stages: [
            {
              title: "第一步：2027 Q1 春季开工验证国内外销量双增",
              badge: "2027.01–03 跟踪窗",
              tone: "fast",
              bottleneck: "市场仍疑虑国内挖机复苏力度及海外高基数下的出口增速可持续性。",
              catalyst: "工程机械协会月度挖机销量确认国内更新周期启动 + 海外出口维持双位数高增。",
              result: "全年营收延续近 20% 级别稳健扩张，产能利用率进一步提升。",
              metric: "月度出口与内销挖机增速是高频先行指标。",
            },
            {
              title: "第二步：2026 年报与 2027 Q1 季报检验扣非纯度",
              badge: "2027.04 核心验证",
              tone: "mid",
              bottleneck: "9M 2026 扣非净利（67.24 亿）比表观归母（80.04 亿）少了 12.80 亿。",
              catalyst: "海外高毛利收入占比提升 + 费用优化推动扣非净利增速反超表观归母。",
              result: "2027 归母迈向 128 亿（扣非向 115 亿+ 靠拢），盈利质量获得机构全面认可。",
              metric: "红线：非经常性损益占比不可扩大至 20% 以上。",
            },
            {
              title: "第三步：50% 分红率落地，驱动全球工业蓝筹重估",
              badge: "估值抬升开关",
              tone: "long",
              bottleneck: "当前静态股息率 2.54%，市场尚未完全计入 2027 年 ≥50% 的分红跃迁。",
              catalyst: "2026 年报实际派息率兑现高分红承诺，叠加 157.86 亿净现金护航 2027 年超 64 亿派息。",
              result: "市盈率锚定全球化工业龙头 19.3 倍，对应基准目标价 ¥24.0（+24.6%）。",
              metric: "若全球矿业资本开支大周期共振，乐观情景看 ¥30.0（+55.8%）。",
            },
            {
              title: "证伪红线：海外增速失速或重演“零首付”价格战",
              badge: "⚠️ 否决红线",
              tone: "warn",
              bottleneck: "若欧美关税封锁致海外增速骤降至个位数，或国内同行重启零首付恶性抢单。",
              catalyst: "毛利率跌破 25% 红线、应收账款与表外担保再度失控，或 50% 分红承诺落空。",
              result: "2027 净利滑落至 100 亿、市盈率压回 16 倍，股价回撤测试 ¥16.3。",
              metric: "五大否决红线任一触发均须果断止损。",
            },
          ],
        },
      },
      en: {
        "title": "2027 Execution Roadmap: From Balance-Sheet Cleanup to Global Resonance + High-Yield Re-Rating",
        "stance": "Watch spring excavator sales + April annual recurring-profit catch-up as the clearest verification triggers",
        "summary": "Management put its 2027 scorecard on the table in writing (12% ROE, 28% gross margin, ≥50% payout)—investors simply need to audit each milestone quarter by quarter.",
        "flow": {
          "caption": "Sany Heavy Industry 2027 Execution & Re-Rating Path + Veto Red Lines",
          "kickers": [
            "Current Baseline",
            "Verification Gate",
            "Earnings & Re-Rating"
          ],
          "stages": [
            {
              "title": "Step 1: Q1 2027 Spring Construction Validates Domestic + Export Growth",
              "badge": "Jan–Mar 2027 Watch Window",
              "tone": "fast",
              "bottleneck": "Skeptics still question domestic excavator recovery strength and export durability off a high base.",
              "catalyst": "Monthly CCMA excavator sales confirm domestic replacement lift plus double-digit export growth.",
              "result": "Full-year revenue sustains ~20% expansion as factory utilization climbs further.",
              "metric": "Monthly export and domestic excavator YoY sales are the key high-frequency indicators."
            },
            {
              "title": "Step 2: FY26 Annual & Q1 2027 Reports Verify Recurring-Profit Purity",
              "badge": "Apr 2027 Core Check",
              "tone": "mid",
              "bottleneck": "9M 2026 recurring net profit (RMB 6.724B) trailed headline profit (RMB 8.004B) by RMB 1.280B.",
              "catalyst": "Rising high-margin overseas share plus cost leverage drive recurring profit growth ahead of headline profit.",
              "result": "2027 net profit climbs toward RMB 12.8B (recurring >RMB 11.5B), winning full institutional conviction.",
              "metric": "Red line: non-recurring share must not widen above 20%."
            },
            {
              "title": "Step 3: ≥50% Payout Delivery Triggers Global Industrial Blue-Chip Re-Rating",
              "badge": "Multiple Lift Switch",
              "tone": "long",
              "bottleneck": "At a 2.54% static yield, the market hasn't fully priced 2027's jump to a ≥50% payout.",
              "catalyst": "FY26 actual dividend honors the high-payout track record, backed by RMB 15.786B net cash for >RMB 6.4B in 2027 dividends.",
              "result": "P/E re-anchors at 19.3x for a globalized industrial leader, reaching the ¥24.0 base target (+24.6%).",
              "metric": "If a global mining CapEx supercycle aligns, bull case reaches ¥30.0 (+55.8%)."
            },
            {
              "title": "Falsification Red Line: Overseas Growth Stalls or Zero-Down Price Wars Return",
              "badge": "⚠️ Veto Red Line",
              "tone": "warn",
              "bottleneck": "US/EU tariffs cut overseas growth to single digits, or domestic rivals restart zero-down-payment credit wars.",
              "catalyst": "Gross margin breaches the 25% floor, receivables/guarantees balloon again, or the 50% payout pledge fails.",
              "result": "2027 profit slips to RMB 10.0B at 16x P/E, pulling shares down to test ¥16.3.",
              "metric": "Exit decisively if any of the five veto red lines trigger."
            }
          ]
        }
      },
      ja: {
        "title": "2027年達成ロードマップ：「負の遺産処理」から「内外共鳴＋高配当再評価」へ",
        "stance": "春のショベル販売台数＋4月本決算での非経常控除後純利益の追い上げが最も確実な号砲",
        "summary": "経営陣は2027年の試験問題（ROE 12%・粗利率28%・配当性向50%）を公告で明示済みだ。投資家は今後1年、四半期ごとに項目別に採点するだけでよい。",
        "flow": {
          "caption": "三一重工 2027年業績・バリュエーション再評価の3段階経路と否決レッドライン",
          "kickers": [
            "現在の基準線",
            "検証の節目",
            "利益と再評価"
          ],
          "stages": [
            {
              "title": "第1段階：2027年Q1春の着工期で内外販売の同時増を検証",
              "badge": "2027.01–03 追跡窓",
              "tone": "fast",
              "bottleneck": "国内ショベル回復の強さと、高水準ベース下での輸出成長持続性への疑念が残る。",
              "catalyst": "中国工程機械工業協会の月次ショベル販売で国内更新始動＋輸出2桁高成長を確認。",
              "result": "通期売上高は20%近い堅調拡大を維持し、工場稼働率が一段と上昇。",
              "metric": "月次輸出・国内ショベル販売伸び率が高頻度先行指標。"
            },
            {
              "title": "第2段階：2026年本決算と2027年Q1決算で非経常控除後純度を検証",
              "badge": "2027.04 核心検証",
              "tone": "mid",
              "bottleneck": "9M 2026非経常控除後純利益（67.24億元）は表面純利益（80.04億元）を12.80億元下回った。",
              "catalyst": "海外高粗利比率の上昇と費用最適化により、控除後純利益の伸びが表面純利益を上回る。",
              "result": "2027年純利益128億元（控除後115億元超）へ迫り、機関投資家から利益の質が全面認知される。",
              "metric": "レッドライン：非経常損益比率が20%超へ拡大しないこと。"
            },
            {
              "title": "第3段階：配当性向50%の着地がグローバル工業ブルーチップ再評価を牽引",
              "badge": "倍率引き上げスイッチ",
              "tone": "long",
              "bottleneck": "現在の静的配当利回りは2.54%で、市場は2027年の配当性向50%以上への跳躍を完全には織り込んでいない。",
              "catalyst": "2026年本決算で高配当実績を示し、157.86億元の純現金が2027年64億元超の配当を裏付け。",
              "result": "グローバル工業首位としてPER 19.3倍に定着し、基準目標株価¥24.0（+24.6%）を達成。",
              "metric": "世界鉱業CapEx大サイクルが重なれば強気シナリオ¥30.0（+55.8%）。"
            },
            {
              "title": "反証レッドライン：海外失速または「頭金ゼロ」価格戦の再燃",
              "badge": "⚠️ 否決レッドライン",
              "tone": "warn",
              "bottleneck": "欧米関税封鎖で海外成長が1桁へ急減速、あるいは国内競合が頭金ゼロの消耗戦を再開。",
              "catalyst": "粗利率25%割れ、売掛金・オフバランス保証の再膨張、50%配当公約の反故が重なる展開。",
              "result": "2027年純利益は100億元へ後退、PER 16倍へ圧縮され株価は¥16.3を試す。",
              "metric": "5大否決レッドラインのいずれかに抵触すれば即座に損切り。"
            }
          ]
        }
      },
      ko: {
        "title": "2027년 이행 로드맵: '부실 정리'에서 '내외수 공명 + 고배당 재평가'로",
        "stance": "봄철 굴착기 판매량 + 4월 연간 실적의 비경상 제외 순이익 추격이 가장 확실한 검증 신호",
        "summary": "경영진이 2027년 시험지(ROE 12%, 매출총이익률 28%, 배당성향 50%)를 공시로 공개한 만큼, 투자자는 향후 1년간 분기별로 항목별 대조 검증만 하면 된다.",
        "flow": {
          "caption": "산이중공업 2027년 실적·밸류에이션 재평가 3단계 경로 및 거부 레드라인",
          "kickers": [
            "현재 기준선",
            "검증 관문",
            "이익 및 재평가"
          ],
          "stages": [
            {
              "title": "1단계: 2027년 1분기 봄철 착공기 내수·수출 동반 증가 검증",
              "badge": "2027.01–03 추적 창",
              "tone": "fast",
              "bottleneck": "국내 굴착기 회복 강도와 높은 기저 하의 해외 수출 성장 지속성에 대한 의구심 잔존.",
              "catalyst": "중국공정기계협회 월간 굴착기 판매에서 내수 교체 주기 개시 + 해외 두 자릿수 고성장 확인.",
              "result": "연간 매출이 20%에 가까운 견조한 확장을 이어가고 공장 가동률 추가 상승.",
              "metric": "월간 수출·내수 굴착기 판매 증가율이 핵심 고빈도 선행지표."
            },
            {
              "title": "2단계: 2026년 연간 및 2027년 1분기 실적으로 비경상 제외 순도 검증",
              "badge": "2027.04 핵심 검증",
              "tone": "mid",
              "bottleneck": "9M 2026 비경상 제외 순이익(67.24억 위안)이 표면 지배순이익(80.04억 위안)보다 12.80억 위안 낮았음.",
              "catalyst": "해외 고마진 매출 비중 상승과 비용 효율화로 비경상 제외 순이익 증가율이 표면 순이익을 추월.",
              "result": "2027년 지배순이익 128억 위안(비경상 제외 115억 위안+) 근접, 기관의 이익 질 전면 인정.",
              "metric": "레드라인: 비경상 손익 비중이 20% 이상으로 확대되지 않아야 함."
            },
            {
              "title": "3단계: 50% 배당성향 실현, 글로벌 산업 블루칩 재평가 견인",
              "badge": "멀티플 상승 스위치",
              "tone": "long",
              "bottleneck": "현재 정적 배당수익률 2.54%로, 시장은 2027년 ≥50% 배당 도약을 완전히 반영하지 않음.",
              "catalyst": "2026년 실제 배당성향 이행과 157.86억 위안 순현금이 2027년 64억 위안+ 배당을 뒷받침.",
              "result": "글로벌 산업 선도주 PER 19.3배 안착, 기준 목표주가 ¥24.0(+24.6%) 달성.",
              "metric": "글로벌 광업 설비투자 대사이클이 공명하면 낙관 시나리오 ¥30.0(+55.8%)."
            },
            {
              "title": "반증 레드라인: 해외 성장 급감 또는 '무계약금' 가격 전쟁 재연",
              "badge": "⚠️ 거부 레드라인",
              "tone": "warn",
              "bottleneck": "미·유럽 관세 봉쇄로 해외 성장이 한 자릿수로 급감하거나 국내 경쟁사가 무계약금 출혈 경쟁 재개.",
              "catalyst": "매출총이익률 25% 하회, 매출채권·부외 보증 재통제 불능 또는 50% 배당 공약 불이행.",
              "result": "2027년 순이익 100억 위안으로 하락, PER 16배로 압축되며 주가 ¥16.3 테스트.",
              "metric": "5대 거부 레드라인 중 하나라도 촉발 시 과감히 손절."
            }
          ]
        }
      },
    },
    {
      id: "valuation",
      released: true,
      layout: "scenarios",
      source: "三一重工 2026-12-31 收盘价 ¥19.26 及 2027E 盈利模型",
      zh: {
        title: "12 个月三情景标尺与左侧建仓纪律",
        stance: "现价 ¥19.26 处于 ¥17.0–¥19.5 左侧建仓区上沿，赔率 1.60:1，评级买入",
        summary:
          "当前总市值 1,992.0 亿，对应 2026E 归母约 106 亿为 18.8 倍市盈率、2027E 归母 128 亿仅 15.6 倍市盈率。叠加 157.86 亿净现金与 2027 年 3.2% 前瞻股息率，向下安全边际扎实，向上具备清晰的全球化双击路径。",
        scenarios: {
          caption: "三一重工 12 个月目标价标尺（竖线锚定 2026-12-31 收盘价 ¥19.26）",
          cards: [
            {
              tag: "乐观情景 · 国内更新 + 全球矿业大周期",
              title: "净利破 148 亿并重估至 21 倍，剑指 ¥30.0",
              headline: "¥30.0",
              tone: "bull",
              range: {
                min: 27,
                max: 30,
                scaleMax: 33,
                baseline: 19.26,
                baselineLabel: "现价 ¥19.26",
                unit: " 元",
              },
              metrics: [
                { label: "2027E 归母净利", value: "148 亿元" },
                { label: "目标市盈率", value: "21.0 倍" },
                { label: "潜在空间", value: "+55.8%" },
              ],
              premise: "国内基建设备更新与全球矿业资本开支大周期共振，电动化出口全面爆发。",
              verdict: "业绩与全球工业龙头估值实现双重跃升。",
            },
            {
              tag: "基准情景 · 兑现 12% ROE + 50% 分红",
              title: "2027 净利达 128 亿，给予全球化工业龙头 19.3 倍",
              headline: "¥24.0",
              tone: "base",
              range: {
                min: 22.2,
                max: 24.0,
                scaleMax: 33,
                baseline: 19.26,
                baselineLabel: "现价 ¥19.26",
                unit: " 元",
              },
              metrics: [
                { label: "2027E 归母净利", value: "128 亿元" },
                { label: "目标市盈率", value: "19.3 倍" },
                { label: "潜在空间", value: "+24.6%" },
              ],
              premise: "毛利率稳守 28%、扣非净利加速向 115 亿+ 靠拢，现金分红率如期兑现 ≥50%。",
              verdict: "风险回报比 1.60:1，现价 ¥19.26 处于 ¥17.0–¥19.5 建仓区上沿，逢低可积极布局。",
            },
            {
              tag: "悲观情景 · 汇率动荡 + 欧美加税拖累出口",
              title: "盈利滑落至 100 亿，估值压回 16 倍周期下沿",
              headline: "¥16.3",
              tone: "bear",
              range: {
                min: 15.0,
                max: 16.3,
                scaleMax: 33,
                baseline: 19.26,
                baselineLabel: "现价 ¥19.26",
                unit: " 元",
              },
              metrics: [
                { label: "2027E 归母净利", value: "100 亿元" },
                { label: "目标市盈率", value: "16.0 倍" },
                { label: "潜在空间", value: "-15.4%" },
              ],
              premise: "新兴市场汇率剧烈动荡叠加欧美关税升级，导致海外收入增速大幅放缓。",
              verdict: "157.86 亿净现金与高分红承诺托底，最大回撤相对可控。",
            },
          ],
          gauges: {
            title: "未来 6–12 个月必盯 4 根验证指针",
            items: [
              { index: "1", label: "工程机械协会月度挖机销量（2027.01–03）", signal: "验证国内春季开工更新周期与海外出口增速是否维持强劲。" },
              { index: "2", label: "2026 年报 + 2027 Q1 季报（2027.04）", signal: "核验海外收入占比、2026 实际派息率及扣非净利增速是否反超表观归母。" },
              { index: "3", label: "毛利率 25% 与应收回款红线", signal: "确认国内未重演零首付价格战，应收账款与表外担保保持收敛。" },
              { index: "4", label: "2027 年 50% 分红承诺执行度", signal: "验证管理层坚守股东回报纪律，不转向激进跨界多元化烧钱。" },
            ],
          },
        },
      },
      en: {
        "title": "12-Month Scenario Ruler & Left-Side Entry Discipline",
        "stance": "At ¥19.26—the upper edge of the ¥17.0–¥19.5 left-side buy zone—payoff stands at 1.60:1; rated Buy",
        "summary": "At a RMB 199.20B market cap, Sany trades at 18.8x 2026E net profit (~RMB 10.6B) and just 15.6x 2027E (RMB 12.8B). Backed by RMB 15.786B net cash and a 3.2% forward yield, downside is well-protected with a clear global re-rating path.",
        "scenarios": {
          "caption": "Sany Heavy Industry 12-Month Target Price Ruler (Baseline: Dec 31, 2026 close ¥19.26)",
          "cards": [
            {
              "tag": "Bull Case · Domestic Replacement + Global Mining Boom",
              "title": "Net profit tops RMB 14.8B at 21x P/E—targeting ¥30.0",
              "headline": "¥30.0",
              "tone": "bull",
              "range": {
                "min": 27,
                "max": 30,
                "scaleMax": 33,
                "baseline": 19.26,
                "baselineLabel": "Spot ¥19.26",
                "unit": " RMB"
              },
              "metrics": [
                {
                  "label": "2027E Net Profit",
                  "value": "RMB 14.8B"
                },
                {
                  "label": "Target P/E",
                  "value": "21.0x"
                },
                {
                  "label": "Implied Upside",
                  "value": "+55.8%"
                }
              ],
              "premise": "Domestic infra equipment replacement aligns with a global mining CapEx supercycle as electric exports surge.",
              "verdict": "Dual leap in earnings and global industrial-leader valuation."
            },
            {
              "tag": "Base Case · 12% ROE + 50% Payout Delivered",
              "title": "2027 net profit reaches RMB 12.8B at 19.3x global-leader P/E",
              "headline": "¥24.0",
              "tone": "base",
              "range": {
                "min": 22.2,
                "max": 24,
                "scaleMax": 33,
                "baseline": 19.26,
                "baselineLabel": "Spot ¥19.26",
                "unit": " RMB"
              },
              "metrics": [
                {
                  "label": "2027E Net Profit",
                  "value": "RMB 12.8B"
                },
                {
                  "label": "Target P/E",
                  "value": "19.3x"
                },
                {
                  "label": "Implied Upside",
                  "value": "+24.6%"
                }
              ],
              "premise": "Gross margin holds 28%, recurring profit climbs toward RMB 11.5B+, and ≥50% cash payout lands on schedule.",
              "verdict": "1.60:1 payoff—spot ¥19.26 sits at the top of the ¥17.0–¥19.5 buy zone; accumulate actively on dips."
            },
            {
              "tag": "Bear Case · FX Turmoil + Western Tariff Drag",
              "title": "Profit slips to RMB 10.0B as P/E compresses to 16x cycle floor",
              "headline": "¥16.3",
              "tone": "bear",
              "range": {
                "min": 15,
                "max": 16.3,
                "scaleMax": 33,
                "baseline": 19.26,
                "baselineLabel": "Spot ¥19.26",
                "unit": " RMB"
              },
              "metrics": [
                {
                  "label": "2027E Net Profit",
                  "value": "RMB 10.0B"
                },
                {
                  "label": "Target P/E",
                  "value": "16.0x"
                },
                {
                  "label": "Implied Downside",
                  "value": "-15.4%"
                }
              ],
              "premise": "Severe emerging-market currency volatility plus higher US/EU tariffs sharply slow overseas revenue growth.",
              "verdict": "RMB 15.786B net cash and the high-payout pledge keep max drawdown contained."
            }
          ],
          "gauges": {
            "title": "4 Essential Gauges Over the Next 6–12 Months",
            "items": [
              {
                "index": "1",
                "label": "Monthly CCMA Excavator Sales (Jan–Mar 2027)",
                "signal": "Verify domestic spring replacement momentum and resilient export growth."
              },
              {
                "index": "2",
                "label": "FY26 Annual + Q1 2027 Reports (Apr 2027)",
                "signal": "Audit overseas revenue share, actual FY26 payout ratio, and whether recurring profit outpaces headline."
              },
              {
                "index": "3",
                "label": "25% Gross Margin & Receivables Red Line",
                "signal": "Confirm no return to zero-down price wars and continued shrinkage in receivables and guarantees."
              },
              {
                "index": "4",
                "label": "2027 50% Payout Pledge Discipline",
                "signal": "Verify management sticks to shareholder returns without pivoting into aggressive unrelated M&A."
              }
            ]
          }
        }
      },
      ja: {
        "title": "12カ月3シナリオ目標株価と逆張り規律",
        "stance": "現値¥19.26は¥17.0〜¥19.5逆張り買付圏の上限、リスクリワード比1.60:1で「買い」評価",
        "summary": "時価総額1,992.0億元は2026E純利益約106億元でPER 18.8倍、2027E純利益128億元でわずか15.6倍。157.86億元の純現金と2027年3.2%予想配当利回りが下値を固め、上値には明快なグローバル再評価経路が広がる。",
        "scenarios": {
          "caption": "三一重工 12カ月目標株価レンジ（基準線：2026-12-31終値 ¥19.26）",
          "cards": [
            {
              "tag": "強気シナリオ・国内更新＋世界鉱業大サイクル",
              "title": "純利益148億元突破・PER 21倍へ再評価、¥30.0を射程に",
              "headline": "¥30.0",
              "tone": "bull",
              "range": {
                "min": 27,
                "max": 30,
                "scaleMax": 33,
                "baseline": 19.26,
                "baselineLabel": "現値 ¥19.26",
                "unit": " 元"
              },
              "metrics": [
                {
                  "label": "2027E 親会社純利益",
                  "value": "148億元"
                },
                {
                  "label": "目標PER",
                  "value": "21.0倍"
                },
                {
                  "label": "想定上昇余地",
                  "value": "+55.8%"
                }
              ],
              "premise": "国内インフラ設備更新と世界鉱業CapEx大サイクルが共鳴し、電動化輸出が全面拡大。",
              "verdict": "業績とグローバル工業首位バリュエーションの二重跳躍。"
            },
            {
              "tag": "基準シナリオ・ROE 12%＋配当性向50%達成",
              "title": "2027年純利益128億元を達成、グローバル工業首位としてPER 19.3倍",
              "headline": "¥24.0",
              "tone": "base",
              "range": {
                "min": 22.2,
                "max": 24,
                "scaleMax": 33,
                "baseline": 19.26,
                "baselineLabel": "現値 ¥19.26",
                "unit": " 元"
              },
              "metrics": [
                {
                  "label": "2027E 親会社純利益",
                  "value": "128億元"
                },
                {
                  "label": "目標PER",
                  "value": "19.3倍"
                },
                {
                  "label": "想定上昇余地",
                  "value": "+24.6%"
                }
              ],
              "premise": "粗利率28%維持、控除後純利益115億元超への追い上げ、現金配当性向50%以上を予定通り実現。",
              "verdict": "リスクリワード比1.60:1。現値¥19.26は¥17.0〜¥19.5買付圏上限にあり、押し目で積極的に仕込める。"
            },
            {
              "tag": "弱気シナリオ・為替動揺＋欧米関税による輸出減速",
              "title": "純利益100億元へ後退、PERはサイクル下限16倍へ圧縮",
              "headline": "¥16.3",
              "tone": "bear",
              "range": {
                "min": 15,
                "max": 16.3,
                "scaleMax": 33,
                "baseline": 19.26,
                "baselineLabel": "現値 ¥19.26",
                "unit": " 元"
              },
              "metrics": [
                {
                  "label": "2027E 親会社純利益",
                  "value": "100億元"
                },
                {
                  "label": "目標PER",
                  "value": "16.0倍"
                },
                {
                  "label": "想定下落余地",
                  "value": "-15.4%"
                }
              ],
              "premise": "新興国通貨の激しい動揺と欧米関税引き上げにより、海外売上成長が大きく減速。",
              "verdict": "157.86億元の純現金と高配当公約が下支えし、最大ドローダウンは相対的に抑制。"
            }
          ],
          "gauges": {
            "title": "今後6〜12カ月で必携の4つの検証指標",
            "items": [
              {
                "index": "1",
                "label": "工程機械協会 月次ショベル販売（2027.01–03）",
                "signal": "国内春着工の更新サイクルと海外輸出の力強さが維持されるか検証。"
              },
              {
                "index": "2",
                "label": "2026年本決算＋2027年Q1決算（2027.04）",
                "signal": "海外売上比率、2026年実配当性向、控除後純利益伸び率の表面超えを確認。"
              },
              {
                "index": "3",
                "label": "粗利率25%と売掛金回収レッドライン",
                "signal": "国内の頭金ゼロ価格戦が再燃せず、売掛金とオフバランス保証が縮小継続するか確認。"
              },
              {
                "index": "4",
                "label": "2027年50%配当公約の実行度",
                "signal": "経営陣が株主還元規律を堅持し、無謀な異業種多角化投資へ逸れないか検証。"
              }
            ]
          }
        }
      },
      ko: {
        "title": "12개월 3가지 시나리오 목표주가 및 분할 매수 원칙",
        "stance": "현재가 ¥19.26은 ¥17.0–¥19.5 좌측 매수 구간 상단, 손익비 1.60:1, 투자의견 매수",
        "summary": "현재 시가총액 1,992.0억 위안은 2026E 순이익 약 106억 위안 기준 PER 18.8배, 2027E 순이익 128억 위안 기준 15.6배에 불과하다. 157.86억 위안 순현금과 2027년 3.2% 선행 배당수익률이 하방 안전마진을 다지고 상방에는 뚜렷한 글로벌 더블플레이 경로가 열려 있다.",
        "scenarios": {
          "caption": "산이중공업 12개월 목표주가 기준선(2026-12-31 종가 ¥19.26)",
          "cards": [
            {
              "tag": "낙관 시나리오 · 내수 교체 + 글로벌 광업 대사이클",
              "title": "순이익 148억 위안 돌파 및 PER 21배 재평가, ¥30.0 겨냥",
              "headline": "¥30.0",
              "tone": "bull",
              "range": {
                "min": 27,
                "max": 30,
                "scaleMax": 33,
                "baseline": 19.26,
                "baselineLabel": "현재가 ¥19.26",
                "unit": " 위안"
              },
              "metrics": [
                {
                  "label": "2027E 지배순이익",
                  "value": "148억 위안"
                },
                {
                  "label": "목표 PER",
                  "value": "21.0배"
                },
                {
                  "label": "잠재 상승여력",
                  "value": "+55.8%"
                }
              ],
              "premise": "국내 인프라 장비 교체와 글로벌 광업 설비투자 대사이클 공명, 전동화 수출 전면 폭발.",
              "verdict": "실적과 글로벌 산업 선도주 밸류에이션의 동시 도약."
            },
            {
              "tag": "기준 시나리오 · ROE 12% + 50% 배당 이행",
              "title": "2027년 순이익 128억 위안 달성, 글로벌 산업 선도주 PER 19.3배 부여",
              "headline": "¥24.0",
              "tone": "base",
              "range": {
                "min": 22.2,
                "max": 24,
                "scaleMax": 33,
                "baseline": 19.26,
                "baselineLabel": "현재가 ¥19.26",
                "unit": " 위안"
              },
              "metrics": [
                {
                  "label": "2027E 지배순이익",
                  "value": "128억 위안"
                },
                {
                  "label": "목표 PER",
                  "value": "19.3배"
                },
                {
                  "label": "잠재 상승여력",
                  "value": "+24.6%"
                }
              ],
              "premise": "매출총이익률 28% 사수, 비경상 제외 순이익 115억 위안+ 근접, 현금배당성향 ≥50% 예정대로 이행.",
              "verdict": "손익비 1.60:1. 현재가 ¥19.26은 ¥17.0–¥19.5 매수 구간 상단으로 저점 시 적극 편입 가능."
            },
            {
              "tag": "비관 시나리오 · 환율 급변 + 미·유럽 관세로 수출 둔화",
              "title": "순이익 100억 위안으로 하락, 사이클 하단 PER 16배 압축",
              "headline": "¥16.3",
              "tone": "bear",
              "range": {
                "min": 15,
                "max": 16.3,
                "scaleMax": 33,
                "baseline": 19.26,
                "baselineLabel": "현재가 ¥19.26",
                "unit": " 위안"
              },
              "metrics": [
                {
                  "label": "2027E 지배순이익",
                  "value": "100억 위안"
                },
                {
                  "label": "목표 PER",
                  "value": "16.0배"
                },
                {
                  "label": "잠재 하락여력",
                  "value": "-15.4%"
                }
              ],
              "premise": "신흥시장 통화 급변동과 미·유럽 관세 인상이 겹쳐 해외 매출 성장률 대폭 둔화.",
              "verdict": "157.86억 위안 순현금과 고배당 공약이 하방을 지지해 최대 낙폭은 상대적으로 통제."
            }
          ],
          "gauges": {
            "title": "향후 6~12개월 필수 점검 지표 4가지",
            "items": [
              {
                "index": "1",
                "label": "공정기계협회 월간 굴착기 판매(2027.01–03)",
                "signal": "국내 봄철 착공 교체 주기와 해외 수출 성장세 유지 여부 검증."
              },
              {
                "index": "2",
                "label": "2026년 연간 + 2027년 1분기 실적(2027.04)",
                "signal": "해외 매출 비중, 2026년 실제 배당성향, 비경상 제외 순이익 증가율의 표면 추월 여부 확인."
              },
              {
                "index": "3",
                "label": "매출총이익률 25% 및 매출채권 레드라인",
                "signal": "국내 무계약금 가격 전쟁 미재연 및 매출채권·부외 보증 수렴 지속 확인."
              },
              {
                "index": "4",
                "label": "2027년 50% 배당 공약 이행도",
                "signal": "경영진이 주주환원 규율을 고수하고 무리한 이업종 다각화 지출로 이탈하지 않는지 검증."
              }
            ]
          }
        }
      },
    },
  ],
};
