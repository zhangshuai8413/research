import type { Book } from "../types";

export const shoshaBook: Book = {
  id: "shosha",
  shelf: "company",
  updated: "2026-12-10",
  frame: {
    zh: {
      title: "读日本五大商社（8058/8001/8031/8002/8053）先抓这三问",
      points: [
        "161.03 的即期 USD/JPY 汇率 vs 五大家一致保守设定的 150.00 预算线，意味着财年下限被垫厚了多少汇兑安全垫？",
        "日本央行 12/17–18 预期加息至 1.50%、巴菲特 11/19 发 10 年期日元债利率飙至 3.661%，高杠杆与低杠杆商社谁在裸泳？",
        "为什么丸红（8002.T，12.05x P/E、94.1% 经常性利润、Base +25.8%）是唯一 Alpha 首选，而住友（8053.T，Net DER 0.81x）必须回避？",
      ],
    },
    en: {
      title: "Read Japan's 5 Sogo Shosha (8058/8001/8031/8002/8053) through three questions",
      points: [
        "Spot USD/JPY at 161.03 vs. all five houses' conservative 150.00 budget assumption—how big is the embedded FX cushion?",
        "With BOJ expected to hike to 1.50% on Dec 17–18 and Berkshire issuing 10Y JPY bonds at 3.661%, which balance sheets suffer most?",
        "Why is Marubeni (8002.T: 12.05x P/E, 94.1% recurring 1H profit, +25.8% Base upside) the clear Alpha top pick while Sumitomo (0.81x Net DER) is an avoid?",
      ],
    },
  },
  zh: {
    title: "日本五大商社：¥63.5 万亿巴菲特压舱石、161 日元顺风与丸红 Alpha",
    stance: "78.3 分跨市场抗通胀底仓：五强总市值 ¥63.471 万亿（$394.16B）、巴菲特均持股超 10%；首选丸红（8002.T，+25.8%）与三菱（8058.T，TSY 7.54%），回避住友（0.81x 净负债率）",
    blurb:
      "基于 1H FY27/3 财报与 2026-12-09 收盘：横评三菱、伊藤忠、三井、丸红、住友五大商社（全员 150.00 预算 vs 161.03 即期汇兑红利），穿透伊藤忠 44.2% 分红现金转化率与中信留存警报、三菱 ¥1 万亿回购（7.54% 总股东回报率）以及 BOJ 1.50% 加息下的资产负债表分层。",
  },
  en: {
    title: "Japan Sogo Shosha: ¥63.5T Buffett Anchors, 161 JPY Tailwind & Marubeni Alpha",
    stance: "78.3/100 score cross-market inflation hedge: ¥63.471T ($394.16B) combined cap with >10% Berkshire stakes; top pick Marubeni (+25.8%) & Mitsubishi (7.54% TSY), avoid Sumitomo (0.81x Net DER)",
    blurb:
      "Anchored to 1H FY27/3 filings and Dec 9 prices: full 5-house comparison (161.03 spot USD/JPY vs. 150.00 budgets), Itochu's 44.2% cash dividend conversion alert, Mitsubishi's ¥1T buyback (7.54% TSY), BOJ 1.50% hike stress test, and Marubeni's 12.05x / 13.97% ROE top-pick thesis.",
  },
  chapters: [
    {
      id: "verdict",
      released: true,
      layout: "thesis",
      source: "五大商社 1H FY27/3 财报、伯克希尔持股及日元债发行披露；股价截至 2026-12-09",
      zh: {
        title: "一页定调：不是铁板一块的“日特估”，五大商社已分出三条命运线",
        stance: "总市值 ¥63.471 万亿、巴菲特持仓 ~$39.9B：丸红吃 Alpha，三菱吃 7.54% 股东回报，住友因高杠杆回避",
        summary:
          "市场常把“巴菲特五大商社”打包买，但在日元贬至 161.03、BOJ 即将于 12/17–18 加息至 1.50%、伯克希尔 11/19 发行 10 年期日元债票息高达 3.661% 的利率重构环境下，五家公司的现金转化质量、非资源抗周期比与净负债率已出现剧烈分化。",
        points: [
          {
            judge: "核心判断一：161.03 vs 150.00——全行业藏着 +11 日元的预算安全垫",
            contrast: {
              left: "150.00 日元预算",
              leftLabel: "五大商社 FY27/3 一致保守假设",
              right: "161.03 即期汇率",
              rightLabel: "真实业绩下限获 +7.4% 汇兑保护",
            },
            anchor:
              "五家公司全员把财年业绩指引建立在 USD/JPY = 150.00 上，而当前即期汇率在 161.03 附近，意味着海外美元盈利折回日元具备天然顺风，足够对冲部分大宗商品价格波动。",
            so: "全年业绩超预期概率极高，但选股必须看谁能把账面日元利润真正变成母公司自由现金。",
          },
          {
            judge: "核心判断二：丸红（8002.T）凭“最低估值 + 最高 ROE + 最纯非资源”夺冠",
            contrast: {
              left: "12.05x P/E · 13.97% ROE",
              leftLabel: "丸红 70% 非资源 + 30% 北美 + 纯铜",
              right: "¥5,890 Base (+25.8%)",
              rightLabel: "1H 经常性利润占比高达 94.1%",
            },
            anchor:
              "丸红 1H 净利 ¥338B 中 94.1% 来自经常性盈利，全年指引 ¥630B 对应 P/E 仅 12.05x（五强最低）、ROE 却高达 13.97%（五强最高）、Net DER 仅 0.46x，且 70% 为电力/农粮等非资源资产、30% 在美国并手握纯智利铜矿敞口。",
            so: "既有 12x 价值安全垫，又有 25.8% 上行空间，是五大商社中唯一兼具 Alpha 与防御的首选。",
          },
          {
            judge: "核心判断三：识破伊藤忠现金陷阱、避开住友 0.81x 高杠杆",
            contrast: {
              left: "44.2% 分红转化率",
              leftLabel: "伊藤忠 1H 现金流受中信留存拖累",
              right: "0.81x Net DER",
              rightLabel: "住友商事净负债率最高（BOJ 加息敏感）",
            },
            anchor:
              "伊藤忠（16.61x P/E、2.24x P/B）虽然 ROE 13.47% 很亮眼，但 1H 分红现金转化率仅 44.2%（联营公司如中信利润难直接变母公司现金）；住友（Net DER 0.81x）在日元利率上行周期利息侵蚀最重，Base 空间仅 +4.6%。",
            so: "配置顺序：首选丸红（+25.8%）、次选三菱（TSY 7.54%），三井（3.01% 股息但受西芒杜铁矿压制）与伊藤忠中性，住友坚决回避。",
          },
        ],
        footnotes: [
          { id: "1", text: "伯克希尔对五大商社持股均已突破 10%，合计持仓市值约 $39.9B，资金来源为低息日元债（11/19 新发 10Y 债票息 3.661%）。" },
          { id: "2", text: "拆股口径提示：伊藤忠 8001.T 已执行 1:5 拆股（现价 ¥2,287）、住友 8053.T 已执行 1:4 拆股（现价 ¥1,606.5）。" },
        ],
      },
      en: {
        title: "One-Page Verdict: Five Buffett Houses Diverge Across FX, Cash & Leverage",
        stance: "¥63.471T combined cap with >10% Berkshire stakes: Marubeni (8002.T) wins on Alpha (+25.8%), Mitsubishi (8058.T) on 7.54% TSY; avoid Sumitomo (0.81x Net DER)",
        summary:
          "Treating the five Sogo Shosha as a single basket misses huge structural divergence. With USD/JPY at 161.03 vs. 150.00 budgets, BOJ poised to hike to 1.50%, and Berkshire issuing 10Y JPY debt at 3.661%, balance-sheet leverage and dividend cash conversion dictate winners and losers.",
        points: [
          {
            judge: "Thesis #1: 161.03 spot vs. 150.00 budgets builds an embedded +7.4% FX cushion",
            contrast: {
              left: "150.00 Budget FX",
              leftLabel: "Uniform FY27/3 assumption across all 5",
              right: "161.03 Spot USD/JPY",
              rightLabel: "+11 JPY translation tailwind",
            },
            anchor:
              "Every single trading house anchors full-year guidance to USD/JPY 150.00. Spot 161.03 gives overseas USD profit streams a solid translation buffer against commodity swings.",
            so: "Guidance beats are likely, shifting investor focus to cash conversion and capital returns.",
          },
          {
            judge: "Thesis #2: Marubeni (8002.T) combines lowest P/E (12.05x) with highest ROE (13.97%)",
            contrast: {
              left: "12.05x P/E · 13.97% ROE",
              leftLabel: "70% non-resource + 30% US + Chile copper",
              right: "¥5,890 Base (+25.8%)",
              rightLabel: "94.1% recurring 1H profit quality",
            },
            anchor:
              "Marubeni's 1H net income (¥338B) was 94.1% recurring, with ¥630B full-year guidance pricing shares at just 12.05x P/E while delivering 13.97% ROE and a conservative 0.46x Net DER.",
            so: "Rare combination of value floor and +25.8% re-rating upside—our clear Alpha top pick.",
          },
          {
            judge: "Thesis #3: Flag Itochu's 44.2% cash conversion & avoid Sumitomo's 0.81x Net DER",
            contrast: {
              left: "44.2% Cash Conv.",
              leftLabel: "Itochu 1H dividend conversion (CITIC drag)",
              right: "0.81x Net DER",
              rightLabel: "Sumitomo highest leverage into BOJ hike",
            },
            anchor:
              "Itochu trades at premium multiples (16.61x P/E, 2.24x P/B) despite 44.2% 1H cash dividend conversion due to CITIC earnings retention, while Sumitomo carries a sector-high 0.81x Net DER into BOJ tightening.",
            so: "Rankings: #1 Marubeni (+25.8%), #2 Mitsubishi (7.54% TSY), Neutral Mitsui/Itochu, Avoid Sumitomo.",
          },
        ],
        footnotes: [
          { id: "1", text: "Berkshire holds >10% in all five (~$39.9B total), funded by JPY debt (Nov 19 10Y tranche at 3.661%)." },
          { id: "2", text: "Split-adjusted prices: Itochu 8001.T (1:5 split, ¥2,287) and Sumitomo 8053.T (1:4 split, ¥1,606.5)." },
        ],
      },
    },

    {
      id: "five-giants-sheet",
      released: true,
      layout: "sheet",
      source: "五大商社 1H FY27/3 财报及 2026-12-09 市场估值汇总（预算汇率统一 150.00）",
      zh: {
        title: "五大商社硬核横评表：估值、ROE、净负债率与总股东回报（TSY）",
        stance: "三菱用 ¥1 万亿回购拉出 7.54% 惊人 TSY，丸红以 12.05x P/E 与 13.97% ROE 领跑性价比",
        summary:
          "把五大商社拉到同一张资产负债表与估值横评表中，高下立判：总市值合计 ¥63.471 万亿（$394.16B）。三菱是规模与回购之王（TSY 7.54%），三井股息最高（3.01%）但面临西芒杜铁矿投产压制，丸红多项核心质量指标占优，而住友杠杆（0.81x）与估值吸引力双双垫底。",
        sheet: {
          caption: "日本五大商社 FY27/3 核心财务与估值对比（截至 2026-12-09）",
          kpis: [
            { label: "五强总市值", value: "¥63.471T", note: "约 $394.16B · 巴菲特 ~$39.9B", tone: "good" },
            { label: "汇兑安全垫", value: "161.03 vs 150", note: "即期较预算升值 +7.4%", tone: "good" },
            { label: "Alpha 首选", value: "丸红 8002.T", note: "12.05x P/E · 13.97% ROE", tone: "good" },
            { label: "现金回报之王", value: "三菱 8058.T", note: "7.54% TSY (含 ¥1T 回购)", tone: "good" },
          ],
          headers: ["市值 / 股价", "FY27/3E 净利 & P/E", "P/B · ROE · Net DER", "TSY 与核心特征"],
          rows: [
            {
              label: "丸红 (8002.T) · 首选",
              badge: "Alpha +25.8%",
              tone: "good",
              cells: [
                { text: "¥7.59T (¥4,681)", align: "right" },
                { text: "¥630B · 12.05x", tone: "good", align: "right" },
                { text: "1.68x · 13.97% · 0.46x", tone: "good", align: "right" },
                "1H 净利 ¥338B（94.1% 经常性）；70% 非资源 + 30% 美区 + 纯智利铜；Base ¥5,890",
              ],
            },
            {
              label: "三菱商事 (8058.T)",
              badge: "回购之王",
              tone: "good",
              cells: [
                { text: "¥19.37T (¥5,250)", align: "right" },
                { text: "¥1,200B · 16.14x", align: "right" },
                { text: "2.04x · 12.61% · 0.42x", tone: "good", align: "right" },
                "TSY 7.54%（股息 ¥125 / 2.38% + ¥1.00T 回购）；1H ¥619.7B (+74.2%)；Base ¥5,750",
              ],
            },
            {
              label: "三井物产 (8031.T)",
              cells: [
                { text: "¥13.14T (¥4,649)", align: "right" },
                { text: "¥1,050B · 12.52x", align: "right" },
                { text: "1.44x · — · —", align: "right" },
                "股息率 3.01%（TSY 4.53%），能源金属基本盘稳但受西芒杜铁矿扩产压制；Base ¥5,150",
              ],
            },
            {
              label: "伊藤忠 (8001.T)",
              badge: "现金转化预警",
              tone: "warn",
              cells: [
                { text: "¥15.78T (¥2,287*)", align: "right" },
                { text: "¥950B · 16.61x", align: "right" },
                { text: "2.24x · 13.47% · 0.52x", align: "right" },
                "TSY 3.83%；1H ¥580.5B (+16%)，但分红现金转化仅 44.2%（中信留存）；Base ¥2,550",
              ],
            },
            {
              label: "住友商事 (8053.T)",
              badge: "高杠杆回避",
              tone: "bad",
              cells: [
                { text: "¥7.59T* (¥1,606.5*)", align: "right" },
                { text: "11.33x P/E", align: "right" },
                { text: "1.60x · — · 0.81x", tone: "bad", align: "right" },
                "Net DER 高达 0.81x 冠绝五强，BOJ 加息周期利息压力最大；Base ¥1,680 (+4.6%)",
              ],
            },
          ],
          callout: {
            title: "算清三菱 1H 与伊藤忠 1H 的利润成色",
            body: "三菱 1H ¥619.7B 中经常性利润 ¥539.1B + 一次性 ¥80.6B（股本 3.689B 股）；伊藤忠 1H ¥580.5B（股本 6.898B 股，1:5 拆股后）含非资源核心 ¥427B + 资源 ¥77.5B + 一次性 ¥76B，估值已高于同业。",
            tone: "info",
          },
        },
      },
      en: {
        title: "Five-House Scorecard: P/E, ROE, Leverage & Total Shareholder Yield",
        stance: "Mitsubishi's ¥1T buyback delivers a 7.54% TSY while Marubeni leads on value-plus-quality (12.05x P/E, 13.97% ROE)",
        summary:
          "Comparing all five houses across ¥63.471T ($394.16B) market cap separates capital returners from value traps: Mitsubishi leads TSY (7.54%), Mitsui leads dividend yield (3.01%, though facing Simandou iron ore headwinds), Marubeni wins on valuation and quality, and Sumitomo lags with 0.81x Net DER.",
        sheet: {
          caption: "Japan Sogo Shosha FY27/3 Scorecard (as of Dec 9, 2026)",
          kpis: [
            { label: "Combined Cap", value: "¥63.471T", note: "~$394.16B · Berkshire ~$39.9B", tone: "good" },
            { label: "FX Buffer", value: "161.03 vs 150", note: "+7.4% spot cushion vs. budgets", tone: "good" },
            { label: "Alpha Top Pick", value: "Marubeni 8002.T", note: "12.05x P/E · 13.97% ROE", tone: "good" },
            { label: "Yield King", value: "Mitsubishi 8058.T", note: "7.54% TSY (¥1T buyback)", tone: "good" },
          ],
          headers: ["Cap / Price", "FY27/3E NI & P/E", "P/B · ROE · Net DER", "TSY & Key Notes"],
          rows: [
            {
              label: "Marubeni (8002.T) · Top Pick",
              badge: "Alpha +25.8%",
              tone: "good",
              cells: [
                { text: "¥7.59T (¥4,681)", align: "right" },
                { text: "¥630B · 12.05x", tone: "good", align: "right" },
                { text: "1.68x · 13.97% · 0.46x", tone: "good", align: "right" },
                "1H ¥338B (94.1% recurring); 70% non-resource + 30% US + pure Chile copper; Base ¥5,890",
              ],
            },
            {
              label: "Mitsubishi (8058.T)",
              badge: "Buyback King",
              tone: "good",
              cells: [
                { text: "¥19.37T (¥5,250)", align: "right" },
                { text: "¥1,200B · 16.14x", align: "right" },
                { text: "2.04x · 12.61% · 0.42x", tone: "good", align: "right" },
                "7.54% TSY (¥125 div / 2.38% + ¥1.00T buyback); 1H ¥619.7B (+74.2%); Base ¥5,750",
              ],
            },
            {
              label: "Mitsui (8031.T)",
              cells: [
                { text: "¥13.14T (¥4,649)", align: "right" },
                { text: "¥1,050B · 12.52x", align: "right" },
                { text: "1.44x · — · —", align: "right" },
                "3.01% div yield (4.53% TSY); Simandou iron ore ramp headwind; Base ¥5,150 (+10.8%)",
              ],
            },
            {
              label: "Itochu (8001.T)",
              badge: "Cash Alert",
              tone: "warn",
              cells: [
                { text: "¥15.78T (¥2,287*)", align: "right" },
                { text: "¥950B · 16.61x", align: "right" },
                { text: "2.24x · 13.47% · 0.52x", align: "right" },
                "3.83% TSY; 1H ¥580.5B (+16%), but 44.2% dividend cash conversion (CITIC); Base ¥2,550",
              ],
            },
            {
              label: "Sumitomo (8053.T)",
              badge: "Avoid",
              tone: "bad",
              cells: [
                { text: "¥7.59T* (¥1,606.5*)", align: "right" },
                { text: "11.33x P/E", align: "right" },
                { text: "1.60x · — · 0.81x", tone: "bad", align: "right" },
                "Highest 0.81x Net DER into BOJ tightening; limited upside to Base ¥1,680 (+4.6%)",
              ],
            },
          ],
          callout: {
            title: "1H Recurring Quality Check: Mitsubishi vs. Itochu",
            body: "Mitsubishi's 1H ¥619.7B (3.689B shares) splits into ¥539.1B recurring + ¥80.6B one-offs. Itochu's 1H ¥580.5B (6.898B post-split shares) combines ¥427B non-resource + ¥77.5B resource + ¥76B one-offs.",
            tone: "info",
          },
        },
      },
    },

    {
      id: "valuation-scatter",
      released: true,
      layout: "chart",
      chart: "scatter",
      source: "五大商社 ROE vs 远期 P/E 定位（含巴菲特持股、Net DER 与目标上行空间）",
      zh: {
        title: "ROE 与 P/E 散点定位：丸红为何独自落在“高 ROE + 低估值”象限？",
        stance: "伊藤忠 16.61x 与三菱 16.14x 享高溢价，唯独丸红（12.05x P/E、13.97% ROE）给出 +25.8% 上行空间",
        summary:
          "把可比商社按远期 P/E（横轴）与 ROE / 基本面溢价（纵轴）映射可见：伊藤忠和三菱已被日特估与回购资金推至 16x+，而丸红以仅 12.05x 的市盈率创造五强最高的 13.97% ROE，成为配置日本商社最清晰的价值洼地。",
        scatterChart: {
          caption: "日本商社估值定位：FY27/3E P/E（横轴 x）vs. ROE（纵轴 %，住友/三井按可比 ROE 估算锚定）",
          xLabel: "FY27/3E 市盈率 P/E",
          xSuffix: "x",
          yLabel: "净资产收益率 ROE",
          ySuffix: "%",
          xMid: 14.0,
          yMid: 12.5,
          quadrants: ["高 ROE 溢价区", "高 ROE 低估黄金区", "低估值重资产区", "低 ROE 溢价区"],
          points: [
            { label: "丸红 (8002.T)", x: 12.05, y: 13.97, size: 45, highlight: true, note: "Alpha 首选：70% 非资源 + 0.46x Net DER，Base ¥5,890 (+25.8%)" },
            { label: "伊藤忠 (8001.T)", x: 16.61, y: 13.47, size: 75, note: "1H 分红现金转化仅 44.2%，Base ¥2,550 (+11.5%)" },
            { label: "三菱 (8058.T)", x: 16.14, y: 12.61, size: 95, note: "TSY 7.54%（¥1T 回购），Net DER 0.42x，Base ¥5,750 (+9.5%)" },
            { label: "三井 (8031.T)", x: 12.52, y: 11.8, size: 68, note: "股息 3.01%（TSY 4.53%），Base ¥5,150 (+10.8%)" },
            { label: "住友 (8053.T)", x: 11.33, y: 10.5, size: 40, note: "Net DER 0.81x 五强最高，回避；Base ¥1,680 (+4.6%)" },
          ],
        },
      },
      en: {
        title: "ROE vs. P/E Positioning: Why Marubeni Owns the Sweet Spot",
        stance: "Itochu (16.61x) and Mitsubishi (16.14x) trade at rich multiples, leaving Marubeni (12.05x, 13.97% ROE) with +25.8% upside",
        summary:
          "Plotting FY27/3E P/E against ROE highlights Marubeni's mispricing: Itochu and Mitsubishi have re-rated above 16x on buybacks and non-resource prestige, while Marubeni delivers the sector's highest ROE (13.97%) at just 12.05x P/E.",
        scatterChart: {
          caption: "Japan Shosha Positioning: FY27/3E P/E (x) vs. ROE (%)",
          xLabel: "FY27/3E P/E",
          xSuffix: "x",
          yLabel: "ROE",
          ySuffix: "%",
          xMid: 14.0,
          yMid: 12.5,
          quadrants: ["High ROE Premium", "High ROE / Mispriced", "Mature Value", "Low ROE Premium"],
          points: [
            { label: "Marubeni (8002.T)", x: 12.05, y: 13.97, size: 45, highlight: true, note: "Top Pick: 70% non-resource + 0.46x Net DER, Base ¥5,890 (+25.8%)" },
            { label: "Itochu (8001.T)", x: 16.61, y: 13.47, size: 75, note: "44.2% 1H cash dividend conversion, Base ¥2,550 (+11.5%)" },
            { label: "Mitsubishi (8058.T)", x: 16.14, y: 12.61, size: 95, note: "7.54% TSY (¥1T buyback), 0.42x Net DER, Base ¥5,750 (+9.5%)" },
            { label: "Mitsui (8031.T)", x: 12.52, y: 11.8, size: 68, note: "3.01% div yield (4.53% TSY), Base ¥5,150 (+10.8%)" },
            { label: "Sumitomo (8053.T)", x: 11.33, y: 10.5, size: 40, note: "Highest 0.81x Net DER, Avoid; Base ¥1,680 (+4.6%)" },
          ],
        },
      },
    },

    {
      id: "top-pick-scenarios",
      released: true,
      layout: "scenarios",
      source: "丸红（8002.T）三情景目标价（¥3,550 / ¥5,890 / ¥7,100）及三菱/伊藤忠对照锚点",
      zh: {
        title: "首选丸红（8002.T）三情景标尺 & 日银加息观察哨",
        stance: "丸红 Base ¥5,890（+25.8%）领跑五大商社；Bear ¥3,550 / Bull ¥7,100，紧盯 12/17–18 日银议息",
        summary:
          "在五大商社各自的目标价矩阵中（三菱 ¥3,850/¥5,750/¥7,350；伊藤忠 ¥1,760/¥2,550/¥3,150；三井 Base ¥5,150；住友 Base ¥1,680），丸红凭 ¥4,681→¥5,890（+25.8%）拔得头筹。向下即便日元急升回 140 跌至 ¥3,550，向上顺周期铜价与非资源重估可冲 ¥7,100（+51.7%）。",
        scenarios: {
          caption: "首选标杆丸红（8002.T）12–18 个月目标价区间（锚定 ¥4,681）",
          cards: [
            {
              tag: "乐观情景 Bull (25%)",
              title: "铜价冲高 + 非资源估值对标伊藤忠 15x+",
              headline: "¥7,100 / 股",
              tone: "bull",
              range: { min: 6400, max: 7400, scaleMax: 7800, baseline: 4681, baselineLabel: "现价 ¥4,681", unit: "¥" },
              metrics: [
                { label: "隐含 P/E", value: "18.3x" },
                { label: "潜在上行", value: "+51.7%" },
                { label: "核心催化", value: "智利铜矿 + 回购加码" },
              ],
              premise: "USD/JPY 维持 155+ 且电力农粮维持高 ROE，市场消除相对伊藤忠的估值折价。",
              verdict: "兑现“低估值+高 ROE”双重戴维斯双击。",
            },
            {
              tag: "基准情景 Base (55%)",
              title: "15.2x 温和修复至 ¥5,890（+25.8%）",
              headline: "¥5,890 / 股",
              tone: "base",
              range: { min: 5400, max: 6200, scaleMax: 7800, baseline: 4681, baselineLabel: "现价 ¥4,681", unit: "¥" },
              metrics: [
                { label: "隐含 P/E", value: "15.2x" },
                { label: "潜在上行", value: "+25.8%" },
                { label: "同业对比", value: "三菱 +9.5% / 伊藤忠 +11.5%" },
              ],
              premise: "FY27/3E ¥630B 顺利兑现（94% 经常性利润），汇率守住 150+ 安全垫。",
              verdict: "跨市场 B3 资源与日本桶 4%–6% 权重的核心载体。",
            },
            {
              tag: "悲观情景 Bear (20%)",
              title: "日元急速升值 + 大宗周期回撤",
              headline: "¥3,550 / 股",
              tone: "bear",
              range: { min: 3200, max: 3900, scaleMax: 7800, baseline: 4681, baselineLabel: "现价 ¥4,681", unit: "¥" },
              metrics: [
                { label: "隐含 P/E", value: "9.1x" },
                { label: "潜在回撤", value: "-24.2%" },
                { label: "杠杆缓冲", value: "Net DER 0.46x" },
              ],
              premise: "BOJ 鹰派超预期引发套息交易逆转，日元升破 140 压缩出口及海外折算利润。",
              verdict: "低净负债率（0.46x）确保比住友（0.81x）具备更强抗压垫。",
            },
          ],
          gauges: {
            title: "五大商社 4 大关键宏观与公司观察哨",
            items: [
              { index: "01", label: "12/17–18 BOJ 利率决议", signal: "确认 1.25%→1.50% 加息后日元走势及企业融资成本传导" },
              { index: "02", label: "USD/JPY 150.00 预算线", signal: "只要汇率稳在 152+ 以上，五大商社全年业绩下限即无虞" },
              { index: "03", label: "伯克希尔日元债节奏", signal: "观察巴菲特是否继续发债（11/19 3.661%）加仓丸红或三菱" },
              { index: "04", label: "伊藤忠现金转化率", signal: "跟踪中信分红留存是否改善 44.2% 的低转化警报" },
            ],
          },
        },
      },
      en: {
        title: "Marubeni (8002.T) Scenario Ruler & BOJ Policy Gauges",
        stance: "Marubeni Base ¥5,890 (+25.8%) leads the Big 5; Bear ¥3,550 / Bull ¥7,100 ahead of Dec 17–18 BOJ",
        summary:
          "Among all five houses (Mitsubishi ¥3,850/¥5,750/¥7,350; Itochu ¥1,760/¥2,550/¥3,150; Mitsui Base ¥5,150; Sumitomo Base ¥1,680), Marubeni delivers the strongest upside (+25.8%) from ¥4,681 toward ¥5,890, with Bull reaching ¥7,100 (+51.7%).",
        scenarios: {
          caption: "Marubeni (8002.T) 12–18 Month Target Price Ruler (vs. ¥4,681)",
          cards: [
            {
              tag: "Bull Case (25%)",
              title: "Copper strength + non-resource multiple convergence",
              headline: "¥7,100 / sh",
              tone: "bull",
              range: { min: 6400, max: 7400, scaleMax: 7800, baseline: 4681, baselineLabel: "Spot ¥4,681", unit: "¥" },
              metrics: [
                { label: "Implied P/E", value: "18.3x" },
                { label: "Upside", value: "+51.7%" },
                { label: "Catalyst", value: "Chile copper + buybacks" },
              ],
              premise: "USD/JPY holds >155 while power/agri assets sustain ~14% ROE.",
              verdict: "Closes valuation discount to Itochu.",
            },
            {
              tag: "Base Case (55%)",
              title: "Modest re-rating to ¥5,890 (+25.8%)",
              headline: "¥5,890 / sh",
              tone: "base",
              range: { min: 5400, max: 6200, scaleMax: 7800, baseline: 4681, baselineLabel: "Spot ¥4,681", unit: "¥" },
              metrics: [
                { label: "Implied P/E", value: "15.2x" },
                { label: "Upside", value: "+25.8%" },
                { label: "Peer Upside", value: "Mitsub +9.5% / Itochu +11.5%" },
              ],
              premise: "¥630B full-year NI delivered on 94% recurring profits and >150 FX.",
              verdict: "Anchor Japan equity weight inside Bucket 3.",
            },
            {
              tag: "Bear Case (20%)",
              title: "Sharp JPY rally + commodity downturn",
              headline: "¥3,550 / sh",
              tone: "bear",
              range: { min: 3200, max: 3900, scaleMax: 7800, baseline: 4681, baselineLabel: "Spot ¥4,681", unit: "¥" },
              metrics: [
                { label: "Implied P/E", value: "9.1x" },
                { label: "Downside", value: "-24.2%" },
                { label: "Leverage Buffer", value: "0.46x Net DER" },
              ],
              premise: "Hawkish BOJ unwinds carry trades below 140 JPY.",
              verdict: "Low 0.46x Net DER cushions downside vs. Sumitomo's 0.81x.",
            },
          ],
          gauges: {
            title: "4 Key Macro & Company Gauges",
            items: [
              { index: "01", label: "Dec 17–18 BOJ Meeting", signal: "Track expected 1.25%→1.50% hike and JPY reaction" },
              { index: "02", label: "150.00 FX Budget Floor", signal: "Any rate >152 preserves full-year earnings cushions" },
              { index: "03", label: "Berkshire JPY Issuance", signal: "Monitor follow-on buying after Nov 19's 3.661% 10Y bond" },
              { index: "04", label: "Itochu Cash Conversion", signal: "Watch whether 44.2% 1H conversion normalizes" },
            ],
          },
        },
      },
    },
  ],
};
