import type { Book } from "../types";

export const moutaiBook: Book = {
  id: "moutai",
  shelf: "company",
  updated: "2026-12-30",
  frame: {
    zh: {
      title: "开篇振聋发聩的一问：到底什么是真价值？",
      points: [
        "2026 年最扎心的对比（给股民发钱 vs. 向股民抽血）：年中全网嘲笑茅台“老了”，疯抢光模块和半导体；结果热门科技股一冲上高点就忙着增发、赴港抽血融资几百亿、高管排队减持，下半年暴跌四到七成把散户埋在山顶；而大盘跌近两成的寒冬里，被嫌弃的茅台连涨带分红逆势赚了近两成！",
        "拿走 22 亿，还回 4,000 多亿——这就是投资的唯一本质：茅台上市 25 年只向市场拿过一次 22 亿，此后零增发、零配股、零圈钱，反手往股东卡里打了超 4,000 亿真金白银（回报约 180 倍）！买股票不是买击鼓传花的筹码，而是看这家公司活着到底是往你兜里塞钱，还是变着花样从你兜里掏钱。",
        "凭什么它不用伸手要钱？因为微生物不用升级芯片，还握着“唯一破戒权”：芯片和光模块赚的钱全得砸去买明年就贬值的新机器；茅台一瓶成本不到 60 元、老酒越放越贵，结婚、看老岳父、办满月开了它，连平时滴酒不沾的人都会好奇抿两口！",
      ],
    },
    en: {
      title: "The Ultimate Question: What Is Real Investing Value?",
      points: [
        "2026's brutal lesson (paying shareholders vs. bleeding them): mid-year crowds mocked Moutai to chase optical modules and chips—right before high-flying tech giants raised tens of billions in peak-price share offerings and crashed 40%–68%, while Moutai quietly delivered ~18% positive total return in a ~20% down market.",
        "Raised RMB 2.2B once, paid back RMB 400B+ in cash (~180x): in 25 years since its 2001 IPO, Moutai has done ZERO secondary share offerings or convertibles while wiring over RMB 400B in dividends. Real investing comes down to one test: does a business put cash into your pocket, or reach into your pocket to fund endless CapEx?",
        "Why it never begs for capital: tech factories must rebuild every 18 months, whereas Moutai brews for under RMB 60, aging liquor appreciates, and opening a bottle at weddings or family milestones carries a mystique that makes even non-drinkers take a sip.",
      ],
    },
  },
  zh: {
    title: "贵州茅台：只拿 22 亿、分红四千亿，什么才是真价值？",
    stance: "上市 25 年零圈钱 · 跑赢大盘与芯片光模块 · 连不喝酒的人见了都抿两口",
    blurb: "2026 年给所有股民上了一堂血泪课：A 股大盘跌近两成，年中疯炒的光模块和半导体一边高位抽血融资几百亿、一边暴跌腰斩把散户套死；反倒是被嫌弃的茅台上市 25 年从不再融资一分钱，累计分红破 4,000 亿（是当年募资的约 180 倍），今年照样连涨带分红稳稳赢麻！外层大白话喊透投资本质，精确财报数据点击折叠区按需查看。",
  },
  en: {
    title: "Kweichow Moutai: RMB 2.2B Raised vs. 400B+ Paid Out—What Real Value Looks Like",
    stance: "Zero Dilution in 25 Years · Crushed High-Beta Tech in 2026 · ~79% Cash Payout",
    blurb: "2026's starkest contrast: high-flying optical module and chip stocks raised billions at peak prices before plunging up to 68%, while Moutai—zero secondary fundraising in 25 years and RMB 400B+ in cumulative dividends—posted double-digit gains. Plain-language truth up front; click drawers for exact accounting schedules.",
  },
  chapters: [
    {
      id: "snapshot",
      released: true,
      layout: "thesis",
      source: "贵州茅台上市以来融资分红统计、2026 三季报、12 月中期分红公告及 2026 全年行情复盘",
      zh: {
        title: "开篇呐喊：芯片光模块高位抽血坑惨人，什么才是投资的真价值？",
        stance: "上市只拿 22 亿、分红超 4,000 亿 · 往你兜里塞真钱的才叫资产，向你伸手要钱的只是筹码",
        summary:
          "2026 年底算总账，A 股大盘跌了近两成，年中被吹上天的光模块和半导体从高点暴跌四到七成，唯独被嘲笑“老了”的茅台连涨带分红逆势赚了近两成！这场大反转撕开了投资最赤裸的本质：所有不能变成现金分给股东、反而要不断向股民抽血融资买新机器的“高增长”，最后都是散户买单的纸面富贵。",
        points: [
          {
            judge: "震撼铁证：上市 25 年零再融资、分红破 4,000 亿 vs. 科技股高位抽血几百亿",
            contrast: {
              left: "分红是融资约 180 倍",
              leftLabel: "茅台只拿 22 亿 · 累计分红破 4,000 亿",
              right: "高位抽血 + 暴跌",
              rightLabel: "热门光模块/芯片趁高点融资几百亿后腰斩",
            },
            anchor: "茅台自 2001 年上市拿过一次 22 亿后，25 年来零增发、零配股、零发债圈钱，光最近一年半就往股东卡里打了近千亿现金；反观不少热门光模块和半导体公司，账面利润写得热闹，股价一到山顶就忙着融资几百亿扩产或大股东减持，赚的钱全变成明年贬值的旧设备。",
            so: "检验真假价值就这一把尺子：它活着到底是每年给你发钱养家，还是隔三差五伸手掏空你的钱包？",
          },
          {
            judge: "为什么它不用伸手要钱？成本不到 60 元，把黄牛和大商的肥肉收了回来",
            contrast: {
              left: "翻 3.6 倍",
              leftLabel: "「i茅台」官方直卖大爆发",
              right: "多赚 270 元",
              rightLabel: "每把 1 瓶批发酒改由自己直卖",
            },
            anchor: "芯片厂每隔一年半就得砸几百亿换新产线，不投就出局；茅台的微生物不用升级换代，今年把过半的酒搬上官方 App 现款现卖，没花几个钱就把过去被中间商赚走的厚利收了回来，在白酒同行利润腰斩时唯一逆势正增长。",
            so: "不用烧钱买新机器、赚 100 块能拿近 80 块分给你，这就是顶级商业模式对苦力生意的降维打击。",
          },
          {
            judge: "凭什么没人能替代它？大城市中产平时不喝酒，但“见了茅台高低抿两口”",
            contrast: {
              left: "唯一破戒权",
              leftLabel: "汾酒以茶代酒，真茅台不喝也尝鲜",
              right: "烟草+爱马仕",
              rightLabel: "几乎不打广告，老酒越放越贵",
            },
            anchor: "结婚摆酒、登门看老岳父、孩子办满月，没它总觉得少了镇场礼数；桌上摆别的酒不喝的人直接拒掉，开了真茅台连平时不喝酒的人都会好奇尝一小盅。",
            so: "别把它当暴涨十倍的赌博筹码去追高，把它当成替你打工分红的传家现金牛，等回调到划算价位稳稳收租。",
          },
        ],
        deepDives: [
          {
            tag: "投资本质大对决",
            prompt: "点开看血泪账单：「给股民发 4,000 亿的茅台」vs.「高位抽血几百亿的光模块与半导体」",
            summary: "很多散户亏损的根源，是把“产业很热闹”错当成了“股东能赚钱”。把 2026 年这两类公司的现金流向摆在一起，投资的本质一秒清醒：",
            points: [
              {
                label: "抽血机器的宿命：赚的是账面假钱，花的是股民真钱",
                value: "山顶融资几百亿 → 股价暴跌四到七成",
                text: "硬科技和光模块技术迭代极快，今年刚赚 100 亿，明年就得掏 200 亿建下一代产线，钱不够就趁股价高点增发融资抽血；一旦景气稍有风吹草动，留给散户的就是一地折旧废铁和腰斩股价。",
              },
              {
                label: "分红印钞机的底气：只奉献不索取，时间越久越值钱",
                value: "募资 22 亿 → 现金分红超 4,000 亿",
                text: "茅台每年维护厂房只花总收入的 1% 左右，仓库里的基酒放五年十年不仅不贬值反而变老酒升值，赚来的真金白银除了分给股东根本没处花，还自掏腰包买回股票直接销毁。",
              },
            ],
            more: {
              buttonLabel: "查看茅台 25 年分红融资比 vs. 2026 科技赛道抽血与回撤精确数据",
              title: "“分红奉献型” vs. “抽血融资型”硬核数据档案",
              intro: "截至 2026 年 12 月底的真实资本市场统计对照：",
              items: [
                { label: "茅台历史募资 vs. 累计现金分红", value: "首发募资 22.44 亿 vs. 累计分红破 4,000 亿元", note: "按募资总额算约 180 倍（按募资净额 ~20 亿算达 200 倍）！2001 年上市以来 25 年零定增、零配股、零可转债；另 2024–2026 两轮自掏约 90 亿元回购注销股票。" },
                { label: "2026 全年茅台 vs. A 股大盘战绩", value: "茅台含息总回报 ~+17%~+19% vs. 沪深 300 约 -15.7%~-20%", note: "茅台全年股价逆势涨 +13%~+15.5%（下半年反弹超 +33%），12 月 18 日刚派发 320.02 亿中期分红，大幅跑赢大盘超 30 个百分点。" },
                { label: "光模块赛道：高位巨额融资与剧烈回撤", value: "高点募资 609 亿港元 → 股价最大回撤 -68%", note: "代表龙头 2026 年 6 月冲高后、7 月即在港股高位巨额募资抽血，随后半年股价从 1,416.88 元跌至年底 450 元附近，追高者亏损惨重。" },
                { label: "半导体 / 科创 50：重资本折旧与过山车", value: "下半年高点回撤 -40% ~ -50%（全年负收益）", note: "常年高资本开支与频繁再融资摊薄股本，分红率普遍不足 10%（股息率 <0.5%），下半年遇周期拐点与管制冲击深幅杀跌。" },
              ],
            },
          },
          {
            tag: "商业模式深扒",
            prompt: "点开对比：茅台和巴菲特买的可口可乐、欧美烟草巨头到底像在哪、差在哪？",
            summary: "一句话看透：可口可乐当年赚的是“全世界越喝越多”的销量钱；欧美烟草赚的是“抽烟的人变少、少打广告、高分红”的钱——今天的茅台七成像烟草、三成像爱马仕，唯独有一处软肋不如烟草。",
            points: [
              {
                label: "像烟草的爽点：几乎不卷广告费 + 变相提价 + 八成分红",
                value: "广告销售费不到 4%",
                text: "欧美禁烟草广告反而帮万宝路省下巨资并封死了新对手；茅台同样不用烧钱砸广告，光把批发配额收归直营就实现了变相提价。",
              },
              {
                label: "比烟草更绝的优势：没有致癌天价赔款 + 存货越放越贵",
                value: "基酒存货越陈越值钱",
                text: "欧美烟草背负巨额医疗诉讼，估值常年被压在十倍出头；茅台没有诉讼包袱，仓库里的基酒放十年反而变成高价年份老酒。",
              },
              {
                label: "不如烟草的软肋：面子社交酒 vs. 尼古丁生理上瘾",
                value: "经济淡季不能硬涨终端价",
                text: "烟民失业了也得一天一包烟；茅台是饭局上的面子硬通货，经济不好时不能逆势硬拔终端卖价——等未来直营占比到顶后，利润增速会回到每年小步慢跑。",
              },
            ],
            more: {
              buttonLabel: "查看开篇核心财务快照与三大模式精确对照表",
              title: "开篇精确数据档案 & 可乐 / 烟草 / 茅台估值对照",
              intro: "以下是截至 2026 年 12 月 30 日的精确行情、财报与跨国商业模式对比数字：",
              items: [
                { label: "最新股价与总市值（2026-12-29 收盘）", value: "1,532.00 元 / 1.92 万亿元", note: "12 月 30 日盘中约 1,561 元；总股本 12.5008 亿股，2026 预期市盈率 23.1 倍，股息率约 3.4%。" },
                { label: "2026 三季度单季业绩（同行对比）", value: "营收 +3.08% / 净利 +3.78%", note: "同期五粮液单季净利 -48.3%、泸州老窖 -57.0%、山西汾酒 -34.5%，茅台为唯一正增长龙头。" },
                { label: "飞天市场批价与渠道价差（2026.12）", value: "散瓶 1,650–1,700 元 / 原箱 ~1,700 元", note: "出厂合同价 1,369 元（酒商顺价毛利 ~24%），i茅台直售价 1,639 元，自营店 1,719–1,766 元。" },
                { label: "分红与现金池精确规模", value: "2025 分红 650.33 亿（79%）", note: "2026 年 12 月 18 日刚派发中期分红 320.02 亿元（25.60 元/股）；2026 三季度末广义现金池 2,059.83 亿元。" },
                { label: "跨模式估值锚对照", value: "可乐 15→40 倍 / 烟草 8–13 倍 / 茅台 16–22 倍", note: "1988 可乐靠全球渗透拔高市盈率；欧美传统烟草受诉讼压制在 8–13 倍；茅台合理稳态在 16–22 倍。" },
              ],
            },
          },
        ],
      },
      en: {
        title: "The Investing Wake-Up Call: What Real Value Looks Like When Tech Bleeds Retail",
        stance: "RMB 2.2B Raised Once vs. RMB 400B+ Paid Out · Assets Pay You Cash, Chips Just Demand More",
        summary:
          "By year-end 2026, A-shares fell nearly 20% and mid-year darlings in optical modules and semiconductors plunged 40%–68% right after raising tens of billions at peak prices—while mocked 'old-economy' Moutai delivered ~18% positive total return! Any 'high growth' that must endlessly dilute shareholders to buy rapidly depreciating machines is paper wealth.",
        points: [
          {
            judge: "The Ultimate Test: Zero Dilution & RMB 400B+ Dividends vs. Peak-Price Tech Dilution",
            contrast: {
              left: "~180x Payout/Raise",
              leftLabel: "Raised RMB 2.2B once · Paid RMB 400B+ cash",
              right: "Dilute & Crash",
              rightLabel: "Hot optical/chip stocks raised billions at peaks, fell 40%–68%",
            },
            anchor: "Since raising RMB 2.24B at its 2001 IPO, Moutai has done zero secondary offerings or convertibles in 25 years, wiring nearly RMB 100B in cash over the past 18 months alone. By contrast, capital-hungry optical and chip leaders tapped markets for tens of billions at summer peaks just to buy equipment that ages in 18 months.",
            so: "Real value has one litmus test: over decades, does the company put cash into your pocket, or reach into your pocket?",
          },
          {
            judge: "Why It Never Begs for Cash: <RMB 60 Brewing Cost & Reclaiming Middleman Spreads",
            contrast: {
              left: "3.6x Surge",
              leftLabel: "iMoutai direct app revenue jump",
              right: "+RMB 270",
              rightLabel: "Extra revenue per bottle sold direct",
            },
            anchor: "Chip fabs rebuild every 18 months or die; Moutai's microbes never need a node upgrade. Moving over half of sales onto its own app pulled fat dealer margins straight onto the listed P&L, making it the lone baijiu giant with positive Q3 growth.",
            so: "Near-zero maintenance CapEx lets Moutai wire nearly 80% of earnings straight to shareholders.",
          },
          {
            judge: "Why Rivals Can't Touch It: Even Non-Drinkers Take a Sip When Genuine Moutai Opens",
            contrast: {
              left: "Rule-Breaker",
              leftLabel: "Guests skip mid-tier liquor, sip Moutai",
              right: "Tobacco + Hermès",
              rightLabel: "Minimal ads, aging liquor appreciates",
            },
            anchor: "Urban middle-class families rarely drink at home, yet weddings, meeting father-in-laws, and baby celebrations demand Moutai—and when genuine Feitian opens, even non-drinkers curiously try a small pour.",
            so: "Don't chase it like a 10x lottery ticket; accumulate on dips as a compounding cash-dividend machine.",
          },
        ],
        appendix: {
          title: "📊 Click to expand 25-year dividend/fundraising ratio & 2026 sector scorecard",
          items: [
            { label: "Moutai 25-Year Dividends vs. Equity Raised", value: "Raised RMB 2.24B (2001 IPO) vs. Paid RMB 400B+ Cash", note: "~180x gross IPO proceeds (~200x net proceeds); zero secondary equity/convertible offerings in 25 years + ~RMB 9B share cancellations." },
            { label: "2026 Full-Year Return: Moutai vs. Tech & Index", value: "Moutai ~+17%–19% total return vs. CSI 300 ~−16% to −20%", note: "Optical module leaders fell ~60%–68% off June peaks (after HK$60.9B peak H-share fundraising); semiconductors/STAR 50 fell ~40%–50% off highs." },
            { label: "Reference Price & Q3 2026 Standalone Print", value: "RMB 1,532.00 (RMB 1.92T) ｜ Q3 Rev +3.08% / Net +3.78%", note: "Peers Q3 net profit: Wuliangye −48.3%, Luzhou Laojiao −57.0%, Shanxi Fenjiu −34.5%." },
            { label: "Cash Dividends Wired Recently", value: "FY25 RMB 65.03B (79%) + 1H26 RMB 32.00B (Dec 18)", note: "Dec 2026 Feitian spot ~RMB 1,650–1,700 vs. RMB 1,369 wholesale contract & RMB 1,639 iMoutai DTC." },
          ],
        },
      },
    },
    {
      id: "bridge",
      released: true,
      layout: "bridge",
      source: "贵州茅台 2026 年三季报合并利润表",
      zh: {
        title: "看懂账本：卖酒有多暴利？最大开销其实是交税",
        stance: "每收 100 块钱能留近 50 块纯利润，交的消费税比酿酒成本还贵一倍半",
        summary:
          "茅台的账本干净得像一张家庭收支表：今年前三季度一共进账约一千三百多亿元，其中近九成全靠王牌茅台酒，扣完所有开销净赚六百多亿。最反直觉的是，它最大的成本根本不是买高粱酿酒，而是交给国家的消费税。",
        bridge: {
          caption: "2026 年前三季度总收入构成（一眼看清哪块业务最赚钱）",
          steps: [
            {
              label: "王牌茅台酒（飞天及年份酒）",
              value: 112925,
              kind: "base",
              display: "1,129 亿",
              note: "占了卖酒收入近九成，一瓶酿造成本不到 60 元，是绝对的印钞主力。",
            },
            {
              label: "大众系列酒（1935/王子酒）",
              value: 17969,
              kind: "add",
              display: "+180 亿",
              note: "主打几百元大众宴席，去年清完库存后今年已经止血企稳。",
            },
            {
              label: "包装与酒店零星收入",
              value: 77,
              kind: "add",
              display: "+0.8 亿",
              note: "配套小业务，几乎可以忽略不计。",
            },
            {
              label: "账上巨额现金的存款利息",
              value: 2313,
              kind: "add",
              display: "+23 亿",
              note: "两千亿现金家底存银行收的利息，因银行降息比去年略微少一点。",
            },
            {
              label: "前三季度合并总收入",
              value: 133284,
              kind: "total",
              display: "1,333 亿",
              note: "扣掉税费和成本后，最终落进股东兜里的纯利润达 645 亿元。",
            },
          ],
        },
        deepDives: [
          {
            tag: "成本异动揭秘",
            prompt: "点开看疑点：卖酒收入只微涨了一点，为什么三季报里的“营业成本”突然多了两成？",
            summary: "不是高粱和瓶子涨价了，而是“自己开店直卖”带来的快递费搬家：以前批发给大商，物流仓储全是大商掏钱；现在超一半的酒在官方 App 直卖，快递、平台运营和包装费记进了茅台自己的成本里，但因为卖价高了近三百块，里外里还是大赚。",
            points: [
              {
                label: "直营配送费记进成本，但每瓶赚到的钱反而更厚",
                value: "多花几十块成本，多收 270 元卖价",
                text: "虽然直营履约拉高了账面营业成本，让综合毛利率微降了一点点（仍在 90% 左右），但单瓶收回的利润远超这点快递费。",
              },
              {
                label: "几乎不用砸钱打广告，省下的全是纯利",
                value: "广告销售费不到收入的 4%",
                text: "普通消费品要把两三成收入拿去买流量打广告，茅台连 4% 都花不到，这就是垄断品牌的印钞效率。",
              },
            ],
          },
        ],
        appendix: {
          title: "📊 点击展开 2026 前三季度利润表精确到小数点对账单（单位：亿元）",
          intro: "供专业投资者核对法定三季报原始科目，分项加总与合并报表零误差：",
          items: [
            { label: "酒类主营收入合计", value: "1,308.94 亿元（+1.94%）", note: "其中茅台酒 1,129.25 亿元（+2.18%），酱香系列酒 179.69 亿元（+0.48%）。" },
            { label: "合并营业总收入", value: "1,332.84 亿元（+1.82%）", note: "酒类 1,308.94 + 其他业务 0.77 + 财务公司利息收入 23.13（-5.59%）= 1,332.84 亿元。" },
            { label: "减：营业成本", value: "-136.46 亿元（+22.01%）", note: "综合毛利率 89.58%；成本增速高于收入主因直营占比跃升后履约流转成本计入及吨酒刚性成本上升。" },
            { label: "减：税金及附加（核心为消费税）", value: "-207.76 亿元（+0.63%）", note: "占主业营收 15.86%，为营业成本的 1.52 倍。" },
            { label: "减：销售费用 / 管理费用", value: "-48.31 亿（+7.86%）/ -53.23 亿（-3.27%）", note: "销售费用率仅 3.69%，管理费用率 4.06%；另财务费用净收益等合计 +2.72 亿元。" },
            { label: "营业利润 / 归母净利润 / 扣非净利", value: "889.80 亿 / 644.67 亿 / 643.25 亿", note: "净利率高达 48.37%；其中三季度单季归母净利 199.51 亿元（+3.78%）。" },
          ],
        },
      },
      en: {
        title: "The Cash Ledger: How Profitable Is Brewing—and How Big Is the Tax Bill?",
        stance: "Nearly half of every revenue dollar becomes pure net profit; excise taxes cost 1.5x more than brewing",
        summary:
          "Moutai's income statement is remarkably clean: flagship Moutai liquor drives nearly nine-tenths of liquor sales, converting almost half of total revenue into pure net income. Its biggest expense isn't grain or labor—it's government excise taxes.",
        bridge: {
          caption: "9M26 total revenue breakdown (RMB bn, rounded for readability)",
          steps: [
            {
              label: "Flagship Moutai Liquor",
              value: 112925,
              kind: "base",
              display: "112.9B",
              note: "Nearly 90% of liquor sales; under RMB 60/bottle to brew.",
            },
            {
              label: "Mass-Tier Series Liquor",
              value: 17969,
              kind: "add",
              display: "+18.0B",
              note: "Stabilized in 2026 after clearing channel inventory last year.",
            },
            {
              label: "Packaging & Hotels",
              value: 77,
              kind: "add",
              display: "+0.1B",
              note: "Minor ancillary operations.",
            },
            {
              label: "Cash-Pool Interest",
              value: 2313,
              kind: "add",
              display: "+2.3B",
              note: "Interest earned on interbank cash placements.",
            },
            {
              label: "Total 9M26 Revenue",
              value: 133284,
              kind: "total",
              display: "133.3B",
              note: "Converts into RMB 64.5B of attributable net profit (~48.4% net margin).",
            },
          ],
        },
        appendix: {
          title: "📊 Click to expand exact 9M26 income statement reconciliation (RMB bn)",
          items: [
            { label: "Liquor Revenue Subtotal", value: "RMB 130.894B (+1.94%)", note: "Moutai liquor 112.925B (+2.18%) + Series liquor 17.969B (+0.48%)." },
            { label: "Consolidated Total Revenue", value: "RMB 133.284B (+1.82%)", note: "130.894B liquor + 0.077B other + 2.313B finance-co interest (−5.59%)." },
            { label: "COGS & Taxes/Surcharges", value: "−13.646B (+22.01%) / −20.776B (+0.63%)", note: "Blended GM 89.58%; excise taxes & surcharges equal 15.86% of operating revenue." },
            { label: "Selling & Admin Expenses", value: "−4.831B (3.69%) / −5.323B (4.06%)", note: "Operating profit RMB 88.980B; attributable net profit RMB 64.467B (−0.25%)." },
          ],
        },
      },
    },
    {
      id: "flywheel",
      released: true,
      layout: "mermaid",
      source: "贵州茅台 2026 三季报及 2026 年 12 月 26 日「2027 年度全国渠道商会」新政",
      zh: {
        title: "赚钱秘密：怎么把过去被中间商赚走的肥肉收回来？",
        stance: "一半货源收归自己直卖 + 12 月底宣布废除“压货买断”，改推卖货拿提成",
        summary:
          "为什么外面酒价跌了，茅台自己反而多赚钱？因为以前市场卖两千多一瓶时，酒厂出厂只收一千出头，大头暴利全进了中间商口袋。今年茅台把过半的货收回到官方 App 直卖，并在 12 月底大会上彻底废除了沿用二十年的“逼酒商囤货”老规矩。",
        mermaid: {
          title: "茅台“收回中间商差价 → 变成分红红包”极简流向",
          caption: "每把 1 瓶酒从传统批发挪到官方直卖，酒厂直接多收 270 元，轻松填平行业寒冬",
          code: `sequenceDiagram
  autonumber
  participant F as 茅台酒厂 (成本<60元)
  participant W as 传统批发商 (低价进货)
  participant D as 官方i茅台直卖 (贴近市价)
  participant M as 买酒消费者

  F->>W: 砍掉躺赚关系户 (传统批发缩减两成)
  W->>M: 顺价卖给熟客 (酒商仍有两成多毛利)
  F->>D: 过半货源收归直卖 (App销量翻3.6倍)
  D->>M: 手机下单现买现发
  Note over F,D: 每挪 1 瓶酒厂多赚 270元，抵消行业降温
  D-->>F: 厚利回流上市公司 → 近八成发给股东分红`,
          callout: {
            title: "12 月 26 日刚落地的重磅变革：撤掉高管主席台，「经销商」改叫「渠道商」",
            body: "茅台在贵阳年度大会上宣布：2027 年对精品茅台、年份老酒等 5 款高利润尖货实行“不垫钱、不囤货”的代售制——酒商帮茅台卖出去拿提成奖金，卖得好提成更高；同时卖大众系列酒不再硬性捆绑飞天配额。",
            tone: "tip",
          },
        },
        deepDives: [
          {
            tag: "新规算账",
            prompt: "点开看细节：12 月底刚定的“5 款尖货代售 + 阶梯提成”具体怎么算钱？",
            summary: "核心就一句话：货权归茅台、酒商零库存压力，卖得多提成比例跳档往上涨，彻底断了年底逼酒商借钱囤货、来年崩盘甩卖的恶性循环。",
            points: [
              {
                label: "只留 5 款最赚钱的年份尖货搞代售，主动给公斤装控量",
                value: "精品 / 15年 / 30年 / 50年 / 羊年生肖",
                text: "把公斤装、小瓶茅台移出代售名单限制投放，防止市面上货太多砸穿价格。",
              },
              {
                label: "“赛马制”阶梯提成：多卖多拿，淘汰混日子的关系户",
                value: "基础 5% → 超额奖 6.5% / 8%",
                text: "完成基础额度拿 5% 佣金，超额部分跳升到 6.5% 和 8% 两档激励；系列酒按真实开瓶量发补贴，不再靠搭售飞天硬撑。",
              },
            ],
          },
        ],
        appendix: {
          title: "📊 点击展开 2026 渠道收入拆分与多轨价格精确明细",
          items: [
            { label: "直销渠道收入（i茅台 + 自营店）", value: "737.74 亿元（+32.79%，占酒类 56.36%）", note: "其中「i茅台」数字平台不含税收入 585.62 亿元（同比暴增 +361.41%，占酒类主营 44.74%）。" },
            { label: "传统批发代理渠道收入", value: "571.20 亿元（-21.58%，占酒类 43.64%）", note: "年内收回永辉合资公司（北京友谊使者，年底解散清算）及部分集团贸易子公司配额。" },
            { label: "2026 年内两次调价后的官方价格锚", value: "合同价 1,369 元 / i茅台 1,639 元", note: "2026 年 3 月底与 7 月 18 日两次上调（出厂合同价 1,169→1,269→1,369 元；i茅台 1,539→1,639 元；自营店 1,719–1,766 元）。" },
          ],
        },
      },
      en: {
        title: "The Margin Secret: Reclaiming Fat Spreads From Middlemen",
        stance: "Over half of sales moved in-house + Dec 2026 shift to zero-inventory consignment",
        summary:
          "When street prices topped RMB 2,500 in past years, distributors pocketed the windfall while Moutai collected barely half. Moving over half of volume onto its own app—and replacing dealer inventory-stuffing with performance commissions—keeps profits growing in a downturn.",
        mermaid: {
          title: "How Reclaimed Middleman Spreads Become Shareholder Dividends",
          caption: "Each bottle shifted from wholesale to direct app sales adds +RMB 270 to Moutai's revenue",
          code: `sequenceDiagram
  autonumber
  participant F as Distillery (Cost <¥60)
  participant W as Wholesalers (Contract price)
  participant D as iMoutai App (Direct price)
  participant M as End Consumer

  F->>W: Trim passive dealers (wholesale down ~22%)
  W->>M: Healthy ~24% resale margin
  F->>D: Over half of volume sold direct (app 3.6x)
  D->>M: Instant payment & shipment
  Note over F,D: +¥270/bottle reclaimed onto listed P&L
  D-->>F: High-margin cash → ~79% dividend payout`,
          callout: {
            title: "Dec 26 Conference Shift: Zero-Stuffing Consignment for Aged Flagships",
            body: "Moutai removed the executive VIP stage, renamed distributors 'Channel Partners', and focused 2027 zero-inventory consignment on 5 ultra-premium aged products with progressive sales commissions while unbundling Series liquor from Feitian quotas.",
            tone: "tip",
          },
        },
        appendix: {
          title: "📊 Click to expand exact 9M26 channel split & 2027 commission tiers",
          items: [
            { label: "9M26 Direct Sales vs. Wholesale", value: "RMB 73.77B (+32.8%) vs. RMB 57.12B (−21.6%)", note: "Direct share reached 56.36%; iMoutai alone generated RMB 58.56B (+361.41% YoY)." },
            { label: "2026 Official Price Adjustments", value: "Contract RMB 1,369 / iMoutai RMB 1,639", note: "Hiked in late March and July 18, 2026; self-run stores price at RMB 1,719–1,766." },
            { label: "2027 Consignment 5-SKU Focus & Tiers", value: "5% Base → 6.5% / 8% Bonus", note: "Covers Boutique, 15Y/30Y/50Y Aged, and Year-of-Goat Zodiac; 1kg & 100ml SKUs removed to tighten supply." },
          ],
        },
      },
    },
    {
      id: "peers",
      released: true,
      layout: "sheet",
      source: "国内外六大酒企财报及 2026 年 12 月底收盘行情",
      zh: {
        title: "同行比一比：寒冬退潮后，国内外六大名酒谁在裸泳？",
        stance: "国内老二老三单季利润跌去近半，茅台赚钱效率是欧美洋酒老大的两倍多",
        summary:
          "把国内四大名酒和全球洋酒巨头（尊尼获加、马爹利母公司）摆上同一张体检表，高下立判：二线名酒因为酒商卖一瓶亏一瓶被迫停货减产，而洋酒巨头成熟的十来倍估值也给茅台划出了理性的天花板。",
        sheet: {
          caption: "国内外六大名酒实力与估值一眼对比（精确财务数字请点下方折叠账本）",
          kpis: [
            { label: "茅台三季度表现", value: "唯一正增长", note: "同行单季利润跌 35%–57%", tone: "good" },
            { label: "每卖 100 块留营业利润", value: "约 67 块", note: "欧美洋酒老大的 2.3 倍", tone: "good" },
            { label: "二线名酒普遍痛点", value: "价格倒挂", note: "酒商进货价比卖价还贵", tone: "bad" },
            { label: "全球洋酒成熟市盈率", value: "12–17 倍", note: "提醒别给烈酒炒高泡沫", tone: "warn" },
          ],
          headers: ["体量规模", "今年三季度状态", "每卖100块留多少营业利润", "当前市盈率（回本年数）", "分红大方程度"],
          rows: [
            {
              label: "贵州茅台",
              sublabel: "中国高端霸主",
              badge: "唯一转正",
              tone: "good",
              cells: ["近 2 万亿", "逆势微增（唯一没跌）", "约 67 块（断层第一）", "约 23 倍", "赚 100 分 79（股息 ~3.4%）"],
            },
            {
              label: "五粮液",
              sublabel: "浓香龙头",
              badge: "停货保价",
              tone: "warn",
              cells: ["约 2,900 亿", "单季利润跌近一半", "约 41 块", "约 23.5 倍", "承诺每年保底分 200 亿"],
            },
            {
              label: "山西汾酒",
              sublabel: "清香龙头",
              badge: "控货补跌",
              tone: "warn",
              cells: ["约 1,860 亿", "单季利润跌超三成", "约 40 块", "约 20.5 倍", "赚 100 分 65（股息 ~3.2%）"],
            },
            {
              label: "泸州老窖",
              sublabel: "次高端重灾区",
              badge: "剧烈清库",
              tone: "bad",
              cells: ["约 1,350 亿", "单季利润跌近六成", "约 51 块", "约 22.5 倍", "赚 100 分 78（随利润缩水）"],
            },
            {
              label: "帝亚吉欧（尊尼获加）",
              sublabel: "全球洋酒老大",
              badge: "欧美去库存",
              tone: "info",
              cells: ["约 4,050 亿", "全球销量温和下滑", "约 29 块（不到茅台一半）", "约 17 倍", "股息率约 2.0%"],
            },
            {
              label: "保乐力加（马爹利）",
              sublabel: "干邑白兰地巨头",
              badge: "低估值收息",
              tone: "neutral",
              cells: ["约 1,360 亿", "中美干邑滞销承压", "约 27 块", "约 12 倍", "股息率高达 6.7%"],
            },
          ],
          callout: {
            title: "看同行学到的两条保命常识",
            body: "第一，为什么茅台没像老二老三那样利润腰斩？因为酒商拿飞天还能赚三百块顺价差价，而次高端名酒全在亏本甩卖；第二，看一眼马爹利母公司（12 倍市盈率）和尊尼获加母公司（17 倍），就知道步入成熟期的烈酒公司绝不该在 30 倍以上去追高。",
            tone: "info",
          },
        },
        appendix: {
          title: "📊 点击展开六大酒企精确营收、净利增速与会计重述附注",
          items: [
            { label: "贵州茅台（600519.SH）", value: "市值 1.92 万亿 ｜ 23.1 倍市盈率", note: "前三季营收 1,309.71 亿（+1.96%，三季度单季 +3.08%），归母净利 644.67 亿（-0.25%，三季度单季 +3.78%），毛利率 89.58%，营业利润率 66.76%。" },
            { label: "五粮液（000858.SZ）", value: "市值 ~2,900 亿 ｜ ~23.5 倍市盈率", note: "2025 年报因监管仓商品收入会计差错追溯调整下修基数，致 2026 前三季表观营收 328.6 亿（+7.3%）、净利 97.1 亿（+50%），但三季度单季营收 -37.7%、净利 -48.3%。" },
            { label: "山西汾酒（600809.SH）", value: "市值 ~1,860 亿 ｜ ~20.5 倍市盈率", note: "2026 前三季营收 283.8 亿（-13.8%，三季度单季 -18.1%），归母净利 83.4 亿（-26.9%，三季度单季 -34.5%），毛利率 74.9%。" },
            { label: "泸州老窖（000568.SZ）", value: "市值 ~1,350 亿 ｜ ~22.5 倍市盈率", note: "2026 前三季营收 146.7 亿（-36.6%，三季度单季 -37.1%），归母净利 56.7 亿（-47.3%，三季度单季 -57.0%），毛利率 86.6%。" },
            { label: "帝亚吉欧（DEO.US）& 保乐力加（RI.PA）", value: "$560 亿 (17 倍) / €178 亿 (12 倍)", note: "帝亚吉欧 26 财年营收 $196.4 亿（-3.0%）、营业利润率 29.3%；保乐力加 26 财年营收 €94.0 亿（-3.9%）、营业利润率约 27%。" },
          ],
        },
      },
      en: {
        title: "Peer Benchmark: Who Swims Naked When the Liquor Tide Goes Out?",
        stance: "Domestic rivals saw Q3 profits halve; Moutai earns 2.3x the operating margin of Western spirits leaders",
        summary:
          "Put China's Big Four alongside Diageo and Pernod Ricard: sub-premium domestic rivals had to halt shipments as dealers lost money per bottle, while global spirits giants trading at 12x–17x earnings remind investors not to overpay for mature liquor stocks.",
        sheet: {
          caption: "Big-picture comparison across domestic & global leaders (click drawer below for exact figures)",
          kpis: [
            { label: "Moutai Q3 Trend", value: "Lone Grower", note: "Rivals fell 35%–57% in Q3", tone: "good" },
            { label: "Operating Profit per ¥100", value: "~¥67", note: "2.3x Diageo's margin", tone: "good" },
            { label: "Sub-Premium Pain", value: "Price Inversion", note: "Street price below factory gate", tone: "bad" },
            { label: "Global Spirits P/E", value: "12x–17x", note: "Mature valuation ceiling", tone: "warn" },
          ],
          headers: ["Scale", "Q3 Business Pulse", "Op Profit per ¥100 Sold", "Current P/E Multiple", "Dividend Generosity"],
          rows: [
            {
              label: "Kweichow Moutai",
              sublabel: "600519.SH",
              badge: "Lone Positive",
              tone: "good",
              cells: ["~RMB 1.92T", "Positive Q3 growth", "~67% (Unmatched)", "~23x", "79% payout (~3.4% yield)"],
            },
            {
              label: "Wuliangye",
              sublabel: "000858.SZ",
              badge: "Halting Shipments",
              tone: "warn",
              cells: ["~RMB 290B", "Q3 profit down nearly half", "~41%", "~23.5x", "RMB 20B floor commitment"],
            },
            {
              label: "Shanxi Fenjiu",
              sublabel: "600809.SH",
              badge: "Destocking",
              tone: "warn",
              cells: ["~RMB 186B", "Q3 profit down over a third", "~40%", "~20.5x", "65% payout (~3.2% yield)"],
            },
            {
              label: "Luzhou Laojiao",
              sublabel: "000568.SZ",
              badge: "Deep Reset",
              tone: "bad",
              cells: ["~RMB 135B", "Q3 profit down nearly 60%", "~51%", "~22.5x", "78% payout (shrinking pool)"],
            },
            {
              label: "Diageo (Johnnie Walker)",
              sublabel: "DEO.US",
              badge: "Global #1",
              tone: "info",
              cells: ["~$56B", "Mild global volume dip", "~29%", "~17x", "~2.0% yield"],
            },
            {
              label: "Pernod Ricard (Martell)",
              sublabel: "RI.PA",
              badge: "Deep Value",
              tone: "neutral",
              cells: ["~€17.8B", "Cognac destocking drag", "~27%", "~12x", "~6.7% yield"],
            },
          ],
          callout: {
            title: "Two Lessons From Peers",
            body: "First, Moutai avoided a Q3 collapse because dealers still earn ~RMB 300/bottle while sub-premium peers suffer price inversion. Second, Pernod (12x) and Diageo (17x) show mature spirits never deserve 30x+ multiples.",
            tone: "info",
          },
        },
        appendix: {
          title: "📊 Click to expand exact 9M26 / FY26 peer financial metrics",
          items: [
            { label: "Kweichow Moutai (600519.SH)", value: "9M26 Rev RMB 130.97B (+1.96%) / Net 64.47B (−0.25%)", note: "Q3 standalone rev +3.08%, net +3.78%; GM 89.58%, OPM 66.76%." },
            { label: "Wuliangye (000858.SZ)", value: "9M26 Rev RMB 32.86B (+7.3%*) / Net 9.71B (+50%*)", note: "*Flattered by FY25 accounting restatement; Q3 standalone rev −37.7%, net −48.3%." },
            { label: "Fenjiu & Luzhou Laojiao", value: "9M26 Net −26.9% (Q3 −34.5%) / −47.3% (Q3 −57.0%)", note: "Fenjiu 9M26 rev RMB 28.38B (−13.8%); Laojiao 9M26 rev RMB 14.67B (−36.6%)." },
            { label: "Diageo & Pernod Ricard", value: "FY26 Rev $19.64B (−3.0%) / €9.40B (−3.9%)", note: "Operating margins 29.3% and ~27.0% respectively." },
          ],
        },
      },
    },
    {
      id: "volume",
      released: true,
      layout: "chart",
      chart: "combo",
      source: "国家统计局全国规模以上白酒产量统计（2016→2025 年）",
      zh: {
        title: "行业大盘：全国白酒产量九年跌掉七成多",
        stance: "喝酒总盘子真的缩水了：杂牌酒成批倒闭，利润向金字塔尖集中",
        summary:
          "全国白酒年产量已经连跌九年，只剩下九年前最高峰的四分之一左右。这不是暂时的寒冬，而是中国人喝酒总量永久变少了：便宜杂牌酒被大量淘汰，几百块的二线名酒陷入混战，全行业的利润越来越往第一名茅台身上聚拢。",
        comboChart: {
          caption: "全国白酒年产量变化趋势（只剩九年前高峰期的约四分之一）",
          categories: ["2016 最高峰", "2019", "2024", "2025"],
          barName: "全国总产量",
          barValues: [1358, 785, 414, 355],
          barSuffix: "万千升",
          lineName: "仅剩峰值的",
          lineValues: [100, 57.8, 30.5, 26.1],
          lineSuffix: "%",
        },
        appendix: {
          title: "📊 点击展开国家统计局历年白酒产量精确数据",
          items: [
            { label: "2016 年历史峰值 vs. 2025 年", value: "1,358.4 万千升 → 354.9 万千升", note: "九年累计缩减 73.9%（2025 年同比再降 12.1%）；1 万千升约等于 1 万吨。" },
            { label: "渠道分流新趋势", value: "即时零售分流烟酒店超 30% 客流", note: "美团闪购、歪马送酒等半小时达透明比价，进一步挤压传统多级经销暴利。" },
          ],
        },
      },
      en: {
        title: "Industry Volume: National Output Down Three-Quarters in Nine Years",
        stance: "The total pie is permanently smaller—wiping out low-end brands and concentrating profit at #1",
        summary:
          "China's national baijiu production has fallen for nine straight years to roughly a quarter of its 2016 peak. Regional low-end distillers are exiting en masse while profit pools concentrate into the undisputed prestige leader.",
        comboChart: {
          caption: "China National Baijiu Output (10k kiloliters) vs. Share of 2016 Peak (%)",
          categories: ["2016 Peak", "2019", "2024", "2025"],
          barName: "National Output",
          barValues: [1358, 785, 414, 355],
          barSuffix: "",
          lineName: "% of 2016 Peak",
          lineValues: [100, 57.8, 30.5, 26.1],
          lineSuffix: "%",
        },
        appendix: {
          title: "📊 Click to expand exact NBS output series",
          items: [
            { label: "2016 Peak vs. 2025 Output", value: "13.584M kl → 3.549M kl", note: "Cumulative −73.9% contraction over nine consecutive years (−12.1% YoY in 2025)." },
          ],
        },
      },
    },
    {
      id: "demographics",
      released: true,
      layout: "thesis",
      source: "国家统计局人口与出生统计、民政部结婚登记数据及年轻群体饮酒调研",
      zh: {
        title: "以后谁喝茅台？中国人口变局与“社交神秘感”",
        stance: "60/70 后退休、出生人口破 800 万，买单人从“地产流水席”换成“中产大事与新民企关键局”",
        summary:
          "看茅台绝不能回避人口大变局：最能喝的 60/70 后正在密集退休，结婚和出生人口比十年前少了一半，年轻人平时只爱低度微醺。那以后到底谁还在买茅台？秘密在于——大家平时确实不怎么喝了，但遇到人生大事反而只认第一名，而且只有茅台能让平时不喝酒的人也破例抿两口。",
        points: [
          {
            judge: "第一把剪刀：60/70 后集中退休，酒桌主力男性十年少掉五千万人",
            contrast: {
              left: "主力退休",
              leftLabel: "60/70 后告别公商务报销饭局",
              right: "少五千万",
              rightLabel: "十年内 30–55 岁酒桌男性缩水超两成",
            },
            anchor: "过去二十年地产、基建酒局上最能喝的那代人正在退场；退休后没了报销、加上体检控血压尿酸，“人老了自然会爱喝白酒”彻底不成立。",
            so: "那种一顿饭喝掉一箱酒的粗放应酬一去不复返，国内白酒总销量每年往下走是铁律。",
          },
          {
            judge: "第二把剪刀：结婚与新生儿比十年前少一半，普通喜宴桌数大缩水",
            contrast: {
              left: "婚宴减半",
              leftLabel: "结婚对数较十年前最高峰少近一半",
              right: "破 800 万",
              rightLabel: "年出生人口九年腰斩，喜宴总盘变小",
            },
            anchor: "结婚场次和满月酒、升学宴的总桌数长期缩水，主打两三百到五六百元普通喜宴的二三线白酒最受伤。",
            so: "普通白酒会被人口减少活活饿死，连茅台自己的大众系列酒也必须停止压货、精耕细作。",
          },
          {
            judge: "那以后谁买茅台？大城市中产“没它像少了礼数，见了它不喝酒的也抿两口”",
            contrast: {
              left: "八成年轻人",
              leftLabel: "平时只喝果酒、茶饮和低度微醺",
              right: "唯一破戒权",
              rightLabel: "汾酒以茶代酒，开了茅台高低尝两口",
            },
            anchor: "大城市中产家庭平时几乎滴酒不沾，可一旦结婚摆酒、第一次上门看老岳父、小孩办满月，桌上没茅台总觉得少了镇场礼数；更神奇的是它的社交神秘感——摆普通名酒或汾酒，不喝酒的人一句“以茶代酒”就拒了，唯独开了真茅台，连平时不喝酒的人都会好奇倒一小盅尝尝鲜！",
            so: "能从“平时不喝酒的人”身上撬出买单和开瓶，再加上新科技/出海老板的关键签约局与富裕老人自饮，让茅台通吃幸存者红利。",
          },
        ],
        deepDives: [
          {
            tag: "未来买单人画像",
            prompt: "点开细看：地产老板和黄牛退场后，未来十年具体是哪四股力量在撑茅台销量？",
            summary: "茅台管理层在 12 月底大会上明确指出：传统政务和地产商务占比下降，家庭喜庆、亲朋聚会与品质自饮正在全面接棒：",
            points: [
              {
                label: "护城河核心：独一份的“社交神秘感”——唤醒非饮酒人群的唯一钥匙",
                value: "二线名酒转化率 0% vs. 茅台破例尝鲜",
                text: "现在饭局不兴硬劝酒，主人拿几百块的名酒出来，平时不喝的亲友喝口茶就过去了；但只要开了真飞天，满桌平时不喝酒的年轻人、女眷都会抱着“难得碰上真茅台、尝尝到底香在哪”的心态抿两口。",
              },
              {
                label: "买单主力 ①：少子化家庭“一辈子就办一次大事”的顶格礼数",
                value: "结婚主桌 / 看老岳父 / 孩子满月周岁",
                text: "越是一家就一个孩子结婚生娃，主桌越不能掉链子。摆别的酒还得解释档次，摆两瓶茅台不用说话全场都懂诚意拉满。",
              },
              {
                label: "买单主力 ②：科技、高端制造与出海新民企的“压轴签约局”",
                value: "次数变少，但关键晚宴必上",
                text: "80/85 后新民企老板平时自己喝茶或威士忌，但遇到大客户签约、核心供应链答谢，飞天依然是零出错率的最高礼遇。",
              },
              {
                label: "买单主力 ③：有钱有闲银发族的“少喝一点、喝好一点”",
                value: "从拼一斤普通酒变成品二两老酒",
                text: "富裕 60/70 后退休后和老友家宴小聚，更看重酒质醇厚不头疼，直接撑起飞天与年份老酒的真实开瓶。",
              },
            ],
            more: {
              buttonLabel: "查看中国人口、婚育与代际饮酒精确统计数据",
              title: "人口结构与代际饮酒精确底表",
              intro: "国家统计局、民政部与行业调研原始数据汇总：",
              items: [
                { label: "30–55 岁核心饮酒男性人口缩减", value: "2025 较 2020 减 2,137 万；2030 预计减 >5,000 万", note: "1962–1975 婴儿潮密集退休，十年核心主力男性缩水超 20%。" },
                { label: "全国结婚登记对数变化", value: "2013 峰值 1,346 万对 → 2024 年 610.6 万对", note: "2025 年因全国通办等微回升至 676.5 万对，但较历史高峰仍缩减约一半。" },
                { label: "全国年出生人口断崖", value: "2016 年 1,786 万 → 2024 年 954 万 → 2025 年 792 万", note: "九年腰斩 55.7%，历史首次跌破 800 万大关。" },
                { label: "95 后与年轻世代饮酒偏好", value: "83% 偏好 <20 度低度酒", note: "95 后在白酒消费人群中仅占 18%，35 岁以下主动选购白酒比例不足 5%。" },
              ],
            },
          },
        ],
      },
      en: {
        title: "Who Drinks Moutai Next? China's Demographic Shift & 'Social Mystique'",
        stance: "As 60s/70s retire and births fall below 8M, urban family rituals and Moutai's mystique take over",
        summary:
          "China's peak-drinking cohorts are retiring, weddings and births have halved over a decade, and young adults drink low-ABV beverages casually. Yet urban middle-class families still treat Moutai as essential for weddings, visiting father-in-laws, and baby full-moon dinners—where its mystique makes even non-drinkers take a sip.",
        points: [
          {
            judge: "Scissor 1: The 60s/70s retirement wave removes 50M+ core male drinkers",
            contrast: {
              left: "Boomers Retire",
              leftLabel: "Leaving expense-account banquets",
              right: "−50M+ Men",
              rightLabel: "30–55 male cohort shrinks >20% this decade",
            },
            anchor: "The generation that powered heavy-drinking property and infrastructure banquets is retiring and cutting back for health.",
            so: "High-frequency heavy-drinking business dinners are gone—overall domestic volume will keep drifting lower.",
          },
          {
            judge: "Scissor 2: Weddings and births halved—shrinking ordinary banquet tables",
            contrast: {
              left: "Half the Weddings",
              leftLabel: "Marriages down ~50% from peak",
              right: "<8M Births",
              rightLabel: "Newborns down >55% in nine years",
            },
            anchor: "Fewer weddings and newborn celebrations directly shrink mass-tier banquet liquor demand.",
            so: "Mid-tier RMB 200–600 brands bear the brunt of demographic contraction.",
          },
          {
            judge: "The 'Social Mystique' Moat: Non-drinkers pass on Fenjiu, but sip genuine Moutai",
            contrast: {
              left: "83% of Youth",
              leftLabel: "Drink low-ABV casually",
              right: "Rule-Breaker",
              rightLabel: "Even non-drinkers taste a pour of Moutai",
            },
            anchor: "Urban middle-class families rarely touch baijiu at home, yet weddings, meeting father-in-laws, or baby full-moon dinners feel incomplete without Moutai. Guests decline ordinary brands like Fenjiu with tea—but when genuine Feitian opens, curiosity makes even non-drinkers try a small glass.",
            so: "Converting non-drinkers at life milestones—plus tech/export deal dinners and affluent retiree sipping—lets Moutai harvest survivor consolidation.",
          },
        ],
        appendix: {
          title: "📊 Click to expand exact China demographic & cohort statistics",
          items: [
            { label: "Core Male Cohort (Ages 30–55)", value: "−21.37M (2020–2025) / −50M+ by 2030", note: "Driven by 1962–1975 baby-boom retirement wave." },
            { label: "Marriage Registrations & Annual Births", value: "Marriages 13.46M → 6.11–6.77M ｜ Births 17.86M (2016) → 7.92M (2025)", note: "Annual births fell below 8M for the first time in 2025 (−55.7% vs. 2016)." },
            { label: "Youth Preference Survey (Ries)", value: "83% prefer <20% ABV ｜ <5% under-35 active baijiu buyers", note: "Post-95s represent just 18% of baijiu consumers." },
          ],
        },
      },
    },
    {
      id: "overseas",
      released: true,
      layout: "diagram",
      source: "海关总署及贵州茅台 2026 三季报海外经营数据",
      zh: {
        title: "外国人喝吗？对比日威龙舌兰看茅台出海真相",
        stance: "卖到国外的酒只占总收入 1% 出头，算股价时一律当成“0 元白送彩票”",
        summary:
          "别听信“国内少喝了可以卖给外国人”的画饼故事：茅台海外收入微乎其微，而且大头还是海外华人买走的。对照日本威士忌和墨西哥龙舌兰征服欧美的套路，茅台一上来就让老外干杯 53 度纯烈酒门槛太高，短期绝对指望不上出海救股价。",
        diagram: {
          mode: "flowchart",
          caption: "两条路对比：日威/龙舌兰怎么征服老外 vs. 茅台出海卡在哪里",
          tracks: [
            {
              title: "成功破圈剧本（日本威士忌 / 墨西哥龙舌兰）",
              subtitle: "先兑汽水鸡尾酒进夜店餐桌，再砸大钱买下欧美渠道网",
              tone: "core",
              steps: [
                {
                  step: "第一步",
                  title: "兑成低度潮饮破冰",
                  badge: "降低辛辣门槛",
                  metric: "苏打水嗨棒 / 玛格丽特",
                  note: "加苏打水或调成鸡尾酒，先让欧美年轻人在酒吧喝习惯。",
                },
                {
                  step: "第二步",
                  title: "直接买下西方酒商巨头",
                  badge: "花钱买现成网点",
                  metric: "三得利千亿并购美国金宾",
                  note: "直接收购欧美本土巨头，一步铺进当地超市和酒吧。",
                },
                {
                  step: "第三步",
                  title: "推年份稀缺酒赚暴利",
                  badge: "奢侈品收割",
                  metric: "山崎高年份一瓶难求",
                  note: "等老外适应口味后，再用东方年份老酒卖出高溢价。",
                },
              ],
            },
            {
              title: "茅台出海真实处境（现实体检）",
              subtitle: "高度纯饮老外嫌冲 + 严查海外倒货回流 + 国企跨国并购受限",
              tone: "risk",
              steps: [
                {
                  step: "买单人群",
                  title: "主要还是海外华人喝",
                  badge: "未破老外主流圈",
                  metric: "港澳与华人圈占大头",
                  note: "虽占中国白酒出口七成，但放到全球洋酒盘子里只是一滴水。",
                },
                {
                  step: "今年阵痛",
                  title: "严查“出口倒流回国内”",
                  badge: "挤掉套利水分",
                  metric: "海外占比缩回约 1%",
                  note: "堵住海外低价拿货倒回国内赚差价的漏洞后，国外收入明显回落。",
                },
                {
                  step: "体制边界",
                  title: "国企难砸千亿跨国买酒商",
                  badge: "十年免费彩票",
                  metric: "估值加价 0 元",
                  note: "地方国企很难像三得利或泡泡玛特那样在海外激进并购或高薪放权。",
                },
              ],
            },
          ],
          callout: {
            title: "普通人算账铁律：别为“出海故事”多掏一分钱溢价",
            body: "就算五年后茅台海外收入翻倍，占公司总盘子依然不到二十分之一。买茅台只按国内收息生意算账，出海当成十年后万一刮中的免费彩票。",
            tone: "warn",
          },
        },
        appendix: {
          title: "📊 点击展开白酒出口与茅台海外收入精确数字",
          items: [
            { label: "茅台国外主营收入（2025 vs. 2026 前三季）", value: "2025 全年 48.50 亿（-6.52%）→ 2026 前三季 16.41 亿", note: "2026 前三季海外占酒类主营仅 1.25%；海外经销商净减 2 家至 124 家。" },
            { label: "中国白酒占全球烈酒出口份额", value: "出口额约 $8.9 亿（占全球 400+ 亿美元的 ~2.4%）", note: "其中流向中国香港与中国澳门占比近 45%；茅台约占全球烈酒贸易额 1.7%。" },
          ],
        },
      },
      en: {
        title: "Do Foreigners Drink It? Global Playbook vs. Moutai's Overseas Reality",
        stance: "Overseas is barely ~1% of sales—price it at $0 as a free 10-year lottery ticket",
        summary:
          "Don't buy Moutai hoping Westerners will replace domestic drinkers anytime soon. Unlike Japanese whisky or Tequila, pitching 53% neat pours directly to Western palates faces steep hurdles, and anti-arbitrage cleanup trimmed overseas sales back to roughly 1%.",
        diagram: {
          mode: "flowchart",
          caption: "How Suntory & Tequila conquered the West vs. Moutai's current limits",
          tracks: [
            {
              title: "Proven Global Playbook (Japanese Whisky / Tequila)",
              subtitle: "Lower flavor barriers via cocktails, then buy Western distribution",
              tone: "core",
              steps: [
                {
                  step: "STEP 1",
                  title: "Low-ABV Mixology Entry",
                  badge: "Easy Entry",
                  metric: "Highball / Margarita",
                  note: "Soda highballs and cocktails onboarded mainstream Western bar patrons first.",
                },
                {
                  step: "STEP 2",
                  title: "Acquire Western Distributors",
                  badge: "M&A Shortcut",
                  metric: "Suntory $16B Beam Deal",
                  note: "Buying an established Western major skips decades of channel building.",
                },
                {
                  step: "STEP 3",
                  title: "Harvest Aged Luxury",
                  badge: "High Margin",
                  metric: "Yamazaki Aged Releases",
                  note: "Once palates adapt, craft scarcity commands luxury pricing.",
                },
              ],
            },
            {
              title: "Moutai's Reality Check",
              subtitle: "Diaspora reliance + gray-market cleanup + SOE M&A limits",
              tone: "risk",
              steps: [
                {
                  step: "BUYERS",
                  title: "Mostly Overseas Chinese",
                  badge: "Diaspora Core",
                  metric: "HK/Macau ~45% of China exports",
                  note: "Tiny ~1.7% sliver of global spirits trade.",
                },
                {
                  step: "2026 RESET",
                  title: "Stopping Gray Re-Imports",
                  badge: "Cleanup",
                  metric: "~1.3% of Liquor Sales",
                  note: "Curbing cheap overseas bottles flowing back into China trimmed volume.",
                },
                {
                  step: "SOE CAP",
                  title: "Cross-Border M&A Constraints",
                  badge: "Free Option",
                  metric: "$0 Valuation Premium",
                  note: "State governance limits $10B+ foreign acquisitions.",
                },
              ],
            },
          ],
          callout: {
            title: "Valuation Rule: Pay $0 Upfront for Overseas Hype",
            body: "Even doubling overseas revenue by 2030 leaves it under 5% of total sales. Value Moutai strictly on domestic dividends.",
            tone: "warn",
          },
        },
        appendix: {
          title: "📊 Click to expand exact overseas & export statistics",
          items: [
            { label: "Moutai Overseas Revenue", value: "FY25 RMB 4.85B (−6.52%) → 9M26 RMB 1.641B (1.25% share)", note: "Overseas dealer count trimmed by 2 to 124 in 9M26." },
            { label: "China Baijiu Share of Global Spirits Exports", value: "~$890M (~2.4% of $40B+ global exports)", note: "Moutai accounts for ~70% of China baijiu exports." },
          ],
        },
      },
    },
    {
      id: "redflags",
      released: true,
      layout: "flow",
      source: "贵州茅台 2026 三季报资产负债表、扩产工程公告及税改测算",
      zh: {
        title: "四大财报排雷：哪些是虚惊一场，哪些是真扣钱风险？",
        stance: "预收款大跌是“换了收银台”虚惊一场；两千亿现金不能全算你的，消费税才是真风险",
        summary:
          "普通人看茅台财报最容易被四个问题绕晕：我们把枯燥的会计数字藏进底部折叠区，外层只用大白话分清两个“假警报”和两个“真风险”。",
        flow: {
          caption: "茅台四大财务与政策疑点一图说清（精确到亿的拆账请点下方详情）",
          kickers: ["表面看到的怪象", "大白话底层真相", "对投资人的真实影响"],
          stages: [
            {
              title: "假警报 ①：预收货款与银行汇票双双大降",
              badge: "渠道去水分",
              tone: "fast",
              bottleneck: "账面“经销商提前打的货款”少了近四分之三，很多人以为酒卖不动了。",
              catalyst: "其实一部分押金换了个会计科目存放，大头是因为过半的酒改在官方 App 现买现发、不再攒预收款；同时系列酒停掉了“收银行汇票给酒商硬塞货”的老套路。",
              result: "渠道水分挤得更干净了，是健康信号而非崩盘。",
              metric: "换收银台 + 停收汇票压货",
            },
            {
              title: "假数字 ②：账面现金 500 亿？其实藏着两千亿现金池",
              badge: "看清真家底",
              tone: "mid",
              bottleneck: "只看第一行“货币资金”会低估家底；但全算成股东的钱又会高估。",
              catalyst: "茅台旗下的内部财务公司把一千五百多亿现金存进了其他银行收利息，总现金池超两千亿；但里面有一部分是茅台集团兄弟公司存进来的钱。",
              result: "扣掉集团存款和日常周转金后，真正属于股东的“净多余现金”约 1,200 亿；仓库里的老酒原料绝不能重复加计。",
              metric: "股东净多余现金 ~1,200 亿",
            },
            {
              title: "真风险 ①：消费税如果改到零售店按卖价收",
              badge: "最大政策变数",
              tone: "warn",
              bottleneck: "现在消费税按较低的出厂环节收，一旦税改后移到零售终端按实际卖价计税。",
              catalyst: "在经济平淡期，茅台很难把多出来的税 100% 转嫁给买酒的人，大概率要自己扛一半。",
              result: "会让全年利润一次性少掉约一成左右，但也会顺手淘汰掉扛不住税的中小酒厂。",
              metric: "潜在利润冲击约 −6% ~ −12%",
            },
            {
              title: "真风险 ②：百亿扩产新厂陆续完工，先扣折旧、五年后才出酒",
              badge: "时间差摩擦",
              tone: "mid",
              bottleneck: "前几年投建的扩产新厂房在今明两年陆续完工，马上要开始每年扣折旧费。",
              catalyst: "但酱香酒酿出来必须存满 5 年才能卖钱，眼前只有折旧成本、没有新增卖酒收入。",
              result: "短期毛利率会有轻微摩擦；好在酒厂可灵活控产，多酿的酒存成年份老酒反而升值。",
              metric: "5 年陈酿时间差",
            },
          ],
        },
        deepDives: [
          {
            tag: "巴菲特拷问",
            prompt: "点开看门道：账上躺着两千亿现金只赚不到 2% 银行利息，为什么不分掉？",
            summary: "算一笔巴菲特最看重的回报率账：茅台酿酒本行回报率奇高（超 100%），但留太多现金存银行吃不到 2% 的低息，反而拉低了整体资金效率——这正是茅台必须把近八成利润分给股东的原因。",
            points: [
              {
                label: "为什么每年分红比例提到了近八成？",
                value: "留着吃低息不如分给股东",
                text: "与其让钱趴在账上吃微薄存款利息，不如直接发给股东（外加买回自家股票销毁），这是成熟现金牛最负责任的做法。",
              },
              {
                label: "为什么没像美股烟草公司那样把现金全分空？",
                value: "国企安全垫 + 5 年存酒周期",
                text: "地方国企讲究零借债稳健经营，留足现金垫子应对行业寒冬和五年基酒周转，虽然没那么激进，但绝无债务爆雷风险。",
              },
            ],
            more: {
              buttonLabel: "查看三季报资产负债表异动与 1,200 亿净现金精确推导表",
              title: "2026 三季度末资产负债表核心科目异动 & 净现金扣减明细",
              intro: "精确到亿元的法定三季报原始数字核验：",
              items: [
                { label: "合同负债 + 其他应付款定量轧差", value: "合同负债 80.07→20.84 亿（-59.23 亿）", note: "同期其他应付款 52.98→68.88 亿（+15.90 亿代售押金等）；两项轧差后蓄水池净释 43.33 亿元（转 i茅台现结+停止季末催款）。" },
                { label: "应收款项融资（银行承兑汇票）暴跌", value: "44.57 亿 → 6.71 亿（-84.95%）", note: "减少 37.86 亿元，印证系列酒彻底停止收承兑汇票向经销商压货。" },
                { label: "2,059.83 亿广义现金池与净现金扣减桥", value: "货币资金 499.27 亿 + 拆出资金 1,560.56 亿", note: "扣减财务公司吸收集团存款 172.72 亿、少数股东份额及法定准备金约 220 亿、12 月中期分红及日常周转预留约 467 亿 ≈ 1,200 亿归母超额净现金。" },
                { label: "存货与“十四五”技改扩产工程", value: "存货 613.91 亿 ｜ 技改总投资 155.16 亿", note: "在建工程期末 28.26 亿；155.16 亿技改规划新增 1.98 万吨基酒产能（总产能迈向 ~7.6 万吨），2026–2027 陆续转固，对应成品酒 2031 年后释放。" },
              ],
            },
          },
        ],
      },
      en: {
        title: "Four Financial Checks: False Alarms vs. Real Risks",
        stance: "Prepayment drops are a harmless checkout shift; excise tax reform is the real risk",
        summary:
          "We tucked raw balance-sheet decimals into the expandable drawer below so you can focus on what matters: two harmless accounting illusions and two real profit headwinds.",
        flow: {
          caption: "Two false alarms vs. two real headwinds (click drawer below for exact figures)",
          kickers: ["Headline Scare", "Plain-Language Reality", "What It Means for You"],
          stages: [
            {
              title: "False Alarm 1: Plunging Prepayments & Bank Bills",
              badge: "Cleaner Channels",
              tone: "fast",
              bottleneck: "Dealer prepayments dropped by nearly three-quarters, scaring superficial readers.",
              catalyst: "Some deposits shifted to other payables, while over half of sales moved to instant app checkout; Moutai also stopped taking bank bills to stuff Series inventory.",
              result: "Healthier channels with less artificial leverage—not a demand collapse.",
              metric: "Instant App Checkout",
            },
            {
              title: "Illusion 2: The RMB 200B+ Finance-Company Cash Pool",
              badge: "True Net Cash",
              tone: "mid",
              bottleneck: "Headline cash looks small (~50B), while total interbank cash tops 200B.",
              catalyst: "Moutai's internal finance unit places ~156B in banks, partly funded by parent-group deposits.",
              result: "Credit a conservative RMB 120B of true excess shareholder cash—and never double-count base-liquor inventory.",
              metric: "~RMB 120B Excess Cash",
            },
            {
              title: "Real Risk 1: Retail-Stage Excise Tax Reform",
              badge: "Policy Watch",
              tone: "warn",
              bottleneck: "Excise taxes are currently levied on lower factory-gate prices.",
              catalyst: "If tax collection shifts to retail prices and Moutai absorbs half the hike in a soft economy.",
              result: "Could trim annual net profit by ~6%–12% one-off, while squeezing out smaller rivals.",
              metric: "−6% to −12% Profit Test",
            },
            {
              title: "Real Risk 2: Expansion Depreciation vs. 5-Year Aging",
              badge: "Timing Lag",
              tone: "mid",
              bottleneck: "New distillery facilities completing in 2026–2027 trigger immediate depreciation.",
              catalyst: "Newly brewed base liquor must age five years before it can be blended and sold.",
              result: "Expect minor near-term margin friction, buffered by flexible production pacing.",
              metric: "5-Year Aging Lag",
            },
          ],
        },
        appendix: {
          title: "📊 Click to expand exact Q3 2026 balance-sheet & CapEx figures",
          items: [
            { label: "Contract Liabilities & Other Payables", value: "Contract Liab RMB 8.01B → 2.08B (−73.97%)", note: "Other payables rose RMB 5.30B → 6.89B (+1.59B); net prepayment release = RMB 4.33B." },
            { label: "Receivables Financing (Bank Acceptance Bills)", value: "RMB 4.46B → 0.67B (−84.95%)", note: "Confirms Series liquor halted bill-financed channel stuffing." },
            { label: "Total Cash Pool → Attributable Excess Cash", value: "RMB 49.93B cash + 156.06B interbank = 205.98B", note: "Less RMB 17.27B group deposits, minority share, and working buffer ≈ RMB 120B excess cash." },
            { label: "Base-Liquor Inventory & Expansion Project", value: "Inventory RMB 61.39B ｜ Project CapEx RMB 15.52B", note: "Adds ~19.8k tons/yr base-liquor capacity; finished liquor releases post-2031." },
          ],
        },
      },
    },
    {
      id: "governance",
      released: true,
      layout: "compare",
      source: "贵州茅台回购注销公告、12 月中期分红公告及全国渠道商会纪要",
      zh: {
        title: "分红与管家：新掌门砍掉关系户 vs. 买国企必盯的底线",
        stance: "上任一年砍掉体外关系户、刚发完三百多亿中期红包，明年 4 月续签高分红承诺是关键",
        summary:
          "茅台是典型的贵州地方国企（国资持股超六成）。新董事长陈华上任一年多来干得很实在：不硬撑虚高酒价泡沫，果断收回外部关系户的赚钱配额，年底又把三百多亿中期现金分红打进了股东账户。",
        compare: {
          left: {
            name: "对普通小股东实打实的四件好事",
            lines: [
              "砍掉体外吸血关系户：收回外部合资贸易公司的卖酒配额并直接清算，把肥肉留给上市公司全体股东。",
              "放下架子讨好真实消费者：12 月底渠道大会直接撤掉领导主席台，废除逼酒商囤货旧习。",
              "分红真金白银不含糊：每年把近八成利润分掉，12 月中旬刚把创纪录的中期大红包打到股民账上。",
              "不搞高管低价期权、真买股销毁：没有员工期权摊薄你的股份，还连续掏真金白银买回自家股票直接销毁。",
            ],
          },
          right: {
            name: "买国企必须留心盯紧的四条边界",
            lines: [
              "掌门人任期轮换：国企领导按组织安排轮换，不会像民企创始人那样押上全部身家搞十年激进创新。",
              "明年 4 月新分红承诺悬念：上一轮“每年分红不低于 75%”今年底刚好到期，明年 4 月年报必须盯紧能不能原样续签。",
              "盯防关联费用涨价：要留意集团收的商标费、租地费或内部采购有没有变相多收上市公司钱。",
              "严防拿账上巨款乱跨界：账上两千亿现金最怕去投跟卖酒无关的亏损项目。",
            ],
          },
        },
        appendix: {
          title: "📊 点击展开股权结构、历次分红回购与机构持仓精确档案",
          items: [
            { label: "贵州国资控股比例（2026 三季度末）", value: "合计持股超 61%", note: "茅台集团 54.50%（6.81 亿股）+ 贵州国资运营 4.56% + 茅台技开公司 2.23%。" },
            { label: "2025 全年与 2026 中期现金分红", value: "2025 分红 650.33 亿（79%）/ 2026 中期 320.02 亿", note: "2026 中期每股派现 25.60 元（含税），已于 2026 年 12 月 18 日除权发放。" },
            { label: "两轮注销式回购与最新总股本", value: "总股本缩至 1,250,081,601 股（12.5008 亿股）", note: "继首轮约 60 亿回购注销后，第二轮约 30 亿元（218.86 万股）已于 2026 年 5 月底完成注销，员工股权激励费用为 0。" },
            { label: "前十大长线机构动向（2026 三季度末）", value: "北向资金 4.42%（5,526 万股）/ 中国人寿 0.41%", note: "招商中证白酒指数持股 0.39%；上证 50 指数基金与沪深 300 指数基金退出前十，筹码向长线红利险资沉淀。" },
          ],
        },
      },
      en: {
        title: "Payouts & Stewardship: Cutting Rent-Seekers vs. SOE Watchpoints",
        stance: "New leadership cut external middlemen and paid record interim cash; April 2027 payout renewal is key",
        summary:
          "Guizhou state entities own over 60% of Moutai. Since late 2025, Chairman Chen Hua has shut down external quota JVs, cancelled repurchased shares, and wired a record interim dividend to shareholders in mid-December.",
        compare: {
          left: {
            name: "Four Real Wins for Minority Shareholders",
            lines: [
              "Shutting external middlemen: Reclaimed quotas from outside JVs and group trading arms back into the listed stock.",
              "Humble channel reset: Scrapped the VIP stage at December's partner summit and ended forced dealer hoarding.",
              "Generous cash payouts: Nearly four-fifths of annual profit paid out in cash, including December's record interim check.",
              "Zero stock dilution + real share retirement: Zero employee option dilution, paired with cash buybacks cancelled outright.",
            ],
          },
          right: {
            name: "Four SOE Boundaries to Keep Policing",
            lines: [
              "Rotating executives: State-appointed tenures favor steady stewardship over bold decade-long product bets.",
              "April 2027 dividend renewal: Current ≥75% payout commitment ends in 2026; verify ≥75% renewal in April's annual report.",
              "Related-party fees: Watch parent-group trademark, land lease, and procurement terms.",
              "Cash discipline: Guard against non-liquor diversification draining the RMB 200B+ cash pile.",
            ],
          },
        },
        appendix: {
          title: "📊 Click to expand exact ownership, buyback & dividend records",
          items: [
            { label: "State Ownership (Q3 2026)", value: ">61% combined Guizhou state stake", note: "Moutai Group 54.50%, Guizhou State Capital OpCo 4.56%, Tech Dev Co 2.23%." },
            { label: "Dividends & Share Cancellations", value: "FY25 RMB 65.03B (79%) + 1H26 RMB 32.00B (RMB 25.60/sh)", note: "2nd buyback round (RMB 3.0B / 2.19M shares) cancelled May 2026; share count = 1,250,081,601." },
            { label: "Institutional Register", value: "Northbound Connect 4.42% / China Life 0.41%", note: "Broad index ETFs rotated out of top 10, concentrating float in dividend-focused holders." },
          ],
        },
      },
    },
    {
      id: "scenarios",
      released: true,
      layout: "scenarios",
      source: "卖酒主业估值 + 1,200 亿股东净多余现金测算（对比 2026 年底参考价 1,532 元）",
      zh: {
        title: "现在贵不贵？三档合理股价与四条逃生红线",
        stance: "现价 1,532 元比正常合理价（1,464 元）略贵一点：老股东拿住收息，新资金等 1,200–1,350 元捡漏",
        summary:
          "给茅台算身价非常简单：把“卖酒生意的价值”加上“账上属于股东的多余净现金”。经过 12 月底反弹后，现价已经不算便宜货——手里有的可以安心拿住每年收分红，还没买的千万别追高，耐心等市场悲观砸出 4% 以上股息率再捡漏。",
        scenarios: {
          caption: "贵州茅台三档合理股价标尺（对比最新参考价 1,532 元）",
          cards: [
            {
              tag: "悲观情景 · 恐慌砸出的铁底",
              title: "酒价跌破千五 + 消费税重税落地",
              headline: "1,056 元",
              tone: "bear",
              range: { min: 980, max: 1130, scaleMax: 2100, baseline: 1532, baselineLabel: "现价 1,532", unit: "元" },
              metrics: [
                { label: "到手股息率", value: "约 5.0%（极划算）" },
                { label: "主业回本年数", value: "15 倍市盈率" },
                { label: "对比现价", value: "下跌约三成" },
              ],
              premise: "飞天市场价跌破 1,500 元导致酒商不敢进货，外加消费税改到零售端收吃掉一成利润。",
              verdict: "真跌到一千出头，光每年收 5% 分红就完胜银行理财，是十年一遇的铁底。",
            },
            {
              tag: "基准情景 · 正常年景合理价",
              title: "酒价稳在千七 + 延续近八成分红",
              headline: "1,464 元",
              tone: "base",
              range: { min: 1380, max: 1560, scaleMax: 2100, baseline: 1532, baselineLabel: "现价 1,532", unit: "元" },
              metrics: [
                { label: "到手股息率", value: "约 3.8%" },
                { label: "主业回本年数", value: "20 倍市盈率" },
                { label: "舒服买点", value: "1,200–1,350 元" },
              ],
              premise: "飞天市场价稳在 1,700 元上下，官方直卖稳步赚钱，明年 4 月续签不低于 75% 的分红承诺。",
              verdict: "现价 1,532 元处在合理区间上沿，持有每年赚 7%–8% 慢钱没问题，新买请等回调到千三附近。",
            },
            {
              tag: "乐观情景 · 情绪过热止盈区",
              title: "经济饭局大回暖 + 酒价重回两千",
              headline: "1,896 元",
              tone: "bull",
              range: { min: 1780, max: 2020, scaleMax: 2100, baseline: 1532, baselineLabel: "现价 1,532", unit: "元" },
              metrics: [
                { label: "到手股息率", value: "跌至约 3.0%" },
                { label: "主业回本年数", value: "25 倍市盈率" },
                { label: "操作纪律", value: "超 1,850 元减半仓" },
              ],
              premise: "商务宴请大幅回暖把飞天重新推上 2,000 元，直营店与年份老酒顺势涨价。",
              verdict: "一旦涨破 1,850 元，股息率跌破 3% 不再划算，果断卖出一半落袋为安。",
            },
          ],
          gauges: {
            title: "普通人必记的 4 条“认错逃生红线”与 2 个观察哨",
            items: [
              { index: "01", label: "逃生红线 · 散瓶跌破 1,499 元", signal: "飞天市场散瓶价连续两个月跌破 1,499 元，说明官方 App 的 1,639 元再也没人抢了。" },
              { index: "02", label: "逃生红线 · 分红比例降到七成以下", signal: "明年 4 月新三年分红规划若把分红底线从 75% 往下砍，收息逻辑立刻破产。" },
              { index: "03", label: "逃生红线 · 主力茅台酒连跌两季", signal: "茅台酒收入连续两个季度同比下滑，且官方 App 销售额不再增长。" },
              { index: "04", label: "逃生红线 · 拿巨款乱搞跨界投资", signal: "拿账上现金去投跟卖酒无关的项目，或重新把低价配额送给体外关系户。" },
              { index: "05", label: "每季观察 · 春节与中秋婚宴开瓶", signal: "看飞天市场价能不能稳在 1,650 元以上，以及 5 款代售年份酒好不好卖。" },
              { index: "06", label: "想赚年轻人快钱看哪里？", signal: "茅台只赚稳健收息慢钱；想抓年轻人高增长，去盯泡泡玛特、东鹏饮料和蜜雪冰城。" },
            ],
          },
        },
        appendix: {
          title: "📊 点击展开三档估值数学公式、2025–2030 盈利预测与二维价格矩阵",
          intro: "估值公式：合理总市值 = 剔除利息后的纯卖酒主业净利 × 目标市盈率 + 1,200 亿元归母超额净现金（613.9 亿基酒存货严禁重复加计；总股本按 12.5008 亿股计）：",
          items: [
            { label: "悲观 / 基准 / 乐观 2027 预计盈利与市值拆解", value: "净利 815 / 870 / 915 亿 → 市值 1.32 / 1.83 / 2.37 万亿", note: "基准情景：2027 预计总净利 870 亿剔除约 25 亿税后超额现金利息 = 纯卖酒净利 845 亿 × 20 倍 + 1,200 亿净现金 = 18,100~18,300 亿（1,448–1,464 元/股）。" },
            { label: "二维敏感性（2027 卖酒净利 845 亿基准下）", value: "15 倍=1,110 元 ｜ 20 倍=1,448–1,464 元 ｜ 23 倍=1,651 元 ｜ 25 倍=1,786 元", note: "若批价破 1,500 致主业净利降至 790 亿，15 倍对应 1,044 元；若批价回 2,000+ 致主业净利达 890 亿，25 倍对应 1,896 元。" },
            { label: "2025–2030 基准五年复合增速预测", value: "总营收 1,721→2,095 亿（+4.0%）/ 净利 823→1,002 亿（+4.0%）", note: "按 78% 分红率测算，每股现金分红预计由 2025 年 52.02 元稳步增至 2027 年 54.28 元、2030 年 62.52 元。" },
          ],
        },
      },
      en: {
        title: "Is It Expensive Now? Three Price Anchors & Four Exit Red Lines",
        stance: "At RMB 1,532 it sits slightly above our RMB 1,464 fair anchor—hold for dividends, buy dips below 1,350",
        summary:
          "Valuing Moutai is straightforward: add the core liquor business to excess shareholder cash. After December's bounce, the stock isn't a bargain—existing holders can sit tight and collect dividends, while new buyers should wait for a pullback above a 4% yield.",
        scenarios: {
          caption: "Three fair-value anchors vs. RMB 1,532 reference price (click drawer below for full model)",
          cards: [
            {
              tag: "BEAR CASE · PANIC FLOOR",
              title: "Spot <1,500 + Retail Excise Tax",
              headline: "RMB 1,056",
              tone: "bear",
              range: { min: 980, max: 1130, scaleMax: 2100, baseline: 1532, baselineLabel: "Spot 1,532", unit: "RMB" },
              metrics: [
                { label: "Dividend Yield", value: "~5.0% (Fat Pitch)" },
                { label: "Core Multiple", value: "15x P/E" },
                { label: "Vs. Current", value: "−31%" },
              ],
              premise: "Street prices break RMB 1,500 and retail-stage excise tax trims profit by ~10%.",
              verdict: "A 5% cash yield creates a generational floor if panic ever hits.",
            },
            {
              tag: "BASE CASE · FAIR VALUE",
              title: "Spot ~1,700 + ~79% Payout Renewed",
              headline: "RMB 1,464",
              tone: "base",
              range: { min: 1380, max: 1560, scaleMax: 2100, baseline: 1532, baselineLabel: "Spot 1,532", unit: "RMB" },
              metrics: [
                { label: "Dividend Yield", value: "~3.8%" },
                { label: "Core Multiple", value: "20x P/E" },
                { label: "Buy Zone", value: "RMB 1,200–1,350" },
              ],
              premise: "Spot holds ~1,700, direct app sales stay steady, and ≥75% payout renews in April 2027.",
              verdict: "Current price is near fair value's upper edge—hold for ~7%–8% annual compounding, buy dips.",
            },
            {
              tag: "BULL CASE · TRIM ZONE",
              title: "Banquet Rebound + Spot >2,000",
              headline: "RMB 1,896",
              tone: "bull",
              range: { min: 1780, max: 2020, scaleMax: 2100, baseline: 1532, baselineLabel: "Spot 1,532", unit: "RMB" },
              metrics: [
                { label: "Dividend Yield", value: "~3.0%" },
                { label: "Core Multiple", value: "25x P/E" },
                { label: "Action", value: "Trim above 1,850" },
              ],
              premise: "Strong business banquet rebound lifts street prices back above RMB 2,000.",
              verdict: "Above RMB 1,850 yield drops below 3%—take half off the table.",
            },
          ],
          gauges: {
            title: "Four Exit Red Lines & Two Watchpoints",
            items: [
              { index: "01", label: "Exit Line · Loose Spot <1,499", signal: "Street loose price stays below RMB 1,499 for two straight months." },
              { index: "02", label: "Exit Line · Payout Cut <70%", signal: "April 2027 dividend plan lowers annual payout floor below 70%." },
              { index: "03", label: "Exit Line · Core Sales Drop", signal: "Flagship Moutai liquor revenue drops YoY for two consecutive quarters." },
              { index: "04", label: "Exit Line · Bad Capital Bets", signal: "Cash diverted into non-liquor projects or outside quota leakage returns." },
              { index: "05", label: "Holiday Check · Wedding & CNY", signal: "Watch spot spread over RMB 1,639 app price and aged consignment sell-through." },
              { index: "06", label: "Youth Growth Alternatives", signal: "For Gen-Z growth, look to Pop Mart, Eastroc, and Mixue—not baijiu." },
            ],
          },
        },
        appendix: {
          title: "📊 Click to expand SOTP valuation math & 2025–2030E forecast schedule",
          items: [
            { label: "Deduped SOTP Formula (1,250.08M shares)", value: "Core Ex-Interest Net × P/E + RMB 120B Excess Cash", note: "2027E Base: RMB 87.0B total net − ~2.5B after-tax excess interest = 84.5B core net × 20x + 120B = RMB 1.81–1.83T (RMB 1,448–1,464/sh)." },
            { label: "2025A → 2030E Base Forecast", value: "Rev RMB 172.1B → 209.5B (+4.0% CAGR) ｜ Net 82.3B → 100.2B", note: "DPS grows from RMB 52.02 (2025A) to RMB 54.28 (2027E) and RMB 62.52 (2030E) at ~78% payout." },
          ],
        },
      },
    },
  ],
};
