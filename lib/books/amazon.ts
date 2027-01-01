import type { Book } from "../types";

export const amazonBook: Book = {
  id: "amazon",
  shelf: "company",
  updated: "2026-12-09",
  frame: {
    zh: {
      title: "读亚马逊（NASDAQ: AMZN）先抓这三问",
      points: [
        "2026 全年砸 $2,200 亿资本开支、TTM 自由现金流跌至 -$424 亿、长期债 9 个月翻近三倍至 $1,731 亿——这是盲目军备竞赛，还是有 $5,780 亿已签约 RPO 托底的确定性工业建厂？",
        "利润表浮盈 $683.6 亿与藏在资产负债表 AOCI 的 $1,403 亿可转债浮盈，给亚马逊垫了多厚的 Anthropic 影子家底？“既当金主又当算力房东”的戴维斯双杀又在哪？",
        "现价 $255.26 仅 23.9x 2027E 共识 P/E（远低于沃尔玛 38x–43x）：扣掉 Anthropic 税后净值与 AWS 后，市场只给零售+$800 亿广告算了约 10x 营业利润——赔率到底多厚？",
      ],
    },
    en: {
      title: "Read Amazon (NASDAQ: AMZN) through three questions",
      points: [
        "$220B in 2026 cash CapEx, -$42.4B TTM free cash flow, and $173.1B long-term debt—is this reckless spending, or an industrial build-out underwritten by $578B of contracted AWS RPO?",
        "How thick is Amazon's shadow balance sheet across P&L preferred gains ($68.4B) and AOCI convertible gains ($140.3B) in Anthropic—and where does the round-tripping double-whammy lurk?",
        "At $255.26 (23.9x 2027E consensus P/E vs. Walmart's 38x–43x), stripping after-tax Anthropic equity and AWS leaves retail + $80B ads at ~10x EBIT—how asymmetric is the payoff?",
      ],
    },
    ja: {
      title: "アマゾン（NASDAQ: AMZN）を読み解く3つの問い",
      points: [
        "2026年通期の設備投資$2,200億、TTMフリーキャッシュフロー-$424億、長期債務は9カ月で約3倍の$1,731億へ急増――これは無謀な軍拡競争か、それとも$5,780億の契約済みAWS RPOに裏打ちされた確定的なインフラ投資か？",
        "損益計算書の優先株評価益（$683.6億）とバランスシートAOCIに潜む転換社債評価益（$1,403億）は、アマゾンにどれほど厚いAnthropicの「影の自己資本」をもたらしているのか？また「出資者兼クラウド大家」ゆえのダブルパンチはどこに潜むか？",
        "現在株価$255.26は2027EコンセンサスPER 23.9倍（ウォルマートの38〜43倍を大きく下回る）：税引後Anthropic持分とAWSを差し引くと、小売＋$800億広告事業は営業利益の約10倍に過ぎない――この非対称なリスクリワードはどれほど厚いか？",
      ],
    },
    ko: {
      title: "아마존(NASDAQ: AMZN)을 꿰뚫는 3가지 핵심 질문",
      points: [
        "2026년 연간 설비투자(CapEx) $2,200억, TTM 잉여현금흐름(FCF) -$424억, 장기차입금은 9개월 만에 약 3배인 $1,731억으로 급증――이는 무모한 군비 경쟁인가, 아니면 $5,780억의 계약 완료 AWS RPO가 뒷받침하는 확실한 인프라 증설인가?",
        "손익계산서의 우선주 평가이익($683.6억)과 재무상태표 AOCI에 숨겨진 전환사채 평가이익($1,403억)은 아마존에 얼마나 두터운 Anthropic ‘그림자 자본’을 깔아주고 있는가? 동시에 ‘투자자 겸 클라우드 임대인’ 구조의 동반 타격(더블 펀치)은 어디에 도사리고 있는가?",
        "현재 주가 $255.26은 2027E 컨센서스 PER 23.9배(월마트 38~43배 대비 대폭 할인): 세후 Anthropic 지분과 AWS를 제외하면 리테일+$800억 광고 사업은 영업이익 약 10배에 거래되는 셈――이 비대칭 손익비는 얼마나 두터운가?",
      ],
    },
  },
  zh: {
    title: "亚马逊：穿透 $2,200 亿基建迷雾与影子账本",
    stance: "表面是负自由现金流与暴增债务，底层是 $5,780 亿 RPO 工业建厂、$2,300 亿影子家底与 10 倍零售倒挂",
    blurb:
      "基于 2026 Q3 10-Q、12 月 $130 亿可转债及 Anthropic 上市行情：用桑基图全景拆解 $2,019.44 亿七大收入，双轴拆解利润新高与 CapEx 死亡谷，双坐标系揭开沃尔玛 40 倍倒挂，穿透 $4,658 亿广义刚性债租与 Capped Call，锚定 $255.26 给出 SOTP 三情景标尺。",
  },
  en: {
    title: "Amazon: Past the $220B CapEx Fog & Shadow Ledger",
    stance: "Headline FCF is -$42.4B, yet $578B AWS RPO, a $230B Anthropic cushion, and 10x implied retail EBIT create rare asymmetry",
    blurb:
      "Built from Q3 2026 10-Q, Dec $13B convertible notes, and Anthropic's IPO: zero-diff $201.94B revenue Sankey, CapEx-vs-OCF combo, cloud & Walmart dual-benchmark sheet, twin-base flywheel, $465.8B debt/lease bridge, Capped Call vs SBC dilution, round-tripping & FTC Mermaid flow, and SOTP scenarios.",
  },
  ja: {
    title: "アマゾン：$2,200億インフラ投資の霧と「影のバランスシート」を透視する",
    stance: "表面上はFCF赤字と債務急増だが、実態は$5,780億RPOに支えられた工場建設・$2,300億の影の純資産・小売10倍の価格歪み",
    blurb:
      "2026年Q3 10-Q、12月の$130億転換社債、Anthropic上場データに基づき、$2,019.44億の7事業売上サンキー図、最高益とCapExの谷の2軸チャート、クラウド×ウォルマートの二重ベンチマーク、$4,658億の広義債務・リース橋、Capped Call対SBC希薄化、循環取引・FTCリスク連鎖、$255.26基準のSOTP3シナリオを一気通貫で解剖する。",
  },
  ko: {
    title: "아마존: $2,200억 인프라 투자 안개와 그림자 장부 해부",
    stance: "표면은 FCF 적자와 부채 급증이나, 본질은 $5,780억 RPO 기반 인프라 증설·$2,300억 그림자 자산·리테일 10배 역전",
    blurb:
      "2026년 3분기 10-Q, 12월 $130억 전환사채, Anthropic 상장 데이터를 토대로 $2,019.44억 7대 매출 생키 차트, 사상 최대 이익과 CapEx 계곡 복합 차트, 클라우드·월마트 이중 비교 시트, $4,658억 광의 부채·리스 브리지, Capped Call 대 SBC 희석, 순환거래·FTC 리스크 흐름도, $255.26 기준 SOTP 3대 시나리오를 입체적으로 정리했다.",
  },
  chapters: [
    // 1. Core Verdict (thesis)
    {
      id: "verdict",
      released: true,
      layout: "thesis",
      source: "Amazon Q3 2026 Form 10-Q（2026-10-30）、2026-12 可转债公告、Anthropic 上市数据；收盘价截至 2026-12-07",
      zh: {
        title: "一页定调：$2,200 亿建厂、$2,300 亿影子家底与 10 倍零售倒挂",
        audioScript: [
          "欢迎收听亚马逊的深度财报导览。把亚马逊想象成一家同时开了全国电力公司和百万机器人快递超市的超级集团，截至十二月七日收盘二百五十五点二六美元，总市值二点七九万亿美元。很多人被它一年砸出二千二百亿美元资本开支吓退，但屏幕上的核心结论要帮你翻过这三个大误区。",
          "第一个反常识信号是亚马逊藏着全美最厚的影子资产负债表。市场只盯着长期债务九个月暴增到一千七百三十一亿美元，却忽略了它手里持有的大模型独角兽股权和可转债。按对方十一月上市后的估值，扣掉百分之二十三的税负再打八五折，税后净值依然高达约二千三百亿美元，足以把亚马逊七百一十九亿美元的纯金融净负债清零三遍。",
          "第二个信号是这二千二百亿美元资本开支并不是盲目烧钱，而是有单建厂。亚马逊云三季度增速加快到百分之三十九点三，营业利润率高达百分之三十八点六五，手里握着五千七百八十亿美元的已签约未履约云订单，覆盖全年建厂支出的二点六倍。",
          "第三个信号是极其荒诞的估值倒挂：扣掉股权净值并加回净债后，亚马逊核心主业企业价值约二点六三万亿美元。如果单独给云计算二十二倍明年营业利润，剩下的零售、年化八百亿美元广告、会员和卫星业务，打包只卖不到五千亿美元，折合零售和广告仅约十倍营业利润，而单季营业利润比亚马逊低三成的沃尔玛却卖到四十倍左右。"
        ],
        stance: "不是资本开支失控的烧钱陷阱，而是手握 $5,780 亿已签约 RPO 与全美最厚影子资产负债表的 B+ 类双底座复利巨无霸",
        summary:
          "把亚马逊想成一家同时开了“全国电力公司（AWS）”和“百万机器人快递超市（零售+广告）”的超级集团：截至 2026-12-07 收盘 $255.26（全稀释 109.29 亿股，市值 $2.79 万亿），表观 2026E P/E 19.9x 被 Anthropic 浮盈扭曲，真正锚点是 23.9x 2027E 共识 P/E（核心主业隐含 EV 约 $2.63 万亿）。",
        points: [
          {
            judge: "逆向分歧一：亚马逊藏着全美最厚的“影子资产负债表”，净债被覆盖三倍",
            contrast: {
              left: "$2,300 亿",
              leftLabel: "Anthropic 股权税后+15% 折价净值",
              right: "$719 亿",
              rightLabel: "纯金融净负债（含 12 月可转债）",
            },
            anchor:
              "市场盯着长期债 9 个月暴增 $1,075 亿至 $1,731 亿，却忽略了 10-Q 中优先股（$925 亿）与藏在 AOCI 的可转债（$1,462 亿）；Anthropic 11 月上市（市值 ~$1.72 万亿–$1.75 万亿）后税前经济价值达 ~$3,500 亿，按 23% 税负 + 15% 流动性/循环折价后仍值 ~$2,300 亿。",
            so: "净金融负债仅占 TTM OCF（$1,683 亿）的 0.43x，叠加影子股权足以把净债清零三遍。",
          },
          {
            judge: "逆向分歧二：$2,200 亿 CapEx 不是赌博，是有 $5,780 亿 RPO 托底的工业建厂",
            contrast: {
              left: "+39.3% / 38.65%",
              leftLabel: "AWS Q3 增速 / 营业利润率（ARR $1,840 亿）",
              right: "$5,780 亿 RPO",
              rightLabel: "已签约未履约云订单积压（指引 27-28 保持 40%+）",
            },
            anchor:
              "AWS 已连续 6 季加速，Q3 单季营业利润 $177.73 亿贡献全集团 63.3% 营业利润；自研 Trainium3 预售一空，Trainium4 更直接兼容 NVIDIA NVLink Fusion，把“英伟达税”转化为自家毛利护盾。",
            so: "当订单积压覆盖 2.6 倍全年 CapEx，短期 FCF 死亡谷反而是 2028 年折旧爬坡后收割印钞机的门票。",
          },
          {
            judge: "估值倒挂：扣掉 Anthropic 与 AWS，零售+$800 亿广告仅卖 ~10x 营业利润",
            contrast: {
              left: "~10x EBIT",
              leftLabel: "AMZN 零售+广告隐含估值（单季营利 $103 亿）",
              right: "38x–43x P/E",
              rightLabel: "沃尔玛 $1.01 万亿市值（单季营利仅 $77.7 亿）",
            },
            anchor:
              "剔除 Anthropic 税后净值（$2,300 亿）并加回净金融负债（$720 亿），核心主业 EV 约 $2.63 万亿；若单给 AWS 22x 2027E EBIT（$2.13 万亿），剩余零售+广告+Prime+Leo+Zoox 仅合 ~$4,960 亿（约 10x 2027E 零售营业利润）。",
            so: "在 $255.26 买亚马逊，相当于合理价买 AWS，外加打 3 折买一台利润比沃尔玛高 33% 的零售广告印钞机。",
          },
        ],
        footnotes: [
          { id: "1", text: "基础股本 108.13 亿股（2026-10-21 10-Q 封面，对应市值 $2.76 万亿）；Q3 加权稀释股本 109.29 亿股（对应市值 $2.79 万亿）。" },
          { id: "2", text: "组合定性：B+ 类（云基础设施 + 站内广告 + 机器人履约三引擎复利基石，附带低轨卫星 Leo 与无人车 Zoox 免费期权）。" },
        ],
      
        deepDives: [
          {
            "tag": "影子家底与倒挂",
            "prompt": "亚马逊的“$2,300 亿影子家底”和“零售只卖 10 倍倒挂”到底怎么算的？",
            "summary": "核心结论：Anthropic 上市后亚马逊持股税后打折仍值 $2,300 亿（够把净债清零三遍）；把云业务和股权剥出来后，利润比沃尔玛高三成的零售加广告只卖约 10 倍营业利润。",
            "points": [
              {
                "label": "影子家底：Anthropic 股权把净负债盖住三倍",
                "value": "税后折价净值 $2,300 亿 vs. 纯净债 $719 亿",
                "text": "大家盯着长期债涨到 $1,731 亿发慌，却漏掉亚马逊手里藏着估值约 $1.72–$1.75 万亿的 Anthropic 股权（税前值 ~$3,500 亿，扣完税再打 85 折仍值 $2,300 亿）。"
              },
              {
                "label": "零售倒挂：利润比沃尔玛高 33%，估值只有人家零头",
                "value": "隐含零售仅 ~10 倍 EBIT vs. 沃尔玛 38–43 倍 PE",
                "text": "剔除 $2,300 亿股权、加回 $720 亿净债，核心主业企业价值约 $2.63 万亿；单给 AWS 22 倍营利就值 $2.13 万亿，剩下单季赚 $103 亿营利的零售+广告只算了 $4,960 亿。"
              },
              {
                "label": "一眼看穿：花合理价买 AWS，三折白捡零售广告印钞机",
                "value": "现价 $255.26 · 对应 2027 共识 23.9 倍 PE",
                "text": "表观 2026 年 19.9 倍市盈率掺了股权浮盈水分不能直接用，但拆开主业一算，亚马逊反而是科技巨头里少有的低估双引擎。"
              }
            ],
            "more": {
              "buttonLabel": "继续深挖：影子资产与零售倒挂拆解账",
              "title": "亚马逊现价 $255.26 背后的隐形家底",
              "intro": "按全稀释 109.29 亿股（总市值 $2.79 万亿）一步步剥离出最便宜的那块肉：",
              "items": [
                {
                  "label": "Anthropic 股权税后折价净值",
                  "value": "$2,300 亿",
                  "note": "税前经济价值 ~$3,500 亿，按 23% 税率 + 15% 流动性折价保守计入"
                },
                {
                  "label": "纯金融净负债（含 12 月新债）",
                  "value": "$719 亿",
                  "note": "仅占近 12 个月经营现金流 $1,683 亿的 0.43 倍，影子股权可覆盖 3.2 倍"
                },
                {
                  "label": "AWS 云业务单独估价",
                  "value": "$2.13 万亿（22 倍 2027E EBIT）",
                  "note": "Q3 同比加速至 +39.3%，营业利润率 38.65%，已签积压订单 $5,780 亿"
                },
                {
                  "label": "剩余零售+广告+会员隐含价",
                  "value": "~$4,960 亿（约 10 倍 EBIT）",
                  "note": "单季营业利润 $103 亿，远超沃尔玛的 $77.7 亿（沃尔玛市值 $1.01 万亿）"
                }
              ]
            }
          }
        ],
      },
      en: {
        title: "One-Page Verdict: $220B Build-Out, $230B Shadow Cushion & 10x Retail",
        stance: "Not an out-of-control CapEx burn—a Class-B+ twin-base compounder backed by $578B RPO and America's thickest shadow balance sheet",
        summary:
          "Picture a utility running both the nation's cloud power grid (AWS) and a million-robot fulfillment superstore: at $255.26 (Dec 7 close; 10.929B diluted shares; $2.79T cap), headline 19.9x 2026E P/E is distorted by Anthropic gains, leaving 23.9x 2027E consensus P/E ($2.63T implied core EV) as the true anchor.",
        points: [
          {
            judge: "Variant #1: A $230B after-tax Anthropic cushion covers net financial debt 3.2x",
            contrast: {
              left: "$230B",
              leftLabel: "Anthropic stake after 23% tax + 15% haircut",
              right: "$71.9B",
              rightLabel: "Pure net financial debt (incl. Dec convert)",
            },
            anchor:
              "Markets fixate on long-term debt jumping +$107.5B in 9 months to $173.1B while overlooking Q3 book Anthropic holdings ($92.5B preferred + $146.2B AOCI convertibles = $238.7B). Post-Nov IPO (~$1.72T–$1.75T cap), pre-tax economic value sits near $350B, or ~$230B after tax and liquidity/round-tripping discounts.",
            so: "Net financial debt is only 0.43x TTM OCF ($168.3B), and the shadow stake clears it three times over.",
          },
          {
            judge: "Variant #2: $220B CapEx is industrial contracting backed by $578B AWS RPO",
            contrast: {
              left: "+39.3% / 38.65%",
              leftLabel: "AWS Q3 YoY growth / OPM ($184B ARR)",
              right: "$578B RPO",
              rightLabel: "Contracted cloud backlog (40%+ 27–28E guide)",
            },
            anchor:
              "AWS accelerated for 6 straight quarters, generating $17.77B Q3 EBIT (63.3% of group operating profit). Custom Trainium3 is sold out and Trainium4 natively integrates NVIDIA NVLink Fusion, turning the 'NVIDIA tax' into structural margin defense.",
            so: "With contracted backlog covering 2.6x annual CapEx, today's FCF valley is the ticket to 2028 cash harvesting.",
          },
          {
            judge: "Valuation inversion: Retail + $80B ads trades at ~10x EBIT vs. Walmart's 40x P/E",
            contrast: {
              left: "~10x EBIT",
              leftLabel: "Implied AMZN retail+ads ($10.3B Q3 EBIT)",
              right: "38x–43x P/E",
              rightLabel: "Walmart $1.01T cap ($7.77B Q3 EBIT)",
            },
            anchor:
              "Stripping $230B after-tax Anthropic equity and adding $72B net debt leaves $2.63T core EV. Valuing AWS alone at 22x 2027E EBIT ($2.13T) leaves North America/International retail, $80B ads, Prime, Leo, and Zoox priced at ~$496B (~10x 2027E retail EBIT).",
            so: "At $255.26, investors pay a fair price for AWS and get a retail-ad engine earning 33% more than Walmart at a 70% discount.",
          },
        ],
        footnotes: [
          { id: "1", text: "10.813B basic shares (Oct 21, 2026 10-Q cover = $2.76T cap); 10.929B Q3 diluted shares ($2.79T cap)." },
          { id: "2", text: "Portfolio role: Class B+ compounder (Cloud + Ads + Robotics core) with free long-term call options in Amazon Leo and Zoox." },
        ],
      },
      ja: {
        title: "1ページ結論：$2,200億のインフラ建設、$2,300億の影の純資産、小売10倍の価格歪み",
        stance: "制御不能な設備投資の罠ではなく、$5,780億の契約済みRPOと米国最厚級の影のバランスシートを擁するB+級の双発複利巨人",
        summary:
          "アマゾンは「国家級クラウド電力網（AWS）」と「100万台ロボット物流スーパー（小売＋広告）」を同時に経営する超複合企業と捉えるべきだ。2026年12月7日終値$255.26（希薄化後109.29億株、時価総額$2.79兆）において、表面上の2026E PER 19.9倍はAnthropic評価益で歪められており、真のアンカーは2027EコンセンサスPER 23.9倍（中核事業インプライドEV約$2.63兆）にある。",
        points: [
          {
            judge: "逆張り論点①：米国最厚級の「影のバランスシート」が純金融負債を3.2倍カバー",
            contrast: {
              left: "$2,300億",
              leftLabel: "Anthropic持分の税引後＋15%割引純価値",
              right: "$719億",
              rightLabel: "純金融負債（12月転換社債含む）",
            },
            anchor:
              "市場は長期債務が9カ月で+$1,075億急増し$1,731億に達した点に怯えるが、10-Q計上の優先株（$925億）とAOCI計上の転換社債（$1,462億）を見落としている。11月のAnthropic上場（時価総額約$1.72兆〜$1.75兆）後の税引前経済価値は約$3,500億に達し、23%税負担＋15%流動性・循環取引ディスカウントを差し引いても約$2,300億の価値が残る。",
            so: "純金融負債はTTM営業CF（$1,683億）のわずか0.43倍に過ぎず、影の持分で純負債を3回以上完済できる。",
          },
          {
            judge: "逆張り論点②：$2,200億のCapExは賭けではなく、$5,780億RPOに裏打ちされた受注建設",
            contrast: {
              left: "+39.3% / 38.65%",
              leftLabel: "AWS Q3前年比成長率 / 営業利益率（ARR $1,840億）",
              right: "$5,780億 RPO",
              rightLabel: "契約済み未履行クラウド受注残（27-28年40%+見通し）",
            },
            anchor:
              "AWSは6四半期連続で成長加速し、Q3営業利益$177.73億で全社営業利益の63.3%を稼ぎ出した。自社チップTrainium3は完売し、Trainium4はNVIDIA NVLink Fusionにネイティブ対応することで「NVIDIA税」を自社マージンの盾へ転換している。",
            so: "受注残が年間CapExの2.6倍を覆っている以上、足元のFCFの谷は2028年以降の償却一巡後にキャッシュを回収するための入場券である。",
          },
          {
            judge: "バリュエーション逆転：AnthropicとAWSを除くと、小売＋$800億広告は営業利益約10倍",
            contrast: {
              left: "約10倍 EBIT",
              leftLabel: "AMZN小売＋広告の暗黙評価（四半期営業益$103億）",
              right: "38〜43倍 PER",
              rightLabel: "ウォルマート時価総額$1.01兆（四半期営業益$77.7億）",
            },
            anchor:
              "税引後Anthropic持分（$2,300億）を控除し純金融負債（$720億）を加算すると、中核事業のEVは約$2.63兆。AWS単独に2027E EBIT 22倍（$2.13兆）を付与すれば、残る小売＋広告＋Prime＋Leo＋Zooxの評価額はわずか約$4,960億（2027E小売EBITの約10倍）となる。",
            so: "$255.26での投資は、AWSを適正価格で買いながら、ウォルマートより33%多く稼ぐ小売・広告マシンを7割引きで手に入れるのに等しい。",
          },
        ],
        footnotes: [
          { id: "1", text: "基本株式数108.13億株（2026-10-21 10-Q表紙、時価総額$2.76兆）、Q3加重希薄化後株式数109.29億株（時価総額$2.79兆）。" },
          { id: "2", text: "ポートフォリオ位置付け：B+級（クラウド基盤＋サイト内広告＋ロボット物流の三発複利コア、低軌道衛星Leoと自動運転Zooxの無料オプション付帯）。" },
        ],
        deepDives: [
          {
            tag: "影の資産と価格歪み",
            prompt: "アマゾンの「$2,300億の影の純資産」と「小売10倍の価格歪み」はどう計算されているのか？",
            summary: "結論：Anthropic上場後の保有株は税引後・割引後でも$2,300億の価値があり（純負債の3.2倍）、クラウドと持分を切り出すとウォルマートより3割多く稼ぐ小売＋広告が営業利益約10倍で放置されている。",
            points: [
              {
                label: "影の純資産：Anthropic持分が純負債を3倍超カバー",
                value: "税引後割引純価値 $2,300億 vs. 純金融負債 $719億",
                text: "長期債務$1,731億ばかりが注目されるが、時価総額約$1.72〜$1.75兆のAnthropic持分（税引前約$3,500億、23%課税と15%割引後でも$2,300億）が厚いクッションになっている。",
              },
              {
                label: "小売の価格歪み：利益はウォルマート比+33%なのに評価は端数レベル",
                value: "暗黙小売約10倍 EBIT vs. ウォルマート38〜43倍 PER",
                text: "$2,300億持分を引き$720億純負債を足した中核EVは約$2.63兆。AWSを22倍EBIT（$2.13兆）と置くと、四半期$103億を稼ぐ小売＋広告は$4,960億でしか評価されていない。",
              },
              {
                label: "本質の一言：AWSを妥当価格で買い、小売・広告を7割引きで拾う構図",
                value: "現在株価 $255.26・2027Eコンセンサス23.9倍 PER",
                text: "表面上の2026年PER 19.9倍は評価益で歪んでいるため使えないが、事業別に分解すると大手テックの中でも希少な割安双発エンジンが浮かび上がる。",
              },
            ],
            more: {
              buttonLabel: "さらに深掘り：影の資産と小売価格歪みの分解シート",
              title: "アマゾン株価$255.26の裏にある隠れ資産の計算式",
              intro: "希薄化後109.29億株（時価総額$2.79兆）から段階的に最も割安な部位を切り出す：",
              items: [
                {
                  label: "Anthropic持分（税引後・割引後）",
                  value: "$2,300億",
                  note: "税引前経済価値約$3,500億に23%税率＋15%流動性割引を保守適用",
                },
                {
                  label: "純金融負債（12月新債含む）",
                  value: "$719億",
                  note: "TTM営業CF $1,683億のわずか0.43倍、影の持分で3.2倍カバー",
                },
                {
                  label: "AWSクラウド単独評価",
                  value: "$2.13兆（2027E EBIT 22倍）",
                  note: "Q3前年比+39.3%へ加速、営業利益率38.65%、契約済みRPO $5,780億",
                },
                {
                  label: "残余の小売＋広告＋Prime暗黙評価",
                  value: "約$4,960億（EBIT約10倍）",
                  note: "四半期営業益$103億はウォルマートの$77.7億を大きく凌駕（ウォルマート時価総額$1.01兆）",
                },
              ],
            },
          },
        ],
      },
      ko: {
        title: "한 페이지 결론: $2,200억 인프라 증설, $2,300억 그림자 자본, 리테일 10배 역전",
        stance: "통제 불능의 설비투자 함정이 아니라 $5,780억 확정 RPO와 미국 최상위 그림자 재무상태표를 품은 B+급 쌍발 복리 거인",
        summary:
          "아마존은 ‘국가급 클라우드 전력망(AWS)’과 ‘100만 로봇 물류 슈퍼마켓(리테일+광고)’을 동시에 운영하는 초거대 복합기업이다. 2026년 12월 7일 종가 $255.26(희석 109.29억 주, 시가총액 $2.79조) 기준 표면 2026E PER 19.9배는 Anthropic 평가이익으로 왜곡돼 있으며, 진정한 기준점은 2027E 컨센서스 PER 23.9배(핵심 사업 내재 EV 약 $2.63조)다.",
        points: [
          {
            judge: "역발상 논점①: 미국 최두터운 ‘그림자 재무상태표’가 순금융부채를 3.2배 커버",
            contrast: {
              left: "$2,300억",
              leftLabel: "Anthropic 지분 세후+15% 할인 순가치",
              right: "$719억",
              rightLabel: "순금융부채(12월 전환사채 포함)",
            },
            anchor:
              "시장은 장기차입금이 9개월 만에 +$1,075억 급증해 $1,731억에 달한 점만 보지만, 10-Q 장부상 우선주($925억)와 AOCI에 숨겨진 전환사채($1,462억)를 간과한다. 11월 Anthropic 상장(시총 약 $1.72조~$1.75조) 이후 세전 경제가치는 약 $3,500억이며, 23% 세금과 15% 유동성·순환거래 할인을 적용해도 약 $2,300억에 달한다.",
            so: "순금융부채는 TTM 영업현금흐름($1,683억)의 0.43배에 불과하며, 그림자 지분만으로 순부채를 3번 이상 갚고도 남는다.",
          },
          {
            judge: "역발상 논점②: $2,200억 CapEx는 도박이 아닌 $5,780억 RPO 기반 수주형 증설",
            contrast: {
              left: "+39.3% / 38.65%",
              leftLabel: "AWS 3분기 성장률 / 영업이익률(ARR $1,840억)",
              right: "$5,780억 RPO",
              rightLabel: "계약 완료 미이행 클라우드 수주잔고(27-28년 40%+ 가이던스)",
            },
            anchor:
              "AWS는 6개 분기 연속 성장 가속을 기록하며 3분기 영업이익 $177.73억으로 전사 영업이익의 63.3%를 책임졌다. 자체 칩 Trainium3는 완판됐고 Trainium4는 NVIDIA NVLink Fusion을 기본 지원해 ‘엔비디아 세금’을 자체 마진 방패로 전환했다.",
            so: "수주잔고가 연간 CapEx의 2.6배를 덮고 있는 만큼, 단기 FCF 계곡은 2028년 감가상각 정점 통과 후 현금 수확기에 진입하기 위한 입장권이다.",
          },
          {
            judge: "밸류에이션 역전: Anthropic과 AWS를 떼어내면 리테일+$800억 광고는 EBIT 약 10배",
            contrast: {
              left: "약 10배 EBIT",
              leftLabel: "AMZN 리테일+광고 내재 가치(분기 영업익 $103억)",
              right: "38~43배 PER",
              rightLabel: "월마트 시총 $1.01조(분기 영업익 $77.7억)",
            },
            anchor:
              "세후 Anthropic 지분($2,300억)을 차감하고 순금융부채($720억)를 더하면 핵심 사업 EV는 약 $2.63조다. AWS에만 2027E EBIT 22배($2.13조)를 부여하면 나머지 리테일+광고+Prime+Leo+Zoox의 내재 가치는 약 $4,960억(2027E 리테일 EBIT 약 10배)에 불과하다.",
            so: "$255.26에 아마존을 매수하는 것은 AWS를 적정가에 사고, 월마트보다 이익이 33% 많은 리테일·광고 엔진을 70% 할인해 덤으로 얻는 셈이다.",
          },
        ],
        footnotes: [
          { id: "1", text: "기본 주식수 108.13억 주(2026-10-21 10-Q 표지, 시총 $2.76조), 3분기 가중 희석 주식수 109.29억 주(시총 $2.79조)." },
          { id: "2", text: "포트폴리오 성격: B+급 복리 핵심주(클라우드+광고+로봇 풀필먼트 3대 엔진, 저궤도 위성 Leo 및 로보택시 Zoox 무료 콜옵션 포함)." },
        ],
        deepDives: [
          {
            tag: "그림자 자산과 역전",
            prompt: "아마존의 ‘$2,300억 그림자 자산’과 ‘리테일 10배 저평가’는 어떻게 계산되나?",
            summary: "핵심 결론: Anthropic 상장 후 보유 지분은 세후·할인 적용 시에도 $2,300억(순부채의 3.2배)이며, 클라우드와 지분을 떼어내면 월마트보다 이익이 33% 많은 리테일+광고가 영업이익 약 10배에 거래되고 있다.",
            points: [
              {
                label: "그림자 자산: Anthropic 지분이 순부채를 3배 넘게 방어",
                value: "세후 할인 순가치 $2,300억 vs. 순금융부채 $719억",
                text: "시장은 장기차입금 $1,731억 급증에만 불안해하지만, 시총 약 $1.72~$1.75조 규모의 Anthropic 지분(세전 약 $3,500억, 세금 23%+할인 15% 후 $2,300억)이 든든한 안전판을 제공한다.",
              },
              {
                label: "리테일 역전: 이익은 월마트보다 +33% 높은데 밸류는 반토막 이하",
                value: "내재 리테일 약 10배 EBIT vs. 월마트 38~43배 PER",
                text: "$2,300억 지분을 빼고 $720억 순부채를 더한 핵심 EV는 약 $2.63조. AWS에 22배 EBIT($2.13조)를 매기면 분기 영업이익 $103억을 내는 리테일+광고는 $4,960억에 불과하다.",
              },
              {
                label: "한눈에 정리: AWS는 제값, 리테일·광고 현금창출기는 70% 할인",
                value: "현재가 $255.26 · 2027E 컨센서스 23.9배 PER",
                text: "표면 2026년 PER 19.9배는 지분 평가이익이 섞여 그대로 쓸 수 없지만, 본업을 분해해 보면 빅테크 중 드문 저평가 쌍발 엔진이다.",
              },
            ],
            more: {
              buttonLabel: "더 깊이 보기: 그림자 자산과 리테일 역전 분해표",
              title: "아마존 주가 $255.26 뒤에 숨은 내재 가치 분해",
              intro: "희석 109.29억 주(시가총액 $2.79조) 기준으로 가장 저평가된 구간을 단계별로 도출:",
              items: [
                {
                  label: "Anthropic 지분(세후·할인 적용)",
                  value: "$2,300억",
                  note: "세전 경제가치 약 $3,500억에 세율 23%+유동성 할인 15% 보수적 적용",
                },
                {
                  label: "순금융부채(12월 신규 전환사채 포함)",
                  value: "$719억",
                  note: "TTM 영업현금흐름 $1,683억의 0.43배, 그림자 지분으로 3.2배 커버",
                },
                {
                  label: "AWS 클라우드 단독 평가",
                  value: "$2.13조(2027E EBIT 22배)",
                  note: "3분기 YoY +39.3% 가속, 영업이익률 38.65%, 계약 수주잔고 $5,780억",
                },
                {
                  label: "잔여 리테일+광고+Prime 내재 가치",
                  value: "약 $4,960억(EBIT 약 10배)",
                  note: "분기 영업이익 $103억으로 월마트($77.7억, 시총 $1.01조)를 크게 상회",
                },
              ],
            },
          },
        ],
      },
    },

    // 2. Zero-Diff 2026 Q3 Revenue & Profit Flow (sankey)
    {
      id: "segments",
      released: true,
      layout: "sankey",
      source: "Amazon.com, Inc. Form 10-Q for Q3 2026（截至 2026-09-30，三大分部与七大产品双口径差额均为 0.00）",
      zh: {
        title: "全景账本：2026 Q3 $2,019.44 亿收入与营业利润全景流向",
        audioScript: [
          "看着屏幕上这张三季度收入与利润全景流向图，你会立刻明白为什么把亚马逊当成普通电商看已经彻底过时。二零二六年三季度，亚马逊七大业务精准汇入二千零一十九点四四亿美元净销售额，同比增长百分之十二。",
          "拆开左边六条收入溪流，线上自营零售虽然还有六百八十四点七亿美元，但只增长百分之二，它的真正作用是引流底座；真正驱动盈利爆发的是第三方卖家服务、云计算、数字广告和会员订阅这四大高杠杆服务，合计占比已经突破百分之六十三点三。",
          "流向最右侧的利润端更震撼：三季度合并营业利润创历史新高达到二百八十点七六亿美元，营业利润率升至百分之十三点九。其中亚马逊云只用了不到两成三的营收，就扛起了全集团百分之六十三点三的营业利润，单季赚走一百七十七点七三亿美元，前九个月云利润已经超过去年全年。",
          "而北美和国际零售加上年化近八百亿美元的高毛利数字广告，单季也贡献了一百零三亿美元营业利润，双引擎同时发力的格局已经完全成型。"
        ],
        stance: "服务类收入占比已突破 63.3%，AWS 用 22.8% 的营收扛起了全集团 63.3% 的营业利润",
        summary:
          "把亚马逊财报当纯电商看已经彻底过时：2026 Q3 七大业务精确汇入 $2,019.44 亿 净销售额（+12%，差额 0.00），其中 3P 卖家、AWS、广告与订阅四大高杠杆服务占比达 63.3%，推升单季合并营业利润创历史新高至 $280.76 亿（OPM 13.90%）。",
        sankey: {
          caption: "2026 Q3 亚马逊七大产品收入 → 合并净销售额 → 营业利润 / 费用全景桑基流向（单位：百万美元）",
          nodes: [
            { id: "online", label: "1P 线上自营", value: 68470, display: "$684.7 亿", sublabel: "33.9% · +2%（总额法流量底座）", column: 0, tone: "neutral" },
            { id: "tp", label: "3P 卖家服务", value: 46492, display: "$464.9 亿", sublabel: "23.0% · +9%（净额法佣金+FBA）", column: 0, tone: "core" },
            { id: "aws", label: "AWS 云计算", value: 45984, display: "$459.8 亿", sublabel: "22.8% · +39.3% · 营利率 38.65%", column: 0, tone: "profit" },
            { id: "ads", label: "数字广告", value: 19637, display: "$196.4 亿", sublabel: "9.7% · 年化 ~$800 亿（估 55%+ OPM）", column: 0, tone: "profit" },
            { id: "sub", label: "Prime 订阅", value: 14006, display: "$140.1 亿", sublabel: "6.9% · +11% · 高粘性会员锁客", column: 0, tone: "core" },
            { id: "phys", label: "实体店及其他", value: 7355, display: "$73.6 亿", sublabel: "3.6% · Whole Foods $57.1 亿 + 其他 $16.5 亿", column: 0, tone: "neutral" },
            { id: "rev", label: "合并净销售额", value: 201944, display: "$2,019.4 亿", sublabel: "+12% 同比 · 全口径核对", column: 1, tone: "core" },
            { id: "op", label: "合并营业利润", value: 28076, display: "$280.8 亿", sublabel: "OPM 13.90% · AWS 占 63.3%", column: 2, tone: "profit" },
            { id: "cogs", label: "营业成本", value: 94573, display: "$945.7 亿", sublabel: "46.83%", column: 2, tone: "cost" },
            { id: "tech", label: "技术与基建", value: 34814, display: "$348.1 亿", sublabel: "17.24%（含 AI/服务器折旧）", column: 2, tone: "cost" },
            { id: "fulfill", label: "履约与营销管理", value: 44481, display: "$444.8 亿", sublabel: "履约 $300 亿 + 营销/G&A/其他 $145 亿", column: 2, tone: "cost" },
          ],
          links: [
            { from: "online", to: "rev", value: 68470, tone: "neutral" },
            { from: "tp", to: "rev", value: 46492, tone: "core" },
            { from: "aws", to: "rev", value: 45984, tone: "profit" },
            { from: "ads", to: "rev", value: 19637, tone: "profit" },
            { from: "sub", to: "rev", value: 14006, tone: "core" },
            { from: "phys", to: "rev", value: 7355, tone: "neutral" },
            { from: "rev", to: "op", value: 28076, tone: "profit" },
            { from: "rev", to: "cogs", value: 94573, tone: "cost" },
            { from: "rev", to: "tech", value: 34814, tone: "cost" },
            { from: "rev", to: "fulfill", value: 44481, tone: "cost" },
          ],
          callout: {
            title: "三大报告分部相加与总营收完全吻合",
            body: "2026 Q3 北美营收 $1,128.52 亿（+6%，营利 $87.23 亿 / OPM 7.73%）+ 国际 $431.08 亿（+5%，营利 $15.8 亿 / OPM 3.67%）+ AWS $459.84 亿（+39.3%，营利 $177.73 亿 / OPM 38.65%）= $2,019.44 亿 营收与 $280.76 亿 营业利润。AWS 9M 营业利润 $485.55 亿已超 2025 全年（$456 亿）。",
            tone: "tip",
          },
        },
        appendix: {
          title: "展开核对：2026 9M 三大分部与合并利润表逐项核对明细（亿美元）",
          intro: "依据 2026 Q3 Form 10-Q，三大分部与合并利润表从营收至净利润逐项严丝合缝核对：",
          items: [
            { label: "9M 2026 三大分部营收", value: "$5,840.69 亿", note: "北美 $3,331.72 亿 (57.04%) + 国际 $1,250.94 亿 (21.42%) + AWS $1,258.03 亿 (21.54%)，差额 0.00" },
            { label: "9M 2026 三大分部营业利润", value: "$793.89 亿 (13.59%)", note: "北美 $261.13 亿 (7.84%) + 国际 $47.21 亿 (3.77%) + AWS $485.55 亿 (38.60%，占 61.16%)" },
            { label: "Q3 营业利润 → 净利润", value: "$206.85 亿 ($1.89/股)", note: "OP $280.76 亿 + 利息收入 $11.87 亿 − 利息费用 $16.91 亿 − 其他净损 $7.03 亿 = EBT $268.69 亿；减税 $61.8 亿 (23%) − 权益法 $400 万 = $206.85 亿" },
            { label: "9M 营业利润 → 净利润", value: "$1,135.89 亿 (含浮盈)", note: "OP $793.89 亿 + 利息净额 -$1.88 亿 + 其他净收益 $683.59 亿（含 $628.53 亿 Anthropic 优先股浮盈）= EBT $1,475.6 亿；减税 $339.39 亿 − 权益法 $3,200 万 = $1,135.89 亿" },
          ],
        },
        footnotes: [
          { id: "1", text: "履约与营销管理合计 $444.81 亿 = 履约 $299.97 亿 + 营销 $116.49 亿 + G&A $27.01 亿 + 其他营业费用净额 $1.34 亿；加 COGS $945.73 亿 与技术 $348.14 亿 = $1,738.68 亿 总费用。" },
          { id: "2", text: "服务类收入占比 = 1 − (1P 线上自营 33.91% + 实体店 2.83%) = 63.27%。" },
        ],
      },
      en: {
        title: "Zero-Diff Ledger: Q3 2026 $201.94B Revenue & EBIT Flow",
        stance: "Services now exceed 63.3% of revenue, and AWS delivers 63.3% of group operating profit on just 22.8% of sales",
        summary:
          "Treating Amazon as a pure retailer is obsolete: all seven Q3 2026 lines reconcile with 0.00 residual to $201,944M net sales (+12% YoY), with high-leverage services (3P, AWS, Ads, Subscriptions) driving record consolidated EBIT of $28,076M (13.90% OPM).",
        sankey: {
          caption: "Q3 2026 Amazon Product Categories → Consolidated Revenue → Operating Profit & Expense Breakdown ($M)",
          nodes: [
            { id: "online", label: "1P Online Stores", value: 68470, display: "$68.47B", sublabel: "33.9% · +2% (Gross traffic base)", column: 0, tone: "neutral" },
            { id: "tp", label: "3P Seller Services", value: 46492, display: "$46.49B", sublabel: "23.0% · +9% (Net fees + FBA)", column: 0, tone: "core" },
            { id: "aws", label: "AWS Cloud & AI", value: 45984, display: "$45.98B", sublabel: "22.8% · +39.3% · 38.65% OPM", column: 0, tone: "profit" },
            { id: "ads", label: "Advertising", value: 19637, display: "$19.64B", sublabel: "9.7% · ~$80B run-rate (~55%+ OPM)", column: 0, tone: "profit" },
            { id: "sub", label: "Subscriptions", value: 14006, display: "$14.01B", sublabel: "6.9% · +11% · Prime lock-in", column: 0, tone: "core" },
            { id: "phys", label: "Physical & Other", value: 7355, display: "$7.36B", sublabel: "3.6% · Whole Foods $5.71B + Other $1.65B", column: 0, tone: "neutral" },
            { id: "rev", label: "Total Net Sales", value: 201944, display: "$201.94B", sublabel: "+12% YoY · 0.00 diff", column: 1, tone: "core" },
            { id: "op", label: "Operating Income", value: 28076, display: "$28.08B", sublabel: "13.90% OPM · AWS 63.3% share", column: 2, tone: "profit" },
            { id: "cogs", label: "Cost of Sales", value: 94573, display: "$94.57B", sublabel: "46.83%", column: 2, tone: "cost" },
            { id: "tech", label: "Tech & Infra", value: 34814, display: "$34.81B", sublabel: "17.24% (AI & server D&A)", column: 2, tone: "cost" },
            { id: "fulfill", label: "Fulfillment & SG&A", value: 44481, display: "$44.48B", sublabel: "Fulfillment $30.0B + S&M/G&A $14.5B", column: 2, tone: "cost" },
          ],
          links: [
            { from: "online", to: "rev", value: 68470, tone: "neutral" },
            { from: "tp", to: "rev", value: 46492, tone: "core" },
            { from: "aws", to: "rev", value: 45984, tone: "profit" },
            { from: "ads", to: "rev", value: 19637, tone: "profit" },
            { from: "sub", to: "rev", value: 14006, tone: "core" },
            { from: "phys", to: "rev", value: 7355, tone: "neutral" },
            { from: "rev", to: "op", value: 28076, tone: "profit" },
            { from: "rev", to: "cogs", value: 94573, tone: "cost" },
            { from: "rev", to: "tech", value: 34814, tone: "cost" },
            { from: "rev", to: "fulfill", value: 44481, tone: "cost" },
          ],
          callout: {
            title: "Three Reporting Segments Also Reconcile to 0.00",
            body: "Q3 2026 North America $112,852M (+6%, EBIT $8,723M / 7.73% OPM) + International $43,108M (+5%, EBIT $1,580M / 3.67% OPM) + AWS $45,984M (+39.3%, EBIT $17,773M / 38.65% OPM) = $201,944M sales and $28,076M EBIT. 9M AWS EBIT ($48.56B) already beat full-year 2025 ($45.6B).",
            tone: "tip",
          },
        },
        appendix: {
          title: "Reconciliation: 9M 2026 Segments & Consolidated P&L ($M)",
          intro: "Every line from Q3 2026 Form 10-Q ties with zero residual:",
          items: [
            { label: "9M 2026 Segment Revenue", value: "$584,069M", note: "NA $333,172M (57.04%) + Intl $125,094M (21.42%) + AWS $125,803M (21.54%); 0.00 diff" },
            { label: "9M 2026 Segment EBIT", value: "$79,389M (13.59%)", note: "NA $26,113M (7.84%) + Intl $4,721M (3.77%) + AWS $48,555M (38.60%, 61.16% of total)" },
            { label: "Q3 EBIT → Net Income", value: "$20,685M ($1.89/sh)", note: "EBIT $28,076M + Int Inc $1,187M − Int Exp $1,691M − Other $703M = EBT $26,869M; Tax $6,180M (23%) − Equity $4M = $20,685M" },
            { label: "9M EBIT → Net Income", value: "$113,589M (incl. gains)", note: "EBIT $79,389M − Net Int $188M + Other $68,359M (incl. $62,853M Anthropic pref gain) = EBT $147,560M; Tax $33,939M − Equity $32M = $113,589M" },
          ],
        },
        footnotes: [
          { id: "1", text: "Fulfillment & SG&A ($44,481M) = Fulfillment $29,997M + S&M $11,649M + G&A $2,701M + Other opex $134M; total OpEx = $173,868M." },
          { id: "2", text: "Service mix = 1 − (Online stores 33.91% + Physical stores 2.83%) = 63.27%." },
        ],
      },
      ja: {
        title: "完全突合台帳：2026年Q3 売上$2,019.44億と営業利益の全貌フロー",
        stance: "サービス売上比率は63.3%を突破し、AWSがわずか22.8%の売上で全社営業利益の63.3%を牽引",
        summary:
          "アマゾンを純粋なEC企業と見なす視点はすでに時代遅れだ。2026年Q3の7事業は誤差0.00で連結純売上高$2,019.44億（前年比+12%）に合致し、3Pセラー・AWS・広告・サブスクリプションの4大高レバレッジサービスが63.3%を占め、連結営業利益を過去最高の$280.76億（営業利益率13.90%）へ押し上げた。",
        sankey: {
          caption: "2026年Q3 アマゾン7事業売上 → 連結純売上高 → 営業利益・費用フロー（単位：百万ドル）",
          nodes: [
            { id: "online", label: "1P 直販オンライン", value: 68470, display: "$684.7億", sublabel: "33.9%・+2%（総額計上の集客基盤）", column: 0, tone: "neutral" },
            { id: "tp", label: "3P セラーサービス", value: 46492, display: "$464.9億", sublabel: "23.0%・+9%（純額計上・手数料＋FBA）", column: 0, tone: "core" },
            { id: "aws", label: "AWS クラウド＆AI", value: 45984, display: "$459.8億", sublabel: "22.8%・+39.3%・営業利益率38.65%", column: 0, tone: "profit" },
            { id: "ads", label: "デジタル広告", value: 19637, display: "$196.4億", sublabel: "9.7%・年率約$800億（推定OPM 55%+）", column: 0, tone: "profit" },
            { id: "sub", label: "Prime サブスク", value: 14006, display: "$140.1億", sublabel: "6.9%・+11%・高継続会員ロックイン", column: 0, tone: "core" },
            { id: "phys", label: "実店舗・その他", value: 7355, display: "$73.6億", sublabel: "3.6%・Whole Foods $57.1億＋その他$16.5億", column: 0, tone: "neutral" },
            { id: "rev", label: "連結純売上高", value: 201944, display: "$2,019.4億", sublabel: "前年比+12%・完全突合", column: 1, tone: "core" },
            { id: "op", label: "連結営業利益", value: 28076, display: "$280.8億", sublabel: "OPM 13.90%・AWS構成比63.3%", column: 2, tone: "profit" },
            { id: "cogs", label: "売上原価", value: 94573, display: "$945.7億", sublabel: "46.83%", column: 2, tone: "cost" },
            { id: "tech", label: "技術・インフラ費", value: 34814, display: "$348.1億", sublabel: "17.24%（AI・サーバー償却含む）", column: 2, tone: "cost" },
            { id: "fulfill", label: "物流・販管費等", value: 44481, display: "$444.8億", sublabel: "物流$300億＋マーケ/一般管理$145億", column: 2, tone: "cost" },
          ],
          links: [
            { from: "online", to: "rev", value: 68470, tone: "neutral" },
            { from: "tp", to: "rev", value: 46492, tone: "core" },
            { from: "aws", to: "rev", value: 45984, tone: "profit" },
            { from: "ads", to: "rev", value: 19637, tone: "profit" },
            { from: "sub", to: "rev", value: 14006, tone: "core" },
            { from: "phys", to: "rev", value: 7355, tone: "neutral" },
            { from: "rev", to: "op", value: 28076, tone: "profit" },
            { from: "rev", to: "cogs", value: 94573, tone: "cost" },
            { from: "rev", to: "tech", value: 34814, tone: "cost" },
            { from: "rev", to: "fulfill", value: 44481, tone: "cost" },
          ],
          callout: {
            title: "3報告セグメント合算も連結数値と完全一致",
            body: "2026年Q3は北米$1,128.52億（+6%、営業益$87.23億／OPM 7.73%）＋国際$431.08億（+5%、営業益$15.8億／OPM 3.67%）＋AWS $459.84億（+39.3%、営業益$177.73億／OPM 38.65%）＝売上$2,019.44億・営業利益$280.76億。AWSの9M営業利益$485.55億はすでに2025年通期（$456億）を超過した。",
            tone: "tip",
          },
        },
        appendix: {
          title: "詳細突合：2026年9M 3セグメント・連結損益計算書の完全明細",
          intro: "2026年Q3 Form 10-Qに基づき、売上から純利益まで誤差0.00で突合：",
          items: [
            { label: "9M 2026 3セグメント売上", value: "$5,840.69億", note: "北米$3,331.72億（57.04%）＋国際$1,250.94億（21.42%）＋AWS $1,258.03億（21.54%）、差額0.00" },
            { label: "9M 2026 3セグメント営業利益", value: "$793.89億（13.59%）", note: "北米$261.13億（7.84%）＋国際$47.21億（3.77%）＋AWS $485.55億（38.60%、全社比61.16%）" },
            { label: "Q3 営業利益 → 純利益", value: "$206.85億（$1.89/株）", note: "営業益$280.76億＋受取利息$11.87億−支払利息$16.91億−その他純損$7.03億＝税引前$268.69億；税金$61.8億（23%）−持分法$400万＝$206.85億" },
            { label: "9M 営業利益 → 純利益", value: "$1,135.89億（評価益含む）", note: "営業益$793.89億−純利息$1.88億＋その他純益$683.59億（Anthropic優先株評価益$628.53億含む）＝税引前$1,475.6億；税金$339.39億−持分法$3,200万＝$1,135.89億" },
          ],
        },
        footnotes: [
          { id: "1", text: "物流・販管費等$444.81億＝物流$299.97億＋マーケ$116.49億＋一般管理$27.01億＋その他営業費$1.34億；COGS $945.73億と技術$348.14億を加えた総営業費用は$1,738.68億。" },
          { id: "2", text: "サービス売上比率＝1 −（1P直販33.91%＋実店舗2.83%）＝63.27%。" },
        ],
      },
      ko: {
        title: "무오차 장부: 2026년 3분기 매출 $2,019.44억 및 영업이익 흐름",
        stance: "서비스 매출 비중이 63.3%를 돌파했으며, AWS는 22.8%의 매출로 전사 영업이익의 63.3%를 창출",
        summary:
          "아마존을 단순 이커머스로 보는 시각은 완전히 구식이다. 2026년 3분기 7대 사업부는 오차 0.00으로 연결 순매출 $2,019.44억(+12% YoY)에 합산되며, 3P 셀러·AWS·광고·구독 등 4대 고레버리지 서비스가 63.3%를 차지해 분기 연결 영업이익을 사상 최대인 $280.76억(OPM 13.90%)으로 끌어올렸다.",
        sankey: {
          caption: "2026년 3분기 아마존 7대 사업 매출 → 연결 순매출 → 영업이익·비용 생키 흐름도(단위: 백만 달러)",
          nodes: [
            { id: "online", label: "1P 온라인 직매입", value: 68470, display: "$684.7억", sublabel: "33.9% · +2%(총액법 트래픽 기반)", column: 0, tone: "neutral" },
            { id: "tp", label: "3P 셀러 서비스", value: 46492, display: "$464.9억", sublabel: "23.0% · +9%(순액법 수수료+FBA)", column: 0, tone: "core" },
            { id: "aws", label: "AWS 클라우드·AI", value: 45984, display: "$459.8억", sublabel: "22.8% · +39.3% · OPM 38.65%", column: 0, tone: "profit" },
            { id: "ads", label: "디지털 광고", value: 19637, display: "$196.4억", sublabel: "9.7% · 연환산 약 $800억(추정 OPM 55%+)", column: 0, tone: "profit" },
            { id: "sub", label: "Prime 구독", value: 14006, display: "$140.1억", sublabel: "6.9% · +11% · 고충성 멤버십 락인", column: 0, tone: "core" },
            { id: "phys", label: "오프라인·기타", value: 7355, display: "$73.6억", sublabel: "3.6% · Whole Foods $57.1억+기타 $16.5억", column: 0, tone: "neutral" },
            { id: "rev", label: "연결 순매출", value: 201944, display: "$2,019.4억", sublabel: "+12% YoY · 전 항목 일치", column: 1, tone: "core" },
            { id: "op", label: "연결 영업이익", value: 28076, display: "$280.8억", sublabel: "OPM 13.90% · AWS 비중 63.3%", column: 2, tone: "profit" },
            { id: "cogs", label: "매출원가", value: 94573, display: "$945.7억", sublabel: "46.83%", column: 2, tone: "cost" },
            { id: "tech", label: "기술·인프라비", value: 34814, display: "$348.1억", sublabel: "17.24%(AI·서버 감가상각 포함)", column: 2, tone: "cost" },
            { id: "fulfill", label: "풀필먼트·판관비", value: 44481, display: "$444.8억", sublabel: "풀필먼트 $300억+마케팅/관리 $145억", column: 2, tone: "cost" },
          ],
          links: [
            { from: "online", to: "rev", value: 68470, tone: "neutral" },
            { from: "tp", to: "rev", value: 46492, tone: "core" },
            { from: "aws", to: "rev", value: 45984, tone: "profit" },
            { from: "ads", to: "rev", value: 19637, tone: "profit" },
            { from: "sub", to: "rev", value: 14006, tone: "core" },
            { from: "phys", to: "rev", value: 7355, tone: "neutral" },
            { from: "rev", to: "op", value: 28076, tone: "profit" },
            { from: "rev", to: "cogs", value: 94573, tone: "cost" },
            { from: "rev", to: "tech", value: 34814, tone: "cost" },
            { from: "rev", to: "fulfill", value: 44481, tone: "cost" },
          ],
          callout: {
            title: "3대 보고 부문 합계도 연결 실적과 0.00 오차로 일치",
            body: "2026년 3분기 북미 $1,128.52억(+6%, 영업익 $87.23억 / OPM 7.73%) + 해외 $431.08억(+5%, 영업익 $15.8억 / OPM 3.67%) + AWS $459.84억(+39.3%, 영업익 $177.73억 / OPM 38.65%) = 매출 $2,019.44억, 영업이익 $280.76억. AWS 9개월 누적 영업이익($485.55억)은 이미 2025년 연간($456억)을 넘어섰다.",
            tone: "tip",
          },
        },
        appendix: {
          title: "상세 검증: 2026년 9개월 누적 3대 부문 및 연결 손익계산서 내역",
          intro: "2026년 3분기 Form 10-Q 기준 매출부터 순이익까지 무오차 대조:",
          items: [
            { label: "9M 2026 3대 부문 매출", value: "$5,840.69억", note: "북미 $3,331.72억(57.04%) + 해외 $1,250.94억(21.42%) + AWS $1,258.03억(21.54%), 오차 0.00" },
            { label: "9M 2026 3대 부문 영업이익", value: "$793.89억(13.59%)", note: "북미 $261.13억(7.84%) + 해외 $47.21억(3.77%) + AWS $485.55억(38.60%, 비중 61.16%)" },
            { label: "3분기 영업이익 → 순이익", value: "$206.85억($1.89/주)", note: "영업익 $280.76억 + 이자수익 $11.87억 − 이자비용 $16.91억 − 기타순손 $7.03억 = 세전익 $268.69억; 법인세 $61.8억(23%) − 지분법 $400만 = $206.85억" },
            { label: "9개월 영업이익 → 순이익", value: "$1,135.89억(평가익 포함)", note: "영업익 $793.89억 − 순이자 $1.88억 + 기타순익 $683.59억(Anthropic 우선주 평가익 $628.53억 포함) = 세전익 $1,475.6억; 법인세 $339.39억 − 지분법 $3,200만 = $1,135.89억" },
          ],
        },
        footnotes: [
          { id: "1", text: "풀필먼트·판관비 $444.81억 = 풀필먼트 $299.97억 + 마케팅 $116.49억 + 일반관리 $27.01억 + 기타영업비용 $1.34억; 매출원가 $945.73억 및 기술비 $348.14억 합산 총영업비용 $1,738.68억." },
          { id: "2", text: "서비스 매출 비중 = 1 − (1P 온라인 33.91% + 오프라인 2.83%) = 63.27%." },
        ],
      },
    },

    // 3. Quarterly CapEx vs OCF Combo (chart: combo)
    {
      id: "capex-valley",
      released: true,
      layout: "chart",
      chart: "combo",
      source: "Amazon Q1 / Q2 / Q3 2026 Form 10-Q 现金流量表与 Q4 官方指引（Gross CapEx 三季加总差额 0.00）",
      zh: {
        title: "冰火两重天：利润率三连跳 vs. $1,757 亿 CapEx 砸出 FCF 深坑",
        audioScript: [
          "这一章屏幕上呈现的是亚马逊最极端的冰火两重天。利润表这边火热无比，营业利润率连续三个季度从百分之十三点一四跳到百分之十三点六九，再到三季度的百分之十三点九，全线创历史新高。",
          "可一翻到现金流量表，画风瞬间结冰。前三季度亚马逊经营现金流高达一千一百三十八点四亿美元，过去十二个月更是有一千六百八十三亿美元，但柱状图里的资本开支狂飙超过九成，单三季度就砸了七百七十二点六亿美元，前九个月合计一千七百五十七亿美元，全年净资本开支指引高达二千二百亿美元。",
          "这相当于每赚一块钱经营现金流，还要再掏八毛钱去建新数据中心，直接把过去十二个月的自由现金流从去年的正一百四十八亿美元，一路砸成了负四百二十四亿美元的深谷。",
          "更要留意折旧的滞后效应：公司把人工智能服务器的折旧年限从六年缩回五年，今年折旧约八百亿美元，到二零二七和二零二八年，年度折旧会跃升到一千一百五十亿到一千四百亿美元。短期自由现金流深坑是必经的门票，关键要看云订单兑现能不能跑赢折旧爬坡。"
        ],
        stance: "利润表全线创历史新高（OPM 13.90%），现金流却因单季 $772.6 亿算力建厂跌入 -$424 亿 TTM FCF 死亡谷",
        summary:
          "想象一家生意爆棚的工厂，每赚 1 块钱现金流（OCF），还要再借 8 毛钱建新厂房：2026 前三季度亚马逊经营现金流高达 $1,138.4 亿（TTM $1,683 亿），但总资本开支狂飙 +90.3% 至 $1,756.7 亿（全年净 CapEx 指引 $2,200 亿），直接把 TTM 自由现金流从去年 +$148 亿砸成 -$424 亿。",
        comboChart: {
          caption: "2026 Q1–Q3 亚马逊单季总资本开支（柱状，亿美元）vs. 单季经营现金流 OCF（折线，亿美元）",
          categories: ["2026 Q1", "2026 Q2", "2026 Q3"],
          barName: "单季总资本开支 Gross CapEx",
          barValues: [442.0, 542.1, 772.6],
          barSuffix: " 亿美元",
          lineName: "单季经营现金流 OCF",
          lineValues: [260.3, 453.9, 424.2],
          lineSuffix: " 亿美元",
        },
        appendix: {
          title: "展开核对：2026 Q1–Q4E 盈利加速、折旧爬坡与 FCF 死亡谷全表",
          intro: "单季 Gross CapEx（44,203 + 54,208 + 77,259 = $1,756.7 亿）与 OCF（26,032 + 45,387 + 42,422 = $1,138.41 亿）均与前 9 个月累计严丝合缝：",
          items: [
            { label: "2026 Q1 → Q3 合并营收", value: "$1,815 → $2,006 → $2,019 亿", note: "9M 合计 $5,840.7 亿；Q4 官方指引 $2,400–$2,470 亿（+12%–16%）" },
            { label: "2026 Q1 → Q3 营业利润 / OPM", value: "13.14% → 13.69% → 13.90%", note: "Q1 $238.5 亿 → Q2 $274.6 亿 → Q3 $280.8 亿；Q4 指引 $285–$335 亿（去年 $250 亿）" },
            { label: "TTM 自由现金流轨迹", value: "+$12 → -$76 → -$424 亿", note: "9M 净 CapEx $1,721.9 亿（扣处置回款 $34.8 亿），全年净 CapEx 指引 ~$2,200 亿且 2027E 更高" },
            { label: "AI 服务器折旧年限逆转", value: "6 年缩回 5 年（2025-01 起）", note: "9M 2026 全集团 D&A 达 $589.9 亿（年化 ~$800 亿），2027–2028 年折旧将跃升至 $1,150–$1,400 亿/年" },
          ],
        },
      
        deepDives: [
          {
            "tag": "现金流深谷",
            "prompt": "一年狂砸 $2,200 亿建厂把自由现金流砸成 -$424 亿，这是大雷还是护城河？",
            "summary": "核心结论：这不是乱烧钱的大雷，而是手握 $5,780 亿已签约云订单的“有单建厂”；但代价是 2027–2028 年折旧会跳到 $1,150–$1,400 亿/年，短期现金流必须熬过深谷。",
            "points": [
              {
                "label": "冰火两重天：利润率创历史新高，现金流跌进深坑",
                "value": "营业利润率 13.90% · TTM 自由现金流 -$424 亿",
                "text": "前三季度经营现金流高达 $1,138.4 亿，但因为单季算力建厂支出飙到 $772.6 亿（前 9 月合计 $1,756.7 亿），把自由现金流砸成了大额负数。"
              },
              {
                "label": "为什么不是盲目赌博：订单积压盖住 2.6 倍建厂钱",
                "value": "AWS 已签未履约订单 $5,780 亿",
                "text": "AWS 连续 6 季加速到 +39.3%，自研芯片 Trainium3 预售一空、Trainium4 直接兼容英伟达互联，先签下大客户长单再盖机房，确定性远高于空转烧钱。"
              },
              {
                "label": "真正要熬的苦日子：折旧年限缩回 5 年",
                "value": "年折旧将从 ~$800 亿飙至 $1,150–$1,400 亿",
                "text": "亚马逊主动把 AI 服务器折旧从 6 年缩回 5 年，未来两年利润表要硬扛超千亿美元折旧，只有 AWS 增速保持 35% 以上才能轻松消化。"
              }
            ],
            "more": {
              "buttonLabel": "继续深挖：Q1–Q3 建厂支出与折旧爬坡账",
              "title": "亚马逊 2026 资本开支与自由现金流深谷追踪",
              "intro": "看清利润表和现金流量表为什么在 2026 年彻底劈叉：",
              "items": [
                {
                  "label": "2026 Q1 → Q3 单季营业利润率",
                  "value": "13.14% → 13.69% → 13.90%",
                  "note": "Q3 营业利润 $280.8 亿，Q4 官方指引继续冲向 $285–$335 亿"
                },
                {
                  "label": "2026 Q1 → Q3 单季总资本开支",
                  "value": "$442 亿 → $542 亿 → $772.6 亿",
                  "note": "前 9 月总支出 $1,756.7 亿（+90.3%），全年净支出指引 ~$2,200 亿"
                },
                {
                  "label": "近 12 个月自由现金流轨迹",
                  "value": "+$12 亿 → -$76 亿 → -$424 亿",
                  "note": "建厂速度短期跑赢 $1,683 亿经营现金流，形成典型“自由现金流深谷”"
                },
                {
                  "label": "2027–2028 年折旧压力测试",
                  "value": "年折旧 $1,150–$1,400 亿",
                  "note": "服务器折旧缩至 5 年，须盯紧 AWS 营业利润率能否守住 37%"
                }
              ]
            }
          }
        ],
      },
      en: {
        title: "Fire & Ice: Record 13.9% OPM vs. $175.7B CapEx Cash Valley",
        stance: "P&L margins hit all-time highs while a $77.3B Q3 CapEx surge drives TTM free cash flow down to -$42.4B",
        summary:
          "Think of a booming factory reinvesting every dollar of operating cash plus 80 cents of debt into new plants: 9M 2026 OCF reached $113.84B ($168.3B TTM), yet Gross CapEx jumped +90.3% to $175.67B (full-year net guide $220B), flipping TTM FCF from +$14.8B a year ago to -$42.4B.",
        comboChart: {
          caption: "Q1–Q3 2026 Amazon Quarterly Gross CapEx (Bars, $100M) vs. Operating Cash Flow (Line, $100M)",
          categories: ["2026 Q1", "2026 Q2", "2026 Q3"],
          barName: "Quarterly Gross CapEx",
          barValues: [442.0, 542.1, 772.6],
          barSuffix: " ($100M)",
          lineName: "Quarterly OCF",
          lineValues: [260.3, 453.9, 424.2],
          lineSuffix: " ($100M)",
        },
        appendix: {
          title: "Reconciliation: Q1–Q4E Profit Trajectory & Depreciation Cliff",
          intro: "Quarterly Gross CapEx ($44.20B + $54.21B + $77.26B = $175.67B) and OCF ($26.03B + $45.39B + $42.42B = $113.84B) tie to 9M filings:",
          items: [
            { label: "Q1 → Q3 Net Sales", value: "$181.5B → $200.6B → $201.9B", note: "9M $584.1B; Q4 guidance $240B–$247B (+12%–16% YoY)" },
            { label: "Q1 → Q3 EBIT & OPM", value: "13.14% → 13.69% → 13.90%", note: "Q1 $23.85B → Q2 $27.46B → Q3 $28.08B; Q4 EBIT guide $28.5B–$33.5B (vs $25.0B prior yr)" },
            { label: "TTM Free Cash Flow", value: "+$1.2B → -$7.6B → -$42.4B", note: "9M Net CapEx $172.19B (net of $3.48B proceeds); FY26 guide ~$220B and 'significantly higher' in 2027" },
            { label: "Server Useful-Life Cut", value: "6 yrs → 5 yrs (Jan 2025)", note: "9M 2026 D&A hit $58.99B (~$80B run-rate), stepping up to $115B–$140B/yr by 2027–2028" },
          ],
        },
      },
      ja: {
        title: "氷と炎の二極化：最高益13.9%の利益率 vs. $1,757億CapExが掘るFCFの谷",
        stance: "損益計算書は全項目で過去最高を更新（OPM 13.90%）する一方、四半期$772.6億のAI設備投資でTTM FCFは-$424億の深い谷へ",
        summary:
          "注文が殺到する工場が、営業キャッシュフロー（OCF）1ドルを稼ぐごとにさらに80セント借り入れて新工場を建てる姿を想像してほしい。2026年9MのOCFは$1,138.4億（TTM $1,683億）と絶好調だが、総CapExが前年比+90.3%の$1,756.7億（通期純CapEx見通し$2,200億）へ急増し、TTM FCFは前年の+$148億から-$424億へ反転した。",
        comboChart: {
          caption: "2026年Q1〜Q3 アマゾン四半期総CapEx（棒・億ドル）vs. 四半期営業キャッシュフローOCF（折れ線・億ドル）",
          categories: ["2026 Q1", "2026 Q2", "2026 Q3"],
          barName: "四半期総CapEx",
          barValues: [442.0, 542.1, 772.6],
          barSuffix: " 億ドル",
          lineName: "四半期営業CF（OCF）",
          lineValues: [260.3, 453.9, 424.2],
          lineSuffix: " 億ドル",
        },
        appendix: {
          title: "詳細突合：2026年Q1〜Q4E 利益加速・償却急増・FCFの谷の全明細",
          intro: "四半期総CapEx（$442.0億＋$542.1億＋$772.6億＝$1,756.7億）とOCF（$260.3億＋$453.9億＋$424.2億＝$1,138.4億）は9M累計と完全一致：",
          items: [
            { label: "2026年Q1 → Q3 連結売上高", value: "$1,815 → $2,006 → $2,019億", note: "9M合計$5,840.7億；Q4会社ガイダンス$2,400〜$2,470億（前年比+12%〜16%）" },
            { label: "2026年Q1 → Q3 営業利益 / OPM", value: "13.14% → 13.69% → 13.90%", note: "Q1 $238.5億 → Q2 $274.6億 → Q3 $280.8億；Q4ガイダンス$285〜$335億（前年$250億）" },
            { label: "TTM フリーキャッシュフロー推移", value: "+$12 → -$76 → -$424億", note: "9M純CapEx $1,721.9億（売却収入$34.8億控除後）、通期純CapEx見通し約$2,200億・2027年はさらに増加見込み" },
            { label: "AIサーバー耐用年数の短縮", value: "6年 → 5年（2025年1月〜）", note: "9M 2026全社D&Aは$589.9億（年率約$800億）、2027〜2028年は年$1,150〜$1,400億へ急拡大" },
          ],
        },
        deepDives: [
          {
            tag: "FCFの深い谷",
            prompt: "年間$2,200億の設備投資でFCFが-$424億に沈んだのは地雷か、それとも参入障壁か？",
            summary: "結論：無計画な浪費ではなく$5,780億の契約済みクラウド受注に裏打ちされた「受注建設」だ。ただし2027〜2028年には減価償却費が年$1,150〜$1,400億へ跳ね上がるため、短期的なキャッシュの谷を耐える必要がある。",
            points: [
              {
                label: "氷と炎：利益率は過去最高を更新、FCFは深い赤字へ",
                value: "営業利益率 13.90%・TTM FCF -$424億",
                text: "9Mの営業CFは$1,138.4億と極めて強いが、四半期$772.6億（9M合計$1,756.7億）のAIデータセンター投資がキャッシュフローを一時的に大幅マイナスへ押し込んだ。",
              },
              {
                label: "無謀な賭けではない根拠：受注残が年間CapExの2.6倍をカバー",
                value: "AWS契約済み未履行受注残 $5,780億",
                text: "AWSは6四半期連続加速で+39.3%、Trainium3完売・Trainium4のNVLink対応と合わせて大口長期契約を先に確保してから増設しており、空回り投資とは一線を画す。",
              },
              {
                label: "本当に耐えるべき試練：耐用年数5年短縮による償却の壁",
                value: "年間D&Aが約$800億 → $1,150〜$1,400億へ",
                text: "AIサーバーの耐用年数を6年から5年へ短縮したことで今後2年は年間1,000億ドル超の償却を吸収する必要がある。AWS成長率35%以上の維持が鍵となる。",
              },
            ],
            more: {
              buttonLabel: "さらに深掘り：Q1〜Q3のCapExと償却カーブ追跡表",
              title: "アマゾン2026年 設備投資とFCFの谷の推移",
              intro: "2026年に損益計算書とキャッシュフロー計算書が大きく乖離した内訳：",
              items: [
                {
                  label: "2026年Q1 → Q3 四半期営業利益率",
                  value: "13.14% → 13.69% → 13.90%",
                  note: "Q3営業利益$280.8億、Q4ガイダンスは$285〜$335億へさらに伸長",
                },
                {
                  label: "2026年Q1 → Q3 四半期総CapEx",
                  value: "$442億 → $542億 → $772.6億",
                  note: "9M総投資$1,756.7億（+90.3%）、通期純投資ガイダンス約$2,200億",
                },
                {
                  label: "TTM フリーキャッシュフロー推移",
                  value: "+$12億 → -$76億 → -$424億",
                  note: "増設ペースがTTM営業CF $1,683億を一時的に上回り典型的な「FCFの谷」を形成",
                },
                {
                  label: "2027〜2028年 減価償却ストレステスト",
                  value: "年間D&A $1,150〜$1,400億",
                  note: "サーバー5年償却のもとでAWS営業利益率37%防衛が最大のチェックポイント",
                },
              ],
            },
          },
        ],
      },
      ko: {
        title: "얼음과 불의 양극화: 사상 최대 13.9% 마진 vs. $1,757억 CapEx가 판 FCF 계곡",
        stance: "손익계산서는 전 부문 사상 최대(OPM 13.90%)를 경신했으나 분기 $772.6억 AI 증설로 TTM FCF는 -$424억 계곡에 진입",
        summary:
          "주문이 폭주하는 공장이 영업현금흐름(OCF) 1달러를 벌 때마다 80센트를 더 빌려 신공장을 짓는 모습과 같다. 2026년 9개월 누적 OCF는 $1,138.4억(TTM $1,683억)에 달했지만, 총 CapEx가 전년 대비 +90.3% 급증한 $1,756.7억(연간 순 CapEx 가이던스 $2,200억)을 기록하며 TTM FCF를 전년 +$148억에서 -$424억으로 끌어내렸다.",
        comboChart: {
          caption: "2026년 Q1~Q3 아마존 분기 총 CapEx(막대, 억 달러) vs. 분기 영업현금흐름 OCF(꺾은선, 억 달러)",
          categories: ["2026 Q1", "2026 Q2", "2026 Q3"],
          barName: "분기 총 CapEx",
          barValues: [442.0, 542.1, 772.6],
          barSuffix: "억 달러",
          lineName: "분기 영업현금흐름(OCF)",
          lineValues: [260.3, 453.9, 424.2],
          lineSuffix: "억 달러",
        },
        appendix: {
          title: "상세 검증: 2026년 Q1~Q4E 이익 가속·감가상각 급증·FCF 계곡 일람",
          intro: "분기별 총 CapEx($442.0억+$542.1억+$772.6억=$1,756.7억)와 OCF($260.3억+$453.9억+$424.2억=$1,138.4억) 모두 9개월 누적 공시와 정확히 일치:",
          items: [
            { label: "2026년 Q1 → Q3 연결 매출", value: "$1,815 → $2,006 → $2,019억", note: "9M 누적 $5,840.7억; 4분기 가이던스 $2,400~$2,470억(+12%~16% YoY)" },
            { label: "2026년 Q1 → Q3 영업이익 / OPM", value: "13.14% → 13.69% → 13.90%", note: "Q1 $238.5억 → Q2 $274.6억 → Q3 $280.8억; 4분기 가이던스 $285~$335억(전년 $250억)" },
            { label: "TTM 잉여현금흐름 추이", value: "+$12 → -$76 → -$424억", note: "9M 순 CapEx $1,721.9억(처분회수 $34.8억 차감), 연간 순 CapEx 가이던스 약 $2,200억 및 2027년 추가 확대 예고" },
            { label: "AI 서버 내용연수 단축", value: "6년 → 5년(2025년 1월~)", note: "9M 2026 전사 감가상각비 $589.9억(연환산 약 $800억), 2027~2028년 연 $1,150~$1,400억으로 급증 예정" },
          ],
        },
        deepDives: [
          {
            tag: "현금흐름 계곡",
            prompt: "연간 $2,200억 설비투자로 FCF가 -$424억까지 떨어진 것은 지뢰인가, 해자인가?",
            summary: "핵심 결론: 무분별한 출혈이 아니라 $5,780억 확정 클라우드 수주를 바탕으로 한 ‘선주문 후증설’이다. 다만 2027~2028년 감가상각비가 연 $1,150~$1,400억으로 뛰므로 단기 현금흐름 계곡을 견뎌야 한다.",
            points: [
              {
                label: "얼음과 불: 마진은 사상 최고, FCF는 깊은 적자",
                value: "영업이익률 13.90% · TTM FCF -$424억",
                text: "9개월 영업현금흐름이 $1,138.4억에 달하지만 분기 $772.6억(9M 누적 $1,756.7억)의 AI 인프라 투자가 FCF를 큰 폭의 마이너스로 밀어냈다.",
              },
              {
                label: "도박이 아닌 이유: 수주잔고가 연간 CapEx의 2.6배를 커버",
                value: "AWS 계약 완료 미이행 수주잔고 $5,780억",
                text: "AWS는 6개 분기 연속 +39.3%로 가속 중이며, Trainium3 완판과 Trainium4의 NVLink 호환으로 대형 장기계약을 선확보한 뒤 증설하고 있어 공회전 리스크가 낮다.",
              },
              {
                label: "진짜 넘어야 할 산: 내용연수 5년 단축에 따른 감가상각 절벽",
                value: "연간 감가상각비 약 $800억 → $1,150~$1,400억",
                text: "AI 서버 내용연수를 6년에서 5년으로 단축해 향후 2년간 연 1,000억 달러 이상의 상각비를 흡수해야 한다. AWS 성장률 35% 이상 유지가 핵심이다.",
              },
            ],
            more: {
              buttonLabel: "더 깊이 보기: Q1~Q3 설비투자 및 감가상각 추적표",
              title: "아마존 2026년 설비투자 및 FCF 계곡 추이",
              intro: "2026년 손익계산서와 현금흐름표가 극명하게 갈린 이유:",
              items: [
                {
                  label: "2026년 Q1 → Q3 분기 영업이익률",
                  value: "13.14% → 13.69% → 13.90%",
                  note: "3분기 영업이익 $280.8억, 4분기 가이던스 $285~$335억으로 추가 확대",
                },
                {
                  label: "2026년 Q1 → Q3 분기 총 CapEx",
                  value: "$442억 → $542억 → $772.6억",
                  note: "9개월 총투자 $1,756.7억(+90.3%), 연간 순투자 가이던스 약 $2,200억",
                },
                {
                  label: "TTM 잉여현금흐름 추이",
                  value: "+$12억 → -$76억 → -$424억",
                  note: "증설 속도가 TTM 영업현금흐름 $1,683억을 일시 상회하며 전형적 ‘FCF 계곡’ 형성",
                },
                {
                  label: "2027~2028년 감가상각 스트레스 테스트",
                  value: "연간 감가상각비 $1,150~$1,400억",
                  note: "서버 5년 상각 하에서 AWS 영업이익률 37% 방어 여부가 핵심 관전 포인트",
                },
              ],
            },
          },
        ],
      },
    },

    // 4. Dual-Axis Peer Comp (sheet)
    {
      id: "peers",
      released: true,
      layout: "sheet",
      source: "Alphabet / Microsoft / Meta / Walmart / Shopify / PDD 2026 Q3 财报及 2026 年 12 月初公开市值",
      zh: {
        title: "双坐标系对标：云四巨头卡位战 vs. 沃尔玛 40 倍荒诞倒挂",
        audioScript: [
          "屏幕上这张双坐标系横向对比表，是看懂亚马逊便宜在哪里的关键。如果只用单一尺子量它，一定会被带偏，必须同时放到云计算和零售两个坐标系里比。",
          "先放进云四巨头赛道：亚马逊云单季营收四百六十亿美元稳居全球第一，而且同比增速重新加速到百分之三十九点三，营业利润率高达百分之三十八点六五，自研训练芯片第三代已经预售一空，第四代还兼容英伟达互联架构，在算力主权上并不输竞争对手。",
          "再放进零售消费赛道，对比结果就显得非常荒诞：亚马逊北美加国际零售和广告单季营业利润高达一百零三亿美元，营业利润率百分之六点六一，比沃尔玛的七十七点七亿美元高出整整三分之一。",
          "但市场给沃尔玛超过一万亿美元市值、三十八到四十三倍市盈率，而亚马逊整家公司明年共识市盈率才二十三点九倍。说白了，亚马逊最赚钱的零售和广告业务，仅仅因为混在重资产建厂的报表里，就被市场打了三折。"
        ],
        stance: "剥离 AWS 后，亚马逊零售+广告单季营业利润比沃尔玛高 33%，却因混在重资本报表里被打了三折",
        summary:
          "单一坐标系看亚马逊必生误判：放到云巨头里，AWS 以 $460 亿单季营收稳居全球第一、增速加速至 +39.3%；放到零售巨头里，北美+国际单季营业利润 $103 亿（OPM 6.61%）远超沃尔玛（$77.7 亿 / 4.11%），后者市值却已突破 $1.01 万亿（38x–43x P/E）。",
        sheet: {
          caption: "2026 Q3 / 12 月初双坐标系横向对标（云巨头 + 零售/电商标杆，拉平总额法/净额法）",
          kpis: [
            { label: "AWS 全球公有云地位", value: "#1 ($460 亿/季)", note: "+39.3% 同比 · OPM 38.65%", tone: "good" },
            { label: "AMZN 2027E P/E", value: "23.9x", note: "低于微软 26x、远低于沃尔玛 40x", tone: "good" },
            { label: "2026 CapEx 指引", value: "$2,200 亿", note: "全球科技巨头之首", tone: "warn" },
            { label: "零售+广告 vs 沃尔玛", value: "$103 亿 vs $78 亿", note: "单季营利比 WMT 高 +33%", tone: "good" },
          ],
          headers: ["总市值", "27E P/E", "单季营收 / 云营收", "利润率 & 增速", "护城河与核心压制"],
          rows: [
            {
              label: "Amazon (AMZN)",
              sublabel: "云+零售+广告双底座",
              badge: "焦点",
              tone: "info",
              cells: [
                { text: "$2.79 万亿", align: "right" },
                { text: "23.9x", tone: "good", align: "right" },
                { text: "$2,019 亿 / AWS $460 亿", align: "right" },
                { text: "AWS 38.7% · +39.3%", tone: "good", status: "good" },
                "Trainium3 售罄 + 百万机器人 + Anthropic；压制在 $2,200 亿 CapEx",
              ],
            },
            {
              label: "Alphabet (GOOGL)",
              sublabel: "搜索+GCP+TPU v7/v8",
              badge: "云 #3",
              tone: "neutral",
              cells: [
                { text: "~$3.5 万亿", align: "right" },
                { text: "~19.4x", tone: "good", align: "right" },
                { text: "$1,276 亿 / GCP $307 亿", align: "right" },
                { text: "GCP 36.2% · +103%", tone: "good", status: "good" },
                "TPU 商用外销最强 + Anthropic/SpaceX 股权；26 CapEx $2,000 亿",
              ],
            },
            {
              label: "Microsoft (MSFT)",
              sublabel: "企业软件+Azure",
              badge: "云 #2",
              tone: "neutral",
              cells: [
                { text: "~$3.34–3.8 万亿", align: "right" },
                { text: "~26–27x", align: "right" },
                { text: "$923 亿 / Azure ~$332 亿", align: "right" },
                { text: "集团 OPM 49.8% · +48%", tone: "good", status: "good" },
                "OpenAI ~27% 权益；Maia 自研芯片进度偏慢，26 CapEx ~$1,730 亿",
              ],
            },
            {
              label: "Walmart (WMT)",
              sublabel: "全渠道自营总额法",
              badge: "估值倒挂",
              tone: "warn",
              cells: [
                { text: "~$1.01 万亿", align: "right" },
                { text: "38x–43x", tone: "bad", align: "right" },
                { text: "$1,888 亿 (+5.2%)", align: "right" },
                { text: "OPM 4.11% ($77.7 亿)", tone: "warn", status: "warn" },
                "4,600 门店前置仓；单季营利比 AMZN 零售低 25% 却给 $1 万亿",
              ],
            },
            {
              label: "Shopify (SHOP)",
              sublabel: "纯 SaaS/支付净额法",
              badge: "异类标杆",
              tone: "neutral",
              cells: [
                { text: "~$1,820 亿", align: "right" },
                { text: "59x–74x", align: "right" },
                { text: "$37.4 亿 (+32%)", align: "right" },
                { text: "OPM 15.2% ($5.7 亿)", status: "good" },
                "轻资产独立站 OS、不抢商家流量；印证长尾需求但不撼动 Prime 心智",
              ],
            },
            {
              label: "PDD Holdings (PDD)",
              sublabel: "跨境低价平台净额法",
              badge: "对手承压",
              tone: "neutral",
              cells: [
                { text: "~$1,190 亿", align: "right" },
                { text: "6.5x–7.0x", align: "right" },
                { text: "~$161 亿 (+0.1%)", align: "right" },
                { text: "OPM 28.8% (~$46 亿)", status: "warn" },
                "美国取消 $800 小额免税后 Temu 转向本土备货，撞上 AMZN 机器人仓墙",
              ],
            },
          ],
          callout: {
            title: "跨境低价冲击终局已明：一旦进入“本土备货”，无人打得过百万机器人仓",
            body: "2025–2026 年美国全面取消 $800 de minimis 免税待遇后，Temu 被迫涨价并转向美国本土半托管备货，PDD Q3 营收增速骤降至 +0.1% 同比；而亚马逊一边用 Amazon Haul 接住 $20 以下白牌小件，一边用当日达机器人网络与 Prime 锁死高毛利品牌复购。",
            tone: "info",
          },
        },
      },
      en: {
        title: "Dual-Axis Peer Comp: Cloud Titans vs. Walmart's 40x Inversion",
        stance: "Ex-AWS, Amazon's retail + ads earns 33% more quarterly EBIT than Walmart—yet trades at a 70% discount inside a CapEx-heavy P&L",
        summary:
          "Amazon demands two benchmarks: in cloud, AWS remains #1 ($46.0B/qtr, accelerating to +39.3%); in retail, North America + International earned $10.30B Q3 EBIT (6.61% OPM)—crushing Walmart's $7.77B (4.11% OPM), even as Walmart commands a $1.01T market cap (38x–43x P/E).",
        sheet: {
          caption: "Q3 2026 / Early-Dec Dual-Axis Peer Comp (Cloud Hyperscalers + Global Retail/Platform Leaders)",
          kpis: [
            { label: "AWS Global Rank", value: "#1 ($46.0B/q)", note: "+39.3% YoY · 38.65% OPM", tone: "good" },
            { label: "AMZN 2027E P/E", value: "23.9x", note: "Below MSFT 26x & WMT 40x", tone: "good" },
            { label: "2026 CapEx Guide", value: "$220B", note: "Highest among Big Tech", tone: "warn" },
            { label: "Retail EBIT vs WMT", value: "$10.3B vs $7.8B", note: "+33% higher quarterly EBIT", tone: "good" },
          ],
          headers: ["Mkt Cap", "27E P/E", "Q3 Rev / Cloud", "Margin & Growth", "Moat vs. Key Overhang"],
          rows: [
            {
              label: "Amazon (AMZN)",
              sublabel: "Cloud + Retail + Ads",
              badge: "Focus",
              tone: "info",
              cells: [
                { text: "$2.79T", align: "right" },
                { text: "23.9x", tone: "good", align: "right" },
                { text: "$201.9B / AWS $46.0B", align: "right" },
                { text: "AWS 38.7% · +39.3%", tone: "good", status: "good" },
                "Trainium3 sold out + 1M robots + Anthropic; overhang is $220B CapEx",
              ],
            },
            {
              label: "Alphabet (GOOGL)",
              sublabel: "Search + GCP + TPU",
              badge: "Cloud #3",
              tone: "neutral",
              cells: [
                { text: "~$3.50T", align: "right" },
                { text: "~19.4x", tone: "good", align: "right" },
                { text: "$127.6B / GCP $30.7B", align: "right" },
                { text: "GCP 36.2% · +103%", tone: "good", status: "good" },
                "Leading external TPU sales + Anthropic/SpaceX stakes; $200B CapEx",
              ],
            },
            {
              label: "Microsoft (MSFT)",
              sublabel: "Enterprise + Azure",
              badge: "Cloud #2",
              tone: "neutral",
              cells: [
                { text: "~$3.34–3.8T", align: "right" },
                { text: "~26–27x", align: "right" },
                { text: "$92.3B / Azure ~$33.2B", align: "right" },
                { text: "Group OPM 49.8% · +48%", tone: "good", status: "good" },
                "~27% OpenAI stake; slower Maia silicon ramp; ~$173B CapEx",
              ],
            },
            {
              label: "Walmart (WMT)",
              sublabel: "1P Omnichannel Gross",
              badge: "Inverted",
              tone: "warn",
              cells: [
                { text: "~$1.01T", align: "right" },
                { text: "38x–43x", tone: "bad", align: "right" },
                { text: "$188.8B (+5.2%)", align: "right" },
                { text: "OPM 4.11% ($7.77B)", tone: "warn", status: "warn" },
                "4,600 store hubs; 25% less Q3 EBIT than AMZN retail yet valued at $1T",
              ],
            },
            {
              label: "Shopify (SHOP)",
              sublabel: "Pure SaaS/Pay Net",
              badge: "Alt Model",
              tone: "neutral",
              cells: [
                { text: "~$182B", align: "right" },
                { text: "59x–74x", align: "right" },
                { text: "$3.74B (+32%)", align: "right" },
                { text: "OPM 15.2% ($0.57B)", status: "good" },
                "Asset-light merchant OS; proves DTC resilience without breaking Prime",
              ],
            },
            {
              label: "PDD Holdings (PDD)",
              sublabel: "Cross-border Net",
              badge: "Stalling",
              tone: "neutral",
              cells: [
                { text: "~$119B", align: "right" },
                { text: "6.5x–7.0x", align: "right" },
                { text: "~$16.1B (+0.1%)", align: "right" },
                { text: "OPM 28.8% (~$4.6B)", status: "warn" },
                "De minimis repeal pushed Temu into US local warehousing against AMZN robots",
              ],
            },
          ],
          callout: {
            title: "Cross-Border Low-Price Threat Settled: Local Warehousing Hits Amazon's Robot Wall",
            body: "With the US abolishing the $800 de minimis exemption in 2025–2026, Temu had to raise prices and shift to US local warehousing—contributing to PDD's Q3 revenue deceleration to +0.1% YoY. Amazon flanks sub-$20 items via Amazon Haul while locking branded repeat orders inside same-day robotics.",
            tone: "info",
          },
        },
      },
      ja: {
        title: "二重ベンチマーク比較：クラウド4強戦 vs. ウォルマート40倍の異常な逆転",
        stance: "AWSを除いたアマゾン小売＋広告は四半期営業利益でウォルマートを33%上回るのに、重資本P&Lに埋もれて7割引きで放置されている",
        summary:
          "単一の物差しでアマゾンを見ると本質を見誤る。クラウド軸ではAWSが四半期売上$460億で世界首位かつ+39.3%へ加速。小売軸では北米＋国際のQ3営業利益が$103億（OPM 6.61%）とウォルマート（$77.7億／4.11%）を圧倒する一方、ウォルマートは時価総額$1.01兆（PER 38〜43倍）で評価されている。",
        sheet: {
          caption: "2026年Q3／12月初旬 二重軸ピア比較（クラウド大手＋小売・EC大手、総額法・純額法を調整）",
          kpis: [
            { label: "AWS世界クラウド順位", value: "#1（$460億/四半期）", note: "前年比+39.3%・OPM 38.65%", tone: "good" },
            { label: "AMZN 2027E PER", value: "23.9x", note: "MSFT 26倍・WMT 40倍を下回る", tone: "good" },
            { label: "2026年CapEx見通し", value: "$2,200億", note: "世界テック大手で首位", tone: "warn" },
            { label: "小売営業益 vs WMT", value: "$103億 vs $78億", note: "四半期営業益がWMT比+33%", tone: "good" },
          ],
          headers: ["時価総額", "27E PER", "Q3売上 / クラウド", "利益率＆成長率", "参入障壁と主な重石"],
          rows: [
            {
              label: "Amazon (AMZN)",
              sublabel: "クラウド＋小売＋広告",
              badge: "主役",
              tone: "info",
              cells: [
                { text: "$2.79兆", align: "right" },
                { text: "23.9x", tone: "good", align: "right" },
                { text: "$2,019億 / AWS $460億", align: "right" },
                { text: "AWS 38.7%・+39.3%", tone: "good", status: "good" },
                "Trainium3完売＋100万台ロボット＋Anthropic；重石は$2,200億CapEx",
              ],
            },
            {
              label: "Alphabet (GOOGL)",
              sublabel: "検索＋GCP＋TPU v7/v8",
              badge: "クラウド #3",
              tone: "neutral",
              cells: [
                { text: "約$3.5兆", align: "right" },
                { text: "約19.4x", tone: "good", align: "right" },
                { text: "$1,276億 / GCP $307億", align: "right" },
                { text: "GCP 36.2%・+103%", tone: "good", status: "good" },
                "TPU外販が最強＋Anthropic/SpaceX持分；26年CapEx $2,000億",
              ],
            },
            {
              label: "Microsoft (MSFT)",
              sublabel: "法人ソフト＋Azure",
              badge: "クラウド #2",
              tone: "neutral",
              cells: [
                { text: "約$3.34–3.8兆", align: "right" },
                { text: "約26–27x", align: "right" },
                { text: "$923億 / Azure 約$332億", align: "right" },
                { text: "全社OPM 49.8%・+48%", tone: "good", status: "good" },
                "OpenAI約27%持分；自社チップMaiaは遅れ気味、26年CapEx約$1,730億",
              ],
            },
            {
              label: "Walmart (WMT)",
              sublabel: "オムニチャネル総額法",
              badge: "評価逆転",
              tone: "warn",
              cells: [
                { text: "約$1.01兆", align: "right" },
                { text: "38x–43x", tone: "bad", align: "right" },
                { text: "$1,888億 (+5.2%)", align: "right" },
                { text: "OPM 4.11% ($77.7億)", tone: "warn", status: "warn" },
                "4,600店舗拠点；四半期営業益はAMZN小売比25%低いのに時価総額$1兆",
              ],
            },
            {
              label: "Shopify (SHOP)",
              sublabel: "純SaaS・決済純額法",
              badge: "異業態標杆",
              tone: "neutral",
              cells: [
                { text: "約$1,820億", align: "right" },
                { text: "59x–74x", align: "right" },
                { text: "$37.4億 (+32%)", align: "right" },
                { text: "OPM 15.2% ($5.7億)", status: "good" },
                "軽資産の独立EC基盤；ロングテール需要を証明するがPrime牙城は揺るがず",
              ],
            },
            {
              label: "PDD Holdings (PDD)",
              sublabel: "越境低価格プラットフォーム",
              badge: "逆風",
              tone: "neutral",
              cells: [
                { text: "約$1,190億", align: "right" },
                { text: "6.5x–7.0x", align: "right" },
                { text: "約$161億 (+0.1%)", align: "right" },
                { text: "OPM 28.8% (約$46億)", status: "warn" },
                "米$800少額免税廃止でTemuが米国倉庫型へ転換、AMZNロボット倉庫の壁に衝突",
              ],
            },
          ],
          callout: {
            title: "越境格安ECの脅威は決着：米国現地在庫戦に入れば100万ロボット網に勝てる相手はいない",
            body: "2025〜2026年に米国が$800のデミニミス免税を全面廃止した結果、Temuは値上げと米国現地倉庫への移行を迫られ、PDDのQ3売上成長率は前年比+0.1%へ急減速した。アマゾンは$20以下の雑貨をAmazon Haulで迎え撃ちつつ、高粗利ブランドのリピート需要を当日配送ロボット網とPrimeに囲い込んでいる。",
            tone: "info",
          },
        },
      },
      ko: {
        title: "이중 좌표계 비교: 클라우드 4강전 vs. 월마트 40배의 기형적 역전",
        stance: "AWS를 뺀 아마존 리테일+광고는 분기 영업이익이 월마트보다 33% 많은데도 중자본 손익계산서에 가려 70% 할인 거래 중",
        summary:
          "단일 잣대로 아마존을 보면 오판한다. 클라우드 축에서 AWS는 분기 매출 $460억으로 글로벌 1위이자 +39.3%로 재가속 중이며, 리테일 축에서 북미+해외 3분기 영업이익은 $103억(OPM 6.61%)으로 월마트($77.7억 / 4.11%)를 압도한다. 그럼에도 월마트 시총은 $1.01조(PER 38~43배)에 달한다.",
        sheet: {
          caption: "2026년 3분기 / 12월 초 이중 좌표계 피어 비교(클라우드 빅테크 + 글로벌 리테일·플랫폼)",
          kpis: [
            { label: "AWS 글로벌 클라우드 순위", value: "#1 ($460억/분기)", note: "+39.3% YoY · OPM 38.65%", tone: "good" },
            { label: "AMZN 2027E PER", value: "23.9x", note: "MSFT 26배·WMT 40배 하회", tone: "good" },
            { label: "2026년 CapEx 가이던스", value: "$2,200억", note: "글로벌 빅테크 중 최다", tone: "warn" },
            { label: "리테일 영업익 vs WMT", value: "$103억 vs $78억", note: "분기 영업익 WMT 대비 +33%", tone: "good" },
          ],
          headers: ["시가총액", "27E PER", "3분기 매출 / 클라우드", "마진 & 성장률", "해자 및 핵심 부담 요인"],
          rows: [
            {
              label: "Amazon (AMZN)",
              sublabel: "클라우드+리테일+광고",
              badge: "핵심",
              tone: "info",
              cells: [
                { text: "$2.79조", align: "right" },
                { text: "23.9x", tone: "good", align: "right" },
                { text: "$2,019억 / AWS $460억", align: "right" },
                { text: "AWS 38.7% · +39.3%", tone: "good", status: "good" },
                "Trainium3 완판+100만 로봇+Anthropic; 부담은 $2,200억 CapEx",
              ],
            },
            {
              label: "Alphabet (GOOGL)",
              sublabel: "검색+GCP+TPU v7/v8",
              badge: "클라우드 #3",
              tone: "neutral",
              cells: [
                { text: "약 $3.5조", align: "right" },
                { text: "약 19.4x", tone: "good", align: "right" },
                { text: "$1,276억 / GCP $307억", align: "right" },
                { text: "GCP 36.2% · +103%", tone: "good", status: "good" },
                "TPU 외부 판매 최강+Anthropic/SpaceX 지분; 26년 CapEx $2,000억",
              ],
            },
            {
              label: "Microsoft (MSFT)",
              sublabel: "기업 SW+Azure",
              badge: "클라우드 #2",
              tone: "neutral",
              cells: [
                { text: "약 $3.34–3.8조", align: "right" },
                { text: "약 26–27x", align: "right" },
                { text: "$923억 / Azure 약 $332억", align: "right" },
                { text: "전사 OPM 49.8% · +48%", tone: "good", status: "good" },
                "OpenAI 약 27% 지분; 자체 칩 Maia 진척 둔화, 26년 CapEx 약 $1,730억",
              ],
            },
            {
              label: "Walmart (WMT)",
              sublabel: "옴니채널 직매입 총액법",
              badge: "밸류 역전",
              tone: "warn",
              cells: [
                { text: "약 $1.01조", align: "right" },
                { text: "38x–43x", tone: "bad", align: "right" },
                { text: "$1,888억 (+5.2%)", align: "right" },
                { text: "OPM 4.11% ($77.7억)", tone: "warn", status: "warn" },
                "4,600개 매장 거점; 분기 영업익 AMZN 리테일보다 25% 적은데 시총 $1조",
              ],
            },
            {
              label: "Shopify (SHOP)",
              sublabel: "순수 SaaS·결제 순액법",
              badge: "대안 모델",
              tone: "neutral",
              cells: [
                { text: "약 $1,820억", align: "right" },
                { text: "59x–74x", align: "right" },
                { text: "$37.4억 (+32%)", align: "right" },
                { text: "OPM 15.2% ($5.7억)", status: "good" },
                "경자산 독립몰 OS; 롱테일 수요 입증하나 Prime 생태계는 흔들지 못함",
              ],
            },
            {
              label: "PDD Holdings (PDD)",
              sublabel: "크로스보더 저가 플랫폼",
              badge: "경쟁 압박",
              tone: "neutral",
              cells: [
                { text: "약 $1,190억", align: "right" },
                { text: "6.5x–7.0x", align: "right" },
                { text: "약 $161억 (+0.1%)", align: "right" },
                { text: "OPM 28.8% (약 $46억)", status: "warn" },
                "미국 $800 소액면세 폐지로 Temu 현지 창고 전환, AMZN 로봇 창고 벽에 직면",
              ],
            },
          ],
          callout: {
            title: "크로스보더 초저가 공세 종결: 현지 창고전으로 넘어가면 100만 로봇망을 이길 곳이 없다",
            body: "2025~2026년 미국의 $800 소액면세(de minimis) 전면 폐지 이후 Temu는 가격 인상과 미국 현지 창고 전환을 강요받았고, PDD 3분기 매출 성장률은 +0.1% YoY로 급감했다. 아마존은 Amazon Haul로 $20 이하 저가 수요를 방어하면서 당일배송 로봇망과 Prime으로 고마진 브랜드 재구매를 장악했다.",
            tone: "info",
          },
        },
      },
    },

    // 5. Twin-Base Monopoly Architecture (diagram: architecture)
    {
      id: "flywheel",
      released: true,
      layout: "diagram",
      source: "AWS re:Invent 披露、Amazon Robotics 2026 公开数据、Amazon Leo 与 Zoox 商业化进展",
      zh: {
        title: "双底座耦合架构：自研芯片套利 × 百万机器人物理护城河",
        audioScript: [
          "很多人担心人工智能聊天机器人会不会颠覆电商搜索入口，但屏幕上的双底座架构图直接给出了最硬核的回答：纯软件大模型抢不走亚马逊的购物入口，因为聊天框没法在四个小时内把牙膏和处方药送到你家门口。",
          "在数字底座这边，亚马逊云叠加自研训练和推理芯片，一边吃下全球人工智能算力基础设施的过路费，一边用自研芯片把原本要交给英伟达的高额溢价转化成自家毛利护盾。",
          "在物理底座这边，超过一百万台仓储机器人和区域化前置仓网络，把单件履约成本压到极致、把当日达速度推到极限。消费者一有刚需就会直接打开亚马逊客户端下单，这就把年化八百亿美元的闭环高毛利广告牢牢锁在了生态内部。",
          "此外，这套双底座还免费附赠了低轨宽带卫星和无人驾驶出租车两张远期看涨期权，即便短期不贡献利润，也在持续拓宽长期想象空间。"
        ],
        stance: "纯软件大模型抢不走亚马逊的购物入口——因为聊天框没法在四小时内把牙膏和处方药送到你家门口",
        summary:
          "亚马逊在数字世界靠 AWS 与自研芯片收全球 AI 基础设施税，在物理世界靠 100 万+ 机器人把履约速度与单件成本压到极限，把搜索意图和 $800 亿闭环广告牢牢锁在 App 内部，再附赠低轨卫星与无人驾驶两张远期彩票。",
        diagram: {
          mode: "architecture",
          caption: "亚马逊“数字算力底座 + 物理履约底座 + 闭环变现 + 前沿期权”四层垄断飞轮",
          groups: [
            {
              title: "数字底座：AWS 云与自研芯片（S+ 级）",
              subtitle: "ARR $1,840 亿 · RPO $5,780 亿 · 38.65% OPM",
              tone: "core",
              nodes: [
                { title: "Trainium2 / Rainier", badge: "TCO -30~40%", metric: "50 万颗", note: "联合 Anthropic 建成全球最大级非英伟达训练集群，实证前沿模型工程可行性。" },
                { title: "Trainium3 / Trainium4", badge: "破壁兼容", metric: "3nm / NVLink", note: "Trainium3 144GB HBM3e 预售一空；Trainium4 原生支持 NVIDIA NVLink Fusion 混合组网。" },
                { title: "Amazon Bedrock", badge: "中立超市", metric: "多模型编排", note: "同时托管 Claude 5.x、OpenAI、Llama 与自研 Nova，既赚算力钱又收 API 过路费。" },
              ],
            },
            {
              title: "物理底座：Prime + 百万机器人履约（S 级）",
              subtitle: "北美 OPM 跃升至 7.73% · 国际转正至 3.77%",
              tone: "growth",
              nodes: [
                { title: "百万机器人集群", badge: "去人力拐点", metric: "100 万+ 台", note: "300+ 履约中心覆盖 ~75% 订单环节，Sequoia 入库提速 75%，Vulcan 触觉臂攻克易碎抓取。" },
                { title: "Prime 捆绑飞轮", badge: "零边际获客", metric: "次日/当日达", note: "物流年费顺带打包 Video、Music、RxPass 药房，切入流媒体与医疗几乎零获客成本。" },
              ],
            },
            {
              title: "高毛利变现：闭环广告与 Rufus AI",
              subtitle: "单季 $196.37 亿 · 年化 ~$800 亿",
              tone: "capital",
              nodes: [
                { title: "站内搜索 + Prime Video 广告", badge: "利润蓄水池", metric: "估 50–60% OPM", note: "全网最高购买转化意图流量，叠加零增量内容成本的 Prime Video 贴片，直接托举零售利润率。" },
                { title: "Rufus AI 导购闭环", badge: "免疫截流", metric: "App 内转化", note: "总结评论并对比参数，将生成式 AI 购物意图截留在履约最稳的封闭交易闭环内。" },
              ],
            },
            {
              title: "免费看涨期权：太空宽带与无人车（SOTP 记 $0）",
              subtitle: "当期全额费用化，远期千亿级期权",
              tone: "risk",
              nodes: [
                { title: "Amazon Leo 低轨卫星", badge: "百星在轨", metric: "$20 亿 制造基地", note: "原 Kuiper 更名，追加 $20 亿西雅图量产基地瞄准 2028，唯一能制衡 Starlink 的双寡头候补。" },
                { title: "Zoox 原生无人车", badge: "拉斯维加斯收费", metric: "接入 Uber", note: "无方向盘原生双向车型获联邦安全豁免并开启公众付费载客，向旧金山/奥斯汀/迈阿密扩张。" },
              ],
            },
          ],
          relations: [
            { from: "Trainium3/4", to: "AWS 38.7% OPM", label: "绕开英伟达税对冲高折旧", tone: "good" },
            { from: "100 万+ 机器人", to: "北美 OPM 7.73%", label: "打破 150 万员工线性扩张", tone: "good" },
            { from: "Prime + 广告", to: "OCF $1,683 亿", label: "持续造血反哺 AI 算力建厂", tone: "good" },
          ],
          callout: {
            title: "为什么外部 AI 聊天框抢不走亚马逊的生意？",
            body: "就算用户在 ChatGPT 或 Gemini 里花 3 分钟比完扫地机参数，最后点击购买依然会回到履约最快、退货最省心的 Prime 生态——物理仓网+百万机器人构成了纯软件公司无法跨越的真实摩擦力护城河。",
            tone: "tip",
          },
        },
      },
      en: {
        title: "Twin-Base Architecture: Custom Silicon × 1M-Robot Fulfillment",
        stance: "External AI chatbots cannot steal Amazon's checkout—a text box cannot deliver toothpaste and prescriptions in four hours",
        summary:
          "Digitally, AWS and Trainium collect the global AI infrastructure tax; physically, 1M+ warehouse robots crush cost-to-serve and lock shopping intent plus $80B of high-margin ads inside Prime, while throwing in satellite broadband and robotaxis for free.",
        diagram: {
          mode: "architecture",
          caption: "Amazon's Four-Layer Twin-Base Flywheel: Cloud Silicon + Robotics Logistics + Closed-Loop Ads + Free Options",
          groups: [
            {
              title: "Digital Base: AWS & Custom Silicon (S+)",
              subtitle: "$184B ARR · $578B RPO · 38.65% OPM",
              tone: "core",
              nodes: [
                { title: "Trainium2 / Rainier", badge: "30–40% TCO edge", metric: "~500k chips", note: "Built one of the largest non-NVIDIA frontier training clusters with Anthropic (Claude 5.x)." },
                { title: "Trainium3 / Trainium4", badge: "NVLink Fusion", metric: "3nm / 144GB", note: "Trainium3 sold out; Trainium4 natively supports NVIDIA NVLink Fusion for seamless mixed racks." },
                { title: "Amazon Bedrock", badge: "Neutral Hub", metric: "Multi-model", note: "Hosts Claude, OpenAI, Llama & Nova—monetizing both raw compute and enterprise API orchestration." },
              ],
            },
            {
              title: "Physical Base: Prime + 1M+ Robots (S)",
              subtitle: "North America OPM 7.73% · International 3.77%",
              tone: "growth",
              nodes: [
                { title: "1M+ Robotics Fleet", badge: "Labor Decoupling", metric: "~75% orders", note: "300+ fulfillment centers; Sequoia speeds stowing 75%, Vulcan tactile arms pick fragile top/bottom bins." },
                { title: "Prime Bundle Engine", badge: "~0 CAC", metric: "Same-day", note: "Shipping subscription bundles Video, Music & RxPass, letting Amazon enter streaming & pharmacy at near-zero CAC." },
              ],
            },
            {
              title: "High-Margin Monetization: Ads & Rufus AI",
              subtitle: "$19.64B Q3 · ~$80B Run-Rate",
              tone: "capital",
              nodes: [
                { title: "Sponsored + Prime Video Ads", badge: "Profit Pool", metric: "~50–60% OPM", note: "Highest-intent purchase search plus near-zero incremental cost Prime Video slots power retail margin expansion." },
                { title: "Rufus AI Shopping", badge: "Anti-Disintermediation", metric: "Closed Loop", note: "Summarizes reviews and compares specs directly inside Amazon App, trapping generative commerce intent." },
              ],
            },
            {
              title: "Free Call Options: Space & Autonomy ($0 in SOTP)",
              subtitle: "Fully expensed in today's P&L",
              tone: "risk",
              nodes: [
                { title: "Amazon Leo Satellites", badge: "100+ in Orbit", metric: "$2B Factory", note: "Renamed from Kuiper; Seattle manufacturing hub targets 2028 scale as the sole credible Starlink rival." },
                { title: "Zoox Robotaxis", badge: "Paid Rides Live", metric: "Las Vegas", note: "Purpose-built bidirectional vehicle won federal exemption, launched paid public rides, and integrates with Uber." },
              ],
            },
          ],
          relations: [
            { from: "Trainium3/4", to: "AWS 38.7% OPM", label: "Avoids NVIDIA tax to absorb D&A", tone: "good" },
            { from: "1M+ Robots", to: "NA OPM 7.73%", label: "Breaks linear headcount scaling", tone: "good" },
            { from: "Prime + Ads", to: "$168.3B TTM OCF", label: "Self-funds AI infrastructure build", tone: "good" },
          ],
          callout: {
            title: "Why AI Chatbots Won't Disintermediate Amazon",
            body: "Even if shoppers compare specs in ChatGPT or Gemini, fulfillment speed and frictionless returns pull the checkout back to Prime—a physical moat of 1M+ robots and regional hubs that pure software cannot replicate.",
            tone: "tip",
          },
        },
      },
      ja: {
        title: "双発独占アーキテクチャ：自社チップ裁定 × 100万台ロボットの物理的堀",
        stance: "純ソフトウェアのAIチャットボットはアマゾンの購買入口を奪えない――チャット欄は4時間以内に歯磨き粉と処方薬を玄関へ届けられないからだ",
        summary:
          "デジタル世界ではAWSと自社チップで世界のAIインフラ税を徴収し、物理世界では100万台超のロボットで配送速度と1個当たりコストを極限まで圧縮。購買意図と$800億のクローズドループ広告をアプリ内に囲い込み、さらに低軌道衛星と自動運転の無料コールオプションまで付いてくる。",
        diagram: {
          mode: "architecture",
          caption: "アマゾン「デジタル計算基盤＋物理物流基盤＋閉ループ収益化＋先端オプション」4層独占フライホイール",
          groups: [
            {
              title: "デジタル基盤：AWSクラウド＆自社チップ（S+級）",
              subtitle: "ARR $1,840億・RPO $5,780億・OPM 38.65%",
              tone: "core",
              nodes: [
                { title: "Trainium2 / Rainier", badge: "TCO -30~40%", metric: "50万基", note: "Anthropicと世界最大級の非NVIDIA学習クラスターを構築し、最先端モデルでの実用性を実証。" },
                { title: "Trainium3 / Trainium4", badge: "NVLink互換", metric: "3nm / 144GB", note: "Trainium3（144GB HBM3e）は完売；Trainium4はNVIDIA NVLink Fusionの混載構成にネイティブ対応。" },
                { title: "Amazon Bedrock", badge: "中立ハブ", metric: "マルチモデル", note: "Claude 5.x・OpenAI・Llama・自社Novaを同時提供し、計算資源とAPI仲介の双方で収益化。" },
              ],
            },
            {
              title: "物理基盤：Prime＋100万台超ロボット物流（S級）",
              subtitle: "北米OPM 7.73%へ上昇・国際は3.77%へ黒字定着",
              tone: "growth",
              nodes: [
                { title: "100万台超ロボット群", badge: "脱人海戦術", metric: "注文の約75%", note: "300超の物流拠点で稼働。Sequoiaが棚入れを75%高速化し、触覚アームVulcanが壊れ物ピッキングを突破。" },
                { title: "Primeバンドル循環", badge: "獲得費ほぼゼロ", metric: "当日・翌日配送", note: "配送年会費にVideo・Music・RxPass薬局を束ね、動画配信や医療へほぼゼロCACで参入。" },
              ],
            },
            {
              title: "高粗利マネタイズ：閉ループ広告＆Rufus AI",
              subtitle: "Q3 $196.37億・年率約$800億",
              tone: "capital",
              nodes: [
                { title: "検索連動＋Prime Video広告", badge: "利益貯水池", metric: "推定OPM 50–60%", note: "購買意欲が最も高い検索枠に加え、追加コンテンツ費ゼロのPrime Video広告が小売利益率を押し上げ。" },
                { title: "Rufus AI購買閉ループ", badge: "中抜き耐性", metric: "アプリ内完結", note: "レビュー要約やスペック比較をアプリ内で完結させ、生成AI経由の購買意欲を自社決済に留める。" },
              ],
            },
            {
              title: "無料コールオプション：衛星通信＆自動運転（SOTPでは$0計上）",
              subtitle: "当期全額費用処理、将来の数千億ドル級オプション",
              tone: "risk",
              nodes: [
                { title: "Amazon Leo 低軌道衛星", badge: "100機超稼働", metric: "$20億工場", note: "旧Kuiperから改称。シアトル$20億量産拠点で2028年量産を目指し、Starlink唯一の対抗馬へ。" },
                { title: "Zoox 専用ロボタクシー", badge: "ラスベガス有料化", metric: "Uber連携", note: "ハンドルレス双方向車両が連邦安全免除を取得し一般有料運行を開始、SF・オースティン・マイアミへ拡大。" },
              ],
            },
          ],
          relations: [
            { from: "Trainium3/4", to: "AWS 38.7% OPM", label: "NVIDIA税回避で高償却を吸収", tone: "good" },
            { from: "100万台超ロボット", to: "北米OPM 7.73%", label: "150万人雇用の線形膨張を打破", tone: "good" },
            { from: "Prime＋広告", to: "OCF $1,683億", label: "継続的なキャッシュ創出でAI投資を支える", tone: "good" },
          ],
          callout: {
            title: "外部AIチャットボットがアマゾンの商圏を奪えない理由",
            body: "仮に消費者がChatGPTやGeminiで3分間ロボット掃除機を比較しても、最終的な購入ボタンは最速配送かつ返品が最も簡単なPrimeへ戻ってくる。100万台超のロボットと地域ハブ網は純ソフトウェア企業が決して越えられない物理的参入障壁だ。",
            tone: "tip",
          },
        },
      },
      ko: {
        title: "쌍발 독점 아키텍처: 자체 칩 차익 × 100만 로봇의 물리적 해자",
        stance: "순수 소프트웨어 AI 챗봇은 아마존의 쇼핑 관문을 뺏지 못한다――채팅창은 4시간 만에 치약과 처방약을 현관 앞에 배달할 수 없기 때문",
        summary:
          "디지털 세계에서는 AWS와 자체 칩으로 글로벌 AI 인프라 통행세를 걷고, 물리 세계에서는 100만 대 이상의 로봇으로 배송 속도와 건당 원가를 극한까지 낮춰 쇼핑 의도와 $800억 폐쇄형 광고를 앱 안에 묶어두며, 저궤도 위성과 자율주행 복권까지 무료로 얹어준다.",
        diagram: {
          mode: "architecture",
          caption: "아마존 ‘디지털 연산 기반 + 물리 풀필먼트 기반 + 폐쇄형 수익화 + 미래 옵션’ 4층 독점 플라이휠",
          groups: [
            {
              title: "디지털 기반: AWS 클라우드 & 자체 칩(S+급)",
              subtitle: "ARR $1,840억 · RPO $5,780억 · OPM 38.65%",
              tone: "core",
              nodes: [
                { title: "Trainium2 / Rainier", badge: "TCO -30~40%", metric: "50만 칩", note: "Anthropic과 세계 최대급 비엔비디아 학습 클러스터를 구축해 프런티어 모델 실전성 입증." },
                { title: "Trainium3 / Trainium4", badge: "NVLink 호환", metric: "3nm / 144GB", note: "Trainium3(144GB HBM3e) 완판; Trainium4는 NVIDIA NVLink Fusion 혼합 구성을 기본 지원." },
                { title: "Amazon Bedrock", badge: "중립 허브", metric: "멀티모델", note: "Claude 5.x·OpenAI·Llama·자체 Nova를 동시 호스팅하며 연산료와 API 통행세를 이중 수취." },
              ],
            },
            {
              title: "물리 기반: Prime + 100만 로봇 풀필먼트(S급)",
              subtitle: "북미 OPM 7.73% 도약 · 해외 3.77% 흑자 안착",
              tone: "growth",
              nodes: [
                { title: "100만+ 로봇 군단", badge: "인력 탈동조화", metric: "주문의 약 75%", note: "300여 물류센터 가동. Sequoia가 입고 속도를 75% 높이고 촉각 로봇팔 Vulcan이 파손 우려 품목까지 처리." },
                { title: "Prime 번들 플라이휠", badge: "획득비 거의 0", metric: "당일·익일배송", note: "배송 멤버십에 Video·Music·RxPass 약국을 묶어 스트리밍과 헬스케어에 사실상 0 CAC로 진입." },
              ],
            },
            {
              title: "고마진 수익화: 폐쇄형 광고 & Rufus AI",
              subtitle: "3분기 $196.37억 · 연환산 약 $800억",
              tone: "capital",
              nodes: [
                { title: "검색광고 + Prime Video 광고", badge: "이익 저수지", metric: "추정 OPM 50–60%", note: "구매 전환 의도가 가장 높은 검색 트래픽과 추가 콘텐츠 원가 없는 Prime Video 광고가 리테일 마진 견인." },
                { title: "Rufus AI 쇼핑 폐쇄 루프", badge: "이탈 차단", metric: "앱 내 전환", note: "리뷰 요약과 스펙 비교를 앱 내에서 완결해 생성형 AI 쇼핑 수요를 자체 결제망에 고정." },
              ],
            },
            {
              title: "무료 콜옵션: 우주 광대역 & 로보택시(SOTP $0 반영)",
              subtitle: "당기 전액 비용 처리, 장기 수천억 달러 옵션",
              tone: "risk",
              nodes: [
                { title: "Amazon Leo 저궤도 위성", badge: "100기+ 궤도", metric: "$20억 공장", note: "구 Kuiper에서 개명. 시애틀 $20억 양산 거점으로 2028년 본격화, Starlink의 유일한 대항마." },
                { title: "Zoox 전용 로보택시", badge: "라스베이거스 유료", metric: "Uber 연동", note: "운전대 없는 양방향 차량이 연방 안전면제를 획득해 유료 운행 개시, SF·오스틴·마이애미로 확장." },
              ],
            },
          ],
          relations: [
            { from: "Trainium3/4", to: "AWS 38.7% OPM", label: "엔비디아 세금 우회로 고상각 상쇄", tone: "good" },
            { from: "100만+ 로봇", to: "북미 OPM 7.73%", label: "150만 인력 선형 팽창 구조 타파", tone: "good" },
            { from: "Prime + 광고", to: "OCF $1,683억", label: "지속 현금창출로 AI 인프라 투자 재원 공급", tone: "good" },
          ],
          callout: {
            title: "외부 AI 챗봇이 아마존의 커머스를 대체하지 못하는 이유",
            body: "소비자가 ChatGPT나 Gemini에서 3분간 로봇청소기 스펙을 비교하더라도 최종 결제 버튼은 배송이 가장 빠르고 반품이 가장 편한 Prime으로 돌아온다. 100만 로봇과 지역 물류 허브는 순수 소프트웨어 기업이 넘을 수 없는 물리적 해자다.",
            tone: "tip",
          },
        },
      },
    },

    // 6. Shadow Balance Sheet & Generalized Debt Bridge (bridge)
    {
      id: "anthropic-shadow",
      released: true,
      layout: "bridge",
      source: "Amazon Q3 2026 Form 10-Q Note 4（债务与租赁）、Fair Value 附注及 2026-12 可转债公告",
      zh: {
        title: "财务排雷：广义 $4,658 亿刚性债租 vs. Anthropic 双轨影子账本",
        audioScript: [
          "这一章我们专门给亚马逊的资产负债表做一次外科手术式的排雷。空头最喜欢吓唬人的数字，是把表内债务、十二月新发可转债以及藏在财报附注里的表外未起租数据中心租约全部加起来，广义刚性债租高达四千六百五十八亿美元。",
          "光表外未起租的数据中心租约就有一千六百四十九亿美元，这确实说明重资产建厂带来的长期刚性承诺非常庞大。但如果我们按严格金融口径拆开看，扣掉账面现金和短债后的纯金融净负债其实只有七百一十九亿美元，不到过去十二个月经营现金流的零点四三倍，根本不存在短期偿债危机。",
          "更精彩的是资产端的双轨影子账本。亚马逊投资人工智能独角兽的资产被拆成了两块：一块是进利润表的优先股，账面约九百二十五亿美元；另一块是藏在资产负债表其他综合收益里的可转债，账面高达一千四百六十二亿美元。",
          "两块合并还原并严格扣税、再打八五折后，这笔影子家底依然值约二千三百亿美元，相当于把纯金融净债整整覆盖了三点二倍。"
        ],
        stance: "表内债、12 月可转债加表内外租约高达 $4,658 亿；但纯金融净债仅 $719 亿，且被 Anthropic 税后净值覆盖 3.2 倍",
        summary:
          "看亚马逊资产负债表必须做两道穿透：负债端不能只看“长期借款”，要把 10-Q Note 4 里藏在表外的 $1,649 亿未起租数据中心租约一并亮底；资产端则必须把进利润表的优先股（$925 亿）和藏在 AOCI 的可转债（$1,462 亿）合并还原真实家底。",
        bridge: {
          caption: "截至 2026 Q3（+12 月新债）纯金融净负债全口径调节桥（单位：亿美元，exact 1,731 + 130 − 1,142 = 719）",
          steps: [
            {
              label: "1. 表内长期有息债务",
              value: 1731,
              kind: "base",
              display: "$1,731 亿",
              note: "账面值 $1,731.3 亿（面值 $1,809 亿），9 个月暴增 +$1,075 亿（多币种债+定贷+担保信贷）。",
            },
            {
              label: "2. 加：12 月新发可转债",
              value: 130,
              kind: "add",
              display: "+$130 亿",
              note: "2030 到期 0.75% 低息可转债（最高 $150 亿），配 $524.96 Capped Call，年省息 $4.5–5.0 亿。",
            },
            {
              label: "3. 减：广义现金及有价证券",
              value: -1142,
              kind: "sub",
              display: "-$1,142 亿",
              note: "现金 $557.8 亿 + 短期有价证券 $584.6 亿 = $1,142.4 亿高流动性现金池。",
            },
            {
              label: "= 纯金融净负债",
              value: 719,
              kind: "total",
              display: "$719 亿",
              note: "四项核对：1,731 + 130 − 1,142 = 719（0.43x TTM OCF），被 Anthropic 税后折价净值 $2,300 亿覆盖 3.2x！",
            },
          ],
        },
        formula: {
          title: "9M 2026 主业去噪净利润 & Anthropic 影子股权折现公式",
          expression: "9M 主业净利 = ($793.89 亿 OP + $36.17 亿 息收 − $38.05 亿 息支) × (1 − 23%) = $609.85 亿 (~$610 亿)",
          variables: [
            { symbol: "$683.6 亿", meaning: "9M 利润表 Other income 非经营项（含 $628.5 亿 Anthropic 优先股浮盈），估值必须 100% 剥离" },
            { symbol: "$1,403 亿", meaning: "藏在资产负债表 AOCI 的 Anthropic 可转债（AFS Debt，账面 $1,462 亿）未实现收益，未进利润表" },
            { symbol: "$2,300 亿", meaning: "IPO 后税前经济价值 ~$3,500 亿 × (1 − 23% 税) × (1 − 15% 流动性/12% 上限/循环折价) = $2,291 亿" },
          ],
          note: "表内租约 $1,148 亿 + Note 4 表外未起租租约 $1,649 亿（近 70% 在 2030 年后到期）使广义债务+租赁承诺达 $4,658 亿，但经营租金已在 EBIT 中扣减，用 EV/EBIT 估值时不可重复扣除。",
        },
        appendix: {
          title: "展开核对：Anthropic 双轨会计错配表 & 广义 $4,658 亿债租清单",
          intro: "清晰区分进入利润表的优先股、藏在 AOCI 的可转债，以及表内外长期租赁承诺：",
          items: [
            { label: "Anthropic 优先股（Class N）", value: "$925 亿（9 月底）", note: "权益工具：+$628.5 亿浮盈直入利润表 Other income；IPO 后约 19 亿股（~14.6% 直接持股）" },
            { label: "Anthropic 可转债（AFS）", value: "$1,462 亿（9 月底）", note: "可供出售债务：+$1,403 亿浮盈藏于 AOCI 未进利润表；潜在可转 ~17 亿股（合计 ~35–36 亿股，受 12% 治理上限约束）" },
            { label: "表内已确认租赁负债", value: "$1,148 亿", note: "经营租约 $1,003 亿 + 融资租约 $145 亿（租金已在各分部营业利润中扣除）" },
            { label: "表外未起租租赁承诺", value: "$1,649 亿", note: "10-Q Note 4 关键表外雷区：近 70%（$1,148 亿）在 2030 年后到期，锁定长期刚性数据中心租金" },
          ],
        },
      },
      en: {
        title: "Forensic Audit: $465.8B Debt & Leases vs. Anthropic Shadow Ledger",
        stance: "On- and off-balance-sheet obligations total $465.8B, yet pure net financial debt is just $71.9B—covered 3.2x by after-tax Anthropic equity",
        summary:
          "Reading Amazon's balance sheet requires two x-rays: on liabilities, Note 4 hides $164.9B of uncommenced data-center leases; on assets, GAAP splits Anthropic between P&L preferred stock ($92.5B) and AOCI convertible notes ($146.2B), hiding the true net-worth cushion.",
        bridge: {
          caption: "Q3 2026 (+Dec Convert) Pure Net Financial Debt Zero-Diff Bridge ($100M scale; exact 1,731 + 130 − 1,142 = 719)",
          steps: [
            {
              label: "1. Long-Term Debt (Carrying)",
              value: 1731,
              kind: "base",
              display: "$173.1B",
              note: "$173.13B carrying ($180.9B face), up +$107.5B in 9 months across multi-currency bonds, term loans & credit lines.",
            },
            {
              label: "2. Add: Dec 0.75% Convert",
              value: 130,
              kind: "add",
              display: "+$13.0B",
              note: "2030 convertible notes (up to $15B) paired with $524.96 Capped Call, saving $450M–$500M cash interest/yr.",
            },
            {
              label: "3. Less: Cash & Marketable Sec.",
              value: -1142,
              kind: "sub",
              display: "-$114.2B",
              note: "$55.78B cash & equivalents + $58.46B marketable securities = $114.24B liquidity pool.",
            },
            {
              label: "= Pure Net Financial Debt",
              value: 719,
              kind: "total",
              display: "$71.9B",
              note: "Exact zero-diff: 1,731 + 130 − 1,142 = 719 (0.43x TTM OCF)—covered 3.2x by ~$230B after-tax Anthropic value.",
            },
          ],
        },
        formula: {
          title: "9M 2026 Core Operating Net Income & Shadow Equity Haircut",
          expression: "9M Core NI = ($79,389M EBIT + $3,617M Int Inc − $3,805M Int Exp) × (1 − 23%) = $60,985M (~$61.0B)",
          variables: [
            { symbol: "$68.36B", meaning: "9M Other income (incl. $62.85B Anthropic preferred revaluation)—100% stripped from operating valuation" },
            { symbol: "$140.3B", meaning: "Unrealized gain on Anthropic AFS convertible notes ($146.2B book) parked inside AOCI, bypassing the P&L" },
            { symbol: "$230B", meaning: "~$350B post-IPO economic value × (1 − 23% tax) × (1 − 15% liquidity/cap/round-trip discount) = $229.1B" },
          ],
          note: "Adding $114.8B on-BS leases and $164.9B off-BS uncommenced leases yields $465.8B total commitments, but operating rent is already expensed inside EBIT—avoid double-penalizing in EV/EBIT multiples.",
        },
        appendix: {
          title: "Schedule: Dual-Track Anthropic Accounting & $465.8B Obligations",
          intro: "Complete separation of P&L preferred stock, AOCI convertibles, and on-/off-balance-sheet leases:",
          items: [
            { label: "Anthropic Preferred (Class N)", value: "$92.5B (Q3 book)", note: "Equity security: +$62.85B gain hit 9M P&L Other income; ~1.9B Class N shares (~14.6% direct) post-IPO" },
            { label: "Anthropic Convertibles (AFS)", value: "$146.2B (Q3 book)", note: "AFS debt: +$140.3B gain sits in AOCI off-P&L; ~1.7B potential shares (~3.5–3.6B total, 12% governance cap)" },
            { label: "On-BS Lease Liabilities", value: "$114.8B", note: "$100.3B operating + $14.5B finance leases (operating lease expense already deducted in segment EBIT)" },
            { label: "Off-BS Uncommenced Leases", value: "$164.9B", note: "10-Q Note 4 watch item: ~70% ($114.8B) matures after 2030, locking long-term data-center rent" },
          ],
        },
      },
      ja: {
        title: "財務レントゲン：広義$4,658億の債務・リース vs. Anthropic二重影台帳",
        stance: "オン・オフバランス債務・リース総額は$4,658億に上るが、純金融負債は$719億のみで税引後Anthropic持分が3.2倍カバー",
        summary:
          "アマゾンの貸借対照表には二段階の透視が必要だ。負債側では10-Q Note 4に潜む$1,649億の未開始データセンターリースまで洗い出す必要があり、資産側では損益計算書に入る優先株（$925億）とAOCIに隠れる転換社債（$1,462億）を合算して真の純資産厚みを復元すべきだ。",
        bridge: {
          caption: "2026年Q3（＋12月転換社債）純金融負債 完全突合ブリッジ（単位：億ドル、1,731 + 130 − 1,142 = 719）",
          steps: [
            {
              label: "1. オンバランス長期有利子負債",
              value: 1731,
              kind: "base",
              display: "$1,731億",
              note: "簿価$1,731.3億（額面$1,809億）、9カ月で+$1,075億急増（多通貨社債・タームローン・信用枠）。",
            },
            {
              label: "2. 加算：12月発行0.75%転換社債",
              value: 130,
              kind: "add",
              display: "+$130億",
              note: "2030年満期0.75%低利転換社債（最大$150億）、$524.96 Capped Call付帯で年$4.5〜5.0億の利払い節約。",
            },
            {
              label: "3. 控除：現金及び有価証券",
              value: -1142,
              kind: "sub",
              display: "-$1,142億",
              note: "現金$557.8億＋短期有価証券$584.6億＝$1,142.4億の高流動性キャッシュプール。",
            },
            {
              label: "＝ 純金融負債",
              value: 719,
              kind: "total",
              display: "$719億",
              note: "完全突合：1,731 + 130 − 1,142 = 719（TTM OCFの0.43倍）。税引後Anthropic純価値$2,300億が3.2倍カバー。",
            },
          ],
        },
        formula: {
          title: "2026年9M 本業コア純利益 ＆ Anthropic影の持分評価式",
          expression: "9M本業純利益 = ($793.89億 営業益 + $36.17億 受取利息 − $38.05億 支払利息) × (1 − 23%) = $609.85億（約$610億）",
          variables: [
            { symbol: "$683.6億", meaning: "9M損益計算書の営業外収益（Anthropic優先株評価益$628.5億含む）――本業バリュエーションでは100%除外" },
            { symbol: "$1,403億", meaning: "貸借対照表AOCIに潜むAnthropic転換社債（AFS債券、簿価$1,462億）の未実現評価益（P&L非経由）" },
            { symbol: "$2,300億", meaning: "上場後税引前経済価値約$3,500億 × (1 − 23%税) × (1 − 15%流動性・12%議決権上限・循環割引) = $2,291億" },
          ],
          note: "オンバランスリース$1,148億＋Note 4オフバランス未開始リース$1,649億（約70%が2030年以降満期）を加えると広義債務・リース承諾は$4,658億に達するが、オペレーティングリース料はすでにEBITから控除済みでありEV/EBIT評価での二重控除は禁物。",
        },
        appendix: {
          title: "明細一覧：Anthropic二本立て会計と広義$4,658億債務・リース",
          intro: "P&L計上の優先株、AOCI計上の転換社債、およびオン・オフバランス長期リース承諾の整理：",
          items: [
            { label: "Anthropic優先株（Class N）", value: "$925億（9月末簿価）", note: "資本性金融商品：+$628.5億の評価益が9M P&L営業外へ直入；IPO後約19億株（直接持分約14.6%）" },
            { label: "Anthropic転換社債（AFS）", value: "$1,462億（9月末簿価）", note: "売却可能有価証券：+$1,403億の評価益がAOCIに滞留（P&L外）；潜在転換約17億株（合計約35〜36億株、12%統治上限あり）" },
            { label: "オンバランス・リース負債", value: "$1,148億", note: "オペレーティングリース$1,003億＋ファイナンスリース$145億（賃料は各セグメント営業利益で控除済み）" },
            { label: "オフバランス未開始リース承諾", value: "$1,649億", note: "10-Q Note 4の重要注視項目：約70%（$1,148億）が2030年以降に満期到来、長期データセンター賃料を固定化" },
          ],
        },
      },
      ko: {
        title: "재무 엑스레이: 광의 $4,658억 부채·리스 vs. Anthropic 이중 그림자 장부",
        stance: "장부 내외 부채·리스 약정은 $4,658억에 달하나, 순금융부채는 $719억뿐이며 세후 Anthropic 지분이 3.2배 방어",
        summary:
          "아마존 재무상태표는 두 번 투시해야 한다. 부채 측면에서는 10-Q Note 4에 숨은 $1,649억 미개시 데이터센터 리스까지 드러내야 하며, 자산 측면에서는 손익계산서로 들어간 우선주($925억)와 AOCI에 묻힌 전환사채($1,462억)를 합산해야 진짜 순자산 쿠션이 보인다.",
        bridge: {
          caption: "2026년 3분기(+12월 전환사채) 순금융부채 무오차 브리지(단위: 억 달러, 1,731 + 130 − 1,142 = 719)",
          steps: [
            {
              label: "1. 장부상 장기이자부부채",
              value: 1731,
              kind: "base",
              display: "$1,731억",
              note: "장부가 $1,731.3억(액면 $1,809억), 9개월간 +$1,075억 급증(다통화 회사채·텀론·신용한도).",
            },
            {
              label: "2. 가산: 12월 발행 0.75% 전환사채",
              value: 130,
              kind: "add",
              display: "+$130억",
              note: "2030년 만기 0.75% 저금리 전환사채(최대 $150억), $524.96 Capped Call 결합으로 연 $4.5~5.0억 이자 절감.",
            },
            {
              label: "3. 차감: 현금 및 시장성 유가증권",
              value: -1142,
              kind: "sub",
              display: "-$1,142억",
              note: "현금 $557.8억 + 단기 시장성 증권 $584.6억 = $1,142.4억 고유동성 현금 풀.",
            },
            {
              label: "= 순금융부채",
              value: 719,
              kind: "total",
              display: "$719억",
              note: "정확 일치: 1,731 + 130 − 1,142 = 719(TTM OCF의 0.43배), 세후 Anthropic 순가치 $2,300억이 3.2배 커버.",
            },
          ],
        },
        formula: {
          title: "2026년 9M 본업 순이익 & Anthropic 그림자 지분 할인 공식",
          expression: "9M 본업 순이익 = ($793.89억 영업익 + $36.17억 이자수익 − $38.05억 이자비용) × (1 − 23%) = $609.85억(약 $610억)",
          variables: [
            { symbol: "$683.6억", meaning: "9M 손익계산서 기타수익(Anthropic 우선주 평가익 $628.5억 포함) ―― 본업 밸류에이션 시 100% 제거" },
            { symbol: "$1,403억", meaning: "재무상태표 AOCI에 숨겨진 Anthropic 전환사채(AFS 채권, 장부가 $1,462억) 미실현 평가익(손익 미반영)" },
            { symbol: "$2,300억", meaning: "상장 후 세전 경제가치 약 $3,500억 × (1 − 23% 세금) × (1 − 15% 유동성·12% 한도·순환할인) = $2,291억" },
          ],
          note: "장부 내 리스 $1,148억 + Note 4 장부 외 미개시 리스 $1,649억(약 70%가 2030년 이후 만기)을 합치면 광의 부채·리스 약정은 $4,658억이나, 운용리스료는 이미 EBIT에서 차감되므로 EV/EBIT 평가 시 이중 차감해서는 안 된다.",
        },
        appendix: {
          title: "상세 내역: Anthropic 이중 회계 불일치 및 광의 $4,658억 약정 목록",
          intro: "손익계산서 우선주, AOCI 전환사채, 장부 내외 장기 리스 약정의 명확한 구분:",
          items: [
            { label: "Anthropic 우선주(Class N)", value: "$925억(9월 말 장부)", note: "지분증권: +$628.5억 평가익이 9M 손익 기타수익에 직반영; IPO 후 약 19억 주(직접 지분 약 14.6%)" },
            { label: "Anthropic 전환사채(AFS)", value: "$1,462억(9월 말 장부)", note: "매도가능채권: +$1,403억 평가익이 AOCI에 적립(손익 미반영); 잠재 전환 약 17억 주(합계 약 35~36억 주, 12% 지배력 한도)" },
            { label: "장부 내 인식 리스부채", value: "$1,148억", note: "운용리스 $1,003억 + 금융리스 $145억(운용리스료는 각 부문 영업이익에 기차감)" },
            { label: "장부 외 미개시 리스 약정", value: "$1,649억", note: "10-Q Note 4 핵심 점검 항목: 약 70%($1,148억)가 2030년 이후 만기 도래, 장기 데이터센터 임차료 고정" },
          ],
        },
      },
    },

    // 7. Governance, Capped Call vs SBC Dilution (compare)
    {
      id: "governance-debt",
      released: true,
      layout: "compare",
      source: "Amazon 2026 DEF 14A 委托书（2026-04-09）、2026-12 可转债公告、Q3 2026 10-Q 股本与现金流明细",
      zh: {
        title: "资本工程 vs. 稀释警报：0.75% 可转债盾牌与 Mag7 最弱回购",
        audioScript: [
          "屏幕左右两侧的对照，把亚马逊管理层在资本配置上的两面性拍得清清楚楚。",
          "左侧是堪称教科书级别的低息融资工程。亚马逊维持一股一权的清晰治理结构，首席执行官团队发行的可转债票面利率低至百分之零点七五，同时配套了封顶看涨期权，大幅抬高了真正触发股权稀释的价格门槛，在利率高企的环境里精明地锁住了廉价长钱。",
          "但看右侧，则是亚马逊在科技七巨头里最明显的扣分项：零分红、几乎零回购，同时每年还要给高管和工程师发放约二百一十亿美元的股权激励。",
          "这就导致亚马逊的流通股本每年都在以约百分之一点五的速度净膨胀。所以在给亚马逊算目标价时，绝对不能只看当前股本，必须把未来持续的股权稀释提前算进分母里。"
        ],
        stance: "治理透明度与可转债金融工程堪称教科书，但零分红 + 零回购 + 年化 $210 亿 SBC 让亚马逊持续处于净稀释",
        summary:
          "就像一位极度节俭、精于低息借钱的实业家，却每年习惯给高管和工程师发 $210 亿新股而不肯回购注销：左侧是 Andy Jassy 一股一权治理与 0.75% Capped Call 的精明套利，右侧则是 Mag7 中最薄弱的股东直接回报纪律。",
        compare: {
          left: {
            name: "精明资本工程与治理优势（做对了什么）",
            lines: [
              "一股一权最优透明度：无双层超级投票权；Bezos 持股 ~8.2%–8.8%（>8.84 亿股）按 10b5-1 平滑减持资助 Blue Origin",
              "CEO 周期高度适配：Andy Jassy 2025 基本年薪仅 $36.5 万（总薪酬 ~$210 万），利益全绑长期 RSU；3 年把北美 OPM 拉至 7.84%",
              "0.75% 2030 可转债套利：12 月发 $130 亿（最高 $150 亿），比同期限直债省息 350–400 个基点（每年省现金利息 $4.5–5.0 亿）",
              "$524.96 Capped Call 防稀释盾：斥资 $13.85 亿买封顶看涨期权，在股价翻倍至 $524.96（市值超 $5.7 万亿）前几乎零股本稀释",
            ],
          },
          right: {
            name: "真实股本稀释警报（最薄弱的短板）",
            lines: [
              "年化 SBC 高达 ~$210 亿：2026 9M 股权激励费用 $154.76 亿（Q3 单季 $54.06 亿，占营收 2.65%），绝对值依然庞大",
              "零分红 + 近乎零回购：2025 9M 与 2026 9M 现金股息与公开回购均为 $0，现金全数留存砸向 AI 算力基建",
              "持续净稀释状态：Q3 加权稀释股本达 109.29 亿股（基础 107.97 亿股），年化总股本持续膨胀约 +1.2%–1.5%",
              "买方估值铁律：严禁剔除 SBC 算“调整后自由现金流”，且 2027E 远期 EPS 必须强制按 110.9 亿稀释股本折算",
            ],
          },
        },
      },
      en: {
        title: "Capital Engineering vs. Dilution: 0.75% Capped Call & Zero Buybacks",
        stance: "One-share-one-vote governance and convertible arbitrage are textbook, yet $0 buybacks against $21B SBC mean steady net dilution",
        summary:
          "Picture a frugal builder who borrows at 0.75% while issuing $21B of new shares to staff every year without buying back a single share: on the left sits elite governance and Capped Call engineering; on the right sits Mag7's weakest direct capital-return discipline.",
        compare: {
          left: {
            name: "Capital Engineering & Governance Edge",
            lines: [
              "One-share-one-vote governance: no super-voting stock; Jeff Bezos (~8.2%–8.8%, >884M shares) sells predictably via 10b5-1 plans for Blue Origin",
              "High CEO cycle fit: Andy Jassy's $365k base salary (~$2.1M total FY25 pay) ties wealth to long-term RSUs; lifted NA OPM to 7.84% in 3 years",
              "0.75% 2030 convertible arbitrage: $13B raised in Dec (up to $15B), saving 350–400 bps vs straight debt ($450M–$500M annual cash interest saved)",
              "$524.96 Capped Call shield: $1.385B overlay lifts effective dilution hurdle +100% above issue price ($5.7T+ cap)—near-zero dilution for years",
            ],
          },
          right: {
            name: "Net Dilution Warning (Weakest in Mag7)",
            lines: [
              "~$21B annualized SBC: 9M 2026 stock-based comp totaled $15.48B ($5.41B in Q3, 2.65% of sales)—a massive ongoing real economic cost",
              "$0 dividends & $0 buybacks: both 9M 2025 and 9M 2026 saw zero dividends and zero open-market buybacks as cash funds AI plants",
              "Persistent share creep: Q3 diluted shares reached 10.929B (vs 10.797B basic), compounding annual share dilution at +1.2%–1.5%",
              "Buy-side rule: never add back SBC to fabricate 'adjusted FCF', and model 2027E EPS strictly on 11.09B diluted shares",
            ],
          },
        },
      },
      ja: {
        title: "資本エンジニアリング vs. 希薄化警報：0.75%転換社債の盾とMag7最弱の自社株買い",
        stance: "1株1議決権の統治と転換社債設計は教科書級の巧みさだが、無配＋自社株買いゼロ＋年率$210億SBCによる継続的な純希薄化が弱点",
        summary:
          "0.75%という超低利で巧みに資金調達する倹約家の実業家が、毎年$210億もの新株を従業員に配りながら1株も自社株買いしない構図だ。左側にはアンディ・ジャシー体制の明朗なガバナンスとCapped Callの妙技、右側にはMag7最弱の株主直接還元規律が並ぶ。",
        compare: {
          left: {
            name: "巧みな資本エンジニアリングとガバナンス優位",
            lines: [
              "1株1議決権の透明性：種類株による超議決権なし；ベゾス氏（持分約8.2%〜8.8%、8.84億株超）は10b5-1計画で規則的に売却しBlue Originへ拠出",
              "CEOの周期適合性：アンディ・ジャシー氏の2025年基本給は$36.5万（総報酬約$210万）で長期RSUに完全連動；3年で北米OPMを7.84%へ引き上げ",
              "0.75% 2030年満期転換社債の裁定：12月に$130億（最大$150億）を発行、普通社債比350〜400bps低い利率で年間$4.5〜5.0億の現金利息を節約",
              "$524.96 Capped Callの希薄化防壁：$13.85億で上限付コールを購入し、株価が2倍の$524.96（時価総額$5.7兆超）に達するまで実質希薄化ゼロを実現",
            ],
          },
          right: {
            name: "実質株式希薄化の警報（Mag7最弱の短所）",
            lines: [
              "年率約$210億の巨額SBC：2026年9Mの株式報酬費用は$154.76億（Q3単独$54.06億、売上比2.65%）と絶対額が依然極めて大きい",
              "無配＋自社株買いゼロ：2025年9M・2026年9Mともに現金配当・市場買付は$0で、創出キャッシュは全額AIインフラ投資へ吸収",
              "止まらない純希薄化：Q3加重希薄化株式数は109.29億株（基本107.97億株）へ拡大し、年率+1.2%〜1.5%の株式数膨張が継続",
              "機関投資家の評価鉄則：SBCを足し戻した「調整後FCF」は厳禁とし、2027E予想EPSは必ず110.9億株の希薄化後株数で算出する",
            ],
          },
        },
      },
      ko: {
        title: "자본 엔지니어링 vs. 희석 경보: 0.75% 전환사채 방패와 Mag7 최약 자사주 매입",
        stance: "1주 1의결권 지배구조와 전환사채 설계는 교과서적이나, 무배당+자사주 매입 0+연 $210억 SBC로 순희석이 지속 중",
        summary:
          "0.75% 초저금리로 자금을 조달하는 알뜰한 사업가가 매년 임직원에게 $210억 신주를 발행하면서도 자사주 소각은 한 주도 하지 않는 모습이다. 왼쪽은 앤디 재시 체제의 투명한 지배구조와 Capped Call 금융공학, 오른쪽은 Mag7 중 가장 취약한 주주 직접환원 규율이다.",
        compare: {
          left: {
            name: "정교한 자본 엔지니어링 및 지배구조 강점",
            lines: [
              "1주 1의결권 최상위 투명성: 차등의결권 없음; 베이조스(지분 약 8.2%~8.8%, 8.84억 주 이상)는 10b5-1 계획으로 예측 가능하게 매각해 Blue Origin 지원",
              "높은 CEO 사이클 적합도: 앤디 재시 2025년 기본급 $36.5만(총보수 약 $210만)으로 장기 RSU에 이해관계 정렬; 3년 만에 북미 OPM 7.84% 달성",
              "0.75% 2030년 만기 전환사채 차익: 12월 $130억(최대 $150억) 조달, 일반 회사채 대비 350~400bps 절감(연간 현금이자 $4.5~5.0억 절약)",
              "$524.96 Capped Call 희석 방패: $13.85억을 투입해 주가가 2배인 $524.96(시총 $5.7조 이상)에 도달하기 전까지 실질 희석을 사실상 차단",
            ],
          },
          right: {
            name: "실질 주식 희석 경보(Mag7 최약점)",
            lines: [
              "연환산 약 $210억의 막대한 SBC: 2026년 9M 주식보상비용 $154.76억(3분기 $54.06억, 매출 대비 2.65%)으로 절대 규모가 여전히 거대",
              "무배당 + 자사주 매입 제로: 2025년 9M과 2026년 9M 모두 현금배당·장내 자사주 매입 $0, 현금 전액을 AI 인프라 증설에 투입",
              "지속되는 순희석 구조: 3분기 가중 희석 주식수 109.29억 주(기본 107.97억 주)로 연간 총주식수가 +1.2%~1.5% 꾸준히 팽창",
              "기관 밸류에이션 철칙: SBC를 되돌린 ‘조정 FCF’ 산출을 금지하고, 2027E 선행 EPS는 반드시 110.9억 희석 주식수 기준으로 계산",
            ],
          },
        },
      },
    },

    // 8. Round-Tripping, Depreciation Cliff & FTC Antitrust (mermaid)
    {
      id: "risks-flow",
      released: true,
      layout: "mermaid",
      source: "Anthropic S-1 及 2026-12-15 解禁日历、FTC v. Amazon（2027-03-29 开庭）、10-Q 折旧变更附注",
      zh: {
        title: "三大风险传导链：循环融资双杀、折旧悬崖与 FTC 庭审",
        audioScript: [
          "把二零二六到二零二七年的亚马逊比作一列高速行驶的重载列车，屏幕上的风险拓扑图告诉你：它几乎不可能因为还不起债而出轨，哪怕在极端寒冬里，利息覆盖倍数也超过十四倍。真正能杀伤估值的，是三条可能共振的传导链。",
          "第一条是循环融资双杀链。亚马逊既是大模型独角兽的最大金主，又是它的主要算力房东。一旦对方上市后解禁期遭遇估值回调或云消费放缓，亚马逊的影子股权和云计算订单可能同时挨打。",
          "第二条是折旧悬崖链。二千二百亿美元的年度建厂支出叠加五年折旧年限，如果明年云计算增速不能维持高位，暴涨的折旧费就会直接压制合并利润率。",
          "第三条是监管时间炸弹：联邦贸易委员会的反垄断大审定于二零二七年三月二十九日开庭，虽然最终拆分概率极低，但庭审前后的新闻噪音极易放大股价波动。"
        ],
        stance: "偿债危机几乎不存在（极端寒冬利息覆盖仍 >14x），真正的杀估值雷区在 Anthropic 解禁共振与 2027-03 FTC 庭审",
        summary:
          "如果把 2026–2027 年的亚马逊比作高速行驶的重载列车，刹车失灵的风险不在债务违约，而在三条同步触发的估值压力链：Anthropic 解禁引发的股权+订单双杀、$2,200 亿 CapEx 叠 5 年折旧年限引发的折旧墙，以及 2027 年 3 月 29 日开庭的 FTC 反垄断大审。",
        mermaid: {
          title: "亚马逊三大风险传导与压力测试拓扑（2026.12–2028）",
          caption: "左起三条核心冲击源分别作用于影子股权、AWS 利润率与零售 FBA 绑定机制，最终汇入估值倍数与自由现金流压力",
          code: `flowchart LR
  ANT["<b>Anthropic 解禁</b><br/>12/15 阶梯解禁"] -->|"既当金主又当房东"| DOUBLE["<b>戴维斯双杀</b><br/>股权跌 + RPO 放缓"]
  CAP["<b>$2,200 亿+ CapEx</b><br/>折旧缩至 5 年"] -->|"27-28 D&A $1,150-1,400 亿"| CLIFF["<b>折旧墙压制</b><br/>27E EPS 回落"]
  FTC["<b>FTC 反垄断大审</b><br/>2027-03-29 开庭"] -->|"55% 轻判 / 35% 限绑定"| FBA["<b>Buy Box / FBA</b><br/>零售 OPM -0~120 个基点"]
  DOUBLE --> VAL(["<b>估值回撤 25-35%</b><br/>但利息覆盖 >14x"])
  CLIFF --> VAL
  FBA --> VAL

  class ANT,CAP,FTC risk
  class DOUBLE,CLIFF,FBA capital
  class VAL core`,
          callout: {
            title: "极端 AI 寒冬压测：不会爆雷，但会杀估值 25%–35%",
            body: "即便 2027 年 AWS 增速从 40%+ 腰斩至 20%、OPM 因高折旧跌至 28%，AWS 营业利润仍有 ~$615 亿，叠加零售+广告 ~$450 亿，全集团 EBIT 仍超 $1,065 亿（利息覆盖 >14x），绝无偿债风险——但 FCF 持续为负会让估值被杀至 15x–17x。",
            tone: "warn",
          },
        },
        appendix: {
          title: "展开核对：上游要素/利率/关税敏感性 & FTC 庭审三档情景",
          intro: "逐项量化外部成本要素冲击与 2027 年 3 月 FTC 反垄断判决概率分布：",
          items: [
            { label: "AI 算力/电力成本 +10%", value: "-$45 亿至 -$60 亿税前利", note: "拖累 AWS OPM ~2.5 个百分点；靠 Trainium3/4 + 核电 PPA + 紧缺定价权对冲" },
            { label: "利率上行 +100 个基点", value: "短期 -$5~10 亿 / 滚续 -$18 亿", note: "0.75% 可转债 + 多币种定息发债 + $1,142 亿现金利息收入提供缓冲" },
            { label: "美国全面关税（成本 +15%）", value: "-$30 亿至 -$65 亿税前利", note: "3P 卖家承压为主且按 GMV 抽佣；取消 de minimis 反重创 Temu/Shein" },
            { label: "FTC 轻度情景（55% 概率）", value: "EPS 影响 < -2%", note: "参照 Google 搜索反垄断先例仅施以行为救济，靴子落地反成利好" },
            { label: "FTC 中度 / 极端（35% / 10%）", value: "EPS -6%~-9% / 上诉拉锯", note: "中度限制 FBA-Prime 绑定（OPM -80~120 个基点）；极端结构性分拆将进入 2–4 年上诉" },
          ],
        },
      },
      en: {
        title: "Three Risk Chains: Round-Tripping, Depreciation Cliff & FTC Trial",
        stance: "Solvency is rock-solid (>14x interest coverage even in an AI winter); real drawdown risks sit in Anthropic lockups and the March 2027 FTC trial",
        summary:
          "Think of Amazon in 2026–2027 as a heavy freight train at full speed: the risk isn't bankruptcy, but three synchronized multiple-compression triggers—Anthropic's Dec 15 lockup wave, a $115B–$140B depreciation wall from 5-year server lives, and the March 29, 2027 FTC antitrust trial.",
        mermaid: {
          title: "Amazon's Three Risk Transmission Chains (Dec 2026 – 2028)",
          caption: "Three catalysts—Anthropic lockups, 5-year AI depreciation, and FTC remedies—converge on valuation multiples rather than solvency",
          code: `flowchart LR
  ANT["<b>Anthropic Lockups</b><br/>Dec 15 Tranches"] -->|"Investor + Landlord"| DOUBLE["<b>Double Whammy</b><br/>Stake Drop + RPO Slow"]
  CAP["<b>$220B+ CapEx</b><br/>5-Yr Server Life"] -->|"27-28 D&A $115-140B"| CLIFF["<b>D&A Wall</b><br/>27E EPS Dip"]
  FTC["<b>FTC Trial</b><br/>Mar 29, 2027"] -->|"55% Light / 35% Curb"| FBA["<b>Buy Box / FBA</b><br/>Retail -0~120bps"]
  DOUBLE --> VAL(["<b>25-35% De-Rating</b><br/>Still >14x Int. Cover"])
  CLIFF --> VAL
  FBA --> VAL

  class ANT,CAP,FTC risk
  class DOUBLE,CLIFF,FBA capital
  class VAL core`,
          callout: {
            title: "AI Winter Stress Test: Zero Solvency Threat, 25%–35% Multiple Risk",
            body: "Even if AWS growth halves from 40%+ to 20% and OPM drops to 28% under heavy depreciation, AWS still generates ~$61.5B EBIT plus ~$45B from retail/ads = $106.5B group EBIT (>14x interest coverage). Debt is safe, but negative FCF could compress multiples to 15x–17x.",
            tone: "warn",
          },
        },
        appendix: {
          title: "Quantified Sensitivities: Power/Rates/Tariffs & FTC Trial Probabilities",
          intro: "Static annual pretax impacts and probability-weighted FTC antitrust outcomes:",
          items: [
            { label: "AI Power / Hardware +10%", value: "-$4.5B to -$6.0B EBT", note: "~2.5pct AWS OPM drag; hedged via Trainium3/4, nuclear PPAs, and tight-supply pricing" },
            { label: "Refinancing Rates +100 bps", value: "-$0.5–1.0B ST / -$1.8B LT", note: "Cushioned by 0.75% converts, fixed multi-currency notes, and $114.2B cash yield" },
            { label: "Broad US Tariffs (+15% COGS)", value: "-$3.0B to -$6.5B EBT", note: "3P sellers absorb inventory cost while AMZN takes % GMV; de minimis repeal hurts Temu/Shein" },
            { label: "FTC Light Outcome (55%)", value: "< -2% EPS impact", note: "Google Search precedent: behavioral remedies only, turning trial conclusion into a relief rally" },
            { label: "FTC Mid / Extreme (35% / 10%)", value: "-6%~-9% EPS / Appeals", note: "Mid curbs FBA-Prime tie (-80–120bps retail OPM); structural breakup faces 2–4 yrs of appeals" },
          ],
        },
      },
      ja: {
        title: "3大リスク連鎖：循環取引ダブルパンチ、償却の壁、FTC反トラスト公判",
        stance: "債務不履行リスクは皆無（極端なAIの冬でもインタレスト・カバレッジ14倍超）。真のバリュエーション圧縮リスクはAnthropicロックアップ解除と2027年3月FTC公判",
        summary:
          "2026〜2027年のアマゾンを高速走行する重量貨物列車に例えるなら、危険は債務破綻ではなく同時に発火し得る3本のバリュエーション圧縮ルートにある――Anthropicの12月15日ロックアップ解除、5年償却に伴う$1,150〜$1,400億の減価償却の壁、そして2027年3月29日開廷のFTC反トラスト公判だ。",
        mermaid: {
          title: "アマゾン3大リスク伝達・ストレステスト構造（2026.12〜2028）",
          caption: "左端の3大ショック源が影の持分・AWS利益率・小売FBA連携へ波及し、最終的に債務危機ではなくバリュエーション倍率へ圧力をかける",
          code: `flowchart LR
  ANT["<b>Anthropic解除</b><br/>12/15 段階ロックアップ"] -->|"出資者兼大家"| DOUBLE["<b>ダブルパンチ</b><br/>持分下落＋RPO減速"]
  CAP["<b>$2,200億+ CapEx</b><br/>サーバー5年償却"] -->|"27-28 D&A $1,150-1,400億"| CLIFF["<b>償却の壁</b><br/>27E EPS押し下げ"]
  FTC["<b>FTC反トラスト公判</b><br/>2027-03-29 開廷"] -->|"55%軽微 / 35%制限"| FBA["<b>Buy Box / FBA</b><br/>小売OPM -0~120bps"]
  DOUBLE --> VAL(["<b>倍率25-35%調整</b><br/>金利カバー14倍超"])
  CLIFF --> VAL
  FBA --> VAL

  class ANT,CAP,FTC risk
  class DOUBLE,CLIFF,FBA capital
  class VAL core`,
          callout: {
            title: "極端なAIの冬ストレステスト：破綻リスクゼロ、ただし倍率25〜35%圧縮",
            body: "仮に2027年にAWS成長率が40%+から20%へ半減し高償却でOPMが28%へ落ちても、AWS営業利益は約$615億、小売＋広告約$450億と合わせて全社EBITは$1,065億超（インタレスト・カバレッジ14倍超）を維持する。債務は安全だが、FCF赤字継続でPERが15〜17倍へ圧縮されるリスクは残る。",
            tone: "warn",
          },
        },
        appendix: {
          title: "感応度分析：電力・金利・関税ショック ＆ FTC公判3シナリオ確率",
          intro: "外部コスト要因の年間税引前利益インパクトと2027年3月FTC判決の確率分布：",
          items: [
            { label: "AI電力・ハード費 +10%", value: "税引前 -$45億〜-$60億", note: "AWS OPMを約2.5pt圧迫；Trainium3/4・原子力PPA・需給逼迫の価格転嫁でヘッジ" },
            { label: "金利上昇 +100bps", value: "短期 -$5〜10億 / 借換 -$18億", note: "0.75%転換社債・多通貨固定債・$1,142億現金の運用利息収入が緩衝材" },
            { label: "米国の全面関税（原価+15%）", value: "税引前 -$30億〜-$65億", note: "在庫負担は主に3Pセラー側でAMZNはGMV比例手数料；デミニミス廃止はむしろTemu/Sheinに大打撃" },
            { label: "FTC 軽微シナリオ（確率55%）", value: "EPS影響 < -2%", note: "Google検索訴訟の先例通り行動是正のみにとどまり、悪材料出尽くしで買い材料化" },
            { label: "FTC 中程度 / 極端（35% / 10%）", value: "EPS -6%~-9% / 長期控訴", note: "中程度はFBA-Prime連携制限（小売OPM -80〜120bps）；構造分割命令は2〜4年の控訴戦へ" },
          ],
        },
      },
      ko: {
        title: "3대 리스크 전이 사슬: 순환거래 더블펀치, 감가상각 절벽, FTC 반독점 재판",
        stance: "채무불이행 위험은 전무(극단적 AI 겨울에도 이자보상배율 14배 초과). 진짜 멀티플 하락 리스크는 Anthropic 락업 해제와 2027년 3월 FTC 재판",
        summary:
          "2026~2027년 아마존을 고속 주행 중인 중량 화물열차에 비유하면, 위험은 파산이 아니라 동시에 작동할 수 있는 3가지 멀티플 압박 경로――Anthropic 12월 15일 락업 해제, 서버 5년 상각에 따른 $1,150~$1,400억 감가상각 벽, 그리고 2027년 3월 29일 개시되는 FTC 반독점 재판에 있다.",
        mermaid: {
          title: "아마존 3대 리스크 전이 및 스트레스 테스트 구조(2026.12~2028)",
          caption: "좌측 3대 충격 요인이 그림자 지분·AWS 마진·리테일 FBA 연동에 작용해 최종적으로 부도 위험이 아닌 밸류에이션 멀티플을 압박",
          code: `flowchart LR
  ANT["<b>Anthropic 락업해제</b><br/>12/15 단계별 해제"] -->|"투자자 겸 임대인"| DOUBLE["<b>더블 펀치</b><br/>지분하락 + RPO 둔화"]
  CAP["<b>$2,200억+ CapEx</b><br/>서버 5년 상각"] -->|"27-28 D&A $1,150-1,400억"| CLIFF["<b>감가상각 벽</b><br/>27E EPS 둔화"]
  FTC["<b>FTC 반독점 재판</b><br/>2027-03-29 개시"] -->|"55% 경징계 / 35% 제한"| FBA["<b>Buy Box / FBA</b><br/>리테일 OPM -0~120bps"]
  DOUBLE --> VAL(["<b>멀티플 25-35% 조정</b><br/>이자보상 14배 초과"])
  CLIFF --> VAL
  FBA --> VAL

  class ANT,CAP,FTC risk
  class DOUBLE,CLIFF,FBA capital
  class VAL core`,
          callout: {
            title: "극단적 AI 겨울 스트레스 테스트: 부도 리스크 0, 다만 멀티플 25~35% 조정 위험",
            body: "2027년 AWS 성장률이 40%+에서 20%로 반토막 나고 고상각으로 OPM이 28%까지 밀려도 AWS 영업이익은 약 $615억, 리테일+광고 약 $450억을 합쳐 전사 EBIT는 $1,065억 이상(이자보상배율 14배 초과)을 지킨다. 채무는 안전하지만 FCF 적자 지속 시 멀티플이 15~17배로 압축될 수 있다.",
            tone: "warn",
          },
        },
        appendix: {
          title: "정량 민감도 분석: 전력·금리·관세 충격 및 FTC 재판 3대 시나리오",
          intro: "외부 원가 변수별 연간 세전이익 영향과 2027년 3월 FTC 판결 확률 분포:",
          items: [
            { label: "AI 전력·하드웨어 비용 +10%", value: "세전 -$45억~-$60억", note: "AWS OPM 약 2.5%p 압박; Trainium3/4·원전 PPA·공급부족 가격전가로 헤지" },
            { label: "금리 상승 +100bps", value: "단기 -$5~10억 / 차환 -$18억", note: "0.75% 전환사채·고정금리 다통화 채권·$1,142억 현금 이자수익이 완충" },
            { label: "미국 전면 관세(원가 +15%)", value: "세전 -$30억~-$65억", note: "재고 부담은 주로 3P 셀러 몫이며 AMZN은 GMV 비례 수수료; 소액면세 폐지는 Temu/Shein에 직격탄" },
            { label: "FTC 경미 시나리오(확률 55%)", value: "EPS 영향 < -2%", note: "구글 검색 반독점 선례처럼 행태적 구제에 그쳐 불확실성 해소 랠리 촉발" },
            { label: "FTC 중등 / 극단(35% / 10%)", value: "EPS -6%~-9% / 장기 항소", note: "중등은 FBA-Prime 연동 제한(리테일 OPM -80~120bps); 구조적 분할은 2~4년 항소전 돌입" },
          ],
        },
      },
    },

    // 9. Deduplicated SOTP Valuation, Scenarios & 6 KPIs (scenarios)
    {
      id: "valuation",
      released: true,
      layout: "scenarios",
      source: "Amazon 2027E 去重 SOTP 模型、三情景推演、伟大公司 6 大基因（52/60）与 Kill Switch（110.9 亿股，基准价 $255.26）",
      zh: {
        title: "去重 SOTP 估值、三情景标尺与每季必看 6 大 KPI",
        audioScript: [
          "最后一章我们彻底抛弃被股权浮盈扭曲的账面市盈率，用严格去重的分部加总法来给亚马逊定身价。分母我们主动按一百一十点九亿远期稀释股本算，提前消化了股权激励膨胀。",
          "分子拆成四块：云计算给二十三倍明年营业利润，零售和广告给二十二倍营业利润，加上税后打折的二千三百亿美元股权净值，再保守预留一千亿美元净金融负债缓冲。这样算出来的基准目标价是三百一十二点二六美元，较现价二百五十五点二六美元有百分之二十二点三的上涨空间。",
          "看两端的非对称赔率：悲观情景下如果云增速失速、折旧压垮利润，股价回撤到二百零五点六美元；乐观情景下如果云订单顺利兑现、自由现金流提前拐头，股价有望冲上三百八十三点二美元。",
          "往后每个季度财报出来，只需盯紧屏幕下方的六个核心指标：云计算增速是否守住高双位数、已签约云订单是否继续扩容、自研芯片渗透率、零售营业利润率、自由现金流深谷何时见底，以及反垄断庭审的实质进展。"
        ],
        stance: "剥离利润表浮盈、按 110.9 亿稀释股与 23x/22x EBIT 审慎定价：基准目标价 $312.26（+22.3%），乐观 $383.20，悲观 $205.60",
        summary:
          "彻底抛弃被 Anthropic 扭曲的 2026 GAAP P/E，锚定 2027E 营业利润与 110.9 亿远期稀释股本（已计入 1.5% 年度 SBC 膨胀），给 AWS 23x EBIT、零售+广告 22x EBIT、Anthropic 税后 15% 折价 $2,300 亿并预留 $1,000 亿净金融负债缓冲，得出清晰非对称赔率。",
        formula: {
          title: "2027E 严格去重 SOTP 估值公式（110.9 亿远期稀释股本）",
          expression: "Equity Value = AWS ($970亿 × 23x) + 零售与广告 ($500亿 × 22x) + 隐形股权 ($2,320亿) − 净金融负债 ($1,000亿) = $34,630亿 ($312.26/股)",
          variables: [
            { symbol: "$22,310 亿", meaning: "AWS（2027E 营收 $2,620 亿 +42%、OPM 37.0% 含高折旧、EBIT $970 亿 × 23x，仍低于 MSFT/GCP）" },
            { symbol: "$11,000 亿", meaning: "北美+国际零售与广告（营收 $7,030 亿、OPM 7.1%、EBIT $500 亿 × 22x，远低于沃尔玛 ~28x EBIT）" },
            { symbol: "$2,320 亿", meaning: "隐形资产去重净值：Anthropic 税后+15% 折价 $2,300 亿 + Rivian $20 亿（Leo / Zoox 保守记 $0）" },
            { symbol: "-$1,000 亿", meaning: "2027E 预估纯金融净负债（当前 $719 亿 + 预留 2027 CapEx 债务缓冲）；租金已在 EBIT 中扣减不重复扣" },
          ],
          note: "2027E 常态化 EPS 按 23% 有效税率并扣除 $25–$45 亿净利息费用审慎测算（Base $9.96，略保守于卖方一致预期 $10.67）。",
        },
        scenarios: {
          caption: "12–18 个月目标价区间标尺（锚定 2026-12-07 收盘价 $255.26，110.9 亿稀释股本）",
          cards: [
            {
              tag: "乐观情景 Bull",
              title: "AWS 45%+ 稳居 39% OPM，FTC 轻判 + ANT 稳居 $2 万亿+",
              headline: "$383.20 / 股",
              tone: "bull",
              range: {
                min: 350,
                max: 405,
                scaleMax: 420,
                baseline: 255.26,
                baselineLabel: "现价 $255.26",
                unit: "$",
              },
              metrics: [
                { label: "2027E 合并 EBIT", value: "$1,620 亿" },
                { label: "2027E 常态 EPS", value: "$11.07" },
                { label: "SOTP 目标市值", value: "$4.25 万亿" },
                { label: "股价上行空间", value: "+50.1%" },
              ],
              premise: "Trainium3/4 放量消化折旧，零售+广告 OPM 升至 7.8%，FTC 仅行为救济落地，ANT 稳住 $2 万亿+。",
              verdict: "盈利与估值双击，迈向 5–8 年 $6 万亿–$8 万亿 市值俱乐部。",
            },
            {
              tag: "基准情景 Base",
              title: "AWS 42% 消化折旧，去重 SOTP 稳健修复",
              headline: "$312.26 / 股",
              tone: "base",
              range: {
                min: 286,
                max: 338,
                scaleMax: 420,
                baseline: 255.26,
                baselineLabel: "现价 $255.26",
                unit: "$",
              },
              metrics: [
                { label: "2027E 合并 EBIT", value: "$1,470 亿" },
                { label: "2027E 常态 EPS", value: "$9.96" },
                { label: "SOTP 目标市值", value: "$3.46 万亿" },
                { label: "股价上行空间", value: "+22.3%" },
              ],
              premise: "AWS 增速 ~42%（OPM 37%），零售+广告 OPM 7.1%，FTC 仅行为约束，ANT 折价计 $2,300 亿。",
              verdict: "B+ 类高确定性复利核心：5–8 年有望实现 2.5x–3.5x（年化 15%–18%）。",
            },
            {
              tag: "悲观情景 Bear",
              title: "AI 算力降速至 25% + ANT 腰斩双杀 + FTC 重罚",
              headline: "$205.60 / 股",
              tone: "bear",
              range: {
                min: 185,
                max: 230,
                scaleMax: 420,
                baseline: 255.26,
                baselineLabel: "现价 $255.26",
                unit: "$",
              },
              metrics: [
                { label: "2027E 合并 EBIT", value: "$1,180 亿" },
                { label: "2027E 常态 EPS", value: "$7.88" },
                { label: "SOTP 目标市值", value: "$2.28 万亿" },
                { label: "潜在回撤空间", value: "-19.5%" },
              ],
              premise: "企业 AI ROI 放缓压低 AWS 增速至 25% / OPM 至 30%，ANT 解禁暴跌 50%，FTC 限制 FBA 绑定。",
              verdict: "短期回撤约 20%，但零售+$800 亿广告现金流与 $1,000 亿+ 经营底盘封死下行深渊。",
            },
          ],
          gauges: {
            title: "买方每季必看 6 项核心 KPI 跟踪仪表盘",
            items: [
              { index: "01", label: "AWS 增速 & 营业利润率", signal: "26Q3 +39.3% / 38.65%；绿灯门槛 ≥35% 增速且 OPM ≥35%" },
              { index: "02", label: "AWS 未履约合同（RPO）", signal: "26Q3 $5,780 亿；要求环比持续正增长，校验 $2,200 亿 CapEx 需求" },
              { index: "03", label: "北美零售 OPM", signal: "26Q3 7.73%；要求守住 ≥7.0%，验证百万机器人结构红利" },
              { index: "04", label: "数字广告增速与体量", signal: "26Q3 $196.4 亿（+11%–12%）；剔除 Prime Day 扰动要求 ≥+15%" },
              { index: "05", label: "CapEx 节奏 & 净金融负债", signal: "9M Gross $1,757 亿 / 净债 $719 亿；紧盯 CapEx/OCF 拐点向下" },
              { index: "06", label: "稀释股本增速 & SBC 比", signal: "109.29 亿股 / 2.65%；要求年股本膨胀 ≤1.5% 且 SBC ≤2.8%" },
            ],
          },
        },
        appendix: {
          title: "展开核对：伟大公司 6 大基因（52/60）、五大止损红线、催化剂与 10x 雷达",
          intro: "B+ 类复利压舱石完整体检、无条件证伪红线与上下游 10x 候选线索：",
          items: [
            { label: "伟大公司 6 大基因", value: "52 / 60（极高优）", note: "成本悬崖 8.5｜软硬生态锁死 9.5｜多幕 S 曲线 9.5｜极客执行力 8.5｜经营杠杆 8.5｜5–10 年赔率 7.5（受 $2.79 万亿 体量约束）" },
            { label: "止损红线 1：AWS 失速", value: "增速连 2 季 <25%", note: "或 AWS 营业利润率跌破 30.0%，说明 $2,200 亿重资产折旧开始反噬利润" },
            { label: "止损红线 2：Anthropic 双杀", value: "ANT <$6,000 亿 且 RPO 负增", note: "股权资产大幅缩水叠加云订单积压环比转负，循环融资逻辑证伪" },
            { label: "止损红线 3：稀释失控", value: "TTM FCF <-$800 亿 + 裸增发", note: "或无 Capped Call 保护直接增发普通股、年度稀释股本增速突破 2.5%" },
            { label: "止损红线 4 & 5：FTC & 广告", value: "北美 OPM <5% / 广告 <8%", note: "法院禁用核心 FBA-Prime 联动致北美 OPM 连 2 季 <5%，或广告增速 <8% 且 3P 转负" },
            { label: "未来 12 个月催化剂日历", value: "2026.12 – 2027 Q3", note: "12/15 ANT 解禁承压测试 → 2027-02 Q4 财报与 2027 CapEx 指引 → 2027-03-29 FTC 开庭 → Q2–Q3 Trainium4/Leo/Zoox 放量" },
            { label: "产业链 10x 候选雷达", value: "MRVL/ALAB · SYM · RKLB", note: "① Marvell/Astera Labs（Trainium ASIC 与高速互连）；② Symbotic（倒逼非亚马逊零售商采购仓储机器人）；③ Rocket Lab（太空宽带发射运力瓶颈）" },
          ],
        },
      
        deepDives: [
          {
            "tag": "去重估值",
            "prompt": "剔除 Anthropic 浮盈水分后，亚马逊基准目标价 $312.26 是怎么算的？",
            "summary": "核心结论：抛弃失真的 2026 年账面市盈率，按 2027 年营业利润拆开给 AWS 23 倍、零售广告 22 倍，加上打折后的隐形股权并预留 $1,000 亿净债，算出基准价 $312.26（+22.3%）。",
            "points": [
              {
                "label": "AWS 引擎：扛住高折旧仍值 $2.23 万亿",
                "value": "2027E 营业利润 $970 亿 × 23 倍",
                "text": "即便把 2027 年高折旧全算进去（营业利润率保守压到 37.0%），AWS 营收冲到 $2,620 亿（+42%），给 23 倍仍低于微软云和谷歌云。"
              },
              {
                "label": "零售 + 广告引擎：比沃尔玛便宜一大截的 $1.10 万亿",
                "value": "2027E 营业利润 $500 亿 × 22 倍",
                "text": "零售加高毛利站内广告营收破 $7,030 亿、营业利润率 7.1%，按 22 倍估值远低于沃尔玛约 28 倍营业利润的估值水平。"
              },
              {
                "label": "不玩虚的：加隐形股权、预留扩产新债、用远期稀释股本",
                "value": "悲观 $205.60 · 基准 $312.26 · 乐观 $383.20",
                "text": "直接按 110.9 亿远期稀释股本（含每年 1.5% 股票奖金稀释）并预留 $1,000 亿净负债缓冲，把低轨卫星和自动驾驶白送记 $0，向上赔率依然超过 22%。"
              }
            ],
            "more": {
              "buttonLabel": "继续深挖：去重分部估值与三档情景",
              "title": "亚马逊 2027 年去重 SOTP 估值账本",
              "intro": "锚定收盘价 $255.26，所有数字均按 110.9 亿远期稀释股本折算：",
              "items": [
                {
                  "label": "AWS 云业务",
                  "value": "$22,310 亿",
                  "note": "2027E 营收 $2,620 亿 × 37% 营业利润率 = $970 亿 × 23 倍"
                },
                {
                  "label": "北美+国际零售与广告",
                  "value": "$11,000 亿",
                  "note": "2027E 营收 $7,030 亿 × 7.1% 营业利润率 = $500 亿 × 22 倍"
                },
                {
                  "label": "隐形股权 − 预留净金融负债",
                  "value": "+$1,320 亿",
                  "note": "Anthropic $2,300 亿 + Rivian $20 亿 − 预留净负债 $1,000 亿（Leo/Zoox 记 $0）"
                },
                {
                  "label": "= 基准目标价（12–18 个月）",
                  "value": "$312.26 / 股（+22.3%）",
                  "note": "乐观 $383.20（+50.1%）/ 悲观 $205.60（-19.5%），赔率向上倾斜"
                }
              ]
            }
          }
        ],
      },
      en: {
        title: "Deduplicated SOTP, Scenario Ruler & 6 Quarterly KPIs",
        stance: "Stripping P&L equity noise on 11.09B diluted shares: Base $312.26 (+22.3%), Bull $383.20 (+50.1%), Bear $205.60 (-19.5%)",
        summary:
          "Discard Anthropic-distorted 2026 GAAP P/E and anchor on 2027E operating income across 11.09B forward diluted shares (baking in 1.5% SBC dilution): 23x EBIT for AWS, 22x EBIT for Retail+Ads, $230B after-tax Anthropic equity, less a $100B net-debt buffer.",
        formula: {
          title: "2027E Strict Deduplicated SOTP Formula (11.09B Diluted Shares)",
          expression: "Equity Value = AWS ($97B × 23x) + Retail & Ads ($50B × 22x) + Hidden Equity ($232B) − Net Debt ($100B) = $3,463B ($312.26/sh)",
          variables: [
            { symbol: "$2,231B", meaning: "AWS (2027E rev $262B +42%, 37.0% OPM incl. D&A, $97B EBIT × 23x—still a discount to MSFT/GCP)" },
            { symbol: "$1,100B", meaning: "NA + Intl Retail & Ads ($703B rev, 7.1% OPM, $50B EBIT × 22x—well below Walmart's ~28x EBIT)" },
            { symbol: "$232B", meaning: "Deduplicated hidden assets: $230B after-tax/15%-haircut Anthropic + $2B Rivian ($0 for Leo & Zoox)" },
            { symbol: "-$100B", meaning: "2027E pure net financial debt ($71.9B current + CapEx buffer); operating rent is already inside EBIT" },
          ],
          note: "2027E normalized EPS applies 23% tax plus -$2.5B to -$4.5B net interest (Base $9.96, more conservative than $10.67 consensus).",
        },
        scenarios: {
          caption: "12–18 Month Target Price Ruler (anchored to Dec 7, 2026 close $255.26 on 11.09B diluted shares)",
          cards: [
            {
              tag: "Bull Case",
              title: "AWS 45%+ at 39% OPM, light FTC ruling & ANT >$2T",
              headline: "$383.20 / sh",
              tone: "bull",
              range: {
                min: 350,
                max: 405,
                scaleMax: 420,
                baseline: 255.26,
                baselineLabel: "Spot $255.26",
                unit: "$",
              },
              metrics: [
                { label: "2027E Group EBIT", value: "$162.0B" },
                { label: "2027E Norm. EPS", value: "$11.07" },
                { label: "SOTP Target Cap", value: "$4.25T" },
                { label: "Price Upside", value: "+50.1%" },
              ],
              premise: "Trainium3/4 absorbs D&A, retail+ads OPM reaches 7.8%, FTC ends with behavioral tweaks, ANT holds $2.0T+.",
              verdict: "Earnings and multiple expansion toward a $6T–$8T 5–8 year club.",
            },
            {
              tag: "Base Case",
              title: "AWS ~42% digests D&A; deduplicated SOTP re-rates",
              headline: "$312.26 / sh",
              tone: "base",
              range: {
                min: 286,
                max: 338,
                scaleMax: 420,
                baseline: 255.26,
                baselineLabel: "Spot $255.26",
                unit: "$",
              },
              metrics: [
                { label: "2027E Group EBIT", value: "$147.0B" },
                { label: "2027E Norm. EPS", value: "$9.96" },
                { label: "SOTP Target Cap", value: "$3.46T" },
                { label: "Price Upside", value: "+22.3%" },
              ],
              premise: "AWS ~42% growth (37% OPM), retail+ads 7.1% OPM, behavioral FTC outcome, Anthropic valued at $230B net.",
              verdict: "High-conviction Class-B+ compounder targeting 2.5x–3.5x over 5–8 years (15%–18% IRR).",
            },
            {
              tag: "Bear Case",
              title: "AWS slows to 25% + ANT halves + tough FTC ruling",
              headline: "$205.60 / sh",
              tone: "bear",
              range: {
                min: 185,
                max: 230,
                scaleMax: 420,
                baseline: 255.26,
                baselineLabel: "Spot $255.26",
                unit: "$",
              },
              metrics: [
                { label: "2027E Group EBIT", value: "$118.0B" },
                { label: "2027E Norm. EPS", value: "$7.88" },
                { label: "SOTP Target Cap", value: "$2.28T" },
                { label: "Downside Risk", value: "-19.5%" },
              ],
              premise: "Enterprise AI digestion slows AWS to 25% / 30% OPM, ANT lockup drops stock 50%, FTC restricts FBA-Prime tie.",
              verdict: "~20% pullback bounded by $80B ads and resilient retail cash generation.",
            },
          ],
          gauges: {
            title: "6 Mandatory Quarterly KPI Gauges",
            items: [
              { index: "01", label: "AWS Growth & OPM", signal: "Q3 +39.3% / 38.65%; green threshold ≥35% YoY and ≥35% OPM" },
              { index: "02", label: "AWS Backlog (RPO)", signal: "Q3 $578B; require sequential expansion to validate $220B CapEx" },
              { index: "03", label: "North America OPM", signal: "Q3 7.73%; hold ≥7.0% to prove robotics structural leverage" },
              { index: "04", label: "Advertising Growth", signal: "Q3 $19.64B (+11%–12%); require ≥+15% ex-Prime Day timing" },
              { index: "05", label: "CapEx / OCF & Net Debt", signal: "9M Gross $175.7B / Net Debt $71.9B; track CapEx/OCF inflection" },
              { index: "06", label: "Share Creep & SBC %", signal: "10.929B shares / 2.65%; cap dilution ≤1.5%/yr and SBC ≤2.8%" },
            ],
          },
        },
        appendix: {
          title: "6-Gene Scorecard (52/60), 5 Hard Kill Switches, Catalysts & 10x Radar",
          intro: "Class-B+ compounder audit, non-negotiable exit triggers, and supply-chain 10x leads:",
          items: [
            { label: "Great Company 6 Genes", value: "52 / 60 (Elite)", note: "Cost Cliff 8.5 | Ecosystem Lock-In 9.5 | Multi-Act TAM 9.5 | Execution 8.5 | Op Leverage 8.5 | 5–10Y Payoff 7.5 ($2.79T base)" },
            { label: "Kill Switch 1: AWS Stall", value: "<25% YoY for 2Q", note: "Or AWS OPM falls below 30.0%, proving $220B+ depreciation is eating profits" },
            { label: "Kill Switch 2: ANT Double-Hit", value: "ANT <$600B & RPO QoQ <0", note: "Simultaneous equity collapse and shrinking cloud backlog breaks round-trip safety" },
            { label: "Kill Switch 3: Dilution Break", value: "TTM FCF <-$80B + Equity", note: "Uncapped straight equity issuance or annual diluted share growth >2.5%" },
            { label: "Kill Switch 4 & 5: FTC & Ads", value: "NA OPM <5% / Ads <8%", note: "Court breaks FBA-Prime tie pushing NA OPM <5% for 2Q, or Ads <8% with negative 3P" },
            { label: "Next 12M Catalysts", value: "Dec 2026 – Q3 2027", note: "Dec 15 ANT lockup → Feb Q4 earnings & 2027 CapEx guide → Mar 29 FTC trial → Q2–Q3 Trainium4/Leo/Zoox ramps" },
            { label: "Adjacent 10x Radar", value: "MRVL/ALAB · SYM · RKLB", note: "1) Marvell/Astera Labs (Trainium ASIC & interconnects); 2) Symbotic (non-AMZN warehouse robotics); 3) Rocket Lab (Leo launch bottleneck)" },
          ],
        },
      },
      ja: {
        title: "重複排除SOTPバリュエーション、3シナリオ物差し、四半期必須6大KPI",
        stance: "損益計算書の評価益ノイズを除き110.9億希薄化株・23倍/22倍EBITで厳格評価：基本$312.26（+22.3%）、強気$383.20、弱気$205.60",
        summary:
          "Anthropic評価益で歪んだ2026年GAAP PERは完全に捨て、2027E営業利益と110.9億株の将来希薄化株数（年1.5%のSBC膨張を織込み済み）を基準に置く。AWSに23倍EBIT、小売＋広告に22倍EBIT、税引後15%割引Anthropic持分$2,300億を加え、純金融負債バッファ$1,000億を差し引くことで明確な非対称ペイオフが浮かび上がる。",
        formula: {
          title: "2027E 厳格重複排除SOTP算出式（将来希薄化110.9億株基準）",
          expression: "株主価値 = AWS ($970億 × 23x) + 小売・広告 ($500億 × 22x) + 隠れ持分 ($2,320億) − 純金融負債 ($1,000億) = $34,630億 ($312.26/株)",
          variables: [
            { symbol: "$22,310億", meaning: "AWS（2027E売上$2,620億 +42%、高償却込OPM 37.0%、EBIT $970億 × 23倍――MSFT/GCPより依然割安）" },
            { symbol: "$11,000億", meaning: "北米＋国際小売・広告（売上$7,030億、OPM 7.1%、EBIT $500億 × 22倍――ウォルマート約28倍EBITを大きく下回る）" },
            { symbol: "$2,320億", meaning: "隠れ資産の重複排除純価値：Anthropic税引後＋15%割引$2,300億＋Rivian $20億（Leo・Zooxは保守的に$0）" },
            { symbol: "-$1,000億", meaning: "2027E予想純金融負債（足元$719億＋2027年CapEx債務バッファ）；賃料はEBIT控除済みのため重複控除なし" },
          ],
          note: "2027E正常化EPSは実効税率23%および純支払利息$25〜$45億を保守適用して算出（基本$9.96、市場コンセンサス$10.67より慎重）。",
        },
        scenarios: {
          caption: "12〜18カ月目標株価レンジ（2026年12月7日終値$255.26・希薄化110.9億株基準）",
          cards: [
            {
              tag: "強気シナリオ Bull",
              title: "AWS 45%+・OPM 39%維持、FTC軽微判決＋ANT $2兆超維持",
              headline: "$383.20 / 株",
              tone: "bull",
              range: {
                min: 350,
                max: 405,
                scaleMax: 420,
                baseline: 255.26,
                baselineLabel: "現在値 $255.26",
                unit: "$",
              },
              metrics: [
                { label: "2027E 連結EBIT", value: "$1,620億" },
                { label: "2027E 正常化EPS", value: "$11.07" },
                { label: "SOTP目標時価総額", value: "$4.25兆" },
                { label: "株価上昇余地", value: "+50.1%" },
              ],
              premise: "Trainium3/4量産で償却を吸収、小売＋広告OPMは7.8%へ上昇、FTCは行動是正のみ、ANT時価総額$2兆超を維持。",
              verdict: "利益成長と倍率拡大のダブル効果で、5〜8年後の$6兆〜$8兆クラブへ前進。",
            },
            {
              tag: "基本シナリオ Base",
              title: "AWS約42%成長で償却消化、重複排除SOTPへ着実に切り上がり",
              headline: "$312.26 / 株",
              tone: "base",
              range: {
                min: 286,
                max: 338,
                scaleMax: 420,
                baseline: 255.26,
                baselineLabel: "現在値 $255.26",
                unit: "$",
              },
              metrics: [
                { label: "2027E 連結EBIT", value: "$1,470億" },
                { label: "2027E 正常化EPS", value: "$9.96" },
                { label: "SOTP目標時価総額", value: "$3.46兆" },
                { label: "株価上昇余地", value: "+22.3%" },
              ],
              premise: "AWS約42%成長（OPM 37%）、小売＋広告OPM 7.1%、FTCは行動制約のみ、Anthropic純価値$2,300億計上。",
              verdict: "高確度のB+級複利コア：5〜8年で2.5〜3.5倍（年率15〜18%）を狙える水準。",
            },
            {
              tag: "弱気シナリオ Bear",
              title: "AIクラウド25%へ減速＋ANT半減のダブルパンチ＋FTC厳罰",
              headline: "$205.60 / 株",
              tone: "bear",
              range: {
                min: 185,
                max: 230,
                scaleMax: 420,
                baseline: 255.26,
                baselineLabel: "現在値 $255.26",
                unit: "$",
              },
              metrics: [
                { label: "2027E 連結EBIT", value: "$1,180億" },
                { label: "2027E 正常化EPS", value: "$7.88" },
                { label: "SOTP目標時価総額", value: "$2.28兆" },
                { label: "潜在下落リスク", value: "-19.5%" },
              ],
              premise: "法人AI投資の一服でAWS成長率25%／OPM 30%へ低下、ANTロックアップ解除で株価半減、FTCがFBA連携制限。",
              verdict: "短期約20%の調整はあり得るが、小売＋$800億広告キャッシュと$1,000億超の営業基盤が下値深淵を塞ぐ。",
            },
          ],
          gauges: {
            title: "機関投資家が毎四半期確認すべき6大コアKPIゲージ",
            items: [
              { index: "01", label: "AWS成長率＆営業利益率", signal: "26Q3 +39.3% / 38.65%；青信号ラインは前年比≥35%かつOPM≥35%" },
              { index: "02", label: "AWS未履行受注残（RPO）", signal: "26Q3 $5,780億；前四半期比プラス成長の継続で$2,200億CapEx需要を検証" },
              { index: "03", label: "北米小売OPM", signal: "26Q3 7.73%；≥7.0%死守で100万台ロボットの構造的収益改善を確認" },
              { index: "04", label: "デジタル広告の成長と規模", signal: "26Q3 $196.4億（+11%〜12%）；Prime Day期ズレ除外で≥+15%を要求" },
              { index: "05", label: "CapExペース＆純金融負債", signal: "9M総CapEx $1,757億 / 純負債$719億；CapEx/OCFの下向き転換点を注視" },
              { index: "06", label: "希薄化株数増＆SBC比率", signal: "109.29億株 / 2.65%；年間株数膨張≤1.5%かつSBC対売上比≤2.8%を厳守" },
            ],
          },
        },
        appendix: {
          title: "詳細監査：優良企業6大遺伝子（52/60）・5大撤退ライン・カタリスト＆10倍株レーダー",
          intro: "B+級複利バラストの総合診断、無条件の撤退基準、および周辺サプライチェーン10倍候補：",
          items: [
            { label: "優良企業6大遺伝子スコア", value: "52 / 60（最上位級）", note: "コスト崖8.5｜ソフト＆ハード囲い込み9.5｜多幕Sカーブ9.5｜実行力8.5｜営業レバレッジ8.5｜5〜10年倍率7.5（$2.79兆規模制約）" },
            { label: "撤退ライン①：AWS失速", value: "2四半期連続 <25%成長", note: "またはAWS OPMが30.0%割れとなり、$2,200億超の償却負担が利益を侵食し始めた場合" },
            { label: "撤退ライン②：ANTダブルパンチ", value: "ANT <$6,000億かつRPO減少", note: "保有株価値の急落とクラウド受注残の前四半期比マイナスが同時発生し循環モデルが崩れた場合" },
            { label: "撤退ライン③：希薄化暴走", value: "TTM FCF <-$800億＋無防備増資", note: "Capped Callなしの普通株増資、または年間希薄化株数の増加率が2.5%を突破した場合" },
            { label: "撤退ライン④⑤：FTC＆広告", value: "北米OPM <5% / 広告 <8%", note: "裁判所のFBA-Prime分離命令で北米OPMが2四半期連続5%割れ、または広告<8%かつ3Pマイナス転落" },
            { label: "今後12カ月のカタリスト", value: "2026.12 〜 2027 Q3", note: "12/15 ANTロックアップ解除 → 2027年2月Q4決算＆2027年CapEx見通し → 3/29 FTC開廷 → Q2〜Q3 Trainium4/Leo/Zoox量産" },
            { label: "周辺10倍候補レーダー", value: "MRVL/ALAB・SYM・RKLB", note: "①Marvell/Astera Labs（Trainium ASIC＆高速相互接続）②Symbotic（非アマゾン小売のロボット倉庫導入）③Rocket Lab（Leo衛星打上げ能力）" },
          ],
        },
        deepDives: [
          {
            tag: "重複排除SOTP",
            prompt: "Anthropic評価益の水増しを除いた基本目標株価$312.26はどう算出されたのか？",
            summary: "結論：歪んだ2026年GAAP PERを捨て、2027年営業利益をAWS 23倍・小売広告22倍で分解し、割引後Anthropic持分を加えて$1,000億純負債バッファを差し引くと基本目標$312.26（+22.3%）が導かれる。",
            points: [
              {
                label: "AWSエンジン：高償却を吸収しても単独$2.23兆の価値",
                value: "2027E 営業利益 $970億 × 23倍",
                text: "2027年の高償却を全額織り込んでOPMを37.0%と保守的に置いても、売上$2,620億（+42%）×23倍はMSFTやGCPよりなお割安な設定だ。",
              },
              {
                label: "小売＋広告エンジン：ウォルマートより大幅割安の$1.10兆",
                value: "2027E 営業利益 $500億 × 22倍",
                text: "小売＋高粗利広告の売上は$7,030億・OPM 7.1%へ拡大。22倍EBITはウォルマートの約28倍EBITを大きく下回る保守水準である。",
              },
              {
                label: "水増し一切なし：将来希薄化株数と債務バッファを先行控除",
                value: "弱気 $205.60・基本 $312.26・強気 $383.20",
                text: "年1.5%のSBC希薄化を見込んだ110.9億株と$1,000億純負債バッファを織り込み、LeoやZooxを$0評価としても上値余地は22%を超える。",
              },
            ],
            more: {
              buttonLabel: "さらに深掘り：重複排除SOTPと3シナリオ明細",
              title: "アマゾン2027E 重複排除SOTPバリュエーション台帳",
              intro: "終値$255.26を基準に、全項目を将来希薄化110.9億株で換算：",
              items: [
                {
                  label: "AWSクラウド事業",
                  value: "$22,310億",
                  note: "2027E売上$2,620億 × OPM 37.0% = EBIT $970億 × 23倍",
                },
                {
                  label: "北米＋国際小売・広告",
                  value: "$11,000億",
                  note: "2027E売上$7,030億 × OPM 7.1% = EBIT $500億 × 22倍",
                },
                {
                  label: "隠れ持分 − 予想純金融負債",
                  value: "+$1,320億",
                  note: "Anthropic $2,300億＋Rivian $20億 − 予想純負債$1,000億（Leo/Zooxは$0）",
                },
                {
                  label: "＝ 基本目標株価（12〜18カ月）",
                  value: "$312.26 / 株（+22.3%）",
                  note: "強気$383.20（+50.1%）／弱気$205.60（-19.5%）、上方向に傾いた非対称性",
                },
              ],
            },
          },
        ],
      },
      ko: {
        title: "중복제거 SOTP 밸류에이션, 3대 시나리오 잣대, 분기 필수 6대 KPI",
        stance: "손익계산서 평가이익 노이즈를 제거하고 110.9억 희석주식·23배/22배 EBIT로 보수 산정: 기본 $312.26(+22.3%), 강세 $383.20, 약세 $205.60",
        summary:
          "Anthropic 평가이익으로 왜곡된 2026년 GAAP PER을 버리고 2027E 영업이익과 110.9억 선행 희석주식수(연 1.5% SBC 희석 선반영)에 닻을 내린다. AWS 23배 EBIT, 리테일+광고 22배 EBIT, 세후 15% 할인 Anthropic 지분 $2,300억을 더하고 $1,000억 순금융부채 버퍼를 차감하면 뚜렷한 비대칭 손익비가 드러난다.",
        formula: {
          title: "2027E 엄격 중복제거 SOTP 밸류에이션 공식(110.9억 선행 희석주식 기준)",
          expression: "주주가치 = AWS ($970억 × 23x) + 리테일·광고 ($500억 × 22x) + 숨은 지분 ($2,320억) − 순금융부채 ($1,000억) = $34,630억 ($312.26/주)",
          variables: [
            { symbol: "$22,310억", meaning: "AWS(2027E 매출 $2,620억 +42%, 고상각 반영 OPM 37.0%, EBIT $970억 × 23배 ―― MSFT/GCP 대비 여전히 할인)" },
            { symbol: "$11,000억", meaning: "북미+해외 리테일·광고(매출 $7,030억, OPM 7.1%, EBIT $500억 × 22배 ―― 월마트 약 28배 EBIT 대폭 하회)" },
            { symbol: "$2,320억", meaning: "숨은 자산 중복제거 순가치: Anthropic 세후+15% 할인 $2,300억 + Rivian $20억(Leo·Zoox는 보수적으로 $0)" },
            { symbol: "-$1,000억", meaning: "2027E 추정 순금융부채(현재 $719억 + 2027년 CapEx 부채 버퍼); 운용리스료는 EBIT 기차감으로 이중 차감 배제" },
          ],
          note: "2027E 정상화 EPS는 유효세율 23%와 순이자비용 $25~$45억을 보수적으로 적용해 산출(기본 $9.96, 컨센서스 $10.67 대비 보수적).",
        },
        scenarios: {
          caption: "12~18개월 목표주가 레인지(2026년 12월 7일 종가 $255.26 · 110.9억 희석주식 기준)",
          cards: [
            {
              tag: "강세 시나리오 Bull",
              title: "AWS 45%+ 및 39% OPM 유지, FTC 경징계 + ANT $2조 이상 방어",
              headline: "$383.20 / 주",
              tone: "bull",
              range: {
                min: 350,
                max: 405,
                scaleMax: 420,
                baseline: 255.26,
                baselineLabel: "현재가 $255.26",
                unit: "$",
              },
              metrics: [
                { label: "2027E 연결 EBIT", value: "$1,620억" },
                { label: "2027E 정상화 EPS", value: "$11.07" },
                { label: "SOTP 목표 시총", value: "$4.25조" },
                { label: "주가 상승 여력", value: "+50.1%" },
              ],
              premise: "Trainium3/4 양산으로 상각 흡수, 리테일+광고 OPM 7.8% 도달, FTC 행태적 구제 종결, ANT 시총 $2조 이상 유지.",
              verdict: "이익 성장과 멀티플 확장의 동반 작용으로 5~8년 내 $6조~$8조 클럽 진입.",
            },
            {
              tag: "기본 시나리오 Base",
              title: "AWS 약 42% 성장으로 상각 소화, 중복제거 SOTP 정상화",
              headline: "$312.26 / 주",
              tone: "base",
              range: {
                min: 286,
                max: 338,
                scaleMax: 420,
                baseline: 255.26,
                baselineLabel: "현재가 $255.26",
                unit: "$",
              },
              metrics: [
                { label: "2027E 연결 EBIT", value: "$1,470억" },
                { label: "2027E 정상화 EPS", value: "$9.96" },
                { label: "SOTP 목표 시총", value: "$3.46조" },
                { label: "주가 상승 여력", value: "+22.3%" },
              ],
              premise: "AWS 약 42% 성장(OPM 37%), 리테일+광고 OPM 7.1%, FTC 행태적 제약 수준, Anthropic 순가치 $2,300억 반영.",
              verdict: "고확신 B+급 복리 핵심주: 5~8년 2.5~3.5배(연환산 15~18%) 기대 가능.",
            },
            {
              tag: "약세 시나리오 Bear",
              title: "AI 클라우드 25% 둔화 + ANT 반토막 더블펀치 + FTC 중징계",
              headline: "$205.60 / 주",
              tone: "bear",
              range: {
                min: 185,
                max: 230,
                scaleMax: 420,
                baseline: 255.26,
                baselineLabel: "현재가 $255.26",
                unit: "$",
              },
              metrics: [
                { label: "2027E 연결 EBIT", value: "$1,180억" },
                { label: "2027E 정상화 EPS", value: "$7.88" },
                { label: "SOTP 목표 시총", value: "$2.28조" },
                { label: "잠재 하락 폭", value: "-19.5%" },
              ],
              premise: "기업 AI ROI 둔화로 AWS 성장률 25% / OPM 30% 하락, ANT 락업 해제로 50% 급락, FTC의 FBA-Prime 연동 제한.",
              verdict: "단기 약 20% 조정 가능하나 리테일+$800억 광고 현금흐름과 $1,000억+ 영업 기반이 하단을 강력 지지.",
            },
          ],
          gauges: {
            title: "기관 투자자가 매 분기 점검할 6대 핵심 KPI 게이지",
            items: [
              { index: "01", label: "AWS 성장률 & 영업이익률", signal: "26Q3 +39.3% / 38.65%; 청신호 기준 YoY ≥35% 및 OPM ≥35%" },
              { index: "02", label: "AWS 미이행 수주잔고(RPO)", signal: "26Q3 $5,780억; 전분기 대비 플러스 성장 지속으로 $2,200억 CapEx 수요 검증" },
              { index: "03", label: "북미 리테일 OPM", signal: "26Q3 7.73%; ≥7.0% 방어로 100만 로봇의 구조적 마진 레버리지 확인" },
              { index: "04", label: "디지털 광고 성장 및 규모", signal: "26Q3 $196.4억(+11%~12%); Prime Day 기저 제외 시 ≥+15% 요구" },
              { index: "05", label: "CapEx 속도 & 순금융부채", signal: "9M 총 CapEx $1,757억 / 순부채 $719억; CapEx/OCF 하향 변곡점 주시" },
              { index: "06", label: "희석주식 증가 & SBC 비중", signal: "109.29억 주 / 2.65%; 연간 주식 팽창 ≤1.5% 및 매출 대비 SBC ≤2.8% 관리" },
            ],
          },
        },
        appendix: {
          title: "상세 점검: 위대한 기업 6대 유전자(52/60) · 5대 손절 레드라인 · 촉매 & 10배 레이더",
          intro: "B+급 복리 핵심주의 종합 체력 점검, 무조건 철수 기준, 밸류체인 10배 후보:",
          items: [
            { label: "위대한 기업 6대 유전자", value: "52 / 60(최상위)", note: "원가 절벽 8.5 | SW·HW 락인 9.5 | 다막 S커브 9.5 | 실행력 8.5 | 영업레버리지 8.5 | 5~10년 손익비 7.5($2.79조 덩치 제약)" },
            { label: "레드라인①: AWS 실속", value: "2분기 연속 <25% 성장", note: "또는 AWS OPM 30.0% 하회 시 $2,200억+ 감가상각이 이익을 잠식하기 시작했다는 신호" },
            { label: "레드라인②: ANT 더블펀치", value: "ANT <$6,000억 & RPO 역성장", note: "지분가치 급락과 클라우드 수주잔고 전분기 대비 감소가 동시 발생해 순환거래 논리 훼손" },
            { label: "레드라인③: 희석 통제 불능", value: "TTM FCF <-$800억 + 유상증자", note: "Capped Call 보호 없는 보통주 증자 또는 연간 희석주식 증가율 2.5% 돌파" },
            { label: "레드라인④⑤: FTC & 광고", value: "북미 OPM <5% / 광고 <8%", note: "법원의 FBA-Prime 연동 금지로 북미 OPM 2분기 연속 5% 미만, 또는 광고 <8% 및 3P 역성장" },
            { label: "향후 12개월 촉매 캘린더", value: "2026.12 ~ 2027 Q3", note: "12/15 ANT 락업 해제 → 2027년 2월 4분기 실적·2027 CapEx 가이던스 → 3/29 FTC 재판 개시 → Q2~Q3 Trainium4/Leo/Zoox 양산" },
            { label: "밸류체인 10배 후보 레이더", value: "MRVL/ALAB · SYM · RKLB", note: "① Marvell/Astera Labs(Trainium ASIC·고속 인터커넥트) ② Symbotic(비아마존 유통사 물류로봇 도입) ③ Rocket Lab(Leo 위성 발사 병목)" },
          ],
        },
        deepDives: [
          {
            tag: "중복제거 SOTP",
            prompt: "Anthropic 평가이익 거품을 뺀 기본 목표주가 $312.26은 어떻게 계산됐나?",
            summary: "핵심 결론: 왜곡된 2026년 GAAP PER을 버리고 2027년 영업이익을 AWS 23배·리테일+광고 22배로 쪼갠 뒤, 할인된 Anthropic 지분을 더하고 $1,000억 순부채 버퍼를 차감해 기본가 $312.26(+22.3%)을 도출했다.",
            points: [
              {
                label: "AWS 엔진: 고상각을 감당하고도 단독 $2.23조 가치",
                value: "2027E 영업이익 $970억 × 23배",
                text: "2027년 고상각을 전액 반영해 OPM을 37.0%로 보수 산정해도 매출 $2,620억(+42%) 기준 23배는 MSFT·GCP보다 여전히 할인된 배수다.",
              },
              {
                label: "리테일+광고 엔진: 월마트보다 훨씬 저렴한 $1.10조",
                value: "2027E 영업이익 $500억 × 22배",
                text: "리테일과 고마진 광고 합산 매출 $7,030억·OPM 7.1%에 22배 EBIT를 적용해 월마트(약 28배 EBIT) 대비 넉넉한 안전마진을 확보했다.",
              },
              {
                label: "거품 배제: 선행 희석주식수와 부채 버퍼까지 선차감",
                value: "약세 $205.60 · 기본 $312.26 · 강세 $383.20",
                text: "연 1.5% SBC 희석을 반영한 110.9억 주식수와 $1,000억 순부채 버퍼를 적용하고 Leo·Zoox를 $0로 두어도 상승 여력이 22%를 넘는다.",
              },
            ],
            more: {
              buttonLabel: "더 깊이 보기: 중복제거 SOTP 및 3대 시나리오 계산표",
              title: "아마존 2027E 중복제거 SOTP 밸류에이션 장부",
              intro: "종가 $255.26 기준, 모든 수치는 110.9억 선행 희석주식수로 환산:",
              items: [
                {
                  label: "AWS 클라우드 사업",
                  value: "$22,310억",
                  note: "2027E 매출 $2,620억 × OPM 37.0% = EBIT $970억 × 23배",
                },
                {
                  label: "북미+해외 리테일 및 광고",
                  value: "$11,000억",
                  note: "2027E 매출 $7,030억 × OPM 7.1% = EBIT $500억 × 22배",
                },
                {
                  label: "숨은 지분 − 추정 순금융부채",
                  value: "+$1,320억",
                  note: "Anthropic $2,300억 + Rivian $20억 − 추정 순부채 $1,000억(Leo/Zoox $0)",
                },
                {
                  label: "= 기본 목표주가(12~18개월)",
                  value: "$312.26 / 주(+22.3%)",
                  note: "강세 $383.20(+50.1%) / 약세 $205.60(-19.5%), 상방으로 기운 손익비",
                },
              ],
            },
          },
        ],
      },
    },
  ],
};
