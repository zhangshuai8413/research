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
    ja: {
      "title": "2026年末に医薬セクターを読む3つの核心質問",
      "points": [
        "誰に売るか：米国は世界人口の約4%でブランド薬利益の大半を支えており、同一分子の米国市場価値は中国の10—30倍に達する。",
        "自社がどれだけ取り分を確保できるか：2026年上期の中国ライセンスアウト総額は1,000億ドルを突破したが、契約一時金（アップフロント）比率は5%—6%にとどまる。真の分水嶺は米国自社販売網の構築（百済神州）またはグローバル複雑分子の受託製造（CXO）にある。",
        "何が投資前提を崩すか：2026年12月18日のBIOSECURE法OMBリスト公表による北米受注減、COINS規制によるNewCo持分スキームの封鎖、あるいは恒瑞医薬・百済神州での研究開発費資産化やSBC希薄化の暴走。"
      ]
    },
    ko: {
      "title": "2026년 말 제약·바이오를 읽는 3가지 핵심 질문",
      "points": [
        "누구에게 파는가: 미국은 전 세계 인구의 ~4%만으로 브랜드 의약품 이익의 대부분을 지탱하며, 동일 분자의 미국 가치는 중국의 10—30배에 달한다.",
        "스스로 얼마나 가져가는가: 2026년 상반기 중국 라이선스아웃 총액은 1,000억 달러를 넘었지만 선급금(Upfront)은 5%—6%에 불과하다. 진짜 분수령은 미국 직판 구축(베이진) 또는 글로벌 복합분자 위탁(CXO)이다.",
        "무엇이 논리를 깨는가: 2026년 12월 18일 BIOSECURE OMB 리스트 발효로 인한 북미 수주 타격, COINS 규정의 NewCo 지분 봉쇄, 또는 헝루이·베이진의 R&D 자산화 및 SBC 희석 통제 불능."
      ]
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
  ja: {
    "title": "グローバル医薬：支払上限、海外展開の算術と10倍株の遺伝子",
    "stance": "上限を決めるのは科学ではなく支払側である；見出しのBD総額は大幅割引が必須",
    "blurb": "基準日2026-12-03。価値伝達アーキテクチャ図、2026年Q3トップ企業の会計リスク比較表、百済神州の売上高完全突合ブリッジ、CXO北米3段階地政学ストレステスト、複線モダリティ技術フローチャートと損切り基準で、世界の医薬利益プールと中国製薬企業の10倍株方程式を解き明かす。"
  },
  ko: {
    "title": "글로벌 제약: 지불 상한선, 해외 진출 산수 및 10배주 유전자",
    "stance": "상한선은 과학이 아니라 지불자가 결정한다; 헤드라인 BD 총액은 대폭 할인 필수",
    "blurb": "기준일 2026-12-03. 가치 전달 아키텍처, 2026Q3 글로벌·중국 선두 기업 회계 리스크 표, 베이진 매출 무차액 브리지, CXO 북미 3단계 지정학 스트레스 테스트, 복선 모달리티 기술 흐름도와 손절선으로 글로벌 제약 이익 풀과 중국 제약사의 10배주 공식을 해부한다."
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
      ja: {
        "title": "10の結論からまず5つ：上限を決めるのは支払側",
        "stance": "医薬は技術を価格決定力へ転換できるが、商業上限は支払側の予算分母に縛られる",
        "summary": "中国はこの5年で「優れた分子を作れるか」を証明した。次の5年で問われるのは「誰に売るか → 誰が支払うか → 自社がどれだけ取り分を残せるか」の3点のみである。以下5枚のカードが本書の羅針盤となる。",
        "points": [
          {
            "judge": "利益プールは米国にあり、海外展開は算術の問題",
            "contrast": {
              "left": "4%",
              "leftLabel": "米国人口の世界シェア",
              "right": "10—30×",
              "rightLabel": "同一分子の米中商業価値倍率"
            },
            "anchor": "2025年の世界医薬品市場は約1.7兆ドル、対GDP医療費比率は米国約17%に対し中国は約7%。",
            "so": "中国国内の単剤ピーク売上高は30—80億元規模が一般的だが、米国では50—200億ドルに達する。内需特化の新薬企業は構造的に時価総額1兆元クラスへ育ちにくい。"
          },
          {
            "judge": "スーパー銘柄の5因子掛け算：イーライリリーが頂点、ノボは底入れ",
            "contrast": {
              "left": "$1.23–1.31兆",
              "leftLabel": "イーライリリー時価総額（2026-12）",
              "right": "~$1,800億",
              "rightLabel": "ノボ時価総額（ピーク $6,500億）"
            },
            "anchor": "未充足医療ニーズ × 薬効の世代差 × 長期特許 × 自社販売網 × 領域深耕。リリーはQ3に通期売上高見通しを910—920億ドルへ再上方修正し、ノボも経口Wegovyで−2%—+2%へ上方修正。",
            "so": "掛け算式の1項目でも欠けるとバリュエーションは急落する。勝者総取りの一方、敗者は成長物語からディープバリュー修復へ移行する。"
          },
          {
            "judge": "BD総額は1,000億ドル突破も、実際の価値獲得率は依然低い",
            "contrast": {
              "left": "$997–1,100億",
              "leftLabel": "2026年上期ライセンスアウト総額",
              "right": "5%—6%",
              "rightLabel": "開示済み契約一時金比率"
            },
            "anchor": "2026年上期の世界BD上位10件のうち8件を中国が占めたが、一時金は50—64.5億ドルにとどまる。一過性のBD収入にはPER 0倍を適用すべきである。",
            "so": "真の分水嶺は第3の道である米国自社販売網の確立にあり、百済神州のブルキンサはQ3米国単独売上高が初めて10億ドルを突破した。"
          },
          {
            "judge": "中国医保の二本立て修正は進むが、絶対上限は残る",
            "contrast": {
              "left": "51品目",
              "leftLabel": "2026-11 基本医保の新規1類新薬",
              "right": "28品目",
              "rightLabel": "商業保険創新薬リスト累計品目"
            },
            "anchor": "2026年11月14日に国家医保局が「双目録」を公表し、基本医保に107品目追加（計3,331品目）、第12回集中購買でも「最低価格のみを基準としない」方針を明示。",
            "so": "政策は下支えへ転じたが、民間医療保険の実給付比率が本格拡大するまでは内需単剤のピーク売上高を過大評価してはならない。"
          },
          {
            "judge": "AI創薬の高速化は本物だが、価値配分は市場の物語とずれている",
            "contrast": {
              "left": "前臨床",
              "leftLabel": "AIが明確に短縮した工程",
              "right": "90%+",
              "rightLabel": "臨床段階に残る失敗コスト"
            },
            "anchor": "人体生物学の予測困難性はまだAIで突破されておらず、純粋AI創薬プラットフォームは最終的な臨床資産を保有しない。",
            "so": "先に業績化するのはCXO受託企業とAI＋バイオテックのハイブリッド型であり、純AIプラットフォームはバリュエーションの罠になりやすい。"
          }
        ],
        "deepDives": [
          {
            "tag": "利益プールの法則",
            "prompt": "まったく同じ新薬分子なのに、なぜ米国で売ると中国より10〜30倍もの商業価値を生むのか？",
            "summary": "核心結論：約1.7兆ドルの世界医薬品市場において、米国は世界人口のわずか4%でありながら、対GDP比17%の医療支出（中国は約7%）と民間保険の高薬価体系によって世界最大の創新薬利益プールを形成している。中国大型新薬のピーク売上が30—80億元程度なのに対し、米国では50—200億ドルに達する。",
            "points": [
              {
                "label": "時価総額の上限：兆ドル級製薬企業を生むのはグローバル大型単剤のみ",
                "value": "リリー $1.23–1.31兆 vs ノボノルディスク ~$1,800億",
                "text": "リリーはGLP-1の世代交代優位でFY26売上高見通しを910—920億ドルへ引き上げ兆ドル企業に君臨する一方、ノボはパイプライン競争の失速で6,500億ドルから大幅調整した。医薬株の本質は特許期間中のグローバル単剤支配力である。"
              },
              {
                "label": "中国製薬企業のスーパー銘柄方程式",
                "value": "国内エンジニア紅利の研究開発 + 米国・世界商業化での収益回収",
                "text": "国内医保の数量拡大だけに依存する企業は評価上限を破りにくい。分子を米国市場へ届けられる企業（自社販売または高一時金導出）だけが10倍級の時価総額飛躍を実現できる。"
              }
            ]
          }
        ]
      },
      ko: {
        "title": "10대 결론 중 핵심 5가지: 상한선은 지불자가 정한다",
        "stance": "제약은 기술을 가격 결정력으로 바꿀 수 있지만, 상업적 상한선은 지불자의 예산 분모에 묶여 있다",
        "summary": "중국은 지난 5년간 ‘좋은 분자를 만들 수 있는가’를 증명했다. 향후 5년은 ‘누구에게 팔고 → 누가 지불하며 → 자신이 얼마나 챙기는가’ 세 질문에만 답하면 된다. 아래 5장의 카드가 전체 보고서의 닻이다.",
        "points": [
          {
            "judge": "이익 풀은 미국에 있고, 해외 진출은 산수 문제다",
            "contrast": {
              "left": "4%",
              "leftLabel": "전 세계 대비 미국 인구 비중",
              "right": "10—30×",
              "rightLabel": "동일 분자의 미/중 상업 가치 배수"
            },
            "anchor": "2025년 글로벌 의약품 시장은 약 1.7조 달러; GDP 대비 의료비 지출은 미국 ~17% vs 중국 ~7%.",
            "so": "단일 신약의 중국 내 피크 매출은 30—80억 위안 수준이지만 미국에서는 50—200억 달러에 달한다. 내수 전용 혁신 신약만으로는 조 단위 시가총액을 만들기 어렵다."
          },
          {
            "judge": "슈퍼 성장주 5인자 곱셈: 일라이 릴리 등극, 노보 바닥 다지기",
            "contrast": {
              "left": "$1.23–1.31조",
              "leftLabel": "일라이 릴리 시가총액 (2026-12)",
              "right": "~$1,800억",
              "rightLabel": "노보 시가총액 (고점 $6,500억)"
            },
            "anchor": "미충족 수요 × 효능 격차 × 장기 특허 × 자체 상업화 × 영역 심화. 릴리는 Q3에 연간 매출 가이던스를 910—920억 달러로 재상향했고, 노보는 경구용 위고비로 -2%—+2%로 상향.",
            "so": "곱셈 공식에서 하나라도 훼손되면 멀티플이 급락한다. 승자독식이 전개되며 패자는 성장 서사에서 딥밸류 회복 국면으로 전환된다."
          },
          {
            "judge": "BD 총액 1,000억 달러 돌파, 그러나 가치 포획률은 여전히 낮다",
            "contrast": {
              "left": "$997–1,100억",
              "leftLabel": "2026H1 라이선스아웃 총액",
              "right": "5%—6%",
              "rightLabel": "공시 기준 선급금 비중"
            },
            "anchor": "2026H1 글로벌 TOP10 BD 중 중국이 8건을 차지했으나 선급금은 50—64.5억 달러에 불과. 일회성 BD 수익에는 PER 0배를 적용해야 한다.",
            "so": "진짜 분수령은 제3의 길인 미국 직판 구축이다. 베이진의 브루킨사는 Q3 미국 단일 분기 매출이 사상 처음 10억 달러를 돌파했다."
          },
          {
            "judge": "중국 의보 이원화 보완, 그러나 절대 상한선은 유지",
            "contrast": {
              "left": "51종",
              "leftLabel": "2026-11 기본의보 신규 1류 신약",
              "right": "28종",
              "rightLabel": "상업보험 혁신약 목록 누적 품목"
            },
            "anchor": "2026년 11월 14일 국가의보국이 ‘이중 목록’을 발표해 기본의보 107종 추가(총 3,331종), 제12차 집중구매에서도 ‘최저가 지상주의 탈피’를 명시.",
            "so": "정책이 하단을 지지하게 되었지만, 민간 건강보험의 실제 지급 비중이 본격 확대되기 전까지 내수 피크 매출을 과대평가해선 안 된다."
          },
          {
            "judge": "AI 신약 가속은 사실이지만 가치 귀속은 시장 서사와 어긋난다",
            "contrast": {
              "left": "전임상",
              "leftLabel": "AI가 명확히 단축한 구간",
              "right": "90%+",
              "rightLabel": "임상 단계에 남는 실패 비용"
            },
            "anchor": "인체 생물학의 예측 불가성은 아직 AI로 돌파되지 않았으며, 순수 AI 신약 플랫폼은 최종 임상 자산을 보유하지 못한다.",
            "so": "실적을 먼저 실현하는 쪽은 CXO 곡괭이 기업과 AI+바이오텍 하이브리드이며, 순수 AI 플랫폼은 밸류에이션 함정에 빠지기 쉽다."
          }
        ],
        "deepDives": [
          {
            "tag": "이익 풀 법칙",
            "prompt": "똑같은 신약 분자인데 왜 미국에서 팔면 중국보다 10~30배나 높은 상업 가치를 인정받나?",
            "summary": "핵심 결론: 약 1.7조 달러 규모의 글로벌 의약품 시장에서 미국은 전 세계 인구의 4%에 불과하지만 GDP의 17%에 달하는 의료 지출(중국 약 7%)과 민영보험 고약가 체계로 세계 최대 혁신약 이익 풀을 만든다. 중국 블록버스터 피크가 30–80억 위안대라면 미국은 50–200억 달러에 이른다.",
            "points": [
              {
                "label": "시가총액 상한선: 조 달러 제약사는 글로벌 블록버스터에서만 나온다",
                "value": "릴리 $1.23–1.31조 vs 노보 노디스크 ~$1,800억",
                "text": "릴리는 GLP-1 세대교체 우위로 FY26 매출 가이던스를 910–920억 달러로 끌어올리며 조 달러 왕좌를 굳혔고, 노보는 파이프라인 경쟁 열세로 6,500억 달러 고점에서 대폭 조정됐다. 제약주의 본질은 특허 기간 내 글로벌 단일 품목 지배력이다."
              },
              {
                "label": "중국 제약사의 10배주 공식",
                "value": "국내 엔지니어 R&D 효율 + 미국·글로벌 상업화 수익 회수",
                "text": "국내 의보 물량 확대에만 의존하면 밸류에이션 천장을 깨기 어렵다. 분자를 미국 시장에 직접 팔거나(직판) 고액 조건으로 진출시키는 기업만이 10배급 시가총액 도약을 이룬다."
              }
            ]
          }
        ]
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
      ja: {
        "title": "グローバル医薬の価値伝達図：米国利益プールから中国の4つの道へ",
        "stance": "同一の米国支払利益プールも、MFN・BIOSECURE・COINSの関門を経ることで価値獲得率は大きく分岐する",
        "summary": "グローバル医薬を4層のスイムレーンに分解する。最上層は米国支払と薬価再編、中層は中国新薬の3つの海外展開モデルとCXO受託企業、最下層は2026年末に発動期を迎える地政学コンプライアンスの2大規制線である。",
        "diagram": {
          "mode": "architecture",
          "caption": "グローバル医薬利益プール → 政策再編 → 中国製薬4経路の価値伝達アーキテクチャ（2026-12-03）",
          "groups": [
            {
              "title": "最上層：米国支払利益プールと薬価再編",
              "subtitle": "全業界バリュエーション中枢のシステムアンカー",
              "tone": "core",
              "nodes": [
                {
                  "title": "米国商業保険 + Medicare",
                  "badge": "利益中核",
                  "metric": "人口4% ≈ ブランド薬利益50%",
                  "note": "対GDP医療費約17%が、直接比較で優位性を持つ分子に中国比10—30倍の商業価値を与える。"
                },
                {
                  "title": "MFNとIRA薬価交渉の再編",
                  "badge": "2026年発動",
                  "metric": "大手MNC 17社 / 市場86%",
                  "note": "2026年5月のMFN署名完了、TrumpRx稼働、IRAのPart B初組入れがMNCにコスト削減を迫る。"
                }
              ]
            },
            {
              "title": "経路①②③：中国創新薬の3つの海外商業モデル",
              "subtitle": "「自社がどれだけ取り分を残せるか」の分水嶺",
              "tone": "growth",
              "nodes": [
                {
                  "title": "経路①：純ライセンスアウト",
                  "badge": "COINS免除",
                  "metric": "一時金 5%—6%",
                  "note": "規制面で最も円滑かつ早期現金化が可能だが、将来の大口利益はMNC側へ渡りイベントドリブン銘柄に留まりやすい。"
                },
                {
                  "title": "経路②：NewCo / Co-Co",
                  "badge": "恒瑞モデル",
                  "metric": "一時金 + 持分オプション",
                  "note": "恒瑞のKaileraのように海外持分の上振れを残せる一方、出資構造が米国COINS審査の標的となりやすい。"
                },
                {
                  "title": "経路③：米国自社商業化",
                  "badge": "百済が唯一の完遂例",
                  "metric": "Q3米国単独 >$10億",
                  "note": "長年の先行投資で米国処方集の直販権を獲得し利益の大半を確保する、スーパー銘柄方程式の必須条件。"
                }
              ]
            },
            {
              "title": "経路④：グローバルCXO / CDMO受託企業",
              "subtitle": "単一分子の成否に賭けず、世界の研究開発と複雑分子製造の外注需要を獲る",
              "tone": "capital",
              "nodes": [
                {
                  "title": "低分子・ペプチドCRDMO",
                  "badge": "薬明康徳",
                  "metric": "Q1–Q3 コア純利益 +73.0%",
                  "note": "TIDES複雑分子能力が世界のGLP-1供給ボトルネックを抑え、持分売却益を除いても本業高成長を実証。"
                },
                {
                  "title": "バイオ・ADC・TCE CDMO",
                  "badge": "薬明生物",
                  "metric": "受注残高 $251億",
                  "note": "統合プロジェクト1,064件を擁し、MFN下でMNCが自社投資を抑えて外注比率を高める直接の受益者。"
                }
              ]
            },
            {
              "title": "最下層制約：2026年末の地政学コンプライアンス2大紅線",
              "subtitle": "「見出しパニック」から「法定執行ウィンドウ」へ",
              "tone": "risk",
              "nodes": [
                {
                  "title": "BIOSECURE法（NDAA）",
                  "badge": "立法発効済み",
                  "metric": "OMBリスト期限 2026-12-18",
                  "note": "2025年12月18日に成立。国防総省1260Hリストと連動したOMBのBCC指定がCXO北米受注の割引率を決める。"
                },
                {
                  "title": "COINS規則 + 中国側技術輸出届出",
                  "badge": "双方向引き締め",
                  "metric": "純導出は免除 / 持分厳格審査",
                  "note": "米国はNewCo持分を監視し、中国側も細胞遺伝子治療・siRNA基盤技術の海外移転届出を厳格化。"
                }
              ]
            }
          ],
          "relations": [
            {
              "from": "MFNとIRA薬価交渉の再編",
              "to": "グローバルCXO受託企業",
              "label": "MNCの自社能力削減 → 複雑分子の外注率上昇",
              "tone": "good"
            },
            {
              "from": "米国商業保険 + Medicare",
              "to": "経路③：米国自社商業化",
              "label": "直接比較優位データ → 世界ピークの50%—65%を獲得",
              "tone": "good"
            },
            {
              "from": "BIOSECURE / COINS",
              "to": "CXOとNewCo",
              "label": "北米依存58%—65%に対し継続的地政学割引と3段階圧測が必要",
              "tone": "warn"
            }
          ],
          "callout": {
            "title": "バイサイドの一言整理",
            "body": "純ライセンスアウトが稼ぐのは「研究開発外注プレミアム」である。単剤サイクルを越えて複利成長できるのは米国自社商業化（百済）と高障壁複雑分子の受託製造（CXO）のみだが、前者はSBCと単剤集中、後者はBIOSECURE地政学リスクという明確な制約を負う。",
            "tone": "info"
          }
        }
      },
      ko: {
        "title": "글로벌 제약 가치 전달도: 미국 이익 풀에서 중국의 4가지 길까지",
        "stance": "동일한 미국 지불 이익 풀도 MFN, BIOSECURE, COINS 관문을 거치며 가치 포획률이 극명히 갈린다",
        "summary": "글로벌 제약을 4개 레이어로 해체한다. 최상단은 미국 지불·약가 재편, 중단은 중국 신약의 3대 해외 상업 모델과 CXO 곡괭이 기업, 최하단은 2026년 말 발효 창구에 들어선 지정학 규제 2대 레드라인이다.",
        "diagram": {
          "mode": "architecture",
          "caption": "글로벌 제약 이익 풀 → 정책 재편 → 중국 제약사 4경로 가치 전달 아키텍처 (2026-12-03)",
          "groups": [
            {
              "title": "최상단: 미국 지불 이익 풀과 약가 재편",
              "subtitle": "전 업종 밸류에이션 중추의 시스템 앵커",
              "tone": "core",
              "nodes": [
                {
                  "title": "미국 민영보험 + Medicare",
                  "badge": "이익 핵심",
                  "metric": "인구 4% ≈ 브랜드약 이익 50%",
                  "note": "GDP 대비 의료비 약 17%가 직접비교 우위 분자에 중국 대비 10—30배의 상업 가치를 부여."
                },
                {
                  "title": "MFN 및 IRA 약가 협상 재편",
                  "badge": "2026 발효",
                  "metric": "글로벌 MNC 17사 / 시장 86%",
                  "note": "2026년 5월 MFN 서명 완료, TrumpRx 가동, IRA Part B 최초 편입으로 MNC의 비용 절감 압박 가중."
                }
              ]
            },
            {
              "title": "경로①②③: 중국 혁신 신약 3대 해외 상업 모델",
              "subtitle": "‘스스로 얼마나 챙길 수 있는가’를 가르는 분수령",
              "tone": "growth",
              "nodes": [
                {
                  "title": "경로①: 순수 라이선스아웃",
                  "badge": "COINS 면제",
                  "metric": "선급금 5%—6%",
                  "note": "규제 통과가 가장 원활하고 현금화가 빠르지만 장기 이익 대부분이 MNC로 넘어가 이벤트성 주가 흐름에 그치기 쉬움."
                },
                {
                  "title": "경로②: NewCo / Co-Co",
                  "badge": "헝루이 모델",
                  "metric": "선급금 + 지분 옵션",
                  "note": "헝루이 Kailera처럼 해외 지분 업사이드를 일부 보존하나, 지분 구조가 미국 COINS 중점 심사 대상."
                },
                {
                  "title": "경로③: 미국 자체 상업화",
                  "badge": "베이진 유일 완결 사례",
                  "metric": "Q3 미국 단일 >$10억",
                  "note": "다년간 대규모 투자를 거쳐 미국 처방집 직판권을 확보하고 제품 이익 대다수를 가져가는 10배주 필수 조건."
                }
              ]
            },
            {
              "title": "경로④: 글로벌 CXO / CDMO 곡괭이 기업",
              "subtitle": "단일 분자 성패에 베팅하지 않고 글로벌 R&D·복합분자 외주 수요를 수익화",
              "tone": "capital",
              "nodes": [
                {
                  "title": "저분자·펩타이드 CRDMO",
                  "badge": "우시앱텍",
                  "metric": "Q1–Q3 코어 순익 +73.0%",
                  "note": "TIDES 복합분자 캐파가 글로벌 GLP-1 병목을 선점, 지분 매각익 제거 후에도 본업 고성장 입증."
                },
                {
                  "title": "바이오·ADC·TCE CDMO",
                  "badge": "우시바이오",
                  "metric": "수주잔고 $251억",
                  "note": "통합 프로젝트 1,064건 보유, MFN으로 자체 캐파를 줄이는 MNC의 외주 비중 확대 직접 수혜."
                }
              ]
            },
            {
              "title": "최하단 제약: 2026년 말 지정학 컴플라이언스 2대 레드라인",
              "subtitle": "‘헤드라인 공포’에서 ‘법정 집행 창구’로 진입",
              "tone": "risk",
              "nodes": [
                {
                  "title": "BIOSECURE 법안 (NDAA)",
                  "badge": "입법 발효 완료",
                  "metric": "OMB 리스트 2026-12-18 마감",
                  "note": "2025년 12월 18일 서명 발효. 국방부 1260H와 연계된 OMB의 BCC 지정이 CXO 북미 수주 할인율을 좌우."
                },
                {
                  "title": "COINS 규정 + 중국 기술수출 신고",
                  "badge": "양방향 규제 강화",
                  "metric": "순수 BD 면제 / 지분 엄격 심사",
                  "note": "미국은 NewCo 지분을 겨냥하고, 중국도 세포유전자치료·siRNA 핵심 플랫폼 해외 이전 신고를 강화."
                }
              ]
            }
          ],
          "relations": [
            {
              "from": "MFN 및 IRA 약가 협상 재편",
              "to": "글로벌 CXO 곡괭이 기업",
              "label": "MNC 자체 캐파 축소 → 복합분자 외주율 상승",
              "tone": "good"
            },
            {
              "from": "미국 민영보험 + Medicare",
              "to": "경로③: 미국 자체 상업화",
              "label": "직접비교 우위 데이터 → 글로벌 피크 50%—65% 확보",
              "tone": "good"
            },
            {
              "from": "BIOSECURE / COINS",
              "to": "CXO 및 NewCo",
              "label": "북미 비중 58%—65%에 대해 상시 지정학 할인 및 3단계 압박 테스트 필수",
              "tone": "warn"
            }
          ],
          "callout": {
            "title": "바이사이드 핵심 요약",
            "body": "순수 라이선스아웃은 ‘R&D 아웃소싱 프리미엄’을 벌 뿐이다. 단일 약품 사이클을 넘어 복리 성장할 수 있는 길은 미국 직판(베이진)과 고장벽 복합분자 외주(CXO)뿐이지만, 각각 SBC·단일품목 집중과 BIOSECURE 지정학 리스크라는 뚜렷한 제약을 안고 있다.",
            "tone": "info"
          }
        }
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
      ja: {
        "title": "2025—2026年 政策・薬価再編タイムライン",
        "stance": "米国薬価再編、BIOSECURE法制化、中国医保双目録が12カ月以内に集中交差",
        "summary": "これは断片的なニュースではなく、世界の医薬品価格決定とサプライチェーン規則の体系的な書き換えである。各イベントがバリュエーションモデルの分母または割引率を直接変えた。",
        "timeline": [
          {
            "when": "2025.12.18",
            "what": "米国BIOSECURE法がFY2026国防権限法（NDAA, P.L. 119-60）に組み込まれ成立。企業名指し方式からDOD 1260Hリスト連動のOMB省庁間プロセスへ移行し、初回リスト公表期限を1年後に設定。"
          },
          {
            "when": "2026.01",
            "what": "米国IRA第3回Medicare薬価交渉対象（高額15品目）を公表。初めてPart Bの院内注射バイオ医薬品が対象に入り、上限薬価は2028年から適用。"
          },
          {
            "when": "2026.02.05",
            "what": "ホワイトハウスの直販比較サイトTrumpRx.govが稼働（初回40—43品目）。ブランド薬への100%輸入関税を交渉カードに大手製薬へ値下げ圧力を強化。"
          },
          {
            "when": "2026.05.05",
            "what": "大手多国籍製薬17社が3年間の関税免除と引き換えにMFN（最恵国薬価）合意へ署名（米国ブランド薬市場の約86%をカバー）。いわゆる「米国プレミアム」が初めて体系的に交渉の俎上へ。"
          },
          {
            "when": "2026.07",
            "what": "中国第12回国家医薬品集中購買が「数量と価格のバランス重視・最低価格偏重の是正」を明示。ジェネリックの極端な消耗戦は緩和されたが、価格決定力は依然公益事業並み。"
          },
          {
            "when": "2026.11.14",
            "what": "国家医保局が2026年版の基本医保・商業保険創新薬「双目録」を正式発表。基本医保は107品目追加（うち1類新薬51品目で過去最多）、商業保険目録も12品目追加（計28品目）し医保への接続経路を整備。"
          },
          {
            "when": "2026.12.18（目前ウィンドウ）",
            "what": "BIOSECURE法発効1年の法定節目に当たり、OMBによる初回BCCリスト公表期限が到来。同時に米国財務省COINS規則のNewCo持分に関する最終判断も注視が必要。"
          }
        ]
      },
      ko: {
        "title": "2025—2026 정책 및 약가 재편 타임라인",
        "stance": "미국 약가 재편, BIOSECURE 입법 발효, 중국 의보 이중 목록이 12개월 내 집중 교차",
        "summary": "산발적 뉴스가 아니라 글로벌 의약품 가격과 공급망 규칙의 체계적 재작성이다. 각 시점이 밸류에이션 모델의 분모 또는 할인율을 직접 바꿨다.",
        "timeline": [
          {
            "when": "2025.12.18",
            "what": "미국 생물보안법(BIOSECURE)이 FY2026 국방수권법(NDAA, P.L. 119-60)에 포함되어 서명 발효. 기업 직접 명시에서 국방부 1260H 연계 OMB 부처 간 지정 체계로 전환하고 1년 내 초기 명단 발표 기한 설정."
          },
          {
            "when": "2026.01",
            "what": "미국 IRA 제3차 Medicare 약가 협상 대상(고액 15품목) 발표. 원내 주사 바이오의약품(Part B)이 사상 처음 포함되었으며 최고 공정약가는 2028년 발효."
          },
          {
            "when": "2026.02.05",
            "what": "백악관 직판 가격비교 플랫폼 TrumpRx.gov 출시(초기 40—43개 품목). 브랜드 의약품 100% 수입관세를 지렛대로 글로벌 제약사에 인하 압박."
          },
          {
            "when": "2026.05.05",
            "what": "글로벌 빅파마 17개사가 3년 관세 면제 조건으로 MFN(최혜국 약가) 협정 전면 서명(미국 브랜드약 시장 약 86% 커버). ‘미국 프리미엄’이 사상 처음 공식 협상 테이블에 오름."
          },
          {
            "when": "2026.07",
            "what": "중국 제12차 국가 의약품 집중구매에서 ‘물량·가격 균형, 최저가 편중 탈피’ 명시. 제네릭 극단 경쟁은 완화됐으나 가격 결정력은 여전히 유틸리티 수준."
          },
          {
            "when": "2026.11.14",
            "what": "국가의보국이 2026년판 기본의보·상업보험 혁신약 ‘이중 목록’ 공식 발표. 기본의보 107종 추가(1류 혁신신약 51종 역대 최다), 상업보험 목록 12종 추가(누적 28종) 및 의보 연계 통로 개설."
          },
          {
            "when": "2026.12.18 (임박 촉매)",
            "what": "BIOSECURE 발효 1주년으로 OMB의 초기 우려 바이오기업(BCCs) 명단 발표 법정 마감일. 미국 재무부 COINS 규정의 지분 포함 NewCo 최종 판단도 동시 점검 필요."
          }
        ]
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
      ja: {
        "title": "百済神州の売上高完全突合：主力単剤の獲得力とSBC検証",
        "stance": "ブルキンサが総売上高の72.6%を担いQ3米国で10億ドルを初突破したが、評価時は巨額SBC希薄化の控除が不可欠",
        "summary": "百済神州の2026年上期連結売上高22,220百万元（222.20億元）を連結基準で完全突合すると、製品売上21,797百万元＋提携その他423百万元＝22,220百万元（差額0）となる。Q3も加速し9M売上高は349.93億元、親会社帰属純利益60.55億元に達し、通期売上高見通しを年内3度目となる463—470億元へ上方修正した。",
        "bridge": {
          "caption": "百済神州 2026年上期 連結営業総収入の完全突合ウォーターフォール（単位：百万元）",
          "steps": [
            {
              "label": "ブルキンサ® (BTK)",
              "value": 16127,
              "kind": "base",
              "display": "16,127",
              "note": "総売上高の72.6%（前年比+28.7%）。2026年Q3単独は94.24億元に達し、うち米国単独で初の10億ドル（約68.16億元）突破。"
            },
            {
              "label": "テビムブラ® (PD-1)",
              "value": 2984,
              "kind": "add",
              "display": "+2,984",
              "note": "総売上高の13.4%（前年比+12.9%）。Q3単独は16.40億元（+20.3%）で固形がん領域のキャッシュ基盤。"
            },
            {
              "label": "アムジェン導入品",
              "value": 2065,
              "kind": "add",
              "display": "+2,065",
              "note": "総売上高の9.3%（前年比+19.6%）。Q3単独は11.33億元で中国商業化チームのレバレッジ補完。"
            },
            {
              "label": "その他・新発売製品",
              "value": 621,
              "kind": "add",
              "display": "+621",
              "note": "BCL2阻害薬やDLL3/CD3二重抗体など立ち上げ初期品目を含み、製品売上小計は21,797百万元。"
            },
            {
              "label": "提携・その他収入",
              "value": 423,
              "kind": "add",
              "display": "+423",
              "note": "研究開発提携およびライセンス償却収入。加算後に連結総売上高と完全一致。"
            },
            {
              "label": "上期 連結総売上高",
              "value": 22220,
              "kind": "total",
              "display": "22,220",
              "note": "会計リスク指標：上期GAAP帰属純利益32.71億元に対し調整後純利益は58.63億元で、SBC等の差額が25.92億元（売上高の11.7%）に及ぶ。調整後利益に高PERを安易に掛けてはならない。"
            }
          ]
        },
        "deepDives": [
          {
            "tag": "海外展開の標杆解体",
            "prompt": "なぜ百済神州は中国創新薬の海外展開モデルとなれたのか？決算を読む際に警戒すべき落とし穴は何か？",
            "summary": "核心結論：百済はザヌブルチニブ（ブルキンサ）で欧米の血液がん市場を切り開き、2026年1–9月売上高349.93億元・帰属純利益60.55億元へ黒字転換して通期見通しを3度目の上方修正（463–470億元）へ導いた。ただしバリュエーション時は高額な株式報酬（SBC）を必ず控除し、調整後利益だけで判断してはならない。",
            "points": [
              {
                "label": "中核大型単剤：ブルキンサが米国単独で四半期10億ドル突破",
                "value": "上期 ¥161.27億元（72.6%）/ Q3単独 ¥94.24億元",
                "text": "ブルキンサは直接比較試験で先発海外薬を上回った後もシェア拡大を続け、Q3米国売上高は初めて10億ドル（約68.16億元）を超えた。チスレリズマブ（上期29.84億元）と合わせ安定したキャッシュ源を形成している。"
              },
              {
                "label": "必須チェック項目：巨額SBCが実質EPSを希薄化",
                "value": "バリュエーションは必ずSBC控除後のGAAP基準を使用",
                "text": "新薬開発企業は研究開発・海外販売人材に多額の株式報酬を付与する傾向がある。SBCを除いたNon-GAAP利益に高倍率を適用すると、既存株主の実質リターンを大きく過大評価してしまう。"
              }
            ]
          }
        ]
      },
      ko: {
        "title": "베이진(BeOne) 매출 무차액 분해: 단일 품목 포획력과 SBC 감사",
        "stance": "브루킨사가 총매출의 72.6%를 책임지며 Q3 미국 10억 달러를 첫 돌파했으나, 밸류에이션 시 거액 SBC 희석 차감 필수",
        "summary": "베이진 2026H1 연결 총매출 22,220백만 위안(222.20억 위안)을 연결 기준 완전 대조하면 제품 매출 21,797백만 위안 + 협력·기타 423백만 위안 = 22,220백만 위안(차액 0)이다. Q3에도 가속해 9M 매출 349.93억 위안·지배주주 순이익 60.55억 위안을 기록하며 연간 가이던스를 연내 세 번째로 463—470억 위안으로 상향했다.",
        "bridge": {
          "caption": "베이진(BeOne) 2026H1 연결 총매출 완전 대조 워터폴 (단위: 백만 위안)",
          "steps": [
            {
              "label": "브루킨사® (BTK)",
              "value": 16127,
              "kind": "base",
              "display": "16,127",
              "note": "총매출의 72.6%(전년비 +28.7%); 2026Q3 단독 94.24억 위안, 이 중 미국 단일 분기 사상 첫 10억 달러(~68.16억 위안) 돌파."
            },
            {
              "label": "테빔브라® (PD-1)",
              "value": 2984,
              "kind": "add",
              "display": "+2,984",
              "note": "총매출의 13.4%(전년비 +12.9%); Q3 단독 16.40억 위안(+20.3%), 고형암 현금흐름 기반."
            },
            {
              "label": "암젠 도입 품목",
              "value": 2065,
              "kind": "add",
              "display": "+2,065",
              "note": "총매출의 9.3%(전년비 +19.6%); Q3 단독 11.33억 위안, 중국 영업조직 레버리지 보완."
            },
            {
              "label": "기타 및 신규 출시품",
              "value": 621,
              "kind": "add",
              "display": "+621",
              "note": "BCL2 억제제와 DLL3/CD3 이중항체 등 초기 램프업 품목 포함, 제품 매출 소계 21,797백만 위안."
            },
            {
              "label": "협력 및 기타 매출",
              "value": 423,
              "kind": "add",
              "display": "+423",
              "note": "R&D 협력 및 라이선스 상각 수익; 합산 시 연결 총매출과 무차액 일치."
            },
            {
              "label": "H1 연결 총매출",
              "value": 22220,
              "kind": "total",
              "display": "22,220",
              "note": "리스크 점검: H1 GAAP 지배주주 순이익 32.71억 vs 조정 순이익 58.63억으로 SBC 등 차액이 25.92억 위안(매출의 11.7%). 조정 이익에 맹목적 고PER 부여 금지."
            }
          ]
        },
        "deepDives": [
          {
            "tag": "해외 진출 표본 해부",
            "prompt": "베이진은 어떻게 중국 혁신 신약 해외 진출의 표본이 됐고, 재무제표를 볼 때 어떤 함정을 피해야 하나?",
            "summary": "핵심 결론: 베이진은 자누브루티닙(브루킨사)으로 미국·유럽 혈액암 시장을 뚫어 2026년 1–9월 매출 349.93억 위안·지배주주 순이익 60.55억 위안 흑자 전환과 3차 가이던스 상향(463–470억 위안)을 이뤄냈다. 단, 밸류에이션 시 거액 주식보상비용(SBC)을 반드시 차감해야 하며 조정 이익만 봐선 안 된다.",
            "points": [
              {
                "label": "핵심 블록버스터: 브루킨사 미국 분기 매출 10억 달러 돌파",
                "value": "H1 ¥161.27억 (72.6%) / Q3 단독 ¥94.24억",
                "text": "브루킨사는 해외 오리지널 약과의 직접비교 승리 후 점유율을 지속 확대해 Q3 미국 단독 매출이 첫 10억 달러(약 68.16억 위안)를 넘었고, 티슬렐리주맙(H1 29.84억 위안)과 함께 안정적 캐시카우를 구축했다."
              },
              {
                "label": "필수 리스크 체크: 거액 SBC가 실질 EPS를 희석",
                "value": "밸류에이션은 반드시 SBC 차감 후 GAAP 기준 적용",
                "text": "혁신 신약 기업은 R&D·해외 영업 인력에 막대한 스톡옵션을 지급한다. SBC를 제외한 Non-GAAP 이익에 높은 멀티플을 주면 기존 주주 실질 수익률을 심각하게 과대평가하게 된다."
              }
            ]
          }
        ]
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
      ja: {
        "title": "2026年Q3 世界・中国トップ企業の会計リスク比較表",
        "stance": "表面純利益の錯覚を剥ぐ：一過性の持分売却益、研究開発費資産化、SBC希薄化を切り分ける",
        "summary": "世界2強と中国4大標杆を同一のバイサイド多軸表へ並べ、成長率だけでなく各社の会計監査ポイントを正面から可視化する。",
        "sheet": {
          "caption": "世界・中国主要医薬トップ企業の2026年Q3 / 上期 業績と会計リスク総覧",
          "kpis": [
            {
              "label": "リリー FY26売上高見通し",
              "value": "$910–920億",
              "note": "Q3売上高 $244億 (+39%) で再上方修正",
              "tone": "good"
            },
            {
              "label": "百済ブルキンサ Q3米国",
              "value": ">$10億/季",
              "note": "通期見通しを3度目上方修正し463–470億元",
              "tone": "good"
            },
            {
              "label": "恒瑞 研究開発費資産化率",
              "value": "24.11%",
              "note": "資産化17.23億元 ≈ 帰属純利益の24.9%",
              "tone": "warn"
            },
            {
              "label": "薬明康徳 Q1–Q3コア純利益",
              "value": "164.77億元",
              "note": "+73.0%（持分売却益31.08億元を除外済み）",
              "tone": "good"
            }
          ],
          "headers": [
            "直近業績（2026年Q3 / 上期）",
            "中核利益と見通し",
            "会計リスク / 監視ポイント",
            "ポートフォリオ役割"
          ],
          "rows": [
            {
              "label": "イーライリリー Eli Lilly",
              "sublabel": "LLY · 時価総額 $1.23–1.31兆",
              "badge": "A類標杆",
              "tone": "good",
              "cells": [
                "Q3売上高 $244億（+39%）、純利益 $65億",
                "FY26見通しを$910–920億へ上方修正；Non-GAAP EPS $35–36",
                "高バリュエーション維持；経口orforglipron立ち上げと供給能力を注視",
                "A類：10倍株時代の基準"
              ]
            },
            {
              "label": "ノボノルディスク Novo",
              "sublabel": "NVO · 時価総額 ~$1,800億",
              "badge": "C類修復",
              "tone": "info",
              "cells": [
                "Q3調整後売上高 792億DKK（+4% CER）",
                "FY26見通しを2度上方修正し−2%—+2% CER；FCF 600–700億DKK",
                "中・印・墨・加でのセマグルチド特許切れ；経口Wegovyで防衛",
                "C類：ディープバリュー修復"
              ]
            },
            {
              "label": "百済神州 BeOne",
              "sublabel": "ONC / 06160 / 688235",
              "badge": "A類中核",
              "tone": "good",
              "cells": [
                "Q1–Q3売上高 349.93億元（+26.8%）；Q3単独 127.74億元",
                "Q1–Q3帰属純利益 60.55億元（+432%）；通期見通し 463–470億元",
                "ブルキンサ売上比率約73%の集中；上期SBC等差額25.92億元（11.7%）",
                "A類：中国唯一の米国直販"
              ]
            },
            {
              "label": "恒瑞医薬",
              "sublabel": "600276.SH / 01276.HK",
              "badge": "B類検証",
              "tone": "warn",
              "cells": [
                "Q1–Q3売上高 244.09億元（+5.3%）；創新薬138.71億元で64.6%",
                "Q1–Q3帰属純利益 69.23億元（+20.4%）；ライセンス計上 27.81億元",
                "研究開発費資産化率が24.11%（17.23億元）へ上昇；H株調達102.85億元の希薄化",
                "B類：キャッシュカウ＋BDオプション"
              ]
            },
            {
              "label": "薬明康徳",
              "sublabel": "603259.SH / 02359.HK",
              "badge": "B類受託",
              "tone": "good",
              "cells": [
                "Q1–Q3売上高 455.37億元（+38.6%、9カ月で25年通期超え）",
                "帰属純利益 193.98億元（+60.6%）；コア純利益 164.77億元（+73.0%）",
                "薬明合聯株売却等の一過性利益31.08億元（帰属の15.1%）を含む；OMBリスト警戒",
                "B類：高障壁複雑分子"
              ]
            },
            {
              "label": "薬明生物",
              "sublabel": "02269.HK",
              "badge": "B類地政学",
              "tone": "warn",
              "cells": [
                "2025年売上高 217.9億元（+16.7%）；2026年上期 117.87億元（+18.4%）",
                "2026年上期IFRS粗利率 46.2%；調整後帰属純利益 約33億元（+38.4%）",
                "受注残高$251億・1,064案件だが、北米売上比率58.1%に地政学割引が必要",
                "B類：バイオ医薬品CDMO"
              ]
            }
          ],
          "callout": {
            "title": "監査の鉄則：基準を揃えてからバリュエーションを語れ",
            "body": "恒瑞の24.11%研究開発費資産化、百済の11.7% SBC差額、薬明康徳の31.08億元持分売却益、そしてBD依存バイオテックの一過性一時金——この4つの会計基準を均さずに見る静的PERはすべて歪んでいる。",
            "tone": "warn"
          }
        }
      },
      ko: {
        "title": "2026Q3 글로벌·중국 선두 기업 회계 리스크 다차원 비교표",
        "stance": "표면 순이익 착시 제거: 일회성 지분 매각익, R&D 자산화, SBC 희석을 분리 점검",
        "summary": "글로벌 양강과 중국 4대 대표 기업을 동일 바이사이드 테이블에 올려 성장률뿐 아니라 각 사의 핵심 회계 감사 포인트를 직관적으로 대조한다.",
        "sheet": {
          "caption": "글로벌·중국 핵심 제약 선두 기업 2026Q3 / H1 실적 및 회계 리스크 총괄표",
          "kpis": [
            {
              "label": "릴리 FY26 매출 가이던스",
              "value": "$910–920억",
              "note": "Q3 매출 $244억 (+39%) 재상향",
              "tone": "good"
            },
            {
              "label": "베이진 브루킨사 Q3 미국",
              "value": ">$10억/분기",
              "note": "연간 가이던스 3차 상향 463–470억 위안",
              "tone": "good"
            },
            {
              "label": "헝루이 R&D 자산화율",
              "value": "24.11%",
              "note": "17.23억 자산화 ≈ 지배주주 순익의 24.9%",
              "tone": "warn"
            },
            {
              "label": "우시앱텍 Q1–Q3 코어 순익",
              "value": "164.77억",
              "note": "+73.0% (관계사 처분익 31.08억 제외)",
              "tone": "good"
            }
          ],
          "headers": [
            "최근 실적 (2026Q3 / H1)",
            "핵심 이익 및 가이던스",
            "회계 리스크 / 점검 포인트",
            "포트폴리오 역할"
          ],
          "rows": [
            {
              "label": "일라이 릴리 Eli Lilly",
              "sublabel": "LLY · 시총 $1.23–1.31조",
              "badge": "A유형 기준",
              "tone": "good",
              "cells": [
                "Q3 매출 $244억 (+39%), 순이익 $65억",
                "FY26 가이던스 $910–920억 상향; Non-GAAP EPS $35–36",
                "고밸류에이션 부담; 경구용 orforglipron 램프업·캐파 주시",
                "A유형: 10배주 글로벌 표준"
              ]
            },
            {
              "label": "노보 노디스크 Novo",
              "sublabel": "NVO · 시총 ~$1,800억",
              "badge": "C유형 회복",
              "tone": "info",
              "cells": [
                "Q3 조정 매출 792억 DKK (+4% CER)",
                "FY26 가이던스 2차 상향 -2%—+2% CER; FCF 600–700억 DKK",
                "중·인·멕·캐 세마글루타이드 특허 만료; 경구 위고비로 방어",
                "C유형: 딥밸류 회복"
              ]
            },
            {
              "label": "베이진 BeOne",
              "sublabel": "ONC / 06160 / 688235",
              "badge": "A유형 핵심",
              "tone": "good",
              "cells": [
                "Q1–Q3 매출 349.93억 (+26.8%); Q3 127.74억",
                "Q1–Q3 지배주주 순익 60.55억 (+432%); 연간 가이던스 463–470억",
                "브루킨사 ~73% 단일품목 집중; H1 SBC 등 차액 25.92억 (11.7%)",
                "A유형: 중국 유일 미국 직판"
              ]
            },
            {
              "label": "헝루이제약",
              "sublabel": "600276.SH / 01276.HK",
              "badge": "B유형 감사",
              "tone": "warn",
              "cells": [
                "Q1–Q3 매출 244.09억 (+5.3%); 혁신약 138.71억 비중 64.6%",
                "Q1–Q3 지배주주 순익 69.23억 (+20.4%); 라이선스 인식 27.81억",
                "R&D 자산화율 24.11%(17.23억) 상승; H주 조달 102.85억 희석",
                "B유형: 캐시카우 + BD 옵션"
              ]
            },
            {
              "label": "우시앱텍",
              "sublabel": "603259.SH / 02359.HK",
              "badge": "B유형 곡괭이",
              "tone": "good",
              "cells": [
                "Q1–Q3 매출 455.37억 (+38.6%, 9개월 만에 25년 연간 초과)",
                "지배주주 순익 193.98억 (+60.6%); 코어 164.77억 (+73.0%)",
                "우시XDC 매각 등 일회성 이익 31.08억(지배주주 15.1%) 포함; OMB 리스트 경계",
                "B유형: 고장벽 복합분자"
              ]
            },
            {
              "label": "우시바이오",
              "sublabel": "02269.HK",
              "badge": "B유형 지정학",
              "tone": "warn",
              "cells": [
                "2025 매출 217.9억 (+16.7%); 2026H1 117.87억 (+18.4%)",
                "2026H1 IFRS 매출총이익률 46.2%; 조정 지배주주 순익 ~33억 (+38.4%)",
                "수주잔고 $251억·1,064개 프로젝트; 북미 매출 58.1% 지정학 할인",
                "B유형: 바이오의약품 CDMO"
              ]
            }
          ],
          "callout": {
            "title": "감사 철칙: 기준을 정상화한 뒤 밸류에이션을 논하라",
            "body": "헝루이의 24.11% R&D 자산화, 베이진의 11.7% SBC 격차, 우시앱텍의 31.08억 지분 처분이익, 그리고 BD 껍데기 바이오텍의 일회성 선급금 — 4가지 회계 기준을 평준화하지 않으면 정적 PER은 모두 왜곡된다.",
            "tone": "warn"
          }
        }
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
      ja: {
        "title": "CXO地政学ストレステスト：BIOSECUREと北米売上3段階ショック",
        "stance": "北米が大手CXO売上の58%—65%を占める以上、報道観測に賭けず−15% / −30% / −50%の3段階でEPS下限を定量化する",
        "summary": "BIOSECURE法は2025年12月18日にFY2026 NDAAの一部として成立し、OMBの初回BCCリスト期限が2026年12月18日に迫る。重資産の減価償却と固定研究人件費により、北米受注減は1.4×—1.6×の営業レバレッジで利益へ増幅波及する。",
        "sheet": {
          "caption": "中国大手CXOの北米単一市場3段階地政学ショック試算（基準前提：北米売上比率60%）",
          "kpis": [
            {
              "label": "北米売上エクスポージャー",
              "value": "58%—65%",
              "note": "例：薬明生物2025年北米比率58.1%",
              "tone": "warn"
            },
            {
              "label": "OMBリスト期限",
              "value": "2026-12-18",
              "note": "NDAA発効1年の法定カットオフ",
              "tone": "bad"
            },
            {
              "label": "固定費営業レバレッジ",
              "value": "1.4×—1.6×",
              "note": "減価償却と固定人件費が下落を増幅",
              "tone": "warn"
            },
            {
              "label": "COINS純導出の線引き",
              "value": "純BDは免除",
              "note": "持分・NewCoは重点審査対象",
              "tone": "neutral"
            }
          ],
          "headers": [
            "北米売上ショック",
            "連結総売上高の変動",
            "帰属純利益/EPS 静的影響",
            "評価とポジション対応"
          ],
          "rows": [
            {
              "label": "軽度摩擦",
              "sublabel": "既存契約猶予＋新規鈍化",
              "badge": "ヘッジ可能",
              "tone": "info",
              "cells": [
                {
                  "text": "−15%",
                  "status": "good",
                  "tone": "neutral",
                  "progress": 85
                },
                {
                  "text": "−9.0%",
                  "delta": "緩やか",
                  "deltaTone": "neutral",
                  "align": "right"
                },
                {
                  "text": "−13%〜−15%",
                  "tone": "warn",
                  "align": "right"
                },
                "欧州・非米受注およびアイルランド・シンガポール拠点で補完、パニック売り時は安全余裕に注目"
              ]
            },
            {
              "label": "中度デカップリング",
              "sublabel": "連邦助成顧客が段階的離脱",
              "badge": "倍率切り下げ",
              "tone": "warn",
              "cells": [
                {
                  "text": "−30%",
                  "status": "warn",
                  "tone": "warn",
                  "progress": 70
                },
                {
                  "text": "−18.0%",
                  "delta": "重圧",
                  "deltaTone": "bad",
                  "align": "right"
                },
                {
                  "text": "−26%〜−30%",
                  "tone": "warn",
                  "align": "right"
                },
                "評価中枢が12—15倍の製造業マルチプルへ恒久低下し、配当と自社株買いのみが下値支え"
              ]
            },
            {
              "label": "極端封鎖",
              "sublabel": "BCC指定＋強制撤退加速",
              "badge": "損切り紅線",
              "tone": "bad",
              "cells": [
                {
                  "text": "−50%",
                  "status": "bad",
                  "tone": "bad",
                  "progress": 50
                },
                {
                  "text": "−30.0%",
                  "delta": "断崖",
                  "deltaTone": "bad",
                  "align": "right"
                },
                {
                  "text": "−45%〜−55%",
                  "tone": "bad",
                  "align": "right"
                },
                "稼働率急落で資産減損が発生。無条件損切り・回避を発動し反発狙いは厳禁"
              ]
            }
          ],
          "callout": {
            "title": "BIOSECURE vs COINS：2法案の正確な照射範囲を見極めよ",
            "body": "BIOSECURE法の標的は「連邦資金が関わるサプライチェーン（CXO製造）」である一方、財務省のCOINS対外投資規則は「純資産ライセンスアウト」を明示的に免除し、「株式・ワラントを含むNewCoおよび合弁スキーム」に照準を合わせている。両資産の地政学リスクは別個に値付けすべきである。",
            "tone": "warn"
          }
        },
        "formula": {
          "title": "CXO地政学ショック EPS静的試算式",
          "expression": "ΔEPS% ≈ 北米売上比率 (60%) × 北米受注減少率 × 固定費営業レバレッジ (1.4×–1.6×)",
          "variables": [
            {
              "symbol": "60%",
              "meaning": "大手CXOの北米売上基準エクスポージャー（58%–65%）"
            },
            {
              "symbol": "1.4×–1.6×",
              "meaning": "重資産設備の減価償却と固定研究人件費による負の営業レバレッジ"
            }
          ]
        }
      },
      ko: {
        "title": "CXO 지정학 스트레스 테스트: BIOSECURE 및 북미 매출 3단계 충격",
        "stance": "북미가 선두 CXO 매출의 58%—65%를 차지하므로 뉴스 추측 대신 -15% / -30% / -50% 3단계로 EPS 하단을 정량화",
        "summary": "BIOSECURE는 2025년 12월 18일 FY2026 NDAA와 함께 발효됐으며 OMB 초기 BCC 명단 마감이 2026년 12월 18일로 임박했다. 중자산 감가상각과 고정 연구 인력 구조 탓에 북미 수주 이탈 시 이익 하락폭은 1.4×—1.6× 영업레버리지로 증폭된다.",
        "sheet": {
          "caption": "중국 선두 CXO 북미 단일 민감 시장 3단계 지정학 충격 시산 (기준 가정: 북미 매출 비중 60%)",
          "kpis": [
            {
              "label": "북미 매출 익스포저",
              "value": "58%—65%",
              "note": "예: 우시바이오 2025 북미 58.1%",
              "tone": "warn"
            },
            {
              "label": "OMB 명단 마감일",
              "value": "2026-12-18",
              "note": "NDAA 발효 1년 법정 마감",
              "tone": "bad"
            },
            {
              "label": "고정비 영업레버리지",
              "value": "1.4×—1.6×",
              "note": "감가상각·고정인건비가 하락 증폭",
              "tone": "warn"
            },
            {
              "label": "COINS 순수 BD 경계",
              "value": "순수 BD 면제",
              "note": "지분·NewCo 중점 심사 대상",
              "tone": "neutral"
            }
          ],
          "headers": [
            "북미 매출 충격",
            "연결 총매출 변동",
            "지배주주 순익/EPS 정적 충격",
            "밸류에이션 및 포지션 대응"
          ],
          "rows": [
            {
              "label": "경미한 마찰",
              "sublabel": "기존 계약 유예 + 신규 둔화",
              "badge": "헤지 가능",
              "tone": "info",
              "cells": [
                {
                  "text": "−15%",
                  "status": "good",
                  "tone": "neutral",
                  "progress": 85
                },
                {
                  "text": "−9.0%",
                  "delta": "완만",
                  "deltaTone": "neutral",
                  "align": "right"
                },
                {
                  "text": "−13% ~ −15%",
                  "tone": "warn",
                  "align": "right"
                },
                "유럽·비미국 수주 및 아일랜드·싱가포르 기지로 상쇄, 패닉 투매 시 안전마진 주시"
              ]
            },
            {
              "label": "중도 디커플링",
              "sublabel": "연방 지원 고객 단계적 이탈",
              "badge": "멀티플 하향",
              "tone": "warn",
              "cells": [
                {
                  "text": "−30%",
                  "status": "warn",
                  "tone": "warn",
                  "progress": 70
                },
                {
                  "text": "−18.0%",
                  "delta": "압박",
                  "deltaTone": "bad",
                  "align": "right"
                },
                {
                  "text": "−26% ~ −30%",
                  "tone": "warn",
                  "align": "right"
                },
                "밸류에이션이 12—15배 제조업 멀티플로 영구 하향, 배당·자사주만 하단 지지"
              ]
            },
            {
              "label": "극단적 봉쇄",
              "sublabel": "BCC 등재 + 강제 이탈 가속",
              "badge": "손절 레드라인",
              "tone": "bad",
              "cells": [
                {
                  "text": "−50%",
                  "status": "bad",
                  "tone": "bad",
                  "progress": 50
                },
                {
                  "text": "−30.0%",
                  "delta": "절벽",
                  "deltaTone": "bad",
                  "align": "right"
                },
                {
                  "text": "−45% ~ −55%",
                  "tone": "bad",
                  "align": "right"
                },
                "가동률 급락에 따른 자산 손상 발생, 무조건 손절·회피 및 반등 매매 엄금"
              ]
            }
          ],
          "callout": {
            "title": "BIOSECURE vs COINS: 두 법안의 정확한 타격 범위 구분",
            "body": "BIOSECURE는 ‘연방 자금 공급망(CXO 제조)’을 겨냥하고, 재무부 COINS 해외투자 규정은 ‘순수 자산 라이선스아웃’을 명시적으로 면제하면서 ‘지분·워런트 포함 NewCo 및 합작 구조’를 정조준한다. 두 자산군의 지정학 리스크를 혼동해선 안 된다.",
            "tone": "warn"
          }
        },
        "formula": {
          "title": "CXO 지정학 충격 EPS 정적 시산 공식",
          "expression": "ΔEPS% ≈ 북미 매출 비중 (60%) × 북미 수주 감소율 × 고정비 영업레버리지 (1.4×–1.6×)",
          "variables": [
            {
              "symbol": "60%",
              "meaning": "선두 CXO 북미 매출 기준 익스포저 (58%–65%)"
            },
            {
              "symbol": "1.4×–1.6×",
              "meaning": "중자산 설비 감가상각 및 고정 연구 인력에 따른 음(-)의 영업레버리지"
            }
          ]
        }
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
      ja: {
        "title": "次の10年の複線技術主軸：エンジニアリング供給 vs パラダイム転換",
        "stance": "中国は次世代代謝薬と二重特異性ADCの「1→10エンジニアリング」で世界を牽引し、自己免疫in vivo CAR-Tでは初めて世界と同時スタートを切った",
        "summary": "同質的なme-too開発やセマグルチドのバイオシミラー価格戦を避けると、今後5年で10倍株候補が生まれ得る2つの技術進化トラックがくっきり浮かび上がる。",
        "diagram": {
          "mode": "flowchart",
          "caption": "次の10年の医薬複線技術進化と価値獲得パス（2026—2030）",
          "tracks": [
            {
              "title": "トラック1：中国のエンジニアリング優位主軸（次世代代謝＋二重抗体ADC）",
              "subtitle": "1から10の実行力で世界首位：治療域、多標的、ペプチド供給能力で勝負",
              "tone": "core",
              "steps": [
                {
                  "step": "STEP 1",
                  "title": "セマグルチド模倣の紅海を回避",
                  "badge": "防衛フィルタ",
                  "metric": "満了時値下げ ~80%",
                  "note": "インドでは特許満了当日に50ブランドが乱立。国内セマ類似薬の投資ウェイトはゼロ扱い。"
                },
                {
                  "step": "STEP 2",
                  "title": "次世代代謝 / 二重抗体ADC",
                  "badge": "工学優位",
                  "metric": "ADC 252 / 多重抗体 196",
                  "note": "経口GLP-1、筋肉保持、二重・三重作動薬、および治療域を広げる二重抗体・二重ペイロードADCへ集中。"
                },
                {
                  "step": "STEP 3",
                  "title": "海外BD買い手市場を警戒",
                  "badge": "価格力検定",
                  "metric": "同一標的 <20社開発",
                  "note": "同一標的で中国8社がMNCへ売り込めば一時金は崩壊する。一次治療適応とCo-Coへの格上げが必須。"
                }
              ]
            },
            {
              "title": "トラック2：パラダイム転換主軸（自己免疫TCE / in vivo CAR-T＋核医薬インフラ）",
              "subtitle": "がん領域の重兵器を数千万人規模の慢性疾患へ展開し、インフラで核医薬を制す",
              "tone": "risk",
              "steps": [
                {
                  "step": "STEP 1",
                  "title": "MNCの100億ドル級陣取り合戦",
                  "badge": "資本シグナル",
                  "metric": "リリー累計 ~$100億",
                  "note": "2026年にリリーがOrna（自己免疫）とKelonia（腫瘍）を連続買収し、in vivo CAR-T軍拡競争が開幕。"
                },
                {
                  "step": "STEP 2",
                  "title": "中国が局所で世界同時リード",
                  "badge": "早期オプション",
                  "metric": "リンパ球除去不要 / コスト50%超減",
                  "note": "非ウイルスLNP-mRNA方式で中国がSLEの初回ヒト実証を先行達成。TCEは既製外来治療の拡張性を提供。"
                },
                {
                  "step": "STEP 3",
                  "title": "核医薬RDCはインフラ決戦",
                  "badge": "製造・冷鎖の堀",
                  "metric": "同位体＋核薬局網",
                  "note": "核医薬の勝敗は分子独創性ではなく、Ac-225/Lu-177の自社生産能力と全国冷鎖核薬局の網密度で決まる。"
                }
              ]
            }
          ],
          "callout": {
            "title": "ポジションサイズとエビデンス水準を一致させよ",
            "body": "トラック1は第3相試験読出しと商業化業績の実現期に入っており製品CFと確率調整rNPVで評価可能。一方トラック2（in vivo CAR-T）は2026年末時点でヒト症例数が極めて少なく、DCFで高値追いせず早期コールオプションとして厳格に枠管理すべきである。",
            "tone": "tip"
          }
        }
      },
      ko: {
        "title": "향후 10년 복선 기술 주축: 엔지니어링 공급 vs 패러다임 도약",
        "stance": "중국은 차세대 대사질환·이중항체 ADC의 ‘1→10 엔지니어링’에서 글로벌 선두이며, 자가면역 in vivo CAR-T에서는 사상 처음 글로벌과 동시 출발했다",
        "summary": "동질적 me-too와 세마글루타이드 바이오시밀러 출혈 경쟁을 피하면, 향후 5년간 10배주 후보가 탄생할 두 개의 기술 진화 트랙이 선명히 구분된다.",
        "diagram": {
          "mode": "flowchart",
          "caption": "향후 10년 제약 복선 기술 진화 및 가치 포획 경로 (2026—2030)",
          "tracks": [
            {
              "title": "트랙 1: 중국 엔지니어링 우위 주축 (차세대 대사 + 이중항체 ADC)",
              "subtitle": "1에서 10 실행력 세계 1위: 치료지수, 다중표적, 펩타이드 캐파 경쟁",
              "tone": "core",
              "steps": [
                {
                  "step": "STEP 1",
                  "title": "세마 복제약 레드오션 회피",
                  "badge": "방어 필터",
                  "metric": "만료 시 약가 ~80% 급락",
                  "note": "인도가 만료 당일 50개 브랜드 난립을 실증; 중국 내 세마 시밀러 비중은 0으로 배제."
                },
                {
                  "step": "STEP 2",
                  "title": "차세대 대사 / 이중항체 ADC",
                  "badge": "엔지니어링 선도",
                  "metric": "ADC 252 / 다중항체 196",
                  "note": "경구 GLP-1, 근육 보존, 이중·삼중작용제 및 치료창을 넓힌 이중항체·이중페이로드 ADC에 집중."
                },
                {
                  "step": "STEP 3",
                  "title": "해외 BD 매수자 우위 시장 경계",
                  "badge": "가격결정력 검증",
                  "metric": "동일 표적 <20개사 개발",
                  "note": "동일 표적에 중국 8개사가 MNC 줄을 서면 선급금이 급락; 1차 치료 적응증 및 Co-Co로 격상 필수."
                }
              ]
            },
            {
              "title": "트랙 2: 패러다임 도약 주축 (자가면역 TCE / in vivo CAR-T + 방사성의약품 인프라)",
              "subtitle": "항암 중화기를 수천만 명 만성질환으로 확장하고 인프라로 핵의약 제패",
              "tone": "risk",
              "steps": [
                {
                  "step": "STEP 1",
                  "title": "MNC 100억 달러급 선점전",
                  "badge": "자본 시그널",
                  "metric": "릴리 누적 ~$100억",
                  "note": "2026년 릴리가 Orna(자가면역)·Kelonia(종양)를 연달아 인수하며 in vivo CAR-T 군비경쟁 개막."
                },
                {
                  "step": "STEP 2",
                  "title": "중국 국소 영역 동시 선도",
                  "badge": "초기 옵션",
                  "metric": "림프구 제거 불필요 / 원가 >50% 절감",
                  "note": "비바이러스 LNP-mRNA 경로에서 중국이 SLE 인체 검증 선도; TCE는 기성 외래 치료 확장성 제공."
                },
                {
                  "step": "STEP 3",
                  "title": "방사성의약품 RDC 인프라 승부",
                  "badge": "제조·콜드체인 해자",
                  "metric": "동위원소 + 핵약국 거점",
                  "note": "방사성의약품 승패는 분자 독창성이 아니라 Ac-225/Lu-177 자체 캐파와 전국 콜드체인 핵약국 밀도에 달림."
                }
              ]
            }
          ],
          "callout": {
            "title": "포지션 규모와 근거 등급을 일치시켜라",
            "body": "트랙 1은 3상 결과와 상업 실적 실현기에 진입해 제품 현금흐름과 확률조정 rNPV로 가격 산정이 가능하다. 반면 트랙 2(in vivo CAR-T)는 2026년 말 기준 인체 표본 수가 극히 작으므로 DCF 추격 매수를 금하고 초기 콜옵션으로 비중을 엄격히 통제해야 한다.",
            "tone": "tip"
          }
        }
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
      ja: {
        "title": "国際比較の鏡：なぜ中国は日本でもインドでもないのか",
        "stance": "高齢化は需要を増やすと同時に支払能力を圧迫する；中国の真の堀はジェネリック量販ではなくエンジニア密度と上流発酵コアにある",
        "summary": "スイス・デンマークから「忍耐資本」、日本から「薬価デフレと負債M&Aの教訓」、インドから「世界の薬局の利益上限」を学べば、中国製薬の世界バリューチェーン上の立ち位置が正確に見える。",
        "compare": {
          "left": {
            "name": "スイス・デンマーク & 日本の教訓（忍耐資本 vs 支払デフレ）",
            "lines": [
              "スイス・デンマークの4点セット：初期特許窓＋化学産業からの派生＋財団支配（20年無収益に耐える）＋小国ゆえの初期グローバル化",
              "日本の教訓：1990年代以降の薬価改定が30年続くデフレ装置となり、ドラッグ・ロスと国内創薬の空洞化を招いた",
              "高齢化の逆説：65歳以上比率は日本約29%・中国約22%。高齢化は処方量を増やすと同時に医保財源の分母を締め付ける",
              "武田薬品の警鐘：百億ドル級の巨額負債買収（Shire）による強引な海外展開は、長年の負債返済と評価抑制を招いた"
            ]
          },
          "right": {
            "name": "インドの鏡 & 中国の真のポジション（量販機 vs 分子工学）",
            "lines": [
              "インドのFY2026輸出は約311億ドル（リリー売上見通しの約3分の1）で米国ジェネリック処方の約40%を供給するが薄利",
              "セマグルチドのインド特許満了当日に50ブランドが乱立し約80%値下げ——ジェネリック実行力だけではデフレ天井を破れない",
              "代替不能な上流コア：インドの発酵系原薬（API）は依然65%超を中国に依存し、5年間のPLI補助金でもコスト曲線は覆せず",
              "中国の正解ルート：ジェネリック量販競争を捨て、ADC・二重抗体の1→10分子工学、複雑分子CDMO、高障壁製剤の海外展開へ集中"
            ]
          }
        }
      },
      ko: {
        "title": "국제 거울 비교: 왜 중국은 일본도 아니고 인도도 아닌가",
        "stance": "고령화는 수요를 키우는 동시에 지불 여력을 압박한다; 중국의 진짜 해자는 제네릭 물량전이 아니라 엔지니어 밀도와 상류 발효 코어다",
        "summary": "스위스·덴마크에서 ‘인내 자본’, 일본에서 ‘약가 디플레와 차입 M&A 교훈’, 인도에서 ‘세계 약국의 수익 상한선’을 읽으면 글로벌 밸류체인 속 중국 제약의 정확한 좌표가 드러난다.",
        "compare": {
          "left": {
            "name": "스위스·덴마크 & 일본 거울 (인내 자본 vs 지불 디플레)",
            "lines": [
              "스위스·덴마크 4종 세트: 초기 특허 창구 + 화학 산업 스필오버 + 재단 지배(20년 무성과 인내) + 내수 협소로 인한 태생적 글로벌화",
              "일본의 교훈: 1990년대 이후 약가 인하 제도가 30년 디플레 장치로 작용해 드럭 로스(Drug Loss)와 내수 R&D 위축 초래",
              "고령화 역설: 65세 이상 비중 일본 ~29%, 중국 ~22% — 고령화는 처방량을 늘리면서 동시에 의보 재정 분모를 압축",
              "다케다 경고: 백억 달러대 고레버리지 M&A(Shire)로 해외 진출을 강행한 결과 수년간 부채 상환과 멀티플 압박 감수"
            ]
          },
          "right": {
            "name": "인도 거울 & 중국의 진짜 포지션 (제네릭 물량 vs 분자 공학)",
            "lines": [
              "인도 FY2026 수출 약 $311억(릴리 가이던스의 1/3 수준)으로 미국 제네릭 처방 ~40%를 공급하지만 마진은 극히 얇음",
              "인도 세마글루타이드 만료 당일 50개 브랜드 난립·80% 급락 — 제네릭 실행력만으로는 디플레 천장을 벗어나지 못함",
              "대체 불가 상류 코어: 인도 발효 API는 여전히 ~65%+ 중국에 의존하며 5년간 PLI 보조금도 원가 곡선을 바꾸지 못함",
              "중국의 정답: 제네릭 물량 경쟁을 접고 ADC·이중항체 1→10 분자 공학, 복합분자 CDMO, 고장벽 제제 해외 진출에 집중"
            ]
          }
        }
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
      ja: {
        "title": "中核ポートフォリオ役割とバリューチェーン10倍株レーダー",
        "stance": "会計リスク排除で「大損しない下限」を守り、営業レバレッジ転換点と上流ボトルネックで5—10年複利銘柄を狙う",
        "summary": "医薬資産をポートフォリオ役割（A/B/C類）で階層化し、さらに物理的供給ボトルネックに沿ってバリューチェーン上流へ視線を伸ばすことで、まだ十分に織り込まれていない隠れ優良企業を先回りする。",
        "horizons": {
          "caption": "医薬長期複利ポートフォリオ3層配分と10倍株隣接レーダー（長期コア枠組み）",
          "tiers": [
            {
              "horizon": "B類 · 安定キャッシュカウ",
              "altitude": "堅実複利 / 会計リスク下限厳守",
              "title": "恒瑞医薬 & グローバルCXO（薬明グループ）",
              "vision": "高ROE・強固なFCF・多管線および千件超プロジェクト漏斗で単一分子の二択リスクを平準化し、マクロ急落時に左側安全余裕を提供する。",
              "milestones": [
                "恒瑞：創新薬比率は64.6%へ到達したが、研究開発費資産化率（24.1%）とBD計上の波を監視",
                "薬明康徳：31.08億元の持分売却益を除いてもコア本業が+73%成長し、複雑分子の硬い障壁を証明",
                "薬明生物：251億ドルの受注残高を持つが、2026年12月18日のOMBリストによる地政学圧測が継続前提"
              ],
              "unlock": "中核規律：コアFCF＋総株主還元利回りで評価し、一過性BD一時金を恒常利益へ外挿しない",
              "tone": "near"
            },
            {
              "horizon": "A類 · 10倍級時代変革者",
              "altitude": "営業レバレッジ黄金転換点 / 非対称リスクリワード",
              "title": "イーライリリー、百済神州、次世代自己免疫・二重抗体リーダー",
              "vision": "「長年の巨額研究開発赤字 → 粗利率85%—90%のグローバル拡販」という臨界点を超え、多段のSカーブで5—10年10倍時価総額を狙う。",
              "milestones": [
                "5因子掛け算10点満点で8点以上：単剤ピーク50億ドル超、自社獲得率50%超、独占期間7年以上",
                "百済：ブルキンサQ3米国10億ドル突破。次の柱はBTK分解薬（BGB-16673）とBCL2の継承",
                "自己免疫in vivo CAR-T / 二重抗体ADC：直接比較の優位データに応じて段階積増し、初期物語プレミアムを抑制"
              ],
              "unlock": "解放前提：米国市場での直接比較優位データ＋自社商業化または高持分Co-Co＋SBC売上比率の四半期毎収斂",
              "tone": "mid"
            },
            {
              "horizon": "バリューチェーン10倍株レーダー",
              "altitude": "物理ボトルネック / 上流不可欠部材の国産代替",
              "title": "核医薬同位体、ペプチド・LNP送達媒体と国産科学機器",
              "vision": "どの製薬企業が次世代モダリティ戦争を制しても、全業界に高スイッチングコストの物理ボトルネックと消耗品を供給する上流トップは静かに複利成長する。",
              "milestones": [
                "核医薬（RDC）上流：Ac-225 / Lu-177の自社加速器供給能力＋全国冷鎖核薬局の地域独占網",
                "ペプチド・核酸上流：固相合成レジン担体、長効リンカー添加剤、肝外標的LNP送達ベクター",
                "ライフサイエンス機器・消耗品：クロマトグラフィー樹脂、培地、シングルユース培養槽のChina+N海外代替"
              ],
              "unlock": "観察シグナル：海外大手MNC認証取得、消耗品リピート比率50%超、粗利率60%以上の堀維持",
              "tone": "far"
            }
          ]
        }
      },
      ko: {
        "title": "핵심 포트폴리오 역할과 밸류체인 10배주 레이더",
        "stance": "회계 리스크 점검으로 ‘크게 잃지 않는 하단’을 지키고, 영업레버리지 변곡점과 상류 병목 레이더로 5—10년 복리 머신을 포착한다",
        "summary": "제약 자산을 포트폴리오 역할(A/B/C유형)로 계층 배분하고 물리적 공급 병목을 따라 상류로 확장해 아직 충분히 반영되지 않은 숨은 챔피언을 선점한다.",
        "horizons": {
          "caption": "제약 장기 복리 포트폴리오 3계층 배분 및 10배주 인접 레이더 (장기 코어 프레임워크)",
          "tiers": [
            {
              "horizon": "B유형 · 핵심 캐시카우",
              "altitude": "안정 복리 / 회계 리스크 하단 엄수",
              "title": "헝루이제약 & 글로벌 CXO (우시 계열)",
              "vision": "높은 ROE, 탄탄한 FCF, 다중 파이프라인·천 개 단위 프로젝트 퍼널로 단일 분자 성패 리스크를 분산하고 매크로 급락 시 좌측 안전마진 제공.",
              "milestones": [
                "헝루이: 혁신약 비중 64.6% 도달했으나 R&D 자산화율(24.1%) 및 BD 인식 변동성 주시",
                "우시앱텍: 31.08억 지분 매각익 제외 후에도 코어 본업 +73%로 복합분자 장벽 입증",
                "우시바이오: 251억 달러 수주잔고 보유, 2026-12-18 OMB 명단 기준 지정학 스트레스 테스트 상시 병행"
              ],
              "unlock": "핵심 규율: 코어 FCF + 주주환원율 기준 밸류에이션, 일회성 BD 선급금의 경상이익 외삽 금지",
              "tone": "near"
            },
            {
              "horizon": "A유형 · 10배급 시대 파괴자",
              "altitude": "영업레버리지 황금 변곡점 / 비대칭 손익비",
              "title": "일라이 릴리, 베이진 및 차세대 자가면역·이중항체 선두",
              "vision": "‘수년간 거액 R&D 적자 → 매출총이익률 85%—90% 글로벌 확장’ 임계점을 돌파하고 다막 S커브 릴레이로 5—10년 10배 시가총액 창출.",
              "milestones": [
                "5인자 곱셈 10점 만점 중 ≥8점: 단일 품목 피크 ≥$50억, 자사 포획률 ≥50%, 독점기간 ≥7년",
                "베이진: 브루킨사 Q3 미국 $10억 돌파, 다음 주자는 BTK 분해제(BGB-16673)와 BCL2 릴레이",
                "자가면역 in vivo CAR-T / 이중항체 ADC: 직접비교 임상 우위 데이터에 따라 분할 증액, 초기 서사 프리미엄 통제"
              ],
              "unlock": "해금 전제: 미국 시장 직접비교 우위 데이터 + 자체 상업화 또는 고지분 Co-Co + SBC 매출 비중 분기별 수렴",
              "tone": "mid"
            },
            {
              "horizon": "밸류체인 10배주 숨은 레이더",
              "altitude": "물리적 병목 / 상류 핵심 소재 국산화 대체",
              "title": "방사성 동위원소, 펩타이드·LNP 전달체 및 국산 과학장비",
              "vision": "어느 완제 제약사가 차세대 모달리티 전쟁에서 이기든, 높은 전환비용의 물리적 병목과 소모품을 전 업계에 파는 상류 선두가 더 은밀한 복리 탄력을 낸다.",
              "milestones": [
                "방사성의약품(RDC) 상류: Ac-225 / Lu-177 자체 가속기 캐파 + 전국 콜드체인 핵약국 지역 독점망",
                "펩타이드·핵산 상류: 고상합성 레진 충진재, 장기지속 링커 부형제, 간외 표적 LNP 전달 벡터",
                "생명과학 장비·소모품: 크로마토그래피 레진, 배지, 일회용 배양기의 China+N 해외 대체 진출"
              ],
              "unlock": "관찰 시그널: 글로벌 MNC 인증 통과, 소모품 반복매출 비중 50% 돌파, 매출총이익률 60%+ 해자 유지",
              "tone": "far"
            }
          ]
        }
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
      ja: {
        "title": "2026—2030年 3シナリオ推演と損切りライン",
        "stance": "4つの独立変数（米国薬価、BD構造、中国商業保険、地政学）と5本の定量的無条件損切りラインを厳守",
        "summary": "どのマクロシナリオに進んでも3つの鉄則は変わらない。①中国の約7%医療支出分母では内需専業の千億スーパー銘柄は育たない。②CXOは業界ベータの最良表現だが地政学割引が必須。③本物の現金は契約一時金のみであり、潜在総額を額面通りモデルに入れてはならない。",
        "scenarios": {
          "caption": "中国創新薬・CXOセクター 2026—2030年 3シナリオ評価定規（ハンセン医療保健PER基準 ~30×）",
          "cards": [
            {
              "tag": "弱気シナリオ · 20%—25%",
              "title": "MFN法典化＋地政学デカップリング",
              "headline": "ハンセン医療PER <20×へ低下",
              "tone": "bear",
              "range": {
                "min": 14,
                "max": 20,
                "scaleMax": 60,
                "baseline": 30,
                "baselineLabel": "現在 ~30×",
                "unit": "× PE"
              },
              "metrics": [
                {
                  "label": "米国ブランド薬実勢価格",
                  "value": "−15%〜−25%"
                },
                {
                  "label": "年間ライセンスアウト",
                  "value": "$500–700億"
                },
                {
                  "label": "CXO売上成長率",
                  "value": "1桁台へ減速"
                }
              ],
              "premise": "MFNが議会立法で恒久化し、BIOSECURE法が大幅切替えを誘発またはCOINSが持分型海外展開を全面封鎖、商業保険も伸び悩む。",
              "verdict": "BD依存バイオテックは大半が淘汰され、米国直販または潤沢な現金流を持つ極少数の勝者のみが生き残る。"
            },
            {
              "tag": "基本シナリオ · 50%—55%",
              "title": "二極化実現・構造アップグレード",
              "headline": "ハンセン医療PER 30—40×",
              "tone": "base",
              "range": {
                "min": 30,
                "max": 40,
                "scaleMax": 60,
                "baseline": 30,
                "baselineLabel": "現在 ~30×",
                "unit": "× PE"
              },
              "metrics": [
                {
                  "label": "米国ブランド薬実勢価格",
                  "value": "緩やかな −5%—−10%"
                },
                {
                  "label": "契約一時金比率",
                  "value": "8%—12%へ上昇"
                },
                {
                  "label": "CXO売上成長率",
                  "value": "10%—20%"
                }
              ],
              "premise": "MFNは行政合意にとどまり、BIOSECURE法の緩衝も穏当、中国の双目録が毎年拡大して国内新薬ピークが50—120億元へ切り上がる。",
              "verdict": "売上高500—1,500億元規模のグローバル製薬が3—5社台頭し、セクターは「期待修正」から「コア業績実現」相場へ移行する。"
            },
            {
              "tag": "強気シナリオ · 20%—25%",
              "title": "複数社の米国直販＋商業保険突破",
              "headline": "ハンセン医療PER 45—55×",
              "tone": "bull",
              "range": {
                "min": 45,
                "max": 55,
                "scaleMax": 60,
                "baseline": 30,
                "baselineLabel": "現在 ~30×",
                "unit": "× PE"
              },
              "metrics": [
                {
                  "label": "年間ライセンスアウト",
                  "value": "$2,000億突破"
                },
                {
                  "label": "国内単剤ピーク",
                  "value": "150億元超へ上昇"
                },
                {
                  "label": "CXO売上成長率",
                  "value": "20%—30%"
                }
              ],
              "premise": "MFN法制化が頓挫し米中臨床データ相互承認が改善、百済に続く2社目・3社目の米国自主商業化事例が生まれ、商業保険が真の第2支払者に成長。",
              "verdict": "時価総額5,000億元超の中国グローバル製薬巨人が2—3社誕生し、中国医薬資産が世界の中核配分へ組み込まれる。"
            }
          ],
          "gauges": {
            "title": "バイサイド無条件損切り・前提否定ライン（抵触時は即座に投資前提を棄却）",
            "items": [
              {
                "index": "01",
                "label": "百済米国成長ライン",
                "signal": "ブルキンサ米国四半期前年比が2四半期連続で15%未満、またはBTK分解薬・BCL2主要試験失敗かつSBC比率非収斂 → B類評価へ格下げ。"
              },
              {
                "index": "02",
                "label": "BD品質と資産化ライン",
                "signal": "COINS最終規則がNewCoを全面封鎖かつ業界一時金比率が2四半期連続4%未満、または恒瑞の研究開発費資産化率30%超＋減損 → オプション評価を剥離し全額費用化でPER再計算。"
              },
              {
                "index": "03",
                "label": "CXO北米受注切断ライン",
                "signal": "2026年12月18日OMBリストで厳格制限が発動し、北米受注残・新規受注が前年比15%超減少 → 無条件損切り・回避し反発狙いは禁止。"
              },
              {
                "index": "04",
                "label": "国内商業保険の実現ライン",
                "signal": "2027年時点でも商業保険創新薬目録の実給付が創新薬市場全体の5%未満 → 「第2支払者」仮説を否定し、内需専業のピーク売上前提を下方修正。"
              },
              {
                "index": "05",
                "label": "米国利益プールのシステムライン",
                "signal": "MFNが議会法典化（不可逆）され米国ブランド薬実勢価格水準が15%超下落 → グローバル医薬全体のバリュエーション中枢を20%—30%引き下げ。"
              }
            ]
          }
        }
      },
      ko: {
        "title": "2026—2030 3시나리오 추론 및 손절 레드라인",
        "stance": "4개 독립변수(미국 약가, BD 구조, 중국 상업보험, 지정학)와 5개 정량적 무조건 손절선을 밀착 추적",
        "summary": "어떤 매크로 시나리오로 흘러가든 3가지 원칙은 불변이다. ① 중국 7% 의료비 분모로는 내수 전용 초거대 성장주가 나오기 어렵다. ② CXO는 업종 베타의 최적 표현이지만 지정학 할인이 필수다. ③ 진짜 현금은 선급금뿐이며 잠재 총액을 액면가 그대로 모델에 넣어선 안 된다.",
        "scenarios": {
          "caption": "중국 혁신약·CXO 섹터 2026—2030 3시나리오 밸류에이션 자 (항셍 헬스케어 PER 기준 ~30×)",
          "cards": [
            {
              "tag": "비관 시나리오 · 20%—25%",
              "title": "MFN 법제화 + 지정학 디커플링",
              "headline": "항셍 헬스케어 PER <20× 하락",
              "tone": "bear",
              "range": {
                "min": 14,
                "max": 20,
                "scaleMax": 60,
                "baseline": 30,
                "baselineLabel": "현재 ~30×",
                "unit": "× PE"
              },
              "metrics": [
                {
                  "label": "미국 브랜드약 순가격",
                  "value": "-15% ~ -25%"
                },
                {
                  "label": "연간 라이선스아웃",
                  "value": "$500–700억"
                },
                {
                  "label": "CXO 매출 성장률",
                  "value": "한 자릿수 둔화"
                }
              ],
              "premise": "MFN이 의회 입법으로 영구화되고 BIOSECURE가 대규모 수주 이탈을 촉발하거나 COINS가 지분형 해외 진출을 전면 봉쇄, 상업보험 부진.",
              "verdict": "껍데기 바이오텍 대거 도태, 미국 직판 또는 강력한 현금흐름을 보유한 극소수 선두만 생존."
            },
            {
              "tag": "기본 시나리오 · 50%—55%",
              "title": "양극화 실현 · 구조 업그레이드",
              "headline": "항셍 헬스케어 PER 30—40×",
              "tone": "base",
              "range": {
                "min": 30,
                "max": 40,
                "scaleMax": 60,
                "baseline": 30,
                "baselineLabel": "현재 ~30×",
                "unit": "× PE"
              },
              "metrics": [
                {
                  "label": "미국 브랜드약 순가격",
                  "value": "완만한 -5%—-10%"
                },
                {
                  "label": "선급금 비중",
                  "value": "8%—12%로 상승"
                },
                {
                  "label": "CXO 매출 성장률",
                  "value": "10%—20%"
                }
              ],
              "premise": "MFN이 행정 합의 수준에 머물고 BIOSECURE 충격이 완만하며 중국 이중 목록이 매년 확대되어 국내 신약 피크가 50—120억 위안으로 상향.",
              "verdict": "매출 500—1,500억 위안급 글로벌 제약사 3—5곳이 부상하며 섹터가 ‘기대감 회복’에서 ‘코어 실적 검증’으로 전환."
            },
            {
              "tag": "낙관 시나리오 · 20%—25%",
              "title": "복수 미국 직판 + 상업보험 돌파",
              "headline": "항셍 헬스케어 PER 45—55×",
              "tone": "bull",
              "range": {
                "min": 45,
                "max": 55,
                "scaleMax": 60,
                "baseline": 30,
                "baselineLabel": "현재 ~30×",
                "unit": "× PE"
              },
              "metrics": [
                {
                  "label": "연간 라이선스아웃",
                  "value": "$2,000억 돌파"
                },
                {
                  "label": "국내 단일품목 피크",
                  "value": "150억 위안+ 상향"
                },
                {
                  "label": "CXO 매출 성장률",
                  "value": "20%—30%"
                }
              ],
              "premise": "MFN 입법 무산 및 미중 임상 데이터 상호인정 개선, 베이진에 이은 제2·제3 미국 자체 상업화 사례 등장, 상업보험이 진정한 제2 지불자로 부상.",
              "verdict": "시가총액 5,000억 위안 초과 글로벌 중국 제약 거인 2—3곳 탄생, 중국 제약 자산이 글로벌 코어 배분에 편입."
            }
          ],
          "gauges": {
            "title": "바이사이드 무조건 손절·논리 기각 레드라인 (발동 시 기존 가정 폐기)",
            "items": [
              {
                "index": "01",
                "label": "베이진 미국 성장 레드라인",
                "signal": "브루킨사 미국 분기 전년비 성장률이 2개 분기 연속 <15%이거나 BTK 분해제/BCL2 핵심 임상 실패 및 SBC 비중 미수렴 → B유형 밸류에이션으로 하향."
              },
              {
                "index": "02",
                "label": "BD 품질 및 자산화 레드라인",
                "signal": "COINS 최종안이 NewCo 전면 봉쇄 + 업계 선급금 비중 2개 분기 연속 <4%, 또는 헝루이 R&D 자산화율 >30% 및 손상 발생 → 옵션 제거 후 전액 비용화 PER 재산정."
              },
              {
                "index": "03",
                "label": "CXO 지정학 수주 절단 레드라인",
                "signal": "2026-12-18 OMB 명단으로 엄격 제한 발동 및 북미 수주잔고·신규수주 전년비 >15% 감소 → 무조건 손절 회피, 반등 매매 엄금."
              },
              {
                "index": "04",
                "label": "국내 상업보험 실현 레드라인",
                "signal": "2027년 상업보험 혁신약 목록 실제 지급액이 전체 혁신약 시장의 <5%에 정체 → ‘제2 지불자’ 논리 기각 및 내수 피크 가정 하향."
              },
              {
                "index": "05",
                "label": "미국 이익 풀 시스템 레드라인",
                "signal": "MFN이 의회 법제화(비가역)되어 미국 브랜드약 순가격 중추가 >15% 하락 → 글로벌 제약 밸류에이션 중추 20%—30% 일괄 하향."
              }
            ]
          }
        }
      },
    },
  ],
};
