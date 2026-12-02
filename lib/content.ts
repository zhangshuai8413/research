import type { Book, Chapter, Locale } from "./types";
import { chapterReady } from "./chapter";
import { intelBook } from "./books/intel";

function draft(id: string, zh: string, en: string): Chapter {
  return { id, released: false, zh: { title: zh }, en: { title: en } };
}

export const books: Book[] = [
  {
    id: "mining",
    shelf: "industry",
    updated: "2026-09-30",
    beginnerPick: true,
    frame: {
      zh: {
        title: "读这本先问三句",
        points: [
          "这一年不是所有金属一起涨。黄金回落的时候，铜的仓库仍可以很紧。",
          "机房大约吃掉今年多出来的铜。铁矿仍看中国的钢筋。",
          "看好铜价，不等于矿企下一年利润更高：还要扣产量、成本和政府拿走的那一截。",
        ],
      },
      en: {
        title: "Three questions for this book",
        points: [
          "The metals did not rise together. Gold can fall while a copper warehouse stays tight.",
          "Data-center buildings take about this year’s extra copper. Iron ore still follows China’s rebar.",
          "Liking the copper price is not higher next-year miner profit: volumes, costs, and the government’s cut still matter.",
        ],
      },
    },
    zh: {
      title: "全球矿业：铜为王、铁为盾",
      stance: "先分清是哪种金属，再看哪家矿企",
      blurb: "电线、钢筋、黄金和硫酸在前。矿企的利润、税和可能被证伪的信号在后。",
    },
    en: {
      title: "Global mining: copper over iron",
      stance: "Name the metal first, then the miner",
      blurb: "Wire, rebar, gold, and acid come first. Miner profit, tax, and what would break the view come after.",
    },
    chapters: [
      {
        id: "summary",
        released: true,
        layout: "thesis",
        source: "ICSG 2026-04-23；Kpler 2026-07-17；Westmetall 2026-09-24；LME 2026-09-21至25；CRU 2026-09-18",
        zh: {
          title: "五句就够",
          stance: "先分清是电线、钢筋，还是备用的钱",
          summary:
            "铜是充电线和墙上的电线，金是不想只拿一种钱时留着的备用现金，铁是小区里的钢筋。今年这三样不是一个故事。",
          points: [
            {
              judge: "全年账本和仓库不是一回事",
              contrast: {
                left: "9.6万吨",
                leftLabel: "ICSG：2026 年精铜过剩",
                right: "106美元",
                rightLabel: "9 月下旬现货比三个月贵（8 月中曾到 544）",
              },
              anchor: "全年可以略有富余，某一地的仓库仍可以很紧。",
              so: "别把 8 月的挤兑写成「今年全世界的铜不够」。",
            },
            {
              judge: "机房和 AI 要拆开",
              contrast: {
                left: "50万吨",
                leftLabel: "数据中心建设用铜，30–70 的中枢",
                right: "10–20万吨",
                rightLabel: "其中真正因 AI 设计多出来的",
              },
              anchor: "50 万吨大约等于今年全球多出来的 45 万吨需求。AI 那一层更小。",
              so: "看见 AI，先问这是整栋机房，还是多出来的那一层。",
            },
            {
              judge: "铁矿看的是钢筋",
              contrast: {
                left: "0.5%",
                leftLabel: "AI 相关的钢 ÷ 一年全球粗钢",
                right: "−36%",
                rightLabel: "中国地产用钢，相对 2020 年峰值",
              },
              anchor: "小区少用的钢筋，比数据中心的钢梁大得多。",
              so: "看到「AI 金属」，先确认它是不是铁矿。",
            },
            {
              judge: "黄金从高点回落",
              contrast: {
                left: "5502",
                leftLabel: "1 月 29 日伦敦上午定盘",
                right: "4256",
                rightLabel: "9 月 24 日伦敦定盘，约 −23%",
              },
              anchor: "备用的钱也会跌。年内涨跌幅这次没有重算。",
              so: "贵，不等于今年还在创新高。",
            },
            {
              judge: "硫酸是洗涤剂",
              contrast: {
                left: "5月",
                leftLabel: "中国暂停硫酸出口",
                right: "280万吨",
                rightLabel: "CRU：2026 年贸易市场少掉的量",
              },
              anchor: "矿石像脏衣服。没有酸，就洗不出铜和铀。",
              so: "8 月稿的硫磺涨 160%、缺口 510 万吨，没有新报价，这里不用。",
            },
          ],
        },
        en: {
          title: "Five sentences",
          stance: "Separate the wire, the rebar, and the cash reserve",
          summary:
            "Copper is the charger cable and the wire in the wall. Gold is cash kept so you are not holding only one kind of money. Iron is the rebar in an apartment block. This year those three are different stories.",
          points: [
            {
              judge: "The year’s ledger and the warehouse differ",
              contrast: {
                left: "96 kt",
                leftLabel: "ICSG: 2026 refined-copper surplus",
                right: "$106",
                rightLabel: "Late-Sep cash over 3M (about $544 in mid-August)",
              },
              anchor: "The year can show a small surplus while one region’s warehouse stays tight.",
              so: "Do not turn August’s squeeze into “the world ran out of copper.”",
            },
            {
              judge: "Split the building from the AI slice",
              contrast: {
                left: "0.50 Mt",
                leftLabel: "Copper in data-center construction, midpoint of 0.30–0.70",
                right: "0.10–0.20 Mt",
                rightLabel: "The extra from AI designs",
              },
              anchor: "0.50 Mt is about this year’s 0.45 Mt of extra global demand. The AI layer is smaller.",
              so: "When a sentence says AI, ask whether it means the whole building.",
            },
            {
              judge: "Iron ore is about rebar",
              contrast: {
                left: "0.5%",
                leftLabel: "AI-related steel ÷ one year of world steel",
                right: "−36%",
                rightLabel: "China property steel vs the 2020 peak",
              },
              anchor: "The steel apartments stopped using dwarfs the steel in data centers.",
              so: "If a label says AI metal, check that it is not iron ore.",
            },
            {
              judge: "Gold is down from the high",
              contrast: {
                left: "5502",
                leftLabel: "29 Jan London AM fix, $/oz",
                right: "4256",
                rightLabel: "24 Sep London fix, about −23%",
              },
              anchor: "A cash reserve can fall. Year-to-date percentages were not recalculated.",
              so: "Expensive does not mean it is still making highs.",
            },
            {
              judge: "Sulfuric acid is the detergent",
              contrast: {
                left: "May",
                leftLabel: "China halted acid exports",
                right: "2.8 Mt",
                rightLabel: "CRU: tonnes leaving the 2026 trade",
              },
              anchor: "Ore is the dirty laundry. Without acid you do not get the copper or the uranium out.",
              so: "The August sulfur +160% and 5.1 Mt gap have no new quote, so they are not used here.",
            },
          ],
        },
      },
      {
        id: "panorama",
        released: true,
        layout: "compare",
        source: "Westmetall 2026-09-23/24；LME Weekly Review 2026-09-21至25；ICSG 2026-04-23",
        zh: {
          title: "同一年的两个故事",
          stance: "黄金在回落，铜的仓库紧过一阵",
          summary:
            "黄金像家里留着的备用现金。铜是墙上的电线。左边看离高点多远，右边看仓库还紧不紧。",
          compare: {
            left: {
              name: "黄金：备用的钱",
              lines: [
                "1 月 29 日伦敦上午定盘约 5,502 美元/盎司",
                "6 月 30 日低点约 3,955",
                "9 月 24 日伦敦定盘 4,256，较高点约 −23%",
                "它不是手机里用掉的那点金属",
              ],
            },
            right: {
              name: "铜：墙上的电线",
              lines: [
                "8 月 17 日，现货比三个月贵约 544 美元/吨",
                "9 月 21–25 日当周，这个差价收到约 106 美元",
                "仓库大约 25 万吨，不再是被搬空的样子",
                "全年账本仍是过剩约 9.6 万吨（ICSG，4 月 23 日）",
              ],
            },
          },
        },
        en: {
          title: "Two stories in one year",
          stance: "Gold is off the high; copper’s warehouse was tight for a while",
          summary:
            "Gold is cash kept at home. Copper is the wire in the wall. Left: how far gold is from the peak. Right: whether the warehouse is still tight.",
          compare: {
            left: {
              name: "Gold: the cash reserve",
              lines: [
                "London AM fix about $5,502/oz on 29 January",
                "Trough about $3,955 on 30 June",
                "London fix $4,256 on 24 September, about −23% from the peak",
                "This is not the trace of metal inside a phone",
              ],
            },
            right: {
              name: "Copper: the wire in the wall",
              lines: [
                "On 17 August, cash was about $544/t over three-month",
                "In the week of 21–25 September that premium was about $106",
                "Stocks were about 250 kt, no longer an emptied warehouse",
                "The year’s ledger is still a surplus of about 96 kt (ICSG, 23 April)",
              ],
            },
          },
        },
      },
      {
        id: "copper",
        released: true,
        layout: "timeline",
        source: "LME Weekly Review 2026-09-21至25；Westmetall 2026-09-23；Reuters 2026-09-10；SMM 2026-09-29",
        zh: {
          title: "铜：仓库紧，不等于全年缺",
          stance: "8 月是挤兑，9 月升水收窄了",
          summary:
            "充电线和墙上的电线都是铜。饭桌已经坐满时，多来的客人会把今年新加的饭吃完，所以最后一碗定价。那桌客人主要是机房，不是 AI 单独一桌。全年账本（ICSG）仍是过剩约 9.6 万吨。",
          timeline: [
            { when: "4 月中起", what: "LME 可用库存流失，到 8 月初大约少了 75%" },
            { when: "8 月 17 日", what: "现货比三个月贵约 544 美元/吨" },
            { when: "8 月 18 日", what: "交仓之后，差价回到约 248 美元；三个月铜约 13,987" },
            { when: "9 月 21–25 日", what: "三个月铜约 14,623；升水约 106 美元；总库存约 25.2 万吨" },
            { when: "到 9 月 29 日", what: "精炼铜关税仍没有最终决定。没有公告，不等于取消" },
          ],
        },
        en: {
          title: "Copper: a tight warehouse is not an empty year",
          stance: "August was a squeeze; the September premium narrowed",
          summary:
            "Copper is the charger cable and the wire in the wall. When the table is already full, extra guests finish the rice added this year, so the last bowl sets the price. Those guests are mostly data-center buildings, not AI on its own. ICSG’s ledger for the year is still a surplus of about 96 kt.",
          timeline: [
            { when: "From mid-April", what: "LME available stocks drained, about 75% lower by early August" },
            { when: "17 Aug", what: "Cash about $544/t over three-month" },
            { when: "18 Aug", what: "After deliveries the premium fell to about $248; three-month copper about $13,987" },
            { when: "21–25 Sep", what: "Three-month about $14,623; premium about $106; stocks about 252 kt" },
            { when: "Through 29 Sep", what: "No final decision on a refined-copper tariff. Silence is not a cancellation" },
          ],
        },
      },
      {
        id: "uranium",
        released: true,
        chart: "bar",
        values: [90, 97],
        source: "TradeTech 2026-09-15 当周（FNArena 引述）；UxC 长期指标 9 月初约 96 美元/磅",
        zh: {
          title: "铀：电费愿意签长约",
          stance: "长协比现货贵，买的是夜里也有电",
          summary:
            "医院的灯夜里不能关，太阳能一到天黑就没了。核电站吃的是铀。9 月中旬现货约 90 美元/磅，长期合同约 97。数据中心用电要看 IEA 的路径：2024 年约 415 太瓦时，2030 年约 950，不是 2026 年已经超过 1,000。",
          categories: ["现货", "长期合同"],
          seriesName: "美元 / 磅",
          suffix: "",
        },
        en: {
          title: "Uranium: utilities pay up for a long contract",
          stance: "Term is above spot because the lights have to stay on",
          summary:
            "A hospital cannot switch the lights off at night, and solar goes dark. A reactor runs on uranium. In mid-September spot was about $90/lb and the long-term indicator about $97. Data-center power follows the IEA path: about 415 TWh in 2024 and about 950 TWh in 2030, not “already above 1,000 TWh in 2026.”",
          categories: ["Spot", "Term"],
          seriesName: "$ / lb",
          suffix: "",
        },
      },
      {
        id: "ai-tiers",
        released: true,
        layout: "matrix",
        source: "Kpler 2026-07-17；IEA《Energy and AI》；TradeTech 2026-09-15；CRU 2026-09-18；中钢协 2026-09-17",
        zh: {
          title: "一张表看完",
          stance: "先问你在生活里在哪遇见它",
          summary:
            "每种金属只记一个问题和一个数字。电工钢是变压器铁芯，交期可以拉到四五年，但这本书里的矿商几乎买不到它。",
          matrix: {
            headers: ["生活里在哪", "AI 算不算", "记住一个数"],
            rows: [
              { label: "铜", cells: ["充电线、墙上的电线", "机房大约等于今年增量；AI 只是其中 10–20 万吨", "50 万吨对 45 万吨"] },
              { label: "铀", cells: ["核电站，给不能断电的地方供电", "算，但是往后几年的电，不是今年已经 1,000 太瓦时", "长协 97 > 现货 90"] },
              { label: "铝", cells: ["易拉罐、窗框", "铜太贵时，电缆可以改用铝", "不是今年的主线"] },
              { label: "锡", cells: ["电路板上把芯片焊住的那一点", "算一点", "9 月 25 日库存 4,590 吨"] },
              { label: "铁矿", cells: ["小区里的钢筋", "几乎不算", "0.5% 对 −36%"] },
              { label: "硫酸", cells: ["不是金属，是洗涤剂", "没有它，铜和铀都洗不出来", "5 月停出口，贸易少约 280 万吨"] },
            ],
          },
        },
        en: {
          title: "One table",
          stance: "Start from where you already meet the metal",
          summary:
            "One problem and one number per metal. Electrical steel is the core of a transformer, and lead times can stretch to four or five years, but the miners in this book barely own it.",
          matrix: {
            headers: ["Where you meet it", "Does AI count", "One number"],
            rows: [
              { label: "Copper", cells: ["Charger cable, wire in the wall", "Buildings ≈ this year’s growth; AI is 0.10–0.20 Mt of that", "0.50 Mt vs 0.45 Mt"] },
              { label: "Uranium", cells: ["Reactors, for lights that stay on", "Yes, over several years — not 1,000 TWh already in 2026", "Term 97 > spot 90"] },
              { label: "Aluminium", cells: ["Cans and window frames", "Cable can switch when copper is expensive", "Not this year’s main line"] },
              { label: "Tin", cells: ["The solder dot holding a chip", "A little", "Stocks 4,590 t on 25 Sep"] },
              { label: "Iron ore", cells: ["Rebar in an apartment block", "Barely", "0.5% vs −36%"] },
              { label: "Acid", cells: ["Not a metal. The detergent", "Without it, copper and uranium stay in the rock", "Halt in May; about 2.8 Mt less trade"] },
            ],
          },
        },
      },
      {
        id: "rebar",
        released: true,
        layout: "compare",
        source: "中钢协 2026-09-17；地产用钢相对 2020 年峰值 −36.5%；数据中心用钢相对全球粗钢约 0.5%",
        zh: {
          title: "铁矿：看钢筋，不看机房",
          stance: "中国少盖的楼，比 AI 多出来的钢大得多",
          summary:
            "铁矿是小区里的钢筋。数据中心也用钢，相对一年的全球粗钢大约 0.5%。中国地产用钢比 2020 年峰值少了大约 36%。8 月全国粗钢日产 241 万吨。1–8 月 6.52 亿吨，按这个进度全年大约 9.8 亿吨，9.5 亿和 10 亿的分歧还在。",
          compare: {
            left: {
              name: "几乎可以忽略",
              lines: [
                "0.5%：数据中心的钢，相对一年全球粗钢",
                "未来五年最多大约 1,000 万吨钢",
                "全球一年粗钢大约 19 亿吨",
                "所以 AI 解释不了铁矿价格",
              ],
            },
            right: {
              name: "真正在定价",
              lines: [
                "−36%：中国地产用钢，相对 2020 年峰值",
                "8 月粗钢日产 240.68 万吨，同比 −3.7%",
                "1–8 月粗钢 6.52 亿吨，同比 −3.1%",
                "按进度全年约 9.8 亿吨，方向还没定死",
              ],
            },
          },
        },
        en: {
          title: "Iron ore: watch the rebar, not the data center",
          stance: "The steel China stopped using in apartments dwarfs AI steel",
          summary:
            "Iron ore is the rebar in an apartment block. Data centers use steel too, about 0.5% of one year of world crude steel. China property steel is about 36% below the 2020 peak. August national crude steel ran at 2.41 million tonnes a day. January–August was 652 million tonnes; that pace is about 980 million tonnes for the year. The 950-versus-1,000 million tonne argument is still open.",
          compare: {
            left: {
              name: "Small enough to ignore",
              lines: [
                "0.5%: data-center steel against one year of world crude steel",
                "At most about 10 million tonnes of steel over five years",
                "About 1.9 billion tonnes of crude steel in a single year",
                "AI does not explain the iron-ore price",
              ],
            },
            right: {
              name: "What actually prices it",
              lines: [
                "−36%: China property steel versus the 2020 peak",
                "August crude steel 2.4068 Mt a day, −3.7% year on year",
                "January–August crude steel 652 Mt, −3.1%",
                "That pace is about 980 Mt for the year. The direction is not settled",
              ],
            },
          },
        },
      },
      {
        id: "precious",
        released: true,
        chart: "bar",
        values: [5502, 3955, 4256],
        source: "LBMA / Westmetall：1 月 29 日上午定盘 5,501.70；9 月 24 日上午定盘 4,255.55。5,626.80 是当天纽约期货盘中高点，不拿来和定盘相减",
        zh: {
          title: "黄金：备用的钱也会跌",
          stance: "较高点大约低了 23%",
          summary:
            "黄金不是手机里用掉的那种金属。它更像家里留着的备用现金：不是明天要花，是不想只拿一种钱。1 月 29 日伦敦上午定盘 5,502，6 月低点 3,955，9 月 24 日上午定盘 4,256。峰值不能拿来给金矿估值。年内涨跌幅这次没有重算。",
          categories: ["1 月定盘", "6 月低点", "9 月 24 日"],
          seriesName: "黄金美元/盎司",
          suffix: "",
        },
        en: {
          title: "Gold: the cash reserve can fall",
          stance: "About 23% below the high",
          summary:
            "Gold is not the metal a phone uses up. It is closer to cash kept at home: not for tomorrow’s shopping, but so you are not holding only one kind of money. The 29 January London morning fix was 5,502, the June low 3,955, and the 24 September morning fix 4,256. Do not value a gold mine on the peak. Year-to-date percentages were not recalculated.",
          categories: ["Jan fix", "Jun low", "24 Sep"],
          seriesName: "Gold $/oz",
          suffix: "",
        },
      },
      {
        id: "acid",
        released: true,
        layout: "thesis",
        source: "Bloomberg 2026-04-10；CRU / BC Insight 2026-05-27 与 2026-09-18。Cigar Lake 停产 12 天仍是 8 月稿，本次未重核公司公告",
        zh: {
          title: "硫酸：矿石的洗涤剂",
          stance: "缺的有时是酸，不是矿",
          summary:
            "铜矿石和铀矿石像脏衣服，硫酸是洗涤剂。2026 年 5 月起中国暂停硫酸出口，4 月只是通报。CRU 估计今年贸易市场少大约 280 万吨。智利到岸价从年初约 190 美元/吨升到 5 月约 500，后来从高点回落。8 月稿的涨 160% 和缺口 510 万吨不再引用。",
          points: [
            {
              judge: "5 月才停",
              contrast: {
                left: "5月",
                leftLabel: "暂停出口。4 月是通报",
                right: "280万吨",
                rightLabel: "CRU：2026 年贸易市场少掉的量",
              },
              anchor: "1–4 月还有大约 70 万吨出口配额。",
              so: "记月份和 280 万吨，不记那张没有新报价的涨幅榜。",
            },
            {
              judge: "铜和铀一起被卡住",
              anchor: "智利、刚果金把铜从矿石里洗出来，铀选厂也要酸。Cigar Lake 7 月断酸停产约 12 天，这句仍是 8 月稿。",
              so: "没有新的公司公告之前，不把 12 天写成新事实。",
            },
            {
              judge: "镍也吃酸",
              anchor: "印尼用酸从红土镍矿里提出镍。",
              so: "盯酸能不能运到，不必为了这个判断再单买一只酸。",
            },
          ],
        },
        en: {
          title: "Sulfuric acid: the detergent for ore",
          stance: "Sometimes the shortage is the acid, not the ore",
          summary:
            "Copper ore and uranium ore are dirty laundry. Sulfuric acid is the detergent. China halted acid exports from May 2026; April was the notice. CRU estimates about 2.8 million tonnes left the traded market this year. Chile’s delivered price rose from about $190/t at the start of the year to about $500/t in May, then eased. The August +160% and 5.1 Mt gap are not used.",
          points: [
            {
              judge: "The halt is May",
              contrast: {
                left: "May",
                leftLabel: "Exports halted. April was the notice",
                right: "2.8 Mt",
                rightLabel: "CRU: tonnes leaving the 2026 trade",
              },
              anchor: "January–April still had an export quota of about 0.7 Mt.",
              so: "Keep the month and the 2.8 Mt. Drop the unverified percentage board.",
            },
            {
              judge: "Copper and uranium stall together",
              anchor: "Chile and the DRC wash copper out of ore, and uranium mills need acid too. Cigar Lake’s roughly 12-day July stop is still the August draft.",
              so: "Without a fresh company notice, do not treat the 12 days as a new fact.",
            },
            {
              judge: "Nickel uses acid too",
              anchor: "Indonesia uses acid to pull nickel out of laterite ore.",
              so: "Watch whether the acid can ship. That does not require a separate acid stock.",
            },
          ],
        },
      },
      {
        id: "zijin",
        released: true,
        layout: "compare",
        source: "紫金矿业 2026 年半年度报告（2026-08-22 摘要）",
        zh: {
          title: "紫金：金价跌了，矿挖得更多",
          stance: "用正式半年报，不用业绩预告",
          summary:
            "这是中国最大的金铜矿商之一。金价从高点跌下来，矿产金仍有 46,702 千克，同比 +13.4%。归母净利润 391.70 亿元，+68.17%。当量碳酸锂 4.4 万吨。预告里的 +15% 和 +514% 不再使用。",
          compare: {
            left: {
              name: "正式数字",
              lines: [
                "归母净利润 391.70 亿元，+68.17%",
                "扣非 380.35 亿元，+75.89%",
                "矿产金 46,702 千克，+13.4%",
                "当量碳酸锂 4.4 万吨",
              ],
            },
            right: {
              name: "怎么读",
              lines: [
                "单价跌了，卖出的杯数更多，总账还可以涨",
                "这和少挖、把现金还给股东的路不一样",
                "铜产量仍受卡莫阿拖累",
                "矿山在很多国家，政治风险是标配",
              ],
            },
          },
        },
        en: {
          title: "Zijin: the gold price fell, and they mined more",
          stance: "Use the formal half-year report, not the preview",
          summary:
            "One of China’s largest gold-and-copper miners. Gold fell from its high, and mined gold was still 46,702 kg, up 13.4%. Net profit attributable to shareholders was RMB 39.170 billion, up 68.17%. Lithium carbonate equivalent was 44 kt. The preview’s +15% and +514% are not used.",
          compare: {
            left: {
              name: "The formal figures",
              lines: [
                "Net profit RMB 39.170 bn, +68.17%",
                "Adjusted RMB 38.035 bn, +75.89%",
                "Mined gold 46,702 kg, +13.4%",
                "Lithium carbonate equivalent 44 kt",
              ],
            },
            right: {
              name: "How to read it",
              lines: [
                "The price of each cup fell, and they sold more cups",
                "This is a different path from digging less and returning the cash",
                "Copper tonnes are still held back by Kamoa",
                "Mines sit in many countries, so politics is part of the position",
              ],
            },
          },
        },
      },
      {
        id: "tin-leaders",
        released: true,
        layout: "thesis",
        source: "Westmetall 2026-09-24；SMM 2026-09-25；Mysteel 2026-09-29。8 月涨跌幅未重算",
        zh: {
          title: "不要用一张涨跌榜概括今年",
          stance: "9 月没有重算谁涨得最多",
          summary:
            "8 月那张「锡 +37.5%、铜 +18%、钯 −22%」不再当现价。现在只放三个对得上的读数：黄金离高点、锡的仓库、铁矿的价格。",
          points: [
            {
              judge: "黄金看离高点多远",
              contrast: {
                left: "5502",
                leftLabel: "1 月 29 日伦敦上午定盘",
                right: "4256",
                rightLabel: "9 月 24 日，大约 −23%",
              },
              anchor: "备用的钱从高点跌下来了。",
              so: "年内涨了还是跌了，这次没有重算。",
            },
            {
              judge: "锡看仓库",
              contrast: {
                left: "5535吨",
                leftLabel: "8 月中旬库存，当时约等于 3 天",
                right: "4590吨",
                rightLabel: "9 月 25 日",
              },
              anchor: "仓库更少了。新的「等于几天」没有官方换算。",
              so: "不把 3 天写成 9 月的新结论。",
            },
            {
              judge: "铁矿看钢厂",
              anchor: "9 月 29 日，62% 低铝粉矿大约 97.5 美元/干吨。它跟着中国少产的钢走。",
              so: "不要把它写进 AI 的涨跌榜。",
            },
          ],
        },
        en: {
          title: "Do not summarize the year with one leaderboard",
          stance: "September did not re-rank who rose the most",
          summary:
            "The August board — tin +37.5%, copper +18%, palladium −22% — is not treated as the current price. Three readings that still match: gold versus its peak, tin in the warehouse, and the iron-ore price.",
          points: [
            {
              judge: "Gold: distance from the high",
              contrast: {
                left: "5502",
                leftLabel: "29 Jan London AM fix, $/oz",
                right: "4256",
                rightLabel: "24 September, about −23%",
              },
              anchor: "The cash reserve is down from the peak.",
              so: "The year-to-date percentage was not recalculated.",
            },
            {
              judge: "Tin: the warehouse",
              contrast: {
                left: "5,535 t",
                leftLabel: "Mid-August stocks, then about 3 days",
                right: "4,590 t",
                rightLabel: "25 September",
              },
              anchor: "The warehouse is smaller. There is no new official conversion into days.",
              so: "Do not reprint “3 days” as a September fact.",
            },
            {
              judge: "Iron ore: the steel mill",
              anchor: "On 29 September, 62% low-alumina fines were about $97.50/dmt. It follows the steel China is producing less of.",
              so: "Do not put it on an AI leaderboard.",
            },
          ],
        },
      },
      {
        id: "lithium",
        released: true,
        layout: "thesis",
        source: "紫金矿业 2026 年半年度报告；富宝资讯电池级碳酸锂 2026-09-28 为 12.24 万元/吨",
        zh: {
          title: "锂：新矿开得很快",
          stance: "它复制不了铜那种「新矿要等很多年」",
          summary:
            "锂在手机电池和电动车里。紫金上半年当量碳酸锂 4.4 万吨，全年目标 12 万吨。供给爬得快，像一条街一年新开很多奶茶店。电池级现货 9 月 28 日大约 12.24 万元/吨，比 8 月底低了大约两成。正式报告没有写 +514%，这里也不写。稀土和钴的价格经常由出口管制和配额决定。",
          points: [
            {
              judge: "锂：店开得快",
              contrast: {
                left: "4.4万吨",
                leftLabel: "紫金上半年当量碳酸锂",
                right: "12.2万元",
                rightLabel: "9 月 28 日电池级，每吨",
              },
              anchor: "全年目标 12 万吨。价格已经从 8 月底往下走。",
              so: "别用铜的「等很多年才有新矿」来套锂。",
            },
            {
              judge: "稀土和钴看配额",
              anchor: "耳机和电机里的磁铁、电池里的钴，价格经常被出口管制和配额打断。",
              so: "这和电线、黄金那种自由定价不是同一套规则。",
            },
          ],
        },
        en: {
          title: "Lithium: new supply arrives quickly",
          stance: "It does not copy copper’s long wait for a new mine",
          summary:
            "Lithium is in the phone battery and the electric car. Zijin’s first-half lithium carbonate equivalent was 44 kt, with a full-year target of 120 kt. Supply ramps fast, like a street that opens many tea shops in one year. Battery-grade spot was about RMB 122,400/t on 28 September, roughly a fifth below the end of August. The formal report does not state +514%, and neither does this page. Rare earths and cobalt are often priced by export controls and quotas.",
          points: [
            {
              judge: "Lithium: the shops open fast",
              contrast: {
                left: "44 kt",
                leftLabel: "Zijin first-half LCE",
                right: "122k",
                rightLabel: "28 Sep battery grade, yuan per tonne",
              },
              anchor: "The full-year target is 120 kt. The price has already come down from the end of August.",
              so: "Do not use copper’s decade-long mine wait as the lithium frame.",
            },
            {
              judge: "Rare earths and cobalt follow quotas",
              anchor: "Magnets in earbuds and motors, and cobalt in batteries, often have their prices interrupted by export controls and quotas.",
              so: "That is a different rule from freely priced wire and gold.",
            },
          ],
        },
      },
      {
        id: "tin",
        released: true,
        layout: "thesis",
        source: "Westmetall 2026-09-23 库存 4,675 吨；SMM 2026-09-25 收盘库存 4,590 吨。8 月中旬 5,535 吨约等于 3 天，见当时调研稿",
        zh: {
          title: "锡：焊点很小，仓库也很小",
          stance: "9 月 25 日库存 4,590 吨",
          summary:
            "锡是把芯片焊在电路板上的那一点。9 月 25 日库存 4,590 吨，比 8 月中旬的 5,535 吨更少。5,535 吨当时大约等于全球 3 天的需求。仓库更低了，但「现在等于几天」没有新的官方换算，所以不把 3 天写成 9 月的结论。AI 服务器单台用锡大约是旧服务器的 4 倍，这句仍是 8 月稿，这次没有用新的原始报告重核。",
          points: [
            {
              judge: "仓库更少了",
              contrast: {
                left: "5535吨",
                leftLabel: "8 月中旬，当时约等于 3 天",
                right: "4590吨",
                rightLabel: "9 月 25 日",
              },
              anchor: "焊点很小，库存也只够很短的日子。",
              so: "天数停在 8 月的口径，不往前推。",
            },
            {
              judge: "和铜是同一类故事里更小的一份",
              anchor: "芯片要焊住，所以 AI 服务器会多用一点锡。倍数这次不更新。",
              so: "先看仓库还在不在，再看故事讲得多满。",
            },
          ],
        },
        en: {
          title: "Tin: a small dot of solder, and a small warehouse",
          stance: "Stocks were 4,590 tonnes on 25 September",
          summary:
            "Tin is the dot of solder holding a chip to the board. Stocks were 4,590 tonnes on 25 September, below 5,535 tonnes in mid-August. Those 5,535 tonnes were then about three days of world demand. The warehouse is smaller, and there is no new official conversion into days, so “three days” is not restated as a September fact. The claim that an AI server uses about four times the tin of an older server stays in the August draft and was not re-checked against a new primary note.",
          points: [
            {
              judge: "The warehouse got smaller",
              contrast: {
                left: "5,535 t",
                leftLabel: "Mid-August, then about 3 days",
                right: "4,590 t",
                rightLabel: "25 September",
              },
              anchor: "The solder dot is tiny, and the stock covers only a short stretch of days.",
              so: "Leave the day-count on the August basis.",
            },
            {
              judge: "A smaller cousin of the copper story",
              anchor: "Chips have to be soldered, so an AI server uses some extra tin. The multiple is not updated.",
              so: "Look at whether the warehouse is still there before trusting how full the story sounds.",
            },
          ],
        },
      },
      {
        id: "earnings",
        released: true,
        chart: "bar",
        values: [182, 145],
        source: "BHP FY26 results, 18 Aug 2026",
        zh: {
          title: "铜的利润已经超过铁矿",
          stance: "看商品组合，不看矿企这个总标签",
          summary: "BHP 2026 财年铜的 EBITDA 为 182 亿美元，铁矿为 145 亿美元。铜第一次成为更大的利润来源。铁矿下跌仍可能抵消铜价上涨。",
          categories: ["铜", "铁矿"],
          seriesName: "EBITDA",
          suffix: " 亿美元",
        },
        en: {
          title: "Copper profit has passed iron ore",
          stance: "Look at the commodity mix, not the miner label",
          summary: "In BHP's FY26, copper EBITDA was $18.2 billion and iron ore was $14.5 billion. Copper became the larger profit source. A weaker iron ore price can still offset a higher copper price.",
          categories: ["Copper", "Iron ore"],
          seriesName: "EBITDA",
          suffix: " $bn",
        },
      },
      {
        id: "ai",
        released: true,
        layout: "compare",
        source: "Kpler 2026-07-17；ICSG 2026-04-23；全球粗钢约 19 亿吨；中国地产用钢相对 2020 年峰值",
        zh: {
          title: "AI 对铜和铁矿，完全不是一回事",
          stance: "机房大约吃掉今年的铜增量。AI 只是其中 10–20 万吨。铁连 1% 都不到。",
          summary:
            "图上的 50 对 45 是数据中心这栋楼，不是 AI 芯片单独的用量。Kpler 把真正因 AI 设计多出来的铜单独估成 10–20 万吨。铁是 0.5% 对 −36%：AI 的钢相对一年全球粗钢可以忽略，中国地产少掉的钢比它大得多。",
          compare: {
            left: {
              name: "铜 · 50 对 45",
              lines: [
                "50 万吨：2026 年数据中心建设用铜，区间 30–70，图上取中值。",
                "45 万吨：同一年，全球铜需求一共只多出来这么多。",
                "其中真正因 AI 设计多出来的，Kpler 估成 10–20 万吨。电网用铜另计，不重复加进这栋楼。",
                "机房不到全部用铜量的 2%。紧的时候，定价的是多出来的最后一吨。",
              ],
            },
            right: {
              name: "铁矿 · 0.5% 对 −36%",
              lines: [
                "0.5%：未来五年数据中心要用的钢，最多约 1000 万吨，全球一年粗钢约 19 亿吨。",
                "−36%：中国地产用钢相对 2020 年峰值已经少了这么多。",
                "0.5 比 36 小一个数量级，所以 AI 盖不住地产少掉的钢。",
                "铁矿价格仍看中国钢需求和海运新矿，不看数据中心。",
              ],
            },
          },
        },
        en: {
          title: "AI is not the same story for copper and iron ore",
          stance: "Data-center buildings take this year’s extra copper. The AI-only slice is 0.10–0.20 Mt. Iron stays under 1%.",
          summary:
            "The picture’s 0.50 against 0.45 is the building, not the AI chip on its own. Kpler puts the copper added by AI designs at 0.10–0.20 Mt. Iron is 0.5% against −36%: AI steel is a rounding error next to one year of global steel, and China property has already cut far more.",
          compare: {
            left: {
              name: "Copper · 0.50 vs 0.45",
              lines: [
                "0.50 Mt: copper in 2026 data-center construction. The range is 0.30–0.70; the picture uses the midpoint.",
                "0.45 Mt: all of the world’s extra copper demand in that same year.",
                "Kpler puts the slice added by AI designs at 0.10–0.20 Mt. Grid copper is separate and is not added again.",
                "The buildings are still under 2% of all copper used. In a tight market the last extra tonne sets the price.",
              ],
            },
            right: {
              name: "Iron ore · 0.5% vs −36%",
              lines: [
                "0.5%: steel for data centers over five years, at most about 10 Mt, against about 1.9 billion tonnes of crude steel in a single year.",
                "−36%: China property steel versus its 2020 peak.",
                "0.5 is an order of magnitude smaller than 36, so AI does not replace the steel property stopped using.",
                "Iron ore still prices off China steel demand and new seaborne supply, not data centers.",
              ],
            },
          },
        },
      },
      {
        id: "elasticity",
        released: true,
        chart: "bar",
        values: [11, -15],
        source: "基于 BHP FY26 公开税率与矿权负担的简化弹性测算；非公司指引",
        zh: {
          title: "两个价格要一起看",
          stance: "铁矿的利润弹性仍然很大",
          summary: "按简化测算，铜价上涨 1000 美元/吨，大约增加 11 亿美元税后净利。铁矿价格下跌 10 美元/吨，大约减少 15 亿美元。只看铜价会算错 BHP。",
          categories: ["铜价 +1000 美元/吨", "铁矿 -10 美元/吨"],
          seriesName: "对税后净利的影响",
          suffix: " 亿美元",
        },
        en: {
          title: "Both prices have to be assumed together",
          stance: "Iron ore still moves profit by more",
          summary: "A simplified estimate puts a $1,000/t copper rise at about $1.1 billion of after-tax profit, and a $10/t iron ore drop at about $1.5 billion less. Copper alone is the wrong model for BHP.",
          categories: ["Copper +$1,000/t", "Iron ore −$10/t"],
          seriesName: "After-tax profit effect",
          suffix: " $bn",
        },
      },
      {
        id: "scenarios",
        released: true,
        chart: "bar",
        values: [74, -13, -116],
        source: "基于 BHP FY26 公开分部利润的价格情景测算；仅价格效应，非公司指引",
        zh: {
          title: "看好铜，不等于下一年利润更高",
          stance: "基准情景里，铜的上涨会被铁矿抵消",
          summary: "价格因素对 EBITDA 的粗算：牛市约增加 74 亿美元，基准情景大约持平到小幅下降，熊市约减少 116 亿美元。这还没计入已经看到的产量下降和成本上升。",
          categories: ["牛市", "基准", "熊市"],
          seriesName: "价格因素对 EBITDA 的影响",
          suffix: " 亿美元",
        },
        en: {
          title: "Liking copper is not the same as higher next-year profit",
          stance: "In the base case, copper's gain is offset by iron ore",
          summary: "A rough price-only sketch moves EBITDA by about +$7.4 billion in a bull case and −$11.6 billion in a bear case. The base case is roughly flat to slightly down. Known volume and cost headwinds are not included.",
          categories: ["Bull", "Base", "Bear"],
          seriesName: "Price effect on EBITDA",
          suffix: " $bn",
        },
      },
      {
        id: "factors",
        released: true,
        layout: "thesis",
        source: "TC/RC 长单公开结算；Grasberg 等矿端扰动公开报道；Reuters 2026-09-10；SMM 2026-09-29。法兴 2026 年 8 月隐含概率未重核",
        zh: {
          title: "铜价的八层因子",
          stance: "下一个最大催化剂往往不是 AI，是供给与关税",
          summary:
            "八层从冶炼加工费、矿端事故、232 条款、电网与电动车，到成本曲线、宏观资金、卖方目标和并购。日常先盯最灵敏的几项：TC/RC、非美库存、复产进度、COMEX–LME 价差。",
          points: [
            {
              judge: "冶炼端：TC/RC 崩到零",
              contrast: {
                left: "80→0",
                leftLabel: "长单加工费 2023→2026（美元/吨）",
                right: "≈45%",
                rightLabel: "中国冶炼产能占比",
              },
              anchor: "现货一度转负。精矿紧 → 冶炼减产 → 精铜二次收缩，恢复还会滞后一年。",
              so: "最被低估、传导最快的一层。",
            },
            {
              judge: "供给事故的长尾",
              anchor: "Grasberg 全面复产推迟至约 2028 年初；El Teniente、Kamoa 等扰动仍在。",
              so: "矿端明年恢复，也不等于精铜立刻宽松。",
            },
            {
              judge: "232 条款仍没有裁定",
              contrast: {
                left: "15%",
                leftLabel: "提议：2027年1月1日起",
                right: "30%",
                rightLabel: "提议：2028年1月1日起",
              },
              anchor: "到 9 月 29 日仍没有最终决定。8 月法兴的隐含概率（30% 关税约 37%，15% 关税约 15%）这次没有重核。",
              so: "没有公告不等于取消。落地会抽紧非美；若被否决，COMEX 库存回流。",
            },
            {
              judge: "需求不只是 AI",
              anchor: "电网加固、电动车、印东城镇化、国防，往往比数据中心本体更大。",
              so: "AI 是叙事入口，不是唯一引擎。",
            },
            {
              judge: "成本曲线在上移",
              anchor: "品位下降、淡化海水、能源与劳工、许可与 ESG，都把长期激励价往上推。",
              so: "慢变量：抬底，不宜当短期看多主因；高盛仍把长期激励价钉在约 11,000 美元/吨。",
            },
            {
              judge: "金融与宏观",
              anchor: "美元、联储路径、ETF/CTA、中国国储与刺激，都能放大波动。",
              so: "叙事里已有人喊中期 20,000 美元/吨——那是极端观点，不是共识。",
            },
            {
              judge: "卖方目标价校准",
              contrast: {
                left: "≈15,500",
                leftLabel: "UBS 2027 年中目标（美元/吨）",
                right: "≈11,250",
                rightLabel: "Cochilco 2027 均价折算",
              },
              anchor: "智利官方认为 2026 年涨价有尖峰成分，不是新平台。",
              so: "用官方下调与投行高目标对读，避免只听一边。",
            },
            {
              judge: "并购重估股价，不直接定铜价",
              anchor: "Anglo–Teck 合并瞄准铜敞口 >70%；South32 卖铝转铜年内大幅重估。",
              so: "稀缺铜资产溢价体现在股价，必须和铜价本身分开看。",
            },
          ],
        },
        en: {
          title: "Eight layers behind the copper price",
          stance: "The next catalyst is often supply and tariffs, not AI alone",
          summary:
            "Eight layers run from treatment charges and mine outages to Section 232, grids and EVs, the cost curve, macro flows, sell-side targets, and M&A. Day to day, watch TC/RC, non-US inventories, restart progress, and the COMEX–LME spread.",
          points: [
            {
              judge: "Smelting: TC/RC collapsed to zero",
              contrast: {
                left: "80→0",
                leftLabel: "annual TC 2023→2026 ($/t)",
                right: "~45%",
                rightLabel: "China’s share of refining capacity",
              },
              anchor: "Spot fees even went negative. Tight concentrate → smelter cuts → a second refined squeeze, with a lag of about a year.",
              so: "The most underwatched, fastest-transmitting layer.",
            },
            {
              judge: "Outage tails run long",
              anchor: "Grasberg full restart is pushed toward early 2028; El Teniente and Kamoa still matter.",
              so: "Mine recovery next year does not mean refined copper is loose now.",
            },
            {
              judge: "Section 232 still has no ruling",
              contrast: {
                left: "15%",
                leftLabel: "proposal from 1 Jan 2027",
                right: "30%",
                rightLabel: "proposal from 1 Jan 2028",
              },
              anchor: "No final decision as of 29 September. Société Générale’s August odds (about 37% for 30%, about 15% for 15%) were not rechecked.",
              so: "Silence is not a cancellation. Passage tightens markets outside the US; rejection sends COMEX stocks back.",
            },
            {
              judge: "Demand is bigger than AI",
              anchor: "Grid upgrades, EVs, India/SE Asia urbanization, and defense often dwarf the data-center shell itself.",
              so: "AI is the narrative door, not the only engine.",
            },
            {
              judge: "The cost curve is drifting up",
              anchor: "Lower grades, desalination, energy and labour, permits and ESG all lift the long-run incentive price.",
              so: "A slow floor, not a short-term bull case; Goldman still pegs the long incentive near $11,000/t.",
            },
            {
              judge: "Finance and macro",
              anchor: "The dollar, Fed path, ETF/CTA flows, and China stockpiling or stimulus can all amplify swings.",
              so: "Some narratives already float $20,000/t medium-term—that is extreme, not consensus.",
            },
            {
              judge: "Sell-side targets as a range check",
              contrast: {
                left: "~15,500",
                leftLabel: "UBS mid-2027 target ($/t)",
                right: "~11,250",
                rightLabel: "Cochilco 2027 average, converted",
              },
              anchor: "Chile’s official view treats 2026 strength partly as a spike, not a new plateau.",
              so: "Read official downgrades against bank highs—don’t hear only one side.",
            },
            {
              judge: "M&A re-rates equities, not the metal",
              anchor: "Anglo–Teck aims for copper exposure above 70%; South32’s aluminium-to-copper pivot re-rated hard this year.",
              so: "Scarce copper assets show up in stock prices—keep that separate from the copper price itself.",
            },
          ],
        },
      },
      {
        id: "iron",
        released: true,
        layout: "thesis",
        source: "SMM 铁矿供需模型；Simandou 爬坡公开数据；中国粗钢与地产用钢公开统计",
        zh: {
          title: "铁矿是防守资产",
          stance: "现金牛与估值之锚，不是 AI 弹性",
          summary:
            "过剩在扩大，Simandou 压成本曲线。巨头靠铁矿的稳定现金流给铜的资本开支买单——买铁敞口更像高股息，买铜敞口才是增长。",
          points: [
            {
              judge: "过剩还在加",
              contrast: {
                left: "≈190Mt",
                leftLabel: "2026 年全球过剩示意",
                right: "≈220Mt",
                rightLabel: "2030 年过剩示意",
              },
              anchor: "2026 年新增海运产能约 70Mt，Simandou 是主力。",
              so: "方向向下的供给故事，不是短缺叙事。",
            },
            {
              judge: "需求被中国钢盖住",
              contrast: {
                left: "−5%",
                leftLabel: "中国粗钢 2025 vs 2024 峰值附近",
                right: "−36.5%",
                rightLabel: "地产用钢 vs 2020 峰值",
              },
              anchor: "8 月粗钢日产 241 万吨，1–8 月 6.52 亿吨。平台化不等于重回增长。",
              so: "AI 用钢相对 19 亿吨粗钢只是噪音。",
            },
            {
              judge: "有限上行：高品位价差",
              contrast: {
                left: "≈88%",
                leftLabel: "Fortescue 赤铁矿对指数",
                right: "≈112%",
                rightLabel: "Iron Bridge 精矿对指数",
              },
              anchor: "欧盟 CBAM 已收费；海运基准品位降至 61% Fe，绿钢要 ≥65%。高低品价差结构性走阔。",
              so: "这是铁矿里仍值得单独追踪的 alpha，不是总量短缺。",
            },
            {
              judge: "投资含义",
              anchor: "铁矿提供约 61% 利润率量级的现金牛角色，给铜增长资本开支买单。",
              so: "Fortescue 缺铜敞口时，市场更用远期盈利下修来定价。",
            },
          ],
        },
        en: {
          title: "Iron ore is the defensive asset",
          stance: "Cash cow and valuation anchor—not AI torque",
          summary:
            "The surplus is still widening and Simandou presses the cost curve. Majors fund copper growth with iron-ore cash—iron exposure is more yield, copper exposure is growth.",
          points: [
            {
              judge: "The surplus is still growing",
              contrast: {
                left: "~190 Mt",
                leftLabel: "2026 global surplus sketch",
                right: "~220 Mt",
                rightLabel: "2030 surplus sketch",
              },
              anchor: "About 70 Mt of new seaborne capacity arrives in 2026, led by Simandou.",
              so: "A downward supply story, not a shortage story.",
            },
            {
              judge: "Demand is capped by China steel",
              contrast: {
                left: "−5%",
                leftLabel: "China crude steel 2025 vs near-2024 peak",
                right: "−36.5%",
                rightLabel: "property steel vs 2020 peak",
              },
              anchor: "August crude steel ran at 2.41 million tonnes a day; January–August was 652 million tonnes. A plateau is not a return to growth.",
              so: "AI steel need is noise versus ~1.9 bn t of crude steel.",
            },
            {
              judge: "Limited upside: grade differentials",
              contrast: {
                left: "~88%",
                leftLabel: "Fortescue hematite vs index",
                right: "~112%",
                rightLabel: "Iron Bridge concentrate vs index",
              },
              anchor: "EU CBAM is already charging; seaborne benchmarks slipped to 61% Fe while green steel wants ≥65%. High–low grade spreads are widening structurally.",
              so: "That is the iron alpha still worth tracking—not a bulk shortage.",
            },
            {
              judge: "What it means for portfolios",
              anchor: "Iron ore still funds copper growth capex with cash-cow margins around the low-60% EBITDA zone for majors.",
              so: "Without copper exposure, names like Fortescue are priced more on forward EPS cuts.",
            },
          ],
        },
      },
      {
        id: "tax",
        released: true,
        layout: "thesis",
        source: "BHP FY26 调整后税率与权益金披露；副产品收入与 Copper SA 成本披露；Rio 铜 C1 净成本公开口径",
        zh: {
          title: "税、汇率和副产品",
          stance: "涨价进不了股东口袋的那一截，也要算进去",
          summary:
            "政府先分走约四成；澳元升值抬美元成本；金价把铜矿现金成本压得很低——做铜多头，其实也隐含了金的多头。",
          points: [
            {
              judge: "政府先拿走约 43%",
              contrast: {
                left: "36.5%",
                leftLabel: "BHP FY26 调整后实际税率",
                right: "42.9%",
                rightLabel: "计入矿业权益金后",
              },
              anchor: "商品涨价 X → 股东多赚 Y，先乘约 0.57。",
              so: "弹性表若不算税负，会高估股东回报。",
            },
            {
              judge: "澳元是隐形成本",
              anchor: "收入美元、成本澳元。澳元每升值 1%，境内成本以美元计约升 1%。",
              so: "追踪 AUD/USD 与追踪铁矿价同等重要。",
            },
            {
              judge: "金价是铜矿的隐形杠杆",
              contrast: {
                left: "+45%",
                leftLabel: "BHP FY26 副产品收入同比",
                right: "−73%",
                rightLabel: "Copper SA 单位成本因此下降",
              },
              anchor: "Rio 铜 C1 净成本甚至一度转负。金价回落，成本曲线立刻上移。",
              so: "铜多头里嵌着金多头，很少有人单独对冲。",
            },
          ],
        },
        en: {
          title: "Tax, currency, and by-products",
          stance: "Count the slice of a price rise that never reaches equity",
          summary:
            "Government take is around two fifths; a stronger AUD lifts USD costs; gold is holding copper cash costs down—so a copper long embeds a gold long.",
          points: [
            {
              judge: "Government takes about 43% first",
              contrast: {
                left: "36.5%",
                leftLabel: "BHP FY26 adjusted effective tax rate",
                right: "42.9%",
                rightLabel: "including mineral royalties",
              },
              anchor: "Price up X → equity up Y needs a ~0.57 multiplier first.",
              so: "Elasticity tables that ignore tax overstate shareholder gains.",
            },
            {
              judge: "AUD is a hidden cost",
              anchor: "USD revenue, AUD costs. A 1% AUD rise lifts domestic USD costs by about 1%.",
              so: "Track AUD/USD with the same seriousness as iron-ore prices.",
            },
            {
              judge: "Gold is copper’s silent lever",
              contrast: {
                left: "+45%",
                leftLabel: "BHP FY26 by-product revenue y/y",
                right: "−73%",
                rightLabel: "Copper SA unit cost decline from credits",
              },
              anchor: "Rio’s copper C1 net cost even went negative for a stretch. Gold down, cost curve up.",
              so: "A copper long embeds a gold long few people hedge explicitly.",
            },
          ],
        },
      },
      {
        id: "risks",
        released: true,
        layout: "thesis",
        source: "Wood Mackenzie 数据中心在建比例；Reuters 2026-09-10；SMM 2026-09-29；BHP FY27 产量与成本指引。法兴 2026 年 8 月隐含概率未重核",
        zh: {
          title: "五个可能证伪的信号",
          stance: "叙事还在，这五盏灯先亮就要重估",
          summary:
            "证伪不靠感觉。AI 管线兑现、关税裁定、金价、铁矿是否跌破关键位、以及量减成本升，五个信号够用来每月复盘。",
          points: [
            {
              judge: "AI 管线证伪",
              contrast: {
                left: "≈12GW",
                leftLabel: "美国 2026 计划投产",
                right: "≈5GW",
                rightLabel: "实际在建（WoodMac）",
              },
              anchor: "变压器与开关柜交期卡住。若 2027 年兑现继续恶化，边际买家叙事受损。",
              so: "铜价最重要的需求侧下行灯之一。",
            },
            {
              judge: "232 条款若被否决",
              anchor: "到 9 月 29 日仍没有最终决定。提议仍是 2027 年 15%、2028 年 30%。若被否决，COMEX 库存回流，全球表会松。",
              so: "8 月「30% 关税不落地的概率不低」没有重核，不拿来当现在的赔率。",
            },
            {
              judge: "金价回落",
              anchor: "负/极低铜现金成本高度依赖副产品金。",
              so: "金跌 → 铜矿成本曲线上移 → 利润率压缩。",
            },
            {
              judge: "铁矿加速下行",
              anchor: "Simandou 爬坡快于预期 + 中国地产二次探底。",
              so: "铁矿跌破约 80 美元，可吃掉铜涨价的贡献。",
            },
            {
              judge: "量减 + 成本升",
              contrast: {
                left: "1.95→1.73Mt",
                leftLabel: "BHP 铜产量 FY26→FY27 中值指引",
                right: "≈+7%",
                rightLabel: "WAIO 单位成本指引上移量级",
              },
              anchor: "价增未必利润增。",
              so: "这是看好铜与看好铜矿股之间最关键的缝隙。",
            },
          ],
        },
        en: {
          title: "Five signals that would break the view",
          stance: "Keep the narrative, but re-rate when these lights turn on",
          summary:
            "Falsification is concrete: AI build-out delivery, tariff rulings, gold, iron ore below key levels, and volume-down/cost-up. Five monthly checks are enough.",
          points: [
            {
              judge: "AI pipeline fails to deliver",
              contrast: {
                left: "~12 GW",
                leftLabel: "US 2026 planned starts",
                right: "~5 GW",
                rightLabel: "actually under construction (WoodMac)",
              },
              anchor: "Transformers and switchgear are the bottleneck. If 2027 delivery worsens, the marginal-buyer story cracks.",
              so: "One of the key downside lights on copper demand.",
            },
            {
              judge: "Section 232, if it is rejected",
              anchor: "No final decision as of 29 September. The proposal is still 15% in 2027 and 30% in 2028. Rejection would send COMEX stocks back and loosen the world balance.",
              so: "The August line that “odds of no 30% tariff are not small” was not rechecked, so it is not the current price.",
            },
            {
              judge: "Gold falls",
              anchor: "Negative or tiny copper cash costs lean on gold credits.",
              so: "Gold down → copper cost curve up → margins compress.",
            },
            {
              judge: "Iron ore accelerates lower",
              anchor: "Simandou ramps faster than expected and China property retests the bottom.",
              so: "Iron ore through about $80 can erase copper’s price gains.",
            },
            {
              judge: "Volumes down, costs up",
              contrast: {
                left: "1.95→1.73 Mt",
                leftLabel: "BHP copper FY26 → FY27 midpoint guide",
                right: "~+7%",
                rightLabel: "WAIO unit-cost guide lift, order of magnitude",
              },
              anchor: "Higher prices need not mean higher profit.",
              so: "The sharpest gap between liking copper and liking copper equities.",
            },
          ],
        },
      },
    ],
  },
  {
    id: "pharma",
    shelf: "industry",
    updated: "2026-08-23",
    frame: {
      zh: {
        title: "读医药先抓这三问",
        points: [
          "卖给谁：患者在哪，商业化能不能自己做。",
          "谁付钱：美国商保 / Medicare，还是中国医保。",
          "自己能拿走多少：首付、分成，还是产品利润。",
        ],
      },
      en: {
        title: "Read pharma through three questions",
        points: [
          "Who buys: where patients are, and whether you can commercialize yourself.",
          "Who pays: US commercial / Medicare, or China reimbursement.",
          "How much you keep: upfront, royalties, or product profit.",
        ],
      },
    },
    zh: {
      title: "医药",
      stance: "利润在美国，标题金额要打折",
      blurb: "对照柱、结论卡、时间线、双栏、矩阵都用。从支付方与土壤，到九因子、出海算术、超级牛股标准，再到日印镜鉴。",
    },
    en: {
      title: "Pharma",
      stance: "Profits sit in the US, and headline deal values need a discount",
      blurb: "Bars, thesis cards, timelines, compares, and matrices—from payers and national soil to the nine-factor frame, outbound math, ten-bagger gates, and Japan/India mirrors.",
    },
    chapters: [
      {
        id: "lens",
        released: true,
        layout: "thesis",
        source: "IQVIA Early Bird（2026-03）；白宫 Fact Sheet / MFN；医药魔方；WHO / 国家卫健委卫生费用通行口径",
        zh: {
          title: "十条结论里，先记住这五条",
          stance: "医药的天花板由支付方决定，不由科学决定",
          summary:
            "下面五条是全书的阅读镜头。后面每一章只展开其中一个判断。数字是锚点，不是完整报表。",
          points: [
            {
              judge: "利润池在美国",
              contrast: {
                left: "4%",
                leftLabel: "美国人口占全球",
                right: "≈一半",
                rightLabel: "全球品牌药支出",
              },
              anchor: "全球药市约 1.7 万亿美元。人口极少，支出极大——利润跟着支付方走。",
              so: "撼动美国药价，就是撼动全行业估值中枢。",
            },
            {
              judge: "美国定价正在被重构",
              contrast: {
                left: "17 家",
                leftLabel: "签署 MFN",
                right: "≈86%",
                rightLabel: "品牌药市场覆盖",
              },
              anchor: "美国溢价第一次被系统地摆上谈判桌。",
              so: "这不是一条新闻，是利润基石被改写。",
            },
            {
              judge: "超级牛股是五因子乘法",
              anchor: "需求 × 代差 × 专利 × 自建商业化 × 领域深耕",
              so: "赛道对不够；缺一项，公式直接归零。",
            },
            {
              judge: "出海是算术题",
              contrast: {
                left: "7%",
                leftLabel: "中国卫生费用 / GDP",
                right: "17%",
                rightLabel: "美国卫生费用 / GDP",
              },
              anchor: "同一个分子，支付能力差一个数量级。",
              so: "国内峰值常常只有美国价值的零头。",
            },
            {
              judge: "标题总额要打折",
              contrast: {
                left: "5%–6%",
                leftLabel: "已披露首付",
                right: "≈94%",
                rightLabel: "尚未到账里程碑",
              },
              anchor: "2026 年上半年 License-out：标题很大，现金很小。",
              so: "确定性估值只给首付和已触发里程碑。",
            },
          ],
        },
        en: {
          title: "Of the ten conclusions, keep these five first",
          stance: "Pharma’s ceiling is set by payers, not by science",
          summary:
            "These five lines are the reading lens for the whole book. Later chapters expand one judgment each. The numbers are anchors, not full statements.",
          points: [
            {
              judge: "The profit pool is in the US",
              contrast: {
                left: "4%",
                leftLabel: "US share of world population",
                right: "~half",
                rightLabel: "of branded drug spend",
              },
              anchor: "Global drug market ~$1.7 tn. Tiny population, huge spend—profit follows the payer.",
              so: "US drug-price shocks move the whole industry’s valuation center.",
            },
            {
              judge: "US pricing is being rewritten",
              contrast: {
                left: "17 firms",
                leftLabel: "signed MFN",
                right: "~86%",
                rightLabel: "of branded drug market",
              },
              anchor: "The US premium was put on the negotiating table as a system.",
              so: "Not one headline—the profit base is being rewritten.",
            },
            {
              judge: "A super winner is a five-factor product",
              anchor: "Need × edge × patents × own commercial × deep focus",
              so: "The right category is not enough; one zero zeros the formula.",
            },
            {
              judge: "Going overseas is arithmetic",
              contrast: {
                left: "7%",
                leftLabel: "China health spend / GDP",
                right: "17%",
                rightLabel: "US health spend / GDP",
              },
              anchor: "The same molecule meets a much larger payer.",
              so: "A domestic peak is often a fraction of US value.",
            },
            {
              judge: "Discount the headline total",
              contrast: {
                left: "5%–6%",
                leftLabel: "disclosed upfront",
                right: "~94%",
                rightLabel: "milestones not yet paid",
              },
              anchor: "2026H1 out-licensing: big headline, small cash.",
              so: "Give hard value only to upfront and already-hit milestones.",
            },
          ],
        },
      },
      {
        id: "payers",
        released: true,
        values: [7, 17],
        source: "WHO / 国家卫健委卫生总费用占 GDP 通行口径；引用前请核对最新年鉴",
        zh: {
          title: "利润池在美国",
          stance: "同一个分子，支付能力差一个数量级",
          summary: "卫生费用大约占中国 GDP 的 7%，占美国 GDP 的 17%。中国创新药单品的国内峰值常常是数十亿元，美国可以到数十亿至上百亿美元。",
          categories: ["中国", "美国"],
          seriesName: "卫生费用占 GDP",
          suffix: "%",
        },
        en: {
          title: "The profit pool is in the United States",
          stance: "The same molecule meets a much larger payer",
          summary: "Health spending is about 7% of GDP in China and about 17% in the United States. A Chinese innovative drug often peaks in the tens of billions of yuan at home, and in the tens of billions of dollars in the US.",
          categories: ["China", "United States"],
          seriesName: "Health spending as % of GDP",
          suffix: "%",
        },
      },
      {
        id: "pricing",
        released: true,
        layout: "timeline",
        source: "美国白宫 Fact Sheet、CMS/HHS、国会研究服务局（CRS）；IRA 与 MFN 相关行政令公开文件",
        zh: {
          title: "美国定价重构：关键时间线",
          stance: "这不是一次新闻，是利润基石被摆上谈判桌",
          summary:
            "从 IRA 到 MFN，再到 TrumpRx 上线，美国药价溢价第一次被系统处理。目前多为行政协议，任期结束可能到期——是否法典化，才是长期估值变量。",
          timeline: [
            { when: "2022-08", what: "IRA 签署，Medicare 药价谈判入法。" },
            { when: "2025-05", what: "行政令要求最惠国定价，推动药企直销。" },
            { when: "2025-09", what: "辉瑞率先签 MFN，换三年关税豁免。" },
            { when: "2026-02", what: "TrumpRx.gov 上线，首批数十个药品。" },
            { when: "2026-05", what: "17 家全部签署，覆盖品牌药市场约 86%。" },
          ],
        },
        en: {
          title: "US pricing rewrite: the key timeline",
          stance: "Not one headline—the profit base was put on the table",
          summary:
            "From the IRA to MFN and TrumpRx, the US drug premium was handled as a system for the first time. Most deals are still administrative and may expire with the term—codification is the long valuation variable.",
          timeline: [
            { when: "2022-08", what: "IRA signed; Medicare negotiation becomes law." },
            { when: "2025-05", what: "Executive order pushes most-favored-nation pricing and DTC." },
            { when: "2025-09", what: "Pfizer signs MFN first, in exchange for a three-year tariff waiver." },
            { when: "2026-02", what: "TrumpRx.gov launches with the first batch of drugs." },
            { when: "2026-05", what: "All 17 firms signed, covering about 86% of branded drugs." },
          ],
        },
      },
      {
        id: "glp1",
        released: true,
        values: [1120, 160],
        source: "YCharts / TradingEconomics 市值（2026-08）；经营指引以礼来、诺和诺德公司公告为准",
        zh: {
          title: "同一赛道，结果可以差很多",
          stance: "赛道对了，执行错了，仍然会跌",
          summary: "2026 年 8 月，礼来市值约 1.12 万亿美元，诺和诺德约 1600 亿美元。三年前两者接近。诺和没有输在 GLP-1 这个赛道上。",
          categories: ["礼来", "诺和诺德"],
          seriesName: "市值",
          suffix: " 十亿美元",
        },
        en: {
          title: "The same category can still split apart",
          stance: "A right market and weak execution can still fall",
          summary: "In August 2026 Eli Lilly was about $1.12 trillion and Novo Nordisk about $160 billion. They were close three years earlier. Novo did not lose because GLP-1 was the wrong category.",
          categories: ["Eli Lilly", "Novo Nordisk"],
          seriesName: "Market value",
          suffix: " $bn",
        },
      },
      {
        id: "upfront",
        chart: "pie",
        released: true,
        values: [6, 94],
        source: "医药魔方、国家药监局、国家医保局；2026H1 对外授权首付占比统计",
        zh: {
          title: "真正到账的只有首付",
          stance: "标题总额不能按面值算",
          summary: "2026 年上半年中国创新药对外授权里，已披露首付大约只占 5% 到 6%。其余大多是还没发生的里程碑。",
          categories: ["首付", "尚未到账"],
          seriesName: "交易金额结构",
          suffix: "%",
        },
        en: {
          title: "Only the upfront is cash in hand",
          stance: "Do not take the headline total at face value",
          summary: "In the first half of 2026, disclosed upfront payments were about 5% to 6% of announced China out-licensing value. Most of the rest is milestones that have not happened.",
          categories: ["Upfront", "Not yet received"],
          seriesName: "Deal value mix",
          suffix: "%",
        },
      },
      {
        id: "deals",
        chart: "line",
        released: true,
        values: [30, 522, 1357, 997],
        source: "医药魔方、国家药监局、国家医保局公开统计（口径或有 997 亿 / 1,100 亿分歧）",
        zh: {
          title: "出海交易总额四年跳了一个数量级",
          stance: "量起来了，不等于价值都拿走了",
          summary:
            "中国创新药对外授权交易总额从 2020 年约 30 亿美元，到 2024 年约 522 亿、2025 年约 1,357 亿；2026 年上半年已约 997 亿。读这张图时记住：2026 只是半年，且标题总额里大部分仍是未到账里程碑。",
          categories: ["2020", "2024", "2025", "2026H1"],
          seriesName: "对外授权交易总额",
          suffix: " 亿美元",
        },
        en: {
          title: "Out-licensing deal totals jumped an order of magnitude in four years",
          stance: "Volume rose; that does not mean China kept the value",
          summary:
            "China out-licensing deal totals went from about $30 bn in 2020 to about $522 bn in 2024 and about $1,357 bn in 2025; the first half of 2026 alone was about $997 bn. Read the chart knowing 2026 is only a half-year, and most of the headline total is still unearned milestones.",
          categories: ["2020", "2024", "2025", "2026H1"],
          seriesName: "Out-licensing deal totals",
          suffix: " $bn",
        },
      },
      {
        id: "peaks",
        chart: "pie",
        released: true,
        values: [58, 18, 7, 5],
        source: "创新药峰值销售地理拆分的行业示意口径（美约 50%–65%）；非单一机构普查，须按品种核实",
        zh: {
          title: "全球峰值销售：美国拿走一半以上",
          stance: "上限由支付方划定，不由科学划定",
          summary:
            "示意口径下，全球峰值销售大约美国占 50%–65%、欧洲五国 15%–20%、日本 5%–8%、中国 3%–8%。图中取中位：58 / 18 / 7 / 5。国内做到第一，也只拿走全球价值的一小段。",
          categories: ["美国", "欧洲五国", "日本", "中国"],
          seriesName: "约占全球峰值销售",
          suffix: "%",
        },
        en: {
          title: "Global peak sales: the US takes more than half",
          stance: "The ceiling is set by payers, not by science",
          summary:
            "In an illustrative split, peak sales are about 50%–65% in the US, 15%–20% in the EU5, 5%–8% in Japan, and 3%–8% in China. The chart uses midpoints: 58 / 18 / 7 / 5. Being number one at home still captures only a thin slice of global value.",
          categories: ["US", "EU5", "Japan", "China"],
          seriesName: "Share of global peak sales",
          suffix: "%",
        },
      },
      {
        id: "beone",
        chart: "pie",
        released: true,
        values: [74, 26],
        source: "百济神州 / BeOne Medicines 2025 年报、2026 半年报 / Q2 公告",
        zh: {
          title: "百济：自己在美国卖",
          stance: "少数拿走产品利润的样本",
          summary: "百悦泽约占产品收入 74%，美国是最大市场。风险集中在单品依赖，以及后面有没有产品接上。",
          categories: ["百悦泽", "其他产品"],
          seriesName: "占产品收入",
          suffix: "%",
        },
        en: {
          title: "BeOne sells in the US itself",
          stance: "One of the few that keeps the product profit",
          summary: "Brukinsa is about 74% of product revenue, and the US is the largest market. The risk is concentration, and whether another drug takes over.",
          categories: ["Brukinsa", "Other products"],
          seriesName: "Share of product revenue",
          suffix: "%",
        },
      },
      {
        id: "hengrui",
        released: true,
        layout: "compare",
        source: "百济神州 2026 半年报；恒瑞医药 2025 年报、2026 半年报",
        zh: {
          title: "百济和恒瑞：两条出海路",
          stance: "一个自己卖产品，一个靠授权加国内兑现",
          summary:
            "双栏对照比单根柱更合适。百济验证自建美国商业化；恒瑞验证国内创新药放量加 License-out / NewCo。营收数字可到各自章节核对。",
          compare: {
            left: {
              name: "百济神州",
              lines: [
                "命题：自建美国商业化，拿走产品利润",
                "2026H1 营收约 222 亿元，净利约 33 亿元",
                "大单品依赖高：百悦泽约占产品收入 74%",
                "美国已是第一大市场",
              ],
            },
            right: {
              name: "恒瑞医药",
              lines: [
                "命题：国内创新药放量 + 对外许可 / NewCo",
                "2026H1 营收约 155 亿元，净利约 45 亿元",
                "产品相对分散，利润更厚",
                "海外价值主要经伙伴间接收获",
              ],
            },
          },
        },
        en: {
          title: "BeOne and Hengrui: two outbound paths",
          stance: "One keeps product profit; the other licenses and monetizes at home",
          summary:
            "A side-by-side fits better than one bar. BeOne tests owning US commercial; Hengrui tests domestic innovative sales plus licensing / NewCo. Check each chapter for the revenue figures.",
          compare: {
            left: {
              name: "BeOne",
              lines: [
                "Thesis: own US commercial, keep product profit",
                "2026H1 revenue ~RMB 222 bn, net profit ~RMB 33 bn",
                "High concentration: Brukinsa ~74% of product revenue",
                "The US is already the largest market",
              ],
            },
            right: {
              name: "Hengrui",
              lines: [
                "Thesis: domestic innovative sales + licensing / NewCo",
                "2026H1 revenue ~RMB 155 bn, net profit ~RMB 45 bn",
                "More diversified products, thicker profit",
                "Overseas value mostly via partners",
              ],
            },
          },
        },
      },
      {
        id: "wuxi",
        chart: "pie",
        released: true,
        values: [84, 9, 6],
        source: "药明康德 2025 年报：持续经营分部收入披露",
        zh: {
          title: "药明康德：化学业务占了八成以上",
          stance: "它卖的是研发和生产服务，不是自有药品",
          summary: "2025 年持续经营收入里，化学业务约占 84%，测试约占 9%，生物学约占 6%。看它时跟踪在手订单和地缘，而不是某一个分子能不能获批。",
          categories: ["化学", "测试", "生物学"],
          seriesName: "占持续经营收入",
          suffix: "%",
        },
        en: {
          title: "WuXi AppTec: chemistry is more than four fifths",
          stance: "It sells research and manufacturing, not its own drugs",
          summary: "In 2025 continuing operations, chemistry was about 84% of revenue, testing about 9%, and biology about 6%. The things to track are the order book and geopolitics, not approval of one molecule.",
          categories: ["Chemistry", "Testing", "Biology"],
          seriesName: "Share of continuing revenue",
          suffix: "%",
        },
      },
      {
        id: "framework",
        released: true,
        layout: "thesis",
        source: "BIO/Informa 临床成功率统计；Tufts CSDD / Deloitte 资本化研发成本测算；九因子权重见产业调研框架",
        zh: {
          title: "九因子：怎么判断一款药",
          stance: "看好要拆开；有一项归零，总分归零",
          summary:
            "九因子是乘法：需求、靶点、代差、安全、CMC、专利、支付、商业化、资本耐心。中国常见画像是制造与速度强、支付与自建销售弱——所以 License-out 和 CXO 成了主线，自建美国商业化最难也最值钱。",
          points: [
            {
              judge: "先看基础赔率",
              contrast: {
                left: "8%–10%",
                leftLabel: "I 期到获批综合成功率",
                right: "20–28 亿$",
                rightLabel: "一款新药资本化成本量级",
              },
              anchor: "肿瘤更低。口径因机构而异，引用须注明来源年份。",
              so: "不能拆成可观察分项的「看好」，近似掷硬币。",
            },
            {
              judge: "九因子是乘法，不是加法",
              anchor: "F1 需求 · F2 靶点 · F3 代差 · F4 安全 · F5 CMC · F6 专利 · F7 支付 · F8 商业化 · F9 耐心",
              so: "无支付路径、造不出来、或现金断裂——任一接近零，总分归零。",
            },
            {
              judge: "中国资产的常见画像",
              contrast: {
                left: "F5 强",
                leftLabel: "造得出来、造得快",
                right: "F7/F8 弱",
                rightLabel: "支付与自建销售常外包",
              },
              anchor: "数学上常见解：用制造不可替代性，把支付和销售借给 MNC，并在代差上做出一两个样本。",
              so: "自建海外商业化极难，却是唯一能改这张画像的动作。",
            },
            {
              judge: "怎么用打分卡",
              anchor: "早期重靶点验证；后期重代差、安全、CMC、支付。每项写下证据来源。",
              so: "用途往往是提前发现「某一项已归零、市场还没反应」的资产。",
            },
          ],
        },
        en: {
          title: "Nine factors for judging a drug",
          stance: "Split the bull case; one zero zeros the score",
          summary:
            "Nine factors multiply: need, target, edge, safety, CMC, patents, payers, commercial, and capital patience. China’s common profile is strong making/speed and weak payers/own sales—so licensing and CXO dominate, while owning US commercial is hardest and most valuable.",
          points: [
            {
              judge: "Start with base odds",
              contrast: {
                left: "8%–10%",
                leftLabel: "Phase I to approval success",
                right: "$2.0–2.8 bn",
                rightLabel: "capitalized cost per new drug",
              },
              anchor: "Oncology is lower. Agency definitions differ—cite source and year.",
              so: "A bull case you cannot split into observables is close to a coin flip.",
            },
            {
              judge: "Nine factors multiply; they do not add",
              anchor: "F1 need · F2 target · F3 edge · F4 safety · F5 CMC · F6 patents · F7 payers · F8 commercial · F9 patience",
              so: "No payer path, cannot manufacture, or cash breaks—any near-zero zeros the total.",
            },
            {
              judge: "The common China-asset profile",
              contrast: {
                left: "Strong F5",
                leftLabel: "Can make it, fast",
                right: "Weak F7/F8",
                rightLabel: "Payers and sales often outsourced",
              },
              anchor: "The math often says: make yourself hard to replace, rent payers/sales to MNCs, and create one or two real edges.",
              so: "Owning overseas commercial is hard—and the only move that rewrites the profile.",
            },
            {
              judge: "How to use the scorecard",
              anchor: "Early weight on target validation; late weight on edge, safety, CMC, payers. Every score needs a source.",
              so: "The best use is often spotting an asset that already has a zero before the market does.",
            },
          ],
        },
      },
      {
        id: "china",
        released: true,
        chart: "bar",
        values: [1120, 50],
        source: "礼来市值：YCharts/TradingEconomics（2026-08）；中国医药市值第一梯队量级为公开市值区间示意",
        zh: {
          title: "中国土壤能长出什么公司",
          stance: "长得出弹药厂和工程化平台；难长出礼来式品牌药巨头",
          summary:
            "中国禀赋是成本 × 速度 × 制造，不是基金会式耐心资本。市值上限取决于能捕获多少美国净价利润，或多少全球外包订单。图中礼来约 1.12 万亿美元，对照中国第一梯队约数千亿人民币量级（图取约 500 亿美元示意）。",
          categories: ["礼来量级", "中国顶格示意"],
          seriesName: "市值量级对照",
          suffix: " 十亿美元",
        },
        en: {
          title: "What kind of company China can grow",
          stance: "Ammunition plants and engineering platforms grow; Lilly-style brand giants rarely do",
          summary:
            "China’s endowment is cost × speed × manufacturing, not foundation-style patient capital. Market-cap ceilings track how much US net-price profit—or global outsourcing orders—you can capture. The chart puts Lilly near $1.12 tn against a rough China top-tier sketch of about $50 bn.",
          categories: ["Lilly scale", "China top sketch"],
          seriesName: "Market-cap scale",
          suffix: " $bn",
        },
      },
      {
        id: "insurance",
        released: true,
        layout: "compare",
        source: "国家医保局集采与国谈公开口径；丙类目录与《支持创新药高质量发展的若干措施》；WHO/卫健委卫生费用通行口径",
        zh: {
          title: "医保：仿制药压价，创新药以价换量",
          stance: "双轨已经形成；国内仍不是高毛利池",
          summary:
            "左边是集采把仿制药定价权压到极限；右边是国谈、丙类、基药给创新药开通道。方向对，国内支付天花板仍在——所以出海仍是算术题。",
          compare: {
            left: {
              name: "仿制药轨",
              lines: [
                "国家集采十二批：平均降幅常见 50%–90%",
                "渠道费用 + 学术推广模型被拆掉",
                "2025–2026「反内卷」：边际压力见顶，不取消集采",
                "纯仿制药企更像现金流折现，不给成长溢价",
              ],
            },
            right: {
              name: "创新药轨",
              lines: [
                "国谈一年一调，历年平均降幅约 60%，换准入与放量",
                "丙类目录：承认需要第二支付方，力度仍不足",
                "基药目录首次系统性纳入创新药，对准进院",
                "价格保密保护全球价格体系——利好出海型公司",
              ],
            },
          },
        },
        en: {
          title: "Insurance: generics squeezed, innovative drugs trade price for volume",
          stance: "A dual track is real; domestic China is still not a high-margin pool",
          summary:
            "The left rail is volume-based procurement crushing generic pricing power; the right rail opens paths via national negotiation, commercial catalogs, and essential-drug lists. Direction is right; the domestic ceiling remains—so going overseas stays arithmetic.",
          compare: {
            left: {
              name: "Generics rail",
              lines: [
                "Twelve national procurement rounds: typical cuts 50%–90%",
                "Channel-fee + detailing models were dismantled",
                "2025–2026 anti-involution: marginal pressure peaks; procurement stays",
                "Pure generics look like cash-flow yields, not growth stories",
              ],
            },
            right: {
              name: "Innovative rail",
              lines: [
                "Annual national talks, ~60% average cut, traded for access and volume",
                "Commercial catalog admits a second payer; force is still limited",
                "Essential-drug list now systematically includes innovative drugs",
                "Price confidentiality protects global pricing—helps outbound firms",
              ],
            },
          },
        },
      },
      {
        id: "ai",
        released: true,
        chart: "pie",
        values: [12, 12, 5, 61, 10],
        source: "研发成本结构为产业常用资本化成本拆分示意；AI 渗透判断见调研正文与公开案例（Exscientia、Recursion、英矽智能等）",
        zh: {
          title: "AI：提速真实，价值常错位",
          stance: "提速在临床前；贵和难仍在临床",
          summary:
            "图按资本化成本粗分：临床 I/II/III 约占六成以上，AI 今天主要渗透靶点与分子优化。把临床前做快，总成本降幅有限；若真能抬高 II→III 成功率，NPV 弹性才大——后者尚缺有力证据。价值更确定流向卖铲子的 CXO，纯 AI 平台最危险。",
          categories: ["靶点发现", "分子优化", "IND 毒理CMC", "临床 I–III", "审批及其他"],
          seriesName: "资本化成本粗分（示意）",
          suffix: "%",
        },
        en: {
          title: "AI: real speed-up, often misplaced value",
          stance: "Speed-up is preclinical; cost and failure still sit in the clinic",
          summary:
            "The pie is an illustrative capitalized-cost split: Phase I–III is still about three fifths, while AI today mostly touches targets and molecule design. Faster preclinical work cuts total cost only modestly; lifting II→III success would move NPV more—and that proof is still thin. Value more reliably flows to pick-and-shovel CXO; pure AI platforms are riskiest.",
          categories: ["Target discovery", "Molecule design", "IND tox/CMC", "Phase I–III", "Approval & other"],
          seriesName: "Capitalized cost sketch",
          suffix: "%",
        },
      },
      {
        id: "japan",
        released: true,
        layout: "thesis",
        source: "日本厚生劳动省（MHLW）薬価改定与中医协文件；Drug Loss 统计公开口径；武田制药 FY2025 披露",
        zh: {
          title: "日本镜鉴：药价通缩三十年",
          stance: "支付方压价的终局，可能是国民拿不到药",
          summary:
            "日本用三十年药价改定做通缩机器；中国用不到十年走完双轨雏形。武田把本土收入压到约 10%、美国约 48%，证明必须靠近利润池——高杠杆并购也会锁死研发自由度。",
          points: [
            {
              judge: "Drug Loss：压价的终局风险",
              contrast: {
                left: "222",
                leftLabel: "2016–2020 欧美获批 NME",
                right: "143",
                rightLabel: "截至 2022 年末日本未获批",
              },
              anchor: "未获批里约六成连开发都未启动。新兴 Biotech、孤儿药、儿童用药尤其缺席。",
              so: "风险不只是药企亏钱，而是患者拿不到新药。",
            },
            {
              judge: "通缩机器怎么转",
              anchor: "两年改定 → 中间年改定；卖得好再算定；长期收载品阶梯降到仿制药价。",
              so: "与中国「仿制药极限压价、创新药单独通道」方向一致，只是节奏更快。",
            },
            {
              judge: "武田样本",
              contrast: {
                left: "≈48%",
                leftLabel: "收入来自美国",
                right: "≈10%",
                rightLabel: "收入来自日本",
              },
              anchor: "全球化成功的同时，近 4.9 万亿日元有息负债把公司变成偿债机器，研发费同比下降。",
              so: "走出去是活路；用高杠杆买规模，会牺牲资本效率。",
            },
            {
              judge: "对中国的提醒",
              anchor: "老龄化放大需求，也压缩支付；两者不会互相抵消。",
              so: "任何「老龄化 → 医药空间必然爆发」的叙事，都漏了分母。",
            },
          ],
        },
        en: {
          title: "Japan mirror: thirty years of price deflation",
          stance: "The endgame of payer pressure can be that patients cannot get drugs",
          summary:
            "Japan ran drug-price cuts for three decades; China built a dual-track sketch in under ten years. Takeda pushed Japan sales to about 10% and US sales to about 48%—you must get near the profit pool—while leveraged M&A can lock R&D freedom.",
          points: [
            {
              judge: "Drug Loss: the endgame risk of price cuts",
              contrast: {
                left: "222",
                leftLabel: "NMEs approved in US/EU 2016–2020",
                right: "143",
                rightLabel: "still unapproved in Japan by end-2022",
              },
              anchor: "About three fifths of the missing set never even started development. Emerging biotech, orphan, and pediatric drugs are especially absent.",
              so: "The risk is not only company losses—it is patients missing new drugs.",
            },
            {
              judge: "How the deflation machine runs",
              anchor: "Biennial cuts → mid-year cuts; volume clawbacks; long-listed brands stepped down to generic prices.",
              so: "Same direction as China’s generics crush + innovative-drug side path, only slower historically.",
            },
            {
              judge: "The Takeda sample",
              contrast: {
                left: "~48%",
                leftLabel: "revenue from the US",
                right: "~10%",
                rightLabel: "revenue from Japan",
              },
              anchor: "Globalization worked—and nearly ¥4.9 tn of interest-bearing debt turned the firm into a repayment machine, with R&D down year on year.",
              so: "Going out is survival; buying scale with leverage can kill capital efficiency.",
            },
            {
              judge: "A warning for China",
              anchor: "Aging raises demand and squeezes payers; the two do not cancel.",
              so: "Any story that “aging ⇒ pharma boom” skips the denominator.",
            },
          ],
        },
      },
      {
        id: "soil",
        released: true,
        layout: "thesis",
        source: "罗氏 / 诺和诺德基金会与年报披露；调研正文第 4 章国家土壤归因",
        zh: {
          title: "为什么是瑞士与丹麦",
          stance: "国家土壤解释起点；终点看离美国利润池有多近",
          summary:
            "两国人口合计不到中国 1%，却扛住全球创新药利润池一块。五个要素里，中国可复制上游溢出与临床标准，不可复制早期专利套利与小国被迫全球化。",
          points: [
            {
              judge: "产出密度反常",
              contrast: {
                left: "<1%",
                leftLabel: "两国人口 / 中国",
                right: "CHF 130亿",
                rightLabel: "罗氏 2024 研发（占收入 21.6%）",
              },
              anchor: "本国市场占收入都是个位数以下——生来就是全球公司。",
              so: "舒适内需是全球化最大的敌人（日本反例）。",
            },
            {
              judge: "上游决定能做哪种药",
              anchor: "瑞士：染料化工 → 小分子/抗体；丹麦：屠宰发酵 → 胰岛素 → 多肽 GLP-1。",
              so: "诺和 GLP-1 是百年蛋白工程延长线，不是偶然赛道选择。",
            },
            {
              judge: "基金会/家族把控制权锁死",
              contrast: {
                left: "≈77%",
                leftLabel: "诺和基金会投票权",
                right: "≈28%",
                rightLabel: "现金流权",
              },
              anchor: "换来长期研发耐心，也换来短期纠错变慢——2024–2026 崩塌是反面。",
              so: "耐心资本提高长期正确概率，降低短期纠错速度。",
            },
            {
              judge: "中国可复制什么",
              anchor: "上游溢出、MRCT、人才集群——高；长周期资本——中；专利套利与小国内需——不可复制且反向。",
              so: "中国更可能出全球研发与生产平台，而不是瑞式/美式品牌药巨头。",
            },
          ],
        },
        en: {
          title: "Why Switzerland and Denmark",
          stance: "Soil explains the start; the end is proximity to the US profit pool",
          summary:
            "Two countries under 1% of China’s population still carry a slice of global innovative-drug profits. Of five factors, China can copy upstream spillover and clinical standards—not early patent arbitrage or small-country forced globalization.",
          points: [
            {
              judge: "Odd output density",
              contrast: {
                left: "<1%",
                leftLabel: "Population vs China",
                right: "CHF 13 bn",
                rightLabel: "Roche 2024 R&D (21.6% of sales)",
              },
              anchor: "Home markets are single-digit shares of revenue—born global.",
              so: "Comfortable domestic demand is globalization’s enemy (Japan’s counterexample).",
            },
            {
              judge: "Upstream picks the drug type",
              anchor: "Switzerland: dyes → small molecules/antibodies; Denmark: slaughter/fermentation → insulin → peptide GLP-1.",
              so: "Novo’s GLP-1 is a century of protein engineering, not a lucky therapeutic pick.",
            },
            {
              judge: "Foundations lock control",
              contrast: {
                left: "~77%",
                leftLabel: "Novo foundation votes",
                right: "~28%",
                rightLabel: "Cash-flow rights",
              },
              anchor: "Buys R&D patience and slows short-term correction—the 2024–2026 collapse is the downside.",
              so: "Patient capital raises odds of being right long-term and slows fixes.",
            },
            {
              judge: "What China can copy",
              anchor: "Upstream spillover, MRCT, talent clusters—high; patient capital—medium; patent arbitrage and small-home forced globalization—closed and reversed.",
              so: "China more likely grows global R&D/manufacturing platforms than Roche/Lilly-style brand giants.",
            },
          ],
        },
      },
      {
        id: "supers",
        released: true,
        layout: "matrix",
        source: "调研正文第 13 章超级牛股标准与主线；IQVIA 肥胖症市场口径",
        zh: {
          title: "哪些细分可能出超级牛股",
          stance: "五因子乘法；满分 10，8 分以上才谈配置",
          summary:
            "定义：五到十年市值十倍以上，且由产品利润驱动。三道硬门槛：单品峰值 ≥50 亿美元、自捕价值 ≥50%、独占 ≥7 年。主线看代谢供给侧、自免 TCE/体内 CAR-T、下一代 ADC。",
          matrix: {
            headers: ["因子", "0 分（陷阱）", "2 分（超级）"],
            rows: [
              { label: "未满足需求", cells: ["已有多疗法，只是更方便", "无有效疗法，患者池千万级"] },
              { label: "疗效代差", cells: ["仅非劣", "头对头优效，能改指南"] },
              { label: "独占窗口", cells: ["<5 年或同靶点挤满 III 期", ">8 年 + 工艺/器械壁垒"] },
              { label: "价值捕获", cells: ["纯 License-out、分成个位数", "保留美国权益，自建/合建商业化"] },
              { label: "组织深耕", cells: ["管线横跨 4+ 无关领域", "单一领域十年以上连续投入"] },
            ],
          },
        },
        en: {
          title: "Where ten-baggers can come from",
          stance: "Five-factor multiplication; score 8+/10 before treating as core",
          summary:
            "Definition: 10× market cap in 5–10 years driven by product profit. Hard gates: peak ≥$5 bn, keep ≥50% of value, exclusivity ≥7 years. Watch metabolic supply, autoimmune TCE/in vivo CAR-T, and next-gen ADCs.",
          matrix: {
            headers: ["Factor", "0 (trap)", "2 (super)"],
            rows: [
              { label: "Unmet need", cells: ["Many therapies; only convenience", "No therapy; tens of millions of patients"] },
              { label: "Efficacy gap", cells: ["Non-inferior only", "Head-to-head win that rewrites guidelines"] },
              { label: "Exclusivity", cells: ["<5y or crowded Phase III", ">8y + process/device barriers"] },
              { label: "Value capture", cells: ["Pure license-out, single-digit royalty", "Keep US rights; own or co-build commercial"] },
              { label: "Focus", cells: ["Pipeline across 4+ unrelated areas", "One domain for 10+ years"] },
            ],
          },
        },
      },
      {
        id: "india",
        released: true,
        layout: "compare",
        source: "Pharmexcil / NITI Aayog；司美印度专利到期公开报道（2026-03）",
        zh: {
          title: "印度镜鉴：全球药房的天花板",
          stance: "供应全世界最多的药片，只拿走很小一块利润",
          summary:
            "FY2026 印度药品出口约 311 亿美元，约等于礼来一年营收指引的三分之一出头。司美到期当天约 50 个品牌、降价八成——执行力世界级，价值捕获极低。中印是上下游，不是对称竞争。",
          compare: {
            left: {
              name: "印度",
              lines: [
                "出口约 311 亿美元创纪录，却是仿制药利润通缩池",
                "美国仿制药处方量约四成来自印度供给",
                "API 结构上仍依赖中国发酵类中间体（约 65%+）",
                "到期日执行机器强：50 品牌、三种剂型、一夜铺货",
              ],
            },
            right: {
              name: "对中国的映射",
              lines: [
                "司美中国到期会复制价格坍塌 + 集采剧本",
                "国内司美类似药应极低权重，钱在下一代分子",
                "「印度替代」对中国原料药威胁常被高估",
                "中国优势在分子工程、临床速度与 CDMO，不在仿制药铺货机",
              ],
            },
          },
        },
        en: {
          title: "India mirror: the pharmacy-of-the-world ceiling",
          stance: "Most tablets, little of the profit pool",
          summary:
            "FY2026 India drug exports ~$31.1 bn—about a third of Lilly’s annual sales guide. Semaglutide day-one: ~50 brands and ~80% price cuts—world-class execution, tiny value capture. China–India is upstream/downstream, not a symmetric race.",
          compare: {
            left: {
              name: "India",
              lines: [
                "Record ~$31 bn exports sitting in generic price deflation",
                "~40% of US generic scripts supplied from India",
                "Structurally dependent on China for fermentation APIs (~65%+)",
                "Day-one machine: ~50 brands, three forms, shelf-ready overnight",
              ],
            },
            right: {
              name: "Map to China",
              lines: [
                "China sema expiry will copy price collapse + volume procurement",
                "Weight domestic sema biosimilars near zero; pay for next-gen molecules",
                "“India substitution” as a threat to China API is often overstated",
                "China’s edge is molecule engineering, trial speed, CDMO—not generic shelf fill",
              ],
            },
          },
        },
      },
      {
        id: "platforms",
        released: true,
        layout: "timeline",
        source: "调研正文第 6–8 章产业史与平台技术代际",
        zh: {
          title: "技术主线：从染料厂到平台公司",
          stance: "代际迁移决定谁还能吃到下一块利润",
          summary:
            "药企史不是连续涨价史，是五次范式迁移。当下资本在卡位自免体内 CAR-T / TCE 与下一代 ADC；中国在非病毒递送人体验证上局部领先，但证据等级仍小。",
          timeline: [
            { when: "染料/原料厂", what: "欧洲起源：化工溢出做药" },
            { when: "小分子黄金年代", what: "美国后来居上，利润池锚定商保" },
            { when: "生物药浪潮", what: "抗体与重组蛋白重写估值" },
            { when: "平台与 AI", what: "ADC、双抗、细胞/基因、AI 发现——卖铲人更稳" },
            { when: "2026 信号", what: "礼来等累计约百亿美元卡位体内 CAR-T；中国完成部分全球首例人体验证" },
          ],
        },
        en: {
          title: "Tech line: from dye works to platform firms",
          stance: "Paradigm shifts decide who still eats the next profit pool",
          summary:
            "Pharma history is five paradigm shifts, not endless price rises. Capital is now staking autoimmune in vivo CAR-T/TCE and next-gen ADCs; China leads some non-viral first-in-human proofs—with still-tiny evidence.",
          timeline: [
            { when: "Dye / API works", what: "European origin: chemical spillover into drugs" },
            { when: "Small-molecule golden age", what: "US catches up; profit pool anchors on commercial insurance" },
            { when: "Biologics wave", what: "Antibodies and recombinant proteins rewrite valuation" },
            { when: "Platforms & AI", what: "ADC, bispecifics, cell/gene, AI discovery—shovel sellers steadier" },
            { when: "2026 signal", what: "~$100 bn-class stakes into in vivo CAR-T; China posts some global FIH proofs" },
          ],
        },
      },
      {
        id: "china-lead",
        released: true,
        layout: "matrix",
        source: "调研正文第 12 章中国竞争力分层；药明生物 / 传奇 / 信达公开业绩",
        zh: {
          title: "中国哪些领域全球领先",
          stance: "从 1 到 10 世界第一；从 0 到 1 仍弱",
          summary:
            "第一档：CDMO/CRDMO、ADC 供给、原料药、传奇式 CAR-T 商业化。第四档缺席：原创 first-in-class、全球商业化（除百济）、高端制剂出口。拆开经营性利润与 BD 一次性收益。",
          matrix: {
            headers: ["档位", "领域", "证据一句话"],
            rows: [
              { label: "第一档", cells: ["生物药 CDMO / 小分子 CRDMO", "药明系订单与复杂分子占比"] },
              { label: "第一档", cells: ["ADC 资产供给 / 原料药", "全球授权高占比；印度 API 仍依赖中国"] },
              { label: "第一档", cells: ["CAR-T 全球商业化", "传奇 CARVYKTI 2025 约 18.9 亿美元、产品线已盈利"] },
              { label: "第二档", cells: ["双抗 / TCE / 代谢差异化", "定义规则的局部样本，非全面主导"] },
              { label: "第四档", cells: ["原创靶点 / 全球销售 / 仿制药出海", "结构性短板，印度占制剂国际化"] },
            ],
          },
        },
        en: {
          title: "Where China leads globally",
          stance: "World-class 1→10; still weak 0→1",
          summary:
            "Tier one: CDMO/CRDMO, ADC supply, APIs, Legend-style CAR-T commercialization. Tier four absent: original first-in-class, global commercial (ex BeOne), premium generic export. Split operating profit from one-off BD.",
          matrix: {
            headers: ["Tier", "Domain", "One-line proof"],
            rows: [
              { label: "One", cells: ["Biologics CDMO / small-mol CRDMO", "WuXi-class backlog and complex-molecule mix"] },
              { label: "One", cells: ["ADC supply / APIs", "High share of global licenses; India still leans on China API"] },
              { label: "One", cells: ["CAR-T global commercial", "Legend CARVYKTI ~$1.89 bn in 2025; product line profitable"] },
              { label: "Two", cells: ["Bispecifics / TCE / metabolic differentiation", "Local rule-setters, not full dominance"] },
              { label: "Four", cells: ["Origin targets / global sales / generic export", "Structural gaps; India owns formulation export"] },
            ],
          },
        },
      },
    ],
  },
  {
    id: "solar",
    shelf: "industry",
    updated: "2026-09-22",
    frame: {
      zh: {
        title: "读光伏先抓这三问",
        points: [
          "这一轮和以往哪里不一样：需求是否首次收缩、产能是否真退出。",
          "利润离“瓦”有多远：设备辅材赚钱，主链一体化亏。",
          "同一能源叙事，钱为什么流向电池而不是组件。",
        ],
      },
      en: {
        title: "Read solar through three questions",
        points: [
          "What is new this cycle: first demand contraction, and whether capacity really exits.",
          "How far profit sits from the watt: equipment/auxiliaries earn; integrated modules lose.",
          "Same energy narrative—why money flowed to batteries, not modules.",
        ],
      },
    },
    zh: {
      title: "光伏",
      stance: "离组件越远，越不容易亏",
      blurb: "价值链、出清、First Solar、天花板、去银、钙钛矿、三条逃离路径——长稿后半也拆开了。",
    },
    en: {
      title: "Solar",
      stance: "The further from the module, the less likely the loss",
      blurb: "Value map, clearance, First Solar, ceilings, silver thrift, perovskite, three escapes—the long memo’s back half is in.",
    },
    chapters: [
      {
        id: "margins",
        released: true,
        chart: "bar",
        values: [28.6, 5.33],
        source: "Canadian Solar（阿特斯）2025 年报分部毛利率",
        zh: {
          title: "同一家公司，储能和组件不是一门生意",
          stance: "赚不赚钱先看环节，再看公司",
          summary: "阿特斯 2025 年储能毛利率 28.6%，组件毛利率 5.33%。差距说明利润在环节，不在“光伏公司”这个标签。",
          categories: ["储能", "组件"],
          seriesName: "毛利率",
          suffix: "%",
        },
        en: {
          title: "Storage and modules are different businesses",
          stance: "Look at the step in the chain before the company label",
          summary: "Canadian Solar's 2025 storage gross margin was 28.6%, against 5.33% for modules. The gap sits in the business line, not in the label “solar company”.",
          categories: ["Storage", "Modules"],
          seriesName: "Gross margin",
          suffix: "%",
        },
      },
      {
        id: "cycle",
        released: true,
        layout: "thesis",
        source: "国家能源局装机；BNEF 全球装机预测；SMM 现货价（经公开转述）",
        zh: {
          title: "这一轮周期和以往哪里不一样",
          stance: "需求首次收缩，供给只减产不退出",
          summary:
            "以前过剩可以等需求追上来。这一轮中国上半年新增装机约 −66%，全球首次年度接近零增长甚至负增长；名义产能仍接近需求两倍。",
          points: [
            {
              judge: "需求第一次真收缩",
              contrast: {
                left: "−66%",
                leftLabel: "中国 2026H1 新增装机同比",
                right: "−0.9%",
                rightLabel: "BNEF 2026 全球装机预测",
              },
              anchor: "136 号文后约八成项目要裸泳；收益模型不确定，投资方观望。",
              so: "估值锚应从成长切到重置成本与现金流。",
            },
            {
              judge: "去产量易，去产能难",
              anchor: "硅片/电池/组件产能均已破 1000GW，闲置线可随时复产。",
              so: "价格稍回暖，闲置产能就能把价格重新打下去。",
            },
            {
              judge: "价格已击穿现金成本",
              contrast: {
                left: "≈0.71",
                leftLabel: "TOPCon 组件（元/瓦，8 月口径）",
                right: "≈−66%",
                rightLabel: "自 2023 年累计跌幅量级",
              },
              anchor: "8 月反弹要看成交与库存，不是看报价。",
              so: "2026 筑底、2027 盈利修复，不等于景气反转。",
            },
          ],
        },
        en: {
          title: "How this cycle differs",
          stance: "First demand contraction; supply cuts output, not capacity",
          summary:
            "Prior gluts waited for demand to catch up. This round China H1 installs are about −66% y/y and global growth is near flat to negative; nameplate capacity is still ~2× demand.",
          points: [
            {
              judge: "Demand truly contracts",
              contrast: {
                left: "−66%",
                leftLabel: "China 2026H1 new installs y/y",
                right: "−0.9%",
                rightLabel: "BNEF 2026 global installs",
              },
              anchor: "After Document 136, ~80% of projects swim without a firm tariff model.",
              so: "Re-anchor valuation on replacement cost and cash, not growth.",
            },
            {
              judge: "Cutting output ≠ retiring capacity",
              anchor: "Wafer/cell/module capacity already exceeds 1,000 GW; idle lines can restart.",
              so: "Any price bounce invites idle capacity back.",
            },
            {
              judge: "Prices through cash cost",
              contrast: {
                left: "~0.71",
                leftLabel: "TOPCon module (RMB/W, August print)",
                right: "~−66%",
                rightLabel: "Cumulative drop since 2023",
              },
              anchor: "August rebounds need trades and inventory, not just offers.",
              so: "2026 trough and 2027 profit repair ≠ a boom rebound.",
            },
          ],
        },
      },
      {
        id: "longi",
        released: true,
        chart: "bar",
        values: [-64.2, -36],
        source: "隆基绿能 2025 年报、2026 半年报预告（临 2026-038）",
        zh: {
          title: "隆基跌了八成之后",
          stance: "连亏十一季，市场只按清算锚定价",
          summary:
            "2025 年归母净利约 −64 亿元；2026H1 预告约 −34 至 −38 亿元。市值自 2021 高点跌超八成。BC 可能对，但要先看到组件季度转正。",
          categories: ["2025 归母净利", "2026H1 预告中值"],
          seriesName: "亿元",
          suffix: "",
        },
        en: {
          title: "LONGi after an 80% decline",
          stance: "Eleven losing quarters—priced on a liquidation anchor",
          summary:
            "2025 net profit about −RMB 64 bn; 2026H1 guidance about −34 to −38 bn. Market cap is down more than 80% from the 2021 peak. BC may be right, but the market waits for a quarterly module profit print.",
          categories: ["2025 net profit", "2026H1 guide midpoint"],
          seriesName: "RMB bn",
          suffix: "",
        },
      },
      {
        id: "catl",
        released: true,
        layout: "compare",
        source: "隆基 2026H1 预告；宁德时代 2026H1 业绩公告",
        zh: {
          title: "隆基和宁德时代：钱流向了电池",
          stance: "同一能源叙事，利润池不在组件",
          summary:
            "一边连亏、市值约千亿；一边半年净利约 433 亿、市值万亿级。差别在需求结构、毛利和份额，不在“新能源”三个字。",
          compare: {
            left: {
              name: "隆基",
              lines: [
                "2026H1 归母约 −34 至 −38 亿元",
                "Q1 组件毛利率第三方口径约 −1.2%",
                "市值约 950 亿元量级（2026-07）",
                "估值：PE 为负，PB 约 1.8 倍",
              ],
            },
            right: {
              name: "宁德时代",
              lines: [
                "2026H1 归母约 +433 亿元（+42%）",
                "综合毛利率约 24%；储能系统约 24%",
                "动力电池全球份额约 40%",
                "市值万亿级；仍有分红与回购",
              ],
            },
          },
        },
        en: {
          title: "LONGi and CATL: the money went to batteries",
          stance: "Same energy narrative—profit pool is not in modules",
          summary:
            "One side still loses with a ~RMB 100 bn market cap; the other prints ~RMB 433 bn H1 profit and a trillion-class cap. The gap is demand mix, margin, and share—not the word “new energy”.",
          compare: {
            left: {
              name: "LONGi",
              lines: [
                "2026H1 net about −RMB 34 to −38 bn",
                "Q1 module gross margin ~−1.2% (third-party)",
                "Market cap ~RMB 95 bn (Jul 2026)",
                "Valuation: negative PE, PB ~1.8×",
              ],
            },
            right: {
              name: "CATL",
              lines: [
                "2026H1 net about +RMB 433 bn (+42%)",
                "Blended gross ~24%; storage systems ~24%",
                "Global EV battery share ~40%",
                "Trillion-class market cap; dividends and buybacks",
              ],
            },
          },
        },
      },
      {
        id: "value-map",
        released: true,
        layout: "matrix",
        source: "开源证券：2025 年 50 家光伏上市公司分部统计",
        zh: {
          title: "离瓦越远越赚钱：价值链地图",
          stance: "主链收入七成、亏光利润；辅材设备不到三成却赚钱",
          summary:
            "设备毛利率约 30%、净利率正；硅片净利率约 −23% 全链最惨。规律：卖水人赢，淘金者亏。",
          matrix: {
            headers: ["环节", "毛利率", "归母净利率"],
            rows: [
              { label: "设备", cells: ["≈30%", "+10.4%（最赚钱）"] },
              { label: "金刚线", cells: ["≈18%", "+3.5%"] },
              { label: "一体化组件", cells: ["≈3.3%", "−7.6%（收入最大）"] },
              { label: "硅料", cells: ["≈2.4%", "−12%"] },
              { label: "硅片", cells: ["≈−1.5%", "−23%（最惨）"] },
            ],
          },
        },
        en: {
          title: "Further from the watt, more profit: value map",
          stance: "Main chain ~70% of sales and almost all losses; auxiliaries/equipment earn",
          summary:
            "Equipment gross ~30% with positive net; wafers ~−23% net, worst on the chain. Shovel sellers win; gold diggers lose.",
          matrix: {
            headers: ["Step", "Gross margin", "Net margin"],
            rows: [
              { label: "Equipment", cells: ["~30%", "+10.4% (best)"] },
              { label: "Diamond wire", cells: ["~18%", "+3.5%"] },
              { label: "Integrated modules", cells: ["~3.3%", "−7.6% (largest sales)"] },
              { label: "Polysilicon", cells: ["~2.4%", "−12%"] },
              { label: "Wafers", cells: ["~−1.5%", "−23% (worst)"] },
            ],
          },
        },
      },
      {
        id: "clearout",
        released: true,
        layout: "timeline",
        source: "市场监管总局约谈公开报道；光伏行业协会能耗国标与倡议书（2026）",
        zh: {
          title: "出清为什么这么慢",
          stance: "反内卷 1.0 被反垄断叫停；2.0 换成能耗与成本底线",
          summary:
            "收储平台被认定瓜分市场后，期待落空是 2025 年末杀跌主因。现在用能耗门槛 + 成本核算通则 + 倡议书，仍要看成交与产能退出。",
          timeline: [
            { when: "2025-12", what: "光和谦成等平台注册，龙头承债式收储思路" },
            { when: "2026-01", what: "市监总局约谈；限产限价自律暂停" },
            { when: "2026-07", what: "三项能耗强制性国标 + 成本核算通则" },
            { when: "2026-08", what: "八大多晶硅龙头签反内卷倡议书（覆盖约 90% 产能）" },
            { when: "判读", what: "价格脉冲 ≠ 拐点；要看真实减产、库存下降、产能物理退出" },
          ],
        },
        en: {
          title: "Why clearance is so slow",
          stance: "Anti-involution 1.0 died on antitrust; 2.0 is energy and cost floors",
          summary:
            "After the stockpile platform was framed as market allocation, dashed hopes drove the late-2025 selloff. Now energy caps, a cost-accounting code, and pledges—still need trades and real capacity exits.",
          timeline: [
            { when: "Dec 2025", what: "Platform registered; majors float debt-for-capacity buyouts" },
            { when: "Jan 2026", what: "SAMR talks; output/price self-discipline paused" },
            { when: "Jul 2026", what: "Three mandatory energy GB standards + cost accounting code" },
            { when: "Aug 2026", what: "Eight poly majors sign anti-involution pledge (~90% capacity)" },
            { when: "Read", what: "Price pulse ≠ trough turn; need cuts, inventory down, physical exits" },
          ],
        },
      },
      {
        id: "firstsolar",
        released: true,
        layout: "compare",
        source: "First Solar 2026Q2 与全年指引；隆基出货/亏损公开口径",
        zh: {
          title: "First Solar：不是赢在制造",
          stance: "四道墙——技术、政策、合同、纪律——把它放进另一个市场",
          summary:
            "出货约隆基五分之一，却指引 EBITDA 26–28 亿美元；隆基半年仍亏。赢在 CdTe/UFLPA、45X+232、长协锁价，不是产线效率。",
          compare: {
            left: {
              name: "First Solar",
              lines: [
                "2026 销量指引约 17–18GW",
                "调整后 EBITDA 指引 26–28 亿美元",
                "在手订单约 45GW / 136 亿美元至 2030",
                "45X 抵免约 21–22 亿美元（约 0.17 美元/瓦）",
              ],
            },
            right: {
              name: "对照隆基",
              lines: [
                "组件出货目标约 80GW 量级",
                "2026H1 归母约 −34 至 −38 亿元",
                "现货标准品定价，无美国政策墙",
                "与 First Solar 不在同一利润池竞争",
              ],
            },
          },
        },
        en: {
          title: "First Solar: not a manufacturing win",
          stance: "Four walls—tech, policy, contracts, discipline—put it in another market",
          summary:
            "Shipments ~1/5 of LONGi’s yet EBITDA guide $2.6–2.8 bn; LONGi still loses in H1. Wins on CdTe/UFLPA, 45X+232, and long contracts—not line efficiency.",
          compare: {
            left: {
              name: "First Solar",
              lines: [
                "2026 volume guide ~17–18 GW",
                "Adj. EBITDA guide $2.6–2.8 bn",
                "Backlog ~45 GW / $13.6 bn into 2030",
                "45X credits ~$2.1–2.2 bn (~$0.17/W)",
              ],
            },
            right: {
              name: "vs LONGi",
              lines: [
                "Module shipment target ~80 GW class",
                "2026H1 net about −RMB 34 to −38 bn",
                "Spot commodity pricing; no US policy wall",
                "Not competing in the same profit pool",
              ],
            },
          },
        },
      },
      {
        id: "ceilings",
        released: true,
        layout: "thesis",
        source: "EIA / WoodMac / IEA；First Solar 45X 法定退坡；调研正文第 8–9 章",
        zh: {
          title: "两道天花板：补贴到期与 AI 用电",
          stance: "需求可以很大，制造端价值捕获仍然很低",
          summary:
            "First Solar 的 45X 2033 归零与订单悬崖叠在一起；AI 缺电真实，但容量因子决定光伏是配菜，主菜是储能与可调节电源。",
          points: [
            {
              judge: "45X 有到期日",
              contrast: {
                left: "100%",
                leftLabel: "2026–2029 抵免比例",
                right: "0",
                rightLabel: "2033 及以后",
              },
              anchor: "剥离补贴后空方测算毛利率可坍到个位数；需国会延期或七年内大幅降本。",
              so: "护城河是有日历的。",
            },
            {
              judge: "AI 用电 ≠ 组件暴利",
              anchor: "1GW 7×24 负载约需 4–6GW 光伏 + 储能 + 兜底电源。",
              so: "同一叙事下钱流向电池与可调节电源，有物理原因。",
            },
            {
              judge: "渗透率自我通缩",
              anchor: "装机越多午间电价越低；中国利用率红线已下调，江苏分布式一度同比大跌。",
              so: "破解靠储能/需求响应/输电——没有一条让组件更值钱。",
            },
          ],
        },
        en: {
          title: "Two ceilings: subsidy expiry and AI power",
          stance: "Demand can be huge; manufacturing still captures little value",
          summary:
            "First Solar’s 45X hits zero in 2033 beside an order cliff; AI power need is real, but capacity factor makes PV a side dish—storage and dispatchable power are the mains.",
          points: [
            {
              judge: "45X has an end date",
              contrast: {
                left: "100%",
                leftLabel: "Credit rate 2026–2029",
                right: "0",
                rightLabel: "2033 onward",
              },
              anchor: "Bear cases show mid-single-digit margins without credits unless Congress extends or costs fall hard in seven years.",
              so: "The moat has a calendar.",
            },
            {
              judge: "AI power ≠ module windfall",
              anchor: "1 GW of 24/7 load needs ~4–6 GW PV plus storage and backup.",
              so: "Money goes to batteries and dispatchable power for physics reasons.",
            },
            {
              judge: "Penetration self-deflates",
              anchor: "More installs crush midday prices; China cut utilization red lines; Jiangsu distributed once plunged y/y.",
              so: "Fixes are storage/demand response/transmission—none make modules richer.",
            },
          ],
        },
      },
      {
        id: "escape",
        released: true,
        chart: "bar",
        values: [1800, 2200, 250],
        source: "公开市值口径（2026年7–8月）：NextEra；宁德时代；First Solar",
        zh: {
          title: "为什么没有超高市值的太阳能制造商",
          stance: "有高市值，但不在制造端",
          summary:
            "NextEra 约 1800 亿美元是电站+公用事业；宁德约 2200 亿美元是电池；First Solar 约二百多亿美元且含补贴叙事。逃离商品化靠逆变器/储能、电站运营、政策隔离市场。",
          categories: ["NextEra", "宁德时代", "First Solar"],
          seriesName: "市值示意",
          suffix: " 亿美元",
        },
        en: {
          title: "Why no mega-cap solar manufacturers",
          stance: "Mega-caps exist—just not in module making",
          summary:
            "NextEra ~$180 bn is generation+utility; CATL ~$220 bn is batteries; First Solar is mid-$100 bn class with a subsidy story. Escapes are inverter/storage, asset ownership, or policy-walled markets.",
          categories: ["NextEra", "CATL", "First Solar"],
          seriesName: "Market-cap sketch",
          suffix: " $bn",
        },
      },
      {
        id: "silver",
        released: true,
        layout: "thesis",
        source: "中信建投期货测算；CPIA / 索比光伏网综合口径；银价公开行情",
        zh: {
          title: "成本换主角：从拥硅到去银",
          stance: "银浆已超硅料，成为电池成本第一项",
          summary:
            "2026 年初银浆约占电池片总成本 42%，已超硅。BC 单瓦银耗最高。银价越过临界点后，去银（银包铜/电镀铜）比 TOPCon vs BC 之争更确定。",
          points: [
            {
              judge: "成本表第一行换人",
              contrast: {
                left: "≈42%",
                leftLabel: "银浆占电池片总成本",
                right: "+147%",
                rightLabel: "2025 年伦敦银涨幅量级",
              },
              anchor: "敏感度：银价涨 10%，组件单位成本约 +0.01 元/瓦。",
              so: "8 月组件涨价一半是成本推动——钱交给浆料与白银，不留在组件厂。",
            },
            {
              judge: "BC 最耗银",
              contrast: {
                left: "10–13",
                leftLabel: "TOPCon 单瓦银耗 mg/W",
                right: "15–18",
                rightLabel: "XBC / HPBC 单瓦银耗",
              },
              anchor: "效率溢价约 1–2 美分/瓦，同时被银价吃掉。",
              so: "隆基 BC 赌局的赔率被银价改写。",
            },
            {
              judge: "去银临界点已过",
              anchor: "现价约 16000 元/kg 以上，银包铜与铜浆经济性临界均被越过。",
              so: "比路线之争更硬的技术演进；铜浆仍需银/镍种子层，是半程方案。",
            },
          ],
        },
        en: {
          title: "Cost lead changes: from silicon to silver thrift",
          stance: "Silver paste already beat silicon as the top cell cost line",
          summary:
            "Early 2026 silver paste is ~42% of cell cost, above silicon. BC uses the most silver per watt. Past the silver-price threshold, thrifting (Ag-coated Cu / Cu plating) is more certain than TOPCon vs BC.",
          points: [
            {
              judge: "Top cost line changed",
              contrast: {
                left: "~42%",
                leftLabel: "Paste share of cell cost",
                right: "+147%",
                rightLabel: "2025 London silver move, order of magnitude",
              },
              anchor: "Sensitivity: +10% silver ≈ +RMB 0.01/W module cost.",
              so: "Half of August module lifts were cost-push—cash went to paste and silver, not module makers.",
            },
            {
              judge: "BC is the silver hog",
              contrast: {
                left: "10–13",
                leftLabel: "TOPCon mg Ag / W",
                right: "15–18",
                rightLabel: "XBC / HPBC mg Ag / W",
              },
              anchor: "Efficiency premium ~1–2 ¢/W gets eaten by silver at the same time.",
              so: "LONGi’s BC odds were rewritten by the silver tape.",
            },
            {
              judge: "Thrift thresholds already crossed",
              anchor: "Above ~RMB 16,000/kg, Ag-coated Cu and Cu paste economics both clear.",
              so: "Harder tech path than cell-architecture wars; Cu still needs Ag/Ni seed—half a solution.",
            },
          ],
        },
      },
      {
        id: "perovskite",
        released: true,
        layout: "timeline",
        source: "协鑫光电公开里程碑；TÜV 南德 / 交大白皮书；极电光能成本路径（公司口径）",
        zh: {
          title: "钙钛矿：可能让现有资产提前归零的期权",
          stance: "效率已赢，寿命未赢；估值里在计提技术归零",
          summary:
            "量产叠层效率已到 26.5%–28%，认证突破 30%。公司口径成本仍比晶硅贵约 1 元/瓦。产线折旧 20 年、技术寿命 3–5 年——终值不可信，故给低 PB。",
          timeline: [
            { when: "2025-06", what: "协鑫昆山 GW 级叠层产线投产（全球首条宣称）" },
            { when: "2025-12", what: "2m² 叠层稳态效率 27.06%；IEC 安全认证" },
            { when: "2026-03", what: "小批量量产，良率 98%+，开始交付小订单" },
            { when: "2026-06", what: "大面积叠层认证效率 30.23%，首次跨越 30%" },
            { when: "约束", what: "光照 1000h 保持率约 80%；面积放大效率掉台阶；出货仍百 MW 级" },
          ],
        },
        en: {
          title: "Perovskite: an option that can zero existing assets early",
          stance: "Efficiency already wins; lifetime does not—valuations accrue tech-zero risk",
          summary:
            "Production tandem efficiencies 26.5–28%, certified through 30%. Company cost still ~RMB 1/W above c-Si. 20-year depreciation vs 3–5-year tech life—terminal value untrustworthy, hence low PB.",
          timeline: [
            { when: "Jun 2025", what: "GCL Kunshan GW tandem line starts (claimed first)" },
            { when: "Dec 2025", what: "2 m² tandem steady 27.06%; IEC safety cert" },
            { when: "Mar 2026", what: "Small-batch production, 98%+ yield, early deliveries" },
            { when: "Jun 2026", what: "Large-area tandem certified 30.23%, first through 30%" },
            { when: "Constraint", what: "~80% after 1000h light; area scaling tax; shipments still ~100 MW class" },
          ],
        },
      },
      {
        id: "paths",
        released: true,
        layout: "compare",
        source: "阿特斯 2025 年报分部；CPIA 海外产能；调研正文第 16 章三条逃离路径",
        zh: {
          title: "逃离商品化的三条路",
          stance: "储能换环节、海外建墙、电站运营——已有人走通",
          summary:
            "阿特斯同一年报里储能毛利 28.6%、组件 5.33%。中东建厂买的是地缘中立，不是东南亚绕税。隆基在原环节做 BC，同行在换地图。",
          compare: {
            left: {
              name: "路径",
              lines: [
                "① 储能/系统：卖确定性，毛利数倍于卖瓦",
                "② 产能本地化：中东取得中立产地，服务本地+欧洲",
                "③ 电站/公用事业：价值留在发电资产端（NextEra 型）",
              ],
            },
            right: {
              name: "对隆基的含义",
              lines: [
                "五家头部里储能布局最慢",
                "BC 是在「卖瓦」位置争溢价",
                "叠层成熟可能让晶硅内部之争换战场",
                "跟踪：叠层路线图 + 协鑫 1GW 实际出货与衰减",
              ],
            },
          },
        },
        en: {
          title: "Three escapes from commoditization",
          stance: "Storage shift, overseas walls, asset ownership—already walked",
          summary:
            "Canadian Solar’s same 10-K: storage gross 28.6% vs modules 5.33%. Mid-East plants buy geopolitical neutrality, not SE-Asia tariff hops. LONGi fights BC inside modules while peers change maps.",
          compare: {
            left: {
              name: "Paths",
              lines: [
                "① Storage/systems: sell certainty; margins multiples of selling watts",
                "② Localized capacity: Mid-East neutrality for local + Europe",
                "③ Generation/utility: value stays in power assets (NextEra type)",
              ],
            },
            right: {
              name: "Read for LONGi",
              lines: [
                "Slowest storage move among the five majors",
                "BC seeks premium while still “selling watts”",
                "Mature tandems may relocate the c-Si efficiency war",
                "Watch: tandem roadmap + GCL 1 GW real shipments and fade",
              ],
            },
          },
        },
      },
    ],
  },
  {
    id: "robots",
    shelf: "industry",
    updated: "2026-08-17",
    frame: {
      zh: {
        title: "读机器人先抓这三问",
        points: [
          "钱花在哪一段：执行器与灵巧手吃掉大半 BOM。",
          "特斯拉难在哪里：供应链几乎要从零建。",
          "宇树毛利高能不能持续：全栈自研 vs 价格战与研发前移。",
        ],
      },
      en: {
        title: "Read robots through three questions",
        points: [
          "Where the money sits: actuators and hands eat most of the BOM.",
          "Why Tesla is hard: almost no mature supply chain.",
          "Can Unitree keep 60% gross: full-stack vs price war and R&D shift.",
        ],
      },
    },
    zh: {
      title: "机器人：特斯拉与宇树",
      stance: "整机组装很薄，全栈自研是例外",
      blurb: "难度四层、毛利金字塔、难度≠利润、利润迁移、特斯拉对照——备忘录主线都展开。",
    },
    en: {
      title: "Robots: Tesla and Unitree",
      stance: "Assembly is thin. A full-stack maker is the exception",
      blurb: "Difficulty layers, margin pyramid, hard≠rich, profit migration, Tesla compare—memo spine expanded.",
    },
    chapters: [
      {
        id: "margins",
        released: true,
        chart: "bar",
        values: [60, 38, 12],
        source: "宇树科技科创板招股书；优必选 2025 年报；组装环节毛利率为行业常见区间",
        zh: {
          title: "整机本身不赚钱，宇树是例外",
          stance: "先看毛利留在哪一段",
          summary: "宇树 2025 年主营毛利率 60%。优必选整体毛利率约 38%，并且仍然亏损。多数整机组装的毛利率只有大约 10% 到 15%。",
          categories: ["宇树", "优必选", "一般整机组装"],
          seriesName: "毛利率",
          suffix: "%",
        },
        en: {
          title: "The machine itself is a thin business",
          stance: "See which step keeps the margin",
          summary: "Unitree's 2025 gross margin was 60%. UBTECH's overall gross margin was about 38%, and it still lost money. Typical assembly margins are about 10% to 15%.",
          categories: ["Unitree", "UBTECH", "Typical assembly"],
          seriesName: "Gross margin",
          suffix: "%",
        },
      },
      {
        id: "tesla",
        released: true,
        layout: "thesis",
        source: "特斯拉 2026Q2 电话会；Optimus 公开产能规划与供应链报道",
        zh: {
          title: "特斯拉：难在一条还不存在的供应链",
          stance: "几乎所有零件都没有成熟供应商",
          summary:
            "马斯克原话：造车能买轮毂和玻璃；造 Optimus 要内部从零做。卡点在灵巧手、稀土磁体和数据闭环。",
          points: [
            {
              judge: "供应链要从零建",
              anchor: "初期爬坡会平缓且漫长；供应商被要求备好约 10 万套/年产能。",
              so: "整机厂把资本开支风险转给供应链。",
            },
            {
              judge: "灵巧手是最后一厘米",
              contrast: {
                left: "22",
                leftLabel: "Gen3 单手自由度",
                right: "≈50",
                rightLabel: "双手执行器数量量级",
              },
              anchor: "工程量接近整机一半；腱绳方案曾公开后又改口。",
              so: "难度乘数在微型化与集成。",
            },
            {
              judge: "稀土与数据闭环",
              anchor: "单台约 3.5kg 钕铁硼；中国约占九成磁体产能。工厂外部真实作业数据仍稀缺。",
              so: "没有部署就没有数据，没有数据就没有泛化。",
            },
          ],
        },
        en: {
          title: "Tesla: the missing supply chain",
          stance: "Almost no mature parts vendors exist",
          summary:
            "Musk’s line: cars have wheels and glass vendors; Optimus must be built inside from zero. Bottlenecks: hands, rare-earth magnets, and the data loop.",
          points: [
            {
              judge: "Build the chain from scratch",
              anchor: "Early ramp will be slow; suppliers are asked to stand up ~100k sets/year.",
              so: "OEMs push capex risk onto the supply base.",
            },
            {
              judge: "Hands are the last centimeter",
              contrast: {
                left: "22",
                leftLabel: "Gen3 DoF per hand",
                right: "~50",
                rightLabel: "Actuators across both hands",
              },
              anchor: "Near half the engineering; tendon designs were shown then walked back.",
              so: "Miniaturization multiplies difficulty.",
            },
            {
              judge: "Magnets and data",
              anchor: "~3.5 kg NdFeB per unit; China ~90% of magnet capacity. Real out-of-factory task data is still scarce.",
              so: "No deployment, no data; no data, no generalization.",
            },
          ],
        },
      },
      {
        id: "unitree",
        released: true,
        chart: "bar",
        values: [60.13, -52.55],
        source: "宇树科技科创板招股书；2026Q1 披露与半年指引",
        zh: {
          title: "宇树：毛利高，但一季度利润腰斩",
          stance: "用当期利润买大脑与品牌场券",
          summary:
            "2025 年主营毛利率约 60%。2026Q1 扣非净利同比约 −53%。研发与销售费用前移，招股书已提示毛利率难永久维持。",
          categories: ["2025 主营毛利率", "2026Q1 扣非净利同比"],
          seriesName: "",
          suffix: "%",
        },
        en: {
          title: "Unitree: high margin, then a profit drop",
          stance: "Spending current profit on “brain” and brand",
          summary:
            "2025 main-business gross margin ~60%. 2026Q1 adjusted net down ~53% y/y. R&D and selling costs moved forward; the prospectus already warns high margins may not last.",
          categories: ["2025 gross margin", "2026Q1 adj. net y/y"],
          seriesName: "",
          suffix: "%",
        },
      },
      {
        id: "chain",
        released: true,
        chart: "pie",
        values: [50, 18, 22, 10],
        source: "中国信通院 2026Q1 监测与券商 BOM 拆解（量级）",
        zh: {
          title: "一台机器人的钱花在哪",
          stance: "上游零部件吃掉约七成五到八成 BOM",
          summary:
            "执行器（含灵巧手）约 40%–60% 是价值最密的一块；感知、结构、控制器瓜分其余。中国供应链相对非中国供应链，单台物料成本可差近三倍。",
          categories: ["执行器中枢", "感知传感", "结构件", "控制与其他"],
          seriesName: "占 BOM 示意",
          suffix: "%",
        },
        en: {
          title: "Where the money in one robot goes",
          stance: "Upstream parts take about 75–80% of BOM",
          summary:
            "Actuators (including hands) at ~40–60% are the densest value block; sensing, structure, and control split the rest. China vs non-China bill-of-materials can differ by nearly 3× per unit.",
          categories: ["Actuators (mid)", "Sensing", "Structure", "Control & other"],
          seriesName: "BOM sketch",
          suffix: "%",
        },
      },
      {
        id: "hard",
        released: true,
        layout: "thesis",
        source: "调研正文第 6 章四层难度模型；Physical Intelligence 等公开 scaling 数据",
        zh: {
          title: "最难环节：四层难度",
          stance: "大脑全行业未解；灵巧手与良率次之",
          summary:
            "难度按技术天花板、良率、供给稀缺、验证周期排。最难不等于现在最赚钱。",
          points: [
            {
              judge: "第一难：大脑",
              anchor: "分布外场景断崖；数据 scaling 已走平；真机数据不可爬取。",
              so: "全行业都没解决——现在是成本中心。",
            },
            {
              judge: "第二难：灵巧手上游",
              anchor: "空心杯、腱绳、触觉；工程量近半台整机。",
              so: "供给稀缺时利润厚，一旦通了也会折旧。",
            },
            {
              judge: "第三难：量产良率",
              anchor: "从样机到十万套/年，良率工程决定谁能接特斯拉订单。",
              so: "资本开支风险常被整机厂转给供应链。",
            },
            {
              judge: "相对容易但被高估",
              anchor: "无框力矩电机、谐波减速器国产化已跑通。",
              so: "绿的谐波毛利率已连年下滑——稀缺窗口在关。",
            },
          ],
        },
        en: {
          title: "Hardest steps: four layers",
          stance: "Brain unsolved industry-wide; hands and yield next",
          summary:
            "Rank by tech ceiling, yield, scarcity, and qualification time. Hardest ≠ richest today.",
          points: [
            {
              judge: "Hardest: the brain",
              anchor: "OOD cliffs; scaling laws flat; robot data cannot be scraped.",
              so: "Industry-wide unsolved—still a cost center.",
            },
            {
              judge: "Second: hand upstream",
              anchor: "Hollow-cup motors, tendons, tactile; near half the machine’s engineering.",
              so: "Thick profit while scarce; depreciates once solved.",
            },
            {
              judge: "Third: production yield",
              anchor: "Prototype to 100k sets/year—yield engineering gates Tesla-class POs.",
              so: "OEMs often push capex risk onto suppliers.",
            },
            {
              judge: "Easier than hyped",
              anchor: "Frameless torque motors and harmonic reducers already localized.",
              so: "Leaderx gross margins already slide—scarcity window closing.",
            },
          ],
        },
      },
      {
        id: "pyramid",
        released: true,
        chart: "bar",
        values: [65, 55, 40, 12],
        source: "信通院/券商 BOM 测算；绿的谐波与宇树招股书交叉验证",
        zh: {
          title: "毛利率金字塔",
          stance: "顶层传感器与丝杠，底层组装；宇树是垂直整合例外",
          summary:
            "视觉传感约 60%–70%，行星滚柱丝杠约 50%–60%，谐波约 35%–45%，一般组装约 10%–15%。宇树 60% 是把上游吃进报表。",
          categories: ["视觉传感", "行星滚柱丝杠", "谐波减速器", "一般组装"],
          seriesName: "毛利率中枢示意",
          suffix: "%",
        },
        en: {
          title: "Gross-margin pyramid",
          stance: "Sensors and screws on top; assembly at the bottom; Unitree is vertical integration",
          summary:
            "Vision sensors ~60–70%, planetary roller screws ~50–60%, harmonics ~35–45%, typical assembly ~10–15%. Unitree’s 60% internalizes upstream.",
          categories: ["Vision sensors", "Roller screws", "Harmonics", "Typical assembly"],
          seriesName: "Gross-margin midpoints",
          suffix: "%",
        },
      },
      {
        id: "mismatch",
        released: true,
        layout: "matrix",
        source: "调研正文第 8 章难度≠利润四象限",
        zh: {
          title: "难度 ≠ 利润",
          stance: "产业链最大的认知错配",
          summary:
            "最难的大脑当下不赚钱；赚钱的是稀缺与切换成本。整机高毛利靠把上游变成自己。",
          matrix: {
            headers: ["", "利润厚", "利润薄"],
            rows: [
              { label: "难度高", cells: ["丝杠 / 灵巧手 / 六维力", "大脑（纯投入）"] },
              { label: "难度低", cells: ["全栈品牌整机（宇树）", "电机 / 结构件 / 纯组装"] },
            ],
          },
        },
        en: {
          title: "Hard ≠ rich",
          stance: "The chain’s biggest cognitive mismatch",
          summary:
            "The hardest brain earns nothing today; scarcity and switching costs pay. High OEM gross comes from owning upstream.",
          matrix: {
            headers: ["", "Thick profit", "Thin profit"],
            rows: [
              { label: "Hard", cells: ["Screws / hands / 6-axis force", "Brain (pure spend)"] },
              { label: "Easier", cells: ["Full-stack branded OEMs (Unitree)", "Motors / structure / pure assembly"] },
            ],
          },
        },
      },
      {
        id: "migrate",
        released: true,
        layout: "timeline",
        source: "调研正文第 9 章利润迁移三段论",
        zh: {
          title: "利润迁移：2026 / 2028 / 2030",
          stance: "钱从卡脖子螺丝迁到总成，再迁到大脑与服务",
          summary:
            "近两年确定性在丝杠与传感器；其后看关节模组与良率；更远才是模型、芯片与服务。",
          timeline: [
            { when: "2026–2027", what: "钱在行星滚柱丝杠、六维力/触觉、谐波、空心杯——供需缺口仍在" },
            { when: "2028–2030", what: "钱在关节模组总成与良率工程；单件差异化被磨平" },
            { when: "2030+", what: "钱在大脑、芯片与服务——前提是真机数据闭环跑通" },
          ],
        },
        en: {
          title: "Profit migration: 2026 / 2028 / 2030",
          stance: "From bottleneck screws to modules, then brain and services",
          summary:
            "Near-term certainty in screws and sensors; then joint modules and yield; only later models, chips, and services.",
          timeline: [
            { when: "2026–2027", what: "Money in roller screws, 6-axis/tactile, harmonics, hollow-cup—gap still open" },
            { when: "2028–2030", what: "Money in joint modules and yield engineering; single-part differentiation erodes" },
            { when: "2030+", what: "Money in brain, chips, services—if the real-world data loop closes" },
          ],
        },
      },
      {
        id: "versus",
        released: true,
        layout: "compare",
        source: "调研正文第 10 章特斯拉 vs 宇树模式对照",
        zh: {
          title: "特斯拉 vs 宇树",
          stance: "两种模式：从零建链 vs 全栈卖科研整机",
          summary:
            "特斯拉难在供应链与数据闭环，目标是工厂劳动力；宇树难在价格战与大脑投入，当下靠科研教育客户撑毛利。",
          compare: {
            left: {
              name: "特斯拉 Optimus",
              lines: [
                "几乎无成熟供应商，内部自研为主",
                "卡点：灵巧手、稀土磁体、真机数据",
                "把 10 万套/年产能义务压给供应商",
                "终局想象：自家工厂可规模化劳动力",
              ],
            },
            right: {
              name: "宇树",
              lines: [
                "自研率超 90%，毛利率约 60%",
                "客户偏科研教育，价格敏感度低",
                "2026Q1 扣非腰斩：研发+销售换场券",
                "自己也能打价格战，缓冲来自垂直整合",
              ],
            },
          },
        },
        en: {
          title: "Tesla vs Unitree",
          stance: "Two modes: build a chain from zero vs full-stack research machines",
          summary:
            "Tesla’s hard problems are supply chain and data loops aimed at factory labor; Unitree’s are price wars and brain spend, with research/education customers holding margins today.",
          compare: {
            left: {
              name: "Tesla Optimus",
              lines: [
                "Almost no mature vendors; mostly in-house",
                "Bottlenecks: hands, rare-earth magnets, real-task data",
                "Pushes ~100k sets/year readiness onto suppliers",
                "Endgame: scalable labor inside Tesla factories",
              ],
            },
            right: {
              name: "Unitree",
              lines: [
                ">90% self-made; gross margin ~60%",
                "Research/education buyers; lower price sensitivity",
                "2026Q1 adjusted net halved: R&D + selling buy the ticket",
                "Can wage price wars; buffer is vertical integration",
              ],
            },
          },
        },
      },
      {
        id: "bot-risks",
        released: true,
        layout: "thesis",
        source: "调研正文第 11 章风险提示",
        zh: {
          title: "机器人：风险清单",
          stance: "量产元年叙事下，五盏灯先亮要降预期",
          summary:
            "供应链地缘、价格战、大脑投入吞噬利润、特斯拉订单不及预期、估值对叙事过敏——比看好整机口号更重要。",
          points: [
            {
              judge: "稀土与出口管制",
              anchor: "单台约 3.5kg 钕铁硼；中国约占九成磁体产能。",
              so: "Optimus 量产进度对许可敏感。",
            },
            {
              judge: "价格战由龙头发起",
              anchor: "宇树有能力也有缓冲打价格；上游以量补价。",
              so: "零部件高毛利窗口可能比预期关得快。",
            },
            {
              judge: "大脑仍是成本中心",
              anchor: "募资大头投模型，当期净利被研发砸穿。",
              so: "高毛利整机 ≠ 高净利可持续。",
            },
          ],
        },
        en: {
          title: "Robots: risk list",
          stance: "In a “mass-production year” narrative, five lights still cut forecasts",
          summary:
            "Magnet geopolitics, price wars, brain spend eating profit, Tesla order misses, narrative-sensitive multiples—more important than OEM slogans.",
          points: [
            {
              judge: "Rare earths and export controls",
              anchor: "~3.5 kg NdFeB per unit; China ~90% of magnet capacity.",
              so: "Optimus ramps are license-sensitive.",
            },
            {
              judge: "Price wars started by leaders",
              anchor: "Unitree can and will cut; upstream shifts to volume over price.",
              so: "Fat component margins may close faster than expected.",
            },
            {
              judge: "Brain remains a cost center",
              anchor: "Fundraising skews to models; near-term net gets hit by R&D.",
              so: "High OEM gross ≠ durable high net.",
            },
          ],
        },
      },
    ],
  },
  {
    id: "semiconductor",
    shelf: "industry",
    updated: "2026-07-15",
    frame: {
      zh: {
        title: "读半导体国产替代先抓这三问",
        points: [
          "替代弹性在哪一段：上游设备材料 EDA 更低国产化率。",
          "制造扩产是什么角色：上游订单的先行指标。",
          "什么会证伪：管制升级、周期下行、验证不及预期。",
        ],
      },
      en: {
        title: "Read domestic semis through three questions",
        points: [
          "Where substitution torque sits: equipment, materials, EDA are least localized.",
          "What fab expansion means: the lead indicator for upstream orders.",
          "What falsifies: tighter controls, cycle down, failed qualification.",
        ],
      },
    },
    zh: {
      title: "半导体：国产替代",
      stance: "越往上游，替代空间越大",
      blurb: "有的章用柱图，有的用矩阵和结论卡。先看国产化率量级，再看全景、分环节标的和风险。",
    },
    en: {
      title: "Semiconductors: domestic substitution",
      stance: "The further upstream, the more room there is",
      blurb: "Bars, a matrix, and thesis cards. Start with localization magnitudes, then the chain map, names by step, and risks.",
    },
    chapters: [
      {
        id: "localization",
        released: true,
        chart: "bar",
        values: [40, 20, 20, 10],
        source: "产业链公开信息的国产化率量级估计；非精确普查，请以公司财报与权威数据为准",
        zh: {
          title: "上游的国产化率更低",
          stance: "这是量级，不是精确统计",
          summary: "成熟芯片设计的国产化率大约在 30% 到 50%。设备、材料大致还在两成上下，EDA 更低。弹性在国产化率低的环节。",
          categories: ["成熟设计", "设备", "材料", "EDA"],
          seriesName: "大致国产化率",
          suffix: "%",
        },
        en: {
          title: "Upstream localization is still low",
          stance: "These are magnitudes, not a census",
          summary: "Mature chip design is roughly 30% to 50% localized. Equipment and materials are nearer 20%, and EDA is lower. The room is where localization is still low.",
          categories: ["Mature design", "Equipment", "Materials", "EDA"],
          seriesName: "Rough localization",
          suffix: "%",
        },
      },
      {
        id: "chain",
        released: true,
        layout: "thesis",
        source: "A 股半导体国产替代调研：产业链全景框架",
        zh: {
          title: "产业链全景",
          stance: "主链定义芯片，上游卖铲人吃替代弹性",
          summary:
            "设计 → 制造 → 封测是主链；EDA/IP、设备、材料、零部件是上游。投资含义：上游不押单一芯片赢家，客户是所有晶圆厂。",
          points: [
            {
              judge: "主链三环",
              anchor: "谁定义芯片（设计）、谁生产（制造）、谁封装测试（OSAT）。",
              so: "成熟制程扩产是上游订单的“水龙头”。",
            },
            {
              judge: "上游四类卖铲人",
              contrast: {
                left: "设备+材料",
                leftLabel: "弹性最大的量价方向",
                right: "EDA/IP",
                rightLabel: "长坡、极低国产化率",
              },
              anchor: "导入周期长，一旦通过验证粘性极强。",
              so: "先看验证进度，再看份额故事。",
            },
            {
              judge: "路径规律",
              anchor: "成熟先行、由易到难、自下而上。",
              so: "先进制程受管制，常用成熟制程 + 先进封装迂回。",
            },
          ],
        },
        en: {
          title: "The chain",
          stance: "Main chain defines the chip; upstream sells the shovels",
          summary:
            "Design → fab → OSAT is the main chain; EDA/IP, equipment, materials, and parts sit upstream. Upstream does not bet on one chip winner—fabs are the customer base.",
          points: [
            {
              judge: "Three main-chain steps",
              anchor: "Who defines (design), who builds (fab), who packages/tests (OSAT).",
              so: "Mature-node expansion is the upstream order faucet.",
            },
            {
              judge: "Four shovel categories",
              contrast: {
                left: "Equip + materials",
                leftLabel: "Biggest volume×price torque",
                right: "EDA / IP",
                rightLabel: "Long slope, very low localization",
              },
              anchor: "Long qualification; sticky once qualified.",
              so: "Watch qualification progress before share stories.",
            },
            {
              judge: "Substitution path",
              anchor: "Mature first, easy to hard, bottom-up.",
              so: "Advanced nodes constrained; mature nodes + advanced packaging are the detour.",
            },
          ],
        },
      },
      {
        id: "names",
        released: true,
        layout: "matrix",
        source: "公开产业链梳理示例；不构成推荐，请以最新财报为准",
        zh: {
          title: "分环节的标的",
          stance: "沿链看代表性，不按热搜点名单",
          summary:
            "矩阵只作结构示意。设备/材料弹性最大；制造是景气锚；设计看高端突破。",
          matrix: {
            headers: ["环节", "看点", "示例（代码）"],
            rows: [
              { label: "设备", cells: ["平台刻蚀/薄膜/清洗", "北方华创 002371；中微 688012"] },
              { label: "材料", cells: ["硅片/特气/靶材", "沪硅 688126；江丰 300666"] },
              { label: "制造", cells: ["成熟制程扩产基石", "中芯国际 688981"] },
              { label: "封测", cells: ["先进封装迂回", "长电 600584；通富 002156"] },
              { label: "设计", cells: ["AI/模拟/存储接口", "寒武纪 688256；澜起 688008"] },
              { label: "EDA/IP", cells: ["长坡工具链", "华大九天等（见调研原文）"] },
            ],
          },
        },
        en: {
          title: "Names by step",
          stance: "Representative map along the chain—not a hot-list",
          summary:
            "A structural sketch only. Equipment/materials carry torque; fabs anchor the cycle; design is high-end upside.",
          matrix: {
            headers: ["Step", "Angle", "Examples (codes)"],
            rows: [
              { label: "Equipment", cells: ["Etch/dep/clean platforms", "NAURA 002371; AMEC 688012"] },
              { label: "Materials", cells: ["Wafers/gases/targets", "NSIG 688126; Konfoong 300666"] },
              { label: "Fab", cells: ["Mature-node expansion", "SMIC 688981"] },
              { label: "OSAT", cells: ["Advanced packaging detour", "JCET 600584; TFME 002156"] },
              { label: "Design", cells: ["AI/analog/memory I/F", "Cambricon 688256; Montage 688008"] },
              { label: "EDA/IP", cells: ["Long-slope toolchain", "See memo for names"] },
            ],
          },
        },
      },
      {
        id: "risks",
        released: true,
        layout: "thesis",
        source: "A 股半导体国产替代调研 §七",
        zh: {
          title: "风险",
          stance: "确定性主线里，五盏灯仍要每月看",
          summary:
            "管制升级短期利空产能、中长期强化替代；周期、估值、良率、价格战都可能打断交易节奏。",
          points: [
            {
              judge: "出口管制双向",
              anchor: "进一步限制设备/材料/EDA 会拖慢扩产，但强化自主可控刚需。",
              so: "利空与催化并存，别只读一边。",
            },
            {
              judge: "周期与估值",
              anchor: "需求下行时资本开支收缩，上游订单最先疼；预期已部分计价。",
              so: "兑现不及预期会杀估值。",
            },
            {
              judge: "验证与竞争",
              anchor: "光刻/高端光刻胶等良率爬坡不确定；设计环节易内卷降价。",
              so: "先看头部晶圆厂批量供货证据。",
            },
          ],
        },
        en: {
          title: "Risks",
          stance: "Even on a durable theme, five lights still need monthly checks",
          summary:
            "Tighter controls slow capacity near-term and harden substitution longer-term; cycle, valuation, yield, and price wars can still break the trade.",
          points: [
            {
              judge: "Export controls cut both ways",
              anchor: "More limits on tools/materials/EDA slow expansion but raise the security mandate.",
              so: "Read both the headwind and the catalyst.",
            },
            {
              judge: "Cycle and valuation",
              anchor: "Downcycles cut capex first upstream; expectations are partly priced.",
              so: "Missed delivery kills multiples.",
            },
            {
              judge: "Qualification and competition",
              anchor: "Lithography/high-end resists still face yield risk; design segments price-war easily.",
              so: "Demand proof of volume supply into top fabs.",
            },
          ],
        },
      },
      {
        id: "drivers",
        released: true,
        layout: "thesis",
        source: "A 股半导体国产替代调研 §六成长空间四大驱动力",
        zh: {
          title: "四大驱动力",
          stance: "替代主线要拆成可验证的四股力",
          summary:
            "大市场低自给是底；出口管制把替代变成刚需；大基金与科创板提供长钱；成熟先行、自下而上是路径。制造扩产是上游订单的水龙头。",
          points: [
            {
              judge: "供需错配",
              anchor: "中国消费全球约三分之一半导体，自给远低于消费占比。",
              so: "空间在缺口，不在口号。",
            },
            {
              judge: "管制倒逼",
              anchor: "先进制程设备、EDA、高算力芯片受限，验证导入加速。",
              so: "短期伤产能，中长期强化国产订单。",
            },
            {
              judge: "资本与政策",
              anchor: "大基金三期、税收与科创板通道拉长投入周期。",
              so: "看验证进度与订单，不只看主题热度。",
            },
            {
              judge: "路径：成熟先行",
              anchor: "28nm 及以上扩产确定，直接拉动设备材料；先进封装迂回先进制程。",
              so: "组合：制造锚 + 设备材料弹性 + 高端设计进攻。",
            },
          ],
        },
        en: {
          title: "Four growth drivers",
          stance: "Split the substitution theme into four checkable forces",
          summary:
            "Big market / low self-sufficiency is the base; export controls make substitution mandatory; funds and STAR supply long capital; mature-first bottom-up is the path. Fab expansion is the upstream order faucet.",
          points: [
            {
              judge: "Supply–demand gap",
              anchor: "China consumes ~1/3 of global semis with far lower self-sufficiency.",
              so: "The room is the gap, not the slogan.",
            },
            {
              judge: "Controls force the issue",
              anchor: "Advanced tools, EDA, and high-compute chips restricted—qualification accelerates.",
              so: "Near-term capacity pain; longer-term domestic orders.",
            },
            {
              judge: "Capital and policy",
              anchor: "Big Fund III, tax, and STAR lengthen the capital cycle.",
              so: "Watch qualification and orders, not only theme heat.",
            },
            {
              judge: "Path: mature first",
              anchor: "28 nm+ expansion is solid and pulls tools/materials; advanced packaging detours leading-edge.",
              so: "Portfolio: fab anchor + tool/material torque + high-end design offense.",
            },
          ],
        },
      },
    ],
  },
  {
    id: "moutai",
    shelf: "company",
    updated: "2026-06-30",
    frame: {
      zh: {
        title: "读茅台与白酒先抓这三问",
        points: [
          "总量是不是结构性收缩：产量九连降不是普通回调。",
          "海外能不能当引擎：体量约 3%，仍是期权。",
          "未来增速中枢在哪：个位数稳健 + 高分红，还是幻想两位数。",
        ],
      },
      en: {
        title: "Read Moutai through three questions",
        points: [
          "Is volume structurally shrinking: nine years of declines are not a normal cycle dip.",
          "Can overseas be the engine: still ~3%—an option, not the driver.",
          "Where is the growth mid-point: mid-single digits plus dividends, or a fantasy of teens.",
        ],
      },
    },
    zh: {
      title: "茅台与白酒出海",
      stance: "国内是盘面，海外还是期权",
      blurb: "有的章用饼图，有的用柱图和情景卡。先看海外占比，再看产量收缩与 3–5 年增速情景。",
    },
    en: {
      title: "Moutai and Baijiu overseas",
      stance: "Domestic is the board; overseas is still an option",
      blurb: "Pie, bars, and scenario cards. Start with overseas share, then the volume decline and 3–5 year growth cases.",
    },
    chapters: [
      {
        id: "overseas",
        chart: "pie",
        released: true,
        values: [97, 3],
        source: "Kweichow Moutai 2025 annual report: overseas ~2.87% of main revenue",
        zh: {
          title: "海外只占主营大约百分之三",
          stance: "国际化是长坡，不是眼前的引擎",
          summary:
            "2025 年国外市场营收约 48.5 亿元，约占主营收入的 3%。国内仍是几乎全部利润来源。看出海时，先接受体量小，再看免税、东南亚和生肖酒这类增长质量。",
          categories: ["国内", "海外"],
          seriesName: "占主营收入",
          suffix: "%",
        },
        en: {
          title: "Overseas is still about three percent of sales",
          stance: "Internationalization is a long slope, not the near-term engine",
          summary:
            "Overseas revenue was about RMB 48.5 bn in 2025, roughly 3% of main sales. Domestic China still carries almost all of the profit. Treat overseas as a quality option first, then watch duty-free, Southeast Asia, and zodiac editions.",
          categories: ["Domestic", "Overseas"],
          seriesName: "Share of main revenue",
          suffix: "%",
        },
      },
      {
        id: "volume",
        released: true,
        chart: "line",
        values: [1358, 785, 414, 355],
        source: "国家统计局白酒产量公开序列（万千升）",
        zh: {
          title: "产量九连降说明什么",
          stance: "减量存量，不是普通库存周期",
          summary:
            "白酒产量从 2016 年约 1358 万千升落到 2025 年约 355 万千升，峰值跌去约七成四。人口与场景收缩压分母，份额向名酒集中。",
          categories: ["2016", "2019", "2024", "2025"],
          seriesName: "产量（万千升）",
          suffix: "",
        },
        en: {
          title: "Nine years of falling output",
          stance: "A shrinking pie, not a normal inventory cycle",
          summary:
            "Baijiu output fell from about 13.58 m kl in 2016 to about 3.55 m kl in 2025—roughly −74% from the peak. Demographics and occasions shrink the denominator; share consolidates into prestige names.",
          categories: ["2016", "2019", "2024", "2025"],
          seriesName: "Output (10k kl)",
          suffix: "",
        },
      },
      {
        id: "scenarios",
        released: true,
        layout: "thesis",
        source: "基于茅台 2025 年报的情景测算；非公司指引（公司未设 2026 增长目标）",
        zh: {
          title: "未来 3–5 年增速情景",
          stance: "最可能是个位数稳健 + 高分红",
          summary:
            "基准情景营收 CAGR 约 4%–5%、净利约 5%–6%。海外就算 CAGR 12%–18%，2030 年占比仍大约 4%–5%。",
          points: [
            {
              judge: "基准：换挡而非失速",
              contrast: {
                left: "0%~+2%",
                leftLabel: "2026E 营收（基准）",
                right: "+5%~+7%",
                rightLabel: "2028–2030E 营收中枢",
              },
              anchor: "提价、结构升级、直销占比对冲总量下行。",
              so: "把预期从两位数调到个位数。",
            },
            {
              judge: "海外仍是期权",
              anchor: "2025 年约 48.5 亿 → 2030 年约 90–110 亿量级（基准假设）。",
              so: "贡献品牌溢价与估值叙事，难成收入主引擎。",
            },
            {
              judge: "分红的确定性更珍贵",
              anchor: "2025 年现金红利约 650 亿元创历史新高。",
              so: "增速换挡期，股东回报是定价锚之一。",
            },
          ],
        },
        en: {
          title: "Growth scenarios for the next 3–5 years",
          stance: "Most likely: mid-single digits plus high payouts",
          summary:
            "Base case revenue CAGR ~4–5%, net ~5–6%. Even with overseas CAGR 12–18%, the 2030 share is still about 4–5%.",
          points: [
            {
              judge: "Base case: downshift, not stall",
              contrast: {
                left: "0%~+2%",
                leftLabel: "2026E revenue (base)",
                right: "+5%~+7%",
                rightLabel: "2028–2030E revenue mid-point",
              },
              anchor: "Price mix, structure upgrade, and direct sales offset volume pressure.",
              so: "Reset expectations from teens to single digits.",
            },
            {
              judge: "Overseas remains an option",
              anchor: "~RMB 48.5 bn in 2025 → ~90–110 bn by 2030 under base assumptions.",
              so: "Brand premium and narrative—not the revenue engine.",
            },
            {
              judge: "Dividends matter more in a downshift",
              anchor: "2025 cash dividends ~RMB 650 bn, a record.",
              so: "Shareholder yield is part of the pricing anchor.",
            },
          ],
        },
      },
      {
        id: "demographics",
        released: true,
        layout: "thesis",
        source: "国家统计局人口结构；调研正文第 3–4 章",
        zh: {
          title: "分母在收缩：人口与代际",
          stance: "总量压力来自核心饮酒人群，不只是周期",
          summary:
            "30–55 岁男性较 2020 年已少约 2137 万，2030 年或再少超 5000 万。年轻人转向低度酒，商务场景收缩。茅台靠分子（份额、价格、结构）对冲分母。",
          points: [
            {
              judge: "核心人群不可逆缩",
              contrast: {
                left: "−2137万",
                leftLabel: "30–55 岁男性 vs 2020",
                right: "−5000万+",
                rightLabel: "2030 年较 2020 示意",
              },
              anchor: "需求 ≈ 人群 × 频次 × 单次量，三项都在下行。",
              so: "老龄化不会自动托底白酒。",
            },
            {
              judge: "代际不是「还没到年纪」",
              anchor: "95 后白酒消费占比约 18%；八成以上年轻人更爱低度。",
              so: "社交货币属性在弱化，悦己与收藏要重新经营。",
            },
            {
              judge: "对茅台的含义",
              anchor: "稀缺与品牌是最强缓冲；回流酒与投资需求退潮仍冲击价盘。",
              so: "跟踪飞天批价与直销结构，比跟踪海外短期体量更紧要。",
            },
          ],
        },
        en: {
          title: "The denominator shrinks: people and cohorts",
          stance: "Volume pressure is structural demographics, not only cycle",
          summary:
            "Men aged 30–55 are already ~21.4 m below 2020 and may be 50 m+ lower by 2030. Youth shift to low-ABV; business occasions shrink. Moutai offsets the denominator with share, price, and mix.",
          points: [
            {
              judge: "Core cohort shrinks irreversibly",
              contrast: {
                left: "−21.4 m",
                leftLabel: "Men 30–55 vs 2020",
                right: "−50 m+",
                rightLabel: "2030 vs 2020 sketch",
              },
              anchor: "Demand ≈ people × frequency × pour size—all three soft.",
              so: "Aging does not automatically floor baijiu.",
            },
            {
              judge: "Generations are not “not old enough yet”",
              anchor: "Post-95 share of baijiu buyers ~18%; 80%+ prefer low-ABV.",
              so: "Social-currency weakens; self-drink and collectibles need work.",
            },
            {
              judge: "Implication for Moutai",
              anchor: "Scarcity and brand are the strongest buffers; recycled stock and fading investment demand still hit wholesale.",
              so: "Watch Feitian wholesale and direct-sales mix harder than near-term overseas size.",
            },
          ],
        },
      },
    ],
  },
  {
    id: "hog",
    shelf: "company",
    updated: "2026-06-30",
    frame: {
      zh: {
        title: "读生猪与牧原先抓这三问",
        points: [
          "周期玩法变了没有：波幅是否被政策压缩。",
          "谁能熬过底部：完全成本与现金成本差多少。",
          "份额为什么还升：效率竞争替代资本扩张。",
        ],
      },
      en: {
        title: "Read hogs through three questions",
        points: [
          "Did the cycle’s rules change: are swings institutionally capped.",
          "Who survives the trough: full cost versus cash cost.",
          "Why share still rises: efficiency competition replaces capital races.",
        ],
      },
    },
    zh: {
      title: "生猪与牧原",
      stance: "成本与现金流决定谁能熬过底部",
      blurb: "有的章用对照柱，有的用结论卡。先看成本垫，再看本轮周期新特征与出栏份额。",
    },
    en: {
      title: "Hogs and Muyuan",
      stance: "Cost and cash decide who survives the trough",
      blurb: "Bars and thesis cards. Start with the cost cushion, then what is new in this cycle and why slaughter share still rises.",
    },
    chapters: [
      {
        id: "cost",
        released: true,
        chart: "bar",
        values: [11.6, 10],
        source: "牧原股份公开披露与业绩交流（2026-03 完全成本约 11.6 元/kg；现金成本约 10 元/kg）",
        zh: {
          title: "牧原：完全成本约 11.6，现金成本约 10",
          stance: "低猪价期，先比谁亏得少",
          summary:
            "2026 年 3 月牧原完全成本约 11.6 元/公斤，现金成本约 10 元/公斤。全国出栏占比已升到约一成。磨底期比的是成本垫和现金流，不是出栏增速口号。",
          categories: ["完全成本", "现金成本"],
          seriesName: "元 / 公斤",
          suffix: "",
        },
        en: {
          title: "Muyuan: full cost about 11.6, cash cost about 10",
          stance: "In a low-price trough, lose less first",
          summary:
            "In March 2026 Muyuan’s full cost was about RMB 11.6/kg and cash cost about RMB 10/kg. National slaughter share is already around one tenth. In a trough, compare the cost cushion and cash, not slaughter-growth slogans.",
          categories: ["Full cost", "Cash cost"],
          seriesName: "RMB / kg",
          suffix: "",
        },
      },
      {
        id: "cycle",
        released: true,
        layout: "thesis",
        source: "农业农村部产能调控方案；公开存栏与价格第三方估计",
        zh: {
          title: "本轮猪周期有什么新特征",
          stance: "周期未消失，波幅被制度化压缩",
          summary:
            "供给惯性仍在，但能繁母猪目标下调、预警收紧。下行期叠加消费走弱与 PSY 提升——更少母猪就能满足相同供给。",
          points: [
            {
              judge: "去产能在进行",
              contrast: {
                left: "3904万",
                leftLabel: "2026-03 能繁母猪存栏",
                right: "−3.3%",
                rightLabel: "同比",
              },
              anchor: "自 2025 年 7 月起连续多月下降；正常保有量目标调至 3750 万头。",
              so: "赌猪价暴涨的博弈价值下降。",
            },
            {
              judge: "效率抬高供给弹性",
              anchor: "行业平均 PSY 约 23+，高效场约 30——同样出栏需要更少母猪。",
              so: "价格弹性与旧周期不可直接类比。",
            },
            {
              judge: "政策压缩波幅",
              anchor: "长期调母猪、中期调仔猪、短期调肥猪；大型集团备案。",
              so: "成本领先 + 现金流稳健，比博反转更重要。",
            },
          ],
        },
        en: {
          title: "What is new in this hog cycle",
          stance: "The cycle remains; swings are institutionally capped",
          summary:
            "Supply inertia persists, but sow targets were cut and alerts tightened. The downleg meets softer demand and higher PSY—fewer sows can meet the same output.",
          points: [
            {
              judge: "De-stocking is underway",
              contrast: {
                left: "39.04 m",
                leftLabel: "Breeding sows, Mar 2026",
                right: "−3.3%",
                rightLabel: "y/y",
              },
              anchor: "Multi-month decline since Jul 2025; normal inventory target cut to 37.5 m.",
              so: "Betting on a violent price spike is less valuable.",
            },
            {
              judge: "Efficiency raises supply elasticity",
              anchor: "Industry PSY ~23+; efficient farms ~30—same slaughter needs fewer sows.",
              so: "Do not map old-cycle price elasticities one-for-one.",
            },
            {
              judge: "Policy caps the swing",
              anchor: "Long sow / mid piglet / short hog tools; large groups file annual plans.",
              so: "Cost leadership and cash beat gambling the rebound.",
            },
          ],
        },
      },
      {
        id: "share",
        released: true,
        chart: "bar",
        values: [6, 10.83],
        source: "牧原股份公开出栏与全国占比披露（2021→2025）",
        zh: {
          title: "出栏份额为什么还在升",
          stance: "从资本扩张切到效率竞争",
          summary:
            "牧原出栏全国占比从约 6% 升到约 10.8%。2026 年计划出栏与 2025 持平量级，主动放缓增速、练内功。散户退出把份额送给成本领先者。",
          categories: ["2021 占比", "2025 占比"],
          seriesName: "全国出栏份额",
          suffix: "%",
        },
        en: {
          title: "Why slaughter share keeps rising",
          stance: "From capital races to efficiency contests",
          summary:
            "Muyuan’s national slaughter share rose from ~6% to ~10.8%. 2026 planned slaughter is roughly flat with 2025—growth slows on purpose. Exiting backyard farms gift share to cost leaders.",
          categories: ["2021 share", "2025 share"],
          seriesName: "National slaughter share",
          suffix: "%",
        },
      },
      {
        id: "policy",
        released: true,
        layout: "thesis",
        source: "农业农村部《生猪产能综合调控实施方案（2026年修订）》",
        zh: {
          title: "政策：制度化压缩波幅",
          stance: "能繁目标下调，大型集团被备案",
          summary:
            "正常保有量目标 3900→3750 万头；长期调母猪、中期调仔猪、短期调肥猪。头部无序扩产受约束，利好成本领先者的份额质量。",
          points: [
            {
              judge: "目标下调承认现实",
              contrast: {
                left: "3900万",
                leftLabel: "原正常保有量",
                right: "3750万",
                rightLabel: "2026 修订目标",
              },
              anchor: "消费达峰平台 + PSY 提升 + 前期产能偏高。",
              so: "政策站在压缩周期一边。",
            },
            {
              judge: "大企业窗口指导",
              anchor: "能繁 10 万头以上集团年度生产备案。",
              so: "「谁扩得快」不再是唯一竞争维度。",
            },
            {
              judge: "投资含义",
              anchor: "主动+被动去产能叠加，成本与现金流优势企业盈利周期可能拉长。",
              so: "跟踪能繁、仔猪与肥猪三段指标，而不是只看现货猪价。",
            },
          ],
        },
        en: {
          title: "Policy: institutional swing compression",
          stance: "Sow targets cut; large groups must file plans",
          summary:
            "Normal inventory target 39.0→37.5 m; long sow / mid piglet / short hog tools. Disorderly major expansion is constrained—good for cost leaders’ share quality.",
          points: [
            {
              judge: "Lower target admits reality",
              contrast: {
                left: "39.0 m",
                leftLabel: "Prior normal inventory",
                right: "37.5 m",
                rightLabel: "2026 revised target",
              },
              anchor: "Demand plateau + higher PSY + prior overcapacity.",
              so: "Policy stands on the side of compressing the cycle.",
            },
            {
              judge: "Window guidance for giants",
              anchor: "Groups with 100k+ sows file annual production plans.",
              so: "“Who expands fastest” is no longer the only contest.",
            },
            {
              judge: "Portfolio read",
              anchor: "Active + passive de-stocking may lengthen profitable stretches for cost/cash leaders.",
              so: "Track sow, piglet, and hog indicators—not only spot hog prices.",
            },
          ],
        },
      },
    ],
  },
  {
    id: "meituan",
    shelf: "company",
    updated: "2026-08-05",
    beginnerPick: true,
    frame: {
      zh: {
        title: "读美团先抓这三问",
        points: [
          "千亿补贴买到了什么：份额位移大约十个百分点。",
          "减亏斜率是否成立：核心本地与新业务是否同步止血。",
          "Keeta 能不能重开成长估值：香港转正、沙特能否更快。",
        ],
      },
      en: {
        title: "Read Meituan through three questions",
        points: [
          "What did the trillion-scale war buy: about ten points of share shift.",
          "Is loss narrowing real: core local and new businesses both healing.",
          "Can Keeta reopen a growth multiple: Hong Kong profit, Saudi faster.",
        ],
      },
    },
    zh: {
      title: "美团",
      stance: "最坏的利润损伤在过去，份额保卫战还没完全结束",
      blurb: "有的章用饼图，有的用柱图和时间线。先看即时零售份额，再看减亏与 Keeta。",
    },
    en: {
      title: "Meituan",
      stance: "The worst profit damage is behind; the share war is not fully over",
      blurb: "Pie, bars, and a timeline. Start with instant-retail share, then loss narrowing and Keeta.",
    },
    chapters: [
      {
        id: "share",
        chart: "pie",
        released: true,
        values: [50.3, 39.4, 10.3],
        source: "汇丰 2026Q1 即时零售日均单量份额估计；美团港交所业绩公告",
        zh: {
          title: "即时零售：美团大约一半，阿里约四成，京东约一成",
          stance: "补贴买到的是份额位移，不是永久垄断",
          summary:
            "汇丰口径 2026 年一季度日均单量份额约为美团 50.3%、阿里系 39.4%、京东 10.3%。千亿级消耗战只换来大约十个百分点的位移。接下来更要看减亏和到店利润池，而不是只盯外卖口号。",
          categories: ["美团", "阿里系", "京东"],
          seriesName: "日均单量份额",
          suffix: "%",
        },
        en: {
          title: "Instant retail: Meituan about half, Alibaba about two fifths, JD about one tenth",
          stance: "Subsidies bought a share shift, not permanent monopoly",
          summary:
            "HSBC’s 2026Q1 daily-order share estimate is about Meituan 50.3%, Alibaba 39.4%, and JD 10.3%. A roughly RMB 173 bn war moved share by about ten points. What matters next is loss narrowing and the in-store profit pool, not delivery slogans alone.",
          categories: ["Meituan", "Alibaba", "JD"],
          seriesName: "Daily-order share",
          suffix: "%",
        },
      },
      {
        id: "losses",
        released: true,
        chart: "bar",
        values: [-250.4, -64.7],
        source: "美团港交所业绩公告（IFRS 经营利润）",
        zh: {
          title: "亏损收窄到什么程度",
          stance: "2025 全年换份额，2026Q1 出现减亏斜率",
          summary:
            "2025 年 IFRS 经营亏损约 250 亿元；2026Q1 经营亏损约 65 亿元，核心本地单季减亏约 80 亿元量级。销售费用占比从峰值回落，是止血信号。",
          categories: ["2025 全年", "2026Q1"],
          seriesName: "经营利润",
          suffix: " 亿元",
        },
        en: {
          title: "How far losses have narrowed",
          stance: "2025 bought share; 2026Q1 showed a healing slope",
          summary:
            "2025 IFRS operating loss ~RMB 250 bn; 2026Q1 operating loss ~65 bn, with core local improving by ~RMB 80 bn q/q. Selling expense ratio off the peak is the stop-bleed signal.",
          categories: ["FY2025", "2026Q1"],
          seriesName: "Operating profit",
          suffix: " bn RMB",
        },
      },
      {
        id: "keeta",
        released: true,
        layout: "timeline",
        source: "美团管理层沟通与财报确认（Keeta 进度）",
        zh: {
          title: "海外 Keeta 走到哪一步",
          stance: "香港是模板，沙特是放大器，巴西是期权",
          summary:
            "香港约 29 个月做到单月 UE 转正；沙特指引更快转正；巴西只做一城。出海是唯一可能重开成长估值的叙事。",
          timeline: [
            { when: "2023-05", what: "Keeta 上线中国香港" },
            { when: "2024", what: "进入沙特，首个海湾市场" },
            { when: "2025-10", what: "香港单月 UE 转正（约 29 个月），单量当地第一" },
            { when: "2026", what: "巴西圣保罗试点；沙特预期年底单月 UE 转正" },
            { when: "约束", what: "2026 新业务亏损承诺低于 2025 年的约 101 亿元" },
          ],
        },
        en: {
          title: "Where overseas Keeta stands",
          stance: "Hong Kong is the template; Saudi the amplifier; Brazil an option",
          summary:
            "Hong Kong reached monthly UE breakeven in ~29 months; Saudi is guided faster; Brazil is one-city only. Overseas is the narrative that can reopen a growth multiple.",
          timeline: [
            { when: "May 2023", what: "Keeta launches in Hong Kong" },
            { when: "2024", what: "Enters Saudi Arabia, first Gulf market" },
            { when: "Oct 2025", what: "Hong Kong monthly UE positive (~29 months); local order lead" },
            { when: "2026", what: "São Paulo pilot; Saudi guided to monthly UE by year-end" },
            { when: "Constraint", what: "2026 new-business losses guided below ~RMB 101 bn in 2025" },
          ],
        },
      },
      {
        id: "war",
        released: true,
        chart: "bar",
        values: [870, 440, 420],
        source: "汇丰测算：2025Q2–2026Q1 即时零售消耗战亏损分摊",
        zh: {
          title: "千亿战争买了十个百分点",
          stance: "负和博弈；阿里不会退出，但会要效率",
          summary:
            "一年合计约 1730 亿元亏损（阿里约 870、美团约 440、京东约 420），格局只移动约十个百分点。阿里把闪购当电商基石，三年内仍要规模。",
          categories: ["阿里", "美团", "京东"],
          seriesName: "消耗战亏损示意",
          suffix: " 亿元",
        },
        en: {
          title: "A trillion-scale war bought ten points",
          stance: "Negative-sum; Alibaba won’t exit, but will demand efficiency",
          summary:
            "About RMB 173 bn of losses in a year (Alibaba ~870, Meituan ~440, JD ~420) moved share by ~10 points. Alibaba treats flash purchase as e-commerce bedrock and still wants scale within three years.",
          categories: ["Alibaba", "Meituan", "JD"],
          seriesName: "War-loss sketch",
          suffix: " bn RMB",
        },
      },
      {
        id: "douyin",
        released: true,
        layout: "thesis",
        source: "美团深度调研第 4.5 节：抖音到店威胁",
        zh: {
          title: "真正的心腹之患在到店",
          stance: "外卖看阿里；利润池要防抖音",
          summary:
            "即时零售战争消耗的是利润表，到店酒旅才是美团利润池。抖音用内容分配流量，对到店的侵蚀比对配送更致命。",
          points: [
            {
              judge: "外卖对手是阿里",
              anchor: "闪购三年内仍要万亿 GMV 叙事，但已从抢份额转向要 UE。",
              so: "50:40 格局可接受，前提是减亏持续。",
            },
            {
              judge: "到店对手是抖音",
              anchor: "内容平台改写本地生活发现路径，佣金与广告模型不同。",
              so: "守住到店酒旅，比再抠一个外卖点份额更重要。",
            },
            {
              judge: "破局六条里的优先级",
              anchor: "结束份额战 → 修 UE → 零售化 → 守到店 → 出海 → 资本回报。",
              so: "叙事很多，验证指标要少而硬。",
            },
          ],
        },
        en: {
          title: "The real threat is in-store",
          stance: "Delivery faces Alibaba; the profit pool faces Douyin",
          summary:
            "The instant-retail war burns the P&L; in-store and travel are Meituan’s profit pool. Douyin’s content graph hits discovery harder than logistics.",
          points: [
            {
              judge: "Delivery foe: Alibaba",
              anchor: "Flash purchase still wants RMB 1 tn GMV within three years, but pivots from share to UE.",
              so: "A 50:40 split is fine if losses keep narrowing.",
            },
            {
              judge: "In-store foe: Douyin",
              anchor: "Content platforms rewrite local discovery; take-rate and ads differ.",
              so: "Defending in-store/travel beats another delivery share point.",
            },
            {
              judge: "Breakout priorities",
              anchor: "End share war → fix UE → retailize → defend in-store → overseas → capital returns.",
              so: "Many narratives; few hard verification metrics.",
            },
          ],
        },
      },
    ],
  },
  {
    id: "midea",
    shelf: "company",
    updated: "2026-06-30",
    beginnerPick: true,
    frame: {
      zh: {
        title: "读美的与欧洲空调先抓这三问",
        points: [
          "热浪是脉冲，还是渗透率长坡的导火索。",
          "PortaSplit 卖的是免安装定义权，还是一个夏天的爆品。",
          "公司增速会不会爆炸：结构性利好 vs 中高个位数大盘。",
        ],
      },
      en: {
        title: "Read Midea through three questions",
        points: [
          "Are heatwaves a pulse or the fuse for a penetration climb.",
          "Is PortaSplit product-definition power—or one summer’s hit.",
          "Will company growth explode: structural upside vs mid-single-digit bulk.",
        ],
      },
    },
    zh: {
      title: "美的与欧洲空调",
      stance: "热浪是导火索，渗透率和产品定义权才是主线",
      blurb: "渗透率柱、结论卡、出货柱、份额折线、矩阵都用。先看空白市场与安装摩擦，再看 PortaSplit、海外底座与采暖下一张票。",
    },
    en: {
      title: "Midea and European air conditioning",
      stance: "Heatwaves lit the fuse; penetration and product definition are the story",
      blurb: "Penetration bars, thesis cards, shipment bars, share lines, and a matrix—from the blank market and install friction to PortaSplit, the overseas base, and the heating ticket.",
    },
    chapters: [
      {
        id: "heatwave",
        released: true,
        chart: "bar",
        values: [20, 5, 6, 10, 56, 90],
        source: "IEA / WHO / 各国气象与行业公开口径（渗透率口径不一，取常用锚点）",
        zh: {
          title: "欧洲空调渗透率：空白才是故事",
          stance: "热浪是导火索，低渗透才是主线",
          summary:
            "欧洲家庭空调渗透约 20%，约为全球升温最快大陆，却远低于美日约 90%。英德法仍低位，意大利约 56% 已证明「富裕+变热」会补课。2026 初夏 omega block：德法英荷等多国刷新纪录——逼出来的需求，碰上制度性安装摩擦。",
          categories: ["欧洲均", "英国", "德国", "法国", "意大利", "美/日"],
          seriesName: "家庭空调渗透率（约）",
          suffix: "%",
        },
        en: {
          title: "European AC penetration: the blank is the story",
          stance: "Heatwaves are the fuse; low penetration is the plot",
          summary:
            "Roughly 20% of European households have AC—on the fastest-warming continent—versus ~90% in the US/Japan. UK/Germany/France still sit low; Italy ~56% shows wealthy-and-hot markets catch up. The 2026 early-summer omega block reset records across DE/FR/UK/NL and more: forced demand hitting institutional install friction.",
          categories: ["EU avg", "UK", "Germany", "France", "Italy", "US/JP"],
          seriesName: "Household AC penetration (approx.)",
          suffix: "%",
        },
      },
      {
        id: "portasplit",
        released: true,
        layout: "thesis",
        source: "Nikkei / Midea 官网 / heise / TIME Best Inventions 2025；社媒公开转述",
        zh: {
          title: "PortaSplit：破解欧洲安装摩擦",
          stance: "卖的不是凉快，是制度缝隙里的产品定义权",
          summary:
            "窗台外挂、约 10 分钟免专业施工，绕开老建筑禁打孔与动辄超千欧的安装费。官方约 €699–900，黄牛炒到 €1,500–5,000；德国半年破 6 万台，全欧 H1 出货超 20 万台（约等于 2025 全年翻倍）。它还被定位成 DIY 空气源热泵——制冷爆完，采暖叙事已埋线。",
          points: [
            {
              judge: "制度摩擦才是护城河",
              contrast: {
                left: "~10 分钟",
                leftLabel: "免专业施工",
                right: ">€1,000",
                rightLabel: "传统分体安装常超",
              },
              anchor: "HOA 审批、立面保护、噪声规范——单管移动机又有负压缺陷。PortaSplit 切的是这条缝。",
              so: "可持续的是产品定义，不是一个夏天的脉冲。",
            },
            {
              judge: "现象级已经兑现",
              contrast: {
                left: ">20 万台",
                leftLabel: "2026H1 对欧出货",
                right: "≈2×",
                rightLabel: "相对 2025 全年",
              },
              anchor: "德国半年 >6 万；二级市场溢价数倍；库存追踪站与专版社区自发出现。",
              so: "先当爆品验证需求，再当份额与品牌势能的证据。",
            },
            {
              judge: "下一关是制冷剂合规",
              contrast: {
                left: "R32",
                leftLabel: "现行机型（GWP 675）",
                right: "R290",
                rightLabel: "目标 2027 夏入欧",
              },
              anchor: "F-Gas：2026 年底前入欧的 R32 仍可继续售完；2027 要靠丙烷版续命。",
              so: "爆品能否跨法规周期，比再热一个夏天更关键。",
            },
          ],
        },
        en: {
          title: "PortaSplit: cracking Europe’s install friction",
          stance: "Not cool air—product definition inside institutional gaps",
          summary:
            "Window-hung, ~10-minute DIY install bypasses facade bans and installs that often top €1,000. List ~€699–900; secondary €1,500–5,000. Germany >60k in H1; Europe >200k shipped H1’26—about 2× full-year 2025. Also framed as a DIY air-to-air heat pump: cooling spike, heating story already seeded.",
          points: [
            {
              judge: "Friction is the moat",
              contrast: {
                left: "~10 min",
                leftLabel: "No pro install",
                right: ">€1,000",
                rightLabel: "Typical split install",
              },
              anchor: "HOA approvals, facade rules, noise caps—and single-hose portables suffer negative pressure. PortaSplit cuts that seam.",
              so: "Sustainable edge is product definition, not one summer’s pulse.",
            },
            {
              judge: "Phenomenon already cashed",
              contrast: {
                left: ">200k",
                leftLabel: "H1’26 EU shipments",
                right: "~2×",
                rightLabel: "vs full-year 2025",
              },
              anchor: "Germany >60k in half a year; multi-fold secondary premiums; stock trackers and fan forums appeared organically.",
              so: "Treat it first as demand proof, then as share and brand evidence.",
            },
            {
              judge: "Next gate is refrigerant law",
              contrast: {
                left: "R32",
                leftLabel: "Current (GWP 675)",
                right: "R290",
                rightLabel: "Target summer 2027 EU",
              },
              anchor: "F-Gas: R32 units placed by end-2026 can still sell through; 2027 needs propane to stay legal for new introductions.",
              so: "Surviving the regulation cycle matters more than another hot summer.",
            },
          ],
        },
      },
      {
        id: "pulse",
        released: true,
        chart: "bar",
        values: [70, 100, 43, 70],
        source: "海关公开统计；美的/央视等公开出货与销售报道；产业在线同类口径",
        zh: {
          title: "2026H1 脉冲：数字已经落地",
          stance: "行业在加速，美的斜率更陡",
          summary:
            "美的西欧空调销售额 H1 同比 +70%+；PortaSplit 对欧出货约翻倍；中国对欧盟空调出口额约 37.6 亿美元（+43.2%），免安装移动机出口约 +70%。Joybuy 等渠道出现周级数十倍跳升；法国甚至紧急采购医用/养老机——需求侧不是故事，是海关与渠道数字。",
          categories: ["美的西欧空调", "PortaSplit 出货", "中→欧空调出口额", "免安装出口"],
          seriesName: "同比增速（约）",
          suffix: "%",
        },
        en: {
          title: "H1’26 pulse: the numbers already landed",
          stance: "The industry accelerated; Midea’s slope was steeper",
          summary:
            "Midea Western Europe AC sales +70%+ YoY in H1; PortaSplit EU shipments roughly doubled; China→EU AC exports ~$3.76 bn (+43.2%), install-free mobiles ~+70%. Channels like Joybuy saw week-scale multi-ten× jumps; France even emergency-ordered medical/care units—demand is customs and channel data, not narrative.",
          categories: ["Midea WE AC", "PortaSplit ship", "CN→EU AC $", "Install-free"],
          seriesName: "Approx. YoY growth",
          suffix: "%",
        },
      },
      {
        id: "europe",
        released: true,
        chart: "line",
        values: [27, 41],
        source: "海关与行业公开统计；Euromonitor：海尔+格力+美的合计约 32% 销量份额",
        zh: {
          title: "中国品牌欧洲空调市占：27% → 41%",
          stance: "短脉冲之外，份额在换成叙事",
          summary:
            "中国品牌欧洲空调市占从 2023 约 27% 升至 2026 约 41%，首次成为第一大供应来源。Euromonitor 更保守口径：海尔+格力+美的合计约 32% 销量份额——即便打折，中国货源已是主供应。叙事从「便宜」转向「谁定义免安装产品」。",
          categories: ["2023", "2026"],
          seriesName: "中国品牌欧洲空调市占",
          suffix: "%",
        },
        en: {
          title: "Chinese brands’ European AC share: 27% → 41%",
          stance: "Beyond the heat pulse, share is rewriting the story",
          summary:
            "Chinese brands’ European AC share rose from ~27% in 2023 to ~41% in 2026—largest supply source. Euromonitor’s tighter cut: Haier+Gree+Midea ~32% by volume—even discounted, China is the main pipe. The story shifts from cheap to who defines install-free products.",
          categories: ["2023", "2026"],
          seriesName: "Chinese brands’ European AC share",
          suffix: "%",
        },
      },
      {
        id: "magnitude",
        released: true,
        layout: "compare",
        source: "花旗等机构公开转述；美的集团 2025 年报营收口径",
        zh: {
          title: "量级：惊喜，不是改写大盘",
          stance: "西欧 ToC HVAC 是正面惊喜，不是颠覆变量",
          summary:
            "空调内外销在美的盘子里可观，但单一「西欧 ToC 暖通」撬不动 4585 亿营收的增速台阶。花旗看 Q2 欧洲 ToC HVAC 同比 +20%+——毛利率与品牌势能改善更重要。真正被验证的是 OBM + 本地化产研销。",
          compare: {
            left: {
              name: "已兑现的脉冲",
              lines: [
                "西欧空调 H1 销售额 +70%+",
                "PortaSplit 出货翻倍级",
                "A/H 股价瞬时反应（如 6/29）",
              ],
            },
            right: {
              name: "对公司大盘的含义",
              lines: [
                "一致预期仍是中高个位数营收增速",
                "结构性提质 > 颠覆性重估",
                "验证出海战略有效，而非改增速公式",
              ],
            },
          },
        },
        en: {
          title: "Magnitude: a beat, not a group rewrite",
          stance: "Western Europe ToC HVAC is a positive surprise, not a regime change",
          summary:
            "AC matters inside Midea, but one Western Europe ToC HVAC pocket cannot re-rate a ~RMB 459 bn revenue base. Citi framed Q2 Europe ToC HVAC +20%+ YoY—mix and brand matter more. What gets validated is OBM + localized R&D/make/sell.",
          compare: {
            left: {
              name: "Pulse already cashed",
              lines: [
                "WE AC H1 sales +70%+",
                "PortaSplit shipments ~doubled",
                "A/H price snap (e.g. 29 Jun)",
              ],
            },
            right: {
              name: "What it means for the group",
              lines: [
                "Consensus still mid/high single-digit revenue",
                "Quality mix > regime re-rate",
                "Validates outbound strategy—not a new growth formula",
              ],
            },
          },
        },
      },
      {
        id: "overseas",
        released: true,
        chart: "bar",
        values: [1959, 4585, 45],
        source: "美的集团 2025 年报；Arbonia 交割公告（企业价值约 7.6 亿欧元，2025-02）",
        zh: {
          title: "海外底座：OBM + 欧洲第二主场",
          stance: "出海已是第二增长曲线，欧洲在加深本地化",
          summary:
            "2025 海外收入约 1959 亿（+15.9%），占总营收约 4585 亿的四成出头；OBM 占海外智能家居收入已超 45%，自营覆盖 27→50 国。欧洲侧：收购 TEKA 推进 In Europe, for Europe；约 7.6 亿欧元拿下 Arbonia Climate，与 Clivet 组成 MBT Climate——制冷爆完，抢采暖/热泵下一张票。",
          categories: ["海外收入", "总营收", "OBM 占比"],
          seriesName: "亿元 / %",
          suffix: "",
        },
        en: {
          title: "Overseas base: OBM + Europe as second home",
          stance: "Outbound is already a second curve; Europe is deepening localization",
          summary:
            "2025 overseas ~RMB 196 bn (+15.9%) vs group ~RMB 459 bn—low-40s%. OBM >45% of overseas smart-home revenue; self-run coverage 27→50 countries. Europe: TEKA for In Europe, for Europe; ~€760 m EV for Arbonia Climate, paired with Clivet into MBT Climate—after the cooling spike, bid for the heating/heat-pump ticket.",
          categories: ["Overseas", "Group total", "OBM share"],
          seriesName: "RMB bn / %",
          suffix: "",
        },
      },
      {
        id: "outlook",
        released: true,
        layout: "thesis",
        source: "IEA / 行业规模预测；花旗等机构一致预期（公开转述）",
        zh: {
          title: "渗透率上升还能走多久",
          stance: "欧洲是多年上升周期，公司层面仍是稳健个位数",
          summary:
            "欧洲空调市场约 2025 $265 亿 → 2034 $464 亿，CAGR ~6.4%；IEA：欧盟保有量向 2050 或达 2.75 亿台（较 2019 翻倍以上）。美的受益，但一致预期 2026–2028 营收仍是中高个位数。",
          points: [
            {
              judge: "蛋糕在变大",
              contrast: {
                left: "$265 亿",
                leftLabel: "欧洲空调市场 2025",
                right: "≈6.4%",
                rightLabel: "至 2034 CAGR",
              },
              anchor: "极端高温频率上升，渗透率进入结构性补课——花旗定调多年 up-cycle。",
              so: "长坡厚雪，不是一个夏天的故事。",
            },
            {
              judge: "公司增速要打折看",
              contrast: {
                left: "~¥4,830 亿",
                leftLabel: "2026E 营收（约）",
                right: "中高个位数",
                rightLabel: "一致预期增速",
              },
              anchor: "欧洲 ToC HVAC 是正面惊喜；大盘仍由智能家居 + ToB + 全球化共同支撑。",
              so: "结构性提质，不是颠覆性变量。",
            },
            {
              judge: "下一张票在采暖",
              anchor: "Arbonia / MBT Climate + 欧盟热泵脱碳：制冷与供暖一体。PortaSplit 的 DIY 热泵叙事与此同向。",
              so: "制冷爆发之后，看能否守住采暖份额。",
            },
          ],
        },
        en: {
          title: "How long the penetration climb lasts",
          stance: "Europe is a multi-year upcycle; company growth stays mid-single digits",
          summary:
            "European AC market ~$265 bn (2025) → $464 bn (2034), CAGR ~6.4%. IEA: EU stock toward ~275 m units by 2050 (more than double vs 2019). Midea benefits, but consensus 2026–2028 revenue stays mid/high single digits.",
          points: [
            {
              judge: "The cake is still growing",
              contrast: {
                left: "$265 bn",
                leftLabel: "European AC market 2025",
                right: "~6.4%",
                rightLabel: "CAGR to 2034",
              },
              anchor: "More frequent extremes pull penetration into a structural catch-up—Citi’s multi-year up-cycle frame.",
              so: "Long slope—not one summer.",
            },
            {
              judge: "Discount company growth",
              contrast: {
                left: "~¥483 bn",
                leftLabel: "2026E revenue (approx.)",
                right: "Mid/high SD",
                rightLabel: "Consensus growth",
              },
              anchor: "Europe ToC HVAC is a beat; the group still rests on smart home + ToB + globalization.",
              so: "Quality mix shift, not a group rewrite.",
            },
            {
              judge: "Next ticket is heating",
              anchor: "Arbonia / MBT Climate + EU heat-pump decarbonization: cooling and heating fuse. PortaSplit’s DIY heat-pump frame points the same way.",
              so: "After the cooling spike, watch whether heating share sticks.",
            },
          ],
        },
      },
      {
        id: "ranking",
        released: true,
        layout: "matrix",
        source: "欧洲高温与美的家电分析报告 §六；Euromonitor / 公开渠道销售报道",
        zh: {
          title: "欧洲空调战：受益排序",
          stance: "美的最大，海尔次之，格力海外敞口小",
          summary:
            "中国品牌欧洲空调市占 27%→41%。本轮比的是免安装产品定义权 + OBM + 采暖布局，不是单纯出口量。TCL/海信跟进便携机；大金等在位者守高端与热泵，但受性价比冲击。",
          matrix: {
            headers: ["厂商", "欧洲空调敞口", "本轮受益"],
            rows: [
              { label: "美的", cells: ["PortaSplit + Arbonia + OBM", "最高"] },
              { label: "海尔智家", cells: ["欧洲平台大；德国家用空调份额报道约 22%", "高"] },
              { label: "TCL / 海信", cells: ["便携机跟进，西欧部分市场售罄", "中高"] },
              { label: "格力", cells: ["海外约 15%，欧洲自有品牌弱", "较低"] },
              { label: "大金等在位者", cells: ["高端/热泵在位，受性价比冲击", "中"] },
            ],
          },
        },
        en: {
          title: "European AC war: who benefits",
          stance: "Midea most, Haier next, Gree thin overseas",
          summary:
            "Chinese brands’ EU AC share 27%→41%. This round is install-free product definition + OBM + heating footprint—not export tonnes alone. TCL/Hisense chase portables; Daikin & peers hold premium/heat pumps under value shock.",
          matrix: {
            headers: ["Firm", "EU AC exposure", "This round"],
            rows: [
              { label: "Midea", cells: ["PortaSplit + Arbonia + OBM", "Highest"] },
              { label: "Haier", cells: ["Large EU platform; ~22% DE residential AC reported", "High"] },
              { label: "TCL / Hisense", cells: ["Portables follow; sell-outs in parts of WE", "Mid-high"] },
              { label: "Gree", cells: ["~15% overseas; weak EU OBM", "Lower"] },
              { label: "Daikin & incumbents", cells: ["Premium/heat-pump seats; value shock", "Mid"] },
            ],
          },
        },
      },
      {
        id: "risks",
        released: true,
        layout: "thesis",
        source: "EU F-Gas / 贸易救济公开讨论；行业与机构风险提示",
        zh: {
          title: "份额守得住吗：五条变量",
          stance: "爆品验证需求，法规与周期决定能否留下",
          summary:
            "脉冲兑现之后，真正的题是：渗透率补课里，中国品牌能否把 41% 的供应叙事做成可防守的 OBM 份额。五条变量决定答案。",
          points: [
            {
              judge: "F-Gas / 制冷剂换代",
              anchor: "R32 入欧窗口收到 2026 年底；R290 PortaSplit 目标 2027 夏。断档或涨价会伤爆品连续性。",
              so: "先看合规节奏，再看下一个夏天的出货。",
            },
            {
              judge: "贸易救济与关税",
              anchor: "份额跃升会引来欧盟救济讨论；本地化制造与 TEKA/Arbonia 是对冲，不是免罪金牌。",
              so: "OBM + 在欧产能比纯出口更抗压。",
            },
            {
              judge: "高温脉冲退潮",
              anchor: "一个凉夏会压渠道库存与黄牛溢价；渗透率长坡仍在，但节奏会抖。",
              so: "区分天气贝塔与渗透率阿尔法。",
            },
            {
              judge: "电网与电价",
              anchor: "高电价与电网约束可能抑制使用强度，甚至触发政策摩擦。",
              so: "能效与热泵叙事比纯制冷更重要。",
            },
            {
              judge: "在位者反击",
              anchor: "大金/BSH 等守高端与安装服务网络；中国品牌要用定义权换服务与品牌信任。",
              so: "份额胜负在售后与品牌，不只在出货周。",
            },
          ],
        },
        en: {
          title: "Can share stick: five variables",
          stance: "Hits prove demand; rules and cycles decide what remains",
          summary:
            "After the pulse, the real question is whether Chinese brands turn a 41% supply story into defensible OBM share inside the penetration climb. Five variables decide.",
          points: [
            {
              judge: "F-Gas / refrigerant swap",
              anchor: "R32 placement window closes end-2026; R290 PortaSplit targets summer 2027. Gaps or price jumps break hit continuity.",
              so: "Watch compliance cadence before the next summer’s shipments.",
            },
            {
              judge: "Trade remedies & tariffs",
              anchor: "Share jumps invite EU remedy talk; localized make plus TEKA/Arbonia hedges—doesn’t immunize.",
              so: "OBM + in-Europe capacity beats pure export under stress.",
            },
            {
              judge: "Heat pulse fades",
              anchor: "A cool summer hits channel stock and scalp premiums; the penetration slope remains, but the beat wobbles.",
              so: "Separate weather beta from penetration alpha.",
            },
            {
              judge: "Grid & power prices",
              anchor: "High tariffs and grid constraints can suppress usage intensity—or spark policy friction.",
              so: "Efficiency and heat-pump framing matter more than raw cooling.",
            },
            {
              judge: "Incumbent pushback",
              anchor: "Daikin/BSH hold premium and service networks; Chinese brands must trade definition rights for service and trust.",
              so: "Share is won in aftersales and brand, not only shipping weeks.",
            },
          ],
        },
      },
      {
        id: "verdict",
        released: true,
        layout: "thesis",
        source: "欧洲高温与美的家电分析报告 §七；公开年报与机构一致预期",
        zh: {
          title: "一页结论",
          stance: "导火索已响，长坡刚刚开始",
          summary:
            "用四句话收束全书：事件、赢家、增速、格局。后面再翻任何一章，都应对回这四条。",
          points: [
            {
              judge: "热浪是导火索，不是故事本身",
              contrast: {
                left: "~20%",
                leftLabel: "欧洲家庭空调渗透",
                right: "~90%",
                rightLabel: "美/日对照",
              },
              anchor: "真正驱动是渗透率结构性补课 + 免安装产品创新破解安装摩擦。",
              so: "读事件，先读空白市场。",
            },
            {
              judge: "美的是本轮最大赢家",
              anchor: "H1 西欧空调 +70%、PortaSplit 翻倍；中期叠 OBM 品牌化 + Arbonia 采暖；机构常列中国家电首选。",
              so: "短期看爆品，中期看第二主场是否做实。",
            },
            {
              judge: "增长是稳健提质，不是爆发",
              contrast: {
                left: "中高个位数",
                leftLabel: "2026–2028E 营收增速",
                right: "有限占比",
                rightLabel: "西欧 ToC HVAC / 集团",
              },
              anchor: "欧洲空调是高确定性增量，但撬不动整个增速公式。",
              so: "把惊喜记在质量账，不要记成颠覆账。",
            },
            {
              judge: "格局：中国三强领跑，欧洲成主战场",
              anchor: "美的（营收/产品定义）、海尔（销量/平台）受益最大；格力海外敞口小相对滞后。",
              so: "往后看份额能否守住，关键变量在法规、关税与采暖。",
            },
          ],
        },
        en: {
          title: "One-page verdict",
          stance: "The fuse has lit; the long slope is just starting",
          summary:
            "Close the book in four lines: event, winner, growth, structure. Every later chapter should map back here.",
          points: [
            {
              judge: "Heatwaves are the fuse, not the story",
              contrast: {
                left: "~20%",
                leftLabel: "EU household AC",
                right: "~90%",
                rightLabel: "US/JP reference",
              },
              anchor: "The real drivers are structural penetration catch-up plus install-free product innovation against friction.",
              so: "Read the blank market before the weather.",
            },
            {
              judge: "Midea is the round’s biggest winner",
              anchor: "H1 WE AC +70%, PortaSplit doubled; medium term stacks OBM branding + Arbonia heating; houses often rank it China appliances #1.",
              so: "Near term watch the hit; medium term watch whether the second home sticks.",
            },
            {
              judge: "Growth is steady quality, not an explosion",
              contrast: {
                left: "Mid/high SD",
                leftLabel: "2026–2028E revenue growth",
                right: "Limited share",
                rightLabel: "WE ToC HVAC / group",
              },
              anchor: "European AC is high-certainty incremental—not enough to rewrite group growth math.",
              so: "Book the beat as quality, not as a regime change.",
            },
            {
              judge: "Structure: China big-3 lead; Europe is the main field",
              anchor: "Midea (revenue/definition) and Haier (volume/platform) gain most; Gree lags on thin overseas.",
              so: "Whether share sticks turns on regulation, tariffs, and heating.",
            },
          ],
        },
      },
    ],
  },
  {
    id: "anthropic",
    shelf: "company",
    updated: "2026-12-01",
    frame: {
      zh: {
        title: "读 Anthropic（Claude 母公司）先抓这三问",
        points: [
          "它凭什么在 B 端反超 OpenAI——是模型更强，还是选对了代码与企业战场，会计口径里又藏了多少水分。",
          "1.39 万亿基础市值（全稀释 1.5–1.9 万亿）背后，85.5% 推理毛利率与 9,000 亿美元保底算力账单哪个才是真相。",
          "12 月 15 日阶梯解禁、开源价格战与 26% 内部研发自动化，未来四个季度该盯紧哪几根指针。",
        ],
      },
      en: {
        title: "Read Anthropic (Claude) through three questions",
        points: [
          "How it overtook OpenAI in enterprise—better models, coding focus, or how much sits in gross-vs-net accounting.",
          "Behind a $1.39T basic ($1.5–1.9T diluted) market cap: 85.5% inference margin versus $900B in take-or-pay compute bills.",
          "With staggered lock-ups starting Dec 15, open-weight price pressure, and 26% AI-led R&D—which gauges matter next.",
        ],
      },
    },
    zh: {
      title: "Anthropic（Claude）深度调研",
      stance: "不做流量最大的聊天框，只做企业最离不开的「AI 发动机」",
      blurb: "拆解 Claude 母公司从 7 人出走到纳斯达克史上最大科技 IPO 的全貌：起源文化、代码壁垒、反超 OpenAI 真相、产业链冲击、万亿市值算术与 9,000 亿算力豪赌。",
    },
    en: {
      title: "Anthropic (Claude) deep dive",
      stance: "Not the busiest consumer chatbox—the industrial AI engine enterprises cannot switch off",
      blurb: "From seven ex-OpenAI founders to the largest tech IPO on Nasdaq: culture, coding moat, enterprise lead over OpenAI, SaaS disruption, S-1 math, and a $900B compute bet.",
    },
    chapters: [
      {
        id: "growth",
        released: true,
        chart: "line",
        values: [0.04, 0.39, 4.59, 33.24],
        source: "Anthropic SEC Form S-1/A（2026 年 10–11 月，实现营收按 GAAP 经审计/审阅口径）",
        zh: {
          title: "增长曲线：不到三年放大 800 倍",
          stance: "消费级聊天赚注意力，企业写代码跑流程赚真金白银",
          summary:
            "如果把大模型比作一座城市，OpenAI 像市中心热闹的免费大游乐园，Anthropic 则像埋在写字楼地下的「工业电网」——只要企业开工写代码、跑流程，电表就 24 小时飞转。招股书显示其营收从 2023 年 0.41 亿美元跃升至 2026 前 9 月 332.4 亿美元（同比 +1,206%），10 月底 ARR 破 810 亿美元，老客户 NRR 约 900%（一年后平均多花 9 倍）。",
          categories: ["2023", "2024", "2025", "26 9M"],
          seriesName: "实现营收（十亿美元，GAAP）",
          suffix: "B",
        },
        en: {
          title: "The revenue curve: 800× in under three years",
          stance: "Consumer chat wins attention; enterprise coding and workflows capture real budgets",
          summary:
            "Think of OpenAI as a crowded downtown theme park and Anthropic as the industrial power grid beneath the office towers—every coding shift spins its meter. Realized GAAP revenue jumped from $0.04B in 2023 to $33.24B in the first nine months of 2026 (+1,206% YoY), with late-October ARR past $81B and ~900% NRR (existing clients spending roughly 9× a year later).",
          categories: ["2023", "2024", "2025", "9M’26"],
          seriesName: "Realized GAAP revenue ($B)",
          suffix: "B",
        },
      },
      {
        id: "origin",
        released: true,
        layout: "timeline",
        source: "Anthropic S-1 招股书、官方模型发布档案与纳斯达克上市公告（截至 2026-11-19）",
        zh: {
          title: "起源与五年路：从 7 人出走到纳斯达克",
          stance: "创始 7 位科学家全员在岗，零内耗跑完五年上市路",
          summary:
            "2019 年微软入股 OpenAI 后，时任研究副总裁 Dario Amodei 等骨干因不满商业抢跑压过安全节奏，于 2021 年 1 月集体出走创立公益公司（PBC）Anthropic。与硅谷常见草台搭档不同，创始 7 人（Dario 与 Daniela 兄妹、Jared Kaplan、Chris Olah、Tom Brown、Sam McCandlish、Jack Clark）清一色为科学家与底层架构师，且截至上市全员仍在核心岗位。",
          timeline: [
            { when: "2021.01", what: "7 位前 OpenAI 核心研究者创立 Anthropic，注册为公益公司（PBC），奠定安全与商业并重的法律外壳。" },
            { when: "2022–2023", what: "发表《宪法 AI》论文，设立独立长期利益信托（LTBT）与负责任缩放政策（RSP），获亚马逊、谷歌首批数十亿美元投资。" },
            { when: "2024.06–11", what: "发布 Claude 3.5 Sonnet 首次在编程实用性上击穿 GPT-4 防线；推出 Computer Use 并开源 MCP 协议。" },
            { when: "2025 全年", what: "发布 Claude 3.7 / 4 / 4.5；终端编程代理 Claude Code 商用并于年底破 10 亿美元 ARR，全年营收飙至 45.85 亿美元。" },
            { when: "2026.02–09", what: "G/H 轮估值从 3,800 亿跳至 9,650 亿美元；推 Claude Cowork；硬刚五角大楼；5.5 代全线降本 ~40%；15 亿美元和解版权案。" },
            { when: "2026.11.19", what: "发布旗舰 Fable / Mythos 5.2；登陆纳斯达克（代码 ANT），发行价 83 美元，IPO 募 813 亿（含基石私募共 1,073 亿美元）。" },
          ],
        },
        en: {
          title: "Origin and five-year arc: 7 founders to Nasdaq",
          stance: "All seven scientist-founders stayed onboard from day one through the IPO",
          summary:
            "After Microsoft invested in OpenAI in 2019, research VP Dario Amodei and six peers split over commercialization outpacing safety, founding Anthropic as a Public Benefit Corporation in January 2021. Unlike typical Silicon Valley teams, all seven co-founders (Dario & Daniela Amodei, Jared Kaplan, Chris Olah, Tom Brown, Sam McCandlish, Jack Clark) are core scientists or architects—and all seven remained in key roles through the November 2026 listing.",
          timeline: [
            { when: "Jan 2021", what: "Seven ex-OpenAI researchers launch Anthropic as a Public Benefit Corporation (PBC) to pair safety governance with frontier research." },
            { when: "2022–2023", what: "Publishes Constitutional AI, creates the Long-Term Benefit Trust (LTBT) and RSP, and secures initial multibillion backing from Amazon and Google." },
            { when: "Jun–Nov 2024", what: "Claude 3.5 Sonnet breaks GPT-4’s lead in real-world coding; launches Computer Use and open-sources MCP." },
            { when: "FY 2025", what: "Ships Claude 3.7, 4, and 4.5; Claude Code goes GA and tops $1B ARR by year-end; full-year GAAP revenue hits $4.59B." },
            { when: "Feb–Sep 2026", what: "Private valuation jumps from $380B (Series G) to $965B (Series H); launches Cowork; clashes with the Pentagon; 5.5 models cut costs ~40%." },
            { when: "19 Nov 2026", what: "Releases Fable / Mythos 5.2 and debuts on Nasdaq (ANT) at $83/share, raising $81.3B ($107.3B with concurrent private placements)." },
          ],
        },
      },
      {
        id: "culture",
        released: true,
        layout: "compare",
        source: "SEC S-1 招股书、Observer / Business Insider、AP News 与哥伦比亚特区上诉法院裁决（2026-09）",
        zh: {
          title: "文化、人效与大考：660 万/人与五角大楼冲突",
          stance: "大原则上有骨气，但上市后已不再是 50 人的安全修道院",
          summary:
            "Anthropic 精准引入 Instagram 联合创始人 Mike Krieger（2026 转任 Anthropic Labs 联席负责人）、CFO Krishna Rao 与原 OpenAI 对齐领袖 Jan Leike。5,300–6,000 人撑起超 660 万美元 TTM 人均创收（高于英伟达 ~510 万、Meta ~250 万），2 年核心留存 ~80%。2026 年它同时承受来自五角大楼与安全界内部的双向拷问。",
          compare: {
            left: {
              name: "科研底色与硬红线",
              lines: [
                "使命优先、低自我文化：拒绝跟进 Meta 4 年 1–3 亿美元纯现金挖角，2 年核心留存 ~80%",
                "超高人效杠杆：S-1 经审计 TTM 人均营收超 660 万美元，靠内部用 Claude 写代码 + 云渠道省人力",
                "硬刚五角大楼：拒绝放开「国内大规模监控」与「无人类介入全自主武器」，证明底线不是公关口号",
              ],
            },
            right: {
              name: "万亿上市后的双向压力",
              lines: [
                "2026.03 遭美防长定性为「供应链风险」，9 月上诉法院 2–1 支持国防部，军方切向 OpenAI 与 Gemini",
                "员工一年多翻倍至 5,300–6,000 人，内部从早期学术修道院转向高压商业组织",
                "IPO 前 S-1 调整 RSP 自动化研发阈值口径，引发安全中心（CAIS）与部分前员工公开抗议",
              ],
            },
          },
        },
        en: {
          title: "Culture, leverage & stress tests: $6.6M/head vs the Pentagon",
          stance: "Real spine on red lines, yet no longer a 50-person safety monastery",
          summary:
            "Anthropic bolstered its seven founders with Instagram co-founder Mike Krieger (co-leading Anthropic Labs), CFO Krishna Rao, and ex-OpenAI alignment lead Jan Leike. Roughly 5,300–6,000 staff generate >$6.6M TTM revenue per employee (ahead of Nvidia ~$5.1M and Meta ~$2.5M) with ~80% two-year retention—while 2026 brought brutal pressure from both Washington and safety purists.",
          compare: {
            left: {
              name: "Research ethos & hard red lines",
              lines: [
                "Mission-first culture: refused Meta’s $100M–$300M cash raids and kept ~80% two-year core retention",
                "Extreme leverage: >$6.6M TTM revenue/employee via heavy internal Claude use and cloud marketplace reach",
                "Pentagon red lines: refused domestic mass surveillance and fully autonomous weapons despite losing DoD contracts",
              ],
            },
            right: {
              name: "Post-IPO dual-sided strain",
              lines: [
                "Labeled a ‘supply-chain risk’ in Mar 2026; D.C. Circuit upheld DoD 2–1 in Sep, moving military workloads to OpenAI & Gemini",
                "Headcount scaled rapidly from ~2,300 to ~5,300–6,000, testing early low-ego academic norms",
                "S-1 revision to RSP automated R&D thresholds triggered public pushback from CAIS and former safety staff",
              ],
            },
          },
        },
      },
      {
        id: "coding",
        released: true,
        layout: "thesis",
        source: "Anthropic 官方定价文档、R&D Automation Index（2026-08）与 SWE-bench 公开追踪",
        zh: {
          title: "写代码为什么手感最好：RLVR、20 倍乘数与四档定价",
          stance: "不是只会补全语法的实习生，而是会自己跑测试修 Bug 的架构师",
          summary:
            "编程占企业大模型支出过半，结果黑白分明、付费意愿最强。Anthropic 通过 RLVR（用真实编译器和单元测试当裁判）与工程性格训练，加上全系 100 万 Token 上下文，让 Claude Code 成为重度算力引擎——并已反过来加速 Anthropic 自己研发下一代 AI。",
          points: [
            {
              judge: "代码场景带来 20 倍 Token 消费乘数",
              contrast: {
                left: "20×",
                leftLabel: "Claude Code 头部企业用户",
                right: "1×",
                rightLabel: "普通企业对话用户",
              },
              anchor: "普通聊天像「问路人一句话」；Claude Code 像雇全职工程师读全库、改多文件、自己跑测试修错。2026 年初 Claude Code 破 25 亿美元 ARR（S-1 未单拆年底独立额，但超半数企业客同时用 API 与应用层）。",
              so: "抓住了企业 AI 时代单客价值最高、最难替换的刚需入口。",
            },
            {
              judge: "四档定价阶梯 + 终结「包月自助餐」",
              contrast: {
                left: "$0.10",
                leftLabel: "Haiku 5.5 输入/百万 Token",
                right: "$8",
                rightLabel: "Fable 5.2 旗舰输入（80×）",
              },
              anchor: "2026 年底形成 Haiku 5.5（$0.10/$0.50）→ Sonnet 5.5（$2/$10）→ Opus 5.5（$4/$20，降本 ~40%）→ Fable 5.2（$8/$40）完整梯队；个人端分 Pro/Max/Ultra 配 5 小时滚动限额防刷爆成本。",
              so: "用分层定价守住单位经济，并倒逼全开发生态进入按量计费时代。",
            },
            {
              judge: "隐形加速器：AI 自己研发下一代 AI",
              contrast: {
                left: "<1%",
                leftLabel: "2026.02 内部研发主导占比",
                right: "26%",
                rightLabel: "2026.08 端到端主导（AL4）",
              },
              anchor: "内部平台同时跑着约 30,000 个并发 Agent，核心代码库 80%–90% 合并代码由 Claude 编写或协作完成。",
              so: "这既是甩开对手的终极看多期权，也解释了为何内部自耗算力激增。",
            },
          ],
        },
        en: {
          title: "Why Claude feels best for coding: RLVR, 20× tokens & four tiers",
          stance: "Not an intern repeating textbook syntax—an architect who runs tests and fixes bugs",
          summary:
            "Software engineering makes up over half of enterprise LLM spend because outputs compile or fail objectively. Pairing RLVR (real compilers and unit tests as judges) with crisp character training and 1M context turned Claude Code into a token multiplier—and now accelerates Anthropic’s own R&D.",
          points: [
            {
              judge: "Coding creates a 20× token multiplier",
              contrast: {
                left: "20×",
                leftLabel: "Top Claude Code enterprise users",
                right: "1×",
                rightLabel: "Standard enterprise chat",
              },
              anchor: "Chat is like asking a stranger for directions; Claude Code acts like a full-time engineer reading repos, editing files, and debugging tests. It passed $2.5B ARR in early 2026 (the S-1 does not break out year-end standalone ARR, though >50% of enterprise clients use both API and app tools).",
              so: "Anthropic captured the highest-budget, stickiest wedge in enterprise AI.",
            },
            {
              judge: "Four-tier pricing & the end of flat-rate buffets",
              contrast: {
                left: "$0.10",
                leftLabel: "Haiku 5.5 input / MTok",
                right: "$8",
                rightLabel: "Fable 5.2 input (80×)",
              },
              anchor: "Late-2026 lineup spans Haiku 5.5 ($0.10/$0.50) → Sonnet 5.5 ($2/$10) → Opus 5.5 ($4/$20, ~40% cheaper) → Fable 5.2 ($8/$40); Pro/Max/Ultra subscriptions use rolling 5-hour caps to prevent heavy-agent margin blowups.",
              so: "Protects unit economics and pushed the entire developer market to metered billing.",
            },
            {
              judge: "Hidden engine: AI building next-gen AI",
              contrast: {
                left: "<1%",
                leftLabel: "Feb 2026 internal R&D led",
                right: "26%",
                rightLabel: "Aug 2026 end-to-end (AL4)",
              },
              anchor: "Roughly 30,000 concurrent internal agents run across Anthropic, authoring or co-authoring 80%–90% of merged code in key repositories.",
              so: "This is the ultimate bull option for widening the tech lead—and a major driver of internal compute use.",
            },
          ],
        },
      },
      {
        id: "moats",
        released: true,
        layout: "thesis",
        source: "SEC S-1 招股书、Linux 基金会 Agentic AI Foundation 与 AWS Project Rainier 公告（2026）",
        zh: {
          title: "四张护城河与一面镜子：协议、安全、治理、四芯片",
          stance: "跑分领先只管三个月，真正难抄的是协议、治理与跨芯片底座",
          summary:
            "Anthropic 用四道结构性壁垒锁住企业生态——但也要看清治理结构反面的「循环融资与关联交易披露」质疑，不能只看光鲜一面。",
          points: [
            {
              judge: "MCP：AI 世界的 Type-C 统一接口",
              contrast: {
                left: "数亿次/月",
                leftLabel: "MCP SDK 下载量",
                right: "捐给基金会",
                rightLabel: "Linux 基金会消除站队顾虑",
              },
              anchor: "过去每个模型连数据库和 CRM 像诺基亚时代各买各的充电线；MCP 统一了连接标准，2026 年升级 Skills、Tasks 与安全审批护栏。",
              so: "谁定义行业接口，下游工具生态就按谁的语法长。",
            },
            {
              judge: "把安全做成技术壁垒：核磁共振 + 双轨发布",
              anchor: "《Claude 宪法》以 CC0 开源；机械可解释性相当于给 AI 大脑做核磁共振（MRI），直接定位神经元电路；面对零日漏洞级能力的 Mythos 5.2 仅限审核网安伙伴，公众版 Fable 5.2 加装护栏。",
              so: "「强到必须分级管控」反而成了企业级最高信用背书。",
            },
            {
              judge: "治理双刃剑：零投票权隔离 vs 循环融资质疑",
              contrast: {
                left: "28.4%",
                leftLabel: "亚马逊+谷歌合计持股",
                right: "0 票",
                rightLabel: "Class N 无投票权 · 0 董事席",
              },
              anchor: "独立信托 LTBT（Class T）控多数董事、创始人（Class F）锁 50.1% 投票权，相当于「大房东出钱但不准进董事会」。反面质疑：无投票权恰好让两大巨头技术性绕开 S-1 正式「关联交易」披露，而两家又身兼渠道与超 2,245 亿美元算力承诺收款方。",
              so: "既拿到了中立红利，也背上了市场对「循环融资」的折价审视。",
            },
            {
              judge: "四芯片可互换算力池 + 5 GW 物理底座",
              contrast: {
                left: "4 套芯片",
                leftLabel: "Trainium / TPU / NVDA / AMD",
                right: "5 GW",
                rightLabel: "AWS 十年扩约总容量",
              },
              anchor: "自研跨芯片编排层可动态切换硬件防卡脖子；AWS Project Rainier 园区已运行超 100 万颗 Trainium2（远期 2.2 GW），2026.04 扩约至最高 5 GW。",
              so: "不被单一芯片商拿捏，是 85.5% 推理毛利的底层工程保障。",
            },
          ],
        },
        en: {
          title: "Four moats & one mirror: MCP, MRI, governance & four chips",
          stance: "Benchmarks last three months; standards, governance, and multi-silicon plumbing last years",
          summary:
            "Anthropic built four structural walls around its enterprise stack—yet the same non-voting governance that protects neutrality also draws Wall Street scrutiny over circular financing.",
          points: [
            {
              judge: "MCP: the USB-C port of enterprise AI",
              contrast: {
                left: "100M+/mo",
                leftLabel: "MCP SDK downloads",
                right: "Linux Fdn",
                rightLabel: "Donated for vendor neutrality",
              },
              anchor: "Connecting models to databases used to resemble old proprietary phone chargers; MCP unified the plug and added Skills, Tasks, and Elicitation guardrails in 2026.",
              so: "Whoever owns the open connector shapes how the whole ecosystem builds.",
            },
            {
              judge: "Safety as product: brain MRI + dual-track releases",
              anchor: "Open-sourced Claude’s Constitution (CC0); mechanistic interpretability works like an MRI mapping live neural circuits; zero-day-capable Mythos 5.2 is gated to vetted cyber defenders while Fable 5.2 ships publicly with guardrails.",
              so: "Being powerful enough to require tiered access doubles as enterprise proof of capability.",
            },
            {
              judge: "Governance mirror: neutrality vs circular-financing doubts",
              contrast: {
                left: "28.4%",
                leftLabel: "Amazon + Google equity",
                right: "0 votes",
                rightLabel: "Class N · zero board seats",
              },
              anchor: "LTBT (Class T) elects a board majority and founders (Class F) hold 50.1% general votes—landlords fund the building without touching the wheel. Flip side: non-voting stock kept both giants largely outside formal S-1 related-party disclosures despite >$224.5B in compute commitments.",
              so: "Preserves multi-cloud independence while inviting a valuation discount for circular ties.",
            },
            {
              judge: "Four-chip fungible pool + 5 GW physical footprint",
              contrast: {
                left: "4 chips",
                leftLabel: "Trainium / TPU / NVDA / AMD",
                right: "5 GW",
                rightLabel: "Expanded 10-yr AWS capacity",
              },
              anchor: "An in-house orchestration layer shifts workloads dynamically across four silicon stacks; AWS Project Rainier runs >1M Trainium2 chips (2.2 GW design), expanded to up to 5 GW in Apr 2026.",
              so: "Multi-chip bargaining power underpins Anthropic’s high inference margin.",
            },
          ],
        },
      },
      {
        id: "vs-openai",
        released: true,
        chart: "bar",
        values: [40, 27, 54, 21],
        source: "Menlo Ventures 企业大模型调研、Ramp 美国企业支出指数与 SEC S-1 总额法/净额法对比（2026）",
        zh: {
          title: "对决 OpenAI：B 端反超与会计口径还原",
          stance: "OpenAI 在「摊大饼」，Anthropic 在「凿深井」——但要扣掉总额法滤镜",
          summary:
            "OpenAI 同时打消费聊天、Sora 视频、搜索、硬件与公司重组六条战线，守住了超 10 亿周活的 C 端霸权；Anthropic 放弃视频和免费内卷，靠数据不训练承诺与编程 Agent 拿下企业 API（~37–40% vs ~27–32%）、编程（54% vs 21%）、Ramp 企业付费（44% vs 40%）并抢先上市。但必须警惕会计差异：Anthropic 对云市场采用总额法记账（含 ~15%–17% 渠道分成放进销售费用），而 OpenAI 合作渠道多用净额法，拉齐口径后营收差距会更接近。",
          categories: ["Anthropic 企业 API", "OpenAI 企业 API", "Anthropic 企业编程", "OpenAI 企业编程"],
          seriesName: "企业级市场份额（Menlo 口径）",
          suffix: "%",
        },
        en: {
          title: "Facing OpenAI: enterprise lead & the gross-vs-net lens",
          stance: "OpenAI fought on six fronts; Anthropic dug one deep enterprise well—mind the accounting",
          summary:
            "OpenAI kept its consumer crown (>1B weekly ChatGPT users) while juggling video, search, hardware, and restructuring. Anthropic skipped video and consumer ads to win enterprise API (~37–40% vs ~27–32%), coding (54% vs 21%), Ramp business spend (44% vs 40%), and beat OpenAI to Nasdaq. Key caveat: Anthropic books cloud marketplace sales on a gross revenue basis (putting ~15%–17% cloud fees in S&M), whereas OpenAI often books partner channels net—narrowing the headline top-line gap on an apples-to-apples view.",
          categories: ["Anthropic API", "OpenAI API", "Anthropic coding", "OpenAI coding"],
          seriesName: "Enterprise share (Menlo Ventures)",
          suffix: "%",
        },
      },
      {
        id: "mix",
        released: true,
        chart: "pie",
        values: [23.47, 9.77],
        source: "Anthropic SEC Form S-1/A 账单地址地域拆分、客户金字塔与渠道披露（2026 前 9 月）",
        zh: {
          title: "地域版图与客户金字塔：71% 美国与近半云渠道",
          stance: "本质仍是北美大企喂大的巨兽，中国缺位给开源留出腹地",
          summary:
            "2026 前 9 月美国营收 234.70 亿美元（71%）、国际 97.72 亿美元（29%）；客户高度分散——年消费 ≥10 万美元超 11,900 家（同比 12.5 倍）、≥100 万美元超 1,900 家、≥1,000 万美元约 250 家，无单一客户超 10%（前五大 ~25%）。但 44%–48% 营收与 52%–58% 净应收账款经过 AWS/GCP/Azure，且严控中国大陆等区域市场，客观上为 DeepSeek、Qwen 在亚太和全球南方留出了长期腹地。",
          categories: ["美国市场", "国际市场"],
          seriesName: "2026 前 9 月地域营收（十亿美元）",
          suffix: " 十亿美元",
        },
        en: {
          title: "Geography & customer pyramid: 71% US & cloud channels",
          stance: "Still a North American enterprise giant—leaving APAC room for open-weight rivals",
          summary:
            "In 9M 2026, US billing hit $23.47B (71%) vs $9.77B international (29%). Accounts are well diversified: >11,900 spend ≥$100K/yr (12.5× YoY), >1,900 spend ≥$1M, ~250 spend ≥$10M, with no single customer >10% (top 5 ~25%). Still, 44%–48% of sales and 52%–58% of net receivables run through AWS/GCP/Azure, and strict restrictions in China leave open territory for DeepSeek and Qwen across APAC and the Global South.",
          categories: ["US", "International"],
          seriesName: "9M 2026 revenue by billing region ($bn)",
          suffix: " $bn",
        },
      },
      {
        id: "disruption",
        released: true,
        layout: "matrix",
        source: "Menlo Ventures、Salesforce / ServiceNow 官方合作披露与 2026 行业追踪",
        zh: {
          title: "五强格局与产业链冲击：它在吃掉谁的饭碗",
          stance: "软件正从「按员工卖界面门票」转向「按 AI 干活收算力费」",
          summary:
            "过去公司给每位白领买一套「软件门票」（CRM、表格、报销各买一个账号）；Claude Cowork 出来后，AI 管家直接钻进后台把活干完，前台界面没人点开，引爆 2026 年「SaaS 末日论」。同时在编程上游，Claude Code 把昔日大买家 Cursor 与 Copilot 逼进了按量计费的竞合时代。",
          matrix: {
            headers: ["现状与受冲击点", "2026 应对与胜负手"],
            rows: [
              { label: "OpenAI", cells: ["企业 API ~27–32%，10 亿周活 C 端霸主", "企业营收已过半，携 Codex 反攻、瞄准 2027 IPO"] },
              { label: "Google（Gemini）", cells: ["企业 API ~20–21%，自研 TPU 成本低", "借 Google Cloud（+103%）与 Workspace 强捆绑"] },
              { label: "DeepSeek / 开源", cells: ["路由平台流量常超 20%，欧美大企直采受限", "极致性价比威胁 Anthropic 高端定价权"] },
              { label: "Salesforce / ServiceNow", cells: ["按人头收席位费受 Cowork 挤压", "主动接入 Claude（Claudeforce），死守数据与权限底座"] },
              { label: "薄壳 SaaS & IT 外包", cells: ["浅层表单/客服被原生吞噬，传统实施外包承压", "Accenture 等被迫转战 Agent 架构与 Token 优化"] },
              { label: "Cursor / Copilot", cells: ["昔日 API 大买家直面 Claude Code 竞争", "2026 中被迫放弃无限包月，改用按量 AI Credits"] },
            ],
          },
        },
        en: {
          title: "Five-way rivalry & value-chain shock: whose lunch it eats",
          stance: "Software is shifting from per-seat tickets to metered AI labor",
          summary:
            "Companies used to buy every worker a bundle of software tickets (CRM, sheets, expenses). Claude Cowork acts like a back-office butler executing tasks straight via APIs so nobody opens the UI—sparking 2026’s ‘SaaSpocalypse’ while Claude Code pushed former pure API buyers like Cursor and Copilot into metered coopetition.",
          matrix: {
            headers: ["Current pressure", "2026 pivot & key lever"],
            rows: [
              { label: "OpenAI", cells: ["~27–32% enterprise API; >1B weekly consumer users", "Enterprise now >50% of mix; Codex push & 2027 IPO track"] },
              { label: "Google (Gemini)", cells: ["~20–21% enterprise API; in-house TPU cost edge", "Bundled through Google Cloud (+103%) & Workspace"] },
              { label: "DeepSeek / Open", cells: ["Often >20% on dev routers; limited Western direct buy", "Disruptive pricing threatens frontier margin premiums"] },
              { label: "Salesforce / ServiceNow", cells: ["Per-seat pricing squeezed by Cowork agents", "Embraced Claude (‘Claudeforce’) to defend data & governance moats"] },
              { label: "Thin SaaS & SIs", cells: ["Shallow form/support apps eaten; legacy rollouts slow", "Accenture & SIs pivoting to MCP bridges and Token FinOps"] },
              { label: "Cursor / Copilot", cells: ["Former pure buyers now competing with Claude Code", "Abandoned flat-rate plans in mid-2026 for metered AI Credits"] },
            ],
          },
        },
      },
      {
        id: "financials",
        released: true,
        layout: "compare",
        source: "Anthropic SEC Form S-1/A（2026-09-30 资产负债表、Q3 业绩拆解、15 亿版权和解与解禁日历）",
        zh: {
          title: "S-1 账本真相与 12 月 15 日解禁潮",
          stance: "1,040 亿亏损 95% 是会计幽灵，真正考验是 9,000 亿保底账单与短期解禁",
          summary:
            "把 Anthropic 当成连锁餐厅看账：85.5% 毛利率只算卖一盘菜的「买菜+煤气费」（推理算力，H1 仅 23.8 亿），没算后厨研发新菜的 97.4 亿训练算力，也没扣放进销售费用的云分成；9 个月超 1,040 亿 GAAP 净亏中 94%–95% 是估值暴涨引发的可转债非现金重估（上市转股清零）。真正的博弈在下面左右两栏。",
          compare: {
            left: {
              name: "真实造血与超 2,000 亿弹药库",
              lines: [
                "现金流已转正：2026 H1 经调整营业利润 +16.2 亿、经营现金流 +39.3 亿、自由现金流（FCF）+34.5 亿美元",
                "厚实底仓：IPO 前（9 月底）账上现金及短投已达 1,318 亿美元（外加 150 亿未动用信贷），叠加 IPO 后破 2,000 亿",
                "历史雷已排：2026.07 法院终审批准 15 亿美元版权和解案，确立「合法获取书籍训练属合理使用」先例",
              ],
            },
            right: {
              name: "Q3 苗头、9,000 亿账单与阶梯解禁",
              lines: [
                "Q3 营业利润由盈转亏（Q2 +9.74 亿 → Q3 -5.67 亿，9M 累计 -13 亿）：含 50 亿高价临时算力、20 亿非现金慈善配捐、约 6 亿降价折扣拖累",
                "未来十年照付不议算力承诺高达 8,950–9,010 亿美元（未来 12 个月到期超 700 亿），增速一旦骤降即反噬现金流",
                "筹码压力迫近：初始流通盘仅 ~6%（约 11 亿股），12 月 15 日首波解禁 ~3.03 亿股，1–2 月接连阶梯解禁令流通盘翻倍",
              ],
            },
          },
        },
        en: {
          title: "S-1 ledger truth & the Dec 15 lock-up waves",
          stance: "95% of the $104B GAAP loss is non-cash; the real test is $900B in compute bills and lock-ups",
          summary:
            "Read Anthropic like a booming restaurant chain: the ~85.5% gross margin counts only live-serving inference compute ($2.38B in H1), leaving $9.74B of next-gen training compute in R&D and cloud fees in S&M. Meanwhile 94%–95% of the >$104B 9M GAAP net loss is non-cash convertible-note mark-to-market that vanishes on IPO conversion. The real balance of power sits below.",
          compare: {
            left: {
              name: "Positive cash generation & $200B+ fortress",
              lines: [
                "Cash positive: H1 2026 adjusted operating profit +$1.62B, operating cash flow +$3.93B, and free cash flow +$3.45B",
                "Liquidity war chest: $131.8B cash & short-term investments before the IPO (+$15B undrawn credit), crossing $200B+ post-IPO",
                "Copyright cleared: final July 2026 approval of the $1.5B Bartz settlement affirmed fair use on lawfully acquired training books",
              ],
            },
            right: {
              name: "Q3 warning signs, $900B bills & staggered unlocks",
              lines: [
                "Q3 operating swing (+$974M in Q2 → -$567M in Q3; 9M -$1.3B): $5.0B costly spot compute, $2.0B non-cash charity match, ~$600M price cuts",
                "Ten-year take-or-pay compute commitments total $895B–$901B (>$70B due within 12 months)—fixed bills bite if growth cools",
                "Imminent float expansion: only ~6% (~1.1B shares) floated at IPO; ~303M shares unlock Dec 15, followed by Jan 5, Jan 19, and Feb 2",
              ],
            },
          },
        },
      },
      {
        id: "valuation",
        released: true,
        layout: "matrix",
        source: "Nasdaq / StockAnalysis / Multiples.vc / Nvidia FY27 Q3 财报（截至 2026-11-30 收盘）",
        zh: {
          title: "市值算术与万亿巨头对标：1.4–1.9 万亿贵不贵？",
          stance: "倍数远低于 Palantir，折价正是在为 9,000 亿账单与解禁买保险",
          summary:
            "先把股本算平：11 月 30 日 ANT 收盘 106.45 美元（较 83 美元发行价 +28.3%），按约 130–131 亿基础股本（A+N 类）市值约 1.38–1.40 万亿美元（~17× ARR）；按 140–180 亿全稀释股本市值约 1.50–1.92 万亿美元（~18.5–24× ARR）。横向对比全球 AI 巨头，它不是传统意义的无脑泡沫，但容错空间并不宽松。",
          matrix: {
            headers: ["2026.11 市值", "最新增速", "核心倍数与逻辑"],
            rows: [
              { label: "Anthropic（ANT）", cells: ["1.38–1.40T（全稀释 1.5–1.9T）", "+1,206% / ARR 810亿+", "~17×（全稀释 18.5–24×）ARR；算力账单与解禁折价"] },
              { label: "OpenAI（私有）", cells: ["1.25T", "Q3 ~100亿 / ARR 500→700亿", "~18–25× ARR；C 端霸主，拟 2027 IPO"] },
              { label: "Palantir（PLTR）", cells: ["~4,150亿", "+96%（Q3 23.1亿）", "~60× P/S / ~115× P/E；AI 应用稀缺高溢价"] },
              { label: "英伟达（NVDA）", cells: ["3.75–3.93T", "+103%（Q3 1,158亿）", "~9.2× EV/Rev / TTM PE 16.7–18.8×（前瞻 12–14×）"] },
              { label: "微软（MSFT）", cells: ["3.60–3.70T", "+17–19%（Azure +48%）", "~10.1× EV/Rev / ~26× PE；成熟云软件复利"] },
              { label: "谷歌（GOOGL）", cells: ["3.30–3.50T", "+25%（云 +103%）", "~6.6× EV/Rev / ~14.5× PE；搜索折价与重资本开支"] },
            ],
          },
        },
        en: {
          title: "Market-cap math & big-tech comps: is $1.4–1.9T expensive?",
          stance: "Far cheaper than Palantir on growth, discounted for $900B bills and lock-ups",
          summary:
            "First keep the share math straight: at Nov 30’s $106.45 close (+28.3% vs $83 IPO), ~13.0–13.1B basic Class A+N shares equal ~$1.38–1.40T (~17× ARR), while ~14–18B fully diluted shares equal ~$1.50–1.92T (~18.5–24× ARR). Against mega-cap peers, it is not priced like a blind bubble—but execution leeway is tight.",
          matrix: {
            headers: ["Nov ’26 value", "Latest growth", "Multiple & logic"],
            rows: [
              { label: "Anthropic (ANT)", cells: ["$1.38–1.40T ($1.5–1.9T dil.)", "+1,206% / $81B+ ARR", "~17× (18.5–24× dil.) ARR; compute & lock-up discount"] },
              { label: "OpenAI (Private)", cells: ["$1.25T", "Q3 ~$10B / $50→70B ARR", "~18–25× ARR; consumer giant eyeing 2027 IPO"] },
              { label: "Palantir (PLTR)", cells: ["~$415B", "+96% (Q3 $2.31B)", "~60× P/S / ~115× P/E; pure-play AI scarcity premium"] },
              { label: "Nvidia (NVDA)", cells: ["$3.75–3.93T", "+103% (Q3 $115.8B)", "~9.2× EV/Rev / 16.7–18.8× TTM P/E (12–14× fwd)"] },
              { label: "Microsoft (MSFT)", cells: ["$3.60–3.70T", "+17–19% (Azure +48%)", "~10.1× EV/Rev / ~26× P/E; mature cloud compounder"] },
              { label: "Alphabet (GOOGL)", cells: ["$3.30–3.50T", "+25% (Cloud +103%)", "~6.6× EV/Rev / ~14.5× P/E; search & capex discount"] },
            ],
          },
        },
      },
      {
        id: "verdict",
        released: true,
        layout: "thesis",
        source: "Dario Amodei《Machines of Loving Grace》与本书前十章 SEC S-1 / 行业公开数据汇总",
        zh: {
          title: "未来畅想、2030 三情景与一页结论",
          stance: "从代码助手到「数据中心里的天才之国」，胜负由六根季度指针揭晓",
          summary:
            "把全书收口成四句判断，直接回答开篇三问：愿景上，Dario 瞄准 5–10 年压缩百年生命科学与医学进步；商业上，沿 Claude Code → Claude Cowork → 科研/网安基础设施三级跳；估值上，2030 年走向 5 万亿还是回撤 6,000 亿，全看未来四个季度的六项硬指标。",
          points: [
            {
              judge: "赢在 B 端深井，但要给总额法留折扣",
              contrast: {
                left: "54%",
                leftLabel: "Anthropic 企业编程份额",
                right: "21%",
                rightLabel: "OpenAI 企业编程份额",
              },
              anchor: "代码 20× 乘数、MCP 生态与 900% NRR 证明需求真实；但 71% 营收仍在美国、44%–48% 云市场按总额法记账且 52%–58% 应收压在云巨头手里，必须扣滤镜看。",
              so: "它是目前企业 AI 基础设施头号赢家，而非没有短板的完人。",
            },
            {
              judge: "账本胜负手：现金堡垒 vs 9,000 亿保底账单",
              contrast: {
                left: "$200B+",
                leftLabel: "IPO 后现金与流动性堡垒",
                right: "$900B",
                rightLabel: "十年照付不议算力承诺",
              },
              anchor: "2026 H1 自由现金流已转正（+34.5 亿），但未来 12 个月到期算力账单超 700 亿，且 Q3 已现约 6 亿美元降价折扣苗头。",
              so: "高增速持续时是印钞机；增速一旦断崖，刚性算力账单会立刻反噬。",
            },
            {
              judge: "终极期权与 2030 三情景",
              anchor: "乐观（3.5–5.0T）：AI 自我加速研发跑出代差、Cowork 接管全球白领（营收 3,000–4,000 亿）；中性（1.8–2.8T）：企业三强稳健复利（营收 1,800–2,500 亿）；悲观（0.6–0.9T）：开源价格战打穿 85% 毛利并被固定算力反噬。",
              so: "买的是「企业 Agent 操作系统 + 科研加速」的赔率，必须敬畏价格战与解禁波段。",
            },
            {
              judge: "未来 4 季度必盯的 6 根验证指针",
              anchor: "① 2027 营收能否迈向 1,000–1,300 亿且降价拖累可控；② 推理毛利守住 80%（连破 70% 即预警）；③ 临时高价算力回落且 FCF 持续为正；④ NRR 自然回落后稳守 150%+；⑤ Cowork 非 IT 占比与国际占比（29%→35%+）抬升；⑥ 12 月 15 日起多轮解禁平稳换手且 1P 直销升破 55%。",
              so: "别盯每天股价涨跌，每季对照这六条就能第一时间知道逻辑有没有破。",
            },
          ],
        },
        en: {
          title: "Vision, 2030 scenarios & one-page verdict",
          stance: "From coding agent to a ‘country of geniuses in a datacenter’—tracked by six quarterly gauges",
          summary:
            "Close the book in four lines answering the opening questions: Dario’s vision targets compressing 50–100 years of biology and science into 5–10; commercially the ladder runs Claude Code → Cowork → frontier R&D; whether 2030 lands near $5T or $0.6T hinges on six concrete metrics over the next four quarters.",
          points: [
            {
              judge: "Won the enterprise well—discount gross accounting",
              contrast: {
                left: "54%",
                leftLabel: "Anthropic coding share",
                right: "21%",
                rightLabel: "OpenAI coding share",
              },
              anchor: "The 20× coding multiplier, MCP standard, and ~900% NRR prove real demand; yet 71% of sales remain in the US, and gross cloud revenue (44%–48%) plus cloud receivables (52%–58%) require an apples-to-apples discount.",
              so: "Clear enterprise infrastructure leader, not an invulnerable monopoly.",
            },
            {
              judge: "The ledger race: $200B+ cash vs $900B take-or-pay",
              contrast: {
                left: "$200B+",
                leftLabel: "Post-IPO liquidity fortress",
                right: "$900B",
                rightLabel: "10-yr non-cancelable compute",
              },
              anchor: "H1 2026 FCF already turned positive (+$3.45B), but >$70B of compute bills fall due in the next 12 months and Q3 showed ~$600M in pricing/discount drag.",
              so: "A cash machine while growth compounds; a fixed-cost vise if spending stalls.",
            },
            {
              judge: "Ultimate option & 2030 three-case range",
              anchor: "Bull ($3.5–5.0T): AI self-R&D widens the gap and Cowork + MCP becomes the enterprise agent OS ($300–400B rev); Base ($1.8–2.8T): enterprise trio compounds steadily ($180–250B rev); Bear ($0.6–0.9T): open-weight price wars crush margins while fixed compute bills drain cash.",
              so: "Payoff comes from owning the agent OS layer—respect price wars and lock-up supply.",
            },
            {
              judge: "Six quarterly gauges to verify the thesis",
              anchor: "1) 2027 revenue tracking $100–130B+ with contained discount drag; 2) inference gross margin >80% (warning if <70% for two quarters); 3) spot compute eases and FCF stays positive; 4) NRR holds >150% after natural normalization; 5) Cowork non-IT share & international mix (>35%) climb; 6) Dec 15–Feb 2 lock-up waves clear cleanly while 1P direct sales rise >55%.",
              so: "Ignore daily price noise; check these six gauges each quarter to spot thesis breaks early.",
            },
          ],
        },
      },
    ],
  },
  {
    id: "spacex-tesla",
    shelf: "company",
    updated: "2026-12-01",
    frame: {
      zh: {
        title: "读 SpaceX × 特斯拉合并先抓这三问",
        points: [
          "为什么偏偏是 2026 年底非合不可——光靠商业合作到底卡在哪，合体后的七大引擎又怎么给发展按上快进键。",
          "SpaceX Q3「44 亿净利」里藏着多少非经营水分，换股溢价超过 13.1% 后老股东权益与马斯克投票权怎么变。",
          "上海超级工厂撞上五角大楼星盾卫星，这场 3.4 万亿美元史上第一大并购能不能闯过中美欧审查与 50% 全体投票死线。",
        ],
      },
      en: {
        title: "Read the SpaceX × Tesla merger through three questions",
        points: [
          "Why now in late 2026—where simple commercial partnerships stall, and which seven engines actually accelerate execution post-merger.",
          "How much of SpaceX’s $4.40B Q3 net income is non-operating, and how a >13.1% swap premium flips economic ownership while Musk locks ~56% votes.",
          "With Tesla’s Shanghai factory colliding with Pentagon Starshield satellites, can a $3.4T tie-up survive US-China regulators and Tesla’s >50% all-shares vote.",
        ],
      },
    },
    zh: {
      title: "SpaceX × 特斯拉 3.4 万亿合并调研",
      stance: "不是火箭买汽车，是把芯片、算力、储能、机器人与太空运力装进同一张账本",
      blurb: "拆解人类史上最大并购谈判的起因、SpaceX 利润拆水真相、七大发展加速引擎、换股反超与 2025 薪酬暗雷、中美地缘死结及 2030 三情景推演。",
    },
    en: {
      title: "SpaceX × Tesla $3.4T merger deep dive",
      stance: "Not rockets buying cars—putting chips, AI compute, batteries, robots, and space lift on one balance sheet",
      blurb: "Full breakdown of history’s largest M&A talks: strategic motives, SpaceX profit-quality bridge, 7 acceleration engines, swap math & 2025 pay trap, US-China deadlock, and 2030 scenarios.",
    },
    chapters: [
      {
        id: "scale",
        released: true,
        chart: "bar",
        values: [3410, 202, 165],
        source: "《华尔街日报》（2026-11-29/30）、Nasdaq 收盘行情（2026-11-30）及历史并购公开纪录",
        zh: {
          title: "3.41 万亿美元：史上第一大并购有多大？",
          stance: "把过往人类商业史的世纪并购全算上通胀，在它面前也只是零头",
          summary:
            "按 2026 年 11 月 30 日收盘计，SpaceX（SPCX 收 137.92 美元，市值约 1.81 万亿）与特斯拉（TSLA 收约 412 美元，市值约 1.60 万亿）正在由独立董事特别委员会推进全股合并谈判，合并静态市值高达 3.41 万亿美元——约为历史第一纪录沃达丰收购曼内斯曼（~2,020 亿美元）名义规模的 17 倍、AOL-时代华纳（~1,650 亿美元）的 20 倍。过去马斯克的帝国像一条街上四家各自算账的家族厂子，合并就是要彻底推倒围墙，建成一座统一的超级工业城（目前尚未签署具约束力的正式协议）。",
          categories: ["SpaceX × 特斯拉（谈判中）", "沃达丰–曼内斯曼（2000）", "AOL–时代华纳（2000）"],
          seriesName: "交易 / 合体名义规模（十亿美元）",
          suffix: "B",
        },
        en: {
          title: "$3.41 trillion: how huge is history’s largest merger?",
          stance: "Even adjusted for 26 years of inflation, past mega-deals look like rounding errors",
          summary:
            "At Nov 30, 2026 closes—SpaceX (SPCX $137.92, ~$1.81T) and Tesla (TSLA ~$412, ~$1.60T)—independent board committees are negotiating an all-stock merger creating a ~$3.41T titan, roughly 17× Vodafone–Mannesmann (~$202B) and 20× AOL–Time Warner (~$165B) in nominal terms. Think of Musk’s empire as four neighboring family factories that kept billing each other; merging knocks down the walls into one unified industrial city (no binding contract has been signed yet).",
          categories: ["SpaceX × Tesla (in talks)", "Vodafone–Mannesmann (2000)", "AOL–Time Warner (2000)"],
          seriesName: "Nominal deal / combined scale ($B)",
          suffix: "B",
        },
      },
      {
        id: "arc",
        released: true,
        layout: "timeline",
        source: "SpaceX Form S-1 与 2026 Q3 季报、Tesla 公告、FCC 批复及《华尔街日报》（截至 2026-12-01）",
        zh: {
          title: "2026 闪电三步棋：从收 xAI 到合并冲刺",
          stance: "合并不是年底突发的念头，而是全年精准铺排的第三步收官棋",
          summary:
            "回看 2026 全年资本动作，马斯克严格按「先用 SpaceX 收编 xAI → 再把 SpaceX 推上市拿到公开股票货币 → 最后换股吸收特斯拉」三步推进。每一步都在拉高双方底层绑定深度，直到 Terafab 晶圆厂与星舰/星链进度把两家锁成了连体婴。",
          timeline: [
            { when: "2026.01", what: "特斯拉斥资 20 亿美元入股 xAI 并签 AI 整合框架，引发关联治理热议，提前把双方 AI 路线绑在同一条船上。" },
            { when: "2026.02", what: "SpaceX（估值 1 万亿）全股收购 xAI 含 X 平台（2,500 亿）组成 1.25 万亿巨头并改组为 Super Intelligence（SI）；3 月获 FTC 放行后特斯拉持股转为 SpaceX A 类股。" },
            { when: "2026.03.21", what: "特斯拉 + SpaceX 携手 Intel 在奥斯汀官宣千亿美元级 Terafab 芯片厂（首期 168 亿，远期 550–1,190 亿，目标年产 1 TW AI 芯片），供应链彻底锁死。" },
            { when: "2026.06.12", what: "SpaceX 登陆纳斯达克（SPCX），发行价 135 美元募资 750 亿（估值 1.77 万亿，首日收 161 美元破 2.1 万亿），拿到高流动性公开「并购货币」。" },
            { when: "2026 Q3", what: "SpaceX 600 亿美元全股收购 AI 编程平台 Cursor，AI 营收首超星链；特斯拉 Cybercab 于 9 月在奥斯汀正式收费载客。" },
            { when: "2026.10", what: "双方成立独立董事特别委员会（马斯克严格回避，Evercore 顾问特斯拉、高盛+大摩顾问 SpaceX），照章评估全股合并。" },
            { when: "2026.11 中下旬", what: "星舰 15 飞入轨 14 圈后成功由发射塔机械臂空中捕获上面级；FCC 有条件批复 SpaceX 最多 100 万颗轨道算力卫星 Starmind；11.29–30《华尔街日报》曝冲刺年底或 2027 初签协议。" },
          ],
        },
        en: {
          title: "The 2026 three-step blitz: from xAI buyout to merger sprint",
          stance: "Not a sudden year-end rumor—the planned third move of a year-long consolidation",
          summary:
            "Across 2026 Musk executed a clean three-step sequence: fold xAI into SpaceX → take SpaceX public to mint liquid stock currency → negotiate an all-stock merger with Tesla. Each milestone deepened supply-chain ties until Terafab and AI compute fused both firms into Siamese twins.",
          timeline: [
            { when: "Jan 2026", what: "Tesla invests $2B in xAI alongside an AI integration framework, sparking governance pushback while tying physical AI roadmaps together." },
            { when: "Feb 2026", what: "SpaceX ($1T) buys xAI + X ($250B) in an all-stock $1.25T deal, forming SpaceX Super Intelligence (SI); post-FTC clearance in March, Tesla’s stake converts to SpaceX Class A shares." },
            { when: "21 Mar 2026", what: "Tesla, SpaceX, and Intel unveil the Terafab chip mega-complex in Texas ($16.8B phase 1; $55–119B long-term; 1 TW/yr AI chip goal)." },
            { when: "12 Jun 2026", what: "SpaceX lists on Nasdaq (SPCX) at $135 raising $75B ($1.77T IPO cap; $161 day-one close >$2.1T), creating a liquid public acquisition currency." },
            { when: "Q3 2026", what: "SpaceX closes its $60B all-stock buyout of Cursor as AI revenue overtakes Starlink; Tesla’s Cybercab begins paid Austin rides in September." },
            { when: "Oct 2026", what: "Both boards form independent special committees (Musk recused; Evercore advises Tesla, Goldman Sachs & Morgan Stanley advise SpaceX)." },
            { when: "Late Nov 2026", what: "Starship Flight 15 catches its upper stage after 14 orbits; FCC grants conditional approval for up to 1M Starmind orbital data center satellites; WSJ reports talks pushing for late-2026 or early-2027 deal." },
          ],
        },
      },
      {
        id: "why",
        released: true,
        layout: "thesis",
        source: "Barclays 股权控制测算、J.P. Morgan 指数策略研报、SEC DEF 14A 与德拉华州 SolarCity 判例（2023）",
        zh: {
          title: "五大起因：为什么偏偏是现在，非合不可？",
          stance: "一半是物理 AI 咬合的产业刚需，一半是马斯克锁死控制权与进标普的阳谋",
          summary:
            "把大厨的两家馆子合在一起看最直观：私房菜馆（SpaceX）大厨握有八成多一票否决权，但老牌大酒楼（特斯拉）他只有不到两成话语权，干大事总要看外姓股东脸色。让双层股的私房菜把大酒楼吸并进来，既拆除关联交易诉讼雷区，又让大厨瞬间攥紧绝对多数方向盘。",
          points: [
            {
              judge: "物理 AI 与芯片已长成「连体婴」，分家摩擦太高",
              contrast: {
                left: "1 TW/年",
                leftLabel: "合建 Terafab 芯片厂目标",
                right: "$55–119B",
                rightLabel: "远期联合晶圆厂总投资",
              },
              anchor: "两家公司最烧钱的未来押注（Terafab 晶圆厂、Megapack 供能超算、Grok 赋能车与机器人）已高度咬合，继续维持两套独立上市公司主体，产线分配与内部定价摩擦远超合并代价。",
              so: "业务底层已经融为一体，资本外壳合二为一是水到渠成的终局。",
            },
            {
              judge: "控制权阳谋：借 SpaceX 双层股权，反锁万亿帝国方向盘",
              contrast: {
                left: "~19.9%",
                leftLabel: "马斯克在特斯拉投票权",
                right: "~56%",
                rightLabel: "合体后投票权（37% 权益）",
              },
              anchor: "SpaceX 实行双层股权（B 类股 1 股 10 票），马斯克握 82%–84% 投票权；特斯拉同股同权仅 ~19.9%（始终未过他想要的 25% 线）。巴克莱测算合体后他仅凭 ~37% 经济权益即可锁死 ~56% 绝对多数投票权。",
              so: "一劳永逸摆脱在特斯拉推长周期 AI/机器人冒险受制于华尔街的宿命焦虑。",
            },
            {
              judge: "拆掉「SolarCity 式诉讼地雷」，终结关联交易原罪",
              contrast: {
                left: "7 年",
                leftLabel: "2016 SolarCity 案缠讼周期",
                right: "5.74 亿",
                rightLabel: "2025 马斯克系流入特斯拉（美元）",
              },
              anchor: "2024 调拨 GPU、2026.01 特斯拉 20 亿投 xAI 屡惹治理炮轰；未来 Terafab 千亿芯片厂与 Megapack/星链互采每签一单都是起诉把柄。",
              so: "一次性由独立委员会定价合体，所有关联交易瞬间变成合法的内部部门结算。",
            },
            {
              judge: "基本面「以快补慢」，给特斯拉造车空窗期装上火箭引擎",
              contrast: {
                left: "−3%",
                leftLabel: "特斯拉 Q3 汽车营收同比",
                right: "+161%",
                rightLabel: "SpaceX Q3 总营收同比",
              },
              anchor: "特斯拉 2025 营收 −2.9%、2026 Q3 净利 −44%，正处造车见顶与 Cybercab/Optimus 放量（2027 Q2+）之间的估值悬崖；SpaceX Q3 营收狂飙至 145.8 亿美元。",
              so: "两条增长曲线无缝拼接，稳住合计 3.4 万亿美元的高增长叙事。",
            },
            {
              judge: "指数套利快车道：借道特斯拉火速直通标普 500",
              contrast: {
                left: "5.5 个月",
                leftLabel: "SpaceX 上市时长（未满常规门槛）",
                right: "~10%",
                rightLabel: "摩根大通测算触发流通盘被动买盘",
              },
              anchor: "SpaceX 6 月刚上市，按常规难快速进标普 500；摩根大通指出合并现有权重股特斯拉有望获指数委员会豁免，触发被动 ETF 机械抢筹。",
              so: "相当于在合并初期给二级市场注入数百亿美元级纯增量护盘买盘。",
            },
          ],
        },
        en: {
          title: "Five motives: why merge right now?",
          stance: "Half physical-AI industrial necessity, half control consolidation and index arbitrage",
          summary:
            "Picture a chef running two restaurants: he holds over 80% veto power at the new flagship (SpaceX) but under 20% at the larger chain (Tesla), where outside investors challenge every bold investment. Absorbing the chain through the flagship’s dual-class shell ends related-party lawsuits and hands the chef majority control of the entire group.",
          points: [
            {
              judge: "Physical AI & silicon are already Siamese twins",
              contrast: {
                left: "1 TW/yr",
                leftLabel: "Joint Terafab compute goal",
                right: "$55–119B",
                rightLabel: "Multi-phase fab investment",
              },
              anchor: "Both firms’ biggest bets—Terafab chips, Megapack-powered AI clusters, and Grok-driven fleets/Optimus—now sit on the same stack; keeping two separate public shells creates endless allocation and pricing drag.",
              so: "Operations have already fused; uniting the corporate shell removes the wall.",
            },
            {
              judge: "Control endgame: use SpaceX’s dual-class stock to lock Tesla",
              contrast: {
                left: "~19.9%",
                leftLabel: "Musk voting share at Tesla",
                right: "~56%",
                rightLabel: "Post-merger votes (on ~37% equity)",
              },
              anchor: "SpaceX Class B carries 10 votes/share (~82%–84% voting control) versus Tesla’s 1-vote structure (~19.9%, below Musk’s 25% comfort line). Barclays models ~56% voting control on ~37% economic stake post-merger.",
              so: "Permanently insulates multi-decade bets (Mars, orbital AI, Terafab) from activist pushback.",
            },
            {
              judge: "Defuse SolarCity-style related-party lawsuits for good",
              contrast: {
                left: "7 yrs",
                leftLabel: "2016 SolarCity litigation drag",
                right: "$574M",
                rightLabel: "2025 Musk-affiliate inflows to Tesla",
              },
              anchor: "GPU diversions in 2024 and Tesla’s $2B xAI check in Jan 2026 revived self-dealing claims; future Terafab, Megapack, and Starlink deals would invite endless derivative suits.",
              so: "One clean special-committee merger converts external conflict into legal internal transfers.",
            },
            {
              judge: "Patch growth curves: SpaceX speed covers Tesla’s EV air pocket",
              contrast: {
                left: "−3%",
                leftLabel: "Tesla Q3 auto revenue YoY",
                right: "+161%",
                rightLabel: "SpaceX Q3 total revenue YoY",
              },
              anchor: "Tesla’s 2025 revenue fell 2.9% and Q3 GAAP net income dropped 44% before unsupervised FSD/Optimus scale (2027 Q2+); SpaceX surged to $14.58B in Q3.",
              so: "Stitches hypergrowth onto an industrial base to defend a $3.4T combined multiple.",
            },
            {
              judge: "Index fast-track: backdoor entry into the S&P 500",
              contrast: {
                left: "5.5 mo",
                leftLabel: "SpaceX public history (too young)",
                right: "~10%",
                rightLabel: "JPMorgan passive buying of SPCX float",
              },
              anchor: "Listed only in June 2026, SpaceX normally faces S&P 500 seasoning hurdles; JPMorgan notes merging into constituent Tesla could waive rules and trigger massive ETF inflows.",
              so: "Creates tens of billions in mechanical passive demand right as the combined stock launches.",
            },
          ],
        },
      },
      {
        id: "profit-bridge",
        released: true,
        layout: "bridge",
        source: "SpaceX 2026 Q3 季报（截至 2026-09-30）、Anthropic Form S-1 及 Bloomberg 租约核查",
        zh: {
          title: "SpaceX 利润拆水：44 亿净利里藏着 16.1 亿非经营项",
          stance: "谈估值先扣滤镜：主业营业利润 27.9 亿，且三分之一营收靠给死敌当算力房东",
          summary:
            "千万别拿 SpaceX Q3 的 44.0 亿美元 GAAP 净利直接乘以 4 当常态利润！利润表下方藏着 16.1 亿美元非经营与税收项（含约 10 亿比特币及关联投资浮盈）。更魔幻的是主业结构：AI 算力（75.6 亿，占 52%）已首次反超星链（52.5 亿，占 36%）和火箭（17.7 亿，占 12%），其中单是头号竞争对手 Anthropic 的孟菲斯集群租约就占了 Q3 总营收的 34.5%（上限 1,205 亿美元，但 2027 年初起附带 90 天提前解约窗口）！",
          bridge: {
            caption: "SpaceX 2026 Q3：从营业利润到 GAAP 净利润拆解（十亿美元）",
            steps: [
              {
                label: "主业营业利润（Operating Income）",
                value: 2.79,
                kind: "base",
                display: "$2.79B",
                note: "核心经营真本事：星链连接贡献 23.7 亿美元，其余主要由 Anthropic / 谷歌算力租赁拉动。",
              },
              {
                label: "+ 其他非经营收益（比特币与投资浮盈）",
                value: 1.03,
                kind: "add",
                display: "+$1.03B",
                note: "含约 10 亿美元比特币持仓及关联投资公允价值浮盈——随币价剧烈波动，不可当作常态主业利润。",
              },
              {
                label: "+ 净利息收入（IPO 现金堡垒生息）",
                value: 0.198,
                kind: "add",
                display: "+$0.20B",
                note: "IPO 后近 900 亿现金赚得 8.73 亿利息，抵减 6.75 亿债务利息后的净值（+1.98 亿美元），随资本开支消耗将回落。",
              },
              {
                label: "+ 所得税收益（Tax Benefit）",
                value: 0.39,
                kind: "add",
                display: "+$0.39B",
                note: "会计递延税项与税收抵免调整带来一次性正向增厚，而非正常持续盈利。",
              },
              {
                label: "= 账面 GAAP 净利润（四舍五入口径）",
                value: 4.4,
                kind: "total",
                display: "$4.40B",
                note: "估值锚点校正：谈判桌看的是 27.9 亿主业营业利润与 88.1 亿经调整 EBITDA，且须折价审视 2027 Q1 算力续租风险。",
              },
            ],
          },
        },
        en: {
          title: "SpaceX profit bridge: $1.61B of $4.40B net income is non-operating",
          stance: "Strip the noise first: core operating income is $2.79B, and 34.5% of sales come from renting GPUs to rival Anthropic",
          summary:
            "Never annualize SpaceX’s $4.40B Q3 GAAP net income blindly: $1.61B sits below the operating line, led by ~$1B in Bitcoin and affiliate investment gains. Equally striking, AI compute ($7.56B, 52%) just eclipsed Starlink ($5.25B, 36%) and rockets ($1.77B, 12%)—with arch-rival Anthropic alone generating 34.5% of Q3 revenue under a lease (up to $120.5B through 2029) carrying a 90-day cancellation window starting early 2027.",
          bridge: {
            caption: "SpaceX Q3 2026: operating income to GAAP net income bridge ($B)",
            steps: [
              {
                label: "Core operating income",
                value: 2.79,
                kind: "base",
                display: "$2.79B",
                note: "True operational profit: Starlink connectivity earned $2.37B, with AI compute leases driving the rest.",
              },
              {
                label: "+ Other non-operating income (BTC / investments)",
                value: 1.03,
                kind: "add",
                display: "+$1.03B",
                note: "Includes ~$1.0B in Bitcoin and affiliate fair-value gains—volatile and non-recurring.",
              },
              {
                label: "+ Net interest income (post-IPO cash yield)",
                value: 0.198,
                kind: "add",
                display: "+$0.20B",
                note: "$873M interest earned on ~$90B cash minus $675M debt interest (+$198M net); fades as CapEx spends cash.",
              },
              {
                label: "+ Income tax benefit",
                value: 0.39,
                kind: "add",
                display: "+$0.39B",
                note: "Deferred tax and credit adjustments boosted the quarter rather than recurring operating power.",
              },
              {
                label: "= Reported GAAP net income (rounded)",
                value: 4.4,
                kind: "total",
                display: "$4.40B",
                note: "Valuation lens: anchor on $2.79B operating income and $8.81B adjusted EBITDA—and price in early-2027 lease churn risk.",
              },
            ],
          },
        },
      },
      {
        id: "ledger",
        released: true,
        layout: "compare",
        source: "SpaceX 2026 Q3 季报与 Tesla 2026 Q3 财报 / Form 10-Q（截至 2026-09-30）",
        zh: {
          title: "双雄 Q3 家底对照：谁有现金流，谁在狂烧钱？",
          stance: "合体后单季营收 426.3 亿、现金 1,353.5 亿，是一台年化近千亿 CapEx 的超级机器",
          summary:
            "把两家 2026 Q3 资产负债表并排放，互补性一目了然：SpaceX 增速爆炸但单季 CapEx 狂飙至 195.9 亿美元、收入高度依赖算力租约；特斯拉营收体量接近 SpaceX 两倍（280.5 亿）、前 9 月造血 149 亿经营现金流且储能毛利率高达 33.1%，但迫于华尔街季报压力刚刚砍了 50 亿美元全年资本开支。",
          compare: {
            left: {
              name: "SpaceX（SPCX · ~1.81 万亿美元）",
              lines: [
                "Q3 营收 145.8 亿美元（同比 +161%）：AI/SI 75.6 亿（52%）+ 星链 52.5 亿（36%）+ 发射 17.7 亿（12%）",
                "营业利润 27.9 亿｜经调整 EBITDA 88.1 亿（+306%）｜GAAP 净利 44.0 亿（含 16.1 亿非经营项）",
                "单季 CapEx 狂砸 195.9 亿美元；账上现金及有价证券 899 亿 vs 债务及租赁 ~388 亿，在手订单 630 亿",
                "运营锚点：星链 1,360 万个人用户、星舰 15 飞夹住上面级、600 亿全股买下 Cursor（部分周次贡献 6.08 亿）",
              ],
            },
            right: {
              name: "特斯拉（TSLA · ~1.60 万亿美元）",
              lines: [
                "Q3 营收 280.5 亿美元：汽车 205.6 亿（−3%）+ 服务 46.1 亿（+33%）+ 储能 28.8 亿（13.7 GWh）",
                "总毛利率 19.6%（汽车去积分 18.1%，储能高达 33.1%）；GAAP 净利 7.87 亿（−44%），Q3 自由现金流 +15.3 亿",
                "前 9 月经营现金流 149.0 亿、CapEx 130.1 亿；全年 CapEx 指引被迫从 250 亿砍至 200 亿，账上现金 454.5 亿",
                "运营锚点：Q3 交付 486,532 辆、FSD 付费 >170 万、Cybercab 奥斯汀收费运营、Optimus 内部造 1–2 万台",
              ],
            },
          },
        },
        en: {
          title: "Q3 balance sheets side by side: who funds whom?",
          stance: "$42.63B quarterly revenue and $135.4B cash powering an ~$80–100B annual CapEx engine",
          summary:
            "Placed side by side, Q3 2026 reveals natural complementarity: SpaceX delivers explosive growth (+161%) while burning $19.59B of CapEx in a single quarter and leaning heavily on compute rentals; Tesla brings nearly double the revenue ($28.05B), $14.9B of 9M operating cash flow, and 33.1% energy gross margins—yet had to trim full-year CapEx by $5B to satisfy quarterly FCF watchers.",
          compare: {
            left: {
              name: "SpaceX (SPCX · ~$1.81T)",
              lines: [
                "Q3 revenue $14.58B (+161% YoY): AI/SI $7.56B (52%) + Starlink $5.25B (36%) + Space $1.77B (12%)",
                "Operating income $2.79B | Adj. EBITDA $8.81B (+306%) | GAAP net $4.40B (incl. $1.61B non-op/tax)",
                "Single-quarter CapEx $19.59B; $89.9B cash vs ~$38.8B debt/leases, $63.0B backlog",
                "Operational anchors: 13.6M Starlink consumer subs, Starship Flight 15 catch, $60B Cursor acquisition ($608M partial Q3)",
              ],
            },
            right: {
              name: "Tesla (TSLA · ~$1.60T)",
              lines: [
                "Q3 revenue $28.05B: Auto $20.56B (−3%) + Services $4.61B (+33%) + Energy $2.88B (13.7 GWh)",
                "Total GAAP gross margin 19.6% (auto ex-credits 18.1%, energy 33.1%); GAAP net $787M (−44%), Q3 FCF +$1.53B",
                "9M operating cash flow $14.90B, CapEx $13.01B; FY26 CapEx trimmed from $25B to $20B; $45.45B cash",
                "Operational anchors: 486,532 Q3 deliveries, >1.7M paid FSD users, paid Cybercab rides in Austin, 10k–20k internal Optimus ramp",
              ],
            },
          },
        },
      },
      {
        id: "accelerate",
        released: true,
        layout: "flow",
        source: "Morgan Stanley / Wedbush / ARK 协同研究、Tom’s Hardware 算力统计、Tesla 10-Q/DEF 14A 及 Electrek 硬件拆解（2026）",
        zh: {
          title: "七大发展加速引擎：为什么合作不够，合体怎么提速？",
          stance: "商业合作只能「买现成货」，只有推倒围墙才能打通算力、芯片、电网与现金流飞轮",
          summary:
            "把 Cybercab 比作「无人顺丰车队」就懂了：以前出城怕进信号盲区、签各国漫游又慢又贵，合体后车顶直接顶着自家免费太空基站。下面把全部七大加速机制按「现状卡点 → 合并拆墙 → 提速结果」与生效时间窗一次拆透——同时在最后放上一张冷水警示卡：签约到交割前的 12–24 个月审批期内严禁抢跑，短期反而可能分心减速。",
          flow: {
            caption: "7 大因果提速引擎（附生效时间窗）+ 1 项交割前减速警示",
            stages: [
              {
                title: "AI 算力池合体 + Cursor 编程赋能",
                badge: "0–12 月立竿见影",
                tone: "fast",
                bottleneck: "两家重复建孤岛（孟菲斯 Colossus 1–2 GW vs 得州 Cortex 400+ MW），跨公司借卡一调就被告利益输送。",
                catalyst: "打通超 120 万颗级 GPU 融合池，并把 600 亿买下的 Cursor 零 IP 壁垒嵌入特斯拉车端与机器人代码库。",
                result: "FSD（冲 2027 Q2 无监督版）与 Optimus 训练算力扩容 3–5 倍；即便 Anthropic 退租也能秒切自用不空转。",
                metric: "Colossus II 铺开 11 万 GB200 + 44 万 GB300；Cortex >23 万卡；Cursor 600 亿并入。",
              },
              {
                title: "能源抢跑：Megapack 直供超算 + 太空光伏",
                badge: "0–12 月立竿见影",
                tone: "fast",
                bottleneck: "AI 机房等电网批变电站动辄 3–5 年；xAI 买特斯拉 Megapack 关联额暴增引审查，每批都要冗长公允审计。",
                catalyst: "33.1% 高毛利的储能板块直接变新建超算「内置标准件」直供，地面电芯与光伏工艺直输 Starmind 卫星。",
                result: "新建吉瓦级算力中心比对手快 1–2 年通电上线，同时加速太空太阳能轨道算力攻关。",
                metric: "xAI 购 Megapack 2024 年 1.91 亿 → 2025 年 4.30 亿；Q3 储能部署 13.7 GWh。",
              },
              {
                title: "Cybercab 无人车消灭「蜂窝百慕大三角」",
                badge: "0–12 月立竿见影",
                tone: "fast",
                bottleneck: "无人车队一旦进 4G/5G 盲区就失联接不了单、呼不了远程脱困；跨国签运营商漫游合约既慢又贵。",
                catalyst: "车顶嵌入式 Starlink V5 变为全系车型原生内部通信底座，免去外部商业溢价与繁琐跨国电信谈判。",
                result: "更快突破市区 5G 围栏杀入郊区与跨城高速，压低单英里成本并解锁车内 4K 影音订阅。",
                metric: "Cybercab 2026.09 奥斯汀收费载客，嵌入式 Starlink V5 助推 ~0.30 美元/英里 TaaS 目标。",
              },
              {
                title: "打破「单家 FCF 紧箍咒」，解放千亿 CapEx",
                badge: "0–12 月立竿见影",
                tone: "fast",
                bottleneck: "特斯拉怕单季自由现金流难看，被迫把 2026 全年 CapEx 从 250 亿狠砍至 200 亿，给 AI 扩张踩了刹车。",
                catalyst: "1,353.5 亿现金池 + 双现金牛（特斯拉制造/储能 + 星链 1,360 万订阅）统一供养重资产，直通标普 500 降 WACC。",
                result: "不再为单一季度财报脸色被迫砍研发，并随时可用万亿级低成本股权货币闪电并购上下游。",
                metric: "合并现金 1,353.5 亿；特斯拉 9M 经营现金流 149 亿；星链 Q3 营业利润 23.7 亿。",
              },
              {
                title: "治理与决策清零：从「数月审批」压回「一天」",
                badge: "0–12 月立竿见影",
                tone: "fast",
                bottleneck: "双份上市公司合规审计每年耗数亿美元；马斯克自嘲跨公司协同像「在雷区跳踢踏舞」，工程师跨司有 IP 与期权墙。",
                catalyst: "取消跨公司商务谈判、关联听证与两套董事会流程，全帝国顶尖软硬件人才共享同一超级母股激励池。",
                result: "算力、芯片与产线按最高战略优先级一键调度，彻底解放马斯克的工程注意力。",
                metric: "2025 马斯克系关联流入特斯拉 5.737 亿美元，合体后彻底清零外部合规内耗。",
              },
              {
                title: "Terafab 千亿晶圆厂从合资扯皮变单线冲刺",
                badge: "1–3 年中期飞轮",
                tone: "mid",
                bottleneck: "跨公司合资建晶圆厂最怕扯皮：百亿前期亏损谁扛？第一批良率晶圆先给汽车还是先给卫星？定价怎么算？",
                catalyst: "升级为集团统一硅基底座，将车端 AI5/AI6、Optimus、地面超算与太空抗辐射芯片统一架构与封装标准。",
                result: "减少流片轮次，靠四路保底需求强行拉快半导体良率学习曲线，摆脱台积电/三星产能卡脖子。",
                metric: "Terafab 携手 Intel：首期 168 亿、远期 550–1,190 亿美元，目标年产 1 TW AI 芯片。",
              },
              {
                title: "Optimus × 航天制造双向降维加速",
                badge: "1–3 年中期飞轮",
                tone: "mid",
                bottleneck: "早期 Optimus 缺愿意买单的真实考场；SpaceX 星舰与百万卫星工厂缺汽车级超高节拍自动化量产术。",
                catalyst: "Starbase 与 Bastrop 基地零门槛开放给早期 Optimus 24/7 实训；特斯拉 GigaPress 一体压铸与产线整套移植航天。",
                result: "机器人数据飞轮与航天工业化降本互相放大，把火箭和卫星做成流水线快消品。",
                metric: "Optimus 内部先造 1–2 万台建飞轮；Bastrop Gigasat 2027 底量产 AI 卫星。",
              },
              {
                title: "冷静警示：交割前 12–24 个月反而是「审批减速期」",
                badge: "⚠️ 短期反向拖累",
                tone: "warn",
                bottleneck: "签约后须闯中美欧三方反垄断与国安审查，法律严禁在正式交割前「抢跑整合（Gun-jumping）」。",
                catalyst: "管理层与法务将耗费巨量精力应对监管听证、股东诉讼及中美数据防火墙切割。",
                result: "切忌把「签约日」当成「提速日」——真正按上快进键在交割之后，交割前反而可能阶段性分心减速。",
                metric: "跨国超级并购常规审批周期 12–24 个月，中国 SAMR 与美军星盾审查为头号变量。",
              },
            ],
          },
        },
        en: {
          title: "Seven acceleration engines: why partnerships aren’t enough",
          stance: "Commercial contracts buy finished goods; only tearing down corporate walls unlocks shared chips, compute, power, and capital flywheels",
          summary:
            "Picture Cybercab as a nationwide autonomous delivery fleet: outside city 5G, dead zones cut dispatch and force costly roaming deals; merged, every car carries an in-house space base station. Below are all seven causal engines mapped from bottleneck to post-merger payoff—plus one sober warning card on the 12–24 month pre-close review drag.",
          flow: {
            caption: "7 causal acceleration engines (by timing window) + 1 pre-close drag warning",
            stages: [
              {
                title: "Unified 1.2M+ GPU pool + Cursor engineering velocity",
                badge: "0–12 mo immediate",
                tone: "fast",
                bottleneck: "Duplicate mega-clusters (Memphis Colossus 1–2 GW vs Texas Cortex 400+ MW); shifting GPUs across public firms sparks lawsuits.",
                catalyst: "Merge into a single 1.2M+ GPU training pool and embed SpaceX’s $60B Cursor platform across Tesla firmware & FSD codebases.",
                result: "3–5× burst compute for unsupervised FSD (Q2 ’27 goal) and Optimus; if Anthropic exits early ’27, GPUs flip straight to internal use.",
                metric: "Colossus II adds 110k GB200 + 440k GB300; Cortex >230k GPUs; $60B Cursor acquisition.",
              },
              {
                title: "Power fast-track: native Megapacks + space solar tech",
                badge: "0–12 mo immediate",
                tone: "fast",
                bottleneck: "Grid substation queues take 3–5 years; xAI Megapack purchases from Tesla surged, triggering heavy related-party audits.",
                catalyst: "Treat Tesla Energy (33.1% gross margin) as built-in standard gear for AI clusters, and transfer cell/solar know-how to Starmind.",
                result: "Brings gigawatt compute online 1–2 years faster than rivals while cutting orbital power hardware hurdles.",
                metric: "xAI Megapack buys jumped from $191M (2024) to $430M (2025); Q3 storage hit 13.7 GWh.",
              },
              {
                title: "Cybercab kills cellular ‘Bermuda Triangles’",
                badge: "0–12 mo immediate",
                tone: "fast",
                bottleneck: "In cellular dead zones, driverless fleets lose dispatch, live rerouting, and remote teleoperation; global carrier roaming is slow and pricey.",
                catalyst: "Flush-mounted Starlink V5 becomes a native internal comms layer across Cybercab and consumer Teslas—zero external markup.",
                result: "Unlocks suburban and intercity expansion beyond 5G grids, drives cost toward ~$0.30/mile, and adds 4K cabin subscriptions.",
                metric: "Paid Austin Cybercab rides began Sep 2026 with flush Starlink V5 roof antenna.",
              },
              {
                title: "Break Tesla’s quarterly FCF handcuff to unleash CapEx",
                badge: "0–12 mo immediate",
                tone: "fast",
                bottleneck: "Pressured by quarterly FCF scrutiny, Tesla cut FY26 CapEx from $25B to $20B—tapping the brakes on AI and silicon.",
                catalyst: "Pool $135.4B cash plus dual cash cows (Tesla auto/energy + 13.6M Starlink subs) and tap S&P 500 liquidity to cut WACC.",
                result: "Funds multi-year moonshots without quarterly stop-start cuts, while minting a trillion-dollar equity currency for M&A.",
                metric: "$135.4B combined cash; Tesla 9M OCF $14.9B; Starlink Q3 operating profit $2.37B.",
              },
              {
                title: "Zero governance friction: months of approvals cut to one day",
                badge: "0–12 mo immediate",
                tone: "fast",
                bottleneck: "Dual public-company overhead burns hundreds of millions yearly; Musk called cross-company synergy ‘tap dancing through a minefield.’",
                catalyst: "Eliminate arm’s-length negotiations, IP walls, and split stock vesting under one unified $3.4T equity pool.",
                result: "One-day internal capital and talent allocation, freeing Musk’s bandwidth for engineering.",
                metric: "$573.7M in 2025 Musk-affiliate inflows to Tesla turn into frictionless internal transfers.",
              },
              {
                title: "Terafab chip mega-complex shifts from JV friction to single command",
                badge: "1–3 yr flywheel",
                tone: "mid",
                bottleneck: "As a cross-company JV, splitting early multi-billion fab losses, wafer priority (cars vs satellites), and transfer prices slows execution.",
                catalyst: "Unify chip architecture and packaging across AI5/AI6, Optimus, ground compute, and radiation-hardened orbital silicon.",
                result: "Fewer tape-out cycles and four captive demand streams driving faster foundry yield learning curves beyond TSMC/Samsung.",
                metric: "Terafab with Intel: $16.8B phase 1, $55–119B long-term, 1 TW/yr compute chip target.",
              },
              {
                title: "Optimus × aerospace manufacturing two-way flywheel",
                badge: "1–3 yr flywheel",
                tone: "mid",
                bottleneck: "Early Optimus bots lack forgiving paying testbeds; Starship and million-satellite plants lack auto-grade mass automation.",
                catalyst: "Deploy early Optimus 24/7 inside Starbase and Bastrop; transplant Tesla GigaPress casting and factory lines into aerospace.",
                result: "Pulls forward robot maturity while driving rocket and satellite unit costs down toward automotive mass production.",
                metric: "10k–20k internal Optimus training ramp; Bastrop Gigasat targeting late-2027 mass output.",
              },
              {
                title: "Reality check: 12–24 months pre-close may actually slow execution",
                badge: "⚠️ Short-term drag",
                tone: "warn",
                bottleneck: "Between signing and closing, US/EU/China antitrust and national-security laws strictly ban ‘gun-jumping’ integration.",
                catalyst: "Executives and counsel must pour energy into hearings, shareholder suits, and US-China data firewalls.",
                result: "Do not confuse signing day with acceleration day—true speed kicks in only after closing, with distraction risk beforehand.",
                metric: "Typical mega-merger clearance runs 12–24 months; China SAMR and DoD Starshield are the steepest gates.",
              },
            ],
          },
        },
      },
      {
        id: "swap",
        released: true,
        layout: "scenarios",
        source: "2026-11-30 收盘行情（SPCX $137.92 / TSLA ~$412）、Barclays / CLSA 测算及 2025 薪酬方案公开分析",
        zh: {
          title: "换股博弈与薪酬暗雷：溢价超 13.1% 权益即反超",
          stance: "换股比例是谈判桌唯一生死线：低了散户不投票，高了 SpaceX 先被砸盘",
          summary:
            "交易设想由 SpaceX 增发 1 票/股的 A 类股吸收合并特斯拉，马斯克保留 10 票/股 B 类股。这里藏着三道硬仗：① 只要给特斯拉的溢价超过 13.1%，特斯拉老股东的经济权益就会反超 50%，但马斯克仍靠 B 类股锁死约 56% 投票权；② 特斯拉章程要求「全体已发行股份过 50%」赞成（弃权等于反对），动员散户难度极大；③ 协议必须白纸黑字堵死马斯克 2025 万亿薪酬方案（对标 8.5 万亿市值）因「控制权变更」提前套利结算的漏洞。",
          scenarios: {
            caption: "全股换股敏感性推演（基准：SPCX 137.92 美元 / 1.81 万亿；TSLA ~412 美元 / 1.60 万亿）",
            cards: [
              {
                tag: "0% 零溢价基准",
                title: "平价换股：SpaceX 股东占优，特斯拉大概率否决",
                headline: "~2.99 股",
                tone: "bear",
                split: {
                  leftPct: 53.1,
                  leftLabel: "SpaceX 老股东",
                  rightPct: 46.9,
                  rightLabel: "特斯拉老股东",
                },
                metrics: [
                  { label: "隐含 TSLA 对价", value: "~412 美元（1.60T）" },
                  { label: "1 股 TSLA 换 SPCX", value: "2.84–3.00 股" },
                  { label: "过会概率", value: "极低" },
                ],
                premise: "按市场现价直接换股，不给特斯拉公众股东额外收购溢价。",
                verdict: "特斯拉散户与机构既无溢价激励又要交出单层投票权，极难跨过「全体股本 >50%」赞成铁律。",
              },
              {
                tag: "+20% 市场主流甜点区",
                title: "权益反超悖论：特斯拉股东占 51.5%，马斯克仍握 56% 投票权",
                headline: "3.48–3.59 股",
                tone: "bull",
                split: {
                  leftPct: 48.5,
                  leftLabel: "SpaceX 老股东",
                  rightPct: 51.5,
                  rightLabel: "特斯拉老股东",
                },
                metrics: [
                  { label: "隐含 TSLA 对价", value: "~480–495 美元（1.92T）" },
                  { label: "马斯克投票权", value: "~56%（37% 权益）" },
                  { label: "过会概率", value: "最可能成交区" },
                ],
                premise: "给予市场普遍预期的约 20% 收购溢价，且协议明文封堵 2025 薪酬方案提前触发漏洞。",
                verdict: "足以动员沉默散户与指数基金投赞成票，同时 SpaceX 股权稀释仍在华尔街可消化范围内。",
              },
              {
                tag: "+35% CLSA 强溢价上限",
                title: "高溢价反噬风险：SpaceX 股东先砸盘触发套利踩踏",
                headline: "3.91–4.03 股",
                tone: "base",
                split: {
                  leftPct: 45.6,
                  leftLabel: "SpaceX 老股东",
                  rightPct: 54.4,
                  rightLabel: "特斯拉老股东",
                },
                metrics: [
                  { label: "隐含 TSLA 对价", value: "~540–556 美元（2.16T）" },
                  { label: "SpaceX 稀释度", value: "老股东降至 45.6%" },
                  { label: "市场风险", value: "SPCX 套利压盘" },
                ],
                premise: "Evercore 为特斯拉力争最高端溢价，将隐含合并总盘推向近 4 万亿美元。",
                verdict: "全股交易中溢价过高会先吓跑 SpaceX 投资人导致 SPCX 暴跌，反而让特斯拉股东最终拿到手的股票缩水。",
              },
            ],
          },
        },
        en: {
          title: "Swap math & the 2025 pay trap: >13.1% flips equity control",
          stance: "The exchange ratio is the whole battlefield: too low fails Tesla’s vote; too high sinks SpaceX stock",
          summary:
            "Analysts expect SpaceX to issue 1-vote Class A stock for Tesla while keeping Musk’s 10-vote Class B shares. Three hard realities govern the table: 1) above a 13.1% premium, Tesla holders take >50% economic ownership even as Musk retains ~56% voting power; 2) Tesla requires approval from >50% of ALL outstanding shares (abstentions equal No); 3) the contract must block Musk’s 2025 mega pay package ($8.5T cap targets) from triggering an unearned change-of-control payout.",
          scenarios: {
            caption: "All-stock swap sensitivity (Nov 30 base: SPCX $137.92 / $1.81T; TSLA ~$412 / $1.60T)",
            cards: [
              {
                tag: "0% No-premium base",
                title: "At-market swap: protects SpaceX, likely fails Tesla vote",
                headline: "~2.99×",
                tone: "bear",
                split: {
                  leftPct: 53.1,
                  leftLabel: "SpaceX holders",
                  rightPct: 46.9,
                  rightLabel: "Tesla holders",
                },
                metrics: [
                  { label: "Implied TSLA value", value: "~$412 ($1.60T)" },
                  { label: "SPCX per TSLA", value: "2.84–3.00 sh" },
                  { label: "Passage odds", value: "Very low" },
                ],
                premise: "Swapping at market without paying Tesla investors an acquisition markup.",
                verdict: "Giving up one-share-one-vote with zero premium will not mobilize retail turnout past >50% of all shares.",
              },
              {
                tag: "+20% Consensus sweet spot",
                title: "The flip paradox: Tesla takes 51.5% equity, Musk keeps ~56% votes",
                headline: "3.48–3.59×",
                tone: "bull",
                split: {
                  leftPct: 48.5,
                  leftLabel: "SpaceX holders",
                  rightPct: 51.5,
                  rightLabel: "Tesla holders",
                },
                metrics: [
                  { label: "Implied TSLA value", value: "~$480–495 ($1.92T)" },
                  { label: "Musk voting power", value: "~56% (37% equity)" },
                  { label: "Passage odds", value: "Most viable zone" },
                ],
                premise: "Standard ~20% buyout premium paired with strict clauses neutralizing the 2025 change-of-control pay trap.",
                verdict: "Rich enough to rally passive funds and retail voters while keeping SpaceX dilution digestible.",
              },
              {
                tag: "+35% CLSA upper bound",
                title: "Dilution backlash: SPCX sells off and shrinks deal value",
                headline: "3.91–4.03×",
                tone: "base",
                split: {
                  leftPct: 45.6,
                  leftLabel: "SpaceX holders",
                  rightPct: 54.4,
                  rightLabel: "Tesla holders",
                },
                metrics: [
                  { label: "Implied TSLA value", value: "~$540–556 ($2.16T)" },
                  { label: "SpaceX dilution", value: "Drops to 45.6%" },
                  { label: "Market risk", value: "Arb pressure on SPCX" },
                ],
                premise: "Evercore pushes pricing toward $550/share, lifting pro-forma value near $4T.",
                verdict: "In all-stock M&A, overpaying triggers a sharp selloff in the acquirer—eroding the exact shares Tesla holders receive.",
              },
            ],
          },
        },
      },
      {
        id: "hurdles",
        released: true,
        layout: "thesis",
        source: "J.P. Morgan 跨国监管评估、Anthropic Form S-1、欧盟竞争法及航天热力学公开评议（2026）",
        zh: {
          title: "五大拦路虎：上海超级工厂撞上五角大楼星盾",
          stance: "就算董事会和股东全点头，这笔交易仍要闯过商业史上最险恶的五重鬼门关",
          summary:
            "交易最大的不确定性并不在马斯克的想象力，而在冷酷的地缘政治、反垄断红线、大客户续约和物理定律。摩根大通直指中国监管是最陡峭的一关，一旦无法设计出让北京与华盛顿同时点头的双向防火墙，史上最大并购可能中途折戟。",
          points: [
            {
              judge: "头号死结：上海超级工厂（中国）vs 五角大楼星盾（美军）",
              contrast: {
                left: "上海工厂",
                leftLabel: "特斯拉全球低成本产能命脉",
                right: "Starshield",
                rightLabel: "美军绝密防务卫星 · 星链在华禁用",
              },
              anchor: "北京必严查汽车数据安全与美军母公司渗透，华盛顿（五角大楼/CFIUS）同样严查中国产能对美军供应链的反向敞口；马斯克已辟谣「剥离中国业务」是假新闻，只能赌极其昂贵的双向法律与数据防火墙。",
              so: "史无前例的地缘钢丝，任何一方监管卡壳都足以把交易拖黄。",
            },
            {
              judge: "欧美反垄断「纵向封锁」审查",
              anchor: "DOJ/FTC 与欧盟委员会必然紧盯：合并后是否把 Starlink 车机直连、Terafab 芯片或 Grok 设为特斯拉独占，从而不公平封杀福特、大众、Waymo 等竞品。",
              so: "审查动辄耗时 12–24 个月，且可能被迫接受「强制开放接口」等苛刻附加条件。",
            },
            {
              judge: "Anthropic 2027 年初「90 天提前退租」暗礁",
              contrast: {
                left: "34.5%",
                leftLabel: "Anthropic 占 SpaceX Q3 总营收",
                right: "90 天",
                rightLabel: "2027 初起附带提前解约窗口",
              },
              anchor: "Anthropic 刚上市募足超 2,000 亿现金且全速自建 AWS 5 GW 算力，一旦 2027 上半年突然缩减租约，SpaceX 27.9 亿主业营业利润将遭重击。",
              so: "若退租恰逢合并审批关键期，将直接动摇换股估值锚点。",
            },
            {
              judge: "华尔街「综合企业折价」与投资者画像撕裂",
              anchor: "想买纯粹航天+AI 的资金被迫背上汽车价格战周期；想买汽车储能的资金被迫扛单季近 200 亿 CapEx 与火箭炸机风险——AOL-时代华纳与 GE 殷鉴不远。",
              so: "市场会持续拷问：合体是「生态垄断溢价」还是「一锅乱炖打折」。",
            },
            {
              judge: "硬核工程时间差：晶圆良率地狱 + 太空真空散热",
              anchor: "先进制程晶圆厂连 Intel 自己都屡屡延期，Terafab 能否如期跑通良率存疑；热力学专家指出太空真空无空气对流与水冷，Starmind 散热经济性短期难敌地面核电。",
              so: "两大超级工程若延期 3–5 年，每年 800–1,000 亿美元联合 CapEx 将剧烈反噬现金流。",
            },
          ],
        },
        en: {
          title: "Five roadblocks: Shanghai Gigafactory meets Pentagon Starshield",
          stance: "Even if boards and voters say yes, five brutal gates could still kill or delay the deal",
          summary:
            "The biggest threat to this merger is not ambition—it is geopolitics, antitrust, tenant churn, and thermodynamics. JPMorgan flags Chinese regulatory clearance as potentially the steepest hurdle: without a credible two-way firewall accepted by both Beijing and Washington, the deal can stall indefinitely.",
          points: [
            {
              judge: "The ultimate deadlock: Shanghai factory vs Pentagon Starshield",
              contrast: {
                left: "Shanghai",
                leftLabel: "Tesla’s lowest-cost global hub",
                right: "Starshield",
                rightLabel: "Classified US defense · Starlink banned in China",
              },
              anchor: "Beijing will scrutinize vehicle data and US defense ownership while the Pentagon and CFIUS scrutinize China supply-chain exposure; Musk dismissed selling China ops as ‘fake news,’ leaving complex two-way legal/data firewalls as the only path.",
              so: "Unprecedented geopolitical tightrope—either capital can effectively veto closing.",
            },
            {
              judge: "US & EU antitrust scrutiny over ‘vertical foreclosure’",
              anchor: "DOJ/FTC and Brussels will test whether the merged giant locks rivals (Waymo, Ford, VW) out of Starlink direct-to-vehicle links, Terafab silicon, or Grok models.",
              so: "Expect a 12–24 month review and potential open-access remedies.",
            },
            {
              judge: "Anthropic’s early-2027 90-day lease exit trap",
              contrast: {
                left: "34.5%",
                leftLabel: "Anthropic share of SpaceX Q3 rev",
                right: "90 days",
                rightLabel: "Cancellation notice from early 2027",
              },
              anchor: "Fresh off its $200B+ liquidity IPO and scaling AWS 5 GW builds, Anthropic could trim Memphis rentals—hitting SpaceX’s $2.79B operating income right during merger approval.",
              so: "A tenant pullback would shake SpaceX’s valuation anchor mid-negotiation.",
            },
            {
              judge: "Conglomerate discount & split investor bases",
              anchor: "Pure-play space/AI funds dislike cyclical sub-20% margin auto exposure; auto/energy funds balk at $20B quarterly CapEx and launch risk—echoing AOL–Time Warner and GE.",
              so: "Markets will test whether synergy earns a monopoly premium or a conglomerate haircut.",
            },
            {
              judge: "Hard physics & yield drag: Terafab and orbital heat",
              anchor: "Leading-edge fabs are notorious yield traps even for Intel; aerospace thermal engineers question radiating megawatts of AI heat in vacuum cheaply versus terrestrial nuclear data centers.",
              so: "A 3–5 year delay turns $80–100B annual combined CapEx into a severe cash drain.",
            },
          ],
        },
      },
      {
        id: "ripples",
        released: true,
        layout: "matrix",
        source: "Morgan Stanley / Wedbush / 公开行业产业链梳理（截至 2026-12-01）",
        zh: {
          title: "产业链大地震：谁是赢家，谁被降维打击？",
          stance: "3.4 万亿合体将同时改写全球六大核心赛道与关键利益方的估值标尺",
          summary:
            "这不是一家公司的并购，而是把芯片代工、商业航天、无人驾驶、电动车、电信运营商和前沿大模型六大行业同时拖进一场降维竞争。最直接的外部赢家是绑定千亿 Terafab 订单的 Intel，短期受益的英伟达则要在 2029 年后面临大客户自造芯片的长远隐忧。",
          matrix: {
            headers: ["代表企业 / 阵营", "冲击方向", "核心机制与冷静判断"],
            rows: [
              { label: "掌舵与盟友", cells: ["马斯克 / Intel", "最大受益", "马斯克锁死 ~56% 投票权；Intel 绑定千亿 Terafab 代工与先进封装大单"] },
              { label: "商业航天军工", cells: ["Blue Origin / Rocket Lab / 波音", "重度承压", "面对 1,354 亿现金 + 汽车级量产术的巨头，发射成本代差进一步拉大"] },
              { label: "无人驾驶", cells: ["Waymo / 萝卜快跑", "中重度承压", "Cybercab 获百万卡算力 + Starlink 零盲区通信，跨城扩网形成强挤压"] },
              { label: "全球电动车", cells: ["比亚迪 / 传统欧美车企", "估值分化", "比亚迪整车成本仍强，但特斯拉跳出汽车估值框；欧美传统车企生态掉队"] },
              { label: "AI 芯片代工", cells: ["英伟达 / 台积电", "短多长忧", "2026–2028 仍是买卡大赢家；2029+ 若 Terafab 跑通良率将削弱外部议价权"] },
              { label: "电信与卫星网", cells: ["AT&T / Verizon / Kuiper", "持续承压", "数百万辆特斯拉转为原生星链节点，切走高毛利车联网与漫游肥肉"] },
              { label: "前沿大模型", cells: ["Anthropic / OpenAI", "竞合加剧", "SpaceX 获最强物理终端闭环不再怕退租，凭「物理 AI + Cursor」双线反攻"] },
            ],
          },
        },
        en: {
          title: "Industry shockwaves: who wins and who gets squeezed?",
          stance: "A $3.4T fusion resets valuation yardsticks across six global sectors at once",
          summary:
            "This merger sends ripples across semiconductors, space launch, robotaxis, EVs, telecoms, and frontier AI labs. Outside Musk himself, Intel emerges as the clearest direct ally via Terafab, while Nvidia wins near-term GPU orders yet faces a long-term self-sufficiency threat if Terafab yields scale post-2029.",
          matrix: {
            headers: ["Key players", "Direction", "Core mechanism & clear-eyed view"],
            rows: [
              { label: "Control & ally", cells: ["Musk / Intel", "Biggest winners", "Musk locks ~56% votes; Intel anchors a $55–119B US foundry & packaging megaproject"] },
              { label: "Space & defense", cells: ["Blue Origin / Rocket Lab / Boeing", "Heavy pressure", "$135B cash + auto-grade automation widens SpaceX’s launch cost gap further"] },
              { label: "Robotaxis", cells: ["Waymo / Apollo Go", "High pressure", "Cybercab pairs 1.2M+ GPUs with dead-zone-free Starlink for faster intercity scaling"] },
              { label: "Global EVs", cells: ["BYD / legacy OEMs", "Valuation split", "BYD stays fierce on EV cost, but Tesla exits auto multiples; legacy OEMs fall behind on tech stack"] },
              { label: "AI silicon", cells: ["Nvidia / TSMC", "Near win, far risk", "Huge near-term Blackwell buyer through ’28; post-’29 Terafab self-sufficiency curbs supplier pricing power"] },
              { label: "Telcos & LEO", cells: ["AT&T / Verizon / Kuiper", "Steady drag", "Millions of native-Starlink Teslas siphon recurring connected-car and roaming fees"] },
              { label: "Frontier AI", cells: ["Anthropic / OpenAI", "Fiercer rivalry", "Physical-world data loop reduces SpaceX reliance on lease rent; dual attack via Physical AI + Cursor"] },
            ],
          },
        },
      },
      {
        id: "vision",
        released: true,
        layout: "horizons",
        source: "Tesla Q3 2026 电话会路线图、FCC Starmind 百万卫星批复、星舰 Flight 15 进展及马斯克公开技术蓝图（2026）",
        zh: {
          title: "未来三层畅想：从地面无人网到星际工业母机",
          stance: "把车、电、宽带、云、保姆、机票这六个几十万亿美元的收费站装进同一家公司",
          summary:
            "生活里你买车、买电、办宽带、租云算力、雇家政、买机票，钱分别流向六大行业巨头。合并体的终极想象力，是按工程成熟度分三步把这六大文明基础设施全装进同一张账本，用同一套 AI 与机器人驱动，最后一路铺向月球与火星——分清近中期兑现与远期愿景，才不会被科幻冲昏头。",
          horizons: {
            caption: "按工程成熟度分层：近中期摸得着的兑现 → 远期文明级想象力",
            tiers: [
              {
                altitude: "第一层 · 地面兑现",
                horizon: "2027–2029",
                title: "永不掉线的无人出行网 + 自我复制的机器人工厂",
                tone: "near",
                vision: "无需科幻突破，全是现有技术合体后的直接商业爆发：无人车队摆脱 5G 死角，人形机器人先在自家工厂跑通「自己造自己」。",
                milestones: [
                  "无监督 FSD（目标 2027 Q2 起开放）+ Cybercab 接入 Starlink V5 直连通信，在郊区、高速与灾区零盲区调度，车厢变移动 4K 娱乐与办公订阅终端。",
                  "内部 1–2 万台 Optimus 率先入驻自家 Giga 车厂、Bastrop 卫星厂、Terafab 晶圆厂与星舰基地，跑出「AI 造芯片 → 芯片驱动机器人 → 机器人造火箭」的工业母机闭环。",
                ],
                unlock: "无监督 FSD 如期落地 + Optimus 跨越万台级内部稳定干活拐点。",
              },
              {
                altitude: "第二层 · 近地轨道",
                horizon: "2029–2033",
                title: "「地球跑边缘、太空跑训练」的天地算力电网",
                tone: "mid",
                vision: "当对手还在北美排队等变电站和淡水冷却审批，合并体试图用自家火箭把高耗能 AI 训练直接搬到太阳同步轨道。",
                milestones: [
                  "Terafab 定制抗辐射低功耗芯片 + Bastrop Gigasat 流水线量产 Starmind 算力卫星 + 星舰高频复用入轨，直采 24 小时无衰减太阳光。",
                  "地球端以特斯拉 Megapack 储能电网 + 虚拟电厂稳压 Colossus 集群，太空端经星间激光与 Starlink 下发推理结果，形成 AI 时代的全球算力国家电网。",
                ],
                unlock: "Terafab 先进制程良率爬坡 + 太空真空辐射散热经济性跑赢地面核电。",
              },
              {
                altitude: "第三层 · 地月与深空",
                horizon: "2033–2040+",
                title: "Optimus 先遣军登月建基，迈向星际基础设施垄断者",
                tone: "far",
                vision: "2026 年马斯克已务实调整节奏：优先在 10 年内建成自生长月球基地（Moonbase Alpha），作为 20 年火星城市的前哨试验场。",
                milestones: [
                  "不需要氧气、食物和返程票的数万台 Optimus 搭乘星舰先行着陆月球南极与火星阿卡迪亚富冰区，在人类抵达前铺好太阳能电站、挖出冰水并架设星际星链。",
                  "同时卡住「能源 × 算力 × 智能 × 机器人劳动力 × 通信 × 空间运力」六大咽喉，成为 21 世纪的星际基建收费站。",
                ],
                unlock: "星舰大规模在轨低温燃料加注成熟 + 地月高频商业运力跑通。",
              },
            ],
          },
        },
        en: {
          title: "Three-horizon vision: driverless grids to off-world factories",
          stance: "Putting cars, power, broadband, cloud, labor, and space lift into one civilization-scale tollbooth",
          summary:
            "Today your money for cars, electricity, internet, cloud compute, household help, and flights flows to six separate giants. The merger’s ultimate vision puts all six civilizational tollbooths on one balance sheet powered by shared AI and robots—separated cleanly below by engineering maturity so near-term proof never blurs into sci-fi.",
          horizons: {
            caption: "Ordered by engineering readiness: tangible near-term scaling → long-horizon ambition",
            tiers: [
              {
                altitude: "Tier 1 · Earth",
                horizon: "2027–2029",
                title: "Dead-zone-free robotaxis + self-building bot factories",
                tone: "near",
                vision: "No sci-fi leaps needed—direct compounding from existing hardware fused under one roof.",
                milestones: [
                  "Unsupervised FSD (targeted Q2 ’27+) and Cybercab pair with flush Starlink V5 for seamless suburban and intercity fleets plus cabin 4K subscriptions.",
                  "10k–20k internal Optimus bots enter Tesla auto plants, Bastrop Gigasat, Terafab, and Starbase—creating a self-accelerating ‘bots building chips and rockets’ loop.",
                ],
                unlock: "Unsupervised FSD rollout on schedule + Optimus proving reliable multi-shift factory uptime.",
              },
              {
                altitude: "Tier 2 · Orbit",
                horizon: "2029–2033",
                title: "Earth runs the edge, orbit runs solar AI training",
                tone: "mid",
                vision: "While rivals wait years for terrestrial grid substations and cooling water, SpaceX–Tesla aims to lift heavy training into sun-synchronous orbit.",
                milestones: [
                  "Terafab radiation-hardened silicon + Bastrop mass-produced Starmind satellites + reusable Starship lift harness near-24/7 unattenuated solar energy.",
                  "On Earth, Megapack grids stabilize Colossus clusters; laser-linked orbital nodes stream inference straight to every car, phone, and robot via Starlink.",
                ],
                unlock: "Competitive Terafab foundry yields + orbital radiative cooling beating terrestrial nuclear economics.",
              },
              {
                altitude: "Tier 3 · Moon & Mars",
                horizon: "2033–2040+",
                title: "Optimus pioneers build Moonbase Alpha before humans arrive",
                tone: "far",
                vision: "In 2026 Musk shifted near-term focus to a self-growing lunar base (<10 yrs) as the proving ground for a 20-year Martian city.",
                milestones: [
                  "Thousands of oxygen-free Optimus units fly ahead on Starship to deploy solar arrays, mine water ice at the lunar south pole and Mars Arcadia, and print habitats.",
                  "Controlling Energy × Silicon × AI × Robotic Labor × Comms × Lift turns the merged entity into the 21st century’s off-world railroad and tollbooth.",
                ],
                unlock: "Reliable high-volume in-orbit cryogenic propellant transfer + routine Starship cadence.",
              },
            ],
          },
        },
      },
      {
        id: "future",
        released: true,
        layout: "scenarios",
        source: "本书前十章公开财报、Barclays / JPMorgan / CLSA 测算与 2030 严格口径推演汇总",
        zh: {
          title: "2030 三情景市值推演与 7 根跟踪指针",
          stance: "走向近 10 万亿还是回撤 1.8 万亿，未来四个季度由七根硬指针揭晓",
          summary:
            "把全书落回冷冰冰的赔率算术：今日合并静态基准为 3.41 万亿美元，下方三情景已保证营收、隐含净利与 P/S、P/E 倍数严格自洽。别被每天的新闻噪音带节奏，未来四个季度紧盯卡片下方的 7 根指针，就能第一时间判断逻辑在加速兑现还是开始失效。",
          scenarios: {
            caption: "2030 年合并体三情景市值推演（竖线锚定今日 3.41 万亿美元基准，P/S 与 P/E 严格自洽）",
            cards: [
              {
                tag: "乐观情景 · 文明级超级物种",
                title: "物理 AI + 太空算力双爆发，剑指人类首个近 10 万亿企业",
                headline: "$5.5–9.5T",
                tone: "bull",
                range: {
                  min: 5.5,
                  max: 9.5,
                  scaleMax: 10,
                  baseline: 3.41,
                  baselineLabel: "今日基准 $3.41T",
                  unit: "T",
                },
                metrics: [
                  { label: "2030 合并营收", value: "4,000–5,500 亿" },
                  { label: "隐含净利（22–25%）", value: "880–1,375 亿" },
                  { label: "估值倍数", value: "14–17× P/S · 60–70× P/E" },
                ],
                premise: "2027 闯过中美欧审查并跑通防火墙；Cybercab 与无监督 FSD 全球爆发、Optimus 破百万产能、星链破 4,000 万户、Terafab 与 Starmind 获首阶段商业验证。",
                verdict: "同时卡住能源、算力、智能、机器人、通信与太空运力六大咽喉，享受史无前例的垄断溢价。",
              },
              {
                tag: "中性情景 · 高成长科技基建巨头",
                title: "稳健协同兑现，但芯片良率与太空算力延期 2–3 年",
                headline: "$3.2–4.9T",
                tone: "base",
                range: {
                  min: 3.2,
                  max: 4.9,
                  scaleMax: 10,
                  baseline: 3.41,
                  baselineLabel: "今日基准 $3.41T",
                  unit: "T",
                },
                metrics: [
                  { label: "2030 合并营收", value: "2,600–3,500 亿" },
                  { label: "隐含净利（15–18%）", value: "390–630 亿" },
                  { label: "估值倍数", value: "12–14× P/S · ~75–82× P/E" },
                ],
                premise: "合并附带反垄断开放条款艰难落地；星链与储能稳健高增、Robotaxi 区域放量，但 Terafab 与 Starmind 进度慢于预期且 CapEx 长期高企。",
                verdict: "市值稳步消化今日 3.41 万亿起点，回报主要来自主业复利而非估值继续拔高。",
              },
              {
                tag: "悲观情景 · 交易告吹或综合企业泥潭",
                title: "中美审查卡死流产，或合体后遭退租、烧钱与估值打折反噬",
                headline: "$1.8–2.5T",
                tone: "bear",
                range: {
                  min: 1.8,
                  max: 2.5,
                  scaleMax: 10,
                  baseline: 3.41,
                  baselineLabel: "今日基准 $3.41T",
                  unit: "T",
                },
                metrics: [
                  { label: "2030 合并/合计营收", value: "1,800–2,200 亿" },
                  { label: "隐含净利（10–13%）", value: "180–286 亿" },
                  { label: "估值倍数", value: "10–11.5× P/S" },
                ],
                premise: "中美审查否决或特斯拉 50% 全体投票未过导致流产；或勉强合体后遭遇 Anthropic 退租、Terafab 烧钱亏损与资产剥离。",
                verdict: "科幻叙事溢价挤出，重新按硬核制造业与重资产基建定价，出现显著回撤。",
              },
            ],
            gauges: {
              title: "未来 4 个季度（2026 Q4 – 2027 Q4）必盯 7 根指针",
              items: [
                { index: "1", label: "换股协议与薪酬封堵", signal: "2026 底–2027 Q1 签协议，溢价落在 15%–25%、明文堵死 2025 薪酬控制权变更套利漏洞，且 SPCX 未崩盘。" },
                { index: "2", label: "特斯拉全体投票死线", signal: "动员沉默散户跨过全体已发行股本 >50% 赞成红线（弃权=反对），避免卡死在 40%–48%。" },
                { index: "3", label: "中美欧双向防火墙", signal: "拿出同时令北京与华盛顿点头的上海数据隔离 + 美军星盾独立安保方案，不触碰剥离上海工厂红线。" },
                { index: "4", label: "Anthropic 续租动向（2027 Q1）", signal: "盯紧 90 天提前解约窗口：若续约或平滑过渡则稳住 27.9 亿营业利润；若骤撤则立刻承压。" },
                { index: "5", label: "物理 AI 商业兑现（2027 Q2）", signal: "无监督 FSD 如期在美重点州开放，Cybercab 扩城，Optimus 达成 1–2 万台内部部署里程碑。" },
                { index: "6", label: "Terafab 晶圆与 AI5 爬坡", signal: "Grimes County 基地按期开工、Intel 工艺合作顺畅、AI5 如期装车且预算未失控翻倍。" },
                { index: "7", label: "星舰加注与 Bastrop 卫星厂", signal: "星舰跑通首次在轨低温燃料加注；Bastrop 工厂 2027 底如期下线首批 Starmind 测试星。" },
              ],
            },
          },
        },
        en: {
          title: "2030 three-case valuation & seven quarterly gauges",
          stance: "Toward $10T or back to $1.8T—seven concrete gauges over the next four quarters decide the odds",
          summary:
            "Now ground the story in sober math: against today’s $3.41T combined base, all three 2030 scenarios below strictly align revenue, implied net profit, P/S, and P/E. Ignore daily headlines and track the seven verification gauges underneath to spot acceleration or thesis breaks early.",
          scenarios: {
            caption: "2030 three-scenario valuation ruler (vertical marker = $3.41T today; P/S and P/E strictly aligned)",
            cards: [
              {
                tag: "Bull · Civilization-scale titan",
                title: "Physical AI + orbital compute fire together toward $10T",
                headline: "$5.5–9.5T",
                tone: "bull",
                range: {
                  min: 5.5,
                  max: 9.5,
                  scaleMax: 10,
                  baseline: 3.41,
                  baselineLabel: "Today $3.41T",
                  unit: "T",
                },
                metrics: [
                  { label: "2030 revenue", value: "$400–550B" },
                  { label: "Implied net (22–25%)", value: "$88–137.5B" },
                  { label: "Multiples", value: "14–17× P/S · 60–70× P/E" },
                ],
                premise: "Clears US/EU/China via workable firewalls in 2027; global Cybercab/FSD boom, 1M+ Optimus run-rate, 40M+ Starlink subs, and first commercial proof of Terafab & Starmind.",
                verdict: "Controls six civilizational chokepoints at once—earning an unprecedented monopoly premium.",
              },
              {
                tag: "Base · High-growth infra giant",
                title: "Real synergy compounds while moonshots slip 2–3 years",
                headline: "$3.2–4.9T",
                tone: "base",
                range: {
                  min: 3.2,
                  max: 4.9,
                  scaleMax: 10,
                  baseline: 3.41,
                  baselineLabel: "Today $3.41T",
                  unit: "T",
                },
                metrics: [
                  { label: "2030 revenue", value: "$260–350B" },
                  { label: "Implied net (15–18%)", value: "$39–63B" },
                  { label: "Multiples", value: "12–14× P/S · ~75–82× P/E" },
                ],
                premise: "Closes with open-access remedies; Starlink, energy, and regional robotaxis compound well, while Terafab yields and orbital data centers lag with heavy CapEx.",
                verdict: "Grows steadily into today’s $3.41T mark—returns come from execution rather than multiple expansion.",
              },
              {
                tag: "Bear · Blocked deal or conglomerate drag",
                title: "Geopolitics kills closing—or churn and CapEx cut the multiple",
                headline: "$1.8–2.5T",
                tone: "bear",
                range: {
                  min: 1.8,
                  max: 2.5,
                  scaleMax: 10,
                  baseline: 3.41,
                  baselineLabel: "Today $3.41T",
                  unit: "T",
                },
                metrics: [
                  { label: "2030 rev (combined)", value: "$180–220B" },
                  { label: "Implied net (10–13%)", value: "$18–28.6B" },
                  { label: "Multiples", value: "10–11.5× P/S" },
                ],
                premise: "SAMR/DoD block or Tesla vote fails; or post-close Anthropic exits, Terafab burns cash, and Wall Street applies a conglomerate discount.",
                verdict: "Sci-fi premium compresses back toward heavy industrial and capital-intensive hardware valuations.",
              },
            ],
            gauges: {
              title: "Seven quarterly gauges to watch (Q4 2026 – Q4 2027)",
              items: [
                { index: "1", label: "Swap terms & pay-trap fix", signal: "Signed by early ’27 at 15%–25% premium, neutralizing 2025 change-of-control awards without tanking SPCX." },
                { index: "2", label: "Tesla >50% all-shares vote", signal: "Mobilizes retail and index voters past 50% of ALL outstanding shares (abstentions = No)." },
                { index: "3", label: "US-China two-way firewall", signal: "Data-isolation & Starshield security framework accepted by Beijing and Washington without selling Shanghai." },
                { index: "4", label: "Anthropic lease window (Q1 ’27)", signal: "Watch the 90-day exit clause: renewal steadies $2.79B operating income; abrupt exit hits valuation." },
                { index: "5", label: "Physical AI delivery (Q2 ’27)", signal: "Unsupervised FSD opens in key US regions, Cybercab expands cities, and Optimus hits 10k–20k internal units." },
                { index: "6", label: "Terafab ramp & AI5 silicon", signal: "Grimes County groundbreak stays on budget with Intel milestones and on-time AI5 car integration." },
                { index: "7", label: "Starship refueling & Bastrop", signal: "First successful in-orbit cryogenic propellant transfer; initial Starmind test satellites roll off late ’27." },
              ],
            },
          },
        },
      },
    ],
  },
  {
    id: "google",
    shelf: "company",
    updated: "2026-12-01",
    beginnerPick: true,
    frame: {
      zh: {
        title: "读谷歌（Alphabet）深度调研先抓这三问",
        points: [
          "半万亿美元年化营收里，到底谁是眼下最暴利的现金奶牛，谁又是最不怕 AI 颠覆的第一垄断王牌。",
          "为什么谷歌成了唯一不用交「英伟达税」的全栈巨头，AI 会员靠什么让用户觉得白送，用了二十年的搜索还会被替代吗。",
          "一年狂砸约 2,000 亿美元建机房致现金流转负，为什么巴菲特反而掏百亿重仓，而华尔街大佬却裂成两派。",
        ],
      },
      en: {
        title: "Read Alphabet (Google) through three questions",
        points: [
          "Inside a half-trillion-dollar revenue run-rate, which unit prints the fattest cash today—and which holds the most AI-proof monopoly.",
          "How custom TPU chips skip the Nvidia tax, why bundled perks make Google AI memberships feel free, and whether Search will really be replaced.",
          "With ~$200B in 2026 CapEx turning free cash flow negative, why did Berkshire invest $36B while hedge fund titans split in two.",
        ],
      },
    },
    zh: {
      title: "谷歌（Alphabet）全栈 AI 与垄断家底调研",
      stance: "唯一集齐「自研芯片 + 顶级模型 + 公有云 + 十亿级入口」的四层闭环巨头，正站在云爆发与两千亿折旧大考的十字路口",
      blurb: "拆解 2026 Q3 财报勾稽、YouTube 与搜索谁更垄断、TPU 套利经济学、AI 会员捆绑账、巴菲特百亿定增、超三千亿隐形筹码与 2028 三情景估值。",
    },
    en: {
      title: "Alphabet (Google): full-stack AI & monopoly deep dive",
      stance: "The only giant owning custom silicon, frontier models, hyperscale cloud, and billion-user funnels—caught between a doubling cloud and a $200B CapEx test",
      blurb: "Full breakdown of Q3 2026 earnings bridge, YouTube vs Search moats, TPU economics, AI bundle math, Berkshire’s $10B pipe, $360B+ hidden assets, and 2028 scenarios.",
    },
    chapters: [
      {
        id: "empire",
        released: true,
        chart: "pie",
        values: [63.35, 30.71, 14.29, 11.21, 8.02],
        source: "Alphabet 2026 Q3 财报（截至 2026-09-30）与 Nielsen 全美电视收视报告（2026 夏季）",
        zh: {
          title: "半万亿帝国拆账：谁最赚钱，谁才是第一垄断王牌？",
          stance: "搜索是当期最暴利的印钞机，但论零替代品与抗 AI 颠覆，真正的护城河之王是 YouTube",
          summary:
            "把谷歌想象成一座三层商业综合体：一楼大厅收全网搜索过路费（单季 633.5 亿美元，+12%），二楼开着全球最大的免费电视与视频城 YouTube（广告 112.1 亿 + 超 1.25 亿付费会员，年化破 600 亿），后院自建电厂对外卖 AI 云算力（307.1 亿，同比翻倍 +103%）。2026 Q3 合并营收达 1,275.8 亿美元（+25%），合并营业利润 405.8 亿（Services 赚 391.6 亿 + Cloud 赚 111.0 亿 − Other Bets 亏 20.5 亿 − 集团未分配研发法务 76.3 亿，分毫不差）。如果问哪块业务垄断质量最好：答案不是正忙着防 AI 分流的搜索，而是独占全美电视总收视时长 15.8%（稳压 Netflix 第一）、连 AI 视频工具都在帮它降本增产的 YouTube。",
          categories: ["Google 搜索及其他", "Google Cloud 云与算力", "订阅、平台与硬件", "YouTube 广告", "联盟广告及其他对冲"],
          seriesName: "2026 Q3 分部营收结构（十亿美元，总计 $127.58B）",
          suffix: "B",
        },
        en: {
          title: "Inside the $500B+ run-rate: cash cow vs strongest moat",
          stance: "Search prints the most cash today, but YouTube is the most irreplaceable, AI-proof monopoly",
          summary:
            "Picture Alphabet as a three-story mall: the ground floor collects web search tolls ($63.35B in Q3, +12%), the second floor runs the world’s largest TV network YouTube ($11.21B ads + 125M+ paid subscribers, >$60B run-rate), and the backyard power plant sells AI cloud compute ($30.71B, +103% YoY). Q3 2026 revenue hit $127.58B (+25%) with $40.58B in operating income (Services $39.16B + Cloud $11.10B − Other Bets $2.05B − $7.63B unallocated corporate/AI R&D). While Search leads current profits, YouTube holds the cleanest monopoly—capturing a record 15.8% of all US TV watch-time ahead of Netflix and benefiting directly from AI creator tools.",
          categories: ["Google Search & other", "Google Cloud", "Subscriptions, platforms & devices", "YouTube ads", "Network, Other Bets & hedging"],
          seriesName: "Q3 2026 revenue mix ($B, total $127.58B)",
          suffix: "B",
        },
      },
      {
        id: "peers",
        released: true,
        layout: "matrix",
        source: "Alphabet / Microsoft / Amazon / Meta 2026 Q3 财报、Nvidia FY27 Q3 财报及市场一致预期（2026-11-30）",
        zh: {
          title: "五大巨头同台算账：云增速翻倍，标价为何打了七折？",
          stance: "两千亿美元烧钱不是谷歌一家发疯，它在三大云巨头里反而交出了最高增速与最低估值",
          summary:
            "单看谷歌一年砸 2,000 亿美元建机房容易吓一跳，但把隔壁几家账本摊开一比就清楚了：亚马逊全年现金资本开支高达 2,200 亿美元（比谷歌还猛），微软也接近 1,750 亿。同样开连锁云超市，谷歌云体量（单季 307 亿）已追到微软 Azure（332 亿）脚后跟，同比增速（+103%）却是微软和亚马逊的两倍多，预期市盈率（19.4 倍）反而比它们便宜了三到四成。",
          matrix: {
            headers: ["总市值", "预期市盈率", "Q3 云/核心单季", "2026 全年 CapEx", "自研 AI 芯片底牌"],
            rows: [
              { label: "Alphabet (谷歌)", cells: ["~$3.5T", "19.4× (27E)", "GCP $30.7B (+103%)", "$195–205B", "最强：TPU v7/v8 大规模外销"] },
              { label: "Microsoft (微软)", cells: ["~$3.9T", "28–32×", "Azure $33.2B (+48%)", "~$170–175B", "偏弱：强依赖英伟达 GPU"] },
              { label: "Amazon (亚马逊)", cells: ["~$2.8T", "30–35×", "AWS $46.0B (+39.3%)", "~$220B（最高）", "中强：Trainium 自用与出租"] },
              { label: "Meta", cells: ["~$1.6T", "22–25×", "广告 $63.1B (+26%)", "$135–145B", "中等：MTIA 仅限内部推荐与推理"] },
              { label: "Nvidia (英伟达)", cells: ["~$3.63T", "13–16×", "数据中心 $107.6B (+110%)", "轻资产设计", "绝对霸主：Vera Rubin 首季近 $20B"] },
            ],
          },
        },
        en: {
          title: "Big-five peer check: double the cloud growth at a 35% discount",
          stance: "Massive AI CapEx is industry-wide—yet Alphabet pairs the fastest cloud growth with the lowest cloud-giant multiple",
          summary:
            "Seeing Alphabet spend ~$200B on data centers looks alarming in isolation—until you open rival ledgers: Amazon guides ~$220B in 2026 cash CapEx and Microsoft tracks near ~$175B. Among the three cloud supermarkets, Google Cloud ($30.7B) now trails Azure ($33.2B) by a hair while growing more than twice as fast (+103% vs +48% and +39.3%), yet trades at ~19.4× 2027E earnings—roughly 30–40% cheaper than Microsoft and Amazon.",
          matrix: {
            headers: ["Market cap", "Forward P/E", "Q3 cloud / core", "2026 CapEx", "Custom AI silicon"],
            rows: [
              { label: "Alphabet", cells: ["~$3.5T", "19.4× (27E)", "GCP $30.7B (+103%)", "$195–205B", "Strongest: TPU v7/v8 sold externally"] },
              { label: "Microsoft", cells: ["~$3.9T", "28–32×", "Azure $33.2B (+48%)", "~$170–175B", "Light: heavy reliance on Nvidia"] },
              { label: "Amazon", cells: ["~$2.8T", "30–35×", "AWS $46.0B (+39.3%)", "~$220B (highest)", "Solid: Trainium / Inferentia"] },
              { label: "Meta", cells: ["~$1.6T", "22–25×", "Ads $63.1B (+26%)", "$135–145B", "Internal only (MTIA)"] },
              { label: "Nvidia", cells: ["~$3.63T", "13–16×", "Data Center $107.6B (+110%)", "Fabless", "Dominant: Vera Rubin ~$20B ramp"] },
            ],
          },
        },
      },
      {
        id: "profit-bridge",
        released: true,
        layout: "bridge",
        source: "Alphabet 2026 Q3 季报与 Form 10-Q（截至 2026-09-30）、Anthropic 招股书（2026-11）",
        zh: {
          title: "利润排雷：为什么净利“跌 24%”，行情软件却显示 15 倍市盈率？",
          stance: "炒股软件上的静态 15 倍市盈率是会计幻觉，下季度还会再出一次千亿级数字假象",
          summary:
            "就像一家红火餐馆今年炒菜多赚了 30%，只因老板早年入股隔壁火箭厂（SpaceX），这季度火箭厂股价回落，会计按规矩记了 82.2 亿美元纸面减值，外人只看最后一行还以为餐馆生意垮了。反过来，2026 年前 9 个月这类股权浮盈累计高达 1,273 亿美元（超过主业利润），又把过去 12 个月表观静态市盈率硬压到 14–15 倍。提前打个预防针：Anthropic 刚在 11 月完成史上最大 IPO，谷歌所持 13.7% 股权将在 2026 四季报再度制造上千亿美元账面暴增——看谷歌永远只盯 405.8 亿主业营业利润！",
          bridge: {
            caption: "Alphabet 2026 Q3：从主业营业利润到账面 GAAP 净利润拆解（十亿美元）",
            steps: [
              {
                label: "主业营业利润（Operating Income）",
                value: 40.58,
                kind: "base",
                display: "$40.58B",
                note: "真本事硬指标：同比增长 +30%，合并营业利润率升至 31.8%（其中云利润率飙至 36.2%）。",
              },
              {
                label: "− 其他非经营亏损（SpaceX 等股价回调）",
                value: 8.22,
                kind: "sub",
                display: "−$8.22B",
                note: "去年同期为 +127.6 亿美元浮盈，单季正负落差近 210 亿，主要是 SpaceX 上市后三季度股价波动所致。",
              },
              {
                label: "− 所得税费用（Income Taxes）",
                value: 5.89,
                kind: "sub",
                display: "−$5.89B",
                note: "扣除税费后的常规调节项。",
              },
              {
                label: "= 账面 GAAP 净利润（同比表观 −24%）",
                value: 26.47,
                kind: "total",
                display: "$26.47B",
                note: "排雷结论：切忌被单季 −24% 吓跑，也别被前 9 月浮盈压出的 15 倍静态 PE 骗进场，真实 27E 主业 PE 约 19.4 倍。",
              },
            ],
          },
        },
        en: {
          title: "Profit trap: why did GAAP net fall 24% while trailing P/E looks like 15×?",
          stance: "Screeners showing 14–15× trailing P/E are distorted by equity swings—and Q4 will trigger another $100B+ paper spike",
          summary:
            "Imagine a thriving restaurant whose kitchen profit jumped 30%, yet its bottom line shrank because shares the owner bought years ago in a rocket maker (SpaceX) dipped this quarter. Conversely, across the first nine months of 2026 Alphabet booked $127.3B in equity gains—artificially compressing trailing P/E to 14–15×. Heads-up for Q4 2026 earnings: Anthropic’s blockbuster November IPO will revalue Alphabet’s 13.7% stake into marketable securities and create another massive non-operating windfall. Anchor strictly on $40.58B of core operating income.",
          bridge: {
            caption: "Alphabet Q3 2026: core operating income to GAAP net income bridge ($B)",
            steps: [
              {
                label: "Core operating income",
                value: 40.58,
                kind: "base",
                display: "$40.58B",
                note: "Recurring operational power: up +30% YoY with operating margin expanding to 31.8% (Cloud at 36.2%).",
              },
              {
                label: "− Other income / expense loss (SpaceX mark-to-market)",
                value: 8.22,
                kind: "sub",
                display: "−$8.22B",
                note: "Nearly a $21B swing vs Q3 2025’s +$12.76B gain, driven by Q3 share-price pullback in SpaceX.",
              },
              {
                label: "− Income tax provision",
                value: 5.89,
                kind: "sub",
                display: "−$5.89B",
                note: "Quarterly tax provision after non-operating adjustments.",
              },
              {
                label: "= Reported GAAP net income (headline −24% YoY)",
                value: 26.47,
                kind: "total",
                display: "$26.47B",
                note: "Valuation rule: ignore both Q3’s −24% optical drop and the 15× trailing P/E mirage; normalized 2027E P/E is ~19.4×.",
              },
            ],
          },
        },
      },
      {
        id: "tpu",
        released: true,
        layout: "thesis",
        source: "Google Cloud 发布材料、SemiAnalysis / InferenceX 基准评测与供应链调研（2026）",
        zh: {
          title: "自研芯片 TPU 破局：免交“英伟达税”，反手租给死敌与苹果",
          stance: "Google Cloud 利润率冲上 36.2% 不是靠涨价，而是把十年自研芯片变成了对外赚钱的印钞机",
          summary:
            "别的云大厂像开网约车公司，全得排队高价买同一家豪车厂（英伟达）的轿车；谷歌十年前就自己造出了省油耐跑的专车（TPU），不仅自家拉客成本砍掉一大截，2026 年还把整支车队成批租给外部大客户。",
          points: [
            {
              judge: "TPU v7（Ironwood）把单位推理成本打下来，绕开英伟达高毛利溢价",
              contrast: {
                left: "+50%",
                leftLabel: "特定 FP8 推理性价比领先 B200",
                right: "36.2%",
                rightLabel: "Google Cloud Q3 营业利润率",
              },
              anchor: "2026 年 4 月全面商用的第七代 TPU Ironwood 配备 192GB HBM3E、单集群扩展至 9,216 颗芯片；InferenceX 第三方评测显示其在特定多轮推理档位性价比最高领先基准 B200 约 50%。",
              so: "别人买显卡是在给英伟达交七成毛利的过路费，谷歌用自家芯片跑云和 Gemini，省下的全是实打实的利润率。",
            },
            {
              judge: "下一代 TPU v8 一拆为二，引入“博通 + 联发科”双供应商防卡脖子",
              contrast: {
                left: "9,600 颗",
                leftLabel: "8t（博通设计）训练超算集群",
                right: "288 GB",
                rightLabel: "8i（联发科设计）大内存推理芯片",
              },
              anchor: "瞄准 2027 下半年商用的第八代不再一刀切，而是拆成训练专用线 Sunfish（8t，联手博通）与推理专用线 Zebrafish（8i，引入联发科，目标再提 ~80% 性价比），共享台积电先进制程与多源 HBM4。",
              so: "既精准押注“未来八成算力消耗在 Agent 推理”，又打破单一芯片设计商独大，压低供应链议价成本。",
            },
            {
              judge: "打破“仅限自用”传统，拿下 Anthropic、苹果与甲骨文巨额算力合同",
              contrast: {
                left: "+103%",
                leftLabel: "Q3 Google Cloud 营收同比暴增",
                right: "3 大巨头",
                rightLabel: "Anthropic / Apple / Oracle 外部买单",
              },
              anchor: "过去 TPU 只在谷歌内部消化，2025–2026 年成功作为云服务与系统方案大规模对外输出，连头号大模型对手 Anthropic 和向来挑剔的苹果都签下重磅算力承诺。",
              so: "外部高毛利订单反过来分摊芯片研发固定成本，验证了谷歌云的高利润率具备长期壁垒而非短期缺卡红利。",
            },
            {
              judge: "清醒认知边界：头部大厂爱省钱选 TPU，中小公司图省事仍认英伟达",
              contrast: {
                left: "JAX / XLA",
                leftLabel: "谷歌深度定制高性价比栈",
                right: "CUDA",
                rightLabel: "英伟达开箱即用通用护城河",
              },
              anchor: "尽管谷歌已大幅打通 PyTorch 与 vLLM 生态，但迁移底层算子仍需顶尖工程团队调优，普通企业缺乏改造能力。",
              so: "TPU 不会消灭英伟达，但它牢牢切走了全球最肥的一块蛋糕——超大规模头部 AI 实验室的长期推理账单。",
            },
          ],
        },
        en: {
          title: "Custom TPU silicon: skipping the Nvidia tax and selling to rivals",
          stance: "Google Cloud’s 36.2% operating margin comes from turning a decade of internal chip R&D into an external profit engine",
          summary:
            "Most cloud giants run ride-hailing fleets that must buy pricey luxury cars from one automaker (Nvidia). Google spent a decade building its own fuel-efficient fleet (TPUs)—cutting internal serving costs and now leasing massive fleets to outside giants.",
          points: [
            {
              judge: "TPU v7 (Ironwood) slashes token serving cost by bypassing merchant GPU markups",
              contrast: {
                left: "+50%",
                leftLabel: "FP8 perf/$ edge vs baseline B200",
                right: "36.2%",
                rightLabel: "Q3 Google Cloud operating margin",
              },
              anchor: "Generally available since April 2026, seventh-gen Ironwood packs 192GB HBM3E and scales to 9,216-chip pods; third-party InferenceX benchmarks show up to ~50% better performance-per-dollar in targeted FP8 serving brackets.",
              so: "Avoiding merchant GPU retail margins flows straight into Google Cloud’s operating profitability and Gemini’s token economics.",
            },
            {
              judge: "TPU v8 splits training from inference and pairs Broadcom with MediaTek",
              contrast: {
                left: "9,600 chips",
                leftLabel: "8t (Broadcom) training superpod",
                right: "288 GB",
                rightLabel: "8i (MediaTek) inference memory",
              },
              anchor: "Targeting late-2027 GA on TSMC advanced nodes, Google bifurcated v8 into Sunfish (8t training with Broadcom) and Zebrafish (8i inference with MediaTek, targeting ~80% perf/$ gains) backed by multi-sourced HBM4.",
              so: "Dual-sourcing ASIC partners curbs supplier pricing power while tailoring silicon for multi-turn agentic inference.",
            },
            {
              judge: "External commercialization wins Anthropic, Apple, and Oracle commitments",
              contrast: {
                left: "+103%",
                leftLabel: "Q3 Google Cloud revenue YoY",
                right: "Top 3",
                rightLabel: "Anthropic, Apple & Oracle deals",
              },
              anchor: "Breaking its internal-only tradition, Google scaled TPUs to external cloud and enterprise buyers—anchoring multi-gigawatt and system commitments with leading AI labs.",
              so: "External revenue amortizes silicon R&D faster, proving Cloud’s margin leap is structural rather than a temporary shortage spike.",
            },
            {
              judge: "Realistic boundary: hyperscalers pick TPUs for TCO; mainstream enterprises stick to CUDA",
              contrast: {
                left: "JAX / XLA",
                leftLabel: "Hyperscale TCO optimization",
                right: "CUDA",
                rightLabel: "Zero-friction general enterprise default",
              },
              anchor: "Even with PyTorch and vLLM support, squeezing peak TPU efficiency favors elite engineering teams over smaller IT shops.",
              so: "TPUs won’t displace Nvidia everywhere, but they capture the highest-volume prize: frontier AI inference at scale.",
            },
          ],
        },
      },
      {
        id: "membership",
        released: true,
        layout: "compare",
        source: "Google One / Google AI 官方订阅方案与产品公告（截至 2026-12）",
        zh: {
          title: "AI 会员争夺战：为什么大量用户最终把月费交给了谷歌？",
          stance: "对手收 20 美元只卖一个对话框，谷歌把全家人要用的云盘、办公套件和 YouTube 会员打包白送",
          summary:
            "这就像办商场会员卡：隔壁精品店收 20 美元只让你进一间 VIP 问答室；谷歌收 19.99 美元（Pro 档），直接送你全家共享的大仓库（5TB 云盘）、整套智能办公桌（Docs/Gmail）和每月 10 美元开发抵扣券，重度 Ultra 档甚至把价值 22.99 美元/月的 YouTube 家庭版 6 人免广告会员包了进去。对本来就要买相册空间和看视频的用户来说，顶级 AI 几乎等于倒贴白送。",
          compare: {
            left: {
              name: "Google AI 生态捆绑包（Plus $4.99 / Pro $19.99 / Ultra $99.99+）",
              lines: [
                "捆绑性价比倒挂：Pro 送 5TB 家庭共享云盘 + 每月 $10 Cloud API 抵扣；Ultra 送 20TB+ 云盘 + 完整 YouTube Premium 家庭版（6人免广告+音乐）",
                "零搬运个人上下文锁死：Gmail 邮件、Drive/Docs 文档、Photos 相册、Calendar 日程原生一键读写，无需反复上传下载",
                "自研 TPU 算力底气：从 Gemini 3 到 Gemini 4（Hydrogen / Argon / Neon / Carbon 分层），同价位给足多模态长视频额度，月活破 10 亿",
                "全价格带收割：$4.99/月 Plus 档（400GB 云盘）+ 高校学生折扣卡位下沉与年轻人群；Ultra 优先解锁 Antigravity 开发平台与 Spark 助手",
              ],
            },
            right: {
              name: "纯大模型独立订阅（ChatGPT / Claude $20 – $200/月）",
              lines: [
                "权益单一：月费几乎全部对应“独立聊天窗口 + 模型算力配额”，不含家庭云盘存储、无长视频流媒体免广告权益",
                "高上下文搬运摩擦：处理个人邮件、历史表格与家庭相册时需手动导出上传或配置第三方连接器，迁移门槛低",
                "外购算力成本硬约束：底层高度依赖租赁或采购英伟达 GPU，面对高频长上下文推理与家庭共享时毛利压力更重",
                "核心优势仍在极客心智：ChatGPT 占先发对话习惯，Claude 占企业编程高地，但在大众家庭综合续费账本上难拼谷歌全家桶",
              ],
            },
          },
        },
        en: {
          title: "The AI subscription war: why everyday users pick Google’s plan",
          stance: "Rivals charge $20 for a standalone chat box; Google bundles family cloud storage, Workspace, and YouTube so the AI feels free",
          summary:
            "Think of mall memberships: a boutique rival charges $20/month just to enter one consulting room. Google’s $19.99 AI Pro plan hands your family a 5TB storage warehouse, native AI inside Gmail/Docs, and $10 in monthly Cloud API credits—while Ultra ($99.99–$199.99) throws in 20TB+ storage and a full 6-person YouTube Premium Family plan. For households already paying for storage or YouTube, Gemini’s marginal price drops near zero.",
          compare: {
            left: {
              name: "Google AI ecosystem bundle (Plus $4.99 / Pro $19.99 / Ultra $99.99+)",
              lines: [
                "Inverted bundle math: Pro includes 5TB shared storage + $10/mo Cloud API credit; Ultra packs 20TB+ storage + full YouTube Premium Family (6 seats)",
                "Zero-friction personal context: native read/write across Gmail, Drive, Docs, Photos, and Calendar without manual file uploads",
                "TPU-backed quota generosity: spans Gemini 3 to Gemini 4 (Hydrogen / Argon / Neon / Carbon tiers), pushing Gemini app ecosystem past 1B MAUs",
                "Full price-ladder coverage: $4.99 Plus (400GB) + student promos capture budget users; Ultra unlocks Antigravity agent IDE & Gemini Spark",
              ],
            },
            right: {
              name: "Standalone model subscriptions (ChatGPT / Claude $20–$200/mo)",
              lines: [
                "Single-utility bill: monthly fee buys chat access and compute quotas alone—no terabyte cloud backup or ad-free video streaming",
                "Context-switching friction: analyzing personal inboxes, spreadsheets, or photo libraries requires manual uploads or third-party connectors",
                "External GPU cost floor: heavy reliance on rented merchant GPUs limits how aggressively family sharing and multimodal quotas can be subsidized",
                "Enduring specialist edge: ChatGPT leads consumer mindshare and Claude leads coding, but matching Google’s household bundle economics is tough",
              ],
            },
          },
        },
      },
      {
        id: "search",
        released: true,
        layout: "thesis",
        source: "StatCounter（2026-10）、Similarweb、Alphabet 2026 Q3 财报、美国联邦法院反垄断裁决与欧盟委员会公告",
        zh: {
          title: "灵魂拷问：用了二十年的谷歌搜索，还会被替代吗？",
          stance: "“十条蓝色链接”正在死去，但谷歌作为全球掏钱包买东西第一入口的霸权并没有动摇",
          summary:
            "把网上查资料分成两拨人就全明白了：问菜谱、改简历、查代码的顾客确实大量去了隔壁聊天室（ChatGPT），但真正准备掏钱比机票、找附近修水管、挑跑鞋的人，还是回到商品价目表和商家地图最全的超级百货大楼（Google）。",
          points: [
            {
              judge: "份额与真金白银双验证：“搜索崩塌论”在 2026 年被硬数据证伪",
              contrast: {
                left: "91.04%",
                leftLabel: "2026.10 全球传统网页搜索份额",
                right: "+12%",
                rightLabel: "Q3 搜索单季营收 $633.5 亿同比增速",
              },
              anchor: "StatCounter 显示微软 Bing 份额仅 4.77%；更重要的是谷歌搜索在年化超 2,500 亿美元的巨无霸基数上依然保持 12% 同比增长。",
              so: "如果搜索真在被迅速颠覆，广告主绝不可能每个季度还往里面多砸近七十亿美元真金白银。",
            },
            {
              judge: "流量分层真相：ChatGPT 抢走的是“不赚钱问答”，谷歌守住的是“高商业意图”",
              contrast: {
                left: ">56%",
                leftLabel: "ChatGPT 占独立 AI 网页流量（Gemini ~25%）",
                right: "高转化闭环",
                rightLabel: "Shopping Graph + Google Maps 商家竞价",
              },
              anchor: "百科解释、写代码与翻译总结在传统搜索里本来就不怎么挂广告；而比价购物、本地生活、机酒金融强依赖实时商品库、地图点评与成熟竞价系统。",
              so: "纯聊天机器人拿走了大量“只看不买”的流量，谷歌却把利润最肥的“交易收银台”攥在手里。",
            },
            {
              judge: "AI Overviews 的商业悖论：自然外跳大跌，反而逼广告主更抢顶部付费位",
              contrast: {
                left: "−38% ~ −58%",
                leftLabel: "出现 AI 摘要时传统自然链接点击降幅",
                right: "量价齐升",
                rightLabel: "付费点击双位数增长 · CPC 温和上行",
              },
              anchor: "谷歌主动把 AI Overviews 和 AI Mode 铺向数十亿用户，把传统免费链接挤到屏幕下方，迫使商家更依赖购买顶部推广位；目前唯独深度对话 AI Mode 变现率仍在追赶传统搜索。",
              so: "免费内容站承受了流量阵痛，谷歌自己的广告收银机反而守住了增长韧性。",
            },
            {
              judge: "欧美反垄断“核弹”拆除：免于分拆 Chrome 与安卓，苹果甚至出面力挺谷歌",
              contrast: {
                left: "0 分拆",
                leftLabel: "美国两案均驳回强拆 Chrome/Android/AdX",
                right: "€8.9 亿",
                rightLabel: "欧盟 DMA 自我优待与 Play 反引导罚单",
              },
              anchor: "美国法院仅限制默认搜索合同最长 1 年一签并共享部分索引数据（DOJ 仍在上诉求彻底禁绝分成）；有趣的是每年收谷歌约 200 亿美元 TAC 分成的苹果主动提交意见书力挺谷歌付费权，并推进 Siri 接入 Gemini。",
              so: "伤筋动骨的分家风险基本解除，未来转入每年交点罚款、改改合同条款的长期消耗战。",
            },
          ],
        },
        en: {
          title: "Will Google Search be replaced? Ad math & global antitrust",
          stance: "Ten blue links are dying, but Google’s grip on high-intent commercial queries remains intact",
          summary:
            "Split online queries into two crowds: people asking for recipes, essay edits, or code fixes have flocked to chat rooms (ChatGPT), while shoppers comparing flights, local plumbers, or running shoes still walk into the department store with live prices and maps (Google).",
          points: [
            {
              judge: "Share and cash flow refute the ‘Search is dead’ narrative",
              contrast: {
                left: "91.04%",
                leftLabel: "Oct 2026 global web search share",
                right: "+12%",
                rightLabel: "Q3 Search revenue YoY ($63.35B)",
              },
              anchor: "StatCounter puts Bing at just 4.77%, while Google Search grew 12% YoY atop a quarter-trillion-dollar annual run-rate.",
              so: "Advertisers don’t wire billions more every quarter into a dying funnel.",
            },
            {
              judge: "Query stratification: chatbots win unmonetized Q&A, Google keeps commercial intent",
              contrast: {
                left: ">56%",
                leftLabel: "ChatGPT share of standalone AI web traffic",
                right: "Closed loop",
                rightLabel: "Shopping Graph + Maps + ad auctions",
              },
              anchor: "Coding help and concept summaries rarely carried ads anyway; transactional queries rely on live merchant inventory, local reviews, and auction plumbing.",
              so: "Chatbots absorbed zero-margin curiosity while Google kept the cash register.",
            },
            {
              judge: "The AI Overviews paradox: organic clicks plunge, pushing advertisers into paid slots",
              contrast: {
                left: "−38% to −58%",
                leftLabel: "Organic outbound click drop under AIO",
                right: "Resilient",
                rightLabel: "Paid clicks up double digits · CPC steady",
              },
              anchor: "Pushing organic blue links below AI summaries forces brands to bid on top sponsored placements; only deep conversational AI Mode still lags classic search monetization.",
              so: "Web publishers bore the traffic hit while Google’s ad engine stayed surprisingly durable.",
            },
            {
              judge: "Antitrust nuclear risk cleared: no breakup of Chrome or Android, and Apple backs Google",
              contrast: {
                left: "No breakup",
                leftLabel: "US courts rejected Chrome/Android/AdX divestiture",
                right: "€890M",
                rightLabel: "EU DMA fines (Shopping + Play steering)",
              },
              anchor: "US courts capped default contracts at 1-year terms with limited index sharing instead of structural breakups; as DOJ appeals to ban ~$20B Safari TAC payouts, Apple filed in support of Google while integrating Gemini into Siri.",
              so: "Existential breakup risk has faded into manageable regulatory friction and annual contract renewals.",
            },
          ],
        },
      },
      {
        id: "culture",
        released: true,
        layout: "flow",
        source: "Alphabet 2026 委托书（DEF 14A，截至 2026-04-06）、2026 Q3 Form 10-Q 与组织调整报道",
        zh: {
          title: "文化与治理重塑：从“硅谷养老院”切换至战时 AI 机器",
          stance: "创始人归位把大象逼出了创业速度，但绝对投票权也意味着小股东拦不住烧钱与增发",
          summary:
            "谷歌发明了大模型的底层架构 Transformer，当年却因内部山头林立、福利太好怕砸招牌而被对手抢了先机。2025–2026 年这头巨象彻底换了活法——同时看清它的三层股权账本，你也就懂了买 GOOGL 还是买 GOOG 的标准答案。",
          flow: {
            caption: "三大战时组织变革 + 一项三层股权与股本稀释警示",
            kickers: ["过去痛点", "战时重塑", "经营兑现"],
            stages: [
              {
                title: "Sundar Pichai 铁腕集权：全面推行 AI Everywhere",
                badge: "组织推墙",
                tone: "fast",
                bottleneck: "早期科研实验室各自为政、只发论文不管落地，产品审批链条冗长且非核心编制膨胀。",
                catalyst: "CEO 强行打通模型研发与搜索、云、办公产品线，扁平化层级、严控人员扩张，一切预算向算力 ROI 让路。",
                result: "合并营业利润率逆势推高至 31.8%，AI 功能在十亿级产品矩阵中按月快速铺开。",
                metric: "Q3 合并营收 +25%，营业利润 +30% 快于营收增速。",
              },
              {
                title: "联合创始人 Sergey Brin 重返山景城一线写代码",
                badge: "创始人督战",
                tone: "fast",
                bottleneck: "大公司官僚惯性拖慢模型迭代，工程师文化一度偏向安稳守成。",
                catalyst: "Brin 直接驻扎核心研发团队参与编码与技术拍板，把车库创业期的高压迭代节奏重新注入团队。",
                result: "从 Gemini 3 到 Gemini 4 多档模型闪电迭代，彻底扭转外界对谷歌“起大早赶晚集”的印象。",
                metric: "Gemini App 月活突破 10 亿，衍生出 Antigravity 与 Spark 等 Agent 新品。",
              },
              {
                title: "DeepMind 告别独立象牙塔，转向工业级模型引擎",
                badge: "科研转商用",
                tone: "mid",
                bottleneck: "伦敦 DeepMind 历史上保持浓厚学术自治色彩，纯长线探索与商业交付存在温差。",
                catalyst: "诺奖得主 Demis Hassabis 转向 Alphabet 首席科学家统筹长远 AGI 与制药，Gemini 日常工程交付交由务实派掌舵。",
                result: "科研底座直接服务云与消费端变现，但部分纯学术理想派人才选择离职创业。",
                metric: "旗下 AI 制药 Isomorphic Labs 于 2026 年 11 月获 50 亿美元 C 轮融资。",
              },
              {
                title: "治理与稀释警示：52.7% 创始人铁票与总股本反增",
                badge: "⚠️ 股东必看",
                tone: "warn",
                bottleneck: "Page 与 Brin 凭 1 股 10 票的非上市 B 类股锁死 52.7% 投票权，外部股东无力干预 2,000 亿烧钱或 6 月 800 亿股权融资。",
                catalyst: "Q3 股权激励（SBC）飙至 86.3 亿美元（占营收 6.8%），同时公司暂停股票回购（$0），叠加 6 月增发新股。",
                result: "稀释后总股本由去年 122.03 亿股反增至 123.68 亿股（+1.35%）。选股口诀：1 票的 GOOGL 与 0 票的 GOOG 分红权益完全一样，谁便宜买谁（11/30 收盘 GOOG 便宜 1.15%）。",
                metric: "Page 27.4% + Brin 25.3% = 52.7% 投票权；剩余回购授权 695 亿美元待重启。",
              },
            ],
          },
        },
        en: {
          title: "Culture & governance: from academic campus to wartime AI machine",
          stance: "Founder urgency restored startup speed, while 52.7% insider voting control leaves public holders along for the CapEx ride",
          summary:
            "Google invented the Transformer yet initially let rivals steal the spotlight due to silos and caution. Across 2025–2026 management rewired the culture for industrial speed—and understanding its tri-class share math makes choosing between GOOGL and GOOG effortless.",
          flow: {
            caption: "Three wartime cultural shifts + one governance & share-dilution warning",
            kickers: ["Legacy drag", "Wartime shift", "Outcome"],
            stages: [
              {
                title: "Sundar Pichai centralizes command around ‘AI Everywhere’",
                badge: "Silo teardown",
                tone: "fast",
                bottleneck: "Research labs published papers in isolation while product sign-offs lagged and non-core headcount bloated.",
                catalyst: "Flattened hierarchies, strict headcount discipline, and forced integration of Gemini across Search, Cloud, and Workspace.",
                result: "Consolidated operating margin climbed to 31.8% even as AI shipped across billion-user funnels.",
                metric: "Q3 revenue +25% YoY; operating income +30% YoY.",
              },
              {
                title: "Co-founder Sergey Brin returns to the Mountain View trenches",
                badge: "Founder intensity",
                tone: "fast",
                bottleneck: "Big-company bureaucracy slowed training loops and bred risk-averse engineering habits.",
                catalyst: "Brin embedded directly with Gemini engineers, writing code and enforcing startup-grade iteration velocity.",
                result: "Rapid progression from Gemini 3 into the Gemini 4 model family closed the frontier perception gap.",
                metric: "Gemini ecosystem passed 1B MAUs alongside Antigravity and Spark launches.",
              },
              {
                title: "DeepMind pivots from autonomous lab to commercial engine",
                badge: "Lab to product",
                tone: "mid",
                bottleneck: "DeepMind’s historic academic autonomy in London sat a step removed from quarterly product shipping.",
                catalyst: "Demis Hassabis stepped up to Alphabet Chief Scientist overseeing AGI horizons and Isomorphic Labs, handing daily Gemini delivery to pragmatic engineering leads.",
                result: "Tighter commercial execution, paired with natural turnover among pure academic researchers.",
                metric: "Spin-out Isomorphic Labs raised a $5B Series C in November 2026.",
              },
              {
                title: "Governance & dilution check: 52.7% insider lock and +1.35% share creep",
                badge: "⚠️ Dilution watch",
                tone: "warn",
                bottleneck: "Page and Brin hold 52.7% voting power via 10-vote Class B shares—meaning outside investors cannot block $200B CapEx or June’s $80B equity raise.",
                catalyst: "Q3 SBC jumped to $8.63B (6.8% of revenue) while share buybacks paused ($0) atop June’s share issuance.",
                result: "Diluted shares rose +1.35% YoY (12.20B → 12.37B), reversing years of shrinkage. Ticker rule: 1-vote GOOGL and 0-vote GOOG share identical economics—simply buy whichever trades cheaper (GOOG by 1.15% on Nov 30).",
                metric: "Page 27.4% + Brin 25.3% = 52.7% votes; $69.5B buyback authorization waiting.",
              },
            ],
          },
        },
      },
      {
        id: "buffett",
        released: true,
        layout: "timeline",
        source: "SEC Form 13F（截至 2026-09-30，2026-11-16 披露）与 Alphabet 2026 年 6 月股权融资公告",
        zh: {
          title: "巴菲特百亿定增与华尔街大分裂：谁在买，谁在撤？",
          stance: "看五年垄断的老钱趁扩建打折重仓压舱，看下季现金流的快钱嫌折旧太重先撤为敬",
          summary:
            "这幕分歧就像老字号大酒楼停发红包、还发新股筹钱把整条街买下来扩建中央厨房：巴菲特和李录盯着五年后没人抢得走的垄断地段往里冲（目前现价约 295 美元，比伯克希尔 6 月约 350 美元的定增成本还便宜约 15%）；而索罗斯门徒 Druckenmiller、Ackman 和 Tepper 则不愿陪坐两年的现金流冷板凳。",
          timeline: [
            { when: "2025 Q3 破冰", what: "伯克希尔哈撒韦首次披露建仓约 1,790 万股 Alphabet（当时市值约 49 亿美元），巴菲特证实由其亲自拍板，弥补早年错失谷歌的著名遗憾。" },
            { when: "2026.06 百亿定增", what: "谷歌启动史无前例的 800 亿美元股权融资扩建 AI 算力；新任 CEO Greg Abel 与巴菲特绕开二级市场，直接认购 100 亿美元定增（50 亿 GOOGL @$351.81 + 50 亿 GOOG @$348.20）。" },
            { when: "2026 Q3 坚守与买入派", what: "11 月中旬披露的 Q3 13F 显示：伯克希尔持仓 1.0598 亿股（363.7 亿美元，占组合 12.0%）一股未动；李录（喜马拉雅资本）重仓占美股组合高达 45%–48% 纹丝不动；TCI 稳守，Viking Global 逆势新建仓 173 万股。" },
            { when: "2026 Q3 减持与清仓派", what: "同一份 13F 里宏观与对冲大佬集中撤退：Bill Ackman 与 Stanley Druckenmiller 彻底清仓，David Tepper 大砍 45%–46% 转投 Oracle/美光，Tiger Global 减持 42%，段永平年中大幅削减正股敞口（含卖 Put 策略未在 13F 体现）。" },
          ],
        },
        en: {
          title: "Berkshire’s $10B pipe & the great superinvestor split",
          stance: "Five-year moat buyers are averaging in below Buffett’s $350 pipe, while macro and FCF traders step aside",
          summary:
            "Picture a landmark restaurant pausing buybacks and issuing shares to buy the whole block for a giant central kitchen: multi-year compounding legends like Berkshire and Li Lu hold tight (with today’s ~$295 stock sitting ~15% below Berkshire’s ~$350 June private-placement price), while macro and momentum funds refuse to sit through negative quarterly free cash flow.",
          timeline: [
            { when: "Q3 2025 Entry", what: "Berkshire Hathaway surprises Wall Street with an initial 17.9M-share Alphabet stake (~$4.9B), personally initiated by Warren Buffett after years of regretting missing Google." },
            { when: "Jun 2026 $10B Pipe", what: "Inside Alphabet’s historic $80B AI infrastructure equity raise, new Berkshire CEO Greg Abel and Buffett invest $10B directly ($5B GOOGL @$351.81 + $5B GOOG @$348.20)." },
            { when: "Q3 2026 High-Conviction Bulls", what: "Mid-November 13F filings show Berkshire holding all 105.98M shares ($36.37B, 12.0% of portfolio); Li Lu’s Himalaya Capital keeps 45–48% of its US 13F in Alphabet; TCI holds steady and Viking Global initiates 1.73M shares." },
            { when: "Q3 2026 Sellers & Exits", what: "Bill Ackman and Stanley Druckenmiller exit completely; David Tepper cuts 45–46% (rotating to Oracle/Micron); Tiger Global trims 42%; Duan Yongping scales back direct shares mid-year alongside options strategies." },
          ],
        },
      },
      {
        id: "capex",
        released: true,
        chart: "line",
        values: [21, 31, 60, 88],
        source: "Alphabet 2026 Q3 Form 10-Q、Kairos Power / Constellation 核电协议及卖方折旧模型估算",
        zh: {
          title: "两千亿美元豪赌与折旧洪峰：钱和电够烧到拐点吗？",
          stance: "2026 年痛在现金流转负，2027–2028 年真正的考题是每年近九百亿美元的机器折旧账单",
          summary:
            "买两千亿美元服务器就像分期买重卡车队：第一年只是账上活钱流出去（Q3 单季 CapEx 513.6 亿，自由现金流 −90.6 亿，连续两季为负），真正的利润大考在后三年——按 5–6 年摊销，年度折旧将从 2025 年约 210 亿一路爬向 2028 年近 880 亿美元，每个月硬扣利润表。好在谷歌底牌够硬：账上躺着 2,651 亿美元现金与有价证券（对比长债 1,251 亿），连最卡脖子的电也提前锁了 1.39 吉瓦核电（Kairos Power 500 MW 小型核反应堆 + Constellation 890 MW 核电长协）。",
          categories: ["2025", "2026E", "2027E", "2028E"],
          seriesName: "年度固定资产折旧爬坡路径估算（十亿美元）",
          suffix: "B",
        },
        en: {
          title: "The $200B CapEx bet & coming depreciation wave: enough cash and power?",
          stance: "2026 hurts free cash flow, while 2027–2028 tests margins with ~$88B in annual depreciation",
          summary:
            "Buying $200B of AI servers works like financing a heavy truck fleet: year one drains cash (Q3 CapEx hit $51.36B, pushing FCF to −$9.06B for a second straight quarter), while years two through four hit the income statement as annual depreciation climbs from ~$21B in 2025 toward ~$88B by 2028. Alphabet’s cushion is fortress-grade: $265.1B in cash and marketable securities against $125.1B in long-term debt, plus 1.39 GW of locked nuclear power (500 MW Kairos Power SMRs + 890 MW Constellation PPA).",
          categories: ["2025", "2026E", "2027E", "2028E"],
          seriesName: "Estimated annual depreciation ramp ($B)",
          suffix: "B",
        },
      },
      {
        id: "options",
        released: true,
        layout: "horizons",
        source: "Anthropic 与 SpaceX 2026 上市文件、Waymo / Isomorphic 融资公告、Wiz 交割公告及 Android XR 发布信息",
        zh: {
          title: "三层增长与超三千亿隐形金库：被广告掩盖的帝国",
          stance: "光 Anthropic、SpaceX 两张上市股票加 Waymo 无人车，价值就超过 3,600 亿美元",
          summary:
            "很多人给谷歌算账时只盯着一楼铺面的广告租金，却忘了打开它的地下金库和后院车库。按兑现远近把这七张底牌排成三级阶梯，并严格剔除账面重复计算后，整座大厦的 SOTP 分部加总价值落在 3.41–4.29 万亿美元——现价约 3.5 万亿几乎等于白送了远期期权。",
          horizons: {
            caption: "按资产确定性分层：已上市金库 → 规模放量独角兽 → 下一代入口与科学期权",
            tiers: [
              {
                altitude: "第一层 · 已兑现上市金库",
                horizon: "当下即值 $240–270B（税后净底垫）",
                title: "Anthropic + SpaceX 双超级 IPO 股权 + 净现金堡垒",
                tone: "near",
                vision: "两笔早期战略投资在 2026 年先后迎来史诗级上市，直接变成高流动性硬通货。",
                milestones: [
                  "累计投入约 330 亿美元持有 Anthropic 13.7% 股权，2026 年 11 月上市后市值高达约 1,470–1,490 亿美元，且深度绑定谷歌云与 TPU 采购。",
                  "早期入股的 SpaceX 于 2026 年 6 月上市后持股价值约 941 亿美元（已含在 Q3 2,651 亿现金及有价证券内）；扣长债与潜在资本利得税后，净现金+双股权实打实托底 2,400–2,700 亿美元。",
                ],
                unlock: "锁定期满后的资产配置纪律（持有收息协同或择机变现回补回购）。",
              },
              {
                altitude: "第二层 · 商业化放量王牌",
                horizon: "2026–2028 中期爆发",
                title: "Waymo 无人出租霸主 + 320 亿美元 Wiz 多云安全底座",
                tone: "mid",
                vision: "一个在街头跑通无人驾驶商业闭环，一个帮谷歌云敲开跨国大企业安全大门。",
                milestones: [
                  "Waymo 全美每周付费载客突破 50 万单（旧金山、洛杉矶、凤凰城、奥斯汀、亚特兰大），完成 160 亿美元融资锚定 1,260 亿美元估值，并启动伦敦、东京出海。",
                  "2026 年 3 月 11 日以 320 亿美元全现金交割史上最大并购 Wiz，保留支持 AWS/Azure 多云安全，成为拉动大型企业迁入 Google Cloud 的关键抓手。",
                ],
                unlock: "Waymo 新一代车型硬件降本跑通单城盈利 + 海外右舵/复杂路况顺利落地。",
              },
              {
                altitude: "第三层 · 后手机入口与前沿科学",
                horizon: "2028–2032+ 远期十倍期权",
                title: "Android XR 智能眼镜 + AI 制药 + Willow 量子计算",
                tone: "far",
                vision: "用极小估值占比卡位下一代个人计算终端、新药研发与终极算力范式。",
                milestones: [
                  "携手三星、高通及 Warby Parker / Gentle Monster 推出内置 Gemini 的智能眼镜，2026 年 12 月 10 日正式开售（395 美元起）。",
                  "AI 制药子公司 Isomorphic Labs 于 2026 年 11 月获 50 亿美元 C 轮融资，联手礼来、诺华、强生、默沙东冲刺临床；Willow 量子芯片率先攻克随规模扩大指数级降错瓶颈。",
                ],
                unlock: "轻量化全天佩戴智能眼镜跨过百万级销量拐点 + 首款 AI 设计药物通过人体临床。",
              },
            ],
          },
        },
        en: {
          title: "Three growth horizons & $360B+ in hidden balance-sheet gems",
          stance: "Public stakes in Anthropic and SpaceX plus Waymo alone top $360B—meaning today’s ~$3.5T cap prices long-term options near zero",
          summary:
            "Most investors value Alphabet purely on ground-floor ad rent while overlooking the vault downstairs. Stacked by commercial readiness and strictly deduplicated for balance-sheet overlap and taxes, sum-of-the-parts (SOTP) lands at $3.41T–$4.29T.",
          horizons: {
            caption: "Ordered by tangibility: liquid IPO stakes → scaling commercial leaders → frontier options",
            tiers: [
              {
                altitude: "Tier 1 · Liquid Vault",
                horizon: "Immediate $240–270B net cushion",
                title: "Anthropic & SpaceX IPO windfalls + net cash fortress",
                tone: "near",
                vision: "Two landmark 2026 tech IPOs turned Alphabet’s minority bets into massive liquid backing.",
                milestones: [
                  "Alphabet’s ~13.7% stake in Anthropic (~$33B cost) reached ~$147–149B following November 2026’s record IPO, cemented by multi-billion-dollar Cloud/TPU contracts.",
                  "Its SpaceX stake hit ~$94.1B post-June 2026 IPO (inside Q3’s $265.1B cash & marketable securities); net of $125.1B debt and ~21% deferred tax on gains, liquid assets plus Anthropic clear $240–270B.",
                ],
                unlock: "Disciplined post-lockup capital allocation toward AI CapEx or resumed buybacks.",
              },
              {
                altitude: "Tier 2 · Scaling Category Leaders",
                horizon: "2026–2028",
                title: "Waymo robotaxi dominance + $32B Wiz multi-cloud security",
                tone: "mid",
                vision: "Autonomous rides scale across cities while Wiz unlocks Fortune 500 cloud migrations.",
                milestones: [
                  "Waymo passed 500,000 paid weekly US rides, anchored a $126B valuation in its $16B funding round, and mapped expansions into London and Tokyo.",
                  "Closed March 11, 2026 in all cash, $32B Wiz remains multi-cloud across AWS/Azure while giving Google Cloud a premier enterprise security wedge.",
                ],
                unlock: "Lower-cost next-gen Waymo hardware hitting city-level unit profitability + smooth international launches.",
              },
              {
                altitude: "Tier 3 · Next-Gen Compute & Bio",
                horizon: "2028–2032+",
                title: "Android XR eyewear + Isomorphic Labs + Willow quantum",
                tone: "far",
                vision: "Low-cost call options on post-smartphone hardware, AI drug design, and fault-tolerant quantum.",
                milestones: [
                  "Gemini-powered Android XR smart glasses built with Samsung, Qualcomm, Warby Parker, and Gentle Monster launch at retail December 10, 2026 (~$395).",
                  "Isomorphic Labs closed a $5B Series C in Nov 2026 alongside Lilly, Novartis, J&J, and Merck pipelines; Willow demonstrated exponential quantum error reduction.",
                ],
                unlock: "Mainstream consumer eyewear adoption + positive Phase I/II human clinical readouts.",
              },
            ],
          },
        },
      },
      {
        id: "verdict",
        released: true,
        layout: "scenarios",
        source: "S&P Global / 华尔街 2027–2028 一致预期、Alphabet 2026 Q3 10-Q 与本书折旧压力模型",
        zh: {
          title: "2028 三情景股价标尺与 6 根季度跟踪指针",
          stance: "现价约 295 美元自带不对称赔率，2027 年初年报的 CapEx 指引是全场最关键发令枪",
          summary:
            "把所有故事浓缩成一张冷冰冰的赔率表：华尔街一致预期 2028 年谷歌营收冲向约 8,100 亿美元，但在近 880 亿美元年度折旧压制下，合并营业利润率预计走平在 31% 左右。对比今日 GOOGL 295.16 美元（GOOG 291.78 美元，比伯克希尔 350 美元定增价低约 15%），向下有巨额净资产与云业务托底，向上有重启回购与估值修复空间。",
          scenarios: {
            caption: "2028 年常态化主业目标股价推演（竖线锚定现价 $295，已按不同情景动态匹配股本）",
            cards: [
              {
                tag: "乐观情景 · 全栈 AI 戴维斯双击",
                title: "TPU v8 领跑推理 + 搜索 Agent 广告跑通，市值剑指 5.6–6.5 万亿",
                headline: "$470–550",
                tone: "bull",
                range: {
                  min: 470,
                  max: 550,
                  scaleMax: 600,
                  baseline: 295,
                  baselineLabel: "现价 $295",
                  unit: " 美元",
                },
                metrics: [
                  { label: "2028E 常态化 EPS", value: "$20.5–$22.0" },
                  { label: "合并营业利润率", value: "33%–34%" },
                  { label: "目标市盈率 / 市值", value: "23–25× · $5.6–6.5T" },
                ],
                premise: "搜索增速重回 12%+，Google Cloud 维持 65%+ 狂飙且利润率扩至 37%+，2027 上半年自由现金流快速转正并大举重启回购（股本缩至 ~119 亿股）。",
                verdict: "同时证明“搜索不死”与“非英伟达第一算力底座”，重夺科技巨头估值溢价。",
              },
              {
                tag: "中性情景 · 贴近华尔街一致预期",
                title: "云高增长稳稳消化折旧洪峰，2027 下半年重启回购修复估值",
                headline: "$350–407",
                tone: "base",
                range: {
                  min: 350,
                  max: 407,
                  scaleMax: 600,
                  baseline: 295,
                  baselineLabel: "现价 $295",
                  unit: " 美元",
                },
                metrics: [
                  { label: "2028E 常态化 EPS", value: "$17.5–$18.5" },
                  { label: "合并营业利润率", value: "30.5%–31.5%" },
                  { label: "目标市盈率 / 市值", value: "20–22× · $4.2–4.9T" },
                ],
                premise: "搜索稳守 8%–10% 增长，Cloud 维持 50%–60% 强增，2027 年 CapEx 见顶平台化，2027 下半年至 2028 初 FCF 转正重启回购（股本约 121 亿股）。",
                verdict: "先回到伯克希尔 350 美元定增成本线之上，稳健赚取主业盈利复利（较现价 +19% 至 +38%）。",
              },
              {
                tag: "悲观情景 · 折旧反噬与估值压制",
                title: "AI 变现慢于烧钱速度，巨额折旧挤压利润且回购长期停摆",
                headline: "$210–240",
                tone: "bear",
                range: {
                  min: 210,
                  max: 240,
                  scaleMax: 600,
                  baseline: 295,
                  baselineLabel: "现价 $295",
                  unit: " 美元",
                },
                metrics: [
                  { label: "2028E 常态化 EPS", value: "$13.5–$15.0" },
                  { label: "合并营业利润率", value: "跌破 28%" },
                  { label: "目标市盈率 / 市值", value: "15–16× · $2.6–3.0T" },
                ],
                premise: "AI Mode 广告变现滞后拖累搜索降至 5%–6%，Cloud 回落至 35%–40%，折旧高峰压垮利润率，回购推迟至 2029 年后（股本扩至 ~124 亿股）。",
                verdict: "市场按重资产公用事业给搜索打折，但超三千亿隐形资产与净现金封堵极端暴跌空间（较现价 −19% 至 −29%）。",
              },
            ],
            gauges: {
              title: "未来 4 个季度（2026 Q4 – 2027 Q4）必盯 6 根硬指针",
              items: [
                { index: "1", label: "2027 CapEx 指引与回购开关（2027.01–02 年报）", signal: "全场头号催化剂：看 2027 CapEx 是否告别翻倍进入平台期，以及是否重启 695 亿美元剩余股票回购授权（切记剥离 Anthropic 上市浮盈噪音）。" },
                { index: "2", label: "Google Search 8%–10% 增速生命线", signal: "验证付费点击量与 AI Mode 原生购物广告能否持续抵消自然链接点击下滑；若连续两季跌破 7% 则需警惕。" },
                { index: "3", label: "Google Cloud 增速与 33%–35%+ 利润率", signal: "高基数下维持 50%+ 增长且守住三成以上营业利润率，证明 TPU 外销不是赔本赚吆喝。" },
                { index: "4", label: "SBC 占比与总股本拐点", signal: "盯紧股权激励占营收比能否从 Q3 的 6.8% 回落，配合回购重启扭转 +1.35% 的股本扩张。" },
                { index: "5", label: "DOJ 巡回法院上诉与苹果分成协议（2027 上半年）", signal: "观察苹果 Safari 约 200 亿美元年度默认协议能否按“一年一签”保留，以及 iOS 端谷歌搜索自然留存率。" },
                { index: "6", label: "Waymo 冲刺百万周单 & 12.10 XR 眼镜口碑", signal: "12 月 10 日开售的智能眼镜看初代用户留存；Waymo 盯紧迈向 100 万单/周斜率与伦敦/东京落地进度。" },
              ],
            },
          },
        },
        en: {
          title: "2028 three-case price ruler & six quarterly gauges",
          stance: "At ~$295 (~15% below Berkshire’s $350 pipe), risk-reward skews favorable—with early-2027 CapEx guidance as the master trigger",
          summary:
            "Ground the thesis in clean math: consensus expects Alphabet revenue to approach ~$810B by 2028 while ~$88B in annual depreciation keeps operating margins near ~31%. Against $295.16 today (GOOG $291.78), $240B+ in liquid/IPO assets and Cloud’s breakout cushion the downside while buyback resumption drives upside.",
          scenarios: {
            caption: "2028E normalized share-price ruler (vertical marker = $295 today; share count dynamically matched per case)",
            cards: [
              {
                tag: "Bull · Full-stack AI re-rating",
                title: "TPU v8 leads inference & AI Search ads fire, lifting cap to $5.6–6.5T",
                headline: "$470–550",
                tone: "bull",
                range: {
                  min: 470,
                  max: 550,
                  scaleMax: 600,
                  baseline: 295,
                  baselineLabel: "Today $295",
                  unit: " USD",
                },
                metrics: [
                  { label: "2028E core EPS", value: "$20.5–$22.0" },
                  { label: "Operating margin", value: "33%–34%" },
                  { label: "Multiple / Cap", value: "23–25× · $5.6–6.5T" },
                ],
                premise: "Search rebounds above 12%+, Cloud sustains 65%+ growth at 37%+ margins, and FCF turns positive in H1 2027 to restart heavy buybacks (~11.9B shares).",
                verdict: "Proves both Search durability and non-Nvidia silicon leadership—reclaiming a premium multiple.",
              },
              {
                tag: "Base · Aligned with Street consensus",
                title: "Cloud hypergrowth absorbs depreciation wave; buybacks resume in H2 2027",
                headline: "$350–407",
                tone: "base",
                range: {
                  min: 350,
                  max: 407,
                  scaleMax: 600,
                  baseline: 295,
                  baselineLabel: "Today $295",
                  unit: " USD",
                },
                metrics: [
                  { label: "2028E core EPS", value: "$17.5–$18.5" },
                  { label: "Operating margin", value: "30.5%–31.5%" },
                  { label: "Multiple / Cap", value: "20–22× · $4.2–4.9T" },
                ],
                premise: "Search holds 8–10%, Cloud compounds at 50–60%, 2027 CapEx plateaus, and FCF flips positive by late 2027 to resume buybacks (~12.1B shares).",
                verdict: "Reclaims Berkshire’s $350 private-placement mark and compounds core earnings (+19% to +38% vs today).",
              },
              {
                tag: "Bear · Depreciation squeeze & multiple drag",
                title: "AI monetization lags spending, compressing margins and freezing buybacks",
                headline: "$210–240",
                tone: "bear",
                range: {
                  min: 210,
                  max: 240,
                  scaleMax: 600,
                  baseline: 295,
                  baselineLabel: "Today $295",
                  unit: " USD",
                },
                metrics: [
                  { label: "2028E core EPS", value: "$13.5–$15.0" },
                  { label: "Operating margin", value: "<28%" },
                  { label: "Multiple / Cap", value: "15–16× · $2.6–3.0T" },
                ],
                premise: "AI Mode ad lag slows Search to 5–6%, Cloud cools to 35–40%, rising depreciation squeezes margins, and buybacks stay paused past 2028 (~12.4B shares).",
                verdict: "Multiple compresses on capital intensity, though $360B+ in hidden stakes and net cash buffer extreme downside (−19% to −29%).",
              },
            ],
            gauges: {
              title: "Six quarterly gauges to track (Q4 2026 – Q4 2027)",
              items: [
                { index: "1", label: "2027 CapEx guide & buyback restart (Jan/Feb ’27 print)", signal: "Top catalyst: watch whether 2027 CapEx plateaus and $69.5B in remaining buybacks resume (strip out Anthropic’s Q4 IPO paper gain)." },
                { index: "2", label: "Search 8–10%+ growth floor", signal: "Confirms paid clicks and native AI Mode shopping ads offset lower organic outbound clicks; two quarters below 7% is a warning." },
                { index: "3", label: "Cloud 50%+ growth & 33–35%+ margin", signal: "Proves external TPU demand sustains high-margin scale even as server depreciation steps up." },
                { index: "4", label: "SBC discipline & diluted share count", signal: "Watch for SBC/revenue easing down from Q3’s 6.8% and net share shrinkage resuming." },
                { index: "5", label: "D.C. Circuit DOJ appeal & Apple Safari deal (H1 ’27)", signal: "Track whether annual ~$20B Safari revenue-share renewals survive appeal and iOS organic retention holds." },
                { index: "6", label: "Waymo toward 1M rides/wk & Dec 10 XR launch", signal: "Early reviews on Dec 10 Android XR glasses plus Waymo’s ramp toward 1M weekly paid rides and London/Tokyo entry." },
              ],
            },
          },
        },
      },
    ],
  },
  {
    id: "berkshire",
    shelf: "company",
    updated: "2026-12-02",
    beginnerPick: true,
    frame: {
      zh: {
        title: "读伯克希尔与巴菲特深度调研先抓这三问",
        points: [
          "1.22 万亿美元帝国底层不是一只股票基金，而是「1,785 亿倒贴利息的保险浮存金 + 70 多家全资铁路电网实业」怎样互喂现金。",
          "巴菲特跨越 75 年的投资哲学怎样从早年「捡便宜湿烟蒂」进化到晚年重仓苹果、日本五大商社与百亿定增谷歌——普通人能带走哪几条保命铁律。",
          "2026 年 12 月 1 日巴菲特 96 岁安详谢幕后，格雷格·阿贝尔（Greg Abel）掌舵的伯克希尔靠什么独立运转，2034 年投票权保护罩到期后会发生什么。",
        ],
      },
      en: {
        title: "Read Berkshire Hathaway & Buffett through three questions",
        points: [
          "Why this $1.22T giant is not a mutual fund, but a compounding flywheel pairing $178.5B of better-than-free insurance float with 70+ wholly owned railroads, grids, and factories.",
          "How Warren Buffett’s 75-year philosophy evolved from Graham cigar-butts to See’s Candies, Apple, Japan’s trading houses, and Alphabet—and what rules everyday investors can actually keep.",
          "After Buffett’s peaceful passing at 96 on Dec 1, 2026, how CEO Greg Abel runs the empire—and what happens when the charitable trust’s Class A voting shield sunsets by 2034.",
        ],
      },
    },
    zh: {
      title: "伯克希尔哈撒韦与巴菲特哲学：万亿永动机独立远航",
      stance: "96 岁传奇谢幕盘后仅微跌 0.88%，证明「负成本浮存金 + 北美基建实业 + 3,523 亿美债防弹衣」早已从个人神庙变成制度机器",
      blurb: "拆解 2026 Q3 财报零差额勾稽、1,785 亿浮存金飞轮、巴菲特四次哲学进化与历史败笔、3,500 亿全球重仓股、阿贝尔时代治理大考与 2028 三情景估值。",
    },
    en: {
      title: "Berkshire Hathaway & Buffett’s Philosophy: The Post-Oracle Era",
      stance: "A −0.88% after-hours reaction to Buffett’s passing at 96 proves the float-and-infrastructure machine was built to outlive its architect",
      blurb: "Full breakdown of Q3 2026 operating earnings, the $178.5B float engine, Buffett’s 4-stage philosophy & mistakes, $350B global portfolio, Greg Abel’s playbook, and 2028 scenarios.",
    },
    chapters: [
      {
        id: "empire",
        released: true,
        chart: "pie",
        values: [4.04, 2.73, 1.73, 1.61, 1.35, 1.24],
        source: "Berkshire Hathaway 2026 Q3 Form 10-Q（截至 2026-09-30，2026-11-07 披露）",
        zh: {
          title: "1.22 万亿帝国拆账：你买的不是股票基金，而是一台双核印钞机",
          stance: "炒股组合只占伯克希尔家底不到三成，真正托底的是 70 多家全资实业与超三千五百亿美债金库",
          summary:
            "很多人把伯克希尔误当成一只「巴菲特选股基金」，其实它更像一座前店后厂的超级庄园：前厅开着全美最稳的保险柜台（单季收保费 224.4 亿美元），后院全资拥有横贯北美的铁路大动脉 BNSF、供电大网 BHE，以及航空铸件、化工、盖房、糖果等 70 多家现金牛工厂。2026 Q3 合并营收达 1,056.5 亿美元（+11.2%），税后主业营业利润 127.05 亿美元（制造服务零售赚 40.42 亿 + 保险投资收益 27.34 亿 + BNSF 铁路 17.29 亿 + BHE 能源 16.12 亿 + 保险承保 13.52 亿 + 其他 12.36 亿，分毫不差），账上核心净现金与美国国债更高达 3,523 亿美元（总口径 3,774 亿）。",
          categories: [
            "制造、服务与零售 (MSR)",
            "保险 — 投资利息与股息",
            "BNSF 北美铁路",
            "BHE 能源与电网",
            "保险 — 承保纯利",
            "其他联营与集团项",
          ],
          seriesName: "2026 Q3 税后主业营业利润构成（十亿美元，总计 $12.71B）",
          suffix: "B",
        },
        en: {
          title: "Inside the $1.22T fortress: not a stock fund, but a dual-core cash machine",
          stance: "Public stocks are less than a third of the story—70+ wholly owned businesses and $352.3B in T-bills anchor the empire",
          summary:
            "Many newcomers mistake Berkshire for a giant mutual fund. Picture it instead as an estate with an insurance bank out front ($22.44B in Q3 premiums) and 70+ wholly owned railroads, power grids, aerospace foundries, and homebuilders out back. Q3 2026 revenue rose 11.2% to $105.65B, generating $12.705B in after-tax operating earnings (MSR $4.042B + Insurance Investment Income $2.734B + BNSF Rail $1.729B + BHE Utilities $1.612B + Insurance Underwriting $1.352B + Other $1.236B) alongside $352.3B in core Insurance & Other cash and US Treasury bills ($377.4B gross).",
          categories: [
            "Manufacturing, Service & Retail",
            "Insurance — Investment Income",
            "BNSF Railway",
            "Berkshire Hathaway Energy",
            "Insurance — Underwriting",
            "Other & Corporate",
          ],
          seriesName: "Q3 2026 after-tax operating earnings mix ($B, total $12.71B)",
          suffix: "B",
        },
      },
      {
        id: "float-flywheel",
        released: true,
        layout: "flow",
        source: "Berkshire Hathaway 1967–2025 历年股东信与 2026 Q3 Form 10-Q",
        zh: {
          title: "第一垄断王牌：“倒贴利息”的 1,785 亿美元浮存金飞轮",
          stance: "华尔街借钱炒股怕爆仓还倒贴高息，伯克希尔是别人每年塞给它 13 亿多美元请它保管 1,785 亿巨款",
          summary:
            "想象你在小区门口开了间超大储物柜：街坊们先把 1,785 亿美元押金交给你保管（这就是保险「浮存金」），年底结账时不仅没人催你退本金，扣除赔付后你居然还净剩 13.5 亿美元保管费，而且整整 1,785 亿美元押金全归你拿去买国债、买铁路、买苹果股票——这就是人类金融史上最完美的「负成本永续杠杆」。",
          flow: {
            caption: "伯克希尔保险浮存金三层引擎与唯一铁律",
            kickers: ["资金入口", "纪律护栏", "复利放大"],
            stages: [
              {
                title: "GEICO 直销车险：省去中间商佣金的国民收银机",
                badge: "高频现金流",
                tone: "fast",
                bottleneck: "美国车险高度同质化，一旦为抢市场份额盲目打价格战就会陷入理赔亏损。",
                catalyst: "砍掉传统代理人层层抽成，2026 年由新任 CEO Nancy Pierce 接棒升级远程驾驶定价，Q3 综合成本率控制在 91.4%（每收 100 美元保费净赚 8.6 美元）。",
                result: "源源不断把数千万美国车主的预缴保费汇入奥马哈中央资金池。",
                metric: "Q3 综合成本率 91.4%（低于 100% 盈亏线即实现负融资成本）。",
              },
              {
                title: "阿吉特·贾恩（Ajit Jain）特种再保：全球唯一敢接百亿巨灾单的承保人",
                badge: "独门印钞机",
                tone: "mid",
                bottleneck: "超级飓风、地震或跨国石棉长尾责任险金额动辄数十亿美元，普通保险公司资本金根本接不住。",
                catalyst: "凭超万亿美元总资产与 AAA 级偿付信誉，在同行吓破胆撤退时独家报出高溢价保单，价格不划算时宁可闲置一整年不签单。",
                result: "锁定长达十余年才慢慢赔付的「超长久期浮存金」，把全集团浮存金从 1967 年 1,900 万美元推升至 1,785 亿美元。",
                metric: "浮存金规模 $178.5B；Q3 整个保险板块税后承保纯利 $1.35B。",
              },
              {
                title: "BNSF 铁路与 BHE 电网：永不枯竭的重资产蓄水池",
                badge: "物理护城河",
                tone: "long",
                bottleneck: "当账上资金滚到几千亿美元，光买轻资产糖果店和消费股根本花不出去。",
                catalyst: "全资买断不可重建的北美铁路干线与受管制电网，把保险端溢出的巨量免息资金转化为每年百亿美元级重资本开支，赚取稳健准许回报。",
                result: "形成「保险输血实业 → 实业上缴现金 → 危机时抄底美股」的反脆弱闭环，全程零追加保证金强平风险。",
                metric: "2026 前 9 月实业 CapEx 投入 $16.1B，铁路 Q3 税后利润大涨 +19.3%。",
              },
              {
                title: "铁律底线：宁丢份额不破承保纪律，严防西部电网山火黑洞",
                badge: "⚠️ 风控红线",
                tone: "warn",
                bottleneck: "一旦保险为了冲规模把综合成本率做到 105% 以上，浮存金就会瞬间从「免费午餐」变成「高息毒药」；同时西部州山火判罚威胁公用事业回报。",
                catalyst: "集团考核只认承保利润不认保费排名；BHE 明确警告若州法院把电网当无限提款机则立即停止该州投资，且母公司对子公司债务零担保。",
                result: "哪怕遭遇南加州山火与降息逆风，2025 全年仍赚出 445 亿美元营业利润。",
                metric: "母公司对铁路与能源债务担保额 = $0（100% 风险隔离）。",
              },
            ],
          },
        },
        en: {
          title: "The ultimate moat: $178.5B of better-than-free insurance float",
          stance: "Hedge funds pay steep margin interest and risk forced liquidation; policyholders effectively pay Berkshire $1.35B a quarter to invest $178.5B",
          summary:
            "Imagine running a neighborhood locker room where customers hand you $178.5B in upfront deposits (‘float’). At year-end nobody asks to close the lockers, you keep $1.35B left over after claims, and you invest the entire $178.5B in US T-bills, railroads, and Apple shares with zero margin-call risk.",
          flow: {
            caption: "How Berkshire’s three-stage float flywheel compounds without margin calls",
            kickers: ["Capital intake", "Discipline", "Compounding"],
            stages: [
              {
                title: "GEICO direct auto insurance: low-cost household cash intake",
                badge: "High-frequency float",
                tone: "fast",
                bottleneck: "Auto insurance is commoditized—chasing market share recklessly quickly breeds underwriting losses.",
                catalyst: "Bypassing agent commissions and upgrading telematics under new CEO Nancy Pierce kept Q3’s combined ratio at a profitable 91.4%.",
                result: "Millions of recurring auto policies feed fresh upfront cash into Omaha every month.",
                metric: "91.4% Q3 combined ratio (<100% means negative cost of funds).",
              },
              {
                title: "Ajit Jain’s super-cat reinsurance: the underwriter of last resort",
                badge: "Irreplaceable moat",
                tone: "mid",
                bottleneck: "Multi-billion-dollar hurricane, quake, and long-tail retroactive risks overwhelm ordinary insurers’ balance sheets.",
                catalyst: "Backed by $1.30T in total assets, Jain writes massive bespoke policies when rivals retreat—and happily writes nothing when pricing turns soft.",
                result: "Creates multi-decade long-tail float, growing total float from $19M in 1967 to $178.5B in Q3 2026.",
                metric: "$178.5B total float; $1.35B Q3 after-tax underwriting profit.",
              },
              {
                title: "BNSF Rail & BHE Grid: physical monopolies that absorb billions",
                badge: "Heavy-asset sink",
                tone: "long",
                bottleneck: "Once cash passes hundreds of billions, asset-light consumer brands can no longer absorb reinvestment.",
                catalyst: "Deploying excess capital into irreplaceable transcontinental rail and regulated power grids turns float into multi-decade regulated returns.",
                result: "Completes a recession-resistant loop with zero mark-to-market debt covenants.",
                metric: "$16.1B 9M 2026 CapEx; BNSF Q3 operating profit jumped +19.3% YoY.",
              },
              {
                title: "Hard guardrails: underwriting discipline & non-recourse wildfire ring-fence",
                badge: "⚠️ Risk firewall",
                tone: "warn",
                bottleneck: "Sloppy underwriting turns float into expensive debt, while Western US wildfire litigation threatens utility economics.",
                catalyst: "Managers are rewarded strictly on underwriting profit over volume, and parent Berkshire provides zero guarantee on BHE or BNSF debt.",
                result: "Delivered $44.5B in full-year 2025 operating earnings despite California wildfires and rate shifts.",
                metric: "$0 parent guarantee on BNSF/BHE debt (100% ring-fenced).",
              },
            ],
          },
        },
      },
      {
        id: "profit-bridge",
        released: true,
        layout: "bridge",
        source: "Berkshire Hathaway 2026 Q3 新闻稿与 Form 10-Q（截至 2026-09-30）",
        zh: {
          title: "财报头号排雷：为什么巴菲特亲口痛批自家 GAAP 净利润是“误导股民的废纸”？",
          stance: "三季度账面净利“暴跌 28%”纯属炒股浮盈波动幻觉，真正值钱的是零股权激励下的 127 亿主业实利",
          summary:
            "这就好比你家开连锁超市一个季度实打实赚了 127 亿美元，但因为你名下还攥着 3,500 亿美元老房子和股票，会计非逼你把这季度房价少涨的那几十亿算进超市利润表，害得外人以为超市生意垮了三成。自 2018 年美国会计准则（ASC 321）强制把未卖出股票的涨跌计入净利润后，伯克希尔单季账面净利经常上蹿下跳几百亿美元。更难得的是：硅谷大厂每年发几百亿新股奖励高管（SBC）偷偷稀释小股东，而伯克希尔高管股权激励永远是 0 美元——Q3 砸下的 96 亿美元回购，每一分钱都在实打实帮你缩股提纯！",
          bridge: {
            caption: "伯克希尔 2026 Q3：从税后主营营业利润到 GAAP 归母净利润拆解（十亿美元）",
            steps: [
              {
                label: "非保险实业 + 其他主业利润（铁路/电网/制造零售）",
                value: 8.62,
                kind: "base",
                display: "$8.62B",
                note: "实体经济压舱石强劲增长：MSR 40.42 亿（+11.8%）+ BNSF 17.29 亿（+19.3%）+ BHE 16.12 亿（+8.3%）+ 其他 12.36 亿。",
              },
              {
                label: "+ 保险双引擎利润（承保 $1.35B + 投资利息股息 $2.73B）",
                value: 4.09,
                kind: "add",
                display: "+$4.09B",
                note: "受车险投放正常化与短债利率回落影响同比收缩，但两项合计单季仍净赚超 40 亿美元。",
              },
              {
                label: "+ 股票投资账面公允价值浮盈（税后，非主业现金）",
                value: 9.41,
                kind: "add",
                display: "+$9.41B",
                note: "去年同期为 +173.1 亿美元大涨浮盈——正是这近 80 亿的纸面落差制造了「净利大跌 28%」的假象。",
              },
              {
                label: "= 账面归母 GAAP 净利润（估值严禁看这一行！）",
                value: 22.11,
                kind: "total",
                display: "$22.11B",
                note: "排雷结论：只锚定 $12.705B 税后主业营业利润（年化约 $48–50B，对应 27E PE ~24.7 倍），且高管 SBC 稀释 = $0。",
              },
            ],
          },
        },
        en: {
          title: "Accounting trap: why Buffett called Berkshire’s own GAAP net income ‘worse than useless’",
          stance: "Q3’s headline −28% net income drop is pure stock-market mark-to-market noise—anchor on $12.71B operating profit and $0 SBC",
          summary:
            "Imagine your grocery chain earned $12.71B in hard cash this quarter, yet accountants forced you to add every wiggle in your $350B stock portfolio onto the store’s income statement—making profits look 28% lower just because stocks rose less than last summer. Under ASC 321 rules, unrealized equity swings wildly distort Berkshire’s GAAP bottom line. Equally vital: unlike Silicon Valley giants issuing tens of billions in stock-based compensation (SBC), Berkshire’s SBC is literally $0—meaning every dollar of Q3’s $9.6B buybacks shrinks share count cleanly.",
          bridge: {
            caption: "Berkshire Q3 2026: after-tax operating earnings to GAAP net earnings bridge ($B)",
            steps: [
              {
                label: "Non-insurance operating units (Rail, Grid, MSR & Other)",
                value: 8.62,
                kind: "base",
                display: "$8.62B",
                note: "Broad industrial strength: MSR $4.04B (+11.8%), BNSF $1.73B (+19.3%), BHE $1.61B (+8.3%), and Other $1.24B.",
              },
              {
                label: "+ Insurance operating profit (Underwriting $1.35B + Inv. Income $2.73B)",
                value: 4.09,
                kind: "add",
                display: "+$4.09B",
                note: "Cooled off peak 2025 auto margins and T-bill yields, yet still delivered >$4B in quarterly after-tax cash earnings.",
              },
              {
                label: "+ After-tax equity & derivative mark-to-market gains (ASC 321)",
                value: 9.41,
                kind: "add",
                display: "+$9.41B",
                note: "Compared against +$17.31B in Q3 2025—creating the optical −28.2% GAAP headline drop.",
              },
              {
                label: "= Reported GAAP net earnings (ignore for P/E valuation)",
                value: 22.11,
                kind: "total",
                display: "$22.11B",
                note: "Valuation rule: anchor strictly on $12.705B operating earnings (~24.7× 2027E) with 0.0% SBC dilution.",
              },
            ],
          },
        },
      },
      {
        id: "peers",
        released: true,
        layout: "matrix",
        source: "各公司 2026 Q3 财报及 S&P / 市场一致预期（截至 2026-11-30）",
        zh: {
          title: "五大金融与资本巨头同台算账：凭什么伯克希尔市盈率贵出近一倍？",
          stance: "摩根大通与阿波罗标价 12–13 倍，伯克希尔标价 24.7 倍——多付的溢价买的是「零挤兑、零刚兑、危机抄底」的国家金库属性",
          summary:
            "把华尔街几大管钱帝国摆上同一张桌子，新手最容易困惑：为什么阿波罗（APO）和布鲁克菲尔德（BN）也在学巴菲特「拿保险的钱买实业」，市盈率却只有 12 倍出头，而伯克希尔高达 24.7 倍？打个比方：阿波罗卖的是承诺每年刚性付 4%–5% 利息的养老理财，逼得它必须去放高息私募贷款；而伯克希尔收的是不用付利息的车险巨灾押金，外加 3,523 亿美元国债防弹衣和母公司零担保防火墙——金融海啸一来，别人忙着防挤兑救火，只有伯克希尔拿着消防水管收买全场。",
          matrix: {
            headers: ["总市值", "27E 预期市盈率", "底层资金来源", "危机抗暴击等级", "核心短板"],
            rows: [
              { label: "伯克希尔 (BRK)", cells: ["~$1.22T", "24.7× (1.60× PB)", "$178.5B 负成本财险浮存金 + 永久留存", "SSS 级：$352B 美债 + 母公司零担保", "体量太大牛市难跑赢科技股"] },
              { label: "摩根大通 (JPM)", cells: ["~$880B", "~12.8×", "储户存款（有利息战与强监管约束）", "A+ 级：全美第一商行但受制信贷周期", "经济衰退期需计提百亿坏账拨备"] },
              { label: "贝莱德 (BLK)", cells: ["~$180B", "~15.6×", "超 $11T 客户代管资产（随时可赎回）", "A+ 级：轻资产收管理费无负债风险", "ETF 价格战持续压低管理费率"] },
              { label: "阿波罗 (APO)", cells: ["~$66B", "~12.5×", "寿险固定年金（必须刚兑 4%–5% 利息）", "B+ 级：资产端重仓非公开私募信贷", "违约潮来临时利差与黑箱资产承压"] },
              { label: "布鲁克菲尔德 (BN)", cells: ["~$90B", "~12.2×", "LP 私募基金锁定期 + 项目层高杠杆", "B+ 级：手握全球优质水电电网基建", "股权架构极复杂致综合企业折价"] },
            ],
          },
        },
        en: {
          title: "Five capital empires compared: why does Berkshire command ~2× the P/E?",
          stance: "JPMorgan and Apollo trade near 12–13× while Berkshire commands 24.7×—paying for non-redeemable float and crisis-proof dry powder",
          summary:
            "Put Wall Street’s capital titans side by side and one question jumps out: Apollo (APO) and Brookfield (BN) also pair insurance money with hard assets, yet trade around 12× forward earnings versus Berkshire’s 24.7×. Here is the catch: annuity insurers must pay policyholders fixed 4–5% yields every year, forcing them into private credit, whereas Berkshire holds negative-cost P&C float, zero parent debt guarantees, and $352.3B in T-bills. In a liquidity crash, rivals play defense while Berkshire writes $10B checks.",
          matrix: {
            headers: ["Market cap", "2027E P/E", "Funding DNA", "Crisis resilience", "Structural drag"],
            rows: [
              { label: "Berkshire (BRK)", cells: ["~$1.22T", "24.7× (1.60× PB)", "$178.5B P&C float + permanent equity", "SSS: $352B T-bills · $0 parent guarantee", "Law of large numbers caps upside"] },
              { label: "JPMorgan (JPM)", cells: ["~$880B", "~12.8×", "Customer deposits & wholesale funding", "A+: Fortress bank, credit-cycle exposed", "Recession loan-loss provisions"] },
              { label: "BlackRock (BLK)", cells: ["~$180B", "~15.6×", "$11T+ redeemable client AUM fees", "A+: Asset-light fee compounder", "Passive ETF fee compression"] },
              { label: "Apollo (APO)", cells: ["~$66B", "~12.5×", "Fixed annuities (rigid yield obligation)", "B+: Heavy private-credit book", "Credit spread & default cycle risk"] },
              { label: "Brookfield (BN)", cells: ["~$90B", "~12.2×", "LP fund commitments + asset-level debt", "B+: Premier global infra & power", "Complex structure discount"] },
            ],
          },
        },
      },
      {
        id: "deep-risks",
        released: true,
        layout: "compare",
        source: "BNSF / UNP 2026 Q3 财报、Oregon HB 3546 法案、2026 年 11 月伯克希尔日元债发行公告及 BOJ 议息纪要",
        zh: {
          title: "深水区压力测试：无人驾驶、铁路 4.8% 效率差与日本加息冲击",
          stance: "把最硬的三根暗刺摊在阳光下：车险向车企责任险转移、BNSF 追赶联合太平洋，以及日本 10 年新发债利率冲上 3.661%",
          summary:
            "真正成熟的买方研究不只夸护城河，更要给每一条长远暗线做极限压力测试。就像检查一栋百年老宅的承重墙，我们把市场最容易忽略的三大深水区隐忧——自动驾驶颠覆 GEICO 车险、铁路与西部山火电网账本、日本央行加息压缩日元套利——拆成「冲击压力 vs 真实防线」左右对照。",
          compare: {
            left: {
              name: "实体运营暗礁：无人驾驶砸车险 + 铁路落后 4.8% + 山火泥潭",
              lines: [
                "GEICO vs Progressive & 无人驾驶：对手靠车联网提前十年抢占先机（综合成本率常年 88–90%），GEICO 2026 Q3 正常化至 91.4%；阿吉特·贾恩直言 Waymo/FSD 普及将压缩个人车险池，但责任转向车企产品责任险反而利好资本金最厚的伯克希尔商业再保",
                "BNSF vs 联合太平洋（UNP）真实差距：Q3 2026 BNSF 营收 68.9 亿（+15%）、运营比率 63.9%，仍落后 UNP（营收 72 亿、运营比率 59.1%）整整 4.8 个百分点——但这也意味着阿贝尔每追回 1 个点就能凭空多赚 ~2.6 亿美元税前利润",
                "BHE 西部山火 vs AI 缺电红利冰火两重天：PacifiCorp 受 2020 山火诉讼挤压评级贴近垃圾债（母公司 $0 担保锁死风险）；反面利好是其 2030 年前排期高达 2,000 MW 超大 AI 数据中心需求，俄勒冈 HB 3546 法案自 2027 起强制科技巨头签 90–100% 保底并自费建电网",
              ],
            },
            right: {
              name: "金融工程压力测试：日本央行加息至 1.25%→1.5%，商社套利还香吗？",
              lines: [
                "日央行彻底告别零利率：2026 年 6 月与 9 月连续加息后日本政策利率已升至 1.25%，行长植田和男已明确指向 2026 年 12 月 17–18 日会议进一步加息至 1.50%",
                "日元新发债票息翻倍跳涨：伯克希尔存量 ¥2.42 万亿（~$15.3B）旧日元债平均利率仅 ~1.4%；但 2026 年 4 月新发 10 年期跳至 3.084%，2026 年 11 月 19 日最新发行的 ¥1,823 亿日元债中，3 年期已达 2.624%、10 年期冲上 3.661%、30 年期达 4.571%",
                "为什么依旧稳赚不赔？尽管未来滚续会让日元债年息从早年约 1.35 亿美元逐步升向 4–5.5 亿美元，但五大商社每年超 8.1 亿美元且持续增长的股息依然轻松覆盖债息，外加超 200 亿美元浮盈与零汇率错配安全垫——只是后来散户已无法低息抄作业",
              ],
            },
          },
        },
        en: {
          title: "Deep stress tests: autonomous driving, the 4.8-pt rail gap & BOJ rate hikes",
          stance: "Testing three hidden pressures—robotaxis shrinking auto premiums, BNSF trailing UNP, and Japan’s 10Y Yen bond coupon jumping to 3.661%",
          summary:
            "Serious buy-side work inspects the hairline cracks in a fortress wall. Here are the three structural stress tests most headlines gloss over—autonomous vehicles reshaping auto insurance, BNSF’s margin gap and PacifiCorp’s wildfire vs AI grid split, and Bank of Japan rate hikes compressing Berkshire’s famous Yen bond carry.",
          compare: {
            left: {
              name: "Operating stress tests: Robotaxis, rail margins & utility wildfires",
              lines: [
                "GEICO vs Progressive & AVs: Progressive’s decade-long telematics lead kept its ratio near ~88–90% while GEICO normalized to 91.4% in Q3 ’26; Ajit Jain warns Waymo/FSD will shrink personal auto pools, yet shifting risk to OEM product liability favors Berkshire’s unmatched commercial balance sheet",
                "BNSF vs Union Pacific (UNP): Q3 BNSF revenue jumped 15% to $6.89B at a 63.9% operating ratio, still 480 bps behind UNP’s 59.1% ($7.2B rev)—meaning every 100 bps Greg Abel closes adds ~$260M in organic pre-tax earnings",
                "BHE’s split reality: 2020 wildfire litigation pushed PacifiCorp near junk ratings ($0 parent guarantee ring-fences Berkshire), yet PacifiCorp tracks 2,000 MW of hyperscale AI data-center load by 2030 under Oregon’s POWER Act (HB 3546) forcing data centers to fund grid upgrades & 90–100% minimum capacity",
              ],
            },
            right: {
              name: "Financial stress test: BOJ 1.25%→1.50% hikes & Yen bond rollover math",
              lines: [
                "End of zero-rate Japan: After June and September 2026 hikes lifted the BOJ policy rate to 1.25%, Governor Ueda signaled a likely move to 1.50% at the Dec 17–18, 2026 meeting",
                "Refinancing coupons jumped: Legacy ¥2.42T (~$15.3B) Yen debt averaged ~1.4%, but April 2026’s 10Y hit 3.084% and Nov 19, 2026’s ¥182.3B issuance priced at 2.624% (3Y), 3.661% (10Y), and 4.571% (30Y)",
                "Why the trade still wins cleanly: Even as rolling maturities lift annual Yen interest from ~$135M–$215M toward ~$400M–$550M by 2030, >$812M in growing trading-house dividends still comfortably cover debt service with zero FX mismatch and $20B+ unrealized gains—though latecomers can no longer replicate the carry cheaply",
              ],
            },
          },
        },
      },
      {
        id: "portfolio",
        released: true,
        chart: "bar",
        values: [75.9, 46.1, 36.4, 35.4, 34.4, 24.8, 17.2, 14.7],
        source: "SEC Form 13F（截至 2026-09-30，2026-11 披露）及日本财务省五大商社持股报告（2026-05）",
        zh: {
          title: "3,500 亿美元全球股票底牌：苹果压舱、百亿定增谷歌与日本商社封神",
          stance: "清仓狂赚 20 倍的比亚迪、减半锁利苹果后，伯克希尔把新子弹打向了谷歌 AI 算力与日本五大商社",
          summary:
            "只看美国 13F 报告的人会漏掉伯克希尔最精彩的一笔跨国神作：除了 3,042 亿美元美股组合（苹果 759 亿稳坐头把交椅、运通 461 亿、2026 年百亿定增跃居第三的谷歌 364 亿），巴菲特与阿贝尔还在日本借入约 1% 超低息日元债，买下伊藤忠、三菱、三井、丸红、住友五大商社各超 10% 股份（市值超 354 亿美元）。这就像在东京用 1% 房贷利率全款买下五栋收租大厦，光每年超 8 亿美元分红就轻松盖过 1.35 亿美元利息，六年总回报飙超 500%；与此同时，持有 17 年狂赚超 20 倍的比亚迪已在 2025 年初圆满清仓落袋。",
          categories: [
            "苹果 (AAPL)",
            "美国运通 (AXP)",
            "谷歌 (GOOGL/GOOG)",
            "日本五大商社 (非13F)",
            "可口可乐 (KO)",
            "美国银行 (BAC)",
            "雪佛龙 (CVX)",
            "西方石油 (OXY正股)",
          ],
          seriesName: "截至 2026 Q3 核心公开股权持仓市值（十亿美元）",
          suffix: "B",
        },
        en: {
          title: "Inside the ~$350B global stock vault: Apple, Alphabet & the Japan carry masterpiece",
          stance: "After cashing out a 20× win in BYD and trimming Apple, Berkshire reloaded into Alphabet and >10% of Japan’s five trading houses",
          summary:
            "Reading US 13F filings alone ($304.2B across 30 stocks) misses Berkshire’s greatest international coup. Alongside #1 Apple ($75.9B), #2 American Express ($46.1B), and #3 Alphabet ($36.4B after June 2026’s $10B pipe), Berkshire issued ultra-cheap fixed-rate Yen bonds to acquire >10% stakes across all five Japanese sogo shosha (Itochu, Mitsubishi, Mitsui, Marubeni, Sumitomo, >$35.4B)—like locking a ~1% mortgage to buy five cash-gushing tollbooths yielding >$800M in annual dividends against ~$135M in interest (>500% return since 2020). Meanwhile, its 17-year, 20× bet on BYD was fully exited in early 2025.",
          categories: [
            "Apple (AAPL)",
            "American Express (AXP)",
            "Alphabet (GOOGL/G)",
            "Japan 5 Sogo Shosha",
            "Coca-Cola (KO)",
            "Bank of America (BAC)",
            "Chevron (CVX)",
            "Occidental (OXY)",
          ],
          seriesName: "Top global public equity holdings as of Q3 2026 ($B)",
          suffix: "B",
        },
      },
      {
        id: "apple-vs-google",
        released: true,
        layout: "compare",
        source: "Berkshire 2016–2026 13F、Alphabet 2026 Q3 10-Q 与 Apple 历史财务回溯",
        zh: {
          title: "终极思辨：苹果的 6 倍暴赚神话，会在谷歌身上重演吗？",
          stance: "谷歌大概率是出色的 5–10 年复利重仓，但别拿 2016 年 10 倍市盈率买轻资产苹果的剧本直接套 2026 年的谷歌",
          summary:
            "很多人看到伯克希尔重仓谷歌至 364 亿美元（占组合 12%），第一反应是「下一个苹果来了！」。但把两笔买卖放上同一张手术台就会发现：2016 年买苹果像用 10 倍市盈率捡走一台不用投钱扩产的「数字版喜诗糖果」；2026 年买谷歌（目前现价 ~$295 比伯克希尔 6 月 $350 定增价还便宜约 15%），则更像用 ~20 倍市盈率买下 AI 时代必须先烧两千亿建机房的「全栈数字水电煤」。",
          compare: {
            left: {
              name: "2016 建仓的苹果（AAPL）：轻资产 + 估值翻三倍的 6 倍神话",
              lines: [
                "起点够便宜且体量适中：建仓市值仅 ~$5,000–$6,000 亿，市盈率低至 10–12 倍，后来一路重估到 30 倍吃满 3 倍估值双击",
                "“喜诗糖果级”轻资产印钞机：几乎不烧重资本开支（CapEx），每年拿上千亿自由现金流疯狂回购注销，巴菲特躺着不动持股比例越变越高",
                "生态几乎无正面颠覆者：20 亿+ 活跃高端硬件用户锁死在 iOS 生态内，服务毛利极高且稳如泰山",
                "最终回报剧本：估值翻 3 倍 × 盈利翻倍 = 历史上罕见的千亿美元级 6 倍+ 暴赚传奇",
              ],
            },
            right: {
              name: "2025–2026 重仓的谷歌（GOOGL/G）：重基建 + 隐形金库的稳健复利",
              lines: [
                "起点更高更庞大：建仓与百亿定增时市值已达 $3.5–$4.2 万亿、27E 主业 PE ~19–22 倍，体量大了 6 倍，难靠倍数暴涨三倍",
                "“铁路电网级”重资本周期：2026 全年砸 $1,950–$2,050 亿建 AI 机房致自由现金流连续两季转负、暂停回购且 6 月增发新股（2027–2028 须扛每年近 $880 亿折旧洪峰）",
                "护城河极深但须打两场硬仗：91% 搜索 + 全美电视第一 YouTube + 唯一外销 TPU 云（+103%），但须跑通 AI Mode 变现并应对欧美反垄断行为约束",
                "真实赔率剧本：叠加超 $3,600 亿隐形筹码（Anthropic/SpaceX/Waymo）托底，有望交出扎实的年化 12%–18% 基建级复合回报",
              ],
            },
          },
        },
        en: {
          title: "Apple vs Alphabet: will Berkshire’s Google bet repeat Apple’s 6× triumph?",
          stance: "Alphabet looks like a strong 5–10 year compounder—but its $200B CapEx physics differ sharply from asset-light 2016 Apple",
          summary:
            "Seeing Berkshire build a $36.4B stake in Alphabet (12% of its 13F), investors naturally ask whether Google is ‘the next Apple.’ Put both side by side: 2016 Apple was a digital See’s Candies bought at 10–12× P/E with massive share shrinkage, whereas 2026 Alphabet (trading ~$295, ~15% below Berkshire’s ~$350 June pipe) is an AI utility giant investing ~$200B/yr before harvesting returns.",
          compare: {
            left: {
              name: "2016 Apple (AAPL): asset-light multiple re-rating rocket",
              lines: [
                "Cheap, smaller starting line: entered around ~$500–$600B cap at 10–12× P/E, riding a ~3× multiple expansion to ~30×",
                "See’s Candies capital intensity: minimal CapEx let Apple funnel ~$100B/yr of free cash flow straight into shrinking its share count",
                "Unchallenged hardware lock-in: 2B+ active devices anchored high-margin Services with minimal direct disruption",
                "Return anatomy: multiple expansion × earnings growth produced a generational 6×+ mega-cap windfall",
              ],
            },
            right: {
              name: "2025–2026 Alphabet (GOOGL/G): heavy AI utility + hidden vault compounder",
              lines: [
                "Mega-cap starting point: entered at $3.5–$4.2T market cap and ~19–22× forward P/E—too large for a 3× multiple jump",
                "Railroad-grade CapEx wave: ~$200B 2026 AI CapEx turned FCF negative for two quarters, paused buybacks, and brings ~$88B/yr depreciation by 2028",
                "Elite moats with active battles: 91% Search + #1 US TV YouTube + +103% TPU Cloud, balanced against AI Mode monetization and antitrust rules",
                "Realistic payoff: backed by $360B+ in Anthropic/SpaceX/Waymo stakes, poised for solid 12–18% annual compounding once buybacks resume",
              ],
            },
          },
        },
      },
      {
        id: "ai-power-map",
        released: true,
        layout: "thesis",
        source: "BHE 2025–2026 负荷披露、TerraPower / Oregon HB 3546、Chevron Project Kilby（2026）及 2026 Q3 13F",
        zh: {
          title: "伯克希尔“AI + 电力”隐藏版图：不赌模型跑分，专收算力物理过路费",
          stance: "13F 里看不见电力股，是因为伯克希尔早就把全美顶级电网全资买断了——电、气、燃机、液冷与双入口全在口袋里",
          summary:
            "把全球 AI 算力竞赛想象成淘金热：硅谷大厂在矿坑里拼谁的锄头更快、谁的大模型下个月跑分第一，而巴菲特和阿贝尔做的是把矿区门口唯一的发电厂、高压电线、天然气管道、散热液和五金店全买下来——不管最后哪家大模型赢，全都得按月给伯克希尔交电费和零件费。",
          points: [
            {
              judge: "头号电力王牌：全资子公司 BHE 已签约超 9,000 MW 数据中心负荷，外加比尔·盖茨核电 SMR",
              contrast: {
                left: "9,000+ MW",
                leftLabel: "BHE 在运及在建签约数据中心电力负荷",
                right: "2030 冲 5 GW",
                rightLabel: "系统数据中心峰值负荷预计翻倍以上增长",
              },
              anchor: "新任 CEO 阿贝尔出身 BHE：旗下 MidAmerican 爱荷华区域需求预测飙升 50%；NV Energy 联手谷歌落地清洁转型地热电价；PacifiCorp 排期 2,000 MW 并与盖茨旗下 TerraPower 在怀俄明推进美国首座商用 Natrium 钠冷快堆。",
              so: "而且阿贝尔死守一条铁律：谁建 AI 机房谁掏钱建电网，绝不让普通居民替科技巨头买单。",
            },
            {
              judge: "AI“表后自备气电”第二曲线：重仓雪佛龙 2.67 GW 微软供电大单 + 西方石油气源",
              contrast: {
                left: "2.67 GW",
                leftLabel: "雪佛龙 Project Kilby 微软 20 年气电大单",
                right: "$319 亿",
                rightLabel: "13F 重仓雪佛龙 ($172.3 亿) + 西方石油正股",
              },
              anchor: "核电远水难解近渴，天然气自备电厂成为 2026–2030 年 AI 缺电最快解药。雪佛龙联手 Engine No. 1 与 GE Vernova，2026 年中落地 $70–$90 亿西德州 Project Kilby 直供微软 AI 园区；西方石油则提供二叠纪低成本气源与碳捕集（CCUS）。",
              so: "看似传统能源仓位，实则是 AI 时代最缺的“24 小时不间断基荷电源”。",
            },
            {
              judge: "藏在 70+ 全资子公司里的隐形 AI 卖铲人：燃气轮机铸件、GPU 液冷、连接器与电缆",
              contrast: {
                left: "PCC + 路博润",
                leftLabel: "工业燃气轮机核心高温铸件 + GPU 浸没式液冷液",
                right: "TTI + Marmon",
                rightLabel: "AI 服务器元器件/连接器 + 电网电缆与液冷管道",
              },
              anchor: "这些工业龙头全在伯克希尔 100% 控股体系内（不上市、13F 看不到）：PCC 吃满全球抢购燃气轮机红利，路博润供应高密度芯片液冷化学配方，TTI/Mouser 与 Marmon 直供机柜与电网工程，Johns Manville 供应超大型机房隔热屋顶。",
              so: "就算一分钱芯片股不买，科技巨头每砸 2,000 亿美元建机房，都有大把钞票流进伯克希尔实业账上。",
            },
            {
              judge: "公开股双入口 + 严守能力圈边界：重仓苹果谷歌，绝不碰英伟达、微软与亚马逊",
              contrast: {
                left: "$1,123 亿",
                leftLabel: "苹果 ($75.9B) + 谷歌 ($36.4B) 双重垄断入口",
                right: "$0 持仓",
                rightLabel: "13F 零持有 NVDA / MSFT / AMZN / TSM / SNOW",
              },
              anchor: "在公开股市，伯克希尔只买看懂商业护城河的两大入口（苹果 20 亿+ 硬件终端 + 谷歌 TPU/搜索/YouTube），辅以日本五大商社（>$354 亿）卡位亚太 LNG 与数据中心基建；2026 Q3 仅小仓 $6.89 亿试水欧洲软件整合商 Bending Spoons。",
              so: "宁可错过最疯的芯片涨幅，也要确保无论 AI 格局怎么洗牌，手里的物理底座和垄断入口永远收过路费。",
            },
          ],
        },
        en: {
          title: "Berkshire’s hidden AI & power map: skip model hype, collect physical tolls",
          stance: "You won’t spot utility stocks in Berkshire’s 13F because it owns a top US power grid outright—plus gas power, turbines, and liquid cooling",
          summary:
            "Treat the AI boom like a gold rush: while Silicon Valley fights over whose model tops benchmarks next month, Buffett and Abel bought the power plants, high-voltage lines, natural gas supply, turbine foundries, and cooling chemicals outside the mine—collecting tolls no matter who wins.",
          points: [
            {
              judge: "Flagship power play: wholly owned BHE contracted >9,000 MW of data-center load + TerraPower nuclear SMR",
              contrast: {
                left: "9,000+ MW",
                leftLabel: "BHE contracted AI & data-center load",
                right: "4–5 GW by ’30",
                rightLabel: "Projected peak data-center load (from 1.8 GW)",
              },
              anchor: "Greg Abel’s home division leads US AI electrification: MidAmerican sees up to +50% Iowa demand growth; NV Energy pioneered Clean Transition geothermal tariffs with Google; PacifiCorp tracks 2,000 MW and hosts Bill Gates’ TerraPower Natrium SMR demo in Wyoming.",
              so: "Regulated rate-base growth with strict rules ensuring hyperscalers—never households—fund grid upgrades.",
            },
            {
              judge: "Behind-the-meter gas power: Chevron’s 2.67 GW Microsoft deal + Occidental’s Permian fuel",
              contrast: {
                left: "2.67 GW",
                leftLabel: "Chevron Project Kilby 20-yr Microsoft AI PPA",
                right: "$31.9B",
                rightLabel: "Combined 13F stakes in Chevron ($17.2B) & OXY ($14.7B)",
              },
              anchor: "Before new nuclear arrives, dedicated natural gas bridges the 2026–2030 AI power gap. Chevron partnered with Engine No. 1 and GE Vernova to launch the $7–9B Project Kilby gas-fired campus for Microsoft in West Texas, while OXY pairs Permian gas with carbon capture.",
              so: "Traditional oil & gas holdings quietly double as off-grid 24/7 AI baseload power providers.",
            },
            {
              judge: "Invisible wholly owned AI shovel makers: gas turbines, immersion cooling & server parts",
              contrast: {
                left: "PCC & Lubrizol",
                leftLabel: "Industrial gas-turbine castings + GPU immersion fluids",
                right: "TTI & Marmon",
                rightLabel: "Server passive/power parts + grid cables & cooling pipes",
              },
              anchor: "Hidden inside 70+ private subsidiaries: Precision Castparts supplies industrial gas-turbine alloys, Lubrizol develops liquid-cooling thermal fluids, TTI/Mouser distribute server rack components, Marmon makes utility cables/piping, and Johns Manville insulates hyperscale roofs.",
              so: "Every $200B hyperscaler CapEx wave sends steady industrial cash straight into Omaha without paying tech multiples.",
            },
            {
              judge: "Twin digital funnels & strict circle of competence: Apple + Alphabet in; NVDA, MSFT & AMZN out",
              contrast: {
                left: "$112.3B",
                leftLabel: "Apple ($75.9B) + Alphabet ($36.4B) core funnels",
                right: "$0 held",
                rightLabel: "Zero NVDA, MSFT, AMZN, TSMC or Snowflake in 13F",
              },
              anchor: "In public equities Berkshire focuses on two irreplaceable ecosystems (Apple hardware + Alphabet Search/YouTube/TPU) plus Japan’s five trading houses (>$35.4B in Asian LNG/power/data centers); Q3’s sole new tech-adjacent toe-dip was $689M in Bending Spoons (0.23% of 13F).",
              so: "Skip fragile silicon valuation swings while owning the physical power rails and consumer tollbooths.",
            },
          ],
        },
      },
      {
        id: "japan-shosha",
        released: true,
        layout: "matrix",
        source: "三菱/三井/伊藤忠/住友/丸红 FY2026–27 财报预测、日本财务省 2026-05 大额持股披露",
        zh: {
          title: "日本五大商社底牌：日本经济不强，巴菲特凭啥狂赚超 500%？",
          stance: "巴菲特买的根本不是老龄化的日本内需，而是挂着东京牌照、打六折贱卖的全球铜矿、天然气与供应链帝国",
          summary:
            "把五大商社想象成五家把总部设在东京的「全球包租公」：虽然日本街头的GDP增速平平，但它们 50%–70%+ 的核心资产与利润都来自澳洲铁矿、智利铜矿、北美天然气与粮食——赚的是全球美元硬通货，日元越贬值反而换算利润越暴涨。2020 年巴菲特趁它们破净（0.6–0.9 倍市净率、股息率 4–5%）时借 1% 固定利率日元债买入，等于 100% 锁死汇率、第一天就靠股息减利息白捡 3–4% 净现金流，随后踩中东京证交所逼迫分红回购改革，六年回报飙超 500%。",
          matrix: {
            headers: ["FY26–27 净利目标", "手里攥着的全球硬资产", "核心业务底色"],
            rows: [
              { label: "三菱商事 (Mitsubishi)", cells: ["~¥1.20 万亿（第一）", "澳洲焦煤、智利/秘鲁铜矿、LNG Canada 天然气、罗森便利店", "全球能源矿产 + 食品基建老大"] },
              { label: "三井物产 (Mitsui)", cells: ["~¥1.05 万亿", "全球顶级铁矿石、全球 LNG 贸易动脉、海外电站、亚洲连锁医院 (IHH)", "矿产能源 + 医疗现金牛双核"] },
              { label: "伊藤忠 (ITOCHU)", cells: ["~¥9,500 亿", "全资控股全家便利店 (FamilyMart)、纺织品牌、北美工程机械与 IT", "最偏非资源消费 · 抗周期最稳"] },
              { label: "住友商事 (Sumitomo)", cells: ["~¥6,700 亿", "全球油气钢管基建、海外有线电视/电信、航空器租赁与地产", "均衡实业 + 工业租赁基础设施"] },
              { label: "丸红 (Marubeni)", cells: ["~¥6,300 亿", "70% 非资源（约 30% 来自美国本土！）：北美粮商、海外电厂、铜矿", "农业粮食 + 美国实业敞口最高"] },
            ],
          },
        },
        en: {
          title: "Japan’s five trading houses: why buy them when Japan’s GDP looks sluggish?",
          stance: "Buffett didn’t bet on aging Japanese consumption—he bought discounted global copper, LNG, and supply-chain empires on 1% Yen debt",
          summary:
            "Think of the five sogo shosha as five mini-Berkshires headquartered in Tokyo: 50–70%+ of their underlying value and earnings come from overseas hard assets—Australian iron ore, Chilean copper, global LNG, and US agriculture—earning US dollars that surge in Yen terms whenever the Yen weakens. Buying below book value in 2020 at 4–5% dividend yields funded by ~1% fixed Yen bonds locked in instant positive carry with zero FX mismatch before Tokyo’s corporate-governance reform sparked a >500% re-rating.",
          matrix: {
            headers: ["FY26–27 net target", "Global hard-asset holdings", "Core DNA"],
            rows: [
              { label: "Mitsubishi Corp", cells: ["~¥1.20T (#1)", "Australian coal, Chilean copper, LNG Canada, overseas power, Lawson", "Global resources & infra leader"] },
              { label: "Mitsui & Co.", cells: ["~¥1.05T", "Tier-1 iron ore, global LNG trading, power plants, Asian hospitals (IHH)", "Resources + healthcare cash cow"] },
              { label: "ITOCHU", cells: ["~¥950B", "Wholly owned FamilyMart, textiles, North American machinery & IT", "Non-resource consumer resilience"] },
              { label: "Sumitomo Corp", cells: ["~¥670B", "Energy tubulars, overseas telecom/media, aircraft leasing & property", "Balanced industrial & leasing"] },
              { label: "Marubeni", cells: ["~¥630B", "~70% non-resource (~30% US-based): US ag/grain, global IPPs, copper", "Agribusiness + highest US mix"] },
            ],
          },
        },
      },
      {
        id: "philosophy-evolution",
        released: true,
        layout: "timeline",
        source: "巴菲特合伙企业信（1957–1969）、伯克希尔历年股东信（1965–2025）及日本财务省 2026-05 申报文件",
        zh: {
          title: "巴菲特投资哲学（上）：从捡“免费湿烟蒂”到百亿定增谷歌的四次自我革命",
          stance: "多数模仿者一辈子困在他 30 岁的“贪便宜”里，却没看懂他 42 岁到 95 岁三次推翻自己的进化力",
          summary:
            "把巴菲特 75 年的投资生涯浓缩成一个买房人的成长史：年轻时他专挑快拆迁的破平房图便宜（结果买下伯克希尔纺织厂被漏雨屋顶坑了二十年）；中年遇到搭档芒格点醒，改买市中心年年能涨房租的旺铺（喜诗糖果与可口可乐）；体量大到买不下商铺后直接包下整座城市的铁路和电网；到了八九十岁高龄，他不仅看懂了每个人离不开的苹果手机，还借近乎白送的日元贷款买下日本五大商社狂赚超 5 倍，并在谢幕前拍板百亿定增谷歌。",
          timeline: [
            {
              when: "1.0 时代 (1950s–1968) · 格雷厄姆“捡烟蒂”与纺织厂惨痛教训",
              what: "专买市值低于清算净现金的烂公司，像捡起路边别人丢掉的湿烟蒂免费抽最后一口。1965 年赌气买下伯克希尔纺织厂后痛悟：在没有壁垒的苦命行业里，每次买新织布机省下的钱全被迫降价让利给客户，「时间是优秀企业的朋友，却是平庸企业的死敌」。",
            },
            {
              when: "2.0 时代 (1972–1990s) · 芒格与喜诗糖果：合理价格买伟大护城河",
              what: "查理·芒格扭转其一生轨迹：1972 年破例以 3 倍市净率（2,500 万美元）买下加州喜诗糖果——情人节送礼谁也不敢贪便宜买杂牌，凭每年稳稳提价且几乎不用投钱扩产，累计为伯克希尔抽回超 20 亿美元税前现金，直接催生了 1988 年重仓可口可乐与美国运通的经典战役。",
            },
            {
              when: "3.0 时代 (1996–2015) · 浮存金配重基建：为千亿现金找蓄水池",
              what: "全资收编 GEICO 与通用再保后，免息浮存金滚向千亿美元，轻资产好股已装不下这么大资金。2009 年金融危机谷底豪掷 340 亿美元全资吞下 BNSF 铁路并扩建 BHE 能源电网——主动接受「不暴利但绝不死、能吞吐数百亿重资本」的国家动脉角色。",
            },
            {
              when: "4.0 时代 (2016–2026) · 数字生命器官与跨国低息套利封神",
              what: "86 岁重仓苹果（把它当成黏性超可口可乐的消费生态而非科技硬件）；90 岁发超低息日元债配对买进日本五大商社（2026 年 5 月持股全线破 10%，总回报超 500%，年收股息超 8 亿远盖过 1.35 亿利息）；95–96 岁联合阿贝尔重仓谷歌至 364 亿美元，终身学习直至最后一刻。",
            },
          ],
        },
        en: {
          title: "Buffett’s philosophy (Part 1): four evolutions from cigar-butts to Alphabet",
          stance: "Imitators freeze Buffett in his 1950s bargain-hunting thirties, missing three lifelong pivots that built the $1.22T empire",
          summary:
            "Read Buffett’s 75-year arc like a property buyer growing up: first flipping rundown cottages below scrap value (getting trapped for 20 years in a dying textile mill), then learning from Charlie Munger to pay up for prime corner storefronts that raise rent effortlessly (See’s Candies and Coca-Cola), then buying whole railroads and power grids when cash outgrew storefronts, and finally in his 80s and 90s backing Apple’s ecosystem, arbitraging cheap Yen debt into Japan’s trading houses (+500%), and committing $36.4B to Alphabet.",
          timeline: [
            {
              when: "Era 1.0 (1950s–1968) · Graham cigar-butts & the textile trap",
              what: "Buying statistically cheap ‘net-net’ companies for one last free puff. Taking control of Berkshire’s dying New England textile mills in 1965 taught him the hard way: in a commodity business, time is the enemy and every dollar of CapEx leaks away to customers.",
            },
            {
              when: "Era 2.0 (1972–1990s) · Munger & See’s Candies: wonderful businesses at fair prices",
              what: "Charlie Munger sparked the decisive pivot: paying $25M (~3× book) for See’s Candies in 1972 proved that beloved brands with effortless pricing power and minimal reinvestment needs gush cash ($2B+ pre-tax over time) to fund bets like Coca-Cola and American Express.",
            },
            {
              when: "Era 3.0 (1996–2015) · Float meets heavy infrastructure sinks",
              what: "Full ownership of GEICO and Gen Re swelled float so fast that asset-light stocks could no longer absorb the cash. Acquiring BNSF Railway in 2009 and scaling BHE utilities turned Berkshire into a regulated physical backbone capable of absorbing tens of billions in CapEx.",
            },
            {
              when: "Era 4.0 (2016–2026) · Digital ecosystems & global carry mastery",
              what: "Investing in Apple at age 86 as an indispensable consumer habit; issuing ultra-cheap Yen bonds at 90 to buy >10% of all five Japanese sogo shosha (>500% return, >$800M dividends vs ~$135M interest); and backing Alphabet ($36.4B by Q3 2026) alongside Greg Abel.",
            },
          ],
        },
      },
      {
        id: "sees-coke",
        released: true,
        layout: "compare",
        source: "巴菲特 1983 / 1988 / 2007 致股东信及 Berkshire 2026 Q3 13F",
        zh: {
          title: "一生挚爱双案例：喜诗糖果与可口可乐提炼出的四大黄金心法",
          stance: "最高级的生意不是账面赚得多，而是“不用再往里投钱就能年年提价”——这两笔交易藏着价值投资的全部密码",
          summary:
            "把公司分成两类你就彻底开窍了：一类像传统航空公司和纺织厂，今年辛辛苦苦赚 100 块，明年必须掏 90 块买新飞机新织布机才能保住饭碗；另一类就像巴菲特一生最爱的喜诗糖果和可口可乐，几乎不用盖巨型新工厂，只靠占领消费者脑海里的「心智份额」，就能每年稳稳涨价并把 90% 的现金源源不断抽出来。",
          compare: {
            left: {
              name: "两大封神印钞机实绩拆解",
              lines: [
                "喜诗糖果（1972 年 $2,500 万全资买断）：当时有形净资产仅 $800 万、年税前利润 $400 万，情人节送礼没人敢买杂牌，50 年几乎零扩产累计抽回超 $20 亿税前现金",
                "可口可乐（1988 年 $13 亿重仓建仓）：1987 股灾后约 15 倍 PE 买入，持有 38 年一股未卖至 2026 Q3 市值 $344 亿，如今每年光现金分红就超当年总本金的 60%",
                "1,000 亿美元买不走的护城河：巴菲特名言“就算给我 1,000 亿美元让我去打败可口可乐，我也会退给你——我抢不走全球几十亿人脑子里的红罐快乐心智”",
              ],
            },
            right: {
              name: "提炼给所有投资者的四大黄金心法",
              lines: [
                "心法 1 · 盯紧“不花钱也能长大”的轻资产复利：极高投入资本回报率（ROIC）+ 极低维护性资本开支，利润才是真能进兜里的所有者盈余",
                "心法 2 · “心智份额”是对抗恶性通胀的最强盾牌：通胀来临时重资产要花双倍钱更新设备，强品牌直接提价转嫁成本反而更赚钱",
                "心法 3 · 伟大生意不怕多付合理溢价：3 倍市净率的喜诗、15 倍市盈率的可乐当年都不算白菜价，拉长 30 年回头看却便宜到像白捡",
                "心法 4 · 最好的卖出时间是“永远”：死拿伟大会免掉几十年递延利得税（相当于免费借国债），并彻底避免卖飞好股再踩烂股雷",
              ],
            },
          },
        },
        en: {
          title: "Buffett’s two lifelong loves: See’s Candies, Coca-Cola & four timeless laws",
          stance: "The greatest businesses don’t just earn high profits—they raise prices every year without needing heavy reinvestment",
          summary:
            "Split businesses into two buckets: airlines and textile mills earn $100 only to spend $90 replacing aging jets and looms, whereas See’s Candies and Coca-Cola capture permanent ‘share of mind,’ raise prices smoothly with inflation, and send almost every profit dollar straight back to owners.",
          compare: {
            left: {
              name: "Two iconic cash-gushing case studies",
              lines: [
                "See’s Candies ($25M buyout in 1972): bought on just $8M of tangible equity and ~$4M pre-tax profit; Valentine’s gift pricing power returned >$2B in pre-tax cash with near-zero CapEx",
                "Coca-Cola ($1.3B stake in 1988): bought post-1987 crash at ~15× P/E and never sold a share—worth $34.4B in Q3 2026 with annual cash dividends now exceeding 60% of 1988’s total cost",
                "Unbuyable moat: Buffett famously said handing him $100B still wouldn’t let him take away Coca-Cola’s global ‘happiness’ mindshare across 200+ countries",
              ],
            },
            right: {
              name: "Four core laws distilled from both bets",
              lines: [
                "Law 1 · Prize growth that needs almost no capital: high ROIC paired with tiny maintenance CapEx turns accounting profit into spendable Owner Earnings",
                "Law 2 · Share of mind beats inflation: heavy-asset firms drown in higher replacement costs during inflation while beloved brands simply pass prices through",
                "Law 3 · Pay a fair price for greatness: 3× book for See’s and 15× P/E for Coke looked pricey in the moment yet proved absurdly cheap over 30 years",
                "Law 4 · Favorite holding period is forever: never selling defers capital-gains tax for decades like an interest-free loan and avoids switching into inferior stocks",
              ],
            },
          },
        },
      },
      {
        id: "munger-architect",
        released: true,
        layout: "thesis",
        source: "巴菲特 2023 年度股东信《查理·芒格——伯克希尔的建筑师》及《穷查理宝典》",
        zh: {
          title: "查理·芒格：把巴菲特从“猩猩进化成人类”的建筑师与五大武器",
          stance: "没有芒格画出伟大护城河的蓝图，巴菲特可能只是百亿级捡便宜高手，绝难建成 1.22 万亿帝国",
          summary:
            "2023 年底芒格以 99 岁高龄辞世后，巴菲特在股东信里诚恳致敬：「他画出了蓝图，我只是总包工头。」想象两位顶级棋手下棋：巴菲特早年只盯着棋盘角落捡免费小兵，是芒格一巴掌拍醒他去看全局高地，还用 64 年零争吵的毒舌纠偏陪他避开了无数致命大坑。",
          points: [
            {
              judge: "历史第一托举：1972 喜诗糖果战役，逼巴菲特告别“捡湿烟蒂”改买提价权",
              contrast: {
                left: "$2,500 万破戒",
                leftLabel: "3 倍市净率买喜诗糖果（格雷厄姆派大忌）",
                right: "$20 亿+ 现金",
                rightLabel: "几乎免扩产抽回的累计税前利润",
              },
              anchor: "巴菲特当年差点因 500 万差价放弃喜诗糖果，芒格硬按着他为「品牌心智与无痛提价权」多掏钱——这笔交易直接催生了后来重仓可口可乐、运通与苹果的万亿级范式跃迁。",
              so: "普通人学价值投资切忌死抠低市盈率陷阱，好生意的长期复利远胜烂生意的表面打折。",
            },
            {
              judge: "毒舌刹车阀 + 破圈催化剂：拦下烂收购，亲手促成 20 倍神作比亚迪",
              contrast: {
                left: "20 倍回报",
                leftLabel: "2008 力主 $2.3 亿入股比亚迪（2025 圆满退出）",
                right: "Say No 先生",
                rightLabel: "唯一敢当面泼冷水骂醒世界首富的合伙人",
              },
              anchor: "当首富身边全是点头附和的人，只有芒格直斥蠢主意；2008 年更经李录引荐力推王传福与比亚迪，同时以 Costco「把规模红利全让给会员」的商业审美深刻影响了伯克希尔。",
              so: "投资和创业最珍贵的资产，不是夸你的朋友，而是敢在你发热时一把拉住你的清醒搭档。",
            },
            {
              judge: "两大顶层思维武器：多元思维格栅 + 逆向思考（反过来想）",
              contrast: {
                left: "多元格栅",
                leftLabel: "数学 + 物理 + 生物 + 心理 + 经济交叉验证",
                right: "逆向避坑",
                rightLabel: "知道会死在哪里，就一辈子不去那里",
              },
              anchor: "「在手里只有锤子的人眼里，全世界都像钉子。」与其绞尽脑汁求一夜暴富，不如先列出必死清单（高杠杆、借钱炒股、与坏人合伙、暴跌情绪割肉）并死死绕开。",
              so: "在充满噪音的市场里，靠「少做蠢事」就能自动击败九成试图耍小聪明的对手。",
            },
            {
              judge: "人性与人生底色：看透激励机制、坐等屁股功，先让自己配得上",
              contrast: {
                left: "激励决定结果",
                leftLabel: "先看高管和基金经理的奖金怎么算",
                right: "坐等复利",
                rightLabel: "大钱不是靠高频买卖，而是靠买对后坐稳",
              },
              anchor: "芒格历经青年离婚破产、痛失 9 岁爱子、54 岁左眼失明却拒绝「自怨自艾」，一针见血指出激励机制偏差与 Lollapalooza 多因子叠加效应，并告诫世人远离最愚蠢的罪——嫉妒。",
              so: "想要得到好资产、好伙伴与好生活，最稳妥的方法是先让自己配得上拥有它。",
            },
          ],
        },
        en: {
          title: "Charlie Munger: Berkshire’s true architect & five mental-model weapons",
          stance: "Without Munger’s quality-moat blueprint, Buffett might have remained a brilliant bargain hunter instead of building a $1.22T empire",
          summary:
            "After Munger passed away at 99 in late 2023, Buffett opened his shareholder letter calling Charlie ‘the Architect of Berkshire Hathaway’ while demoting himself to general contractor. Over 64 argument-free years, Munger upgraded Buffett’s investing OS and served as the lone voice blunt enough to stop bad deals.",
          points: [
            {
              judge: "The decisive pivot: 1972 See’s Candies broke the cigar-butt habit forever",
              contrast: {
                left: "$25M (~3× P/B)",
                leftLabel: "Paying up for brand pricing power",
                right: "$2B+ pre-tax",
                rightLabel: "Cumulative cash returned with minimal CapEx",
              },
              anchor: "Buffett nearly walked over $5M; Munger pushed him to pay for intangible goodwill—unlocking the playbook that built Coca-Cola, Amex, and Apple.",
              so: "Cheap statistical multiples often trap capital in dying mills; durable pricing power compounds for decades.",
            },
            {
              judge: "The ‘Abominable No-Man’ & 20× BYD catalyst",
              contrast: {
                left: "20× gain",
                leftLabel: "2008 $230M BYD stake championed by Munger",
                right: "Blunt veto",
                rightLabel: "Only partner unafraid to kill Buffett’s duds",
              },
              anchor: "Surrounded by yes-men, Buffett relied on Munger’s ruthless ‘think again’ vetoes—while Munger’s backing of BYD (via Li Lu) and devotion to Costco broadened Berkshire’s moat lens.",
              so: "One brutally honest devil’s advocate saves more wealth than ten cheerful analysts.",
            },
            {
              judge: "Latticework of mental models + ‘Invert, always invert’",
              contrast: {
                left: "Cross-discipline",
                leftLabel: "Math, physics, biology, psychology & economics",
                right: "Avoid stupidity",
                rightLabel: "Know where you’ll die and never go there",
              },
              anchor: "To a man with only a hammer, everything looks like a nail. Listing fatal mistakes—margin debt, crooked partners, panic selling—and avoiding them beats chasing brilliance.",
              so: "Consistent non-idiocy outperforms sporadic genius over a 30-year investing life.",
            },
            {
              judge: "Incentives, sit-on-your-ass compounding & deserving what you want",
              contrast: {
                left: "Show incentives",
                leftLabel: "Read how management & funds get paid first",
                right: "Waiting pays",
                rightLabel: "Big money lives in holding, not trading",
              },
              anchor: "Having survived personal tragedy and losing an eye without self-pity, Munger spotlighted incentive-caused bias, Lollapalooza effects, and the sheer folly of envy.",
              so: "The safest way to get what you want is to make yourself deserve what you want.",
            },
          ],
        },
      },
      {
        id: "philosophy-pillars",
        released: true,
        layout: "thesis",
        source: "《巴菲特致股东的信》、1993–2025 奥马哈股东大会实录及 Q3 2026 13F",
        zh: {
          title: "巴菲特投资哲学（下）：普通人能抄走的四条保命铁律与三大血泪败笔",
          stance: "投资不需要智商 160 打败 130；看懂提价权、守住不挥棒的耐心、避开换股败家，就赢过了九成机构",
          summary:
            "如果把股票市场当成一场没有裁判喊「三振出局」的棒球赛：华尔街基金经理因为每月要交排名，不得不对飞过来的烂球胡乱挥棒；而普通人和巴菲特最大的特权，就是可以抱着手里的国债站在本垒板前连看三年热闹，只等一颗慢悠悠飞进胸口甜区的大好球全力一击。",
          points: [
            {
              judge: "护城河唯一试金石是「无痛提价权」：涨价前要开祈祷会的都不是好生意",
              contrast: {
                left: "无痛提价",
                leftLabel: "喜诗糖果 / 运通 / 苹果生态锁定",
                right: "降价内卷",
                rightLabel: "纺织厂 / 航空公司 / 同质化制造",
              },
              anchor: "巴菲特把真正经得起十年考验的护城河归纳为四种：顾客认准的心智品牌、搬家太痛的转换成本（iPhone 换机留存）、越多人用越值钱的网络效应（运通/YouTube），以及别人抄不走的极低成本（GEICO/BNSF）。",
              so: "选股先问一句：如果这家公司明天全线提价 10%，它的老顾客会乖乖掏钱，还是立刻转头买隔壁竞品？",
            },
            {
              judge: "能力圈与集中重仓：不设三振出局，前五大美股常年押注超七成仓位",
              contrast: {
                left: "~72%",
                leftLabel: "前五大重仓占美股 13F 总市值",
                right: "$377.4B",
                rightLabel: "找不到好球时宁可躺平收息的现金美债",
              },
              anchor: "能力圈有多大不重要，死死知道圈子边界才保命。截至 2026 Q3，仅苹果、美国运通、谷歌、可口可乐、美银五只票就占了美股组合约 72%；而面对估值高企的大盘，他宁可囤积超三千五百亿短债也绝不勉强凑单。",
              so: "散户最大的亏钱源头是「手里有闲钱就手痒买满十几个半懂不懂的热门股」，空仓等待本身就是顶级进攻。",
            },
            {
              judge: "市场先生与反脆弱杠杆：只用永不追保的长钱，暴跌夜别人爆仓你捡漏",
              contrast: {
                left: "0 强平",
                leftLabel: "浮存金 + 长期固定低息债（如日元债）",
                right: "一跌就死",
                rightLabel: "券商融资融券 / 短期质押借贷",
              },
              anchor: "巴菲特把每日股价波动比作躁郁症合伙人「市场先生」的报价——他是给你送打折礼物的仆人，不是教你估值的老师。伯克希尔虽有约 1.6 倍内生浮存金杠杆，但绝不碰任何可能被银行半夜追缴保证金的短期借款。",
              so: "只要不借短钱炒股、留足生活现金，每一轮股灾对你就不是灭顶之灾，而是阶层跃迁的分红日。",
            },
            {
              judge: "诚实复盘三大历史败笔：发自家好股买烂鞋厂，一笔赔掉现值超两百亿美元",
              contrast: {
                left: "~$217 亿",
                leftLabel: "1993 发 A 股买 Dexter 破产鞋厂的现值代价",
                right: "$100 亿减值",
                rightLabel: "2016 乐观买贵 PCC 航空铸件商誉减值",
              },
              anchor: "巴菲特从不掩饰错误：① 1993 年用 25,203 股伯克希尔 A 股收购很快倒闭的 Dexter 鞋业（这批股票今天值约 217 亿美元！）；② 卡夫亨氏低估超市自有品牌冲击买贵被套；③ 早年天天给谷歌交车险广告费却「吮吸大拇指」错过黄金十年。",
              so: "这直接立下了后巴菲特时代的死规矩：阿贝尔 2026 年收购 OxyChem 与 Taylor Morrison 全部坚持 100% 付现金，绝不乱发一股伯克希尔股票。",
            },
          ],
        },
        en: {
          title: "Buffett’s philosophy (Part 2): four timeless rules & three costly mistakes",
          stance: "Temperament beats IQ: pricing power, waiting for fat pitches, zero margin debt, and never trading good stock for bad businesses",
          summary:
            "Investing is baseball with no called strikes: Wall Street managers must swing at ugly pitches every quarter to justify fees, whereas you and Berkshire can stand at the plate holding T-bills for years until a slow pitch floats right down the middle.",
          points: [
            {
              judge: "Pricing power is the single cleanest test of an economic moat",
              contrast: {
                left: "Effortless +10%",
                leftLabel: "See’s / Amex / Apple ecosystem lock-in",
                right: "Prayer session",
                rightLabel: "Textiles / airlines / commodity mills",
              },
              anchor: "Buffett distilled durable moats into mental brand share, high switching costs, network effects, and structural low cost. If raising prices 10% requires a prayer meeting, you don’t own a moat.",
              so: "Before buying any stock, ask whether customers would absorb a 10% price hike tomorrow or bolt to a rival.",
            },
            {
              judge: "Circle of competence & concentration: ~72% in five stocks, $377B waiting patiently",
              contrast: {
                left: "~72%",
                leftLabel: "Top 5 holdings’ share of US 13F portfolio",
                right: "$377.4B",
                rightLabel: "Gross cash & T-bills waiting for fat pitches",
              },
              anchor: "Knowing the exact perimeter of your circle of competence matters far more than its size. Apple, Amex, Alphabet, Coca-Cola, and Bank of America make up ~72% of Berkshire’s Q3 2026 13F—paired with massive cash patience when markets look rich.",
              so: "Diworsifying into 20 half-understood themes destroys returns; sitting in T-bills until conviction strikes is an edge.",
            },
            {
              judge: "Mr. Market & anti-fragile leverage: never borrow money that can be called at midnight",
              contrast: {
                left: "Zero margin calls",
                leftLabel: "Long-tail float + fixed low-rate Yen bonds",
                right: "Forced selling",
                rightLabel: "Brokerage margin & short-term repo debt",
              },
              anchor: "Mr. Market is a manic-depressive partner there to serve your wallet, never to instruct your valuation. While Berkshire employs ~1.6× structural leverage via float, none of it carries mark-to-market collateral triggers.",
              so: "Without callable leverage, market crashes transform from existential threats into generational shopping sprees.",
            },
            {
              judge: "Honest post-mortems: paying in Berkshire shares for Dexter Shoe cost ~$21.7B today",
              contrast: {
                left: "~$21.7B",
                leftLabel: "2026 value of 25,203 BRK.A shares spent on Dexter",
                right: "$10B write-down",
                rightLabel: "Overpaying for Precision Castparts in 2016",
              },
              anchor: "Buffett openly cataloged his worst blunders: trading priceless BRK.A stock in 1993 for doomed Dexter Shoe, overpaying for Kraft Heinz and Precision Castparts, and ‘sucking his thumb’ while GEICO wired millions to Google Search.",
              so: "That scar is etched into Berkshire’s DNA: Greg Abel’s 2026 OxyChem and Taylor Morrison buyouts were paid 100% in cash.",
            },
          ],
        },
      },
      {
        id: "valuation-toolkit",
        released: true,
        layout: "bridge",
        source: "巴菲特 1986/1991 股东信公式、Berkshire 2026 Q3 13F 及 2027E 一致预期测算",
        zh: {
          title: "巴菲特算账工具箱：透视盈余把 24.7 倍市盈率还原成 20.3 倍",
          stance: "炒股软件只算了苹果谷歌分出来的那点股息，把每年超百亿美元体内存留利润加回来，伯克希尔其实没那么贵",
          summary:
            "打个比方：你入股朋友开的奶茶连锁店 10% 股份，今年它净赚 100 万，但只分红 20 万、留了 80 万去开新店。只看你银行卡进账的 2 万块分红，外人会以为这笔买卖太贵；但那 8 万块留存利润依然实打实属于你。伯克希尔重仓约 3,400 亿美元普通股（苹果、运通、谷歌、可乐、日本五大商社），会计准则只允许把 ~57 亿现金股息记进营业利润，却隐身了每年约 105 亿美元的未分配留存盈余——用巴菲特独创的「透视盈余」加回后，2027E 真实市盈率立刻从 24.7 倍降到约 20.3 倍！同时切记他的另一条算账铁律：永远用「所有者盈余（净利润 + 折旧 − 维持竞争力必花的设备更新费）」检验企业，绝不迷信剔除设备折旧的 EBITDA。",
          bridge: {
            caption: "2027E 伯克希尔表观主业营业利润 → 巴菲特「透视盈余」真实估值还原（十亿美元）",
            steps: [
              {
                label: "2027E 表观税后主业营业利润（一致预期）",
                value: 49.5,
                kind: "base",
                display: "$49.5B",
                note: "对应现市值 $1.22T 的表观市盈率约 24.7 倍；仅包含重仓股实际派发的 ~$5.7B 现金股息。",
              },
              {
                label: "+ 3,400 亿股票组合归属总盈利（按 ~5% 盈利收益率）",
                value: 17.0,
                kind: "add",
                display: "+$17.0B",
                note: "苹果、谷歌、运通、可乐、美银、油气与日本五大商社按伯克希尔持股比例归属的年度总净利。",
              },
              {
                label: "− 扣除已计入表观营业利润的现金股息 + 潜在递延税折减",
                value: 6.5,
                kind: "sub",
                display: "−$6.5B",
                note: "扣除已重复计入的 ~$5.7B 股息，并对留存利润未来变现的长期递延税现值保守折减 ~$0.8B–1.3B。",
              },
              {
                label: "= 2027E 真实透视盈余（Look-Through Earnings）",
                value: 60.0,
                kind: "total",
                display: "~$60.0B",
                note: "还原结论：$1.22T ÷ $60B = 约 20.3× 真实市盈率！配合 5 步体检（无杠杆 ROIC >15%、自由现金流/净利 >80%、低维护 CapEx、零稀释 SBC、跑赢美债），看穿真实定价。",
              },
            ],
          },
        },
        en: {
          title: "Buffett’s valuation toolkit: look-through earnings cut P/E from 24.7× to ~20.3×",
          stance: "Screeners only count dividends received from Apple and Alphabet—adding ~$10.5B of retained investee earnings reveals the true multiple",
          summary:
            "Imagine owning 10% of a thriving café chain that earns $1M, pays $200K in dividends, and reinvests $800K into new stores. Counting only your $20K dividend makes the stake look pricey, ignoring the $80K compounding inside. Across ~$340B in equities, accounting rules record only ~$5.7B of cash dividends in Berkshire’s operating profit while hiding ~$10.5B in undistributed retained profits. Adding that back via Buffett’s ‘look-through earnings’ pulls 2027E P/E down from 24.7× to ~20.3×—paired with his rule to judge every business on Owner Earnings (net income + D&A − maintenance CapEx) rather than flattering EBITDA.",
          bridge: {
            caption: "2027E headline operating earnings → Buffett’s Look-Through Earnings ($B)",
            steps: [
              {
                label: "2027E reported operating earnings (consensus)",
                value: 49.5,
                kind: "base",
                display: "$49.5B",
                note: "Implies headline ~24.7× P/E on $1.22T market cap; counts only ~$5.7B of cash stock dividends.",
              },
              {
                label: "+ Proportional total earnings of ~$340B equity portfolio",
                value: 17.0,
                kind: "add",
                display: "+$17.0B",
                note: "Berkshire’s attributable share of annual net income across Apple, Alphabet, Amex, Coke, Japan sogo shosha, etc.",
              },
              {
                label: "− Dividends already counted & deferred tax haircut",
                value: 6.5,
                kind: "sub",
                display: "−$6.5B",
                note: "Strips out ~$5.7B already inside operating income plus a conservative present-value capital-gains tax haircut.",
              },
              {
                label: "= 2027E true Look-Through Earnings",
                value: 60.0,
                kind: "total",
                display: "~$60.0B",
                note: "True multiple: $1.22T ÷ $60B ≈ 20.3× Look-Through P/E—while Owner Earnings screens out EBITDA ‘tooth-fairy CapEx’ traps.",
              },
            ],
          },
        },
      },
      {
        id: "drawdowns",
        released: true,
        chart: "bar",
        values: [48.7, 37.0, 49.4, 53.9],
        source: "Berkshire Hathaway 2025 年度报告（1964–2025 业绩表）及历年峰谷市场回撤统计",
        zh: {
          title: "破除股神神话的心理疫苗：61 年涨六万倍，也曾四次接近腰斩",
          stance: "1999 年科网泡沫时股价腰斩、《巴伦周刊》封面笑他过时——连巴菲特都要忍受跑输牛市与腰斩回撤",
          summary:
            "把 61 年（1964–2025）复利比作一场长跑：伯克希尔每股累计暴涨 6,099,294%（超 6 万倍，年化 19.7%），把含股息标普 500（461 倍，年化 10.5%）远远甩在身后。但赛道绝不是平坦直线——巴菲特一生亲历了四次惊心动魄的腰斩级回撤（1974 年账面净值明明涨了 5.5%，股价却腰斩 −48.7%；1998–2000 拒绝买百倍市盈率科网股跌去 −49.4%；2007–2009 次贷海啸创下 −53.9% 历史最大跌幅）。记住这四根柱子，你就明白了：未来哪怕阿贝尔在 AI 狂热期连续两年跑输纳斯达克，只要每股净值照常增厚，这台机器就丝毫没坏。",
          categories: [
            "1974 石油滞胀危机",
            "1987 黑色星期一阶段回撤",
            "1998–2000 科网泡沫背离",
            "2007–2009 次贷金融海啸",
          ],
          seriesName: "伯克希尔历史上四次重大股价最大回撤幅度（%，数值越大跌得越深）",
          suffix: "%",
        },
        en: {
          title: "The anti-myth vaccine: 60,993× over 61 years still endured four ~40–54% crashes",
          stance: "During 1999’s dot-com frenzy Berkshire fell 49.4% while Barron’s asked ‘What’s Wrong, Warren?’—short-term lag never broke the engine",
          summary:
            "From 1964 through 2025 Berkshire compounded market value at 19.7% annually (6,099,294% cumulative—over 60,000×) vs 10.5% (461×) for the S&P 500 with dividends. Yet the ride was never smooth: Buffett endured four brutal near-halvings—down 48.7% in 1974 even as book value grew +5.5%, plunged ~37% intraday around 1987’s Black Monday before ending the year +4.6%, dropped 49.4% during the 1998–2000 dot-com mania, and fell a record 53.9% in 2007–2009 right before buying BNSF. If Greg Abel lags an AI bull run for two years while book value climbs, the machine isn’t broken.",
          categories: [
            "1974 Oil Stagflation",
            "1987 Black Monday Swing",
            "1998–2000 Dot-Com Mania",
            "2007–2009 Global Crisis",
          ],
          seriesName: "Berkshire’s four historic peak-to-trough stock drawdowns (%)",
          suffix: "%",
        },
      },
      {
        id: "famous-letters",
        released: true,
        layout: "timeline",
        source: "《纽约时报》（2008-10-16）、伯克希尔 2023 年报股东信（2024-02-24）、2025.11 感恩节信与 2026.09 告别信",
        zh: {
          title: "精选三封巴菲特传世名信：从海啸抄底、致敬芒格到微笑谢幕",
          stance: "读二手成功学一百遍，不如直接读懂他人生最关键三个节点亲笔写下的这三封原信",
          summary:
            "巴菲特写了一辈子免费向全球公开的致股东信。我们挑出最有专属历史坐标的三封传世名篇——一封教你在暴跌恐慌夜敢于买进，一封教你伟大格局懂得把功劳让给搭档，最后一封则是 96 岁老人在谢幕前留给全世界股东最克制从容的告别。",
          timeline: [
            {
              when: "2008.10.16 · 《Buy American. I Am.（买美国，我正在买）》",
              what: "雷曼倒闭后最恐慌时刻发于《纽约时报》：“在别人贪婪时恐惧，在别人恐惧时贪婪。我丝毫不知道下个月股市涨跌，但大概率早在经济新闻好转之前，股市就会率先大幅上涨。”——教普通人永远别等坏消息出尽才敢买。",
            },
            {
              when: "2024.02.24 · 《查理·芒格——伯克希尔的建筑师》",
              what: "芒格 99 岁辞世后首封年报开篇专文：“现实中伟大的建筑永远与建筑师相连。事实上，查理才是今天伯克希尔真正的‘建筑师’，而我只是日复一日把他的愿景砌成现实的‘总包工头’。”——顶级大师从不靠贬低搭档抬高自己。",
            },
            {
              when: "2025.11 感恩节 · 《Going Quiet（归于沉寂）》",
              what: "正式卸任 CEO 前的最后节日长信：“我将不再撰写伯克希尔的年度报告，也不再在股东大会上滔滔不绝。借用英国人的说法，我大概算要‘归于沉寂’了。”——95 岁依旧幽默洒脱地退出日常舞台。",
            },
            {
              when: "2026.09 · 《The Company Is in Excellent Hands（绝佳人选）》",
              what: "卸任董事长转任名誉董事长的最终告别绝笔：“时间老人终究会赢，但他对我已格外慷慨，让我亲眼见证伯克希尔抵达前所未有的笃定时刻。公司已托付给了绝佳人选，我期待作为一名普通股东与大家同行。”（三个月后的 12 月 1 日，96 岁传奇安详谢幕。）",
            },
          ],
        },
        en: {
          title: "Three iconic Warren Buffett letters: crisis courage, Munger tribute & farewell",
          stance: "Skip secondhand hype—read the exact words Buffett wrote at 2008’s panic, Munger’s passing, and his own final curtain",
          summary:
            "Across six decades of open letters, three named milestones capture Buffett’s mind and character best: buying fear in October 2008, crediting Charlie Munger as Berkshire’s true architect in 2024, and signing off with humor and serenity in 2025–2026.",
          timeline: [
            {
              when: "Oct 16, 2008 · ‘Buy American. I Am.’ (NYT Op-Ed)",
              what: "“Be fearful when others are greedy, and be greedy when others are fearful... What is likely is that the market will move higher, perhaps substantially so, well before either sentiment or the economy turns.” — Wait for rosy headlines and you miss the rally.",
            },
            {
              when: "Feb 24, 2024 · ‘Charlie Munger – The Architect of Berkshire Hathaway’",
              what: "Opening the 2023 annual report after Munger’s passing at 99: “In reality, Charlie was the ‘architect’ of the present Berkshire, and I acted as the ‘general contractor’ to carry out the day-by-day construction of his vision.”",
            },
            {
              when: "Nov 2025 · Final CEO Thanksgiving Letter (‘Going Quiet’)",
              what: "Ahead of stepping down as CEO: “I will no longer be writing Berkshire’s annual report or talking endlessly at the annual meeting. As the British would say, I’m ‘going quiet,’ sort of.”",
            },
            {
              when: "Sep 2026 · Chairman Retirement Farewell (‘In Excellent Hands’)",
              what: "His final shareholder farewell before passing peacefully on Dec 1, 2026 at 96: “Father Time always wins. He has, however, been generous with me... The company is in excellent hands, and I look forward to remaining a shareholder alongside you.”",
            },
          ],
        },
      },
      {
        id: "post-buffett-governance",
        released: true,
        layout: "compare",
        source: "伯克希尔 2026-12-01 官方讣告声明、巴菲特慈善信托安排及 2026 Q3 Form 10-Q 股本披露",
        zh: {
          title: "大股东全景、新权力铁三角与 2034 投票权保护罩倒计时",
          stance: "讣告盘后股价仅微跌 0.88% 证明交班早已跑通，真正的制度考题在 2034 年超级投票权清零之后",
          summary:
            "2026 年 12 月 1 日巴菲特 96 岁辞世当晚，美股盘后伯克希尔股价几乎纹丝不动（仅微跌 0.88%）。这就像一艘提前一年就把自动驾驶和年轻船长全部换好、连试航了整整四个季度的核动力航母：行政与花钱大权归阿贝尔，文化印章归长子霍华德。但往后看十年，巴菲特生前挡住华尔街野蛮人的「30% 超级投票权防弹玻璃」，将随着慈善捐款在 2034 年底前一块块拆完。",
          compare: {
            left: {
              name: "当下运行闭环：权责极其清晰的「后巴菲特新铁三角」",
              lines: [
                "CEO 格雷格·阿贝尔（Greg Abel，2026.01 掌印）：统管 70 多家非保险实业，并收回全集团并购、股票回购与百亿级重仓股的最高拍板权",
                "非执行董事长霍华德·巴菲特（Howard Buffett，2026.09 接任）：不插手日常生意，唯一使命是守护去中心化诚信文化，在 CEO 偏离航道时行使换帅权",
                "保险与选股专职大将：75 岁阿吉特·贾恩坐镇巨灾再保险，Nancy Pierce 接棒 GEICO（原 Todd Combs 于 2025.12 跳槽摩根大通），Ted Weschler 专注二级市场选股",
                "沟通铁律不变：阿贝尔首封股东信拍板绝不开季度财报电话会、绝不给华尔街短期业绩指引，保留每年五月奥马哈股东朝圣大会",
              ],
            },
            right: {
              name: "2026–2034 治理倒计时：A 类超级投票权消退与分拆暗流",
              lines: [
                "大股东双层格局（2026 DEF 14A）：巴菲特持 196,317 股 A 类股（经济权益 13.7%，总投票权 30.2%，全体董监高占 38.6% A 股）；外部指数巨头集中在低票权 B 股（Vanguard 约 11.4%、BlackRock 5.8–8.6%、State Street 5.5%），老钱 First Manhattan 持约 1.03% A 股、盖茨基金会持约 0.9–1% B 股",
                "三兄妹全票慈善信托：巴菲特剩余超 99% 股份不留私产，交由三子女（Susie / Howard / Peter）必须「全票一致同意」执行的慈善信托，限期 2034 年 12 月 31 日前全部捐完",
                "投票权保护罩逐年变薄：每次捐款变现前 A 类股都会转为低票权 B 类股，巴菲特生前约 30% 的一票否决级铁票将在未来 8 年逐步归零",
                "2030 年代远期博弈：前五年铁票仍在、无人能撼动；2034 年后若业绩连续跑输大盘，华尔街激进对冲基金必将跳出来施压「分拆铁路电网」或「强制高额派息」",
              ],
            },
          },
        },
        en: {
          title: "Major shareholders, the new power triad & the 2034 voting sunset",
          stance: "Dec 1’s muted −0.88% after-hours move shows leadership handoff is complete—the real governance test arrives after 2034",
          summary:
            "When Warren Buffett passed away peacefully at 96 on December 1, 2026, BRK.B barely budged (−0.88% after hours) because the carrier had already sailed under its new captain all year: Greg Abel runs operations and capital allocation, while Howard Buffett chairs the board. Yet over the next eight years, the ~30% Class A voting shield that kept Wall Street activists at bay will steadily dissolve into charitable grants.",
          compare: {
            left: {
              name: "Today’s operating machine: a clean post-Buffett triad",
              lines: [
                "CEO Greg Abel (since Jan 1, 2026): oversees all 70+ non-insurance subsidiaries plus final authority over M&A, buybacks, and $352B+ cash deployment",
                "Non-Executive Chairman Howard Buffett (since Sep 2026): zero day-to-day meddling; sole mandate is safeguarding culture and replacing the CEO if ever needed",
                "Insurance & equity specialists: Ajit Jain anchors reinsurance, Nancy Pierce leads GEICO (after Todd Combs left for JPMorgan in Dec 2025), and Ted Weschler manages public stock sleeves",
                "Unchanged cadence: no quarterly earnings calls, no Wall Street guidance, preserving the annual shareholder letter and May Omaha gathering",
              ],
            },
            right: {
              name: "The 2026–2034 countdown: Class A voting conversion & activist math",
              lines: [
                "2026 DEF 14A shareholder map: Buffett holds 196,317 Class A shares (~13.7% equity, 30.2% votes; insiders hold ~38.6% of Class A), while index giants sit mainly in low-vote Class B (Vanguard ~11.4%, BlackRock 5.8–8.6%, State Street 5.5%), alongside loyal Class A holder First Manhattan (~1.03%) and the Gates Foundation (~0.9–1% B)",
                "Unanimous sibling trust: >99% of Buffett’s remaining shares sit in a charitable trust run by Susie, Howard, and Peter Buffett requiring unanimous consent, with full distribution mandated by Dec 31, 2034",
                "Shrinking voting shield: Class A shares convert into low-vote Class B shares before charitable disbursement, winding down Buffett’s ~30% voting lock over eight years",
                "2030s activist horizon: insulated through ~2031, but post-2034 management must earn autonomy through performance or face breakup and payout campaigns",
              ],
            },
          },
        },
      },
      {
        id: "greg-abel-profile",
        released: true,
        layout: "compare",
        source: "Berkshire Hathaway 委托书与高管披露、2022 BHE 股权回购公告及 2026 年度经营进展",
        zh: {
          title: "接班人全景档案：为什么选中格雷格·阿贝尔？优势与终极考题",
          stance: "巴菲特没选下一个炒股天才，而是挑了一位深耕 27 年、最懂北美电网实业且零品格瑕疵的铁腕船长",
          summary:
            "把伯克希尔接班比作给核动力航母换船长：早年它像一艘灵活的远洋捕鱼船（靠巴菲特个人神准选股），如今已长成载着 70 多家全资重工业与三千五百亿现金的超级航母。64 岁的加拿大送报少年出身、掌管电网与非保险实业近三十年的阿贝尔，正是为这艘航母量身长大的接棒者。",
          compare: {
            left: {
              name: "为什么选中阿贝尔（对比三大热门路线）",
              lines: [
                "27 年体系内亲生仔：1962 年生于加拿大工薪家庭，PwC 审计起步，1999 随能源板块并入伯克希尔，2008 把 BHE 做成全美顶级电网，2018 统管全部 70+ 非保险实业",
                "vs 保险天才阿吉特·贾恩：阿贝尔（64 岁）比贾恩（75 岁）年轻 11 岁可稳干 10–15 年，管理覆盖跨行业 70+ 实业更宽广，且贾恩本人无意做集团行政大管家",
                "vs 二级市场选股派（Ted / Todd）：万亿伯克希尔七成家底在实业与百亿级全资并购，能镇住 70 位强势实业 CEO 的实业家远比纯基金经理稀缺（Todd Combs 已于 2025.12 离职）",
                "vs 昔日热门索科尔：2011 索科尔因私买路博润涉嫌利益冲突出局，立下「品格零瑕疵」铁律；阿贝尔 30 年零绯闻，且 2022 卖回 1% BHE 股后自掏 $6,800 万买 168 股 BRK.A（现值超 1.44 亿）与股东彻底同船",
              ],
            },
            right: {
              name: "阿贝尔的四大核心优势 & 两大待考项",
              lines: [
                "优势 1 · 天生踩中 2026–2035 AI 缺电主航道：亲手打造的 BHE 已签约 9,000+ MW 数据中心负荷，未来十年最能吞吐百亿资本的正是他的老本行",
                "优势 2 · 比晚年巴菲特更硬派的拧利润能力：用审计和实业数据严格问责，2026 Q3 已将 BNSF 铁路运营比率压降至 63.9%（单季利润大涨 +19.3%）",
                "优势 3 · 2026 首年验明果断出击与铁律：全现金拿下 OxyChem ($9.7B)、Taylor Morrison ($6.8B)、百亿定增谷歌及前 9 月 $14.4B 回购，同时坚守零 SBC 与不开季度电话会",
                "两大终极待考项：① 尚未经历“2008 级超级股灾夜”独立打出千亿美元抄底的封神一役；② 未来 3–5 年需妥善安排 75 岁阿吉特·贾恩退休后的巨灾再保接班梯队",
              ],
            },
          },
        },
        en: {
          title: "Successor profile: why Warren Buffett chose Greg Abel—edges & open tests",
          stance: "Buffett didn’t pick another stock-picking prodigy; he chose a 27-year insider built to captain a North American industrial battleship",
          summary:
            "Early Berkshire was a nimble schooner steered by stock-picking genius; today’s $1.22T conglomerate is an aircraft carrier housing 70+ operating firms and $352B in cash. Born to a working-class Edmonton family in 1962, Greg Abel grew up inside Berkshire for 27 years to become the exact captain this hull requires.",
          compare: {
            left: {
              name: "Why Abel won over three competing paths",
              lines: [
                "27-year homegrown operator: PwC accountant → CalEnergy UK M&A → joined Berkshire in 1999 → scaled BHE from 2008 → oversaw all 70+ non-insurance subsidiaries since 2018",
                "vs Insurance wizard Ajit Jain: Abel (64) offers an 11-year longer runway than Jain (75), manages far broader cross-industry operations, and Jain openly preferred running insurance over the CEO office",
                "vs Public stock-pickers (Weschler / Combs): With ~70% of Berkshire in wholly owned businesses and mega-buyouts, managing 70 operating CEOs beats pure portfolio management (Combs exited for JPMorgan in Dec 2025)",
                "vs Former contender David Sokol: Sokol’s 2011 Lubrizol conflict-of-interest exit set a zero-tolerance integrity bar; Abel spent 30 spotless years and personally invested ~$68M into 168 BRK.A shares (~$144M today) after his 2022 BHE buyout",
              ],
            },
            right: {
              name: "Abel’s four edges & two remaining tests",
              lines: [
                "Edge 1 · Built for the 2026–2035 AI power wave: His home division BHE holds >9,000 MW in contracted data-center load—making grid CapEx his natural arena",
                "Edge 2 · Tighter operational benchmarking: More hands-on than late-stage Buffett, driving BNSF’s Q3 2026 operating ratio down to 63.9% (+19.3% profit growth)",
                "Edge 3 · Proven 2026 trigger discipline: Deployed $41B across all-cash OxyChem ($9.7B), Taylor Morrison ($6.8B), Alphabet ($10B PIPE), and 9M buybacks ($14.4B) with $0 SBC and no quarterly calls",
                "Two open tests: ① Proving 2008-style nerve by deploying $100B+ solo during the next 30–40% market crash; ② Institutionalizing Ajit Jain’s super-cat reinsurance edge before Jain retires",
              ],
            },
          },
        },
      },
      {
        id: "abel-playbook",
        released: true,
        layout: "thesis",
        source: "Greg Abel 首封年度股东信（2026-02）、OxyChem / Taylor Morrison / Alphabet 交易公告与 2026 Q3 10-Q",
        zh: {
          title: "没有巴菲特的伯克希尔（下）：阿贝尔掌印首年四记重拳，以后会发股息吗？",
          stance: "少了一点「巴菲特刷脸打折」的江湖人情，多了一把「拧紧实业螺丝 + 410 亿美元果断出击」的硬派铁腕",
          summary:
            "不用猜阿贝尔没有巴菲特会不会手软，他 2026 年的真实账单已经交卷了：如果说晚年巴菲特像一位仁慈的老掌柜，舍不得批评利润掉队的老部下，那工程师与能源并购出身的阿贝尔就是拿着仪表盘巡厂的严厉总工——实业抓得更紧，花钱和回购反而更果断。",
          points: [
            {
              judge: "实业管理告别“无为放羊”：铁腕压降铁路成本，BNSF 利润逆势大涨近两成",
              contrast: {
                left: "63.9%",
                leftLabel: "Q3 BNSF 铁路运营比率（越低越赚钱）",
                right: "+19.3%",
                rightLabel: "Q3 BNSF 税后营业利润同比增幅",
              },
              anchor: "过去几年 BNSF 铁路利润率一度被同行联合太平洋甩开；阿贝尔全面接管非保险业务后强化跨子公司KPI对标与成本纪律，Q3 单车收入提升 10.5%、单季税后净赚 17.29 亿美元。",
              so: "70 多家全资子公司不用再靠「买新公司」也能从内部拧出几十亿美元增量利润。",
            },
            {
              judge: "资本出击更果断：半年连砸 265 亿美元做三笔大买卖，全付现金不发新股",
              contrast: {
                left: "$165 亿全资并购",
                leftLabel: "1月收 OxyChem ($9.7B) + 7月收房企 Taylor Morrison ($6.8B)",
                right: "$100 亿定增",
                rightLabel: "6月绕开二级市场直投谷歌 AI 算力基建",
              },
              anchor: "2026 年 1 月 2 日交割西方石油化工板块 OxyChem 卡位基础化工现金牛，6 月百亿认购谷歌定增，7 月买下全美建房龙头 Taylor Morrison 与旗下 Clayton 组成「工厂预制房 + 现场建房」双霸主。",
              so: "粉碎了外界担心「阿贝尔只会守着现金不敢扣扳机」的疑虑，且严守 100% 现金收购纪律。",
            },
            {
              judge: "失去“巴菲特光环”的真相：独门人情票变少，但三千五百亿支票簿仍是唯一霸权",
              contrast: {
                left: "光环减退",
                leftLabel: "难再靠个人崇拜拿 2008 高盛式超额优先股",
                right: "$352.3B",
                rightLabel: "不靠银行贷款、周末独立打款百亿的地球独一份",
              },
              anchor: "诚然，没人再单纯为了「跟巴菲特吃顿牛排」折价卖公司；但当 2026 年 6 月谷歌急需 800 亿巨资或未来金融市场突发流动性冻结时，全地球不靠银团拼凑、48 小时能掏出两三百亿美元现金且不干预经营的金主依然只有伯克希尔。",
              so: "制度声誉（永不恶意裁员转卖）+ 天量现金，留住了至少七成以上的最后贷款人议价权。",
            },
            {
              judge: "回购与分红终局推演：先猛砸 144 亿回购缩股，2028–2030 或迎史上首次常规股息",
              contrast: {
                left: "$14.4B",
                leftLabel: "2026 前 9 月回购总额（Q3 单季加速至 $9.6B）",
                right: "$30B 底线",
                rightLabel: "公司章程级现金安全垫（低于此数绝不回购）",
              },
              anchor: "伯克希尔自 1967 年误发过一次 10 美分股息后 59 年零分红。阿贝尔目前优先趁估值合理大举回购（免缴分红税）；但若未来美债现金滚破 4,000 亿美元且市净率长期站稳 1.6 倍以上导致回购变贵，引入 1%–1.5% 温和季度股息将成为水到渠成的理性选择。",
              so: "无论继续缩股还是未来破冰分红，账上三千五百多亿真金白银终归是股东兜里的肉。",
            },
          ],
        },
        en: {
          title: "Berkshire without Buffett (Part 2): Greg Abel’s 2026 report card & the dividend question",
          stance: "Less ‘Buffett autograph’ mystique, more operational grit—backed by $41B in decisive 2026 buyouts, pipes, and buybacks",
          summary:
            "Investors don’t have to guess how Greg Abel behaves at the helm—his 2026 ledger is already in print. Where late-career Buffett governed like a forgiving patriarch, Abel operates like a sharp-penciled industrialist: tightening railroad margins while swinging the checkbook decisively in all-cash deals.",
          points: [
            {
              judge: "Tighter operational reins: BNSF operating ratio improved to 63.9%, lifting profit +19.3%",
              contrast: {
                left: "63.9%",
                leftLabel: "Q3 2026 BNSF operating ratio",
                right: "+19.3%",
                rightLabel: "Q3 BNSF after-tax profit growth ($1.73B)",
              },
              anchor: "After BNSF trailed Union Pacific on margins in prior years, Abel’s hands-on benchmarking drove 10.5% higher revenue per car/unit alongside tighter cost control.",
              so: "Squeezing operational slack across 70+ subsidiaries unlocks billions in organic earnings without spending an extra dime.",
            },
            {
              judge: "Faster all-cash dealmaking: $26.5B across OxyChem, Alphabet & Taylor Morrison in seven months",
              contrast: {
                left: "$16.5B buyouts",
                leftLabel: "Jan OxyChem ($9.7B) + Jul Taylor Morrison ($6.8B)",
                right: "$10.0B PIPE",
                rightLabel: "Jun private placement into Alphabet AI buildout",
              },
              anchor: "Abel closed Occidental’s chemical arm on Jan 2, co-anchored Alphabet’s June raise, and finalized national homebuilder Taylor Morrison in July to pair site-built homes with Clayton’s modular empire.",
              so: "Proves Abel can pull the trigger at scale while strictly honoring Buffett’s rule against issuing Berkshire shares.",
            },
            {
              judge: "Post-halo reality check: fewer sentimental discounts, same $352.3B checkbook monopoly",
              contrast: {
                left: "Fading halo",
                leftLabel: "Fewer 2008 Goldman-style reputational sweeteners",
                right: "$352.3B",
                rightLabel: "Only buyer able to wire $10–50B cash over a weekend",
              },
              anchor: "Founders won’t take a discount just to shake Buffett’s hand anymore, yet Berkshire’s 60-year ‘permanent home, no strip-and-flip’ track record plus $352B in cash still leaves it in a league of one during crunches.",
              so: "Institutional permanence + unmatched liquidity preserves most of Berkshire’s buyer-of-last-resort edge.",
            },
            {
              judge: "Buybacks first, dividend later? $14.4B 9M buybacks lead today; a modest dividend could arrive by ~2029",
              contrast: {
                left: "$14.4B",
                leftLabel: "9M 2026 share buybacks ($9.6B in Q3 alone)",
                right: "$30.0B floor",
                rightLabel: "Hard statutory minimum cash & T-bill cushion",
              },
              anchor: "Berkshire hasn’t paid a dividend since 1967 ($0.10). Abel accelerated tax-efficient buybacks in Q3, but if cash swells past $400B while P/B stays >1.6×, a 1–1.5% regular dividend becomes pragmatic later this decade.",
              so: "Shareholders win either way: opportunistic shrinkage on dips or eventual cash payouts if valuation stays rich.",
            },
          ],
        },
      },
      {
        id: "hidden-empire",
        released: true,
        layout: "horizons",
        source: "Berkshire Hathaway 2026 Q3 Form 10-Q、13F、日本商社市值及本书去重 SOTP 估值模型",
        zh: {
          title: "未来十年增长前景与去重 SOTP 总账：这艘巨轮往哪开？",
          stance: "严格剔除现金与利息重复计算后总家底值 1.08–1.27 万亿；未来主航道是北美 AI 缺电大网与危机抄底",
          summary:
            "给伯克希尔算总账最忌讳「一鱼两吃」——很多人既给保险利息收益乘以 15 倍估值，又把产生这笔利息的 3,523 亿美债原样加一遍。按巴菲特亲授的去重拆法算清四块硬家底，今天 1.22 万亿美元市值（市净率 1.60 倍）不贵也不算白菜价；而未来十年没有巴菲特的伯克希尔，将沿着下面三级阶梯继续滚雪球。",
          horizons: {
            caption: "去重 SOTP 估值底座 + 后巴菲特时代三级长期演进蓝图",
            tiers: [
              {
                altitude: "第一层 · 当下硬通货金库（SOTP 净托底 $5,280–6,030 亿）",
                horizon: "随时待命的反脆弱装甲",
                title: "3,523 亿核心美债现金 + 约 3,030 亿税后全球股票组合",
                tone: "near",
                vision: "平时稳收百亿美元级国债利息与苹果/可乐/日商社分红，一旦美股或信贷崩盘立即变身千亿抄底捕鲸船。",
                milestones: [
                  "全球股票及优先股总市值约 3,496 亿美元（美股 3,042 亿 + 日本五大商社 >354 亿 + 西方石油优先股约 100 亿），扣除未实现浮盈约 21% 潜在利得税后净值 2,980–3,080 亿美元。",
                  "保险及其他板块现金美债 3,523 亿美元，扣除母公司及金融部债务约 430 亿及浮存金审慎流动性准备后，净现金垫实打实贡献 2,300–2,950 亿美元。",
                ],
                unlock: "下一轮华尔街流动性危机或科技股估值回调带来的百亿美元级「大象猎物」。",
              },
              {
                altitude: "第二层 · 2026–2030 实体印钞引擎（SOTP 估值 $5,550–6,650 亿）",
                horizon: "中期主业增长脊梁",
                title: "北美 AI 缺电电网升级 + 铁路动脉提效 + 全美建房双霸主",
                tone: "mid",
                vision: "科技巨头烧两千亿建 AI 机房最缺的是电和高压输电网，伯克希尔恰好握着全美最大的电网与铁路基础设施。",
                milestones: [
                  "非保险全资实业年化税后净赚 310–325 亿美元（完全剔除保险投资收益防重算），按 16–18 倍合理估值达 4,950–5,850 亿美元；外加保险承保特许权本体估值 600–800 亿美元。",
                  "前 9 月 161 亿美元资本开支重点投向 BHE 电网扩容与 BNSF 铁路；Clayton 预制房联手新收购的 Taylor Morrison 卡位美国长期住房短缺刚需。",
                ],
                unlock: "BHE 在监管友好的州拿到更高电网准许收益率 + 美国按揭利率温和下行激活住宅交付。",
              },
              {
                altitude: "第三层 · 2030–2035 制度终局演进",
                horizon: "远期治理与回报重构",
                title: "从“个人选股传奇”定型为“美国基础设施私人主权基金”",
                tone: "far",
                vision: "平稳跨过阿吉特·贾恩退休与 2034 慈善信托投票权清零两道大关，确立「回购 + 温和分红」双轨回报。",
                milestones: [
                  "培养新一代再保险定价梯队接班 75 岁的阿吉特·贾恩（车险端 GEICO 已提前完成 Nancy Pierce 交棒）。",
                  "在 2034 年底家族信托 A 类股转完前，用持续稳健的每股营业利润增长消除华尔街分拆借口，顺势开启历史性常规分红。",
                ],
                unlock: "阿贝尔团队在完整牛熊周期里证明没有巴菲特依然能守住 10%+ 的内生净资产复利。",
              },
            ],
          },
        },
        en: {
          title: "10-year outlook & deduplicated SOTP: where does the battleship sail next?",
          stance: "Strictly deduplicated SOTP lands at $1.08T–$1.27T—putting today’s $1.22T cap right at fair value as North American power grids lead growth",
          summary:
            "Never double-count Berkshire by putting a P/E multiple on insurance interest income and then adding the same $352.3B of T-bills again. Valuing operating earnings separately from after-tax investments and net cash puts intrinsic value at $1.08T–$1.27T (1.60× P/B today)—fairly priced for a fortress poised across three long-term horizons.",
          horizons: {
            caption: "Deduplicated SOTP foundation + three post-Buffett compounding horizons",
            tiers: [
              {
                altitude: "Tier 1 · Liquid Vault ($528–603B net SOTP value)",
                horizon: "Immediate crisis optionality",
                title: "$352.3B core T-bills + ~$303B after-tax global equities",
                tone: "near",
                vision: "Collects billions in T-bill interest and Apple/Amex/Japan dividends in calm markets—ready to pounce when credit freezes.",
                milestones: [
                  "~$349.6B gross equities & preferreds ($304.2B US 13F + >$35.4B Japan trading houses + ~$10B OXY preferreds/warrants) equal ~$298–308B net of ~21% deferred capital-gains tax.",
                  "$352.3B core cash/T-bills minus ~$43B parent/BHFC debt and conservative float liquidity reserves contribute $230–295B in clean net cash value.",
                ],
                unlock: "A market correction or credit crunch unlocking $20B–$50B ‘elephant’ acquisitions at bargain multiples.",
              },
              {
                altitude: "Tier 2 · Industrial & Grid Core ($555–665B SOTP value)",
                horizon: "2026–2030 earnings engine",
                title: "US AI power-grid buildout + BNSF rail efficiency + housing duo",
                tone: "mid",
                vision: "Hyperscalers spending hundreds of billions on AI data centers desperately need power transmission—right in BHE’s wheelhouse.",
                milestones: [
                  "Wholly owned non-insurance units earn ~$31–32.5B after tax (excluding insurance investment income), worth $495–585B at 16–18×, plus $60–80B for the structural underwriting franchise.",
                  "$16.1B in 9M CapEx expands regulated utility rate bases and rail capacity while Clayton + Taylor Morrison anchor US housing supply.",
                ],
                unlock: "Constructive state utility rate cases + easing mortgage rates unlocking pent-up US homebuilding demand.",
              },
              {
                altitude: "Tier 3 · Institutional Endgame",
                horizon: "2030–2035+",
                title: "From founder legend to perpetual American infrastructure sovereign fund",
                tone: "far",
                vision: "Navigate Ajit Jain’s eventual handoff and the 2034 Class A voting sunset while evolving shareholder capital return.",
                milestones: [
                  "Institutionalize super-cat reinsurance underwriting depth alongside GEICO’s completed transition to CEO Nancy Pierce.",
                  "Pair opportunistic buybacks with a potential inaugural 1–1.5% regular dividend if cash tops $400B+ at >1.6× book.",
                ],
                unlock: "Delivering full-cycle per-share operating earnings growth that silences post-2034 breakup activists.",
              },
            ],
          },
        },
      },
      {
        id: "verdict",
        released: true,
        layout: "scenarios",
        source: "Berkshire Hathaway 2026 Q3 Form 10-Q、S&P 一致预期与本书 2028 动态市净率/营业利润模型",
        zh: {
          title: "2028 三情景股价标尺（BRK.B）与后巴菲特时代 6 根跟踪指针",
          stance: "现价 $574（1.60 倍市净率）不是暴富彩票，而是自带三千五百亿美债防弹衣的「抗崩盘家庭压舱石」",
          summary:
            "把情绪和怀念放在一边，用冷冰冰的算盘看未来两年赔率：以大众交易最多的 B 类股 BRK.B 现价 574.12 美元（A 类股 85.98 万美元）做基准，1.60 倍市净率意味着你在牛市里很难靠它一年翻倍；但它独一无二的价值在于——万一未来两年 AI 泡沫破裂或美股大跌，别人腰斩时它最抗跌，还能趁乱抄底把 A 类股送上「一股破百万美元」的历史里程碑。若股价回调向 1.35–1.40 倍市净率靠拢，则是闭眼加仓的黄金击球区。",
          scenarios: {
            caption: "2028 年底 BRK.B 目标股价三情景推演（竖线锚定 2026-12-01 收盘价 $574）",
            cards: [
              {
                tag: "乐观情景 · 危机抄底捕鲸大年",
                title: "美股出现调整让阿贝尔低位打出千亿现金，A 股冲破 110 万美元",
                headline: "$710–780",
                tone: "bull",
                range: {
                  min: 710,
                  max: 780,
                  scaleMax: 850,
                  baseline: 574,
                  baselineLabel: "现价 $574",
                  unit: " 美元",
                },
                metrics: [
                  { label: "2028E 税后营业利润", value: "$60B–$64B" },
                  { label: "2028E 每B股净资产", value: "$430–$450" },
                  { label: "目标市净率 / A股等价", value: "1.65–1.75× · $1.07–1.17M" },
                ],
                premise: "2027 年若市场回调，阿贝尔果断动用 800–1,200 亿美元低位鲸吞高回报实业与重仓股，BNSF 与 BHE 利润释放，配合每年 250 亿+ 缩股。",
                verdict: "用一场实战彻底封神阿贝尔的抄底功力，实现净资产与估值溢价双升（较现价 +24% 至 +36%）。",
              },
              {
                tag: "中性情景 · 稳健复利压舱石",
                title: "温和利率下实业与回购稳步推升净值，A 类股历史性站上百万美元",
                headline: "$610–670",
                tone: "base",
                range: {
                  min: 610,
                  max: 670,
                  scaleMax: 850,
                  baseline: 574,
                  baselineLabel: "现价 $574",
                  unit: " 美元",
                },
                metrics: [
                  { label: "2028E 税后营业利润", value: "$52B–$55B" },
                  { label: "2028E 每B股净资产", value: "$405–$420" },
                  { label: "目标市净率 / A股等价", value: "1.50–1.60× · $0.92–1.01M" },
                ],
                premise: "短端美债利率稳在 3.2%–3.8%，保险承保保持常态盈利，每年回购 200–300 亿美元并完成 1–2 笔百亿级补强并购。",
                verdict: "睡得着觉的稳健复利底仓，跑赢债券与通胀，免费附赠一张市场崩盘看跌期权（+6% 至 +17%）。",
              },
              {
                tag: "悲观情景 · 降息砍利息 + 光环回吐",
                title: "大幅降息削减美债票息叠加巨灾理赔，市净率向 1.3 倍回购底回归",
                headline: "$455–510",
                tone: "bear",
                range: {
                  min: 455,
                  max: 510,
                  scaleMax: 850,
                  baseline: 574,
                  baselineLabel: "现价 $574",
                  unit: " 美元",
                },
                metrics: [
                  { label: "2028E 税后营业利润", value: "$43B–$45B" },
                  { label: "2028E 每B股净资产", value: "$365–$380" },
                  { label: "目标市净率 / A股等价", value: "1.25–1.35× · $0.68–0.77M" },
                ],
                premise: "美联储降息至 2.5% 以下砍掉数十亿短债利息，遭遇特大飓风季或山火判罚，且市场剥离「巴菲特溢价」将估值压回 1.3 倍账面价值。",
                verdict: "一旦跌入 1.25–1.35 倍市净率区间，伯克希尔自家三千多亿现金就会进场大举回购封死下跌底板（−11% 至 −21%）。",
              },
            ],
            gauges: {
              title: "后巴菲特时代（2026 Q4 – 2027 全年）必盯 6 根硬指针",
              items: [
                { index: "1", label: "2027.02 阿贝尔首封「独立时代」股东长信", signal: "巴菲特辞世后的头号纲领文件：紧盯 2026 全年回购总额、3,500 亿+现金配置表态，以及对长期分红/回购边界的最新定调。" },
                { index: "2", label: "单季股票回购额（对比 Q3 的 $96 亿）", signal: "伯克希尔内部最诚实的「股价温度计」：阿贝尔买得越凶说明内部测算低估越多；若连续归零则提示短期估值偏满。" },
                { index: "3", label: "税后主营营业利润（锚定单季 $120–135 亿+）", signal: "看财报第一秒先划掉 GAAP 净利润，只核对剔除炒股浮盈后的 Operating Earnings 是否稳步抬升。" },
                { index: "4", label: "GEICO 综合成本率（90%–93% 健康带）与浮存金", signal: "检验新任 CEO Nancy Pierce 能否在车险竞争升温期守住承保盈利，确保 $1,785 亿浮存金维持负成本。" },
                { index: "5", label: "BNSF 运营比率（<64%）与新并购整合", signal: "验证阿贝尔对铁路效率的持续挤压，以及 2026 新吞下的 OxyChem 与 Taylor Morrison 现金流贡献。" },
                { index: "6", label: "2027.05 奥马哈股东大会与慈善信托转股节奏", signal: "观察首届没有巴菲特登台的股东大会凝聚力，以及三子女慈善信托将 A 类股转 B 类股捐赠的年度节奏（2034 截止）。" },
              ],
            },
          },
        },
        en: {
          title: "2028 BRK.B price ruler & six post-Buffett quarterly gauges",
          stance: "At $574 (1.60× P/B), Berkshire isn’t a get-rich-quick ticket—it’s an indestructible anchor carrying a free crash call option",
          summary:
            "Set nostalgia aside and run the cold math on liquid Class B shares ($574.12 close on Dec 1, 2026; Class A $859,800). At 1.60× book value, Berkshire won’t double overnight in a raging tech bull market—its magic is holding steady when bubbles pop and deploying $100B+ on sale to push Class A past $1,000,000 per share. Pullbacks toward 1.35–1.40× book represent prime accumulation territory.",
          scenarios: {
            caption: "Year-end 2028E BRK.B share-price ruler (vertical marker = $574 Dec 1, 2026 close)",
            cards: [
              {
                tag: "Bull · Elephant-hunting deployment",
                title: "Market dislocation lets Abel deploy $100B+ on sale, lifting BRK.A past $1.1M",
                headline: "$710–780",
                tone: "bull",
                range: {
                  min: 710,
                  max: 780,
                  scaleMax: 850,
                  baseline: 574,
                  baselineLabel: "Today $574",
                  unit: " USD",
                },
                metrics: [
                  { label: "2028E operating profit", value: "$60B–$64B" },
                  { label: "2028E book / BRK.B", value: "$430–$450" },
                  { label: "P/B & BRK.A equiv.", value: "1.65–1.75× · $1.07–1.17M" },
                ],
                premise: "A 2027 equity or credit pullback lets Abel deploy $80–120B into high-return buyouts and equities alongside strong BNSF/BHE execution and $25B+ annual buybacks.",
                verdict: "Cements Abel’s capital-allocation credentials and compounds both book value and multiple (+24% to +36%).",
              },
              {
                tag: "Base · Steady fortress compounder",
                title: "Moderate rates, steady buybacks & grid growth push BRK.A across $1,000,000",
                headline: "$610–670",
                tone: "base",
                range: {
                  min: 610,
                  max: 670,
                  scaleMax: 850,
                  baseline: 574,
                  baselineLabel: "Today $574",
                  unit: " USD",
                },
                metrics: [
                  { label: "2028E operating profit", value: "$52B–$55B" },
                  { label: "2028E book / BRK.B", value: "$405–$420" },
                  { label: "P/B & BRK.A equiv.", value: "1.50–1.60× · $0.92–1.01M" },
                ],
                premise: "T-bill yields settle near 3.2–3.8%, insurance stays underwriting-profitable, and Berkshire executes $20–30B in annual buybacks plus bolt-on deals.",
                verdict: "Sleep-well-at-night wealth preservation beating inflation with free crisis optionality (+6% to +17%).",
              },
              {
                tag: "Bear · Rate cuts & multiple compression",
                title: "Sharp Fed cuts slash T-bill income while P/B compresses toward 1.3× buyback floor",
                headline: "$455–510",
                tone: "bear",
                range: {
                  min: 455,
                  max: 510,
                  scaleMax: 850,
                  baseline: 574,
                  baselineLabel: "Today $574",
                  unit: " USD",
                },
                metrics: [
                  { label: "2028E operating profit", value: "$43B–$45B" },
                  { label: "2028E book / BRK.B", value: "$365–$380" },
                  { label: "P/B & BRK.A equiv.", value: "1.25–1.35× · $0.68–0.77M" },
                ],
                premise: "Fed cuts below 2.5% shave billions off T-bill interest alongside heavy catastrophe losses, compressing valuation toward 1.25–1.35× book.",
                verdict: "Aggressive self-funded share buybacks near ~1.3× book put a hard floor under downside (−11% to −21%).",
              },
            ],
            gauges: {
              title: "Six post-Buffett gauges to track each quarter (Q4 2026 – FY 2027)",
              items: [
                { index: "1", label: "Feb 2027 Greg Abel shareholder letter", signal: "First standalone post-Buffett letter: watch full-year buyback totals, cash deployment tone, and capital-return guardrails." },
                { index: "2", label: "Quarterly buyback pace (vs Q3’s $9.6B)", signal: "Management’s cleanest valuation tell: heavy repurchases signal internal conviction; zero buybacks flag rich pricing." },
                { index: "3", label: "After-tax operating earnings ($12–13.5B+/qtr)", signal: "Ignore headline GAAP net swings and verify recurring Operating Earnings resilience across rail, grid, and MSR." },
                { index: "4", label: "GEICO combined ratio (<93%) & $178.5B+ float", signal: "Track whether CEO Nancy Pierce preserves profitable underwriting as auto competition normalizes." },
                { index: "5", label: "BNSF operating ratio (<64%) & 2026 deal integration", signal: "Monitor continued rail margin gains plus cash accretion from OxyChem and Taylor Morrison." },
                { index: "6", label: "May 2027 Omaha meeting & Class A trust conversions", signal: "Gauge shareholder cohesion at the first post-Buffett meeting and annual Class A-to-B charitable disbursements toward 2034." },
              ],
            },
          },
        },
      },
      {
        id: "retail-playbook",
        released: true,
        layout: "matrix",
        source: "巴菲特 2013 年致股东信遗嘱安排、中美/跨境税收协定美股股息预扣税规则与 2026 Q3 13F",
        zh: {
          title: "普通人实操指南：买 BRK.B vs 90/10 遗嘱组合，与跨境免税隐藏红利",
          stance: "对中国及非美投资者来说，伯克希尔 59 年零分红天然省下 10%–30% 美股股息预扣税，但绝不要盲目照抄 13F 作业",
          summary:
            "把普通人学巴菲特的四种常见路子摆上桌面比一比就全明白了：很多人不知道，非美国居民直接买美股标普 ETF（SPY/VOO）或高息股，每次分红都会被美国国税局先扒一层 10%–30% 的股息预扣税；而伯克希尔 59 年一分钱不分红、全留在体内买铁路和回购股票，反而让你一分股息税都不用交。实操上请死守「20 次打孔卡」买前 5 问（涨价客户走不走、ROIC >15% 且 FCF/净利 >80%、有无 SBC 稀释、零增长安全边际、事前认错线），并牢记：3 年内要花的钱绝不入市、终身零杠杆、本金积累期优先投资主业现金流。",
          matrix: {
            headers: ["核心优势", "主要短板", "跨境税务红利（非美居民）", "最适合谁"],
            rows: [
              { label: "直接买 BRK.B", cells: ["自带 $352B 美债防弹衣 + 70+ 实业 + 零管理费与零 SBC", "单一公司治理与大数定律，牛市易跑输纳指", "极优：0% 股息预扣税（全留公司体内免税复利）", "看重抗回撤与 5–10 年稳健压舱的家庭底仓"] },
              { label: "90/10 遗嘱组合", cells: ["90% 标普 500 永续纳入每代 AI 新王 + 10% 短债兜底", "熊市无主动抄底弹药，随大盘同步起伏", "买美股 SPY/VOO 扣 10–30% 股息税（可改爱尔兰 UCITS CSPX 降至 15%）", "没时间看财报、想吃满美股长期国运的大多数普通人"] },
              { label: "50% 标普 + 50% BRK.B", cells: ["进攻吃科技增长 + 防守握现金期权，1.35× PB 再平衡", "顶层重仓均含苹果与谷歌，需留意轻微重叠", "综合税负大幅低于纯高息组合，波动率明显收敛", "追求攻守兼备的中高净值长期配置者"] },
              { label: "盲目抄 13F 作业", cells: ["看似聚焦巴菲特精选个股、省去综合体折价", "三大致命坑：滞后 45 天、漏看日元债与优先股、无浮存金扛 50% 暴跌", "换手摩擦高 + 持个股分红照缴 10–30% 预扣税", "不推荐照抄（只宜作护城河研究清单）"] },
            ],
          },
        },
        en: {
          title: "Everyday investor playbook: BRK.B vs Buffett’s 90/10 will & the 0% dividend tax edge",
          stance: "Berkshire’s 0% dividend saves foreign investors 10–30% in US withholding tax every year—while copying 13F filings blindly is a trap",
          summary:
            "Compare the four realistic ways everyday investors apply Buffett’s legacy. One overlooked structural gem for non-US tax residents: US-domiciled ETFs (SPY/VOO) and dividend stocks trigger an automatic 10–30% US dividend withholding tax every quarter, whereas Berkshire’s zero-dividend policy compounds 100% tax-free inside the company. If picking individual stocks (capped under 20% of your portfolio), enforce Buffett’s 20-slot punch card (5-question pre-buy memo), never invest cash needed within 3 years, avoid margin debt forever, and prioritize growing your career earning power.",
          matrix: {
            headers: ["Core edge", "Key drawback", "Cross-border tax angle", "Best fit"],
            rows: [
              { label: "Own BRK.B directly", cells: ["$352B T-bill shield + 70+ units + 0% fee & 0% SBC", "Single-company governance & bull-market lag", "Best: 0% US dividend withholding tax (100% internal compounding)", "Sleep-well 5–10 yr core ballast"] },
              { label: "Buffett 90/10 Will", cells: ["90% S&P 500 auto-adds every AI winner + 10% T-bills", "No active crisis deployment; full index drawdowns", "US ETFs face 10–30% WHT (Irish UCITS CSPX cuts to 15%)", "Hands-off savers riding broad US growth"] },
              { label: "50% S&P + 50% BRK.B", cells: ["Tech offense + Berkshire crash defense; rebalance near 1.35× P/B", "Shared top exposure to Apple & Alphabet", "Blended tax drag stays minimal with lower volatility", "Balanced long-term family portfolios"] },
              { label: "Copycat 13F picks", cells: ["Direct concentrated bets without conglomerate scale", "3 traps: 45-day lag, misses Yen bonds/preferreds, no float for −50% drops", "Turnover friction + full 10–30% dividend WHT", "Not recommended (use 13F for study only)"] },
            ],
          },
        },
      },
    ],
  },
  intelBook,
  {
    id: "h1",
    shelf: "allocation",
    updated: "2026-07-15",
    frame: {
      zh: {
        title: "读上半年复盘先抓这三问",
        points: [
          "同一半场四个指数差多远：结构比总量重要。",
          "资金是存量超配美国，还是边际在离开美国。",
          "下半年美股与 A 股各自换什么主线。",
        ],
      },
      en: {
        title: "Read the H1 review through three questions",
        points: [
          "How far four indexes diverged in one half: structure over totals.",
          "Is capital still overweight the US in stock, or leaving at the margin.",
          "What themes rotate for US and A-shares in H2.",
        ],
      },
    },
    zh: {
      title: "2026 年上半年复盘",
      stance: "资金去美国这件事要拆开看",
      blurb: "有的章用柱图，有的用结论卡。先看 A 股指数分化，再看资金两层含义与下半年方向。",
    },
    en: {
      title: "First-half 2026 review",
      stance: "“Money is going to the US” needs to be split apart",
      blurb: "Bars and thesis cards. Start with A-share index dispersion, then the two layers of capital flows and H2 direction.",
    },
    chapters: [
      {
        id: "panorama",
        released: true,
        chart: "bar",
        values: [64, 36, 20, 3],
        source: "Wind / 交易所公开指数收盘：上证、深证、创业板、科创50（2026H1）",
        zh: {
          title: "上半年 A 股：科创领跑，上证几乎原地",
          stance: "同一半场，四个指数不是同一场球",
          summary:
            "上半年科创 50 约涨 64%，创业板约涨 36%，深证约涨 20%，上证约涨 3%。主线都在科技成长，宽基指数会骗人。读资金流向前，先接受结构分化有多极端。",
          categories: ["科创50", "创业板", "深证", "上证"],
          seriesName: "上半年涨跌幅",
          suffix: "%",
        },
        en: {
          title: "H1 A-shares: STAR led, the Shanghai Composite barely moved",
          stance: "Same half-year, four indexes were not the same game",
          summary:
            "In the first half the STAR 50 was up about 64%, ChiNext about 36%, Shenzhen about 20%, and the Shanghai Composite about 3%. Tech growth carried the tape; broad indexes can mislead. Before arguing about capital flows, accept how extreme the split was.",
          categories: ["STAR 50", "ChiNext", "Shenzhen", "Shanghai"],
          seriesName: "First-half return",
          suffix: "%",
        },
      },
      {
        id: "us",
        released: true,
        layout: "compare",
        source: "Ashmore / T. Rowe / Wellington / J.P. Morgan 等公开再平衡观点；EM ETF 流入公开统计",
        zh: {
          title: "资金是不是都去了美国",
          stance: "存量超配是事实，边际再平衡也是事实",
          summary:
            "美股约占全球股票基准三分之二。但多家机构指出资金正从高度集中的美国资产边际流向新兴市场。美元方向是总开关。",
          compare: {
            left: {
              name: "存量：美国仍重",
              lines: [
                "美股占全球基准约 2/3",
                "AI + 强盈利仍吸金",
                "全球投资者历史性超配美元资产",
              ],
            },
            right: {
              name: "边际：再平衡启动",
              lines: [
                "机构观察资金流向 EM",
                "2025 年 EM 股票基金净流入创后疫情高",
                "从美国减配 1 个点，对更小的 EM 是大增量",
              ],
            },
          },
        },
        en: {
          title: "Is the money all going to the US",
          stance: "Overweight in stock is true; rotation at the margin is also true",
          summary:
            "US equities are about two thirds of global equity benchmarks. Yet several houses see marginal flows from crowded US assets into EM. The dollar is the master switch.",
          compare: {
            left: {
              name: "Stock: US still heavy",
              lines: [
                "US ~2/3 of global equity benchmarks",
                "AI + earnings still attract capital",
                "Historic overweight to dollar assets",
              ],
            },
            right: {
              name: "Margin: rebalancing starts",
              lines: [
                "Houses flag flows toward EM",
                "2025 EM equity fund inflows hit a post-COVID high",
                "A 1-pt US underweight is large for smaller EM",
              ],
            },
          },
        },
      },
      {
        id: "h2",
        released: true,
        layout: "thesis",
        source: "H1 2026 复盘备忘：投行 H2 观点公开转述",
        zh: {
          title: "下半年方向",
          stance: "美股广度扩散，A 股景气为纲",
          summary:
            "美股保留核心科技但向周期/金融/工业扩散；A 股走算力牛 + 复苏牛的结构性慢牛。再平衡利好非美，前提是美元不太强。",
          points: [
            {
              judge: "美股：从七巨头到广度",
              anchor: "投行方向一致看涨但领涨更广；警惕流动性管道风险。",
              so: "核心 AI 不撤，拥挤单点要设上限。",
            },
            {
              judge: "A 股：考核盈利能力",
              anchor: "概念炒作让位业绩确定与可持续产业趋势。",
              so: "景气主线：海外/国产算力、资源品、部分航天等。",
            },
            {
              judge: "总开关仍是美元",
              anchor: "美元走弱 + 不加息，EM（含中国相关资产）财务条件改善。",
              so: "增长超预期推升美元，可能逆转流入。",
            },
          ],
        },
        en: {
          title: "Second-half direction",
          stance: "US breadth; A-shares anchored on earnings momentum",
          summary:
            "US keeps core tech but broadens into cyclicals/financials/industrials; A-shares run a structural slow bull on compute + recovery. Rebalancing helps non-US if the dollar stays soft.",
          points: [
            {
              judge: "US: Mag7 toward breadth",
              anchor: "Banks stay constructive but want wider leadership; watch plumbing risk.",
              so: "Keep core AI; cap crowded single names.",
            },
            {
              judge: "A-shares: earnings test",
              anchor: "Concept trades yield to durable industry trends with prints.",
              so: "Momentum lines: overseas/domestic compute, resources, some aerospace.",
            },
            {
              judge: "Dollar remains the switch",
              anchor: "Soft dollar + no hike eases EM (including China-linked) financial conditions.",
              so: "Stronger US growth lifting the dollar can reverse inflows.",
            },
          ],
        },
      },
    ],
  },
  {
    id: "roadmap",
    shelf: "allocation",
    updated: "2026-09-22",
    frame: {
      zh: {
        title: "读 8–12 月路线先抓这三问",
        points: [
          "8 月三个切换：业绩锚、资金结构、全球利率叙事。",
          "四阶段各自主导变量是什么，有效板块是否同名。",
          "三档排序里什么是底仓，什么只是交易。",
        ],
      },
      en: {
        title: "Read Aug–Dec through three questions",
        points: [
          "August’s three shifts: earnings anchor, fund structure, global rates narrative.",
          "What leads each of the four phases—and whether the same sectors work.",
          "In the three-tier map, what is core vs trade-only.",
        ],
      },
    },
    zh: {
      title: "8–12 月配置路线",
      stance: "先看 8 月的三个切换，再看后面四个月",
      blurb: "有的章用柱图，有的用时间线和矩阵。先看 7 月资金换手，再看四阶段与板块三档。",
    },
    en: {
      title: "August–December allocation",
      stance: "Start with August's three shifts, then the next four months",
      blurb: "Bars, a timeline, and a matrix. Start with July’s fund handoff, then the four phases and three-tier sector map.",
    },
    chapters: [
      {
        id: "august",
        released: true,
        chart: "bar",
        values: [4080, 4778],
        source: "Wind / 交易所与基金业协会公开数据：融资余额变化、股票型 ETF 净流入（2026-07）",
        zh: {
          title: "7 月：融资流出约四千亿，ETF 流入约四千八百亿",
          stance: "杠杆在退，稳市资金在进",
          summary:
            "7 月融资余额大约净流出 4,080 亿元，股票型 ETF 净流入约 4,778 亿元。这更像拥挤交易修正后的资金换手，而不是全面去杠杆崩盘。读 8 月切换时，先看钱从杠杆转到了 ETF。",
          categories: ["融资净流出", "ETF净流入"],
          seriesName: "7 月资金变化",
          suffix: " 亿元",
        },
        en: {
          title: "July: margin left by about 408 bn, ETFs took in about 478 bn",
          stance: "Leverage stepped back; stabilization money stepped in",
          summary:
            "In July margin balances fell by about RMB 408 bn while equity ETFs took in about RMB 478 bn. That looks more like a crowded-trade reset than a full deleveraging crash. Before reading August’s shifts, see money moving from leverage into ETFs.",
          categories: ["Margin outflow", "ETF inflow"],
          seriesName: "July fund flows",
          suffix: " bn RMB",
        },
      },
      {
        id: "path",
        released: true,
        layout: "timeline",
        source: "A股2026年8月交易逻辑与8-12月配置路线图 §四",
        zh: {
          title: "四阶段路线图",
          stance: "每个阶段主导变量不同，有效板块也不同",
          summary:
            "8 月业绩验证 → 9 月政策增量 → 10–11 月全球波动（含美国中期选举）→ 12 月政策定调。波动窗口往往是吸筹窗口。",
          timeline: [
            { when: "8 月", what: "中报筛选伪景气；超跌+业绩验证的科技硬件、涨价链、非银、创新药" },
            { when: "9 月", what: "增量政策窗口 + 美联储议息；内需/红利或有交易，消费反转未确认" },
            { when: "10–11 月", what: "三季报 + 美国中期选举；波动放大，提前降低组合波动、回撤中吸筹" },
            { when: "12 月", what: "中央经济工作会议与明年策略；主题切换 + 红利再平衡" },
          ],
        },
        en: {
          title: "Four-stage path",
          stance: "Different drivers each phase—different working sectors",
          summary:
            "Aug earnings screen → Sep policy add-ons → Oct–Nov global vol (US midterms) → Dec policy set. Vol windows are often accumulation windows.",
          timeline: [
            { when: "August", what: "Interim results weed fake momentum; oversold + verified tech hardware, price chains, brokers, innovative drugs" },
            { when: "September", what: "Domestic policy window + FOMC; domestic-demand/dividends may trade; consumption turn not confirmed" },
            { when: "Oct–Nov", what: "Q3 prints + US midterms; vol up—cut portfolio vol early, buy dips" },
            { when: "December", what: "Central Economic Work Conference and next-year strategy; theme rotate + dividend rebalance" },
          ],
        },
      },
      {
        id: "ranks",
        released: true,
        layout: "matrix",
        source: "A股2026年8月交易逻辑与8-12月配置路线图 §五；公开中报景气数据整理",
        zh: {
          title: "板块排序",
          stance: "三档：底仓、弹性、压舱石",
          summary:
            "第一档要能拿住；第二档赔率优于胜率；第三档降回撤。地产链与部分消费基本面未反转，政策窗口最多当交易。",
          matrix: {
            headers: ["档位", "方向", "一句话"],
            rows: [
              { label: "第一档", cells: ["AI 算力国产链 / 存储 / 涨价资源 / 化工 / 出海电设储能", "业绩+产业趋势双确认"] },
              { label: "第二档", cells: ["创新药 CXO / 非银 / 军工航天 / 人形机器人 / 保险", "景气拐点、仓位仍低"] },
              { label: "第三档", cells: ["煤炭 / 银行 / 石油石化 / 公用 / 交运", "降回撤，不追超额"] },
              { label: "降预期", cells: ["地产链、部分消费", "可有交易性反弹，未见基本面反转"] },
            ],
          },
        },
        en: {
          title: "Sector order",
          stance: "Three tiers: core, torque, ballast",
          summary:
            "Tier one must be holdable; tier two favors payoff over hit rate; tier three cuts drawdowns. Property-chain and some consumption lack a fundamental turn—policy windows are trades at best.",
          matrix: {
            headers: ["Tier", "Directions", "One line"],
            rows: [
              { label: "Core", cells: ["Domestic AI compute / memory / resources / chemicals / grid+storage export", "Earnings + industry trend confirmed"] },
              { label: "Torque", cells: ["Innovative drugs/CXO / brokers / defense-space / humanoids / insurance", "Inflection, still light positioning"] },
              { label: "Ballast", cells: ["Coal / banks / oil / utilities / transport", "Cut drawdowns, not chase alpha"] },
              { label: "Lower bar", cells: ["Property chain, some consumption", "Tradeable bounces; no confirmed turn"] },
            ],
          },
        },
      },
    ],
  },
];

export function getBook(id: string) {
  return books.find((book) => book.id === id);
}

export function chapterCopy(chapter: Chapter, locale: Locale) {
  return locale === "zh" ? chapter.zh : chapter.en;
}

export function visibleChapters(book: Book, locale: Locale) {
  return book.chapters.filter((chapter) => chapterCopy(chapter, locale));
}

export function getReleasedChapter(bookId: string, chapterId: string, locale: Locale) {
  const book = getBook(bookId);
  const chapter = book?.chapters.find((item) => item.id === chapterId && item.released);
  const copy = chapter ? chapterCopy(chapter, locale) : undefined;
  if (!book || !chapter || !chapterReady(chapter, copy)) return undefined;
  return { book, chapter, copy: copy! };
}
