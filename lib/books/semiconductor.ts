import type { Book } from "../types";

export const semiconductorBook: Book = {
  id: "semiconductor",
  shelf: "industry",
  updated: "2026-12-03",
  frame: {
    zh: {
      title: "2026年底读中国半导体，先抓这三问",
      points: [
        "外部底线变了：11月 BIS 封堵东南亚远程租卡，大厂 2027 预算正从“试探”转向“真搬家”。",
        "主线变了：从单一上游设备材料，升级为「国产 AI 算力 + 昇腾超节点」与「制造/HBM/设备」双主线共振。",
        "什么会证伪：2027Q1 大厂招标不及预期、中芯 CapEx/毛利率拐头、或次新 GPU 解禁与情绪过热。",
      ],
    },
    en: {
      title: "Three questions for China semis in late 2026",
      points: [
        "The external line moved: Nov BIS rules closed SE Asia cloud rental, pushing 2027 Big Tech budgets onshore.",
        "The theme upgraded: from upstream tools alone to dual tracks—domestic AI compute/SuperPoDs plus fabs, HBM, and tools.",
        "What falsifies: soft Q1 2027 domestic tenders, SMIC capex/margin roll-over, or crowded unlocks in newly listed GPUs.",
      ],
    },
    ja: {
      "title": "2026年末に中国半導体を読むための3つの問い",
      "points": [
        "外部のレッドラインが動いた：11月の BIS 新規制により東南アジアでの遠隔 GPU レンタルが塞がれ、大手テックの 2027 年予算は「様子見」から「本格的な国内シフト」へ移行している。",
        "主軸が進化した：上流の装置・材料の単独テーマから、「国産 AI 計算力＋昇騰スーパーノード」と「製造・HBM・装置」の双線共振へ格上げされた。",
        "何が前提を覆すか：2027Q1 の大手入札が想定を下回る、SMIC の CapEx や粗利率が頭打ちになる、あるいは新規上場 GPU 銘柄のロックアップ解除と過熱が重なること。"
      ]
    },
    ko: {
      "title": "2026년 말 중국 반도체를 읽는 3가지 핵심 질문",
      "points": [
        "외부 레드라인이 바뀌었다: 11월 BIS 규제로 동남아 원격 GPU 임대가 차단되면서 빅테크의 2027년 예산이 '테스트'에서 '본격적 국내 이전'으로 전환 중이다.",
        "투자 축이 업그레이드됐다: 단일 업스트림 장비·소재 로직에서 '국산 AI 컴퓨팅 + 어센드(Ascend) 슈퍼노드'와 '파운드리·HBM·장비'의 쌍축 공진으로 격상됐다.",
        "무엇이 논리를 훼손하는가: 2027Q1 빅테크 입찰 부진, SMIC CapEx 및 매출총이익률(GPM) 꺾임, 혹은 신규 상장 GPU 종목의 보호예수 해제와 수급 과열."
      ]
    },
  },
  zh: {
    title: "中国半导体：国产替代与国产算力",
    stance: "海外租卡被一刀切后，从“备胎逻辑”进入“双主线业绩兑现期”",
    blurb:
      "基准日 2026-12-03。用时间线、飞书风架构图、2026三季报横评多维表、双轨流程图与证伪红线，拆透 BIS 禁令、大厂 2027 预算搬家、华为昇腾超节点、国产 HBM 与 ETF 实操组合。",
  },
  en: {
    title: "China Semis: Localization & Domestic Compute",
    stance: "With offshore GPU rental cut off, domestic semis move from backup plan to dual-track delivery",
    blurb:
      "As of 2026-12-03. Timelines, architecture maps, 2026 Q3 leader scorecards, SuperPoD & HBM flowcharts, Kill Switches, and an A-share ETF playbook.",
  },
  ja: {
    "title": "中国半導体：国産代替と国産 AI 計算力",
    "stance": "海外レンタルが一括遮断されたことで、「予備案」から「双線での業績結実期」へ突入",
    "blurb": "基準日 2026-12-03。タイムライン、4層アーキテクチャ図、2026年Q3決算の横比較シート、双軌フローチャート、そして検証用の撤退レッドライン（Kill Switch）を通じ、BIS 規制、大手テックの 2027 年予算移管、ファーウェイ昇騰スーパーノード、国産 HBM、A 株 ETF 実戦ポートフォリオを解き明かす。"
  },
  ko: {
    "title": "중국 반도체: 국산 대체와 국산 AI 컴퓨팅",
    "stance": "해외 GPU 임대가 일괄 차단된 이후, '대안(백업)' 논리에서 '쌍축 실적 구현기'로 진입",
    "blurb": "기준일 2026-12-03. 타임라인, 4계층 아키텍처 맵, 2026년 3분기 핵심 7개사 실적 비교표, 쌍궤 플로우차트 및 정량적 킬 스위치(Kill Switch)를 통해 BIS 규제, 빅테크 2027년 예산 이전, 화웨이 어센드 슈퍼노드, 국산 HBM과 A주 ETF 실전 포트폴리오를 해부한다."
  },
  chapters: [
    {
      id: "shock",
      released: true,
      layout: "timeline",
      source: "BIS 2026-11-16 远程算力暂行最终规则；美国国会 2026-12-01/03 听证；路透社 2026-11/12 报道",
      zh: {
        title: "2026年底美国芯片动荡：为什么“中间路线”彻底死了",
        stance: "丑闻只是引信，本质是华盛顿把 AI 算力改造成准军工资产、并用法律锁死出口禁令",
        summary:
          "2026年11月至12月初，美国中期选举民主党掌权、黄仁勋闪电离职与11天复职、BIS 封堵海外远程租卡以及国会近 12 小时宣誓听证接连引爆。对英伟达与 AMD 是合规折价，对中国大厂则是彻底放弃海外绕道幻想的发令枪。",
        timeline: [
          {
            when: "2026.11 上旬",
            what: "美国中期选举落幕，民主党拿下国会主导权；两党鹰派加速推动将 AI OVERWATCH Act 挂钩国防授权法案（NDAA），压缩白宫放松管制的自由裁量权。",
          },
          {
            when: "2026.11.12",
            what: "英伟达 CEO 黄仁勋因个人风波及关联人士（新加坡 Megaspeed 前高管 Alice Huang）涉国安争议突然辞职，英伟达创下 2008 年以来最差单周表现。",
          },
          {
            when: "2026.11.16（19日生效）",
            what: "美国商务部（BIS）发布远程算力出口管制新规：海外数据中心向中国实体提供超 1,200 万 TPP（约 750 张 H100 或 330 张 B200）算力须申请许可，现有租约仅留 90 天清理窗口；新加坡、马来、印尼、泰国、巴西被列为高转运风险区。",
          },
          {
            when: "2026.11.23",
            what: "在白宫沟通（副总统万斯致电董事会）与股东声援下，英伟达董事会全票迎回黄仁勋复职；公司被迫向非美云厂商推行 Fleet Intelligence 硬件定位追踪。",
          },
          {
            when: "2026.12.01 & 12.03",
            what: "黄仁勋接受众议院近 12 小时闭门宣誓听证（首次改口承认看到芯片走私流入中国报告，被批“故意视而不见”）并出席参议院银行委员会公开听证；SOX 当日超跌反弹 4.7%，但华尔街持续计提监管折价。",
          },
          {
            when: "2026.12 上旬",
            what: "路透披露腾讯（原 300 亿预算拟分流高达一半）、字节、阿里重估 2027 算力预算转向国产；DeepSeek 开源昇腾生产级推理代码（DeepInfer），国内半导体在 11.27 稳市政策底后迎来基本面共振反弹。",
          },
        ],
      },
      en: {
        title: "Late-2026 U.S. chip shock: why the middle ground died",
        stance: "The scandal was the spark; the substance is turning AI compute into a quasi-defense asset locked by statute",
        summary:
          "Between Nov and early Dec 2026, a Democratic Congress, Jensen Huang's 11-day exit/return, BIS's remote-cloud ban, and a 12-hour House deposition hit in sequence—adding a regulatory discount to NVDA/AMD while forcing Chinese hyperscalers to abandon offshore rental workarounds.",
        timeline: [
          {
            when: "Early Nov 2026",
            what: "Democrats win congressional control in U.S. midterms; bipartisan hawks push to attach the AI OVERWATCH Act to the NDAA to curb executive discretion on chip exports.",
          },
          {
            when: "Nov 12, 2026",
            what: "Nvidia CEO Jensen Huang abruptly resigns amid personal misconduct and national-security probes tied to Singapore cloud firm Megaspeed, sparking Nvidia's worst week since 2008.",
          },
          {
            when: "Nov 16 (eff. Nov 19)",
            what: "BIS issues the Remote Access IFR: overseas data centers supplying >12M TPP (~750 H100s or ~330 B200s) to China-linked entities need licenses, with a 90-day wind-down window; Singapore, Malaysia, Indonesia, Thailand, and Brazil flagged as diversion hubs.",
          },
          {
            when: "Nov 23, 2026",
            what: "After White House outreach (VP Vance calling the board) and investor backing, Nvidia's board unanimously reinstates Huang; Nvidia mandates Fleet Intelligence GPU location tracking for non-U.S. neoclouds.",
          },
          {
            when: "Dec 1 & Dec 3, 2026",
            what: "Huang sits for a ~12-hour closed-door House deposition—acknowledging under oath reports of chip smuggling to China—and faces Senate Banking hearings. SOX rallies 4.7% on relief, yet a lasting regulatory discount remains.",
          },
          {
            when: "Early Dec 2026",
            what: "Reuters reports Tencent (up to half of its RMB 30B+ 2027 Nvidia budget), ByteDance, and Alibaba are shifting 2027 spend onshore; DeepSeek open-sources DeepInfer for Ascend 950DT, catalyzing China's semiconductor rebound.",
          },
        ],
      },
      ja: {
        "title": "2026年末の米国チップ激震：なぜ「中間路線」は完全に消滅したのか",
        "stance": "スキャンダルは引き金に過ぎず、本質はワシントンが AI 計算力を準軍需資産へ再定義し、法制で輸出規制を固定化した点にある",
        "summary": "2026年11月から12月初旬にかけ、米中間選挙での民主党議会奪還、ジェンスン・ファン CEO の電撃辞任と11日後の復帰、BIS による海外遠隔レンタル遮断、そして約12時間に及ぶ下院宣誓証言が相次いで炸裂した。エヌビディアと AMD には規制ディスカウントが定着し、中国大手にとっては海外迂回の幻想を断ち切る号砲となった。",
        "timeline": [
          {
            "when": "2026.11 上旬",
            "what": "米中間選挙が終了し、民主党が議会主導権を奪還。超党派の対中強硬派が AI OVERWATCH Act の国防授権法（NDAA）への組み込みを加速させ、ホワイトハウスによる規制緩和の裁量余地を狭めた。"
          },
          {
            "when": "2026.11.12",
            "what": "エヌビディアのジェンスン・ファン CEO が個人的問題および関係人物（シンガポール Megaspeed 元幹部 Alice Huang）をめぐる国家安全保障上の疑義で電撃辞任し、同社株は 2008 年以来最悪の週間下落を記録した。"
          },
          {
            "when": "2026.11.16（19日発効）",
            "what": "米商務省（BIS）が遠隔計算力に関する輸出規制の暫定最終規則（IFR）を公布。海外データセンターが中国関連主体へ 1,200 万 TPP 超（H100 約 750 枚または B200 約 330 枚相当）を提供する場合に許可取得を義務付け、既存契約の整理猶予は 90 日間のみとした。シンガポール、マレーシア、インドネシア、タイ、ブラジルが高迂回リスク地域に指定された。"
          },
          {
            "when": "2026.11.23",
            "what": "ホワイトハウスとの調整（バンス副大統領による取締役会への電話連絡）と株主の支持を受け、エヌビディア取締役会は全会一致でファン氏の復帰を決定。同社は非米国系クラウド事業者に対し Fleet Intelligence によるハードウェア位置追跡の導入を迫られた。"
          },
          {
            "when": "2026.12.01 & 12.03",
            "what": "ファン氏が下院で約12時間の非公開宣誓証言に応じ（中国向け密輸報告を閲覧していた事実を初めて認め「意図的な黙認」と批判された）、さらに上院銀行委員会の公聴会に出席。SOX 指数は当日 4.7% の自律反発を見せたものの、ウォール街は規制ディスカウントの織り込みを継続した。"
          },
          {
            "when": "2026.12 上旬",
            "what": "ロイター通信が、テンセント（従来の 300 億元超の予算のうち最大半分を振替検討）、バイトダンス、アリババによる 2027 年計算力予算の国産シフト再評価を報道。さらに DeepSeek が昇騰向け本番推論コード（DeepInfer）をオープンソース化し、国内半導体株は 11.27 の市場安定策の底打ち後にファンダメンタルズ主導の反発を迎えた。"
          }
        ]
      },
      ko: {
        "title": "2026년 말 미국 칩 쇼크: 왜 '중간 노선'은 완전히 끝났는가",
        "stance": "스캔들은 도화선일 뿐, 본질은 워싱턴이 AI 컴퓨팅을 준군수 자산으로 재정의하고 법률로 수출 규제를 못 박은 데 있다",
        "summary": "2026년 11월부터 12월 초 사이 미국 중간선거 민주당 의회 장악, 젠슨 황 CEO의 전격 사임 및 11일 만의 복귀, BIS의 해외 원격 임대 차단, 그리고 약 12시간의 하원 선서 증언이 연쇄적으로 터졌다. 엔비디아·AMD에는 규제 디스카운트가 씌워졌고, 중국 빅테크에는 해외 우회 환상을 접게 만든 출발 총성이 됐다.",
        "timeline": [
          {
            "when": "2026.11 상순",
            "what": "미국 중간선거에서 민주당이 의회 주도권을 확보. 초당파 대중 강경파가 AI OVERWATCH Act를 국방수권법(NDAA)에 연계하는 움직임을 가속화하며 백악관의 수출 규제 완화 재량권을 축소했다."
          },
          {
            "when": "2026.11.12",
            "what": "엔비디아 젠슨 황 CEO가 개인적 논란 및 연관 인물(싱가포르 Megaspeed 전 임원 Alice Huang)의 국가안보 이슈로 전격 사임하며, 엔비디아 주가는 2008년 이후 최악의 주간 낙폭을 기록했다."
          },
          {
            "when": "2026.11.16(19일 발효)",
            "what": "미 상무부(BIS)가 원격 컴퓨팅 수출 통제 잠정최종규칙(IFR)을 발표. 해외 데이터센터가 중국 연계 주체에 1,200만 TPP 초과(H100 약 750장 또는 B200 약 330장) 연산력을 제공할 때 허가를 의무화하고 기존 임대 정리 유예기간은 90일만 부여했다. 싱가포르·말레이시아·인도네시아·태국·브라질이 고위험 우회 지역으로 지정됐다."
          },
          {
            "when": "2026.11.23",
            "what": "백악관과의 소통(밴스 부통령의 이사회 전화) 및 주주 지지에 힘입어 엔비디아 이사회가 만장일치로 젠슨 황을 복귀시켰다. 회사는 비미국계 클라우드 사업자에 Fleet Intelligence 하드웨어 위치 추적을 의무 도입하게 됐다."
          },
          {
            "when": "2026.12.01 & 12.03",
            "what": "젠슨 황이 하원 비공개 선서 증언 약 12시간에 응해(중국향 칩 밀수 보고를 접했다고 처음 인정하며 '의도적 묵인' 비판을 받음) 상원 은행위원회 공개 청문회에도 출석. SOX 지수는 당일 과매도 반발로 4.7% 급등했으나 월가는 규제 디스카운트를 지속 반영했다."
          },
          {
            "when": "2026.12 상순",
            "what": "로이터 보도로 텐센트(기존 300억 위안 이상 예산 중 최대 절반 전환 검토), 바이트댄스, 알리바바의 2027년 연산 예산 국산 전환 재평가가 공개됐다. 딥시크(DeepSeek)가 어센드용 상용 추론 코드(DeepInfer)를 오픈소스화하면서 중국 반도체는 11.27 증시 안정 정책 바닥 이후 펀더멘털 공진 반등에 진입했다."
          }
        ]
      },
    },
    {
      id: "chain",
      released: true,
      layout: "diagram",
      source: "A 股半导体国产替代与国产算力深度调研（2026-12-03）§三、§四",
      zh: {
        title: "双主线全景：AI 算力超节点 + 上游卖铲人",
        stance: "2026年底不再是单一上游设备逻辑，而是下游算力/超节点与上游制造/HBM/设备的双主线共振",
        summary:
          "大厂数百亿预算回流后，行业核心矛盾从“有没有需求”变成“能不能造出来、连得上”。看懂下面四层泳道，就能分清每家公司赚的是扩产的钱、算力订单的钱，还是单柜价值量跃升的钱。",
        diagram: {
          mode: "architecture",
          caption: "中国半导体与国产算力四层架构图（2026-12-03）",
          groups: [
            {
              title: "需求端与硬指标锚点",
              subtitle: "预算搬家 + 政策刚需",
              tone: "capital",
              nodes: [
                {
                  title: "互联网大厂 2027 预算",
                  badge: "刚性转单",
                  metric: "腾讯 300 亿拟分流高达一半",
                  note: "BIS 封堵东南亚租卡后，腾讯/字节/阿里把海外预算系统性切向国产卡与自研芯片。",
                },
                {
                  title: "国资智算与运营商集采",
                  badge: "硬指标",
                  metric: "国产化率 50%–70%",
                  note: "与立项审批、能耗 PUE 批复及财政补贴直接挂钩，锁定政企与运营商万卡大单。",
                },
              ],
            },
            {
              title: "芯片主链条（谁设计 / 谁制造 / 谁封装）",
              subtitle: "下游弹性 + 产能瓶颈",
              tone: "core",
              nodes: [
                {
                  title: "AI 算力芯片设计",
                  badge: "弹性最大",
                  metric: "国产 GPU 四小龙全上市",
                  note: "华为昇腾 + 寒武纪 + 海光 + 燧原/摩尔线程/沐曦/壁仞，全面进入商业化复购淘汰赛。",
                },
                {
                  title: "晶圆制造（Foundry）",
                  badge: "绝对瓶颈",
                  metric: "中芯 Q3 毛利率 29.9%",
                  note: "中芯国际与华虹公司是产能基石，先进制程良率直接决定全行业国产 AI 芯片出货上限。",
                },
                {
                  title: "先进封装与高端载板",
                  badge: "迂回破局",
                  metric: "2.5D/3D + W2W 混合键合",
                  note: "长电/通富承接先进封装，深南电路/兴森科技提供高阶 PCB 与 IC 封装基板。",
                },
              ],
            },
            {
              title: "上游“卖铲人”（高壁垒 / 低国产化率）",
              subtitle: "不赌单一芯片赢家",
              tone: "growth",
              nodes: [
                {
                  title: "前道设备与精密零部件",
                  badge: "确定性高",
                  metric: "大基金三期 3,440 亿输血",
                  note: "北方华创、中微、拓荆、华海清科、中科飞测及富创精密，吃全行业扩产与去美化红利。",
                },
                {
                  title: "材料与 EDA/IP 工具",
                  badge: "长坡厚雪",
                  metric: "高端光刻胶/EDA 仍低位",
                  note: "沪硅、立昂微、天岳先进、雅克、鼎龙持续耗材放量；华大九天（301269）领跑国产 EDA。",
                },
              ],
            },
            {
              title: "2026 新增增量层：超节点配套 + 国产 HBM",
              subtitle: "最容易出预期差",
              tone: "risk",
              nodes: [
                {
                  title: "昇腾超节点（SuperPoD）硬件",
                  badge: "单柜价值量跃升",
                  metric: "Hi-ONE NPO + 全液冷",
                  note: "以集群互联换单卡差距，放大光模块/NPO、高速铜缆（华丰）、液冷（英维克）与高密电源需求。",
                },
                {
                  title: "国产存储与 HBM 破局",
                  badge: "攻克内存墙",
                  metric: "长鑫 HBM3E 冲刺 2027 量产",
                  note: "长鑫 DRAM 份额全球第四 + 长江存储 Xtacking 混合键合协同，拉动封测与键合设备。",
                },
              ],
            },
          ],
          relations: [
            { from: "需求端硬指标", to: "AI 算力芯片", label: "50%–70% 集采 + 大厂预算搬家", tone: "good" },
            { from: "AI 算力芯片", to: "晶圆制造与封装", label: "订单回流考验先进制程与 HBM 供给", tone: "warn" },
            { from: "晶圆制造与封装", to: "上游设备/材料", label: "扩产 CapEx 转化为持续设备与耗材订单", tone: "good" },
            { from: "单卡制程受限", to: "超节点配套层", label: "以规模与光铜互联换算力密度", tone: "neutral" },
          ],
          callout: {
            title: "买方核心结论",
            body: "过去只买上游设备就能赢；2026年底必须用“双主线视角”看半导体：下游看谁跨过大厂工程硬指标拿到万卡复购，上游看谁卡在先进制造、HBM 封装与高壁垒设备瓶颈上。",
            tone: "tip",
          },
        },
        deepDives: [
          {
            tag: "国产化率天花板",
            prompt: "点开看真相：大厂预算真搬家后，为什么说“钱能转、产能难转”？国产化率天花板卡在哪？",
            summary: "核心结论：需求端已经被 50%–70% 硬指标和 BIS 禁令彻底打开，但真正卡死国产 AI 芯片放量上限的不是“没订单”，而是先进制程良率、高端光刻胶/EDA 以及国产 HBM 内存墙三道物理关卡。",
            points: [
              {
                label: "需求已不是问题：预算搬家 + 国资硬指标双托底",
                value: "国资集采 50%–70% ｜ 腾讯 300 亿拟分流高达一半",
                text: "海外租卡被一刀切后，互联网大厂与运营商的国产算力采购从“买几百张测试”变成“万卡集群刚需”。",
              },
              {
                label: "真实天花板在供给端：先进制造良率 + 国产 HBM 带宽",
                value: "中芯 Q3 毛利率 29.9% ｜ 长鑫 HBM3E 冲刺 2027",
                text: "先进光刻受限意味着全行业国产 AI 芯片总出货量受制于国内晶圆厂先进制程良率与 HBM 堆叠产能，这也是华为用超节点互联迂回破局的根本原因。",
              },
            ],
          },
        ],
      },
      en: {
        title: "Dual-track map: AI SuperPoDs + upstream shovels",
        stance: "Late 2026 is no longer just an upstream-tools trade—AI compute/SuperPoDs and fabs/HBM/tools are resonating together",
        summary:
          "As billions in Big Tech budgets shift onshore, the core question flips from 'is there demand?' to 'who can fab, package, and interconnect at scale?' These four swimlanes separate capex beneficiaries from compute-order winners.",
        diagram: {
          mode: "architecture",
          caption: "China Semiconductor & Domestic Compute 4-Layer Architecture (2026-12-03)",
          groups: [
            {
              title: "Demand & Hard Quotas",
              subtitle: "Budget shift + policy floor",
              tone: "capital",
              nodes: [
                {
                  title: "Big Tech 2027 Budgets",
                  badge: "Forced Shift",
                  metric: "Tencent eyeing up to 50% of RMB 30B+",
                  note: "After BIS cut off SE Asia GPU rental, Tencent, ByteDance, and Alibaba are reallocating budgets to domestic silicon.",
                },
                {
                  title: "State AIDC & Telco Tenders",
                  badge: "Hard Quota",
                  metric: "50%–70% Localization",
                  note: "Tied directly to PUE power permits, project approvals, and fiscal subsidies for 10k-GPU clusters.",
                },
              ],
            },
            {
              title: "Core Silicon Chain (Design / Fab / OSAT)",
              subtitle: "Downstream torque + supply ceiling",
              tone: "core",
              nodes: [
                {
                  title: "AI Compute Fabless",
                  badge: "Highest Torque",
                  metric: "All 4 GPU Dragons Listed",
                  note: "Huawei Ascend, Cambricon, Hygon, Enflame, Moore Threads, MetaX, and Biren enter commercial scale-up.",
                },
                {
                  title: "Wafer Foundry",
                  badge: "True Bottleneck",
                  metric: "SMIC Q3 GM 29.9%",
                  note: "SMIC and Hua Hong anchor domestic capacity; leading-edge yield caps total domestic AI chip output.",
                },
                {
                  title: "Advanced Packaging & Substrates",
                  badge: "Detour Lever",
                  metric: "2.5D/3D + W2W Bonding",
                  note: "JCET and TFME scale advanced packaging; Shennan Circuits and Fastprint supply high-layer PCBs and IC substrates.",
                },
              ],
            },
            {
              title: "Upstream Shovels (High Moat / Low Localization)",
              subtitle: "No single-chip winner bet",
              tone: "growth",
              nodes: [
                {
                  title: "WFE & Precision Parts",
                  badge: "High Certainty",
                  metric: "Big Fund III RMB 344B",
                  note: "NAURA, AMEC, Piotech, Hwatsing, Skyverse, and Fortune Precision ride industry-wide fab expansion.",
                },
                {
                  title: "Materials & EDA/IP",
                  badge: "Long Slope",
                  metric: "ArF Resist / EDA Still Low",
                  note: "NSIG, Lion, SICC, Yoke, and Dinglong enjoy recurring consumable demand; Empyrean (301269) leads domestic EDA.",
                },
              ],
            },
            {
              title: "2026 New Alpha: SuperPoD Hardware + Domestic HBM",
              subtitle: "Highest expectations gap",
              tone: "risk",
              nodes: [
                {
                  title: "Ascend SuperPoD Interconnect & Cooling",
                  badge: "Rack Content Up",
                  metric: "Hi-ONE NPO + Full Liquid",
                  note: "System scale offsets single-die gaps, lifting optical/NPO, copper connectors (Huafeng), liquid cooling (Envicool), and high-density power.",
                },
                {
                  title: "Domestic Memory & HBM",
                  badge: "Memory Wall",
                  metric: "CXMT HBM3E Targeting 2027",
                  note: "CXMT (#4 global DRAM) plus YMTC Xtacking hybrid-bonding synergy drive packaging and bonding-tool demand.",
                },
              ],
            },
          ],
          relations: [
            { from: "Demand & Quotas", to: "AI Compute Fabless", label: "50%–70% tenders + Big Tech budget shift", tone: "good" },
            { from: "AI Compute Fabless", to: "Foundry & OSAT", label: "Onshore orders test fab yield & HBM supply", tone: "warn" },
            { from: "Foundry & OSAT", to: "Upstream Shovels", label: "Fab capex converts into tool & material orders", tone: "good" },
            { from: "Single-Die Limits", to: "SuperPoD Hardware", label: "Cluster scale & interconnect offset process gap", tone: "neutral" },
          ],
          callout: {
            title: "Buy-side takeaway",
            body: "Buying upstream tools alone worked in 2023–24; in late 2026 you need both lenses—downstream winners passing Big Tech engineering gates, and upstream bottlenecks in fabs, HBM packaging, and WFE.",
            tone: "tip",
          },
        },
      },
      ja: {
        "title": "双線マップ全景：AI 計算力スーパーノード＋上流の「つるはし売り」",
        "stance": "2026年末はもはや上流装置だけの相場ではなく、下流の計算力・スーパーノードと上流の製造・HBM・装置が同時に共振する局面",
        "summary": "大手テックの数百億元規模の予算が国内へ還流し、業界の核心課題は「需要があるか」から「大規模に製造・接続できるか」へ移った。以下の4層アーキテクチャを整理すれば、各社が稼いでいるのが設備投資の果実なのか、計算力受注なのか、ラック単価の跳ね上がりなのかが一目で見分けられる。",
        "diagram": {
          "mode": "architecture",
          "caption": "中国半導体・国産 AI 計算力の4層アーキテクチャ図（2026-12-03）",
          "groups": [
            {
              "title": "需要サイドと強制クォータのアンカー",
              "subtitle": "予算移管＋政策による底堅い需要",
              "tone": "capital",
              "nodes": [
                {
                  "title": "インターネット大手の 2027 年予算",
                  "badge": "強制的シフト",
                  "metric": "テンセント 300 億元の最大半分を振替検討",
                  "note": "BIS による東南アジアでのレンタル遮断を受け、テンセント、バイトダンス、アリババが海外予算を体系的に国産チップ・自社開発チップへ切り替えている。"
                },
                {
                  "title": "国営 AI データセンターと通信キャリアの集中調達",
                  "badge": "ハードクォータ",
                  "metric": "国産化率 50%–70%",
                  "note": "事業認可、電力・PUE 審査、財政補助金と直接連動し、政府・企業・キャリア向けの1万枚級クラスター大型案件を固定化している。"
                }
              ]
            },
            {
              "title": "チップ基幹チェーン（設計／製造／封止）",
              "subtitle": "下流の業績弾力性＋供給能力の天井",
              "tone": "core",
              "nodes": [
                {
                  "title": "AI 計算力チップ設計",
                  "badge": "最大の弾力性",
                  "metric": "国産 GPU 四小龍が全社上場",
                  "note": "ファーウェイ昇騰、カンブリコン、ハイゴンに加え、燧原・ムーアスレッド・沐曦・壁仞が商業リピート受注を懸けた淘汰戦に突入。"
                },
                {
                  "title": "ウェーハファウンドリ（製造）",
                  "badge": "絶対的ボトルネック",
                  "metric": "SMIC Q3 粗利率 29.9%",
                  "note": "SMIC と華虹半導体が国内生産能力の土台であり、先端プロセスの歩留まりが業界全体の国産 AI チップ出荷上限を規定する。"
                },
                {
                  "title": "先端パッケージングと高級基板",
                  "badge": "迂回突破の要",
                  "metric": "2.5D/3D + W2W ハイブリッド接合",
                  "note": "長電科技・通富微電が先端封止を担い、深南電路・興森科技が高多層 PCB と IC パッケージ基板を供給。"
                }
              ]
            },
            {
              "title": "上流の「つるはし売り」（高参入障壁／低国産化率）",
              "subtitle": "特定チップの勝者に賭けない",
              "tone": "growth",
              "nodes": [
                {
                  "title": "前工程装置と精密部品",
                  "badge": "高い確実性",
                  "metric": "大基金第3期 3,440 億元が供給",
                  "note": "北方華創、中微公司、拓荊科技、華海清科、中科飛測、富創精密が業界全体の増設と脱米国化需要を取り込む。"
                },
                {
                  "title": "半導体材料と EDA/IP ツール",
                  "badge": "長期成長レーン",
                  "metric": "先端フォトレジスト・EDA は依然低水準",
                  "note": "滬硅産業、立昂微、天岳先進、雅克科技、鼎龍股份が消耗材需要を拡大し、華大九天（301269）が国産 EDA を牽引。"
                }
              ]
            },
            {
              "title": "2026 年の新規増分レイヤー：スーパーノード周辺＋国産 HBM",
              "subtitle": "最も期待ギャップが生じやすい領域",
              "tone": "risk",
              "nodes": [
                {
                  "title": "昇騰スーパーノード（SuperPoD）ハードウェア",
                  "badge": "ラック単価が急上昇",
                  "metric": "Hi-ONE NPO + 全液冷",
                  "note": "クラスター接続で単チップ差を補う構造が、光トランシーバ／NPO、高速銅ケーブル（華豊科技）、液冷（英維克）、高密度電源の需要を増幅。"
                },
                {
                  "title": "国産メモリと HBM 突破",
                  "badge": "メモリウォール攻略",
                  "metric": "長鑫 HBM3E は 2027 年量産へ挑戦",
                  "note": "長鑫存儲（世界4位の DRAM シェア）と長江存儲の Xtacking ハイブリッド接合の連携が、封止と接合装置の需要を押し上げる。"
                }
              ]
            }
          ],
          "relations": [
            {
              "from": "需要サイドの強制クォータ",
              "to": "AI 計算力チップ",
              "label": "50%–70% 集中調達＋大手予算シフト",
              "tone": "good"
            },
            {
              "from": "AI 計算力チップ",
              "to": "ウェーハ製造・封止",
              "label": "受注還流が先端歩留まりと HBM 供給を試す",
              "tone": "warn"
            },
            {
              "from": "ウェーハ製造・封止",
              "to": "上流装置・材料",
              "label": "増設 CapEx が継続的な装置・消耗材受注へ転換",
              "tone": "good"
            },
            {
              "from": "単チップ微細化の制約",
              "to": "スーパーノード周辺層",
              "label": "規模と光・銅インターコネクトで計算密度を代替",
              "tone": "neutral"
            }
          ],
          "callout": {
            "title": "バイサイドの核心結論",
            "body": "かつては上流装置を買うだけで勝てたが、2026年末は「双線の視点」が不可欠である。下流では大手の技術関門を突破して1万枚級リピート受注を獲れる勝者を見極め、上流では先端製造、HBM 封止、高障壁装置というボトルネックを押さえるべきだ。",
            "tone": "tip"
          }
        },
        "deepDives": [
          {
            "tag": "国産化率の天井",
            "prompt": "開いて核心を確認：大手予算が国内へ移っても、なぜ「資金は動かせても生産能力は動かせない」のか？天井はどこにあるか？",
            "summary": "核心結論：需要側は 50%–70% の強制クォータと BIS 規制で完全に開かれたが、国産 AI チップの出荷上限を実際に縛っているのは「受注不足」ではなく、先端プロセスの歩留まり、高級フォトレジスト／EDA、そして国産 HBM のメモリウォールという3つの物理的関門である。",
            "points": [
              {
                "label": "需要はもはや課題ではない：予算シフト＋国営クォータの二重の下支え",
                "value": "国営集中調達 50%–70% ｜ テンセント 300 億元の最大半分を振替検討",
                "text": "海外レンタルが一括遮断されたことで、大手テックやキャリアの国産計算力調達は「数百枚の小規模検証」から「1万枚級クラスターの必須需要」へ変質した。"
              },
              {
                "label": "真の天井は供給サイド：先端製造の歩留まり＋国産 HBM の帯域幅",
                "value": "SMIC Q3 粗利率 29.9% ｜ 長鑫 HBM3E は 2027 年へ挑戦",
                "text": "先端露光の制約により、業界全体の国産 AI チップ総出荷量は国内ファウンドリの先端歩留まりと HBM 積層能力に律速される。これがファーウェイがスーパーノード接続で迂回突破を図る根本理由である。"
              }
            ]
          }
        ]
      },
      ko: {
        "title": "쌍축 밸류체인 전경: AI 컴퓨팅 슈퍼노드 + 업스트림 '곡괭이'",
        "stance": "2026년 말은 더 이상 업스트림 장비 단독 장세가 아니라, 다운스트림 컴퓨팅·슈퍼노드와 업스트림 파운드리·HBM·장비의 쌍축 공진 국면",
        "summary": "빅테크의 수백억 위안 예산이 국내로 유입되면서 업계 핵심 쟁점은 '수요가 있느냐'에서 '대규모로 만들고 연결할 수 있느냐'로 이동했다. 아래 4개 레이어를 보면 각 기업이 증설 CapEx의 수혜인지, 연산 칩 수주인지, 랙(Rack)당 탑재가치 급증의 수혜인지 한눈에 구분된다.",
        "diagram": {
          "mode": "architecture",
          "caption": "중국 반도체 및 국산 AI 컴퓨팅 4계층 아키텍처 맵(2026-12-03)",
          "groups": [
            {
              "title": "수요단과 강제 쿼터 앵커",
              "subtitle": "예산 이전 + 정책 기반 필수 수요",
              "tone": "capital",
              "nodes": [
                {
                  "title": "빅테크 2027년 예산",
                  "badge": "강제 전환",
                  "metric": "텐센트 300억 위안 중 최대 절반 이전 검토",
                  "note": "BIS의 동남아 원격 임대 차단 이후 텐센트·바이트댄스·알리바바가 해외 예산을 국산 카드 및 자체 칩으로 체계적 전환 중."
                },
                {
                  "title": "국유 AI 센터 및 통신사 집중 조달",
                  "badge": "강제 쿼터",
                  "metric": "국산화율 50%–70%",
                  "note": "사업 인허가, 전력·PUE 승인, 재정 보조금과 직접 연계되어 정부·국유기업·통신사향 만 장급 클러스터 대형 발주를 고정."
                }
              ]
            },
            {
              "title": "칩 핵심 체인(설계 / 제조 / 패키징)",
              "subtitle": "다운스트림 탄력성 + 생산능력 병목",
              "tone": "core",
              "nodes": [
                {
                  "title": "AI 컴퓨팅 칩 설계",
                  "badge": "최대 탄력성",
                  "metric": "국산 GPU 4소룡 전원 상장",
                  "note": "화웨이 어센드 + 캠브리콘 + 하이곤 + 엔플레임·무어스레드·메타엑스·비렌이 상용 재구매를 건 본격 옥석 가리기에 돌입."
                },
                {
                  "title": "웨이퍼 파운드리(제조)",
                  "badge": "절대 병목",
                  "metric": "SMIC Q3 GPM 29.9%",
                  "note": "SMIC와 화홍반도체가 국내 생산능력의 근간이며, 선단 공정 수율이 업계 전체 국산 AI 칩 출하 상한을 결정."
                },
                {
                  "title": "선단 패키징 및 하이엔드 기판",
                  "badge": "우회 돌파구",
                  "metric": "2.5D/3D + W2W 하이브리드 본딩",
                  "note": "JCET·TFME가 선단 패키징을 담당하고, 선난서킷(深南電路)·패스트프린트(興森科技)가 고다층 PCB와 IC 패키징 기판을 공급."
                }
              ]
            },
            {
              "title": "업스트림 '곡괭이'(높은 진입장벽 / 낮은 국산화율)",
              "subtitle": "단일 칩 승자에 베팅하지 않음",
              "tone": "growth",
              "nodes": [
                {
                  "title": "전공정 장비 및 정밀 부품",
                  "badge": "높은 확실성",
                  "metric": "빅펀드 3기 3,440억 위안 투입",
                  "note": "NAURA(북방화창), AMEC(중미공사), Piotech(탁형), Hwatsing(화해청과), Skyverse(중과비측), Fortune Precision(부창정밀)이 업계 전반 증설 수혜를 흡수."
                },
                {
                  "title": "소재 및 EDA/IP 툴",
                  "badge": "장기 성장 궤도",
                  "metric": "선단 포토레지스트·EDA 여전히 저위",
                  "note": "NSIG(호규), Lion(입앙미), SICC(천악선진), Yoke(아극), Dinglong(정룡)이 소모성 매출을 확대하고 Empyrean(화대구천 301269)이 국산 EDA를 선도."
                }
              ]
            },
            {
              "title": "2026년 신규 증분 레이어: 슈퍼노드 주변장비 + 국산 HBM",
              "subtitle": "기대 괴리가 가장 큰 알파 구간",
              "tone": "risk",
              "nodes": [
                {
                  "title": "어센드 슈퍼노드(SuperPoD) 하드웨어",
                  "badge": "랙당 가치 급증",
                  "metric": "Hi-ONE NPO + 전면 액랭",
                  "note": "클러스터 인터커넥트로 단일 칩 격차를 보완하면서 광트랜시버/NPO, 고속 동케이블(화풍), 액랭(영유극), 고밀도 전원 수요를 증폭."
                },
                {
                  "title": "국산 메모리 및 HBM 돌파",
                  "badge": "메모리 월 공략",
                  "metric": "CXMT HBM3E 2027년 양산 도전",
                  "note": "CXMT(글로벌 DRAM 점유율 4위)와 YMTC Xtacking 하이브리드 본딩 시너지가 패키징·본딩 장비 수주를 견인."
                }
              ]
            }
          ],
          "relations": [
            {
              "from": "수요단 강제 쿼터",
              "to": "AI 컴퓨팅 칩",
              "label": "50%–70% 집중 조달 + 빅테크 예산 이전",
              "tone": "good"
            },
            {
              "from": "AI 컴퓨팅 칩",
              "to": "파운드리·패키징",
              "label": "수주 회귀가 선단 수율과 HBM 공급을 시험",
              "tone": "warn"
            },
            {
              "from": "파운드리·패키징",
              "to": "업스트림 장비·소재",
              "label": "증설 CapEx가 지속적 장비·소모재 수주로 전환",
              "tone": "good"
            },
            {
              "from": "단일 칩 공정 제약",
              "to": "슈퍼노드 주변장비",
              "label": "규모와 광·동 인터커넥트로 연산 밀도 대체",
              "tone": "neutral"
            }
          ],
          "callout": {
            "title": "바이사이드 핵심 결론",
            "body": "과거에는 업스트림 장비만 사도 이겼지만, 2026년 말에는 반드시 '쌍축 시각'으로 봐야 한다. 다운스트림은 빅테크의 엔지니어링 관문을 넘어 만 장급 재구매를 따내는 승자를 가려내고, 업스트림은 선단 파운드리·HBM 패키징·고장벽 장비 병목에 집중해야 한다.",
            "tone": "tip"
          }
        },
        "deepDives": [
          {
            "tag": "국산화율 천장",
            "prompt": "열어서 핵심 확인: 빅테크 예산이 실제로 국내 이전돼도 왜 '돈은 옮길 수 있어도 캐파는 옮기기 어렵다'고 하는가? 국산화율 천장은 어디에 걸려 있나?",
            "summary": "핵심 결론: 수요단은 50%–70% 강제 쿼터와 BIS 규제로 완전히 열렸으나, 국산 AI 칩 출하 상한을 실제로 묶고 있는 것은 '주문 부족'이 아니라 선단 공정 수율, 하이엔드 포토레지스트/EDA, 그리고 국산 HBM 메모리 월이라는 세 가지 물리적 관문이다.",
            "points": [
              {
                "label": "수요는 더 이상 문제가 아니다: 예산 이전 + 국유 쿼터의 이중 하방 지지",
                "value": "국유 집중 조달 50%–70% ｜ 텐센트 300억 위안 최대 절반 전환 검토",
                "text": "해외 임대가 일괄 차단되면서 빅테크와 통신사의 국산 연산 칩 조달이 '수백 장 테스트'에서 '만 장급 클러스터 필수 수요'로 전환됐다."
              },
              {
                "label": "진짜 천장은 공급단에 있다: 선단 제조 수율 + 국산 HBM 대역폭",
                "value": "SMIC Q3 GPM 29.9% ｜ CXMT HBM3E 2027년 도전",
                "text": "선단 노광 제약으로 업계 전체 국산 AI 칩 총출하량이 국내 파운드리 선단 수율과 HBM 적층 캐파에 제약받으며, 이것이 화웨이가 슈퍼노드 인터커넥트로 우회 돌파하는 근본 이유다."
              }
            ]
          }
        ]
      },
    },
    {
      id: "policy",
      released: true,
      layout: "sheet",
      source: "央行 2026 科创再贷款；财政部/发改委年度集成电路清单；大基金三期；路透社 2026-11/12 调研",
      zh: {
        title: "中国“政策市 + 银行金融”硬托底与大厂四条生死线",
        stance: "国家用信用锁死了头部企业“不会缺钱倒下”的底线，大厂用四条工程硬指标筛出真赢家",
        summary:
          "半导体极度烧钱且周期长。2026年国家已搭出“央行低息再贷款 + 财政贴息 + 国有大行 AIC 股权直投 + 大基金三期 + 财税清单”全生命周期托底，而互联网大厂则用四条技术硬指标决定百亿预算到底给谁。",
        sheet: {
          caption: "政策/银行金融托底工具与大厂工程硬指标总表（2026-12-03）",
          kpis: [
            { label: "国资智算硬指标", value: "50%–70%", note: "与审批/PUE/补贴挂钩", tone: "good" },
            { label: "大基金三期", value: "3,440 亿", note: "定向设备/封装/HBM", tone: "good" },
            { label: "央行科创再贷款", value: "1.2–1.4 万亿", note: "首纳 AI/GPU + 1.5% 贴息", tone: "good" },
            { label: "大厂预算转单", value: "高达 50%", note: "腾讯 300 亿预算拟分流", tone: "warn" },
          ],
          headers: ["核心量化内容", "执行机制与约束", "最直接受益环节", "战略意义"],
          rows: [
            {
              label: "智算与信创采购硬指标",
              sublabel: "政府 / 运营商",
              badge: "L3 硬指标",
              tone: "good",
              cells: [
                "国资/运营商看齐 70%，商业补贴智算约 50%",
                "与项目立项、电力/PUE 批复及算力券直接挂钩",
                "海光信息、华为昇腾整机链、国产 AI 芯片",
                "需求端最硬的底盘",
              ],
            },
            {
              label: "央行科创再贷款 + 贴息",
              sublabel: "货币政策工具",
              badge: "低息输血",
              tone: "good",
              cells: [
                "总额度扩容至 1.2–1.4 万亿元，中央财政贴息约 1.5%",
                "2026 首次明确纳入 AI 软硬件（GPU/算力）采购；看专利与研发占比放贷",
                "晶圆厂扩产、智算中心建设、高研发民营芯片厂",
                "大幅压低融资成本",
              ],
            },
            {
              label: "国有大行 AIC 股权直投",
              sublabel: "工农中建交",
              badge: "耐心资本",
              tone: "info",
              cells: [
                "试点扩容，银行系资金抱团直投一级硬科技股权",
                "打破“银行只能放贷不能投股”的旧局限，现身长鑫、中芯系股东名单",
                "重资产晶圆制造、国产存储与先进封装龙头",
                "补齐 10 年周期股权资金",
              ],
            },
            {
              label: "大基金三期 + 财税清单",
              sublabel: "财政与资本市场",
              badge: "减税+绿色通道",
              tone: "good",
              cells: [
                "3,440 亿大基金 + 所得税两免三减半/15% + 增值税加计抵减",
                "科创板包容未盈利硬科技上市 + “并购六条” + 债券市场科技板",
                "清单内头部制造/设备/材料厂及国产 GPU 次新股",
                "锁死头部企业现金流底线",
              ],
            },
            {
              label: "大厂工程四条生死线",
              sublabel: "腾讯 / 字节 / 阿里",
              badge: "商业化门槛",
              tone: "warn",
              cells: [
                "①每百万Token成本 ②CUDA/模型迁移成本 ③万卡MFU稳定性 ④季度稳定交付量",
                "过不了四关只能做小规模测试，拿不到核心生产集群万卡复购大单",
                "华为昇腾（全能）、寒武纪（字节）、燧原（腾讯）、海光（政企+云）",
                "决定 2027 真正赢家",
              ],
            },
          ],
          callout: {
            title: "警惕政策红利的马太效应",
            body: "国家清单、银行白名单与大厂工程门槛高度向头部集中。缺乏核心技术、拿不到先进制程产能配额的小厂不仅吃不到红利，反而在“并购六条”与行业洗牌中加速出清。",
            tone: "warn",
          },
        },
      },
      en: {
        title: "China's policy & bank floor vs. Big Tech's four gates",
        stance: "State credit puts a floor under top firms' survival; Big Tech's four engineering gates pick the real winners",
        summary:
          "Semiconductors burn cash over decade-long cycles. By late 2026, China built a full-lifecycle financial shield—PBOC relending, fiscal subsidies, state-bank AIC equity, Big Fund III, and tax lists—while hyperscalers enforce four strict engineering gates.",
        sheet: {
          caption: "State/Bank Financial Shield & Big Tech Engineering Thresholds (2026-12-03)",
          kpis: [
            { label: "State AIDC Quota", value: "50%–70%", note: "Tied to PUE & subsidies", tone: "good" },
            { label: "Big Fund Phase III", value: "RMB 344B", note: "WFE / packaging / HBM", tone: "good" },
            { label: "PBOC Relending", value: "RMB 1.2–1.4T", note: "Adds AI/GPU + 1.5% subsidy", tone: "good" },
            { label: "Big Tech Realloc.", value: "Up to 50%", note: "Of Tencent's RMB 30B+ plan", tone: "warn" },
          ],
          headers: ["Core Quantitative Terms", "Enforcement & Mechanism", "Primary Beneficiaries", "Strategic Role"],
          rows: [
            {
              label: "AIDC & Xinchuang Quotas",
              sublabel: "State / Telcos",
              badge: "L3 Hard Quota",
              tone: "good",
              cells: [
                "~70% for gov/SOE/telco tenders; ~50% for subsidized commercial AIDCs",
                "Linked directly to project approval, PUE power permits, and compute vouchers",
                "Hygon, Huawei Ascend server chain, domestic AI chips",
                "Hardest demand floor",
              ],
            },
            {
              label: "PBOC Relending + Subsidy",
              sublabel: "Monetary Tool",
              badge: "Cheap Credit",
              tone: "good",
              cells: [
                "Expanded to RMB 1.2–1.4T, paired with ~1.5% central fiscal interest subsidy",
                "First time AI software/hardware (GPUs) explicitly included; patent & R&D-based credit",
                "Fab expansion, AIDC builds, high-R&D private chipmakers",
                "Slashes funding costs",
              ],
            },
            {
              label: "Big-5 Bank AIC Equity",
              sublabel: "Patient Capital",
              badge: "Direct Equity",
              tone: "info",
              cells: [
                "Expanded pilot lets state-bank AICs co-invest directly in hard-tech equity",
                "Breaks debt-only limits; AICs now sit on cap tables of CXMT & SMIC-linked fabs",
                "Capital-intensive foundries, domestic memory, advanced packaging",
                "Fills 10-year equity gap",
              ],
            },
            {
              label: "Big Fund III + Tax Lists",
              sublabel: "Fiscal & Markets",
              badge: "Tax + IPO Lane",
              tone: "good",
              cells: [
                "RMB 344B fund + 2-free-3-half / 15% CIT + VAT super-deduction",
                "STAR Market pre-profit IPO lane + M&A Six Rules + Sci-Tech bond board",
                "Listed top fabs/tools/materials & newly listed GPU startups",
                "Locks in survival floor",
              ],
            },
            {
              label: "Big Tech's 4 Hard Gates",
              sublabel: "Tencent / Byte / Ali",
              badge: "Commercial Bar",
              tone: "warn",
              cells: [
                "1) Cost/M-tokens 2) CUDA/model migration 3) 10k-GPU MFU stability 4) Quarterly volume",
                "Fail any gate and you stay stuck in small pilots instead of core cluster reorders",
                "Ascend (all-round), Cambricon (Byte), Enflame (Tencent), Hygon (SOE+cloud)",
                "Decides 2027 winners",
              ],
            },
          ],
          callout: {
            title: "Beware winner-take-all concentration",
            body: "National tax lists, bank whitelists, and hyperscaler gates concentrate heavily on leaders. Subscale fabless firms without fab allocation or proven stacks face rapid shakeout.",
            tone: "warn",
          },
        },
      },
      ja: {
        "title": "中国の「政策市場＋銀行金融」による強力な下支えと大手の4つの死活線",
        "stance": "国家信用がトップ企業の「資金切れによる脱落」を防ぎ、大手テックの4つの技術基準が真の勝者を選別する",
        "summary": "半導体は巨額の資金と長い回収期間を要する。2026年時点で中国は「中央銀行の低利再貸出＋財政利子補給＋国有大手行 AIC の株式直接投資＋大基金第3期＋税制優遇リスト」という全ライフサイクル支援網を構築し、一方で大手テックは4つの技術ハードルで数百億元の発注先を選定している。",
        "sheet": {
          "caption": "政策・銀行金融の下支えツールと大手テックの4つの技術基準一覧（2026-12-03）",
          "kpis": [
            {
              "label": "国営 AI 計算力クォータ",
              "value": "50%–70%",
              "note": "認可・PUE・補助金に連動",
              "tone": "good"
            },
            {
              "label": "大基金第3期",
              "value": "3,440 億元",
              "note": "装置・封止・HBM に重点",
              "tone": "good"
            },
            {
              "label": "中銀・科創再貸出",
              "value": "1.2–1.4 兆元",
              "note": "AI/GPU 初組入＋1.5% 利子補給",
              "tone": "good"
            },
            {
              "label": "大手予算の振替比率",
              "value": "最大 50%",
              "note": "テンセント 300 億元予算で検討",
              "tone": "warn"
            }
          ],
          "headers": [
            "定量的な中核内容",
            "執行メカニズムと制約",
            "最直接の恩恵領域",
            "戦略的意義"
          ],
          "rows": [
            {
              "label": "AI 計算力・信創調達の強制クォータ",
              "sublabel": "政府／通信キャリア",
              "badge": "L3 強制指標",
              "tone": "good",
              "cells": [
                "国営・キャリア案件は約 70%、商業補助金付き AI センターは約 50%",
                "事業立項、電力・PUE 認可、計算力バウチャー支給に直接連動",
                "ハイゴン情報、ファーウェイ昇騰サーバー網、国産 AI チップ",
                "需要サイドで最も強固な土台"
              ]
            },
            {
              "label": "人民銀行・科創再貸出＋利子補給",
              "sublabel": "金融政策ツール",
              "badge": "低利資金供給",
              "tone": "good",
              "cells": [
                "総枠を 1.2–1.4 兆元へ拡大し、中央財政から約 1.5% の利子補給を付与",
                "2026年に初めて AI ソフト・ハード（GPU／計算力）調達を明示対象化し、特許や研究開発比率で融資審査",
                "ファウンドリ増設、AI データセンター建設、高研究開発型の民間チップ企業",
                "資金調達コストを大幅に圧縮"
              ]
            },
            {
              "label": "国有大手行 AIC による株式直接投資",
              "sublabel": "工・農・中・建・交",
              "badge": "忍耐資本",
              "tone": "info",
              "cells": [
                "試行枠を拡大し、銀行系資金が協調して未公開ハードテックの株式へ直接出資",
                "「銀行は融資のみで出資不可」という従来の壁を破り、長鑫や SMIC 系ファブの株主名簿に登場",
                "重資産のウェーハ製造、国産メモリ、先端パッケージング大手",
                "10年スパンのエクイティ資金を補完"
              ]
            },
            {
              "label": "大基金第3期＋税制優遇リスト",
              "sublabel": "財政・資本市場",
              "badge": "減税＋上場特例",
              "tone": "good",
              "cells": [
                "3,440 億元の基金に加え、法人税2年免除3年半減／15%優遇と増値税の加算控除",
                "科創板での赤字ハードテック上場容認、「M&A 6条」、債券市場の科技ボードを整備",
                "リスト入りの大手製造・装置・材料メーカーと国産 GPU 新規上場株",
                "トップ企業のキャッシュフロー底線を死守"
              ]
            },
            {
              "label": "大手テックの4つの技術死活線",
              "sublabel": "テンセント／バイト／アリババ",
              "badge": "商業化ハードル",
              "tone": "warn",
              "cells": [
                "①100万トークン当たりコスト ②CUDA・モデル移行コスト ③1万枚 MFU 安定性 ④四半期安定供給量",
                "4関門を突破できなければ小規模検証に留まり、本番クラスターの1万枚級リピート受注は取れない",
                "ファーウェイ昇騰（総合力）、カンブリコン（バイト）、燧原（テンセント）、ハイゴン（政企＋クラウド）",
                "2027 年の真の勝者を決定"
              ]
            }
          ],
          "callout": {
            "title": "政策恩恵のマタイ効果に警戒",
            "body": "国家リスト、銀行ホワイトリスト、大手の技術関門はいずれも上位企業へ極度に集中する。中核技術や先端プロセスの生産枠を持たない小規模ファブレスは恩恵を受けられず、「M&A 6条」と業界再編の中で淘汰が加速する。",
            "tone": "warn"
          }
        }
      },
      ko: {
        "title": "중국의 '정책 시장 + 은행 금융' 하방 지지와 빅테크 4대 생사선",
        "stance": "국가 신용이 선두 기업의 '자금난 도산 불가' 하한선을 고정하고, 빅테크의 4대 엔지니어링 지표가 진짜 승자를 선별한다",
        "summary": "반도체는 막대한 자금이 장기 투입되는 산업이다. 2026년 중국은 '중앙은행 저금리 재대출 + 재정 이차보전 + 국유 대형은행 AIC 지분 직투자 + 빅펀드 3기 + 세제 우대 리스트'의 전주기 방패를 구축했고, 빅테크는 4대 기술 지표로 수백억 위안 예산의 향방을 결정한다.",
        "sheet": {
          "caption": "정책·은행 금융 지지 수단과 빅테크 4대 엔지니어링 기준 총괄표(2026-12-03)",
          "kpis": [
            {
              "label": "국유 AI 센터 쿼터",
              "value": "50%–70%",
              "note": "인허가·PUE·보조금 연계",
              "tone": "good"
            },
            {
              "label": "빅펀드 3기",
              "value": "3,440억 위안",
              "note": "장비·패키징·HBM 집중",
              "tone": "good"
            },
            {
              "label": "중앙은행 과창 재대출",
              "value": "1.2–1.4조 위안",
              "note": "AI/GPU 첫 포함 + 1.5% 이차보전",
              "tone": "good"
            },
            {
              "label": "빅테크 예산 전환",
              "value": "최대 50%",
              "note": "텐센트 300억 위안 예산 분산 검토",
              "tone": "warn"
            }
          ],
          "headers": [
            "핵심 정량 내용",
            "집행 메커니즘 및 제약",
            "최대 직접 수혜 영역",
            "전략적 의의"
          ],
          "rows": [
            {
              "label": "AI 센터·신창 조달 강제 쿼터",
              "sublabel": "정부 / 통신사",
              "badge": "L3 강제 지표",
              "tone": "good",
              "cells": [
                "국유·통신사 약 70%, 상업 보조금 AI 센터 약 50%",
                "프로젝트 입항, 전력·PUE 승인 및 컴퓨팅 바우처와 직접 연계",
                "하이곤 정보, 화웨이 어센드 서버 체인, 국산 AI 칩",
                "수요단의 가장 단단한 하방"
              ]
            },
            {
              "label": "중앙은행 과창 재대출 + 이차보전",
              "sublabel": "통화정책 수단",
              "badge": "저금리 수혈",
              "tone": "good",
              "cells": [
                "총 한도 1.2–1.4조 위안으로 확대, 중앙재정 약 1.5% 이차보전 병행",
                "2026년 처음으로 AI 소프트·하드웨어(GPU/연산력) 조달 명시 포함, 특허·R&D 비중 기준 여신",
                "파운드리 증설, AI 데이터센터 구축, 고R&D 민영 칩 기업",
                "자금 조달 비용 대폭 절감"
              ]
            },
            {
              "label": "국유 대형은행 AIC 지분 직투자",
              "sublabel": "공·농·중·건·교",
              "badge": "인내 자본",
              "tone": "info",
              "cells": [
                "시범 사업 확대, 은행계 자금이 연합해 비상장 하드테크 지분에 직접 투자",
                "'은행은 대출만 가능하고 지분 투자는 불가'라는 기존 한계를 깨고 CXMT·SMIC 계열 주주 명부에 등재",
                "중자산 웨이퍼 파운드리, 국산 메모리, 선단 패키징 선두 기업",
                "10년 주기 에쿼티 자금 공백 보완"
              ]
            },
            {
              "label": "빅펀드 3기 + 세제 우대 리스트",
              "sublabel": "재정·자본시장",
              "badge": "감세 + 상장 특례",
              "tone": "good",
              "cells": [
                "3,440억 위안 펀드 + 법인세 2년 면제 3년 반감/15% + 부가세 가산 공제",
                "과창판 미흑자 하드테크 상장 허용 + 'M&A 6조' + 채권시장 과기판 신설",
                "리스트 등재 선두 제조·장비·소재사 및 국산 GPU 신규 상장주",
                "선두 기업 현금흐름 하한선 고정"
              ]
            },
            {
              "label": "빅테크 엔지니어링 4대 생사선",
              "sublabel": "텐센트 / 바이트 / 알리바바",
              "badge": "상용화 문턱",
              "tone": "warn",
              "cells": [
                "①백만 토큰당 비용 ②CUDA·모델 이식 비용 ③만 장급 MFU 안정성 ④분기 안정 납품량",
                "4개 관문을 못 넘으면 소규모 테스트에 머물고 핵심 상용 클러스터 만 장급 재구매 불가",
                "화웨이 어센드(올라운드), 캠브리콘(바이트), 엔플레임(텐센트), 하이곤(정기+클라우드)",
                "2027년 진짜 승자 결정"
              ]
            }
          ],
          "callout": {
            "title": "정책 수혜의 마태효과 경계",
            "body": "국가 리스트, 은행 화이트리스트, 빅테크 기술 문턱 모두 상위 선두권으로 극도 집중된다. 핵심 기술이나 선단 파운드리 할당을 확보하지 못한 중소 팹리스는 수혜는커녕 'M&A 6조'와 산업 재편 속에서 빠르게 도태된다.",
            "tone": "warn"
          }
        }
      },
    },
    {
      id: "financials",
      released: true,
      layout: "sheet",
      source: "各上市公司 2026 年三季报（2026Q1–Q3）公开披露数据",
      zh: {
        title: "七大核心龙头 2026 三季报财务横评：谁在兑现真利润",
        stance: "同样是半导体反弹，有人净利润暴增 131%、有人毛利率大涨，也有人正处“增收不增利”阵痛期",
        summary:
          "脱离财报谈国产替代极易踩雷。把芯片设计、制造、封测、设备、PCB/载板、高速连接器 7 家核心锚点公司 2026 年三季报拉到同一张表里，四类盈利画像一目了然。",
        sheet: {
          caption: "A 股半导体与算力核心龙头 2026 年三季报横评（单位：人民币亿元 / %）",
          kpis: [
            { label: "寒武纪前三季净利", value: "37.15 亿", note: "同比 +131.49%", tone: "good" },
            { label: "中芯 Q3 毛利率", value: "29.9%", note: "环比 +4.6 个百分点", tone: "good" },
            { label: "深南电路前三季净利", value: "41.29 亿", note: "同比 +77.54%", tone: "good" },
            { label: "华丰科技前三季净利", value: "1.96 亿", note: "同比 -11.97%（观察）", tone: "warn" },
          ],
          headers: ["所属环节", "2026 前三季营收（同比）", "2026 前三季归母净利（同比）", "毛利率表现", "买方画像定性"],
          rows: [
            {
              label: "寒武纪",
              sublabel: "688256",
              badge: "盈利爆发",
              tone: "good",
              cells: [
                "AI 算力芯片",
                { text: "95.26 亿", delta: "+106.76%", deltaTone: "good", status: "good" },
                { text: "37.15 亿", delta: "+131.49%", deltaTone: "good", tone: "good", status: "good" },
                { text: "56.53%", delta: "Q3 58.69%", deltaTone: "good", align: "right" },
                "跨过盈亏平衡，大厂云端推理订单全面兑现",
              ],
            },
            {
              label: "海光信息",
              sublabel: "688041",
              badge: "高毛利高增",
              tone: "good",
              cells: [
                "CPU / DCU",
                { text: "149.55 亿", delta: "+57.58%", deltaTone: "good", status: "good" },
                { text: "28.47 亿", delta: "+45.12%", deltaTone: "good", tone: "good", status: "good" },
                { text: "56.59%", delta: "Q3 单季", deltaTone: "neutral", align: "right" },
                "吃透政企/金融/运营商 70% 国产化硬指标",
              ],
            },
            {
              label: "深南电路",
              sublabel: "002916",
              badge: "剪刀差扩大",
              tone: "good",
              cells: [
                "高端 PCB / 载板",
                { text: "257.74 亿", delta: "+53.84%", deltaTone: "good", status: "good" },
                { text: "41.29 亿", delta: "+77.54%", deltaTone: "good", tone: "good", status: "good" },
                { text: "32.58%", align: "right" },
                "AI 服务器 PCB + 封装基板双轮高景气兑现",
              ],
            },
            {
              label: "中芯国际",
              sublabel: "688981 / 00981.HK",
              badge: "周期反转",
              tone: "good",
              cells: [
                "晶圆代工",
                { text: "606.18 亿", delta: "+22.43%", deltaTone: "good", status: "good" },
                { text: "73.14 亿", delta: "+91.57%", deltaTone: "good", tone: "good", status: "good" },
                { text: "29.9%", delta: "+4.6 个百分点环比", deltaTone: "good", align: "right" },
                "产能利用率爬坡，利润弹性远大于营收",
              ],
            },
            {
              label: "长电科技",
              sublabel: "600584",
              badge: "景气修复",
              tone: "info",
              cells: [
                "先进封装 OSAT",
                { text: "309.52 亿", delta: "+7.96%", deltaTone: "good", status: "good" },
                { text: "16.17 亿", delta: "+69.58%", deltaTone: "good", tone: "good", status: "good" },
                { text: "17.48%", delta: "+3.23 个百分点同比", deltaTone: "good", align: "right" },
                "营收创同期新高，封测周期反转拉动净利",
              ],
            },
            {
              label: "北方华创",
              sublabel: "002371",
              badge: "高研发压舱",
              tone: "neutral",
              cells: [
                "半导体设备平台",
                { text: "314.67 亿", delta: "+15.26%", deltaTone: "good", status: "neutral" },
                { text: "53.92 亿", delta: "+5.10%", deltaTone: "neutral", status: "neutral" },
                { text: "39.44%", delta: "−1.97 个百分点", deltaTone: "bad", align: "right" },
                "高基数叠加研发+17.4%与新品导入，短期增速放缓但底座极稳",
              ],
            },
            {
              label: "华丰科技",
              sublabel: "688629",
              badge: "增收不增利",
              tone: "warn",
              cells: [
                "超节点高速连接器",
                { text: "20.53 亿", delta: "+23.75%", deltaTone: "good", status: "warn" },
                { text: "1.96 亿", delta: "−11.97%", deltaTone: "bad", tone: "warn", status: "bad" },
                { text: "26.05%", delta: "Q3 25.5%", deltaTone: "neutral", align: "right" },
                "放量初期利润承压，后续紧盯毛利率拐点",
              ],
            },
          ],
          callout: {
            title: "财务横评读法",
            body: "12月市场已从 11 月底的普涨超跌进入缩量分化。高毛利且利润增速跑赢营收的公司（寒武纪、深南电路、中芯、长电）抗波动能力显著强于“增收不增利”的纯弹性题材。",
            tone: "info",
          },
        },
        deepDives: [
          {
            tag: "谁先赚到真钱",
            prompt: "点开分清：设备、材料、制造、AI 芯片设计四个环节，到底谁最稳、谁弹性最大？",
            summary: "核心结论：看 2026 三季报成绩单最诚实——AI 芯片设计与高端 PCB 爆发力最强（寒武纪净利 +131%、深南电路 +78%），晶圆制造与封测吃稼动率反转弹性（中芯 +92%、长电 +70%），而上游设备属于“确定性压舱石”但高基数下增速最平稳。",
            points: [
              {
                label: "弹性第一梯队：下游 AI 芯片设计与高端 PCB/载板",
                value: "寒武纪净利 +131.5% ｜ 深南电路 +77.5%",
                text: "跨过盈亏平衡点后毛利率高达 56% 以上，大厂一放单利润直接翻倍，但高度依赖 2027Q1 招标复购验真。",
              },
              {
                label: "周期反转梯队：晶圆代工与先进封测",
                value: "中芯净利 +91.6% ｜ 长电 +69.6%",
                text: "重资产产线一旦跨过稼动率盈亏线，多卖一片晶圆几乎全是纯利，利润增速远超营收增速。",
              },
              {
                label: "确定性压舱梯队：上游设备与持续耗材（材料）",
                value: "北方华创 9M 净利 53.92 亿（+5.1%）",
                text: "不赌哪家芯片厂赢，只要国内扩产就买设备与材料；短期受高基数和 17.4% 研发投入压制增速，但长期底座最稳。",
              },
            ],
          },
        ],
      },
      en: {
        title: "7 core leaders: 2026 Q1–Q3 earnings scorecard",
        stance: "Beneath the sector bounce, profits diverge sharply—from +131% net-income breakouts to margin-compression growing pains",
        summary:
          "Putting 7 anchor names across AI design, foundry, OSAT, WFE, substrates, and connectors side by side on actual 2026 Q3 filings immediately separates real earnings delivery from multiple expansion.",
        sheet: {
          caption: "China Semiconductor Core Leaders — 2026 Q1–Q3 Reported Financials (RMB Billions / %)",
          kpis: [
            { label: "Cambricon 9M NI", value: "RMB 3.72B", note: "+131.49% YoY", tone: "good" },
            { label: "SMIC Q3 GM", value: "29.9%", note: "+4.6pct QoQ", tone: "good" },
            { label: "Shennan 9M NI", value: "RMB 4.13B", note: "+77.54% YoY", tone: "good" },
            { label: "Huafeng 9M NI", value: "RMB 0.20B", note: "-11.97% YoY (Watch)", tone: "warn" },
          ],
          headers: ["Segment", "9M26 Revenue (YoY)", "9M26 Net Income (YoY)", "Gross Margin", "Buy-Side Profile"],
          rows: [
            {
              label: "Cambricon",
              sublabel: "688256",
              badge: "Profit Breakout",
              tone: "good",
              cells: [
                "AI Compute",
                { text: "9.53B", delta: "+106.76%", deltaTone: "good", status: "good" },
                { text: "3.72B", delta: "+131.49%", deltaTone: "good", tone: "good", status: "good" },
                { text: "56.53%", delta: "Q3 58.69%", deltaTone: "good", align: "right" },
                "Past breakeven; cloud inference orders converting into profit",
              ],
            },
            {
              label: "Hygon",
              sublabel: "688041",
              badge: "High-Margin Growth",
              tone: "good",
              cells: [
                "CPU / DCU",
                { text: "14.96B", delta: "+57.58%", deltaTone: "good", status: "good" },
                { text: "2.85B", delta: "+45.12%", deltaTone: "good", tone: "good", status: "good" },
                { text: "56.59%", delta: "Q3", deltaTone: "neutral", align: "right" },
                "Directly captures 70% SOE/telco/finance localization quotas",
              ],
            },
            {
              label: "Shennan Circuits",
              sublabel: "002916",
              badge: "Operating Leverage",
              tone: "good",
              cells: [
                "AI PCB / Substrates",
                { text: "25.77B", delta: "+53.84%", deltaTone: "good", status: "good" },
                { text: "4.13B", delta: "+77.54%", deltaTone: "good", tone: "good", status: "good" },
                { text: "32.58%", align: "right" },
                "AI server PCBs + IC substrates delivering strong profit leverage",
              ],
            },
            {
              label: "SMIC",
              sublabel: "688981 / 00981.HK",
              badge: "Cycle Inflection",
              tone: "good",
              cells: [
                "Wafer Foundry",
                { text: "60.62B", delta: "+22.43%", deltaTone: "good", status: "good" },
                { text: "7.31B", delta: "+91.57%", deltaTone: "good", tone: "good", status: "good" },
                { text: "29.9%", delta: "+4.6pct QoQ", deltaTone: "good", align: "right" },
                "Rising utilization driving outsized bottom-line elasticity",
              ],
            },
            {
              label: "JCET",
              sublabel: "600584",
              badge: "OSAT Recovery",
              tone: "info",
              cells: [
                "Advanced OSAT",
                { text: "30.95B", delta: "+7.96%", deltaTone: "good", status: "good" },
                { text: "1.62B", delta: "+69.58%", deltaTone: "good", tone: "good", status: "good" },
                { text: "17.48%", delta: "+3.23pct YoY", deltaTone: "good", align: "right" },
                "Record 9M revenue; packaging cycle recovery lifts net margin",
              ],
            },
            {
              label: "NAURA",
              sublabel: "002371",
              badge: "R&D Anchor",
              tone: "neutral",
              cells: [
                "WFE Platform",
                { text: "31.47B", delta: "+15.26%", deltaTone: "good", status: "neutral" },
                { text: "5.39B", delta: "+5.10%", deltaTone: "neutral", status: "neutral" },
                { text: "39.44%", delta: "−1.97pct", deltaTone: "bad", align: "right" },
                "High base + R&D (+17.4%) & new tool qualification slow near-term pace",
              ],
            },
            {
              label: "Huafeng Tech",
              sublabel: "688629",
              badge: "Margin Watch",
              tone: "warn",
              cells: [
                "SuperPoD Connectors",
                { text: "2.05B", delta: "+23.75%", deltaTone: "good", status: "warn" },
                { text: "0.20B", delta: "−11.97%", deltaTone: "bad", tone: "warn", status: "bad" },
                { text: "26.05%", delta: "Q3 25.5%", deltaTone: "neutral", align: "right" },
                "Early ramp compression; monitor gross-margin inflection closely",
              ],
            },
          ],
          callout: {
            title: "How to read the scorecard",
            body: "After late-November's broad bounce, December trading is selective. High-margin compounders with profit outgrowing sales hold up far better than early-ramp names with compressed margins.",
            tone: "info",
          },
        },
      },
      ja: {
        "title": "中核7大リーダーの 2026 年 Q3 決算横比較：真の利益を出しているのは誰か",
        "stance": "同じ半導体反発でも、純利益が 131% 急増する企業や粗利率が跳ねる企業がある一方、「増収減益」の産みの苦しみにある企業もある",
        "summary": "決算を離れて国産代替を語るのは地雷を踏みやすい。設計、製造、封止、装置、PCB・基板、高速コネクタの中核7社の 2026 年第1〜第3四半期（9M）実績を同一テーブルに並べると、4つの収益プロファイルが鮮明になる。",
        "sheet": {
          "caption": "A 株半導体・AI 計算力中核リーダーの 2026 年 Q1–Q3 決算横比較（単位：億元／%）",
          "kpis": [
            {
              "label": "カンブリコン 9M 純利益",
              "value": "37.15 億元",
              "note": "前年比 +131.49%",
              "tone": "good"
            },
            {
              "label": "SMIC Q3 粗利率",
              "value": "29.9%",
              "note": "前四半期比 +4.6pt",
              "tone": "good"
            },
            {
              "label": "深南電路 9M 純利益",
              "value": "41.29 億元",
              "note": "前年比 +77.54%",
              "tone": "good"
            },
            {
              "label": "華豊科技 9M 純利益",
              "value": "1.96 億元",
              "note": "前年比 -11.97%（要観察）",
              "tone": "warn"
            }
          ],
          "headers": [
            "担当領域",
            "2026 年 9M 売上高（前年比）",
            "2026 年 9M 親会社純利益（前年比）",
            "粗利率の推移",
            "バイサイド評価"
          ],
          "rows": [
            {
              "label": "カンブリコン（寒武紀）",
              "sublabel": "688256",
              "badge": "利益爆発",
              "tone": "good",
              "cells": [
                "AI 計算力チップ",
                {
                  "text": "95.26 億",
                  "delta": "+106.76%",
                  "deltaTone": "good",
                  "status": "good"
                },
                {
                  "text": "37.15 億",
                  "delta": "+131.49%",
                  "deltaTone": "good",
                  "tone": "good",
                  "status": "good"
                },
                {
                  "text": "56.53%",
                  "delta": "Q3 58.69%",
                  "deltaTone": "good",
                  "align": "right"
                },
                "損益分岐点を突破し、大手のクラウド推論受注が全面的に利益化"
              ]
            },
            {
              "label": "ハイゴン情報（海光信息）",
              "sublabel": "688041",
              "badge": "高粗利・高成長",
              "tone": "good",
              "cells": [
                "CPU / DCU",
                {
                  "text": "149.55 億",
                  "delta": "+57.58%",
                  "deltaTone": "good",
                  "status": "good"
                },
                {
                  "text": "28.47 億",
                  "delta": "+45.12%",
                  "deltaTone": "good",
                  "tone": "good",
                  "status": "good"
                },
                {
                  "text": "56.59%",
                  "delta": "Q3 単季",
                  "deltaTone": "neutral",
                  "align": "right"
                },
                "政府・金融・キャリアの 70% 国産化強制クォータを確実に獲得"
              ]
            },
            {
              "label": "深南電路",
              "sublabel": "002916",
              "badge": "営業レバレッジ拡大",
              "tone": "good",
              "cells": [
                "高級 PCB / パッケージ基板",
                {
                  "text": "257.74 億",
                  "delta": "+53.84%",
                  "deltaTone": "good",
                  "status": "good"
                },
                {
                  "text": "41.29 億",
                  "delta": "+77.54%",
                  "deltaTone": "good",
                  "tone": "good",
                  "status": "good"
                },
                {
                  "text": "32.58%",
                  "align": "right"
                },
                "AI サーバー PCB と IC 基板の双輪で高い利益成長を実現"
              ]
            },
            {
              "label": "SMIC（中芯国際）",
              "sublabel": "688981 / 00981.HK",
              "badge": "サイクル反転",
              "tone": "good",
              "cells": [
                "ウェーハファウンドリ",
                {
                  "text": "606.18 億",
                  "delta": "+22.43%",
                  "deltaTone": "good",
                  "status": "good"
                },
                {
                  "text": "73.14 億",
                  "delta": "+91.57%",
                  "deltaTone": "good",
                  "tone": "good",
                  "status": "good"
                },
                {
                  "text": "29.9%",
                  "delta": "前四半期比 +4.6pt",
                  "deltaTone": "good",
                  "align": "right"
                },
                "稼働率上昇により、利益弾力性が売上成長を大きく上回る"
              ]
            },
            {
              "label": "長電科技（JCET）",
              "sublabel": "600584",
              "badge": "市況回復",
              "tone": "info",
              "cells": [
                "先端封止 OSAT",
                {
                  "text": "309.52 億",
                  "delta": "+7.96%",
                  "deltaTone": "good",
                  "status": "good"
                },
                {
                  "text": "16.17 億",
                  "delta": "+69.58%",
                  "deltaTone": "good",
                  "tone": "good",
                  "status": "good"
                },
                {
                  "text": "17.48%",
                  "delta": "前年比 +3.23pt",
                  "deltaTone": "good",
                  "align": "right"
                },
                "同期として過去最高売上を更新し、封止サイクル反転で純利益が急回復"
              ]
            },
            {
              "label": "北方華創（NAURA）",
              "sublabel": "002371",
              "badge": "高研究開発の安定軸",
              "tone": "neutral",
              "cells": [
                "半導体装置プラットフォーム",
                {
                  "text": "314.67 億",
                  "delta": "+15.26%",
                  "deltaTone": "good",
                  "status": "neutral"
                },
                {
                  "text": "53.92 億",
                  "delta": "+5.10%",
                  "deltaTone": "neutral",
                  "status": "neutral"
                },
                {
                  "text": "39.44%",
                  "delta": "−1.97pt",
                  "deltaTone": "bad",
                  "align": "right"
                },
                "高水準の前期実績と研究開発費 +17.4%・新機種導入で短期減速も基盤は極めて堅固"
              ]
            },
            {
              "label": "華豊科技",
              "sublabel": "688629",
              "badge": "増収減益",
              "tone": "warn",
              "cells": [
                "スーパーノード高速コネクタ",
                {
                  "text": "20.53 億",
                  "delta": "+23.75%",
                  "deltaTone": "good",
                  "status": "warn"
                },
                {
                  "text": "1.96 億",
                  "delta": "−11.97%",
                  "deltaTone": "bad",
                  "tone": "warn",
                  "status": "bad"
                },
                {
                  "text": "26.05%",
                  "delta": "Q3 25.5%",
                  "deltaTone": "neutral",
                  "align": "right"
                },
                "量産立ち上げ初期で利益圧迫、今後は粗利率の転換点を注視"
              ]
            }
          ],
          "callout": {
            "title": "財務横比較の読み方",
            "body": "12月の相場は11月末の全面反発から出来高縮小の選別局面へ移行している。高粗利かつ利益成長が売上成長を上回る銘柄（カンブリコン、深南電路、SMIC、長電科技）は、「増収減益」のテーマ株より下落耐性が圧倒的に高い。",
            "tone": "info"
          }
        },
        "deepDives": [
          {
            "tag": "誰が先に真の利益を稼ぐか",
            "prompt": "開いて整理：装置、材料、製造、AI チップ設計の4領域で、最も安定した軸はどこで、最も弾力性が高いのはどこか？",
            "summary": "核心結論：2026年 Q3 決算が最も正直に答えている。爆発力トップは AI チップ設計と高級 PCB（カンブリコン純利益 +131%、深南電路 +78%）、稼働率反転レバレッジが効くのは製造と封止（SMIC +92%、長電科技 +70%）、上流装置は「確実性の高いバラスト」だが高ベース下で成長率は最も穏やかである。",
            "points": [
              {
                "label": "弾力性トップ層：下流 AI チップ設計と高級 PCB・基板",
                "value": "カンブリコン純利益 +131.5% ｜ 深南電路 +77.5%",
                "text": "損益分岐点を超えると粗利率 56% 超が効き、大手受注の本格化で利益が倍増するが、2027Q1 のリピート入札による裏付け依存度が高い。"
              },
              {
                "label": "サイクル反転層：ウェーハファウンドリと先端封止",
                "value": "SMIC 純利益 +91.6% ｜ 長電科技 +69.6%",
                "text": "重資産ラインが稼働率の損益分岐点を超えると、追加1枚のウェーハがほぼ純利益となり、利益成長率が売上成長率を大きく上回る。"
              },
              {
                "label": "確実性バラスト層：上流装置と継続消耗材（材料）",
                "value": "北方華創 9M 純利益 53.92 億元（+5.1%）",
                "text": "どのチップ企業が勝つかに賭けず、国内増設が続く限り装置と材料が売れる構造であり、短期的には高ベースと 17.4% の研究開発投資が伸びを抑えるが長期基盤は最安定。"
              }
            ]
          }
        ]
      },
      ko: {
        "title": "핵심 7대 리더 2026년 3분기 누적 실적 비교: 누가 진짜 이익을 내는가",
        "stance": "같은 반도체 반등이라도 순이익이 131% 급증하거나 GPM이 뛰는 기업이 있는 반면, '매출은 느는데 이익은 줄어드는' 성장통 구간도 혼재한다",
        "summary": "실적을 떠난 국산 대체 논리는 지뢰를 밟기 쉽다. 칩 설계, 파운드리, OSAT, 장비, PCB/기판, 고속 커넥터 핵심 7개사의 2026년 1~3분기(9M) 공시 실적을 한 표에 비교하면 4가지 이익 프로파일이 명확히 갈린다.",
        "sheet": {
          "caption": "A주 반도체·AI 컴퓨팅 핵심 리더 2026년 Q1–Q3 실적 비교(단위: 억 위안 / %)",
          "kpis": [
            {
              "label": "캠브리콘 9M 순이익",
              "value": "37.15억",
              "note": "YoY +131.49%",
              "tone": "good"
            },
            {
              "label": "SMIC Q3 GPM",
              "value": "29.9%",
              "note": "QoQ +4.6%p",
              "tone": "good"
            },
            {
              "label": "선난서킷 9M 순이익",
              "value": "41.29억",
              "note": "YoY +77.54%",
              "tone": "good"
            },
            {
              "label": "화풍과기 9M 순이익",
              "value": "1.96억",
              "note": "YoY -11.97%(관찰)",
              "tone": "warn"
            }
          ],
          "headers": [
            "소속 분야",
            "2026 9M 매출액(YoY)",
            "2026 9M 지배순이익(YoY)",
            "매출총이익률(GPM)",
            "바이사이드 프로파일"
          ],
          "rows": [
            {
              "label": "캠브리콘(寒武紀)",
              "sublabel": "688256",
              "badge": "이익 폭발",
              "tone": "good",
              "cells": [
                "AI 컴퓨팅 칩",
                {
                  "text": "95.26억",
                  "delta": "+106.76%",
                  "deltaTone": "good",
                  "status": "good"
                },
                {
                  "text": "37.15억",
                  "delta": "+131.49%",
                  "deltaTone": "good",
                  "tone": "good",
                  "status": "good"
                },
                {
                  "text": "56.53%",
                  "delta": "Q3 58.69%",
                  "deltaTone": "good",
                  "align": "right"
                },
                "손익분기점 돌파, 빅테크 클라우드 추론 수주가 이익으로 전면 전환"
              ]
            },
            {
              "label": "하이곤 정보(海光信息)",
              "sublabel": "688041",
              "badge": "고마진 고성장",
              "tone": "good",
              "cells": [
                "CPU / DCU",
                {
                  "text": "149.55억",
                  "delta": "+57.58%",
                  "deltaTone": "good",
                  "status": "good"
                },
                {
                  "text": "28.47억",
                  "delta": "+45.12%",
                  "deltaTone": "good",
                  "tone": "good",
                  "status": "good"
                },
                {
                  "text": "56.59%",
                  "delta": "Q3 단기",
                  "deltaTone": "neutral",
                  "align": "right"
                },
                "정부·금융·통신사 70% 국산화 강제 쿼터 수혜를 온전히 흡수"
              ]
            },
            {
              "label": "선난서킷(深南電路)",
              "sublabel": "002916",
              "badge": "영업레버리지 확대",
              "tone": "good",
              "cells": [
                "하이엔드 PCB / 기판",
                {
                  "text": "257.74억",
                  "delta": "+53.84%",
                  "deltaTone": "good",
                  "status": "good"
                },
                {
                  "text": "41.29억",
                  "delta": "+77.54%",
                  "deltaTone": "good",
                  "tone": "good",
                  "status": "good"
                },
                {
                  "text": "32.58%",
                  "align": "right"
                },
                "AI 서버 PCB + IC 패키징 기판 쌍끌이 고호황 실적 구현"
              ]
            },
            {
              "label": "SMIC(中芯國際)",
              "sublabel": "688981 / 00981.HK",
              "badge": "사이클 반전",
              "tone": "good",
              "cells": [
                "웨이퍼 파운드리",
                {
                  "text": "606.18억",
                  "delta": "+22.43%",
                  "deltaTone": "good",
                  "status": "good"
                },
                {
                  "text": "73.14억",
                  "delta": "+91.57%",
                  "deltaTone": "good",
                  "tone": "good",
                  "status": "good"
                },
                {
                  "text": "29.9%",
                  "delta": "QoQ +4.6%p",
                  "deltaTone": "good",
                  "align": "right"
                },
                "가동률 상승에 따라 이익 탄력성이 매출 성장률을 크게 상회"
              ]
            },
            {
              "label": "JCET(長電科技)",
              "sublabel": "600584",
              "badge": "업황 회복",
              "tone": "info",
              "cells": [
                "선단 패키징 OSAT",
                {
                  "text": "309.52억",
                  "delta": "+7.96%",
                  "deltaTone": "good",
                  "status": "good"
                },
                {
                  "text": "16.17억",
                  "delta": "+69.58%",
                  "deltaTone": "good",
                  "tone": "good",
                  "status": "good"
                },
                {
                  "text": "17.48%",
                  "delta": "YoY +3.23%p",
                  "deltaTone": "good",
                  "align": "right"
                },
                "동기 기준 사상 최대 매출, 패키징 사이클 반전으로 순이익 급반등"
              ]
            },
            {
              "label": "NAURA(北方華創)",
              "sublabel": "002371",
              "badge": "고R&D 안정축",
              "tone": "neutral",
              "cells": [
                "반도체 장비 플랫폼",
                {
                  "text": "314.67억",
                  "delta": "+15.26%",
                  "deltaTone": "good",
                  "status": "neutral"
                },
                {
                  "text": "53.92억",
                  "delta": "+5.10%",
                  "deltaTone": "neutral",
                  "status": "neutral"
                },
                {
                  "text": "39.44%",
                  "delta": "−1.97%p",
                  "deltaTone": "bad",
                  "align": "right"
                },
                "높은 기저 + R&D(+17.4%) 및 신장비 투입으로 단기 둔화됐으나 기반은 최상"
              ]
            },
            {
              "label": "화풍과기(華豊科技)",
              "sublabel": "688629",
              "badge": "매출 증가·이익 감소",
              "tone": "warn",
              "cells": [
                "슈퍼노드 고속 커넥터",
                {
                  "text": "20.53억",
                  "delta": "+23.75%",
                  "deltaTone": "good",
                  "status": "warn"
                },
                {
                  "text": "1.96억",
                  "delta": "−11.97%",
                  "deltaTone": "bad",
                  "tone": "warn",
                  "status": "bad"
                },
                {
                  "text": "26.05%",
                  "delta": "Q3 25.5%",
                  "deltaTone": "neutral",
                  "align": "right"
                },
                "양산 초기 마진 압박 구간, 향후 GPM 변곡점 여부 집중 모니터링"
              ]
            }
          ],
          "callout": {
            "title": "실적 비교표 읽는 법",
            "body": "12월 시장은 11월 말 전면 반등에서 거래대금 축소 속 옥석 가리기로 전환됐다. 고마진이면서 이익 증가율이 매출 증가율을 앞서는 기업(캠브리콘·선난서킷·SMIC·JCET)이 '증수감익' 순수 테마주보다 변동성 내성이 훨씬 강하다.",
            "tone": "info"
          }
        },
        "deepDives": [
          {
            "tag": "누가 먼저 진짜 돈을 버는가",
            "prompt": "열어서 구분하기: 장비, 소재, 제조, AI 칩 설계 4개 섹터 중 가장 안정적인 축과 가장 탄력성이 큰 축은?",
            "summary": "핵심 결론: 2026년 3분기 실적표가 가장 정직하다. 폭발력 1위는 AI 칩 설계와 하이엔드 PCB(캠브리콘 순이익 +131%, 선난서킷 +78%), 가동률 반전 레버리지는 파운드리와 패키징(SMIC +92%, JCET +70%), 업스트림 장비는 '확실성 밸러스트'이나 높은 기저로 증가율은 가장 완만하다.",
            "points": [
              {
                "label": "탄력성 1티어: 다운스트림 AI 칩 설계 및 하이엔드 PCB/기판",
                "value": "캠브리콘 순이익 +131.5% ｜ 선난서킷 +77.5%",
                "text": "BEP 돌파 이후 GPM 56% 이상이 작용해 빅테크 발주 시 이익이 배증하지만, 2027Q1 재구매 입찰 검증 의존도가 높다."
              },
              {
                "label": "사이클 반전 티어: 웨이퍼 파운드리 및 선단 OSAT",
                "value": "SMIC 순이익 +91.6% ｜ JCET +69.6%",
                "text": "중자산 라인이 가동률 BEP를 넘기면 추가 웨이퍼 1장이 거의 순이익으로 직결되어 이익 증가율이 매출 증가율을 크게 웃돈다."
              },
              {
                "label": "확실성 밸러스트 티어: 업스트림 장비 및 소모성 소재",
                "value": "NAURA 9M 순이익 53.92억 위안(+5.1%)",
                "text": "어느 칩 기업이 이길지 베팅하지 않고 국내 증설만 이어지면 팔리는 구조로, 단기 기저와 17.4% R&D 지출이 속도를 누르지만 장기 기반은 가장 견고하다."
              }
            ]
          }
        ]
      },
    },
    {
      id: "names",
      released: true,
      layout: "sheet",
      source: "A 股与港股交易所公开披露（2026-12-03 核验代码，不构成个股推荐）",
      zh: {
        title: "全产业链标的地图：补齐 GPU 四小龙与昇腾超节点",
        stance: "沿链看位置与壁垒，不按热搜盲目点名单",
        summary:
          "本表全面修正历史代码与归类误差（如立昂微 605358 / 天岳先进 688234 / 华大九天 301269 / 华虹公司 688347），并纳入 2025–2026 年全部上市的国产 GPU 四小龙与华为昇腾超节点硬件链。",
        sheet: {
          caption: "中国半导体与国产算力 8 大核心环节标的地图（2026-12-03）",
          kpis: [
            { label: "国产 GPU 四小龙", value: "4/4 已上市", note: "科创板 3 家 + 港股 1 家", tone: "good" },
            { label: "国产 EDA 龙头", value: "301269", note: "华大九天（已纠偏补齐）", tone: "neutral" },
            { label: "华为算力选股铁律", value: "硬壁垒优先", note: "硬件看增量，集成看毛利", tone: "warn" },
          ],
          headers: ["核心定位", "代表性标的（已核验代码）", "关键跟踪锚点"],
          rows: [
            {
              label: "AI 算力芯片设计",
              sublabel: "弹性最大",
              badge: "大厂转单",
              tone: "good",
              cells: [
                "承接大厂 2027 预算与智算集采",
                "寒武纪 688256、海光信息 688041、燧原科技-U 688801、摩尔线程-U 688795、沐曦股份-U 688802、壁仞科技 06082.HK",
                "2027Q1 招标复购 + 产能配额",
              ],
            },
            {
              label: "昇腾超节点配套",
              sublabel: "2026 新增主线",
              badge: "单柜增量",
              tone: "good",
              cells: [
                "NPO 光互联 / 高速铜缆 / 全液冷 / 高密电源 / 整机",
                "光：华工 000988、光迅 002281、中际旭创 300308；铜：华丰 688629；液冷/电源：英维克 002837、申菱 301018、麦格米特 002851；整机：高新发展 000628、拓维 002261、神州数码 000034",
                "硬件看单柜价值量，整机看毛利率",
              ],
            },
            {
              label: "晶圆制造 Foundry",
              sublabel: "全行业基石",
              badge: "产能天花板",
              tone: "info",
              cells: [
                "先进制程良率 + 特色工艺满载",
                "中芯国际 688981 / 00981.HK、华虹公司 688347 / 01347.HK、华润微 688396、士兰微 600460",
                "产能利用率、毛利率与年度 CapEx",
              ],
            },
            {
              label: "先进封装与载板",
              sublabel: "OSAT + Substrate",
              badge: "迂回破局",
              tone: "good",
              cells: [
                "2.5D/3D、Chiplet、高端服务器 PCB 与 IC 封装基板",
                "长电科技 600584、通富微电 002156、华天科技 002185、深南电路 002916、兴森科技 002432",
                "先进封装收入占比与载板良率",
              ],
            },
            {
              label: "设备与核心零部件",
              sublabel: "上游卖铲人",
              badge: "确定性高",
              tone: "good",
              cells: [
                "刻蚀/薄膜/清洗/CMP/量检测/精密腔体零部件",
                "北方华创 002371、中微公司 688012、拓荆科技 688072、华海清科 688120、盛美上海 688082、中科飞测 688361、富创精密 688409",
                "头部晶圆厂新签订单与合同负债",
              ],
            },
            {
              label: "半导体材料",
              sublabel: "持续耗材",
              badge: "两极分化",
              tone: "neutral",
              cells: [
                "大硅片 / SiC 衬底 / 前驱体 / CMP 抛光垫 / 靶材 / 光刻胶",
                "沪硅产业 688126、立昂微 605358、天岳先进 688234、雅克科技 002409、南大光电 300346、鼎龙股份 300054、江丰电子 300666",
                "高端品类验证进度与晶圆稼动率",
              ],
            },
            {
              label: "存储与国产 HBM 链",
              sublabel: "长鑫 / 长江存储",
              badge: "内存墙破局",
              tone: "good",
              cells: [
                "DRAM/NAND 涨价 + HBM3/3E 攻关与模组接口",
                "兆易创新 603986、澜起科技 688008、普冉股份 688766、聚辰股份 688123、江波龙、佰维存储、德明利",
                "长鑫 HBM3E 良率与存储合约价",
              ],
            },
            {
              label: "EDA 与 IP 工具",
              sublabel: "软件卡脖子",
              badge: "长坡厚雪",
              tone: "neutral",
              cells: [
                "全流程 EDA 追赶 + 半导体 IP 授权与定制服务",
                "华大九天 301269、概伦电子 688206、广立微 301095、芯原股份 688521",
                "数字全流程突破与并购整合进度",
              ],
            },
          ],
          callout: {
            title: "别把“泛华为概念”混为一谈",
            body: "A 股华为链横跨四条线：昇腾 AI 算力（本表核心）、鸿蒙软件、鸿蒙智行汽车、消费电子。做芯片与算力主线时，切勿把纯主题软件或低毛利代理商当成高壁垒算力硬件。",
            tone: "tip",
          },
        },
      },
      en: {
        title: "Full-chain ticker map: GPU Four Dragons & Ascend SuperPoDs",
        stance: "Map by moat and position along the chain—never by trending ticker lists",
        summary:
          "All legacy ticker/category errors are fixed (Lion 605358, SICC 688234, Empyrean 301269, Hua Hong 688347), adding all four newly listed domestic GPU makers and Huawei Ascend SuperPoD hardware suppliers.",
        sheet: {
          caption: "China Semiconductor & Domestic Compute 8-Segment Map (2026-12-03, informational only)",
          kpis: [
            { label: "GPU Four Dragons", value: "4/4 Listed", note: "3 on STAR + 1 on HKEX", tone: "good" },
            { label: "Domestic EDA Leader", value: "301269", note: "Empyrean (verified)", tone: "neutral" },
            { label: "Huawei Chain Rule", value: "Moat First", note: "Hardware content > reseller", tone: "warn" },
          ],
          headers: ["Core Role", "Representative Names (Verified Codes)", "Key Tracking Anchor"],
          rows: [
            {
              label: "AI Compute Fabless",
              sublabel: "Highest Torque",
              badge: "Big Tech Shift",
              tone: "good",
              cells: [
                "Captures 2027 hyperscaler budgets & state tenders",
                "Cambricon 688256, Hygon 688041, Enflame 688801, Moore Threads 688795, MetaX 688802, Biren 06082.HK",
                "Q1 2027 reorders + fab allocation",
              ],
            },
            {
              label: "Ascend SuperPoD Chain",
              sublabel: "2026 New Alpha",
              badge: "Rack Content",
              tone: "good",
              cells: [
                "NPO optics / copper / liquid cooling / power / servers",
                "Optics: HGTECH 000988, Accelink 002281, Innolight 300308; Copper: Huafeng 688629; Cooling/Power: Envicool 002837, Shenling 301018, Megmeet 002851; Servers: Gaoxin 000628, Talkweb 002261, Digital China 000034",
                "Hardware content vs. integrator margins",
              ],
            },
            {
              label: "Wafer Foundries",
              sublabel: "Industry Anchor",
              badge: "Supply Ceiling",
              tone: "info",
              cells: [
                "Leading-edge yield + specialty node utilization",
                "SMIC 688981 / 00981.HK, Hua Hong 688347 / 01347.HK, CR Micro 688396, Silan 600460",
                "Utilization, GM & annual CapEx",
              ],
            },
            {
              label: "OSAT & IC Substrates",
              sublabel: "Packaging Detour",
              badge: "2.5D/3D",
              tone: "good",
              cells: [
                "Chiplet, 2.5D/3D, AI server PCBs & ABF/CSP substrates",
                "JCET 600584, TFME 002156, Huatian 002185, Shennan Circuits 002916, Fastprint 002432",
                "Advanced packaging mix & yield",
              ],
            },
            {
              label: "WFE & Precision Parts",
              sublabel: "Upstream Shovels",
              badge: "High Certainty",
              tone: "good",
              cells: [
                "Etch, dep, clean, CMP, metrology & precision chambers",
                "NAURA 002371, AMEC 688012, Piotech 688072, Hwatsing 688120, ACMR 688082, Skyverse 688361, Fortune Precision 688409",
                "Top fab order intake & contract liabilities",
              ],
            },
            {
              label: "Semiconductor Materials",
              sublabel: "Recurring Opex",
              badge: "Bifurcated",
              tone: "neutral",
              cells: [
                "300mm wafers, SiC substrates, precursors, CMP pads, targets, resists",
                "NSIG 688126, Lion 605358, SICC 688234, Yoke 002409, Nata 300346, Dinglong 300054, Konfoong 300666",
                "High-end qualification & fab utilization",
              ],
            },
            {
              label: "Memory & Domestic HBM",
              sublabel: "CXMT / YMTC",
              badge: "Memory Wall",
              tone: "good",
              cells: [
                "DRAM/NAND upcycle + HBM3/3E push & interface chips",
                "GigaDevice 603986, Montage 688008, Puya 688766, Giantec 688123, Longsys, Biwin, Demingli",
                "CXMT HBM3E yield & memory contract prices",
              ],
            },
            {
              label: "EDA & IP Tools",
              sublabel: "Software Bottleneck",
              badge: "Long Slope",
              tone: "neutral",
              cells: [
                "Full-flow EDA catch-up + silicon IP & custom ASIC services",
                "Empyrean 301269, Primarius 688206, Semitronix 301095, VeriSilicon 688521",
                "Digital full-flow progress & M&A",
              ],
            },
          ],
          callout: {
            title: "Separate Ascend compute from generic Huawei themes",
            body: "Huawei concepts span 4 distinct chains: Ascend AI compute (this table), HarmonyOS software, smart EVs, and consumer electronics. Do not confuse low-margin resellers with high-moat compute hardware.",
            tone: "tip",
          },
        },
      },
      ja: {
        "title": "全産業チェーン銘柄マップ：GPU 四小龍と昇騰スーパーノードを網羅",
        "stance": "話題のテーマ一覧ではなく、チェーン上の立ち位置と参入障壁で銘柄を整理する",
        "summary": "過去の銘柄コードや分類ミス（立昂微 605358、天岳先進 688234、華大九天 301269、華虹公司 688347 など）を全面修正し、2025〜2026年に上場した国産 GPU 四小龍とファーウェイ昇騰スーパーノードのハードウェア網を網羅した。",
        "sheet": {
          "caption": "中国半導体・国産 AI 計算力 8大中核領域の銘柄マップ（2026-12-03、個別推奨ではない）",
          "kpis": [
            {
              "label": "国産 GPU 四小龍",
              "value": "4/4 上場済",
              "note": "科創板 3社＋香港 1社",
              "tone": "good"
            },
            {
              "label": "国産 EDA リーダー",
              "value": "301269",
              "note": "華大九天（コード検証済）",
              "tone": "neutral"
            },
            {
              "label": "ファーウェイ関連の鉄則",
              "value": "高障壁優先",
              "note": "ハード増分重視・代理店は粗利確認",
              "tone": "warn"
            }
          ],
          "headers": [
            "中核ポジション",
            "代表銘柄（コード検証済）",
            "主要トラッキング指標"
          ],
          "rows": [
            {
              "label": "AI 計算力チップ設計",
              "sublabel": "最大の弾力性",
              "badge": "大手振替受注",
              "tone": "good",
              "cells": [
                "大手の 2027 年予算と国営集中調達を受容",
                "カンブリコン 688256、ハイゴン情報 688041、燧原科技-U 688801、ムーアスレッド-U 688795、沐曦股份-U 688802、壁仞科技 06082.HK",
                "2027Q1 リピート入札＋製造枠確保"
              ]
            },
            {
              "label": "昇騰スーパーノード周辺",
              "sublabel": "2026 年新規主軸",
              "badge": "ラック単価増",
              "tone": "good",
              "cells": [
                "NPO 光接続／高速銅ケーブル／全液冷／高密度電源／サーバー完成機",
                "光：華工科技 000988、光迅科技 002281、中際旭創 300308；銅：華豊科技 688629；液冷・電源：英維克 002837、申菱環境 301018、麦格米特 002851；完成機：高新発展 000628、拓維信息 002261、神州数碼 000034",
                "ハードはラック単価増、完成機は粗利率"
              ]
            },
            {
              "label": "ウェーハファウンドリ",
              "sublabel": "業界全体の土台",
              "badge": "供給能力の天井",
              "tone": "info",
              "cells": [
                "先端プロセス歩留まり＋特殊プロセス高稼働",
                "SMIC 688981 / 00981.HK、華虹公司 688347 / 01347.HK、華潤微 688396、士蘭微 600460",
                "稼働率、粗利率、年間 CapEx"
              ]
            },
            {
              "label": "先端封止・パッケージ基板",
              "sublabel": "OSAT + 基板",
              "badge": "迂回突破",
              "tone": "good",
              "cells": [
                "2.5D/3D、チップレット、AI サーバー PCB と IC パッケージ基板",
                "長電科技 600584、通富微電 002156、華天科技 002185、深南電路 002916、興森科技 002432",
                "先端封止の売上比率と基板歩留まり"
              ]
            },
            {
              "label": "製造装置・精密部品",
              "sublabel": "上流つるはし売り",
              "badge": "高い確実性",
              "tone": "good",
              "cells": [
                "エッチング・成膜・洗浄・CMP・検査計測・精密チャンバー部品",
                "北方華創 002371、中微公司 688012、拓荊科技 688072、華海清科 688120、盛美上海 688082、中科飛測 688361、富創精密 688409",
                "大手ファブ向け新規受注と契約負債"
              ]
            },
            {
              "label": "半導体材料",
              "sublabel": "継続的消耗材",
              "badge": "二極化",
              "tone": "neutral",
              "cells": [
                "300mm ウェーハ／SiC 基板／前駆体／CMP パッド／ターゲット材／フォトレジスト",
                "滬硅産業 688126、立昂微 605358、天岳先進 688234、雅克科技 002409、南大光電 300346、鼎龍股份 300054、江豊電子 300666",
                "先端品目の認定進捗とファブ稼働率"
              ]
            },
            {
              "label": "メモリ・国産 HBM チェーン",
              "sublabel": "長鑫／長江存儲",
              "badge": "メモリウォール突破",
              "tone": "good",
              "cells": [
                "DRAM/NAND 価格上昇＋HBM3/3E 開発とインターフェースチップ",
                "兆易創新 603986、瀾起科技 688008、普冉股份 688766、聚辰股份 688123、江波龍、佰維存儲、徳明利",
                "長鑫 HBM3E 歩留まりとメモリ契約価格"
              ]
            },
            {
              "label": "EDA・IP ツール",
              "sublabel": "ソフトの要衝",
              "badge": "長期成長",
              "tone": "neutral",
              "cells": [
                "フルフロー EDA のキャッチアップ＋半導体 IP 供与・カスタム設計",
                "華大九天 301269、概倫電子 688206、広立微 301095、芯原股份 688521",
                "デジタル全工程の突破と M&A 統合進捗"
              ]
            }
          ],
          "callout": {
            "title": "「広義のファーウェイ関連」と混同しないこと",
            "body": "A 株のファーウェイ関連は昇騰 AI 計算力（本表の中核）、HarmonyOS ソフト、スマート EV、民生電子の4系統に分かれる。半導体・計算力テーマを狙う際、純粋なテーマ株ソフトや低粗利代理店を高障壁ハードウェアと混同してはならない。",
            "tone": "tip"
          }
        }
      },
      ko: {
        "title": "전 밸류체인 종목 맵: 국산 GPU 4소룡과 어센드 슈퍼노드 완비",
        "stance": "인기 검색어 목록이 아니라 밸류체인 위치와 진입장벽 기준으로 종목을 분류한다",
        "summary": "과거 티커 및 분류 오류(Lion 605358, SICC 688234, Empyrean 301269, 화홍반도체 688347 등)를 전면 바로잡고, 2025–2026년 상장 완료된 국산 GPU 4소룡과 화웨이 어센드 슈퍼노드 하드웨어 체인을 모두 반영했다.",
        "sheet": {
          "caption": "중국 반도체·국산 AI 컴퓨팅 8대 핵심 영역 종목 맵(2026-12-03, 종목 추천 아님)",
          "kpis": [
            {
              "label": "국산 GPU 4소룡",
              "value": "4/4 상장 완료",
              "note": "과창판 3개사 + 홍콩 1개사",
              "tone": "good"
            },
            {
              "label": "국산 EDA 선두",
              "value": "301269",
              "note": "화대구천(검증 완료)",
              "tone": "neutral"
            },
            {
              "label": "화웨이 체인 철칙",
              "value": "고장벽 우선",
              "note": "하드웨어 증분 > 단순 유통",
              "tone": "warn"
            }
          ],
          "headers": [
            "핵심 포지션",
            "대표 종목(검증 티커)",
            "핵심 추적 앵커"
          ],
          "rows": [
            {
              "label": "AI 컴퓨팅 칩 설계",
              "sublabel": "최대 탄력성",
              "badge": "빅테크 전환",
              "tone": "good",
              "cells": [
                "빅테크 2027년 예산 및 국유 집중 조달 수혜",
                "캠브리콘 688256, 하이곤 정보 688041, 엔플레임-U 688801, 무어스레드-U 688795, 메타엑스-U 688802, 비렌 06082.HK",
                "2027Q1 재구매 입찰 + 파운드리 캐파 할당"
              ]
            },
            {
              "label": "어센드 슈퍼노드 주변장비",
              "sublabel": "2026년 신규 축",
              "badge": "랙당 증분",
              "tone": "good",
              "cells": [
                "NPO 광인터커넥트 / 고속 동케이블 / 전면 액랭 / 고밀도 전원 / 서버 완제품",
                "광: 화공과기 000988, 광신과기 002281, 이노라이트 300308; 동: 화풍과기 688629; 액랭/전원: 영유극 002837, 신릉환경 301018, 맥그미트 002851; 서버: 고신발전 000628, 탁유정보 002261, 신주수마 000034",
                "하드웨어는 랙당 탑재가치, 서버는 GPM"
              ]
            },
            {
              "label": "웨이퍼 파운드리",
              "sublabel": "업계 근간",
              "badge": "공급 상한",
              "tone": "info",
              "cells": [
                "선단 공정 수율 + 특화 공정 풀가동",
                "SMIC 688981 / 00981.HK, 화홍반도체 688347 / 01347.HK, 화윤미 688396, 사란미 600460",
                "가동률, GPM 및 연간 CapEx"
              ]
            },
            {
              "label": "선단 패키징 및 기판",
              "sublabel": "OSAT + 기판",
              "badge": "우회 돌파",
              "tone": "good",
              "cells": [
                "2.5D/3D, 칩렛, AI 서버 PCB 및 IC 패키징 기판",
                "JCET 600584, TFME 002156, 화천과기 002185, 선난서킷 002916, 패스트프린트 002432",
                "선단 패키징 매출 비중 및 기판 수율"
              ]
            },
            {
              "label": "장비 및 핵심 부품",
              "sublabel": "업스트림 곡괭이",
              "badge": "높은 확실성",
              "tone": "good",
              "cells": [
                "식각·증착·세정·CMP·계측검사·정밀 챔버 부품",
                "NAURA 002371, AMEC 688012, Piotech 688072, Hwatsing 688120, ACMR 688082, Skyverse 688361, Fortune Precision 688409",
                "선두 파운드리 신규 수주 및 계약부채"
              ]
            },
            {
              "label": "반도체 소재",
              "sublabel": "지속 소모재",
              "badge": "양극화",
              "tone": "neutral",
              "cells": [
                "300mm 웨이퍼 / SiC 기판 / 전구체 / CMP 패드 / 타깃재 / 포토레지스트",
                "NSIG 688126, Lion 605358, SICC 688234, Yoke 002409, Nata 300346, Dinglong 300054, Konfoong 300666",
                "하이엔드 품목 인증 진척 및 팹 가동률"
              ]
            },
            {
              "label": "메모리 및 국산 HBM 체인",
              "sublabel": "CXMT / YMTC",
              "badge": "메모리 월 돌파",
              "tone": "good",
              "cells": [
                "DRAM/NAND 가격 상승 + HBM3/3E 개발 및 인터페이스 칩",
                "기가디바이스 603986, 몬타지 688008, 푸야 688766, 자이언텍 688123, 롱시스, 바이윈, 더밍리",
                "CXMT HBM3E 수율 및 메모리 계약가"
              ]
            },
            {
              "label": "EDA 및 IP 툴",
              "sublabel": "소프트웨어 병목",
              "badge": "장기 성장",
              "tone": "neutral",
              "cells": [
                "풀플로우 EDA 추격 + 반도체 IP 라이선스 및 맞춤형 ASIC",
                "화대구천 301269, 개륜전자 688206, 광립미 301095, 베리실리콘 688521",
                "디지털 전 공정 돌파 및 M&A 통합 진척"
              ]
            }
          ],
          "callout": {
            "title": "'범화웨이 테마'와 혼동 금지",
            "body": "A주 화웨이 체인은 어센드 AI 컴퓨팅(본 표 핵심), 하모니OS 소프트웨어, 스마트 EV, 소비자가전의 4갈래로 나뉜다. 반도체·컴퓨팅 주력선을 공략할 때 순수 테마 소프트웨어사나 저마진 유통사를 고장벽 연산 하드웨어로 착각해서는 안 된다.",
            "tone": "tip"
          }
        }
      },
    },
    {
      id: "superpod",
      released: true,
      layout: "diagram",
      source: "华为 2026 昇腾超节点发布；ISSCC 混合键合论文；长鑫/长江存储公开进展",
      zh: {
        title: "破局双轨：昇腾超节点系统创新 vs 国产 HBM 存储突围",
        stance: "先进光刻被卡死后，中国半导体用“超节点互联”和“混合键合 HBM”走出两条工程破局路线",
        summary:
          "为什么单卡制程落后海外一代以上，国产算力依然能在 2026 年底承接真实大模型线上流量？答案在两条并行的技术突围路线：系统级超节点架构与三维混合键合定制 HBM。",
        diagram: {
          mode: "flowchart",
          caption: "国产算力两大物理瓶颈的工程突围路线图（2026–2027）",
          tracks: [
            {
              title: "轨道一：华为昇腾超节点（SuperPoD）——以系统规模与互联换单卡差距",
              subtitle: "算力密度破局",
              tone: "core",
              steps: [
                {
                  step: "01 痛点",
                  title: "单卡制程与互联受限",
                  badge: "物理约束",
                  note: "先进光刻受限导致单颗 NPU 算力与功耗比落后海外旗舰一代以上。",
                },
                {
                  step: "02 架构",
                  title: "CloudMatrix 超节点 + 灵衢总线",
                  badge: "昇腾 950/960",
                  metric: "4,000+ 至十万卡集群",
                  note: "用高速灵衢总线把成百上千颗 NPU 拧成一台超级计算机，拉高集群 MFU。",
                },
                {
                  step: "03 硬件",
                  title: "Hi-ONE NPO 光引擎 + 全液冷",
                  badge: "单柜价值量暴增",
                  metric: "单引擎 7.2T",
                  note: "引入近封装光学（NPO）、224G 高速铜缆与全液冷正交机柜，引爆配套硬件。",
                },
                {
                  step: "04 闭环",
                  title: "DeepSeek DeepInfer 商用验证",
                  badge: "2026.12 里程碑",
                  note: "昇腾 950DT 承接真实线上大模型推理流量，跨过“可用且经济”拐点。",
                },
              ],
            },
            {
              title: "轨道二：长鑫 + 长江存储——以混合键合与扩产攻克 AI 内存墙",
              subtitle: "存储带宽破局",
              tone: "risk",
              steps: [
                {
                  step: "01 痛点",
                  title: "海外锁死 HBM 产能",
                  badge: "内存墙",
                  note: "SK 海力士/三星/美光 HBM 产能被海外巨头锁死，带宽成为国产 AI 芯片最大短板。",
                },
                {
                  step: "02 制造",
                  title: "长鑫 DRAM 放量 + 送样 HBM3",
                  badge: "全球第四",
                  metric: "份额逼近 8%–9.5%",
                  note: "受益 DDR5/LPDDR5X 涨价业绩爆发，已向国内 AI 芯片厂送样 HBM3 并推进 HBM3E。",
                },
                {
                  step: "03 封装",
                  title: "W2W 混合键合 + 定制 HBM",
                  badge: "Xtacking 协同",
                  metric: "4096位宽 / 5层堆叠",
                  note: "长鑫 DRAM + 长江存储/封测厂 TSV 与晶圆对晶圆（W2W）键合协同，走出自主封装路径。",
                },
                {
                  step: "04 目标",
                  title: "2027 冲刺 12 层 HBM3E 量产",
                  badge: "核心催化",
                  note: "持续拉动国内键合设备（拓荆）、前驱体（雅克）、封测（长电/通富）与大硅片订单。",
                },
              ],
            },
          ],
          callout: {
            title: "技术路线对选股的直接映射",
            body: "只要单卡制程追赶仍需时间，“超节点配套（光/铜/液冷/电源/载板）”和“国产 HBM 键合与封装链”就是未来 2–3 年确定性最高的结构性增量赛道。",
            tone: "info",
          },
        },
      },
      en: {
        title: "Two technical detours: Ascend SuperPoDs vs. domestic HBM",
        stance: "Blocked on EUV lithography, China semis break through via cluster-level SuperPoDs and hybrid-bonded HBM",
        summary:
          "How can domestic silicon handle live frontier-model inference despite trailing on single-die process nodes? Through two parallel engineering detours: rack-scale SuperPoD interconnect and 3D hybrid-bonded custom HBM.",
        diagram: {
          mode: "flowchart",
          caption: "Two Engineering Breakout Tracks for China AI Silicon (2026–2027)",
          tracks: [
            {
              title: "Track 1: Huawei Ascend SuperPoD — offsetting single-die gaps with cluster scale",
              subtitle: "Compute Density",
              tone: "core",
              steps: [
                {
                  step: "01 Limit",
                  title: "Single-die process lag",
                  badge: "Litho Cap",
                  note: "Restricted leading-edge tools leave individual NPUs a generation behind U.S. flagships.",
                },
                {
                  step: "02 Arch",
                  title: "CloudMatrix + UnifiedBus",
                  badge: "Ascend 950/960",
                  metric: "4k to 100k-GPU scale",
                  note: "High-speed UnifiedBus binds hundreds of NPUs into one logical supercomputer to lift MFU.",
                },
                {
                  step: "03 BOM",
                  title: "Hi-ONE NPO + Full Liquid",
                  badge: "Rack Value Up",
                  metric: "7.2T per engine",
                  note: "Near-packaged optics (NPO), 224G copper, and orthogonal full-liquid racks lift hardware content.",
                },
                {
                  step: "04 Proof",
                  title: "DeepSeek DeepInfer Live",
                  badge: "Dec 2026 Milestone",
                  note: "Ascend 950DT handles live online model inference at top-tier economics, crossing commercial breakeven.",
                },
              ],
            },
            {
              title: "Track 2: CXMT + YMTC — breaking the AI memory wall via hybrid bonding",
              subtitle: "Bandwidth Detour",
              tone: "risk",
              steps: [
                {
                  step: "01 Limit",
                  title: "Foreign HBM locked up",
                  badge: "Memory Wall",
                  note: "SK Hynix, Samsung, and Micron HBM supply is locked by overseas hyperscalers.",
                },
                {
                  step: "02 Fab",
                  title: "CXMT DRAM & HBM3 Sampling",
                  badge: "#4 Global DRAM",
                  metric: "~8%–9.5% share",
                  note: "DDR5/LPDDR5X upcycle fuels profits; CXMT samples HBM3 and ramps HBM3E validation.",
                },
                {
                  step: "03 Pack",
                  title: "W2W Hybrid Bonding + Custom HBM",
                  badge: "Xtacking Synergy",
                  metric: "4096-bit / 5-layer",
                  note: "CXMT DRAM pairs with YMTC/OSAT TSV and wafer-to-wafer bonding for custom high-bandwidth stacks.",
                },
                {
                  step: "04 Goal",
                  title: "2027 12-Hi HBM3E Volume",
                  badge: "Key Catalyst",
                  note: "Drives sustained demand for bonding tools (Piotech), precursors (Yoke), OSATs, and 300mm wafers.",
                },
              ],
            },
          ],
          callout: {
            title: "Direct investment implication",
            body: "As long as single-die parity takes time, SuperPoD hardware (optics, copper, liquid cooling, power, substrates) and domestic HBM bonding/packaging represent the highest-conviction incremental content winners.",
            tone: "info",
          },
        },
      },
      ja: {
        "title": "突破の双軌：昇騰スーパーノードのシステム革新 vs 国産 HBM のメモリ突破",
        "stance": "先端 EUV 露光が封じられる中、中国半導体は「スーパーノード接続」と「ハイブリッド接合 HBM」という2本の工学的迂回路を切り開いた",
        "summary": "単チップの微細化で海外勢に1世代以上遅れながら、なぜ国産計算力が 2026 年末に実際の大規模言語モデルのオンライン推論トラフィックをさばけるのか。その答えは、ラック級のスーパーノード設計と3次元ハイブリッド接合のカスタム HBM という2つの技術突破ルートにある。",
        "diagram": {
          "mode": "flowchart",
          "caption": "国産 AI 計算力の2大物理ボトルネックに対する工学的突破ロードマップ（2026–2027）",
          "tracks": [
            {
              "title": "トラック1：ファーウェイ昇騰スーパーノード（SuperPoD）——システム規模と接続で単チップ差を相殺",
              "subtitle": "計算密度の突破",
              "tone": "core",
              "steps": [
                {
                  "step": "01 課題",
                  "title": "単チップ微細化と接続の制約",
                  "badge": "物理的制約",
                  "note": "先端露光の規制により、NPU 単体の演算性能と電力効率は海外フラッグシップに1世代以上後れを取る。"
                },
                {
                  "step": "02 設計",
                  "title": "CloudMatrix スーパーノード＋霊衢バス",
                  "badge": "昇騰 950/960",
                  "metric": "4,000枚超〜10万枚クラスター",
                  "note": "高速の霊衢（UnifiedBus）で数百〜数千個の NPU を1台のスーパーコンピュータとして統合し、クラスター MFU を引き上げる。"
                },
                {
                  "step": "03 部品",
                  "title": "Hi-ONE NPO 光エンジン＋全液冷",
                  "badge": "ラック単価急増",
                  "metric": "単エンジン 7.2T",
                  "note": "近パッケージ光学（NPO）、224G 高速銅ケーブル、全液冷の直交ラックを導入し、周辺ハードウェア需要を押し上げる。"
                },
                {
                  "step": "04 実証",
                  "title": "DeepSeek DeepInfer の商用検証",
                  "badge": "2026.12 マイルストーン",
                  "note": "昇騰 950DT が本番のオンライン大模型推論トラフィックを処理し、「実用可能かつ経済的」な臨界点を突破。"
                }
              ]
            },
            {
              "title": "トラック2：長鑫存儲＋長江存儲——ハイブリッド接合と増産で AI メモリウォールを攻略",
              "subtitle": "メモリ帯域の突破",
              "tone": "risk",
              "steps": [
                {
                  "step": "01 課題",
                  "title": "海外勢による HBM 供給の囲い込み",
                  "badge": "メモリウォール",
                  "note": "SK ハイニックス、サムスン、マイクロンの HBM 生産枠は海外ハイパースケーラーに押さえられ、帯域幅が国産 AI チップ最大の弱点となっている。"
                },
                {
                  "step": "02 製造",
                  "title": "長鑫 DRAM 量産拡大＋HBM3 サンプル出荷",
                  "badge": "世界第4位",
                  "metric": "シェア 8%–9.5% へ迫る",
                  "note": "DDR5/LPDDR5X の価格上昇で業績が急拡大し、国内 AI チップ各社へ HBM3 サンプルを供給しつつ HBM3E 開発を推進。"
                },
                {
                  "step": "03 封止",
                  "title": "W2W ハイブリッド接合＋カスタム HBM",
                  "badge": "Xtacking 連携",
                  "metric": "4096ビット幅／5層積層",
                  "note": "長鑫の DRAM と長江存儲・封止大手の TSV およびウェーハ間（W2W）接合を組み合わせ、独自の積層パッケージング経路を確立。"
                },
                {
                  "step": "04 目標",
                  "title": "2027 年に12層 HBM3E 量産へ挑戦",
                  "badge": "中核カタリスト",
                  "note": "国内の接合装置（拓荊科技）、前駆体（雅克科技）、封止（長電・通富）、300mm ウェーハの受注を持続的に牽引。"
                }
              ]
            }
          ],
          "callout": {
            "title": "技術路線から銘柄選定への直接マッピング",
            "body": "単チップ微細化のキャッチアップに時間がかかる限り、「スーパーノード周辺（光・銅・液冷・電源・基板）」と「国産 HBM の接合・封止チェーン」が今後2〜3年で最も確実性の高い構造的増分セクターとなる。",
            "tone": "info"
          }
        }
      },
      ko: {
        "title": "돌파 쌍궤: 어센드 슈퍼노드 시스템 혁신 vs 국산 HBM 메모리 돌파",
        "stance": "선단 EUV 노광이 막힌 상황에서 중국 반도체는 '슈퍼노드 인터커넥트'와 '하이브리드 본딩 HBM'의 두 가지 공학적 우회로를 열었다",
        "summary": "단일 칩 공정이 해외 대비 1세대 이상 뒤처졌는데도 왜 국산 연산 칩이 2026년 말 실제 초거대 모델의 온라인 추론 트래픽을 감당할 수 있는가? 답은 랙 단위 슈퍼노드 아키텍처와 3D 하이브리드 본딩 맞춤형 HBM이라는 두 병렬 돌파 경로에 있다.",
        "diagram": {
          "mode": "flowchart",
          "caption": "국산 AI 컴퓨팅 2대 물리적 병목의 공학적 돌파 로드맵(2026–2027)",
          "tracks": [
            {
              "title": "트랙 1: 화웨이 어센드 슈퍼노드(SuperPoD) — 시스템 규모와 연결로 단일 칩 격차 상쇄",
              "subtitle": "연산 밀도 돌파",
              "tone": "core",
              "steps": [
                {
                  "step": "01 병목",
                  "title": "단일 칩 공정·연결 제약",
                  "badge": "물리적 한계",
                  "note": "선단 노광 규제로 단일 NPU의 연산 성능과 전성비가 해외 플래그십 대비 1세대 이상 열위."
                },
                {
                  "step": "02 설계",
                  "title": "CloudMatrix 슈퍼노드 + UnifiedBus",
                  "badge": "어센드 950/960",
                  "metric": "4,000장+ ~ 10만 장 클러스터",
                  "note": "고속 UnifiedBus로 수백~수천 개 NPU를 한 대의 슈퍼컴퓨터처럼 묶어 클러스터 MFU를 제고."
                },
                {
                  "step": "03 부품",
                  "title": "Hi-ONE NPO 광엔진 + 전면 액랭",
                  "badge": "랙당 가치 급증",
                  "metric": "단일 엔진 7.2T",
                  "note": "근접 패키징 광학(NPO), 224G 고속 동케이블, 전면 액랭 직교 랙을 도입해 주변 하드웨어 수요 폭발."
                },
                {
                  "step": "04 검증",
                  "title": "DeepSeek DeepInfer 상용 검증",
                  "badge": "2026.12 마일스톤",
                  "note": "어센드 950DT가 실제 온라인 초거대 모델 추론 트래픽을 소화하며 '실용성과 경제성' 변곡점을 통과."
                }
              ]
            },
            {
              "title": "트랙 2: CXMT + YMTC — 하이브리드 본딩과 증설로 AI 메모리 월 돌파",
              "subtitle": "메모리 대역폭 돌파",
              "tone": "risk",
              "steps": [
                {
                  "step": "01 병목",
                  "title": "해외 HBM 캐파 독점",
                  "badge": "메모리 월",
                  "note": "SK하이닉스·삼성전자·마이크론 HBM 물량이 해외 빅테크에 묶여 대역폭이 국산 AI 칩 최대 약점으로 작용."
                },
                {
                  "step": "02 제조",
                  "title": "CXMT DRAM 확대 + HBM3 샘플링",
                  "badge": "글로벌 4위",
                  "metric": "점유율 8%–9.5% 근접",
                  "note": "DDR5/LPDDR5X 가격 상승으로 실적이 급증하며 국내 AI 칩사에 HBM3 샘플을 공급하고 HBM3E 검증을 가속."
                },
                {
                  "step": "03 패키징",
                  "title": "W2W 하이브리드 본딩 + 맞춤형 HBM",
                  "badge": "Xtacking 시너지",
                  "metric": "4096비트 폭 / 5단 적층",
                  "note": "CXMT DRAM과 YMTC·OSAT의 TSV 및 웨이퍼 투 웨이퍼(W2W) 본딩을 결합해 독자 패키징 경로 확보."
                },
                {
                  "step": "04 목표",
                  "title": "2027년 12단 HBM3E 양산 도전",
                  "badge": "핵심 촉매",
                  "note": "국내 본딩 장비(Piotech), 전구체(Yoke), OSAT(JCET·TFME), 300mm 웨이퍼 수주를 지속적으로 견인."
                }
              ]
            }
          ],
          "callout": {
            "title": "기술 노선의 종목 선정 직결 시사점",
            "body": "단일 칩 미세공정 추격에 시간이 걸리는 한, '슈퍼노드 주변장비(광·동·액랭·전원·기판)'와 '국산 HBM 본딩·패키징 체인'이 향후 2~3년간 가장 확실성 높은 구조적 증분 트랙이다.",
            "tone": "info"
          }
        }
      },
    },
    {
      id: "risks",
      released: true,
      layout: "sheet",
      source: "A 股半导体国产替代与国产算力深度调研（2026-12-03）§七",
      zh: {
        title: "2027 关键时间窗与买方“证伪红线（Kill Switch）”",
        stance: "好逻辑不等于闭眼买：必须把“看错就走”的量化红线提前写在交易前",
        summary:
          "半导体是强周期叠加地缘博弈的高波动赛道。2027年一季度将密集迎来美国新国会履职、BIS 90天窗口到期与大厂真实招标验真，以下 5 条红线一旦触发即说明逻辑受损或情绪见顶。",
        sheet: {
          caption: "2027 年关键催化剂窗口与 5 条可量化证伪红线（Kill Switch）",
          kpis: [
            { label: "窗口一", value: "2027.01", note: "美国新国会履职 + A股年报预告", tone: "warn" },
            { label: "窗口二", value: "2027.02 中", note: "BIS 90天远程算力清理到期", tone: "warn" },
            { label: "窗口三", value: "2027 Q1–Q2", note: "大厂国产卡招标与昇腾 960 交付", tone: "good" },
          ],
          headers: ["核心风险类型", "可观测的量化证伪红线", "触发后的风控操作"],
          rows: [
            {
              label: "大厂订单证伪",
              sublabel: "需求端",
              badge: "高危",
              tone: "bad",
              cells: [
                "预算意向未能转化为实际合同",
                "2027Q1 腾讯/字节/阿里实际落地国产卡招标规模远低于“分流 30%–50%”预期",
                "减仓高估值纯 AI 芯片设计股，切回上游设备与宽基 ETF",
              ],
            },
            {
              label: "制造产能证伪",
              sublabel: "供给端",
              badge: "高危",
              tone: "bad",
              cells: [
                "“钱能转、产能难转”瓶颈恶化",
                "中芯国际年度 CapEx 指引意外大幅下修，或产能利用率/毛利率连续两季拐头向下",
                "警惕全产业链扩产降温，同步降低设备与制造仓位",
              ],
            },
            {
              label: "增收不增利恶化",
              sublabel: "盈利质量",
              badge: "中危",
              tone: "warn",
              cells: [
                "低壁垒环节陷入价格战内卷",
                "超节点配套（连接器/液冷/整机）连续两季营收高增但毛利率持续下滑、OCF 为负",
                "剔除低壁垒代理与内卷标的，仅保留高毛利硬科技龙头",
              ],
            },
            {
              label: "筹码过热与解禁",
              sublabel: "交易结构",
              badge: "高危",
              tone: "warn",
              cells: [
                "12月分化期与次新股估值消化",
                "半导体/电子单日成交额占全 A 比例创极端高位，叠加国产 GPU 次新股集中解禁减持",
                "严格分批止盈，切忌大阳线情绪高潮追高",
              ],
            },
            {
              label: "外部断供外溢",
              sublabel: "地缘政治",
              badge: "黑天鹅",
              tone: "bad",
              cells: [
                "美日荷制裁向存量成熟制程外溢",
                "美国联合盟友对存量成熟制程设备维护服务或核心零部件实施全面断供",
                "短期规避受限制造端，防御性观察国产零部件替代进度",
              ],
            },
          ],
          callout: {
            title: "节奏提醒",
            body: "2026年11月底已走出一波政策底+超跌急涨，12月初进入缩量分化。把仓位节奏拉长到 2027 Q1–Q2 看订单和财报验真，比在情绪脉冲日一把梭哈胜率高得多。",
            tone: "warn",
          },
        },
      },
      en: {
        title: "2027 catalyst calendar & quantitative Kill Switches",
        stance: "A strong thesis is not a blind hold—define exact exit triggers before deploying capital",
        summary:
          "Semiconductors combine violent inventory cycles with geopolitical headlines. Q1 2027 brings a new U.S. Congress, the BIS 90-day cutoff, and real hyperscaler tender verification. Any of these five red lines demands immediate de-risking.",
        sheet: {
          caption: "2027 Catalyst Windows & 5 Quantitative Kill Switches",
          kpis: [
            { label: "Window 1", value: "Jan 2027", note: "New U.S. Congress + A-share pre-ann.", tone: "warn" },
            { label: "Window 2", value: "Mid-Feb 2027", note: "BIS 90-day cloud cutoff expires", tone: "warn" },
            { label: "Window 3", value: "Q1–Q2 2027", note: "Big Tech tenders & Ascend 960 ramp", tone: "good" },
          ],
          headers: ["Risk Vector", "Observable Kill Switch", "Disciplined Action"],
          rows: [
            {
              label: "Big Tech Order Miss",
              sublabel: "Demand",
              badge: "High Risk",
              tone: "bad",
              cells: [
                "Budget intent fails to convert to POs",
                "Q1 2027 Tencent/ByteDance/Alibaba domestic GPU tenders fall well short of 30%–50% shift",
                "Trim high-multiple pure AI design names; rotate to WFE / ETFs",
              ],
            },
            {
              label: "Fab Capacity Stall",
              sublabel: "Supply",
              badge: "High Risk",
              tone: "bad",
              cells: [
                "Money moves onshore, wafers cannot",
                "SMIC unexpectedly cuts annual CapEx guidance or utilization/GM drops two straight quarters",
                "De-risk both foundry and upstream WFE exposure",
              ],
            },
            {
              label: "Profitless Growth",
              sublabel: "Quality",
              badge: "Medium",
              tone: "warn",
              cells: [
                "Price wars erode hardware margins",
                "SuperPoD suppliers post 2 straight quarters of strong revenue with falling GM & negative OCF",
                "Cut low-moat integrators; keep only high-margin component leaders",
              ],
            },
            {
              label: "Crowding & Unlocks",
              sublabel: "Positioning",
              badge: "High Risk",
              tone: "warn",
              cells: [
                "Selective tape + IPO lockup cliffs",
                "Semiconductor share of total A-share turnover hits extremes alongside GPU IPO unlock waves",
                "Scale out into strength; never chase vertical breakout candles",
              ],
            },
            {
              label: "Sanction Spillover",
              sublabel: "Geopolitics",
              badge: "Tail Risk",
              tone: "bad",
              cells: [
                "Controls expand to mature-node service",
                "U.S./Japan/Netherlands cut off maintenance or core parts for existing mature-node fabs",
                "Step back from exposed fabs near-term; track domestic parts",
              ],
            },
          ],
          callout: {
            title: "Pacing discipline",
            body: "After late-November's policy-driven surge, December is a selective digestion phase. Stagger entries across Q1–Q2 2027 as actual orders and earnings print.",
            tone: "warn",
          },
        },
      },
      ja: {
        "title": "2027 年の重要ウィンドウとバイサイドの「撤退レッドライン（Kill Switch）」",
        "stance": "良いロジックは思考停止の保有を意味しない——投資前に「見立て違いなら撤退する」定量基準を明文化せよ",
        "summary": "半導体は強烈な在庫サイクルと地政学リスクが交差する高ボラティリティ領域である。2027年 Q1 には米新議会の発足、BIS の90日猶予満了、大手テックの実入札検証が集中する。以下の5本のうち1本でも抵触すれば、前提毀損または過熱ピークと判断すべきだ。",
        "sheet": {
          "caption": "2027 年の重要カタリスト時期と5つの定量的撤退レッドライン（Kill Switch）",
          "kpis": [
            {
              "label": "ウィンドウ 1",
              "value": "2027.01",
              "note": "米新議会発足＋A 株通期業績予告",
              "tone": "warn"
            },
            {
              "label": "ウィンドウ 2",
              "value": "2027.02 中旬",
              "note": "BIS 90日遠隔計算力猶予の満了",
              "tone": "warn"
            },
            {
              "label": "ウィンドウ 3",
              "value": "2027 Q1–Q2",
              "note": "大手国産チップ入札と昇騰 960 出荷",
              "tone": "good"
            }
          ],
          "headers": [
            "リスク類型",
            "観測可能な定量的レッドライン",
            "抵触時のリスク管理対応"
          ],
          "rows": [
            {
              "label": "大手受注の未達",
              "sublabel": "需要サイド",
              "badge": "高リスク",
              "tone": "bad",
              "cells": [
                "予算意向が実際の契約へ転換しない",
                "2027Q1 のテンセント・バイト・アリババによる国産カード実入札規模が「30%–50% 振替」予想を大きく下回る",
                "高バリュエーションの専業 AI チップ設計株を縮小し、上流装置や広範 ETF へ退避"
              ]
            },
            {
              "label": "製造能力の失速",
              "sublabel": "供給サイド",
              "badge": "高リスク",
              "tone": "bad",
              "cells": [
                "「資金は動いてもウェーハが動かない」ボトルネック悪化",
                "SMIC の年間 CapEx ガイダンスが予想外に大幅下方修正される、または稼働率・粗利率が2四半期連続で低下",
                "業界全体の設備投資減速を警戒し、装置と製造の双方でポジションを削減"
              ]
            },
            {
              "label": "増収減益の悪化",
              "sublabel": "収益の質",
              "badge": "中リスク",
              "tone": "warn",
              "cells": [
                "低障壁領域が価格競争の消耗戦に陥る",
                "スーパーノード周辺（コネクタ・液冷・完成機）で2四半期連続の高増収ながら粗利率低下・営業 CF 赤字が続く",
                "低障壁の代理店や消耗戦銘柄を除外し、高粗利のハードテック首位のみを残す"
              ]
            },
            {
              "label": "需給過熱とロックアップ解除",
              "sublabel": "取引構造",
              "badge": "高リスク",
              "tone": "warn",
              "cells": [
                "12月の選別局面と新規上場株のバリュエーション調整",
                "半導体・電子セクターの売買代金比率が全 A 株で極端な高水準に達し、国産 GPU 新規上場株のロックアップ解除が重なる",
                "厳格に分割利確を実行し、大陽線の過熱局面での追い買いを禁じる"
              ]
            },
            {
              "label": "外部供給遮断の波及",
              "sublabel": "地政学",
              "badge": "テールリスク",
              "tone": "bad",
              "cells": [
                "米日蘭の規制が既存の成熟プロセスへ拡大",
                "米国が同盟国と連携し、既存成熟プロセス向け装置の保守サービスや中核部品を全面遮断する",
                "短期的に影響を受ける製造株を回避し、国産部品の代替進捗を防御的に監視"
              ]
            }
          ],
          "callout": {
            "title": "タイミング管理の注意",
            "body": "2026年11月末に政策底と売られ過ぎからの急反発をすでに演じ、12月初旬は出来高縮小の選別局面にある。過熱日に一括投入するより、2027年 Q1–Q2 の実受注と決算確認へ時間軸を分散させる方が勝率ははるかに高い。",
            "tone": "warn"
          }
        }
      },
      ko: {
        "title": "2027년 핵심 촉매 윈도우와 바이사이드 '킬 스위치(Kill Switch)'",
        "stance": "좋은 논리가 맹목적 보유를 뜻하지 않는다: 진입 전 '틀리면 빠져나오는' 정량적 레드라인을 미리 못 박아야 한다",
        "summary": "반도체는 강한 재고 사이클과 지정학 변수가 중첩되는 고변동성 섹터다. 2027년 1분기에는 미국 새 의회 출범, BIS 90일 유예 만료, 빅테크 실제 입찰 검증이 몰려 있다. 아래 5가지 레드라인 중 하나라도 촉발되면 논리 훼손이나 과열 고점으로 간주해야 한다.",
        "sheet": {
          "caption": "2027년 핵심 촉매 윈도우 및 5대 정량적 킬 스위치(Kill Switch)",
          "kpis": [
            {
              "label": "윈도우 1",
              "value": "2027.01",
              "note": "미 새 의회 출범 + A주 연간 실적 예고",
              "tone": "warn"
            },
            {
              "label": "윈도우 2",
              "value": "2027.02 중순",
              "note": "BIS 90일 원격 임대 유예 만료",
              "tone": "warn"
            },
            {
              "label": "윈도우 3",
              "value": "2027 Q1–Q2",
              "note": "빅테크 국산 카드 입찰 및 어센드 960 납품",
              "tone": "good"
            }
          ],
          "headers": [
            "핵심 리스크 유형",
            "관측 가능한 정량적 레드라인",
            "촉발 시 리스크 대응"
          ],
          "rows": [
            {
              "label": "빅테크 수주 미달",
              "sublabel": "수요단",
              "badge": "고위험",
              "tone": "bad",
              "cells": [
                "예산 의향이 실제 계약으로 이어지지 못함",
                "2027Q1 텐센트·바이트·알리바바의 실제 국산 카드 입찰 규모가 '30%–50% 전환' 기대를 크게 하회",
                "고밸류 순수 AI 칩 설계주 비중을 축소하고 업스트림 장비·광범위 ETF로 회귀"
              ]
            },
            {
              "label": "파운드리 캐파 정체",
              "sublabel": "공급단",
              "badge": "고위험",
              "tone": "bad",
              "cells": [
                "'돈은 돌아도 웨이퍼는 못 따라오는' 병목 심화",
                "SMIC 연간 CapEx 가이던스의 예상 밖 대폭 하향 또는 가동률·GPM 2개 분기 연속 하락",
                "밸류체인 전반 증설 둔화를 경계해 장비·파운드리 동시 비중 축소"
              ]
            },
            {
              "label": "증수감익 악화",
              "sublabel": "이익의 질",
              "badge": "중위험",
              "tone": "warn",
              "cells": [
                "저진입장벽 구간의 단가 출혈 경쟁",
                "슈퍼노드 주변장비(커넥터·액랭·서버)가 2개 분기 연속 매출 고성장에도 GPM 하락·영업현금흐름(OCF) 적자 지속",
                "저장벽 유통·출혈 경쟁 종목을 배제하고 고마진 핵심 부품 선두주만 유지"
              ]
            },
            {
              "label": "수급 과열 및 락업 해제",
              "sublabel": "거래 구조",
              "badge": "고위험",
              "tone": "warn",
              "cells": [
                "12월 차별화 장세 및 신규 상장주 밸류에이션 소화",
                "반도체·전자 일간 거래대금 비중이 전체 A주 대비 극단적 고점에 도달하고 국산 GPU 신규 상장주 보호예수 해제가 집중",
                "엄격한 분할 익절 실행, 장대양봉 과열일 추격 매수 절대 금지"
              ]
            },
            {
              "label": "외부 제재 확산",
              "sublabel": "지정학",
              "badge": "테일 리스크",
              "tone": "bad",
              "cells": [
                "미·일·네덜란드 제재가 기존 성숙 공정으로 파급",
                "미국과 동맹국이 기존 성숙 공정 장비 유지보수 서비스나 핵심 부품 공급을 전면 차단",
                "단기적으로 노출 파운드리 회피, 국산 부품 대체 진척을 방어적으로 관찰"
              ]
            }
          ],
          "callout": {
            "title": "호흡 조절 리마인드",
            "body": "2026년 11월 말 이미 정책 바닥과 과매도 급반등을 한 차례 소화했고 12월 초는 거래 축소 속 차별화 구간이다. 과열일에 일괄 진입하기보다 2027년 Q1–Q2 실제 발주와 실적 확인에 맞춰 호흡을 길게 나누는 편이 승률이 훨씬 높다.",
            "tone": "warn"
          }
        }
      },
    },
    {
      id: "playbook",
      released: true,
      layout: "thesis",
      source: "A 股半导体 ETF 公开规模数据（2026-12）；A 股投研排雷与 Skill 蓝图",
      zh: {
        title: "A 股实操打法：5 项财报排雷 + ETF 核心卫星组合",
        stance: "80% 普通投资者首选 ETF 吃行业 Beta；选个股先过 5 道 A 股专属排雷关",
        summary:
          "中国市场是“政策市 + 资金博弈市 + 产业周期市”。无论是买 ETF 还是精选个股，都需要一套本土化的排雷纪律与工具搭配。",
        points: [
          {
            judge: "核心 + 卫星 ETF 组合（最省心打法）",
            contrast: {
              left: "588200 / 159995",
              leftLabel: "核心底仓 70%（科创芯片 / 全产业链）",
              right: "562590",
              rightLabel: "卫星进攻 30%（上游半导体设备）",
            },
            anchor:
              "588200（嘉实科创芯片，约 390–470 亿）吃 20cm 国产算力弹性；562590（华夏半导体设备，约 55–65 亿）纯度最高吃卖铲人确定性；稳健可选 159995（华夏芯片，220–260 亿）或 512480（国联安半导体，150–190 亿）。无股票账户买对应场外联接基金（长拿 A、波段 C）。",
            so: "分 3–5 批逢回调低吸，绝不在大阳线情绪高潮一把梭哈。",
          },
          {
            judge: "主动管理基金备选与三大避坑点",
            anchor:
              "2026年市场关注度高的代表如永赢先锋半导体智选、国泰半导体制造精选（浮动费率/重仓设备）、汇安趋势动力（极致设备存储）、诺安益鑫（海光/寒武纪）。但公募主动半导体前十大重仓高度同质化。",
            so: "除非认可特定基金经理的择时与子行业轮动能力，否则高管理费往往跑不赢低费率 ETF。",
          },
          {
            judge: "选个股必过 5 道 A 股专属排雷关",
            anchor:
              "① 剥离政府补助看扣非净利；② 查研发费用资本化率防粉饰利润；③ 穿透存货与预付款（锁产能先行指标 vs 滞销减值）；④ 核对经营现金流（OCF）与应收账款账期；⑤ 查未来 3–6 个月限售股解禁、减持与股权质押率。",
            so: "先排雷、再看订单弹性，避免在“纸面富贵”或解禁前夜接盘。",
          },
          {
            judge: "中国“政策市”投研工具升级（4 个本土 Skill）",
            anchor:
              "美股 10-K/13F 框架在 A 股必须叠加本土视角：接入 AkShare / Tushare MCP 取数底座，并补齐政策含金量 L1/L2/L3 解码、A 股财报排雷与中标验证、ETF/两融/解禁筹码博弈、以及政策与财报窗口日历四大模块。",
            so: "把“听消息炒主题”升级为可复用的买方系统化流程。",
          },
        ],
      },
      en: {
        title: "A-share playbook: 5 red-flag checks + core-satellite ETFs",
        stance: "Most investors are better off capturing sector beta via ETFs; stock pickers must clear 5 A-share red flags first",
        summary:
          "China's equity market blends policy cycles, liquidity positioning, and industrial fundamentals. Disciplined execution requires both the right ETF vehicle and localized financial checks.",
        points: [
          {
            judge: "Core + Satellite ETF Allocation",
            contrast: {
              left: "588200 / 159995",
              leftLabel: "70% Core (STAR Chip / Full Chain)",
              right: "562590",
              rightLabel: "30% Satellite (Upstream WFE)",
            },
            anchor:
              "588200 (Harvest STAR Chip, ~RMB 39–47B) captures 20% daily-limit AI compute torque; 562590 (ChinaAMC Semi Equipment, ~RMB 5.5–6.5B) isolates upstream shovels; 159995 (~RMB 22–26B) and 512480 (~RMB 15–19B) offer broad full-chain liquidity. Off-exchange feeder funds (Class A long-term, Class C swing) mirror the same baskets.",
            so: "Scale in over 3–5 pullbacks; never chase vertical breakout sessions.",
          },
          {
            judge: "Active Funds: Three Pitfalls to Watch",
            anchor:
              "High-profile 2026 active funds (e.g., Maxwealth Pioneer Semi, Guotai Semi Mfg Select, Huian Trend Momentum, Lion Yixin) largely crowd into the same top-10 equipment and AI chip names.",
            so: "Unless you have conviction in a manager's sub-sector timing, higher fees and size drag rarely beat low-cost ETFs.",
          },
          {
            judge: "5 A-Share Financial Red-Flag Checks",
            anchor:
              "1) Strip government subsidies to see recurring net profit; 2) Check R&D capitalization ratios; 3) Separate inventory/prepayments for fab lock-ins from obsolescence risk; 4) Verify OCF vs. SOE/gov receivables; 5) Audit 3–6 month IPO unlock schedules, insider sales, and share pledges.",
            so: "Screen out paper profits and lockup cliffs before sizing any single stock.",
          },
          {
            judge: "Upgrading Research for China's Policy Market",
            anchor:
              "Pair U.S.-style fundamentals with AkShare/Tushare data feeds and 4 localized research modules: L1/L2/L3 policy decoding, A-share red-flag & tender checks, ETF/margin/unlock positioning, and a policy/earnings catalyst calendar.",
            so: "Turn headline chasing into a repeatable buy-side workflow.",
          },
        ],
      },
      ja: {
        "title": "A 株実戦プレイブック：5つの決算地雷チェック＋コア・サテライト ETF 戦略",
        "stance": "個人投資家の8割は ETF でセクターのベータを取るのが最善であり、個別株を選ぶなら先に A 株特有の5関門を通せ",
        "summary": "中国株式市場は「政策相場＋資金需給相場＋産業サイクル相場」の複合体である。ETF 運用でも個別株選定でも、現地仕様のリスク点検規律とツール設計が欠かせない。",
        "points": [
          {
            "judge": "コア＋サテライト ETF ポートフォリオ（最も手間のかからない実戦型）",
            "contrast": {
              "left": "588200 / 159995",
              "leftLabel": "コア 70%（科創チップ／全産業チェーン）",
              "right": "562590",
              "rightLabel": "サテライト 30%（上流半導体装置）"
            },
            "anchor": "588200（嘉実科創チップ、規模約 390–470 億元）で値幅制限 20% の国産計算力弾力性を取り、562590（華夏半導体装置、約 55–65 億元）で最も純度の高い「つるはし売り」の確実性を押さえる。安定重視なら 159995（華夏チップ、220–260 億元）や 512480（国聯安半導体、150–190 億元）も有力であり、証券口座がない場合は対応する場外フィーダーファンド（長期は A クラス、スイングは C クラス）を活用できる。",
            "so": "3〜5回に分けて押し目で段階的に買い下がり、大陽線の過熱局面での一括買いは厳禁。"
          },
          {
            "judge": "アクティブファンド候補と3つの落とし穴",
            "anchor": "2026年に注目度の高い代表格には永贏先鋒半導体智選、国泰半導体製造精選（変動報酬・装置重視）、匯安趨勢動力（装置・メモリ特化）、諾安益鑫（ハイゴン・カンブリコン中心）があるが、公募アクティブ半導体ファンドの上位10銘柄は極めて同質化している。",
            "so": "特定ファンドマネージャーのタイミング力やサブセクター循環の腕に確信がない限り、高い信託報酬は低コスト ETF に勝ちにくい。"
          },
          {
            "judge": "個別株選定で必ず通すべき A 株特有の5つの地雷チェック",
            "anchor": "①政府補助金を除外した経常純利益（扣非純利益）を確認する ②研究開発費の資産計上率を調べ利益のかさ上げを防ぐ ③棚卸資産と前払金を精査し（製造枠確保の先行指標か滞留評価損か）切り分ける ④営業キャッシュフロー（OCF）と売掛金回収サイトを照合する ⑤今後3〜6カ月のロックアップ解除、大株主売却、株式質権設定率を確認する。",
            "so": "まず地雷を排除してから受注弾力性を見ることで、「帳簿上の好決算」やロックアップ解除直前の高値掴みを避けられる。"
          },
          {
            "judge": "中国「政策市場」向けリサーチツールの高度化（4つの現地モジュール）",
            "anchor": "米国株の 10-K/13F フレームワークに現地視点を重ね、AkShare / Tushare MCP のデータ基盤を接続した上で、政策本気度の L1/L2/L3 判定、A 株決算チェックと入札検証、ETF・信用取引・ロックアップ需給分析、政策・決算イベントカレンダーの4モジュールを整備する。",
            "so": "「ニュースでテーマ株を追う投資」から、再現性のあるバイサイドの体系的プロセスへ引き上げる。"
          }
        ]
      },
      ko: {
        "title": "A주 실전 플레이북: 5대 재무 지뢰 점검 + 코어·새틀라이트 ETF 조합",
        "stance": "개인 투자자의 80%는 ETF로 섹터 베타를 취하는 편이 최선이며, 개별주 선택 전에는 A주 전용 5대 검증 관문을 반드시 통과해야 한다",
        "summary": "중국 증시는 '정책 장세 + 수급 게임 + 산업 사이클'이 결합된 시장이다. ETF 투자든 개별주 선별이든 현지화된 리스크 점검 규율과 도구 조합이 필수적이다.",
        "points": [
          {
            "judge": "코어 + 새틀라이트 ETF 조합(가장 효율적인 실전 구성)",
            "contrast": {
              "left": "588200 / 159995",
              "leftLabel": "코어 70%(과창 칩 / 전 밸류체인)",
              "right": "562590",
              "rightLabel": "새틀라이트 30%(업스트림 반도체 장비)"
            },
            "anchor": "588200(가실 과창 칩, 약 390–470억 위안)으로 상하한가 20% 국산 컴퓨팅 탄력성을 취하고, 562590(화하 반도체 장비, 약 55–65억 위안)으로 순도 높은 '곡괭이' 확실성을 보강한다. 안정 지향이라면 159995(화하 칩, 220–260억 위안)나 512480(국련안 반도체, 150–190억 위안)도 대안이며, 주식 계좌가 없으면 대응 장외 피더 펀드(장기 A클래스, 스윙 C클래스)를 활용한다.",
            "so": "조정 시 3~5회 분할 매수하고, 장대양봉 과열일 몰빵 추격은 절대 피한다."
          },
          {
            "judge": "액티브 펀드 대안과 3가지 주의점",
            "anchor": "2026년 주목받는 대표 액티브 펀드로 영영 선봉 반도체 지선, 국태 반도체 제조 정선(변동 보수·장비 집중), 회안 추세 동력(장비·메모리 특화), 노안 익흠(하이곤·캠브리콘) 등이 있으나 공모 액티브 반도체 펀드의 상위 10개 보유 종목은 동질화 정도가 매우 높다.",
            "so": "특정 매니저의 타이밍과 서브섹터 순환매 역량에 확신이 없다면, 높은 보수의 액티브 펀드는 저비용 ETF를 이기기 어렵다."
          },
          {
            "judge": "개별주 선택 전 필수 A주 전용 5대 재무 지뢰 점검",
            "anchor": "①정부 보조금을 제외한 경상순이익(비경상 제외 순이익) 확인 ②R&D 비용 자산화율 점검으로 이익 부풀리기 방지 ③재고자산 및 선급금 성격 구분(캐파 선점 선행지표 vs 악성 재고 손상) ④영업현금흐름(OCF)과 매출채권 회수기간 대조 ⑤향후 3~6개월 보호예수 해제, 대주주 매도 및 주식 질권 비율 점검.",
            "so": "지뢰를 먼저 거른 뒤 수주 탄력성을 봐야 '장부상 호실적'이나 락업 해제 직전 고점 매수를 피할 수 있다."
          },
          {
            "judge": "중국 '정책 시장' 리서치 도구 고도화(4대 현지 모듈)",
            "anchor": "미국 주식 10-K/13F 프레임에 현지 시각을 더해 AkShare / Tushare MCP 데이터 기반을 연결하고, 정책 강도 L1/L2/L3 해독, A주 재무 점검 및 낙찰 검증, ETF·신용잔고·락업 수급 분석, 정책·실적 이벤트 캘린더 4대 모듈을 구축한다.",
            "so": "'뉴스 보고 테마주 추격'을 재현 가능한 바이사이드 시스템 프로세스로 격상시킨다."
          }
        ]
      },
    },
  ],
};
