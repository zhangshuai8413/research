const ink = "#1c1917";
const green = "#1e4d3a";
const copper = "#8a4b32";
const paper = "#f7f3eb";
const line = "#d9d0c2";

function Frame({ children }: { children: React.ReactNode }) {
  return (
    <svg className="chapter-sketch" viewBox="0 0 320 88" aria-hidden="true">
      <rect x="1" y="1" width="318" height="86" rx="12" fill={paper} stroke={line} />
      {children}
    </svg>
  );
}

/** Compact layout glyph for TOC / crumbs. */
export function LayoutGlyph({
  layout,
  chart,
}: {
  layout: string;
  chart?: string;
}) {
  const kind = layout === "chart" ? chart ?? "bar" : layout;
  return (
    <svg className="layout-glyph" viewBox="0 0 20 20" aria-hidden="true">
      {kind === "bar" ? (
        <>
          <rect x="3" y="11" width="3.5" height="6" rx="0.8" fill={green} />
          <rect x="8.5" y="7" width="3.5" height="10" rx="0.8" fill={copper} />
          <rect x="14" y="4" width="3.5" height="13" rx="0.8" fill={ink} />
        </>
      ) : null}
      {kind === "line" ? (
        <path d="M3 14 L7 10 L11 12 L17 5" fill="none" stroke={green} strokeWidth="2" strokeLinecap="round" />
      ) : null}
      {kind === "pie" ? (
        <>
          <circle cx="10" cy="10" r="7" fill="none" stroke={line} strokeWidth="2" />
          <path d="M10 10 L10 3 A7 7 0 0 1 16.5 13 Z" fill={copper} />
        </>
      ) : null}
      {kind === "thesis" ? (
        <>
          <rect x="3" y="4" width="14" height="4" rx="1" fill={green} />
          <rect x="3" y="10" width="10" height="2.5" rx="1" fill={line} />
          <rect x="3" y="14.5" width="12" height="2.5" rx="1" fill={line} />
        </>
      ) : null}
      {kind === "compare" ? (
        <>
          <rect x="2" y="4" width="7" height="12" rx="1.5" fill="none" stroke={green} strokeWidth="1.5" />
          <rect x="11" y="4" width="7" height="12" rx="1.5" fill="none" stroke={copper} strokeWidth="1.5" />
        </>
      ) : null}
      {kind === "timeline" ? (
        <>
          <line x1="4" y1="10" x2="16" y2="10" stroke={line} strokeWidth="2" />
          <circle cx="5" cy="10" r="2" fill={green} />
          <circle cx="10" cy="10" r="2" fill={copper} />
          <circle cx="15" cy="10" r="2" fill={ink} />
        </>
      ) : null}
      {kind === "matrix" ? (
        <>
          <rect x="3" y="4" width="14" height="12" rx="1.5" fill="none" stroke={green} strokeWidth="1.5" />
          <line x1="3" y1="8" x2="17" y2="8" stroke={line} strokeWidth="1.2" />
          <line x1="8" y1="4" x2="8" y2="16" stroke={line} strokeWidth="1.2" />
        </>
      ) : null}
      {kind === "bridge" ? (
        <>
          <rect x="3" y="10" width="3.5" height="7" rx="0.8" fill={green} />
          <rect x="8.2" y="6" width="3.5" height="4.5" rx="0.8" fill={copper} />
          <rect x="13.5" y="4" width="3.5" height="13" rx="0.8" fill={ink} />
        </>
      ) : null}
      {kind === "flow" ? (
        <>
          <rect x="2" y="7" width="4.5" height="6" rx="1" fill={copper} />
          <rect x="7.8" y="7" width="4.5" height="6" rx="1" fill={green} />
          <rect x="13.5" y="7" width="4.5" height="6" rx="1" fill={ink} />
        </>
      ) : null}
      {kind === "scenarios" ? (
        <>
          <rect x="3" y="4" width="14" height="3" rx="1.5" fill={green} />
          <rect x="3" y="9" width="11" height="3" rx="1.5" fill={ink} />
          <rect x="3" y="14" width="8" height="3" rx="1.5" fill={copper} />
        </>
      ) : null}
      {kind === "horizons" ? (
        <>
          <rect x="3" y="13" width="14" height="3" rx="1" fill={green} />
          <rect x="5" y="8.5" width="12" height="3" rx="1" fill={ink} />
          <rect x="8" y="4" width="9" height="3" rx="1" fill={copper} />
        </>
      ) : null}
    </svg>
  );
}

function AiMetalSketch({ locale }: { locale: string }) {
  const zh = locale !== "en";
  const left = zh
    ? { title: "铜", a: "50", aUnit: "万吨", aNote: "数据中心一年用铜", b: "45", bUnit: "万吨", bNote: "全球一年多出来的需求", foot: "大约吃完今年的增量" }
    : { title: "Copper", a: "0.50", aUnit: "Mt", aNote: "data-center use, one year", b: "0.45", bUnit: "Mt", bNote: "all of this year’s demand growth", foot: "one use takes the year’s increase" };
  const right = zh
    ? { title: "铁矿", a: "0.5", aUnit: "%", aNote: "AI 用钢 ÷ 一年全球粗钢", b: "−36", bUnit: "%", bNote: "中国地产用钢，相对峰值", foot: "AI 盖不住这块下滑" }
    : { title: "Iron ore", a: "0.5", aUnit: "%", aNote: "AI steel ÷ one year of world steel", b: "−36", bUnit: "%", bNote: "China property steel vs peak", foot: "AI does not offset that drop" };

  const card = (
    side: typeof left,
    x: number,
    stroke: string,
  ) => (
    <g>
      <rect x={x} y="16" width="292" height="268" rx="16" fill="#fffdf8" stroke={stroke} strokeWidth="2.5" />
      <text x={x + 146} y="52" textAnchor="middle" fill={stroke} fontSize="18" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
        {side.title}
      </text>
      <text x={x + 146} y="108" textAnchor="middle" fill={ink} fontSize="40" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
        {side.a}
        <tspan fontSize="18" fontWeight="600">{side.aUnit}</tspan>
      </text>
      <text x={x + 146} y="132" textAnchor="middle" fill={ink} fontSize="13" fontFamily="ui-sans-serif, system-ui">
        {side.aNote}
      </text>
      <text x={x + 146} y="168" textAnchor="middle" fill={copper} fontSize="14" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
        vs
      </text>
      <text x={x + 146} y="214" textAnchor="middle" fill={ink} fontSize="40" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
        {side.b}
        <tspan fontSize="18" fontWeight="600">{side.bUnit}</tspan>
      </text>
      <text x={x + 146} y="238" textAnchor="middle" fill={ink} fontSize="13" fontFamily="ui-sans-serif, system-ui">
        {side.bNote}
      </text>
      <text x={x + 146} y="266" textAnchor="middle" fill={stroke} fontSize="13" fontFamily="ui-sans-serif, system-ui" fontWeight="650">
        {side.foot}
      </text>
    </g>
  );

  return (
    <svg className="chapter-sketch ai-metal-sketch" viewBox="0 0 640 300" aria-hidden="true">
      <rect x="1" y="1" width="638" height="298" rx="16" fill={paper} stroke={line} />
      {card(left, 16, green)}
      {card(right, 332, copper)}
    </svg>
  );
}

function PairSketch({
  left,
  right,
}: {
  left: { title: string; value: string; unit: string; note: string };
  right: { title: string; value: string; unit: string; note: string };
}) {
  const card = (
    side: { title: string; value: string; unit: string; note: string },
    x: number,
    stroke: string,
  ) => {
    const dense = side.value.length + side.unit.length > 7;
    return (
      <g>
        <rect x={x} y="16" width="292" height="212" rx="16" fill="#fffdf8" stroke={stroke} strokeWidth="2.5" />
        <text x={x + 146} y="52" textAnchor="middle" fill={stroke} fontSize="16" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
          {side.title}
        </text>
        <text
          x={x + 146}
          y="118"
          textAnchor="middle"
          fill={ink}
          fontSize={dense ? "32" : "40"}
          fontFamily="ui-sans-serif, system-ui"
          fontWeight="700"
        >
          {side.value}
          <tspan fontSize={dense ? "16" : "18"} fontWeight="600">{side.unit}</tspan>
        </text>
        <text x={x + 146} y="156" textAnchor="middle" fill={ink} fontSize="13" fontFamily="ui-sans-serif, system-ui">
          {side.note}
        </text>
      </g>
    );
  };
  return (
    <svg className="chapter-sketch ai-metal-sketch" viewBox="0 0 640 244" aria-hidden="true">
      <rect x="1" y="1" width="638" height="242" rx="16" fill={paper} stroke={line} />
      {card(left, 16, green)}
      {card(right, 332, copper)}
    </svg>
  );
}

function GoldPathSketch({ locale }: { locale: string }) {
  const zh = locale !== "en";
  const points = zh
    ? [
        ["1月上午定盘", "5502"],
        ["6月低点", "3955"],
        ["9月24日", "4256"],
      ]
    : [
        ["Jan AM fix", "5502"],
        ["Jun low", "3955"],
        ["24 Sep", "4256"],
      ];
  return (
    <svg className="chapter-sketch ai-metal-sketch" viewBox="0 0 640 200" aria-hidden="true">
      <rect x="1" y="1" width="638" height="198" rx="16" fill={paper} stroke={line} />
      {points.map(([title, value], index) => {
        const x = 16 + index * 204;
        const stroke = index === 1 ? copper : green;
        return (
          <g key={title}>
            <rect x={x} y="16" width="192" height="168" rx="16" fill="#fffdf8" stroke={stroke} strokeWidth="2.5" />
            <text x={x + 96} y="58" textAnchor="middle" fill={stroke} fontSize="16" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
              {title}
            </text>
            <text x={x + 96} y="118" textAnchor="middle" fill={ink} fontSize="36" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
              {value}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

function metalsSketch(chapterId: string, locale: string) {
  if (chapterId === "precious") return <GoldPathSketch locale={locale} />;
  const zh = locale !== "en";
  const pair = (zh
    ? {
        summary: ["机房建设", "50", "万吨", "30–70 的中枢", "其中 AI", "10–20", "万吨", "真正多出来的"],
        panorama: ["黄金", "−23", "%", "上午定盘 5,502 到 4,256", "铜升水", "106", "美元", "8月17日曾到 544"],
        copper: ["8月17日", "544", "美元", "现货比三个月贵", "9月下旬", "106", "美元", "升水收到这里"],
        uranium: ["现货", "90", "美元", "每磅，9月中", "长期合同", "97", "美元", "电费愿意签长约"],
        "ai-tiers": ["机房", "50", "万吨", "大约等于今年增量", "AI 那一层", "10–20", "万吨", "不要整栋都算 AI"],
        rebar: ["AI 用钢", "0.5", "%", "相对一年全球粗钢", "地产用钢", "−36", "%", "相对 2020 年峰值"],
        acid: ["停出口", "5", "月", "4月只是通报", "贸易少了", "280", "万吨", "CRU 对 2026 年"],
        zijin: ["矿产金", "+13.4", "%", "46,702 千克", "碳酸锂", "4.4", "万吨", "正式半年报"],
        lithium: ["上半年", "4.4", "万吨", "紫金当量碳酸锂", "9月28日", "12.2", "万元", "电池级，每吨"],
        tin: ["8月中", "5535", "吨", "当时约等于 3 天", "9月25日", "4590", "吨", "仓库更少了"],
        "tin-leaders": ["黄金", "−23", "%", "较高点，9月24日", "锡库存", "4590", "吨", "9月25日"],
      }
    : {
        summary: ["Data centers", "0.50", " Mt", "midpoint of 0.30–0.70", "AI-only slice", "0.10–0.20", " Mt", "the extra from AI designs"],
        panorama: ["Gold", "−23", "%", "AM fix 5,502 to 4,256", "Cu premium", "106", "", "was 544 on 17 Aug"],
        copper: ["17 Aug", "544", "", "$/t cash over 3M", "late Sep", "106", "", "premium narrowed"],
        uranium: ["Spot", "90", "", "$/lb, mid-Sep", "Term", "97", "", "utilities pay for a lock-in"],
        "ai-tiers": ["Buildings", "0.50", " Mt", "about this year’s growth", "AI slice", "0.10–0.20", " Mt", "do not count the whole site"],
        rebar: ["AI steel", "0.5", "%", "of one year of world steel", "Property", "−36", "%", "vs the 2020 peak"],
        acid: ["Export halt", "May", "", "April was the notice", "Trade lost", "2.8", " Mt", "CRU, for 2026"],
        zijin: ["Mined gold", "+13.4", "%", "46,702 kg", "Lithium", "44", " kt", "formal half-year"],
        lithium: ["First half", "44", " kt", "Zijin LCE", "28 Sep", "122k", "", "yuan per tonne"],
        tin: ["Mid-Aug", "5535", " t", "then about 3 days", "25 Sep", "4590", " t", "the warehouse is smaller"],
        "tin-leaders": ["Gold", "−23", "%", "from the peak, 24 Sep", "Tin stocks", "4590", " t", "25 Sep"],
      })[chapterId];
  if (!pair) return null;
  const [lt, lv, lu, ln, rt, rv, ru, rn] = pair;
  return (
    <PairSketch
      left={{ title: lt, value: lv, unit: lu, note: ln }}
      right={{ title: rt, value: rv, unit: ru, note: rn }}
    />
  );
}

function TriSketch({
  items,
}: {
  items: Array<{ title: string; value: string; note: string; accent?: "green" | "copper" }>;
}) {
  return (
    <svg className="chapter-sketch ai-metal-sketch" viewBox="0 0 640 216" aria-hidden="true">
      <rect x="1" y="1" width="638" height="214" rx="16" fill={paper} stroke={line} />
      {items.map((item, index) => {
        const x = 16 + index * 204;
        const stroke = item.accent === "copper" ? copper : green;
        return (
          <g key={item.title}>
            <rect x={x} y="16" width="192" height="184" rx="16" fill="#fffdf8" stroke={stroke} strokeWidth="2.5" />
            <text x={x + 96} y="54" textAnchor="middle" fill={stroke} fontSize="15" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
              {item.title}
            </text>
            <text
              x={x + 96}
              y="114"
              textAnchor="middle"
              fill={ink}
              fontSize={item.value.length > 6 ? "26" : "34"}
              fontFamily="ui-sans-serif, system-ui"
              fontWeight="700"
            >
              {item.value}
            </text>
            <text x={x + 96} y="156" textAnchor="middle" fill={ink} fontSize="12" fontFamily="ui-sans-serif, system-ui">
              {item.note}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

function anthropicSketch(chapterId: string, locale: string) {
  const zh = locale !== "en";
  if (chapterId === "origin") {
    return (
      <TriSketch
        items={
          zh
            ? [
                { title: "2021.01 创立", value: "7 人", note: "7 位核心至今全员在岗", accent: "green" },
                { title: "2025 全年", value: "$4.59B", note: "Code 商用 · 营收 45.9 亿", accent: "copper" },
                { title: "2026.11 上市", value: "$83", note: "发行价 · 总募 1,073 亿", accent: "green" },
              ]
            : [
                { title: "Jan 2021", value: "7", note: "ex-OpenAI, all onboard", accent: "green" },
                { title: "FY 2025", value: "$4.59B", note: "Claude Code sparked B2B", accent: "copper" },
                { title: "Nov 2026 IPO", value: "$83", note: "ANT IPO · $107B raised", accent: "green" },
              ]
        }
      />
    );
  }
  if (chapterId === "verdict") {
    return (
      <TriSketch
        items={
          zh
            ? [
                { title: "2030 悲观", value: "$0.6–0.9T", note: "价格战 + 算力账单反噬", accent: "copper" },
                { title: "2030 中性", value: "$1.8–2.8T", note: "企业三强稳健复利", accent: "green" },
                { title: "2030 乐观", value: "$3.5–5.0T", note: "白领 Agent + MCP 底座", accent: "green" },
              ]
            : [
                { title: "2030 Bear", value: "$0.6–0.9T", note: "price war + $900B bite", accent: "copper" },
                { title: "2030 Base", value: "$1.8–2.8T", note: "trio steady compounding", accent: "green" },
                { title: "2030 Bull", value: "$3.5–5.0T", note: "Cowork + MCP agent OS", accent: "green" },
              ]
        }
      />
    );
  }
  const pair = (zh
    ? {
        growth: ["2026 前 9 月", "332.4", "亿美元", "同比 +1,206%（2023 仅 0.41 亿）", "老客户扩张", "900", "%", "NRR 约翻 9 倍 · ARR 破 810 亿"],
        culture: ["人均营收", "660", "万美元+", "TTM 超英伟达 510 万", "2 年核心留存", "80", "%", "拒跟亿元挖角 · 硬刚五角大楼"],
        coding: ["头部用户消耗", "20", "×", "Claude Code vs 普通聊天", "AI 主导内部研发", "26", "%", "2026.08（2 月还不到 1%）"],
        moats: ["亚马逊+谷歌持股", "28.4", "%", "Class N 股 · 0 投票权 0 席位", "AWS 算力扩约", "5", " GW", "四芯片池调度 · 防单厂卡脖子"],
        "vs-openai": ["企业编程份额", "54", "%", "vs OpenAI 21%（Menlo）", "企业 API 份额", "40", "%", "vs 27% · 须留意总额法口径"],
        mix: ["美国市场占比", "71", "%", "2026 前 9 月 234.7 亿美元", "云市场渠道", "44–48", "%", "对应 52–58% 净应收账款"],
        disruption: ["冲击传统软件", "席位", "", "Cowork 动摇按人头订阅模式", "下游开发改制", "按量", "", "Cursor/Copilot 转向 AI Credits"],
        financials: ["现金+短期投资", "1,318", "亿美元", "IPO 前底仓 · H1 FCF +34.5 亿", "十年保底算力", "9,000", "亿美元", "照付不议 + 12.15 起阶梯解禁"],
        valuation: ["基础股本市值", "1.39", "万亿", "11.30 收 $106.45 · ~17× ARR", "全稀释市值", "1.5–1.9", "万亿", "~18.5–24× ARR · 低于 PLTR 60×"],
      }
    : {
        growth: ["9M 2026 rev", "$33.24", "B", "+1,206% YoY (vs $0.04B in ’23)", "Net retention", "900", "%", "NRR ~9× · ARR past $81B"],
        culture: ["Rev / employee", "$6.6", "M+", "TTM beats Nvidia’s ~$5.1M", "2-yr retention", "80", "%", "beat $100M+ raids · DoD clash"],
        coding: ["Power-user spend", "20", "×", "Claude Code vs normal chat", "AI-led R&D", "26", "%", "Aug ’26 (up from <1% in Feb)"],
        moats: ["AMZN + GOOG", "28.4", "%", "Class N · 0 votes, 0 board seats", "AWS capacity", "5", " GW", "4-chip fungible compute pool"],
        "vs-openai": ["Coding share", "54", "%", "vs OpenAI 21% (Menlo)", "Enterprise API", "40", "%", "vs 27% · note gross vs net"],
        mix: ["US revenue", "71", "%", "$23.47B in 9M 2026", "Cloud channels", "44–48", "%", "52–58% of net receivables"],
        disruption: ["Legacy SaaS hit", "Seats", "", "Cowork pressures per-head seats", "Dev tool pivot", "Metered", "", "Cursor/Copilot → AI Credits"],
        financials: ["Pre-IPO cash", "$131.8", "B", "H1 FCF +$3.45B before $81B IPO", "10-yr compute", "$900", "B", "take-or-pay + Dec 15 unlocks"],
        valuation: ["Basic mkt cap", "$1.39", "T", "Nov 30 $106.45 · ~17× ARR", "Fully diluted", "$1.5–1.9", "T", "~18.5–24× ARR vs PLTR ~60×"],
      })[chapterId];
  if (!pair) return null;
  const [lt, lv, lu, ln, rt, rv, ru, rn] = pair;
  return (
    <PairSketch
      left={{ title: lt, value: lv, unit: lu, note: ln }}
      right={{ title: rt, value: rv, unit: ru, note: rn }}
    />
  );
}

function spacexTeslaSketch(chapterId: string, locale: string) {
  const zh = locale !== "en";
  if (chapterId === "arc") {
    return (
      <TriSketch
        items={
          zh
            ? [
                { title: "2026.02 收 xAI", value: "$1.25T", note: "SpaceX 吸并 xAI 与 X", accent: "green" },
                { title: "2026.06 上市", value: "$75B", note: "SPCX 募资 · 估值 1.77T", accent: "copper" },
                { title: "2026.11 冲刺", value: "$3.41T", note: "特别委员会谈判换股合并", accent: "green" },
              ]
            : [
                { title: "Feb ’26 xAI", value: "$1.25T", note: "SpaceX absorbs xAI + X", accent: "green" },
                { title: "Jun ’26 IPO", value: "$75B", note: "SPCX raises at $1.77T", accent: "copper" },
                { title: "Nov ’26 Talks", value: "$3.41T", note: "All-stock merger push", accent: "green" },
              ]
        }
      />
    );
  }
  if (chapterId === "vision") {
    return (
      <TriSketch
        items={
          zh
            ? [
                { title: "2027–2029 地面", value: "无人网", note: "Cybercab + 工业母机", accent: "green" },
                { title: "2029–2033 轨道", value: "100万星", note: "Starmind 太空算力环", accent: "green" },
                { title: "2033–2040+ 深空", value: "月球→火星", note: "Optimus 先遣建基地", accent: "copper" },
              ]
            : [
                { title: "2027–29 Earth", value: "Fleets", note: "Cybercab + bot fabs", accent: "green" },
                { title: "2029–33 Orbit", value: "1M Sats", note: "Starmind solar compute", accent: "green" },
                { title: "2033+ Deep", value: "Moon→Mars", note: "Optimus pioneer crews", accent: "copper" },
              ]
        }
      />
    );
  }
  if (chapterId === "future") {
    return (
      <TriSketch
        items={
          zh
            ? [
                { title: "2030 悲观", value: "$1.8–2.5T", note: "监管卡死或综合折价", accent: "copper" },
                { title: "2030 中性", value: "$3.2–4.9T", note: "稳健协同 · 工程延期", accent: "green" },
                { title: "2030 乐观", value: "$5.5–9.5T", note: "物理 AI + 太空爆发", accent: "green" },
              ]
            : [
                { title: "2030 Bear", value: "$1.8–2.5T", note: "Blocked or discounted", accent: "copper" },
                { title: "2030 Base", value: "$3.2–4.9T", note: "Steady synergy, slow bets", accent: "green" },
                { title: "2030 Bull", value: "$5.5–9.5T", note: "Physical AI + orbital", accent: "green" },
              ]
        }
      />
    );
  }
  const pair = (zh
    ? {
        scale: ["合体总市值", "3.41", "万亿", "SpaceX 1.81T + 特斯拉 1.60T", "较历史第一纪录", "17", "×", "沃达丰-曼内斯曼 ~2,020 亿"],
        why: ["马斯克投票权", "56", "%", "37% 权益锁控股（巴克莱）", "标普 500 买盘", "~10", "%", "SpaceX 流通盘（摩根大通）"],
        "profit-bridge": ["主业营业利润", "27.9", "亿美元", "星链 23.7 亿 + 算力租约", "非经营+税收项", "+16.1", "亿美元", "推高至 44 亿（含 ~10 亿币盈）"],
        ledger: ["合并现金弹药", "1,354", "亿美元", "SpaceX 899 + 特斯拉 454.5 亿", "Q3 合并营收", "426.3", "亿美元", "年化 >1,700 亿 · CapEx 近千亿"],
        accelerate: ["合体算力池", "120万+", "GPU", "Colossus 1–2 GW + Cortex", "审批准入减速窗", "12–24", "月", "交割前禁抢跑 · 交割后提速"],
        swap: ["+20% 主流溢价", "3.5–3.6", "股", "SPCX/TSLA · 权益反超 51.5%", "全体赞成红线", ">50", "%", "弃权=反对 · 堵 2025 薪酬漏洞"],
        hurdles: ["上海工厂 vs 星盾", "死结", "", "中美双向国安与数据审查", "Anthropic 租约", "34.5", "%", "Q3 营收 · 2027 初 90 天解约窗"],
        ripples: ["直接受益阵营", "Intel", "", "绑定千亿级 Terafab 晶圆厂", "重度承压赛道", "6 大", "", "航天/Waymo/电信/纯大模型"],
      }
    : {
        scale: ["Combined cap", "$3.41", "T", "SpaceX $1.81T + Tesla $1.60T", "vs prior record", "17", "×", "Vodafone–Mannesmann ~$202B"],
        why: ["Musk vote share", "56", "%", "on ~37% equity (Barclays)", "S&P 500 passive", "~10", "%", "of SPCX float (JPMorgan)"],
        "profit-bridge": ["Operating profit", "$2.79", "B", "Starlink $2.37B + AI leases", "Non-op + tax", "+$1.61", "B", "lifts net to $4.40B (~$1B BTC)"],
        ledger: ["Combined cash", "$135.4", "B", "SpaceX $89.9B + Tesla $45.5B", "Q3 combined rev", "$42.63", "B", ">$170B run-rate · ~$80–100B capex"],
        accelerate: ["Unified AI pool", "1.2M+", "GPUs", "Colossus 1–2 GW + Cortex 230k+", "Review drag", "12–24", " mo", "No gun-jumping pre-close"],
        swap: ["+20% swap ratio", "3.5–3.6", "×", "SPCX/TSLA · TSLA hits 51.5%", "Vote hurdle", ">50", "%", "of ALL shares · fix pay trap"],
        hurdles: ["Shanghai vs DoD", "Deadlock", "", "Starshield vs China factory", "Anthropic lease", "34.5", "%", "of Q3 rev · 90-day exit ’27"],
        ripples: ["Key ally winner", "Intel", "", "Terafab US foundry anchor", "Pressured fields", "6", "", "Space / Waymo / telco / LLMs"],
      })[chapterId];
  if (!pair) return null;
  const [lt, lv, lu, ln, rt, rv, ru, rn] = pair;
  return (
    <PairSketch
      left={{ title: lt, value: lv, unit: lu, note: ln }}
      right={{ title: rt, value: rv, unit: ru, note: rn }}
    />
  );
}

function googleSketch(chapterId: string, locale: string) {
  const zh = locale !== "en";
  if (chapterId === "buffett") {
    return (
      <TriSketch
        items={
          zh
            ? [
                { title: "2025 Q3 破冰", value: "1,790万股", note: "巴菲特亲推 · 约 49 亿", accent: "green" },
                { title: "2026.06 定增", value: "$10B", note: "成本 ~$350 · 助建 AI 基建", accent: "copper" },
                { title: "2026 Q3 压舱", value: "1.06亿股", note: "市值 363.7 亿 · 占组合 12%", accent: "green" },
              ]
            : [
                { title: "Q3 ’25 Entry", value: "17.9M sh", note: "Buffett-led ~$4.9B stake", accent: "green" },
                { title: "Jun ’26 Pipe", value: "$10B", note: "~$350/sh AI infra raise", accent: "copper" },
                { title: "Q3 ’26 Core", value: "106M sh", note: "$36.4B · 12% of portfolio", accent: "green" },
              ]
        }
      />
    );
  }
  if (chapterId === "options") {
    return (
      <TriSketch
        items={
          zh
            ? [
                { title: "Anthropic 13.7%", value: "~$148B", note: "11月上市 · 投 330 亿暴赚", accent: "green" },
                { title: "Waymo 无人车", value: "$126B", note: "周破 50 万单 · 出海英日", accent: "green" },
                { title: "SpaceX 股权", value: "~$94B", note: "6月上市 · 叠加 320 亿收 Wiz", accent: "copper" },
              ]
            : [
                { title: "Anthropic 13.7%", value: "~$148B", note: "Nov ’26 IPO on ~$33B cost", accent: "green" },
                { title: "Waymo Fleet", value: "$126B", note: "500k+ paid rides/wk", accent: "green" },
                { title: "SpaceX Stake", value: "~$94B", note: "Jun ’26 IPO + $32B Wiz", accent: "copper" },
              ]
        }
      />
    );
  }
  if (chapterId === "verdict") {
    return (
      <TriSketch
        items={
          zh
            ? [
                { title: "2028 悲观", value: "$210–240", note: "折旧压低利润 · 回购停摆", accent: "copper" },
                { title: "2028 中性", value: "$350–407", note: "云高增扛住折旧 · 重启回购", accent: "green" },
                { title: "2028 乐观", value: "$470–550", note: "TPU v8 + 搜索 Agent 双击", accent: "green" },
              ]
            : [
                { title: "2028 Bear", value: "$210–240", note: "Depreciation bites OPM", accent: "copper" },
                { title: "2028 Base", value: "$350–407", note: "Cloud offsets D&A, buybacks", accent: "green" },
                { title: "2028 Bull", value: "$470–550", note: "TPU v8 + AI ads re-rating", accent: "green" },
              ]
        }
      />
    );
  }
  const pair = (zh
    ? {
        empire: ["Q3 合并营收", "1,275.8", "亿美元", "同比 +25% · 营业利润 405.8 亿", "YouTube 美电视份额", "15.8", "%", "全美第一 · 会员破 1.25 亿"],
        peers: ["Google Cloud 增速", "+103", "%", "单季 307.1 亿 · OPM 36.2%", "2027E 预期市盈率", "19.4", "×", "较微软/亚马逊折价 30%–40%"],
        "profit-bridge": ["Q3 主业营业利润", "405.8", "亿美元", "同比大涨 +30%（OPM 31.8%）", "单季股权公允波动", "−82.2", "亿美元", "SpaceX 回调 · 前9月浮盈 1,273 亿"],
        tpu: ["TPU v7 推理性价比", "+50", "%", "特定 FP8 领先 B200 · 外销大厂", "TPU v8 推理内存", "288", "GB", "博通+联发科双设计防卡脖子"],
        membership: ["AI Pro 主力月费", "$19.99", "", "送 5TB 云盘 + $10 Cloud API", "Gemini 生态月活", "10亿+", "", "Ultra 打包 YT 家庭版 6 人免广告"],
        search: ["全球传统搜索份额", "91.0", "%", "Q3 搜索营收 633.5 亿（+12%）", "AIO 自然外跳降幅", "−38~58", "%", "倒逼广告主买顶部位 · 驳回强拆"],
        culture: ["创始人总投票权", "52.7", "%", "B 类股 10 票 · GOOG/GOOGL 买便宜的", "Q3 股权激励 SBC", "86.3", "亿美元", "暂停回购致总股本 +1.35% 扩张"],
        capex: ["2026 CapEx 指引", "~2,000", "亿美元", "2028E 年折旧奔向 ~880 亿", "现金与有价证券", "2,651", "亿美元", "长债 1,251 亿 · 锁 1.39GW 核电"],
      }
    : {
        empire: ["Q3 total revenue", "$127.6", "B", "+25% YoY · $40.6B op income", "YouTube US TV share", "15.8", "%", "#1 streamer · 125M+ paid subs"],
        peers: ["Google Cloud YoY", "+103", "%", "$30.7B in Q3 · 36.2% margin", "2027E Forward P/E", "19.4", "×", "30–40% cheaper than MSFT/AMZN"],
        "profit-bridge": ["Q3 operating profit", "$40.6", "B", "+30% YoY (31.8% margin)", "Q3 equity mark swing", "−$8.22", "B", "SpaceX dip · +$127.3B 9M gains"],
        tpu: ["TPU v7 perf/$ edge", "+50", "%", "vs baseline B200 · sold externally", "TPU v8i memory", "288", "GB", "Broadcom + MediaTek dual track"],
        membership: ["AI Pro monthly", "$19.99", "", "5TB storage + $10 Cloud API", "Gemini MAUs", "1B+", "", "Ultra bundles 6-seat YT Family"],
        search: ["Global search share", "91.0", "%", "Q3 Search $63.35B (+12% YoY)", "AIO organic click drop", "−38–58", "%", "pushes ad demand · breakup rejected"],
        culture: ["Founder vote lock", "52.7", "%", "10-vote Class B · buy cheaper ticker", "Q3 SBC expense", "$8.63", "B", "paused buybacks grew shares +1.35%"],
        capex: ["FY26 CapEx guide", "~$200", "B", "2028E D&A climbs toward ~$88B", "Cash & securities", "$265.1", "B", "$125.1B debt · 1.39GW nuclear"],
      })[chapterId];
  if (!pair) return null;
  const [lt, lv, lu, ln, rt, rv, ru, rn] = pair;
  return (
    <PairSketch
      left={{ title: lt, value: lv, unit: lu, note: ln }}
      right={{ title: rt, value: rv, unit: ru, note: rn }}
    />
  );
}

function sketchFor(bookId: string, chapterId: string, locale: string) {
  if (bookId === "google") {
    return googleSketch(chapterId, locale);
  }
  if (bookId === "spacex-tesla") {
    return spacexTeslaSketch(chapterId, locale);
  }
  if (bookId === "anthropic") {
    return anthropicSketch(chapterId, locale);
  }
  if (bookId === "mining" && chapterId === "ai") {
    return <AiMetalSketch locale={locale} />;
  }
  if (bookId === "mining") {
    const drawn = metalsSketch(chapterId, locale);
    if (drawn) return drawn;
  }
  if (bookId === "midea") {
    if (chapterId === "heatwave") {
      return (
        <Frame>
          <circle cx="56" cy="28" r="14" fill="none" stroke={copper} strokeWidth="2.5" />
          {[0, 45, 90, 135].map((deg) => {
            const rad = (deg * Math.PI) / 180;
            return (
              <line
                key={deg}
                x1={56 + Math.cos(rad) * 18}
                y1={28 + Math.sin(rad) * 18}
                x2={56 + Math.cos(rad) * 24}
                y2={28 + Math.sin(rad) * 24}
                stroke={copper}
                strokeWidth="2"
              />
            );
          })}
          <rect x="120" y="22" width="18" height="48" rx="3" fill={green} opacity="0.35" />
          <rect x="148" y="34" width="18" height="36" rx="3" fill={green} opacity="0.55" />
          <rect x="176" y="42" width="18" height="28" rx="3" fill={green} />
          <rect x="204" y="50" width="18" height="20" rx="3" fill={copper} />
          <rect x="232" y="18" width="18" height="52" rx="3" fill={ink} />
          <text x="120" y="82" fill={ink} fontSize="10" fontFamily="ui-sans-serif, system-ui">
            EU 20% → US/JP 90%
          </text>
        </Frame>
      );
    }
    if (chapterId === "portasplit") {
      return (
        <Frame>
          <rect x="40" y="18" width="70" height="52" rx="8" fill="none" stroke={green} strokeWidth="2.5" />
          <path d="M52 44 Q75 24 98 44" fill="none" stroke={copper} strokeWidth="3" />
          <circle cx="75" cy="44" r="4" fill={ink} />
          <path d="M130 30 h90" stroke={line} strokeWidth="2" strokeDasharray="4 3" />
          <rect x="130" y="40" width="40" height="28" rx="4" fill={paper} stroke={copper} strokeWidth="2" />
          <text x="138" y="58" fill={copper} fontSize="11" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            10m
          </text>
          <text x="180" y="58" fill={ink} fontSize="12" fontFamily="ui-sans-serif, system-ui">
            DIY vs &gt;€1k install
          </text>
        </Frame>
      );
    }
    if (chapterId === "pulse") {
      return (
        <Frame>
          <rect x="36" y="50" width="28" height="22" rx="3" fill={green} />
          <rect x="76" y="36" width="28" height="36" rx="3" fill={copper} />
          <rect x="116" y="28" width="28" height="44" rx="3" fill={green} />
          <rect x="156" y="20" width="28" height="52" rx="3" fill={ink} />
          <path d="M200 58 L230 30 L258 42 L290 18" fill="none" stroke={copper} strokeWidth="3" strokeLinecap="round" />
          <circle cx="290" cy="18" r="4" fill={green} />
        </Frame>
      );
    }
    if (chapterId === "europe") {
      return (
        <Frame>
          <path d="M40 60 L100 48 L160 40 L220 28 L280 22" fill="none" stroke={green} strokeWidth="3" strokeLinecap="round" />
          <circle cx="100" cy="48" r="5" fill={paper} stroke={copper} strokeWidth="2" />
          <circle cx="280" cy="22" r="6" fill={copper} />
          <text x="90" y="72" fill={ink} fontSize="11" fontFamily="ui-sans-serif, system-ui">
            27%
          </text>
          <text x="262" y="48" fill={ink} fontSize="11" fontFamily="ui-sans-serif, system-ui">
            41%
          </text>
        </Frame>
      );
    }
    if (chapterId === "magnitude") {
      return (
        <Frame>
          <rect x="28" y="18" width="120" height="52" rx="8" fill="none" stroke={green} strokeWidth="2" />
          <text x="48" y="48" fill={green} fontSize="13" fontFamily="ui-sans-serif, system-ui" fontWeight="650">
            Pulse ✓
          </text>
          <text x="160" y="48" fill={copper} fontSize="16" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            vs
          </text>
          <rect x="188" y="18" width="110" height="52" rx="8" fill="none" stroke={copper} strokeWidth="2" />
          <text x="206" y="48" fill={copper} fontSize="13" fontFamily="ui-sans-serif, system-ui" fontWeight="650">
            Group mid-SD
          </text>
        </Frame>
      );
    }
    if (chapterId === "overseas") {
      return (
        <Frame>
          <circle cx="70" cy="44" r="28" fill="none" stroke={green} strokeWidth="2.5" />
          <path d="M70 16 A28 28 0 0 1 98 44 L70 44 Z" fill={copper} opacity="0.85" />
          <text x="120" y="36" fill={ink} fontSize="12" fontFamily="ui-sans-serif, system-ui">
            Overseas ~43% of group
          </text>
          <text x="120" y="56" fill={green} fontSize="12" fontFamily="ui-sans-serif, system-ui">
            OBM &gt;45% of OH smart home
          </text>
        </Frame>
      );
    }
    if (chapterId === "outlook") {
      return (
        <Frame>
          <path d="M36 62 Q100 58 150 44 T290 20" fill="none" stroke={green} strokeWidth="3" />
          <circle cx="36" cy="62" r="4" fill={copper} />
          <circle cx="290" cy="20" r="5" fill={ink} />
          <text x="40" y="80" fill={ink} fontSize="11" fontFamily="ui-sans-serif, system-ui">
            2025 $265bn → 2034 $464bn · CAGR ~6.4%
          </text>
        </Frame>
      );
    }
    if (chapterId === "ranking") {
      return (
        <Frame>
          {[
            { y: 22, w: 220, label: "Midea" },
            { y: 40, w: 170, label: "Haier" },
            { y: 58, w: 120, label: "TCL/Hisense" },
            { y: 76, w: 70, label: "Gree" },
          ].map((row, i) => (
            <g key={row.label}>
              <rect x="70" y={row.y - 8} width={row.w} height="12" rx="3" fill={i === 0 ? green : copper} opacity={1 - i * 0.18} />
              <text x="16" y={row.y + 2} fill={ink} fontSize="10" fontFamily="ui-sans-serif, system-ui">
                {row.label}
              </text>
            </g>
          ))}
        </Frame>
      );
    }
    if (chapterId === "risks") {
      return (
        <Frame>
          {[36, 96, 156, 216, 276].map((x, i) => (
            <g key={x}>
              <circle cx={x} cy="40" r="16" fill="none" stroke={i % 2 ? copper : green} strokeWidth="2" />
              <text x={x - 4} y="45" fill={ink} fontSize="12" fontFamily="ui-sans-serif, system-ui" fontWeight="650">
                {i + 1}
              </text>
            </g>
          ))}
          <text x="90" y="76" fill={ink} fontSize="11" fontFamily="ui-sans-serif, system-ui">
            F-Gas · Tariff · Cool summer · Power · Incumbents
          </text>
        </Frame>
      );
    }
    if (chapterId === "verdict") {
      return (
        <Frame>
          {["Fuse", "Winner", "Quality", "Field"].map((label, i) => {
            const x = 36 + i * 72;
            return (
              <g key={label}>
                <rect x={x} y="18" width="58" height="40" rx="8" fill={i === 1 ? green : paper} stroke={i === 1 ? green : line} strokeWidth="2" />
                <text
                  x={x + 29}
                  y="42"
                  textAnchor="middle"
                  fill={i === 1 ? paper : ink}
                  fontSize="11"
                  fontFamily="ui-sans-serif, system-ui"
                  fontWeight="650"
                >
                  {label}
                </text>
              </g>
            );
          })}
        </Frame>
      );
    }
  }

  return null;
}

export function ChapterSketch({
  bookId,
  chapterId,
  locale = "zh",
}: {
  bookId: string;
  chapterId: string;
  layout?: string;
  chart?: string;
  locale?: string;
}) {
  return sketchFor(bookId, chapterId, locale);
}
