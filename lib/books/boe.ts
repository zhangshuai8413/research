import type { Book } from "../types";

export const boeBook: Book = {
  id: "boe",
  shelf: "company",
  updated: "2026-12-31",
  frame: {
    zh: {
      title: "读京东方 A 先抓这三问",
      points: [
        "股价从 ¥9.50 腰斩 55.8% 到 ¥4.20、Q3 单季亏损近 10 亿，背后哪几重利空已经落地？",
        "前三季度账面利润剧烈波动，为什么经营现金流却高达 322 亿（年化约 3.5 倍市值/经营现金流）？",
        "旧 LCD 折旧达峰下行 vs. 630 亿成都 8.6 代 OLED 重投入，¥3.75–¥4.15 情绪底该怎么轻仓博弈？",
      ],
    },
    en: {
      "title": "Three questions to anchor BOE Technology",
      "points": [
        "Shares plunged 55.8% from ¥9.50 to ¥4.20 after a nearly RMB 1B Q3 loss—which headwinds are already priced in?",
        "Why did 9M 2026 operating cash flow reach RMB 32.2B (~3.5x annualized P/OCF) despite wild swings in headline net profit?",
        "Legacy LCD depreciation rolling over vs. RMB 63B Chengdu Gen-8.6 OLED CapEx—how should you size a light trade in the ¥3.75–¥4.15 trough?"
      ]
    },
    ja: {
      "title": "京東方A（BOE）を読む前に押さえる3つの問い",
      "points": [
        "株価は¥9.50から55.8%急落して¥4.20へ、Q3単季は約10億元の赤字——すでに織り込まれた悪材料は何か？",
        "1〜9月期の表面利益が乱高下する中で、なぜ営業CFは322億元（年率換算で時価総額／営業CF約3.5倍）にも達するのか？",
        "旧LCDの減価償却ピークアウト vs. 630億元の成都第8.6世代OLED巨額投資——¥3.75〜¥4.15の心理底でどう軽ポジションで臨むか？"
      ]
    },
    ko: {
      "title": "BOE(징둥팡 A)를 읽기 전 먼저 잡아야 할 세 가지 질문",
      "points": [
        "주가가 ¥9.50에서 55.8% 반토막 나 ¥4.20까지 하락하고 3분기 약 10억 위안 적자를 냈는데, 어떤 악재들이 이미 반영됐는가?",
        "3분기 누적 순이익이 급등락하는 와중에 왜 영업현금흐름은 322억 위안(연환산 시총/OCF 약 3.5배)에 달하는가?",
        "구형 LCD 감가상각 정점 통과 vs. 630억 위안 청두 8.6세대 OLED 대규모 투자—¥3.75–¥4.15 심리적 바닥에서 어떻게 경량 대응할 것인가?"
      ]
    },
  },
  zh: {
    title: "京东方 A（000725.SZ）：腰斩 56% 遇 Q3 巨亏，322 亿现金流与折旧拐点博弈",
    stance: "三重利空砸出 1.16 倍市净率情绪底，LCD 折旧达峰下行托底现金流，但 8.6 代 OLED 重投入压制弹性，宜轻仓左侧博弈",
    blurb: "拆解 Q3 金融资产浮亏与存储涨价冲击、322 亿经营现金流与 462.5 亿严口径净债、72% 控产纪律及 ¥5.20 基准目标价。",
  },
  en: {
    "title": "BOE Technology (000725.SZ): Down 56% on Q3 Loss—Trading RMB 32.2B Cash Flow & the Depreciation Inflection",
    "stance": "Triple headwinds carved a 1.16x P/B sentiment trough; peaking LCD depreciation cushions cash flow, but Gen-8.6 OLED CapEx caps torque—keep sizing light",
    "blurb": "Dissecting Q3's financial-asset loss and memory-cost squeeze, RMB 32.2B OCF vs. RMB 46.25B strict net debt, 72% utilization discipline, and a ¥5.20 base target."
  },
  ja: {
    "title": "京東方A（000725.SZ）：56%急落とQ3赤字の直撃、322億元営業CFと減価償却転換点の攻防",
    "stance": "三重の悪材料がPBR 1.16倍の心理底を形成。LCD償却ピークアウトがCFを下支えする一方、第8.6世代OLED巨額投資が上値を抑制するため軽めの逆張りが妥当",
    "blurb": "Q3金融資産評価損とメモリ高騰の打撃、322億元営業CFと462.5億元厳格純負債、72%減産規律、基準目標株価¥5.20を解剖する。"
  },
  ko: {
    "title": "BOE(000725.SZ): 56% 급락과 3분기 적자 충격, 322억 위안 영업현금흐름과 감가상각 변곡점 공방",
    "stance": "삼중 악재가 PBR 1.16배 심리적 바닥을 형성. LCD 감가상각 정점 통과가 현금흐름을 지지하나 8.6세대 OLED 대규모 투자가 탄력을 제약해 경량 분할 접근 적합",
    "blurb": "3분기 금융자산 평가손실과 메모리 급등 타격, 322억 위안 영업현금흐름 및 462.5억 위안 엄격 순부채, 72% 감산 규율 및 기준 목표주가 ¥5.20을 분석한다."
  },
  chapters: [
    {
      id: "verdict",
      released: true,
      layout: "thesis",
      source: "京东方 A 2026 年三季报、2026-12-30 墨西哥工厂公告及 2026-12-31 收盘行情",
      zh: {
        title: "先给结论：三重利空砸出情绪底，盯紧“LCD 折旧下行”核心拐点",
        stance: "现价 ¥4.20（1.16 倍市净率）逼近 ¥3.75–¥4.15 击球区，赔率 1.43:1，适合分批轻仓博弈而非重仓久恋",
        summary:
          "作为掌控全球超 70% 电视面板产能的中国 LCD 双寡头之一，京东方 A 在 2026 下半年遭遇了 Q3 单季亏损 -9.96 亿、存储芯片涨价挤压整机厂与 12 月 30 日墨西哥工厂火灾三重利空共振，股价从 ¥9.50 暴跌 55.8% 至 ¥4.20。但穿透利润波动，高世代 LCD 折旧已于 2025 年达峰、2026 年转入下行，前三季度经营现金流高达 322.12 亿，情绪底部的安全边际已开始显现。",
        points: [
          {
            judge: "Q3 巨亏真相：金融资产由盈转亏 + 存储暴涨挤压终端",
            contrast: {
              left: "+52.48 亿",
              leftLabel: "2026 上半年归母净利（含 22.39 亿金融浮盈）",
              right: "-9.96 亿",
              rightLabel: "2026 Q3 单季归母亏损（扣非仅剩 3,206 万）",
            },
            anchor: "HBM 挤占传统存储产能导致存储芯片暴涨，存储占 32 寸电视成本飙至 15%、65 寸达 10%，整机厂被迫砍单压价，叠加金融资产反手浮亏，引发 Q3 业绩与情绪双崩。",
            so: "别被上半年的表观高增长骗进场，也别被 Q3 的金融浮亏吓出底部筹码。",
          },
          {
            judge: "最硬压舱石：LCD 折旧正式达峰，前三季经营现金流 322 亿",
            contrast: {
              left: "322.12 亿",
              leftLabel: "2026 前三季度经营现金流（净利的 7.6 倍）",
              right: "1.16 倍",
              rightLabel: "当前市净率（市值 1,523.3 亿 / 净资产 1,315.9 亿）",
            },
            anchor: "随着 8.5 代与 10.5 代 LCD 产线 7 年折旧陆续到期，整体折旧已过 2025 年峰值，年化经营现金流超 430 亿，对应市值 1,523 亿仅约 3.5 倍。",
            so: "只要新产线投资守住纪律，折旧到期释放的现金流将逐步托起公司估值底。",
          },
          {
            judge: "寡头“按需生产”纪律仍在，2 月果断压降稼动率至 72%",
            contrast: {
              left: "72%",
              leftLabel: "三大厂 2027 年 2 月拟压降稼动率（保价）",
              right: "-7.9%",
              rightLabel: "2027 Q1 全球前八大电视品牌采购同比预测",
            },
            anchor: "日韩彻底退出大尺寸 LCD 后，京东方、TCL 华星与惠科面对需求走弱果断控产稳价，告别了过去亏现金流也要满产抢份额的恶性内卷。",
            so: "2027 年 2–3 月控产能否稳住 32/55/65 寸面板报价，是短期股价见底的核心风向标。",
          },
        ],
        deepDives: [
          {
            prompt: "2026 年 12 月 30 日墨西哥工厂失火，会影响京东方核心盈利吗？",
            tag: "黑天鹅排雷",
            points: [
              {
                label: "资产属性",
                value: "下游整机组装厂",
                text: "失火的是墨西哥下游整机组装工厂，并非国内核心高世代显示面板晶圆产线，不影响主业核心产能。",
              },
              {
                label: "财务影响",
                value: "已投保财产险",
                text: "公司已投保财产险且理赔正在推进，净损失将计入营业外支出，不影响扣非主业盈利，但需跟踪北美客户订单是否流失。",
              },
            ],
          },
        ],
      },
      en: {
        "title": "Bottom Line: Triple Headwinds Carved a Sentiment Trough—Track the LCD Depreciation Inflection",
        "stance": "At ¥4.20 (1.16x P/B), shares near the ¥3.75–¥4.15 buy zone with 1.43:1 payoff; trade lightly in tranches, don't marry a heavy stake",
        "summary": "As one of China's LCD duopoly anchors controlling over 70% of global TV panel capacity, BOE suffered a triple hit in H2 2026: a -RMB 996M Q3 loss, surging memory-chip costs squeezing TV makers, and a Dec 30 Mexico assembly-plant fire—knocking shares down 55.8% from ¥9.50 to ¥4.20. Look past P&L noise, however: high-generation LCD depreciation peaked in 2025 and turned downward in 2026, while 9M operating cash flow hit RMB 32.212B, rebuilding a margin of safety at sentiment lows.",
        "points": [
          {
            "judge": "Behind the Q3 loss: financial assets swung from gain to loss while surging memory squeezed end-demand",
            "contrast": {
              "left": "+RMB 5.248B",
              "leftLabel": "H1 2026 net profit (incl. RMB 2.239B financial gains)",
              "right": "-RMB 0.996B",
              "rightLabel": "Q3 2026 net loss (recurring profit just RMB 32.06M)"
            },
            "anchor": "HBM crowding out legacy DRAM drove memory prices up sharply—lifting memory to 15% of 32-inch TV BOM and 10% of 65-inch TV BOM—forcing set makers to cut orders and squeeze panel prices just as financial assets turned negative.",
            "so": "Don't chase H1's inflated headline growth, and don't panic-sell the trough on Q3's non-operating fair-value swing."
          },
          {
            "judge": "Hardest ballast: LCD depreciation has peaked, with 9M operating cash flow at RMB 32.2B",
            "contrast": {
              "left": "RMB 32.212B",
              "leftLabel": "9M 2026 operating cash flow (7.6x net profit)",
              "right": "1.16x",
              "rightLabel": "Current P/B (RMB 152.33B cap / RMB 131.59B equity)"
            },
            "anchor": "As 7-year depreciation expires across Gen-8.5 and Gen-10.5 LCD fabs, total depreciation passed its 2025 peak. Annualized OCF tops RMB 43B—just ~3.5x BOE's RMB 152.3B market cap.",
            "so": "Provided new-fab CapEx stays disciplined, expiring depreciation will steadily lift the valuation floor."
          },
          {
            "judge": "Oligopoly 'produce-to-order' discipline holds, cutting February utilization to 72%",
            "contrast": {
              "left": "72%",
              "leftLabel": "Top-3 fabs' planned Feb 2027 utilization (price defense)",
              "right": "-7.9%",
              "rightLabel": "Forecast Q1 2027 YoY TV procurement by top-8 global brands"
            },
            "anchor": "With Japan and Korea fully exited from large-size LCD, BOE, TCL CSOT, and HKC cut utilization decisively into soft demand instead of running full-tilt at cash losses.",
            "so": "Whether Feb–Mar 2027 utilization cuts stabilize 32/55/65-inch TV panel quotes is the #1 near-term bottoming signal."
          }
        ],
        "deepDives": [
          {
            "prompt": "Will the December 30, 2026 Mexico factory fire impair BOE's core earnings?",
            "tag": "Event Risk Check",
            "points": [
              {
                "label": "Asset Profile",
                "value": "Downstream Assembly Plant",
                "text": "The fire occurred at a downstream set-assembly plant in Mexico, not at BOE's core domestic high-generation panel fabs, leaving core panel capacity intact."
              },
              {
                "label": "Financial Impact",
                "value": "Property Insured",
                "text": "Property insurance claims are underway; net losses book as non-operating expenses without hitting recurring core profit, though North American customer retention bears watching."
              }
            ]
          }
        ]
      },
      ja: {
        "title": "結論：三重悪材料で心理底を形成、「LCD償却低下」の核心転換点を注視",
        "stance": "現値¥4.20（PBR 1.16倍）は¥3.75〜¥4.15の買付圏に接近、リスクリワード比1.43:1。重張りせず軽めの分割波乗り向き",
        "summary": "世界のテレビ用パネル生産能力70%超を握る中国LCD双寡頭の一角である京東方Aは、2026年下期にQ3単季赤字-9.96億元、メモリ高騰によるセットメーカー圧迫、12月30日のメキシコ工場火災という三重悪材料に見舞われ、株価は¥9.50から55.8%安の¥4.20へ急落した。しかし損益の振れを透視すれば、高世代LCDの減価償却は2025年でピークを越えて2026年から低下軌道に入り、1〜9月期営業CFは322.12億元に達するなど心理底の安全域が見え始めている。",
        "points": [
          {
            "judge": "Q3巨額赤字の真相：金融資産の評価損転換＋メモリ急騰による端末圧迫",
            "contrast": {
              "left": "+52.48億元",
              "leftLabel": "2026年上期 親会社純利益（金融評価益22.39億元含む）",
              "right": "-9.96億元",
              "rightLabel": "2026年Q3単季 親会社赤字（非経常控除後わずか3,206万元）"
            },
            "anchor": "HBMによる汎用メモリ生産能力の圧迫でメモリ価格が急騰し、32型テレビのBOMの15%、65型の10%を占めるに至った。セットメーカーの発注削減・値下げ要求に金融資産評価損が重なりQ3業績と心理が急悪化。",
            "so": "上期の表面増益に飛びついてはならず、Q3の金融評価損に怯えて底値で手放してもならない。"
          },
          {
            "judge": "最強の下支え：LCD償却が正式にピークアウト、1〜9月期営業CFは322億元",
            "contrast": {
              "left": "322.12億元",
              "leftLabel": "2026年1〜9月期 営業CF（純利益の7.6倍）",
              "right": "1.16倍",
              "rightLabel": "現在PBR（時価総額1,523.3億元／純資産1,315.9億元）"
            },
            "anchor": "第8.5・10.5世代LCDラインの7年償却が順次満了し、全体償却は2025年ピークを通過。年率430億元超の営業CFに対し時価総額1,523億元は約3.5倍に過ぎない。",
            "so": "新ライン投資の規律さえ守れば、償却満了が解き放つCFが徐々に株価の下値を切り上げる。"
          },
          {
            "judge": "寡占の「受注生産」規律は健在、2月は稼働率を72%へ果敢に引き下げ",
            "contrast": {
              "left": "72%",
              "leftLabel": "大手3社が2027年2月に予定する稼働率引き下げ（価格防衛）",
              "right": "-7.9%",
              "rightLabel": "2027年Q1 世界大手8社テレビブランド調達前年比予想"
            },
            "anchor": "日韓の大型LCD完全撤退後、京東方・TCL華星・恵科は需要減退局面で果敢に減産し価格を防衛、かつての赤字フル稼働競争から脱却した。",
            "so": "2027年2〜3月の減産で32/55/65型パネル価格を下げ止められるかが短期底打ちの核心指標だ。"
          }
        ],
        "deepDives": [
          {
            "prompt": "2026年12月30日のメキシコ工場火災は京東方の中核収益に影響するか？",
            "tag": "突発リスク検証",
            "points": [
              {
                "label": "資産の性質",
                "value": "川下セット組立工場",
                "text": "被災したのはメキシコの川下セット組立工場であり、中国国内の高世代パネル前工程ラインではないため中核生産能力は無傷。"
              },
              {
                "label": "財務影響",
                "value": "財産保険に加入済み",
                "text": "財産保険に加入しており請求手続きが進行中。純損失は営業外費用計上で非経常控除後本業利益には響かないが、北米顧客の受注流出有無は要監視。"
              }
            ]
          }
        ]
      },
      ko: {
        "title": "결론부터: 삼중 악재로 심리적 바닥 형성, 'LCD 감가상각 하락' 핵심 변곡점 주시",
        "stance": "현재가 ¥4.20(PBR 1.16배)은 ¥3.75–¥4.15 매수 구간 근접, 손익비 1.43:1. 장기 중량 보유보다 경량 분할 대응 적합",
        "summary": "글로벌 TV 패널 생산능력 70% 이상을 장악한 중국 LCD 양강 중 하나인 BOE는 2026년 하반기 3분기 -9.96억 위안 적자, 메모리 급등에 따른 세트업체 원가 압박, 12월 30일 멕시코 공장 화재라는 삼중 악재가 겹치며 주가가 ¥9.50에서 55.8% 급락한 ¥4.20까지 밀렸다. 그러나 손익 변동성을 걷어내면 고세대 LCD 감가상각이 2025년 정점을 통과해 2026년부터 하락 전환됐고 3분기 누적 영업현금흐름이 322.12억 위안에 달해 심리적 바닥의 안전마진이 나타나고 있다.",
        "points": [
          {
            "judge": "3분기 대규모 적자의 진실: 금융자산 평가손 전환 + 메모리 급등의 세트업체 압박",
            "contrast": {
              "left": "+52.48억 위안",
              "leftLabel": "2026년 상반기 지배순이익(금융 평가익 22.39억 위안 포함)",
              "right": "-9.96억 위안",
              "rightLabel": "2026년 3분기 단기 지배적자(비경상 제외 3,206만 위안)"
            },
            "anchor": "HBM이 범용 메모리 생산능력을 잠식하며 메모리 가격이 급등해 32인치 TV 원가의 15%, 65인치의 10%를 차지하게 됐고, 세트업체의 주문 축소·단가 인하 요구와 금융자산 평가손이 겹쳐 3분기 실적과 심리가 동반 급락했다.",
            "so": "상반기 표면 고성장에 속아 추격 매수해서도, 3분기 금융 평가손에 놀라 바닥 물량을 던져서도 안 된다."
          },
          {
            "judge": "가장 단단한 버팀목: LCD 감가상각 정점 공식 통과, 3분기 누적 영업현금흐름 322억 위안",
            "contrast": {
              "left": "322.12억 위안",
              "leftLabel": "2026년 3분기 누적 영업현금흐름(순이익의 7.6배)",
              "right": "1.16배",
              "rightLabel": "현재 PBR(시총 1,523.3억 위안 / 자본 1,315.9억 위안)"
            },
            "anchor": "8.5세대·10.5세대 LCD 라인의 7년 감가상각이 순차 만료되며 전사 감가상각이 2025년 정점을 통과했다. 연환산 영업현금흐름 430억 위안 초과 대비 시총 1,523억 위안은 약 3.5배에 불과하다.",
            "so": "신규 라인 투자 규율만 지켜진다면 감가상각 만료로 풀리는 현금흐름이 밸류에이션 바닥을 점진적으로 끌어올릴 것이다."
          },
          {
            "judge": "과점 '수요 맞춤형 생산' 규율 건재, 2월 가동률 72%로 과감히 축소",
            "contrast": {
              "left": "72%",
              "leftLabel": "3대 패널사의 2027년 2월 가동률 축소 계획(가격 방어)",
              "right": "-7.9%",
              "rightLabel": "2027년 1분기 글로벌 8대 TV 브랜드 구매량 전년비 전망"
            },
            "anchor": "한국·일본의 대형 LCD 완전 철수 이후 BOE·TCL CSOT·HKC는 수요 둔화에 직면해 과감히 감산으로 가격을 방어하며 과거 출혈 풀가동 경쟁에서 벗어났다.",
            "so": "2027년 2~3월 감산이 32/55/65인치 패널 가격을 방어할 수 있는지가 단기 주가 바닥의 핵심 풍향계다."
          }
        ],
        "deepDives": [
          {
            "prompt": "2026년 12월 30일 멕시코 공장 화재가 BOE 핵심 수익성에 타격을 줄까?",
            "tag": "돌발 악재 점검",
            "points": [
              {
                "label": "자산 성격",
                "value": "하류 완제품 조립 공장",
                "text": "화재가 발생한 곳은 멕시코 하류 완제품 조립 공장으로, 중국 내 핵심 고세대 패널 원판 라인이 아니어서 본업 핵심 생산능력에는 영향이 없다."
              },
              {
                "label": "재무 영향",
                "value": "재산보험 가입 완료",
                "text": "재산보험에 가입돼 보상 절차가 진행 중이며 순손실은 영업외비용으로 처리돼 비경상 제외 본업 이익에 영향이 없으나, 북미 고객사 주문 이탈 여부는 점검이 필요하다."
              }
            ]
          }
        ]
      },
    },
    {
      id: "ledger-sheet",
      released: true,
      layout: "sheet",
      source: "京东方 A 2026 年三季报官方公告（截至 2026-09-30）",
      zh: {
        title: "财务与债务拆解：账面微利、现金流如泉、462.5 亿严口径净债",
        stance: "面板重资产不能只看表观市盈率，必须同时盯紧经营现金流与 1,096 亿有息债",
        summary:
          "把 2026 年上半年、Q3 单季与资产负债表核心科目放在一张表上：账面净利润被非经常性金融资产搅得大起大落，真正的底色是 322 亿经营现金流与 53.3% 负债率。",
        sheet: {
          caption: "京东方 A 2026 年三季报盈利撕裂与严口径净债务审计（单位：人民币亿元）",
          headers: ["核心金额", "关键对照", "买方穿透说明"],
          rows: [
            {
              label: "H1 2026 表观归母 / 扣非",
              tone: "warn",
              cells: ["+52.48 / +30.09", "含 22.39 亿金融浮盈", "上半年超四成归母利润来自非经常性公允价值变动"],
            },
            {
              label: "Q3 2026 表观归母 / 扣非",
              tone: "bad",
              cells: ["-9.96 / +0.32", "扣非同比 -96.43%", "金融资产转浮亏 + 存储涨价挤压消费电子与柔性 OLED"],
            },
            {
              label: "9M 2026 经营活动现金流",
              tone: "good",
              cells: ["+322.12", "归母净利的 7.6 倍", "折旧已过 2025 峰值，主业造血远强于账面利润"],
            },
            {
              label: "总资产 / 归母净资产",
              tone: "info",
              cells: ["4,256.10 / 1,315.90", "负债率 53.3% / 1.16 倍 P/B", "现价市值 1,523.3 亿接近历史 1.0–1.1 倍底部区"],
            },
            {
              label: "货币资金 vs. 有息负债合计",
              tone: "warn",
              cells: ["+633.83 / -1,096.37", "短债仅 42.50 亿", "有息债多为高世代产线长期低息银团贷款，滚存稳健"],
            },
            {
              label: "严口径净债务（Strict Net Debt）",
              tone: "warn",
              rowKind: "total",
              cells: ["-462.54", "企业价值 EV 约 1,985.8 亿", "年化经营现金流超 430 亿，偿债安全但重 CapEx 制约分红"],
            },
          ],
        },
        deepDives: [
          {
            prompt: "折旧开始下降是好事，为什么股息率还是只有 1.33%？",
            tag: "资本开支剪刀差",
            points: [
              {
                label: "旧产线释放利润",
                value: "8.5 / 10.5 代 LCD",
                text: "早期重金投建的 LCD 产线 7 年折旧陆续到期，未来 3 年每年自然释放数十亿至上百亿税前利润空间。",
              },
              {
                label: "新产线吃掉现金",
                value: "630 亿成都 8.6 代 OLED",
                text: "成都第 8.6 代 AMOLED 产线总投资高达 630 亿，2026–2027 年仍处重资本开支与爬坡期，短期压制自由现金流与分红抬升。",
              },
            ],
          },
        ],
      },
      en: {
        "title": "Financial & Debt Audit: Thin Book Profit, Gushing Cash Flow & RMB 46.25B Strict Net Debt",
        "stance": "Heavy-asset panel makers can't be judged on headline P/E alone—track OCF alongside RMB 109.6B debt",
        "summary": "Placing H1, Q3, and balance-sheet lines in one table cuts through the noise: non-operating financial swings distorted net profit, while the real foundation is RMB 32.2B OCF and a 53.3% debt ratio.",
        "sheet": {
          "caption": "BOE Technology 9M 2026 Earnings Split & Strict Net Debt Audit (RMB Billions)",
          "headers": [
            "Key Figure",
            "Benchmark / Ratio",
            "Buy-Side Look-Through"
          ],
          "rows": [
            {
              "label": "H1 2026 Headline / Recurring NP",
              "tone": "warn",
              "cells": [
                "+5.248 / +3.009",
                "Incl. RMB 2.239B fin. gain",
                "Over 40% of H1 headline profit came from non-recurring fair-value gains"
              ]
            },
            {
              "label": "Q3 2026 Headline / Recurring NP",
              "tone": "bad",
              "cells": [
                "-0.996 / +0.032",
                "Recurring -96.43% YoY",
                "Financial-asset loss + memory inflation squeezing CE & flex OLED"
              ]
            },
            {
              "label": "9M 2026 Operating Cash Flow",
              "tone": "good",
              "cells": [
                "+32.212",
                "7.6x net profit",
                "Depreciation past 2025 peak; cash generation far outstrips book profit"
              ]
            },
            {
              "label": "Total Assets / Equity",
              "tone": "info",
              "cells": [
                "425.610 / 131.590",
                "53.3% debt / 1.16x P/B",
                "RMB 152.33B market cap nears historic 1.0–1.1x P/B trough zone"
              ]
            },
            {
              "label": "Cash vs. Total Interest-Bearing Debt",
              "tone": "warn",
              "cells": [
                "+63.383 / -109.637",
                "ST debt just RMB 4.250B",
                "Mostly long-term low-rate syndicated fab loans; rollover is stable"
              ]
            },
            {
              "label": "Strict Net Debt",
              "tone": "warn",
              "rowKind": "total",
              "cells": [
                "-46.254",
                "Implied EV ~RMB 198.58B",
                "RMB 43B+ annualized OCF covers debt safely, but CapEx caps dividends"
              ]
            }
          ]
        },
        "deepDives": [
          {
            "prompt": "If depreciation is finally falling, why is BOE's dividend yield still only 1.33%?",
            "tag": "CapEx Scissors",
            "points": [
              {
                "label": "Legacy Fabs Free Profit",
                "value": "Gen-8.5 / 10.5 LCD",
                "text": "Expiring 7-year depreciation on legacy LCD fabs naturally releases billions to over RMB 10B in annual pre-tax profit over the next 3 years."
              },
              {
                "label": "New Fab Absorbs Cash",
                "value": "RMB 63B Chengdu Gen-8.6 OLED",
                "text": "The RMB 63B Chengdu Gen-8.6 AMOLED line remains in peak CapEx and ramp through 2026–2027, capping near-term free cash flow and dividend hikes."
              }
            ]
          }
        ]
      },
      ja: {
        "title": "財務・債務の解剖：薄い表面利益、溢れる営業CF、462.5億元の厳格純負債",
        "stance": "重資産パネル大手は表面PERだけでは測れない。営業CFと1,096億元の有利子負債を同時監視すべき",
        "summary": "2026年上期・Q3単季とB/S主要科目を一覧にすると、表面純利益は非経常金融資産に翻弄された一方、真の底力は322億元の営業CFと53.3%の負債比率にあることが分かる。",
        "sheet": {
          "caption": "京東方A 2026年3Qの収益乖離と厳格純負債監査（単位：億元）",
          "headers": [
            "主要金額",
            "重要対照",
            "バイサイド透視解説"
          ],
          "rows": [
            {
              "label": "H1 2026 表面純利益／非経常控除後",
              "tone": "warn",
              "cells": [
                "+52.48 / +30.09",
                "金融評価益22.39億元含む",
                "上期純利益の4割超が非経常の公正価値変動益によるもの"
              ]
            },
            {
              "label": "Q3 2026 表面純利益／非経常控除後",
              "tone": "bad",
              "cells": [
                "-9.96 / +0.32",
                "控除後前年比 -96.43%",
                "金融資産の評価損転換＋メモリ高騰が家電とフレキシブルOLEDを圧迫"
              ]
            },
            {
              "label": "9M 2026 営業活動キャッシュフロー",
              "tone": "good",
              "cells": [
                "+322.12",
                "純利益の7.6倍",
                "減価償却は2025年ピーク通過、本業の現金創出力は帳簿利益を圧倒"
              ]
            },
            {
              "label": "総資産／親会社純資産",
              "tone": "info",
              "cells": [
                "4,256.10 / 1,315.90",
                "負債比率53.3% / PBR 1.16倍",
                "時価総額1,523.3億元は過去のボトム圏（PBR 1.0〜1.1倍）に接近"
              ]
            },
            {
              "label": "現預金 vs. 有利子負債合計",
              "tone": "warn",
              "cells": [
                "+633.83 / -1,096.37",
                "短期負債わずか42.50億元",
                "大半は高世代ライン向けの長期低金利シンジケートローンで安定"
              ]
            },
            {
              "label": "厳格純負債（Strict Net Debt）",
              "tone": "warn",
              "rowKind": "total",
              "cells": [
                "-462.54",
                "実質EV 約1,985.8億元",
                "年率430億元超の営業CFで償還安全だが、大型CapExが配当を制約"
              ]
            }
          ]
        },
        "deepDives": [
          {
            "prompt": "減価償却が減り始めたのは朗報なのに、なぜ配当利回りは1.33%止まりなのか？",
            "tag": "設備投資シザーズ",
            "points": [
              {
                "label": "旧ラインが利益を解放",
                "value": "第8.5／10.5世代LCD",
                "text": "初期に巨額投資したLCDラインの7年償却が順次満了し、今後3年間は毎年数十〜百億元規模の税前利益余地を自然に解放する。"
              },
              {
                "label": "新ラインが現金を吸収",
                "value": "630億元 成都第8.6世代OLED",
                "text": "総投資630億元の成都第8.6世代AMOLEDラインが2026〜2027年も大型投資・立ち上げ期にあり、短期FCFと増配を抑えている。"
              }
            ]
          }
        ]
      },
      ko: {
        "title": "재무 및 부채 해부: 얇은 장부이익, 샘솟는 영업현금흐름, 462.5억 위안 엄격 순부채",
        "stance": "중자산 패널 기업은 표면 PER만 볼 수 없다. 영업현금흐름과 1,096억 위안 이자부 부채를 함께 점검해야 한다",
        "summary": "2026년 상반기·3분기 실적과 재무상태표 핵심 항목을 한 표에 정리하면, 장부 순이익은 비경상 금융자산에 크게 흔들렸으나 진짜 체력은 322억 위안 영업현금흐름과 53.3% 부채비율에 있음을 알 수 있다.",
        "sheet": {
          "caption": "BOE 2026년 3분기 실적 괴리 및 엄격 순부채 점검(단위: 억 위안)",
          "headers": [
            "핵심 금액",
            "주요 대조",
            "바이사이드 투시 해설"
          ],
          "rows": [
            {
              "label": "2026 상반기 표면 지배 / 비경상 제외",
              "tone": "warn",
              "cells": [
                "+52.48 / +30.09",
                "금융 평가익 22.39억 위안 포함",
                "상반기 지배순이익의 40% 이상이 비경상 공정가치 변동익에서 발생"
              ]
            },
            {
              "label": "2026 3분기 표면 지배 / 비경상 제외",
              "tone": "bad",
              "cells": [
                "-9.96 / +0.32",
                "비경상 제외 전년비 -96.43%",
                "금융자산 평가손 전환 + 메모리 급등으로 가전·플렉서블 OLED 압박"
              ]
            },
            {
              "label": "2026 3분기 누적 영업현금흐름",
              "tone": "good",
              "cells": [
                "+322.12",
                "순이익의 7.6배",
                "감가상각 2025년 정점 통과, 본업 현금 창출력이 장부이익을 압도"
              ]
            },
            {
              "label": "총자산 / 지배주주 자본",
              "tone": "info",
              "cells": [
                "4,256.10 / 1,315.90",
                "부채비율 53.3% / PBR 1.16배",
                "시총 1,523.3억 위안으로 역사적 바닥권(PBR 1.0~1.1배) 근접"
              ]
            },
            {
              "label": "현금성 자산 vs. 이자부 부채 합계",
              "tone": "warn",
              "cells": [
                "+633.83 / -1,096.37",
                "단기부채 42.50억 위안에 불과",
                "대부분 고세대 라인 장기 저금리 신디케이트론으로 차환 안정"
              ]
            },
            {
              "label": "엄격 순부채(Strict Net Debt)",
              "tone": "warn",
              "rowKind": "total",
              "cells": [
                "-462.54",
                "기업가치(EV) 약 1,985.8억 위안",
                "연환산 430억 위안+ 영업현금흐름으로 상환 안전하나 CapEx가 배당 제약"
              ]
            }
          ]
        },
        "deepDives": [
          {
            "prompt": "감가상각이 줄기 시작했다면 호재인데 왜 배당수익률은 아직 1.33%에 불과한가?",
            "tag": "설비투자 시저스",
            "points": [
              {
                "label": "구형 라인의 이익 해방",
                "value": "8.5 / 10.5세대 LCD",
                "text": "초기 대규모 투자한 LCD 라인의 7년 감가상각이 순차 만료되며 향후 3년간 매년 수십억~100억 위안대 세전이익 여력을 자연 창출한다."
              },
              {
                "label": "신규 라인의 현금 흡수",
                "value": "630억 위안 청두 8.6세대 OLED",
                "text": "총투자 630억 위안의 청두 8.6세대 AMOLED 라인이 2026~2027년 집중 투자 및 수율 상승기에 있어 단기 FCF와 배당 확대를 억제한다."
              }
            ]
          }
        ]
      },
    },
    {
      id: "scissors-compare",
      released: true,
      layout: "compare",
      source: "京东方 A 产线结构与 2026–2027 面板行业跟踪",
      zh: {
        title: "核心剪刀差：LCD 印钞机 vs. 8.6 代 OLED 重投入与存储压制",
        stance: "左边在不断吐出现金，右边还在持续吞噬资本开支，两股力量的赛跑决定估值上限",
        summary:
          "投资京东方 A（以及对标 TCL 科技），本质不是赌某一个季度的面板涨价，而是紧盯旧 LCD 折旧释放与新 OLED 资本开支的剪刀差何时彻底拉开。",
        compare: {
          left: {
            name: "正向释放：LCD 双寡头现金牛",
            lines: [
              "三星、LG 彻底退出大尺寸 LCD，中国大陆三强牢牢掌控全球超 70% 电视面板产能",
              "面对 2027 Q1 需求同比下滑 7.9%，三大厂果断将 2 月稼动率压降至 72% 死守价格",
              "高世代 LCD 折旧已于 2025 年达峰，2026 年起转入下行通道持续释放利润",
              "9M 2026 经营现金流高达 322.12 亿，支撑债务偿还与稳健运营",
            ],
          },
          right: {
            name: "负向消耗：OLED 重投入 + 存储涨价冲击",
            lines: [
              "成都第 8.6 代 AMOLED 产线总投资 630 亿，2026–2027 仍处投入与良率爬坡期",
              "2026 Q3 手机柔性 AMOLED 遭遇需求疲软与价格下探，压制盈利修复",
              "HBM 挤占传统内存产能导致存储暴涨，占 32 寸电视 BOM 成本飙至 15%，直接挤压面板价",
              "若金融资产投资与非主业减值继续频发，将拉低报表透明度与机构配置意愿",
            ],
          },
        },
      },
      en: {
        "title": "The Core Scissors: LCD Cash Machine vs. Gen-8.6 OLED CapEx & Memory Squeeze",
        "stance": "The left side prints cash while the right side consumes CapEx—their tug-of-war sets the valuation ceiling",
        "summary": "Investing in BOE (and peer TCL Technology) isn't a bet on one quarter's panel bounce; it's tracking when the gap between falling legacy LCD depreciation and new OLED CapEx decisively widens.",
        "compare": {
          "left": {
            "name": "Positive Release: LCD Duopoly Cash Cow",
            "lines": [
              "Samsung and LG fully exited large-size LCD; China's top three control >70% of global TV panel capacity",
              "Facing a 7.9% YoY Q1 2027 demand dip, the top three decisively cut Feb utilization to 72% to defend pricing",
              "High-gen LCD depreciation peaked in 2025 and entered a multi-year decline from 2026 onward",
              "9M 2026 operating cash flow of RMB 32.212B supports debt paydown and operational stability"
            ]
          },
          "right": {
            "name": "Negative Drain: Heavy OLED CapEx + Memory Cost Shock",
            "lines": [
              "RMB 63B Chengdu Gen-8.6 AMOLED fab stays in heavy CapEx and yield-ramp mode across 2026–2027",
              "Q3 2026 mobile flexible AMOLED faced soft demand and pricing pressure, delaying profit recovery",
              "HBM-driven memory inflation lifted memory to 15% of 32-inch TV BOM, directly squeezing panel budgets",
              "Recurring financial-asset swings and non-core impairments hurt earnings transparency and institutional appetite"
            ]
          }
        }
      },
      ja: {
        "title": "核心のシザーズ：LCD現金製造機 vs. 第8.6世代OLED巨額投資とメモリ圧迫",
        "stance": "左側が現金を吐き出し続け、右側が設備投資を飲み込み続ける——この綱引きがバリュエーションの上限を決める",
        "summary": "京東方A（およびTCL科技）への投資は単一四半期のパネル反発賭けではなく、旧LCD償却減と新OLED投資のシザーズがいつ明確に開くかを見極めるゲームだ。",
        "compare": {
          "left": {
            "name": "プラスの解放：LCD双寡頭キャッシュカウ",
            "lines": [
              "サムスン・LGが大型LCDから完全撤退、中国本土大手3社が世界テレビパネル能力の70%超を掌握",
              "2027年Q1需要の7.9%減に直面し、3社は2月稼働率を72%へ果敢に落として価格防衛",
              "高世代LCD減価償却は2025年でピークを越え、2026年以降は低下局面に入り継続的に利益を解放",
              "9M 2026営業CFは322.12億元に達し、債務返済と安定運営を強固に支援"
            ]
          },
          "right": {
            "name": "マイナスの消耗：OLED巨額投資＋メモリ高騰の打撃",
            "lines": [
              "総投資630億元の成都第8.6世代AMOLEDラインは2026〜2027年も投資・歩留まり立ち上げ期",
              "2026年Q3はスマホ用フレキシブルAMOLEDが需要軟化と価格下落に直面し収益回復を圧迫",
              "HBMによる汎用メモリ逼迫でメモリが32型テレビBOMの15%へ急上昇しパネル価格を直接圧迫",
              "金融資産評価損益や非本業減損が頻発すれば、決算透明度と機関投資家の組入意欲を毀損"
            ]
          }
        }
      },
      ko: {
        "title": "핵심 시저스: LCD 현금창출기 vs. 8.6세대 OLED 대규모 투자와 메모리 압박",
        "stance": "왼쪽은 계속 현금을 뿜어내고 오른쪽은 설비투자를 삼킨다. 두 힘의 경주가 밸류에이션 상단을 결정한다",
        "summary": "BOE(및 비교 대상 TCL테크놀로지) 투자는 단일 분기 패널 반등 베팅이 아니라 구형 LCD 감가상각 감소와 신규 OLED 설비투자의 격차가 언제 완전히 벌어지는지를 추적하는 게임이다.",
        "compare": {
          "left": {
            "name": "긍정적 해방: LCD 과점 현금창출원",
            "lines": [
              "삼성·LG의 대형 LCD 완전 철수로 중국 본토 3강이 글로벌 TV 패널 생산능력 70% 이상 장악",
              "2027년 1분기 수요 7.9% 감소 전망에 3대 업체가 2월 가동률을 72%로 과감히 축소해 가격 방어",
              "고세대 LCD 감가상각이 2025년 정점을 통과해 2026년부터 하락 국면 진입, 지속적 이익 해방",
              "2026년 3분기 누적 영업현금흐름 322.12억 위안이 부채 상환과 안정적 운영을 지지"
            ]
          },
          "right": {
            "name": "부정적 소모: OLED 대규모 투자 + 메모리 급등 충격",
            "lines": [
              "총투자 630억 위안의 청두 8.6세대 AMOLED 라인이 2026~2027년에도 투자 및 수율 상승기 지속",
              "2026년 3분기 스마트폰 플렉서블 AMOLED 수요 부진 및 단가 하락으로 이익 회복 지연",
              "HBM의 범용 메모리 잠식으로 메모리가 32인치 TV 원가의 15%까지 치솟아 패널 단가를 직접 압박",
              "금융자산 평가손익과 비본업 손상이 빈발할 경우 재무 투명성과 기관 편입 의지 저하"
            ]
          }
        }
      },
    },
    {
      id: "cycle-flow",
      released: true,
      layout: "flow",
      source: "群智咨询预测与面板行业周期推演",
      zh: {
        title: "情绪底破局链：从 72% 控产保价到 2027 盈利修复的三道关",
        stance: "先看 3 月电视面板能否止跌，再看 4 月年报折旧降幅与资本开支纪律",
        summary:
          "重资产周期股见底往往领先业绩 1–2 个季度，但真正走出行情必须看到“控产稳价 + 存储降价 + 折旧下行”三项硬验证陆续落地。",
        flow: {
          caption: "京东方 A 2027 年底部反转路径与证伪红线",
          kickers: ["当前压力", "破局节点", "盈利与估值"],
          stages: [
            {
              title: "第一关：2027 年 2–3 月 72% 低稼动率稳住面板价",
              badge: "2027 Q1 生死考",
              tone: "fast",
              bottleneck: "群智咨询预计 2027 Q1 全球前八大电视品牌采购同比下降 7.9%，短期需求偏弱。",
              catalyst: "京东方、TCL 华星与惠科联合将 2 月稼动率压降至 72%，以“按需生产”守住现金成本与毛利。",
              result: "32/55/65 寸 LCD 电视面板报价止跌企稳，避免重演历史性深亏。",
              metric: "3 月面板报价是检验寡头同盟是否牢靠的试金石。",
            },
            {
              title: "第二关：存储芯片涨价退潮，释放下游电视与手机需求",
              badge: "2027 中期变量",
              tone: "mid",
              bottleneck: "存储占电视 BOM 成本飙升至 10%–15%，迫使整机厂压低面板采购价或减少出货。",
              catalyst: "随着传统存储供给缓解、价格高位回落，消费电子 BOM 压力显著减轻。",
              result: "电视与 PC 换机需求温和复苏，柔性 AMOLED 稼动率与单价同步改善。",
              metric: "扣非净利润摆脱 Q3 仅 3,206 万的微利深坑。",
            },
            {
              title: "第三关：年度折旧实质下行，驱动 2027 归母修复至 75 亿",
              badge: "估值切换核心",
              tone: "long",
              bottleneck: "市场习惯按强周期重资产给 1.0–1.2 倍低市净率，不愿给红利溢价。",
              catalyst: "2026 年报明确披露总折旧下行幅度、资本开支克制计划及墨西哥火灾最终核损。",
              result: "2027 年归母净利修复至 75 亿，市净率向 1.35 倍常态修复，对应基准目标价 ¥5.20。",
              metric: "若 8.6 代 OLED 良率超预期且净利破 110 亿，乐观情景看 ¥6.80。",
            },
            {
              title: "证伪红线：寡头控产破裂或 OLED 陷入长期亏损黑洞",
              badge: "⚠️ 否决红线",
              tone: "warn",
              bottleneck: "若任一面板大厂逆势扩产抢单砸价，或 8.6 代 AMOLED 投资回报率远低于预期。",
              catalyst: "叠加存储短缺超预期扼杀终端出货、墨西哥火灾丢失北美大客户订单。",
              result: "盈利长期徘徊盈亏线，股价跌破 1.0 倍市净率下探 ¥3.50 悲观底。",
              metric: "严格轻仓博弈，破红线果断离场。",
            },
          ],
        },
      },
      en: {
        "title": "Breaking Out of the Sentiment Trough: Three Gates From 72% Cuts to 2027 Profit Recovery",
        "stance": "First watch March TV panel price stabilization, then audit April annual depreciation drop and CapEx discipline",
        "summary": "Heavy-asset cyclicals typically bottom 1–2 quarters ahead of earnings, but a durable rally requires three sequential proofs: utilization cuts holding prices, memory costs easing, and depreciation falling.",
        "flow": {
          "caption": "BOE Technology 2027 Bottoming Path & Veto Red Lines",
          "kickers": [
            "Current Pressure",
            "Breakout Gate",
            "Earnings & Multiple"
          ],
          "stages": [
            {
              "title": "Gate 1: Feb–Mar 2027 72% Utilization Cuts Hold TV Panel Prices",
              "badge": "Q1 2027 Acid Test",
              "tone": "fast",
              "bottleneck": "Sigmaintell projects Q1 2027 TV procurement by top-8 global brands to fall 7.9% YoY amid soft near-term demand.",
              "catalyst": "BOE, TCL CSOT, and HKC jointly trim February utilization to 72%, defending cash costs and margins via produce-to-order.",
              "result": "32/55/65-inch LCD TV panel quotes stabilize, avoiding a repeat of historical deep cash losses.",
              "metric": "March panel quotes are the litmus test of oligopoly cohesion."
            },
            {
              "title": "Gate 2: Memory-Chip Inflation Recedes, Unlocking TV & Mobile Demand",
              "badge": "Mid-2027 Variable",
              "tone": "mid",
              "bottleneck": "Memory surged to 10%–15% of TV BOM, forcing set makers to squeeze panel prices or trim shipments.",
              "catalyst": "As legacy DRAM supply eases and prices pull back off highs, consumer-electronics BOM pressure abates.",
              "result": "TV and PC replacement demand recovers modestly alongside better flexible AMOLED utilization and pricing.",
              "metric": "Recurring net profit escapes Q3's razor-thin RMB 32.06M trough."
            },
            {
              "title": "Gate 3: Tangible Depreciation Drop Lifts 2027 Net Profit to RMB 7.5B",
              "badge": "Re-Rating Core",
              "tone": "long",
              "bottleneck": "Investors still anchor BOE to a 1.0–1.2x heavy-cyclical P/B band without assigning dividend value.",
              "catalyst": "FY26 annual report confirms lower total depreciation, disciplined CapEx plans, and finalized Mexico fire loss.",
              "result": "2027 net profit recovers to RMB 7.5B and P/B mean-reverts to 1.35x, supporting a ¥5.20 base target.",
              "metric": "If Gen-8.6 OLED yields beat and profit tops RMB 11B, bull case reaches ¥6.80."
            },
            {
              "title": "Falsification Red Line: Oligopoly Discipline Breaks or OLED Bleeds Cash",
              "badge": "⚠️ Veto Red Line",
              "tone": "warn",
              "bottleneck": "A major panel rival breaks ranks to expand into weak demand, or Gen-8.6 AMOLED ROI falls well short.",
              "catalyst": "Compounded by prolonged memory shortages choking shipments or Mexico fire costing major North American orders.",
              "result": "Earnings hover near breakeven and shares break below 1.0x P/B toward the ¥3.50 bear floor.",
              "metric": "Keep sizing light and exit decisively if red lines break."
            }
          ]
        }
      },
      ja: {
        "title": "心理底からの突破チェーン：72%減産防衛から2027年利益回復への3関門",
        "stance": "まず3月のテレビパネル価格下げ止めを確認し、次に4月本決算の償却減少幅と設備投資規律を検証する",
        "summary": "重資産シクリカル株の底打ちは業績より1〜2四半期先行するが、本格的な上昇相場には「減産による価格維持＋メモリ反落＋償却低下」の3つの実証が不可欠だ。",
        "flow": {
          "caption": "京東方A 2027年ボトム反転経路と反証レッドライン",
          "kickers": [
            "現在の圧力",
            "突破の節目",
            "利益とバリュエーション"
          ],
          "stages": [
            {
              "title": "第1関門：2027年2〜3月の72%低稼働率でパネル価格を維持",
              "badge": "2027 Q1 試金石",
              "tone": "fast",
              "bottleneck": "群智諮詢は2027年Q1の世界大手8社テレビブランド調達が前年比7.9%減と予測、短期需要は軟調。",
              "catalyst": "京東方・TCL華星・恵科が協調して2月稼働率を72%へ引き下げ、「受注生産」でキャッシュコストと粗利を防衛。",
              "result": "32/55/65型LCDテレビパネル価格が下げ止まり、過去の大幅赤字再演を回避。",
              "metric": "3月のパネル相場は寡占協調の結束度を試すリトマス試験紙。"
            },
            {
              "title": "第2関門：メモリ価格高騰の一服がテレビ・スマホ需要を解放",
              "badge": "2027年中期変数",
              "tone": "mid",
              "bottleneck": "メモリがテレビBOMの10%〜15%へ高騰し、セットメーカーがパネル値下げや出荷抑制を迫られた。",
              "catalyst": "汎用メモリの供給緩和と高値反落に伴い、家電BOMコスト圧力が顕著に軽減。",
              "result": "テレビ・PC買い替え需要が緩やかに回復し、フレキシブルAMOLEDの稼働率と単価も同時改善。",
              "metric": "非経常控除後純利益がQ3のわずか3,206万元の谷を脱出。"
            },
            {
              "title": "第3関門：年間償却費の実質低下が2027年純利益75億元への回復を牽引",
              "badge": "評価転換の核",
              "tone": "long",
              "bottleneck": "市場は重資産シクリカルとしてPBR 1.0〜1.2倍の低位レンジに固定し配当プレミアムを付与しない。",
              "catalyst": "2026年本決算で総償却減少幅・設備投資抑制計画・メキシコ火災の最終損失額を明確に開示。",
              "result": "2027年純利益が75億元へ回復し、PBRが平常の1.35倍へ回帰（基準目標株価¥5.20）。",
              "metric": "第8.6世代OLED歩留まりが上振れし純利益110億元超なら強気¥6.80。"
            },
            {
              "title": "反証レッドライン：寡占減産の崩壊またはOLEDの長期赤字沼化",
              "badge": "⚠️ 否決レッドライン",
              "tone": "warn",
              "bottleneck": "いずれかのパネル大手が逆張り増産で価格破壊に走る、または第8.6世代AMOLEDの投資採算が大きく下振れ。",
              "catalyst": "メモリ不足長期化による端末出荷低迷、メキシコ火災での北米大口顧客喪失が重複。",
              "result": "業績は損益分岐点付近で低迷し、株価はPBR 1.0倍を割り込んで弱気底¥3.50を試す展開に。",
              "metric": "厳格な軽ポジション運用とし、レッドライン割れで即撤退。"
            }
          ]
        }
      },
      ko: {
        "title": "심리적 바닥 돌파 경로: 72% 감산 방어에서 2027년 이익 회복까지의 세 관문",
        "stance": "먼저 3월 TV 패널가 하락 멈춤을 확인하고, 4월 연간 실적의 감가상각 감소폭과 설비투자 규율을 점검",
        "summary": "중자산 경기민감주의 주가 바닥은 실적보다 1~2분기 선행하지만, 본격 반등에는 '감산 가격 방어 + 메모리 하락 + 감가상각 감소' 세 가지 하드 검증이 순차적으로 뒷받침돼야 한다.",
        "flow": {
          "caption": "BOE 2027년 바닥 반전 경로 및 반증 레드라인",
          "kickers": [
            "현재 압력",
            "돌파 관문",
            "이익 및 밸류에이션"
          ],
          "stages": [
            {
              "title": "1관문: 2027년 2~3월 72% 저가동률로 패널 가격 방어",
              "badge": "2027 Q1 사활 시험",
              "tone": "fast",
              "bottleneck": "시그마인텔은 2027년 1분기 글로벌 8대 TV 브랜드 구매량이 전년비 7.9% 감소할 것으로 전망.",
              "catalyst": "BOE·TCL CSOT·HKC가 공조해 2월 가동률을 72%로 낮추고 '수요 맞춤형 생산'으로 현금원가와 마진 사수.",
              "result": "32/55/65인치 LCD TV 패널 가격이 하락을 멈추고 과거 대규모 적자 재연을 방지.",
              "metric": "3월 패널 시세는 과점 동맹의 결속력을 시험하는 리트머스 시험지."
            },
            {
              "title": "2관문: 메모리 가격 급등 진정, TV·스마트폰 수요 해방",
              "badge": "2027년 중기 변수",
              "tone": "mid",
              "bottleneck": "메모리가 TV 원가의 10%~15%까지 치솟아 세트업체가 패널 단가 인하 또는 출하 축소를 강행.",
              "catalyst": "범용 메모리 공급 완화와 고점 하락으로 가전 BOM 원가 압박이 뚜렷하게 완화.",
              "result": "TV·PC 교체 수요가 완만히 회복되고 플렉서블 AMOLED 가동률과 단가도 동반 개선.",
              "metric": "비경상 제외 순이익이 3분기 3,206만 위안의 극소 이익 바닥에서 탈출."
            },
            {
              "title": "3관문: 연간 감가상각 실질 하락이 2027년 순이익 75억 위안 회복 견인",
              "badge": "밸류에이션 전환 핵심",
              "tone": "long",
              "bottleneck": "시장은 강경기 중자산 기업으로 PBR 1.0~1.2배에 고정하고 배당 프리미엄을 부여하지 않음.",
              "catalyst": "2026년 연간 실적에서 총감가상각 감소폭, 절제된 설비투자 계획, 멕시코 화재 최종 손실 확정 공개.",
              "result": "2027년 지배순이익 75억 위안 회복, PBR 정상 수준인 1.35배 회귀(기준 목표주가 ¥5.20).",
              "metric": "8.6세대 OLED 수율이 예상을 웃돌고 순이익 110억 위안 돌파 시 낙관 ¥6.80."
            },
            {
              "title": "반증 레드라인: 과점 감산 붕괴 또는 OLED 장기 적자 늪",
              "badge": "⚠️ 거부 레드라인",
              "tone": "warn",
              "bottleneck": "주요 패널사가 역행 증설로 가격 파괴에 나서거나 8.6세대 AMOLED 투자수익률이 크게 미달.",
              "catalyst": "메모리 부족 장기화로 세트 출하가 위축되고 멕시코 화재로 북미 대형 고객 주문을 상실.",
              "result": "이익이 손익분기점에 정체되며 주가가 PBR 1.0배 아래인 비관 바닥 ¥3.50 테스트.",
              "metric": "철저한 경량 비중 원칙 유지, 레드라인 이탈 시 과감히 청산."
            }
          ]
        }
      },
    },
    {
      id: "valuation",
      released: true,
      layout: "scenarios",
      source: "京东方 A 2026-12-31 收盘价 ¥4.20 及市净率/折旧修复模型",
      zh: {
        title: "12 个月三情景标尺与轻仓博弈纪律",
        stance: "现价 ¥4.20（1.16 倍市净率）逼近 ¥3.75–¥4.15 击球区，赔率 1.43:1，轻仓分批不重仓久恋",
        summary:
          "面板重资产龙头的定价锚是市净率（历史底部 1.0–1.1 倍，景气期 1.5–1.8 倍）与折旧下行后的 ROE 修复。当前 ¥4.20 距离 52 周最低 ¥3.85 仅一步之遥，向下空间相对受限，但重资本开支周期尚未彻底结束，必须严控仓位。",
        scenarios: {
          caption: "京东方 A 12 个月目标价标尺（竖线锚定 2026-12-31 收盘价 ¥4.20）",
          cards: [
            {
              tag: "乐观情景 · 存储回落 + OLED 良率超预期",
              title: "换机需求释放叠加折旧下行，净利破 110 亿重估 1.7 倍市净率",
              headline: "¥6.80",
              tone: "bull",
              range: {
                min: 6.1,
                max: 6.8,
                scaleMax: 7.5,
                baseline: 4.2,
                baselineLabel: "现价 ¥4.20",
                unit: " 元",
              },
              metrics: [
                { label: "2027E 归母净利", value: ">110 亿元" },
                { label: "目标市净率", value: "~1.7 倍 P/B" },
                { label: "潜在空间", value: "+61.9%" },
              ],
              premise: "存储价格回落释放消费电子需求，8.6 代 OLED 爬坡顺利，景气全面上行。",
              verdict: "周期弹性与折旧红利共振，迎来大幅估值修复。",
            },
            {
              tag: "基准情景 · 控产守价 + 折旧释放利润",
              title: "2027 归母修复至 75 亿，估值回归 1.35 倍常态市净率",
              headline: "¥5.20",
              tone: "base",
              range: {
                min: 4.85,
                max: 5.2,
                scaleMax: 7.5,
                baseline: 4.2,
                baselineLabel: "现价 ¥4.20",
                unit: " 元",
              },
              metrics: [
                { label: "2027E 归母净利", value: "75 亿元" },
                { label: "目标倍数", value: "1.35 倍 P/B / 25 倍 P/E" },
                { label: "潜在空间", value: "+23.8%" },
              ],
              premise: "2027 Q1 72% 控产成功稳价，旧 LCD 折旧下行逐步转化为账面利润。",
              verdict: "赔率 1.43:1，宜在 ¥3.75–¥4.15 底部区间轻仓分批博弈波段。",
            },
            {
              tag: "悲观情景 · 消费电子持续低迷 + OLED 价格战",
              title: "盈利徘徊盈亏线，股价跌破 1.0 倍市净率情绪底",
              headline: "¥3.50",
              tone: "bear",
              range: {
                min: 3.3,
                max: 3.5,
                scaleMax: 7.5,
                baseline: 4.2,
                baselineLabel: "现价 ¥4.20",
                unit: " 元",
              },
              metrics: [
                { label: "盈利状态", value: "盈亏平衡附近" },
                { label: "目标市净率", value: "<1.0 倍 P/B" },
                { label: "潜在空间", value: "-16.7%" },
              ],
              premise: "存储涨价持续压制电视与手机出货，柔性 OLED 价格战进一步恶化。",
              verdict: "重资产重置成本与 322 亿现金流托底，极端下行空间约 16.7%。",
            },
          ],
          gauges: {
            title: "未来 6–12 个月必盯 4 根验证指针",
            items: [
              { index: "1", label: "2 月 72% 控产与 3 月面板报价（2027.02–03）", signal: "观察 32/55/65 寸 LCD 电视面板价格能否止跌企稳。" },
              { index: "2", label: "2026 年报与 2027 Q1 季报（2027.04）", signal: "核验年度总折旧实际降幅、8.6 代 OLED 资本开支计划及墨西哥火灾最终核损。" },
              { index: "3", label: "传统存储芯片价格拐点", signal: "跟踪电视与手机 BOM 中存储成本占比是否高位回落。" },
              { index: "4", label: "非主业金融资产波动", signal: "观察管理层是否收缩金融资产配置，提升主业盈利透明度。" },
            ],
          },
        },
      },
      en: {
        "title": "12-Month Scenario Ruler & Light-Sizing Discipline",
        "stance": "At ¥4.20 (1.16x P/B), shares near the ¥3.75–¥4.15 buy zone with 1.43:1 payoff; trade lightly in tranches",
        "summary": "Heavy-asset panel leaders anchor to P/B (1.0–1.1x trough, 1.5–1.8x upcycle) and post-depreciation ROE recovery. At ¥4.20—just above its ¥3.85 52-week low—downside is relatively capped, but with Gen-8.6 OLED CapEx still ongoing, strict position sizing is essential.",
        "scenarios": {
          "caption": "BOE Technology 12-Month Target Price Ruler (Baseline: Dec 31, 2026 close ¥4.20)",
          "cards": [
            {
              "tag": "Bull Case · Softer Memory + OLED Yield Beat",
              "title": "Replacement demand + falling depreciation lift profit >RMB 11B at 1.7x P/B",
              "headline": "¥6.80",
              "tone": "bull",
              "range": {
                "min": 6.1,
                "max": 6.8,
                "scaleMax": 7.5,
                "baseline": 4.2,
                "baselineLabel": "Spot ¥4.20",
                "unit": " RMB"
              },
              "metrics": [
                {
                  "label": "2027E Net Profit",
                  "value": ">RMB 11.0B"
                },
                {
                  "label": "Target P/B",
                  "value": "~1.7x P/B"
                },
                {
                  "label": "Implied Upside",
                  "value": "+61.9%"
                }
              ],
              "premise": "Easing memory prices unlock CE demand while Gen-8.6 OLED ramps smoothly into a broad industry upcycle.",
              "verdict": "Cyclical torque and depreciation tailwinds combine for a sharp multiple re-rating."
            },
            {
              "tag": "Base Case · Utilization Discipline + Depreciation Tailwind",
              "title": "2027 net profit recovers to RMB 7.5B, lifting P/B back to 1.35x norm",
              "headline": "¥5.20",
              "tone": "base",
              "range": {
                "min": 4.85,
                "max": 5.2,
                "scaleMax": 7.5,
                "baseline": 4.2,
                "baselineLabel": "Spot ¥4.20",
                "unit": " RMB"
              },
              "metrics": [
                {
                  "label": "2027E Net Profit",
                  "value": "RMB 7.5B"
                },
                {
                  "label": "Target Multiple",
                  "value": "1.35x P/B / 25x P/E"
                },
                {
                  "label": "Implied Upside",
                  "value": "+23.8%"
                }
              ],
              "premise": "Q1 2027 72% utilization cuts hold prices as falling legacy LCD depreciation flows into reported profit.",
              "verdict": "1.43:1 payoff—suited for light, staged swing entries in the ¥3.75–¥4.15 trough."
            },
            {
              "tag": "Bear Case · Prolonged CE Slump + OLED Price War",
              "title": "Profit hovers near breakeven; shares dip below 1.0x P/B sentiment floor",
              "headline": "¥3.50",
              "tone": "bear",
              "range": {
                "min": 3.3,
                "max": 3.5,
                "scaleMax": 7.5,
                "baseline": 4.2,
                "baselineLabel": "Spot ¥4.20",
                "unit": " RMB"
              },
              "metrics": [
                {
                  "label": "Earnings State",
                  "value": "Near breakeven"
                },
                {
                  "label": "Target P/B",
                  "value": "<1.0x P/B"
                },
                {
                  "label": "Implied Downside",
                  "value": "-16.7%"
                }
              ],
              "premise": "Persistent memory inflation suppresses TV/mobile shipments while flexible OLED price competition worsens.",
              "verdict": "Replacement value and RMB 32.2B cash flow cap extreme downside near 16.7%."
            }
          ],
          "gauges": {
            "title": "4 Essential Gauges Over the Next 6–12 Months",
            "items": [
              {
                "index": "1",
                "label": "Feb 72% Cuts & Mar Panel Quotes (Feb–Mar 2027)",
                "signal": "Verify whether 32/55/65-inch LCD TV panel prices stabilize and hold."
              },
              {
                "index": "2",
                "label": "FY26 Annual & Q1 2027 Reports (Apr 2027)",
                "signal": "Audit actual annual depreciation drop, Gen-8.6 OLED CapEx budget, and finalized Mexico fire loss."
              },
              {
                "index": "3",
                "label": "Legacy Memory Price Inflection",
                "signal": "Track whether memory's share of TV and smartphone BOM rolls over from peak levels."
              },
              {
                "index": "4",
                "label": "Non-Core Financial Asset Volatility",
                "signal": "Watch whether management trims financial investments to improve core earnings transparency."
              }
            ]
          }
        }
      },
      ja: {
        "title": "12カ月3シナリオ目標株価と軽ポジション規律",
        "stance": "現値¥4.20（PBR 1.16倍）は¥3.75〜¥4.15の買付圏に接近、リスクリワード比1.43:1。重張りせず軽めの分割で波を捉える",
        "summary": "重資産パネル大手の評価軸はPBR（過去底1.0〜1.1倍、好況期1.5〜1.8倍）と償却減後のROE回復だ。現値¥4.20は52週安値¥3.85の目と鼻の先にあり下値は限定的だが、大型投資サイクルは完全終了しておらず厳格なポジション管理が必須。",
        "scenarios": {
          "caption": "京東方A 12カ月目標株価レンジ（基準線：2026-12-31終値 ¥4.20）",
          "cards": [
            {
              "tag": "強気シナリオ・メモリ反落＋OLED歩留まり上振れ",
              "title": "買い替え需要解放と償却低下で純利益110億元超、PBR 1.7倍へ",
              "headline": "¥6.80",
              "tone": "bull",
              "range": {
                "min": 6.1,
                "max": 6.8,
                "scaleMax": 7.5,
                "baseline": 4.2,
                "baselineLabel": "現値 ¥4.20",
                "unit": " 元"
              },
              "metrics": [
                {
                  "label": "2027E 親会社純利益",
                  "value": ">110億元"
                },
                {
                  "label": "目標PBR",
                  "value": "約1.7倍 PBR"
                },
                {
                  "label": "想定上昇余地",
                  "value": "+61.9%"
                }
              ],
              "premise": "メモリ価格反落で家電需要が回復し、第8.6世代OLEDの立ち上げが順調に進んで市況が全面好転。",
              "verdict": "シクリカル弾性と償却恩恵が共鳴し大幅なバリュエーション修復へ。"
            },
            {
              "tag": "基準シナリオ・減産価格防衛＋償却減少の利益化",
              "title": "2027年純利益75億元へ回復、平常PBR 1.35倍へ回帰",
              "headline": "¥5.20",
              "tone": "base",
              "range": {
                "min": 4.85,
                "max": 5.2,
                "scaleMax": 7.5,
                "baseline": 4.2,
                "baselineLabel": "現値 ¥4.20",
                "unit": " 元"
              },
              "metrics": [
                {
                  "label": "2027E 親会社純利益",
                  "value": "75億元"
                },
                {
                  "label": "目標倍率",
                  "value": "1.35倍 PBR / 25倍 PER"
                },
                {
                  "label": "想定上昇余地",
                  "value": "+23.8%"
                }
              ],
              "premise": "2027年Q1の72%減産が価格維持に成功し、旧LCD償却減が着実に帳簿利益へ転換。",
              "verdict": "リスクリワード比1.43:1。¥3.75〜¥4.15の底値圏で軽めの分割スイングに適合。"
            },
            {
              "tag": "弱気シナリオ・家電低迷継続＋OLED価格戦",
              "title": "損益分岐点付近で低迷し、株価はPBR 1.0倍割れの心理底へ",
              "headline": "¥3.50",
              "tone": "bear",
              "range": {
                "min": 3.3,
                "max": 3.5,
                "scaleMax": 7.5,
                "baseline": 4.2,
                "baselineLabel": "現値 ¥4.20",
                "unit": " 元"
              },
              "metrics": [
                {
                  "label": "収益状態",
                  "value": "損益分岐点付近"
                },
                {
                  "label": "目標PBR",
                  "value": "<1.0倍 PBR"
                },
                {
                  "label": "想定下落余地",
                  "value": "-16.7%"
                }
              ],
              "premise": "メモリ高騰がテレビ・スマホ出荷を圧迫し続け、フレキシブルOLEDの価格競争が一段と悪化。",
              "verdict": "重資産の再調達原価と322億元営業CFが下支えし、極端な下落余地は約16.7%に収まる。"
            }
          ],
          "gauges": {
            "title": "今後6〜12カ月で必携の4つの検証指標",
            "items": [
              {
                "index": "1",
                "label": "2月72%減産と3月パネル相場（2027.02–03）",
                "signal": "32/55/65型LCDテレビパネル価格が下げ止まるかを注視。"
              },
              {
                "index": "2",
                "label": "2026年本決算と2027年Q1決算（2027.04）",
                "signal": "年間総償却の実減少幅、第8.6世代OLED投資計画、メキシコ火災最終損失を検証。"
              },
              {
                "index": "3",
                "label": "汎用メモリ価格の転換点",
                "signal": "テレビ・スマホBOMに占めるメモリ比率が高値から反落するか追跡。"
              },
              {
                "index": "4",
                "label": "非本業金融資産の変動",
                "signal": "経営陣が金融資産投資を縮小し本業利益の透明度を高めるか観察。"
              }
            ]
          }
        }
      },
      ko: {
        "title": "12개월 3가지 시나리오 목표주가 및 경량 대응 원칙",
        "stance": "현재가 ¥4.20(PBR 1.16배)은 ¥3.75–¥4.15 매수 구간 근접, 손익비 1.43:1. 중량 장기 보유보다 경량 분할 매매 적합",
        "summary": "중자산 패널 선도주의 가격 기준은 PBR(역사적 바닥 1.0~1.1배, 호황기 1.5~1.8배)과 감가상각 하락 후 ROE 회복이다. 현재가 ¥4.20은 52주 최저 ¥3.85에 바짝 다가서 하방은 제한적이나, 대규모 설비투자 주기가 완전히 끝나지 않아 철저한 비중 관리가 필수다.",
        "scenarios": {
          "caption": "BOE 12개월 목표주가 기준선(2026-12-31 종가 ¥4.20)",
          "cards": [
            {
              "tag": "낙관 시나리오 · 메모리 하락 + OLED 수율 상회",
              "title": "교체 수요 해방·감가상각 하락으로 순이익 110억 위안 돌파, PBR 1.7배 재평가",
              "headline": "¥6.80",
              "tone": "bull",
              "range": {
                "min": 6.1,
                "max": 6.8,
                "scaleMax": 7.5,
                "baseline": 4.2,
                "baselineLabel": "현재가 ¥4.20",
                "unit": " 위안"
              },
              "metrics": [
                {
                  "label": "2027E 지배순이익",
                  "value": ">110억 위안"
                },
                {
                  "label": "목표 PBR",
                  "value": "약 1.7배 PBR"
                },
                {
                  "label": "잠재 상승여력",
                  "value": "+61.9%"
                }
              ],
              "premise": "메모리 가격 하락이 가전 수요를 해방하고 8.6세대 OLED가 순조롭게 안착하며 업황 전면 상승.",
              "verdict": "경기 탄력성과 감가상각 수혜가 공명하며 대폭적인 밸류에이션 회복."
            },
            {
              "tag": "기준 시나리오 · 감산 가격 방어 + 감가상각 이익 전환",
              "title": "2027년 지배순이익 75억 위안 회복, 정상 PBR 1.35배 회귀",
              "headline": "¥5.20",
              "tone": "base",
              "range": {
                "min": 4.85,
                "max": 5.2,
                "scaleMax": 7.5,
                "baseline": 4.2,
                "baselineLabel": "현재가 ¥4.20",
                "unit": " 위안"
              },
              "metrics": [
                {
                  "label": "2027E 지배순이익",
                  "value": "75억 위안"
                },
                {
                  "label": "목표 배수",
                  "value": "1.35배 PBR / 25배 PER"
                },
                {
                  "label": "잠재 상승여력",
                  "value": "+23.8%"
                }
              ],
              "premise": "2027년 1분기 72% 감산으로 가격 방어 성공, 구형 LCD 감가상각 하락이 점진적으로 장부이익 전환.",
              "verdict": "손익비 1.43:1. ¥3.75–¥4.15 바닥 구간에서 경량 분할 스윙 대응 적합."
            },
            {
              "tag": "비관 시나리오 · 가전 침체 지속 + OLED 가격 전쟁",
              "title": "이익 손익분기점 정체, 주가 PBR 1.0배 하회 심리 바닥 테스트",
              "headline": "¥3.50",
              "tone": "bear",
              "range": {
                "min": 3.3,
                "max": 3.5,
                "scaleMax": 7.5,
                "baseline": 4.2,
                "baselineLabel": "현재가 ¥4.20",
                "unit": " 위안"
              },
              "metrics": [
                {
                  "label": "이익 상태",
                  "value": "손익분기점 부근"
                },
                {
                  "label": "목표 PBR",
                  "value": "<1.0배 PBR"
                },
                {
                  "label": "잠재 하락여력",
                  "value": "-16.7%"
                }
              ],
              "premise": "메모리 급등이 TV·스마트폰 출하를 계속 누르고 플렉서블 OLED 가격 경쟁이 심화.",
              "verdict": "중자산 재조달 원가와 322억 위안 영업현금흐름이 하방을 지지해 극단적 하락폭은 약 16.7% 수준."
            }
          ],
          "gauges": {
            "title": "향후 6~12개월 필수 점검 지표 4가지",
            "items": [
              {
                "index": "1",
                "label": "2월 72% 감산 및 3월 패널 시세(2027.02–03)",
                "signal": "32/55/65인치 LCD TV 패널 가격의 하락 멈춤 및 안정 여부 확인."
              },
              {
                "index": "2",
                "label": "2026년 연간 및 2027년 1분기 실적(2027.04)",
                "signal": "연간 총감가상각 실제 감소폭, 8.6세대 OLED 설비투자 계획, 멕시코 화재 최종 손실 검증."
              },
              {
                "index": "3",
                "label": "범용 메모리 가격 변곡점",
                "signal": "TV·스마트폰 BOM 내 메모리 원가 비중의 고점 하락 여부 추적."
              },
              {
                "index": "4",
                "label": "비본업 금융자산 변동성",
                "signal": "경영진의 금융자산 투자 축소 및 본업 이익 투명성 제고 여부 관찰."
              }
            ]
          }
        }
      },
    },
  ],
};
