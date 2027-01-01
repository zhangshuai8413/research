import type { Book } from "../types";

export const shenhuaBook: Book = {
  id: "shenhua",
  shelf: "company",
  updated: "2026-12-31",
  frame: {
    zh: {
      title: "读中国神华先抓这三问",
      points: [
        "花 1,336 亿收购集团资产、又刚配售 H 股还债后，“零负债印钞机”为什么反手背上了 897 亿严苛净债务？",
        "煤价涨的时候，为什么发电板块毛利暴跌 35 亿、一口吃掉煤炭增量的 79%，真正稳赚的到底是谁？",
        "A 股 ¥52.49 创 19 年新高、比 H 股贵出 40.6%，股本扩张 10.1% 后 70%+ 分红还能不能稳住？",
      ],
    },
    en: {
      "title": "3 Plain-English Questions to Understand China Shenhua",
      "points": [
        "After spending ¥133.6B to acquire parent-group assets and placing H-shares to repay debt, why did this 'debt-free cash printer' flip into ¥89.7B in strict net debt?",
        "When coal prices rise, why did power-segment gross profit plunge ¥3.5B—swallowing 79% of coal's gain—and which segments actually print steady money?",
        "With A-shares at a 19-year high of ¥52.49 (+40.6% above H-shares) and share count up +10.1%, can the 70%+ payout hold?"
      ]
    },
    ja: {
      "title": "中国神華を読み解く3つの核心質問",
      "points": [
        "1,336億元の親会社資産買収とH株増資返済を経て、「無借金キャッシュマシン」がなぜ897億元の厳格純負債へ転じたのか？",
        "石炭価格上昇時に発電部門粗利が35億元急減し石炭増益の79%を食いつぶす中、本当に安定収益を稼ぐのはどの部門か？",
        "A株52.49元（19年ぶり高値・H株比+40.6%割高）かつ発行済株式+10.1%増の後も、70%超の配当性向は維持できるのか？"
      ]
    },
    ko: {
      "title": "중국신화를 이해하는 3가지 핵심 질문",
      "points": [
        "1,336억 위안 그룹 자산 인수와 H주 유상증자 상환 후 '무차입 현금인쇄기'가 왜 897억 위안 엄격 순부채로 전환됐나?",
        "석탄 가격 상승기에 발전 부문 매출총이익이 35억 급감해 석탄 증익의 79%를 잠식하는 가운데 진짜 안정 수익원은 어디인가?",
        "A주 52.49위안(19년 최고·H주 대비 +40.6% 할증) 및 주식 수 +10.1% 증가 이후에도 70%+ 배당성향을 지킬 수 있을까?"
      ]
    },
  },
  zh: {
    title: "中国神华（601088.SH / 1088.HK）：千亿重组转为净债与 40.6% 溢价，坚决买 H 弃 A",
    stance: "现金造血依然强悍，但 A 股已处 99% 估值高位，实操必须绕开 A 股、等待 H 股 HK$36–HK$39 击球区",
    blurb:
      "穿透 2026 三季报六大分部账本、千亿并购后从净现金到 -¥897 亿净债的大反转、煤电互吞真相、股本扩增 10.1% 后的分红算术，以及 A/H 双市场三情景估值。",
  },
  en: {
    "title": "China Shenhua (601088.SH / 1088.HK): ¥133.6B M&A Flips to Net Debt & +40.6% A/H Premium—Buy H, Skip A",
    "stance": "Cash generation remains formidable, yet A-shares sit at the 99th valuation percentile—skip A and wait for H-shares at HK$36–HK$39",
    "blurb": "Auditing 3Q26's six-segment ledger, the post-M&A swing from net cash to -¥89.7B strict net debt, the coal-vs-power profit offset, dividend math after +10.1% share dilution, and dual A/H 3-scenario valuation."
  },
  ja: {
    "title": "中国神華（601088.SH / 1088.HK）：千億元買収で純負債転換＆A株40.6%割高、迷わずH株選好",
    "stance": "キャッシュ創出力は健在だがA株は99%評価分位。実務上はA株を避けH株36〜39HKDの押し目を待つべき",
    "blurb": "2026年3Q決算の6大事業内訳、千億元買収による純現金から-897億元純負債への大転換、石炭・電力の相殺構造、株数+10.1%増後の配当試算とA/H3シナリオ評価。"
  },
  ko: {
    "title": "중국신화(601088.SH / 1088.HK): 천억 위안 인수 후 순부채 전환·A주 40.6% 할증, 단호히 H주 선별",
    "stance": "현금 창출력은 건재하나 A주는 99% 고평가 분위—A주를 피하고 H주 36~39HKD 매집 구간을 기다려야",
    "blurb": "2026년 3분기 6대 사업부 실적, 천억 위안 인수 후 순현금에서 -897억 순부채로의 반전, 석탄·발전 상호 상쇄 구조, 주식 수 +10.1% 확대 후 배당 산수 및 A/H 3시나리오 밸류에이션."
  },
  chapters: [
    {
      id: "verdict",
      released: true,
      layout: "thesis",
      source: "中国神华 2026 年三季报（2026-10-23）、12/2 H 股配售公告及 2026-12-30/31 收盘价",
      zh: {
        title: "核心判断：别把重组后的神华，还当成从前的零负债国债",
        stance: "A 股 19 倍市盈率仅给 3.83% 股息，H 股折价 28.9% 税后股息仍反超 A 股",
        summary:
          "2026 年中国神华干了上市以来最大一笔资本运作：斥资 1,335.98 亿（70% 用现金支付 935.19 亿）买下控股股东旗下 12 家资产，又在 4 月定增 A 股、12 月配售 H 股还债，总股本扩张 +10.1% 至 218.66 亿股。险资把 A 股买到 ¥52.49 的 19 年新高，却忽略了资产负债表已转向净债务、且股本摊薄抬高了分红门槛。",
        points: [
          {
            judge: "从“净现金堡垒”一夜翻转为 -897 亿严苛净债务",
            contrast: {
              left: "1,628.5 亿",
              leftLabel: "26Q3 末总有息负债（短借飙 +372.5%）",
              right: "-897.3 亿",
              rightLabel: "扣股利/采矿权/复垦负债后严苛净债",
            },
            anchor: "虽然账面货币资金有 1,331.74 亿，但真正可自由动用的期末现金仅 597.55 亿；财务费用同比暴增 +49.8% 至 23.99 亿，这正是 12 月火速配售 67.26 亿港元 H 股偿债的直接原因。",
            so: "神华造血依然凶猛（9M 自由现金流 +455 亿），但资产负债表已不再是零负债无忧状态。",
          },
          {
            judge: "煤电一体化是双向减震器，真正稳赚的是铁路与煤化工",
            contrast: {
              left: "+44.54 亿",
              leftLabel: "9M26 煤炭分部毛利增量",
              right: "-35.09 亿",
              rightLabel: "9M26 发电分部毛利暴跌（吞掉 79%）",
            },
            anchor: "煤炭自产成本逆势降至 157.5 元/吨，但 72 GW 燃煤电厂因煤价涨 +8.1%、电价仅涨 +0.5% 而大面积吐利润；全靠自有铁路（利润 111.83 亿，毛利 39.3%）和煤化工（扭亏赚 31.01 亿）托住大盘。",
            so: "煤价大涨时神华跑不赢纯煤企，只有煤价深跌时“长协 + 火电 + 铁路”的防御护城河才最值钱。",
          },
          {
            judge: "A 股比 H 股贵出 40.6%：算完港股通红利税，H 股依然完胜",
            contrast: {
              left: "3.83%",
              leftLabel: "A 股 ¥52.49 预期股息率（19.0 倍）",
              right: "5.38%",
              rightLabel: "H 股 HK$43.04 税前股息率（13.5 倍）",
            },
            anchor: "按 2026E 维持每股 ¥2.01 分红测算，H 股即便扣掉 20% 港股通红利税，净股息率仍达 4.31%，比免税持有 A 股还高出 0.48 个百分点，且市盈率便宜近三成。",
            so: "实操坚决买 H 弃 A，A 股处近五年 99% 估值分位随时面临长债反弹杀估值风险。",
          },
        ],
        deepDives: [
          {
            prompt: "千亿并购到底有没有增厚老股东每股利润？",
            tag: "并购算账",
            points: [
              { label: "短期几乎没有增厚", text: "9M26 归母净利增长 +3.8% 至 444.03 亿，但因为总股本扩张 +10.1%，基本每股收益只微增了 +2.1%（从 ¥2.019 到 ¥2.062）。" },
              { label: "收购价不算便宜", text: "12 家标的年化净利约 75–85 亿，对应 1,336 亿对价约 16–17 倍市盈率，还附带把在建工程推高 16.2% 至 572.73 亿。" },
              { label: "真正考验在 2027 年 3 月年报", text: "股本变大后，若要维持每股 ¥2.01 分红需要掏出 439.5 亿现金（派息率 72.6%）；若董事会为还债把派息率压回 65% 下限，每股分红将掉到 ¥1.80（-10.5%）。" },
            ],
          },
        ],
      },
      en: {
        "title": "Core Verdict: Stop Treating Post-M&A Shenhua Like a Debt-Free Sovereign Bond",
        "stance": "A-shares at 19x P/E yield just 3.83%; H-shares at a 28.9% discount beat A-shares even after 20% dividend tax",
        "summary": "In 2026 Shenhua executed its largest deal ever: ¥133.598B (70% or ¥93.519B in cash) for 12 parent assets, followed by an April A-share placement and December H-share placement that expanded share count +10.1% to 21.866B. Insurers chased A-shares to a 19-year high of ¥52.49, overlooking the flip to net debt and higher dividend hurdle.",
        "points": [
          {
            "judge": "Flipped overnight from 'net cash fortress' to -¥89.7B strict net debt",
            "contrast": {
              "left": "¥162.85B",
              "leftLabel": "26Q3 interest-bearing debt (ST +372.5%)",
              "right": "-¥89.73B",
              "rightLabel": "Strict net debt incl. dividends/mining/reclamation"
            },
            "anchor": "While book cash is ¥133.174B, unrestricted cash is only ¥59.755B; finance costs jumped +49.8% to ¥2.399B, prompting December's HK$6.726B H-share debt-paydown placement.",
            "so": "Cash flow remains mighty (9M FCF +¥45.5B), but the balance sheet is no longer debt-free."
          },
          {
            "judge": "Coal-power integration is a two-way shock absorber; railways & coal chemicals print steady profit",
            "contrast": {
              "left": "+¥4.454B",
              "leftLabel": "9M26 coal gross profit gain",
              "right": "-¥3.509B",
              "rightLabel": "9M26 power gross profit drop (ate 79%)"
            },
            "anchor": "Self-produced coal cost fell to ¥157.5/ton, but 72 GW of coal plants gave back profit (+8.1% coal cost vs. +0.5% tariff); captive railways (¥11.183B profit, 39.3% GM) and coal chemicals (¥3.101B turnaround) anchored earnings.",
            "so": "Shenhua lags pure coal plays in booms—its defensive moat shines brightest when coal prices slump."
          },
          {
            "judge": "A-shares trade +40.6% above H-shares: H wins even after Stock Connect tax",
            "contrast": {
              "left": "3.83%",
              "leftLabel": "A-share ¥52.49 forward yield (19.0x)",
              "right": "5.38%",
              "rightLabel": "H-share HK$43.04 pre-tax yield (13.5x)"
            },
            "anchor": "Holding FY26E DPS at ¥2.01, H-shares yield 4.31% net even after 20% Stock Connect tax (+0.48pp above tax-free A-shares) at a ~29% lower P/E.",
            "so": "Buy H, skip A—A-shares at the 99th 5-year percentile face sharp de-rating if bond yields bounce."
          }
        ],
        "deepDives": [
          {
            "prompt": "Did the ¥133.6B parent acquisition actually accrete EPS for minority shareholders?",
            "tag": "M&A Math",
            "points": [
              {
                "label": "Minimal near-term EPS accretion",
                "text": "9M26 net profit rose +3.8% to ¥44.403B, but +10.1% share expansion trimmed basic EPS growth to +2.1% (¥2.019 → ¥2.062)."
              },
              {
                "label": "Acquisition price wasn't cheap",
                "text": "12 targets earn ~¥7.5–¥8.5B annualized, implying 16–17x P/E on ¥133.6B while lifting CIP +16.2% to ¥57.273B."
              },
              {
                "label": "Real test arrives in March 2027 results",
                "text": "Keeping ¥2.01 DPS on the larger share base requires ¥43.95B (72.6% payout); cutting payout to the 65% floor drops DPS -10.5% to ¥1.80."
              }
            ]
          }
        ]
      },
      ja: {
        "title": "核心判断：大型買収後の神華を昔の「無借金国債」と同視するな",
        "stance": "A株PER19倍・利回り3.83%に対し、28.9%割安なH株は20%配当課税後でもA株を圧倒",
        "summary": "2026年に親会社12資産を1,335.98億元（現金70%・935.19億元）で買収し、A/H増資で発行株数が+10.1%（218.66億株）へ拡大。生保買いでA株は19年ぶり高値52.49元へ達したが、純負債転換と配当ハードル上昇が見落とされている。",
        "points": [
          {
            "judge": "「無借金要塞」から-897億元の厳格純負債へ一変",
            "contrast": {
              "left": "1,628.5億元",
              "leftLabel": "26Q3末有利子負債（短借+372.5%）",
              "right": "-897.3億元",
              "rightLabel": "配当・採掘権・復旧引当控除後純負債"
            },
            "anchor": "帳簿現金1,331.74億元のうち自由現金は597.55億元のみ。財務費用は+49.8%の23.99億元へ急増し、12月の67.26億HKD H株増資返済につながった。",
            "so": "9M FCF+455億元と稼ぐ力は強いが、もはや無借金ではない。"
          },
          {
            "judge": "石炭・電力は双方向の緩衝材、真の安定収益源は鉄道と石炭化学",
            "contrast": {
              "left": "+44.54億元",
              "leftLabel": "9M26石炭粗利増加額",
              "right": "-35.09億元",
              "rightLabel": "9M26発電粗利急減（79%相殺）"
            },
            "anchor": "自社炭コストは157.5元/トンへ低下したが、72GW火力発電が炭価+8.1% vs 売電+0.5%で減益。自社鉄道（利益111.83億・粗利率39.3%）と石炭化学（31.01億黒字転換）が支えた。",
            "so": "炭価高騰期は専業炭鉱に劣後し、炭価下落期にこそ防衛力が光る。"
          },
          {
            "judge": "A株はH株より40.6%割高：20%課税後でもH株が完勝",
            "contrast": {
              "left": "3.83%",
              "leftLabel": "A株52.49元予想利回り（19.0倍）",
              "right": "5.38%",
              "rightLabel": "H株43.04HKD税前利回り（13.5倍）"
            },
            "anchor": "26E配当2.01元維持ならH株は20%課税後でも4.31%と非課税A株を+0.48pt上回り、PERも約3割安い。",
            "so": "迷わずH株選好。過去5年99%分位のA株は国債利回り反発に極めて脆弱。"
          }
        ],
        "deepDives": [
          {
            "prompt": "1,336億元の親会社資産買収は1株利益を押し上げたのか？",
            "tag": "買収精査",
            "points": [
              {
                "label": "短期EPS押上げは限定的",
                "text": "9M26純利益+3.8%（444.03億）に対し株数+10.1%でEPSは+2.1%（2.019→2.062元）のみ。"
              },
              {
                "label": "買収価格は割安ではない",
                "text": "12資産の年換算純利益75〜85億元に対し1,336億元はPER16〜17倍、建設仮勘定も572.73億元（+16.2%）へ膨張。"
              },
              {
                "label": "本番は2027年3月本決算",
                "text": "2.01元維持には439.5億元（配当性向72.6%）が必要。65%下限へ戻せば1.80元（-10.5%）へ減配。"
              }
            ]
          }
        ]
      },
      ko: {
        "title": "핵심 판단: 인수 이후의 중국신화를 예전 '무차입 국채'로 착각하지 마라",
        "stance": "A주 PER 19배·배당 3.83% 대비 28.9% 싼 H주는 20% 배당세 차감 후에도 A주를 압도",
        "summary": "2026년 1,335.98억 위안(현금 70%·935.19억)으로 모회사 12개 자산을 인수하고 A/H 증자로 주식 수가 +10.1%(218.66억 주) 늘었다. 보험사 매수로 A주는 19년 최고 52.49위안에 올랐으나 순부채 전환과 배당 문턱 상승이 간과됐다.",
        "points": [
          {
            "judge": "'순현금 요새'에서 -897억 위안 엄격 순부채로 급반전",
            "contrast": {
              "left": "1,628.5억",
              "leftLabel": "26Q3 총이자부채(단기 +372.5%)",
              "right": "-897.3억",
              "rightLabel": "배당·채굴권·복구충당 차감 순부채"
            },
            "anchor": "장부 현금 1,331.74억 중 자유 현금은 597.55억뿐이며 금융비용이 +49.8%(23.99억) 급증해 12월 67.26억 HKD H주 증자 상환으로 이어졌다.",
            "so": "9M FCF +455억으로 현금 창출은 막강하지만 더 이상 무차입 상태는 아니다."
          },
          {
            "judge": "석탄·발전 일체화는 양방향 완충기, 진짜 안정 수익은 철도와 석탄화학",
            "contrast": {
              "left": "+44.54억",
              "leftLabel": "9M26 석탄 매출총이익 증가",
              "right": "-35.09억",
              "rightLabel": "9M26 발전 매출총이익 급감(79% 잠식)"
            },
            "anchor": "자체 채굴 원가는 157.5위안/톤으로 낮췄으나 72GW 발전소가 탄가 +8.1% vs 전력가 +0.5%로 감익. 자체 철도(이익 111.83억·마진 39.3%)와 석탄화학(31.01억 흑전)이 지탱.",
            "so": "석탄 급등기엔 순수 탄광에 뒤처지고, 석탄 급락기에 방어 해자가 가장 빛난다."
          },
          {
            "judge": "A주가 H주보다 40.6% 비싸다: 강구퉁 배당세 제하고도 H주 완승",
            "contrast": {
              "left": "3.83%",
              "leftLabel": "A주 52.49위안 배당수익률(19.0x)",
              "right": "5.38%",
              "rightLabel": "H주 43.04HKD 세전 배당(13.5x)"
            },
            "anchor": "26E 배당 2.01위안 유지 시 H주는 20% 배당세 후에도 4.31%로 비과세 A주보다 +0.48%p 높고 PER도 30% 가까이 저렴.",
            "so": "단호히 H주 매수·A주 패스. 5년 99% 분위 A주는 국채금리 반등 시 급락 위험."
          }
        ],
        "deepDives": [
          {
            "prompt": "1,336억 위안 대규모 인수가 기존 주주 EPS를 정말 늘렸는가?",
            "tag": "인수 손익 정산",
            "points": [
              {
                "label": "단기 EPS 증익 효과 미미",
                "text": "9M26 순이익 +3.8%(444.03억)에도 주식 수 +10.1% 증가로 기본 EPS는 +2.1%(2.019→2.062위안)에 그쳤다."
              },
              {
                "label": "인수 가격도 싸지 않았다",
                "text": "12개 자산 연환산 순이익 75~85억 기준 1,336억은 PER 16~17배이며 건설중인자산도 572.73억(+16.2%)으로 증가."
              },
              {
                "label": "진짜 시험대는 2027년 3월 실적",
                "text": "주당 2.01위안 유지에 439.5억(배당성향 72.6%) 필요. 65% 하한 회귀 시 1.80위안(-10.5%)으로 감배."
              }
            ]
          }
        ]
      },
    },
    {
      id: "segments",
      released: true,
      layout: "sheet",
      source: "中国神华 2026 年三季报（中国会计准则 CAS，单位：人民币亿元）",
      zh: {
        title: "六大分部账本：发电吃掉煤炭增量，铁路港口稳收过路费",
        stance: "合并营收 2,960.31 亿（+9.0%）、扣非净利 428.08 亿（+10.6%），看懂内部抵消真相",
        summary:
          "中国神华拥有全球罕见的“煤+电+路+港+航+煤化工”六位一体闭环。9M26 六大分部合并抵消前营收 3,642.37 亿，抵消 682.06 亿内部交易后合并营收 2,960.31 亿。值得港股投资者注意的是：因维简费与安全费准则差异，港股 IFRS 口径归母净利为 473.17 亿，比 A 股高出 29.14 亿。",
        sheet: {
          caption: "中国神华 2026 前三季度六大分部经营表现（亿元）",
          headers: ["9M26 营收", "同比", "9M26 毛利", "毛利率", "利润总额（同比）"],
          rows: [
            { label: "煤炭分部（自产煤毛利 42.4%）", cells: ["2,111.40", "+6.6%", "672.98", "31.9%", "415.24（+6.6%）"], tone: "good"  },
            { label: "发电分部（装机 72.08 GW）", cells: ["824.10", "+3.9%", "110.30", "13.4%", "78.35（-31.9%）"], tone: "warn"  },
            { label: "铁路分部（自有运煤大动脉）", cells: ["339.48", "+3.6%", "133.41", "39.3%", "111.83（+8.5%）"], tone: "good"  },
            { label: "煤化工分部（油品暴增 +258%）", cells: ["237.39", "+50.0%", "66.83", "28.2%", "31.01（大幅扭亏）"], tone: "good"  },
            { label: "航运分部", cells: ["77.77", "+21.2%", "8.47", "10.9%", "5.72（+19.2%）"]  },
            { label: "港口分部（黄骅港 + 天津码头）", cells: ["52.23", "-2.8%", "26.02", "49.8%", "21.62（-3.7%）"]  },
            { label: "内部抵销及联营投资收益", cells: ["-682.06", "—", "+17.72", "—", "+32.32"]  },
            { label: "合并报表总计（CAS 归母 444.03）", cells: ["2,960.31", "+9.0%", "1,035.73", "35.0%", "696.09（+4.4%）"], rowKind: "total"  },
          ],
        },
        deepDives: [
          {
            prompt: "为什么少数股东拿走了 101.52 亿利润？",
            tag: "权益穿透",
            points: [
              { label: "9M26 合并净利润 5", text: "9M26 合并净利润 545.55 亿，其中 18.61%（101.52 亿）分给了少数股东，主要来自朔黄铁路、合资电厂以及新并入的非全资子公司。" },
              { label: "同时因为 1–3 月并入", text: "同时因为 1–3 月并入前的利润（28.56 亿）被计入非经常性损益，扣非归母净利同比增速高达 +10.6%（428.08 亿），更能反映核心主业的韧性。" },
            ],
          },
        ],
      },
      en: {
        "title": "Six-Segment Ledger: Power Eats Coal Gains While Rail & Ports Collect Tolls",
        "stance": "Consolidated revenue ¥296.031B (+9.0%), recurring net profit ¥42.808B (+10.6%)",
        "summary": "Shenhua's rare six-in-one loop (coal + power + rail + port + shipping + coal chemicals) booked ¥364.237B pre-elimination and ¥296.031B net revenue in 9M26. Note for H-share investors: under IFRS, attributable net profit was ¥47.317B (+¥2.914B above CAS) due to safety/maintenance reserve rules.",
        "sheet": {
          "caption": "China Shenhua 9M26 Six-Segment Performance (¥100M)",
          "headers": [
            "9M26 Rev",
            "YoY",
            "9M26 GP",
            "GM",
            "PBT (YoY)"
          ],
          "rows": [
            {
              "label": "Coal (Self-Produced GM 42.4%)",
              "cells": [
                "2,111.40",
                "+6.6%",
                "672.98",
                "31.9%",
                "415.24 (+6.6%)"
              ],
              "tone": "good"
            },
            {
              "label": "Power (72.08 GW Capacity)",
              "cells": [
                "824.10",
                "+3.9%",
                "110.30",
                "13.4%",
                "78.35 (-31.9%)"
              ],
              "tone": "warn"
            },
            {
              "label": "Railway (Captive Coal Arteries)",
              "cells": [
                "339.48",
                "+3.6%",
                "133.41",
                "39.3%",
                "111.83 (+8.5%)"
              ],
              "tone": "good"
            },
            {
              "label": "Coal Chemicals (Oil +258%)",
              "cells": [
                "237.39",
                "+50.0%",
                "66.83",
                "28.2%",
                "31.01 (Turnaround)"
              ],
              "tone": "good"
            },
            {
              "label": "Shipping",
              "cells": [
                "77.77",
                "+21.2%",
                "8.47",
                "10.9%",
                "5.72 (+19.2%)"
              ]
            },
            {
              "label": "Ports (Huanghua + Tianjin)",
              "cells": [
                "52.23",
                "-2.8%",
                "26.02",
                "49.8%",
                "21.62 (-3.7%)"
              ]
            },
            {
              "label": "Eliminations & Associates",
              "cells": [
                "-682.06",
                "—",
                "+17.72",
                "—",
                "+32.32"
              ]
            },
            {
              "label": "Consolidated Total (CAS NP 444.03)",
              "cells": [
                "2,960.31",
                "+9.0%",
                "1,035.73",
                "35.0%",
                "696.09 (+4.4%)"
              ],
              "rowKind": "total"
            }
          ]
        },
        "deepDives": [
          {
            "prompt": "Why did minority shareholders take ¥10.152B of profit?",
            "tag": "Equity Look-Through",
            "points": [
              {
                "label": "18.61% minority share",
                "text": "Of ¥54.555B consolidated 9M26 net profit, ¥10.152B went to minorities in Shuohuang Railway, JV power plants, and newly acquired non-wholly-owned subsidiaries."
              },
              {
                "label": "Stronger recurring growth",
                "text": "Because pre-consolidation Q1 profit (¥2.856B) was booked non-recurring, recurring net profit grew +10.6% YoY to ¥42.808B."
              }
            ]
          }
        ]
      },
      ja: {
        "title": "6大事業内訳：発電が石炭増益を吸収、鉄道・港湾が安定通行料を稼ぐ",
        "stance": "連結売上2,960.31億元（+9.0%）・経常純利益428.08億元（+10.6%）",
        "summary": "石炭・発電・鉄道・港湾・海運・石炭化学の6位一体モデル。9M26内部消去後売上は2,960.31億元。なおH株IFRS基準の純利益は安全費等の会計差により473.17億元（A株CAS比+29.14億元）となる。",
        "sheet": {
          "caption": "中国神華 9M26 6大セグメント実績（億元）",
          "headers": [
            "9M26売上",
            "前年比",
            "9M26粗利",
            "粗利率",
            "税引前利益（前年比）"
          ],
          "rows": [
            {
              "label": "石炭（自社炭粗利率42.4%）",
              "cells": [
                "2,111.40",
                "+6.6%",
                "672.98",
                "31.9%",
                "415.24（+6.6%）"
              ],
              "tone": "good"
            },
            {
              "label": "発電（設備72.08GW）",
              "cells": [
                "824.10",
                "+3.9%",
                "110.30",
                "13.4%",
                "78.35（-31.9%）"
              ],
              "tone": "warn"
            },
            {
              "label": "鉄道（自社運炭大動脈）",
              "cells": [
                "339.48",
                "+3.6%",
                "133.41",
                "39.3%",
                "111.83（+8.5%）"
              ],
              "tone": "good"
            },
            {
              "label": "石炭化学（油品+258%）",
              "cells": [
                "237.39",
                "+50.0%",
                "66.83",
                "28.2%",
                "31.01（大幅黒転）"
              ],
              "tone": "good"
            },
            {
              "label": "海運",
              "cells": [
                "77.77",
                "+21.2%",
                "8.47",
                "10.9%",
                "5.72（+19.2%）"
              ]
            },
            {
              "label": "港湾（黄驊港＋天津埠頭）",
              "cells": [
                "52.23",
                "-2.8%",
                "26.02",
                "49.8%",
                "21.62（-3.7%）"
              ]
            },
            {
              "label": "内部消去・持分法投資益",
              "cells": [
                "-682.06",
                "—",
                "+17.72",
                "—",
                "+32.32"
              ]
            },
            {
              "label": "連結合計（CAS帰属444.03）",
              "cells": [
                "2,960.31",
                "+9.0%",
                "1,035.73",
                "35.0%",
                "696.09（+4.4%）"
              ],
              "rowKind": "total"
            }
          ]
        },
        "deepDives": [
          {
            "prompt": "なぜ非支配株主が101.52億元の利益を持ち去ったのか？",
            "tag": "持分精査",
            "points": [
              {
                "label": "連結純利益の18.61%が少数株主帰属",
                "text": "9M26連結純利益545.55億元のうち101.52億元は朔黄鉄道・合弁発電所・新規買収非完全子会社の少数株主分。"
              },
              {
                "label": "実質増益率は+10.6%と堅調",
                "text": "1〜3月買収前利益28.56億元が非経常扱いとなったため、経常純利益は+10.6%（428.08億元）と底堅い。"
              }
            ]
          }
        ]
      },
      ko: {
        "title": "6대 사업부 장부: 발전이 석탄 증익을 잠식, 철도·항만은 안정 통행료 수취",
        "stance": "연결 매출 2,960.31억(+9.0%)·경상 순이익 428.08억(+10.6%)",
        "summary": "석탄·발전·철도·항만·해운·석탄화학 6위 일체 구조로 9M26 내부거래 제거 후 매출 2,960.31억 위안. H주 IFRS 기준 순이익은 안전비 회계 차이로 473.17억(A주 CAS 대비 +29.14억)이다.",
        "sheet": {
          "caption": "중국신화 9M26 6대 사업부 실적(억 위안)",
          "headers": [
            "9M26 매출",
            "전년비",
            "9M26 매출총이익",
            "GPM",
            "세전이익(전년비)"
          ],
          "rows": [
            {
              "label": "석탄(자체탄 마진 42.4%)",
              "cells": [
                "2,111.40",
                "+6.6%",
                "672.98",
                "31.9%",
                "415.24(+6.6%)"
              ],
              "tone": "good"
            },
            {
              "label": "발전(설비 72.08GW)",
              "cells": [
                "824.10",
                "+3.9%",
                "110.30",
                "13.4%",
                "78.35(-31.9%)"
              ],
              "tone": "warn"
            },
            {
              "label": "철도(자체 운탄 대동맥)",
              "cells": [
                "339.48",
                "+3.6%",
                "133.41",
                "39.3%",
                "111.83(+8.5%)"
              ],
              "tone": "good"
            },
            {
              "label": "석탄화학(유류 +258%)",
              "cells": [
                "237.39",
                "+50.0%",
                "66.83",
                "28.2%",
                "31.01(대폭 흑전)"
              ],
              "tone": "good"
            },
            {
              "label": "해운",
              "cells": [
                "77.77",
                "+21.2%",
                "8.47",
                "10.9%",
                "5.72(+19.2%)"
              ]
            },
            {
              "label": "항만(황화항 + 톈진부두)",
              "cells": [
                "52.23",
                "-2.8%",
                "26.02",
                "49.8%",
                "21.62(-3.7%)"
              ]
            },
            {
              "label": "내부 제거 및 지분법 이익",
              "cells": [
                "-682.06",
                "—",
                "+17.72",
                "—",
                "+32.32"
              ]
            },
            {
              "label": "연결 합계(CAS 지배 444.03)",
              "cells": [
                "2,960.31",
                "+9.0%",
                "1,035.73",
                "35.0%",
                "696.09(+4.4%)"
              ],
              "rowKind": "total"
            }
          ]
        },
        "deepDives": [
          {
            "prompt": "왜 소수주주 몫으로 101.52억 위안이 빠져나갔나?",
            "tag": "지분 투시",
            "points": [
              {
                "label": "연결 순이익의 18.61% 소수주주 귀속",
                "text": "9M26 연결 순이익 545.55억 중 101.52억은 숴황철도·합자 발전소 및 신규 편입 비완전자회사 소수주주 몫."
              },
              {
                "label": "경상 순이익 +10.6% 탄탄",
                "text": "1~3월 편입 전 이익 28.56억이 비경상으로 분류돼 경상 순이익은 +10.6%(428.08억) 성장했다."
              }
            ]
          }
        ]
      },
    },
    {
      id: "debt-bridge",
      released: true,
      layout: "bridge",
      source: "中国神华 2026 年三季报资产负债表（2026-09-30）及 12/2 H 股配售公告",
      zh: {
        title: "资产负债表大反转：拆解 -897 亿严苛净债务与 455 亿自由现金流",
        stance: "账面有 1,332 亿资金，但减去有息债、应付股利与采矿权/复垦负债后已转为净债",
        summary:
          "为了支付 935 亿重组现金对价，中国神华短期借款同比暴增 +372.5% 至 619.81 亿，总有息负债跃升至 1,628.53 亿，资产负债率从年初 33.21% 升至 40.83%。好在造血机器依旧恐怖：9M26 经营现金流高达 927.00 亿（+23.1%），扣掉 471.81 亿资本开支后仍剩 +455.19 亿自由现金流，足以在保障分红的同时逐年降杠杆。",
        bridge: {
          caption: "中国神华 2026-09-30（含 12 月 H 股配售）：严苛全口径净债务桥接（亿元）",
          steps: [
            {
              label: "账面货币资金 + 12 月 H 股配售净额",
              value: 1390.09,
              kind: "base",
              display: "+1,390.09 亿",
              note: "账面货币资金 1,331.74 亿（注意其中自由现金等价物仅 597.55 亿）+ 12 月配售净额 58.35 亿。",
            },
            {
              label: "− 总有息负债（短借/长借/一年内到期/租赁）",
              value: 1628.53,
              kind: "sub",
              display: "-1,628.53 亿",
              note: "短期借款 619.81 亿 + 一年内到期 237.45 亿 + 长期借款 760.40 亿 + 租赁 10.87 亿。",
            },
            {
              label: "− 应付 2026 中期股利（刚性现金流出）",
              value: 233.67,
              kind: "sub",
              display: "-233.67 亿",
              note: "已宣告未派付的中期分红，挂账于其他应付款中。",
            },
            {
              label: "− 采矿权长期应付款 + 闭矿复垦预计负债",
              value: 425.21,
              kind: "sub",
              display: "-425.21 亿",
              note: "采矿权分期出让金 268.25 亿 + 矿山终期生态复垦预计负债 156.96 亿。",
            },
            {
              label: "= 严苛全口径净债务",
              value: -897.32,
              kind: "total",
              display: "-897.32 亿",
              note: "未计入 824.12 亿联营股权投资（防止与联营利润重复估值）。年化 ~600 亿 FCF 仍可稳健化债。",
            },
          ],
        },
      },
      en: {
        "title": "Balance-Sheet Flip: Auditing -¥89.7B Strict Net Debt & ¥45.5B FCF",
        "stance": "¥133.2B book cash turns into net debt once borrowings, unpaid dividends, and mining/reclamation liabilities are deducted",
        "summary": "Funding ¥93.5B cash M&A pushed short-term debt up +372.5% to ¥61.981B and total debt to ¥162.853B (debt ratio 33.21% → 40.83%). Yet 9M26 OCF surged +23.1% to ¥92.700B, leaving +¥45.519B FCF after ¥47.181B CapEx to deleverage steadily.",
        "bridge": {
          "caption": "China Shenhua 2026-09-30 (Incl. Dec H-Share Placement): Strict Net Debt Bridge (¥100M)",
          "steps": [
            {
              "label": "Book Cash + Dec H-Share Placement Net Proceeds",
              "value": 1390.09,
              "kind": "base",
              "display": "+¥139.009B",
              "note": "Book cash ¥133.174B (unrestricted cash only ¥59.755B) + ¥5.835B Dec placement."
            },
            {
              "label": "− Total Interest-Bearing Debt",
              "value": 1628.53,
              "kind": "sub",
              "display": "-¥162.853B",
              "note": "ST debt ¥61.981B + current LT ¥23.745B + LT debt ¥76.040B + leases ¥1.087B."
            },
            {
              "label": "− Payable 2026 Interim Dividend",
              "value": 233.67,
              "kind": "sub",
              "display": "-¥23.367B",
              "note": "Declared unpaid interim dividend in other payables."
            },
            {
              "label": "− Mining-Rights Payables + Reclamation Provisions",
              "value": 425.21,
              "kind": "sub",
              "display": "-¥42.521B",
              "note": "Mining-rights installments ¥26.825B + mine closure reclamation ¥15.696B."
            },
            {
              "label": "= Strict Full-Scope Net Debt",
              "value": -897.32,
              "kind": "total",
              "display": "-¥89.732B",
              "note": "Excludes ¥82.412B associates (avoiding double counting). ~¥60B annual FCF steadily pays down debt."
            }
          ]
        }
      },
      ja: {
        "title": "BS大転換：-897億元厳格純負債と455億元FCFの解体",
        "stance": "手元1,332億元も有利子負債・未払配当・採掘権/復旧債務控除で純負債へ転換",
        "summary": "935億元現金買収のため短期借入が+372.5%の619.81億元へ急増し有利子負債は1,628.53億元（負債比率40.83%）へ上昇。ただ9M営業CFは927.00億元（+23.1%）、FCF+455.19億元と強靭で着実な債務圧縮が可能。",
        "bridge": {
          "caption": "中国神華 2026-09-30（12月H株増資込）：厳格純負債ブリッジ（億元）",
          "steps": [
            {
              "label": "帳簿現金＋12月H株増資純手取額",
              "value": 1390.09,
              "kind": "base",
              "display": "+1,390.09億元",
              "note": "帳簿現金1,331.74億（うち自由現金597.55億）＋12月増資58.35億。"
            },
            {
              "label": "− 総有利子負債（短借・長借・1年内・リース）",
              "value": 1628.53,
              "kind": "sub",
              "display": "-1,628.53億元",
              "note": "短借619.81億＋1年内237.45億＋長借760.40億＋リース10.87億。"
            },
            {
              "label": "− 未払2026中間配当",
              "value": 233.67,
              "kind": "sub",
              "display": "-233.67億元",
              "note": "決議済未払の中間配当（その他未払金に計上）。"
            },
            {
              "label": "− 採掘権長期未払金＋閉山復旧引当金",
              "value": 425.21,
              "kind": "sub",
              "display": "-425.21億元",
              "note": "採掘権分割払268.25億＋閉山環境復旧引当156.96億。"
            },
            {
              "label": "= 厳格全口径純負債",
              "value": -897.32,
              "kind": "total",
              "display": "-897.32億元",
              "note": "持分法投資824.12億元は二重評価防止のため除外。年約600億元FCFで着実返済。"
            }
          ]
        }
      },
      ko: {
        "title": "재무상태표 반전: -897억 엄격 순부채와 455억 FCF 해부",
        "stance": "장부 1,332억 현금도 차입금·미지급 배당·채굴권/복구부채 차감 시 순부채로 전환",
        "summary": "935억 현금 인수 대가로 단기차입금이 +372.5%(619.81억) 급증하고 총이자부채가 1,628.53억(부채비율 40.83%)으로 뛰었다. 다행히 9M 영업CF 927.00억(+23.1%)·FCF +455.19억으로 꾸준한 디레버리징이 가능하다.",
        "bridge": {
          "caption": "중국신화 2026-09-30(12월 H주 증자 포함): 엄격 순부채 브리지(억 위안)",
          "steps": [
            {
              "label": "장부 현금 + 12월 H주 증자 순조달액",
              "value": 1390.09,
              "kind": "base",
              "display": "+1,390.09억",
              "note": "장부 현금 1,331.74억(자유 현금 597.55억) + 12월 증자 58.35억."
            },
            {
              "label": "− 총이자부채(단기·장기·유동성장기·리스)",
              "value": 1628.53,
              "kind": "sub",
              "display": "-1,628.53억",
              "note": "단기 619.81억 + 유동성장기 237.45억 + 장기 760.40억 + 리스 10.87억."
            },
            {
              "label": "− 미지급 2026 중간배당",
              "value": 233.67,
              "kind": "sub",
              "display": "-233.67억",
              "note": "결의 미지급 중간배당(기타미지급금 계상)."
            },
            {
              "label": "− 채굴권 장기미지급금 + 폐광 복구 충당부채",
              "value": 425.21,
              "kind": "sub",
              "display": "-425.21억",
              "note": "채굴권 분할납부 268.25억 + 생태복구 충당 156.96억."
            },
            {
              "label": "= 엄격 전구경 순부채",
              "value": -897.32,
              "kind": "total",
              "display": "-897.32억",
              "note": "관계사 지분 824.12억 제외(이중계산 방지). 연 ~600억 FCF로 안정 상환."
            }
          ]
        }
      },
    },
    {
      id: "peers",
      released: true,
      layout: "sheet",
      source: "2026-12-30/31 A/H 股收盘价与中国 10 年期国债收益率（1.51%）",
      zh: {
        title: "红利五强横向比价：神华 H 股利差遥遥领先",
        stance: "A 股比陕西煤业贵 38%，而 H 股扣完红利税仍有 2.8 个百分点国债利差",
        summary:
          "在中国 10 年国债收益率跌到 1.51% 的背景下，险资把神华 A 股和长江电力买成了高溢价“类债券”。对比之下，中国神华 H 股（HK$43.04）不仅市盈率只有 13.5 倍，税前股息率更达到 5.38%（港股通扣 20% 税后仍有 4.31%），性价比把 A 股和煤炭/水电同行甩开一大截。",
        sheet: {
          caption: "神华 A/H 与煤炭/水电红利龙头核心估值对标（2026-12-31）",
          headers: ["最新价", "26E 市盈率", "预期股息率（税前）", "较 10Y 国债利差", "核心定位"],
          rows: [
            { label: "中国神华 H（1088.HK）", cells: ["HK$43.04（¥37.34）", "13.5 倍", "5.38%（税后 4.31%）", "+3.87 个百分点", "性价比最优，坚决首选"], tone: "good"  },
            { label: "中国神华 A（601088.SH）", cells: ["¥52.49（19 年新高）", "19.0 倍", "3.83%", "+2.32 个百分点", "处 99% 分位，拥挤度偏高"], tone: "warn"  },
            { label: "陕西煤业（601225.SH）", cells: ["¥30.06", "13.8 倍", "3.22%", "+1.71 个百分点", "高热值纯动力煤，弹性大"]  },
            { label: "中煤能源（601898.SH）", cells: ["¥14.94", "10.9 倍", "2.68%", "+1.17 个百分点", "低估值但分红率偏低"]  },
            { label: "长江电力（600900.SH）", cells: ["¥30.33", "23.0 倍", "3.30%", "+1.79 个百分点", "永续水电，无资源枯竭"]  },
          ],
        },
      },
      en: {
        "title": "High-Yield Top-5 Benchmark: Shenhua H Leads Wide on Spread",
        "stance": "A-shares trade 38% richer than Shaanxi Coal, while H-shares still offer +280 bps net spread over 10Y CGBs",
        "summary": "With 10Y CGBs at 1.51%, insurers bid Shenhua A and Yangtze Power into crowded bond proxies. Shenhua H (HK$43.04) at 13.5x P/E and 5.38% pre-tax yield (4.31% net after Stock Connect tax) outclasses every peer.",
        "sheet": {
          "caption": "Shenhua A/H vs. Coal & Hydro Dividend Peers (Dec 31, 2026)",
          "headers": [
            "Price",
            "26E P/E",
            "Fwd Yield (Pre-Tax)",
            "Spread vs. 10Y CGB",
            "Core Positioning"
          ],
          "rows": [
            {
              "label": "China Shenhua H (1088.HK)",
              "cells": [
                "HK$43.04 (¥37.34)",
                "13.5x",
                "5.38% (4.31% net)",
                "+3.87pp",
                "Best value, top pick"
              ],
              "tone": "good"
            },
            {
              "label": "China Shenhua A (601088.SH)",
              "cells": [
                "¥52.49 (19Y high)",
                "19.0x",
                "3.83%",
                "+2.32pp",
                "99th pctile, crowded"
              ],
              "tone": "warn"
            },
            {
              "label": "Shaanxi Coal (601225.SH)",
              "cells": [
                "¥30.06",
                "13.8x",
                "3.22%",
                "+1.71pp",
                "Pure thermal coal beta"
              ]
            },
            {
              "label": "China Coal (601898.SH)",
              "cells": [
                "¥14.94",
                "10.9x",
                "2.68%",
                "+1.17pp",
                "Low P/E, lower payout"
              ]
            },
            {
              "label": "Yangtze Power (600900.SH)",
              "cells": [
                "¥30.33",
                "23.0x",
                "3.30%",
                "+1.79pp",
                "Perpetual hydro, no depletion"
              ]
            }
          ]
        }
      },
      ja: {
        "title": "高配当5強比較：神華H株のスプレッドが断然優位",
        "stance": "A株は陝西煤業より38%割高、H株は配当課税後でも国債比+2.8ptの厚い利差",
        "summary": "10年国債利回り1.51%の下で神華A株と長江電力は割高な債券代替となった。神華H株（43.04HKD）はPER13.5倍・税前利回り5.38%（税後4.31%）で同業を大きく凌駕。",
        "sheet": {
          "caption": "神華A/Hおよび石炭・水力高配当銘柄の比較（2026-12-31）",
          "headers": [
            "現値",
            "26E PER",
            "予想利回り（税前）",
            "10年国債利差",
            "立ち位置"
          ],
          "rows": [
            {
              "label": "中国神華H（1088.HK）",
              "cells": [
                "HK$43.04（¥37.34）",
                "13.5倍",
                "5.38%（税後4.31%）",
                "+3.87pt",
                "最優コスパ・第一選択"
              ],
              "tone": "good"
            },
            {
              "label": "中国神華A（601088.SH）",
              "cells": [
                "¥52.49（19年高値）",
                "19.0倍",
                "3.83%",
                "+2.32pt",
                "99%分位・過密"
              ],
              "tone": "warn"
            },
            {
              "label": "陝西煤業（601225.SH）",
              "cells": [
                "¥30.06",
                "13.8倍",
                "3.22%",
                "+1.71pt",
                "純一般炭・高弾力"
              ]
            },
            {
              "label": "中煤能源（601898.SH）",
              "cells": [
                "¥14.94",
                "10.9倍",
                "2.68%",
                "+1.17pt",
                "低PERだが配当性向低"
              ]
            },
            {
              "label": "長江電力（600900.SH）",
              "cells": [
                "¥30.33",
                "23.0倍",
                "3.30%",
                "+1.79pt",
                "永続水力・枯渇なし"
              ]
            }
          ]
        }
      },
      ko: {
        "title": "고배당 5강 비교: 신화 H주 스프레드 압도적 우위",
        "stance": "A주는 산시석탄보다 38% 비싸고, H주는 배당세 차감 후에도 국채 대비 +2.8%p 스프레드",
        "summary": "중국 10년 국채 1.51% 환경에서 신화 A주와 장강전력은 고평가 채권 대체재가 됐다. 신화 H주(43.04HKD)는 PER 13.5배·세전 배당 5.38%(세후 4.31%)로 동종 업계를 압도한다.",
        "sheet": {
          "caption": "신화 A/H 및 석탄·수력 배당 리더 비교(2026-12-31)",
          "headers": [
            "현재가",
            "26E PER",
            "예상 배당(세전)",
            "10Y 국채 스프레드",
            "핵심 포지션"
          ],
          "rows": [
            {
              "label": "중국신화 H(1088.HK)",
              "cells": [
                "HK$43.04(¥37.34)",
                "13.5배",
                "5.38%(세후 4.31%)",
                "+3.87%p",
                "최고 가성비·최우선"
              ],
              "tone": "good"
            },
            {
              "label": "중국신화 A(601088.SH)",
              "cells": [
                "¥52.49(19년 최고)",
                "19.0배",
                "3.83%",
                "+2.32%p",
                "99% 분위·쏠림 과다"
              ],
              "tone": "warn"
            },
            {
              "label": "산시석탄(601225.SH)",
              "cells": [
                "¥30.06",
                "13.8배",
                "3.22%",
                "+1.71%p",
                "순수 발전탄·고탄력"
              ]
            },
            {
              "label": "중매에너지(601898.SH)",
              "cells": [
                "¥14.94",
                "10.9배",
                "2.68%",
                "+1.17%p",
                "저평가·배당성향 낮음"
              ]
            },
            {
              "label": "장강전력(600900.SH)",
              "cells": [
                "¥30.33",
                "23.0배",
                "3.30%",
                "+1.79%p",
                "영구 수력·고갈 없음"
              ]
            }
          ]
        }
      },
    },
    {
      id: "valuation",
      released: true,
      layout: "scenarios",
      source: "中国神华 2026E–2027E 盈利与股息模型（锚定 12/30 H 股 HK$43.04 / 12/31 A 股 ¥52.49）",
      zh: {
        title: "2027 三情景标尺：A 股偏贵观望，H 股回踩 HK$36–HK$39 左侧配置",
        stance: "2027 年 3 月年报的每股分红是否守住 ¥2.01，是决定股价方向的总开关",
        summary:
          "按 2027E 归母净利 635 亿（每股收益 ¥2.90）、维持 72.4% 派息率（每股派息 ¥2.10）测算，A 股现价 ¥52.49 已略高于中性目标价 ¥50.5（-3.8%），而 H 股中性目标价 HK$46.5 仍有 +8.0% 空间叠加高额现金息。耐心等待市场情绪回踩 H 股 HK$36–HK$39（税前股息率 6.0%–6.5%），进可攻退可守。",
        scenarios: {
          caption: "中国神华 H 股（1088.HK）12 个月三情景目标价（竖线锚定现价 HK$43.04）",
          cards: [
            {
              tag: "乐观情景 · 煤电双升 + 国债继续下探",
              title: "险资持续抢筹高息资产，H 股向 HK$54 迈进",
              headline: "HK$54.0",
              tone: "bull",
              range: { min: 50, max: 58, scaleMax: 65, baseline: 43.04, baselineLabel: "H 股 HK$43.0", unit: "" },
              metrics: [
                { label: "2027E 净利 / 派息", value: "700 亿 / ¥2.40" },
                { label: "对应 A 股目标价", value: "¥59.0（+12.4%）" },
                { label: "H 股较现价空间", value: "+25.5%" },
              ],
              premise: "煤价电价双企稳、10 年国债下探 1.3%、派息率维持 75% 高位。",
              verdict: "H 股既赚 5%+ 股息又赚 A/H 折价收窄。",
            },
            {
              tag: "中性情景 · 煤价平稳 + 维持 72% 派息",
              title: "铁路煤化工稳健托底，A/H 溢价温和收敛",
              headline: "HK$46.5",
              tone: "base",
              range: { min: 43, max: 49, scaleMax: 65, baseline: 43.04, baselineLabel: "H 股 HK$43.0", unit: "" },
              metrics: [
                { label: "2027E 净利 / 派息", value: "635 亿 / ¥2.10" },
                { label: "对应 A 股目标价", value: "¥50.5（-3.8%）" },
                { label: "H 股较现价空间", value: "+8.0%（不含息）" },
              ],
              premise: "并购资产全年满负荷运行、财务费用因配售还债小幅回落、A/H 溢价收敛至 25%。",
              verdict: "A 股高位横盘消化，H 股实现稳健双位数含息总回报。",
            },
            {
              tag: "悲观情景 · 派息率退守 65% + 国债反弹",
              title: "每股分红缩水叠加红利抱团松动",
              headline: "HK$35.0",
              tone: "bear",
              range: { min: 32, max: 38, scaleMax: 65, baseline: 43.04, baselineLabel: "H 股 HK$43.0", unit: "" },
              metrics: [
                { label: "2027E 净利 / 派息", value: "540 亿 / ¥1.65" },
                { label: "对应 A 股目标价", value: "¥41.0（-21.9%）" },
                { label: "H 股较现价空间", value: "-18.7%" },
              ],
              premise: "煤价深跌、董事会为还债将派息率压回 65% 下限、10 年国债收益率反弹至 2.0%。",
              verdict: "A 股高估值回撤剧烈，H 股因低起点具备更厚安全垫。",
            },
          ],
          gauges: {
            title: "2027 年必盯的 5 条红线与催化节点",
            items: [
              { index: "1", label: "2027 年 3 月年报分红决战", signal: "若 2026 年度派息率跌破 68% 或每股派息低于 ¥1.90，核心高息逻辑直接受损。" },
              { index: "2", label: "自产煤成本 180 元红线", signal: "当前 157.5 元/吨，连续两季突破 180 元说明核心矿区成本失控。" },
              { index: "3", label: "防二次融资与杠杆失控", signal: "严防再发新股摊薄或有息债突破 2,000 亿（当前 1,629 亿）、年财务费用破 45 亿。" },
              { index: "4", label: "10 年国债 2.2% 宏观阀值", signal: "长债收益率趋势性突破 2.2% 将触发全市场红利拥挤交易系统性杀估值。" },
              { index: "5", label: "左侧击球纪律", signal: "坚决买 H 弃 A，H 股重仓击球区锁定 HK$36.0–HK$39.0（税前股息率 6.0%–6.5%）。" },
            ],
          },
        },
      },
      en: {
        "title": "2027 3-Scenario Ruler: Skip Rich A-Shares; Accumulate H-Shares at HK$36–HK$39",
        "stance": "Whether March 2027 annual results hold ¥2.01 DPS is the master switch for share price direction",
        "summary": "On FY27E net profit of ¥63.5B (EPS ¥2.90) and 72.4% payout (¥2.10 DPS), A-shares at ¥52.49 already sit above base target ¥50.5 (-3.8%), whereas H-shares target HK$46.5 (+8.0% plus >5% yield). Wait for HK$36–HK$39 (6.0%–6.5% pre-tax yield) for heavy entry.",
        "scenarios": {
          "caption": "China Shenhua H (1088.HK) 12-Month 3-Scenario Targets (Baseline HK$43.04)",
          "cards": [
            {
              "tag": "Bull · Coal & Power Firm + Lower Yields",
              "title": "Insurer Yield-Chasing Lifts H Toward HK$54",
              "headline": "HK$54.0",
              "tone": "bull",
              "range": {
                "min": 50,
                "max": 58,
                "scaleMax": 65,
                "baseline": 43.04,
                "baselineLabel": "H-Sh HK$43.0",
                "unit": ""
              },
              "metrics": [
                {
                  "label": "2027E NP / DPS",
                  "value": "¥70.0B / ¥2.40"
                },
                {
                  "label": "Implied A-Share Target",
                  "value": "¥59.0 (+12.4%)"
                },
                {
                  "label": "H-Share vs. Spot",
                  "value": "+25.5%"
                }
              ],
              "premise": "Firm coal/tariffs, 10Y CGB dips to 1.3%, payout holds 75%.",
              "verdict": "H-shares earn 5%+ yield plus A/H discount narrowing."
            },
            {
              "tag": "Base · Stable Coal + 72% Payout Held",
              "title": "Rail & Chemicals Anchor, A/H Spread Narrows",
              "headline": "HK$46.5",
              "tone": "base",
              "range": {
                "min": 43,
                "max": 49,
                "scaleMax": 65,
                "baseline": 43.04,
                "baselineLabel": "H-Sh HK$43.0",
                "unit": ""
              },
              "metrics": [
                {
                  "label": "2027E NP / DPS",
                  "value": "¥63.5B / ¥2.10"
                },
                {
                  "label": "Implied A-Share Target",
                  "value": "¥50.5 (-3.8%)"
                },
                {
                  "label": "H-Share vs. Spot",
                  "value": "+8.0% (ex-div)"
                }
              ],
              "premise": "Acquired assets run full-year, interest eases post-placement, A/H premium narrows to 25%.",
              "verdict": "A-shares digest sideways; H delivers steady double-digit total return."
            },
            {
              "tag": "Bear · 65% Payout Floor + Bond Yield Bounce",
              "title": "Lower DPS Meets Dividend Crowding Unwind",
              "headline": "HK$35.0",
              "tone": "bear",
              "range": {
                "min": 32,
                "max": 38,
                "scaleMax": 65,
                "baseline": 43.04,
                "baselineLabel": "H-Sh HK$43.0",
                "unit": ""
              },
              "metrics": [
                {
                  "label": "2027E NP / DPS",
                  "value": "¥54.0B / ¥1.65"
                },
                {
                  "label": "Implied A-Share Target",
                  "value": "¥41.0 (-21.9%)"
                },
                {
                  "label": "H-Share vs. Spot",
                  "value": "-18.7%"
                }
              ],
              "premise": "Coal slumps, board trims payout to 65% to pay debt, 10Y CGB rebounds to 2.0%.",
              "verdict": "Rich A-shares drop sharply; lower-base H-shares hold far better."
            }
          ],
          "gauges": {
            "title": "5 Red Lines & Catalysts to Watch in 2027",
            "items": [
              {
                "index": "1",
                "label": "March 2027 dividend showdown",
                "signal": "FY26 payout <68% or DPS <¥1.90 directly breaks the core yield thesis."
              },
              {
                "index": "2",
                "label": "¥180/ton coal cost red line",
                "signal": "Currently ¥157.5/ton; two quarters >¥180 signals mine cost loss of control."
              },
              {
                "index": "3",
                "label": "No repeat dilution / debt >¥200B",
                "signal": "Watch against new equity raises or debt >¥200B (now ¥162.9B) / interest >¥4.5B."
              },
              {
                "index": "4",
                "label": "2.2% 10Y CGB macro threshold",
                "signal": "Sustained break >2.2% triggers broad dividend-trade de-rating."
              },
              {
                "index": "5",
                "label": "Contrarian strike discipline",
                "signal": "Buy H, skip A; heavy H-share buy zone at HK$36.0–HK$39.0 (6.0%–6.5% pre-tax yield)."
              }
            ]
          }
        }
      },
      ja: {
        "title": "2027年3シナリオ評価：割高A株は静観、H株36〜39HKDで逆張り仕込み",
        "stance": "2027年3月決算で1株配当2.01元を守れるかが株価の総スイッチ",
        "summary": "2027E純利益635億元（EPS2.90元）・配当性向72.4%（配当2.10元）前提で、A株52.49元はベース目標50.5元（-3.8%）を上回る一方、H株はベース46.5HKD（+8.0%＋高配当）。H株36〜39HKD（税前利回り6.0〜6.5%）の押し目を待ちたい。",
        "scenarios": {
          "caption": "中国神華H株（1088.HK）12カ月3シナリオ目標株価（縦線：43.04HKD）",
          "cards": [
            {
              "tag": "強気・石炭電力堅調＋国債利回り再低下",
              "title": "生保の高配当買い継続でH株54HKDへ",
              "headline": "HK$54.0",
              "tone": "bull",
              "range": {
                "min": 50,
                "max": 58,
                "scaleMax": 65,
                "baseline": 43.04,
                "baselineLabel": "H株 HK$43.0",
                "unit": ""
              },
              "metrics": [
                {
                  "label": "2027E 純利益 / 配当",
                  "value": "700億元 / 2.40元"
                },
                {
                  "label": "対応A株目標",
                  "value": "¥59.0（+12.4%）"
                },
                {
                  "label": "H株現値比",
                  "value": "+25.5%"
                }
              ],
              "premise": "炭価・電価安定、10年国債1.3%低下、配当性向75%維持。",
              "verdict": "H株は5%超配当＋A/H格差縮小の二重取り。"
            },
            {
              "tag": "ベース・炭価安定＋72%配当維持",
              "title": "鉄道・化学が下支えしA/Hプレミアム収斂",
              "headline": "HK$46.5",
              "tone": "base",
              "range": {
                "min": 43,
                "max": 49,
                "scaleMax": 65,
                "baseline": 43.04,
                "baselineLabel": "H株 HK$43.0",
                "unit": ""
              },
              "metrics": [
                {
                  "label": "2027E 純利益 / 配当",
                  "value": "635億元 / 2.10元"
                },
                {
                  "label": "対応A株目標",
                  "value": "¥50.5（-3.8%）"
                },
                {
                  "label": "H株現値比",
                  "value": "+8.0%（配当除き）"
                }
              ],
              "premise": "買収資産の通年寄与、返済による金利減、A/Hプレミアム25%へ収斂。",
              "verdict": "A株は高値揉み合い、H株は配当込み2桁リターン。"
            },
            {
              "tag": "弱気・配当性向65%後退＋国債利回り反発",
              "title": "減配と高配当集中トレード巻き戻し",
              "headline": "HK$35.0",
              "tone": "bear",
              "range": {
                "min": 32,
                "max": 38,
                "scaleMax": 65,
                "baseline": 43.04,
                "baselineLabel": "H株 HK$43.0",
                "unit": ""
              },
              "metrics": [
                {
                  "label": "2027E 純利益 / 配当",
                  "value": "540億元 / 1.65元"
                },
                {
                  "label": "対応A株目標",
                  "value": "¥41.0（-21.9%）"
                },
                {
                  "label": "H株現値比",
                  "value": "-18.7%"
                }
              ],
              "premise": "炭価急落・返済優先で配当性向65%へ低下、10年国債2.0%反発。",
              "verdict": "割高A株は大幅下落、H株は低起点で耐性大。"
            }
          ],
          "gauges": {
            "title": "2027年に必ず追うべき5つの警戒線とカタリスト",
            "items": [
              {
                "index": "1",
                "label": "2027年3月決算の配当決戦",
                "signal": "配当性向68%割れまたは1株1.90元未満で高配当前提が毀損。"
              },
              {
                "index": "2",
                "label": "自社炭コスト180元警戒線",
                "signal": "現在157.5元/トン、2四半期連続180元突破は原価悪化。"
              },
              {
                "index": "3",
                "label": "追加増資・負債2,000億警戒",
                "signal": "再希薄化や有利子負債2,000億超（現1,629億）・金利45億超を監視。"
              },
              {
                "index": "4",
                "label": "10年国債2.2%マクロ閾値",
                "signal": "長期金利2.2%突破で高配当株全般の調整リスク。"
              },
              {
                "index": "5",
                "label": "逆張り仕込み規律",
                "signal": "迷わずH株選好、本玉は36.0〜39.0HKD（税前6.0〜6.5%）。"
              }
            ]
          }
        }
      },
      ko: {
        "title": "2027 3시나리오 잣대: 비싼 A주는 관망, H주 36~39HKD 역발상 매집",
        "stance": "2027년 3월 실적에서 주당 2.01위안 배당 수성 여부가 주가 방향의 총스위치",
        "summary": "2027E 순이익 635억(EPS 2.90위안)·배당성향 72.4%(배당 2.10위안) 기준 A주 52.49위안은 중립 목표 50.5위안(-3.8%)을 상회하는 반면, H주는 중립 46.5HKD(+8.0% + 고배당)다. H주 36~39HKD(세전 6.0%~6.5%) 조정 시 분할 매집.",
        "scenarios": {
          "caption": "중국신화 H주(1088.HK) 12개월 3시나리오 목표가(기준선 43.04HKD)",
          "cards": [
            {
              "tag": "낙관 · 석탄·발전 동반 강세 + 국채금리 하락",
              "title": "보험사 고배당 매수 지속으로 H주 54HKD 진입",
              "headline": "HK$54.0",
              "tone": "bull",
              "range": {
                "min": 50,
                "max": 58,
                "scaleMax": 65,
                "baseline": 43.04,
                "baselineLabel": "H주 HK$43.0",
                "unit": ""
              },
              "metrics": [
                {
                  "label": "2027E 순이익 / 배당",
                  "value": "700억 / 2.40위안"
                },
                {
                  "label": "대응 A주 목표가",
                  "value": "¥59.0(+12.4%)"
                },
                {
                  "label": "H주 현재가 대비",
                  "value": "+25.5%"
                }
              ],
              "premise": "석탄·전력가 안정, 10년 국채 1.3% 하락, 배당성향 75% 유지.",
              "verdict": "H주는 5%+ 배당과 A/H 괴리 축소 동시 수확."
            },
            {
              "tag": "중립 · 탄가 안정 + 72% 배당 유지",
              "title": "철도·석탄화학 지지 및 A/H 할증 완만 축소",
              "headline": "HK$46.5",
              "tone": "base",
              "range": {
                "min": 43,
                "max": 49,
                "scaleMax": 65,
                "baseline": 43.04,
                "baselineLabel": "H주 HK$43.0",
                "unit": ""
              },
              "metrics": [
                {
                  "label": "2027E 순이익 / 배당",
                  "value": "635억 / 2.10위안"
                },
                {
                  "label": "대응 A주 목표가",
                  "value": "¥50.5(-3.8%)"
                },
                {
                  "label": "H주 현재가 대비",
                  "value": "+8.0%(배당 제외)"
                }
              ],
              "premise": "인수 자산 온기 가동, 차입 상환 이자 감소, A/H 할증 25% 수렴.",
              "verdict": "A주는 고점 횡보, H주는 배당 포함 두 자릿수 총수익."
            },
            {
              "tag": "비관 · 배당성향 65% 후퇴 + 국채금리 반등",
              "title": "감배와 고배당 쏠림 해소 겹침",
              "headline": "HK$35.0",
              "tone": "bear",
              "range": {
                "min": 32,
                "max": 38,
                "scaleMax": 65,
                "baseline": 43.04,
                "baselineLabel": "H주 HK$43.0",
                "unit": ""
              },
              "metrics": [
                {
                  "label": "2027E 순이익 / 배당",
                  "value": "540억 / 1.65위안"
                },
                {
                  "label": "대응 A주 목표가",
                  "value": "¥41.0(-21.9%)"
                },
                {
                  "label": "H주 현재가 대비",
                  "value": "-18.7%"
                }
              ],
              "premise": "탄가 급락·상환 우선 배당성향 65% 하향·10년 국채 2.0% 반등.",
              "verdict": "고평가 A주 급락, 저평가 H주는 안전마진 우위."
            }
          ],
          "gauges": {
            "title": "2027년 반드시 주시할 5대 레드라인과 촉매",
            "items": [
              {
                "index": "1",
                "label": "2027년 3월 배당 결전",
                "signal": "배당성향 68% 하회 또는 주당 1.90위안 미만 시 고배당 논리 훼손."
              },
              {
                "index": "2",
                "label": "자체탄 원가 180위안 레드라인",
                "signal": "현재 157.5위안/톤, 2개 분기 연속 180위안 돌파 시 원가 통제 실패."
              },
              {
                "index": "3",
                "label": "추가 증자·부채 2,000억 경계",
                "signal": "재희석 또는 이자부채 2,000억(현 1,629억)·이자 45억 돌파 경계."
              },
              {
                "index": "4",
                "label": "10년 국채 2.2% 거시 임계치",
                "signal": "국채금리 2.2% 추세 돌파 시 고배당주 전반 밸류 하락."
              },
              {
                "index": "5",
                "label": "역발상 매수 규율",
                "signal": "단호히 H주 매수·A주 패스, H주 핵심 매집 36.0~39.0HKD(세전 6.0%~6.5%)."
              }
            ]
          }
        }
      },
    },
  ],
};
