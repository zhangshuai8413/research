import type { Book } from "../types";

export const hkexBook: Book = {
  id: "hkex",
  shelf: "company",
  updated: "2026-12-16",
  frame: {
    zh: {
      title: "看懂香港交易所（0388.HK），先抓这 3 个大白话问题",
      points: [
        "1. 前三季净赚 154.3 亿港元（同比 +15%）、IPO 募资飙到全球第二，为什么股价还从高点跌了近 20%？因为 10 月港股日均成交额一度掉到 1,807 亿港元（11 月已反弹 +25% 回 2,262 亿），加上降息预期和保证金利息缩水，市场提前把估值杀到了十年下沿（22.5 倍）。",
        "2. 账上躺着 3,013 亿港元现金和金融资产，港交所真的富得流油吗？千万别看花眼——其中 2,852 亿是券商和客户的押金（100% 不能动），再扣掉 63 亿买交易广场永久总部的尾款和监管底线，真正能自由支配的超额净现金只有 180–200 亿港元（约占市值 4%）。",
        "3. 357 港元、近 4% 股息率现在能买吗？按明年日均成交额 2,400 亿港元的保守基准算，目标价 428 港元（+19.9%，算上分红约 +24%），已经进入左侧价值区；如果成交淡季再砸到 310–345 港元，就是极佳的重仓机会。",
      ],
    },
    en: {
      title: "Read HKEX (0388.HK) through three questions",
      points: [
        "9M26 net profit jumped +15% to HK$15.43B and IPO fundraising ranks #2 globally, yet why is the stock down ~20% from its high? October ADT dipped to HK$180.7B (rebounding +25% to HK$226.2B in November) while margin NII shrank -19%, compressing P/E to a 10-year low band (22.5x FY27E).",
        "With HK$301.3B in cash and financial assets, is HKEX sitting on a massive cash pile? Look closer: HK$285.2B is 100% restricted participant margin and clearing funds; after HQ capex, true excess free net cash is only HK$18–20B (~4.0%–4.4% of market cap).",
        "At HK$357 and a 3.91% dividend yield (90% payout), is it a buy? On a conservative HK$240B FY27E ADT base, our target is HK$428 (+19.9%, ~+24% with dividend)—already in the left-side value zone, with a heavy-hit band at HK$310–345.",
      ],
    },
  },
  zh: {
    title: "香港交易所（0388.HK）：十年估值下沿的制度垄断收费站",
    stance: "综合评分 86.0/100 的港股唯一官方赌场：9M26 净赚 154.3 亿港元（+15%）、90% 高派息（股息率 3.91%），穿透 2,852 亿受限客户押金与保证金降费暗雷后，22.5 倍市盈率已入左侧价值区（重仓区 HK$310–345）",
    blurb:
      "基于 2026 年 12 月 11 日收盘价 HK$357.00 与 2026 年三季报，拆解港交所四笔明账：① 9M26 245.7 亿港元营收如何凭 80.5% 超高利润率变成 154.3 亿归母净利；② 穿透三大暗雷（3,013 亿现金里的 2,852 亿受限押金幻觉、保证金净利息逆势大跌 -19% 与三年降费、Elliott 英国新反垄断索赔）；③ 成交额与利率弹性账本；④ 悲观 HK$283 / 基准 HK$428 / 乐观 HK$594 目标价与四条跟踪指针。",
  },
  en: {
    title: "HKEX (0388.HK): Monopoly Tollbooth Priced Near Its 10-Year Valuation Floor",
    stance: "86.0/100 Gene Score franchise: 9M26 profit +15% (HK$15.43B) with a 90% payout (3.91% yield); even after stripping HK$285.2B restricted margin and NII compression, 22.5x FY27E P/E enters the left-side value zone (heavy buy HK$310–345)",
    blurb:
      "Anchored to Dec 11's HK$357.00 close and 9M26 results: full HK$24.57B → HK$15.43B profit Sankey, three red flags (restricted cash illusion, -19% margin NII & 80→50 bps fee cut, Elliott UK CAT claim), ADT vs. rate sensitivity matrix, and Bear HK$283 / Base HK$428 / Bull HK$594 valuation.",
  },
  chapters: [
    {
      id: "verdict",
      released: true,
      layout: "thesis",
      source: "HKEX 2026 年第三季度业绩报告（截至 2026-09-30）；股价截至 2026-12-11 收盘 (HK$357.00，12/15 约 HK$353.6，52 周 HK$345.20–HK$444.80)",
      zh: {
        title: "一页结论：评分 86.0 的制度垄断收费站，十年估值底部的左脚机会",
        stance: "现价 HK$357 对应明年盈利 22.5 倍、股息率 3.91%（90% 派息）——基准目标 HK$428（含息约 +24%），已进入左侧配置区",
        summary:
          "按 2026 年 12 月 11 日收盘价 HK$357.00（较 52 周高点 HK$444.80 回撤 -19.7%）计算，港交所总市值 4,526.2 亿港元（约 578 亿美元，稀释股本 12.676 亿股），过去 12 个月市盈率 22.9 倍、今年预期 23.1 倍、明年基准 22.5 倍。由于坚持 90% 盈利分红政策，过去 12 个月每股派息 HK$13.95（2026 上半年中期息 HK$7.43，同比 +24%），股息率达 3.91%，向下安全垫扎实。",
        points: [
          {
            judge: "核心判断一：现货、互联互通、IPO 与伦敦金属交易所（LME）四箭齐发",
            contrast: {
              left: "HK$154.3 亿（+15%）",
              leftLabel: "9M26 归母净利润（EBITDA 率 80.5%）",
              right: "HK$4,103 亿（+57%）",
              rightLabel: "前 11 月 130 宗 IPO 募资额（全球第二）",
            },
            anchor:
              "前 9 月港股日均成交额（ADT）达 2,729 亿港元（+6%），北向成交暴涨 +61% 至人民币 3,324 亿，带动互联互通收入飙升 +33% 至 42.89 亿港元；前 11 月 IPO 迎来中际旭创（614 亿港元）、立讯精密等重磅项目（H 股家数从 414 增至 546 家），LME 伦敦金属交易所更凭成交量 +16%（日均 80.9 万手）和连续三年提价实现 EBITDA 暴增 +56%。",
            so: "港交所已不再只靠香港本地炒股吃饭，而是中国资产跨境定价、离岸国债期货（8 月上线 5 年期）与全球金属定价的复合枢纽。",
          },
          {
            judge: "核心判断二：成交额弹性的威力，远大于降息对利息收入的拖累",
            contrast: {
              left: "+HK$13–14 亿净利",
              leftLabel: "全年日均成交额每多 HK$200 亿",
              right: "−HK$4.5–5.5 亿税前",
              rightLabel: "利率每降 50 个基点的利息拖累",
            },
            anchor:
              "市场因为降息周期和保证金利息缩水（-19%）压低估值，却低估了成交量杠杆：全年日均成交额每抬升 200 亿港元，就能增加约 13–14 亿港元净利润（每股盈利增厚 +6.5%–7.0%），轻松盖过 50 个基点降息的负面影响。",
            so: "买港交所的核心是买“成交量与新股活水”的看涨期权，同时每年稳收近 4% 的现金分红。",
          },
          {
            judge: "核心判断三：估值已落回十年下沿，左侧建仓、越跌越买",
            contrast: {
              left: "HK$428（+19.9%）",
              leftLabel: "12 个月基准目标（含息约 +24%）",
              right: "HK$310–345",
              rightLabel: "重仓击球区（对应 20–22 倍）",
            },
            anchor:
              "10 月港股日均成交一度回落至 1,807 亿港元引发悲观情绪，但 11 月已反弹 +25% 至 2,262 亿港元；目前 22.5 倍前瞻市盈率远低于历史中枢（28–32 倍），南向资金持仓已突破 6.048 万亿港元，结构性抬高成交底盘。",
            so: "HK$350–360 已可左侧分批配置；若淡季把股价再砸进 HK$310–345，闭眼加大仓位。",
          },
        ],
        footnotes: [
          { id: "1", text: "股本与股息核对：基础股本 12.645 亿股、稀释股本 12.676 亿股；9M26 稀释每股收益 HK$12.17；Q3 单季归母净利 48.59 亿港元（同比 -1%、环比 -10%）。" },
          { id: "2", text: "创新增量：ETF 与杠杆产品日均成交达 480 亿港元（+27%），互换通日均人民币 276 亿（+27%），港股 T+1 结算改革瞄准 2028 年下半年落地。" },
        ],
      },
      en: {
        title: "One-Page Verdict: 86.0 Gene Score Monopoly Near Its 10-Year Valuation Floor",
        stance: "At HK$357 (22.5x FY27E P/E, 3.91% yield on 90% payout), HKEX offers ~+24% total return to Base HK$428—left-side value now, heavy buy HK$310–345",
        summary:
          "At Dec 11's HK$357.00 close (-19.7% from HK$444.80 high), HKEX carries a HK$452.6B market cap (~$57.8B; 1,267.6M diluted shares) at 22.9x TTM / 23.1x FY26E / 22.5x FY27E Base P/E. Its 90% payout policy delivers HK$13.95 TTM DPS (1H26 interim HK$7.43, +24%) for a 3.91% yield.",
        points: [
          {
            judge: "Thesis #1: Four engines firing—Cash, Connect, IPOs, and LME",
            contrast: {
              left: "HK$15.43B (+15%)",
              leftLabel: "9M26 net profit (80.5% EBITDA margin)",
              right: "HK$410.3B (+57%)",
              rightLabel: "11M26 IPO proceeds (130 deals, #2 globally)",
            },
            anchor:
              "9M26 headline ADT rose +6% to HK$272.9B while Northbound ADT surged +61% to RMB 332.4B (Stock Connect revenue +33% to HK$4.29B). Major listings (Innolight HK$61.4B, Luxshare, Alibaba HK$80B placement; H-shares 414 → 546) revived primary markets, and LME EBITDA jumped +56% on +16% ADV (809k lots) plus its third straight fee hike.",
            so: "HKEX has evolved into a multi-asset gateway spanning China equities, offshore CGB futures (Aug 2026), Swap Connect, and global metals.",
          },
          {
            judge: "Thesis #2: ADT volume leverage easily dwarfs rate-cut NII drag",
            contrast: {
              left: "+HK$1.3–1.4B NI",
              leftLabel: "Per +HK$20B full-year ADT lift",
              right: "−HK$0.45–0.55B PBT",
              rightLabel: "Per 50 bps rate cut",
            },
            anchor:
              "Every +HK$20B in sustained ADT adds ~HK$1.3–1.4B net profit (+HK$1.05–1.10 EPS, +6.5%–7.0%), overwhelming a 50 bps rate cut's NII drag.",
            so: "You are buying a call option on China/HK capital-market turnover while getting paid ~4% to wait.",
          },
          {
            judge: "Thesis #3: 22.5x P/E sits near a decade low—accumulate on weakness",
            contrast: {
              left: "HK$428 (+19.9%)",
              leftLabel: "12M Base target (~+24% w/ div)",
              right: "HK$310–345",
              rightLabel: "Heavy-hit buy band (20–22x)",
            },
            anchor:
              "After dipping to HK$180.7B in October, November ADT rebounded +25% to HK$226.2B, underpinned by HK$6.048T in Southbound holdings.",
            so: "Begin left-side accumulation at HK$350–360 and scale heavily if turnover lulls pull shares into HK$310–345.",
          },
        ],
        footnotes: [
          { id: "1", text: "Shares: 1,264.5M basic / 1,267.6M diluted; 9M26 diluted EPS HK$12.17; Q3 standalone NI HK$4,859M (-1% YoY, -10% QoQ)." },
          { id: "2", text: "Growth rails: ETP ADT HK$48.0B (+27%), Swap Connect RMB 27.6B/day (+27%), T+1 settlement targeted for 2H 2028." },
        ],
      },
    },

    {
      id: "pnl-sankey",
      released: true,
      layout: "sankey",
      source: "HKEX 2026 年前三季度分部业绩公告（单位：亿港元）",
      zh: {
        title: "9M26 利润流向：80.5% 超高利润率，245.7 亿港元如何变成 154.3 亿净利？",
        stance: "现货板块独占 62.3% 息税折旧摊销前利润（EBITDA 率高达 92.0%），LME 商品板块异军突起暴涨 +56%",
        summary:
          "2026 年前三季度港交所五大板块合计营收 245.7 亿港元（同比 +12%）：现货 132.9 亿 + 股本及金融衍生品 48.9 亿 + 商品（LME）29.1 亿 + 数据及连接 18.4 亿 + 公司项目 16.4 亿。扣掉极低的交易成本 2.0 亿与营业开支 47.6 亿（+7%）后，EBITDA 高达 196.1 亿港元（+14%，利润率 80.5%）；再扣折旧摊销 11.7 亿、财务等 0.5 亿、所得税 29.3 亿（税率 15.92%）及少数股东 0.4 亿，最终录得归母净利润 154.3 亿港元（+15%）。",
        sankey: {
          caption: "港交所 9M26 分部营收至归母净利润全流向（单位：亿港元）",
          nodes: [
            { id: "cash", label: "现货市场", value: 132.93, display: "HK$132.9 亿", column: 0, tone: "core", sublabel: "EBITDA 率 92.0% (+21%)" },
            { id: "deriv", label: "股本与衍生品", value: 48.9, display: "HK$48.9 亿", column: 0, tone: "core", sublabel: "EBITDA -11% (利息拖累)" },
            { id: "lme", label: "商品 (LME)", value: 29.08, display: "HK$29.1 亿", column: 0, tone: "profit", sublabel: "EBITDA +56% · 提价放量" },
            { id: "data", label: "数据与连接", value: 18.35, display: "HK$18.4 亿", column: 0, tone: "profit", sublabel: "EBITDA 率 81.4% (+12%)" },
            { id: "corp", label: "公司项目", value: 16.43, display: "HK$16.4 亿", column: 0, tone: "neutral", sublabel: "含 3.07 亿一次性股权收益" },
            { id: "rev", label: "集团总营收", value: 245.69, display: "HK$245.7 亿", column: 1, tone: "core", sublabel: "同比 +12%" },
            { id: "opex", label: "营业开支与交易成本", value: 49.59, display: "HK$49.6 亿", column: 2, tone: "cost", sublabel: "开支 47.6 亿 + 交易 2.0 亿" },
            { id: "ebitda", label: "集团 EBITDA", value: 196.1, display: "HK$196.1 亿", column: 2, tone: "profit", sublabel: "利润率 80.5% (+14%)" },
            { id: "deduct", label: "折旧、税费及少数股东", value: 41.83, display: "HK$41.8 亿", column: 3, tone: "cost", sublabel: "税 29.3 亿 + 折旧 11.7 亿" },
            { id: "ni", label: "归母净利润", value: 154.27, display: "HK$154.3 亿", column: 3, tone: "profit", sublabel: "同比 +15% · 每股 HK$12.17" },
          ],
          links: [
            { from: "cash", to: "rev", value: 132.93, tone: "core" },
            { from: "deriv", to: "rev", value: 48.9, tone: "core" },
            { from: "lme", to: "rev", value: 29.08, tone: "profit" },
            { from: "data", to: "rev", value: 18.35, tone: "profit" },
            { from: "corp", to: "rev", value: 16.43, tone: "neutral" },
            { from: "rev", to: "opex", value: 49.59, tone: "cost" },
            { from: "rev", to: "ebitda", value: 196.1, tone: "profit" },
            { from: "ebitda", to: "deduct", value: 41.83, tone: "cost" },
            { from: "ebitda", to: "ni", value: 154.27, tone: "profit" },
          ],
          callout: {
            title: "五大板块 EBITDA 精确核对（合计 196.1 亿港元）",
            body: "现货 122.2 亿（92.0%）+ 衍生品 38.8 亿（82.6%）+ 商品 LME 19.6 亿（67.3%）+ 数据连接 14.9 亿（81.4%）+ 公司项目 0.6 亿 = 196.1 亿港元。",
            tone: "info",
          },
        },
      },
      en: {
        title: "9M26 P&L Sankey: 80.5% EBITDA Margin Turns HK$24.57B Into HK$15.43B Net Profit",
        stance: "Cash equities generate 62.3% of group EBITDA (92.0% margin), while LME Commodities surged +56% on volume and fee hikes",
        summary:
          "9M26 revenue rose +12% to HK$24.57B across Cash (HK$13.29B), Derivatives (HK$4.89B), Commodities (HK$2.91B), Data & Connectivity (HK$1.84B), and Corporate (HK$1.64B). Deducting HK$0.20B transaction costs and HK$4.76B OpEx (+7%) yields HK$19.61B EBITDA (80.5% margin, +14%) and HK$15.43B attributable net profit (+15%) after D&A (HK$1.17B), tax (HK$2.93B, 15.92%), and NCI (HK$0.04B).",
        sankey: {
          caption: "HKEX 9M26 Segment Revenue to Attributable Profit Flow (HK$B)",
          nodes: [
            { id: "cash", label: "Cash Equities", value: 132.93, display: "HK$13.29B", column: 0, tone: "core", sublabel: "92.0% EBITDA (+21%)" },
            { id: "deriv", label: "Derivatives", value: 48.9, display: "HK$4.89B", column: 0, tone: "core", sublabel: "-11% (NII drag)" },
            { id: "lme", label: "Commodities (LME)", value: 29.08, display: "HK$2.91B", column: 0, tone: "profit", sublabel: "+56% EBITDA" },
            { id: "data", label: "Data & Conn.", value: 18.35, display: "HK$1.84B", column: 0, tone: "profit", sublabel: "81.4% EBITDA (+12%)" },
            { id: "corp", label: "Corporate", value: 16.43, display: "HK$1.64B", column: 0, tone: "neutral", sublabel: "Incl. HK$307M one-off" },
            { id: "rev", label: "Total Revenue", value: 245.69, display: "HK$24.57B", column: 1, tone: "core", sublabel: "+12% YoY" },
            { id: "opex", label: "OpEx & Txn Cost", value: 49.59, display: "HK$4.96B", column: 2, tone: "cost", sublabel: "OpEx 4.76B + Txn 0.20B" },
            { id: "ebitda", label: "Group EBITDA", value: 196.1, display: "HK$19.61B", column: 2, tone: "profit", sublabel: "80.5% margin (+14%)" },
            { id: "deduct", label: "D&A, Tax & NCI", value: 41.83, display: "HK$4.18B", column: 3, tone: "cost", sublabel: "Tax 2.93B + D&A 1.17B" },
            { id: "ni", label: "Attributable NI", value: 154.27, display: "HK$15.43B", column: 3, tone: "profit", sublabel: "+15% · HK$12.17 EPS" },
          ],
          links: [
            { from: "cash", to: "rev", value: 132.93, tone: "core" },
            { from: "deriv", to: "rev", value: 48.9, tone: "core" },
            { from: "lme", to: "rev", value: 29.08, tone: "profit" },
            { from: "data", to: "rev", value: 18.35, tone: "profit" },
            { from: "corp", to: "rev", value: 16.43, tone: "neutral" },
            { from: "rev", to: "opex", value: 49.59, tone: "cost" },
            { from: "rev", to: "ebitda", value: 196.1, tone: "profit" },
            { from: "ebitda", to: "deduct", value: 41.83, tone: "cost" },
            { from: "ebitda", to: "ni", value: 154.27, tone: "profit" },
          ],
          callout: {
            title: "Segment EBITDA Reconciliation (Total HK$19.61B)",
            body: "Cash HK$12.22B (92.0%) + Derivatives HK$3.88B (82.6%) + Commodities HK$1.96B (67.3%) + Data HK$1.49B (81.4%) + Corporate HK$0.06B = HK$19.61B.",
            tone: "info",
          },
        },
      },
    },

    {
      id: "cash-bridge",
      released: true,
      layout: "bridge",
      source: "HKEX 2026 Q3 资产负债表与交易广场总部收购公告",
      zh: {
        title: "资产负债表排雷：3,013 亿现金的幻觉，真正能动的自由现金只有 180–200 亿",
        stance: "总资产 4,741 亿港元里，有 2,852 亿是替券商代管的客户押金，一分钱都不能拿来分红或回购",
        summary:
          "新手看港交所资产负债表最容易犯的错，就是看到 3,012.8 亿港元现金及金融资产就以为“现金占了市值三分之二”。把替客户代管的保证金、结算所基金、监管营运底金和 63 亿收购中环交易广场永久总部的尾款逐一扣完，港交所真正的超额自由净现金只有 180–200 亿港元（约占总市值 4.0%–4.4%）。",
        bridge: {
          caption: "港交所账面现金还原：从 3,013 亿表内资金到真实超额自由净现金（亿港元）",
          steps: [
            {
              label: "表内现金及金融资产总额",
              value: 3012.8,
              kind: "base",
              display: "HK$3,012.8 亿",
              note: "占总资产 4,740.9 亿港元的 63.5%，表面看着极其庞大。",
            },
            {
              label: "− 参与者保证金（100% 受限客户资金）",
              value: 2505.1,
              kind: "sub",
              display: "−HK$2,505.1 亿",
              note: "期货及结算参与者存放在港交所的交易保证金，归客户所有，严禁挪用。",
            },
            {
              label: "− 结算所基金（100% 风险兜底池）",
              value: 347.0,
              kind: "sub",
              display: "−HK$347.0 亿",
              note: "用于防范极端市场违约的法定隔离池，不能用于股东分配。",
            },
            {
              label: "+ 自有公司资金调整（净口径约 379 亿）",
              value: 218.3,
              kind: "add",
              display: "自有 ~HK$379 亿",
              note: "剔除受限资金并归集自有投资组合后，港交所自有公司资金约 379 亿港元（几乎无债：借贷仅 1.51 亿 + 租赁 7.41 亿）。",
            },
            {
              label: "− 总部尾款（11.5 亿）与监管营运底金",
              value: 189.0,
              kind: "sub",
              display: "−HK$189.0 亿",
              note: "63 亿收购交易广场总部尚余 11.49 亿尾款，叠加法定资本要求与日常营运留存。",
            },
            {
              label: "= 真正可自由支配的超额净现金",
              value: 190.0,
              kind: "total",
              display: "HK$180–200 亿",
              note: "仅占总市值 4.0%–4.4%——安全稳健，但估值时绝不能把 3,000 亿当成净现金去打折。",
            },
          ],
        },
        deepDives: [
          {
            tag: "三大暗雷",
            prompt: "除了现金幻觉，保证金利息缩水和 Elliott 新官司有多大杀伤力？",
            summary: "核心结论：保证金净利息确实在结构性收缩（且未来三年还要降费），但 Elliott 的英国反垄断官司最坏赔付不到总市值的 0.8%，属于“吓人但不伤筋动骨”。",
            points: [
              {
                label: "暗雷一：保证金池子变大了，利息收入反而少了 19%",
                value: "规模 +22.4% · 利息反跌 -19%",
                text: "9M26 保证金池扩至 2,897 亿港元，但为了留住大机构，港交所提高了给客户的返息比例，导致净投资收益率从 1.46% 滑落到 0.97%（净利息从 25.95 亿跌至 21.04 亿）。",
              },
              {
                label: "暗雷二：2026 年底起连续三年下调现金保证金手续费",
                value: "80 个基点 → 50 个基点",
                text: "自 2026 年 12 月 31 日起至 2028 年，港交所每年下调 10 个基点现金保证金手续费；另外 9M26 公司资金里含 3.07 亿港元一次性未上市股权浮盈，明年基数偏高。",
              },
              {
                label: "暗雷三：对冲基金 Elliott 提起新反垄断索赔",
                value: "最坏 4.56 亿美元（<0.8% 市值）",
                text: "2026 年 9 月 3 日 Elliott 向英国竞争上诉法庭（CAT）就历史镍事件提起新索赔且尚未计提拨备，但即便按全额最坏 35.6 亿港元算，也只合每股不到 HK$2.8，完全可控。",
              },
            ],
            more: {
              buttonLabel: "继续深挖：港交所三项暗雷量化底账",
              title: "港交所财务与法务排雷明细",
              intro: "把三颗暗雷折算成对市值和每股盈利的精确影响，方便在回调时保持冷静：",
              items: [
                { label: "受限客户资金剔除", value: "2,852.1 亿港元", note: "参与者保证金 2,505.1 亿 + 结算所基金 347.0 亿，100% 隔离" },
                { label: "交易广场总部资本开支", value: "总价 63 亿（剩余 11.49 亿）", note: "永久自持中环总部，一次性消耗部分自有现金" },
                { label: "保证金收益率与降费", value: "1.46% → 0.97% · 手续费 80 → 50 个基点", note: "2026/12/31 至 2028 年分三年下调，缓释依赖利息收入的周期性" },
                { label: "Elliott 英国 CAT 索赔", value: "上限约 4.56 亿美元（35.6 亿港元）", note: "占总市值不足 0.8%（<HK$2.8/股），属情绪扰动而非基本面重伤" },
              ],
            },
          },
        ],
      },
      en: {
        title: "Balance-Sheet Audit: Stripping the HK$301B Cash Illusion Down to HK$18–20B",
        stance: "Of HK$474.1B total assets, HK$285.2B is 100% restricted participant margin and clearing funds—never treat it as distributable cash",
        summary:
          "Headline cash and financial assets of HK$301.3B look enormous until restricted margin (HK$250.5B), clearing funds (HK$34.7B), One Exchange Square HQ capex (HK$1.15B remaining of HK$6.3B), and regulatory buffers are stripped out—leaving HK$18–20B in true excess free net cash (~4.0%–4.4% of cap).",
        bridge: {
          caption: "HKEX Cash Reality Bridge: Total Financial Assets to Excess Free Net Cash (HK$B)",
          steps: [
            {
              label: "Total Cash & Financial Assets",
              value: 3012.8,
              kind: "base",
              display: "HK$301.28B",
              note: "63.5% of HK$474.09B total assets—mostly client-owned.",
            },
            {
              label: "− Participant Margin (100% Restricted)",
              value: 2505.1,
              kind: "sub",
              display: "−HK$250.51B",
              note: "Segregated derivatives and clearing collateral belonging to participants.",
            },
            {
              label: "− Clearing House Funds (100% Restricted)",
              value: 347.0,
              kind: "sub",
              display: "−HK$34.70B",
              note: "Default-waterfall protection pool unavailable for dividends.",
            },
            {
              label: "+ Corporate Funds Aggregation (~HK$37.9B)",
              value: 218.3,
              kind: "add",
              display: "Corp ~HK$37.9B",
              note: "Virtually debt-free corporate pool (debt HK$151M + leases HK$741M).",
            },
            {
              label: "− HQ CapEx Remainder & Regulatory Buffers",
              value: 189.0,
              kind: "sub",
              display: "−HK$18.90B",
              note: "HK$1.15B remaining HQ purchase payments plus statutory capital reserves.",
            },
            {
              label: "= True Excess Free Net Cash",
              value: 190.0,
              kind: "total",
              display: "HK$18–20B",
              note: "4.0%–4.4% of market cap—clean and debt-free, without a fake cash discount.",
            },
          ],
        },
      },
    },

    {
      id: "sensitivity-sheet",
      released: true,
      layout: "sheet",
      source: "HKEX 2026 Q3 财报、10–11 月月度市场统计及敏感性测算模型",
      zh: {
        title: "成交额与利率敏感性账本：看懂港交所盈利的唯一核心杠杆",
        stance: "全年日均成交额只要稳在 2,400 亿港元以上，就能完全对冲降息与保证金降费，支撑每股收益稳步创新高",
        summary:
          "港交所固定成本极低（营业开支仅占营收 19.4%），因此成交额一旦上台阶，几乎每一块新增手续费都会直接变成净利润。下方表格一眼看清不同日均成交额（ADT）对应的 2027 年盈利和估值弹性。",
        sheet: {
          caption: "港交所 2027 年日均成交额（ADT）盈利弹性与关键运营指标",
          kpis: [
            { label: "9M26 日均成交额", value: "HK$2,729 亿", note: "同比 +6% · 南向持仓破 6.048 万亿", tone: "good" },
            { label: "11 月成交反弹", value: "HK$2,262 亿", note: "较 10 月低点 1,807 亿强势反弹 +25%", tone: "good" },
            { label: "成交额弹性", value: "+HK$13–14 亿", note: "ADT 每增 200 亿 → EPS 增厚 +6.5%–7%", tone: "good" },
            { label: "利率敏感度", value: "−HK$4.5–5.5 亿", note: "利率每降 50 个基点对税前利润影响", tone: "warn" },
          ],
          headers: ["假设 2027 日均成交额", "预计 FY27E EPS", "对应现价市盈率", "隐含股息率 (90% 派息)"],
          rows: [
            {
              label: "悲观淡市（熊市缩量）",
              tone: "bad",
              cells: [
                { text: "HK$1,800 亿", align: "right" },
                { text: "HK$12.85", tone: "bad", align: "right" },
                { text: "27.8 倍", tone: "warn", align: "right" },
                { text: "3.24%", align: "right" },
              ],
            },
            {
              label: "基准常态（温和复苏）",
              badge: "核心基准",
              tone: "info",
              cells: [
                { text: "HK$2,400 亿", align: "right" },
                { text: "HK$15.85", tone: "good", align: "right" },
                { text: "22.5 倍", tone: "good", align: "right" },
                { text: "4.00%", tone: "good", align: "right" },
              ],
            },
            {
              label: "乐观牛市（活跃放量）",
              tone: "good",
              cells: [
                { text: "HK$3,100 亿+", align: "right" },
                { text: "HK$19.15", tone: "good", align: "right" },
                { text: "18.6 倍", tone: "good", align: "right" },
                { text: "4.83%", tone: "good", align: "right" },
              ],
            },
          ],
          callout: {
            title: "为什么港股成交底盘已经比过去五年更高？",
            body: "南向资金持有港股市值已达 6.048 万亿港元，加上前 11 月新增 130 只新股（H 股家数升至 546 家）和 ETF 日均成交 480 亿港元（+27%），港交所的“底仓成交中枢”正在系统性上移。",
            tone: "info",
          },
        },
      },
      en: {
        title: "ADT vs. Rate Sensitivity Ledger: The Master Earnings Lever",
        stance: "Holding FY27E ADT at or above HK$240B fully offsets rate cuts and margin fee reductions, supporting ~4.0% dividend yield",
        summary:
          "With fixed OpEx at just 19.4% of revenue, incremental equity turnover flows almost straight to the bottom line—making ADT the dominant earnings driver.",
        sheet: {
          caption: "HKEX FY27E ADT Sensitivity & Operating Benchmarks (vs. HK$357 Spot)",
          kpis: [
            { label: "9M26 Headline ADT", value: "HK$272.9B", note: "+6% YoY · Southbound HK$6.05T", tone: "good" },
            { label: "Nov ADT Rebound", value: "HK$226.2B", note: "+25% MoM off Oct's HK$180.7B low", tone: "good" },
            { label: "ADT Leverage", value: "+HK$1.3–1.4B", note: "NI per +HK$20B ADT (+6.5%–7% EPS)", tone: "good" },
            { label: "Rate Sensitivity", value: "−HK$0.45–0.55B", note: "PBT per -50 bps rate cut", tone: "warn" },
          ],
          headers: ["FY27E ADT Case", "Projected EPS", "Spot P/E", "Implied Yield (90% Payout)"],
          rows: [
            {
              label: "Bear (Turnover Slump)",
              tone: "bad",
              cells: [
                { text: "HK$180B", align: "right" },
                { text: "HK$12.85", tone: "bad", align: "right" },
                { text: "27.8x", tone: "warn", align: "right" },
                { text: "3.24%", align: "right" },
              ],
            },
            {
              label: "Base (Normalized)",
              badge: "Anchor",
              tone: "info",
              cells: [
                { text: "HK$240B", align: "right" },
                { text: "HK$15.85", tone: "good", align: "right" },
                { text: "22.5x", tone: "good", align: "right" },
                { text: "4.00%", tone: "good", align: "right" },
              ],
            },
            {
              label: "Bull (Active Cycle)",
              tone: "good",
              cells: [
                { text: "HK$310B+", align: "right" },
                { text: "HK$19.15", tone: "good", align: "right" },
                { text: "18.6x", tone: "good", align: "right" },
                { text: "4.83%", tone: "good", align: "right" },
              ],
            },
          ],
          callout: {
            title: "Structural Turnover Floor Moving Higher",
            body: "HK$6.048T in Southbound holdings, 130 new listings in 11M26 (546 H-shares), and HK$48.0B ETP ADT (+27%) structurally lift HKEX's trough turnover floor.",
            tone: "info",
          },
        },
      },
    },

    {
      id: "valuation",
      released: true,
      layout: "scenarios",
      source: "HKEX FY27E 三情景估值标尺（锚定 2026-12-11 收盘价 HK$357.00）",
      zh: {
        title: "三情景估值标尺（HK$283 / HK$428 / HK$594）与分批布局策略",
        stance: "向下约 -20.7%（有 4% 股息托底），向上基准 +19.9%（含息约 +24%）、牛市 +66.4%——典型不对称赔率",
        summary:
          "港交所是一只自带“高分红防守 + 牛市暴击弹性”的稀缺垄断股。按 2026 年预期每股收益 HK$15.45、2027 年基准 HK$15.85 测算，当前 HK$350–360 已经处于左侧价值区，重仓加码区锁定 HK$310–345。",
        scenarios: {
          caption: "港交所 12 个月三情景目标价标尺（锚定 2026-12-11 收盘 HK$357.00）",
          cards: [
            {
              tag: "乐观情景",
              title: "港股日均成交重回 3,100 亿+ + 新股大年 + 估值双击至 31 倍",
              headline: "HK$594.00 / 股",
              tone: "bull",
              range: { min: 560, max: 620, scaleMax: 650, baseline: 357, baselineLabel: "现价 HK$357", unit: "HK$" },
              metrics: [
                { label: "目标价 / 空间", value: "HK$594 (+66.4%)" },
                { label: "估值算式", value: "FY27E HK$19.15 × 31 倍" },
                { label: "假设成交额", value: "ADT HK$3,100 亿+" },
              ],
              premise: "中国资产风险偏好全面回暖，南向与外资共振推升成交额与大型 IPO 排队潮，市盈率修复至历史牛市区间 31 倍。",
              verdict: "量价估值三击，展现“港股牛市第一旗手”的爆发力。",
            },
            {
              tag: "基准情景",
              title: "成交额稳在 2,400 亿中枢 + LME 与数据稳增 + 估值修复至 27 倍",
              headline: "HK$428.00 / 股",
              tone: "base",
              range: { min: 405, max: 450, scaleMax: 650, baseline: 357, baselineLabel: "现价 HK$357", unit: "HK$" },
              metrics: [
                { label: "目标价 / 空间", value: "HK$428 (+19.9%)" },
                { label: "含息总回报", value: "约 +24%（90% 派息）" },
                { label: "估值算式", value: "FY27E HK$15.85 × 27 倍" },
              ],
              premise: "明年日均成交额稳守 2,400 亿港元，LME 提价与互联互通增长完全对冲保证金降费，市盈率回归 27 倍合理中枢。",
              verdict: "左侧价值区已现（HK$350–360），进可攻退可守。",
            },
            {
              tag: "悲观情景",
              title: "成交额再度萎缩至 1,800 亿 + 降息叠加降费 + 估值压至 22 倍",
              headline: "HK$283.00 / 股",
              tone: "bear",
              range: { min: 265, max: 300, scaleMax: 650, baseline: 357, baselineLabel: "现价 HK$357", unit: "HK$" },
              metrics: [
                { label: "目标价 / 空间", value: "HK$283 (-20.7%)" },
                { label: "估值算式", value: "FY27E HK$12.85 × 22 倍" },
                { label: "假设成交额", value: "ADT HK$1,800 亿" },
              ],
              premise: "港股再度陷入持续缩量，叠加快速降息和保证金降费压低净利息收入，市场按熊市下沿 22 倍定价。",
              verdict: "真回踩 HK$310–345 区间就是难得的重仓布局窗口。",
            },
          ],
          gauges: {
            title: "未来 4 个季度最该盯紧的 4 个月度信号",
            items: [
              { index: "01", label: "港股月度日均成交额（ADT）", signal: "紧盯能否稳在 HK$2,200–2,400 亿上方，检验 11 月反弹的持续性" },
              { index: "02", label: "大型 IPO 排队与募资节奏", signal: "跟踪科技与消费龙头赴港二次上市及 A+H 上市热度" },
              { index: "03", label: "保证金净投资收益率下滑斜率", signal: "观察 2026/12/31 降费生效后，净收益率能否稳在 0.85%–0.90% 以上" },
              { index: "04", label: "重仓加码区触发线（HK$310–345）", signal: "若市场情绪波动砸入该区间，果断提高配置权重" },
            ],
          },
        },
        deepDives: [
          {
            tag: "配置定位",
            prompt: "港交所和腾讯、美团相比，在港股组合里应该扮演什么角色？",
            summary: "核心结论：港交所是“港股大盘的永续看涨期权 + 4% 现金分红压舱石”——不管哪家互联网公司赢、哪家输，只要资金还在香港市场交易和上市，港交所永远稳收过路费。",
            points: [
              {
                label: "零技术颠覆风险：制度性独家牌照",
                value: "80.5% EBITDA 率 · 90% 派息",
                text: "科技股需要不断砸资本开支防被 AI 颠覆，港交所却是香港唯一的股票与期货交易所，几乎不需要重资产扩张。",
              },
              {
                label: "赔率极度不对称：向下有限、向上爆发力强",
                value: "悲观 -20.7% vs 基准 +24%（含息）vs 乐观 +66.4%",
                text: "在 22.5 倍十年估值下沿买进，熊市有接近 4% 股息率兜底，一旦港股成交活跃起来，盈利和估值会同步双击。",
              },
            ],
          },
        ],
      },
      en: {
        title: "Three-Scenario Ruler (HK$283 / HK$428 / HK$594) & Left-Side Playbook",
        stance: "Asymmetric payoff: -20.7% Bear cushioned by ~4% yield vs. +19.9% Base (~+24% w/ div) and +66.4% Bull",
        summary:
          "Anchored on FY26E EPS HK$15.45 and FY27E Base EPS HK$15.85 (at HK$240B ADT), HK$350–360 already enters the left-side value zone, with HK$310–345 as the heavy-hit band.",
        scenarios: {
          caption: "HKEX 12M Target Price Ruler (vs. Dec 11, 2026 close HK$357.00)",
          cards: [
            {
              tag: "Bull Case",
              title: "HK$310B+ ADT + IPO boom + 31x bull re-rating",
              headline: "HK$594.00 / sh",
              tone: "bull",
              range: { min: 560, max: 620, scaleMax: 650, baseline: 357, baselineLabel: "Spot HK$357", unit: "HK$" },
              metrics: [
                { label: "Target / Upside", value: "HK$594 (+66.4%)" },
                { label: "Formula", value: "FY27E HK$19.15 × 31x" },
                { label: "ADT Assumption", value: "HK$310B+" },
              ],
              premise: "Risk-on China/HK inflows lift turnover and jumbo listings, restoring a 31x bull-market multiple.",
              verdict: "Classic double-click payoff as Hong Kong's premier beta tollbooth.",
            },
            {
              tag: "Base Case",
              title: "HK$240B ADT floor + LME/Connect growth + 27x multiple",
              headline: "HK$428.00 / sh",
              tone: "base",
              range: { min: 405, max: 450, scaleMax: 650, baseline: 357, baselineLabel: "Spot HK$357", unit: "HK$" },
              metrics: [
                { label: "Target / Upside", value: "HK$428 (+19.9%)" },
                { label: "Total Return", value: "~+24% incl. 90% div" },
                { label: "Formula", value: "FY27E HK$15.85 × 27x" },
              ],
              premise: "Sustained HK$240B ADT and LME fee hikes offset margin NII drag, lifting P/E back to 27x.",
              verdict: "Left-side value zone now (HK$350–360) with solid dividend cushion.",
            },
            {
              tag: "Bear Case",
              title: "HK$180B turnover slump + NII squeeze + 22x trough",
              headline: "HK$283.00 / sh",
              tone: "bear",
              range: { min: 265, max: 300, scaleMax: 650, baseline: 357, baselineLabel: "Spot HK$357", unit: "HK$" },
              metrics: [
                { label: "Target / Downside", value: "HK$283 (-20.7%)" },
                { label: "Formula", value: "FY27E HK$12.85 × 22x" },
                { label: "ADT Assumption", value: "HK$180B" },
              ],
              premise: "Prolonged equity drought plus faster rate cuts compress EPS to HK$12.85 at a 22x floor.",
              verdict: "Any dip into HK$310–345 is a high-conviction heavy-buy opportunity.",
            },
          ],
          gauges: {
            title: "4 Monthly Gauges to Watch",
            items: [
              { index: "01", label: "Monthly Headline ADT", signal: "Track whether turnover holds above HK$220–240B following November's +25% rebound" },
              { index: "02", label: "Jumbo IPO & A+H Pipeline", signal: "Monitor fundraising pace and follow-on placements" },
              { index: "03", label: "Margin Net Investment Yield", signal: "Watch stabilization above 0.85%–0.90% after the Dec 31 fee cut takes effect" },
              { index: "04", label: "Heavy-Hit Trigger (HK$310–345)", signal: "Scale aggressively if market lulls push HKEX into this band" },
            ],
          },
        },
      },
    },
  ],
};
