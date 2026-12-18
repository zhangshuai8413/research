const ink = "var(--ink)";
const green = "var(--accent)";
const copper = "var(--copper)";
const paper = "var(--paper-alt)";
const line = "var(--line-strong)";

function Frame({ children }: { children: React.ReactNode }) {
  return (
    <svg className="cover" viewBox="0 0 88 104" aria-hidden="true">
      <rect x="1" y="1" width="86" height="102" rx="8" fill={paper} stroke={line} />
      <rect x="1" y="1" width="7" height="102" rx="3" fill={green} />
      {children}
    </svg>
  );
}

function Bars({
  items,
}: {
  items: Array<{ h: number; color: string }>;
}) {
  const gap = 10;
  const width = 12;
  const start = 24;
  return (
    <>
      {items.map((item, index) => (
        <rect
          key={index}
          x={start + index * (width + gap)}
          y={86 - item.h}
          width={width}
          height={item.h}
          rx="2"
          fill={item.color}
        />
      ))}
    </>
  );
}

export function BookCover({ id }: { id: string }) {
  if (id === "mining") {
    return (
      <Frame>
        <Bars items={[{ h: 46, color: copper }, { h: 32, color: green }]} />
      </Frame>
    );
  }
  if (id === "metals") {
    return (
      <Frame>
        <circle cx="34" cy="38" r="10" fill={copper} />
        <circle cx="58" cy="46" r="7" fill={green} />
        <circle cx="40" cy="66" r="5" fill={ink} />
        <circle cx="62" cy="70" r="8" fill="none" stroke={copper} strokeWidth="2" />
      </Frame>
    );
  }
  if (id === "pharma") {
    return (
      <Frame>
        <circle cx="36" cy="58" r="14" fill={green} />
        <circle cx="60" cy="42" r="22" fill={copper} opacity="0.9" />
      </Frame>
    );
  }
  if (id === "solar") {
    return (
      <Frame>
        <circle cx="44" cy="34" r="12" fill="none" stroke={copper} strokeWidth="2" />
        {[0, 45, 90, 135].map((deg) => {
          const rad = (deg * Math.PI) / 180;
          const x1 = 44 + Math.cos(rad) * 16;
          const y1 = 34 + Math.sin(rad) * 16;
          const x2 = 44 + Math.cos(rad) * 22;
          const y2 = 34 + Math.sin(rad) * 22;
          return <line key={deg} x1={x1} y1={y1} x2={x2} y2={y2} stroke={copper} strokeWidth="2" />;
        })}
        <rect x="28" y="68" width="28" height="8" rx="2" fill={green} />
        <rect x="28" y="80" width="12" height="8" rx="2" fill={copper} />
      </Frame>
    );
  }
  if (id === "robots") {
    return (
      <Frame>
        <rect x="26" y="34" width="14" height="18" rx="3" fill={green} />
        <circle cx="33" cy="28" r="5" fill={green} />
        <rect x="50" y="46" width="12" height="14" rx="2" fill={copper} />
        <circle cx="56" cy="41" r="4" fill={copper} />
        <line x1="22" y1="82" x2="70" y2="82" stroke={line} strokeWidth="2" />
      </Frame>
    );
  }
  if (id === "semiconductor") {
    return (
      <Frame>
        <rect x="24" y="28" width="40" height="10" rx="2" fill={green} />
        <rect x="30" y="44" width="28" height="10" rx="2" fill={copper} />
        <rect x="36" y="60" width="16" height="10" rx="2" fill={ink} />
        <rect x="40" y="76" width="8" height="10" rx="2" fill={green} />
      </Frame>
    );
  }
  if (id === "moutai") {
    return (
      <Frame>
        <rect x="34" y="28" width="28" height="52" rx="10" fill="none" stroke={copper} strokeWidth="3" />
        <rect x="42" y="36" width="12" height="28" rx="4" fill={green} />
        <circle cx="48" cy="24" r="4" fill={copper} />
      </Frame>
    );
  }
  if (id === "hog") {
    return (
      <Frame>
        <ellipse cx="48" cy="58" rx="22" ry="14" fill={copper} opacity="0.85" />
        <circle cx="34" cy="52" r="8" fill={green} />
        <circle cx="28" cy="48" r="3" fill={ink} />
      </Frame>
    );
  }
  if (id === "meituan") {
    return (
      <Frame>
        <circle cx="30" cy="70" r="8" fill={green} />
        <circle cx="48" cy="58" r="11" fill={copper} />
        <circle cx="66" cy="44" r="14" fill={ink} opacity="0.85" />
      </Frame>
    );
  }
  if (id === "midea") {
    return (
      <Frame>
        <rect x="28" y="34" width="40" height="36" rx="6" fill="none" stroke={green} strokeWidth="2" />
        <path d="M34 52 Q48 34 62 52" fill="none" stroke={copper} strokeWidth="3" />
        <circle cx="48" cy="52" r="3" fill={ink} />
      </Frame>
    );
  }
  if (id === "anthropic") {
    return (
      <Frame>
        <path d="M26 76 L44 26 L52 26 L34 76 Z" fill={green} />
        <path d="M46 26 L54 26 L70 76 L62 76 Z" fill={copper} />
        <rect x="34" y="56" width="26" height="5" rx="2" fill={ink} />
        <circle cx="48" cy="20" r="3.5" fill={copper} />
        <circle cx="28" cy="84" r="3" fill={green} />
        <circle cx="66" cy="84" r="3" fill={ink} />
      </Frame>
    );
  }
  if (id === "spacex-tesla") {
    return (
      <Frame>
        <ellipse cx="48" cy="54" rx="26" ry="12" transform="rotate(-24 48 54)" fill="none" stroke={copper} strokeWidth="2.5" />
        <circle cx="40" cy="58" r="11" fill={green} opacity="0.92" />
        <circle cx="58" cy="48" r="9" fill={copper} opacity="0.92" />
        <path d="M48 20 L54 34 L48 31 L42 34 Z" fill={ink} />
        <line x1="48" y1="31" x2="48" y2="82" stroke={ink} strokeWidth="1.8" strokeDasharray="3 3" />
      </Frame>
    );
  }
  if (id === "google") {
    return (
      <Frame>
        <path
          d="M 62 39 A 18 18 0 1 0 66 54 L 50 54"
          fill="none"
          stroke={green}
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <rect x="28" y="76" width="10" height="8" rx="2" fill={copper} />
        <rect x="42" y="72" width="10" height="12" rx="2" fill={green} />
        <rect x="56" y="66" width="10" height="18" rx="2" fill={ink} />
      </Frame>
    );
  }
  if (id === "berkshire") {
    return (
      <Frame>
        <polygon points="48,20 22,36 74,36" fill={green} />
        <rect x="24" y="36" width="48" height="4" rx="1" fill={ink} />
        <rect x="28" y="43" width="8" height="33" rx="1.5" fill={green} />
        <rect x="44" y="43" width="8" height="33" rx="1.5" fill={copper} />
        <rect x="60" y="43" width="8" height="33" rx="1.5" fill={ink} />
        <rect x="22" y="78" width="52" height="5" rx="1.5" fill={ink} />
      </Frame>
    );
  }
  if (id === "intel") {
    return (
      <Frame>
        <rect x="26" y="28" width="44" height="44" rx="6" fill={green} />
        <rect x="35" y="37" width="26" height="26" rx="3" fill={paper} />
        <rect x="41" y="43" width="14" height="14" rx="2" fill={copper} />
        {[34, 44, 54, 62].map((pos) => (
          <g key={pos} stroke={ink} strokeWidth="2.5" strokeLinecap="round">
            <line x1={pos} y1="20" x2={pos} y2="27" />
            <line x1={pos} y1="73" x2={pos} y2="80" />
            <line x1="18" y1={pos} x2="25" y2={pos} />
            <line x1="71" y1={pos} x2="78" y2={pos} />
          </g>
        ))}
      </Frame>
    );
  }
  if (id === "catl") {
    return (
      <Frame>
        <rect x="40" y="20" width="16" height="6" rx="2" fill={ink} />
        <rect x="26" y="26" width="44" height="56" rx="6" fill="none" stroke={green} strokeWidth="3" />
        <rect x="33" y="34" width="30" height="10" rx="2" fill={copper} />
        <rect x="33" y="49" width="30" height="10" rx="2" fill={green} />
        <rect x="33" y="64" width="30" height="10" rx="2" fill={green} opacity="0.65" />
      </Frame>
    );
  }
  if (id === "wuxi") {
    return (
      <Frame>
        <polygon points="48,22 66,32 66,52 48,62 30,52 30,32" fill="none" stroke={green} strokeWidth="3" />
        <circle cx="48" cy="42" r="7" fill={copper} />
        <line x1="48" y1="62" x2="48" y2="76" stroke={ink} strokeWidth="2.5" />
        <circle cx="34" cy="76" r="4.5" fill={green} />
        <circle cx="48" cy="79" r="4.5" fill={ink} />
        <circle cx="62" cy="76" r="4.5" fill={copper} />
        <line x1="38" y1="76" x2="58" y2="76" stroke={line} strokeWidth="2" />
      </Frame>
    );
  }
  if (id === "luxshare") {
    return (
      <Frame>
        <rect x="24" y="28" width="16" height="48" rx="4" fill={green} />
        <rect x="56" y="28" width="16" height="48" rx="4" fill={copper} />
        <line x1="40" y1="38" x2="56" y2="38" stroke={ink} strokeWidth="3" strokeLinecap="round" />
        <line x1="40" y1="52" x2="56" y2="52" stroke={ink} strokeWidth="3" strokeLinecap="round" />
        <line x1="40" y1="66" x2="56" y2="66" stroke={ink} strokeWidth="3" strokeLinecap="round" />
        <circle cx="32" cy="52" r="3" fill={paper} />
        <circle cx="64" cy="52" r="3" fill={paper} />
      </Frame>
    );
  }
  if (id === "baijiu") {
    return (
      <Frame>
        <path d="M36 22 H60 L54 44 C54 52 42 52 42 44 Z" fill={copper} opacity="0.9" />
        <line x1="48" y1="50" x2="48" y2="74" stroke={ink} strokeWidth="3" />
        <rect x="34" y="74" width="28" height="5" rx="2" fill={green} />
        <circle cx="48" cy="34" r="4" fill={paper} />
      </Frame>
    );
  }
  if (id === "amazon") {
    return (
      <Frame>
        <rect x="24" y="24" width="14" height="24" rx="3" fill={green} />
        <rect x="41" y="18" width="14" height="30" rx="3" fill={copper} />
        <rect x="58" y="28" width="14" height="20" rx="3" fill={ink} />
        <path d="M24 62 Q48 78 72 60" fill="none" stroke={copper} strokeWidth="3.5" strokeLinecap="round" />
        <path d="M66 57 L73 60 L69 67" fill="none" stroke={copper} strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
        <line x1="26" y1="80" x2="70" y2="80" stroke={line} strokeWidth="2" strokeDasharray="3 3" />
      </Frame>
    );
  }
  if (id === "amd") {
    return (
      <Frame>
        <polygon points="24,24 72,24 58,38 38,38" fill={green} />
        <polygon points="72,24 72,72 58,58 58,38" fill={copper} />
        <rect x="24" y="54" width="18" height="18" rx="2" fill={ink} />
        <rect x="38" y="38" width="16" height="16" rx="2" fill="none" stroke={green} strokeWidth="2.2" />
        <line x1="24" y1="80" x2="72" y2="80" stroke={line} strokeWidth="2" />
      </Frame>
    );
  }
  if (id === "cnooc") {
    return (
      <Frame>
        <polygon points="48,18 38,44 58,44" fill="none" stroke={copper} strokeWidth="2.5" strokeLinejoin="round" />
        <rect x="26" y="44" width="44" height="8" rx="2" fill={ink} />
        <line x1="34" y1="52" x2="34" y2="70" stroke={green} strokeWidth="3" />
        <line x1="62" y1="52" x2="62" y2="70" stroke={green} strokeWidth="3" />
        <path d="M20 72 Q34 66 48 72 T76 72" fill="none" stroke={green} strokeWidth="2.5" strokeLinecap="round" />
        <path d="M22 81 Q35 76 48 81 T74 81" fill="none" stroke={copper} strokeWidth="2" strokeLinecap="round" />
      </Frame>
    );
  }
  if (id === "nvda") {
    return (
      <Frame>
        <rect x="24" y="24" width="48" height="48" rx="6" fill="none" stroke={green} strokeWidth="2.5" />
        <rect x="33" y="33" width="30" height="30" rx="4" fill={green} />
        <path d="M39 48 Q48 39 57 48 Q48 57 39 48 Z" fill={paper} />
        <circle cx="48" cy="48" r="3.5" fill={copper} />
        <line x1="34" y1="18" x2="34" y2="24" stroke={copper} strokeWidth="2.2" />
        <line x1="48" y1="18" x2="48" y2="24" stroke={copper} strokeWidth="2.2" />
        <line x1="62" y1="18" x2="62" y2="24" stroke={copper} strokeWidth="2.2" />
        <line x1="34" y1="72" x2="34" y2="80" stroke={ink} strokeWidth="2.2" />
        <line x1="48" y1="72" x2="48" y2="80" stroke={ink} strokeWidth="2.2" />
        <line x1="62" y1="72" x2="62" y2="80" stroke={ink} strokeWidth="2.2" />
      </Frame>
    );
  }
  if (id === "tsmc") {
    return (
      <Frame>
        <circle cx="48" cy="48" r="24" fill="none" stroke={copper} strokeWidth="2.5" />
        <circle cx="48" cy="48" r="15" fill="none" stroke={green} strokeWidth="2" />
        <line x1="32" y1="36" x2="64" y2="36" stroke={line} strokeWidth="1.5" />
        <line x1="28" y1="48" x2="68" y2="48" stroke={line} strokeWidth="1.5" />
        <line x1="32" y1="60" x2="64" y2="60" stroke={line} strokeWidth="1.5" />
        <line x1="40" y1="28" x2="40" y2="68" stroke={line} strokeWidth="1.5" />
        <line x1="56" y1="28" x2="56" y2="68" stroke={line} strokeWidth="1.5" />
        <rect x="43" y="43" width="10" height="10" rx="2" fill={green} />
        <line x1="26" y1="80" x2="70" y2="80" stroke={ink} strokeWidth="2" />
      </Frame>
    );
  }
  if (id === "tencent") {
    return (
      <Frame>
        <circle cx="40" cy="46" r="16" fill={green} />
        <circle cx="58" cy="58" r="12" fill={copper} opacity="0.92" />
        <circle cx="35" cy="44" r="2.2" fill={paper} />
        <circle cx="45" cy="44" r="2.2" fill={paper} />
        <circle cx="55" cy="57" r="1.8" fill={paper} />
        <circle cx="62" cy="57" r="1.8" fill={paper} />
        <path d="M26 78 H70" stroke={ink} strokeWidth="2" strokeDasharray="3 3" />
      </Frame>
    );
  }
  if (id === "zijin") {
    return (
      <Frame>
        <polygon points="48,20 70,56 26,56" fill="none" stroke={copper} strokeWidth="2.5" strokeLinejoin="round" />
        <polygon points="48,30 62,54 34,54" fill={copper} opacity="0.88" />
        <rect x="26" y="62" width="18" height="10" rx="2" fill={green} />
        <rect x="48" y="62" width="22" height="10" rx="2" fill={ink} />
        <line x1="24" y1="80" x2="72" y2="80" stroke={line} strokeWidth="2" />
      </Frame>
    );
  }
  if (id === "vrt") {
    return (
      <Frame>
        <rect x="24" y="22" width="18" height="58" rx="3" fill={green} />
        <rect x="48" y="22" width="22" height="24" rx="3" fill={copper} />
        <rect x="48" y="52" width="22" height="28" rx="3" fill={ink} />
        <path d="M29 36 L37 36 L32 48 L38 48 L29 64" fill="none" stroke={paper} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      </Frame>
    );
  }
  if (id === "micron") {
    return (
      <Frame>
        <rect x="24" y="24" width="48" height="14" rx="3" fill={green} />
        <rect x="24" y="42" width="48" height="14" rx="3" fill={copper} />
        <rect x="24" y="60" width="48" height="14" rx="3" fill={ink} />
        <line x1="36" y1="24" x2="36" y2="74" stroke={paper} strokeWidth="1.8" />
        <line x1="60" y1="24" x2="60" y2="74" stroke={paper} strokeWidth="1.8" />
      </Frame>
    );
  }
  if (id === "broadcom") {
    return (
      <Frame>
        <circle cx="48" cy="52" r="24" fill="none" stroke={green} strokeWidth="3" />
        <path d="M28 52 Q38 34 48 52 T68 52" fill="none" stroke={copper} strokeWidth="3" strokeLinecap="round" />
        <circle cx="48" cy="52" r="4" fill={ink} />
      </Frame>
    );
  }
  if (id === "jpm") {
    return (
      <Frame>
        <polygon points="48,20 72,34 24,34" fill={ink} />
        <rect x="26" y="38" width="8" height="32" rx="1.5" fill={green} />
        <rect x="44" y="38" width="8" height="32" rx="1.5" fill={copper} />
        <rect x="62" y="38" width="8" height="32" rx="1.5" fill={green} />
        <rect x="22" y="74" width="52" height="6" rx="1.5" fill={ink} />
      </Frame>
    );
  }
  if (id === "lilly") {
    return (
      <Frame>
        <circle cx="40" cy="44" r="14" fill="none" stroke={green} strokeWidth="3" />
        <circle cx="56" cy="56" r="14" fill="none" stroke={copper} strokeWidth="3" />
        <circle cx="48" cy="50" r="4" fill={ink} />
        <path d="M24 78 H72" stroke={line} strokeWidth="2" />
      </Frame>
    );
  }
  if (id === "alibaba") {
    return (
      <Frame>
        <path d="M26 68 Q48 22 70 68" fill="none" stroke={copper} strokeWidth="3.5" strokeLinecap="round" />
        <rect x="34" y="48" width="28" height="18" rx="4" fill={green} />
        <circle cx="48" cy="30" r="4" fill={ink} />
      </Frame>
    );
  }
  if (id === "shosha") {
    return (
      <Frame>
        {[0, 1, 2, 3, 4].map((i) => (
          <rect key={i} x={22 + i * 11} y={32 + (i % 2) * 10} width="8" height={42 - (i % 2) * 10} rx="2" fill={i === 0 ? copper : green} />
        ))}
        <line x1="20" y1="80" x2="74" y2="80" stroke={ink} strokeWidth="2" />
      </Frame>
    );
  }
  if (id === "roadmap2027") {
    return (
      <Frame>
        <rect x="24" y="66" width="10" height="16" rx="2" fill={ink} />
        <rect x="36" y="54" width="10" height="28" rx="2" fill={copper} />
        <rect x="48" y="42" width="10" height="40" rx="2" fill={green} />
        <rect x="60" y="28" width="10" height="54" rx="2" fill={green} />
        <path d="M24 24 L48 30 L70 18" fill="none" stroke={copper} strokeWidth="2.5" strokeLinecap="round" />
      </Frame>
    );
  }
  if (id === "us-h2") {
    return (
      <Frame>
        <path d="M22 30 L38 66 L52 54 L70 36" fill="none" stroke={copper} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="38" cy="66" r="4" fill={ink} />
        <circle cx="70" cy="36" r="4" fill={green} />
        <line x1="22" y1="78" x2="72" y2="78" stroke={line} strokeWidth="2" strokeDasharray="3 3" />
      </Frame>
    );
  }
  if (id === "apple") {
    return (
      <Frame>
        <circle cx="48" cy="58" r="24" fill="none" stroke={ink} strokeWidth="2.5" />
        <path d="M48 34 C48 25 56 22 60 22 C59 29 53 33 48 34 Z" fill={green} />
        <rect x="33" y="48" width="30" height="20" rx="4" fill={paper} stroke={copper} strokeWidth="2" />
        <path d="M38 61 L44 55 L50 58 L58 51" fill="none" stroke={green} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        <line x1="22" y1="88" x2="74" y2="88" stroke={line} strokeWidth="2" strokeDasharray="3 3" />
      </Frame>
    );
  }
  if (id === "hynix") {
    return (
      <Frame>
        {/* Stacked HBM4 memory layers with TSV interconnect pins */}
        <rect x="24" y="68" width="48" height="10" rx="2.5" fill={ink} />
        <rect x="24" y="54" width="48" height="10" rx="2.5" fill={green} />
        <rect x="24" y="40" width="48" height="10" rx="2.5" fill={green} />
        <rect x="24" y="26" width="48" height="10" rx="2.5" fill={copper} />
        <line x1="36" y1="22" x2="36" y2="82" stroke={paper} strokeWidth="1.8" strokeDasharray="3 3" />
        <line x1="60" y1="22" x2="60" y2="82" stroke={paper} strokeWidth="1.8" strokeDasharray="3 3" />
      </Frame>
    );
  }
  if (id === "yangtze") {
    return (
      <Frame>
        {/* Cascading 3-tier hydro dam steps + flowing water curves */}
        <path d="M22 34 H40 V50 H58 V66 H74 V80 H22 Z" fill={green} opacity="0.9" />
        <path d="M22 44 Q32 40 40 46 T58 62 T74 74" fill="none" stroke={paper} strokeWidth="2.4" strokeLinecap="round" />
        <path d="M26 24 H66" fill="none" stroke={copper} strokeWidth="2.5" strokeLinecap="round" strokeDasharray="4 4" />
      </Frame>
    );
  }
  if (id === "fuyao") {
    return (
      <Frame>
        {/* Sleek automotive panoramic windshield & HUD reflection lines */}
        <path d="M22 64 L34 32 H62 L74 64 Z" fill="none" stroke={ink} strokeWidth="2.6" strokeLinejoin="round" />
        <path d="M28 58 L37 38 H59 L68 58 Z" fill={green} opacity="0.22" />
        <line x1="36" y1="54" x2="50" y2="40" stroke={copper} strokeWidth="2.4" strokeLinecap="round" />
        <line x1="48" y1="56" x2="60" y2="44" stroke={green} strokeWidth="2" strokeLinecap="round" />
        <line x1="22" y1="74" x2="74" y2="74" stroke={line} strokeWidth="2" strokeDasharray="3 3" />
      </Frame>
    );
  }
  if (id === "h1") {
    return (
      <Frame>
        <path d="M24 78 L40 62 L52 70 L68 36" fill="none" stroke={green} strokeWidth="3" />
        <circle cx="68" cy="36" r="4" fill={copper} />
        <path d="M24 48 L38 52 L50 40 L66 54" fill="none" stroke={copper} strokeWidth="2" />
      </Frame>
    );
  }
  return (
    <Frame>
      <rect x="24" y="70" width="10" height="14" rx="2" fill={green} />
      <rect x="38" y="56" width="10" height="28" rx="2" fill={copper} />
      <rect x="52" y="42" width="10" height="42" rx="2" fill={green} />
      <path d="M26 36 H64" fill="none" stroke={ink} strokeWidth="1.5" strokeDasharray="3 3" />
    </Frame>
  );
}

export function ReadingSketch() {
  return (
    <svg className="reading-sketch" viewBox="0 0 280 72" aria-hidden="true">
      <rect x="1" y="8" width="78" height="56" rx="6" fill={paper} stroke={line} />
      <rect x="12" y="20" width="40" height="6" rx="2" fill={green} />
      <rect x="12" y="32" width="54" height="4" rx="2" fill={line} />
      <rect x="12" y="42" width="36" height="4" rx="2" fill={line} />
      <rect x="101" y="8" width="78" height="56" rx="6" fill={paper} stroke={line} />
      <rect x="112" y="40" width="12" height="14" rx="2" fill={copper} />
      <rect x="128" y="28" width="12" height="26" rx="2" fill={green} />
      <rect x="144" y="34" width="12" height="20" rx="2" fill={ink} />
      <rect x="201" y="8" width="78" height="56" rx="6" fill={paper} stroke={line} />
      <rect x="212" y="22" width="56" height="22" rx="4" fill="none" stroke={green} />
      <path d="M248 52 l4 6 h-8 z" fill={copper} />
    </svg>
  );
}
