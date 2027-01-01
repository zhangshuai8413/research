import { plainCardsI18n } from "./plain-cards-i18n";
import type { Locale } from "./types";

export type PlainCard = {
  /** One plain sentence connecting the topic to everyday life (shown on the Hall page). */
  oneLiner: string;
  /** What is this industry / company in everyday words? */
  what: string;
  /** How does it actually make money? */
  money: string;
  /** The single most important number or signal to watch. */
  watch: string;
  /** What could go wrong? */
  risk: string;
};

type LocalizedPlainCard = Partial<Record<Locale, PlainCard>> & {
  zh: PlainCard;
  en: PlainCard;
};

export const plainCards: Record<string, LocalizedPlainCard> = {
  mining: {
    zh: {
      oneLiner: "家里的电线用铜、盖房的钢筋用铁、压箱底的是黄金——挖矿企业就靠卖这些原料赚钱。",
      what: "从地下把铜、铁、黄金等矿石挖出来，洗干净卖给工厂和盖房的人。",
      money: "矿价涨了就多赚，但到手的钱还得先扣掉挖矿电费人工，以及当地政府抽走的税。",
      watch: "分清是哪种金属：铜看电网和机房建多少，铁矿看国内盖房用多少钢筋。",
      risk: "全球经济变慢导致工厂少买原料，或者矿山所在国突然加税、停产。",
    },
    en: {
      oneLiner: "Copper is the wire in your walls, iron is the rebar in apartments, and gold is backup cash.",
      what: "Companies that dig copper, iron, and gold out of the ground and sell them to factories and builders.",
      money: "Higher metal prices help, but profits only remain after digging costs and the local government's tax cut.",
      watch: "Name the metal first: copper follows power grids and data centers; iron ore follows apartment construction.",
      risk: "A slower global economy cutting demand, or sudden mine shutdowns and tax hikes abroad.",
    },
  },
  pharma: {
    zh: {
      oneLiner: "新药研发像十年磨一剑，真正最舍得花高价买新药的钱包在美国。",
      what: "药企花很多年和很多钱研究治病的新药，审批通过后再卖给医院和病人。",
      money: "一种好药能卖很多年高价；中国药企也常把新药的海外卖药权卖给欧美大厂，先收一笔定金。",
      watch: "别只看新闻里“几十亿美元大单”的总数字，要看先打到账上的首付款有多少。",
      risk: "临床试验失败血本无归，或者医保谈判大幅降价。",
    },
    en: {
      oneLiner: "New drugs take a decade to build, and the biggest wallet paying top dollar is in the US.",
      what: "Drugmakers spend years and billions creating new medicines, then sell them once regulators approve.",
      money: "Winning drugs earn high margins for years; many Chinese drugmakers license overseas rights to Western giants for an upfront fee.",
      watch: "Ignore the huge headline deal total—check how much cash actually arrives upfront.",
      risk: "Clinical trials failing, or government insurance pushing prices down sharply.",
    },
  },
  solar: {
    zh: {
      oneLiner: "房顶和荒地上的光伏发电板已经很便宜了，现在全行业都在比谁更能熬过价格战。",
      what: "把太阳光变成电的整条产业链：从硅料、电池片，到最后铺在屋顶上的发电板。",
      money: "以前扩厂就能赚，现在厂子太多互相杀价，只有离成品板越远、技术越独特或躲开价格战的环节才赚钱。",
      watch: "亏钱的小厂有没有真的关门停产，以及龙头公司能不能靠新技术或海外高价市场突围。",
      risk: "价格战打太久大家一起流血，或者海外关税把中国产能挡在门外。",
    },
    en: {
      oneLiner: "Solar panels are now dirt cheap, so the whole industry is a survival race over who outlasts the price war.",
      what: "The chain that turns sunlight into electricity—from raw polysilicon to cells and rooftop panels.",
      money: "Too many factories caused brutal price cuts; profits now hide in niches further away from standard panels.",
      watch: "Whether money-losing factories actually shut down, and who has protected overseas markets.",
      risk: "A prolonged price war draining cash, or foreign tariffs blocking exports.",
    },
  },
  robots: {
    zh: {
      oneLiner: "能走路干活的人形机器人像当年的智能手机，光组装外壳赚不到钱，值钱的是“大脑”和核心关节。",
      what: "制造能进工厂搬东西、甚至以后进家庭干活的智能机器人，代表玩家是特斯拉和宇树。",
      money: "单纯买零件拼装的利润很薄，真正高毛利的是核心电机、减速器和自己研发的控制软件。",
      watch: "机器人能不能真正进工厂稳定干活，以及成本能不能降到比雇人划算。",
      risk: "演示视频很炫酷，但真干活效率太低、落地比大家想的慢很多。",
    },
    en: {
      oneLiner: "Humanoid robots are like early smartphones: assembling the body pays little; the brains and joints hold the profit.",
      what: "Makers of walking, working robots for factories and eventually homes—led by names like Tesla and Unitree.",
      money: "Simple assembly earns thin margins; real money sits in key parts and full-stack in-house software.",
      watch: "Whether robots do reliable factory shifts and cost less than human labor.",
      risk: "Flashy demo videos that take far longer than expected to work in real life.",
    },
  },
  semiconductor: {
    zh: {
      oneLiner: "手机、电脑、汽车都离不开芯片；国外不卖给我们高端设备和材料，国内厂子就得自己顶上。",
      what: "做芯片的整套工具和工厂，包括画图纸、造光刻/刻蚀机器、卖特种材料和代工生产。",
      money: "国产化率越低的上游设备和核心材料，一旦做出来验证通过，订单增长空间最大。",
      watch: "各个环节目前的国产化率有多低，以及国内大晶圆厂有没有持续下单采购。",
      risk: "技术攻关卡脖子进度慢，或者下游手机电脑需求降温导致扩产放缓。",
    },
    en: {
      oneLiner: "Phones, cars, and computers all run on chips; where foreign gear is restricted, domestic makers step in.",
      what: "The tools, materials, design, and factories needed to manufacture microchips.",
      money: "Upstream equipment and specialty materials—where local share is still tiny—have the biggest room to grow.",
      watch: "How low domestic share still is in each step, and whether local chip fabs keep buying.",
      risk: "Tough engineering bottlenecks taking longer, or weaker phone/PC demand slowing factory expansion.",
    },
  },
  moutai: {
    zh: {
      oneLiner: "上市 25 年只拿过 22 亿、零再融资，却给股东分红超 4,000 亿（约 180 倍）！当光模块与芯片高位抽血几百亿后腰斩、大盘跌近两成时，茅台用逆势赢麻告诉你什么叫真价值。",
      what: "往你兜里塞真钱而非向你伸手圈钱的印钞机：一瓶成本不到 60 元，开了它连平时不喝酒的人都想抿两口，过半已改由官方直卖。",
      money: "每收 100 块净赚近 50 块纯利；近一年半现金分红近千亿（还自掏约 90 亿买股销毁），账上总现金池超 2,000 亿。",
      watch: "飞天市场批价能不能稳在 1,650 元以上、家庭喜宴与新民企饭局接棒情况，以及 2027 年 4 月新三年分红承诺。",
      risk: "60/70 后退休与出生人口跌破 800 万压缩饮酒总盘、消费税可能后移到零售端征收，海外仅占 1% 出头短期指望不上。",
    },
    en: {
      oneLiner: "Raised RMB 2.2B once with zero dilution in 25 years, while paying out RMB 400B+ (~180x)! As high-flying optical modules and chips diluted at peaks and crashed, Moutai proved what real value means.",
      what: "A cash machine that pays you instead of tapping your wallet: <RMB 60 brewing cost, unmatched social mystique that even non-drinkers sip, and >56% sold direct.",
      money: "Nearly 50% net margin; almost RMB 100B in cash dividends over 18 months plus ~RMB 9B share cancellations, backed by a RMB 200B+ cash pool.",
      watch: "Feitian spot holding above RMB 1,650, family/new-economy banquet substitution, and the April 2027 dividend plan renewal.",
      risk: "60s/70s retirement wave and births <8M shrinking total volume, potential retail excise tax reform, and overseas barely ~1% of sales.",
    },
  },
  hog: {
    zh: {
      oneLiner: "2026 年底猪价跌到 9.64 元深渊，全行业流血去产能，牧原靠 11.4 元地板成本熬出 2027H2 反转窗口。",
      what: "全国最大、成本最低的智能化自繁自养猪企，出栏占全国一成，已实现 A+H 两地上市。",
      money: "猪价暴跌时账面虽亏，但靠百亿折旧护体单季现金流仍转正；猪价每回升 1 元就能多赚约 91 亿。",
      watch: "月度完全成本守住 11.4 元、全国能繁母猪去化进度、短债安全垫，以及 H 股相对 A 股的 18% 折价。",
      risk: "猪价长期跌破 9.5 元现金线冲击短债滚存、豆粕玉米暴涨或重大疫病复发。",
    },
    en: {
      oneLiner: "With hog prices at a RMB 9.64/kg trough, Muyuan's RMB 11.4/kg cost floor sets up a 2H27 cycle rebound.",
      what: "China's largest, lowest-cost industrialized hog farmer (~11% share), dual-listed in A and H shares.",
      money: "Non-cash D&A keeps Q3 cash flow positive even amid accounting losses; every +RMB 1/kg adds ~RMB 9.1B profit.",
      watch: "Monthly cost ≤RMB 11.4/kg, national sow liquidation, short-debt liquidity, and the 17.7% H-share discount.",
      risk: "Spot staying below RMB 9.5/kg straining short debt, grain spikes, or severe ASF outbreaks.",
    },
  },
  meituan: {
    zh: {
      oneLiner: "手机上点外卖、买菜、订酒店基本都绕不开美团，它正经历一场大厂砸钱抢客的硬仗。",
      what: "连接餐厅、超市、酒店和消费者的本地跑腿与生活服务平台。",
      money: "每单向商家收服务费和推广费，单笔赚得不多，但靠每天几千万单积少成多。",
      watch: "外卖和闪购的市场份额有没有守住、新业务亏钱有没有收窄，以及出海品牌 Keeta 跑得顺不顺。",
      risk: "竞争对手持续砸钱发大额补贴抢用户，逼着美团也得花钱防守。",
    },
    en: {
      oneLiner: "Ordering takeout, groceries, or hotels on your phone in China usually runs through Meituan.",
      what: "China's leading local delivery and services app linking restaurants, shops, hotels, and riders.",
      money: "Small commissions and ad fees per order, multiplied across tens of millions of daily deliveries.",
      watch: "Whether delivery market share holds up, new-business losses shrink, and overseas app Keeta scales.",
      risk: "Big rivals pouring subsidies into delivery, forcing Meituan to spend heavily to defend share.",
    },
  },
  midea: {
    zh: {
      oneLiner: "欧洲夏天越来越热，但以前很多老房子不让打孔装空调——美的靠一款“免打孔空调”打开了大门。",
      what: "咱们家家户户都熟悉的家电龙头美的，正在把空调和采暖设备卖向欧洲等海外市场。",
      money: "国内家电已经家家都有了，增长慢；欧洲空调装机率还很低、单价高，卖出一台赚得比国内厚。",
      watch: "欧洲空调的家庭普及率升得快不快，以及美的免安装新品和海外自有品牌卖得怎么样。",
      risk: "欧洲某年夏天不热导致销量回落，或者当地环保法规和渠道竞争加剧。",
    },
    en: {
      oneLiner: "European summers keep getting hotter, and Midea is unlocking old homes that couldn't easily install AC.",
      what: "China's appliance giant Midea, expanding air conditioners and heat pumps across Europe and beyond.",
      money: "China's market is saturated; Europe has far fewer ACs per home and higher prices, offering better margins.",
      watch: "European household AC adoption and sales of Midea's easy-install models and own-brand gear.",
      risk: "A cooler European summer slowing demand, or stiffer local rules and brand competition.",
    },
  },
  anthropic: {
    zh: {
      oneLiner: "OpenAI 像市中心的免费大游乐园，Anthropic 像写字楼地下的工业电网——企业一写代码跑流程，它的电表就在飞转。",
      what: "AI 助手 Claude 的母公司，2021 年由 7 位离开 OpenAI 的研究者创立，2026 年 11 月在纳斯达克上市（代码 ANT）。",
      money: "约八成收入来自企业和程序员付费调用（写代码、跑办公流程），按消耗算力收钱，老客户一年后平均多花 9 倍。",
      watch: "推理毛利率能不能守住 80%、企业是不是从程序员扩到全白领，以及 12 月 15 日起多轮股票解禁怎么消化。",
      risk: "签下了未来十年约 9,000 亿美元「用不完也得付」的保底算力大单；一旦开源模型把价格打下来，高毛利就会承压。",
    },
    en: {
      oneLiner: "OpenAI is a free downtown theme park; Anthropic is the industrial power grid under the office towers—every coding job spins its meter.",
      what: "Maker of Claude, founded in 2021 by seven ex-OpenAI researchers and listed on Nasdaq (ANT) in November 2026.",
      money: "Roughly 80% of revenue comes from enterprises and developers paying by token for coding and workflow agents, with ~900% net retention.",
      watch: "Whether inference margins hold above 80%, Cowork spreads beyond engineers, and how staggered lock-ups starting Dec 15 clear.",
      risk: "Nearly $900B in non-cancelable 10-year compute commitments—if open-weight or rival price cuts erode pricing power, fixed bills bite hard.",
    },
  },
  "spacex-tesla": {
    zh: {
      oneLiner: "马斯克想把造车机器人、造火箭卫星、建超算和芯片厂中间的围墙推倒，合并成一座 3.4 万亿美元的「超级工业城」。",
      what: "SpaceX（已吸收 xAI、X 与 Cursor 并于 2026 年 6 月上市）与特斯拉正由独立董事特别委员会推进全股票合并谈判。",
      money: "合体后单季营收 426 亿美元、账上现金 1,354 亿：靠特斯拉车队与储能 + 星链 1,360 万用户 + AI 算力出租共同托举芯片、机器人与太空基建。",
      watch: "换股溢价怎么定（溢价超 13.1% 特斯拉股东权益即反超半数）、特斯拉全体股本能否过 50% 赞成，以及中美双向防火墙方案。",
      risk: "上海超级工厂与美军绝密星盾卫星共处一室，极易卡死在中美欧国安与反垄断审查；另须防 SpaceX 头号算力租客 Anthropic 在 2027 年初解约。",
    },
    en: {
      oneLiner: "Musk wants to tear down the walls between his cars, robots, rockets, AI compute, and chip fab—forming a $3.4T industrial mega-city.",
      what: "Independent board committees at SpaceX (which absorbed xAI, X, and Cursor before its June 2026 IPO) and Tesla are negotiating an all-stock merger.",
      money: "$42.6B quarterly combined revenue and $135.4B cash: Tesla auto/Megapacks, 13.6M Starlink users, and AI compute leasing fund chips, robotics, and orbital infra.",
      watch: "The swap premium (>13.1% flips majority economic equity to Tesla holders), the >50% all-shares Tesla vote hurdle, and a US-China regulatory firewall.",
      risk: "Putting Tesla's Shanghai factory and SpaceX's Pentagon Starshield under one roof faces severe geopolitical pushback—plus Anthropic's 90-day compute exit window in early 2027.",
    },
  },
  google: {
    zh: {
      oneLiner: "一楼靠搜索收全网过路费、二楼用 YouTube 霸占全美客厅电视、后院自造芯片发电卖云算力——谷歌已变成唯一不交「英伟达税」的全栈 AI 帝国。",
      what: "谷歌母公司 Alphabet（代码 GOOGL / GOOG，市值约 3.5 万亿美元），同时手握搜索、YouTube、安卓系统、Google Cloud 与无人车龙头 Waymo。",
      money: "单季营收 1,276 亿美元、主业营业利润 406 亿：搜索和 YouTube 贡献四成高利润现金牛，Google Cloud 靠出租自研 TPU 算力实现收入翻倍（+103%）。",
      watch: "2027 年初年报公布的资本开支是否见顶重启回购、搜索增速能否守住 8%–10%，以及云业务能否扛住即将到来的巨额机器折旧。",
      risk: "一年狂砸约 2,000 亿美元建机房导致自由现金流连续两季转负、暂停回购，若下游 AI 赚钱慢于预期，未来几年的折旧账单会严重挤压利润。",
    },
    en: {
      oneLiner: "Search collects the web's toll downstairs, YouTube rules living-room TVs upstairs, and in-house TPU chips power a doubling cloud out back—making Alphabet the only full-stack AI giant skipping the Nvidia tax.",
      what: "Google parent Alphabet (GOOGL / GOOG, ~$3.5T market cap), owning Search, YouTube, Android, Google Cloud, and autonomous ride leader Waymo.",
      money: "$127.6B quarterly revenue and $40.6B operating profit: 40%-margin Search and YouTube fund the empire while Google Cloud (+103% YoY) monetizes custom TPU silicon.",
      watch: "Whether early-2027 CapEx guidance peaks so share buybacks resume, whether Search holds 8–10%+ growth, and whether Cloud margins absorb rising depreciation.",
      risk: "Roughly $200B in annual AI CapEx has turned free cash flow negative for two quarters; if AI demand slows, multi-year depreciation bills will squeeze earnings.",
    },
  },
  berkshire: {
    zh: {
      oneLiner: "前厅开保险柜收进 1,785 亿美元「倒贴利息」的保费押金，后院买断全美铁路电网和苹果谷歌——巴菲特谢幕后，这台 1.22 万亿美元的复利永动机已交棒阿贝尔独立运转。",
      what: "伯克希尔哈撒韦（代码 BRK.A / BRK.B，市值约 1.22 万亿美元），巴菲特执掌 60 余年打造的「保险浮存金 + 70 多家全资实业 + 3,500 亿全球股票 + 3,523 亿净美债」超级控股帝国。",
      money: "2026 Q3 单季营收 1,056.5 亿美元、税后主业营业利润 127.1 亿：GEICO 等保险先白拿保费去生息炒股，BNSF 铁路、BHE 电网与制造住宅集群源源不断上缴现金流。",
      watch: "新任 CEO 阿贝尔如何花掉超 3,500 亿美元美债弹药、每季股票回购力度（Q3 砸 96 亿），以及巴菲特慈善信托在 2034 年前逐步转换 A 类投票权后的治理演变。",
      risk: "美联储若大幅降息会直接砍掉数十亿美元短债利息；巨无霸体量在科技大牛市里容易跑输指数，且电网业务需提防美国西部山火连带赔偿诉讼。",
    },
    en: {
      oneLiner: "Insurance collects $178.5B of better-than-free upfront float out front while wholly owned railroads, power grids, and Apple/Alphabet compound out back—built to outlive Warren Buffett under CEO Greg Abel.",
      what: "Berkshire Hathaway (BRK.A / BRK.B, ~$1.22T market cap), combining GEICO/reinsurance float, 70+ operating subsidiaries (BNSF, BHE), ~$350B in global equities, and $352.3B in core cash & T-bills.",
      money: "$105.65B Q3 revenue and $12.71B after-tax operating profit: underwriting pays Berkshire to hold $178.5B of float while rail, utilities, and industrial units gush cash.",
      watch: "How Greg Abel deploys $352B+ in T-bills, quarterly buyback pace ($9.6B in Q3), and the 2034 countdown as Buffett’s charitable trust converts high-vote Class A shares.",
      risk: "Fed rate cuts directly trim billions in T-bill interest, $1.22T scale caps bull-market upside, and Western US wildfire litigation threatens utility returns.",
    },
  },
  lilly: {
    zh: {
      oneLiner: "靠「降糖针 + 减重针」把减肥做成全球最赚钱的生意之一，现在连不用打针的口服新药和阿尔茨海默病药也开始接棒赚钱。",
      what: "美国礼来制药（代码 LLY，真实市值约 1.23 万亿美元），目前全球市值最大的医药公司，核心王牌是替尔泊肽双靶降糖/减重注射针（Mounjaro 与 Zepbound）。",
      money: "2026 年 Q3 单季卖药 244 亿美元，其中降糖针和减重针两款药就占了 66%；卖药主业毛利率高达 84.4%，不计对外买新药的开销，主业营业利润率超 54%。",
      watch: "销量大增（目前 +53%）能否继续盖过主动降价（-15%）、口服新药 Foundayo 处方爬坡速度，以及下一代三靶减肥针 2027 年的审批进度。",
      risk: "现价 $1,374.86 已基本透支短期合理估值（$1,395），安全边际很薄；若美国医保谈判大幅砍价，或对手口服减肥药抢走份额，估值容易回调。",
    },
    en: {
      oneLiner: "Turned diabetes and weight-loss shots into pharma's biggest cash machine—and is now rolling out a daily pill and an Alzheimer's drug to stay ahead.",
      what: "Eli Lilly (NYSE: LLY, ~$1.23T economic market cap), the world's most valuable drugmaker, led by dual-action diabetes/obesity shots Mounjaro and Zepbound.",
      money: "$24.4B in Q3 2026 drug sales (66% from Mounjaro + Zepbound), with an 84.4% gross margin and 54.2% core operating margin before external pipeline purchases.",
      watch: "Whether surging volume (+53%) keeps outweighing price cuts (-15%), oral Foundayo prescription ramp, and Q1 2027 FDA filing for triple-agonist Retatrutide.",
      risk: "At $1,374.86 the stock already sits near our $1,395 fair value; steeper US Medicare price cuts or rival oral obesity drugs could compress the multiple.",
    },
  },
  apple: {
    zh: {
      oneLiner: "全球超 25 亿台苹果设备织成最粘人的「围墙花园」，但好公司眼下卖 37.7 倍市盈率，门票确实偏贵。",
      what: "靠 iPhone、Mac、iPad 卖硬件锁住高端用户，再用应用商店、云盘和会员订阅收长期过路费的消费科技之王。",
      money: "软件服务只占四分之一收入，却靠 76.2% 的超高毛利率贡献了四成毛利；但去年利润掺了 33 亿美元以上一次性关税退税。",
      watch: "2027 年 1 月谷歌默认搜索分成反垄断庭审、下季毛利率能否守住 45%–46%，以及 145 亿美元高库存消化速度。",
      risk: "把 AI 算力改成租云藏进了研发费用（暴增 32.5%）、账外签着 1,170 亿美元采购承诺，且高估值让回购缩股效果腰斩。",
    },
    en: {
      oneLiner: "Over 2.5 billion active devices form tech's stickiest walled garden—great company, but 37.7x P/E is an expensive ticket.",
      what: "The consumer-tech fortress pairing iPhone/Mac hardware with high-margin App Store, iCloud, and subscription tolls.",
      money: "Services are 25.8% of sales yet generate 40.2% of gross profit at 76.2% margin; FY26 also included $3.3B+ one-time tariff refunds.",
      watch: "Jan 2027 DOJ v. Google Safari TAC oral arguments, Q1 FY27's 45%–46% gross margin guide, and $14.5B inventory digestion.",
      risk: "AI cloud rentals pushed R&D up +32.5% alongside $117B off-BS purchase commitments, while rich valuation halved buyback shrinkage.",
    },
  },
  broadcom: {
    zh: {
      oneLiner: "云大厂越想绕开昂贵的英伟达「显卡税」，越离不开博通的定制 AI 芯片和高速以太网交换机。",
      what: "左手帮谷歌、OpenAI、Meta 定制专用 AI 芯片和高速网络芯片，右手握着威睿（VMware）高毛利企业软件的双引擎巨头。",
      money: "AI 芯片单季暴涨 245% 冲向全年 1,250 亿美元预期，企业软件则以 83% 营业利润率稳稳托底现金流。",
      watch: "下季 260 亿美元 AI 收入兑现度、全公司毛利率能否守住 70%+，以及新批 200 亿美元回购能否真正缩小总股本。",
      risk: "每年发 83.3 亿美元员工股票奖金摊薄股东，大客户谷歌已分单给联发科，且账外背着约 500 亿美元客户算力租赁担保。",
    },
    en: {
      oneLiner: "The harder cloud giants try to escape Nvidia's pricing tax, the more custom AI chips and Ethernet switches they buy from Broadcom.",
      what: "A dual-engine giant designing custom AI accelerators (XPUs) and high-speed switches alongside high-margin VMware enterprise software.",
      money: "AI silicon surged +245% toward a $125B FY27E outlook, while VMware's ~83% operating margin anchors cash flow.",
      watch: "Q1's $26B AI guide, defending 70%+ blended gross margin, and whether the new $20B buyback flips share count negative.",
      risk: "$8.33B/yr SBC dilution, hyperscaler dual-sourcing (MediaTek on TPU 8i), and ~$50B in off-BS compute-lease credit guarantees.",
    },
  },
  micron: {
    zh: {
      oneLiner: "AI 服务器抢爆高带宽显存让美光赚出 87% 暴利，但记住存储芯片是强周期生意，低市盈率往往藏在周期顶峰。",
      what: "全球三大内存（DRAM）和闪存（NAND）芯片制造商之一，也是 AI 显卡必备高带宽显存（HBM）的核心供应商。",
      money: "芯片缺货涨价时毛利率能飙到 87%，但行业一旦扩产过头、价格回落，利润也会迅速收缩。",
      watch: "12 月 17 日财报后毛利率有没有拐头、351.6 亿美元回购落地节奏，以及明年 550–580 亿美元扩厂预算守不守得住。",
      risk: "明年砸近 580 亿建厂会在后年变成每年 240–280 亿美元巨额折旧，叠加长鑫存储扩产追击，且账上 320 亿客户押金不能算股东现金。",
    },
    en: {
      oneLiner: "AI servers drove Micron to an 87% gross margin peak, but in cyclical memory, a 4x P/E is often a peak-cycle warning.",
      what: "One of the world's top three DRAM and NAND memory makers and a key supplier of High-Bandwidth Memory (HBM) for AI GPUs.",
      money: "Shortages send margins soaring, but heavy fab spending creates huge fixed depreciation whenever pricing cools.",
      watch: "Q2 gross margin inflection after Dec 17 earnings, $35.16B buyback pace, and CapEx discipline around $55B–$58B.",
      risk: "Doubling CapEx locks in a $24B–$28B FY28–29E D&A cliff alongside CXMT's 350k wpm ramp, while $32B customer deposits aren't free cash.",
    },
  },
  tsmc: {
    zh: {
      oneLiner: "不管最后是英伟达、苹果还是谷歌定制芯片赢，全世界最顶级的 AI 芯片几乎全得找台积电代工。",
      what: "全球绝对垄断的纯芯片代工厂，只帮客户造芯片、永不自己设计抢生意，掌握 2 纳米与 AI 先进封装核心技术。",
      money: "2 纳米晶圆每片卖 3 万美元以上，AI 算力芯片已占 68% 收入，撑起 66% 恐怖毛利率和 41% 净资产收益率。",
      watch: "总毛利率能否死守 62% 以上、海外三座工厂拖累有没有超 4 个百分点，以及 2 纳米和先进封装月产能爬坡速度。",
      risk: "未来 5 年超八成最先进产能仍在台湾，台海地缘风险让市场永久扣掉 25%–30% 估值折价，另须防 2028 年 500 亿美元折旧下的开工率滑坡。",
    },
    en: {
      oneLiner: "Whether Nvidia, Apple, or custom AI chips win, virtually every cutting-edge chip on earth still pays TSMC's toll.",
      what: "The world's dominant pure-play foundry—never competing with clients—commanding leading 2nm silicon and CoWoS AI packaging.",
      money: "2nm wafers ($30k+) and 68% HPC mix drive a 66% gross margin and 41% ROE, funding $208B+ in projected 3-year FCF.",
      watch: "Defending ≥62% gross margin, keeping overseas fab dilution ≤4pct, and N2 / CoWoS-L capacity ramp milestones.",
      risk: "Over 80% of leading-edge capacity remains in Taiwan (pricing in a 25%–30% Strait discount), plus $50B fixed D&A if cloud demand pauses in 2028.",
    },
  },
  tencent: {
    zh: {
      oneLiner: "14.49 亿人每天离不开的微信底座：单季账面现金流暴跌纯因提前交了 860 亿算力定金，主业其实只卖 8.5 倍市盈率。",
      what: "中国最大的国民级互联网平台，手握微信、全球第一游戏矩阵、微信支付、腾讯云，以及超 9,000 亿对外投资持股。",
      money: "游戏、微信视频号广告和支付云服务三大引擎稳健印钞，剔除新 AI 投入后的主业营业利润率高达 40.2%。",
      watch: "盯紧 Q4 算力预付款是不是真降下来、单季回购何时重新接住大股东 Prosus 减持，以及办公 AI（WorkBuddy）能不能冲向 10 亿美元年化收入。",
      risk: "AI 服务器折旧拖慢利润增长、宏观消费偏弱导致广告毛利下滑，或外部地缘禁投风险升级。",
    },
    en: {
      oneLiner: "China's 1.449B-user WeChat super-app: Q3's cash-flow scare came from ¥86B in upfront GPU prepayments, leaving core ops at just 8.5x P/E.",
      what: "China's premier digital ecosystem spanning WeChat, the world's #1 evergreen games portfolio, payments, cloud, and ¥903B in external equity stakes.",
      money: "Games, low-ad-load Video Accounts ads, and FinTech/Cloud print cash at a 40.2% ex-AI core operating margin.",
      watch: "Whether Q4 compute prepayments unwind, buybacks reclaim >1x Prosus selling, and WorkBuddy pushes toward $1B ARR.",
      risk: "Rising AI server depreciation outpacing monetization, softer ad margins, or formal US investment sanctions.",
    },
  },
  alibaba: {
    zh: {
      oneLiner: "股价腰斩后等于按电商清仓价买进，几乎白送外部猛涨 64%、年化收入破百亿美元的国内第一 AI 云。",
      what: "从淘宝天猫老牌电商转型为「电商现金牛 + 全栈 AI 算力基建」的双轮科技巨头，同时持有蚂蚁集团及庞大现金家底。",
      money: "淘宝天猫和即时零售减亏扛起近四百亿单季主业利润，阿里云借企业和 AI 算力需求实现收入猛涨 +53%、利润翻倍。",
      watch: "美国芯片管制下阿里云外部增速能不能守住 30%–45%、电商广告佣金增速能否提速，以及建机房资本开支何时见顶回落。",
      risk: "电商价格战重启拖累商家广告费、AI 实验室持续百亿级烧钱，或再次出现低位增发新股稀释老股东。",
    },
    en: {
      oneLiner: "After a 51% drawdown, the market prices Alibaba for distressed retail while throwing in a >$10B ARR AI Cloud growing +64% externally.",
      what: "China's flagship e-commerce and cloud giant pivoting into full-stack AI compute, backed by Ant Group and a deep net-cash balance sheet.",
      money: "Stabilizing e-commerce funds AI R&D while Alibaba Cloud doubles profit on surging enterprise GPU demand.",
      watch: "Whether external Cloud holds 30%–45% growth under US chip rules, comparable CMR accelerates, and CapEx peaks.",
      risk: "Renewed e-commerce price wars, escalating AI Labs burn, or another dilutive low-price share placement.",
    },
  },
  roadmap2027: {
    zh: {
      oneLiner: "美债利息逼近 5% 时，别把鸡蛋全押昂贵的美股大盘——把钱装进 5 个互补的全球篮子才能稳赚。",
      what: "一份面向 2027 年一季度的全球跨市场资产配置指南，给 24 家中美日台核心公司统一打分并拼出 3 套 100% 实盘方案。",
      money: "用「不超 40% 的高增长美股 AI + 7.8 倍便宜的中港现金牛 + 抗通胀的铜油与日本五大商社」分散风险，留 10% 美元短债吃 4.15% 利息等回调。",
      watch: "10 年期美债利率是否突破 5%、台积电等 AI 硬件月度订单，以及礼来/苹果/摩根大通/美光四大好公司有没有跌进预设抄底区。",
      risk: "美债利率失控飙升同时杀伤全球股市估值，或 AI 算力资本开支突然熄火引发科技链共振回调。",
    },
    en: {
      oneLiner: "With 10Y US Treasuries near 5%, don't bet everything on pricey US index beta—spread capital across five complementary global buckets.",
      what: "A 2027 Q1 cross-market allocation playbook ranking 24 researched US, China/HK, Japan, and Taiwan leaders into three exact 100% portfolios.",
      money: "Balances capped US AI growth (≤40%) with 7.8x China/HK cash cows, copper/oil/Japan Shosha inflation hedges, and 10% 4.15% T-Bills.",
      watch: "10Y UST yields around 5%, TSMC monthly AI demand, and pullback limit triggers on Lilly, Apple, JPM, and Micron.",
      risk: "A runaway US yield spike compressing global multiples simultaneously, or an abrupt hyperscaler AI CapEx pause.",
    },
  },
  shosha: {
    zh: {
      oneLiner: "巴菲特重仓超过 10% 的五家日本「全球杂货铺」，从矿山、能源到便利店、农粮全做，但加息后强弱已经分化。",
      what: "三菱、伊藤忠、三井、丸红、住友五家日本综合商社，相当于在全球到处投资入股能源、矿产、电力和消费生意的超级控股集团。",
      money: "靠旗下全球资产赚分红和贸易差价，且美元利润换回日元吃贬值顺风；同时用赚来的钱大幅分红和回购股票（三菱总回报率高达 7.54%）。",
      watch: "盯紧美元兑日元能否稳在 150 预算线以上、日本央行加息后各家负债压力，以及丸红能否兑现低估值修复。",
      risk: "日本央行猛加息引发日元暴涨，压缩海外利润折算，且高负债商社（如住友）利息负担加重。",
    },
    en: {
      oneLiner: "Buffett's >10% Japan holdings are giant global conglomerates spanning mines, power, and food—now diverging as rates rise.",
      what: "Japan's five Sogo Shosha (Mitsubishi, Itochu, Mitsui, Marubeni, Sumitomo) invest in and trade resources, power, and consumer businesses worldwide.",
      money: "They collect global dividends and trading spreads with a weak-yen tailwind, then return cash via dividends and buybacks (Mitsubishi hits 7.54% total yield).",
      watch: "Whether USD/JPY stays above the 150 budget line, BOJ rate-hike impact on leverage, and Marubeni's value re-rating.",
      risk: "A sharp yen surge shrinking overseas profits, or higher interest costs squeezing leveraged houses like Sumitomo.",
    },
  },
  vrt: {
    zh: {
      oneLiner: "AI 芯片越强越费电、越发烫，维谛技术就是帮 AI 机房「通高压电、浇水降温」的卖水电煤龙头。",
      what: "全球领先的数据中心供电（800 伏高压直流、不间断电源）和液冷散热设备商，英伟达新一代高功耗机柜绕不开它。",
      money: "向北美云巨头卖整套供电和液冷硬件加运维服务，客户甚至提前打了 41 亿美元预付款锁产能，利润率高达 25%。",
      watch: "客户预付款（流动递延收入）有没有继续创新高、调整后营业利润率能否守住 25%，以及北美云大厂明年的建机房预算。",
      risk: "近七成收入靠美洲大厂，一旦云巨头放缓 AI 基建投资，或新收购的 UIG 整合拖累利润，股价会剧烈波动。",
    },
    en: {
      oneLiner: "As AI chips get hotter and hungrier for power, Vertiv is the utility bottleneck keeping AI data centers powered and cool.",
      what: "A global leader in data-center power delivery (800 VDC, UPS) and direct-to-chip liquid cooling for next-gen AI racks.",
      money: "Sells high-margin power/thermal systems and services to hyperscalers, who have already wired $4.12B in upfront prepayments.",
      watch: "Current deferred revenue growth, Adjusted OPM holding ~25%, and US hyperscaler CapEx budgets.",
      risk: "69% Americas concentration means any cloud CapEx pause—or UIG acquisition integration hiccups—hits the stock hard.",
    },
  },
  jpm: {
    zh: {
      oneLiner: "全球家底最厚、最抗风险的「堡垒银行」，高利率下照样狂赚 20%+ 回报，但现在股价不算打折便宜货。",
      what: "美国第一大综合银行，把个人储蓄贷款、企业投行、全球支付和 5.2 万亿美元财富管理全做成行业顶流。",
      money: "一边靠极低成本揽储（仅付 2.18% 利息）放贷吃息差，一边靠刷卡支付、投行上市和财富管理收稳健手续费。",
      watch: "存款成本有没有被迫大涨、信用卡和写字楼坏账有没有冒头，以及管理层什么时候恢复大额股票回购。",
      risk: "高利率持续太久刺破消费和商业地产信贷引发坏账，加上明年运营开支涨到 1,160 亿美元以上压制利润弹性。",
    },
    en: {
      oneLiner: "The world's strongest 'fortress bank' earning 20%+ returns at 5% yields—great business, though fairly priced today.",
      what: "America's largest universal bank, combining consumer banking, Wall Street investment banking, global payments, and $5.2T wealth management.",
      money: "Pairs low-cost deposits (2.18%) with high-yielding loans, plus fee engines in payments, trading, and asset management.",
      watch: "Deposit cost creep, credit-card and commercial real-estate defaults, and when management restarts big buybacks.",
      risk: "Higher-for-longer rates triggering a credit cycle, alongside $116B–$117B in rising operating expenses capping upside.",
    },
  },
  zijin: {
    zh: {
      oneLiner: "靠「低谷买矿 + 自家工程队省钱建矿」干成全球前四的铜金印钞机，大跌 45% 后 H 股性价比远高于 A 股。",
      what: "中国最大的跨国矿业巨头，核心挖铜、金和锂，几乎没有受盖房拖累的铁矿石，旗下海外金矿还分拆成了港股紫金黄金国际。",
      money: "矿山毛利率高达 68%，用欧美同行一半的建矿成本挖出铜和金；现在建矿大投入拐点已过，自由现金流井喷并开始高分红。",
      watch: "铜金季度产量兑现、少数股东分走的利润比例有没有稳在 21%–23%，以及 A/H 股和母子公司折价空间。",
      risk: "铜金价格同步大跌，或刚果金、哥伦比亚等海外矿区出现加税、停产等政治与安保突发事件。",
    },
    en: {
      oneLiner: "A low-cost copper-gold cash machine built on counter-cyclical M&A and in-house engineering—now much cheaper in H-shares than A-shares.",
      what: "China's premier global miner focused on copper, gold, and lithium (near-zero iron ore), with overseas gold listed separately as 02259.HK.",
      money: "Earns ~68% mine gross margins by building mines at half Western CapEx, now crossing into massive free cash flow and ~5% dividends.",
      watch: "Quarterly copper/gold output, minority-interest leakage staying near 21%–23%, and the H-share discount to A-shares.",
      risk: "A simultaneous copper-gold crash, or sudden tax hikes, royalties, and disruptions in DRC or Colombia.",
    },
  },
  h1: {
    zh: {
      oneLiner: "用大白话复盘 2026 年上半年：为什么大家总说钱流向了美股，而 A 股不同板块涨跌差这么大。",
      what: "一份半年度股市体检报告，把上半年的大盘涨跌和资金去向拆开讲清楚。",
      money: "看懂资金在追什么方向、躲什么风险，避免看着新闻盲目追高。",
      watch: "资金出海是买美股还是买全球资产，以及国内哪些行业真有业绩撑着。",
      risk: "把过去半年的涨跌直接当成下半年剧本，忽略了市场风格会随时切换。",
    },
    en: {
      oneLiner: "A plain-English checkup on the first half of 2026: where money actually flowed and why stocks split apart.",
      what: "A half-year market review separating headlines about US inflows from what moved China's indexes.",
      money: "Helps everyday readers see what drove gains and losses instead of chasing news.",
      watch: "The two layers behind overseas capital flows and which sectors have real earnings.",
      risk: "Assuming the first half's winners will automatically keep winning in the second half.",
    },
  },
  roadmap: {
    zh: {
      oneLiner: "把下半年 8 到 12 月的市场节奏拆成几步，讲清资金为什么换方向、不同板块分哪几档。",
      what: "一份面向下半年的市场观察地图，按时间节点梳理板块强弱和切换逻辑。",
      money: "不是让你照抄买股票，而是帮你分清哪些板块偏防守、哪些偏进攻。",
      watch: "8 月的三个资金切换信号有没有兑现，以及后续政策和财报季的验证。",
      risk: "市场节奏随时可能被突发宏观事件打乱，路线图只是参考而不是保证。",
    },
    en: {
      oneLiner: "A step-by-step map for August through December showing how market focus shifts across sectors.",
      what: "A second-half playbook organizing market timing and sector tiers along a clear timeline.",
      money: "Not a stock-picking tip sheet—it helps separate defensive sectors from growth bets.",
      watch: "Whether August's three rotation shifts hold through earnings and policy windows.",
      risk: "Sudden macro surprises can break any roadmap; treat it as a reference, not a forecast.",
    },
  },
  hynix: {
    zh: {
      oneLiner: "单季营收首破 104 万亿韩元、80% 营利率的 AI 显存霸主，为何股价还较年内高点腰斩近六成？",
      what: "全球高带宽显存（HBM4）头号主供，英伟达 AI 芯片最核心的内存搭档，同时做企业级高速固态硬盘。",
      money: "靠独家先进封装技术 + 牵手台积电稳拿 50%–70% 高端显存份额，顺带吃下服务器内存全行业涨价红利。",
      watch: "HBM4 营收能否在四季度如期反超上一代、100 万亿韩元分红回购真落地了多少，以及 2027 年扩产预算有没有失控。",
      risk: "2028 年全行业新厂投产撞上常规内存价格回落，以及三星在 HBM4 节点反扑抢单；买美股 SKHY 还要防 ~40% 跨市场溢价。",
    },
    en: {
      oneLiner: "The AI memory king posting KRW 104.6T quarterly revenue and 80% operating margin—yet trading nearly 60% below its peak.",
      what: "The #1 global supplier of HBM4 high-bandwidth AI memory for NVIDIA, plus enterprise SSDs for AI data centers.",
      money: "Commands 50%–70% HBM4 share via MR-MUF packaging and TSMC base-die integration while capturing server DRAM pricing surges.",
      watch: "HBM4 overtaking HBM3E in 4Q26, real execution of the KRW 100T buyback/dividend plan, and 2027 CapEx discipline.",
      risk: "2028 industry-wide fab depreciation colliding with commodity DRAM normalization, Samsung HBM4 catch-up, and ~40% SKHY ADR premium.",
    },
  },
  yangtze: {
    zh: {
      oneLiner: "中国 10 年国债跌破 1.5% 时代，垄断长江六座世界级水电站、锁死 70%+ 分红的永续印钞机还贵不贵？",
      what: "全球最大水电上市公司，手握三峡、白鹤滩、溪洛渡等六座巨型水电站，实现“一滴水发六次电”。",
      money: "上游来水免费，发电边际成本近乎为零，靠每年 600 亿经营现金流不断还债省息 + 折旧到期释放利润。",
      watch: "六座电站来水丰枯、每年财务费用降幅、资本开支是否守在 200 亿以内，以及股息率与 10 年国债的实时利差。",
      risk: "当前 23 倍市盈率贴近五年上限赔率一般；中期需防外送市场化电价下行，以及抽水蓄能资本开支过大。",
    },
    en: {
      oneLiner: "With China's 10Y bond yield at 1.50%, is this 71.8 GW hydro monopoly with a 70%+ payout floor still worth buying?",
      what: "The world's largest listed hydropower operator running six mega-dams along the Yangtze River, including Three Gorges and Baihetan.",
      money: "Near-zero marginal fuel cost generates ~CNY 60B annual operating cash flow, compounding via debt paydown and rolling depreciation roll-offs.",
      watch: "Quarterly river inflows, interest expense savings, CapEx discipline under CNY 20B/year, and dividend yield spread over 10Y CGB.",
      risk: "At 23x P/E near its 5-year ceiling, upside is modest; watch marketized power tariffs and pumped-storage CapEx creep.",
    },
  },
  fuyao: {
    zh: {
      oneLiner: "全球汽玻 >34% 绝对垄断的制造冠军：毛利率冲到 38.56% 新高却利润跌 15%，七成是汇率假摔，港股比 A 股便宜 20%！",
      what: "全球第一大汽车玻璃制造商，每三辆新车就有一辆用福耀玻璃，已在美国和欧洲建成深度本土化工厂。",
      money: "靠硅砂矿到浮法原片全链自给（成本比日法对手低 15%–25%）+ 新能源全景天幕/HUD/调光玻璃把单车价值量翻倍。",
      watch: "剔除汇兑后的主业利润增速、高附加值天幕/HUD 占比、福耀美国净利率（能否守住 10%+）及 A/H 溢价率。",
      risk: "欧美车市放缓与欧盟反倾销税率扰动；若毛利率连续两季跌破 34% 或单车升级停滞需果断减仓。",
    },
    en: {
      oneLiner: "The >34% global auto-glass monopoly hitting a record 38.56% gross margin—yet down 15% in headline profit mostly from FX noise, with H-shares 20% cheaper than A-shares.",
      what: "The world's #1 automotive glass maker supplying 1 in 3 new cars globally, with profitable local factories in the U.S. and Europe.",
      money: "Vertical integration from silica sand to float glass yields a 15%–25% cost edge, while smart panoramic roofs and HUD glass double value per vehicle.",
      watch: "Ex-FX core profit growth, high-value glass mix (+8pct YoY), Fuyao America's >10% net margin, and A/H share discount.",
      risk: "Auto demand slowdown in Europe/U.S., EU anti-dumping tariffs, or gross margin falling below 34%.",
    },
  },
  innolight: {
    zh: {
      oneLiner: "高位跌 68% 后仅 13.8 倍市盈率，1.6T 硅光霸主靠 46.39% 毛利率与 453 亿自由净现金证伪“纸面富贵”。",
      what: "全球第一大 AI 数据中心高速光模块供应商（A+H 两地上市），1.6T 硅光自研率领先，海外营收占比达 94.8%。",
      money: "9M26 营收 695.47 亿（+178.1%）、归母净利 222.38 亿（+211.8%），Q3 单季经营现金流猛拉至 62.08 亿，净现比修复至 72%。",
      watch: "1.6T 硅光出货与毛利率能否守住 42%+、北美云厂 2027 年资本开支指引，以及 20–40 亿第二轮护盘回购进度。",
      risk: "CPO 共封装光学加速替代可插拔模块、北美云厂砍单，以及少数股东损益占比升至 7.71% 与子公司回购义务。",
    },
    en: {
      oneLiner: "Down 68% from peak to just 13.8x 27E P/E, the 1.6T silicon-photonics leader backs its 46.39% gross margin with RMB 45.3B free net cash.",
      what: "The world's #1 AI data-center optical transceiver maker (dual-listed A+H), with 94.8% overseas revenue and industry-leading 1.6T silicon photonics.",
      money: "9M26 revenue jumped +178.1% to RMB 69.55B and net profit +211.8% to RMB 22.24B, with Q3 OCF rebounding to RMB 6.21B.",
      watch: "1.6T silicon photonics margin holding >42%, US hyperscaler 2027 CapEx guidance, and the RMB 2–4B share buyback execution.",
      risk: "Faster-than-expected CPO optical disruption, hyperscaler CapEx cuts, and rising minority-interest leakage (7.71%).",
    },
  },
  cmb: {
    zh: {
      oneLiner: "0.93% 超低存款成本与 18.71 万亿零售家底托起 4.89% 股息率，穿透信用卡不良暗雷后买 A 弃 H。",
      what: "中国零售银行绝对旗舰（A+H 两地上市），手握 18.71 万亿零售 AUM 与近 50% 活期存款占比。",
      money: "Q3 净息差稳守 1.82% 首次走平、存款成本压破 1% 至 0.93%，26E 前瞻股息率 4.89%（超 10 年国债 +3.39 个百分点）。",
      watch: "信用卡新生成不良（占全行 61.8%）何时见顶回落、拨备覆盖率能否稳在 380%+，以及财富管理手续费持续复苏。",
      risk: "居民消费与就业偏弱导致信用卡不良继续抬升，压制零售利润占比跌破 50% 并吞噬拨备安全垫。",
    },
    en: {
      oneLiner: "A 0.93% deposit cost moat and RMB 18.71T retail AUM support a 4.89% dividend yield—buy A-shares over H-shares while watching credit-card NPLs.",
      what: "China's premier retail bank (dual-listed A+H) with RMB 18.71T retail AUM and ~50% demand-deposit share.",
      money: "Q3 NIM stabilized flat at 1.82% as deposit costs fell to 0.93%, funding a 35% payout and 4.89% forward dividend yield.",
      watch: "Credit-card NPL formation (61.8% of total new NPLs) peaking, provision coverage holding >380%, and wealth fee recovery.",
      risk: "Prolonged household income weakness driving higher retail credit losses and eroding the 389% provision buffer.",
    },
  },
  mindray: {
    zh: {
      oneLiner: "国际占比首破 53% + 国内 Q3 环比转正，剔除 9 亿汇兑假摔后核心净利其实涨了 6.29%。",
      what: "中国医疗器械绝对龙头，横跨监护仪、体外诊断（IVD）、医学影像，并控股电生理龙头惠泰医疗。",
      money: "9M26 汇率中性净利 +6.29%、经营现金流大涨 +14.08% 至 82.97 亿，绝对零银行借款，账上躺着 198.6 亿现金。",
      watch: "欧美高端医院突破与国际业务双位数增速、国内招投标环比回暖持续性，以及港股二次上市稀释幅度。",
      risk: "港股二次发行稀释 5%–8% 股本、国内 IVD 集采降价超预期，或欧美医疗预算收紧拖累海外增速。",
    },
    en: {
      oneLiner: "Overseas mix crossed 53% and China turned positive QoQ—strip out ~RMB 900M FX noise and core profit actually grew +6.29%.",
      what: "China's #1 medical device leader across patient monitoring, IVD diagnostics, imaging, and APT Medical electrophysiology.",
      money: "9M26 FX-neutral net profit rose +6.29% with OCF up +14.08% to RMB 8.30B, backed by RMB 19.86B cash and zero bank debt.",
      watch: "Double-digit overseas hospital expansion, sustained domestic tender recovery, and potential HK secondary listing dilution.",
      risk: "5%–8% equity dilution from a Hong Kong listing, steeper domestic IVD VBP price cuts, or slower overseas hospital CapEx.",
    },
  },
  naura: {
    zh: {
      oneLiner: "65 倍表观市盈率背后藏着 118 倍真实估值：穿透 29% 研发资本化与 Q3 增速骤降至 1.31%。",
      what: "中国最大半导体设备平台型龙头，覆盖刻蚀、薄膜沉积、清洗、热处理等核心晶圆厂制造设备。",
      money: "9M26 营收 314.67 亿（+15.26%）、严口径净现金 56.64 亿，但研发资本化 15.76 亿 + 其他收益 10.39 亿虚增了表观利润。",
      watch: "单季营收增速能否摆脱 +1.31% 失速重回 20%+、研发资本化率能否压回 15% 以下，以及国产晶圆厂新一轮招标。",
      risk: "软资产占净资产 49.3% 面临未来摊销反噬，若国产扩产节奏不及预期，百倍真实估值存在剧烈杀估值风险。",
    },
    en: {
      oneLiner: "A 65x headline P/E hides a 118x real economic multiple—look past 29% R&D capitalization and Q3's abrupt slowdown to +1.31%.",
      what: "China's largest semiconductor equipment platform spanning etch, deposition, cleaning, and thermal tools.",
      money: "9M26 revenue rose +15.26% to RMB 31.47B with RMB 5.66B strict net cash, but RMB 1.58B capitalized R&D and RMB 1.04B subsidies inflated headline earnings.",
      watch: "Quarterly revenue re-accelerating above 20%, R&D capitalization dropping below 15%, and domestic fab CapEx orders.",
      risk: "Soft assets at 49.3% of equity create future amortization drag; any fab-order pause risks sharp multiple compression.",
    },
  },
  nongfu: {
    zh: {
      oneLiner: "东方树叶以 48.8% 利润率撑起半壁江山，但扣掉 8 月实付 111 亿股息后净现金缩水，现价 28 倍已对齐可口可乐。",
      what: "中国软饮绝对龙头，手握 17 大天然水源地与东方树叶、茶π、尖叫、NFC 果汁等国民大单品。",
      money: "26H1 营收 297.18 亿（+16.0%）、毛利率 60.9% / 净利率 29.9%，茶饮料贡献 51.6% 分部利润。",
      watch: "茶饮料增速能否守住 15%+、包装水盈利何时恢复至 2023 年巅峰，以及电解质水 2027 夏季复购率。",
      risk: "无糖茶大瓶化与竞品围剿拉低 48.8% 利润率，或包装水长期停留在低价心智。",
    },
    en: {
      oneLiner: "Oriental Leaf's 48.8% margin carries over half of profits, but at 28x P/E matching Coca-Cola, upside is capped.",
      what: "China's premier beverage giant owning 17 natural water sources and blockbuster unsweetened tea brand Oriental Leaf.",
      money: "26H1 revenue grew +16.0% to RMB 29.72B with a 60.9% gross margin and 29.9% net margin; tea generates 51.6% of segment profit.",
      watch: "Tea growth holding >15%, bottled-water margin recovery, and electrolyte drink repeat purchases in summer 2027.",
      risk: "Large-bottle pricing dilution in unsweetened tea, prolonged bottled-water discounting, and founder-linked PR risk.",
    },
  },
  shenhua: {
    zh: {
      oneLiner: "千亿重组后从净现金转为 897 亿严苛净债，A 股比 H 股贵出 40.6%——算完红利税，坚决买 H 弃 A。",
      what: "全球罕见的煤+电+路+港+航+煤化工六位一体能源巨头，拥有 157.5 元/吨地板级自产煤成本与自有运煤铁路。",
      money: "9M26 营收 2,960 亿、自由现金流 +455 亿，但煤电互吞 79% 煤炭增量，铁路（112 亿利润）与煤化工才是压舱石。",
      watch: "2027 年 3 月年报每股分红能否守住 ¥2.01（股本已扩 +10.1%）、自产煤成本 180 元红线及 10 年国债收益率。",
      risk: "为偿还 620 亿短期并购贷将派息率压回 65% 下限，或宏观再通胀推高长债利率刺破 A 股红利抱团。",
    },
    en: {
      oneLiner: "A RMB 133.6B acquisition flipped Shenhua into RMB 89.7B strict net debt, while A-shares trade 40.6% above H-shares—buy H, skip A.",
      what: "China's integrated coal, power, rail, port, shipping, and coal-chemical titan with a RMB 157.5/t mining cost floor.",
      money: "9M26 generated RMB 45.5B FCF, with owned railways (RMB 11.2B profit) and coal chemicals cushioning power-segment margin compression.",
      watch: "FY26 dividend holding RMB 2.01/share after +10.1% share dilution, mining cost staying <RMB 180/t, and China 10Y bond yields.",
      risk: "Cutting payout back to the 65% floor to pay down M&A debt, or rising bond yields deflating crowded A-share dividend multiples.",
    },
  },
  trip: {
    zh: {
      oneLiner: "51.8 亿反垄断罚单砸出 -46% 错杀：扣完浮存金仍剩 418 亿自由净现金，主业仅售 8.2 倍 + 出海狂飙 50%。",
      what: "中国中高端酒旅绝对龙头，连接 170 万家住宿与 680 家航司，海外平台 Trip.com 正在亚太高速扩张。",
      money: "9M26 毛利率仍稳守 80.2%（Q3 81.1%），9 个月暴力缩股 -5.72%，还有 30 亿美元回购弹药托底。",
      watch: "2027 下半年反垄断高基数出清后国内增速拐点、Trip.com 维持 35%+ 高增，以及 2027 年 6 月可转债现金回售。",
      risk: "国内高星酒店抽佣永久性下滑导致毛利率破 77%，或第三方 AI Agent 截流自有 App 直客订单。",
    },
    en: {
      oneLiner: "A RMB 5.18B antitrust fine sparked a 46% selloff—leaving RMB 41.8B free net cash, an 8.2x core multiple, and +50% overseas Trip.com growth.",
      what: "China's dominant high-end OTA connecting 1.7M hotels and 680+ airlines, scaling internationally via Trip.com.",
      money: "Q3 gross margin held 81.1% while aggressive buybacks shrank basic shares -5.72% in 9 months with ~$3B authorization left.",
      watch: "Domestic growth inflection in 2H27 as SAMR comps clear, Trip.com >35% expansion, and June 2027 CB put settlement.",
      risk: "Permanent domestic take-rate erosion pushing gross margin below 77%, or AI agents disintermediating direct app bookings.",
    },
  },
  keyence: {
    zh: {
      oneLiner: "不建一座工厂却做到 85.7% 毛利率、55.5% 营利率，唯一扣分项是 3.2 万亿现金只分 26% 且零回购。",
      what: "全球工业传感器与机器视觉绝对霸主，100% 顾问式全球直销 + 全部外包代工的极致轻资产印钞机。",
      money: "1H FY27 营收 +34.9%、净利 +49.4%，核心经营 ROIC 超 105%，账上零负债且握有 2.915 万亿日元自由净现金。",
      watch: "2027 年 4 月年报是否历史首次宣布股票回购或提息、毛利率守住 81.5%，以及日元汇率波动。",
      risk: "55.5% 营利率处于 AI 产线与弱日元共振峰，日元暴力升值至 135–140 或扩产放缓将带来盈利回落。",
    },
    en: {
      oneLiner: "Zero factories yet 85.7% gross margin and 55.5% operating margin—held back only by hoarding JPY 3.2T cash with zero buybacks.",
      what: "The global machine-vision and industrial sensor leader built on a fabless model and 100% consultative direct sales.",
      money: "1H FY27 revenue jumped +34.9% and net profit +49.4% with >105% operating ROIC and JPY 2.915T strict excess cash.",
      watch: "FY27 annual report for a potential inaugural buyback or payout hike, gross margin >81.5%, and USD/JPY moves.",
      risk: "Peak 55.5% OPM reverting if AI factory CapEx cools or the yen strengthens sharply toward 135–140.",
    },
  },
  nintendo: {
    zh: {
      oneLiner: "Switch 2 提价换利润且数字占比首破 60.7%，扣除 1.54 万亿自由净现金后核心市盈率仅 20.1 倍。",
      what: "全球唯一拥有封闭主机生态、顶级第一方 IP 与电影乐园全闭环的娱乐平台，Switch 2 上市 16 个月累计卖 2,635 万台。",
      money: "从低毛利硬件切换至 85% 毛利数字软件收割期：1H FY27 净利已完成全年指引 71.3%，IP 电影收入暴涨 87.9%。",
      watch: "2027 年 2 月圣诞季硬件销量（生死线 1,400 万台）、数字占比守住 60% 以上，以及全年派息上修幅度。",
      risk: "9 月欧美提价反噬假日季需求、内存涨价冲破 1,000 亿预算，或日元升破 135 吞噬海外汇兑收益。",
    },
    en: {
      oneLiner: "Switch 2 price hikes protect margins as digital mix tops 60.7%, leaving ex-cash core P/E at just 20.1x.",
      what: "The only global entertainment platform uniting closed consoles, first-party IP, and film/theme-park flywheels.",
      money: "Shifting into 85%-margin digital software harvest: 1H FY27 hit 71.3% of full-year profit guidance while IP revenue jumped +87.9%.",
      watch: "Feb 2027 holiday Switch 2 unit sales (≥14M floor), digital share >60%, and potential full-year dividend hike.",
      risk: "Price-hike demand elasticity, memory costs breaching the ¥100B buffer, or USD/JPY strengthening below 135.",
    },
  },
  shinetsu: {
    zh: {
      oneLiner: "高位跌 29.5% 砸出黄金坑：同行亏损它赚 37.89% 营利率，18 个月回购 6,500 亿，扣现金仅 17.8 倍。",
      what: "全球 300mm 半导体硅片与美国页岩气低成本 PVC（Shintech）双料第一的化工材料霸主。",
      money: "1H FY27 电子材料营利暴增 28%、PVC 单季环比猛弹 47.7%，叠加 4.8%+ 股息回购综合回报。",
      watch: "2027 年 1 月上修全年指引、4 月是否接续新一轮 2,000 亿+ 回购，以及电子材料营利率守住 32% 以上。",
      risk: "300mm 硅片长协松动、北美高利率拉长 PVC 低迷期，或 34 亿美元美国扩产挤占年度回购。",
    },
    en: {
      oneLiner: "Down 29.5% from peak to 17.8x ex-cash core P/E while earning 37.89% electronic-materials OPM and buying back ¥650B in 18 months.",
      what: "Global #1 in both 300mm semiconductor silicon wafers and lowest-cost US shale-gas PVC (Shintech).",
      money: "Electronic materials OP surged +28% while rival SUMCO posted losses; PVC rebounded +47.7% QoQ with >4.8% total shareholder yield.",
      watch: "Jan 2027 guidance raise, April 2027 buyback renewal, and electronic-materials OPM holding >32%.",
      risk: "300mm wafer LTA softness, prolonged US housing drag on PVC, or $3.4B US CapEx crowding out buybacks.",
    },
  },
  sambio: {
    zh: {
      oneLiner: "剥离 Bioepis + 18 亿美元吞并瑞士多肽龙头 PolyPeptide，44.4% 营利率无敌但暴涨后暂不追高。",
      what: "全球产能第一（84.5 万升）的 100% 纯生物制药 CDMO 龙头，手握 120 亿美元在手需求订单。",
      money: "9M 2026 纯 CDMO 营利率高达 44.4%，并借助 PolyPeptide 切入 GLP-1 减肥药多肽赛道，打通韩美欧三地布局。",
      watch: "2027 年 1 月 19 日年报首次披露并表 PolyPeptide 指引、5 号厂商业化爬坡与合并营利率守住 35% 以上。",
      risk: "市值 579 亿美元已追平瑞士 Lonza，2027 年并表折旧稀释利润率且现价赔率仅 0.76:1，另须防韩元升破 1,200。",
    },
    en: {
      oneLiner: "Pure-play biologics CDMO leader at 44.4% OPM plus a $1.8B GLP-1 peptide acquisition—great franchise, but wait for a pullback.",
      what: "Global #1 biologics CDMO by capacity (845kL) with a $12B demand-based backlog post-Bioepis spin-off.",
      money: "Delivered 44.4% 9M operating margin and bought Swiss peptide leader PolyPeptide to build a Korea-US-EU multi-modal platform.",
      watch: "Jan 19, 2027 earnings for first consolidated PolyPeptide guidance, Plant 5 commercial ramp, and OPM >35%.",
      risk: "At $57.9B market cap matching Lonza, 2027 consolidation/depreciation dilutes margins (0.76:1 risk-reward) alongside KRW strength.",
    },
  },
  ge: {
    zh: {
      oneLiner: "全球每 4 次起降有 3 次靠它发动、手握 1,700 亿美元后市场积压，唯一缺点是 43.7 倍太贵等回调。",
      what: "全球商业航空与国防推进绝对霸主（含 CFM 合资公司），商用服务后市场营业利润率高达 27.9%。",
      money: "老一代 CFM56 退役率低于 2% 叠加新一代 LEAP 大修爆发，全年自由现金流上修至 89–92 亿美元。",
      watch: "2027 年 1 月底 FY27 自由现金流破百亿指引、CPP 热端铸件收购交割与商用服务增速守住 10%+。",
      risk: "43.7 倍高估值零容错，波音 777X 交付延期或 GE9X 新机负毛利拖累易引发 20%+ 杀估值回调。",
    },
    en: {
      oneLiner: "Powers 3 in 4 commercial flights with a $170B+ services backlog—unmatched monopoly, but 43.7x P/E leaves no margin of safety.",
      what: "Pure-play commercial aviation and defense jet-engine monopoly (including CFM), earning 27.9% commercial OPM.",
      money: "CFM56 retirements <2% plus surging LEAP shop visits lift FY26E FCF guidance to $8.9B–$9.2B.",
      watch: "Late-Jan 2027 FY27 FCF >$10B guide, CPP precision-castings closing, and commercial services growth >10%.",
      risk: "Priced for perfection at 43.7x P/E; any GE9X margin drag, quality recall, or traffic slowdown risks a 20%+ multiple reset.",
    },
  },
  linde: {
    zh: {
      oneLiner: "披着化工外衣的 AI 特气基础设施：美洲营利率冲上 35.1%，近 100% 现金流返还股东的类债券复利机器。",
      what: "全球工业气体市占超 30% 绝对霸主，靠 15–20 年照付不议长协与 200 英里管网密度垄断穿越周期。",
      money: "Q3 全球提价 +3%、在手 110 亿美元积压（79 亿长期供气合同）锁定 10.5% EPS 稳健复利，净负债仅 1.6 倍 EBITDA。",
      watch: "2027 年 2 月 FY27 指引（$19.50–$20.00）、集团营利率站上 30%，以及全球提价涨幅守住 1% 以上。",
      risk: "欧洲去工业化导致核心大客户关厂、提价能力钝化，或资本开支纪律松懈押注无长协绿氢。",
    },
    en: {
      oneLiner: "A bond-like industrial-gas compounder with 35.1% Americas OPM, $11B backlog, and nearly 100% FCF returned to shareholders.",
      what: "Global #1 industrial gas leader (>30% share) backed by 15–20 year take-or-pay contracts and dense regional pipelines.",
      money: "+3% global pricing, AI fab specialty gases, and steady buybacks drive ~10.5% annual EPS compounding at just 1.6x net debt/EBITDA.",
      watch: "Feb 2027 FY27 EPS guidance ($19.50–$20.00), group OPM crossing 30%, and global price attainment holding >1%.",
      risk: "European industrial shutdowns eroding pipeline density, pricing softening, or speculative uncontracted green-hydrogen CapEx.",
    },
  },
  synopsys: {
    zh: {
      oneLiner: "100 倍表观市盈率纯属并购摊销假象：还原后仅 21.6 倍（硬扣 SBC 27.6 倍），一年暴降 39% 净负债。",
      what: "全球第一芯片设计软件（EDA）龙头，并购 Ansys 后成为唯一打通“芯片到整机物理仿真”的软件霸主。",
      money: "FY26 自由现金流翻倍至 30.36 亿美元、积压飙至 140 亿，营收比 Cadence 大 70% 市值却几乎相同。",
      watch: "2027 年 3 月 Q1 财报验证 44% 营利率、净负债跌破 50 亿美元重启回购，以及 AgentEngineer 商业化。",
      risk: "美国对华 EDA/IP 出口管制升级至一刀切禁令（冲击 12%–15% 营收），或有机 EDA 增速跌破 8%。",
    },
    en: {
      oneLiner: "The 100x GAAP P/E is an acquisition-amortization mirage—true FY27E P/E is just 21.6x (27.6x incl. SBC) as net debt plunged 39% in one year.",
      what: "Global #1 chip-design EDA leader united with physics-simulation giant Ansys into a silicon-to-systems software monopoly.",
      money: "FY26 FCF doubled to $3.04B with a record $14B backlog, trading near Cadence's market cap despite 70% larger revenue.",
      watch: "March 2027 Q1 print confirming 44% OPM, net debt falling below $5B to restart buybacks, and AgentEngineer adoption.",
      risk: "Stricter US EDA/IP export bans to China (12%–15% revenue exposure) or organic EDA growth slipping below 8%.",
    },
  },
  isrg: {
    zh: {
      oneLiner: "da Vinci 5 换代引爆 41.7% 营利率，管理层在 $377 均价罕见砸 29.4 亿美元抄底自家股票。",
      what: "全球软组织手术机器人市占超 80% 绝对霸主，装机破 1.2 万台，耗材+租赁+服务经常性收入高达 84%。",
      money: "Q3 装机 546 台（dV5 暴增 31%）、国际手术量 +20%，零负债坐拥 68 亿现金，扣现金核心市盈率 31.1 倍。",
      watch: "2027 年 1 月底 FY27 手术量指引（守住 13%–15%）、dV5 欧亚获批铺货，以及单台耗材收入稳在 $1,860 以上。",
      risk: "反垄断和解后第三方翻新器械侵蚀耗材、美敦力/强生抢占美国普外科新装机，或中欧集采压价。",
    },
    en: {
      oneLiner: "The da Vinci 5 upgrade cycle drove 41.7% OPM while management spent $2.94B buying back stock at ~$377.",
      what: "Global >80% monopoly in soft-tissue surgical robotics with 12,094 da Vinci systems and 84% recurring revenue.",
      money: "Q3 placed 546 systems (315 dV5) with +20% international procedures, zero debt, and $6.8B cash (31.1x ex-cash core P/E).",
      watch: "Late-Jan 2027 procedure growth guide (13%–15%), dV5 Europe/Asia clearances, and $1,860/procedure I&A revenue holding firm.",
      risk: "Third-party remanufactured instruments eroding I&A revenue post-settlement, or Medtronic/J&J gaining US general-surgery share.",
    },
  },
  spgi: {
    zh: {
      oneLiner: "主动剥离 Capital IQ 终端回归 71.9% 指数收费站，云巨头 AI 发债潮隐形最大收税官，回购翻倍破 70 亿。",
      what: "垄断全球债券信用评级、标普 500 指数授权与普氏能源基准三大特许收费站的金融基础设施巨头。",
      money: "Q3 调整后营利率 53.5%、指数业务 71.9% 且续约 Cboe 至 2051 年，严口径净负债仅 1.2 倍 EBITDA。",
      watch: "2027 年 2 月年报公布 Capital IQ 分拆方案、Cboe 新分成条款生效与云巨头 AI 发债潮延续度。",
      risk: "全球信用市场冻结导致评级发债锐减、美股深熊打压 6.5 万亿 ETF 规模，或分拆估值不及预期。",
    },
    en: {
      oneLiner: "Spinning off Capital IQ to refocus on 71.9%-margin indices and ratings—the quiet toll collector on hyperscaler AI bond issuance.",
      what: "Global financial infrastructure leader owning credit ratings, S&P Dow Jones Indices, and Platts commodity benchmarks.",
      money: "53.5% Adj OPM (71.9% in Indices), Cboe extended to 2051, and >$7B doubled FY26 buybacks at just 1.2x net debt/EBITDA.",
      watch: "Feb 2027 Capital IQ spin-off update, Cboe renewal uplift from Q1 2027, and corporate refinancing wall.",
      risk: "Credit freeze cutting billed issuance, a deep equity bear market shrinking $6.5T ETF AUM, or messy spin-off execution.",
    },
  },
  costco: {
    zh: {
      oneLiner: "零售史上最伟大会员复利神兽：商品毛利封顶 11.23% 换来 92.4% 续费率，但 48.1 倍透支三年空间。",
      what: "全球会员制仓储零售绝对霸主，拥有 8,460 万付费会员，会员费贡献集团 48.4% 营业利润。",
      money: "Q1 FY27 同店大增 11.0%、核心内生 EPS 增 13.6%，扣 133.1 亿特别股息后真实净现金仍余 28.6 亿美元。",
      watch: "每月首周同店客流与数字化销售、美加续费率守住 90% 红线，以及能否回调至 $780–$850 击球区。",
      risk: "48.1 倍信仰估值遇轻微逆风即面临 20%+ 均值回归（赔率仅 0.12:1），另须防山姆会员店数字化分流。",
    },
    en: {
      oneLiner: "Retail's greatest membership compounder—11.23% capped merchandise margin and 92.4% renewals—but 48.1x P/E prices in three years ahead.",
      what: "Global warehouse-club leader with 84.6M paid households where membership fees generate 48.4% of operating profit.",
      money: "Q1 FY27 comps rose +11.0% with +13.6% core EPS growth and +$2.86B post-special-dividend net cash.",
      watch: "Monthly comp traffic and digital sales, US/Canada renewals holding >90%, and a pullback toward $780–$850.",
      risk: "Sharp multiple reversion from 48.1x P/E (0.12:1 risk-reward) if comps slow, plus Sam's Club digital competition.",
    },
  },
  booking: {
    zh: {
      oneLiner: "47% EBITDA 利润率 + 年缩股 7.5% 却仅卖 15.8 倍，比爱彼迎便宜一半以上的超级现金牛。",
      what: "全球欧美及跨国在线旅游（OTA）绝对霸主，掌控数百万家欧洲及全球独立单体酒店与非标民宿供给网。",
      money: "Q3 调整后 EPS 暴增 17%、TTM 自由现金流 92 亿美元，手握 124 亿剩余回购弹药支撑超 7.5% 综合股东回报。",
      watch: "2027 年 2 月底 FY27 间夜指引重回 5%–7%、营销费率守住 5.8% 以内，以及直客占比稳在 50% 以上。",
      risk: "AI Agent 推高流量获客成本、欧盟 DMA 取消价格一致性条款侵蚀佣金，或欧美旅游陷入深度衰退。",
    },
    en: {
      oneLiner: "47% EBITDA margin and -7.5% annual share shrinkage at just 15.8x P/E—less than half Airbnb's multiple.",
      what: "Global OTA leader (Booking.com, Agoda, Priceline) anchored in millions of independent European and global hotels.",
      money: "Q3 Adj EPS jumped +17% with $9.2B TTM FCF and $12.4B buyback authorization driving >7.5% total shareholder yield.",
      watch: "Late-Feb 2027 FY27 room-night guide (5%–7%), marketing spend staying <5.8% of gross bookings, and direct mix >50%.",
      risk: "AI agents inflating traffic acquisition costs, EU DMA take-rate pressure, or a prolonged European travel downturn.",
    },
  },
  asml: {
    zh: {
      oneLiner: "提前 4 年兑现 2030 营收目标却暴跌 32%：24 倍抄底全球唯一 EUV 光刻机绝对垄断者。",
      what: "全球唯一能造极紫外（EUV / High-NA EUV）光刻机的芯片设备绝对霸主，没有第二家替代者。",
      money: "Q3 营收 116.6 亿欧元（+55.2%）、毛利率 57.5%、剔除 Mistral AI 浮盈后核心净利仍暴涨 109.5%。",
      watch: "2027 年 1 月底 2027 指引、新增净订单（Net Bookings）节奏，以及扣除 93 亿欧元客户预付款后的真实净现金。",
      risk: "对华 DUV 出口与维保限制升级、台积电/三星/英特尔资本开支周期放缓，或 High-NA 交付延期。",
    },
    en: {
      oneLiner: "Hit its 2030 revenue target four years early yet fell 32%—buy the world's sole EUV lithography monopoly at 24.2x FY27E.",
      what: "The world's sole supplier of EUV and High-NA EUV lithography machines essential for leading-edge AI chips.",
      money: "Q3 revenue surged +55.2% to €11.66B at 57.5% gross margin, with core net income up +109.5% ex-Mistral AI gains.",
      watch: "Late-Jan 2027 guidance, quarterly net bookings cadence, and strict net cash after deducting €9.3B customer prepayments.",
      risk: "Tighter China DUV/service export curbs, foundry CapEx pauses at TSMC/Samsung/Intel, or High-NA ramp delays.",
    },
  },
  gev: {
    zh: {
      oneLiner: "手握 1,970 亿美元积压订单的 AI 电力之王，穿透 11.9 倍表观现金流幻觉后静待 $700–$780 击球。",
      what: "从通用电气分拆出的重型燃气轮机（122 GW 积压）与高压电网设备全球霸主，直接卡位 AI 算力供电瓶颈。",
      money: "Q3 订单暴增 96% 至 290 亿、调整后 EBITDA 率跳升至 15.4%，但全年 160–170 亿 FCF 含超百亿槽位预付款浮存金。",
      watch: "2027 年 1 月底燃机交期与电价指引、海上风电亏损收口进度，以及翻倍至 200 亿美元的股票回购执行。",
      risk: "剔除预付款后常态 FCF 估值仍有 33–36 倍，若北美数据中心并网放缓或预付款逆转，估值弹性承压。",
    },
    en: {
      oneLiner: "AI power king with a $197B backlog—look past the 11.9x headline FCF illusion (>$10B prepayments) and wait for $700–$780.",
      what: "Global leader in heavy gas turbines (122 GW backlog) and high-voltage grid gear powering AI data centers.",
      money: "Q3 orders surged +96% to $29B with 15.4% Adj EBITDA margin, though $16–17B FY26 FCF includes >$10B slot prepayments.",
      watch: "Late-Jan 2027 turbine pricing/lead-time guide, offshore-wind loss wrap-up, and execution of the doubled $20B buyback.",
      risk: "Normalized ex-prepayment FCF still trades at 33–36x; any data-center grid delay or prepayment unwind hits multiples.",
    },
  },
  amphenol: {
    zh: {
      oneLiner: "AI 高速互连引爆 65% 营收狂飙与 30% 创纪录利润率，20 年 30 倍并购机器静待 $65–$72 回撤。",
      what: "全球高速铜缆/背板连接器与传感器霸主，以 200+ 极度去中心化事业部与精准并购（康普等）闻名。",
      money: "Q3 营收 102 亿美元（有机 +37%）、调整后营利率冲破 30%，净负债仅 1.0 倍 EBITDA 并新批 40 亿美元回购。",
      watch: "康普（CommScope）51 亿美元并购整合协同、30% 高利润率可持续性，以及铜缆与 CPO 光互连演进边界。",
      risk: "利润率显著高于 20%–22% 历史中枢，若 AI 机柜互连增速放缓，23.6 倍前瞻估值面临均值回归。",
    },
    en: {
      oneLiner: "AI high-speed interconnects sparked +65% revenue growth and a record 30% margin—wait for a $65–$72 pullback.",
      what: "Global leader in high-speed connectors and sensors built on 200+ decentralized units and disciplined M&A.",
      money: "Q3 revenue hit $10.2B (+37% organic) at ~30% Non-GAAP OPM with 1.0x net debt/EBITDA and a new $4B buyback.",
      watch: "CommScope ($5.1B) integration synergies, defending 30% OPM vs 20%–22% history, and copper-to-optical transition pace.",
      risk: "Margin normalization if AI rack interconnect growth cools from peak levels.",
    },
  },
  advantest: {
    zh: {
      oneLiner: "54% 营业利润率的 AI 芯片测试霸主暴跌 35%：剔除 570 亿投资浮盈后 25.3 倍左侧掘金。",
      what: "全球 AI GPU 与 HBM4 芯片测试机台绝对霸主，单颗先进 AI 芯片复杂度翻倍直接拉长测试机台时长。",
      money: "上半财年营收 8,452 亿日元（+60.5%）、Q2 营利率冲上 55.9%，严口径净现金超 3,700 亿日元。",
      watch: "2027 年 1 月底 Q3 业绩验证 1.86 万亿全年指引、3,524 亿高存货周转，以及英伟达 Rubin 测试机订单。",
      risk: "高存货叠加周期顶部高利润率，若 AI 芯片测试需求阶段性消化或泰瑞达（TER）抢单，盈利弹性大。",
    },
    en: {
      oneLiner: "Down 35% despite a 54% operating margin—buy the AI GPU and HBM4 chip-testing leader at 25.3x FY27E core P/E.",
      what: "Global #1 supplier of automated test equipment (ATE) for AI GPUs and HBM4 memory.",
      money: "1H revenue rose +60.5% to ¥845.2B at 54.0% OPM (Q2 55.9%), with ¥370B+ strict net cash ex-¥57B revaluation gain.",
      watch: "Late-Jan 2027 Q3 print vs ¥1.86T FY26 guide, ¥352.4B inventory turnover, and Rubin-gen tester orders.",
      risk: "High inventory and peak margins expose earnings if AI chip testing demand pauses or Teradyne gains share.",
    },
  },
  crowdstrike: {
    zh: {
      oneLiner: "439 亿全股吞并 Zscaler 打造全栈网安帝国，但 41 倍 ARR / 145 倍 FCF 泡沫严重坚决不追高。",
      what: "全球终端与云网络安全领军平台（Falcon），通过 439 亿美元全股收购 Zscaler 打造零信任全栈霸主。",
      money: "Q3 ARR 达 62.6 亿（+27% 连续五季加速）、净新增 ARR 4.19 亿（+58%），但备考市值高达 3,240 亿美元。",
      watch: "Zscaler 整合进度、扣除高额股权激励后的真实自由现金流，以及能否回调至 $170–$200 合理区间。",
      risk: "41 倍 ARR 与超 200 倍扣 SBC 自由现金流估值零容错，任何增速放缓或并购摩擦都可能引发腰斩级回调。",
    },
    en: {
      oneLiner: "$43.9B all-stock Zscaler buyout builds a cyber empire, but 41x ARR / 145x FCF is a severe bubble—do not chase.",
      what: "Global cybersecurity platform leader (Falcon) merging with Zscaler to unite endpoint and zero-trust network security.",
      money: "Q3 ARR hit $6.26B (+27%, 5th straight acceleration), yet pro-forma ~$324B market cap implies >200x ex-SBC FCF.",
      watch: "Zscaler integration execution, ex-SBC free cash flow conversion, and a pullback toward $170–$200.",
      risk: "Zero margin of safety at 41x ARR; any integration hiccup or growth deceleration risks severe multiple compression.",
    },
  },
  meta: {
    zh: {
      oneLiner: "AI 广告单价暴涨 14% 却把自由现金流烧成负值：重资产蜕变下的 22 倍博弈，静待 $590–$650 买区。",
      what: "全球最大社交广告帝国（Facebook / Instagram / WhatsApp），正砸千亿级资本开支转型重资产 AI 算力巨头。",
      money: "Q3 营收 646 亿美元（+26.1%）、员工裁减 15%、剔除 98.9 亿和解费核心营利率 35.4%，但 349 亿单季 CapEx 令 FCF 转负。",
      watch: "2027 年初资本开支指引是否见顶、净债务 296.4 亿美元扩张节奏，以及 Reality Labs 百亿亏损边界。",
      risk: "资本开支失控把轻资产印钞机变成重折旧机器，若广告增速回落将同时遭遇利润率与估值双杀。",
    },
    en: {
      oneLiner: "AI lifted ad pricing +14% while $34.9B Q3 CapEx turned FCF negative—wait for $590–$650 amid its heavy-asset pivot.",
      what: "Global social-ad leader (Facebook, Instagram, WhatsApp) spending heavily to build frontier AI compute infrastructure.",
      money: "Q3 revenue rose +26.1% to $64.6B with 35.4% core OPM (ex-$9.89B settlement), but CapEx flipped FCF to -$2.12B and net debt to -$29.6B.",
      watch: "Early-2027 CapEx ceiling, net-debt trajectory, and Reality Labs loss containment.",
      risk: "Runaway AI depreciation compressing margins if ad-pricing momentum cools.",
    },
  },
  csu: {
    zh: {
      oneLiner: "被 AI 恐慌错杀 21.5%：19.5 倍抄底全球垂直软件并购百倍复利机，有机正增长证伪颠覆论。",
      what: "全球最传奇的垂直行业软件（VMS）永续小额并购平台，旗下掌握数百家极高粘性的行业刚需软件公司。",
      money: "Q3 营收 35 亿美元（+19%、有机增速 +2%–4% 证伪 AI 替代）、单季自由现金流 6.98 亿（为 GAAP 净利 3.3 倍）。",
      watch: "年度并购资本投放规模、有机维护费零流失率，以及 AI 编程工具反而帮旗下软件降本增效的利润率拐点。",
      risk: "百亿体量下资本再投资回报率（ROIIC）自然衰减，或极端 AI 颠覆冲击小众垂直软件护城河。",
    },
    en: {
      oneLiner: "Unfairly sold off 21.5% on AI fears—buy the legendary vertical-software serial acquirer at ~19.5x FY27E EV/FCFA2S.",
      what: "The world's premier vertical market software (VMS) permanent-capital compounder owning hundreds of sticky niche apps.",
      money: "Q3 revenue grew +19% to US$3.5B (+2%–4% organic, refuting AI disruption) with US$698M FCF (3.3x GAAP net income).",
      watch: "Annual M&A capital deployment pace, zero-churn maintenance retention, and AI-driven R&D margin expansion.",
      risk: "Gradual ROIIC moderation at larger scale, or AI eroding niche software switching costs.",
    },
  },
  wanhua: {
    zh: {
      oneLiner: "前三季归母净利暴增 71% 仅卖 10.3 倍，穿透 1,343 亿有息债迷雾后左侧逢低配置。",
      what: "全球聚氨酯（MDI 份额超 30% 全球第一）与精细化工成本霸主，手握烟台/宁波/福建一体化化工帝国。",
      money: "9M 2026 归母净利 156.58 亿（+71%，扣非纯度 97.9%），但有息负债飙至 1,343 亿（严口径净债 878.6 亿）压制分红与估值。",
      watch: "2027 年 3–4 月年报资本开支是否见顶、有息负债 1,500 亿红线、分红率能否提至 40%+ 及 MDI 价差。",
      risk: "重资本扩张不止吞噬自由现金流、石化与电池材料转固后持续亏损拖累 ROE，或全球需求衰退。",
    },
    en: {
      oneLiner: "Net profit surged +71% yet trades at 10.3x P/E—accumulate on dips while watching RMB 134.3B interest-bearing debt.",
      what: "Global #1 MDI producer (>30% share) and lowest-cost integrated polyurethane and fine-chemical titan.",
      money: "9M26 net profit jumped +71% to RMB 15.66B (97.9% core purity), but RMB 87.9B strict net debt caps its 2.05% yield and multiple.",
      watch: "FY26 annual report for CapEx peaking, debt staying below RMB 150B, payout rising >40%, and MDI spreads.",
      risk: "Unchecked CapEx draining FCF, petrochemical/battery-material depreciation drag, or a global manufacturing downturn.",
    },
  },
  sailun: {
    zh: {
      oneLiner: "天然胶暴涨压低 Q3 利润砸出 24% 黄金坑：9.6 倍抄底液体黄金 + 四大海外基地轮胎霸主。",
      what: "中国轮胎出海绝对龙头，凭独家“液体黄金”技术与越/柬/印/墨四大海外基地规避欧美双反关税。",
      money: "9M 2026 营收逆势大增 11.96% 至 308.85 亿、扣非纯度 95.7%，2027E 盈利修复至 43 亿对应仅 9.6 倍市盈率。",
      watch: "天然橡胶期货高位回落节奏、2027 年 4 月一季报毛利环比反转，以及印尼/墨西哥基地与 63 寸巨胎放量。",
      risk: "美国对东南亚/墨西哥同步加征极端高关税，或橡胶长期高位导致提价受阻、毛利率连破 20%。",
    },
    en: {
      oneLiner: "Rubber-price spikes drove a 24% pullback to 9.6x FY27E P/E—buy China's global tire leader with four overseas plants.",
      what: "China's #1 overseas tire champion combining proprietary Liquid Gold tech with Vietnam, Cambodia, Indonesia, and Mexico hubs.",
      money: "9M26 revenue grew +11.96% to RMB 30.89B (95.7% core purity); FY27E rebound to RMB 4.3B implies just 9.6x P/E.",
      watch: "Natural rubber price easing, Q1 2027 gross margin inflection, and Indonesia/Mexico/giant-OTR tire ramp.",
      risk: "Sweeping >35% US tariffs across all four overseas hubs, or prolonged rubber inflation pushing gross margin below 20%.",
    },
  },
  yangnong: {
    zh: {
      oneLiner: "零负债钢铁堡垒暴跌 38.6% 至 1.79 倍市净率：扣现 12.2 倍抄底全球菊酯原药霸主。",
      what: "全球拟除虫菊酯杀虫剂原药绝对龙头，背靠先正达集团，辽宁葫芦岛百亿级新基地正步入放量期。",
      money: "9M 2026 归母净利 10.56 亿企稳转正，负债率仅 34.7%、有息债仅 2 亿、严口径净现金 16.04 亿。",
      watch: "2027 年春耕联苯菊酯/功夫菊酯原药报价拐头、葫芦岛一期跨越折旧盈亏点，以及先正达定制订单落地。",
      risk: "全球农化去库证伪、印度原药厂低价倾销抢占欧美份额，或新基地环保与产能爬坡受阻。",
    },
    en: {
      oneLiner: "A near-zero-debt fortress down 38.6% to 1.79x P/B—buy the global pyrethroid leader at 12.2x ex-cash FY27E P/E.",
      what: "Global #1 pyrethroid insecticide producer backed by Syngenta, scaling a new multi-billion Huludao chemical base.",
      money: "9M26 net profit stabilized at RMB 1.06B with 34.7% debt ratio, only RMB 200M interest-bearing debt, and RMB 1.60B net cash.",
      watch: "Spring 2027 agrochemical restocking quotes, Huludao Phase 1 turning profitable past depreciation, and Syngenta orders.",
      risk: "Extended agrochemical destocking, Indian generic dumping, or Huludao ramp/environmental delays.",
    },
  },
  boe: {
    zh: {
      oneLiner: "腰斩 56% 遇 Q3 近 10 亿亏损砸出 1.16 倍市净率情绪底：322 亿经营现金流与 LCD 折旧拐点博弈。",
      what: "中国 LCD 双寡头之一，掌控全球超 70% 电视面板产能，同时推进成都 630 亿 8.6 代 AMOLED 产线。",
      money: "旧高世代 LCD 折旧已过 2025 峰值转下行，9M 2026 经营现金流高达 322.12 亿，但短期受存储涨价与金融浮亏冲击。",
      watch: "2027 年 2 月 72% 控产能否稳住 3 月面板报价、4 月年报折旧降幅与 8.6 代 OLED 资本开支纪律。",
      risk: "寡头按需生产同盟破裂、存储芯片长期暴涨扼杀电视/手机出货，或 8.6 代 OLED 陷入长期亏损折旧黑洞。",
    },
    en: {
      oneLiner: "Down 56% to 1.16x P/B after a Q3 loss—a speculative bottom play on RMB 32.2B OCF and peaking LCD depreciation.",
      what: "Global LCD display giant (>70% China duopoly share in TV panels) building a RMB 63B Gen-8.6 AMOLED fab.",
      money: "Legacy LCD depreciation peaked in 2025, supporting RMB 32.2B 9M OCF despite Q3 memory-cost and fair-value hits.",
      watch: "72% Feb utilization cuts holding March panel prices, FY26 depreciation decline, and Gen-8.6 OLED CapEx discipline.",
      risk: "Panel-maker utilization discipline breaking, prolonged memory inflation hurting TV/phone demand, or OLED losses.",
    },
  },
  hikvision: {
    zh: {
      oneLiner: "扣非净利狂飙 41.5% 创五年新高 + 应收账款逆势大降 14.5 亿，AIoT 高息现金牛全面反转。",
      what: "全球物联感知与安防绝对霸主，正凭观澜大模型与机器人、汽车电子、热成像创新业务跃迁为 AIoT 龙头。",
      money: "9M 2026 营收 +12.6%、归母 +38.55%（纯度 98.3%），应收压降至 283.66 亿，前瞻股息率冲向 3.8%–4.2%。",
      watch: "2027 年 2 月业绩快报破 180 亿、4 月年报分红提振与应收继续瘦身，以及机器人/汽车电子盈利释放。",
      risk: "地方财政回款再度恶化令应收反弹破 330 亿、国内安防重启价格战，或欧美二次制裁波及非美新兴市场。",
    },
    en: {
      oneLiner: "Core net profit surged +41.5% to a 5-year high while receivables shrank RMB 1.45B—a high-yield AIoT turnaround.",
      what: "Global #1 AIoT and security-sensing leader expanding via Guanlan AI models, robotics, automotive electronics, and thermal imaging.",
      money: "9M26 revenue rose +12.6% and net profit +38.55% (98.3% core purity) with a ~3.8%–4.2% forward dividend yield.",
      watch: "Feb 2027 preliminary earnings (>RMB 18B), April dividend hike, continued receivable reduction, and innovation-unit profits.",
      risk: "Receivables rebounding past RMB 33B, renewed domestic price wars, or secondary sanctions hitting emerging markets.",
    },
  },
  sany: {
    zh: {
      oneLiner: "应收猛砍 29% 重回 158 亿净现金 + 承诺 2027 分红 ≥50%，穿透 12.8 亿扣非差后左侧布局。",
      what: "中国工程机械绝对龙头，熬过国内地产低谷后海外高毛利占比超 60%，借电动化与性价比对标卡特彼勒。",
      money: "9M 2026 营收 +18.6%、毛利率 27.99%、应收骤降 72.58 亿，但归母 80 亿含 12.8 亿非经常收益须扣水分估值。",
      watch: "2027 年春季挖机内外销增速、4 月年报扣非净利增速反超表观，以及 2027 年 12% ROE 与 50% 分红兑现。",
      risk: "海外增速骤降至个位数、新兴市场汇率动荡、国内重演零首付价格战，或 50% 分红承诺落空。",
    },
    en: {
      oneLiner: "Receivables plunged 29% back to RMB 15.8B net cash with a ≥50% FY27 payout pledge—buy while watching the RMB 1.28B non-core gap.",
      what: "China's #1 construction machinery giant with >60% overseas high-margin revenue challenging Caterpillar via electrification.",
      money: "9M26 revenue rose +18.6% at 27.99% gross margin with RMB 15.8B net cash, though core profit (RMB 6.72B) trailed headline (RMB 8.00B).",
      watch: "Spring 2027 excavator sales, core profit outgrowing headline in April's report, and 12% ROE / ≥50% payout execution.",
      risk: "Overseas growth stalling, EM currency shocks, renewed zero-down-payment price wars, or missed dividend commitments.",
    },
  },
  nvda: {
    zh: {
      oneLiner: "十号季报零重述排掉造假尾险，但六千三百六十亿美元表外承诺与担保让它告别二十五倍旧估值。",
      what: "全球人工智能算力总引擎，靠显卡芯片、高速互联网络和软件生态垄断大模型训练与数据中心升级。",
      money: "最新一季营收首破一千亿美元，营业利润率近六成七，且主动把员工股权激励算进真实成本。",
      watch: "下季毛利率七十一点五的阶段谷底能否稳住、应收账款回收天数，以及小云厂信用违约风险。",
      risk: "毛利率连续两季跌破六成九、下游客户违约触发千亿美元担保代偿，或云巨头大幅削减资本开支。",
    },
    en: {
      oneLiner: "Zero-restatement 10-Q clears fraud risk at 9.6x FY28E, but $636B in off-BS obligations ends the old 25x multiple.",
      what: "The global AI compute backbone dominating frontier training via GPUs, NVLink/Spectrum-X networking, and CUDA.",
      money: "Q3 FY27 revenue cleared $115.84B at 66.9% GAAP OPM, with SBC kept inside Non-GAAP for top earnings quality.",
      watch: "Whether Q4's 71.5% gross margin holds as the trough, A/R DSO (64 days), and Neocloud credit health.",
      risk: "Gross margin breaking below 69% for two quarters, customer defaults triggering $118B guarantees, or hyperscaler CapEx cuts.",
    },
  },
  amd: {
    zh: {
      oneLiner: "用三点二亿股权证换来大云厂十二吉瓦订单是破壁阳谋，但估值必须按全稀释股本并扣股权激励重算。",
      what: "全球第二大人工智能通用算力与服务器处理器巨头，是云巨头用来制衡英伟达定价权的刚性备选。",
      money: "靠数据中心处理器和新一代大显存加速卡放量拉动盈利，同时靠递延税对冲早期利润波动。",
      watch: "大客户订单落地节奏、下一代机架实际出货良率，以及按近二十亿全权证股本计算的真实每股盈利。",
      risk: "大客户采购慢于预期、软件生态追赶受阻，或高估值叠加权证稀释压制股价弹性。",
    },
    en: {
      oneLiner: "Trading 320M warrants for 12 GW of hyperscaler orders breaks CUDA's monopoly—price it on 1.995B diluted shares.",
      what: "The #2 AI GPU and server CPU challenger serving as hyperscalers' essential counterweight to NVIDIA pricing power.",
      money: "Data Center CPU share gains and memory-rich AI accelerators drive operating leverage alongside R&D scale.",
      watch: "Helios/MI455X rack ramp milestones, actual hyperscaler deployment cadence, and post-warrant, post-SBC EPS.",
      risk: "Slower ROCm adoption, delayed rack volume, or multiple compression once full 320M warrant dilution is priced in.",
    },
  },
  amazon: {
    zh: {
      oneLiner: "账面自由现金流转负是两千多亿美元工业建厂砸出来的，底层握着近五千八百亿云订单和两千多亿影子家底。",
      what: "全球云计算霸主加北美电商与零售广告巨头，正把赚来的零售现金全速砸进人工智能数据中心。",
      money: "云业务与高毛利站内广告是核心印钞机，零售靠仓配规模效应压低成本、持续扩大营业利润。",
      watch: "云业务未履约订单转化为收入的斜率、资本开支见顶拐点，以及自研训练芯片的降本进度。",
      risk: "四千六百多亿美元广义债租包袱在需求放缓时反噬利润率，或大模型投资股权大幅缩水。",
    },
    en: {
      oneLiner: "Negative headline FCF masks a $220B industrial buildout backed by $578B AWS RPO and a $230B Anthropic cushion.",
      what: "The global cloud leader paired with North America's dominant e-commerce logistics network and retail ad engine.",
      money: "AWS cloud and high-margin retail ads drive core profit while regionalized fulfillment lifts retail operating margins.",
      watch: "AWS backlog conversion pace, CapEx intensity peaking, and custom Trainium silicon cost savings.",
      risk: "$465.8B in broad debt and lease obligations biting if AI demand slows, or sharp markdowns in strategic AI stakes.",
    },
  },
  microsoft: {
    zh: {
      oneLiner: "剥掉股权浮盈后核心市盈率回落至二十二点六倍，但须穿透大客户占云收入三成与三千六百亿美元表外租赁冰山。",
      what: "全球企业级办公软件与云端基础设施霸主，深度绑定企业日常工作流与人工智能助手商业化。",
      money: "办公软件与身份安全守住六成高利润底座，云业务单季暴涨近五成拉动增长，营业利润率近五成。",
      watch: "云业务剔除单一最大客户后的真实内生增速、按用量收费转型进度，以及折旧对毛利率的拖累幅度。",
      risk: "核心人工智能大客户商业化失速、巨额数据中心租赁折旧持续压低毛利率，或企业软件按人头收费承压。",
    },
    en: {
      oneLiner: "Core FY27E P/E sits at 22.6x ex-equity gains, yet 30.1% OpenAI Azure share and $364.6B off-BS leases demand discipline.",
      what: "The enterprise software and cloud titan anchoring global corporate workflows across Microsoft 365 and Azure.",
      money: "Productivity software and identity security deliver ~60% OPM while Azure (+48.2% YoY) powers top-line scale.",
      watch: "Non-OpenAI Azure RPO growth, Copilot/Agent usage-based monetization, and depreciation drag on cloud gross margin.",
      risk: "OpenAI revenue shortfall, heavy data-center lease depreciation compressing margins, or seat-based SaaS erosion.",
    },
  },
  visa: {
    zh: {
      oneLiner: "含股权激励营利率高达六成七、稳定币已被招安并网，但近二十九倍市盈率叠加返点攀升让门票偏贵。",
      what: "全球最大的银行卡与数字支付清算网络，像跨国高速公路收费站一样从每笔刷卡和跨境消费抽成。",
      money: "几乎零库存轻资产，靠支付量、跨境消费与增值服务收费，年营收大增一成五并真金白银缩股超过三个百分点。",
      watch: "给发卡行的客户返点占比是否突破三成、跨境支付增速，以及美国司法部借记卡反垄断案进展。",
      risk: "大客户续约推高返点压缩利润率、商户诉讼拨备长期化，或实时账户直连支付分流借记卡份额。",
    },
    en: {
      oneLiner: "67.5% post-SBC OPM and stablecoins absorbed into its rails—great tollbooth, yet pricey at 28.8x FY27E P/E.",
      what: "The world's largest payment network collecting a small toll on global card, cross-border, and digital transactions.",
      money: "Asset-light scale drove +15% FY26 net revenue, 57.8% ROIC, and -3.24% net share shrinkage via buybacks.",
      watch: "Client incentives nearing 30% of gross revenue, cross-border volume growth, and DOJ debit antitrust rulings.",
      risk: "Incentive creep during renewal years, recurring litigation payouts, or A2A/real-time rails eroding debit fees.",
    },
  },
  hkex: {
    zh: {
      oneLiner: "港股唯一官方交易与清算收费站，穿透两千八百亿受限押金后，二十二倍半市盈率已落入十年下沿。",
      what: "香港股票、衍生品与伦敦金属交易所的唯一制度性垄断运营方，靠成交量、新股上市与清算抽佣。",
      money: "轻资产高杠杆，息税折旧摊销前利润率高达八成，九成高派息率叠加近四个点股息率。",
      watch: "港股日均成交额中枢、南向资金与新股募资热度，以及保证金降费对净投资收益的拖累斜率。",
      risk: "港股成交长期萎缩、利率下行叠加上调返还比例压缩保证金利息，或伦敦金属交易所法律索赔升级。",
    },
    en: {
      oneLiner: "Hong Kong's sole equity and LME clearing monopoly trading near its 10-year P/E floor at 22.5x with a 3.91% yield.",
      what: "The statutory monopoly operating Hong Kong's stock, derivatives, Stock Connect, and LME metals clearing markets.",
      money: "80.5% EBITDA margin on cash-equity, Connect (+33%), IPO (+57%), and LME fees with a 90% dividend payout.",
      watch: "Hong Kong average daily turnover (ADT), IPO fundraising pipeline, and margin-fund NII fee cuts through 2029.",
      risk: "Prolonged equity turnover slump, falling interest rates shrinking margin income, or adverse LME antitrust rulings.",
    },
  },
  intel: {
    zh: {
      oneLiner: "个人电脑与服务器设计主业仍在印钞，成败全看国家资本托底下先进代工工艺能否止血并拿下外部大单。",
      what: "同时设计芯片又自己建晶圆厂的老牌美国半导体巨头，正试图转型为台积电之外的西方先进代工备胎。",
      money: "设计业务贡献正向现金流，但巨额晶圆厂折旧与良率爬坡把合并利润拖进亏损泥潭。",
      watch: "最新一代先进工艺的外部大客户量产交付、先进封装代工订单，以及合资晶圆厂少数股东分流。",
      risk: "外部大客户迟迟不放量导致代工持续失血、服务器份额继续被对手蚕食，或现金流被迫再度融资稀释。",
    },
    en: {
      oneLiner: "Core PC and server design still prints cash, but the turnaround hinges on 18A/14A foundry winning external scale.",
      what: "America's legacy integrated chipmaker rebuilding itself into a Western leading-edge foundry alternative to TSMC.",
      money: "Product design generates solid operating cash, currently masked by heavy foundry depreciation and yield ramp losses.",
      watch: "18A/14A external customer tape-outs, EMIB-T advanced packaging wins, and SCIP joint-venture minority leakage.",
      risk: "Foundry losses persisting without anchor customers, further x86 server share loss, or fresh balance-sheet dilution.",
    },
  },
  catl: {
    zh: {
      oneLiner: "十一倍市盈率买全球动力与储能电池绝对霸主，穿透单季现金流波动与双税迷雾后优选低折价的 A 股。",
      what: "全球市占率第一的动力电池与储能电池龙头，靠极致规模、研发迭代和全链条成本控制统治行业。",
      money: "靠单位瓦时超额毛利赚取稳健自由现金流，叠加欧洲建厂、北美技术授权与二百至四百亿注销回购。",
      watch: "海外高毛利订单占比、储能电芯出货增速、碳酸锂价格波动，以及 A 股相对港股的折价变化。",
      risk: "国内车企价格战向上游传导挤压单位盈利、欧美关税与地缘壁垒升级，或新技术路线颠覆现有产能。",
    },
    en: {
      oneLiner: "Global EV and storage battery leader at 11x earnings—Buy A / Avoid H for a 6.5%–7.5% shareholder return.",
      what: "The world's #1 EV and grid-storage battery maker anchored by scale, chemistry leadership, and cost discipline.",
      money: "Superior profit-per-Wh across EV and ESS batteries funds overseas plants, US LRS licensing, and ¥20–40B buybacks.",
      watch: "Overseas mix expansion, grid-storage shipment growth, lithium cost swings, and the A/H valuation spread.",
      risk: "Automaker price wars squeezing per-Wh margins, tougher Western tariffs/policy blocks, or disruptive cell chemistries.",
    },
  },
  cnooc: {
    zh: {
      oneLiner: "不到七倍常态市盈率的深海低成本印钞机，扣清一千二百亿弃置义务后优选港股吃近七个点高股息。",
      what: "中国最大的海上原油与天然气开采巨头，拥有全球油企里极低的桶油完全成本和持续增长的储量。",
      money: "桶油完全成本低至三十美元以下，只要国际油价维持中枢就能稳定吐出巨额自由现金流并高比例分红。",
      watch: "桶油完全成本控制、圭亚那与南海产量增速、布伦特油价中枢，以及港股相对 A 股的深度折价。",
      risk: "国际油价长期跌破六十美元、单季资产减值反复，或海外资源国税费政策调整。",
    },
    en: {
      oneLiner: "Low-cost deepwater cash machine at 6.6x normal P/E—deduct full ARO and Buy H / Avoid A for a 6.9% yield.",
      what: "China's premier offshore oil and gas producer with industry-leading lifting costs and steady reserve growth.",
      money: "Sub-$30/bbl all-in costs generate massive FCF and high dividends across normal Brent oil cycles.",
      watch: "All-in cost per barrel, Guyana and South China Sea output growth, Brent pricing, and the H-share discount.",
      risk: "Brent crude slumping below $60/bbl, recurring impairment charges, or windfall tax and fiscal-term shifts abroad.",
    },
  },
  wuxi: {
    zh: {
      oneLiner: "三季营收已超去年全年且毛利率飙破五成四，基本面烈火烹油却正面撞上美国生物安全法案地缘靴子。",
      what: "全球药物研发与生产外包一体化龙头，从早期分子发现到商业化生产全链条帮全球药企卖水。",
      money: "靠三千八百多个分子漏斗与减重多肽、口服小分子放量赚取五成以上高毛利与充沛现金流。",
      watch: "美国生物安全法案最终落地的受限名单与豁免缓冲期、在手订单增速，以及真实股本稀释与汇兑损益。",
      risk: "美国客户被迫加速脱钩转单至海外对手、法案严厉程度超预期，或港股增发摊薄每股收益。",
    },
    en: {
      oneLiner: "9M revenue beat all of FY25 at 54.2% gross margin, colliding head-on with US BIOSECURE geopolitical risk.",
      what: "A global integrated CRDMO helping biopharma companies discover, develop, and manufacture small-molecule and peptide drugs.",
      money: "A 3,863-molecule funnel plus surging GLP-1 peptide demand drive >54% gross margins and strong cash conversion.",
      watch: "Final BIOSECURE Act implementation/grandfathering rules, backlog growth, and share-count/FX adjustments.",
      risk: "Accelerated US customer defection to Western/Korean CDMOs, harsher-than-expected sanctions, or equity dilution.",
    },
  },
  luxshare: {
    zh: {
      oneLiner: "不只是苹果代工之王，正借人工智能高速铜缆与德国莱尼汽车线束双引擎完成制造跃迁，港股折价两成更划算。",
      what: "中国精密制造龙头，从消费电子声学与整机组装切入数据中心高速互连和全球汽车线束一级供应商。",
      money: "靠极致的制造良率与大客户深度绑定赚取规模利润，同时靠并购整合打开高毛利通信与汽车新曲线。",
      watch: "人工智能高速铜缆与光互连出货进度、千亿短期债务与自由现金流改善，以及三成联营表外利润质量。",
      risk: "大客户砍单或关税冲击、并购整合不及预期、现金流持续承压，或短期债务滚续成本上升。",
    },
    en: {
      oneLiner: "Beyond the Apple chain: AI high-speed copper and Leoni auto wiring drive the next leg—cheaper via the 20% H-share discount.",
      what: "China's precision manufacturing leader expanding from Apple assembly into AI interconnect and Tier-1 auto harnesses.",
      money: "High-yield scale in consumer electronics funds M&A and R&D into higher-margin datacenter copper and auto modules.",
      watch: "AI copper/interconnect ramp, ¥102B short-term debt and FCF recovery, and quality of 30% associate profits.",
      risk: "Apple order cuts or tariff shocks, Leoni integration drag, negative FCF persistence, or refinancing pressure.",
    },
  },
  baijiu: {
    zh: {
      oneLiner: "低利率时代白酒是红利防御端，但必须避开后视镜高股息陷阱，只严选全国化势能最稳的头部酒企。",
      what: "以山西汾酒与行业七强为样本的 A 股白酒严选指南，帮你在去库存周期里分清真成长与伪红利。",
      money: "靠品牌溢价与预收账款先款后货赚取高毛利现金流，但不同价格带在经济周期里分化极大。",
      watch: "批价与渠道库存去化、合同负债变化、真实经营现金流，以及消费税后移改革的落地节奏。",
      risk: "商务宴请需求长期疲软导致批价倒挂、渠道压货透支业绩，或消费税改革直接挤压酒企毛利。",
    },
    en: {
      oneLiner: "In a 1.55% bond-yield world, baijiu is dividend defense—dodge rearview yield traps and stick to Moutai and Fenjiu.",
      what: "An A-share baijiu stress test across seven leaders, spotlighting Shanxi Fenjiu's all-price-tier national moat.",
      money: "Brand pricing power and upfront dealer prepayments produce high-margin cash, though tiers diverge sharply in downturns.",
      watch: "Wholesale bottle prices, channel inventory clearing, contract liabilities, and consumption-tax reform timing.",
      risk: "Weak banquet demand causing price inversion, channel stuffing masking earnings decay, or adverse tax shifts.",
    },
  },
  "us-h2": {
    zh: {
      oneLiner: "芯片板块急跌三成七不是人工智能泡沫破灭，而是五厘美债压力下的中期出清，标普估值已回到五年均值下方。",
      what: "复盘美股下半年剧烈回调的跨板块地图，拆解利率、算力资本开支与筹码出清五层见底信号。",
      money: "用大盘估值水位、十年美债收益率和信贷利差，判断何时该从防御切换回左侧分批布局优质科技龙头。",
      watch: "十年美债收益率能否回落至四点五厘下方、云巨头新一年资本开支指引，以及高收益债信用利差。",
      risk: "通胀粘性迫使利率长期停在五厘上方、云巨头集体削减算力开支，或私募信贷市场爆发连锁违约。",
    },
    en: {
      oneLiner: "SOX's -37% drop is a 5%-yield mid-cycle reset, not an AI bust—SPX at 17.5x sits below its 19.7x 5-year average.",
      what: "A cross-sector post-mortem of H2 2026's US equity drawdown and a five-signal checklist for calling the AI bottom.",
      money: "Pairs index valuation, 10-year Treasury yields, and credit spreads to time the shift from defense back into quality tech.",
      watch: "10Y Treasury yield cooling below 4.5%, 2027 hyperscaler CapEx guidance, and high-yield/private-credit spreads.",
      risk: "Sticky inflation keeping yields above 5%, synchronized hyperscaler CapEx cuts, or private-credit contagion.",
    },
  },
};

export function plainCardOf(bookId: string, locale: Locale): PlainCard | null {
  const card = plainCards[bookId];
  if (!card) return null;
  if (locale === "ja" || locale === "ko") {
    return card[locale] ?? plainCardsI18n[bookId]?.[locale] ?? card.en ?? card.zh;
  }
  return card[locale] ?? (locale === "zh" ? card.zh : card.en) ?? card.zh;
}
