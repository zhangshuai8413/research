import type { Book } from "../types";

export const intelBook: Book = {
  id: "intel",
  shelf: "company",
  updated: "2026-12-02",
  frame: {
    zh: {
      title: "读这本先问三句",
      points: [
        "表面 60x+ 市盈率是不是太贵？先把主业（单季赚 53 亿）和代工（单季亏 18.5 亿）拆开算账。",
        "18A/14A 和 EMIB-T 到底谁先变现？前道晶圆要熬到 2028，先进封装正在承接台积电溢单。",
        "10 月单日暴跌 29% 后，底在哪里、天花板在哪里？主业安全垫 vs 美国本土代工的十倍期权。",
      ],
    },
    en: {
      title: "Three questions for this book",
      points: [
        "Is 60x+ P/E actually expensive? Split core chip design ($5.3B/qtr profit) from Foundry (-$1.85B/qtr loss) first.",
        "Which monetizes first: 18A/14A or EMIB-T? Leading-edge wafers take until 2028; advanced packaging captures TSMC overflow now.",
        "After the 29% single-day October crash, where is the floor vs. ceiling? Core earnings floor vs. US foundry ten-bagger option.",
      ],
    },
    ja: {
      "title": "読む前の3つの問い",
      "points": [
        "表面上の予想PER 60倍超は本当に割高か？まずは主力設計事業（四半期利益53億ドル）とファウンドリ（同18.5億ドルの赤字）を切り分けて計算する。",
        "18A/14AとEMIB-Tのどちらが先に収益化するか？前工程ウエハは2028年まで耐える必要があり、先端パッケージングは今まさにTSMCの溢れ需要を取り込んでいる。",
        "10月の1日29%急落後、下値目処と上値余地はどこにあるか？主力事業の収益下支え vs 米国本土ファウンドリのテンバガー・オプション。"
      ]
    },
    ko: {
      "title": "읽기 전 핵심 질문 3가지",
      "points": [
        "표면상 60배 이상의 PER은 정말 비싼가? 먼저 본업인 칩 설계(분기 이익 53억 달러)와 파운드리(분기 적자 18.5억 달러)를 분리해 따져봐야 한다.",
        "18A/14A와 EMIB-T 중 무엇이 먼저 수익화되는가? 전공정 웨이퍼는 2028년까지 버텨야 하지만, 첨단 패키징은 지금 당장 TSMC의 낙수 물량을 흡수하고 있다.",
        "10월 하루 29% 폭락 이후 바닥과 천장은 어디인가? 본업 실적의 하방 지지선 vs 미국 본토 파운드리의 텐배거 옵션."
      ]
    },
  },
  zh: {
    title: "Intel（英特尔）：国家资本托底下的 IDM 2.0 反转",
    stance: "主业印钞扛代工，用 SOTP 与 2028 稳态给帝国定价",
    blurb: "拆透 2026 Q3 全口径分部账、18A/14A 与台积电路线对决、EMIB-T 封装套利、SCIP 少数股东排雷、中国敞口压力测试与万亿十倍股算术。",
  },
  en: {
    title: "Intel: The IDM 2.0 Turnaround Under Sovereign Capital",
    stance: "Core design cash cow subsidizing foundry — price it via SOTP & 2028 steady state",
    blurb: "Zero-diff Q3 2026 segment reconciliation, 18A/14A vs. TSMC flowcharts, EMIB-T packaging arbitrage, SCIP NCI audit, China stress test, and the $1T ten-bagger math.",
  },
  ja: {
    "title": "Intel（インテル）：国家資本の下支えによる IDM 2.0 再生劇",
    "stance": "主力設計の現金創出力でファウンドリを支える——SOTPと2028年定常状態で帝国を値付けする",
    "blurb": "2026年Q3セグメント別完全突合、18A/14A対TSMCロードマップ比較、EMIB-Tパッケージング裁定、SCIP非支配持分リスク検証、中国エクスポージャー・ストレステスト、そして時価総額1兆ドル・テンバガーの算術を徹底解剖。"
  },
  ko: {
    "title": "Intel(인텔): 국가 자본의 지지 아래 전개되는 IDM 2.0 반전",
    "stance": "본업의 현금 창출력으로 파운드리를 버틴다 — SOTP와 2028년 정상 상태 실적으로 제국의 가치를 산정",
    "blurb": "2026년 Q3 사업부별 무오차 실적 대사, 18A/14A 대 TSMC 공정 대결, EMIB-T 패키징 차익 기회, SCIP 비지배지분 리스크 점검, 중국 익스포저 스트레스 테스트 및 시가총액 1조 달러 텐배거 계산."
  },
  chapters: [
    // 1. Architecture / Relationship Diagram (飞书关系图)
    {
      id: "flywheel",
      released: true,
      layout: "diagram",
      source: "Intel 2026 Q3 Form 10-Q；美国商务部与 NVIDIA 公开协议（截至 2026-12-02）",
      zh: {
        title: "商业飞轮与生态关系图",
        stance: "这不是一家单纯亏损的公司，而是「高盈利设计帝国 + 国家托底资本 + 重资产代工赌注」的三层耦合体",
        summary:
          "把英特尔想象成一家「楼上开高毛利芯片设计店、楼下自建百亿美元晶圆厂」的公司：2026 Q3 楼上（CCPG + DCAI）单季狂赚 53.2 亿美元，加上美国政府 89 亿、NVIDIA 50 亿与 540 亿账面现金，硬扛楼下代工每年近百亿投入，博弈 2028 年外部大客户放量。",
        diagram: {
          mode: "architecture",
          caption: "Intel IDM 2.0 生态拓扑与现金流传导关系图（2026 Q3 口径）",
          groups: [
            {
              title: "Intel Products（设计现金牛）",
              subtitle: "Q3 合计营收 $154.2 亿 · 营业利润 $53.2 亿（OPM 34.5%）",
              tone: "core",
              nodes: [
                {
                  title: "DCAI 数据中心与 AI",
                  badge: "头号引擎",
                  metric: "$73.18 亿（+78% 同比）",
                  note: "OPM 飙升至 41.5%，受益 AI Agent 沙箱 CPU 需求与定制芯片放量。",
                },
                {
                  title: "CCPG 客户端与物理 AI",
                  badge: "现金底座",
                  metric: "$80.97 亿（OPM 28.2%）",
                  note: "桌面份额重回 70%+，短期受全球内存短缺与 PC 库存拖累。",
                },
              ],
            },
            {
              title: "外部输血与国家背书底座",
              subtitle: "17 个季度以来首次净现金转正（+$38.7 亿）",
              tone: "capital",
              nodes: [
                {
                  title: "美国政府战略入股",
                  badge: "核心托底",
                  metric: "$89 亿 · 4.333 亿股",
                  note: "成本 $20.47/股（增发后占 ~8.2%），附带锁定代工控股权认股权证。",
                },
                {
                  title: "NVIDIA + 账面流动性",
                  badge: "安全垫",
                  metric: "现金 $540.1 亿 · 债务 $501.3 亿",
                  note: "NVIDIA $50 亿入股（$23.28/股）+ 2026 Q3 $230 亿公开发行，S&P/Fitch 维持 BBB。",
                },
              ],
            },
            {
              title: "Intel Foundry（重资产突围）",
              subtitle: "Q3 营收 $66.97 亿（外部仅 $4.06 亿 / 6.1%）· 亏损 -$18.53 亿",
              tone: "risk",
              nodes: [
                {
                  title: "前道埃米制程（18A / 14A）",
                  badge: "长期期权",
                  metric: "18A 良率 ~70%",
                  note: "18A-P 拿下首个 5 年期外部大客户；14A 押注 High-NA EUV，2028 量产。",
                },
                {
                  title: "EMIB-T / Foveros 先进封装",
                  badge: "最快变现",
                  metric: "台积电 CoWoS 溢出套利",
                  note: "微软 Azure 官宣采用 EMIB；Google TPU / AWS / Meta 深度评估中。",
                },
              ],
            },
          ],
          relations: [
            {
              from: "CCPG + DCAI",
              to: "Intel Foundry",
              label: "提供单季 $62.91 亿内部保底晶圆订单，并用 $53.2 亿主业利润反哺 CapEx",
              tone: "good",
            },
            {
              from: "美国政府 + $540 亿现金",
              to: "Intel Foundry",
              label: "无痛扛过 2026–2027 年净 CapEx $220–$260 亿与负 FCF 死亡谷",
              tone: "good",
            },
            {
              from: "EMIB-T 封装 + 18A-P/14A",
              to: "外部 Tier-1 客户",
              label: "需新增 $100–$150 亿/年高毛利外部营收，才能实现 2028 年底代工打平",
              tone: "warn",
            },
          ],
          callout: {
            title: "核心洞察：为何不能直接看合并 Forward P/E？",
            body: "把年化赚超 $210 亿营业利润的芯片设计主业，和年化亏 $75–$80 亿的重资产代工厂塞在同一张利润表里，会把合并 P/E 扭曲成 60x–70x+。正确定价法必须拆成「设计主业现金流 + Foundry 扭亏期权 + 隐形股权资产」。",
            tone: "tip",
          },
        },
      },
      en: {
        title: "Business Flywheel & Ecosystem Map",
        stance: "Not a simply unprofitable chipmaker, but a 3-layer coupling of design cash cows, sovereign capital, and a foundry moonshot",
        summary:
          "Think of Intel as running a high-margin chip design studio upstairs ($5.32B Q3 operating profit) while building a $100B+ foundry downstairs (-$1.85B Q3 loss), buffered by $8.9B US government equity, $5B from NVIDIA, and $54B in cash.",
        diagram: {
          mode: "architecture",
          caption: "Intel IDM 2.0 Ecosystem Topology & Cash Flow Links (Q3 2026)",
          groups: [
            {
              title: "Intel Products (Design Cash Cow)",
              subtitle: "Q3 Rev $15.42B · Operating Profit $5.32B (34.5% OPM)",
              tone: "core",
              nodes: [
                {
                  title: "DCAI (Data Center & AI)",
                  badge: "#1 Engine",
                  metric: "$7.32B (+78% YoY)",
                  note: "41.5% OPM driven by AI Agent sandbox CPU surge and custom silicon.",
                },
                {
                  title: "CCPG (Client & Physical AI)",
                  badge: "Cash Base",
                  metric: "$8.10B (28.2% OPM)",
                  note: "Desktop share back to 70%+, near-term drag from global memory shortage.",
                },
              ],
            },
            {
              title: "Sovereign & Liquidity Floor",
              subtitle: "First net cash position in 17 quarters (+$3.87B)",
              tone: "capital",
              nodes: [
                {
                  title: "U.S. Government Stake",
                  badge: "Policy Floor",
                  metric: "$8.9B · 433.3M shares",
                  note: "$20.47/sh cost (~8.2% post-dilution), with warrants locking foundry control.",
                },
                {
                  title: "NVIDIA + Balance Sheet",
                  badge: "Safety Cushion",
                  metric: "$54.0B Cash vs. $50.1B Debt",
                  note: "NVIDIA $5B stake ($23.28/sh) + Q3 $23B equity raise; S&P/Fitch BBB.",
                },
              ],
            },
            {
              title: "Intel Foundry (Heavy CapEx Bet)",
              subtitle: "Q3 Rev $6.70B (External only $406M / 6.1%) · Loss -$1.85B",
              tone: "risk",
              nodes: [
                {
                  title: "Leading-Edge Logic (18A / 14A)",
                  badge: "Long Option",
                  metric: "18A Yield ~70%",
                  note: "First 5-yr external 18A-P customer signed; 14A bets on High-NA EUV for 2028.",
                },
                {
                  title: "EMIB-T / Foveros Packaging",
                  badge: "Fastest Monetizer",
                  metric: "TSMC CoWoS Overflow",
                  note: "Microsoft Azure signed EMIB; Google TPU / AWS / Meta evaluating.",
                },
              ],
            },
          ],
          relations: [
            {
              from: "CCPG + DCAI",
              to: "Intel Foundry",
              label: "Supplies $6.29B/qtr internal wafer baseload and $5.32B/qtr profit to fund CapEx",
              tone: "good",
            },
            {
              from: "US Gov + $54B Cash",
              to: "Intel Foundry",
              label: "Bridges the 2026–2027 $22B–$26B net CapEx peak and negative FCF valley",
              tone: "good",
            },
            {
              from: "EMIB-T + 18A-P/14A",
              to: "Tier-1 External Clients",
              label: "Needs $10B–$15B/yr new external revenue to reach Foundry breakeven by late 2028",
              tone: "warn",
            },
          ],
          callout: {
            title: "Key Insight: Why Headline Forward P/E Misleads",
            body: "Combining a $21B+ annualized operating profit design business with an $8B/yr loss-making foundry distorts consolidated P/E to 60x–70x+. Proper valuation requires SOTP plus 2028 steady-state modeling.",
            tone: "tip",
          },
        },
      },
      ja: {
        "title": "ビジネスフライホイールとエコシステム構造図",
        "stance": "単なる赤字企業ではない。「高収益な設計帝国＋国家資本の安全網＋重資産ファウンドリへの賭け」という三層結合体である",
        "summary": "インテルを「2階で高利益率のチップ設計店を営み、1階で数百億ドル規模のウエハ工場を自前建設している会社」と捉えたい。2026年Q3に2階（CCPG＋DCAI）は単四半期で53.2億ドルを稼ぎ出し、米政府の89億ドル、NVIDIAの50億ドル、手元現金540億ドルを盾に、1階ファウンドリの年間100億ドル近い投資に耐えながら2028年の外部大口顧客量産に賭けている。",
        "diagram": {
          "mode": "architecture",
          "caption": "Intel IDM 2.0 エコシステム構造とキャッシュフロー連動図（2026年Q3基準）",
          "groups": [
            {
              "title": "Intel Products（設計キャッシュカウ）",
              "subtitle": "Q3売上高 154.2億ドル・営業利益 53.2億ドル（営業利益率 34.5%）",
              "tone": "core",
              "nodes": [
                {
                  "title": "DCAI データセンター＆AI",
                  "badge": "筆頭エンジン",
                  "metric": "73.18億ドル（前年比 +78%）",
                  "note": "AIエージェント用サンドボックスCPU需要とカスタムチップ拡大により営業利益率が41.5%へ急伸。"
                },
                {
                  "title": "CCPG クライアント＆フィジカルAI",
                  "badge": "現金基盤",
                  "metric": "80.97億ドル（営業利益率 28.2%）",
                  "note": "デスクトップシェアは70%超へ回復。足元は世界的なメモリ不足とPC在庫調整が重荷。"
                }
              ]
            },
            {
              "title": "外部資本注入と国家信用の下支え",
              "subtitle": "17四半期ぶりのネットキャッシュ転換（+38.7億ドル）",
              "tone": "capital",
              "nodes": [
                {
                  "title": "米国政府の戦略出資",
                  "badge": "中核バックストップ",
                  "metric": "89億ドル・4.333億株",
                  "note": "取得単価20.47ドル（増資後持分約8.2%）。ファウンドリ支配権を固定するワラント付き。"
                },
                {
                  "title": "NVIDIA出資＋手元流動性",
                  "badge": "安全クッション",
                  "metric": "現金 540.1億ドル・負債 501.3億ドル",
                  "note": "NVIDIAの50億ドル出資（23.28ドル/株）＋2026年Q3の230億ドル公募増資。S&P/FitchはBBB維持。"
                }
              ]
            },
            {
              "title": "Intel Foundry（重資産による突破口）",
              "subtitle": "Q3売上高 66.97億ドル（外部は4.06億ドル / 6.1%のみ）・営業赤字 -18.53億ドル",
              "tone": "risk",
              "nodes": [
                {
                  "title": "前工程オングストローム世代（18A / 14A）",
                  "badge": "長期オプション",
                  "metric": "18A歩留まり 約70%",
                  "note": "18A-Pで初の5年契約外部大口を獲得。14AはHigh-NA EUVを投入し2028年量産を目指す。"
                },
                {
                  "title": "EMIB-T / Foveros 先端パッケージング",
                  "badge": "最速収益化",
                  "metric": "TSMC CoWoS溢れ需要の裁定",
                  "note": "Microsoft AzureがEMIB採用を公式発表。またGoogle TPU / AWS / Metaも深く評価中。"
                }
              ]
            }
          ],
          "relations": [
            {
              "from": "CCPG + DCAI",
              "to": "Intel Foundry",
              "label": "四半期62.91億ドルの社内ウエハ最低受注と53.2億ドルの主力利益でCapExを還流",
              "tone": "good"
            },
            {
              "from": "米国政府 + 現金540億ドル",
              "to": "Intel Foundry",
              "label": "2026〜2027年の純CapEx 220〜260億ドルとFCF赤字の死の谷を無傷で乗り切る",
              "tone": "good"
            },
            {
              "from": "EMIB-T + 18A-P/14A",
              "to": "外部Tier-1顧客",
              "label": "2028年末のファウンドリ黒字化には年100〜150億ドルの高粗利な外部売上純増が必須",
              "tone": "warn"
            }
          ],
          "callout": {
            "title": "核心的示唆：連結予想PERをそのまま見てはいけない理由",
            "body": "年率210億ドル超の営業利益を生むチップ設計本業と、年率75〜80億ドルの赤字を掘る重資産ファウンドリを1枚の損益計算書に混ぜると、連結PERは60〜70倍超に歪む。正しいバリュエーションは「設計本業のキャッシュフロー＋ファウンドリ黒字化オプション＋隠れ保有株式」の分解評価が不可欠である。",
            "tone": "tip"
          }
        }
      },
      ko: {
        "title": "비즈니스 플라이휠 및 생태계 관계도",
        "stance": "단순 적자 기업이 아니라 「고수익 설계 제국 + 국가 자본 지지선 + 중자산 파운드리 승부수」의 3층 결합체",
        "summary": "인텔을 「위층에서는 고마진 칩 설계 사업을 하고, 아래층에서는 수백억 달러 규모의 웨이퍼 공장을 직접 짓는 회사」로 이해하면 된다. 2026년 Q3 위층(CCPG + DCAI)은 분기당 53.2억 달러를 벌어들이며, 미국 정부 89억 달러·엔비디아 50억 달러·보유 현금 540억 달러를 방패 삼아 아래층 파운드리의 연간 100억 달러급 투자를 버티며 2028년 외부 대형 고객 양산에 베팅하고 있다.",
        "diagram": {
          "mode": "architecture",
          "caption": "Intel IDM 2.0 생태계 구조 및 현금흐름 전달 관계도 (2026년 Q3 기준)",
          "groups": [
            {
              "title": "Intel Products (설계 캐시카우)",
              "subtitle": "Q3 합산 매출 154.2억 달러 · 영업이익 53.2억 달러 (OPM 34.5%)",
              "tone": "core",
              "nodes": [
                {
                  "title": "DCAI 데이터센터 및 AI",
                  "badge": "핵심 엔진",
                  "metric": "73.18억 달러 (전년비 +78%)",
                  "note": "AI 에이전트 샌드박스 CPU 수요와 맞춤형 칩 확대에 힘입어 OPM이 41.5%까지 급등."
                },
                {
                  "title": "CCPG 클라이언트 및 피지컬 AI",
                  "badge": "현금 기반",
                  "metric": "80.97억 달러 (OPM 28.2%)",
                  "note": "데스크톱 점유율 70%+ 회복. 단기적으로는 글로벌 메모리 부족과 PC 재고 조정이 부담."
                }
              ]
            },
            {
              "title": "외부 자금 수혈 및 국가 보증 기반",
              "subtitle": "17개 분기 만에 순현금 전환 (+38.7억 달러)",
              "tone": "capital",
              "nodes": [
                {
                  "title": "미국 정부 전략적 지분 투자",
                  "badge": "핵심 지지선",
                  "metric": "89억 달러 · 4.333억 주",
                  "note": "매입 단가 20.47달러(증자 후 지분 약 8.2%). 파운드리 지배권을 묶는 신주인수권 포함."
                },
                {
                  "title": "NVIDIA + 장부 유동성",
                  "badge": "안전 쿠션",
                  "metric": "현금 540.1억 달러 · 부채 501.3억 달러",
                  "note": "NVIDIA 50억 달러 투자(23.28달러/주) + 2026년 Q3 230억 달러 공모 증자. S&P/Fitch BBB 유지."
                }
              ]
            },
            {
              "title": "Intel Foundry (중자산 돌파구)",
              "subtitle": "Q3 매출 66.97억 달러 (외부 4.06억 달러 / 6.1% 불과) · 적자 -18.53억 달러",
              "tone": "risk",
              "nodes": [
                {
                  "title": "전공정 옹스트롬 공정 (18A / 14A)",
                  "badge": "장기 옵션",
                  "metric": "18A 수율 약 70%",
                  "note": "18A-P 첫 5년 장기 외부 고객 확보. 14A는 High-NA EUV를 승부수로 2028년 양산 추진."
                },
                {
                  "title": "EMIB-T / Foveros 첨단 패키징",
                  "badge": "최단기 수익화",
                  "metric": "TSMC CoWoS 낙수 차익",
                  "note": "Microsoft Azure가 EMIB 채택을 공식 발표. Google TPU / AWS / Meta 심층 평가 중."
                }
              ]
            }
          ],
          "relations": [
            {
              "from": "CCPG + DCAI",
              "to": "Intel Foundry",
              "label": "분기당 62.91억 달러 내부 웨이퍼 기본 물량과 53.2억 달러 본업 이익으로 CapEx 지원",
              "tone": "good"
            },
            {
              "from": "미국 정부 + 현금 540억 달러",
              "to": "Intel Foundry",
              "label": "2026~2027년 순 CapEx 220~260억 달러와 FCF 적자 구간을 무리 없이 방어",
              "tone": "good"
            },
            {
              "from": "EMIB-T + 18A-P/14A",
              "to": "외부 Tier-1 고객",
              "label": "2028년 말 파운드리 손익분기 달성을 위해 연간 100~150억 달러의 고마진 외부 매출 순증 필요",
              "tone": "warn"
            }
          ],
          "callout": {
            "title": "핵심 인사이트: 연결 Forward PER을 그대로 보면 안 되는 이유",
            "body": "연환산 210억 달러 이상의 영업이익을 내는 칩 설계 본업과 연간 75~80억 달러 적자를 내는 중자산 파운드리를 한 손익계산서에 합치면 연결 PER이 60~70배 이상으로 왜곡된다. 올바른 밸류에이션은 「설계 본업 현금흐름 + 파운드리 흑자전환 옵션 + 숨은 지분 자산」으로 분리 평가해야 한다.",
            "tone": "tip"
          }
        }
      },
    },

    // 2. Bridge (零差额利润桥)
    {
      id: "reconcile",
      released: true,
      layout: "bridge",
      source: "Intel 2026 Q3 Form 10-Q（截至 2026-09-26）",
      zh: {
        title: "2026 Q3 全口径利润桥：主业赚 53 亿，代工亏 18.5 亿",
        stance: "不扣除分部间抵消和总部未分配项，根本看不懂 IDM 2.0 的真实账本",
        summary:
          "2026 Q3 英特尔合并营收 165.13 亿美元（+21% 同比），GAAP 营业利润 25.22 亿美元（OPM 15.3%）。把 6 个分部与调节项全部逐项对齐，你会看到两个震撼事实：主业单季大赚 53.24 亿，而代工单季外部营收仅 4.06 亿美元（占代工收入仅 6.1%）。",
        bridge: {
          caption: "2026 Q3 分部营业利润 → 合并 GAAP 营业利润全口径瀑布桥（单位：亿美元）",
          steps: [
            {
              label: "1. DCAI 数据中心与 AI",
              value: 3039,
              kind: "base",
              display: "+$30.39 亿",
              note: "营收 $73.18 亿（+78% 同比），OPM 41.5%，Clearwater Forest 与定制芯片引爆利润。",
            },
            {
              label: "2. CCPG 客户端与物理 AI",
              value: 2285,
              kind: "add",
              display: "+$22.85 亿",
              note: "营收 $80.97 亿（-5% 同比），OPM 28.2%，桌面份额 70%+ 托底。",
            },
            {
              label: "3. All Other（Mobileye / IMS）",
              value: 179,
              kind: "add",
              display: "+$1.79 亿",
              note: "营收 $6.92 亿（-30% 同比，因 Altera 51% 已于 2025 Q3 出表，非主业崩塌）。",
            },
            {
              label: "4. Intel Foundry 晶圆代工",
              value: -1853,
              kind: "sub",
              display: "-$18.53 亿",
              note: "总营收 $66.97 亿，扣除 $62.91 亿 内部销售后，外部营收仅 $4.06 亿（占比 6.1%）。",
            },
            {
              label: "5. 总部未分配项（Unallocated）",
              value: -1058,
              kind: "sub",
              display: "-$10.58 亿",
              note: "集中列支的 SBC 股权激励（约 $5.86 亿/季）、重组费用与集团公共开支。",
            },
            {
              label: "6. 分部间抵消（Eliminations）",
              value: -70,
              kind: "sub",
              display: "-$7,000 万",
              note: "剔除 Foundry 向自家 CCPG/DCAI 售卖晶圆的内部营收（-$62.91 亿）与存货毛利。",
            },
            {
              label: "= 合并 GAAP 营业利润总计",
              value: 2522,
              kind: "total",
              display: "$25.22 亿",
              note: "营收（$165.13 亿）与营业利润（$25.22 亿，OPM 15.3%）均实现严丝合缝核对。",
            },
          ],
        },
        appendix: {
          title: "展开核对：2026 Q3 合并营收 $165.13 亿 全口径核对明细",
          intro: "Intel 采用 IDM 2.0 内部代工结算模式，必须剔除 $62.91 亿 内部晶圆销售方可还原合并总营收：",
          items: [
            { label: "DCAI + CCPG + All Other", value: "$161.07 亿", note: "$73.18 亿 + $80.97 亿 + $6.92 亿" },
            { label: "Intel Foundry 外部营收", value: "+$4.06 亿", note: "代工总营收 $66.97 亿 − 内部销售抵消 $62.91 亿（外销占比 6.1%）" },
            { label: "合并总营收（全口径核对）", value: "$165.13 亿", note: "$161.07 亿 + $4.06 亿 = $165.13 亿（差额 $0）" },
          ],
        },
        footnotes: [
          { id: "1", text: "All Other 同比 -30% 系 Altera 51% 股权于 2025 Q3 出表所致，非剩余业务恶化。" },
          { id: "2", text: "总部未分配项 -$10.58 亿 中含集中列支的 SBC 约 $5.86 亿/季。" },
        ],
      
        deepDives: [
          {
            "tag": "利润真相",
            "prompt": "英特尔主业一季明明大赚 $53.2 亿，为什么最后账面营业利润只剩 $25.2 亿？",
            "summary": "核心结论：数据中心（+$30.4 亿）和电脑主业（+$22.9 亿）依然能打，但自家晶圆代工单季巨亏 -$18.53 亿（外部客户收入只占 6.1%），直接吞掉大半利润。",
            "points": [
              {
                "label": "老家底还在回血：数据中心单季暴涨 78%",
                "value": "DCAI 赚 $30.39 亿 · 电脑 CCPG 赚 $22.85 亿",
                "text": "服务器芯片与定制芯片拉动数据中心营业利润率冲上 41.5%，电脑端也守住 70%+ 桌面份额，两大主业合力赚回 $53.24 亿。"
              },
              {
                "label": "最大出血口：代工几乎全在卖给自己，单季亏 $18.5 亿",
                "value": "代工总营收 $66.97 亿 · 外部营收仅 $4.06 亿（6.1%）",
                "text": "晶圆代工 94% 都是内部倒手卖给自家芯片部门，真正从外部大厂手里赚到的只有 4 亿美元出头，撑不起巨额折旧。"
              },
              {
                "label": "加上总部费用与抵消：刚好落到 $25.22 亿营业利润",
                "value": "总部费用 -$10.58 亿 · 内部抵消 -$0.70 亿",
                "text": "总部里装着每季 $5.86 亿员工股票奖金与重组开销；只有代工外部大单真正起量，主业利润才能释放出来。"
              }
            ]
          }
        ],
      },
      en: {
        title: "Q3 2026 Zero-Diff Profit Bridge: $5.3B Core vs. -$1.85B Foundry",
        stance: "Without intersegment eliminations and unallocated corporate costs, an IDM 2.0 P&L is unreadable",
        summary:
          "In Q3 2026, Intel posted $16.51B revenue (+21% YoY) and $2.52B GAAP operating profit (15.3% OPM). Reconciling every line to zero difference reveals $5.32B core design profit and just $406M (6.1%) external foundry revenue.",
        bridge: {
          caption: "Q3 2026 Segment Operating Income → Consolidated GAAP Operating Profit ($M)",
          steps: [
            {
              label: "1. DCAI (Data Center & AI)",
              value: 3039,
              kind: "base",
              display: "+$3,039M",
              note: "$7,318M revenue (+78% YoY), 41.5% OPM on Clearwater Forest & custom silicon.",
            },
            {
              label: "2. CCPG (Client & Physical AI)",
              value: 2285,
              kind: "add",
              display: "+$2,285M",
              note: "$8,097M revenue (-5% YoY), 28.2% OPM; 70%+ desktop share holds the floor.",
            },
            {
              label: "3. All Other (Mobileye / IMS)",
              value: 179,
              kind: "add",
              display: "+$179M",
              note: "$692M revenue (-30% YoY purely due to Altera 51% deconsolidation in Q3 2025).",
            },
            {
              label: "4. Intel Foundry",
              value: -1853,
              kind: "sub",
              display: "-$1,853M",
              note: "$6,697M total rev minus $6,291M internal sales = only $406M (6.1%) external rev.",
            },
            {
              label: "5. Corporate Unallocated",
              value: -1058,
              kind: "sub",
              display: "-$1,058M",
              note: "Centralized SBC (~$586M/qtr), restructuring charges, and shared R&D/G&A.",
            },
            {
              label: "6. Intersegment Eliminations",
              value: -70,
              kind: "sub",
              display: "-$70M",
              note: "Eliminates -$6,291M internal wafer sales and intercompany inventory profit.",
            },
            {
              label: "= Consolidated GAAP Operating Profit",
              value: 2522,
              kind: "total",
              display: "$2,522M",
              note: "Exact zero-difference reconciliation on both $16,513M revenue and $2,522M EBIT.",
            },
          ],
        },
        appendix: {
          title: "Reconciliation: Q3 2026 Consolidated Revenue ($16,513M) Zero-Diff Schedule",
          intro: "Under Intel's IDM 2.0 internal foundry accounting, $6,291M of internal wafer sales must be eliminated:",
          items: [
            { label: "DCAI + CCPG + All Other", value: "$16,107M", note: "$7,318M + $8,097M + $692M" },
            { label: "Intel Foundry External Rev.", value: "+$406M", note: "$6,697M total foundry rev minus $6,291M internal eliminations (6.1% external)" },
            { label: "Consolidated Revenue", value: "$16,513M", note: "$16,107M + $406M = $16,513M ($0 residual)" },
          ],
        },
        footnotes: [
          { id: "1", text: "All Other −30% YoY reflects the Q3 2025 deconsolidation of 51% of Altera, not core erosion." },
          { id: "2", text: "Corporate Unallocated (−$1,058M) includes ~$586M/qtr centralized SBC." },
        ],
      },
      ja: {
        "title": "2026年Q3 全口径利益ブリッジ：主力+53億ドル vs ファウンドリ-18.5億ドル",
        "stance": "セグメント間消去と全社未配賦費用を差し引かなければ、IDM 2.0の真の帳簿は読めない",
        "summary": "2026年Q3のインテル連結売上高は165.13億ドル（前年比+21%）、GAAP営業利益は25.22億ドル（営業利益率15.3%）。6つのセグメントと調整項目を端数ゼロで突合すると、主力設計が単季53.24億ドルを稼ぐ一方、ファウンドリの外部売上はわずか4.06億ドル（同部門売上の6.1%）という衝撃の事実が浮かび上がる。",
        "bridge": {
          "caption": "2026年Q3 セグメント別営業利益 → 連結GAAP営業利益 完全突合ウォーターフォール（単位：億ドル）",
          "steps": [
            {
              "label": "1. DCAI データセンター＆AI",
              "value": 3039,
              "kind": "base",
              "display": "+$30.39億",
              "note": "売上高73.18億ドル（前年比+78%）、営業利益率41.5%。Clearwater Forestとカスタムチップが利益を牽引。"
            },
            {
              "label": "2. CCPG クライアント＆フィジカルAI",
              "value": 2285,
              "kind": "add",
              "display": "+$22.85億",
              "note": "売上高80.97億ドル（前年比-5%）、営業利益率28.2%。デスクトップシェア70%超が収益を下支え。"
            },
            {
              "label": "3. All Other（Mobileye / IMS）",
              "value": 179,
              "kind": "add",
              "display": "+$1.79億",
              "note": "売上高6.92億ドル（前年比-30%だが、2025年Q3のAltera 51%非連結化によるもので本業悪化ではない）。"
            },
            {
              "label": "4. Intel Foundry ウエハファウンドリ",
              "value": -1853,
              "kind": "sub",
              "display": "-$18.53億",
              "note": "総売上66.97億ドルから社内売上62.91億ドルを控除すると、外部売上は4.06億ドル（比率6.1%）のみ。"
            },
            {
              "label": "5. 全社未配賦項目（Unallocated）",
              "value": -1058,
              "kind": "sub",
              "display": "-$10.58億",
              "note": "一括計上される株式報酬費用（SBC、約5.86億ドル/季）、構造改革費用、グループ共通経費。"
            },
            {
              "label": "6. セグメント間消去（Eliminations）",
              "value": -70,
              "kind": "sub",
              "display": "-$7,000万",
              "note": "Foundryから自社CCPG/DCAIへの社内ウエハ販売（-62.91億ドル）と未実現棚卸資産利益を消去。"
            },
            {
              "label": "= 連結GAAP営業利益合計",
              "value": 2522,
              "kind": "total",
              "display": "$25.22億",
              "note": "連結売上高（165.13億ドル）と営業利益（25.22億ドル、OPM 15.3%）の双方で差額ゼロの完全突合。"
            }
          ]
        },
        "appendix": {
          "title": "詳細突合：2026年Q3 連結売上高 165.13億ドル 完全照合明細",
          "intro": "IntelはIDM 2.0の社内ファウンドリ精算方式を採用しており、社内ウエハ販売62.91億ドルを控除して連結売上高を復元する：",
          "items": [
            {
              "label": "DCAI + CCPG + All Other",
              "value": "$161.07億",
              "note": "$73.18億 + $80.97億 + $6.92億"
            },
            {
              "label": "Intel Foundry 外部売上高",
              "value": "+$4.06億",
              "note": "ファウンドリ総売上 $66.97億 − 社内販売消去 $62.91億（外販比率 6.1%）"
            },
            {
              "label": "連結売上高合計（完全突合）",
              "value": "$165.13億",
              "note": "$161.07億 + $4.06億 = $165.13億（差額 $0）"
            }
          ]
        },
        "footnotes": [
          {
            "id": "1",
            "text": "All Otherの前年比-30%は2025年Q3のAltera 51%持分非連結化に起因し、残存事業の悪化ではない。"
          },
          {
            "id": "2",
            "text": "全社未配賦項目（-$10.58億）には一括計上のSBC約5.86億ドル/季が含まれる。"
          }
        ],
        "deepDives": [
          {
            "tag": "利益の真相",
            "prompt": "インテルの本業は1四半期で53.2億ドルも稼いでいるのに、なぜ連結営業利益は25.2億ドルしか残らないのか？",
            "summary": "核心結論：データセンター（+30.4億ドル）とPC本業（+22.9億ドル）は依然として強力だが、自社ファウンドリが単季-18.53億ドルの巨額赤字（外部顧客比率わずか6.1%）を掘り、利益の大半を食いつぶしているため。",
            "points": [
              {
                "label": "本業の収益力は回復基調：データセンターが前年比78%急増",
                "value": "DCAI利益 $30.39億・PC CCPG利益 $22.85億",
                "text": "サーバーCPUとカスタムチップがデータセンター営業利益率を41.5%へ押し上げ、PCもデスクトップ70%超のシェアを維持。二大主力合計で53.24億ドルを稼いだ。"
              },
              {
                "label": "最大の出血源：ファウンドリは94%が社内向けで単季18.5億ドル赤字",
                "value": "ファウンドリ総売上 $66.97億・外部売上 $4.06億（6.1%）",
                "text": "ウエハ代工の94%は自社チップ部門への社内販売であり、外部大手から得た売上は4億ドル強にとどまり、巨額の減価償却費を賄えていない。"
              },
              {
                "label": "本社費用と消去を差し引いて営業利益25.22億ドルに着地",
                "value": "全社費用 -$10.58億・社内消去 -$0.70億",
                "text": "全社費用には四半期5.86億ドルの株式報酬とリストラ費用が含まれる。外部大口受注が本格立ち上がりして初めて本業の利益が表面化する。"
              }
            ]
          }
        ]
      },
      ko: {
        "title": "2026년 Q3 무오차 이익 브리지: 본업 +53억 달러 vs 파운드리 -18.5억 달러",
        "stance": "부문 간 내부거래 제거와 본사 미배부 비용을 분리하지 않으면 IDM 2.0의 진짜 장부를 읽을 수 없다",
        "summary": "2026년 Q3 인텔의 연결 매출은 165.13억 달러(전년비 +21%), GAAP 영업이익은 25.22억 달러(OPM 15.3%)다. 6개 사업부 및 조정 항목을 오차 0으로 대사해 보면 본업이 분기 53.24억 달러를 벌어들인 반면, 파운드리 외부 매출은 4.06억 달러(파운드리 매출의 6.1%)에 불과하다는 충격적인 사실이 드러난다.",
        "bridge": {
          "caption": "2026년 Q3 사업부별 영업이익 → 연결 GAAP 영업이익 전체 워터폴 (단위: 억 달러)",
          "steps": [
            {
              "label": "1. DCAI 데이터센터 및 AI",
              "value": 3039,
              "kind": "base",
              "display": "+$30.39억",
              "note": "매출 73.18억 달러(전년비 +78%), OPM 41.5%. Clearwater Forest와 맞춤형 칩이 이익 급증 견인."
            },
            {
              "label": "2. CCPG 클라이언트 및 피지컬 AI",
              "value": 2285,
              "kind": "add",
              "display": "+$22.85억",
              "note": "매출 80.97억 달러(전년비 -5%), OPM 28.2%. 데스크톱 점유율 70%+로 하방 방어."
            },
            {
              "label": "3. All Other (Mobileye / IMS)",
              "value": 179,
              "kind": "add",
              "display": "+$1.79억",
              "note": "매출 6.92억 달러(전년비 -30%는 2025년 Q3 Altera 51% 연결 제외에 따른 효과로 본업 악화 아님)."
            },
            {
              "label": "4. Intel Foundry 웨이퍼 파운드리",
              "value": -1853,
              "kind": "sub",
              "display": "-$18.53억",
              "note": "총매출 66.97억 달러 중 내부 매출 62.91억 달러를 빼면 외부 매출은 4.06억 달러(비중 6.1%)에 불과."
            },
            {
              "label": "5. 본사 미배부 비용 (Unallocated)",
              "value": -1058,
              "kind": "sub",
              "display": "-$10.58억",
              "note": "일괄 계상되는 주식보상비용(SBC, 분기 약 5.86억 달러), 구조조정 비용 및 그룹 공통비."
            },
            {
              "label": "6. 부문 간 내부거래 제거 (Eliminations)",
              "value": -70,
              "kind": "sub",
              "display": "-$7,000만",
              "note": "Foundry가 자사 CCPG/DCAI에 판매한 내부 웨이퍼 매출(-62.91억 달러)과 재고자산 미실현 이익 제거."
            },
            {
              "label": "= 연결 GAAP 영업이익 합계",
              "value": 2522,
              "kind": "total",
              "display": "$25.22억",
              "note": "매출(165.13억 달러)과 영업이익(25.22억 달러, OPM 15.3%) 모두 차액 0으로 정확히 일치."
            }
          ]
        },
        "appendix": {
          "title": "상세 대사: 2026년 Q3 연결 매출 165.13억 달러 무오차 검증 내역",
          "intro": "Intel은 IDM 2.0 내부 파운드리 정산 모델을 채택해 62.91억 달러의 내부 웨이퍼 매출을 제거해야 연결 매출이 산출된다:",
          "items": [
            {
              "label": "DCAI + CCPG + All Other",
              "value": "$161.07억",
              "note": "$73.18억 + $80.97억 + $6.92억"
            },
            {
              "label": "Intel Foundry 외부 매출",
              "value": "+$4.06억",
              "note": "파운드리 총매출 $66.97억 − 내부 매출 제거 $62.91억 (외부 비중 6.1%)"
            },
            {
              "label": "연결 총매출 (전체 대사)",
              "value": "$165.13억",
              "note": "$161.07억 + $4.06억 = $165.13억 (오차 $0)"
            }
          ]
        },
        "footnotes": [
          {
            "id": "1",
            "text": "All Other 전년비 -30%는 2025년 Q3 Altera 지분 51% 연결 제외 영향이며 잔여 사업 부진이 아님."
          },
          {
            "id": "2",
            "text": "본사 미배부 비용(-$10.58억)에는 분기 약 5.86억 달러의 일괄 SBC가 포함됨."
          }
        ],
        "deepDives": [
          {
            "tag": "이익의 진실",
            "prompt": "인텔 본업이 분기에 53.2억 달러나 벌었는데, 왜 최종 영업이익은 25.2억 달러밖에 남지 않았을까?",
            "summary": "핵심 결론: 데이터센터(+30.4억 달러)와 PC 본업(+22.9억 달러)은 여전히 건재하지만, 자사 파운드리가 분기 -18.53억 달러의 대형 적자(외부 고객 매출 비중 6.1%)를 내며 이익의 절반 이상을 갉아먹었기 때문이다.",
            "points": [
              {
                "label": "본업 체력 회복: 데이터센터 분기 매출 78% 급증",
                "value": "DCAI 이익 $30.39억 · PC CCPG 이익 $22.85억",
                "text": "서버 칩과 맞춤형 칩이 데이터센터 OPM을 41.5%까지 끌어올렸고, PC도 데스크톱 점유율 70%+를 방어하며 양대 본업이 53.24억 달러를 합작했다."
              },
              {
                "label": "최대 출혈구: 94%가 내부 거래인 파운드리, 분기 18.5억 달러 적자",
                "value": "파운드리 총매출 $66.97억 · 외부 매출 $4.06억 (6.1%)",
                "text": "웨이퍼 파운드리 매출의 94%가 자사 칩 사업부로 넘어가는 내부 물량이고 외부 고객 매출은 4억 달러 남짓이라 막대한 감가상각비를 감당하지 못한다."
              },
              {
                "label": "본사 비용과 내부 제거를 반영하면 영업이익 25.22억 달러로 귀결",
                "value": "본사 비용 -$10.58억 · 내부 제거 -$0.70억",
                "text": "본사 비용에는 분기당 5.86억 달러의 직원 주식보상과 구조조정 비용이 포함된다. 외부 대형 수주가 본격화되어야 본업 이익이 온전히 드러난다."
              }
            ]
          }
        ]
      },
    },

    // 3. Feishu Rich Sheet: Peer Comp (半导体四巨头全景对标)
    {
      id: "peers",
      released: true,
      layout: "sheet",
      source: "各公司 2026 Q3 财报及 2026-12-01 市场收盘数据",
      zh: {
        title: "半导体四巨头全景对标（多维表）",
        stance: "放进全球四巨头坐标系，才看清英特尔「重资产折价 + 国家主权期权」的真实站位",
        summary:
          "相比轻资产纯设计（AMD / NVIDIA）与垄断纯代工（台积电），英特尔是唯一背负自建晶圆厂重折旧的 IDM 2.0 玩家。短期利润表最难看，但也是唯一具备美国本土埃米级制造主权的筹码。",
        sheet: {
          caption: "全球半导体四大核心标的横向对照（2026 年 12 月初 / Q3 财报）",
          kpis: [
            { label: "INTC 稀释市值", value: "$3,319 亿", note: "收盘价 $62.54 · 53.07 亿股", tone: "neutral" },
            { label: "DCAI 单季增速", value: "+78% 同比", note: "OPM 41.5% 创 15 年新高", tone: "good" },
            { label: "Q3 综合毛利率", value: "43.0%", note: "Q4 指引因内存短缺回落至 ~38%", tone: "warn" },
            { label: "表观 Forward P/E", value: "60x–70x+", note: "被代工亏损严重扭曲分母", tone: "bad" },
          ],
          headers: ["总市值", "Forward P/E", "核心引擎表现", "综合毛利率", "年度 CapEx", "最大结构短板"],
          rows: [
            {
              label: "Intel（INTC）",
              sublabel: "IDM 2.0（设计 + 代工）",
              badge: "高弹性反转",
              tone: "warn",
              cells: [
                "~$3,280–$3,319 亿",
                "~60x–70x+（扭曲）",
                "DCAI $73.2 亿（+78%）",
                "43.0% / 44.1%",
                "$200 亿+（2027 续升）",
                "代工巨亏 + 独立 AI 训练缺位",
              ],
            },
            {
              label: "AMD（AMD）",
              sublabel: "Fabless 纯设计",
              badge: "头号宿敌",
              tone: "info",
              cells: [
                "~$3,000–$3,500 亿",
                "~25x–35x",
                "EPYC Venice 2nm 发布",
                "~50%+",
                "极轻资产",
                "依赖台积电产能 + 软件弱于 CUDA",
              ],
            },
            {
              label: "TSMC（TSM）",
              sublabel: "Pure-Play 纯代工",
              badge: "代工霸主",
              tone: "good",
              cells: [
                "~$1.1–$1.2 万亿",
                "~20x–25x",
                "全球代工份额 71%–72.5%",
                "50%+ 稳态高位",
                "$500 亿+（客户预付覆盖）",
                "地缘集中度 + CoWoS 产能瓶颈",
              ],
            },
            {
              label: "NVIDIA（NVDA）",
              sublabel: "Fabless + CUDA 全栈",
              badge: "AI 帝国",
              tone: "good",
              cells: [
                "~$3.63 万亿",
                "~13x–16x",
                "数据中心 $1,076 亿（+110%）",
                "~70%+ 超级暴利",
                "轻资产设计",
                "云大厂自研 ASIC 分流",
              ],
            },
          ],
          callout: {
            title: "买方对标结论",
            body: "与 AMD 市值相近（约 $3,000–$3,500 亿）但结构完全相反：AMD 赢在轻资产高毛利，却受制于台积电晶圆配额；Intel 输在代工折旧失血，却手握自有 18A 产能冗余，得以在 AI Agent 爆发期接住全行业溢出的服务器 CPU 急单。",
            tone: "info",
          },
        },
      },
      en: {
        title: "Semiconductor Big-4 Peer Comparison",
        stance: "Only inside the Big-4 matrix can you see Intel's heavy-asset discount plus sovereign-manufacturing option",
        summary:
          "Compared to fabless peers (AMD, NVIDIA) and pure-play leader TSMC, Intel carries massive fab depreciation — making its near-term P&L ugly, yet giving it unique US leading-edge capacity.",
        sheet: {
          caption: "Global Semiconductor Big-4 Peer Comp (Early Dec 2026 / Q3 Filings)",
          kpis: [
            { label: "INTC Diluted Mkt Cap", value: "$331.9B", note: "$62.54 · 5.307B diluted shares", tone: "neutral" },
            { label: "DCAI Q3 Growth", value: "+78% YoY", note: "41.5% OPM, 15-yr high", tone: "good" },
            { label: "Q3 Gross Margin", value: "43.0%", note: "Q4 guided ~38% on memory crunch", tone: "warn" },
            { label: "Headline Fwd P/E", value: "60x–70x+", note: "Severely distorted by Foundry loss", tone: "bad" },
          ],
          headers: ["Market Cap", "Fwd P/E", "Core Engine", "Gross Margin", "Annual CapEx", "Key Structural Flaw"],
          rows: [
            {
              label: "Intel (INTC)",
              sublabel: "IDM 2.0 (Design + Fab)",
              badge: "Turnaround",
              tone: "warn",
              cells: [
                "~$328B–$332B",
                "~60x–70x+ (distorted)",
                "DCAI $7.32B (+78%)",
                "43.0% / 44.1%",
                "$20B+ (rising in 2027)",
                "Foundry losses + no top AI training GPU",
              ],
            },
            {
              label: "AMD (AMD)",
              sublabel: "Fabless Design",
              badge: "Key Rival",
              tone: "info",
              cells: [
                "~$300B–$350B",
                "~25x–35x",
                "EPYC Venice 2nm launch",
                "~50%+",
                "Asset-light",
                "TSMC allocation cap + weaker than CUDA",
              ],
            },
            {
              label: "TSMC (TSM)",
              sublabel: "Pure-Play Foundry",
              badge: "Fab King",
              tone: "good",
              cells: [
                "~$1.1T–$1.2T",
                "~20x–25x",
                "71%–72.5% global share",
                "50%+ steady",
                "$50B+ (prepayment-backed)",
                "Geopolitical concentration + CoWoS cap",
              ],
            },
            {
              label: "NVIDIA (NVDA)",
              sublabel: "Fabless + CUDA Stack",
              badge: "AI Giant",
              tone: "good",
              cells: [
                "~$3.63T",
                "~13x–16x",
                "Data Center $107.6B (+110%)",
                "~70%+ super-margin",
                "Asset-light",
                "Hyperscaler custom ASICs (TPU/Trainium)",
              ],
            },
          ],
          callout: {
            title: "Buy-Side Takeaway",
            body: "Intel trades near AMD's market cap (~$300B–$350B) with the exact opposite profile: AMD enjoys asset-light margins but hits TSMC wafer caps, whereas Intel bleeds fab depreciation yet owns surplus 18A capacity to catch overflow AI Agent CPU orders.",
            tone: "info",
          },
        },
      },
      ja: {
        "title": "半導体4大巨頭の全方位比較（マルチディメンション表）",
        "stance": "世界4強の座標系に並べて初めて、インテルの「重資産ディスカウント＋国家主権オプション」の立ち位置が見える",
        "summary": "軽資産のファブレス（AMD / NVIDIA）や独占専業ファウンドリ（TSMC）と異なり、インテルは自前工場の巨額減価償却を背負う唯一のIDM 2.0プレイヤーである。目先の損益計算書は最も見栄えが悪いが、米国本土におけるオングストローム級製造主権を握る唯一の切り札でもある。",
        "sheet": {
          "caption": "世界半導体コア4銘柄の横並び比較（2026年12月初旬 / Q3決算ベース）",
          "kpis": [
            {
              "label": "INTC 希薄化後時価総額",
              "value": "$3,319億",
              "note": "終値 $62.54・希薄化後53.07億株",
              "tone": "neutral"
            },
            {
              "label": "DCAI 四半期成長率",
              "value": "前年比 +78%",
              "note": "営業利益率41.5%は15年ぶり高水準",
              "tone": "good"
            },
            {
              "label": "Q3 連結粗利率",
              "value": "43.0%",
              "note": "Q4ガイダンスはメモリ不足で約38%へ低下",
              "tone": "warn"
            },
            {
              "label": "表面予想PER",
              "value": "60x–70x+",
              "note": "ファウンドリ赤字で分母が大きく歪む",
              "tone": "bad"
            }
          ],
          "headers": [
            "時価総額",
            "予想PER",
            "中核エンジンの業績",
            "連結粗利率",
            "年間CapEx",
            "最大の構造的弱点"
          ],
          "rows": [
            {
              "label": "Intel（INTC）",
              "sublabel": "IDM 2.0（設計＋ファウンドリ）",
              "badge": "高弾力ターンアラウンド",
              "tone": "warn",
              "cells": [
                "約$3,280–$3,319億",
                "約60x–70x+（歪みあり）",
                "DCAI $73.2億（+78%）",
                "43.0% / 44.1%",
                "$200億超（2027年さらに増加）",
                "ファウンドリ巨額赤字＋独自AI学習GPU不在"
              ]
            },
            {
              "label": "AMD（AMD）",
              "sublabel": "ファブレス専業設計",
              "badge": "最大の宿敵",
              "tone": "info",
              "cells": [
                "約$3,000–$3,500億",
                "約25x–35x",
                "EPYC Venice 2nm発表",
                "約50%超",
                "極めて軽資産",
                "TSMCキャパ依存＋CUDA対比のソフト弱さ"
              ]
            },
            {
              "label": "TSMC（TSM）",
              "sublabel": "専業ファウンドリ",
              "badge": "代工覇者",
              "tone": "good",
              "cells": [
                "約$1.1–$1.2兆",
                "約20x–25x",
                "世界ファウンドリシェア71%–72.5%",
                "50%超の安定高水準",
                "$500億超（顧客前受金でカバー）",
                "地政学集中リスク＋CoWoS供給制約"
              ]
            },
            {
              "label": "NVIDIA（NVDA）",
              "sublabel": "ファブレス＋CUDAフルスタック",
              "badge": "AI帝国",
              "tone": "good",
              "cells": [
                "約$3.63兆",
                "約13x–16x",
                "データセンター $1,076億（+110%）",
                "約70%超の超高収益",
                "軽資産設計",
                "クラウド大手の自社ASICによる分散"
              ]
            }
          ],
          "callout": {
            "title": "バイサイド比較結論",
            "body": "時価総額はAMD（約3,000〜3,500億ドル）と同水準だが構造は真逆である。AMDは軽資産・高粗利で勝る一方、TSMCのウエハ割当上限に縛られる。Intelは工場償却で出血しつつも自社の18A余剰能力を握り、AIエージェント爆発期における業界全体のサーバーCPU急ぎ需要を受け止められている。",
            "tone": "info"
          }
        }
      },
      ko: {
        "title": "글로벌 반도체 4대 거두 전방위 비교",
        "stance": "글로벌 4강 좌표계에 올려놓아야 인텔의 「중자산 할인 + 국가 주권 옵션」이라는 진짜 위치가 보인다",
        "summary": "경자산 팹리스(AMD / NVIDIA)나 독점 순수 파운드리(TSMC)와 달리 인텔은 자가 팹 감가상각 부담을 떠안은 유일한 IDM 2.0 플레이어다. 단기 손익계산서는 가장 초라하지만, 미국 본토 옹스트롬급 제조 주권을 보유한 유일한 카드이기도 하다.",
        "sheet": {
          "caption": "글로벌 반도체 핵심 4개 종목 횡적 비교 (2026년 12월 초 / Q3 실적 기준)",
          "kpis": [
            {
              "label": "INTC 희석 시가총액",
              "value": "$3,319억",
              "note": "종가 $62.54 · 희석 주식수 53.07억 주",
              "tone": "neutral"
            },
            {
              "label": "DCAI 분기 성장률",
              "value": "전년비 +78%",
              "note": "OPM 41.5%로 15년 최고치",
              "tone": "good"
            },
            {
              "label": "Q3 연결 매출총이익률",
              "value": "43.0%",
              "note": "Q4 가이던스는 메모리 부족으로 ~38% 하락",
              "tone": "warn"
            },
            {
              "label": "표면 Forward PER",
              "value": "60x–70x+",
              "note": "파운드리 적자로 분모 심각 왜곡",
              "tone": "bad"
            }
          ],
          "headers": [
            "시가총액",
            "Forward PER",
            "핵심 엔진 실적",
            "연결 매출총이익률",
            "연간 CapEx",
            "최대 구조적 약점"
          ],
          "rows": [
            {
              "label": "Intel (INTC)",
              "sublabel": "IDM 2.0 (설계 + 파운드리)",
              "badge": "고탄력 턴어라운드",
              "tone": "warn",
              "cells": [
                "~$3,280–$3,319억",
                "~60x–70x+ (왜곡)",
                "DCAI $73.2억 (+78%)",
                "43.0% / 44.1%",
                "$200억+ (2027년 추가 상승)",
                "파운드리 대형 적자 + 독자 AI 학습 GPU 부재"
              ]
            },
            {
              "label": "AMD (AMD)",
              "sublabel": "Fabless 순수 설계",
              "badge": "핵심 라이벌",
              "tone": "info",
              "cells": [
                "~$3,000–$3,500억",
                "~25x–35x",
                "EPYC Venice 2nm 출시",
                "~50%+",
                "극경자산",
                "TSMC 생산능력 의존 + CUDA 대비 SW 열위"
              ]
            },
            {
              "label": "TSMC (TSM)",
              "sublabel": "Pure-Play 순수 파운드리",
              "badge": "파운드리 패권",
              "tone": "good",
              "cells": [
                "~$1.1–$1.2조",
                "~20x–25x",
                "글로벌 파운드리 점유율 71%–72.5%",
                "50%+ 안정적 고마진",
                "$500억+ (고객 선수금 충당)",
                "지정학 집중도 + CoWoS 캐파 병목"
              ]
            },
            {
              "label": "NVIDIA (NVDA)",
              "sublabel": "Fabless + CUDA 풀스택",
              "badge": "AI 제국",
              "tone": "good",
              "cells": [
                "~$3.63조",
                "~13x–16x",
                "데이터센터 $1,076억 (+110%)",
                "~70%+ 초고마진",
                "경자산 설계",
                "빅테크 자체 ASIC 분산 리스크"
              ]
            }
          ],
          "callout": {
            "title": "바이사이드 비교 결론",
            "body": "AMD와 시가총액(약 3,000~3,500억 달러)은 비슷하지만 구조는 정반대다. AMD는 경자산 고마진이지만 TSMC 웨이퍼 할당량에 막혀 있는 반면, Intel은 파운드리 감가상각 출혈을 감수하되 자체 18A 여유 캐파를 쥐고 AI 에이전트 폭발기의 서버 CPU 긴급 낙수 물량을 흡수하고 있다.",
            "tone": "info"
          }
        }
      },
    },

    // 4. Thesis: Governance, CEO Lip-Bu Tan, 17.1% Dilution & Bipartisan Politics
    {
      id: "governance",
      released: true,
      layout: "thesis",
      source: "Intel 2026 Q3 10-Q；DEF 14A；SEC 内部人交易申报（2026-08 / 2026-11）",
      zh: {
        title: "陈立武救火、17% 股本稀释与两党护身符",
        stance: "前三任分别死于工艺激进、财务短视与资本失控；陈立武用外部组局稳住生死线，代价是外部股东承受先稀释阵痛",
        summary:
          "2025 年 3 月出任 CEO 的陈立武（前 Cadence CEO、华登国际创始人）彻底终结了英特尔闭门造车的傲慢文化：砍掉德国/波兰建厂、出售 Altera 51%、撬动美国政府与 NVIDIA 入股；但总股本一年暴增 17.1%，且必须在 2029 后特朗普时代守住跨党派底线。",
        points: [
          {
            judge: "陈立武的四大稀缺优势：懂客户、会组局、有纪律、掏真金",
            contrast: {
              left: "前任 2024 Q3",
              leftLabel: "盲目建厂单季巨亏 $166 亿",
              right: "陈立武增持 ~$2,000 万",
              rightLabel: "2026.08 + 11 月暴跌后两度自掏腰包",
            },
            anchor: "掌舵 Cadence 12 年服务全行业 Fabless 巨头，上任即果断取消德国/波兰厂、空降制造与封装大将，并撬动美国政府 $89 亿 + NVIDIA $50 亿入股。",
            so: "局限在于其非一线 Fab 制造出身（且已 67 岁），14A 良率极度依赖制造团队执行，且 10 月暴跌后的集体诉讼考验预期管理。",
          },
          {
            judge: "真实股本稀释账：保命的代价是总股本一年暴增 +17.1%",
            contrast: {
              left: "45.31 亿股",
              leftLabel: "2025 Q3 稀释后总股本",
              right: "53.07 亿股",
              rightLabel: "2026 Q3 稀释后总股本（+17.1%）",
            },
            anchor: "增量来自美国政府 4.333 亿股（$20.47）、NVIDIA ~2.148 亿股（$23.28）、2026 Q3 $230 亿公开发行及每季约 $5.86 亿 SBC。",
            so: "当前零分红、零回购；任何 2028E 盈利测算都必须用 54 亿稀释股本做分母，绝不能沿用旧股本虚高 EPS。",
          },
          {
            judge: "后特朗普时代（2029+）两党风险：监管会加码，但本土制造是跨党派共识",
            anchor: "民主党并非铁板一块：进步派（Sanders）赞同联邦持股，劳工派（Warren）批评特朗普版拿掉了工会/禁裁员/禁回购护栏。",
            so: "俄勒冈（蓝）、新墨西哥（蓝）、亚利桑那（摇摆）、俄亥俄（红）全覆盖的选票地理 + 五角大楼 $32 亿安全飞地，是 Intel 穿越红蓝政权更迭的终极护身符。",
          },
        ],
      
        deepDives: [
          {
            "tag": "救火与稀释",
            "prompt": "新 CEO 陈立武拉来美国政府和英伟达入股，普通股东付出了什么代价？",
            "summary": "核心结论：陈立武砍掉盲目建厂、拉来 $139 亿战略救命钱稳住了生死线，但代价是一年总股本暴增 +17.1%（45.3 亿 → 53.1 亿股），老股东先扛稀释阵痛。",
            "points": [
              {
                "label": "果断止血：砍欧洲建厂 + 卖 Altera + 自掏腰包增持",
                "value": "政府入股 $89 亿 · 英伟达入股 $50 亿",
                "text": "陈立武终结了前任盲目扩产单季亏 $166 亿的噩梦，还两度自掏约 $2,000 万买自家股票表决心。"
              },
              {
                "label": "真金白银的代价：零分红零回购 + 股本暴增 17%",
                "value": "稀释总股本 45.31 亿 → 53.07 亿股",
                "text": "美国政府、英伟达低价入股叠加 $230 亿公开发行和股票奖金，以后算 2028 年每股收益必须用 54 亿股做分母。"
              },
              {
                "label": "红蓝两党护身符：本土芯片制造不会因换届中断",
                "value": "覆盖蓝/摇摆/红四州 + 五角大楼 $32 亿订单",
                "text": "英特尔工厂横跨俄勒冈、新墨西哥、亚利桑那和俄亥俄四州，本土制造底线是美国跨党派共识。"
              }
            ]
          }
        ],
      },
      en: {
        title: "Lip-Bu Tan, 17.1% Share Dilution & Bipartisan Shield",
        stance: "Past CEOs failed on node arrogance, financial myopia, and CapEx chaos; Tan stabilized survival at the cost of heavy equity dilution",
        summary:
          "Appointed in March 2025, former Cadence CEO Lip-Bu Tan cancelled Germany/Poland fabs, sold 51% of Altera, and brought in the US government and NVIDIA — but diluted share count surged +17.1% YoY.",
        points: [
          {
            judge: "Tan's four edge pillars: fabless DNA, deal-making, CapEx discipline, skin in the game",
            contrast: {
              left: "Q3 2024",
              leftLabel: "-$16.6B quarterly loss under prior CapEx spree",
              right: "~$20M Insider Buy",
              rightLabel: "Tan bought stock in Aug & after Nov 2026 crash",
            },
            anchor: "12 years running Cadence cured Intel's IDM arrogance; he cancelled Magdeburg/Poland fabs and secured $8.9B US Gov + $5B NVIDIA capital.",
            so: "Key watchpoints: non-fab background (age 67 requires succession planning) and class-action lawsuits following the Oct 2026 crash.",
          },
          {
            judge: "True dilution ledger: survival expanded diluted shares by +17.1% YoY",
            contrast: {
              left: "4.531B shares",
              leftLabel: "Q3 2025 diluted share count",
              right: "5.307B shares",
              rightLabel: "Q3 2026 diluted share count (+17.1%)",
            },
            anchor: "Driven by 433.3M US Gov shares ($20.47), ~214.8M NVIDIA shares ($23.28), Q3 2026 $23B public equity offering, and ~$586M/qtr SBC.",
            so: "Zero dividends, zero buybacks; 2028E EPS models must use ~5.4B diluted shares as the denominator.",
          },
          {
            judge: "Post-Trump (2029+) politics: tighter labor/buyback guardrails, not destruction",
            anchor: "Democrats are split: progressives (Sanders) back federal equity, while labor hawks (Warren) push to restore union/anti-layoff CHIPS guardrails.",
            so: "Fabs spanning Oregon (blue), New Mexico (blue), Arizona (swing), and Ohio (red) plus $3.2B Pentagon Secure Enclave create a bipartisan political shield.",
          },
        ],
      },
      ja: {
        "title": "リップブー・タンの危機対応、17%株式希薄化と超党派の護符",
        "stance": "歴代3代のCEOはプロセス過信・財務近視眼・資本暴走で躓いた。タン氏は外部連合の組成で存続ラインを守ったが、既存株主は希薄化の痛みを先に背負った",
        "summary": "2025年3月にCEOへ就任したリップブー・タン氏（元Cadence CEO、Walden International創業者）は、ドイツ・ポーランド工場の中止、Altera 51%売却、米政府とNVIDIAの出資誘致により内向きの傲慢文化を一掃した。一方、発行済株式数は1年で17.1%急増し、2029年以降のポスト・トランプ時代に向けて超党派の防波堤維持が問われる。",
        "points": [
          {
            "judge": "タン氏の4つの希少な強み：顧客理解・ディール組成・資本規律・自腹での買い増し",
            "contrast": {
              "left": "前任体制 2024年Q3",
              "leftLabel": "無謀な工場投資で単季166億ドルの巨額赤字",
              "right": "タン氏自社株買い増し 約2,000万ドル",
              "rightLabel": "2026年8月と11月急落後に2度自腹購入"
            },
            "anchor": "Cadenceを12年間率いてファブレス大手全員に仕えた経験から、就任直後に独・波工場を中止し製造・パッケージングの要人を招聘、米政府89億ドル＋NVIDIA 50億ドルの資本を引き出した。",
            "so": "課題は最前線のファブ製造出身ではない点（現在67歳で後継計画も必須）にあり、14A歩留まりは製造陣の実行力に大きく依存するほか、10月急落後の集団訴訟も市場期待管理の試金石となる。"
          },
          {
            "judge": "真の株式希薄化コスト：生き残りの代償として希薄化後株式数が1年で+17.1%膨張",
            "contrast": {
              "left": "45.31億株",
              "leftLabel": "2025年Q3 希薄化後株式数",
              "right": "53.07億株",
              "rightLabel": "2026年Q3 希薄化後株式数（+17.1%）"
            },
            "anchor": "増加の内訳は米政府向け4.333億株（20.47ドル）、NVIDIA向け約2.148億株（23.28ドル）、2026年Q3の230億ドル公募増資、および四半期約5.86億ドルのSBC。",
            "so": "現在は無配・自社株買いゼロ。2028年予想EPSの試算はすべて希薄化後54億株を分母に置くべきであり、旧株数ベースでEPSを過大評価してはならない。"
          },
          {
            "judge": "ポスト・トランプ時代（2029年以降）の政治リスク：規制は強まっても米国本土製造は超党派の合意",
            "anchor": "民主党内でも立場は分かれ、革新派（サンダース氏）は連邦出資を支持する一方、労働派（ウォーレン氏）は組合・解雇禁止・自社株買い制限条項の復活を求めている。",
            "so": "オレゴン（青）・ニューメキシコ（青）・アリゾナ（激戦）・オハイオ（赤）を網羅する選挙区配置と国防総省32億ドルのセキュア・エンクレーブ契約が、政権交代を乗り越える最強の護符となる。"
          }
        ],
        "deepDives": [
          {
            "tag": "救済と希薄化",
            "prompt": "新CEOリップブー・タンが米政府とNVIDIAから出資を引き出した裏で、一般株主は何を支払ったのか？",
            "summary": "核心結論：タン氏は無謀な工場建設を止め、139億ドルの戦略資金を呼び込んで存続ラインを守り抜いたが、代償として1年間で総株式数が+17.1%（45.3億→53.1億株）急増し、既存株主が先に希薄化の痛みを背負った。",
            "points": [
              {
                "label": "果断な止血：欧州工場中止＋Altera売却＋自腹での自社株買い",
                "value": "米政府出資 $89億・NVIDIA出資 $50億",
                "text": "前任期の無謀な拡張による単季166億ドル赤字の悪夢を断ち切り、自らも約2,000万ドルを投じて自社株を2度買い増した。"
              },
              {
                "label": "現金の代償：無配・自社株買いゼロ＋株数17%急増",
                "value": "希薄化後株式数 45.31億 → 53.07億株",
                "text": "米政府・NVIDIAの割安出資に230億ドルの公募増資と株式報酬が重なり、2028年EPSは必ず54億株を分母として計算する必要がある。"
              },
              {
                "label": "二大政党の安全網：本土半導体製造は政権交代でも止まらない",
                "value": "青・激戦・赤の4州に工場＋国防総省 $32億案件",
                "text": "オレゴン・ニューメキシコ・アリゾナ・オハイオの4州にまたがる雇用と安全保障基盤により、米国本土製造の維持は超党派のコンセンサスとなっている。"
              }
            ]
          }
        ]
      },
      ko: {
        "title": "립부 탄의 구원투수 등판, 17% 지분 희석과 초당적 방패",
        "stance": "전임 CEO 3명은 공정 과신·재무 근시안·자본 통제 불능으로 무너졌다. 립부 탄은 외부 연합으로 생존선을 지켰지만 주주들은 선제적 희석의 고통을 감수했다",
        "summary": "2025년 3월 CEO에 취임한 립부 탄(전 Cadence CEO, Walden International 창업자)은 독일·폴란드 팹 취소, Altera 51% 매각, 미국 정부와 NVIDIA 지분 유치로 폐쇄적 오만 문화를 끝냈다. 다만 1년 만에 희석 주식수가 17.1% 급증했고, 2029년 포스트 트럼프 시대에도 초당적 지지선을 지켜야 한다.",
        "points": [
          {
            "judge": "립부 탄의 4대 희소 강점: 고객 이해·딜 메이킹·자본 규율·자비 매입",
            "contrast": {
              "left": "전임 체제 2024년 Q3",
              "leftLabel": "무모한 증설로 분기 166억 달러 초대형 적자",
              "right": "립부 탄 자사주 매입 ~$2,000만",
              "rightLabel": "2026년 8월과 11월 급락 직후 두 차례 자비 매수"
            },
            "anchor": "Cadence를 12년간 이끌며 글로벌 팹리스 거물들을 상대했고, 취임 즉시 독일·폴란드 공장을 철회하고 제조·패키징 핵심 인사를 영입했으며 미국 정부 89억 달러 + NVIDIA 50억 달러 투자를 성사시켰다.",
            "so": "한계는 최전선 팹 제조 출신이 아니라는 점(67세로 후계 구도 필요)이며, 14A 수율은 제조 팀 실행력에 크게 의존하고 10월 폭락 이후 집단소송도 기대 관리 시험대다."
          },
          {
            "judge": "실제 지분 희석 장부: 생존의 대가로 1년 만에 희석 주식수 +17.1% 급증",
            "contrast": {
              "left": "45.31억 주",
              "leftLabel": "2025년 Q3 희석 주식수",
              "right": "53.07억 주",
              "rightLabel": "2026년 Q3 희석 주식수 (+17.1%)"
            },
            "anchor": "미국 정부 4.333억 주($20.47), NVIDIA 약 2.148억 주($23.28), 2026년 Q3 230억 달러 공모 증자 및 분기 약 5.86억 달러 SBC가 누적된 결과다.",
            "so": "현재 배당·자사주 매입 모두 제로. 모든 2028E EPS 추정은 54억 희석 주식수를 분모로 사용해야 하며 과거 주식수로 EPS를 부풀려서는 안 된다."
          },
          {
            "judge": "포스트 트럼프(2029+) 양당 리스크: 규제는 강화되겠지만 본토 제조는 초당적 합의",
            "anchor": "민주당도 단일 대오가 아니다. 진보파(샌더스)는 연방 지분 참여에 찬성하고, 노동파(워런)는 노조·해고 금지·자사주 매입 제한 가드레일 복원을 요구한다.",
            "so": "오리건(민주)·뉴멕시코(민주)·애리조나(경합)·오하이오(공화) 4개 주를 아우르는 공장 분포와 미 국방부 32억 달러 시큐어 엔클레이브 계약이 정권 교체를 견디는 궁극의 방패다."
          }
        ],
        "deepDives": [
          {
            "tag": "구원과 희석",
            "prompt": "새 CEO 립부 탄이 미국 정부와 엔비디아 투자를 끌어온 대가로 일반 주주는 무엇을 치렀는가?",
            "summary": "핵심 결론: 립부 탄은 무모한 팹 건설을 중단하고 139억 달러의 전략적 구원 자금을 유치해 생존선을 지켰지만, 1년 만에 총주식수가 +17.1%(45.3억 → 53.1억 주) 급증하며 기존 주주들이 먼저 희석의 고통을 떠안았다.",
            "points": [
              {
                "label": "과감한 지혈: 유럽 공장 철회 + Altera 매각 + 자비 자사주 매입",
                "value": "정부 투자 $89억 · 엔비디아 투자 $50억",
                "text": "전임자의 무리한 증설로 분기 166억 달러 적자를 낸 악몽을 끝냈고, 본인도 두 차례에 걸쳐 약 2,000만 달러 규모 자사주를 직접 매입했다."
              },
              {
                "label": "현금의 대가: 무배당·무자사주 + 주식수 17% 급증",
                "value": "희석 주식수 45.31억 → 53.07억 주",
                "text": "미국 정부·엔비디아 저가 지분 발행에 230억 달러 공모 증자와 주식보상이 겹쳐, 2028년 EPS 계산 시 반드시 54억 주를 분모로 써야 한다."
              },
              {
                "label": "양당 초당적 방패: 정권이 바뀌어도 미국 본토 칩 제조는 중단 불가",
                "value": "민주·경합·공화 4개 주 공장 + 국방부 $32억 수주",
                "text": "인텔 공장이 오리건·뉴멕시코·애리조나·오하이오에 걸쳐 있어 본토 반도체 제조 수호는 미국 초당적 합의 영역이다."
              }
            ]
          }
        ]
      },
    },

    // 5. Mermaid Flowchart: 18A/14A vs TSMC N2/A16/A14
    {
      id: "nodes",
      released: true,
      layout: "mermaid",
      source: "Intel Foundry 技术路线图；TSMC 公开制程披露；半导体行业基准研究（2026）",
      zh: {
        title: "埃米制程双轨流程图：Intel vs. TSMC 豪赌分叉",
        stance: "同样迈向 GAA 与背面供电，Intel 激进押注 High-NA EUV 弯道超车，台积电死守 Low-NA 经济性与良率",
        summary:
          "把光刻机想象成修路用的盾构机：台积电用成熟旧机型反复精雕（多重曝光），稳赚 50%+ 毛利；英特尔首日押注单台数亿美元的最新 High-NA EUV，试图用设备代差把 14A 综合 PPA 追平至台积电 A14 的 5% 误差带内。",
        mermaid: {
          title: "2nm 以下前道制程 + 先进封装双轨演进（2025–2028）",
          caption: "Intel 激进押注 High-NA EUV 与背面供电抢跑；台积电死守 0.33 NA 良率与 50%+ 毛利，CoWoS 产能溢出给 Intel EMIB-T 留出切入缝隙",
          code: `flowchart LR
  I1["<b>Intel 18A</b><br/>背面供电抢跑"] --> G(["<b>2027 Q1</b><br/>14A PDK 考核"])
  G -->|"拿下外部大单"| I3["<b>2028 · 14A High-NA</b><br/>PPA 追平 A14 (±5%)"]
  G -->|"客户爽约"| RISK["<b>重资产折旧反噬</b><br/>缩减 Foundry 投入"]
  T1["<b>TSMC N2 → A16 → A14</b><br/>0.33 NA 稳守 50%+ 毛利"] -.->|"CoWoS 产能溢出"| PKG["<b>EMIB-T 封装</b><br/>切入微软/AWS"]
  I3 --> PKG

  class I1,I3 core
  class G,PKG growth
  class T1 capital
  class RISK risk`,
          callout: {
            title: "隐藏的第四战场：EMIB-T 封装 + 硅光 CPO + 玻璃基板",
            body: "前道晶圆要等 2028 才见分晓，但后端封装现在就能变现：Intel EMIB-T 跳过昂贵整片硅中介层（CoWoS-S），把微型硅桥直接埋进有机基板，成本更低且缓解大尺寸翘曲，成为切入微软/Google/AWS 的最快敲门砖。",
            tone: "tip",
          },
        },
      
        deepDives: [
          {
            "tag": "制程豪赌",
            "prompt": "英特尔死磕 18A 和 14A 押注最贵光刻机，跟台积电的路线到底差在哪？",
            "summary": "核心结论：台积电用成熟旧光刻机稳守 50%+ 高毛利，英特尔豪赌单台数亿美元的 High-NA 新光刻机想在 14A 弯道超车——成则翻身，败则被巨额折旧反噬。",
            "points": [
              {
                "label": "前道生死线：2027 Q1 14A 工艺考核定胜负",
                "value": "目标 2028 年 14A 追平台积电 A14（±5%）",
                "text": "如果 2027 年一季度 14A 工艺包能顺利拿下苹果、英伟达或云巨头外部大单，豪赌就成了；一旦客户爽约，重资产折旧会直接反噬。"
              },
              {
                "label": "最快变现的第四战场：EMIB-T 先进封装抢溢单",
                "value": "跳过昂贵整片硅中介层，成本更低",
                "text": "台积电 CoWoS 封装严重排队，英特尔用微型硅桥封装（EMIB-T）切入微软、谷歌和亚马逊的溢出单，是 2028 前最先能赚真钱的敲门砖。"
              }
            ]
          }
        ],
      },
      en: {
        title: "Angstrom-Era Flowchart: Intel vs. TSMC Divergence",
        stance: "Both adopt GAA & backside power, but Intel bets aggressively on High-NA EUV while TSMC sticks to Low-NA economics",
        summary:
          "TSMC uses proven Low-NA multi-patterning to protect 50%+ margins; Intel bets on Day-1 High-NA EUV at 14A to close the PPA gap within ~5% of TSMC A14 while monetizing EMIB-T packaging first.",
        mermaid: {
          title: "Sub-2nm Logic & Advanced Packaging Dual-Track Flowchart (2025–2028)",
          caption: "Intel bets on first-to-market PowerVia and Day-1 High-NA EUV; TSMC defends Low-NA yields and 50%+ margins while CoWoS tightness creates an EMIB-T packaging wedge",
          code: `flowchart LR
  I1["<b>Intel 18A</b><br/>BSPDN Lead"] --> G(["<b>Q1 2027</b><br/>14A PDK Gate"])
  G -->|"External Wins"| I3["<b>2028 · 14A High-NA</b><br/>PPA ~5% of A14"]
  G -->|"No Anchor Order"| RISK["<b>Depreciation Drag</b><br/>CapEx Retrench"]
  T1["<b>TSMC N2 → A16 → A14</b><br/>0.33 NA · 50%+ GM"] -.->|"CoWoS Overflow"| PKG["<b>EMIB-T Packaging</b><br/>Azure / AWS Wedge"]
  I3 --> PKG

  class I1,I3 core
  class G,PKG growth
  class T1 capital
  class RISK risk`,
          callout: {
            title: "Fastest Monetization Wedge: EMIB-T Packaging",
            body: "Leading-edge wafers take until 2028, but EMIB-T skips full-silicon interposers (CoWoS-S) by embedding tiny silicon bridges into organic substrates — cutting BOM cost and winning Microsoft Azure right now.",
            tone: "tip",
          },
        },
      },
      ja: {
        "title": "オングストローム世代の複線フローチャート：Intel vs TSMC の賭けの分岐",
        "stance": "同じくGAAと裏面電源供給へ向かう中、IntelはHigh-NA EUVで逆転を狙い、TSMCはLow-NAの経済性と歩留まりを死守する",
        "summary": "露光装置をトンネル掘削機に例えれば、TSMCは成熟した既存機で精緻に掘り進めて（マルチパターニング）50%超の粗利率を堅守する。一方インテルは1台数億ドルの最新High-NA EUVを初日から投入し、装置の世代差で14Aの総合PPAをTSMC A14の誤差5%圏内へ追い上げる勝負に出ている。",
        "mermaid": {
          "title": "2nm未満の前工程ロジック＋先端パッケージング複線進化（2025〜2028）",
          "caption": "IntelはHigh-NA EUVと裏面電源供給で先行賭け。TSMCは0.33 NAの歩留まりと50%超粗利を守りつつ、CoWoS供給逼迫がIntel EMIB-Tの突破口を生む",
          "code": "flowchart LR\n  I1[\"<b>Intel 18A</b><br/>裏面電源供給で先行\"] --> G([\"<b>2027 Q1</b><br/>14A PDK 関門\"])\n  G -->|\"外部大型受注\"| I3[\"<b>2028・14A High-NA</b><br/>PPAはA14比 ±5%圏\"]\n  G -->|\"顧客獲得不発\"| RISK[\"<b>重資産償却の反動</b><br/>Foundry投資縮小\"]\n  T1[\"<b>TSMC N2 → A16 → A14</b><br/>0.33 NA・粗利50%超死守\"] -.->|\"CoWoS供給溢れ\"| PKG[\"<b>EMIB-T パッケージ</b><br/>Azure / AWSへ食い込む\"]\n  I3 --> PKG\n\n  class I1,I3 core\n  class G,PKG growth\n  class T1 capital\n  class RISK risk",
          "callout": {
            "title": "隠れた第4戦場：EMIB-Tパッケージング＋光電融合CPO＋ガラス基板",
            "body": "前工程ウエハの勝敗は2028年まで待たねばならないが、後工程パッケージングは今すぐ収益化できる。Intel EMIB-Tは高価な全面シリコンインターポーザー（CoWoS-S）を省き、微小シリコンブリッジを有機基板に埋め込むことでコストを下げ大型チップの反りも抑制し、Microsoft / Google / AWSへの最速の突破口となっている。",
            "tone": "tip"
          }
        },
        "deepDives": [
          {
            "tag": "微細化の賭け",
            "prompt": "インテルが18Aと14Aで超高額な最新露光装置に賭ける戦略は、TSMCとどこが違うのか？",
            "summary": "核心結論：TSMCは成熟した従来型露光装置で50%超の高粗利を確実に守るのに対し、インテルは1台数億ドルのHigh-NA最新機を14Aに投入して逆転を狙う——成功すれば復活、失敗すれば巨額償却が直撃する。",
            "points": [
              {
                "label": "前工程の生死線：2027年Q1の14A PDK審査が分水嶺",
                "value": "目標は2028年に14AでTSMC A14比±5%へ肉薄",
                "text": "2027年Q1の14Aプロセス設計キットでApple・NVIDIA・クラウド大手から外部大型受注を取れれば賭けは成功。顧客が乗らなければ重資産償却の反動が直撃する。"
              },
              {
                "label": "最速収益化の第4戦場：EMIB-T先端パッケージで溢れ需要を獲得",
                "value": "高価な全面シリコンインターポーザー不要で低コスト",
                "text": "TSMCのCoWoSが行列状態の中、インテルは微小シリコンブリッジのEMIB-TでMicrosoft・Google・AWSの溢れ需要を取り込み、2028年より先に現金を稼ぐ突破口にしている。"
              }
            ]
          }
        ]
      },
      ko: {
        "title": "옹스트롬 공정 투트랙 플로우차트: Intel vs TSMC 승부수의 분기",
        "stance": "같은 GAA와 후면 전력공급으로 가면서도 Intel은 High-NA EUV로 추월을 노리고, TSMC는 Low-NA 경제성과 수율을 사수한다",
        "summary": "노광장비를 터널 굴착기에 비유하면, TSMC는 검증된 기존 장비로 정밀하게 다중 노광해 50%+ 마진을 지킨다. 반면 인텔은 대당 수억 달러짜리 최신 High-NA EUV를 첫날부터 투입해 장비 세대 차로 14A 종합 PPA를 TSMC A14의 ±5% 오차 범위까지 따라잡는 승부수를 던졌다.",
        "mermaid": {
          "title": "2nm 이하 전공정 로직 + 첨단 패키징 투트랙 진화 (2025–2028)",
          "caption": "Intel은 High-NA EUV와 후면 전력공급으로 선제 승부; TSMC는 0.33 NA 수율과 50%+ 마진을 사수하는 사이 CoWoS 병목이 Intel EMIB-T에 진입 틈새를 제공",
          "code": "flowchart LR\n  I1[\"<b>Intel 18A</b><br/>후면전력 선제 도입\"] --> G([\"<b>2027 Q1</b><br/>14A PDK 관문\"])\n  G -->|\"외부 대형 수주\"| I3[\"<b>2028 · 14A High-NA</b><br/>PPA A14 대비 ±5%\"]\n  G -->|\"고객 이탈\"| RISK[\"<b>중자산 상각 역풍</b><br/>Foundry 투자 축소\"]\n  T1[\"<b>TSMC N2 → A16 → A14</b><br/>0.33 NA · 마진 50%+ 사수\"] -.->|\"CoWoS 낙수 물량\"| PKG[\"<b>EMIB-T 패키징</b><br/>Azure / AWS 진입\"]\n  I3 --> PKG\n\n  class I1,I3 core\n  class G,PKG growth\n  class T1 capital\n  class RISK risk",
          "callout": {
            "title": "숨은 제4전장: EMIB-T 패키징 + 실리콘 포토닉스 CPO + 유리 기판",
            "body": "전공정 웨이퍼 승부는 2028년까지 기다려야 하지만 후공정 패키징은 지금 당장 수익화가 가능하다. Intel EMIB-T는 고가의 전면 실리콘 인터포저(CoWoS-S)를 생략하고 미세 실리콘 브리지를 유기 기판에 매립해 원가를 낮추고 대형 칩 휨 현상을 줄여 Microsoft / Google / AWS 공략의 최단 경로가 되고 있다.",
            "tone": "tip"
          }
        },
        "deepDives": [
          {
            "tag": "공정 승부수",
            "prompt": "인텔이 18A와 14A에서 최고가 노광장비에 올인하는 전략은 TSMC와 무엇이 다른가?",
            "summary": "핵심 결론: TSMC는 검증된 기존 노광장비로 50%+ 고마진을 안전하게 지키는 반면, 인텔은 대당 수억 달러짜리 High-NA 신형 장비로 14A 역전을 노린다 — 성공하면 반전이지만 실패하면 막대한 감가상각 역풍을 맞는다.",
            "points": [
              {
                "label": "전공정 생사선: 2027년 Q1 14A PDK 검증이 승부처",
                "value": "목표는 2028년 14A로 TSMC A14 대비 ±5% 추격",
                "text": "2027년 1분기 14A 공정 키트로 애플·엔비디아·클라우드 빅테크의 외부 대형 주문을 따내면 승부수가 통하고, 고객이 돌아서면 중자산 감가상각이 직격탄이 된다."
              },
              {
                "label": "최단기 수익화 제4전장: EMIB-T 첨단 패키징으로 낙수 물량 흡수",
                "value": "고가 전면 실리콘 인터포저 생략으로 원가 절감",
                "text": "TSMC CoWoS 대기열이 극심한 틈을 타 인텔은 미세 실리콘 브리지 패키징(EMIB-T)으로 마이크로소프트·구글·AWS 낙수 주문을 받아 2028년 이전에 현금을 버는 돌파구를 열었다."
              }
            ]
          }
        ]
      },
    },

    // 6. Feishu Rich Sheet: External Pipeline, NVIDIA $5B & Musk Terafab
    {
      id: "pipeline",
      released: true,
      layout: "sheet",
      source: "Intel 官方公告；微软 / NVIDIA / Tesla 公开合作披露；产业链跟踪（2026）",
      zh: {
        title: "外部代工管线、NVIDIA 联姻与 Terafab 分级表",
        stance: "绝不把「备胎压价」当成「主力大单」：必须按签约确定性把所有外部巨头拆成四层梯队",
        summary:
          "截至 2026 Q3，Foundry 外部营收单季仅 4.06 亿美元（占 6.1%）。把市场热议的 NVIDIA、微软、马斯克 Terafab、Google、苹果放进同一张分级表，才能看清谁已经在给真金白银，谁只是借英特尔向台积电压价。",
        sheet: {
          caption: "Intel Foundry 外部客户与战略伙伴四层管线表（截至 2026-12）",
          kpis: [
            { label: "Q3 外部代工营收", value: "$4.06 亿", note: "仅占 Foundry 营收 6.1%", tone: "bad" },
            { label: "18A-P 首单", value: "5 年期", note: "2027 Q1–Q2 量产爬坡", tone: "good" },
            { label: "NVIDIA 入股成本", value: "$23.28/股", note: "Q3 减持 25% 已收回全部本金", tone: "neutral" },
          ],
          headers: ["合作节点 / 产品形态", "当前商业状态", "真实利润含金量与落地节奏"],
          rows: [
            {
              label: "匿名 Tier-1 大客户",
              sublabel: "第一梯队 · 正式量产约",
              badge: "已签约 5 年",
              tone: "good",
              cells: [
                "Intel 18A-P 前道晶圆代工",
                "已签正式商业合约",
                "打破「代工零外单」魔咒，2027 Q1–Q2 验证爬坡良率。",
              ],
            },
            {
              label: "Microsoft（微软）",
              sublabel: "第一梯队 · 官方封装约",
              badge: "公开官宣",
              tone: "good",
              cells: [
                "EMIB 先进封装（Azure 定制芯片）+ Xeon / CXL",
                "首家公开采用 EMIB 的云巨头",
                "2026–2028 放量，最快贡献正向外部封装现金流。",
              ],
            },
            {
              label: "NVIDIA（英伟达）",
              sublabel: "第二梯队 · 股权 + 产品联姻",
              badge: "$50 亿入股",
              tone: "info",
              cells: [
                "定制 x86（NVLink Fusion）+ AI PC（RTX 芯粒合封）",
                "战略绑定；Q3 减持 25% 锁定浮盈",
                "主拉动 DCAI/CCPG 营收；剩余 1.61 亿股仍占其 13F 组合 ~40%。",
              ],
            },
            {
              label: "Tesla / xAI（Terafab）",
              sublabel: "第二梯队 · 14A 超级锚点",
              badge: "双刃剑",
              tone: "warn",
              cells: [
                "14A 工艺技术支持 + EMIB 封装协作",
                "马斯克自建自营，Intel 不占股权",
                "声量极大，但工艺授权费远不及直接填满 Intel 自家 Fab 折旧。",
              ],
            },
            {
              label: "Google / AWS / Meta",
              sublabel: "第三梯队 · 封装与 PDK 评估",
              badge: "深度测试",
              tone: "info",
              cells: [
                "EMIB-T 封装（含联发科 TPU）+ 14A PDK",
                "供应链认证与第二供应源评估",
                "2027 Q1 14A PDK 1.0 交付后决定能否转化为主力订单。",
              ],
            },
            {
              label: "Apple / Qualcomm / Broadcom",
              sublabel: "第四梯队 · 早期接触",
              badge: "议价备胎",
              tone: "bad",
              cells: [
                "18A-P / 14A 非旗舰或测试片",
                "尚无规模量产合约",
                "初期大概率借认证 Intel 迫使台积电让利，转化为主力单仍需良率证明。",
              ],
            },
          ],
          callout: {
            title: "拆解 NVIDIA 减持 25% 迷雾",
            body: "NVIDIA 以 $23.28/股入股，2026 年中 Intel 涨至 $120–$142 时浮盈 5–6 倍；Q3 减持 25% 即可一次性收回全部 $50 亿原始本金。核心看点是 NVLink Fusion 打通 x86 机架生态——让 Intel 得以寄生在全球最赚钱的 AI 集群中。",
            tone: "info",
          },
        },
      },
      en: {
        title: "External Foundry Pipeline, NVIDIA Pact & Terafab",
        stance: "Never confuse dual-source bargaining leverage with volume wafer contracts — sort every partner into 4 tiers",
        summary:
          "External Foundry revenue was only $406M (6.1%) in Q3 2026. Separating signed contracts (18A-P, Microsoft EMIB) from tech partnerships (NVIDIA, Terafab) and bargaining talks (Apple, Qualcomm) prevents narrative traps.",
        sheet: {
          caption: "Intel Foundry External Customer & Strategic Partner Pipeline (Dec 2026)",
          kpis: [
            { label: "Q3 External Foundry", value: "$406M", note: "Only 6.1% of Foundry sales", tone: "bad" },
            { label: "First 18A-P Deal", value: "5-Year", note: "Ramping Q1–Q2 2027", tone: "good" },
            { label: "NVIDIA Entry Cost", value: "$23.28/sh", note: "Q3 25% trim recouped full principal", tone: "neutral" },
          ],
          headers: ["Node / Product Scope", "Commercial Status", "Real Profit Impact & Timeline"],
          rows: [
            {
              label: "Undisclosed Tier-1 Client",
              sublabel: "Tier 1 · Volume Wafer Contract",
              badge: "5-Yr Signed",
              tone: "good",
              cells: [
                "Intel 18A-P leading-edge wafers",
                "Formal commercial contract signed",
                "Breaks the zero-external-wafer curse; yield ramp in Q1–Q2 2027.",
              ],
            },
            {
              label: "Microsoft (Azure)",
              sublabel: "Tier 1 · Public Packaging Deal",
              badge: "Announced",
              tone: "good",
              cells: [
                "EMIB advanced packaging (custom Azure silicon) + Xeon/CXL",
                "First public hyperscale EMIB customer",
                "Scaling 2026–2028; fastest path to external packaging cash flow.",
              ],
            },
            {
              label: "NVIDIA",
              sublabel: "Tier 2 · Equity + Joint Silicon",
              badge: "$5B Stake",
              tone: "info",
              cells: [
                "Custom x86 (NVLink Fusion) + AI PC (RTX chiplet SoC)",
                "Strategic alignment; trimmed 25% at 5–6x gain",
                "Drives DCAI/CCPG revenue; remaining 161M shares still ~40% of NVDA 13F.",
              ],
            },
            {
              label: "Tesla / xAI (Terafab)",
              sublabel: "Tier 2 · 14A Anchor Partner",
              badge: "Double-Edged",
              tone: "warn",
              cells: [
                "14A process tech support + EMIB collaboration",
                "Musk-owned buildout; Intel holds no equity",
                "Huge halo, but licensing fees pay far less than filling Intel's own fabs.",
              ],
            },
            {
              label: "Google / AWS / Meta",
              sublabel: "Tier 3 · Packaging & PDK Eval",
              badge: "Evaluating",
              tone: "info",
              cells: [
                "EMIB-T (incl. MediaTek TPU) + 14A PDK",
                "Second-source qualification underway",
                "Q1 2027 14A PDK 1.0 determines conversion to volume orders.",
              ],
            },
            {
              label: "Apple / Qualcomm / Broadcom",
              sublabel: "Tier 4 · Early Talks",
              badge: "Leverage Play",
              tone: "bad",
              cells: [
                "18A-P / 14A non-flagship / test chips",
                "No scaled HVM contract yet",
                "Initially used to cap TSMC price hikes; needs 14A yield proof to convert.",
              ],
            },
          ],
          callout: {
            title: "Decoding NVIDIA's 25% Trim",
            body: "Entering at $23.28/sh, NVIDIA saw a 5–6x gain at mid-2026 highs ($120–$142); trimming 25% recouped its entire $5B principal while keeping 161M shares (~40% of its 13F). NVLink Fusion x86 integration remains the real strategic prize.",
            tone: "info",
          },
        },
      },
      ja: {
        "title": "外部ファウンドリ案件、NVIDIA提携とTerafabの4層格付け表",
        "stance": "「価格交渉用の当て馬」を「主力大型受注」と混同してはならない。契約確度で外部大手を4層に峻別する",
        "summary": "2026年Q3時点でFoundryの外部売上は単季4.06億ドル（6.1%）にすぎない。市場で話題のNVIDIA、Microsoft、マスク氏のTerafab、Google、Appleを同一の格付け表に並べて初めて、誰が実際に現金を払い、誰がTSMCへの値切り材料にしているのかが見抜ける。",
        "sheet": {
          "caption": "Intel Foundry 外部顧客・戦略パートナー4層パイプライン一覧（2026年12月時点）",
          "kpis": [
            {
              "label": "Q3 外部ファウンドリ売上",
              "value": "$4.06億",
              "note": "Foundry売上のわずか6.1%",
              "tone": "bad"
            },
            {
              "label": "18A-P 初号案件",
              "value": "5年契約",
              "note": "2027年Q1–Q2量産立ち上げ",
              "tone": "good"
            },
            {
              "label": "NVIDIA 取得単価",
              "value": "$23.28/株",
              "note": "Q3の25%一部売却で元本全額回収",
              "tone": "neutral"
            }
          ],
          "headers": [
            "提携ノード / 製品形態",
            "現在の商業ステータス",
            "実質利益の質と立ち上がり時期"
          ],
          "rows": [
            {
              "label": "非公開 Tier-1 大口顧客",
              "sublabel": "第1層・正式量産契約",
              "badge": "5年契約締結済",
              "tone": "good",
              "cells": [
                "Intel 18A-P 前工程ウエハ受託製造",
                "正式な商業契約を締結済み",
                "「外部受注ゼロ」の呪縛を打破。2027年Q1–Q2に量産歩留まりを検証。"
              ]
            },
            {
              "label": "Microsoft（マイクロソフト）",
              "sublabel": "第1層・公式パッケージ契約",
              "badge": "公式発表済",
              "tone": "good",
              "cells": [
                "EMIB先端パッケージ（Azureカスタムチップ）＋Xeon / CXL",
                "EMIB採用を公表した初のクラウド大手",
                "2026〜2028年に拡大、最も早く外部パッケージのプラス現金流を生む。"
              ]
            },
            {
              "label": "NVIDIA（エヌビディア）",
              "sublabel": "第2層・資本＋製品連合",
              "badge": "$50億出資",
              "tone": "info",
              "cells": [
                "カスタムx86（NVLink Fusion）＋AI PC（RTXチップレット混載）",
                "戦略提携；Q3に25%売却し含み益を確定",
                "主にDCAI/CCPG売上を牽引。残存1.61億株も13Fポートフォリオの約40%を占有。"
              ]
            },
            {
              "label": "Tesla / xAI（Terafab）",
              "sublabel": "第2層・14A大型アンカー",
              "badge": "諸刃の剣",
              "tone": "warn",
              "cells": [
                "14Aプロセス技術支援＋EMIBパッケージ協業",
                "マスク氏側が自社建設・運営、Intelは出資せず",
                "話題性は絶大だが、技術ライセンス料は自社Fab稼働率向上の利益に遠く及ばない。"
              ]
            },
            {
              "label": "Google / AWS / Meta",
              "sublabel": "第3層・パッケージ＆PDK評価",
              "badge": "詳細評価中",
              "tone": "info",
              "cells": [
                "EMIB-Tパッケージ（MediaTek製TPU含む）＋14A PDK",
                "サプライチェーン認証・セカンドソース評価",
                "2027年Q1の14A PDK 1.0提供後に主力受注へ転換できるかが鍵。"
              ]
            },
            {
              "label": "Apple / Qualcomm / Broadcom",
              "sublabel": "第4層・初期接触",
              "badge": "交渉用当て馬",
              "tone": "bad",
              "cells": [
                "18A-P / 14A 非フラッグシップまたは試作ウエハ",
                "規模を伴う量産契約は未締結",
                "初期段階ではIntel認証を梃子にTSMCの値上げ牽制に使う公算大。本命化には歩留まり証明が必要。"
              ]
            }
          ],
          "callout": {
            "title": "NVIDIA 25%一部売却の真意を読み解く",
            "body": "NVIDIAは23.28ドル/株で出資し、2026年半ばの120〜142ドル高値圏で5〜6倍の含み益を得た。Q3の25%売却で50億ドルの元本全額を一挙に回収しつつ、残り1.61億株（13Fの約40%）を保有継続している。本質はNVLink Fusionによるx86ラック統合であり、Intelが世界で最も稼ぐAIクラスターに組み込まれた点にある。",
            "tone": "info"
          }
        }
      },
      ko: {
        "title": "외부 파운드리 파이프라인, NVIDIA 동맹 및 Terafab 4단계 분류표",
        "stance": "「단가 협상용 세컨드 소스」를 「주력 대형 수주」로 착각하지 마라 — 계약 확정도에 따라 4개 티어로 분리한다",
        "summary": "2026년 Q3 기준 Foundry 외부 매출은 분기 4.06억 달러(6.1%)에 불과하다. 시장이 열광하는 NVIDIA, Microsoft, 머스크의 Terafab, Google, Apple을 한 표에 등급별로 배치해야 누가 진짜 현금을 주고 누가 TSMC 단가 인하 지렛대로 삼는지 가려낼 수 있다.",
        "sheet": {
          "caption": "Intel Foundry 외부 고객 및 전략 파트너 4단계 파이프라인 (2026년 12월 기준)",
          "kpis": [
            {
              "label": "Q3 외부 파운드리 매출",
              "value": "$4.06억",
              "note": "Foundry 매출의 6.1%에 불과",
              "tone": "bad"
            },
            {
              "label": "18A-P 첫 수주",
              "value": "5년 계약",
              "note": "2027년 Q1–Q2 양산 램프업",
              "tone": "good"
            },
            {
              "label": "NVIDIA 진입 단가",
              "value": "$23.28/주",
              "note": "Q3 25% 일부 매도로 원금 전액 회수",
              "tone": "neutral"
            }
          ],
          "headers": [
            "협력 공정 / 제품 형태",
            "현재 상업화 상태",
            "실질 이익 기여도와 양산 일정"
          ],
          "rows": [
            {
              "label": "익명 Tier-1 대형 고객",
              "sublabel": "1티어 · 정식 양산 계약",
              "badge": "5년 계약 체결",
              "tone": "good",
              "cells": [
                "Intel 18A-P 전공정 웨이퍼 위탁생산",
                "정식 상업 계약 체결 완료",
                "「외부 수주 제로」 징크스 타파. 2027년 Q1–Q2 램프업 수율 검증."
              ]
            },
            {
              "label": "Microsoft (마이크로소프트)",
              "sublabel": "1티어 · 공식 패키징 계약",
              "badge": "공식 발표",
              "tone": "good",
              "cells": [
                "EMIB 첨단 패키징 (Azure 맞춤형 칩) + Xeon / CXL",
                "EMIB 채택을 공개 발표한 첫 클라우드 빅테크",
                "2026~2028년 물량 확대, 외부 패키징 현금흐름 기여가 가장 빠름."
              ]
            },
            {
              "label": "NVIDIA (엔비디아)",
              "sublabel": "2티어 · 지분 + 제품 동맹",
              "badge": "$50억 투자",
              "tone": "info",
              "cells": [
                "맞춤형 x86 (NVLink Fusion) + AI PC (RTX 칩렛 합봉)",
                "전략적 결속; Q3 25% 매도로 평가익 확정",
                "주로 DCAI/CCPG 매출 견인. 잔여 1.61억 주도 NVDA 13F의 약 40% 차지."
              ]
            },
            {
              "label": "Tesla / xAI (Terafab)",
              "sublabel": "2티어 · 14A 대형 앵커",
              "badge": "양날의 검",
              "tone": "warn",
              "cells": [
                "14A 공정 기술 지원 + EMIB 패키징 협력",
                "머스크 자체 건설·운영, Intel 지분 없음",
                "화제성은 막강하나 기술 라이선스 수익은 자사 팹 가동률을 채우는 것보다 훨씬 적음."
              ]
            },
            {
              "label": "Google / AWS / Meta",
              "sublabel": "3티어 · 패키징 및 PDK 평가",
              "badge": "심층 테스트",
              "tone": "info",
              "cells": [
                "EMIB-T 패키징 (미디어텍 TPU 포함) + 14A PDK",
                "공급망 인증 및 세컨드 소스 평가 진행",
                "2027년 Q1 14A PDK 1.0 인도 이후 주력 수주 전환 여부 결정."
              ]
            },
            {
              "label": "Apple / Qualcomm / Broadcom",
              "sublabel": "4티어 · 초기 접촉",
              "badge": "협상용 지렛대",
              "tone": "bad",
              "cells": [
                "18A-P / 14A 비플래그십 또는 테스트 웨이퍼",
                "대규모 양산 계약 미체결",
                "초기에는 TSMC 가격 인상 견제용으로 활용할 가능성이 크며 본 수주에는 수율 입증 필수."
              ]
            }
          ],
          "callout": {
            "title": "NVIDIA 25% 지분 축소의 진짜 의미",
            "body": "NVIDIA는 주당 23.28달러에 진입해 2026년 중반 120~142달러 고점에서 5~6배 평가익을 거뒀다. Q3에 25%를 매도해 50억 달러 원금 전액을 회수하면서도 1.61억 주(13F의 약 40%)를 유지 중이다. 핵심 가치는 NVLink Fusion으로 x86 랙 생태계를 연결해 인텔이 세계 최고 수익 AI 클러스터에 편승하게 된 점이다.",
            "tone": "info"
          }
        }
      },
    },

    // 7. Compare: AI Agent CPU Renaissance vs. Post-Gaudi AI (Crescent Island / Physical AI)
    {
      id: "agent-cpu",
      released: true,
      layout: "compare",
      source: "Intel 2026 Q3 财报；OCP 峰会 Crescent Island 发布；行业服务器 CPU 调研",
      zh: {
        title: "AI Agent 的 CPU 文艺复兴 & 后 Gaudi 错位路线",
        stance: "放弃硬刚高端训练 GPU 后，Intel 靠「Agent 沙箱 CPU 溢单 + 去 HBM 推理卡」找到真正能赚钱的 AI 生态位",
        summary:
          "如果把大模型聊天时代比作「大脑独自思考（只拼 GPU）」，2026 年的自主 Agent（Muse / Manus）则是「每接一个任务都要开一台独立虚拟电脑去点网页、调工具」——这让云端 CPU:GPU 配比从 1:4 飙升至 1:1 以上，直接引爆 DCAI 暴涨 78%。",
        compare: {
          left: {
            name: "核心印钞机：AI Agent 驱动的 CPU 复兴（DCAI）",
            lines: [
              "配比反转：自主 Agent 拉起海量 Linux 沙箱/MicroVM，数据中心 CPU:GPU 配比由 1:4–1:8 跃升至 1:1（重度沙箱达 4:1+），服务器 CPU 长期 TAM 冲向 $1,200 亿。",
              "真实卡位：AMD EPYC Venice（2026.11 发布，2nm/PCIe 6.0）拿走高溢价大单，但受制于台积电配额供不应求；Intel 凭自有 18A 产能冗余 + Clearwater Forest（288 能效核）接住全行业溢单。",
              "独立估值安全垫：按 2028–2029 基准情景（年营收 $450 亿、稳态 OPM 35%、22x P/E），单靠 DCAI 一块业务就能撑起 ~$2,750 亿市值（保守 $1,600 亿 / 乐观 $4,500 亿）。",
            ],
          },
          right: {
            name: "务实错位：后 Gaudi 推理卡与物理 AI（CCPG）",
            lines: [
              "Crescent Island（Intel GPU D-Series）：基于 Xe3P 架构，350W 风冷 PCIe，彻底绕开昂贵紧缺的 HBM，改用最高 480GB LPDDR5X 大内存（1.5 TB/s），专打长上下文 KV-Cache 低成本推理（单卡跑 300B、8 卡破万亿参数）。",
              "Jaguar Shores + oneAPI：取代边缘化的 Gaudi 与内部版 Falcon Shores，转向统一可编程 Xe 机架方案，协同 Xeon 跑异构 Agentic 工作流。",
              "物理 AI 闭环：原 CCG 更名 CCPG，推出 OpenVINO Physical AI 运行机器人 VLA 模型；叠加 Mobileye 收购人形机器人公司 Mentee Robotics。",
            ],
          },
        },
      },
      en: {
        title: "AI Agent CPU Renaissance & Post-Gaudi Inference Pivot",
        stance: "After dropping futile training-GPU battles, Intel found profitable AI niches in Agentic sandbox CPUs and no-HBM inference",
        summary:
          "Autonomous agents (Muse, Manus) spin up isolated Linux MicroVMs for every session, lifting cloud CPU:GPU ratios from 1:4 to 1:1+ — driving DCAI up +78% YoY while Intel pivots GPUs to low-TCO LPDDR5X inference.",
        compare: {
          left: {
            name: "Cash Engine: Agentic CPU Renaissance (DCAI)",
            lines: [
              "Ratio flip: Agent sandboxes lift CPU:GPU from 1:4–1:8 to 1:1 (4:1+ in heavy sandboxes), pushing server CPU TAM toward $120B with 8–22 week lead times.",
              "Real positioning: AMD EPYC Venice (Nov 2026, 2nm/PCIe 6.0) takes top-tier orders, but TSMC caps limit AMD; Intel's own 18A capacity + 288-core Clearwater Forest catches global overflow.",
              "Standalone valuation floor: Base case ($45B rev, 35% OPM, 22x P/E) supports ~$275B market cap from DCAI alone (Bear $160B / Bull $450B).",
            ],
          },
          right: {
            name: "Pragmatic Pivot: Post-Gaudi Inference & Physical AI",
            lines: [
              "Crescent Island (GPU D-Series): Xe3P air-cooled 350W PCIe card that bypasses scarce HBM via 480GB LPDDR5X (1.5 TB/s) for low-TCO long-context KV-cache inference (300B/card, >1T on 8 cards).",
              "Jaguar Shores + oneAPI: Replaces discontinued Gaudi / Falcon Shores with unified programmable Xe rack-scale architecture alongside Xeon.",
              "Physical AI loop: CCG renamed CCPG; OpenVINO Physical AI targets robotics VLA models alongside Mobileye's Mentee Robotics acquisition.",
            ],
          },
        },
      },
      ja: {
        "title": "AIエージェントによるCPU復権＆ポストGaudiの差別化路線",
        "stance": "ハイエンド学習GPUでの正面衝突を諦めた後、Intelは「エージェント用サンドボックスCPUの溢れ需要＋非HBM推論カード」で稼げるAIポジションを見つけた",
        "summary": "生成AIチャット時代が「頭脳だけで考える（GPU偏重）」段階だったとすれば、2026年の自律型エージェント（Muse / Manus）は「タスクごとに独立した仮想PCを立ち上げてブラウザ操作やツール実行を行う」段階である。これによりクラウドのCPU:GPU比率が1:4から1:1超へ急上昇し、DCAIの+78%急成長に火がついた。",
        "compare": {
          "left": {
            "name": "中核キャッシュエンジン：AIエージェント牽引のCPU復権（DCAI）",
            "lines": [
              "比率逆転：自律型エージェントが大量のLinuxサンドボックス/MicroVMを起動し、データセンターのCPU:GPU比率が1:4〜1:8から1:1（重度サンドボックスは4:1超）へ跳ね上がり、サーバーCPUの長期TAMは1,200億ドルへ向かう。",
              "実質ポジション：AMD EPYC Venice（2026年11月発表、2nm/PCIe 6.0）が高付加価値案件を取るもののTSMC配分制約で供給不足。Intelは自社18A余剰キャパ＋Clearwater Forest（288高効率コア）で業界全体の溢れ需要を獲得。",
              "単独バリュエーションの下支え：2028〜2029年ベースケース（年商450億ドル、定常OPM 35%、PER 22倍）だけで、DCAI単体で約2,750億ドルの時価総額を正当化（弱気1,600億ドル / 強気4,500億ドル）。"
            ]
          },
          "right": {
            "name": "現実的な差別化：ポストGaudi推論カードとフィジカルAI（CCPG）",
            "lines": [
              "Crescent Island（Intel GPU D-Series）：Xe3Pアーキテクチャ・350W空冷PCIe。高価で逼迫するHBMを完全回避し最大480GBのLPDDR5X（1.5 TB/s）を採用、長文コンテキストのKV-Cache低TCO推論に特化（単カード300B、8枚で1兆パラメータ超）。",
              "Jaguar Shores＋oneAPI：事実上退場したGaudiおよび社内版Falcon Shoresに代わり、統一プログラマブルXeラック構成へ転換しXeonと協調して異種エージェント処理を動かす。",
              "フィジカルAIの循環：旧CCGをCCPGへ改称し、ロボット向けVLAモデル用のOpenVINO Physical AIを投入。Mobileyeによる人型ロボット企業Mentee Robotics買収も連動。"
            ]
          }
        }
      },
      ko: {
        "title": "AI 에이전트발 CPU 르네상스 & 포스트 가우디 차별화 전략",
        "stance": "고성능 학습 GPU 정면 승부를 접은 뒤, Intel은 「에이전트 샌드박스 CPU 낙수 물량 + 탈(脫)HBM 추론 카드」로 실제 돈이 되는 AI 생태계를 찾았다",
        "summary": "챗봇 시대가 「두뇌 혼자 생각하는(GPU 올인)」 단계였다면, 2026년 자율형 에이전트(Muse / Manus)는 「작업마다 독립된 가상 PC를 띄워 브라우저를 조작하고 도구를 호출하는」 단계다. 이 변화로 클라우드 CPU:GPU 비율이 1:4에서 1:1 이상으로 뛰면서 DCAI의 +78% 폭발 성장을 촉발했다.",
        "compare": {
          "left": {
            "name": "핵심 캐시 엔진: AI 에이전트 주도의 CPU 부활 (DCAI)",
            "lines": [
              "비율 역전: 자율 에이전트가 대량의 Linux 샌드박스/MicroVM을 띄우면서 데이터센터 CPU:GPU 비율이 1:4~1:8에서 1:1(고강도 샌드박스는 4:1+)로 급등, 서버 CPU 장기 TAM이 1,200억 달러로 확대.",
              "현실적 포지션: AMD EPYC Venice(2026년 11월 출시, 2nm/PCIe 6.0)가 고부가 물량을 가져가지만 TSMC 할당 한계로 공급 부족. Intel은 자체 18A 여유 캐파 + Clearwater Forest(288 고효율 코어)로 글로벌 낙수 주문을 흡수.",
              "단독 밸류에이션 지지선: 2028~2029년 기본 시나리오(연매출 450억 달러, 정상 OPM 35%, PER 22배)만으로 DCAI 단독 약 2,750억 달러 시가총액 지지(보수 1,600억 / 낙관 4,500억 달러)."
            ]
          },
          "right": {
            "name": "실용적 차별화: 포스트 가우디 추론 카드 및 피지컬 AI (CCPG)",
            "lines": [
              "Crescent Island (Intel GPU D-Series): Xe3P 아키텍처, 350W 공랭 PCIe 카드로 비싸고 품귀인 HBM을 우회해 최대 480GB LPDDR5X(1.5 TB/s) 탑재. 장문 컨텍스트 KV-Cache 저비용 추론 특화(단일 카드 300B, 8카드 1조 파라미터 돌파).",
              "Jaguar Shores + oneAPI: 사실상 접힌 Gaudi와 내부용 Falcon Shores를 대체해 통합 프로그래머블 Xe 랙 솔루션으로 전환, Xeon과 협업해 이기종 에이전트 워크로드 처리.",
              "피지컬 AI 생태계: 기존 CCG를 CCPG로 개편해 로봇 VLA 모델용 OpenVINO Physical AI 출시, Mobileye의 휴머노이드 로봇 기업 Mentee Robotics 인수와 시너지 구축."
            ]
          }
        }
      },
    },

    // 8. Flow: Oct 2026 -29% Crash & Foundry Breakeven + SCIP Audit
    {
      id: "crash",
      released: true,
      layout: "flow",
      source: "Intel 2026 Q3 财报电话会；2026-04 Apollo Fab 34 回购公告；Brookfield SCIP 披露",
      zh: {
        title: "10 月闪崩 29% 复盘与 Foundry 扭亏传导链",
        stance: "Q3 业绩超预期却引发单日蒸发 $1,400 亿，市场用脚投票重定价了「毛利骤降、2027 负 FCF 与 SCIP 利润分流」",
        summary:
          "2026 年 10 月 30 日 Intel 单日暴跌近 29%（较 6 月 $142 高点累计回撤 ~58%），一次性挤掉了提前两年透支 14A 的泡沫。但穿过情绪噪音，真正决定 2027–2028 命运的是三条硬传导链。",
        flow: {
          caption: "从 10 月暴跌导火索到 2028 代工盈亏平衡与归母净利兑现的三步传导",
          kickers: ["触发卡点", "现实传导", "买方算账结论"],
          stages: [
            {
              title: "阶段 1：Q4 2026 短期逆风触发估值锚重置",
              badge: "2026 Q4–2027 H1",
              tone: "warn",
              bottleneck: "HBM 虹吸导致全球 DRAM/NAND 严重短缺涨价，叠加 PC 渠道库存积压与以色列 Kiryat Gat 厂爆炸（$6 亿损失）。",
              catalyst: "Q4 营收指引下修至 $150–$160 亿，Non-GAAP 毛利率由 Q3 的 44.1% 骤降超 6 个百分点至 ~38%，引爆单日 29% 闪崩与集体诉讼。",
              result: "终结上半年狂热叙事，市值回落至 SOTP 中枢，反而为中长线资金挤出泡沫；预计内存逆风延续至 2027 H1。",
              metric: "Q3 Non-GAAP GM 44.1% → Q4 指引 ~38% ｜ 累计最大回撤 ~58%",
            },
            {
              title: "阶段 2：Foundry 盈亏平衡倒推（$100–$150 亿外部缺口）",
              badge: "2027–2028 年底",
              tone: "mid",
              bottleneck: "Q3 代工亏损 -$18.53 亿（年化 ~$75–$80 亿），外部营收仅占 6.1%（年化 ~$16 亿），且 2027 净 CapEx 冲向 $220–$260 亿。",
              catalyst: "按外部代工/封装边际毛利率 35%–45% 倒推，必须靠 18A-P 爬坡 + EMIB-T 放量 + 14A 外单新增 $100–$150 亿/年外部营收并推高利用率至 80%+。",
              result: "同时警惕内部转移定价跷跷板（产品部与代工部此消彼长），买方必须死盯合并毛利率与外部真实营收占比。",
              metric: "盈亏平衡推迟至 2028 年底 ｜ 需新增 $100–$150 亿/年外部高毛利营收",
            },
            {
              title: "阶段 3：SCIP 少数股东排雷（爱尔兰已拆雷，亚利桑那仍分流）",
              badge: "归母净利关键扣减",
              tone: "fast",
              bottleneck: "此前为省 CapEx，Intel 引入私募以 49% 非控股权益（NCI）合资建厂，投产后会直接分走近半厂级利润。",
              catalyst: "2026 年 4 月 Intel 果断出资 $142 亿回购 Apollo 爱尔兰 Fab 34 的 49% 股权，重归 100% 全资；但亚利桑那 Fab 52/62（Brookfield $300 亿 SCIP）仍在表内。",
              result: "欧洲利润漏斗已堵死，但 2027–2028 亚利桑那 18A/14A 起量后，归母净利仍须扣除 Brookfield 约 49% 的合资厂 NCI 分流。",
              metric: "爱尔兰 Fab 34：$142 亿全资收回 ｜ 亚利桑那 Fab 52/62：Brookfield 49% NCI 留存",
            },
          ],
        },
      
        deepDives: [
          {
            "tag": "闪崩复盘",
            "prompt": "Q3 业绩明明超预期，为什么 10 月 30 日英特尔反而单日暴跌 29%？",
            "summary": "核心结论：市场不是嫌 Q3 差，而是被“下季毛利骤降 + 2027 负自由现金流 + 合资建厂（SCIP）利润分流给合作伙伴”三记闷棍打醒，一次性挤掉了透支 14A 的泡沫。",
            "points": [
              {
                "label": "泡沫出清：从 $142 高点腰斩回撤近 58%",
                "value": "单日蒸发 $1,400 亿市值",
                "text": "此前股价提前两年炒完了 14A 翻身预期，财报后市场被迫重新给漫长的代工扭亏期定价。"
              },
              {
                "label": "决定翻身的三条硬指标：毛利、代工止血、合资分成",
                "value": "盯紧 2028 代工盈亏平衡",
                "text": "哪怕晶圆厂赚钱了，合资融资项目（SCIP）还要先分走一部分归属少数股东的利润，算归母净利绝不能漏掉这笔账。"
              }
            ]
          }
        ],
      },
      en: {
        title: "The -29% October Crash, Foundry Breakeven & SCIP Audit",
        stance: "A Q3 beat triggered a $140B single-day wipeout as the market repriced 38% Q4 margins, 2027 negative FCF, and SCIP leakage",
        summary:
          "On Oct 30, 2026, Intel plunged ~29% in one day (~58% off its June $142 peak), flushing out premature 14A euphoria. Three hard financial chains now govern 2027–2028.",
        flow: {
          caption: "Three-stage causal chain from Q4 margin shock to 2028 Foundry breakeven & net income",
          kickers: ["Trigger / Bottleneck", "Transmission", "Buy-Side Verdict"],
          stages: [
            {
              title: "Stage 1: Q4 2026 Guidance Shock Resets Valuation Anchor",
              badge: "Q4 2026–H1 2027",
              tone: "warn",
              bottleneck: "HBM demand starved DRAM/NAND supply, inflating PC BOM costs alongside channel inventory and a $600M Israel Kiryat Gat fab blast.",
              catalyst: "Q4 revenue guided down to $15B–$16B and Non-GAAP GM plunged >600bps from 44.1% to ~38%, sparking a 29% crash and lawsuits.",
              result: "Flushed out hype back into SOTP fair value; memory headwinds expected to persist through H1 2027.",
              metric: "Non-GAAP GM 44.1% → ~38% ｜ Peak-to-trough drawdown ~58%",
            },
            {
              title: "Stage 2: Foundry Breakeven Math ($10B–$15B External Gap)",
              badge: "2027–Late 2028",
              tone: "mid",
              bottleneck: "Q3 Foundry lost -$1.85B (~$7.5B–$8B annualized) with only 6.1% external revenue, while 2027 net CapEx climbs to $22B–$26B.",
              catalyst: "At 35%–45% incremental gross margin, Intel needs $10B–$15B/yr of new external 18A-P/14A/EMIB-T sales and 80%+ fab utilization.",
              result: "Watch out for internal wafer transfer-pricing shifts; track consolidated gross margin and external foundry share together.",
              metric: "Breakeven pushed to late 2028 ｜ Needs $10B–$15B/yr new external sales",
            },
            {
              title: "Stage 3: SCIP Minority-Interest Audit (Ireland Fixed, Arizona Active)",
              badge: "Net Income Drag",
              tone: "fast",
              bottleneck: "Private equity SCIP JVs (49% NCI) saved upfront CapEx but divert nearly half of fab-level profits once ramped.",
              catalyst: "In April 2026, Intel paid $14.2B to buy back Apollo's 49% stake in Ireland Fab 34 (now 100% owned), while Brookfield's 49% Arizona Fab 52/62 SCIP remains.",
              result: "European leakage is gone, but models must deduct Brookfield's 49% Arizona NCI share from Net Income Attributable to Intel.",
              metric: "Ireland Fab 34: 100% reclaimed ($14.2B) ｜ Arizona Fab 52/62: 49% Brookfield NCI",
            },
          ],
        },
      },
      ja: {
        "title": "10月29%急落の検証とFoundry黒字化・SCIP監査チェーン",
        "stance": "Q3好決算にもかかわらず1日で時価総額1,400億ドルが蒸発。市場は「Q4粗利急落・2027年FCF赤字・SCIP利益流出」を一気に織り込み直した",
        "summary": "2026年10月30日、インテル株は1日で約29%暴落（6月高値142ドルから累計約58%下落）し、14Aの成功を2年先取りしたバブルを一掃した。感情的ノイズを取り払うと、2027〜2028年の命運を握るのは3つの厳格な因果チェーンである。",
        "flow": {
          "caption": "10月急落の引き金から2028年ファウンドリ損益分岐・親会社純利益着地までの3段階連鎖",
          "kickers": [
            "トリガー・ボトルネック",
            "現実への波及",
            "バイサイドの算定結論"
          ],
          "stages": [
            {
              "title": "第1段階：2026年Q4ガイダンス下振れによるバリュエーション再設定",
              "badge": "2026 Q4〜2027 H1",
              "tone": "warn",
              "bottleneck": "HBM需要の吸い上げによる世界的なDRAM/NAND不足・高騰に加え、PC流通在庫の積み上がりとイスラエルKiryat Gat工場爆発（6億ドル損失）が重なった。",
              "catalyst": "Q4売上ガイダンスが150〜160億ドルへ引き下げられ、Non-GAAP粗利率がQ3の44.1%から6ポイント超急落し約38%となったことで、1日29%急落と集団訴訟を招いた。",
              "result": "前半の過熱ナラティブが終わり時価総額はSOTP中枢へ回帰、むしろ中長期資金向けにバブルを吐き出した形。メモリ逆風は2027年上期まで継続見込み。",
              "metric": "Q3 Non-GAAP粗利 44.1% → Q4予想 ~38% ｜ 高値からの最大下落率 ~58%"
            },
            {
              "title": "第2段階：Foundry損益分岐の逆算（外部売上100〜150億ドルの壁）",
              "badge": "2027〜2028年末",
              "tone": "mid",
              "bottleneck": "Q3のファウンドリ赤字は-18.53億ドル（年率約75〜80億ドル）、外部売上比率は6.1%（年率約16億ドル）にとどまり、2027年純CapExは220〜260億ドルへ膨らむ。",
              "catalyst": "外部代工・パッケージングの限界粗利率35%〜45%から逆算すると、18A-P量産＋EMIB-T拡大＋14A外部受注で年100〜150億ドルの外部売上純増と稼働率80%超が不可欠。",
              "result": "社内振替価格のシーソー効果（製品部門と代工部門の利益移動）に要注意。連結粗利率と外部実需比率をセットで監視する必要がある。",
              "metric": "黒字化は2028年末へ後ずれ ｜ 年100〜150億ドルの高粗利外部売上純増が必要"
            },
            {
              "title": "第3段階：SCIP非支配持分の監査（アイルランド解消、アリゾナ残存）",
              "badge": "親会社純利益の必須控除",
              "tone": "fast",
              "bottleneck": "過去にCapEx節約のため導入したPEファンドとの49%非支配持分（NCI）合弁工場は、稼働後に工場利益の約半分が外部へ流出する構造。",
              "catalyst": "2026年4月に142億ドルを投じてApolloのアイルランドFab 34持分49%を買い戻し100%子会社化。一方アリゾナFab 52/62（Brookfield 300億ドルSCIP）は残存。",
              "result": "欧州の利益流出は完全に塞いだものの、2027〜2028年にアリゾナ18A/14Aが立ち上がる際、親会社帰属純利益からBrookfield分の49% NCIを控除せねばならない。",
              "metric": "アイルランドFab 34：$142億で100%回収 ｜ アリゾナFab 52/62：Brookfield 49% NCI残存"
            }
          ]
        },
        "deepDives": [
          {
            "tag": "急落の検証",
            "prompt": "Q3決算は予想超えだったのに、なぜ10月30日にインテル株は1日で29%も暴落したのか？",
            "summary": "核心結論：市場が嫌気したのはQ3実績ではなく、「次期粗利率の急落＋2027年FCF赤字＋合弁工場（SCIP）のパートナー利益流出」という3連撃であり、14A復活を先取りしたバブルが一気に剥がれた。",
            "points": [
              {
                "label": "バブル清算：142ドル高値から約58%の大幅調整",
                "value": "1日で時価総額 $1,400億が蒸発",
                "text": "それまで株価は2年先の14A逆転を先取りしていたが、決算を受けて市場は長いファウンドリ黒字化ロードを再評価せざるを得なくなった。"
              },
              {
                "label": "復活を左右する3つの硬質指標：粗利率・代工止血・合弁配分",
                "value": "2028年ファウンドリ黒字化を注視",
                "text": "工場が黒字化しても合弁スキーム（SCIP）の少数株主取り分が先に引かれるため、親会社純利益の算定でNCI控除を見落としてはならない。"
              }
            ]
          }
        ]
      },
      ko: {
        "title": "10월 29% 급락 복기와 Foundry 흑자전환·SCIP 감사 체인",
        "stance": "Q3 호실적에도 하루 만에 시총 1,400억 달러가 증발했다. 시장은 「마진 급락·2027년 FCF 적자·SCIP 이익 유출」을 한꺼번에 재가격했다",
        "summary": "2026년 10월 30일 인텔은 하루 만에 약 29% 폭락(6월 고점 $142 대비 누적 ~58% 조정)하며 14A 성공을 2년 앞서 선반영한 거품을 털어냈다. 심리적 노이즈를 걷어내면 2027~2028년 운명을 가르는 것은 세 가지 하드 파이프라인이다.",
        "flow": {
          "caption": "10월 급락 도화선에서 2028년 파운드리 손익분기 및 지배주주 순이익 달성까지의 3단계 전이",
          "kickers": [
            "트리거 · 병목",
            "현실 전이",
            "바이사이드 산정 결론"
          ],
          "stages": [
            {
              "title": "1단계: 2026년 Q4 단기 역풍에 따른 밸류에이션 기준선 재설정",
              "badge": "2026 Q4–2027 H1",
              "tone": "warn",
              "bottleneck": "HBM 쏠림으로 글로벌 DRAM/NAND 품귀·가격 급등이 발생했고 PC 유통 재고 누적과 이스라엘 Kiryat Gat 공장 폭발($6억 손실)이 겹쳤다.",
              "catalyst": "Q4 매출 가이던스가 $150~$160억으로 하향되고 Non-GAAP 매출총이익률이 Q3 44.1%에서 6%p 이상 급락한 ~38%로 제시되며 29% 폭락과 집단소송을 촉발.",
              "result": "상반기 과열 내러티브를 종료하고 시총이 SOTP 중심부로 회귀하며 중장기 자금 입장에서는 거품이 해소됨. 메모리 역풍은 2027년 상반기까지 이어질 전망.",
              "metric": "Q3 Non-GAAP GM 44.1% → Q4 가이던스 ~38% ｜ 고점 대비 최대 낙폭 ~58%"
            },
            {
              "title": "2단계: Foundry 손익분기 역산 ($100~$150억 외부 매출 공백)",
              "badge": "2027–2028년 말",
              "tone": "mid",
              "bottleneck": "Q3 파운드리 적자는 -$18.53억(연환산 ~$75~$80억), 외부 매출 비중은 6.1%(연환산 ~$16억)에 그치는 반면 2027년 순 CapEx는 $220~$260억으로 상승.",
              "catalyst": "외부 파운드리/패키징 한계 마진 35%~45% 기준으로 역산하면 18A-P 램프업 + EMIB-T 확대 + 14A 외부 수주로 연 $100~$150억 신규 외부 매출과 가동률 80%+가 필수.",
              "result": "내부 이전가격 시소 효과(제품 부문과 파운드리 부문 간 이익 이동)를 경계해야 하며 연결 매출총이익률과 외부 실매출 비중을 함께 추적해야 함.",
              "metric": "손익분기 2028년 말로 순연 ｜ 연 $100~$150억 고마진 외부 매출 순증 필요"
            },
            {
              "title": "3단계: SCIP 비지배지분 지뢰 제거 (아일랜드 해소, 애리조나 잔존)",
              "badge": "지배주주 순이익 핵심 차감",
              "tone": "fast",
              "bottleneck": "과거 CapEx 절감을 위해 사모펀드와 49% 비지배지분(NCI) 합작으로 지은 팹은 가동 후 공장 이익의 절반 가까이 외부로 빠져나간다.",
              "catalyst": "2026년 4월 $142억을 투입해 Apollo의 아일랜드 Fab 34 지분 49%를 되사 100% 완전자회사화. 반면 애리조나 Fab 52/62(Brookfield $300억 SCIP)는 잔존.",
              "result": "유럽 이익 누수는 차단했으나 2027~2028년 애리조나 18A/14A 가동 본격화 시 지배주주 순이익에서 Brookfield 49% NCI 몫을 반드시 차감해야 함.",
              "metric": "아일랜드 Fab 34: $142억 전량 회수 ｜ 애리조나 Fab 52/62: Brookfield 49% NCI 잔존"
            }
          ]
        },
        "deepDives": [
          {
            "tag": "급락 복기",
            "prompt": "Q3 실적이 예상치를 웃돌았는데도 왜 10월 30일 인텔 주가는 하루 만에 29% 폭락했을까?",
            "summary": "핵심 결론: 시장은 Q3 실적이 아니라 「차기 분기 마진 급락 + 2027년 FCF 적자 + 합작 팹(SCIP) 파트너 이익 배분」이라는 3연타에 정신이 번쩍 들며 14A 선반영 거품을 단숨에 걷어냈다.",
            "points": [
              {
                "label": "거품 청산: $142 고점 대비 약 58% 반토막 조정",
                "value": "하루 만에 시총 $1,400억 증발",
                "text": "그동안 2년 뒤 14A 반전 시나리오를 과도하게 선반영했으나, 실적 발표 후 시장은 긴 파운드리 흑자전환 기간을 다시 가격에 반영했다."
              },
              {
                "label": "반전을 가르는 3대 핵심 지표: 마진·파운드리 지혈·합작 배분",
                "value": "2028년 파운드리 손익분기 주시",
                "text": "팹이 이익을 내더라도 합작 금융 프로젝트(SCIP)의 소수주주 몫이 먼저 빠져나가므로 지배주주 순이익 추정에 이 항목을 절대 누락해서는 안 된다."
              }
            ]
          }
        ]
      },
    },

    // 9. Feishu Rich Sheet: 2026–2028 Cash Bridge, Global Fab Footprint & China Stress Test
    {
      id: "cash-china",
      released: true,
      layout: "sheet",
      source: "Intel 2026 Q3 10-Q；FY2025 10-K 地区披露；S&P / Fitch 评级报告（2026）",
      zh: {
        title: "现金流底座、全球晶圆版图与中国敞口压力测试",
        stance: "$540 亿现金足以无痛扛过 2027 负现金流谷底，但占比 25%–29% 的中国市场是最大地缘灰犀牛",
        summary:
          "2026 Q3 靠 230 亿公开发行让账面现金冲上 540 亿（17 季首次净现金转正），且砍掉德国/波兰厂大幅止血；真正尚未被市场充分定价的尾部风险，是美国政府成为大股东后中国区业务遭遇「出口管制 + 信创替代」双面夹击。",
        sheet: {
          caption: "全球核心产能版图（2026 年底）与大中华区敞口压力测试",
          kpis: [
            { label: "现金及短投（Q3）", value: "$540.1 亿", note: "净现金 +$38.7 亿（17 季首正）", tone: "good" },
            { label: "投资级信用评级", value: "BBB 稳定", note: "S&P BBB / Fitch BBB + $105 亿未用额度", tone: "good" },
            { label: "2027E 预计 FCF", value: "-$40 至 -$60 亿", note: "期末现金仍留守 $440–$480 亿", tone: "warn" },
            { label: "中国区历史营收占比", value: "25%–29%", note: "年化 ~$145–$150 亿最大单一市场", tone: "bad" },
          ],
          headers: ["核心节点 / 敞口口径", "2026 年底最新状态 / 情景冲击", "资产与盈利含义"],
          rows: [
            {
              label: "美国亚利桑那 Fab 52/62",
              sublabel: "本土前道主力基地",
              badge: "Brookfield 49%",
              tone: "warn",
              cells: [
                "18A / 14A 埃米级量产",
                "Fab 52 已投产 18A；Fab 62 机台安装中（2028 初满产）",
                "美国本土产能核心，但投产后须计提 49% SCIP 少数股东分流。",
              ],
            },
            {
              label: "爱尔兰 Fab 34 & 俄勒冈 D1X",
              sublabel: "100% 自有核心资产",
              badge: "全资掌控",
              tone: "good",
              cells: [
                "Intel 4/3（爱尔兰）· 18A/14A 研发（俄勒冈）",
                "2026.04 以 $142 亿回购 Apollo 49% 股权",
                "爱尔兰重归 100% 自有，彻底堵住欧洲产线利润外流。",
              ],
            },
            {
              label: "新墨西哥 & 马来西亚槟城",
              sublabel: "先进封装双引擎",
              badge: "一期已投产",
              tone: "good",
              cells: [
                "EMIB-T / Foveros 先进封装",
                "北美与亚洲双基地同步运行",
                "承接台积电 CoWoS 溢出、服务微软与云大厂最快变现抓手。",
              ],
            },
            {
              label: "俄亥俄 & 德国/波兰 & 以色列",
              sublabel: "收缩与风险区",
              badge: "止血 / 高危",
              tone: "bad",
              cells: [
                "俄亥俄延期至 2030–2031；德国/波兰已取消",
                "以色列 Kiryat Gat 发生 NF₃ 爆炸（Fab 28 停产损 $6 亿）",
                "砍掉欧洲项目展现资本纪律，以色列事故凸显冲突区产能脆弱。",
              ],
            },
            {
              label: "中国区压力测试：中度脱钩（-30%）",
              sublabel: "出口管制 + 信创加速",
              badge: "EPS -$0.24",
              tone: "warn",
              rowKind: "subtotal",
              cells: [
                { text: "年营收 −$45 亿", delta: "合并 −7%", deltaTone: "bad", status: "warn", tone: "warn" },
                { text: "主业营业利润 −$14–$16 亿", tone: "warn" },
                "拉低 2028E EPS 约 $0.22–$0.25，压制 CCPG 现金牛复苏斜率。",
              ],
            },
            {
              label: "中国区压力测试：极端反制（-50%）",
              sublabel: "美国政府持股政治反噬",
              badge: "EPS -$0.40",
              tone: "bad",
              rowKind: "subtotal",
              cells: [
                { text: "年营收 −$75 亿", delta: "合并 −12%", deltaTone: "bad", status: "bad", tone: "bad" },
                { text: "主业营业利润 −$23–$26 亿", tone: "bad" },
                "拉低 2028E EPS ~$0.38–$0.42、削弱 SOTP ~$400 亿，直击熊市下沿。",
              ],
            },
          ],
          callout: {
            title: "流动性体检结论：绝非「资金链断裂」逻辑",
            body: "2026E–2028E 现金流桥测算显示，即便 2027 年净 CapEx 冲至 $220–$260 亿导致 FCF 维持 -$40 至 -$60 亿，账面仍留守 $440–$480 亿现金 + $105 亿未动用信贷/商票，不会被迫低位流血增发；真正要防的是中国区需求失血与 14A 良率。",
            tone: "warn",
          },
        },
        formula: {
          title: "中国区敞口 EPS 压力测试公式",
          expression: "ΔEPS ≈ 中国区年营收 ($150 亿) × 降幅 × 主业营业利润率 (~33%) × (1 − 税率) ÷ 稀释股本 (5.31B)",
          variables: [
            { symbol: "$150 亿", meaning: "大中华区年化营收敞口（占合并营收 25%–29%）" },
            { symbol: "5.31B", meaning: "2026 Q3 公开发行后的最新全稀释股本基数" },
          ],
        },
      },
      en: {
        title: "Cash Bridge, Global Fab Footprint & China Stress Test",
        stance: "$54B cash easily bridges the 2027 negative-FCF valley, but 25%–29% China exposure is the biggest unpriced grey rhino",
        summary:
          "Q3's $23B equity raise lifted cash to $54B (first net cash in 17 quarters), while cancelling Germany/Poland fabs stopped CapEx bleed. The key tail risk is a dual squeeze on China sales after the US government became a top shareholder.",
        sheet: {
          caption: "Global Fab Footprint (Late 2026) & Greater China Sensitivity Stress Test",
          kpis: [
            { label: "Cash & ST Inv (Q3)", value: "$54.0B", note: "+$3.87B net cash (17-qtr first)", tone: "good" },
            { label: "Credit Rating", value: "BBB Stable", note: "S&P/Fitch BBB + $10.5B unused lines", tone: "good" },
            { label: "2027E Adj. FCF", value: "-$4B to -$6B", note: "Ending cash still $44B–$48B", tone: "warn" },
            { label: "China Revenue Share", value: "25%–29%", note: "~$14.5B–$15B/yr #1 country market", tone: "bad" },
          ],
          headers: ["Node / Exposure Metric", "Late-2026 Status / Shock", "Asset & Earnings Implication"],
          rows: [
            {
              label: "Arizona Fabs 52 & 62",
              sublabel: "US Leading-Edge Core",
              badge: "Brookfield 49%",
              tone: "warn",
              cells: [
                "18A / 14A high-volume manufacturing",
                "Fab 52 in 18A HVM; Fab 62 installing tools (early 2028)",
                "Backbone of US foundry, but 49% JV profits flow to Brookfield NCI.",
              ],
            },
            {
              label: "Ireland Fab 34 & Oregon D1X",
              sublabel: "100% Wholly Owned",
              badge: "Full Control",
              tone: "good",
              cells: [
                "Intel 4/3 (Ireland) · 18A/14A R&D (Oregon)",
                "Bought back Apollo's 49% Fab 34 stake for $14.2B (Apr 2026)",
                "100% ownership restored in Europe, eliminating long-term NCI leakage.",
              ],
            },
            {
              label: "New Mexico & Penang, Malaysia",
              sublabel: "Packaging Twin Hubs",
              badge: "Phase 1 Live",
              tone: "good",
              cells: [
                "EMIB-T / Foveros advanced packaging",
                "Operational across both US and Asia hubs",
                "Fastest monetization engine capturing TSMC CoWoS overflow.",
              ],
            },
            {
              label: "Ohio, Germany/Poland & Israel",
              sublabel: "Pruned / High Risk",
              badge: "Discipline / Blast",
              tone: "bad",
              cells: [
                "Ohio pushed to 2030–2031; Magdeburg & Poland cancelled",
                "Fatal NF₃ explosion at Israel Kiryat Gat ($600M Q4 hit)",
                "European cancellations saved billions; Israel highlights conflict-zone risk.",
              ],
            },
            {
              label: "China Stress: Moderate (-30%)",
              sublabel: "Export Controls + Xinchuang",
              badge: "EPS -$0.24",
              tone: "warn",
              rowKind: "subtotal",
              cells: [
                { text: "−$4.5B/yr revenue", delta: "−7% consol.", deltaTone: "bad", status: "warn", tone: "warn" },
                { text: "−$1.4B to −$1.6B core EBIT", tone: "warn" },
                "Cuts 2028E EPS by ~$0.22–$0.25, dragging CCPG cash cow recovery.",
              ],
            },
            {
              label: "China Stress: Severe (-50%)",
              sublabel: "US-Gov Stake Backlash",
              badge: "EPS -$0.40",
              tone: "bad",
              rowKind: "subtotal",
              cells: [
                { text: "−$7.5B/yr revenue", delta: "−12% consol.", deltaTone: "bad", status: "bad", tone: "bad" },
                { text: "−$2.3B to −$2.6B core EBIT", tone: "bad" },
                "Cuts 2028E EPS by ~$0.38–$0.42 and SOTP by ~$40B, testing Bear case.",
              ],
            },
          ],
          callout: {
            title: "Liquidity Verdict: Zero Bankruptcy or Panic-Dilution Risk",
            body: "Even with 2027E net CapEx peaking at $22B–$26B and FCF at -$4B to -$6B, Intel retains $44B–$48B cash plus $10.5B unused facilities. The real tail risks are China decoupling and 14A yields.",
            tone: "warn",
          },
        },
        formula: {
          title: "Greater China EPS Stress-Test Formula",
          expression: "ΔEPS ≈ China Rev ($15B) × Shock% × Core OPM (~33%) × (1 − Tax) ÷ Diluted Shares (5.31B)",
          variables: [
            { symbol: "$15B", meaning: "Annualized Greater China revenue exposure (25%–29% of total)" },
            { symbol: "5.31B", meaning: "Post-Q3 2026 offering fully diluted share count" },
          ],
        },
      },
      ja: {
        "title": "キャッシュフロー基盤、世界工場配置と中国エクスポージャー検証",
        "stance": "現金540億ドルは2027年のFCF赤字の谷を容易に越えられるが、売上25%〜29%を占める中国市場が最大の地政学リスクである",
        "summary": "2026年Q3の230億ドル増資で手元現金は540億ドルへ積み上がり（17四半期ぶりのネットキャッシュ）、独・波工場の中止も止血に寄与した。市場がなお十分に織り込んでいないテールリスクは、米国政府が大株主となった後の中国事業に対する「輸出規制＋国産代替」の挟み撃ちである。",
        "sheet": {
          "caption": "世界主要生産拠点（2026年末時点）および中華圏エクスポージャー・ストレステスト",
          "kpis": [
            {
              "label": "現金・短期投資（Q3）",
              "value": "$540.1億",
              "note": "ネットキャッシュ +$38.7億（17季ぶりプラス）",
              "tone": "good"
            },
            {
              "label": "投資適格格付け",
              "value": "BBB 安定",
              "note": "S&P BBB / Fitch BBB＋未使用枠 $105億",
              "tone": "good"
            },
            {
              "label": "2027E 予想FCF",
              "value": "-$40〜-$60億",
              "note": "期末現金はなお $440〜$480億を維持",
              "tone": "warn"
            },
            {
              "label": "中国売上比率（過去水準）",
              "value": "25%–29%",
              "note": "年率約$145〜$150億の最大単一市場",
              "tone": "bad"
            }
          ],
          "headers": [
            "主要ノード / エクスポージャー指標",
            "2026年末の最新状況 / シナリオ衝撃",
            "資産・収益へのインプリケーション"
          ],
          "rows": [
            {
              "label": "米アリゾナ Fab 52/62",
              "sublabel": "米国本土の前工程主力拠点",
              "badge": "Brookfield 49%",
              "tone": "warn",
              "cells": [
                "18A / 14A オングストローム量産",
                "Fab 52は18A稼働済み、Fab 62は装置搬入中（2028年初満稼働）",
                "米国本土生産の中核だが、稼働後は49%のSCIP非支配持分流出を計上する必要。"
              ]
            },
            {
              "label": "アイルランド Fab 34＆オレゴン D1X",
              "sublabel": "100%自社保有のコア資産",
              "badge": "完全支配",
              "tone": "good",
              "cells": [
                "Intel 4/3（愛）・18A/14A研究開発（オレゴン）",
                "2026年4月に142億ドルでApollo保有49%を買戻し",
                "アイルランドが100%自社保有へ復帰し、欧州ラインの利益流出を完全遮断。"
              ]
            },
            {
              "label": "ニューメキシコ＆マレーシア・ペナン",
              "sublabel": "先端パッケージング双発拠点",
              "badge": "第1期稼働済",
              "tone": "good",
              "cells": [
                "EMIB-T / Foveros 先端パッケージング",
                "北米・アジアの2拠点が同時稼働",
                "TSMC CoWoSの溢れ需要を受け、Microsoft等へ最速で現金化する実働部隊。"
              ]
            },
            {
              "label": "オハイオ・独/波・イスラエル",
              "sublabel": "縮小・高リスク拠点",
              "badge": "止血 / 高リスク",
              "tone": "bad",
              "cells": [
                "オハイオは2030〜2031年へ延期、独/波は中止",
                "イスラエルKiryat GatでNF₃爆発事故（Fab 28停止で6億ドル損失）",
                "欧州案件の中止は資本規律を示したが、イスラエル事故は紛争地拠点の脆弱性を露呈。"
              ]
            },
            {
              "label": "中国ストレステスト：中程度デカップリング（-30%）",
              "sublabel": "輸出規制＋国産代替加速",
              "badge": "EPS -$0.24",
              "tone": "warn",
              "rowKind": "subtotal",
              "cells": [
                {
                  "text": "年商 −$45億",
                  "delta": "連結 −7%",
                  "deltaTone": "bad",
                  "status": "warn",
                  "tone": "warn"
                },
                {
                  "text": "主力営業利益 −$14–$16億",
                  "tone": "warn"
                },
                "2028E EPSを約$0.22〜$0.25押し下げ、CCPGキャッシュカウの回復鈍化を招く。"
              ]
            },
            {
              "label": "中国ストレステスト：極端対抗（-50%）",
              "sublabel": "米政府出資に伴う政治的反発",
              "badge": "EPS -$0.40",
              "tone": "bad",
              "rowKind": "subtotal",
              "cells": [
                {
                  "text": "年商 −$75億",
                  "delta": "連結 −12%",
                  "deltaTone": "bad",
                  "status": "bad",
                  "tone": "bad"
                },
                {
                  "text": "主力営業利益 −$23–$26億",
                  "tone": "bad"
                },
                "2028E EPSを約$0.38〜$0.42押し下げ、SOTPを約$400億毀損し弱気下限を直撃。"
              ]
            }
          ],
          "callout": {
            "title": "流動性診断の結論：「資金繰り破綻」シナリオではない",
            "body": "2026E〜2028Eキャッシュブリッジ試算では、2027年純CapExが220〜260億ドルへ膨らみFCFが-40〜-60億ドルとなっても、手元現金440〜480億ドル＋未使用枠105億ドルが残るため安値での出血増資リスクは低い。本当に警戒すべきは中国需要の剥落と14A歩留まりである。",
            "tone": "warn"
          }
        },
        "formula": {
          "title": "中華圏エクスポージャー EPSストレステスト算式",
          "expression": "ΔEPS ≈ 中国年商 ($150億) × 下落率 × 主力営業利益率 (~33%) × (1 − 税率) ÷ 希薄化後株式数 (5.31B)",
          "variables": [
            {
              "symbol": "$150億",
              "meaning": "中華圏の年率売上エクスポージャー（連結売上の25%〜29%）"
            },
            {
              "symbol": "5.31B",
              "meaning": "2026年Q3公募増資後の最新完全希薄化後株式数"
            }
          ]
        }
      },
      ko: {
        "title": "현금흐름 기반, 글로벌 팹 배치 및 중국 익스포저 스트레스 테스트",
        "stance": "현금 540억 달러는 2027년 FCF 적자 골짜기를 충분히 버텨내지만, 매출 25%~29%를 차지하는 중국 시장은 최대 지정학 회색 코뿔소다",
        "summary": "2026년 Q3 230억 달러 공모 증자로 보유 현금이 540억 달러로 불어나며 17개 분기 만에 순현금 전환했고, 독일·폴란드 공장 철회로 출혈도 크게 줄였다. 시장이 아직 충분히 반영하지 못한 꼬리 리스크는 미국 정부가 대주주가 된 뒤 중국 사업이 「수출 통제 + 국산 대체」 양면 압박에 직면하는 시나리오다.",
        "sheet": {
          "caption": "글로벌 핵심 생산 거점(2026년 말) 및 중화권 익스포저 스트레스 테스트",
          "kpis": [
            {
              "label": "현금 및 단기투자 (Q3)",
              "value": "$540.1억",
              "note": "순현금 +$38.7억 (17분기 첫 플러스)",
              "tone": "good"
            },
            {
              "label": "투자적격 신용등급",
              "value": "BBB 안정적",
              "note": "S&P/Fitch BBB + 미사용 한도 $105억",
              "tone": "good"
            },
            {
              "label": "2027E 예상 FCF",
              "value": "-$40 ~ -$60억",
              "note": "기말 현금 여전히 $440~$480억 유지",
              "tone": "warn"
            },
            {
              "label": "중국 매출 비중 (과거)",
              "value": "25%–29%",
              "note": "연환산 ~$145~$150억 최대 단일 시장",
              "tone": "bad"
            }
          ],
          "headers": [
            "핵심 거점 / 익스포저 지표",
            "2026년 말 최신 현황 / 충격 시나리오",
            "자산 및 실적 함의"
          ],
          "rows": [
            {
              "label": "미국 애리조나 Fab 52/62",
              "sublabel": "미국 본토 전공정 주력 기지",
              "badge": "Brookfield 49%",
              "tone": "warn",
              "cells": [
                "18A / 14A 옹스트롬 양산",
                "Fab 52 18A 가동 중; Fab 62 장비 반입 중(2028년 초 풀가동)",
                "미국 본토 생산의 중추이나 가동 후 49% SCIP 비지배지분 배분 차감 필수."
              ]
            },
            {
              "label": "아일랜드 Fab 34 & 오리건 D1X",
              "sublabel": "100% 자체 보유 핵심 자산",
              "badge": "완전 통제",
              "tone": "good",
              "cells": [
                "Intel 4/3(아일랜드) · 18A/14A R&D(오리건)",
                "2026년 4월 $142억에 Apollo 지분 49% 재매입",
                "아일랜드 100% 자체 소유 복원, 유럽 생산라인 이익 유출 완전 차단."
              ]
            },
            {
              "label": "뉴멕시코 & 말레이시아 페낭",
              "sublabel": "첨단 패키징 투트랙 허브",
              "badge": "1기 가동 중",
              "tone": "good",
              "cells": [
                "EMIB-T / Foveros 첨단 패키징",
                "북미·아시아 양대 기지 동시 가동",
                "TSMC CoWoS 낙수 물량과 마이크로소프트 등 클라우드 수주를 가장 빨리 현금화."
              ]
            },
            {
              "label": "오하이오 & 독일/폴란드 & 이스라엘",
              "sublabel": "축소 및 고위험 구역",
              "badge": "지혈 / 고위험",
              "tone": "bad",
              "cells": [
                "오하이오 2030~2031년 순연; 독일/폴란드 취소",
                "이스라엘 Kiryat Gat NF₃ 폭발 사고(Fab 28 중단 $6억 손실)",
                "유럽 프로젝트 철회는 자본 규율을 증명했으나 이스라엘 사고는 분쟁지역 취약성 노출."
              ]
            },
            {
              "label": "중국 스트레스 테스트: 중도 디커플링 (-30%)",
              "sublabel": "수출 통제 + 국산 대체 가속",
              "badge": "EPS -$0.24",
              "tone": "warn",
              "rowKind": "subtotal",
              "cells": [
                {
                  "text": "연매출 −$45억",
                  "delta": "연결 −7%",
                  "deltaTone": "bad",
                  "status": "warn",
                  "tone": "warn"
                },
                {
                  "text": "본업 영업이익 −$14–$16억",
                  "tone": "warn"
                },
                "2028E EPS를 약 $0.22~$0.25 낮추며 CCPG 캐시카우 회복 기울기 둔화."
              ]
            },
            {
              "label": "중국 스트레스 테스트: 극단 보복 (-50%)",
              "sublabel": "미국 정부 지분 참여 정치 역풍",
              "badge": "EPS -$0.40",
              "tone": "bad",
              "rowKind": "subtotal",
              "cells": [
                {
                  "text": "연매출 −$75억",
                  "delta": "연결 −12%",
                  "deltaTone": "bad",
                  "status": "bad",
                  "tone": "bad"
                },
                {
                  "text": "본업 영업이익 −$23–$26억",
                  "tone": "bad"
                },
                "2028E EPS ~$0.38~$0.42 하락 및 SOTP ~$400억 훼손, 베어 케이스 하단 직격."
              ]
            }
          ],
          "callout": {
            "title": "유동성 진단 결론: 「자금 경색 파산」 논리가 아니다",
            "body": "2026E~2028E 현금흐름 브리지상 2027년 순 CapEx가 $220~$260억으로 정점을 찍어 FCF가 -$40~-$60억을 기록해도 기말 현금 $440~$480억 + 미사용 한도 $105억이 남아 저점 출혈 증자 위험은 낮다. 진짜 경계할 변수는 중국 수요 이탈과 14A 수율이다.",
            "tone": "warn"
          }
        },
        "formula": {
          "title": "중화권 익스포저 EPS 스트레스 테스트 공식",
          "expression": "ΔEPS ≈ 중국 연매출 ($150억) × 감소폭 × 본업 OPM (~33%) × (1 − 세율) ÷ 희석 주식수 (5.31B)",
          "variables": [
            {
              "symbol": "$150억",
              "meaning": "중화권 연환산 매출 익스포저 (연결 매출의 25%~29%)"
            },
            {
              "symbol": "5.31B",
              "meaning": "2026년 Q3 공모 증자 이후 최신 완전 희석 주식수"
            }
          ]
        }
      },
    },

    // 10. Feishu Rich Sheet: Top Holders & 13F (2026 Q3)
    {
      id: "holders",
      released: true,
      layout: "sheet",
      source: "SEC Form 13F（截至 2026-09-30）；美国商务部持股申报",
      zh: {
        title: "顶级投资人与 13F 动向全景（2026 Q3）",
        stance: "极其罕见的「美国国家资本 + 产业巨头交叉持股 + 顶级对冲基金激进博弈」三方同框格局",
        summary:
          "在 10 月底暴跌前，2026 Q3 顶级机构呈现鲜明分化：贝莱德与先锋领航稳步增配，软银把 64% 美股组合孤注一掷押在英特尔，索罗斯与 Tiger/Coatue 集体加仓，唯独 NVIDIA 逢高精准减持 25% 收回全部本金。",
        sheet: {
          caption: "2026 Q3 末核心战略股东与机构 13F 持仓变动一览",
          headers: ["持仓股数（2026 Q3）", "季度变动", "战略意图与买方信号解读"],
          rows: [
            {
              label: "美国政府（非 13F）",
              sublabel: "最大战略单一股东",
              badge: "稀释后 ~8.2%",
              tone: "info",
              cells: [
                "4.333 亿股（成本 $20.47）",
                "2025.08 债转股锁定",
                "按 $62.54 仍浮盈 >200%，附带代工控股权认股权证锁死分拆底线。",
              ],
            },
            {
              label: "BlackRock & Vanguard",
              sublabel: "指数长线压舱石",
              badge: "稳步回补",
              tone: "good",
              cells: [
                "4.605 亿股 / 3.093 亿股",
                "+7.98% / +8.44%",
                "随市值重估与股本扩张持续回补核心底仓，合计持股超 7.7 亿股。",
              ],
            },
            {
              label: "SoftBank（软银）",
              sublabel: "产业豪赌派",
              badge: "占 13F 64%",
              tone: "warn",
              cells: [
                "8,696 万股（Q3 末 $104.5 亿）",
                "坚定持有",
                "占软银美股 13F 组合高达 ~64%，孙正义重仓押注美国本土算力制造复兴。",
              ],
            },
            {
              label: "NVIDIA（英伟达）",
              sublabel: "产业战略股东",
              badge: "减持 25%",
              tone: "neutral",
              cells: [
                "1.611 亿股（Q3 末 $193.7 亿）",
                "-25%（-5,369 万股）",
                "逢高兑现收回全部 $50 亿本金，剩余持仓仍占其美股 13F ~40%。",
              ],
            },
            {
              label: "Soros / Tiger / Coatue / Lone Pine",
              sublabel: "顶级对冲基金阵营",
              badge: "集体加仓",
              tone: "good",
              cells: [
                "Soros 238 万股等",
                "Soros 暴增 23x；Lone Pine 新建",
                "博弈 18A 反转与数据中心爆发；10 月暴跌后 Q4 动向值得重点跟踪。",
              ],
            },
          ],
          callout: {
            title: "隐形资产去重清单（SOTP 独立计价）",
            body: "除 $540.1 亿账面现金外，Intel 仍握有三大高壁垒股权资产：① Mobileye 控股权（收购 Mentee Robotics 布局物理 AI）；② Altera 49% 权益法持股（已秘密递交 2026 年底美股 IPO 申请，拟募资超 $20 亿）；③ IMS Nanofabrication（多光束光刻掩膜写入全球垄断者）。合计扣除潜在税负后估 $180–$260 亿。",
            tone: "tip",
          },
        },
      },
      en: {
        title: "Top Shareholders & Q3 2026 13F Activity",
        stance: "A rare three-way lineup: U.S. sovereign equity, strategic tech giants, and aggressive hedge funds",
        summary:
          "Heading into Q4, BlackRock and Vanguard added steadily, SoftBank kept 64% of its US 13F in Intel, hedge funds piled in, while NVIDIA prudently trimmed 25% to recoup its original $5B principal.",
        sheet: {
          caption: "Key Strategic Shareholders & Institutional 13F Positions (End of Q3 2026)",
          headers: ["Shares Held (Q3 2026)", "QoQ Change", "Strategic Intent & Buy-Side Signal"],
          rows: [
            {
              label: "U.S. Government (Non-13F)",
              sublabel: "Anchor Strategic Holder",
              badge: "~8.2% Diluted",
              tone: "info",
              cells: [
                "433.3M shares ($20.47 cost)",
                "Locked since Aug 2025",
                "Still >200% gain at $62.54; warrants lock Intel's majority foundry control.",
              ],
            },
            {
              label: "BlackRock & Vanguard",
              sublabel: "Passive Index Anchors",
              badge: "Adding",
              tone: "good",
              cells: [
                "460.5M / 309.3M shares",
                "+7.98% / +8.44%",
                "Combined >770M shares, scaling back up alongside equity issuance.",
              ],
            },
            {
              label: "SoftBank",
              sublabel: "Concentrated Bet",
              badge: "64% of 13F",
              tone: "warn",
              cells: [
                "86.96M shares ($10.45B at Q3 end)",
                "Held steady",
                "Represents ~64% of SoftBank's US 13F — massive conviction in US fab revival.",
              ],
            },
            {
              label: "NVIDIA",
              sublabel: "Strategic Tech Partner",
              badge: "Trimmed 25%",
              tone: "neutral",
              cells: [
                "161.1M shares ($19.37B at Q3 end)",
                "-25% (-53.69M shares)",
                "Locked in full $5B cost basis; remaining stake still ~40% of NVDA 13F.",
              ],
            },
            {
              label: "Soros / Tiger / Coatue / Lone Pine",
              sublabel: "Top Hedge Funds",
              badge: "Broad Buying",
              tone: "good",
              cells: [
                "Soros 2.38M shares, etc.",
                "Soros +23x; Lone Pine new",
                "Betting on 18A turnaround and DCAI surge; watch Q4 13Fs post-crash.",
              ],
            },
          ],
          callout: {
            title: "Hidden Equity Assets (Deduplicated in SOTP)",
            body: "Beyond $54B cash, Intel holds: (1) Mobileye majority stake (acquired Mentee Robotics for Physical AI); (2) Altera 49% equity stake (confidentially filed for late-2026 IPO seeking $2B+); (3) IMS Nanofabrication (multi-beam mask writer monopoly). Net of tax discount: $18B–$26B.",
            tone: "tip",
          },
        },
      },
      ja: {
        "title": "主要株主と機関投資家13F動向（2026年Q3）",
        "stance": "「米国国家資本＋産業巨頭の資本提携＋トップヘッジファンドの積極勝負」が同居する極めて稀な株主構成",
        "summary": "10月末の急落前となる2026年Q3時点で主要機関の姿勢は鮮明に分かれた。BlackRockとVanguardが着実に買い増し、ソフトバンクは米国株13Fの64%をインテルへ集中投資、ソロスやTiger/Coatueも買い増す一方、NVIDIAのみ高値で25%を的確に売却し元本全額を回収した。",
        "sheet": {
          "caption": "2026年Q3末 主要戦略株主および機関投資家13F保有変動一覧",
          "headers": [
            "保有株数（2026年Q3）",
            "前四半期比変動",
            "戦略意図とバイサイド・シグナル解釈"
          ],
          "rows": [
            {
              "label": "米国政府（非13F）",
              "sublabel": "筆頭戦略株主",
              "badge": "希薄化後 約8.2%",
              "tone": "info",
              "cells": [
                "4.333億株（取得単価 $20.47）",
                "2025年8月の株式転換で固定",
                "株価$62.54でも含み益200%超。ファウンドリ支配権を縛るワラントが分離売却の下限をロック。"
              ]
            },
            {
              "label": "BlackRock & Vanguard",
              "sublabel": "インデックス長期安定株主",
              "badge": "着実に買い増し",
              "tone": "good",
              "cells": [
                "4.605億株 / 3.093億株",
                "+7.98% / +8.44%",
                "時価総額再評価と増資に伴いコア保有を継続積み増し、2社合計で7.7億株超。"
              ]
            },
            {
              "label": "SoftBank（ソフトバンク）",
              "sublabel": "産業集中投資派",
              "badge": "13Fの64%を占有",
              "tone": "warn",
              "cells": [
                "8,696万株（Q3末評価額 $104.5億）",
                "強気ホールド継続",
                "ソフトバンク米国株13Fの約64%を占め、孫正義氏が米国本土半導体製造の復権に巨額ベット。"
              ]
            },
            {
              "label": "NVIDIA（エヌビディア）",
              "sublabel": "産業戦略株主",
              "badge": "25%一部売却",
              "tone": "neutral",
              "cells": [
                "1.611億株（Q3末評価額 $193.7億）",
                "-25%（-5,369万株）",
                "高値圏で50億ドルの元本全額を回収済み。残存株もNVIDIA米国13Fの約40%を占有。"
              ]
            },
            {
              "label": "Soros / Tiger / Coatue / Lone Pine",
              "sublabel": "トップヘッジファンド陣営",
              "badge": "一斉買い増し",
              "tone": "good",
              "cells": [
                "Soros 238万株など",
                "Soros 23倍増；Lone Pine新規取得",
                "18A反転とデータセンター急伸に賭ける動き。10月急落後のQ4 13F動向を要注視。"
              ]
            }
          ],
          "callout": {
            "title": "隠れ保有資産の重複排除リスト（SOTP独立評価）",
            "body": "手元現金540.1億ドル以外に、Intelは3つの高参入障壁な株式資産を保有する。①Mobileye支配持分（Mentee Robotics買収でフィジカルAI展開）、②Altera 49%持分法適用株式（2026年末の米IPOを非公開申請済み、調達額20億ドル超予定）、③IMS Nanofabrication（マルチビーム露光マスク描画装置の独占企業）。潜在税負担控除後で180〜260億ドル相当。",
            "tone": "tip"
          }
        }
      },
      ko: {
        "title": "핵심 전략 주주 및 기관 13F 동향 (2026년 Q3)",
        "stance": "「미국 국가 자본 + 산업 거두 교차 지분 + 톱티어 헤지펀드 공격 베팅」이 한자리에 모인 초희귀 주주 구도",
        "summary": "10월 말 폭락 직전인 2026년 Q3 기준 기관 동향은 뚜렷이 갈렸다. 블랙록과 뱅가드는 꾸준히 비중을 늘렸고 소프트뱅크는 미국 13F 포트폴리오의 64%를 인텔에 집중했으며, 소로스와 Tiger/Coatue도 일제히 매수한 반면 NVIDIA만 고점에서 25%를 정교하게 매도해 원금 전액을 회수했다.",
        "sheet": {
          "caption": "2026년 Q3 말 핵심 전략 주주 및 기관 13F 보유 변동 현황",
          "headers": [
            "보유 주식수 (2026년 Q3)",
            "전분기 대비 변동",
            "전략적 의도 및 바이사이드 시그널 해석"
          ],
          "rows": [
            {
              "label": "미국 정부 (비 13F)",
              "sublabel": "최대 전략 단일 주주",
              "badge": "희석 후 ~8.2%",
              "tone": "info",
              "cells": [
                "4.333억 주 (매입 단가 $20.47)",
                "2025년 8월 출자전환 고정",
                "주가 $62.54 기준 평가익 200% 초과. 파운드리 지배권 고정 워런트로 매각 하한선 차단."
              ]
            },
            {
              "label": "BlackRock & Vanguard",
              "sublabel": "패시브 장기 앵커",
              "badge": "꾸준한 매입",
              "tone": "good",
              "cells": [
                "4.605억 주 / 3.093억 주",
                "+7.98% / +8.44%",
                "시총 재평가 및 유상증자에 맞춰 핵심 물량 지속 보충, 합산 7.7억 주 초과 보유."
              ]
            },
            {
              "label": "SoftBank (소프트뱅크)",
              "sublabel": "산업 집중 베팅",
              "badge": "13F 비중 64%",
              "tone": "warn",
              "cells": [
                "8,696만 주 (Q3 말 $104.5억)",
                "확고한 보유",
                "소프트뱅크 미국 13F의 약 64% 차지 — 손정의 회장의 미국 본토 반도체 제조 부활 승부수."
              ]
            },
            {
              "label": "NVIDIA (엔비디아)",
              "sublabel": "산업 전략 주주",
              "badge": "25% 일부 매도",
              "tone": "neutral",
              "cells": [
                "1.611억 주 (Q3 말 $193.7억)",
                "-25% (-5,369만 주)",
                "고점 실현으로 $50억 원금 전액 회수 완료. 잔여 지분도 NVDA 13F의 ~40% 비중 유지."
              ]
            },
            {
              "label": "Soros / Tiger / Coatue / Lone Pine",
              "sublabel": "글로벌 톱 헤지펀드",
              "badge": "일제 매수",
              "tone": "good",
              "cells": [
                "Soros 238만 주 등",
                "Soros 23배 급증; Lone Pine 신규",
                "18A 반전과 데이터센터 급성장에 베팅. 10월 폭락 이후 Q4 13F 변동 핵심 추적 대상."
              ]
            }
          ],
          "callout": {
            "title": "숨은 지분 자산 중복 제거 리스트 (SOTP 별도 산정)",
            "body": "장부 현금 540.1억 달러 외에 Intel은 세 가지 고진입장벽 지분 자산을 보유한다: ① Mobileye 경영권 지분(Mentee Robotics 인수로 피지컬 AI 진출), ② Altera 49% 지분법 투자(2026년 말 미국 IPO 비공개 신청, $20억+ 조달 목표), ③ IMS Nanofabrication(멀티빔 노광 마스크 라이터 글로벌 독점). 잠재 세금 차감 후 $180~$260억 평가.",
            "tone": "tip"
          }
        }
      },
    },

    // 11. Scenarios: 2028E Bull / Base / Bear + Consensus Variant + 7 KPIs / Kill Switch
    {
      id: "valuation",
      released: true,
      layout: "scenarios",
      source: "本报告去重 SOTP 与 2028E 稳态模型；华尔街 ~45–49 家卖方一致预期（2026-12）",
      zh: {
        title: "2028E 三情景标尺、一致预期分歧与证伪红线",
        stance: "去重 SOTP 落于 $51–$78/股；我们比卖方一致目标价（$89–$98）更审慎，静待 $48–$55 左侧安全垫或 14A 官宣",
        summary:
          "锚定 2028E 稀释股本 54.0 亿股（已含温和 SBC 稀释）与现价 $62.54，严格按 EPS × P/E 算出三情景每股目标价与市值区间，并附上每季必查的 7 项核心 KPI 与三条无条件止损红线。",
        scenarios: {
          caption: "锚定现价 $62.54（稀释市值 ~$3,319 亿）的 2028E 三情景目标价标尺（54.0 亿股）",
          cards: [
            {
              tag: "Bull · 牛市",
              title: "双引擎兑现（14A 拿下巨头大单 + 提前扭亏）",
              headline: "$83.6 – $112.5 / 股（+34% 至 +80%）",
              tone: "bull",
              range: {
                min: 83.6,
                max: 112.5,
                scaleMax: 120,
                baseline: 62.54,
                baselineLabel: "现价 $62.54",
                unit: "美元",
              },
              metrics: [
                { label: "2028E 稳态 EPS", value: "$3.80 – $4.50" },
                { label: "合理估值倍数", value: "22x – 25x P/E" },
                { label: "隐含目标市值", value: "$4,514 – $6,075 亿" },
              ],
              premise: "18A-P 满载 + 14A 拿下 Tesla/云巨头主力晶圆单 + EMIB-T 放量，Foundry 提前于 2028H1 扭亏；Nova Lake 重夺高端桌面份额。",
              verdict: "右侧趋势加仓信号：2027 Q1 14A PDK 1.0 落地后官宣 1–2 家 Tier-1 外单，且单季外部营收破 $10 亿。",
            },
            {
              tag: "Base · 基准",
              title: "缓慢修复（去重 SOTP 中枢 $51–$78）",
              headline: "$52.0 – $70.4 / 股（-17% 至 +13%）",
              tone: "base",
              range: {
                min: 52.0,
                max: 70.4,
                scaleMax: 120,
                baseline: 62.54,
                baselineLabel: "现价 $62.54",
                unit: "美元",
              },
              metrics: [
                { label: "2028E 稳态 EPS", value: "$2.60 – $3.20" },
                { label: "合理估值倍数", value: "20x – 22x P/E" },
                { label: "隐含目标市值", value: "$2,808 – $3,802 亿" },
              ],
              premise: "DCAI 保持双位数增长，PC 2027H2 随内存缓解复苏；Foundry 2028 年底打平（已扣除亚利桑那 Brookfield 49% SCIP 分流）。",
              verdict: "核心分歧：卖方一致目标价仍高悬 $89–$98（Hold），但我们认为 2027 负 FCF 与 53 亿股本稀释压制上半年空间，$48–$55 才是高赔率左侧安全垫。",
            },
            {
              tag: "Bear · 熊市",
              title: "代工泥潭 + 中国区脱钩双重打击",
              headline: "$25.2 – $36.0 / 股（-60% 至 -42%）",
              tone: "bear",
              range: {
                min: 25.2,
                max: 36.0,
                scaleMax: 120,
                baseline: 62.54,
                baselineLabel: "现价 $62.54",
                unit: "美元",
              },
              metrics: [
                { label: "2028E 稳态 EPS", value: "$1.40 – $1.80" },
                { label: "合理估值倍数", value: "18x – 20x P/E" },
                { label: "隐含目标市值", value: "$1,361 – $1,944 亿" },
              ],
              premise: "14A High-NA 良率滑铁卢 + 中国区脱钩 -30% 以上；Foundry 持续年亏 $50 亿+；AMD Venice 压垮 Xeon 利润率。",
              verdict: "无条件止损红线：14A 重大延期、DCAI 利润率失守 25%，或中国区突发 >50% 断崖流失。",
            },
          ],
          gauges: {
            title: "每季财报必查 7 项核心 KPI 仪表盘",
            items: [
              { index: "01", label: "Foundry 减亏与外部占比", signal: "单季亏损能否由 -$18.53 亿向 -$10 亿以内收窄？外部营收能否由 $4.06 亿（6.1%）迈向 $10 亿+？" },
              { index: "02", label: "18A-P 交付与 14A 签约", signal: "2027 Q1 14A PDK 1.0 后是否官宣第 2–3 家 Tier-1 外部晶圆客户？" },
              { index: "03", label: "DCAI 增速与 OPM 底线", signal: "直面 AMD EPYC Venice，能否守住 30%–35%+ 营业利润率（红线 25%）？" },
              { index: "04", label: "EMIB-T 外部封装放量", signal: "微软 Azure 与潜在云巨头封装单是否在 Foundry 收入中独立起量？" },
              { index: "05", label: "CapEx、FCF 与 SCIP NCI", signal: "2027 净 CapEx 是否受控、净现金是否守正，以及亚利桑那 Brookfield NCI 扣减幅度？" },
              { index: "06", label: "CCPG 毛利与内存拐点", signal: "合并 Non-GAAP 毛利率能否守住 38%+ 底线，PC 营收何时重回正增长？" },
              { index: "07", label: "中国区营收占比与合规", signal: "大中华区营收占比（历史 25%–29%）是否加速失血或遭遇新出口禁令？" },
            ],
          },
        },
      },
      en: {
        title: "2028E Scenario Ruler, Consensus Gap & Kill Switch",
        stance: "Deduplicated SOTP sits at $51–$78/sh; we are more cautious than the $89–$98 sell-side target, waiting for $48–$55 or 14A wins",
        summary:
          "Anchored on 5.4B diluted 2028E shares and $62.54 spot price, with exact EPS × P/E alignment, our variant perception vs. Wall Street consensus, and 7 quarterly KPIs.",
        scenarios: {
          caption: "2028E Target Price Ruler vs. $62.54 Spot (~$331.9B Diluted Cap · 5.4B 2028E Shares)",
          cards: [
            {
              tag: "Bull Case",
              title: "Twin-Engine Delivery (14A Mega-Wins + Early Breakeven)",
              headline: "$83.6 – $112.5 / sh (+34% to +80%)",
              tone: "bull",
              range: {
                min: 83.6,
                max: 112.5,
                scaleMax: 120,
                baseline: 62.54,
                baselineLabel: "Spot $62.54",
                unit: " USD",
              },
              metrics: [
                { label: "2028E Steady EPS", value: "$3.80 – $4.50" },
                { label: "Fair Multiple", value: "22x – 25x P/E" },
                { label: "Implied Mkt Cap", value: "$451B – $608B" },
              ],
              premise: "18A-P full + 14A lands Tesla/hyperscaler wafer deals + EMIB-T scales; Foundry breaks even in H1 2028; Nova Lake regains desktop share.",
              verdict: "Right-side add trigger: 1–2 Tier-1 14A wins post-Q1 2027 PDK 1.0 and external Foundry sales >$1B/qtr.",
            },
            {
              tag: "Base Case",
              title: "Gradual Repair (SOTP Midpoint $51–$78)",
              headline: "$52.0 – $70.4 / sh (-17% to +13%)",
              tone: "base",
              range: {
                min: 52.0,
                max: 70.4,
                scaleMax: 120,
                baseline: 62.54,
                baselineLabel: "Spot $62.54",
                unit: " USD",
              },
              metrics: [
                { label: "2028E Steady EPS", value: "$2.60 – $3.20" },
                { label: "Fair Multiple", value: "20x – 22x P/E" },
                { label: "Implied Mkt Cap", value: "$281B – $380B" },
              ],
              premise: "Double-digit DCAI growth, PC rebounds H2 2027; Foundry breaks even late 2028 (net of Brookfield 49% Arizona SCIP NCI).",
              verdict: "Variant view: Sell-side consensus sits at $89–$98 (Hold), underpricing 2027 negative FCF & 5.3B share dilution; $48–$55 is the high-odds entry zone.",
            },
            {
              tag: "Bear Case",
              title: "Foundry Quagmire + China Decoupling",
              headline: "$25.2 – $36.0 / sh (-60% to -42%)",
              tone: "bear",
              range: {
                min: 25.2,
                max: 36.0,
                scaleMax: 120,
                baseline: 62.54,
                baselineLabel: "Spot $62.54",
                unit: " USD",
              },
              metrics: [
                { label: "2028E Steady EPS", value: "$1.40 – $1.80" },
                { label: "Fair Multiple", value: "18x – 20x P/E" },
                { label: "Implied Mkt Cap", value: "$136B – $194B" },
              ],
              premise: "14A High-NA yield miss + >30% China drop; Foundry loses $5B+/yr; AMD Venice crushes Xeon margins.",
              verdict: "Kill Switch (Hard Stop): Major 14A delay, DCAI OPM <25%, or sudden >50% China revenue cliff.",
            },
          ],
          gauges: {
            title: "7 Mandatory Quarterly KPIs",
            items: [
              { index: "01", label: "Foundry Loss & External %", signal: "Does loss narrow from -$1.85B toward <-$1B, and external rev rise from $406M (6.1%) to $1B+?" },
              { index: "02", label: "18A-P Ramp & 14A Wins", signal: "Do 2–3 Tier-1 external wafer customers sign after Q1 2027 14A PDK 1.0?" },
              { index: "03", label: "DCAI Margin Defense", signal: "Can DCAI hold 30%–35%+ OPM (25% kill switch) against AMD EPYC Venice?" },
              { index: "04", label: "EMIB-T Packaging Scale", signal: "Do Microsoft Azure & hyperscaler packaging orders become a visible revenue pillar?" },
              { index: "05", label: "CapEx, FCF & SCIP NCI", signal: "Does net cash stay positive through 2027 peak CapEx, and what is Brookfield NCI drag?" },
              { index: "06", label: "CCPG Margin & Memory", signal: "Does Non-GAAP GM hold the 38%+ floor and when does PC return to YoY growth?" },
              { index: "07", label: "China Share & Compliance", signal: "Does Greater China share (25%–29% historical) erode faster or face new export bans?" },
            ],
          },
        },
      },
      ja: {
        "title": "2028E 3シナリオ物差し、コンセンサス乖離と損切りライン",
        "stance": "重複排除SOTPは51〜78ドル/株。セルサイド平均目標株価（89〜98ドル）より慎重姿勢をとり、48〜55ドルの下値余地または14A受注確定を待つ",
        "summary": "2028E希薄化後株式数54.0億株（緩やかなSBC希薄化織り込み）と現値62.54ドルを基準に、EPS×PERで3シナリオの目標株価・時価総額を厳密算出し、毎四半期チェックすべき7つのKPIと無条件の撤退レッドラインを整理した。",
        "scenarios": {
          "caption": "現値 $62.54（希薄化後時価総額 約$3,319億）対比の2028E 3シナリオ目標株価レンジ（54.0億株）",
          "cards": [
            {
              "tag": "Bull・強気",
              "title": "双発エンジン開花（14A大型受注＋前倒し黒字化）",
              "headline": "$83.6 – $112.5 / 株（+34%〜+80%）",
              "tone": "bull",
              "range": {
                "min": 83.6,
                "max": 112.5,
                "scaleMax": 120,
                "baseline": 62.54,
                "baselineLabel": "現値 $62.54",
                "unit": "ドル"
              },
              "metrics": [
                {
                  "label": "2028E 定常EPS",
                  "value": "$3.80 – $4.50"
                },
                {
                  "label": "適正評価倍率",
                  "value": "22x – 25x PER"
                },
                {
                  "label": "想定時価総額",
                  "value": "$4,514 – $6,075億"
                }
              ],
              "premise": "18A-P満稼働＋14AでTesla/クラウド大手の主力ウエハ獲得＋EMIB-T拡大によりFoundryが2028年上期に前倒し黒字化。Nova Lakeがハイエンド・デスクトップ奪還。",
              "verdict": "順張り買い増し条件：2027年Q1の14A PDK 1.0後にTier-1外部受注を1〜2社公式発表し、四半期外部売上が10億ドルを突破。"
            },
            {
              "tag": "Base・基本",
              "title": "緩やかな修復（重複排除SOTP中枢 $51–$78）",
              "headline": "$52.0 – $70.4 / 株（-17%〜+13%）",
              "tone": "base",
              "range": {
                "min": 52.0,
                "max": 70.4,
                "scaleMax": 120,
                "baseline": 62.54,
                "baselineLabel": "現値 $62.54",
                "unit": "ドル"
              },
              "metrics": [
                {
                  "label": "2028E 定常EPS",
                  "value": "$2.60 – $3.20"
                },
                {
                  "label": "適正評価倍率",
                  "value": "20x – 22x PER"
                },
                {
                  "label": "想定時価総額",
                  "value": "$2,808 – $3,802億"
                }
              ],
              "premise": "DCAIは2桁成長を維持しPCは2027年下期にメモリ緩和で回復。Foundryは2028年末に損益分岐（アリゾナBrookfield 49% SCIP控除後）。",
              "verdict": "市場との見解差：セルサイド平均目標株価はなお89〜98ドル（Hold）と高いが、2027年FCF赤字と53億株希薄化が前半の上値を抑えるため、48〜55ドルが高勝率の逆張りゾーン。"
            },
            {
              "tag": "Bear・弱気",
              "title": "ファウンドリ泥沼＋中国デカップリングの二重打撃",
              "headline": "$25.2 – $36.0 / 株（-60%〜-42%）",
              "tone": "bear",
              "range": {
                "min": 25.2,
                "max": 36.0,
                "scaleMax": 120,
                "baseline": 62.54,
                "baselineLabel": "現値 $62.54",
                "unit": "ドル"
              },
              "metrics": [
                {
                  "label": "2028E 定常EPS",
                  "value": "$1.40 – $1.80"
                },
                {
                  "label": "適正評価倍率",
                  "value": "18x – 20x PER"
                },
                {
                  "label": "想定時価総額",
                  "value": "$1,361 – $1,944億"
                }
              ],
              "premise": "14A High-NA歩留まり躓き＋中国売上30%超減。Foundryが年50億ドル超の赤字を継続し、AMD VeniceがXeon利益率を圧迫。",
              "verdict": "無条件の損切りレッドライン：14Aの大幅遅延、DCAI営業利益率25%割れ、または中国売上の50%超急落。"
            }
          ],
          "gauges": {
            "title": "毎四半期決算で必ず確認する7つのコアKPI",
            "items": [
              {
                "index": "01",
                "label": "Foundry赤字縮小と外部比率",
                "signal": "四半期赤字が-$18.53億から-$10億以内へ縮小するか？外部売上が$4.06億（6.1%）から$10億超へ伸びるか？"
              },
              {
                "index": "02",
                "label": "18A-P納入と14A受注契約",
                "signal": "2027年Q1の14A PDK 1.0後に第2・第3のTier-1外部ウエハ顧客が公表されるか？"
              },
              {
                "index": "03",
                "label": "DCAI成長とOPM防衛線",
                "signal": "AMD EPYC Veniceとの正面対決で営業利益率30%〜35%超（レッドライン25%）を守れるか？"
              },
              {
                "index": "04",
                "label": "EMIB-T外部パッケージ拡大",
                "signal": "Microsoft Azureおよび他のクラウド大手のパッケージ受注がFoundry売上の柱として顕在化するか？"
              },
              {
                "index": "05",
                "label": "CapEx・FCF・SCIP NCI",
                "signal": "2027年純CapExが制御されネットキャッシュを維持できるか、アリゾナBrookfield NCI控除幅はいくらか？"
              },
              {
                "index": "06",
                "label": "CCPG粗利率とメモリ転換点",
                "signal": "連結Non-GAAP粗利率が38%超の下限を守り、PC売上がいつプラス成長へ戻るか？"
              },
              {
                "index": "07",
                "label": "中国売上比率と規制動向",
                "signal": "中華圏売上比率（過去25%〜29%）の減少が加速していないか、新たな輸出規制がないか？"
              }
            ]
          }
        }
      },
      ko: {
        "title": "2028E 3대 시나리오 눈금자, 컨센서스 괴리 및 손절 레드라인",
        "stance": "중복 제거 SOTP는 $51~$78/주. 월가 컨센서스 목표가($89~$98)보다 보수적으로 보고 $48~$55 저점 안전마진 또는 14A 수주 확정을 기다린다",
        "summary": "2028E 희석 주식수 54.0억 주(완만한 SBC 희석 반영)와 현재가 $62.54를 기준으로 EPS × PER에 따라 3개 시나리오 목표주가와 시가총액을 엄밀히 산출하고, 분기별 필수 점검 7대 KPI와 무조건 손절 레드라인을 제시한다.",
        "scenarios": {
          "caption": "현재가 $62.54 (희석 시총 ~$3,319억) 대비 2028E 3대 시나리오 목표주가 눈금자 (54.0억 주)",
          "cards": [
            {
              "tag": "Bull · 강세",
              "title": "쌍발 엔진 실현 (14A 대형 수주 + 조기 흑자전환)",
              "headline": "$83.6 – $112.5 / 주 (+34% ~ +80%)",
              "tone": "bull",
              "range": {
                "min": 83.6,
                "max": 112.5,
                "scaleMax": 120,
                "baseline": 62.54,
                "baselineLabel": "현재가 $62.54",
                "unit": "달러"
              },
              "metrics": [
                {
                  "label": "2028E 정상 EPS",
                  "value": "$3.80 – $4.50"
                },
                {
                  "label": "적정 밸류에이션",
                  "value": "22x – 25x PER"
                },
                {
                  "label": "내재 목표 시총",
                  "value": "$4,514 – $6,075억"
                }
              ],
              "premise": "18A-P 풀가동 + 14A Tesla/클라우드 빅테크 주력 웨이퍼 수주 + EMIB-T 확대로 Foundry 2028년 상반기 조기 흑자전환; Nova Lake 하이엔드 데스크톱 점유율 탈환.",
              "verdict": "우측 추세 매수 신호: 2027년 Q1 14A PDK 1.0 이후 Tier-1 외부 고객 1~2곳 공식 발표 및 분기 외부 매출 $10억 돌파."
            },
            {
              "tag": "Base · 기본",
              "title": "완만한 회복 (중복 제거 SOTP 중심 $51–$78)",
              "headline": "$52.0 – $70.4 / 주 (-17% ~ +13%)",
              "tone": "base",
              "range": {
                "min": 52.0,
                "max": 70.4,
                "scaleMax": 120,
                "baseline": 62.54,
                "baselineLabel": "현재가 $62.54",
                "unit": "달러"
              },
              "metrics": [
                {
                  "label": "2028E 정상 EPS",
                  "value": "$2.60 – $3.20"
                },
                {
                  "label": "적정 밸류에이션",
                  "value": "20x – 22x PER"
                },
                {
                  "label": "내재 목표 시총",
                  "value": "$2,808 – $3,802억"
                }
              ],
              "premise": "DCAI 두 자릿수 성장 유지, PC는 2027년 하반기 메모리 완화 속 반등; Foundry는 2028년 말 손익분기 달성(애리조나 Brookfield 49% SCIP 차감 후).",
              "verdict": "핵심 차별화 시각: 셀사이드 평균 목표가는 여전히 $89~$98(Hold)로 높지만, 2027년 FCF 적자와 53억 주 희석이 상반기 상단을 제약하므로 $48~$55 구간이 고손익비 좌측 안전마진."
            },
            {
              "tag": "Bear · 약세",
              "title": "파운드리 수렁 + 중국 디커플링 이중 타격",
              "headline": "$25.2 – $36.0 / 주 (-60% ~ -42%)",
              "tone": "bear",
              "range": {
                "min": 25.2,
                "max": 36.0,
                "scaleMax": 120,
                "baseline": 62.54,
                "baselineLabel": "현재가 $62.54",
                "unit": "달러"
              },
              "metrics": [
                {
                  "label": "2028E 정상 EPS",
                  "value": "$1.40 – $1.80"
                },
                {
                  "label": "적정 밸류에이션",
                  "value": "18x – 20x PER"
                },
                {
                  "label": "내재 목표 시총",
                  "value": "$1,361 – $1,944억"
                }
              ],
              "premise": "14A High-NA 수율 차질 + 중국 매출 30% 이상 급감; Foundry 연 $50억+ 적자 지속; AMD Venice가 Xeon 마진 압박.",
              "verdict": "무조건 손절 레드라인: 14A 중대 지연, DCAI 영업이익률 25% 붕괴, 또는 중국 매출 50% 초과 급락."
            }
          ],
          "gauges": {
            "title": "매 분기 실적 발표 필수 점검 7대 핵심 KPI",
            "items": [
              {
                "index": "01",
                "label": "Foundry 적자 축소 및 외부 비중",
                "signal": "분기 적자가 -$18.53억에서 -$10억 이내로 줄어드는가? 외부 매출이 $4.06억(6.1%)에서 $10억+로 도약하는가?"
              },
              {
                "index": "02",
                "label": "18A-P 납품 및 14A 수주 계약",
                "signal": "2027년 Q1 14A PDK 1.0 배포 후 2~3번째 Tier-1 외부 웨이퍼 고객이 공식 발표되는가?"
              },
              {
                "index": "03",
                "label": "DCAI 성장 및 OPM 방어선",
                "signal": "AMD EPYC Venice와 정면 대결 속 30%~35%+ 영업이익률(레드라인 25%)을 지키는가?"
              },
              {
                "index": "04",
                "label": "EMIB-T 외부 패키징 확대",
                "signal": "Microsoft Azure와 잠재 클라우드 빅테크 패키징 수주가 Foundry 매출 축으로 가시화되는가?"
              },
              {
                "index": "05",
                "label": "CapEx, FCF 및 SCIP NCI",
                "signal": "2027년 순 CapEx 통제와 순현금 유지 여부, 그리고 애리조나 Brookfield NCI 차감 폭은?"
              },
              {
                "index": "06",
                "label": "CCPG 마진 및 메모리 변곡점",
                "signal": "연결 Non-GAAP 매출총이익률이 38%+ 하단을 지키고 PC 매출이 언제 플러스 전환하는가?"
              },
              {
                "index": "07",
                "label": "중국 매출 비중 및 규제 리스크",
                "signal": "중화권 매출 비중(과거 25%~29%) 이탈 가속화 또는 추가 수출 금지 조치가 발생하는가?"
              }
            ]
          }
        }
      },
    },

    // 12. Horizons: Can Intel become a 10x ($204.70 / $1.1T) stock for the US Government?
    {
      id: "trillion",
      released: true,
      layout: "horizons",
      source: "美国政府 $20.47 认购协议；Intel 2026–2030 产能与盈利反推模型",
      zh: {
        title: "终极思辨：能否成为美国政府「十倍股」与万亿市值？",
        stance: "成为政府十倍股（$204.70）与迈入 $1.1 万亿市值是同一道门槛——2027 几乎无望，2028–2030 具备 20%–30% 概率的高赔率期权",
        summary:
          "按 53.07–55 亿稀释股本测算，美国政府成本 $20.47 翻十倍正好对应 $1.09–$1.13 万亿美元市值（2026 年 6 月高点一度浮盈近 7 倍）。要稳稳站上万亿，必须在未来四年依次跨过三道硬关卡。",
        horizons: {
          caption: "从 2027 投资谷底到 2029–2030 万亿美元十倍股的三阶段演进蓝图",
          tiers: [
            {
              horizon: "2026 年底 – 2027 全年",
              altitude: "第一阶段 · 熬过谷底",
              title: "守住现金流与毛利底线，交付 14A 门票",
              vision: "2027 年几乎不可能冲刺万亿，核心任务是不犯错、不流血增发、稳住基本盘。",
              milestones: [
                "2026 年底–2027 Q1：Altera 美股 IPO 落地释放隐形资产估值；CES 2027 发布 Nova Lake 桌面架构。",
                "2027 Q1：Intel 14A PDK 1.0 正式交付，进入外部大客户 Design-in 决胜窗口。",
                "2027 H2：全球内存短缺缓解、PC 企稳回暖，14A 启动风险试产。",
              ],
              unlock: "2027 上半年 14A 外部大客户签约名单就将揭晓一半答案。",
              tone: "near",
            },
            {
              horizon: "2028 全年",
              altitude: "第二阶段 · 扭亏重估",
              title: "Foundry 打平，估值从「残次 IDM」切回「双引擎龙头」",
              vision: "亚利桑那 Fab 62 满产与 EMIB-T 放量推动代工止血，合并自由现金流重回 +$50–$100 亿正区间。",
              milestones: [
                "Foundry 外部年营收突破 $100–$150 亿，2028 年底实现营业利润盈亏平衡。",
                "守住 DCAI 数据中心 35%+ 稳态利润率，与 NVIDIA 联合定制芯片进入规模放量期。",
                "市值有望向 Bull 情景 $4,500–$6,000 亿（$84–$113/股）迈进。",
              ],
              unlock: "消除每年 $80 亿代工失血黑洞，是重估倍数的必要前提。",
              tone: "mid",
            },
            {
              horizon: "2029 – 2030+",
              altitude: "第三阶段 · 万亿十倍股期权",
              title: "同时打赢三场硬仗，填平 $250–$300 亿年净利鸿沟",
              vision: "按稳态 22x–25x P/E 反推，站稳 $1.1 万亿需 $400–$450 亿年净利（或 28x–30x 稀缺溢价对应 $350 亿+ 净利），稳态概率约 20%–30%。",
              milestones: [
                "硬仗 1（极高难度）：14A/10A 良率弯道超车，抢下全球先进代工 20%–25% 份额（年营收 $500 亿+，贡献 $120–$150 亿净利）。",
                "硬仗 2（中高难度）：守住 Xeon 基本盘并把 NVIDIA 联合定制与推理芯片做成百亿引擎（设计主业净利扩至 $220–$250 亿）。",
                "硬仗 3（外部催化）：作为美国本土唯一埃米级制造巨头，叠加关税/本土制造政策红利把倍数拔升至 25x–30x。",
              ],
              unlock: "成为「美国版台积电」+ 设计主业翻倍扩容 + 地缘稀缺溢价三者缺一不可。",
              tone: "far",
            },
          ],
        },
      },
      en: {
        title: "The Ultimate Bet: A 10x ($204.70 / $1.1T) Sovereign Winner?",
        stance: "A 10x return for the US government ($204.70) and a $1.1T market cap are the exact same bar — impossible in 2027, a 20%–30% odds option by 2029–2030",
        summary:
          "At 5.3B–5.5B diluted shares, a 10x gain on the US government's $20.47 entry equals $1.09T–$1.13T (it briefly hit ~7x in June 2026). Holding $1T requires conquering three sequential horizons.",
        horizons: {
          caption: "Three-stage roadmap from the 2027 CapEx valley to a $1.1T ten-bagger (2026–2030)",
          tiers: [
            {
              horizon: "Late 2026 – Full-Year 2027",
              altitude: "Stage 1 · Survive the Valley",
              title: "Defend Margins & Deliver the 14A Ticket",
              vision: "Zero chance of $1T in 2027 — the mission is avoiding execution blunders and winning 14A design-ins.",
              milestones: [
                "Late 2026–Q1 2027: Altera US IPO unlocks hidden value; CES 2027 unveils Nova Lake desktop.",
                "Q1 2027: Intel 14A PDK 1.0 ships — make-or-break external customer design-in window.",
                "H2 2027: Memory shortage eases, PC stabilizes, and 14A enters risk production.",
              ],
              unlock: "H1 2027's 14A external customer roster will reveal half the long-term answer.",
              tone: "near",
            },
            {
              horizon: "Full-Year 2028",
              altitude: "Stage 2 · Breakeven Re-rating",
              title: "Foundry Hits Breakeven; Multiple Re-rates",
              vision: "Arizona Fab 62 HVM and EMIB-T scale stop the bleeding, swinging consolidated FCF back to +$5B–$10B.",
              milestones: [
                "External Foundry sales cross $10B–$15B/yr, reaching operating breakeven by late 2028.",
                "DCAI defends 35%+ OPM while NVIDIA custom silicon scales meaningfully.",
                "Valuation opens a path toward the Bull band of $450B–$600B ($84–$113/sh).",
              ],
              unlock: "Eliminating the $8B/yr Foundry loss hole is mandatory for multiple expansion.",
              tone: "mid",
            },
            {
              horizon: "2029 – 2030+",
              altitude: "Stage 3 · $1.1T Ten-Bagger Option",
              title: "Win Three Hard Battles to Close a $25B–$30B Profit Gap",
              vision: "Sustaining $1.1T at 22x–25x P/E requires $40B–$45B net income (or $35B+ at a 28x–30x scarcity multiple) — roughly 20%–30% steady-state odds.",
              milestones: [
                "Battle 1 (Extreme): 14A/10A yield leap captures 20%–25% global leading-edge foundry share ($50B+ sales, $12B–$15B net profit).",
                "Battle 2 (Hard): Defend Xeon and scale NVIDIA custom + inference chips to grow design net profit to $22B–$25B.",
                "Battle 3 (Policy): Sole US angstrom-era fab status + domestic-manufacturing mandates lift P/E to 25x–30x.",
              ],
              unlock: "Requires becoming 'America's TSMC' + doubling design earnings + sovereign scarcity multiple.",
              tone: "far",
            },
          ],
        },
      },
      ja: {
        "title": "究極の問い：米国政府の「テンバガー」かつ時価総額1兆ドル企業になれるか？",
        "stance": "米国政府の10倍株（204.70ドル）と時価総額1.1兆ドルは同一のハードル——2027年はほぼ不可能だが、2028〜2030年には確率20%〜30%の高ペイオフ・オプションがある",
        "summary": "希薄化後株式数53.07〜55億株で試算すると、米国政府の取得単価20.47ドルの10倍はちょうど時価総額1.09〜1.13兆ドルに相当する（2026年6月高値では一時7倍弱まで迫った）。1兆ドルを安定維持するには、今後4年間で3つの硬質な関門を順に突破せねばならない。",
        "horizons": {
          "caption": "2027年の投資の谷から2029〜2030年の時価総額1.1兆ドル・テンバガーへ至る3段階ロードマップ",
          "tiers": [
            {
              "horizon": "2026年末 – 2027年通期",
              "altitude": "第1段階・谷底を耐え抜く",
              "title": "キャッシュフローと粗利下限を守り、14Aの切符を届ける",
              "vision": "2027年に1兆ドルへ挑む可能性はほぼゼロ。最優先任務は失策と出血増資を避け、基盤を守り抜くこと。",
              "milestones": [
                "2026年末〜2027年Q1：Alteraの米国IPO実現で隠れ資産価値を顕在化。CES 2027でNova Lakeデスクトップ発表。",
                "2027年Q1：Intel 14A PDK 1.0を正式提供し、外部大口顧客のDesign-in決戦ウィンドウに突入。",
                "2027年下期：世界的なメモリ不足が緩和しPCが底打ち回復、14Aがリスク生産へ移行。"
              ],
              "unlock": "2027年上期の14A外部大口顧客リストだけで長期成否の半分が見えてくる。",
              "tone": "near"
            },
            {
              "horizon": "2028年通期",
              "altitude": "第2段階・黒字化リレーティング",
              "title": "Foundry損益分岐で「欠陥IDM」から「双発リーダー」へ評価転換",
              "vision": "アリゾナFab 62の満稼働とEMIB-T拡大でファウンドリが出血を止め、連結FCFが+50〜+100億ドルの黒字圏へ復帰。",
              "milestones": [
                "Foundry外部年商が100〜150億ドルを突破し、2028年末に営業損益の均衡を達成。",
                "DCAIデータセンターの定常営業利益率35%超を維持し、NVIDIA共同カスタムチップが量産拡大期へ。",
                "時価総額はBullシナリオの4,500〜6,000億ドル（84〜113ドル/株）レンジへ切り上がる。"
              ],
              "unlock": "年間80億ドルのファウンドリ赤字ブラックホールを塞ぐことがマルチプル拡大の絶対条件。",
              "tone": "mid"
            },
            {
              "horizon": "2029 – 2030年+",
              "altitude": "第3段階・1.1兆ドル・テンバガー・オプション",
              "title": "3つの激戦を同時制覇し、年純利益250〜300億ドルの溝を埋める",
              "vision": "定常PER 22〜25倍から逆算すると1.1兆ドル維持には年純利益400〜450億ドル（希少性プレミアム28〜30倍なら350億ドル超）が必要。実現確率は約20%〜30%。",
              "milestones": [
                "激戦1（超高難度）：14A/10A歩留まりで追い上げ、世界の先端ファウンドリシェア20%〜25%を獲得（年商500億ドル超、純利益120〜150億ドル貢献）。",
                "激戦2（中高難度）：Xeon基盤を守りつつNVIDIA共同カスタムと推論チップを100億ドル級エンジンへ育成（設計本業の純利益を220〜250億ドルへ拡大）。",
                "激戦3（外部触媒）：米国本土唯一のオングストローム級製造拠点として、関税・国内製造優遇を追い風にPERを25〜30倍へ押し上げる。"
              ],
              "unlock": "「米国版TSMC」化＋設計本業の倍増＋地政学希少性プレミアムの三拍子が不可欠。",
              "tone": "far"
            }
          ]
        }
      },
      ko: {
        "title": "궁극의 질문: 미국 정부의 「텐배거」이자 시가총액 1조 달러 기업이 될 수 있을까?",
        "stance": "미국 정부의 10배 수익($204.70)과 시총 1.1조 달러는 같은 문턱이다 — 2027년에는 사실상 불가능하나 2028~2030년에는 확률 20%~30%의 고배율 옵션",
        "summary": "희석 주식수 53.07~55억 주 기준 미국 정부 매입 단가 $20.47의 10배는 정확히 시총 $1.09~$1.13조에 해당한다(2026년 6월 고점에서는 한때 7배 가까이 상승). 시총 1조 달러에 안착하려면 향후 4년간 세 관문을 차례로 통과해야 한다.",
        "horizons": {
          "caption": "2027년 투자 골짜기에서 2029~2030년 시총 1.1조 달러 텐배거로 향하는 3단계 로드맵",
          "tiers": [
            {
              "horizon": "2026년 말 – 2027년 연간",
              "altitude": "1단계 · 골짜기 생존",
              "title": "현금흐름과 마진 하단을 사수하고 14A 입장권을 인도하라",
              "vision": "2027년 1조 달러 도전은 사실상 불가능. 핵심 임무는 실책과 출혈 증자 없이 기본 체력을 지키는 것.",
              "milestones": [
                "2026년 말~2027년 Q1: Altera 미국 IPO 성사로 숨은 자산 가치 부각; CES 2027 Nova Lake 데스크톱 공개.",
                "2027년 Q1: Intel 14A PDK 1.0 정식 인도, 외부 대형 고객 Design-in 승부 창구 개시.",
                "2027년 하반기: 글로벌 메모리 부족 완화 및 PC 반등, 14A 리스크 시험생산 돌입."
              ],
              "unlock": "2027년 상반기 14A 외부 대형 고객 계약 명단이 장기 성패의 절반을 보여줄 것.",
              "tone": "near"
            },
            {
              "horizon": "2028년 연간",
              "altitude": "2단계 · 흑자전환 리레이팅",
              "title": "Foundry 손익분기 달성, 「반쪽 IDM」에서 「쌍발 리더」로 재평가",
              "vision": "애리조나 Fab 62 풀가동과 EMIB-T 확대로 파운드리 출혈이 멈추고 연결 FCF가 +$50~$100억 흑자 구간으로 복귀.",
              "milestones": [
                "Foundry 외부 연매출 $100~$150억 돌파, 2028년 말 영업손익 균형 달성.",
                "DCAI 데이터센터 정상 영업이익률 35%+ 방어 및 NVIDIA 공동 맞춤형 칩 본격 양산.",
                "시가총액이 Bull 시나리오 $4,500~$6,000억($84~$113/주) 구간으로 도약."
              ],
              "unlock": "연간 $80억 파운드리 적자 블랙홀 제거가 멀티플 재평가의 필수 전제.",
              "tone": "mid"
            },
            {
              "horizon": "2029 – 2030년+",
              "altitude": "3단계 · 1.1조 달러 텐배거 옵션",
              "title": "세 번의 난전을 동시에 이겨 연 순이익 $250~$300억 격차를 메우다",
              "vision": "정상 PER 22~25배 역산 시 1.1조 달러 안착에는 연 순이익 $400~$450억(희소성 프리미엄 28~30배 적용 시 $350억+)이 필요하며 정상 상태 확률은 약 20%~30%.",
              "milestones": [
                "난전 1 (극상 난이도): 14A/10A 수율 추월로 글로벌 첨단 파운드리 점유율 20%~25% 확보(연매출 $500억+, 순이익 $120~$150억 기여).",
                "난전 2 (중상 난이도): Xeon 기반을 지키며 NVIDIA 공동 맞춤형·추론 칩을 100억 달러급 엔진으로 육성(설계 본업 순이익 $220~$250억 확대).",
                "난전 3 (외부 촉매): 미국 본토 유일 옹스트롬 제조 거점 지위와 관세·본토 제조 정책 수혜로 PER을 25~30배로 상향."
              ],
              "unlock": "「미국판 TSMC」 등극 + 설계 본업 배증 + 지정학 희소성 프리미엄 3박자가 모두 필수.",
              "tone": "far"
            }
          ]
        }
      },
    },
  ],
};
