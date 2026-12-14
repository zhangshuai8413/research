const ink = "var(--ink)";
const green = "var(--accent)";
const copper = "var(--copper)";
const paper = "var(--paper-alt)";
const line = "var(--line-strong)";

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
      {kind === "diagram" ? (
        <>
          <rect x="2.5" y="4" width="6" height="4.5" rx="1" fill={green} />
          <rect x="11.5" y="4" width="6" height="4.5" rx="1" fill={copper} />
          <rect x="7" y="12.5" width="6" height="4.5" rx="1" fill={ink} />
          <path d="M5.5 8.5 V11 H10 V12.5 M14.5 8.5 V11 H10" fill="none" stroke={line} strokeWidth="1.4" />
        </>
      ) : null}
      {kind === "sheet" ? (
        <>
          <rect x="2.5" y="3.5" width="15" height="3.5" rx="0.9" fill={green} />
          <rect x="2.5" y="8.5" width="15" height="8" rx="1" fill="none" stroke={line} strokeWidth="1.3" />
          <line x1="2.5" y1="12.5" x2="17.5" y2="12.5" stroke={line} strokeWidth="1.1" />
          <line x1="8" y1="8.5" x2="8" y2="16.5" stroke={line} strokeWidth="1.1" />
        </>
      ) : null}
      {kind === "sankey" ? (
        <>
          <rect x="2.5" y="4" width="2.8" height="12" rx="0.7" fill={ink} />
          <rect x="14.7" y="4" width="2.8" height="5.5" rx="0.7" fill={green} />
          <rect x="14.7" y="11" width="2.8" height="5" rx="0.7" fill={copper} />
          <path d="M5.3 6.5 C10 6.5, 10 6.8, 14.7 6.8" fill="none" stroke={green} strokeWidth="2.4" opacity="0.6" />
          <path d="M5.3 13 C10 13, 10 13.5, 14.7 13.5" fill="none" stroke={copper} strokeWidth="2.2" opacity="0.6" />
        </>
      ) : null}
      {kind === "mermaid" ? (
        <>
          <rect x="2" y="7.5" width="5" height="5" rx="1.2" fill={green} />
          <rect x="13" y="3" width="5" height="4.5" rx="1.2" fill={copper} />
          <rect x="13" y="12.5" width="5" height="4.5" rx="1.2" fill={ink} />
          <path d="M7 10 L10 10 L10 5.2 L13 5.2 M10 10 L10 14.8 L13 14.8" fill="none" stroke={line} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
        </>
      ) : null}
      {kind === "combo" ? (
        <>
          <rect x="3" y="11" width="3.2" height="6" rx="0.7" fill={green} />
          <rect x="8.4" y="8" width="3.2" height="9" rx="0.7" fill={green} opacity="0.75" />
          <rect x="13.8" y="6" width="3.2" height="11" rx="0.7" fill={green} />
          <path d="M4.6 9 L10 5.5 L15.4 4" fill="none" stroke={copper} strokeWidth="1.8" strokeLinecap="round" />
        </>
      ) : null}
      {kind === "stacked" ? (
        <>
          <rect x="3" y="11" width="3.5" height="6" rx="0.6" fill={green} />
          <rect x="3" y="7" width="3.5" height="3.5" rx="0.6" fill={copper} />
          <rect x="8.5" y="9" width="3.5" height="8" rx="0.6" fill={green} />
          <rect x="8.5" y="5" width="3.5" height="3.5" rx="0.6" fill={copper} />
          <rect x="14" y="7" width="3.5" height="10" rx="0.6" fill={green} />
          <rect x="14" y="3.5" width="3.5" height="3" rx="0.6" fill={copper} />
        </>
      ) : null}
      {kind === "scatter" ? (
        <>
          <line x1="3" y1="10" x2="17" y2="10" stroke={line} strokeWidth="1.1" strokeDasharray="2 1.5" />
          <line x1="10" y1="3" x2="10" y2="17" stroke={line} strokeWidth="1.1" strokeDasharray="2 1.5" />
          <circle cx="6.5" cy="13.5" r="2" fill={copper} />
          <circle cx="13.8" cy="6.5" r="2.6" fill={green} />
          <circle cx="14.5" cy="13" r="1.8" fill={ink} />
        </>
      ) : null}
    </svg>
  );
}

function AiMetalSketch({ locale }: { locale: string }) {
  const zh = locale === "zh";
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
      <rect x={x} y="16" width="292" height="268" rx="16" fill="var(--surface)" stroke={stroke} strokeWidth="2.5" />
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
        <rect x={x} y="16" width="292" height="212" rx="16" fill="var(--surface)" stroke={stroke} strokeWidth="2.5" />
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
  const zh = locale === "zh";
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
            <rect x={x} y="16" width="192" height="168" rx="16" fill="var(--surface)" stroke={stroke} strokeWidth="2.5" />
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
  const zh = locale === "zh";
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
            <rect x={x} y="16" width="192" height="184" rx="16" fill="var(--surface)" stroke={stroke} strokeWidth="2.5" />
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
  const zh = locale === "zh";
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
  const zh = locale === "zh";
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
  const zh = locale === "zh";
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

function berkshireSketch(chapterId: string, locale: string) {
  const zh = locale === "zh";
  if (chapterId === "philosophy-evolution") {
    return (
      <TriSketch
        items={
          zh
            ? [
                { title: "1965 捡烟蒂教训", value: "纺织厂", note: "贪便宜买烂生意 · 时间成敌人", accent: "copper" },
                { title: "1972 芒格点醒", value: "$25M→$2B+", note: "喜诗糖果 · 合理价买提价权", accent: "green" },
                { title: "2016–26 生态跃迁", value: "苹果/日商/谷歌", note: "90岁发日元债赚5倍 · 百亿定增谷歌", accent: "green" },
              ]
            : [
                { title: "1965 Cigar-Butt Trap", value: "Textiles", note: "Cheap dying mill · time as enemy", accent: "copper" },
                { title: "1972 Munger Pivot", value: "$25M→$2B+", note: "See’s Candies · pricing power", accent: "green" },
                { title: "2016–26 Ecosystem Era", value: "AAPL/JP/GOOG", note: "500%+ Japan trade & $10B GOOG pipe", accent: "green" },
              ]
        }
      />
    );
  }
  if (chapterId === "hidden-empire") {
    return (
      <TriSketch
        items={
          zh
            ? [
                { title: "第一层 · 危机现金库", value: "$352.3B", note: "净现金与短债 · 全球唯一百亿秒批", accent: "green" },
                { title: "第二层 · 实业压舱石", value: "$555–665B", note: "铁路+电网+70余家实业+承保本体", accent: "green" },
                { title: "去重 SOTP 总家底", value: "$1.08–1.27T", note: "现市值 $1.22T · 定价公允偏稳", accent: "copper" },
              ]
            : [
                { title: "Tier 1 · Liquid Vault", value: "$352.3B", note: "Core cash & T-bills · instant dry powder", accent: "green" },
                { title: "Tier 2 · Operating Core", value: "$555–665B", note: "Rail + grid + 70+ units + underwriting", accent: "green" },
                { title: "Deduplicated SOTP", value: "$1.08–1.27T", note: "vs ~$1.22T cap today (1.60× P/B)", accent: "copper" },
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
                { title: "2028 悲观 (BRK.B)", value: "$455–510", note: "大幅降息砍利息 · P/B 回 1.3×", accent: "copper" },
                { title: "2028 中性 (BRK.B)", value: "$610–670", note: "稳健复利 · A股破百万美元", accent: "green" },
                { title: "2028 乐观 (BRK.B)", value: "$710–780", note: "趁美股调整千亿抄底 + 缩股", accent: "green" },
              ]
            : [
                { title: "2028 Bear (BRK.B)", value: "$455–510", note: "Rate cuts hit T-bills · 1.3× P/B", accent: "copper" },
                { title: "2028 Base (BRK.B)", value: "$610–670", note: "Steady compounder · BRK.A >$1M", accent: "green" },
                { title: "2028 Bull (BRK.B)", value: "$710–780", note: "$100B+ crisis deployment + buybacks", accent: "green" },
              ]
        }
      />
    );
  }
  if (chapterId === "ai-power-map") {
    return (
      <TriSketch
        items={
          zh
            ? [
                { title: "全资 BHE 电网", value: "9,000+ MW", note: "已签 AI 机房负荷 · 联手盖茨 SMR 核电", accent: "green" },
                { title: "雪佛龙表后气电", value: "2.67 GW", note: "Project Kilby 签微软 20 年供气电大单", accent: "green" },
                { title: "入口+隐形卖铲人", value: "$112B+ 股", note: "苹果+谷歌 · 全资 PCC 燃机/路博润液冷", accent: "copper" },
              ]
            : [
                { title: "Wholly Owned BHE", value: "9,000+ MW", note: "Contracted AI load + TerraPower SMR", accent: "green" },
                { title: "Chevron Gas Power", value: "2.67 GW", note: "Project Kilby 20-yr Microsoft AI PPA", accent: "green" },
                { title: "Funnels & Shovels", value: "$112B+ eq", note: "AAPL+GOOG · PCC turbines / Lubrizol cooling", accent: "copper" },
              ]
        }
      />
    );
  }
  const pair = (zh
    ? {
        empire: ["Q3 税后主业营业利润", "127.1", "亿美元", "总营收 1,056.5 亿（+11.2%）", "核心净现金与美债", "3,523", "亿美元", "总口径 3,774 亿 · 守 300 亿底线"],
        "float-flywheel": ["保险浮存金规模", "1,785", "亿美元", "1967 年仅 0.19 亿 · 永不强平", "Q3 保险承保净赚", "13.5", "亿美元", "GEICO 综合成本率 91.4% 仍倒贴钱"],
        "profit-bridge": ["Q3 税后营业利润", "127.1", "亿美元", "铁路 +19.3% · 制造零售 +11.8%", "单季股票公允浮盈", "+94.1", "亿美元", "GAAP 净利 221.1 亿 · 0 股权激励"],
        "philosophy-pillars": ["前五大美股集中度", "~72", "%", "不设三振出局 · 等甜区重仓挥棒", "换股买鞋历史教训", "~217", "亿美元", "1993 发 A 股买破产鞋厂的现值代价"],
        portfolio: ["美股 13F + 日商社", "~3,500", "亿美元", "苹果 759 亿 · 运通 461 亿 · 谷歌 364 亿", "日本五大商社持股", ">10", "%", "发低息日元债对冲 · 总回报超 500%"],
        peers: ["2027E 主业市盈率", "24.7", "×", "市净率 1.60× · 约两倍于摩根/阿波罗", "母公司连带担保债务", "0", "美元", "铁路与电网债严格隔离 · 零挤兑"],
        "post-buffett-governance": ["巴菲特家族投票权", "30.2", "%", "196,317 股 A 股 · 盘后微跌 −0.88%", "慈善信托清零大限", "2034", "年底", "先锋持 11.4% B 股 · First Manhattan 持 1% A 股"],
        "abel-playbook": ["2026 三连击出资", "265", "亿美元", "OxyChem 97亿+谷歌100亿+房企68亿", "2026 前9月回购", "144", "亿美元", "Q3 单季猛砸 96 亿 · 铁路成本压至 63.9%"],
        "valuation-toolkit": ["表观 27E 主业 PE", "24.7", "×", "仅计入股票分红 · 忽略未分配利润", "真实透视盈余 PE", "~20.3", "×", "加回 ~$10.5B/年体内存留利润还原"],
        drawdowns: ["61 年累计暴涨", "60,993", "倍", "1964–2025 年化 19.7% vs 标普 10.5%", "史上最大回撤", "−53.9", "%", "一生四次接近腰斩 · 越跌越捡大象"],
        "deep-risks": ["铁路成本差 vs UNP", "+4.8", "pct", "BNSF 63.9% vs 联合太平洋 59.1%", "11月新发10年日元债", "3.661", "%", "日央行 1.25%→1.5% · 股息仍稳盖利息"],
        "retail-playbook": ["BRK.B 美股股息税", "0", "%", "59 年零分红 · 跨境免 10–30% 预扣税", "巴菲特打孔卡纪律", "20 次", "", "90/10 遗嘱配方 · 3年内用钱绝不入市"],
        "japan-shosha": ["商社海外硬资产占比", "50–70", "%+", "赚全球美元矿产气电 · 反向受益日元贬值", "建仓 6 年综合回报", ">500", "%", "2020 破净发 1% 日元债 · 五家全超 10%"],
        "munger-architect": ["合作搭档时长", "64", "年", "1959–2023 零争吵 · 伯克希尔真正建筑师", "两大封神托举", "喜诗/比亚迪", "", "破戒买提价权 + 力推 BYD 狂赚 20 倍"],
        "greg-abel-profile": ["体系内深耕年限", "27", "年", "1999 并入 · 管 70+ 实业 · 比贾恩小 11 岁", "自掏腰包买 A 股", "$6,800万", "", "2022 买入 168 股 BRK.A · 现值超 1.44 亿"],
        "apple-vs-google": ["2016 苹果建仓 PE", "10–12", "×", "极轻资产疯狂缩股 · 吃满 6 倍双击", "2026 谷歌建仓 PE", "19–22", "×", "年砸两千亿 AI 基建 · 稳健 12–18% 复利"],
        "sees-coke": ["喜诗 2,500 万换回", "$20亿+", "", "50 年近零扩产 · 靠情人节提价权喷现金", "可乐 13 亿持 38 年", "$344亿", "", "每年现金股息已超当年总本金 60%"],
        "famous-letters": ["传世经典名篇", "3 封", "", "2008 买美国 · 2024 芒格建筑师", "2026.09 谢幕绝笔", "绝佳人选", "", "“时间总会赢，但公司已在绝佳人选手中”"],
      }
    : {
        empire: ["Q3 operating profit", "$12.71", "B", "Revenue $105.65B (+11.2% YoY)", "Core cash & T-bills", "$352.3", "B", "$377.4B gross · $30B hard floor"],
        "float-flywheel": ["Insurance float", "$178.5", "B", "Up from $19M in 1967 · zero margin call", "Q3 underwriting net", "$1.35", "B", "GEICO 91.4% combined ratio (<100%)"],
        "profit-bridge": ["Q3 operating profit", "$12.71", "B", "BNSF +19.3% · MSR +11.8% YoY", "Q3 equity mark gain", "+$9.41", "B", "$22.11B GAAP net · $0 SBC dilution"],
        "philosophy-pillars": ["Top-5 13F concentration", "~72", "%", "No called strikes · wait for fat pitch", "Dexter Shoe stock cost", "~$21.7", "B", "Today’s value of BRK.A spent in 1993"],
        portfolio: ["US 13F + Japan stakes", "~$350", "B", "AAPL $75.9B · AXP $46.1B · GOOG $36.4B", "5 Japan trading houses", ">10", "%", "Yen-bond funded · >500% total return"],
        peers: ["2027E Operating P/E", "24.7", "×", "1.60× P/B · ~2× bank/alt peers", "Parent debt guarantee", "$0", "", "BNSF & BHE debt 100% non-recourse"],
        "post-buffett-governance": ["Buffett trust vote", "30.2", "%", "196,317 BRK.A · −0.88% Dec 1 move", "Voting trust sunset", "2034", "year-end", "Vanguard 11.4% B · First Manhattan 1% A"],
        "abel-playbook": ["2026 3-deal deployment", "$26.5", "B", "OxyChem $9.7B + GOOG $10B + TMHC $6.8B", "9M 2026 buybacks", "$14.4", "B", "$9.6B in Q3 · BNSF OR down to 63.9%"],
        "valuation-toolkit": ["Headline 27E Op P/E", "24.7", "×", "Counts dividends only, misses retained EPS", "Look-through P/E", "~20.3", "×", "Adding ~$10.5B undistributed investee profit"],
        drawdowns: ["61-year total return", "60,993", "×", "19.7% CAGR vs S&P 500’s 10.5%", "Max peak-to-trough", "−53.9", "%", "Four ~40–54% drops on the road to $1.22T"],
        "deep-risks": ["BNSF vs UNP OR gap", "+4.8", "pts", "BNSF 63.9% vs Union Pacific 59.1%", "Nov ’26 10Y Yen bond", "3.661", "%", "BOJ 1.25%→1.5% · dividends still cover"],
        "retail-playbook": ["BRK.B US dividend tax", "0", "%", "No dividend = zero 10–30% foreign WHT", "Buffett punch card", "20 slots", "", "90/10 will mix · zero margin leverage"],
        "japan-shosha": ["Overseas hard assets", "50–70", "%+", "Global USD copper/LNG/iron ore · weak JPY tailwind", "6-yr total return", ">500", "%", "Bought below book on ~1% Yen debt"],
        "munger-architect": ["Partnership span", "64", "yrs", "1959–2023 zero bitter fights · true architect", "Signature catalysts", "See’s & BYD", "", "Quality moat pivot + 20× BYD win"],
        "greg-abel-profile": ["Berkshire tenure", "27", "yrs", "Joined 1999 · ran 70+ units · 11 yrs younger than Jain", "Personal BRK.A buy", "$68M", "", "168 BRK.A bought in 2022 (~$144M today)"],
        "apple-vs-google": ["2016 Apple entry P/E", "10–12", "×", "Asset-light buyback rocket · 6×+ gain", "2026 Google entry P/E", "19–22", "×", "$200B AI CapEx wave · 12–18% compounder"],
        "sees-coke": ["See’s $25M → Cash", "$2B+", "", "50 yrs near-zero CapEx · Valentine pricing", "Coke $1.3B → Value", "$34.4B", "", "Annual dividend now >60% of 1988 cost"],
        "famous-letters": ["Iconic letters", "3 gems", "", "2008 Buy American · 2024 Munger Tribute", "Sep ’26 Farewell", "In Good Hands", "", "“Father Time wins… in excellent hands”"],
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
  if (bookId === "berkshire") {
    return berkshireSketch(chapterId, locale);
  }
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
    const zh = locale === "zh";
    if (chapterId === "overview") {
      return (
        <Frame>
          <rect x="20" y="16" width="124" height="54" rx="8" fill={green} opacity="0.14" stroke={green} strokeWidth="2" />
          <text x="82" y="38" textAnchor="middle" fill={green} fontSize="14" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            +9.27%
          </text>
          <text x="82" y="56" textAnchor="middle" fill={ink} fontSize="10" fontFamily="ui-sans-serif, system-ui">
            {zh ? "9M 归母 ¥413.9 亿" : "9M Net ¥41.4B"}
          </text>
          <text x="160" y="47" textAnchor="middle" fill={copper} fontSize="13" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            vs
          </text>
          <rect x="176" y="16" width="124" height="54" rx="8" fill={copper} opacity="0.12" stroke={copper} strokeWidth="2" />
          <text x="238" y="38" textAnchor="middle" fill={copper} fontSize="14" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            -22.49%
          </text>
          <text x="238" y="56" textAnchor="middle" fill={ink} fontSize="10" fontFamily="ui-sans-serif, system-ui">
            {zh ? "套保错配 ¥126 亿" : "FX Mismatch ¥12.6B"}
          </text>
        </Frame>
      );
    }
    if (chapterId === "segments" || chapterId === "flywheel") {
      return (
        <Frame>
          {[
            { x: 20, w: 122, label: zh ? "智能家居 66.8%" : "Smart Home 67%", fill: green },
            { x: 146, w: 66, label: zh ? "ToB 25.5%" : "ToB 25.5%", fill: copper },
            { x: 216, w: 84, label: zh ? "其他 7.7%" : "Other 7.7%", fill: ink },
          ].map((b) => (
            <g key={b.label}>
              <rect x={b.x} y="24" width={b.w} height="24" rx="4" fill={b.fill} opacity="0.88" />
              <text x={b.x + b.w / 2} y="66" textAnchor="middle" fill={ink} fontSize="9.5" fontFamily="ui-sans-serif, system-ui" fontWeight="600">
                {b.label}
              </text>
            </g>
          ))}
          <text x="160" y="81" textAnchor="middle" fill={green} fontSize="10" fontFamily="ui-sans-serif, system-ui" fontWeight="650">
            {zh ? "2026 H1 零差额合计 ¥2,610.52 亿 · 楼宇毛利 29.61%" : "2026 H1 Total ¥261.05B · Building Tech 29.61% GM"}
          </text>
        </Frame>
      );
    }
    if (chapterId === "peers") {
      return (
        <Frame>
          {[
            { y: 20, w: 196, label: zh ? "美的" : "Midea", val: "+9.3%", fill: green },
            { y: 38, w: 112, label: zh ? "大金" : "Daikin", val: "+3.3%", fill: ink },
            { y: 56, w: 72, label: zh ? "海尔" : "Haier", val: "-13.7%", fill: copper },
            { y: 74, w: 54, label: zh ? "格力" : "Gree", val: "-19.5%", fill: copper },
          ].map((row) => (
            <g key={row.label}>
              <text x="16" y={row.y + 3} fill={ink} fontSize="10" fontFamily="ui-sans-serif, system-ui" fontWeight="600">
                {row.label}
              </text>
              <rect x="64" y={row.y - 7} width={row.w} height="11" rx="3" fill={row.fill} opacity="0.85" />
              <text x={70 + row.w} y={row.y + 3} fill={ink} fontSize="9.5" fontFamily="ui-sans-serif, system-ui">
                {row.val}
              </text>
            </g>
          ))}
        </Frame>
      );
    }
    if (chapterId === "hegemony") {
      return (
        <Frame>
          {["US 50s", "JP 80s", "EU 00s", "CN 26"].map((era, i) => {
            const x = 22 + i * 74;
            return (
              <g key={era}>
                <rect x={x} y="20" width="56" height="32" rx="6" fill={i === 3 ? green : paper} stroke={i === 3 ? green : copper} strokeWidth="2" />
                <text x={x + 28} y="40" textAnchor="middle" fill={i === 3 ? paper : ink} fontSize="10.5" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
                  {era}
                </text>
                {i < 3 && <line x1={x + 56} y1="36" x2={x + 74} y2="36" stroke={line} strokeWidth="2" />}
              </g>
            );
          })}
          <text x="160" y="74" textAnchor="middle" fill={ink} fontSize="10" fontFamily="ui-sans-serif, system-ui">
            {zh ? "组装外迁 China+N · 压缩机/电机极核留华" : "China+N Assembly · Compressor Core Stays"}
          </text>
        </Frame>
      );
    }
    if (chapterId === "global-shark") {
      return (
        <Frame>
          <rect x="20" y="16" width="124" height="54" rx="8" fill="none" stroke={green} strokeWidth="2" />
          <text x="82" y="38" textAnchor="middle" fill={green} fontSize="11.5" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            {zh ? "美的 45 海外基地" : "Midea 45 Plants"}
          </text>
          <text x="82" y="56" textAnchor="middle" fill={ink} fontSize="9.5" fontFamily="ui-sans-serif, system-ui">
            {zh ? "重资产 + 2.5万店" : "Heavy Assets + 25k"}
          </text>
          <text x="160" y="47" textAnchor="middle" fill={copper} fontSize="13" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            vs
          </text>
          <rect x="176" y="16" width="124" height="54" rx="8" fill="none" stroke={copper} strokeWidth="2" />
          <text x="238" y="38" textAnchor="middle" fill={copper} fontSize="11.5" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            SharkNinja $6.4B
          </text>
          <text x="238" y="56" textAnchor="middle" fill={ink} fontSize="9.5" fontFamily="ui-sans-serif, system-ui">
            {zh ? "极度放权 + 社媒爆品" : "US Delegation + Hits"}
          </text>
        </Frame>
      );
    }
    if (chapterId === "europe-portasplit") {
      return (
        <Frame>
          <rect x="22" y="18" width="76" height="44" rx="6" fill={paper} stroke={copper} strokeWidth="2" />
          <text x="60" y="38" textAnchor="middle" fill={copper} fontSize="12" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            0.19%
          </text>
          <text x="60" y="54" textAnchor="middle" fill={ink} fontSize="9" fontFamily="ui-sans-serif, system-ui">
            PortaSplit
          </text>
          <line x1="98" y1="40" x2="122" y2="40" stroke={line} strokeWidth="2" />
          <rect x="122" y="18" width="76" height="44" rx="6" fill={paper} stroke={green} strokeWidth="2" />
          <text x="160" y="38" textAnchor="middle" fill={green} fontSize="12" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            +70%+
          </text>
          <text x="160" y="54" textAnchor="middle" fill={ink} fontSize="9" fontFamily="ui-sans-serif, system-ui">
            {zh ? "西欧空调" : "West EU AC"}
          </text>
          <line x1="198" y1="40" x2="222" y2="40" stroke={line} strokeWidth="2" />
          <rect x="222" y="18" width="76" height="44" rx="6" fill={green} opacity="0.16" stroke={green} strokeWidth="2" />
          <text x="260" y="38" textAnchor="middle" fill={green} fontSize="12" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            €2–3B+
          </text>
          <text x="260" y="54" textAnchor="middle" fill={ink} fontSize="9" fontFamily="ui-sans-serif, system-ui">
            TEKA/Arbonia
          </text>
          <text x="160" y="79" textAnchor="middle" fill={ink} fontSize="9.5" fontFamily="ui-sans-serif, system-ui">
            {zh ? "Q3 海外 OBM 仍 +20%+ · 渗透率 20%→90% 长坡" : "Q3 Overseas OBM +20%+ · EU 20%→90% Runway"}
          </text>
        </Frame>
      );
    }
    if (chapterId === "accounting-trap" || chapterId === "commodities") {
      return (
        <Frame>
          <rect x="20" y="18" width="84" height="48" rx="6" fill={paper} stroke={copper} strokeWidth="2" />
          <text x="62" y="38" textAnchor="middle" fill={copper} fontSize="11.5" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            {chapterId === "commodities" ? "Cu +10%" : (zh ? "¥311.5 亿" : "¥31.1B")}
          </text>
          <text x="62" y="54" textAnchor="middle" fill={ink} fontSize="9" fontFamily="ui-sans-serif, system-ui">
            {chapterId === "commodities" ? (zh ? "BOM 20-25%" : "20-25% BOM") : (zh ? "商誉余额" : "Goodwill")}
          </text>
          <rect x="118" y="18" width="84" height="48" rx="6" fill={paper} stroke={green} strokeWidth="2" />
          <text x="160" y="38" textAnchor="middle" fill={green} fontSize="11.5" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            {chapterId === "commodities" ? "-0.36pct" : (zh ? "¥351.3 亿" : "¥35.1B")}
          </text>
          <text x="160" y="54" textAnchor="middle" fill={ink} fontSize="9" fontFamily="ui-sans-serif, system-ui">
            {chapterId === "commodities" ? (zh ? "H1 实际毛利" : "Actual GM") : "9M FCF"}
          </text>
          <rect x="216" y="18" width="84" height="48" rx="6" fill={green} opacity="0.14" stroke={green} strokeWidth="2" />
          <text x="258" y="38" textAnchor="middle" fill={green} fontSize="11.5" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            {chapterId === "commodities" ? "Cu / Al" : "0.00"}
          </text>
          <text x="258" y="54" textAnchor="middle" fill={ink} fontSize="9" fontFamily="ui-sans-serif, system-ui">
            {chapterId === "commodities" ? (zh ? "内外双轨护盾" : "Dual Track") : (zh ? "套保零差额" : "Hedge Diff")}
          </text>
        </Frame>
      );
    }
    if (chapterId === "governance-chips") {
      return (
        <Frame>
          <circle cx="64" cy="44" r="24" fill="none" stroke={green} strokeWidth="3" />
          <text x="64" y="48" textAnchor="middle" fill={green} fontSize="11.5" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            6.4%
          </text>
          <text x="108" y="34" fill={ink} fontSize="11" fontFamily="ui-sans-serif, system-ui" fontWeight="650">
            {zh ? "¥121.06 亿全额注销 1.48 亿股" : "¥12.11B Buyback · 148M Cancelled"}
          </text>
          <text x="108" y="52" fill={green} fontSize="10.5" fontFamily="ui-sans-serif, system-ui">
            {zh ? "总股本 76.30→74.82 亿 (-1.94%)" : "Shares 7.63B→7.48B (-1.94% YoY)"}
          </text>
          <text x="108" y="68" fill={copper} fontSize="10" fontFamily="ui-sans-serif, system-ui">
            {zh ? "现金储备 ¥1,298.7 亿 · 外资+险资压舱" : "¥129.9B Cash · Foreign + Insurer Base"}
          </text>
        </Frame>
      );
    }
    if (chapterId === "sotp-scenarios" || chapterId === "horizons-risks") {
      return (
        <Frame>
          <line x1="28" y1="42" x2="292" y2="42" stroke={line} strokeWidth="3" strokeLinecap="round" />
          <circle cx="76" cy="42" r="6" fill={copper} />
          <circle cx="152" cy="42" r="5" fill={ink} />
          <circle cx="176" cy="42" r="6" fill={green} />
          <circle cx="256" cy="42" r="7" fill={green} />
          <text x="76" y="26" textAnchor="middle" fill={copper} fontSize="10" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            ¥69.2
          </text>
          <text x="176" y="26" textAnchor="middle" fill={green} fontSize="10" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            ¥99.2
          </text>
          <text x="256" y="26" textAnchor="middle" fill={green} fontSize="10" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            ¥120.2
          </text>
          <text x="160" y="70" textAnchor="middle" fill={ink} fontSize="10" fontFamily="ui-sans-serif, system-ui">
            {zh ? "现价 ¥92.50 · B 类复利压舱石 + 5 条 Kill Switch" : "Spot ¥92.50 · Class-B Cash Cow + 5 Kill Switches"}
          </text>
        </Frame>
      );
    }
  }

  if (bookId === "intel") {
    const zh = locale === "zh";
    if (chapterId === "flywheel" || chapterId === "reconcile") {
      return (
        <Frame>
          <rect x="14" y="18" width="84" height="52" rx="8" fill={green} />
          <text x="56" y="39" textAnchor="middle" fill={paper} fontSize="10.5" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            {zh ? "设计主业" : "Design Core"}
          </text>
          <text x="56" y="57" textAnchor="middle" fill={paper} fontSize="12" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            +$5.32B
          </text>
          <path d="M101 44 H115" stroke={ink} strokeWidth="2" />
          <rect x="118" y="18" width="84" height="52" rx="8" fill={paper} stroke={copper} strokeWidth="2" />
          <text x="160" y="39" textAnchor="middle" fill={copper} fontSize="10.5" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            {zh ? "代工亏损" : "Foundry"}
          </text>
          <text x="160" y="57" textAnchor="middle" fill={copper} fontSize="12" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            -$1.85B
          </text>
          <path d="M205 44 H219" stroke={ink} strokeWidth="2" />
          <rect x="222" y="18" width="84" height="52" rx="8" fill={paper} stroke={green} strokeWidth="2" />
          <text x="264" y="39" textAnchor="middle" fill={ink} fontSize="10.5" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            {zh ? "合并营业利润" : "Consol. EBIT"}
          </text>
          <text x="264" y="57" textAnchor="middle" fill={green} fontSize="12" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            $2.52B
          </text>
        </Frame>
      );
    }
    if (chapterId === "nodes" || chapterId === "pipeline") {
      return (
        <Frame>
          <rect x="14" y="16" width="142" height="24" rx="6" fill={green} />
          <text x="85" y="32" textAnchor="middle" fill={paper} fontSize="10" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            18A (70%) → 14A High-NA
          </text>
          <rect x="14" y="48" width="142" height="24" rx="6" fill={paper} stroke={copper} strokeWidth="2" />
          <text x="85" y="64" textAnchor="middle" fill={copper} fontSize="10" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            N2 → A16 → A14 Low-NA
          </text>
          <rect x="168" y="16" width="138" height="56" rx="8" fill={paper} stroke={line} strokeWidth="2" />
          <text x="237" y="39" textAnchor="middle" fill={ink} fontSize="10.5" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            {zh ? "EMIB-T 封装先行变现" : "EMIB-T Monetizes First"}
          </text>
          <text x="237" y="57" textAnchor="middle" fill={green} fontSize="10.5" fontFamily="ui-sans-serif, system-ui" fontWeight="650">
            {zh ? "外部 6.1% → 冲刺 $10B+" : "6.1% Ext → $10B+ Goal"}
          </text>
        </Frame>
      );
    }
    if (chapterId === "valuation" || chapterId === "trillion") {
      return (
        <Frame>
          <line x1="20" y1="46" x2="300" y2="46" stroke={line} strokeWidth="4" strokeLinecap="round" />
          <rect x="52" y="36" width="56" height="20" rx="5" fill={copper} opacity="0.25" />
          <rect x="122" y="36" width="54" height="20" rx="5" fill={green} opacity="0.28" />
          <rect x="190" y="36" width="84" height="20" rx="5" fill={green} />
          <circle cx="152" cy="46" r="5.5" fill={ink} />
          <text x="152" y="24" textAnchor="middle" fill={ink} fontSize="10.5" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            {zh ? "现价 $62.54" : "Spot $62.54"}
          </text>
          <text x="80" y="72" textAnchor="middle" fill={copper} fontSize="10" fontFamily="ui-sans-serif, system-ui" fontWeight="650">
            Bear $25–36
          </text>
          <text x="152" y="72" textAnchor="middle" fill={ink} fontSize="10" fontFamily="ui-sans-serif, system-ui" fontWeight="650">
            Base $52–70
          </text>
          <text x="232" y="72" textAnchor="middle" fill={green} fontSize="10" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            Bull $84–113
          </text>
        </Frame>
      );
    }
  }

  if (bookId === "semiconductor") {
    const zh = locale === "zh";
    if (chapterId === "shock" || chapterId === "policy") {
      return (
        <Frame>
          <rect x="14" y="18" width="84" height="52" rx="8" fill={paper} stroke={copper} strokeWidth="2" />
          <text x="56" y="38" textAnchor="middle" fill={copper} fontSize="10" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            {zh ? "BIS 远程禁令" : "BIS Cloud Ban"}
          </text>
          <text x="56" y="56" textAnchor="middle" fill={ink} fontSize="11" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            90d / 12M TPP
          </text>
          <path d="M101 44 H115" stroke={ink} strokeWidth="2" />
          <rect x="118" y="18" width="84" height="52" rx="8" fill={green} />
          <text x="160" y="38" textAnchor="middle" fill={paper} fontSize="10" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            {zh ? "大厂 + 国资硬指标" : "Onshore Shift"}
          </text>
          <text x="160" y="56" textAnchor="middle" fill={paper} fontSize="11.5" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            50%–70%
          </text>
          <path d="M205 44 H219" stroke={ink} strokeWidth="2" />
          <rect x="222" y="18" width="84" height="52" rx="8" fill={paper} stroke={green} strokeWidth="2" />
          <text x="264" y="38" textAnchor="middle" fill={ink} fontSize="10" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            {zh ? "央行+大基金" : "Policy Shield"}
          </text>
          <text x="264" y="56" textAnchor="middle" fill={green} fontSize="10.5" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            {zh ? "1.4万亿+3440亿" : "1.4T + 344B"}
          </text>
        </Frame>
      );
    }
    if (chapterId === "chain" || chapterId === "superpod") {
      return (
        <Frame>
          <rect x="14" y="16" width="140" height="24" rx="6" fill={green} />
          <text x="84" y="32" textAnchor="middle" fill={paper} fontSize="9.8" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            {zh ? "昇腾 950/960 超节点 + NPO" : "Ascend 950/960 SuperPoD"}
          </text>
          <rect x="14" y="48" width="140" height="24" rx="6" fill={paper} stroke={copper} strokeWidth="2" />
          <text x="84" y="64" textAnchor="middle" fill={copper} fontSize="9.8" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            {zh ? "长鑫/长存 HBM3E + 键合" : "CXMT/YMTC HBM3E + W2W"}
          </text>
          <rect x="166" y="16" width="140" height="56" rx="8" fill={paper} stroke={line} strokeWidth="2" />
          <text x="236" y="39" textAnchor="middle" fill={ink} fontSize="10.5" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            {zh ? "双主线业绩共振" : "Dual-Track Delivery"}
          </text>
          <text x="236" y="57" textAnchor="middle" fill={green} fontSize="10" fontFamily="ui-sans-serif, system-ui" fontWeight="650">
            {zh ? "算力硬件 + 上游卖铲人" : "AI Compute + WFE Shovels"}
          </text>
        </Frame>
      );
    }
    if (chapterId === "financials" || chapterId === "names") {
      return (
        <Frame>
          <rect x="14" y="18" width="88" height="52" rx="8" fill={green} />
          <text x="58" y="38" textAnchor="middle" fill={paper} fontSize="10" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            {zh ? "寒武纪 9M净利" : "Cambricon 9M"}
          </text>
          <text x="58" y="56" textAnchor="middle" fill={paper} fontSize="12" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            +131.5%
          </text>
          <rect x="116" y="18" width="88" height="52" rx="8" fill={paper} stroke={green} strokeWidth="2" />
          <text x="160" y="38" textAnchor="middle" fill={ink} fontSize="10" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            {zh ? "中芯 Q3毛利" : "SMIC Q3 GM"}
          </text>
          <text x="160" y="56" textAnchor="middle" fill={green} fontSize="12" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            29.9%
          </text>
          <rect x="218" y="18" width="88" height="52" rx="8" fill={paper} stroke={copper} strokeWidth="2" />
          <text x="262" y="38" textAnchor="middle" fill={ink} fontSize="10" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            {zh ? "深南 9M净利" : "Shennan 9M"}
          </text>
          <text x="262" y="56" textAnchor="middle" fill={copper} fontSize="12" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            +77.5%
          </text>
        </Frame>
      );
    }
    if (chapterId === "risks" || chapterId === "playbook") {
      return (
        <Frame>
          <rect x="14" y="20" width="166" height="48" rx="8" fill={green} />
          <text x="97" y="40" textAnchor="middle" fill={paper} fontSize="10.5" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            {zh ? "核心底仓 70%" : "70% Core ETF"}
          </text>
          <text x="97" y="57" textAnchor="middle" fill={paper} fontSize="10" fontFamily="ui-sans-serif, system-ui" fontWeight="650">
            588200 / 159995
          </text>
          <rect x="192" y="20" width="114" height="48" rx="8" fill={paper} stroke={copper} strokeWidth="2" />
          <text x="249" y="40" textAnchor="middle" fill={copper} fontSize="10.5" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            {zh ? "设备卫星 30%" : "30% WFE ETF"}
          </text>
          <text x="249" y="57" textAnchor="middle" fill={ink} fontSize="10" fontFamily="ui-sans-serif, system-ui" fontWeight="650">
            562590 + 5 Red Flags
          </text>
        </Frame>
      );
    }
  }

  if (bookId === "moutai") {
    const zh = locale === "zh";
    if (chapterId === "snapshot" || chapterId === "bridge" || chapterId === "flywheel") {
      return (
        <Frame>
          <rect x="14" y="18" width="88" height="52" rx="8" fill={green} />
          <text x="58" y="38" textAnchor="middle" fill={paper} fontSize="10" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            {zh ? "Q3 净利转正" : "Q3 Net Growth"}
          </text>
          <text x="58" y="56" textAnchor="middle" fill={paper} fontSize="12" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            +3.78%
          </text>
          <rect x="116" y="18" width="88" height="52" rx="8" fill={paper} stroke={green} strokeWidth="2" />
          <text x="160" y="38" textAnchor="middle" fill={ink} fontSize="10" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            {zh ? "9M26 直销占比" : "9M26 Direct"}
          </text>
          <text x="160" y="56" textAnchor="middle" fill={green} fontSize="12" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            56.36%
          </text>
          <rect x="218" y="18" width="88" height="52" rx="8" fill={paper} stroke={copper} strokeWidth="2" />
          <text x="262" y="38" textAnchor="middle" fill={ink} fontSize="10" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            {zh ? "i茅台同比" : "iMoutai YoY"}
          </text>
          <text x="262" y="56" textAnchor="middle" fill={copper} fontSize="12" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            +361%
          </text>
        </Frame>
      );
    }
    if (chapterId === "peers" || chapterId === "overseas" || chapterId === "redflags") {
      return (
        <Frame>
          <rect x="14" y="18" width="138" height="52" rx="8" fill={paper} stroke={green} strokeWidth="2" />
          <text x="83" y="38" textAnchor="middle" fill={ink} fontSize="10" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            {zh ? "广义现金池（含拆出）" : "Total Cash Pool"}
          </text>
          <text x="83" y="56" textAnchor="middle" fill={green} fontSize="11.5" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            {zh ? "2,059.8 亿" : "RMB 206B"}
          </text>
          <rect x="168" y="18" width="138" height="52" rx="8" fill={paper} stroke={copper} strokeWidth="2" />
          <text x="237" y="38" textAnchor="middle" fill={ink} fontSize="10" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            {zh ? "9M26 海外占比" : "9M26 Overseas"}
          </text>
          <text x="237" y="56" textAnchor="middle" fill={copper} fontSize="11.5" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            {zh ? "1.25%（免费期权）" : "1.25% (Free Option)"}
          </text>
        </Frame>
      );
    }
    return (
      <Frame>
        <rect x="14" y="20" width="144" height="48" rx="8" fill={green} />
        <text x="86" y="40" textAnchor="middle" fill={paper} fontSize="10" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
          {zh ? "2026 中期分红新高" : "2026 Interim Payout"}
        </text>
        <text x="86" y="57" textAnchor="middle" fill={paper} fontSize="11" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
          {zh ? "320.02 亿 · 75%+下限" : "RMB 32B · ≥75% Floor"}
        </text>
        <rect x="170" y="20" width="136" height="48" rx="8" fill={paper} stroke={copper} strokeWidth="2" />
        <text x="238" y="40" textAnchor="middle" fill={copper} fontSize="10" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
          {zh ? "左侧击球区" : "Target Entry Zone"}
        </text>
        <text x="238" y="57" textAnchor="middle" fill={ink} fontSize="11" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
          {zh ? "1,200–1,300 元" : "RMB 1,200–1,300"}
        </text>
      </Frame>
    );
  }

  if (bookId === "hog") {
    const zh = locale === "zh";
    if (chapterId === "snapshot" || chapterId === "cycle" || chapterId === "cost") {
      return (
        <Frame>
          <rect x="14" y="18" width="88" height="52" rx="8" fill={copper} />
          <text x="58" y="38" textAnchor="middle" fill={paper} fontSize="9.8" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            {zh ? "26.10 均价" : "Oct 26 Spot"}
          </text>
          <text x="58" y="56" textAnchor="middle" fill={paper} fontSize="11.5" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            9.64/kg
          </text>
          <rect x="116" y="18" width="88" height="52" rx="8" fill={green} />
          <text x="160" y="38" textAnchor="middle" fill={paper} fontSize="9.8" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            {zh ? "牧原完全成本" : "Muyuan Cost"}
          </text>
          <text x="160" y="56" textAnchor="middle" fill={paper} fontSize="11.5" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            11.4/kg
          </text>
          <rect x="218" y="18" width="88" height="52" rx="8" fill={paper} stroke={green} strokeWidth="2" />
          <text x="262" y="38" textAnchor="middle" fill={ink} fontSize="9.8" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            {zh ? "全国能繁存栏" : "China Sows"}
          </text>
          <text x="262" y="56" textAnchor="middle" fill={green} fontSize="11" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            {zh ? "3,602万(−10.7%)" : "36.0M (−10.7%)"}
          </text>
        </Frame>
      );
    }
    if (chapterId === "bridge" || chapterId === "redflags" || chapterId === "policy") {
      return (
        <Frame>
          <rect x="14" y="18" width="138" height="52" rx="8" fill={paper} stroke={copper} strokeWidth="2" />
          <text x="83" y="38" textAnchor="middle" fill={ink} fontSize="10" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            {zh ? "短债压测（499.5亿）" : "Short Debt Audit"}
          </text>
          <text x="83" y="56" textAnchor="middle" fill={copper} fontSize="11.5" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            {zh ? "现金短债比 0.46x" : "Cash/Short 0.46x"}
          </text>
          <rect x="168" y="18" width="138" height="52" rx="8" fill={paper} stroke={green} strokeWidth="2" />
          <text x="237" y="38" textAnchor="middle" fill={ink} fontSize="10" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            {zh ? "Q3 现金流拐点" : "Q3 Cash Pivot"}
          </text>
          <text x="237" y="56" textAnchor="middle" fill={green} fontSize="11.5" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            {zh ? "单季 OCF >50 亿" : "Q3 OCF >RMB 5B"}
          </text>
        </Frame>
      );
    }
    return (
      <Frame>
        <rect x="14" y="20" width="144" height="48" rx="8" fill={green} />
        <text x="86" y="40" textAnchor="middle" fill={paper} fontSize="10" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
          {zh ? "H 股 02714.HK 折价" : "H-Share Discount"}
        </text>
        <text x="86" y="57" textAnchor="middle" fill={paper} fontSize="11" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
          {zh ? "−17.7%（PB 2.63x）" : "−17.7% (2.63x P/B)"}
        </text>
        <rect x="170" y="20" width="136" height="48" rx="8" fill={paper} stroke={copper} strokeWidth="2" />
        <text x="238" y="40" textAnchor="middle" fill={copper} fontSize="10" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
          {zh ? "2027H2 盈利弹性" : "2H27 Torque"}
        </text>
        <text x="238" y="57" textAnchor="middle" fill={ink} fontSize="10.5" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
          {zh ? "每涨1元 ≈ +91亿" : "+1 RMB ≈ +9.1B"}
        </text>
      </Frame>
    );
  }

  if (bookId === "pharma") {
    const zh = locale === "zh";
    if (chapterId === "lens" || chapterId === "value-chain" || chapterId === "pricing") {
      return (
        <Frame>
          <rect x="14" y="18" width="88" height="52" rx="8" fill={green} />
          <text x="58" y="38" textAnchor="middle" fill={paper} fontSize="9.8" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            {zh ? "美国利润池" : "US Profit Pool"}
          </text>
          <text x="58" y="56" textAnchor="middle" fill={paper} fontSize="11.5" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            10–30×
          </text>
          <rect x="116" y="18" width="88" height="52" rx="8" fill={paper} stroke={copper} strokeWidth="2" />
          <text x="160" y="38" textAnchor="middle" fill={ink} fontSize="9.8" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            {zh ? "26H1 BD 首付" : "H1 BD Upfront"}
          </text>
          <text x="160" y="56" textAnchor="middle" fill={copper} fontSize="11.5" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            5%–6%
          </text>
          <rect x="218" y="18" width="88" height="52" rx="8" fill={paper} stroke={green} strokeWidth="2" />
          <text x="262" y="38" textAnchor="middle" fill={ink} fontSize="9.8" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            {zh ? "双目录新增" : "Nov Dual List"}
          </text>
          <text x="262" y="56" textAnchor="middle" fill={green} fontSize="11" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            {zh ? "51类一 / 28商保" : "51 C1 / 28 Com"}
          </text>
        </Frame>
      );
    }
    if (chapterId === "beone-bridge" || chapterId === "leaders" || chapterId === "cxo-stress") {
      return (
        <Frame>
          <rect x="14" y="18" width="138" height="52" rx="8" fill={paper} stroke={green} strokeWidth="2" />
          <text x="83" y="38" textAnchor="middle" fill={ink} fontSize="10" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            {zh ? "百济 Q3 美单季" : "BeOne Q3 US"}
          </text>
          <text x="83" y="56" textAnchor="middle" fill={green} fontSize="11.5" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            {zh ? "首破 $10亿" : ">$1B Brukinsa"}
          </text>
          <rect x="168" y="18" width="138" height="52" rx="8" fill={paper} stroke={copper} strokeWidth="2" />
          <text x="237" y="38" textAnchor="middle" fill={ink} fontSize="10" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            {zh ? "CXO 地缘窗口" : "OMB List Cutoff"}
          </text>
          <text x="237" y="56" textAnchor="middle" fill={copper} fontSize="11" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            {zh ? "2026-12-18" : "Dec 18, 2026"}
          </text>
        </Frame>
      );
    }
    return (
      <Frame>
        <rect x="14" y="20" width="144" height="48" rx="8" fill={green} />
        <text x="86" y="40" textAnchor="middle" fill={paper} fontSize="10" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
          {zh ? "超级牛股门槛" : "10× Gate"}
        </text>
        <text x="86" y="57" textAnchor="middle" fill={paper} fontSize="11" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
          {zh ? "峰值≥$50亿 · 自留≥50%" : "Peak≥$5B · Keep≥50%"}
        </text>
        <rect x="170" y="20" width="136" height="48" rx="8" fill={paper} stroke={copper} strokeWidth="2" />
        <text x="238" y="40" textAnchor="middle" fill={copper} fontSize="10" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
          {zh ? "基准估值标尺" : "Base Ruler"}
        </text>
        <text x="238" y="57" textAnchor="middle" fill={ink} fontSize="11" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
          {zh ? "恒生医疗 30–40×" : "HS Health 30–40×"}
        </text>
      </Frame>
    );
  }

  if (bookId === "catl") {
    const zh = locale === "zh";
    if (chapterId === "verdict" || chapterId === "segments" || chapterId === "quarterly") {
      return (
        <Frame>
          <rect x="14" y="18" width="88" height="52" rx="8" fill={green} />
          <text x="58" y="38" textAnchor="middle" fill={paper} fontSize="9.8" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            {zh ? "A 股 Forward PE" : "A-Share Fwd PE"}
          </text>
          <text x="58" y="56" textAnchor="middle" fill={paper} fontSize="11.5" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            11.1×
          </text>
          <rect x="116" y="18" width="88" height="52" rx="8" fill={paper} stroke={copper} strokeWidth="2" />
          <text x="160" y="38" textAnchor="middle" fill={ink} fontSize="9.8" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            {zh ? "境外毛利率" : "Overseas GM"}
          </text>
          <text x="160" y="56" textAnchor="middle" fill={copper} fontSize="11.5" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            29.97%
          </text>
          <rect x="218" y="18" width="88" height="52" rx="8" fill={paper} stroke={green} strokeWidth="2" />
          <text x="262" y="38" textAnchor="middle" fill={ink} fontSize="9.8" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            {zh ? "综合回报率" : "Total Yield"}
          </text>
          <text x="262" y="56" textAnchor="middle" fill={green} fontSize="11" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            6.5%–7.5%
          </text>
        </Frame>
      );
    }
    if (chapterId === "peers" || chapterId === "hegemony" || chapterId === "governance") {
      return (
        <Frame>
          <rect x="14" y="18" width="138" height="52" rx="8" fill={paper} stroke={green} strokeWidth="2" />
          <text x="83" y="38" textAnchor="middle" fill={ink} fontSize="10" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            {zh ? "全球动力市占率" : "Global EV Share"}
          </text>
          <text x="83" y="56" textAnchor="middle" fill={green} fontSize="11.5" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            38.4% (#1)
          </text>
          <rect x="168" y="18" width="138" height="52" rx="8" fill={paper} stroke={copper} strokeWidth="2" />
          <text x="237" y="38" textAnchor="middle" fill={ink} fontSize="10" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            {zh ? "A/H 同权套利" : "H vs A Premium"}
          </text>
          <text x="237" y="56" textAnchor="middle" fill={copper} fontSize="11.5" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            {zh ? "H 股溢价 +29%" : "H +29% · Buy A"}
          </text>
        </Frame>
      );
    }
    return (
      <Frame>
        <rect x="14" y="20" width="144" height="48" rx="8" fill={green} />
        <text x="86" y="40" textAnchor="middle" fill={paper} fontSize="10" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
          {zh ? "去重 SOTP 基准" : "Base SOTP"}
        </text>
        <text x="86" y="57" textAnchor="middle" fill={paper} fontSize="11" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
          {zh ? "¥293.73 (+42.7%)" : "¥293.73 (+42.7%)"}
        </text>
        <rect x="170" y="20" width="136" height="48" rx="8" fill={paper} stroke={copper} strokeWidth="2" />
        <text x="238" y="40" textAnchor="middle" fill={copper} fontSize="10" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
          {zh ? "保守超额净现金" : "Excess Net Cash"}
        </text>
        <text x="238" y="57" textAnchor="middle" fill={ink} fontSize="11" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
          {zh ? "¥826 亿 (扣质保)" : "¥82.6B (Net Prov)"}
        </text>
      </Frame>
    );
  }

  if (bookId === "wuxi") {
    const zh = locale === "zh";
    if (chapterId === "verdict" || chapterId === "segments" || chapterId === "profit-bridge") {
      return (
        <Frame>
          <rect x="14" y="18" width="88" height="52" rx="8" fill={green} />
          <text x="58" y="38" textAnchor="middle" fill={paper} fontSize="9.8" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            {zh ? "9M26 毛利率" : "9M26 GM"}
          </text>
          <text x="58" y="56" textAnchor="middle" fill={paper} fontSize="11.5" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            54.20%
          </text>
          <rect x="116" y="18" width="88" height="52" rx="8" fill={paper} stroke={copper} strokeWidth="2" />
          <text x="160" y="38" textAnchor="middle" fill={ink} fontSize="9.8" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            {zh ? "在手订单" : "Backlog"}
          </text>
          <text x="160" y="56" textAnchor="middle" fill={copper} fontSize="11" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            {zh ? "¥767.4 亿" : "¥76.7B"}
          </text>
          <rect x="218" y="18" width="88" height="52" rx="8" fill={paper} stroke={green} strokeWidth="2" />
          <text x="262" y="38" textAnchor="middle" fill={ink} fontSize="9.8" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            {zh ? "A 股罕见折价" : "A vs H Disc."}
          </text>
          <text x="262" y="56" textAnchor="middle" fill={green} fontSize="11" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            −8.04%
          </text>
        </Frame>
      );
    }
    if (chapterId === "peers" || chapterId === "peer-scatter" || chapterId === "funnel-glp1") {
      return (
        <Frame>
          <rect x="14" y="18" width="138" height="52" rx="8" fill={paper} stroke={green} strokeWidth="2" />
          <text x="83" y="38" textAnchor="middle" fill={ink} fontSize="10" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            {zh ? "TIDES 固相合成釜" : "TIDES SPPS"}
          </text>
          <text x="83" y="56" textAnchor="middle" fill={green} fontSize="11.5" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            {zh ? "13 万升 (#1)" : "130,000L (#1)"}
          </text>
          <rect x="168" y="18" width="138" height="52" rx="8" fill={paper} stroke={copper} strokeWidth="2" />
          <text x="237" y="38" textAnchor="middle" fill={ink} fontSize="10" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            {zh ? "小分子商业化" : "Commercial SM"}
          </text>
          <text x="237" y="56" textAnchor="middle" fill={copper} fontSize="11.5" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            {zh ? "103 个 (首破百)" : "103 Projects"}
          </text>
        </Frame>
      );
    }
    return (
      <Frame>
        <rect x="14" y="20" width="144" height="48" rx="8" fill={copper} />
        <text x="86" y="40" textAnchor="middle" fill={paper} fontSize="10" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
          {zh ? "OMB 终极靴子窗口" : "OMB Cutoff"}
        </text>
        <text x="86" y="57" textAnchor="middle" fill={paper} fontSize="11" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
          {zh ? "2026-12-18 (美 77%)" : "Dec 18 (77% US)"}
        </text>
        <rect x="170" y="20" width="136" height="48" rx="8" fill={paper} stroke={green} strokeWidth="2" />
        <text x="238" y="40" textAnchor="middle" fill={green} fontSize="10" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
          {zh ? "左侧黄金击球区" : "Left-Side Entry"}
        </text>
        <text x="238" y="57" textAnchor="middle" fill={ink} fontSize="11" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
          {zh ? "A 股 ≤¥125 (15×)" : "A ≤¥125 (15×)"}
        </text>
      </Frame>
    );
  }

  if (bookId === "luxshare") {
    const zh = locale === "zh";
    if (chapterId === "verdict" || chapterId === "segments" || chapterId === "profit-bridge") {
      return (
        <Frame>
          <rect x="14" y="18" width="88" height="52" rx="8" fill={green} />
          <text x="58" y="38" textAnchor="middle" fill={paper} fontSize="9.8" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            {zh ? "H 股折价率" : "H-Share Disc."}
          </text>
          <text x="58" y="56" textAnchor="middle" fill={paper} fontSize="11.5" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            −20.1%
          </text>
          <rect x="116" y="18" width="88" height="52" rx="8" fill={paper} stroke={copper} strokeWidth="2" />
          <text x="160" y="38" textAnchor="middle" fill={ink} fontSize="9.8" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            {zh ? "表外权益占比" : "Assoc. Share"}
          </text>
          <text x="160" y="56" textAnchor="middle" fill={copper} fontSize="11.5" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            30.2% NI
          </text>
          <rect x="218" y="18" width="88" height="52" rx="8" fill={paper} stroke={green} strokeWidth="2" />
          <text x="262" y="38" textAnchor="middle" fill={ink} fontSize="9.8" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            {zh ? "汽车/通讯增速" : "Auto / AI YoY"}
          </text>
          <text x="262" y="56" textAnchor="middle" fill={green} fontSize="10.5" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            +274% / +50%
          </text>
        </Frame>
      );
    }
    if (chapterId === "peers" || chapterId === "peer-scatter" || chapterId === "engines") {
      return (
        <Frame>
          <rect x="14" y="18" width="138" height="52" rx="8" fill={paper} stroke={green} strokeWidth="2" />
          <text x="83" y="38" textAnchor="middle" fill={ink} fontSize="10" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            {zh ? "鸿海母子倒挂" : "Hon Hai Neg. Stub"}
          </text>
          <text x="83" y="56" textAnchor="middle" fill={green} fontSize="10.2" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            {zh ? "−13.0% (富联89%利)" : "−13% · FII 89% NI"}
          </text>
          <rect x="168" y="18" width="138" height="52" rx="8" fill={paper} stroke={copper} strokeWidth="2" />
          <text x="237" y="38" textAnchor="middle" fill={ink} fontSize="10" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            {zh ? "莱尼 LCS 扭亏" : "Leoni Turnaround"}
          </text>
          <text x="237" y="56" textAnchor="middle" fill={copper} fontSize="10" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            {zh ? "−6.0亿 → +1.25亿HK" : "−HK$0.6B → +0.13B"}
          </text>
        </Frame>
      );
    }
    return (
      <Frame>
        <rect x="14" y="20" width="144" height="48" rx="8" fill={copper} />
        <text x="86" y="40" textAnchor="middle" fill={paper} fontSize="10" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
          {zh ? "现金短债比警报" : "Cash/Short Debt"}
        </text>
        <text x="86" y="57" textAnchor="middle" fill={paper} fontSize="10" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
          {zh ? "0.67× · Q4需260亿" : "0.67× · Q4 ≥¥26B"}
        </text>
        <rect x="170" y="20" width="136" height="48" rx="8" fill={paper} stroke={green} strokeWidth="2" />
        <text x="238" y="40" textAnchor="middle" fill={green} fontSize="10" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
          {zh ? "H 股基石解禁" : "H-Share Unlock"}
        </text>
        <text x="238" y="57" textAnchor="middle" fill={ink} fontSize="11" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
          {zh ? "2027-01-09 (15.4×)" : "Jan 9, 27 (15.4×)"}
        </text>
      </Frame>
    );
  }

  if (bookId === "baijiu") {
    const zh = locale === "zh";
    if (chapterId === "barbell" || chapterId === "landscape" || chapterId === "yield-scatter") {
      return (
        <Frame>
          <rect x="14" y="18" width="88" height="52" rx="8" fill={green} />
          <text x="58" y="38" textAnchor="middle" fill={paper} fontSize="9.8" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            {zh ? "10Y 国债收益率" : "10Y CGB Yield"}
          </text>
          <text x="58" y="56" textAnchor="middle" fill={paper} fontSize="11.5" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            1.58%
          </text>
          <rect x="116" y="18" width="88" height="52" rx="8" fill={paper} stroke={copper} strokeWidth="2" />
          <text x="160" y="38" textAnchor="middle" fill={ink} fontSize="9.8" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            {zh ? "龙头股息率" : "Leader Yield"}
          </text>
          <text x="160" y="56" textAnchor="middle" fill={copper} fontSize="11" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            3.6%–7.3%
          </text>
          <rect x="218" y="18" width="88" height="52" rx="8" fill={paper} stroke={green} strokeWidth="2" />
          <text x="262" y="38" textAnchor="middle" fill={ink} fontSize="9.8" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            {zh ? "黄金压舱三强" : "Golden Trio"}
          </text>
          <text x="262" y="56" textAnchor="middle" fill={green} fontSize="10.5" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            {zh ? "茅 / 汾 / 缘" : "MT / FJ / KL"}
          </text>
        </Frame>
      );
    }
    if (chapterId === "fenjiu-moat" || chapterId === "fenjiu-bridge" || chapterId === "traps") {
      return (
        <Frame>
          <rect x="14" y="18" width="138" height="52" rx="8" fill={paper} stroke={green} strokeWidth="2" />
          <text x="83" y="38" textAnchor="middle" fill={ink} fontSize="10" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            {zh ? "汾酒山西大本营 Q3" : "Fenjiu Shanxi Q3"}
          </text>
          <text x="83" y="56" textAnchor="middle" fill={green} fontSize="11.5" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            +14.44% YoY
          </text>
          <rect x="168" y="18" width="138" height="52" rx="8" fill={paper} stroke={copper} strokeWidth="2" />
          <text x="237" y="38" textAnchor="middle" fill={ink} fontSize="10" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            {zh ? "排雷红灯警示" : "Value Trap Alert"}
          </text>
          <text x="237" y="56" textAnchor="middle" fill={copper} fontSize="9.8" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            {zh ? "洋河−7.7亿 · 五−303亿" : "YH −0.77B · WL −30B"}
          </text>
        </Frame>
      );
    }
    return (
      <Frame>
        <rect x="14" y="20" width="144" height="48" rx="8" fill={green} />
        <text x="86" y="40" textAnchor="middle" fill={paper} fontSize="10" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
          {zh ? "山西汾酒基准估值" : "Fenjiu Base Target"}
        </text>
        <text x="86" y="57" textAnchor="middle" fill={paper} fontSize="10" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
          {zh ? "¥151.5 (16.5× / ≥65%)" : "¥151.5 (16.5× / ≥65%)"}
        </text>
        <rect x="170" y="20" width="136" height="48" rx="8" fill={paper} stroke={copper} strokeWidth="2" />
        <text x="238" y="40" textAnchor="middle" fill={copper} fontSize="10" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
          {zh ? "杠铃底仓配比" : "Barbell Mix"}
        </text>
        <text x="238" y="57" textAnchor="middle" fill={ink} fontSize="11" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
          {zh ? "茅50 / 汾35 / 缘15" : "50 / 35 / 15"}
        </text>
      </Frame>
    );
  }

  if (bookId === "amazon") {
    const zh = locale === "zh";
    if (chapterId === "verdict" || chapterId === "segments" || chapterId === "capex-valley") {
      return (
        <Frame>
          <rect x="14" y="18" width="88" height="52" rx="8" fill={green} />
          <text x="58" y="38" textAnchor="middle" fill={paper} fontSize="9.8" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            {zh ? "AWS Q3 增速" : "AWS Q3 YoY"}
          </text>
          <text x="58" y="56" textAnchor="middle" fill={paper} fontSize="11.2" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            +39.3% · 38.7%
          </text>
          <rect x="116" y="18" width="88" height="52" rx="8" fill={paper} stroke={copper} strokeWidth="2" />
          <text x="160" y="38" textAnchor="middle" fill={ink} fontSize="9.8" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            {zh ? "26 CapEx / RPO" : "26 CapEx / RPO"}
          </text>
          <text x="160" y="56" textAnchor="middle" fill={copper} fontSize="10.2" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            $220B / $578B
          </text>
          <rect x="218" y="18" width="88" height="52" rx="8" fill={paper} stroke={green} strokeWidth="2" />
          <text x="262" y="38" textAnchor="middle" fill={ink} fontSize="9.8" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            {zh ? "Anthropic 净值" : "Anthropic Net"}
          </text>
          <text x="262" y="56" textAnchor="middle" fill={green} fontSize="11" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            ~$230B
          </text>
        </Frame>
      );
    }
    if (chapterId === "peers" || chapterId === "flywheel" || chapterId === "anthropic-shadow") {
      return (
        <Frame>
          <rect x="14" y="18" width="138" height="52" rx="8" fill={paper} stroke={green} strokeWidth="2" />
          <text x="83" y="38" textAnchor="middle" fill={ink} fontSize="10" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            {zh ? "零售+广告 vs 沃尔玛" : "Retail EBIT vs WMT"}
          </text>
          <text x="83" y="56" textAnchor="middle" fill={green} fontSize="10.2" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            {zh ? "$10.3B (+33%) · 10×" : "$10.3B (+33%) · 10×"}
          </text>
          <rect x="168" y="18" width="138" height="52" rx="8" fill={paper} stroke={copper} strokeWidth="2" />
          <text x="237" y="38" textAnchor="middle" fill={ink} fontSize="10" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            {zh ? "纯金融净债 / 覆盖" : "Net Debt / Cover"}
          </text>
          <text x="237" y="56" textAnchor="middle" fill={copper} fontSize="10.2" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            {zh ? "$71.9B · 影子盖3.2×" : "$71.9B · 3.2× Cover"}
          </text>
        </Frame>
      );
    }
    return (
      <Frame>
        <rect x="14" y="20" width="144" height="48" rx="8" fill={green} />
        <text x="86" y="40" textAnchor="middle" fill={paper} fontSize="10" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
          {zh ? "去重 SOTP 基准目标" : "Base SOTP Target"}
        </text>
        <text x="86" y="57" textAnchor="middle" fill={paper} fontSize="10.5" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
          $312.26 (+22.3%)
        </text>
        <rect x="170" y="20" width="136" height="48" rx="8" fill={paper} stroke={copper} strokeWidth="2" />
        <text x="238" y="40" textAnchor="middle" fill={copper} fontSize="10" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
          {zh ? "可转债护盾 / FTC" : "Capped Call / FTC"}
        </text>
        <text x="238" y="57" textAnchor="middle" fill={ink} fontSize="10.2" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
          $524.96 · 27-03-29
        </text>
      </Frame>
    );
  }

  if (bookId === "amd") {
    const zh = locale === "zh";
    if (chapterId === "verdict" || chapterId === "pnl-sankey" || chapterId === "ramp-combo") {
      return (
        <Frame>
          <rect x="14" y="18" width="88" height="52" rx="8" fill={green} />
          <text x="58" y="38" textAnchor="middle" fill={paper} fontSize="9.8" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            {zh ? "Q4 营收指引" : "Q4 Rev Guide"}
          </text>
          <text x="58" y="56" textAnchor="middle" fill={paper} fontSize="10.8" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            $17.0B (+66%)
          </text>
          <rect x="116" y="18" width="88" height="52" rx="8" fill={paper} stroke={copper} strokeWidth="2" />
          <text x="160" y="38" textAnchor="middle" fill={ink} fontSize="9.8" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            {zh ? "绩效权证池" : "Warrant Pool"}
          </text>
          <text x="160" y="56" textAnchor="middle" fill={copper} fontSize="10.2" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            320M · 12 GW
          </text>
          <rect x="218" y="18" width="88" height="52" rx="8" fill={paper} stroke={green} strokeWidth="2" />
          <text x="262" y="38" textAnchor="middle" fill={ink} fontSize="9.8" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            {zh ? "全稀释 P/E" : "Post-Warrant"}
          </text>
          <text x="262" y="56" textAnchor="middle" fill={green} fontSize="10.5" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            29× / 33× SBC
          </text>
        </Frame>
      );
    }
    if (chapterId === "peer-scatter" || chapterId === "helios-vs-rubin" || chapterId === "warrant-bridge") {
      return (
        <Frame>
          <rect x="14" y="18" width="138" height="52" rx="8" fill={paper} stroke={green} strokeWidth="2" />
          <text x="83" y="38" textAnchor="middle" fill={ink} fontSize="10" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            {zh ? "MI455X vs Rubin" : "MI455X vs Rubin"}
          </text>
          <text x="83" y="56" textAnchor="middle" fill={green} fontSize="10.2" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            432GB vs 288GB (+50%)
          </text>
          <rect x="168" y="18" width="138" height="52" rx="8" fill={paper} stroke={copper} strokeWidth="2" />
          <text x="237" y="38" textAnchor="middle" fill={ink} fontSize="10" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            {zh ? "股本扩张阶梯" : "Dilution Ladder"}
          </text>
          <text x="237" y="56" textAnchor="middle" fill={copper} fontSize="10.2" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            {zh ? "16.6 → 19.95亿 (+20%)" : "1.66B → 1.995B (+20%)"}
          </text>
        </Frame>
      );
    }
    return (
      <Frame>
        <rect x="14" y="20" width="144" height="48" rx="8" fill={green} />
        <text x="86" y="40" textAnchor="middle" fill={paper} fontSize="10" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
          {zh ? "审慎底座 → 共识目标" : "Floor → Base Target"}
        </text>
        <text x="86" y="57" textAnchor="middle" fill={paper} fontSize="10.5" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
          $377 → $508.20
        </text>
        <rect x="170" y="20" width="136" height="48" rx="8" fill={paper} stroke={copper} strokeWidth="2" />
        <text x="238" y="40" textAnchor="middle" fill={copper} fontSize="10" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
          {zh ? "算力铁三角配比" : "AI Trio Allocation"}
        </text>
        <text x="238" y="57" textAnchor="middle" fill={ink} fontSize="10.5" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
          NVDA 50 / AVGO 25 / 25
        </text>
      </Frame>
    );
  }

  if (bookId === "cnooc") {
    const zh = locale === "zh";
    if (chapterId === "verdict" || chapterId === "segments" || chapterId === "quarterly-combo") {
      return (
        <Frame>
          <rect x="14" y="18" width="88" height="52" rx="8" fill={green} />
          <text x="58" y="38" textAnchor="middle" fill={paper} fontSize="9.8" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            {zh ? "H 股 $75 常态" : "H-Sh $75 Norm"}
          </text>
          <text x="58" y="56" textAnchor="middle" fill={paper} fontSize="10.8" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            6.57× · 6.85%
          </text>
          <rect x="116" y="18" width="88" height="52" rx="8" fill={paper} stroke={copper} strokeWidth="2" />
          <text x="160" y="38" textAnchor="middle" fill={ink} fontSize="9.8" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            {zh ? "A/H 溢价率" : "A/H Premium"}
          </text>
          <text x="160" y="56" textAnchor="middle" fill={copper} fontSize="11" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            +65.84%
          </text>
          <rect x="218" y="18" width="88" height="52" rx="8" fill={paper} stroke={green} strokeWidth="2" />
          <text x="262" y="38" textAnchor="middle" fill={ink} fontSize="9.8" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            {zh ? "9M 自由现金流" : "9M Free Cash"}
          </text>
          <text x="262" y="56" textAnchor="middle" fill={green} fontSize="10.8" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            {zh ? "¥1,097 亿" : "¥109.7B"}
          </text>
        </Frame>
      );
    }
    if (chapterId === "peer-scatter" || chapterId === "sensitivity-sheet" || chapterId === "aro-bridge") {
      return (
        <Frame>
          <rect x="14" y="18" width="138" height="52" rx="8" fill={paper} stroke={green} strokeWidth="2" />
          <text x="83" y="38" textAnchor="middle" fill={ink} fontSize="10" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            {zh ? "Post-ARO 真现金" : "Post-ARO Net Cash"}
          </text>
          <text x="83" y="56" textAnchor="middle" fill={green} fontSize="10.2" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            {zh ? "¥1,487亿 (扣1,210亿)" : "¥148.7B (ex ¥121B ARO)"}
          </text>
          <rect x="168" y="18" width="138" height="52" rx="8" fill={paper} stroke={copper} strokeWidth="2" />
          <text x="237" y="38" textAnchor="middle" fill={ink} fontSize="10" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            {zh ? "Q3 减值 1:1 穿透" : "Q3 Write-Down Match"}
          </text>
          <text x="237" y="56" textAnchor="middle" fill={copper} fontSize="9.8" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            {zh ? "72.43亿 vs 长投-72.54" : "¥7.24B vs Inv -7.25B"}
          </text>
        </Frame>
      );
    }
    return (
      <Frame>
        <rect x="14" y="20" width="144" height="48" rx="8" fill={green} />
        <text x="86" y="40" textAnchor="middle" fill={paper} fontSize="10" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
          {zh ? "H 股基准公允价值" : "H-Share Base SOTP"}
        </text>
        <text x="86" y="57" textAnchor="middle" fill={paper} fontSize="10.5" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
          HK$28.55 (+34.0%)
        </text>
        <rect x="170" y="20" width="136" height="48" rx="8" fill={paper} stroke={copper} strokeWidth="2" />
        <text x="238" y="40" textAnchor="middle" fill={copper} fontSize="10" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
          {zh ? "南向锁仓 / 派息底线" : "Connect / Payout"}
        </text>
        <text x="238" y="57" textAnchor="middle" fill={ink} fontSize="10.5" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
          {zh ? "流通60%+ · ≥45%" : "60%+ Float · ≥45%"}
        </text>
      </Frame>
    );
  }

  if (bookId === "nvda") {
    const zh = locale === "zh";
    if (chapterId === "verdict" || chapterId === "valuation") {
      return (
        <Frame>
          <rect x="14" y="18" width="88" height="52" rx="8" fill={green} />
          <text x="58" y="38" textAnchor="middle" fill={paper} fontSize="9.8" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            {zh ? "现价 / FY28E" : "Spot / FY28E"}
          </text>
          <text x="58" y="56" textAnchor="middle" fill={paper} fontSize="10.5" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            $132.8 · 9.6×
          </text>
          <rect x="116" y="18" width="88" height="52" rx="8" fill={paper} stroke={green} strokeWidth="2" />
          <text x="160" y="38" textAnchor="middle" fill={ink} fontSize="9.8" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            {zh ? "Base 目标价" : "Base Target"}
          </text>
          <text x="160" y="56" textAnchor="middle" fill={green} fontSize="10.5" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            $186.7 (+41%)
          </text>
          <rect x="218" y="18" width="88" height="52" rx="8" fill={paper} stroke={copper} strokeWidth="2" />
          <text x="262" y="38" textAnchor="middle" fill={ink} fontSize="9.8" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            {zh ? "Bear / Bull" : "Bear / Bull"}
          </text>
          <text x="262" y="56" textAnchor="middle" fill={copper} fontSize="10" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            $98 / $267
          </text>
        </Frame>
      );
    }
    if (chapterId === "pnl-sheet" || chapterId === "rubin-combo" || chapterId === "peer-scatter") {
      return (
        <Frame>
          <rect x="14" y="18" width="138" height="52" rx="8" fill={paper} stroke={green} strokeWidth="2" />
          <text x="83" y="38" textAnchor="middle" fill={ink} fontSize="10" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            {zh ? "Q3 营收 / 营利率" : "Q3 Rev / GAAP OPM"}
          </text>
          <text x="83" y="56" textAnchor="middle" fill={green} fontSize="10.2" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            $115.8B (+103%) · 66.9%
          </text>
          <rect x="168" y="18" width="138" height="52" rx="8" fill={paper} stroke={copper} strokeWidth="2" />
          <text x="237" y="38" textAnchor="middle" fill={ink} fontSize="10" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            {zh ? "Q4 指引 / 毛利谷底" : "Q4 Guide / GM Floor"}
          </text>
          <text x="237" y="56" textAnchor="middle" fill={copper} fontSize="10.2" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            $130B · GM 71.5%
          </text>
        </Frame>
      );
    }
    return (
      <Frame>
        <rect x="14" y="20" width="144" height="48" rx="8" fill={paper} stroke={copper} strokeWidth="2" />
        <text x="86" y="40" textAnchor="middle" fill={copper} fontSize="10" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
          {zh ? "表外承诺 + 信用担保" : "Off-BS Commit + Guar."}
        </text>
        <text x="86" y="57" textAnchor="middle" fill={ink} fontSize="10.5" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
          $518B + $118B
        </text>
        <rect x="170" y="20" width="136" height="48" rx="8" fill={green} />
        <text x="238" y="40" textAnchor="middle" fill={paper} fontSize="10" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
          {zh ? "10-Q 零重述 / 回购池" : "0 Restate / Buyback"}
        </text>
        <text x="238" y="57" textAnchor="middle" fill={paper} fontSize="10.5" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
          {zh ? "PwC 留任 · $227B" : "PwC Stays · $227B"}
        </text>
      </Frame>
    );
  }

  if (bookId === "tsmc") {
    const zh = locale === "zh";
    if (chapterId === "verdict" || chapterId === "peer-scatter" || chapterId === "valuation") {
      return (
        <Frame>
          <rect x="14" y="18" width="88" height="52" rx="8" fill={green} />
          <text x="58" y="38" textAnchor="middle" fill={paper} fontSize="9.8" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            {zh ? "毛利 / ROE" : "GM / ROE"}
          </text>
          <text x="58" y="56" textAnchor="middle" fill={paper} fontSize="10.5" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            66.4% · 41%
          </text>
          <rect x="116" y="18" width="88" height="52" rx="8" fill={paper} stroke={copper} strokeWidth="2" />
          <text x="160" y="38" textAnchor="middle" fill={ink} fontSize="9.8" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            {zh ? "FY27E 估值" : "FY27E P/E"}
          </text>
          <text x="160" y="56" textAnchor="middle" fill={copper} fontSize="10.8" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            14.6× (ADR)
          </text>
          <rect x="218" y="18" width="88" height="52" rx="8" fill={paper} stroke={green} strokeWidth="2" />
          <text x="262" y="38" textAnchor="middle" fill={ink} fontSize="9.8" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            {zh ? "Base 目标价" : "Base Target"}
          </text>
          <text x="262" y="56" textAnchor="middle" fill={green} fontSize="10.5" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            $425 (+27%)
          </text>
        </Frame>
      );
    }
    if (chapterId === "pnl-sankey" || chapterId === "node-stacked" || chapterId === "margin-bridge") {
      return (
        <Frame>
          <rect x="14" y="18" width="138" height="52" rx="8" fill={paper} stroke={green} strokeWidth="2" />
          <text x="83" y="38" textAnchor="middle" fill={ink} fontSize="10" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            {zh ? "Q3 营收 / N2 首季" : "Q3 Rev / N2 Debut"}
          </text>
          <text x="83" y="56" textAnchor="middle" fill={green} fontSize="10.2" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            NT$1.49T · N2 8% ($30k)
          </text>
          <rect x="168" y="18" width="138" height="52" rx="8" fill={paper} stroke={copper} strokeWidth="2" />
          <text x="237" y="38" textAnchor="middle" fill={ink} fontSize="10" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            {zh ? "海外稀释后常态毛利" : "Post-Fab Norm GM"}
          </text>
          <text x="237" y="56" textAnchor="middle" fill={copper} fontSize="10.2" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            66.4% → 64.5% (-3.5p)
          </text>
        </Frame>
      );
    }
    return (
      <Frame>
        <rect x="14" y="20" width="144" height="48" rx="8" fill={green} />
        <text x="86" y="40" textAnchor="middle" fill={paper} fontSize="10" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
          {zh ? "3 年累计自由现金流" : "3Y Cumulative FCF"}
        </text>
        <text x="86" y="57" textAnchor="middle" fill={paper} fontSize="10.5" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
          $208B+ (CapEx 35%)
        </text>
        <rect x="170" y="20" width="136" height="48" rx="8" fill={paper} stroke={copper} strokeWidth="2" />
        <text x="238" y="40" textAnchor="middle" fill={copper} fontSize="10" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
          {zh ? "ADR 溢价 / 外资持股" : "ADR Spread / Foreign"}
        </text>
        <text x="238" y="57" textAnchor="middle" fill={ink} fontSize="10.5" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
          +4.43% · 68% Low
        </text>
      </Frame>
    );
  }

  if (bookId === "tencent") {
    const zh = locale === "zh";
    if (chapterId === "verdict" || chapterId === "pnl-sheet" || chapterId === "fcf-bridge") {
      return (
        <Frame>
          <rect x="14" y="18" width="88" height="52" rx="8" fill={green} />
          <text x="58" y="38" textAnchor="middle" fill={paper} fontSize="9.8" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            {zh ? "核心隐含 P/E" : "Implied Core"}
          </text>
          <text x="58" y="56" textAnchor="middle" fill={paper} fontSize="10.8" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            8.5× (27E)
          </text>
          <rect x="116" y="18" width="88" height="52" rx="8" fill={paper} stroke={copper} strokeWidth="2" />
          <text x="160" y="38" textAnchor="middle" fill={ink} fontSize="9.8" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            {zh ? "剔AI核心营利" : "Ex-AI EBIT"}
          </text>
          <text x="160" y="56" textAnchor="middle" fill={copper} fontSize="10.2" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            {zh ? "¥833亿 (40.2%)" : "¥83.3B (40.2%)"}
          </text>
          <rect x="218" y="18" width="88" height="52" rx="8" fill={paper} stroke={green} strokeWidth="2" />
          <text x="262" y="38" textAnchor="middle" fill={ink} fontSize="9.8" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            {zh ? "真实 FCF" : "True FCF"}
          </text>
          <text x="262" y="56" textAnchor="middle" fill={green} fontSize="10.5" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            {zh ? "+¥169 亿" : "+¥16.9B"}
          </text>
        </Frame>
      );
    }
    if (chapterId === "capex-combo" || chapterId === "ai-vs-us" || chapterId === "prosus-flow") {
      return (
        <Frame>
          <rect x="14" y="18" width="138" height="52" rx="8" fill={paper} stroke={green} strokeWidth="2" />
          <text x="83" y="38" textAnchor="middle" fill={ink} fontSize="10" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            {zh ? "WorkBuddy / 腾讯云" : "WorkBuddy / Cloud"}
          </text>
          <text x="83" y="56" textAnchor="middle" fill={green} fontSize="10.2" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            {zh ? "$5亿 ARR · 云+35%" : "$500M ARR · +35%"}
          </text>
          <rect x="168" y="18" width="138" height="52" rx="8" fill={paper} stroke={copper} strokeWidth="2" />
          <text x="237" y="38" textAnchor="middle" fill={ink} fontSize="10" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            {zh ? "3Q 回购供给吸收比" : "Q3 Buyback Ratio"}
          </text>
          <text x="237" y="56" textAnchor="middle" fill={copper} fontSize="10.2" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            {zh ? "HK$70亿 (0.72×)" : "HK$7.0B (0.72×)"}
          </text>
        </Frame>
      );
    }
    return (
      <Frame>
        <rect x="14" y="20" width="144" height="48" rx="8" fill={green} />
        <text x="86" y="40" textAnchor="middle" fill={paper} fontSize="10" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
          {zh ? "去重 SOTP 基准目标" : "Base SOTP Target"}
        </text>
        <text x="86" y="57" textAnchor="middle" fill={paper} fontSize="10.5" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
          HK$526.2 (+51.6%)
        </text>
        <rect x="170" y="20" width="136" height="48" rx="8" fill={paper} stroke={copper} strokeWidth="2" />
        <text x="238" y="40" textAnchor="middle" fill={copper} fontSize="10" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
          {zh ? "微信生态 / 股权垫" : "WeChat / Stakes"}
        </text>
        <text x="238" y="57" textAnchor="middle" fill={ink} fontSize="10.2" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
          {zh ? "14.49亿 · ¥9,026亿" : "1.45B · ¥902.6B"}
        </text>
      </Frame>
    );
  }

  if (bookId === "zijin") {
    const zh = locale === "zh";
    if (chapterId === "verdict" || chapterId === "ah-compare") {
      return (
        <Frame>
          <rect x="14" y="18" width="88" height="52" rx="8" fill={green} />
          <text x="58" y="38" textAnchor="middle" fill={paper} fontSize="9.8" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            {zh ? "H 股折价" : "H Discount"}
          </text>
          <text x="58" y="56" textAnchor="middle" fill={paper} fontSize="10.2" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            HK$25.36 (-12%)
          </text>
          <rect x="116" y="18" width="88" height="52" rx="8" fill={paper} stroke={copper} strokeWidth="2" />
          <text x="160" y="38" textAnchor="middle" fill={ink} fontSize="9.8" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            {zh ? "02259 占市值" : "02259 Stake"}
          </text>
          <text x="160" y="56" textAnchor="middle" fill={copper} fontSize="10.8" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            39.1%
          </text>
          <rect x="218" y="18" width="88" height="52" rx="8" fill={paper} stroke={green} strokeWidth="2" />
          <text x="262" y="38" textAnchor="middle" fill={ink} fontSize="9.8" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            {zh ? "基准赔率" : "Risk / Reward"}
          </text>
          <text x="262" y="56" textAnchor="middle" fill={green} fontSize="10.5" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            4.4 : 1
          </text>
        </Frame>
      );
    }
    if (chapterId === "fcf-combo" || chapterId === "leakage-bridge" || chapterId === "segments-sankey") {
      return (
        <Frame>
          <rect x="14" y="18" width="138" height="52" rx="8" fill={paper} stroke={green} strokeWidth="2" />
          <text x="83" y="38" textAnchor="middle" fill={ink} fontSize="10" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            {zh ? "9M 有机自由现金流" : "9M Organic FCF"}
          </text>
          <text x="83" y="56" textAnchor="middle" fill={green} fontSize="10.2" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            {zh ? "+¥608.5亿 · 负债49.9%" : "+¥60.9B · Debt 49.9%"}
          </text>
          <rect x="168" y="18" width="138" height="52" rx="8" fill={paper} stroke={copper} strokeWidth="2" />
          <text x="237" y="38" textAnchor="middle" fill={ink} fontSize="10" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            {zh ? "少数股东损益分流" : "NCI Profit Leakage"}
          </text>
          <text x="237" y="56" textAnchor="middle" fill={copper} fontSize="10.2" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            21.75% (Q3 22.5%)
          </text>
        </Frame>
      );
    }
    return (
      <Frame>
        <rect x="14" y="20" width="144" height="48" rx="8" fill={green} />
        <text x="86" y="40" textAnchor="middle" fill={paper} fontSize="10" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
          {zh ? "H 股去重 SOTP 基准" : "H-Share Base SOTP"}
        </text>
        <text x="86" y="57" textAnchor="middle" fill={paper} fontSize="10.5" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
          HK$33.68 (+32.8%)
        </text>
        <rect x="170" y="20" width="136" height="48" rx="8" fill={paper} stroke={copper} strokeWidth="2" />
        <text x="238" y="40" textAnchor="middle" fill={copper} fontSize="10" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
          {zh ? "Bear 底线 / 派息承诺" : "Bear Floor / Payout"}
        </text>
        <text x="238" y="57" textAnchor="middle" fill={ink} fontSize="10.2" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
          HK$23.48 · ≥35%
        </text>
      </Frame>
    );
  }

  if (bookId === "vrt") {
    const zh = locale === "zh";
    if (chapterId === "verdict" || chapterId === "valuation") {
      return (
        <Frame>
          <rect x="14" y="18" width="88" height="52" rx="8" fill={green} />
          <text x="58" y="38" textAnchor="middle" fill={paper} fontSize="9.8" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            {zh ? "现价 / FY27E" : "Spot / FY27E"}
          </text>
          <text x="58" y="56" textAnchor="middle" fill={paper} fontSize="10.5" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            $185.03 · 19.6×
          </text>
          <rect x="116" y="18" width="88" height="52" rx="8" fill={paper} stroke={green} strokeWidth="2" />
          <text x="160" y="38" textAnchor="middle" fill={ink} fontSize="9.8" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            {zh ? "Base SOTP" : "Base SOTP"}
          </text>
          <text x="160" y="56" textAnchor="middle" fill={green} fontSize="10.5" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            $220.2 (+19%)
          </text>
          <rect x="218" y="18" width="88" height="52" rx="8" fill={paper} stroke={copper} strokeWidth="2" />
          <text x="262" y="38" textAnchor="middle" fill={ink} fontSize="9.8" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            {zh ? "Bear / Bull" : "Bear / Bull"}
          </text>
          <text x="262" y="56" textAnchor="middle" fill={copper} fontSize="10" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            $124 / $301
          </text>
        </Frame>
      );
    }
    return (
      <Frame>
        <rect x="14" y="18" width="138" height="52" rx="8" fill={paper} stroke={green} strokeWidth="2" />
        <text x="83" y="38" textAnchor="middle" fill={ink} fontSize="10" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
          {zh ? "Q3 营收 / 预收款" : "Q3 Rev / Deferred"}
        </text>
        <text x="83" y="56" textAnchor="middle" fill={green} fontSize="10.2" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
          $4.31B (+61%) · $4.12B
        </text>
        <rect x="168" y="18" width="138" height="52" rx="8" fill={paper} stroke={copper} strokeWidth="2" />
        <text x="237" y="38" textAnchor="middle" fill={ink} fontSize="10" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
          {zh ? "或有对价负债 PV" : "Earnout Liability"}
        </text>
        <text x="237" y="56" textAnchor="middle" fill={copper} fontSize="10.2" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
          {zh ? "$0.84B (净债 -$1.51B)" : "$0.84B (Net -$1.51B)"}
        </text>
      </Frame>
    );
  }

  if (bookId === "micron") {
    const zh = locale === "zh";
    if (chapterId === "verdict" || chapterId === "valuation") {
      return (
        <Frame>
          <rect x="14" y="18" width="88" height="52" rx="8" fill={green} />
          <text x="58" y="38" textAnchor="middle" fill={paper} fontSize="9.8" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            {zh ? "现价 / FY26 OPM" : "Spot / FY26 OPM"}
          </text>
          <text x="58" y="56" textAnchor="middle" fill={paper} fontSize="10.5" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            $739 · 74.6%
          </text>
          <rect x="116" y="18" width="88" height="52" rx="8" fill={paper} stroke={green} strokeWidth="2" />
          <text x="160" y="38" textAnchor="middle" fill={ink} fontSize="9.8" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            {zh ? "Base / 概率加权" : "Base / Weighted"}
          </text>
          <text x="160" y="56" textAnchor="middle" fill={green} fontSize="10.5" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            $780 / $799
          </text>
          <rect x="218" y="18" width="88" height="52" rx="8" fill={paper} stroke={copper} strokeWidth="2" />
          <text x="262" y="38" textAnchor="middle" fill={ink} fontSize="9.8" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            {zh ? "Bear / Bull" : "Bear / Bull"}
          </text>
          <text x="262" y="56" textAnchor="middle" fill={copper} fontSize="10" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            $406 / $1,232
          </text>
        </Frame>
      );
    }
    return (
      <Frame>
        <rect x="14" y="18" width="138" height="52" rx="8" fill={paper} stroke={green} strokeWidth="2" />
        <text x="83" y="38" textAnchor="middle" fill={ink} fontSize="10" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
          {zh ? "自由净现金 (扣 SCA)" : "Free Cash (ex-SCA)"}
        </text>
        <text x="83" y="56" textAnchor="middle" fill={green} fontSize="10.2" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
          $36.27B (ex $32B SCA)
        </text>
        <rect x="168" y="18" width="138" height="52" rx="8" fill={paper} stroke={copper} strokeWidth="2" />
        <text x="237" y="38" textAnchor="middle" fill={ink} fontSize="10" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
          {zh ? "FY27 CapEx / 折旧崖" : "FY27 CapEx / D&A"}
        </text>
        <text x="237" y="56" textAnchor="middle" fill={copper} fontSize="10.2" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
          $55-58B · $9.5→26B
        </text>
      </Frame>
    );
  }

  if (bookId === "broadcom") {
    const zh = locale === "zh";
    if (chapterId === "verdict" || chapterId === "valuation") {
      return (
        <Frame>
          <rect x="14" y="18" width="88" height="52" rx="8" fill={green} />
          <text x="58" y="38" textAnchor="middle" fill={paper} fontSize="9.8" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            {zh ? "现价 / FY27E AI" : "Spot / FY27E AI"}
          </text>
          <text x="58" y="56" textAnchor="middle" fill={paper} fontSize="10.5" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            $316 · $125B
          </text>
          <rect x="116" y="18" width="88" height="52" rx="8" fill={paper} stroke={green} strokeWidth="2" />
          <text x="160" y="38" textAnchor="middle" fill={ink} fontSize="9.8" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            {zh ? "SOTP / 概率加权" : "SOTP / Weighted"}
          </text>
          <text x="160" y="56" textAnchor="middle" fill={green} fontSize="10.5" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            $355.7 / $397.2
          </text>
          <rect x="218" y="18" width="88" height="52" rx="8" fill={paper} stroke={copper} strokeWidth="2" />
          <text x="262" y="38" textAnchor="middle" fill={ink} fontSize="9.8" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            {zh ? "Bear / Bull" : "Bear / Bull"}
          </text>
          <text x="262" y="56" textAnchor="middle" fill={copper} fontSize="10" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            $243 / $553.5
          </text>
        </Frame>
      );
    }
    return (
      <Frame>
        <rect x="14" y="18" width="138" height="52" rx="8" fill={paper} stroke={green} strokeWidth="2" />
        <text x="83" y="38" textAnchor="middle" fill={ink} fontSize="10" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
          {zh ? "Q4 AI / Q1 FY27E" : "Q4 AI / Q1 Guide"}
        </text>
        <text x="83" y="56" textAnchor="middle" fill={green} fontSize="10.2" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
          $22.3B (+245%) → $26B
        </text>
        <rect x="168" y="18" width="138" height="52" rx="8" fill={paper} stroke={copper} strokeWidth="2" />
        <text x="237" y="38" textAnchor="middle" fill={ink} fontSize="10" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
          {zh ? "Owner NI (扣 SBC)" : "Owner NI (ex-SBC)"}
        </text>
        <text x="237" y="56" textAnchor="middle" fill={copper} fontSize="10.2" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
          $50.9B ($10.31/sh)
        </text>
      </Frame>
    );
  }

  if (bookId === "jpm") {
    const zh = locale === "zh";
    if (chapterId === "verdict" || chapterId === "valuation") {
      return (
        <Frame>
          <rect x="14" y="18" width="88" height="52" rx="8" fill={green} />
          <text x="58" y="38" textAnchor="middle" fill={paper} fontSize="9.8" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            {zh ? "现价 / 黄金买区" : "Spot / Buy Zone"}
          </text>
          <text x="58" y="56" textAnchor="middle" fill={paper} fontSize="10.5" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            $312.7 · $240-265
          </text>
          <rect x="116" y="18" width="88" height="52" rx="8" fill={paper} stroke={green} strokeWidth="2" />
          <text x="160" y="38" textAnchor="middle" fill={ink} fontSize="9.8" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            {zh ? "Base / SOTP" : "Base / SOTP"}
          </text>
          <text x="160" y="56" textAnchor="middle" fill={green} fontSize="10.5" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            $330 / $332.9
          </text>
          <rect x="218" y="18" width="88" height="52" rx="8" fill={paper} stroke={copper} strokeWidth="2" />
          <text x="262" y="38" textAnchor="middle" fill={ink} fontSize="9.8" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            {zh ? "Bear / Bull" : "Bear / Bull"}
          </text>
          <text x="262" y="56" textAnchor="middle" fill={copper} fontSize="10" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            $220 / $390
          </text>
        </Frame>
      );
    }
    return (
      <Frame>
        <rect x="14" y="18" width="138" height="52" rx="8" fill={paper} stroke={green} strokeWidth="2" />
        <text x="83" y="38" textAnchor="middle" fill={ink} fontSize="10" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
          {zh ? "ROTCE / 存贷比 / CET1" : "ROTCE / LDR / CET1"}
        </text>
        <text x="83" y="56" textAnchor="middle" fill={green} fontSize="10.2" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
          21% · 57.0% · 13.9%
        </text>
        <rect x="168" y="18" width="138" height="52" rx="8" fill={paper} stroke={copper} strokeWidth="2" />
        <text x="237" y="38" textAnchor="middle" fill={ink} fontSize="10" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
          {zh ? "债市浮亏 / Q3 回购" : "AFS Loss / Buyback"}
        </text>
        <text x="237" y="56" textAnchor="middle" fill={copper} fontSize="10.2" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
          $38.9B · Cut to $664M
        </text>
      </Frame>
    );
  }

  if (bookId === "lilly") {
    const zh = locale === "zh";
    if (chapterId === "verdict" || chapterId === "valuation") {
      return (
        <Frame>
          <rect x="14" y="18" width="88" height="52" rx="8" fill={green} />
          <text x="58" y="38" textAnchor="middle" fill={paper} fontSize="9.8" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            {zh ? "现价 / SOTP 锚" : "Spot / SOTP"}
          </text>
          <text x="58" y="56" textAnchor="middle" fill={paper} fontSize="10.5" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            $1,375 · $1,395
          </text>
          <rect x="116" y="18" width="88" height="52" rx="8" fill={paper} stroke={green} strokeWidth="2" />
          <text x="160" y="38" textAnchor="middle" fill={ink} fontSize="9.8" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            {zh ? "Base / 加权目标" : "Base / Weighted"}
          </text>
          <text x="160" y="56" textAnchor="middle" fill={green} fontSize="10.5" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            $1,450 / $1,445
          </text>
          <rect x="218" y="18" width="88" height="52" rx="8" fill={paper} stroke={copper} strokeWidth="2" />
          <text x="262" y="38" textAnchor="middle" fill={ink} fontSize="9.8" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            {zh ? "Bear / Bull" : "Bear / Bull"}
          </text>
          <text x="262" y="56" textAnchor="middle" fill={copper} fontSize="10" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            $960 / $1,920
          </text>
        </Frame>
      );
    }
    return (
      <Frame>
        <rect x="14" y="18" width="138" height="52" rx="8" fill={paper} stroke={green} strokeWidth="2" />
        <text x="83" y="38" textAnchor="middle" fill={ink} fontSize="10" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
          {zh ? "Q3 营收 / 核心 OPM" : "Q3 Rev / Core OPM"}
        </text>
        <text x="83" y="56" textAnchor="middle" fill={green} fontSize="10.2" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
          $24.40B (+39%) · 54.2%
        </text>
        <rect x="168" y="18" width="138" height="52" rx="8" fill={paper} stroke={copper} strokeWidth="2" />
        <text x="237" y="38" textAnchor="middle" fill={ink} fontSize="10" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
          {zh ? "双靶年化 / 伏击区" : "Tirz Run / Ambush"}
        </text>
        <text x="237" y="56" textAnchor="middle" fill={copper} fontSize="10.2" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
          $64.3B · $1,180-1,250
        </text>
      </Frame>
    );
  }

  if (bookId === "alibaba") {
    const zh = locale === "zh";
    if (chapterId === "verdict" || chapterId === "valuation") {
      return (
        <Frame>
          <rect x="14" y="18" width="88" height="52" rx="8" fill={green} />
          <text x="58" y="38" textAnchor="middle" fill={paper} fontSize="9.8" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            {zh ? "现价 / 2.49B ADS" : "Spot / 2.49B ADS"}
          </text>
          <text x="58" y="56" textAnchor="middle" fill={paper} fontSize="10.5" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            $87.61 / HK$85.5
          </text>
          <rect x="116" y="18" width="88" height="52" rx="8" fill={paper} stroke={green} strokeWidth="2" />
          <text x="160" y="38" textAnchor="middle" fill={ink} fontSize="9.8" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            {zh ? "去重 SOTP Base" : "SOTP Base"}
          </text>
          <text x="160" y="56" textAnchor="middle" fill={green} fontSize="10.5" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            $132.0 (+50.7%)
          </text>
          <rect x="218" y="18" width="88" height="52" rx="8" fill={paper} stroke={copper} strokeWidth="2" />
          <text x="262" y="38" textAnchor="middle" fill={ink} fontSize="9.8" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            {zh ? "Bear / Bull" : "Bear / Bull"}
          </text>
          <text x="262" y="56" textAnchor="middle" fill={copper} fontSize="10" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            $70.6 / $199.9
          </text>
        </Frame>
      );
    }
    return (
      <Frame>
        <rect x="14" y="18" width="138" height="52" rx="8" fill={paper} stroke={green} strokeWidth="2" />
        <text x="83" y="38" textAnchor="middle" fill={ink} fontSize="10" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
          {zh ? "AI 云营收 / 外销增速" : "AI Cloud / Ext YoY"}
        </text>
        <text x="83" y="56" textAnchor="middle" fill={green} fontSize="10.2" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
          ¥60.97B (+53% / +64%)
        </text>
        <rect x="168" y="18" width="138" height="52" rx="8" fill={paper} stroke={copper} strokeWidth="2" />
        <text x="237" y="38" textAnchor="middle" fill={ink} fontSize="10" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
          {zh ? "1H 自由现金流 / EBITA" : "1H FCF / Adj EBITA"}
        </text>
        <text x="237" y="56" textAnchor="middle" fill={copper} fontSize="10.2" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
          -¥79.14B · ¥32.64B
        </text>
      </Frame>
    );
  }

  if (bookId === "shosha") {
    const zh = locale === "zh";
    if (chapterId === "verdict" || chapterId === "top-pick-scenarios") {
      return (
        <Frame>
          <rect x="14" y="18" width="88" height="52" rx="8" fill={green} />
          <text x="58" y="38" textAnchor="middle" fill={paper} fontSize="9.8" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            {zh ? "总市值 / 日元" : "Total Cap / FX"}
          </text>
          <text x="58" y="56" textAnchor="middle" fill={paper} fontSize="10.5" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            ¥63.5T · 161.0
          </text>
          <rect x="116" y="18" width="88" height="52" rx="8" fill={paper} stroke={green} strokeWidth="2" />
          <text x="160" y="38" textAnchor="middle" fill={ink} fontSize="9.8" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            {zh ? "首选丸红 Base" : "Marubeni Base"}
          </text>
          <text x="160" y="56" textAnchor="middle" fill={green} fontSize="10.5" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            ¥5,890 (+25.8%)
          </text>
          <rect x="218" y="18" width="88" height="52" rx="8" fill={paper} stroke={copper} strokeWidth="2" />
          <text x="262" y="38" textAnchor="middle" fill={ink} fontSize="9.8" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            {zh ? "三菱 TSY / ROE" : "8058 TSY / 8002"}
          </text>
          <text x="262" y="56" textAnchor="middle" fill={copper} fontSize="10" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            7.54% / 13.97%
          </text>
        </Frame>
      );
    }
    return (
      <Frame>
        <rect x="14" y="18" width="138" height="52" rx="8" fill={paper} stroke={green} strokeWidth="2" />
        <text x="83" y="38" textAnchor="middle" fill={ink} fontSize="10" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
          {zh ? "丸红 PE / 日元顺风" : "8002 PE / FX Cushion"}
        </text>
        <text x="83" y="56" textAnchor="middle" fill={green} fontSize="10.2" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
          12.05× · 161 vs 150
        </text>
        <rect x="168" y="18" width="138" height="52" rx="8" fill={paper} stroke={copper} strokeWidth="2" />
        <text x="237" y="38" textAnchor="middle" fill={ink} fontSize="10" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
          {zh ? "现金转换 / 杠杆红灯" : "Cash Conv / Net DER"}
        </text>
        <text x="237" y="56" textAnchor="middle" fill={copper} fontSize="10.2" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
          8001 44% · 8053 0.81×
        </text>
      </Frame>
    );
  }

  if (bookId === "roadmap2027") {
    const zh = locale === "zh";
    return (
      <Frame>
        <rect x="14" y="18" width="88" height="52" rx="8" fill={green} />
        <text x="58" y="38" textAnchor="middle" fill={paper} fontSize="9.8" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
          {zh ? "10Y 美债 / FOMC" : "10Y UST / FOMC"}
        </text>
        <text x="58" y="56" textAnchor="middle" fill={paper} fontSize="10.2" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
          4.96% · 4.00%
        </text>
        <rect x="116" y="18" width="88" height="52" rx="8" fill={paper} stroke={green} strokeWidth="2" />
        <text x="160" y="38" textAnchor="middle" fill={ink} fontSize="9.8" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
          {zh ? "均衡预期 / 股息" : "Balanced / Yield"}
        </text>
        <text x="160" y="56" textAnchor="middle" fill={green} fontSize="10.2" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
          +31.6% · 2.23%
        </text>
        <rect x="218" y="18" width="88" height="52" rx="8" fill={paper} stroke={copper} strokeWidth="2" />
        <text x="262" y="38" textAnchor="middle" fill={ink} fontSize="9.8" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
          {zh ? "天梯榜首 / 锐度" : "#1 Ladder / Aggr."}
        </text>
        <text x="262" y="56" textAnchor="middle" fill={copper} fontSize="10" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
          LLY 93.3 · +36%
        </text>
      </Frame>
    );
  }

  if (bookId === "us-h2") {
    const zh = locale === "zh";
    return (
      <Frame>
        <rect x="14" y="18" width="88" height="52" rx="8" fill={copper} />
        <text x="58" y="38" textAnchor="middle" fill={paper} fontSize="9.8" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
          {zh ? "QQQ / SOX 回撤" : "QQQ / SOX DD"}
        </text>
        <text x="58" y="56" textAnchor="middle" fill={paper} fontSize="10.2" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
          -19.8% / -37%
        </text>
        <rect x="116" y="18" width="88" height="52" rx="8" fill={paper} stroke={green} strokeWidth="2" />
        <text x="160" y="38" textAnchor="middle" fill={ink} fontSize="9.8" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
          {zh ? "SPX Base / PE" : "SPX Base / PE"}
        </text>
        <text x="160" y="56" textAnchor="middle" fill={green} fontSize="10.2" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
          7,800-8,300 · 17.5×
        </text>
        <rect x="218" y="18" width="88" height="52" rx="8" fill={paper} stroke={copper} strokeWidth="2" />
        <text x="262" y="38" textAnchor="middle" fill={ink} fontSize="9.8" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
          {zh ? "10Y 美债 / VIX" : "10Y UST / VIX"}
        </text>
        <text x="262" y="56" textAnchor="middle" fill={copper} fontSize="10.2" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
          5.01% · 21.83
        </text>
      </Frame>
    );
  }

  if (bookId === "meituan") {
    const zh = locale === "zh";
    if (chapterId === "verdict" || chapterId === "valuation") {
      return (
        <Frame>
          <rect x="14" y="18" width="88" height="52" rx="8" fill={green} />
          <text x="58" y="38" textAnchor="middle" fill={paper} fontSize="9.8" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            {zh ? "现价 / 核心 EV" : "Spot / Core EV"}
          </text>
          <text x="58" y="56" textAnchor="middle" fill={paper} fontSize="10.5" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            HK$67.8 · 9.9×
          </text>
          <rect x="116" y="18" width="88" height="52" rx="8" fill={paper} stroke={green} strokeWidth="2" />
          <text x="160" y="38" textAnchor="middle" fill={ink} fontSize="9.8" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            {zh ? "Base 目标价" : "Base Target"}
          </text>
          <text x="160" y="56" textAnchor="middle" fill={green} fontSize="10.5" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            HK$99.1 (+46%)
          </text>
          <rect x="218" y="18" width="88" height="52" rx="8" fill={paper} stroke={copper} strokeWidth="2" />
          <text x="262" y="38" textAnchor="middle" fill={ink} fontSize="9.8" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            {zh ? "Bear / Bull" : "Bear / Bull"}
          </text>
          <text x="262" y="56" textAnchor="middle" fill={copper} fontSize="10" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            HK$47.5 / HK$147.7
          </text>
        </Frame>
      );
    }
    return (
      <Frame>
        <rect x="14" y="18" width="138" height="52" rx="8" fill={paper} stroke={green} strokeWidth="2" />
        <text x="83" y="38" textAnchor="middle" fill={ink} fontSize="10" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
          {zh ? "3Q26 纯主业 OP / 现金" : "3Q Pure OP / Cash"}
        </text>
        <text x="83" y="56" textAnchor="middle" fill={green} fontSize="10.2" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
          -¥371M · ¥39.22B
        </text>
        <rect x="168" y="18" width="138" height="52" rx="8" fill={paper} stroke={copper} strokeWidth="2" />
        <text x="237" y="38" textAnchor="middle" fill={ink} fontSize="10" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
          {zh ? "公允浮盈 / 科技股权" : "FV Gain / Tech Stakes"}
        </text>
        <text x="237" y="56" textAnchor="middle" fill={copper} fontSize="10.2" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
          ¥3.11B · ¥31.0B
        </text>
      </Frame>
    );
  }

  if (bookId === "apple") {
    const zh = locale === "zh";
    if (chapterId === "verdict" || chapterId === "valuation") {
      return (
        <Frame>
          <rect x="14" y="18" width="88" height="52" rx="8" fill={green} />
          <text x="58" y="38" textAnchor="middle" fill={paper} fontSize="9.8" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            {zh ? "现价 / TTM PE" : "Spot / TTM PE"}
          </text>
          <text x="58" y="56" textAnchor="middle" fill={paper} fontSize="9.8" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            $338.65 / 37.7×
          </text>
          <rect x="116" y="18" width="88" height="52" rx="8" fill={paper} stroke={green} strokeWidth="2" />
          <text x="160" y="38" textAnchor="middle" fill={ink} fontSize="9.8" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            {zh ? "Base 目标价" : "Base Target"}
          </text>
          <text x="160" y="56" textAnchor="middle" fill={green} fontSize="10.5" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            $318 (-6.1%)
          </text>
          <rect x="218" y="18" width="88" height="52" rx="8" fill={paper} stroke={copper} strokeWidth="2" />
          <text x="262" y="38" textAnchor="middle" fill={ink} fontSize="9.8" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            {zh ? "Bear / Bull" : "Bear / Bull"}
          </text>
          <text x="262" y="56" textAnchor="middle" fill={copper} fontSize="10" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
            $245 / $410
          </text>
        </Frame>
      );
    }
    return (
      <Frame>
        <rect x="14" y="18" width="138" height="52" rx="8" fill={paper} stroke={green} strokeWidth="2" />
        <text x="83" y="38" textAnchor="middle" fill={ink} fontSize="10" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
          {zh ? "FY26 营收 / 毛利率" : "FY26 Rev / GM"}
        </text>
        <text x="83" y="56" textAnchor="middle" fill={green} fontSize="10.2" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
          $478.8B · 48.8%
        </text>
        <rect x="168" y="18" width="138" height="52" rx="8" fill={paper} stroke={copper} strokeWidth="2" />
        <text x="237" y="38" textAnchor="middle" fill={ink} fontSize="10" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
          {zh ? "服务毛利 / 净现金" : "Services GM / Net Cash"}
        </text>
        <text x="237" y="56" textAnchor="middle" fill={copper} fontSize="10.2" fontFamily="ui-sans-serif, system-ui" fontWeight="700">
          76.2% · +$56.8B
        </text>
      </Frame>
    );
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
