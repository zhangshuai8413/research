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
      oneLiner: "茅台在全行业暴跌时靠 i茅台直营把中间商厚利收了回来，眼下是一只 3.5%+ 高股息的稳健现金牛。",
      what: "中国最头部的高端白酒龙头，2026 年直销占比首破 56%，把过去留给经销商的差价直接收进利润表。",
      money: "毛利率近 90%，2025 分红 650 亿、2026 中期再派 320 亿，账上广义现金超 2,000 亿。",
      watch: "飞天批价能不能稳在 1,650 元以上、i茅台直营转化率，以及 2027 年新三年分红规划。",
      risk: "核心饮酒人群收缩、消费税改革后移，而海外占比仍仅 1.25% 短期难扛估值。",
    },
    en: {
      oneLiner: "Moutai beat a sector rout by reclaiming distributor margins via iMoutai, acting as a 3.5%+ yield cash cow.",
      what: "China's premier luxury liquor maker, lifting direct sales past 56% in 2026 to capture middleman profit.",
      money: "Near-90% gross margins, RMB 65B FY25 dividends + record RMB 32B 2026 interim payout, RMB 206B cash pool.",
      watch: "Feitian wholesale staying above RMB 1,650, iMoutai conversion, and the 2027–2029 dividend renewal.",
      risk: "Shrinking core drinking cohorts, retail excise tax reform, and overseas still just 1.25% of sales.",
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
};

export function plainCardOf(bookId: string, locale: Locale): PlainCard | null {
  const card = plainCards[bookId];
  if (!card) return null;
  return card[locale] ?? (locale === "zh" ? card.zh : card.en) ?? card.zh;
}
