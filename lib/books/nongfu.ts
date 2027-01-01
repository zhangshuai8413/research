import type { Book } from "../types";

export const nongfuBook: Book = {
  id: "nongfu",
  shelf: "company",
  updated: "2026-12-31",
  beginnerPick: true,
  frame: {
    zh: {
      title: "读农夫山泉先抓这三问",
      points: [
        "东方树叶把茶饮料做到 48.8% 分部利润率、撑起半壁江山，但曾经的基本盘包装水到底恢复了吗？",
        "中报账面趴着 376 亿现金和理财，为什么扣掉一笔 8 月才付的股息后，真实净现金缩水了 111 亿？",
        "现价 HK$49.42 对应 28.1 倍市盈率已对齐可口可乐，在增速换挡到 16% 后，该追高还是等回调？",
      ],
    },
    en: {
      "title": "3 Plain-English Questions to Understand Nongfu Spring",
      "points": [
        "Oriental Leaf lifted tea beverages to a 48.8% segment margin and over half of group profit—but has the core bottled water business actually recovered?",
        "With ¥37.6B in cash and wealth products on the 1H balance sheet, why does strict net cash drop by ¥11.1B once an August dividend is deducted?",
        "At HK$49.42 (28.1x P/E, matching Coca-Cola), after growth shifted down to 16%, should you chase here or wait for a pullback?"
      ]
    },
    ja: {
      "title": "農夫山泉を読み解く3つの核心質問",
      "points": [
        "東方樹葉が茶飲料をセグメント利益率48.8%・全社利益の過半へ押し上げたが、本来の柱である包装水は回復したのか？",
        "中間決算に376億元の現金・運用商品が計上されているのに、8月支払配当を控除すると実質純現金が111億元減る理由は？",
        "現値49.42HKD（PER28.1倍、コカ・コーラ並み）は、成長率16%への減速後に追い買いすべきか、調整を待つべきか？"
      ]
    },
    ko: {
      "title": "농부산천을 이해하는 3가지 핵심 질문",
      "points": [
        "둥팡수예가 차음료 부문 이익률 48.8%·그룹 이익 절반 이상을 이끌었는데, 기존 주력인 생수 사업은 회복했는가?",
        "반기 재무제표에 현금·금융상품이 376억 위안인데 8월 지급 배당금을 빼면 실질 순현금이 111억 위안 줄어드는 이유는?",
        "현재가 49.42HKD(PER 28.1배, 코카콜라 수준)는 성장률이 16%로 낮아진 지금 추격 매수할 자리인가, 조정을 기다릴 자리인가?"
      ]
    },
  },
  zh: {
    title: "农夫山泉（9633.HK）：东方树叶撑起半壁江山，28 倍对齐可口可乐还便宜吗？",
    stance: "无糖茶印钞机名副其实，但包装水盈利仍在修复，好公司需要等 HK$39–HK$43 的更好票价",
    blurb:
      "拆解 2026 年中报五大分部账本、¥111.34 亿待派股利净现金排雷、绿瓶纯净水价格战创伤、与可口可乐和东鹏饮料的横向对标，以及 HK$38 / HK$51.5 / HK$63 三情景标尺。",
  },
  en: {
    "title": "Nongfu Spring (9633.HK): Oriental Leaf Carries Half the Empire—Is 28x (Matching Coke) Still Cheap?",
    "stance": "A true unsweetened-tea cash machine, yet bottled water margins are still healing—wait for a better entry at HK$39–HK$43",
    "blurb": "Unpacking 1H26's five-segment ledger, the ¥11.134B unpaid dividend net-cash audit, green-bottle purified water price-war scars, peer comparison vs. Coca-Cola and Eastroc, and HK$38 / HK$51.5 / HK$63 scenarios."
  },
  ja: {
    "title": "農夫山泉（9633.HK）：東方樹葉が利益の過半を牽引、コカ・コーラ並み28倍は割安か？",
    "stance": "無糖茶の圧倒的キャッシュマシンだが包装水の収益修復は途上。優良企業ゆえ39〜43HKDの好機を待つべき",
    "blurb": "2026年中間決算5事業の内訳、111.34億元未払配当の純現金検証、緑ボトル価格戦の傷跡、コカ・コーラ・東鵬飲料との比較、38 / 51.5 / 63HKDの3シナリオ評価を網羅。"
  },
  ko: {
    "title": "농부산천(9633.HK): 둥팡수예가 이익 절반 견인, 코카콜라급 28배는 여전히 싼가?",
    "stance": "무가당 차 현금인쇄기는 명불허전이나 생수 수익성 회복은 진행 중—좋은 기업일수록 39~43HKD 매수 구간을 기다려야",
    "blurb": "2026 상반기 5대 사업부 실적, 111.34억 위안 미지급 배당 순현금 점검, 녹색 생수 가격전쟁 여파, 코카콜라·둥펑음료 비교 및 38 / 51.5 / 63HKD 3시나리오 밸류에이션."
  },
  chapters: [
    {
      id: "verdict",
      released: true,
      layout: "thesis",
      source: "农夫山泉 2026 年中期业绩公告（2026-08-25）及 2026-12-31 港股收盘行情",
      zh: {
        title: "核心判断：液态茅台换挡，好公司遇上平庸赔率",
        stance: "60.9% 毛利率、29.9% 净利率断层领跑国内同行，但现价仅距高点 -4.7% 透支了短期弹性",
        summary:
          "成立三十周年之际，农夫山泉已彻底从“卖水龙头”进化为“无糖茶超级印钞机 + 包装水现金基石”双轮驱动：2026 上半年营收 297.18 亿（同比 +16.0%）、归母净利 88.87 亿（同比 +16.6%）。但它不再是 2025 年那个 +30% 狂飙的节奏，现价 HK$49.42（人民币口径 28.1 倍市盈率、股息率 2.31%）已完全看齐全球霸主可口可乐，向上空间受限。",
        points: [
          {
            judge: "茶饮料单骑救主，一举扛起 51.6% 的全集团利润",
            contrast: {
              left: "131.22 亿",
              leftLabel: "26H1 茶饮料营收（同比 +30.1%）",
              right: "48.82%",
              rightLabel: "茶饮料分部税前利润率",
            },
            anchor: "靠东方树叶（白茶 335ml/900ml 与山姆冷萃龙井）+ 减糖茶π，茶饮营收占比跃升至 44.2%，单分部赚出 64.06 亿税前利润，把公司综合毛利率逆势推升至 60.90%。",
            so: "东方树叶就是农夫山泉的新引擎，但也意味着全公司超一半利润系于无糖茶一条赛道。",
          },
          {
            judge: "包装水赢了战役，但还没赢回风波前的利润",
            contrast: {
              left: "+2.1%",
              leftLabel: "26H1 包装水营收 96.41 亿",
              right: "-2.7%",
              rightLabel: "包装水分部利润反降至 32.57 亿",
            },
            anchor: "绿瓶纯净水价格战把宿敌华润饮料（怡宝）打得 26H1 净利暴跌 -26.4%，但农夫自家水营收仍比 2023H1 巅峰期（104.4 亿）低 7.7%，分部利润率下滑 1.67 个百分点至 33.78%。",
            so: "包装水已从高成长引擎降格为 3%–5% 低速现金牛，短期很难再扛增长大旗。",
          },
          {
            judge: "好公司、满票价：28.1 倍对齐可口可乐，不如等回撤",
            contrast: {
              left: "28.1 倍",
              leftLabel: "农夫山泉人民币 LTM 市盈率",
              right: "27.7 倍",
              rightLabel: "可口可乐（KO）当前市盈率",
            },
            anchor: "12 月 31 日收盘 HK$49.42（总市值 HK$5,558 亿 / ¥4,821.6 亿），中性目标价 HK$51.5 仅剩 +4.2% 空间，而悲观情景可能回撤 -23.1% 至 HK$38.0。",
            so: "底仓拿息没问题，但严禁在高位追买，把重仓留给 HK$39.0–HK$43.0 的击球区。",
          },
        ],
        deepDives: [
          {
            prompt: "为什么说农夫山泉的赚钱效率像“液态茅台”？",
            tag: "商业模式拆解",
            points: [
              { label: "先款后货零坏账", text: "26H1 应收账款仅 9.01 亿，周转天数 4.5 天，经销商还提前打了 34.39 亿预付款（合约负债）。" },
              { label: "17 大天然水源地重资产筑墙", text: "固定资产净值已达 272.15 亿，每年砸 70–85 亿建水源地厂房和无菌冷灌装线，对手想抄也抄不起。" },
              { label: "自己造血还狂分红", text: "2025 全年经营现金流 211.42 亿（是净利润的 1.33 倍），既够扩产又能按 70.2% 派息率一年分掉 111 亿现金。" },
            ],
          },
        ],
      },
      en: {
        "title": "Core Verdict: 'Liquid Moutai' Shifts Gears—Great Company Meets Mediocre Odds",
        "stance": "60.9% gross margin and 29.9% net margin crush domestic peers, but trading just -4.7% off highs leaves thin near-term upside",
        "summary": "At its 30th anniversary, Nongfu Spring has evolved into a dual engine of 'unsweetened tea cash printer + bottled water ballast': 1H26 revenue grew +16.0% to ¥29.718B and net profit +16.6% to ¥8.887B. Yet it is no longer running at 2025's +30% clip—at HK$49.42 (28.1x RMB LTM P/E, 2.31% yield), it already matches global giant Coca-Cola, capping upside.",
        "points": [
          {
            "judge": "Tea beverages carried the group, generating 51.6% of total segment profit",
            "contrast": {
              "left": "¥13.122B",
              "leftLabel": "26H1 tea revenue (+30.1% YoY)",
              "right": "48.82%",
              "rightLabel": "Tea segment pre-tax margin"
            },
            "anchor": "Led by Oriental Leaf (335ml/900ml white tea & Sam's cold-brew Longjing) and reduced-sugar Tea π, tea rose to 44.2% of revenue and ¥6.406B segment profit, lifting group gross margin to 60.90%.",
            "so": "Oriental Leaf is the undisputed growth engine, but over half of group profit now rests on a single unsweetened-tea category."
          },
          {
            "judge": "Bottled water won the battle, but not its pre-crisis profit",
            "contrast": {
              "left": "+2.1%",
              "leftLabel": "26H1 water revenue ¥9.641B",
              "right": "-2.7%",
              "rightLabel": "Water segment profit dipped to ¥3.257B"
            },
            "anchor": "The green-bottle price war hammered rival CR Beverage (26H1 net profit -26.4%), yet Nongfu's water sales remain 7.7% below its 2023H1 peak (¥10.44B) with segment margin down -1.67pp to 33.78%.",
            "so": "Packaged water has shifted from growth engine to a 3%–5% slow cash cow."
          },
          {
            "judge": "Great business, full price: 28.1x matches Coca-Cola—wait for a dip",
            "contrast": {
              "left": "28.1x",
              "leftLabel": "Nongfu RMB LTM P/E",
              "right": "27.7x",
              "rightLabel": "Coca-Cola (KO) P/E"
            },
            "anchor": "Closing Dec 31 at HK$49.42 (HK$555.8B / ¥482.16B mkt cap), base target HK$51.5 offers just +4.2% upside vs. -23.1% bear downside to HK$38.0.",
            "so": "Fine as a core dividend hold, but avoid chasing highs—save heavy buying for HK$39.0–HK$43.0."
          }
        ],
        "deepDives": [
          {
            "prompt": "Why is Nongfu Spring's business model called 'Liquid Moutai'?",
            "tag": "Business Model",
            "points": [
              {
                "label": "Cash upfront, zero bad debt",
                "text": "26H1 receivables were just ¥901M (4.5 DSO), while distributors prepaid ¥3.439B in contract liabilities."
              },
              {
                "label": "17 natural water sources built as a heavy-asset moat",
                "text": "Net PP&E reached ¥27.215B with ¥7–¥8.5B annual CapEx in source plants and aseptic lines rivals cannot replicate."
              },
              {
                "label": "Self-funded expansion + generous dividends",
                "text": "FY25 OCF of ¥21.142B (1.33x net profit) funded both expansion and ¥11.1B in cash dividends (70.2% payout)."
              }
            ]
          }
        ]
      },
      ja: {
        "title": "核心判断：「液体の茅台」は巡航速度へ、優良企業ゆえに現値の妙味は薄い",
        "stance": "粗利率60.9%・純利益率29.9%で国内勢を圧倒するが、高値比-4.7%の現値は短期上昇余地を先取り",
        "summary": "創業30周年を迎え「無糖茶の超高収益エンジン＋包装水の安定基盤」へ進化。26H1売上高は297.18億元（+16.0%）、純利益は88.87億元（+16.6%）。ただし2025年の+30%成長からは減速しており、現値49.42HKD（人民元PER28.1倍・利回り2.31%）は既にコカ・コーラ並みで上値余地が限られる。",
        "points": [
          {
            "judge": "茶飲料が全社利益の51.6%を単独で牽引",
            "contrast": {
              "left": "131.22億元",
              "leftLabel": "26H1茶飲料売上（+30.1%）",
              "right": "48.82%",
              "rightLabel": "茶飲料セグメント利益率"
            },
            "anchor": "東方樹葉や減糖茶πが売上構成比44.2%・利益64.06億元を稼ぎ出し、全社粗利率を60.90%へ押し上げた。",
            "so": "東方樹葉は最強エンジンだが、全社利益の過半が無糖茶単一カテゴリに依存する構造でもある。"
          },
          {
            "judge": "包装水は競争に勝ったが、騒動前の利益水準は未回復",
            "contrast": {
              "left": "+2.1%",
              "leftLabel": "26H1包装水売上96.41億元",
              "right": "-2.7%",
              "rightLabel": "包装水利益は32.57億元へ減少"
            },
            "anchor": "緑ボトル価格戦で競合の華潤飲料を26H1純利益-26.4%へ追い込んだが、自社売上も23H1ピーク（104.4億元）比-7.7%、利益率は33.78%（-1.67pt）。",
            "so": "包装水は年3〜5%成長の成熟キャッシュカウへ位置づけが変わった。"
          },
          {
            "judge": "好企業・満額評価：PER28.1倍はコカ・コーラと同等、押し目待ちが賢明",
            "contrast": {
              "left": "28.1倍",
              "leftLabel": "農夫山泉 人民元LTM PER",
              "right": "27.7倍",
              "rightLabel": "コカ・コーラ（KO）PER"
            },
            "anchor": "12/31終値49.42HKDに対しベース目標51.5HKDは+4.2%のみ、弱気シナリオでは38.0HKD（-23.1%）の下値リスク。",
            "so": "既存保有の配当受け取りは可だが高値追いは禁物、本玉は39.0〜43.0HKDで待機。"
          }
        ],
        "deepDives": [
          {
            "prompt": "なぜ農夫山泉の収益構造は「液体の茅台」と呼ばれるのか？",
            "tag": "ビジネスモデル解体",
            "points": [
              {
                "label": "前受金モデルで貸倒れゼロ",
                "text": "26H1売掛金わずか9.01億元（回転4.5日）、代理店前受金（契約負債）は34.39億元。"
              },
              {
                "label": "17大天然水源地の重資産参入障壁",
                "text": "有形固定資産272.15億元、年70〜85億元の水源工場・無菌充填投資は競合が模倣不能。"
              },
              {
                "label": "潤沢な自己資金と高配当の両立",
                "text": "2025年営業CF211.42億元（純利益の1.33倍）で増産と配当性向70.2%（111億元）を両立。"
              }
            ]
          }
        ]
      },
      ko: {
        "title": "핵심 판단: '액체 마오타이'의 기어 변속, 좋은 기업과 평범한 손익비",
        "stance": "매출총이익률 60.9%·순이익률 29.9%로 국내 경쟁사 압도, 다만 고점 대비 -4.7% 자리는 단기 탄력 부족",
        "summary": "창립 30주년을 맞아 '무가당 차 현금인쇄기 + 생수 현금 기반' 쌍두마차로 진화했다. 26H1 매출 297.18억 위안(+16.0%), 순이익 88.87억 위안(+16.6%). 다만 2025년 +30% 질주에서 숨 고르기에 들어갔고 현재가 49.42HKD(PER 28.1배·배당 2.31%)는 이미 코카콜라와 동일해 상방이 제한적이다.",
        "points": [
          {
            "judge": "차음료 단독 견인, 그룹 전체 이익의 51.6% 책임",
            "contrast": {
              "left": "131.22억",
              "leftLabel": "26H1 차음료 매출(+30.1%)",
              "right": "48.82%",
              "rightLabel": "차음료 부문 세전이익률"
            },
            "anchor": "둥팡수예와 저당 차π가 매출 비중 44.2%·이익 64.06억 위안을 올리며 전사 매출총이익률을 60.90%로 끌어올렸다.",
            "so": "둥팡수예는 강력한 성장엔진이지만 그룹 이익의 절반 이상이 무가당 차 단일 카테고리에 묶인 구조이기도 하다."
          },
          {
            "judge": "생수는 전투에서 이겼지만 논란 전 이익은 미회복",
            "contrast": {
              "left": "+2.1%",
              "leftLabel": "26H1 생수 매출 96.41억",
              "right": "-2.7%",
              "rightLabel": "생수 부문 이익 32.57억으로 감소"
            },
            "anchor": "녹색병 가격전쟁으로 라이벌 화룬음료(26H1 순이익 -26.4%)를 타격했으나 자사 생수 매출도 23H1 고점(104.4억) 대비 -7.7%, 이익률 33.78%(-1.67%p).",
            "so": "생수는 연 3~5% 저성장 캐시카우로 성격이 바뀌었다."
          },
          {
            "judge": "좋은 기업·꽉 찬 가격: 28.1배 코카콜라급, 조정 대기가 정답",
            "contrast": {
              "left": "28.1배",
              "leftLabel": "농부산천 위안화 LTM PER",
              "right": "27.7배",
              "rightLabel": "코카콜라(KO) 현재 PER"
            },
            "anchor": "12/31 종가 49.42HKD 기준 기본 목표가 51.5HKD는 +4.2%에 불과한 반면 비관 시나리오는 38.0HKD(-23.1%).",
            "so": "기존 보유분의 배당 수취는 무방하나 추격 매수 엄금, 핵심 매집은 39.0~43.0HKD 대기."
          }
        ],
        "deepDives": [
          {
            "prompt": "왜 농부산천의 수익 구조를 '액체 마오타이'라 부르는가?",
            "tag": "비즈니스 모델 해부",
            "points": [
              {
                "label": "선입금 후출하 무부실",
                "text": "26H1 매출채권 단 9.01억(회전 4.5일), 대리상 선수금(계약부채) 34.39억 위안."
              },
              {
                "label": "17대 천연 수원지 중자산 해자",
                "text": "유형자산 272.15억, 연 70~85억 수원 공장·무균 충전 라인 투자는 경쟁사가 모방 불가."
              },
              {
                "label": "자체 조달 증설 + 고배당",
                "text": "2025년 영업CF 211.42억(순이익의 1.33배)으로 증설과 70.2% 배당(111억)을 동시 달성."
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
      source: "农夫山泉 2026 年中期业绩公告附注 3（截至 2026-06-30，单位：人民币亿元）",
      zh: {
        title: "五大业务拆账：茶饮狂飙、果汁提利、水业务掉队",
        stance: "297.18 亿营收与 124.23 亿分部利润全表对平，看清每一瓶水赚走多少钱",
        summary:
          "把 2026 上半年五大产品线摊开看，冰火两重天一目了然：茶饮料和果汁饮料（受益白糖与原料降价，利润率大增 4.75 个百分点）双双提效，而功能饮料因世界杯狂砸电解质水广告、包装水因绿瓶低价战，利润率均出现下滑。",
        sheet: {
          caption: "农夫山泉 2026 上半年五大分部营收与税前利润核对表（亿元）",
          headers: ["26H1 营收", "同比", "26H1 分部利润", "利润率", "利润率同比"],
          rows: [
            { label: "茶饮料（东方树叶 / 茶π）", cells: ["131.22", "+30.1%", "64.06", "48.82%", "+0.46 个百分点"], tone: "good"  },
            { label: "包装饮用水（红瓶 / 绿瓶）", cells: ["96.41", "+2.1%", "32.57", "33.78%", "-1.67 个百分点"], tone: "warn"  },
            { label: "功能饮料（尖叫 / 电解质水）", cells: ["33.48", "+15.6%", "14.97", "44.70%", "-2.38 个百分点"]  },
            { label: "果汁饮料（NFC / 水溶 C100）", cells: ["29.22", "+14.0%", "10.54", "36.07%", "+4.75 个百分点"], tone: "good"  },
            { label: "其他产品（咖啡 / 本草 / 鲜橙）", cells: ["6.84", "+8.7%", "2.10", "30.67%", "-5.68 个百分点"]  },
            { label: "五大分部合计", cells: ["297.18", "+16.0%", "124.23", "41.80%", "+0.34 个百分点"], rowKind: "total"  },
            { label: "减：未分配费用及汇兑等净额", cells: ["—", "—", "-6.86", "—", "含 1.80 亿汇兑损失"]  },
            { label: "税前利润 → 归母净利润", cells: ["—", "—", "117.37 → 88.87", "29.90%", "有效税率 24.28%"], rowKind: "total"  },
          ],
        },
        deepDives: [
          {
            prompt: "包装水和功能饮料利润率都降了，为什么总净利率还能稳在 29.9%？",
            tag: "结构红利",
            points: [
              { label: "高毛利产品占比飙升", text: "48.8% 利润率的茶饮料占比冲到 44.2%，硬生生把整体利润率往上拉。" },
              { label: "物流费率天然摊薄", text: "一箱茶饮料的出厂价远高于一箱纯净水，同样拉一车货，运费占营收比例自然下降，刚好抵消了 2026 世界杯广告与 30 周年促销的新增开支。" },
              { label: "行政开支显规模效应", text: "行政费率同比再降 0.38 个百分点至 3.79%，管理效率极高。" },
            ],
          },
        ],
      },
      en: {
        "title": "Five-Segment Ledger: Tea Surges, Juice Expands Margin, Water Lags",
        "stance": "Full reconciliation of ¥29.718B revenue and ¥12.423B segment profit—seeing exact profit per bottle",
        "summary": "Laying out all five 1H26 lines reveals sharp divergence: tea and juice (+4.75pp margin from lower sugar/input costs) drove margin gains, while functional drinks (World Cup electrolyte ads) and bottled water (green-bottle discounting) saw margin compression.",
        "sheet": {
          "caption": "Nongfu Spring 1H26 Five-Segment Revenue & Pre-Tax Profit (¥100M)",
          "headers": [
            "26H1 Rev",
            "YoY",
            "26H1 Seg. Profit",
            "Margin",
            "Margin YoY"
          ],
          "rows": [
            {
              "label": "Tea Beverages (Oriental Leaf / Tea π)",
              "cells": [
                "131.22",
                "+30.1%",
                "64.06",
                "48.82%",
                "+0.46pp"
              ],
              "tone": "good"
            },
            {
              "label": "Packaged Water (Red / Green Bottle)",
              "cells": [
                "96.41",
                "+2.1%",
                "32.57",
                "33.78%",
                "-1.67pp"
              ],
              "tone": "warn"
            },
            {
              "label": "Functional Drinks (Scream / Electrolyte)",
              "cells": [
                "33.48",
                "+15.6%",
                "14.97",
                "44.70%",
                "-2.38pp"
              ]
            },
            {
              "label": "Juice Beverages (NFC / C100)",
              "cells": [
                "29.22",
                "+14.0%",
                "10.54",
                "36.07%",
                "+4.75pp"
              ],
              "tone": "good"
            },
            {
              "label": "Other (Coffee / Herbal / Oranges)",
              "cells": [
                "6.84",
                "+8.7%",
                "2.10",
                "30.67%",
                "-5.68pp"
              ]
            },
            {
              "label": "Five-Segment Total",
              "cells": [
                "297.18",
                "+16.0%",
                "124.23",
                "41.80%",
                "+0.34pp"
              ],
              "rowKind": "total"
            },
            {
              "label": "Less: Unallocated & FX Net",
              "cells": [
                "—",
                "—",
                "-6.86",
                "—",
                "Incl. ¥180M FX loss"
              ]
            },
            {
              "label": "PBT → Attributable Net Profit",
              "cells": [
                "—",
                "—",
                "117.37 → 88.87",
                "29.90%",
                "Effective tax 24.28%"
              ],
              "rowKind": "total"
            }
          ]
        },
        "deepDives": [
          {
            "prompt": "With water and functional margins down, how did net margin still hold 29.9%?",
            "tag": "Mix Tailwind",
            "points": [
              {
                "label": "High-margin mix shift",
                "text": "48.8%-margin tea climbed to 44.2% of revenue, lifting consolidated profitability."
              },
              {
                "label": "Natural freight dilution",
                "text": "Higher ex-factory price per case of tea vs. water reduced logistics-to-sales ratio, offsetting 2026 World Cup ad spend."
              },
              {
                "label": "Admin scale leverage",
                "text": "Admin expense ratio fell another -0.38pp YoY to 3.79%."
              }
            ]
          }
        ]
      },
      ja: {
        "title": "5大事業内訳：茶飲料急伸・果汁採算改善、包装水は足踏み",
        "stance": "売上297.18億元・セグメント利益124.23億元を完全照合",
        "summary": "26H1の5事業を並べると明暗が鮮明。茶飲料と果汁（砂糖・原料安で利益率+4.75pt）が採算を押し上げた一方、機能性飲料（W杯電解質水広告）と包装水（緑ボトル価格戦）は利益率が低下した。",
        "sheet": {
          "caption": "農夫山泉 26H1 5大セグメント売上・税引前利益対照表（億元）",
          "headers": [
            "26H1売上",
            "前年比",
            "26H1利益",
            "利益率",
            "利益率前年差"
          ],
          "rows": [
            {
              "label": "茶飲料（東方樹葉 / 茶π）",
              "cells": [
                "131.22",
                "+30.1%",
                "64.06",
                "48.82%",
                "+0.46pt"
              ],
              "tone": "good"
            },
            {
              "label": "包装飲用水（赤・緑ボトル）",
              "cells": [
                "96.41",
                "+2.1%",
                "32.57",
                "33.78%",
                "-1.67pt"
              ],
              "tone": "warn"
            },
            {
              "label": "機能性飲料（尖叫 / 電解質水）",
              "cells": [
                "33.48",
                "+15.6%",
                "14.97",
                "44.70%",
                "-2.38pt"
              ]
            },
            {
              "label": "果汁飲料（NFC / 水溶C100）",
              "cells": [
                "29.22",
                "+14.0%",
                "10.54",
                "36.07%",
                "+4.75pt"
              ],
              "tone": "good"
            },
            {
              "label": "その他（コーヒー・本草・生果）",
              "cells": [
                "6.84",
                "+8.7%",
                "2.10",
                "30.67%",
                "-5.68pt"
              ]
            },
            {
              "label": "5大セグメント合計",
              "cells": [
                "297.18",
                "+16.0%",
                "124.23",
                "41.80%",
                "+0.34pt"
              ],
              "rowKind": "total"
            },
            {
              "label": "控除：未配賦費用・為替等純額",
              "cells": [
                "—",
                "—",
                "-6.86",
                "—",
                "為替差損1.80億元含む"
              ]
            },
            {
              "label": "税引前利益 → 親会社純利益",
              "cells": [
                "—",
                "—",
                "117.37 → 88.87",
                "29.90%",
                "実効税率24.28%"
              ],
              "rowKind": "total"
            }
          ]
        },
        "deepDives": [
          {
            "prompt": "包装水・機能性飲料の利益率低下でも全社純利益率29.9%を維持できた理由は？",
            "tag": "構成比効果",
            "points": [
              {
                "label": "高収益品比率の上昇",
                "text": "利益率48.8%の茶飲料が売上44.2%まで拡大し全体を牽引。"
              },
              {
                "label": "物流費率の自然希釈",
                "text": "茶飲料は水より箱単価が高く輸送費率が自然低下、W杯広告増を相殺。"
              },
              {
                "label": "一般管理費の規模効果",
                "text": "管理費率は前年比-0.38ptの3.79%へ低下。"
              }
            ]
          }
        ]
      },
      ko: {
        "title": "5대 사업부 정산: 차음료 질주·주스 마진 개선·생수 부진",
        "stance": "매출 297.18억·부문 이익 124.23억 위안 완전 대조",
        "summary": "26H1 5대 제품군의 명암이 뚜렷하다. 차음료와 주스(설탕·원재료 하락으로 이익률 +4.75%p)가 수익성을 끌어올린 반면, 기능성음료(월드컵 전해질 광고)와 생수(녹색병 저가전)는 이익률이 하락했다.",
        "sheet": {
          "caption": "농부산천 26H1 5대 부문 매출 및 세전이익 대조표(억 위안)",
          "headers": [
            "26H1 매출",
            "전년비",
            "26H1 부문이익",
            "이익률",
            "이익률 전년차"
          ],
          "rows": [
            {
              "label": "차음료(둥팡수예 / 차π)",
              "cells": [
                "131.22",
                "+30.1%",
                "64.06",
                "48.82%",
                "+0.46%p"
              ],
              "tone": "good"
            },
            {
              "label": "포장 생수(적색 / 녹색병)",
              "cells": [
                "96.41",
                "+2.1%",
                "32.57",
                "33.78%",
                "-1.67%p"
              ],
              "tone": "warn"
            },
            {
              "label": "기능성음료(젠자오 / 전해질)",
              "cells": [
                "33.48",
                "+15.6%",
                "14.97",
                "44.70%",
                "-2.38%p"
              ]
            },
            {
              "label": "주스음료(NFC / C100)",
              "cells": [
                "29.22",
                "+14.0%",
                "10.54",
                "36.07%",
                "+4.75%p"
              ],
              "tone": "good"
            },
            {
              "label": "기타(커피 / 본초 / 오렌지)",
              "cells": [
                "6.84",
                "+8.7%",
                "2.10",
                "30.67%",
                "-5.68%p"
              ]
            },
            {
              "label": "5대 부문 합계",
              "cells": [
                "297.18",
                "+16.0%",
                "124.23",
                "41.80%",
                "+0.34%p"
              ],
              "rowKind": "total"
            },
            {
              "label": "차감: 미배부 비용 및 환차손 순액",
              "cells": [
                "—",
                "—",
                "-6.86",
                "—",
                "환차손 1.80억 포함"
              ]
            },
            {
              "label": "세전이익 → 지배주주 순이익",
              "cells": [
                "—",
                "—",
                "117.37 → 88.87",
                "29.90%",
                "실효세율 24.28%"
              ],
              "rowKind": "total"
            }
          ]
        },
        "deepDives": [
          {
            "prompt": "생수·기능성음료 이익률이 내려갔는데 어떻게 순이익률 29.9%를 지켰나?",
            "tag": "믹스 개선",
            "points": [
              {
                "label": "고마진 제품 비중 급등",
                "text": "이익률 48.8% 차음료 비중이 44.2%로 뛰며 전사 수익성을 견인."
              },
              {
                "label": "물류비율 자연 희석",
                "text": "차음료 박스 단가가 생수보다 훨씬 높아 운임 비율이 하락하며 월드컵 광고비 증가를 상쇄."
              },
              {
                "label": "판관비 규모의 경제",
                "text": "관리비율이 전년 대비 -0.38%p 내려간 3.79%."
              }
            ]
          }
        ]
      },
    },
    {
      id: "cash-bridge",
      released: true,
      layout: "bridge",
      source: "农夫山泉 2026 年中期业绩公告资产负债表及附注 7（截至 2026-06-30）",
      zh: {
        title: "现金排雷：376 亿账面资金里，有 111 亿两个月后就流走了",
        stance: "中报资产负债表藏着一笔 8 月才派付的巨额股息，真实严苛净现金为 +212.09 亿",
        summary:
          "直接看中报账面，现金、长期定存和理财加起来高达 376.16 亿，很容易高估安全垫。但翻开附注 7 就会发现，2025 年末期股息 111.34 亿虽然 5 月就批准了，却拖到 8 月 19 日才真正打给股东，6 月 30 日还暂时躺在账上。把这笔刚性支出和 52.73 亿计息债扣干净，才是股东真正能自由支配的家底。",
        bridge: {
          caption: "农夫山泉 2026-06-30：从账面广义现金到严苛自由净现金（亿元）",
          steps: [
            {
              label: "现金及银行结余（含外币存款）",
              value: 210.8,
              kind: "base",
              display: "210.80 亿",
              note: "不含 0.28 亿受限及质押存款，含 11.15 亿港币与 6.17 亿美元。",
            },
            {
              label: "+ 长期定存（54.26 亿）+ 低风险理财（111.10 亿）",
              value: 165.36,
              kind: "add",
              display: "+165.36 亿",
              note: "银行大额定期存款与结构性存款，合计可动用广义现金 376.16 亿。",
            },
            {
              label: "− 短期借款及租赁负债",
              value: 52.73,
              kind: "sub",
              display: "-52.73 亿",
              note: "主要为低息人民币票据贴现融资 51.86 亿 + 租赁负债 0.88 亿。",
            },
            {
              label: "− 已宣派未支付 2025 末期股息（8/19 实付）",
              value: 111.34,
              kind: "sub",
              display: "-111.34 亿",
              note: "核心排雷项：6 月 30 日挂在其他应付款里，属于 8 月必然流出的现金。",
            },
            {
              label: "= 严苛广义自由净现金",
              value: 212.09,
              kind: "total",
              display: "+212.09 亿",
              note: "占总市值（4,821.6 亿）的 4.40%；若剔除理财仅看纯银行存款，净现金为 +100.99 亿。",
            },
          ],
        },
        deepDives: [
          {
            prompt: "为什么还要盯紧钟睒睒 84% 绝对控股权和大瓶无糖茶趋势？",
            tag: "隐性风险",
            points: [
              { label: "无糖茶大瓶化会摊薄单升利润", text: "东方树叶新增 900ml 大瓶装虽然卖得动，但每升出厂价明显低于 500ml 装，叠加上市新品围剿，48.8% 利润率很难永远维持。" },
              { label: "创始人个人舆论高度绑定", text: "钟睒睒持股约 84% 且兼任董事长与总经理，2024 年风波已证明一次公关危机就能直接打掉包装水 20% 营收。" },
            ],
          },
        ],
      },
      en: {
        "title": "Cash Audit: ¥11.1B of the ¥37.6B Cash Pile Left Two Months Later",
        "stance": "The 1H balance sheet temporarily held an unpaid August dividend; strict free net cash is +¥21.209B",
        "summary": "Headline cash, term deposits, and wealth products totaled ¥37.616B at June 30, easily overstating the cushion. Note 7 shows the approved ¥11.134B FY25 final dividend wasn't paid until Aug 19. Stripping that committed outflow and ¥5.273B debt leaves true free net cash.",
        "bridge": {
          "caption": "Nongfu Spring 2026-06-30: Broad Cash to Strict Free Net Cash (¥100M)",
          "steps": [
            {
              "label": "Cash & Bank Balances (incl. FX deposits)",
              "value": 210.8,
              "kind": "base",
              "display": "¥21.080B",
              "note": "Excludes ¥28M restricted deposits; includes HK$1.115B and $617M."
            },
            {
              "label": "+ Long-Term Deposits (¥5.426B) + Low-Risk WMPs (¥11.110B)",
              "value": 165.36,
              "kind": "add",
              "display": "+¥16.536B",
              "note": "Bank CDs and structured deposits; total broad cash ¥37.616B."
            },
            {
              "label": "− Short-Term Borrowings & Lease Liabilities",
              "value": 52.73,
              "kind": "sub",
              "display": "-¥5.273B",
              "note": "Mainly low-rate RMB bill discounting ¥5.186B + leases ¥88M."
            },
            {
              "label": "− Declared Unpaid FY25 Final Dividend (Paid Aug 19)",
              "value": 111.34,
              "kind": "sub",
              "display": "-¥11.134B",
              "note": "Key audit item: booked in other payables on June 30, guaranteed August outflow."
            },
            {
              "label": "= Strict Broad Free Net Cash",
              "value": 212.09,
              "kind": "total",
              "display": "+¥21.209B",
              "note": "4.40% of market cap (¥482.16B); ex-WMPs pure bank net cash is +¥10.099B."
            }
          ]
        },
        "deepDives": [
          {
            "prompt": "Why watch Zhong Shanshan's 84% control and the big-bottle unsweetened tea trend?",
            "tag": "Hidden Risks",
            "points": [
              {
                "label": "900ml big bottles dilute per-liter profit",
                "text": "Oriental Leaf's 900ml pack sells fast but yields lower revenue per liter than 500ml, making a 48.8% margin hard to hold forever amid rival launches."
              },
              {
                "label": "Founder PR key-man risk",
                "text": "Zhong Shanshan owns ~84% as Chairman & GM; 2024 proved one PR storm can wipe 20% off bottled water sales."
              }
            ]
          }
        ]
      },
      ja: {
        "title": "現金精査：帳簿376億元のうち111億元は2カ月後に配当流出",
        "stance": "中間BSには8月支払配当が滞留、厳格基準の自由純現金は+212.09億元",
        "summary": "6月末の現金・定期預金・運用商品は合計376.16億元だが、注記7の2025年末期配当111.34億元は8月19日支払であり6月末時点では未流出だった。この確定流出と有利子負債52.73億元を控除して初めて真の純現金が見える。",
        "bridge": {
          "caption": "農夫山泉 2026-06-30：広義現金から厳格自由純現金への橋渡し（億元）",
          "steps": [
            {
              "label": "現金および預金（外貨預金含む）",
              "value": 210.8,
              "kind": "base",
              "display": "210.80億元",
              "note": "制限付預金0.28億元を除く、11.15億HKD・6.17億USDを含む。"
            },
            {
              "label": "+ 長期定期預金（54.26億）+ 低リスク運用商品（111.10億）",
              "value": 165.36,
              "kind": "add",
              "display": "+165.36億元",
              "note": "大口定期・仕組預金、広義現金合計376.16億元。"
            },
            {
              "label": "− 短期借入金・リース負債",
              "value": 52.73,
              "kind": "sub",
              "display": "-52.73億元",
              "note": "低利人民元手形割引51.86億＋リース0.88億。"
            },
            {
              "label": "− 決議済未払2025年末期配当（8/19支払）",
              "value": 111.34,
              "kind": "sub",
              "display": "-111.34億元",
              "note": "最重要検証項目：6月末未払金に計上、8月の確定流出。"
            },
            {
              "label": "= 厳格広義自由純現金",
              "value": 212.09,
              "kind": "total",
              "display": "+212.09億元",
              "note": "時価総額（4,821.6億）の4.40%。運用商品除き純銀行預金ベースは+100.99億元。"
            }
          ]
        },
        "deepDives": [
          {
            "prompt": "鐘睒睒氏の84%支配と大容量無糖茶トレンドを注視すべき理由は？",
            "tag": "潜在リスク",
            "points": [
              {
                "label": "大容量化によるリッター単価低下",
                "text": "東方樹葉900mlは好調だが500mlよりリッター当たり出荷単価が低く、競合参入下で48.8%利益率の永続は難しい。"
              },
              {
                "label": "創業者個人と世論の強い連動",
                "text": "鐘氏が約84%を保有し会長兼社長を兼務。2024年の炎上はPR危機一つで包装水売上を2割削るリスクを示した。"
              }
            ]
          }
        ]
      },
      ko: {
        "title": "현금 점검: 장부 376억 위안 중 111억 위안은 두 달 뒤 배당 유출",
        "stance": "반기말 장부에 8월 지급 배당금이 남아 있어 엄격 기준 자유 순현금은 +212.09억 위안",
        "summary": "6월 말 현금·정기예금·금융상품 합계는 376.16억 위안이지만 주석 7의 2025년 기말배당 111.34억 위안은 8월 19일 지급되어 6월 말 장부에 임시 잔류 중이었다. 이 확정 유출과 이자부채 52.73억 위안을 빼야 진짜 순현금이 나온다.",
        "bridge": {
          "caption": "농부산천 2026-06-30: 광의 현금에서 엄격 자유 순현금까지(억 위안)",
          "steps": [
            {
              "label": "현금 및 은행예치금(외화예금 포함)",
              "value": 210.8,
              "kind": "base",
              "display": "210.80억",
              "note": "제한 예금 0.28억 제외, 11.15억 HKD·6.17억 USD 포함."
            },
            {
              "label": "+ 장기정기예금(54.26억) + 저위험 금융상품(111.10억)",
              "value": 165.36,
              "kind": "add",
              "display": "+165.36억",
              "note": "은행 정기·구조화예금, 광의 현금 합계 376.16억."
            },
            {
              "label": "− 단기차입금 및 리스부채",
              "value": 52.73,
              "kind": "sub",
              "display": "-52.73억",
              "note": "저금리 어음할인 51.86억 + 리스부채 0.88억."
            },
            {
              "label": "− 확정 미지급 2025 기말배당(8/19 지급)",
              "value": 111.34,
              "kind": "sub",
              "display": "-111.34억",
              "note": "핵심 점검 항목: 6월 말 기타미지급금 계상, 8월 확정 유출."
            },
            {
              "label": "= 엄격 광의 자유 순현금",
              "value": 212.09,
              "kind": "total",
              "display": "+212.09억",
              "note": "시총(4,821.6억)의 4.40%. 금융상품 제외 순은행예금 기준 +100.99억."
            }
          ]
        },
        "deepDives": [
          {
            "prompt": "중산산 84% 지배력과 대용량 무가당 차 트렌드를 주시할 이유는?",
            "tag": "숨은 리스크",
            "points": [
              {
                "label": "대용량화의 리터당 마진 희석",
                "text": "둥팡수예 900ml는 잘 팔리지만 500ml 대비 리터당 출하가가 낮아 경쟁 심화 속 48.8% 마진 영구 유지는 어렵다."
              },
              {
                "label": "창업자 개인 여론 리스크",
                "text": "중산산이 약 84%를 보유하며 회장·사장 겸임. 2024년 논란은 PR 위기 하나로 생수 매출 20%가 증발할 수 있음을 보여줬다."
              }
            ]
          }
        ]
      },
    },
    {
      id: "peers",
      released: true,
      layout: "sheet",
      source: "2026-12-30/31 港股/A 股/美股实时收盘价与各公司最新财报",
      zh: {
        title: "五强同台比价：碾压国内同行，但比东鹏贵了一截",
        stance: "盈利质量追平可口可乐，可股价已经把稀缺溢价打满",
        summary:
          "把国内三大软饮对手和全球霸主可口可乐拉到同一张表里，农夫山泉的护城河一目了然——它是中国唯一在毛利率和净利率上打平甚至超过可口可乐的公司。但从买方赔率看，农夫山泉 28.1 倍市盈率 + 2.31% 股息率，相比大跌 46% 后仅 17.4 倍 + 4.21% 股息率的东鹏饮料，眼下性价比并不占优。",
        sheet: {
          caption: "全球与中国软饮五强核心盈利与估值对比（截至 2026-12-31）",
          headers: ["最新价（距高点）", "毛利 / 净利率", "最新营收增速", "LTM 市盈率", "股息率"],
          rows: [
            { label: "农夫山泉（9633.HK）", cells: ["HK$49.42（-4.7%）", "60.9% / 29.9%", "+16.0%", "28.1 倍", "2.31%"], rowKind: "total"  },
            { label: "可口可乐（KO）", cells: ["$94.11（-6.4%）", "~60% / ~26%", "低中个位数", "27.7 倍", "2.25%"]  },
            { label: "东鹏饮料（605499.SH）", cells: ["¥116.94（-46.0%）", "~44% / 22.3%", "+10.4%", "17.4 倍", "4.21%"], tone: "good"  },
            { label: "华润饮料（2460.HK）", cells: ["HK$7.56（-29.8%）", "~45% / 10.9%", "-12.1%", "20.0 倍", "2.67%"], tone: "warn"  },
            { label: "康师傅（0322.HK）", cells: ["HK$14.07（-0.7%）", "~33% / ~5%", "低个位数", "14.5 倍", "3.28%"]  },
          ],
        },
      },
      en: {
        "title": "Five-Player Beverage Benchmark: Crushes Domestic Peers, Pricier Than Eastroc",
        "stance": "Profit quality matches Coca-Cola, but scarcity premium is already fully priced in",
        "summary": "Nongfu Spring is the only Chinese beverage maker matching or beating Coca-Cola on gross and net margins. Yet on buy-side odds, 28.1x P/E + 2.31% yield trails Eastroc Beverage (17.4x P/E + 4.21% yield after a 46% drawdown).",
        "sheet": {
          "caption": "Global & China Beverage Top-5 Profitability & Valuation (as of Dec 31, 2026)",
          "headers": [
            "Price (vs. High)",
            "GM / NM",
            "Rev Growth",
            "LTM P/E",
            "Yield"
          ],
          "rows": [
            {
              "label": "Nongfu Spring (9633.HK)",
              "cells": [
                "HK$49.42 (-4.7%)",
                "60.9% / 29.9%",
                "+16.0%",
                "28.1x",
                "2.31%"
              ],
              "rowKind": "total"
            },
            {
              "label": "Coca-Cola (KO)",
              "cells": [
                "$94.11 (-6.4%)",
                "~60% / ~26%",
                "Low-mid single",
                "27.7x",
                "2.25%"
              ]
            },
            {
              "label": "Eastroc (605499.SH)",
              "cells": [
                "¥116.94 (-46.0%)",
                "~44% / 22.3%",
                "+10.4%",
                "17.4x",
                "4.21%"
              ],
              "tone": "good"
            },
            {
              "label": "CR Beverage (2460.HK)",
              "cells": [
                "HK$7.56 (-29.8%)",
                "~45% / 10.9%",
                "-12.1%",
                "20.0x",
                "2.67%"
              ],
              "tone": "warn"
            },
            {
              "label": "Tingyi (0322.HK)",
              "cells": [
                "HK$14.07 (-0.7%)",
                "~33% / ~5%",
                "Low single",
                "14.5x",
                "3.28%"
              ]
            }
          ]
        }
      },
      ja: {
        "title": "飲料5強比較：国内勢を圧倒する一方、東鵬飲料より割高",
        "stance": "収益の質はコカ・コーラ並みだが希少性プレミアムは織り込み済み",
        "summary": "粗利率・純利益率でコカ・コーラに並ぶ中国唯一の飲料メーカーだが、28.1倍・利回り2.31%は46%安で17.4倍・4.21%となった東鵬飲料に比べ目先の妙味で劣る。",
        "sheet": {
          "caption": "世界・中国飲料5強の収益性・バリュエーション比較（2026-12-31時点）",
          "headers": [
            "現値（高値比）",
            "粗利 / 純利益率",
            "増収率",
            "LTM PER",
            "配当利回り"
          ],
          "rows": [
            {
              "label": "農夫山泉（9633.HK）",
              "cells": [
                "HK$49.42（-4.7%）",
                "60.9% / 29.9%",
                "+16.0%",
                "28.1倍",
                "2.31%"
              ],
              "rowKind": "total"
            },
            {
              "label": "コカ・コーラ（KO）",
              "cells": [
                "$94.11（-6.4%）",
                "~60% / ~26%",
                "1桁前半〜中盤",
                "27.7倍",
                "2.25%"
              ]
            },
            {
              "label": "東鵬飲料（605499.SH）",
              "cells": [
                "¥116.94（-46.0%）",
                "~44% / 22.3%",
                "+10.4%",
                "17.4倍",
                "4.21%"
              ],
              "tone": "good"
            },
            {
              "label": "華潤飲料（2460.HK）",
              "cells": [
                "HK$7.56（-29.8%）",
                "~45% / 10.9%",
                "-12.1%",
                "20.0倍",
                "2.67%"
              ],
              "tone": "warn"
            },
            {
              "label": "康師傅（0322.HK）",
              "cells": [
                "HK$14.07（-0.7%）",
                "~33% / ~5%",
                "1桁前半",
                "14.5倍",
                "3.28%"
              ]
            }
          ]
        }
      },
      ko: {
        "title": "음료 5강 비교: 국내 경쟁사 압도하나 둥펑음료보다 비싸다",
        "stance": "이익 질은 코카콜라급이지만 희소성 프리미엄이 주가에 꽉 찼다",
        "summary": "매출총이익률·순이익률에서 코카콜라를 따라잡은 유일한 중국 음료사지만 28.1배·배당 2.31%는 46% 급락 후 17.4배·4.21%인 둥펑음료 대비 당장 가성비가 떨어진다.",
        "sheet": {
          "caption": "글로벌·중국 음료 5강 수익성·밸류에이션 비교(2026-12-31 기준)",
          "headers": [
            "현재가(고점비)",
            "GPM / NPM",
            "매출성장",
            "LTM PER",
            "배당수익률"
          ],
          "rows": [
            {
              "label": "농부산천(9633.HK)",
              "cells": [
                "HK$49.42(-4.7%)",
                "60.9% / 29.9%",
                "+16.0%",
                "28.1배",
                "2.31%"
              ],
              "rowKind": "total"
            },
            {
              "label": "코카콜라(KO)",
              "cells": [
                "$94.11(-6.4%)",
                "~60% / ~26%",
                "한 자릿수 초중반",
                "27.7배",
                "2.25%"
              ]
            },
            {
              "label": "둥펑음료(605499.SH)",
              "cells": [
                "¥116.94(-46.0%)",
                "~44% / 22.3%",
                "+10.4%",
                "17.4배",
                "4.21%"
              ],
              "tone": "good"
            },
            {
              "label": "화룬음료(2460.HK)",
              "cells": [
                "HK$7.56(-29.8%)",
                "~45% / 10.9%",
                "-12.1%",
                "20.0배",
                "2.67%"
              ],
              "tone": "warn"
            },
            {
              "label": "강사부(0322.HK)",
              "cells": [
                "HK$14.07(-0.7%)",
                "~33% / ~5%",
                "한 자릿수 초반",
                "14.5배",
                "3.28%"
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
      source: "农夫山泉 2026E–2027E 盈利预测模型（锚定 12/31 收盘 HK$49.42，汇率 HKD/CNY = 0.8675）",
      zh: {
        title: "2027 三情景标尺：现价空间仅 +4.2%，静待 HK$39–HK$43 击球区",
        stance: "底仓持有赚 12% 盈利复利，新增资金必须等估值跌回 20 倍再出手",
        summary:
          "我们预计 2026 全年归母净利约 180.5 亿（+13.8%），2027 年随茶饮自然换挡至 +16%–18%、包装水温和复苏至 +5%，归母净利达 203.0 亿（每股约 HK$2.08，按 70% 派息率每股分红约 HK$1.45）。当前 HK$49.42 向上弹性极薄，只有在 HK$39–HK$43 区间，才能同时买到 3.4%–3.7% 股息底垫与戴维斯双击赔率。",
        scenarios: {
          caption: "农夫山泉 12 个月三情景目标价标尺（竖线锚定 12/31 现价 HK$49.42）",
          cards: [
            {
              tag: "乐观情景 · 包装水复活 + 电解质水破圈",
              title: "双轮重新提速，港股消费流动性共振",
              headline: "HK$63.0",
              tone: "bull",
              range: { min: 58, max: 66, scaleMax: 75, baseline: 49.42, baselineLabel: "现价 HK$49.4", unit: "" },
              metrics: [
                { label: "2027E 归母净利", value: "226.0 亿（HK$2.32/股）" },
                { label: "目标市盈率", value: "27.2 倍" },
                { label: "较现价空间", value: "+27.5%" },
              ],
              premise: "包装水重回双位数增长、电解质水成为下一个百亿大单品、毛利率稳超 61%。",
              verdict: "重享“中国可口可乐”成长溢价。",
            },
            {
              tag: "中性情景 · 稳健复利消化估值",
              title: "茶饮换挡至 16%，估值温和回落至 25 倍",
              headline: "HK$51.5",
              tone: "base",
              range: { min: 48, max: 54, scaleMax: 75, baseline: 49.42, baselineLabel: "现价 HK$49.4", unit: "" },
              metrics: [
                { label: "2027E 归母净利", value: "203.0 亿（HK$2.08/股）" },
                { label: "目标市盈率", value: "24.8 倍" },
                { label: "较现价空间", value: "+4.2%" },
              ],
              premise: "东方树叶稳健增长、水业务温和复苏 +5%、综合毛利率死守 60%。",
              verdict: "盈利增长大多用来消化偏高估值，未来一年偏震荡拿息。",
            },
            {
              tag: "悲观情景 · 无糖茶价格战 + 原料通胀",
              title: "茶饮增速跌破 10%，成长溢价彻底收缩",
              headline: "HK$38.0",
              tone: "bear",
              range: { min: 35, max: 41, scaleMax: 75, baseline: 49.42, baselineLabel: "现价 HK$49.4", unit: "" },
              metrics: [
                { label: "2027E 归母净利", value: "178.0 亿（HK$1.82/股）" },
                { label: "目标市盈率", value: "20.8 倍" },
                { label: "较现价空间", value: "-23.1%" },
              ],
              premise: "无糖茶大瓶化与竞品围剿拉低增速至个位数，PET 塑料成本上涨、包装水再失血。",
              verdict: "退回成熟快消品 20 倍估值带，但 70% 分红会托住底部。",
            },
          ],
          gauges: {
            title: "2027 年必盯的 5 条红线与催化节点",
            items: [
              { index: "1", label: "茶饮料增速 10% 红线", signal: "半年度茶饮增速若跌破 10%，25–28 倍成长溢价将立刻重估至 18–20 倍。" },
              { index: "2", label: "综合毛利率 57.5% 防线", signal: "从 60.9% 跌破 57.5% 说明价格战或原料涨价已击穿定价权。" },
              { index: "3", label: "2027 年 3 月下旬年报", signal: "验证 26H2 包装水利润是否止跌回升，以及派息率能否守住 70%（每股 ≥¥1.12）。" },
              { index: "4", label: "2027 夏季旺季动销", signal: "观察电解质水复购率与东方树叶 900ml 大瓶装对利润率的真实影响。" },
              { index: "5", label: "左侧击球纪律", signal: "严控追高冲动，等待回撤至 HK$39.0–HK$43.0（20–22 倍、股息率 3.4%–3.7%）分批重仓。" },
            ],
          },
        },
      },
      en: {
        "title": "2027 3-Scenario Ruler: Just +4.2% Upside Here—Wait for HK$39–HK$43 Strike Zone",
        "stance": "Hold core for 12% earnings compounding; deploy new cash only near 20x P/E",
        "summary": "We model FY26E net profit of ¥18.05B (+13.8%) and FY27E ¥20.30B (~HK$2.08 EPS, ~HK$1.45 DPS at 70% payout). Upside from HK$49.42 is thin; only HK$39–HK$43 combines a 3.4%–3.7% dividend floor with re-rating torque.",
        "scenarios": {
          "caption": "Nongfu Spring 12-Month 3-Scenario Targets (Baseline HK$49.42 on Dec 31)",
          "cards": [
            {
              "tag": "Bull · Water Revival + Electrolyte Breakout",
              "title": "Dual Engines Re-Accelerate With HK Consumer Flows",
              "headline": "HK$63.0",
              "tone": "bull",
              "range": {
                "min": 58,
                "max": 66,
                "scaleMax": 75,
                "baseline": 49.42,
                "baselineLabel": "Current HK$49.4",
                "unit": ""
              },
              "metrics": [
                {
                  "label": "2027E Net Profit",
                  "value": "¥22.60B (HK$2.32/sh)"
                },
                {
                  "label": "Target P/E",
                  "value": "27.2x"
                },
                {
                  "label": "vs. Spot",
                  "value": "+27.5%"
                }
              ],
              "premise": "Water returns to double-digit growth, electrolyte becomes the next ¥10B hit, GM holds >61%.",
              "verdict": "Reclaims 'China's Coca-Cola' growth premium."
            },
            {
              "tag": "Base · Steady Compounding Digests Multiple",
              "title": "Tea Moderates to 16%, Multiple Eases to 25x",
              "headline": "HK$51.5",
              "tone": "base",
              "range": {
                "min": 48,
                "max": 54,
                "scaleMax": 75,
                "baseline": 49.42,
                "baselineLabel": "Current HK$49.4",
                "unit": ""
              },
              "metrics": [
                {
                  "label": "2027E Net Profit",
                  "value": "¥20.30B (HK$2.08/sh)"
                },
                {
                  "label": "Target P/E",
                  "value": "24.8x"
                },
                {
                  "label": "vs. Spot",
                  "value": "+4.2%"
                }
              ],
              "premise": "Oriental Leaf grows steadily, water recovers +5%, consolidated GM holds 60%.",
              "verdict": "Earnings growth mostly digests valuation; range-bound dividend hold."
            },
            {
              "tag": "Bear · Tea Price War + Input Inflation",
              "title": "Tea Growth Drops <10%, Growth Premium Unwinds",
              "headline": "HK$38.0",
              "tone": "bear",
              "range": {
                "min": 35,
                "max": 41,
                "scaleMax": 75,
                "baseline": 49.42,
                "baselineLabel": "Current HK$49.4",
                "unit": ""
              },
              "metrics": [
                {
                  "label": "2027E Net Profit",
                  "value": "¥17.80B (HK$1.82/sh)"
                },
                {
                  "label": "Target P/E",
                  "value": "20.8x"
                },
                {
                  "label": "vs. Spot",
                  "value": "-23.1%"
                }
              ],
              "premise": "Big-bottle dilution & rivals cut tea growth to single digits; PET costs rise and water slips again.",
              "verdict": "Compresses to mature 20x FMCG band, cushioned by 70% payout."
            }
          ],
          "gauges": {
            "title": "5 Red Lines & Catalysts to Watch in 2027",
            "items": [
              {
                "index": "1",
                "label": "10% tea growth red line",
                "signal": "Half-year tea growth <10% triggers immediate de-rating from 25–28x to 18–20x."
              },
              {
                "index": "2",
                "label": "57.5% GM defense line",
                "signal": "Falling from 60.9% below 57.5% signals broken pricing power."
              },
              {
                "index": "3",
                "label": "Late March 2027 FY26 results",
                "signal": "Verify 26H2 water margin floor and 70% payout (≥¥1.12/sh)."
              },
              {
                "index": "4",
                "label": "Summer 2027 peak sell-through",
                "signal": "Track electrolyte repeat rates and 900ml Oriental Leaf margin impact."
              },
              {
                "index": "5",
                "label": "Contrarian strike discipline",
                "signal": "Resist chasing; scale in heavily at HK$39.0–HK$43.0 (20–22x, 3.4%–3.7% yield)."
              }
            ]
          }
        }
      },
      ja: {
        "title": "2027年3シナリオ評価：現値上値は+4.2%のみ、39〜43HKD待ち",
        "stance": "既存保有は12%複利を享受、新規資金はPER20倍近辺への調整を待つ",
        "summary": "2026E純利益180.5億元（+13.8%）、2027E 203.0億元（EPS約2.08HKD・配当約1.45HKD）を想定。現値49.42HKDの上値余地は薄く、39〜43HKD圏でこそ利回り3.4〜3.7%と再評価妙味が揃う。",
        "scenarios": {
          "caption": "農夫山泉 12カ月3シナリオ目標株価（縦線：12/31現値49.42HKD）",
          "cards": [
            {
              "tag": "強気・包装水復活＋電解質水ブレイク",
              "title": "両輪再加速と香港消費株リレー",
              "headline": "HK$63.0",
              "tone": "bull",
              "range": {
                "min": 58,
                "max": 66,
                "scaleMax": 75,
                "baseline": 49.42,
                "baselineLabel": "現値 HK$49.4",
                "unit": ""
              },
              "metrics": [
                {
                  "label": "2027E 純利益",
                  "value": "226.0億元（2.32HKD/株）"
                },
                {
                  "label": "目標PER",
                  "value": "27.2倍"
                },
                {
                  "label": "現値比",
                  "value": "+27.5%"
                }
              ],
              "premise": "包装水2桁回復・電解質水の大型化・粗利率61%超堅持。",
              "verdict": "「中国のコカ・コーラ」成長プレミアムを再獲得。"
            },
            {
              "tag": "ベース・堅実複利で割高感を消化",
              "title": "茶飲料16%成長へ減速、PER25倍へ緩慢調整",
              "headline": "HK$51.5",
              "tone": "base",
              "range": {
                "min": 48,
                "max": 54,
                "scaleMax": 75,
                "baseline": 49.42,
                "baselineLabel": "現値 HK$49.4",
                "unit": ""
              },
              "metrics": [
                {
                  "label": "2027E 純利益",
                  "value": "203.0億元（2.08HKD/株）"
                },
                {
                  "label": "目標PER",
                  "value": "24.8倍"
                },
                {
                  "label": "現値比",
                  "value": "+4.2%"
                }
              ],
              "premise": "東方樹葉の堅調拡大・包装水+5%回復・粗利率60%維持。",
              "verdict": "増益が評価調整に吸収されレンジ推移＋配当中心。"
            },
            {
              "tag": "弱気・無糖茶価格戦＋原料高",
              "title": "茶飲料1桁減速で成長プレミアム剥落",
              "headline": "HK$38.0",
              "tone": "bear",
              "range": {
                "min": 35,
                "max": 41,
                "scaleMax": 75,
                "baseline": 49.42,
                "baselineLabel": "現値 HK$49.4",
                "unit": ""
              },
              "metrics": [
                {
                  "label": "2027E 純利益",
                  "value": "178.0億元（1.82HKD/株）"
                },
                {
                  "label": "目標PER",
                  "value": "20.8倍"
                },
                {
                  "label": "現値比",
                  "value": "-23.1%"
                }
              ],
              "premise": "大容量化・競合攻勢で茶飲料1桁化、PET高騰・包装水再悪化。",
              "verdict": "成熟FMCG並み20倍帯へ調整も70%配当が下支え。"
            }
          ],
          "gauges": {
            "title": "2027年に必ず追うべき5つの警戒線とカタリスト",
            "items": [
              {
                "index": "1",
                "label": "茶飲料成長10%ライン",
                "signal": "半期成長10%割れで25〜28倍から18〜20倍へ即座に修正。"
              },
              {
                "index": "2",
                "label": "粗利率57.5%防衛線",
                "signal": "60.9%から57.5%割れは価格決定力毀損の合図。"
              },
              {
                "index": "3",
                "label": "2027年3月下旬本決算",
                "signal": "26H2包装水底打ちと70%配当（1.12元以上）を検証。"
              },
              {
                "index": "4",
                "label": "2027年夏商戦の動販",
                "signal": "電解質水リピート率と900ml大容量の採算影響を注視。"
              },
              {
                "index": "5",
                "label": "逆張り仕込み規律",
                "signal": "高値追い厳禁、39.0〜43.0HKD（20〜22倍・利回り3.4〜3.7%）で分割投資。"
              }
            ]
          }
        }
      },
      ko: {
        "title": "2027 3시나리오 잣대: 현재가 상방 +4.2%뿐, 39~43HKD 매집 구간 대기",
        "stance": "기존 보유는 연 12% 이익 복리, 신규 자금은 PER 20배 부근까지 인내",
        "summary": "2026E 순이익 180.5억(+13.8%), 2027E 203.0억(EPS 약 2.08HKD·배당 약 1.45HKD) 전망. 현재 49.42HKD는 상방이 얇으며 39~43HKD 구간에서야 3.4%~3.7% 배당 지지와 리레이팅 탄력을 동시에 얻는다.",
        "scenarios": {
          "caption": "농부산천 12개월 3시나리오 목표가(기준선 12/31 현재가 49.42HKD)",
          "cards": [
            {
              "tag": "낙관 · 생수 부활 + 전해질수 히트",
              "title": "쌍두마차 재가속 및 홍콩 소비주 유동성 공진",
              "headline": "HK$63.0",
              "tone": "bull",
              "range": {
                "min": 58,
                "max": 66,
                "scaleMax": 75,
                "baseline": 49.42,
                "baselineLabel": "현재가 HK$49.4",
                "unit": ""
              },
              "metrics": [
                {
                  "label": "2027E 지배주주 순이익",
                  "value": "226.0억(2.32HKD/주)"
                },
                {
                  "label": "목표 PER",
                  "value": "27.2배"
                },
                {
                  "label": "현재가 대비",
                  "value": "+27.5%"
                }
              ],
              "premise": "생수 두 자릿수 회복, 전해질수 100억 대박, 매출총이익률 61%+ 수성.",
              "verdict": "'중국 코카콜라' 성장 프리미엄 재획득."
            },
            {
              "tag": "중립 · 안정 복리로 밸류 소화",
              "title": "차음료 16% 감속, 멀티플 25배 완만 조정",
              "headline": "HK$51.5",
              "tone": "base",
              "range": {
                "min": 48,
                "max": 54,
                "scaleMax": 75,
                "baseline": 49.42,
                "baselineLabel": "현재가 HK$49.4",
                "unit": ""
              },
              "metrics": [
                {
                  "label": "2027E 지배주주 순이익",
                  "value": "203.0억(2.08HKD/주)"
                },
                {
                  "label": "목표 PER",
                  "value": "24.8배"
                },
                {
                  "label": "현재가 대비",
                  "value": "+4.2%"
                }
              ],
              "premise": "둥팡수예 견조 성장·생수 +5% 회복·매출총이익률 60% 방어.",
              "verdict": "이익 성장이 고평가 소화에 쓰이며 박스권 배당 장세."
            },
            {
              "tag": "비관 · 무가당 차 가격전쟁 + 원가 상승",
              "title": "차음료 10% 하회, 성장 프리미엄 완전 축소",
              "headline": "HK$38.0",
              "tone": "bear",
              "range": {
                "min": 35,
                "max": 41,
                "scaleMax": 75,
                "baseline": 49.42,
                "baselineLabel": "현재가 HK$49.4",
                "unit": ""
              },
              "metrics": [
                {
                  "label": "2027E 지배주주 순이익",
                  "value": "178.0억(1.82HKD/주)"
                },
                {
                  "label": "목표 PER",
                  "value": "20.8배"
                },
                {
                  "label": "현재가 대비",
                  "value": "-23.1%"
                }
              ],
              "premise": "대용량 희석·경쟁 심화로 한 자릿수 감속, PET 원가 상승·생수 재부진.",
              "verdict": "성숙 소비재 20배 밴드 복귀, 70% 배당이 하단 지지."
            }
          ],
          "gauges": {
            "title": "2027년 반드시 주시할 5대 레드라인과 촉매",
            "items": [
              {
                "index": "1",
                "label": "차음료 성장 10% 레드라인",
                "signal": "반기 성장률 10% 하회 시 25~28배에서 18~20배로 즉각 재평가."
              },
              {
                "index": "2",
                "label": "매출총이익률 57.5% 방어선",
                "signal": "60.9%에서 57.5% 이탈은 가격 결정력 훼손 신호."
              },
              {
                "index": "3",
                "label": "2027년 3월 말 연간 실적",
                "signal": "26H2 생수 이익 반등 및 70% 배당(≥1.12위안) 검증."
              },
              {
                "index": "4",
                "label": "2027 여름 성수기 판매",
                "signal": "전해질수 재구매율과 900ml 대용량의 마진 영향 점검."
              },
              {
                "index": "5",
                "label": "역발상 매수 규율",
                "signal": "추격 매수 금지, 39.0~43.0HKD(20~22배·배당 3.4%~3.7%) 분할 비중 확대."
              }
            ]
          }
        }
      },
    },
  ],
};
