// Dedicated crisp archival paper palette for printed book covers so brand marks
// keep 100% authentic colors & WCAG contrast across both light and dark themes.
const coverBg = "#fcfcfb";
const coverInk = "#141918";
const coverMuted = "#5a6663";
const coverLine = "#dce2df";
const ink = "var(--ink)";
const green = "var(--accent)";
const copper = "var(--copper)";
const paper = "var(--paper-alt)";
const line = "var(--line-strong)";

function Frame({
  children,
  spine = green,
  ticker,
  bg = coverBg,
}: {
  children: React.ReactNode;
  spine?: string;
  ticker?: string;
  bg?: string;
}) {
  return (
    <svg className="cover" viewBox="0 0 88 104" aria-hidden="true">
      <rect x="1" y="1" width="86" height="102" rx="6" fill={bg} stroke={coverLine} />
      <rect x="1" y="1" width="6" height="102" rx="2.5" fill={spine} />
      {children}
      {ticker ? (
        <>
          <line x1="15" y1="81" x2="79" y2="81" stroke={coverLine} strokeWidth="0.85" />
          <text
            x="47"
            y="93"
            textAnchor="middle"
            fill={coverMuted}
            fontFamily="var(--font-data), ui-monospace, SFMono-Regular, Menlo, monospace"
            fontSize="8.2"
            fontWeight="600"
            letterSpacing="0.06em"
          >
            {ticker}
          </text>
        </>
      ) : null}
    </svg>
  );
}

export function BookCover({ id }: { id: string }) {
  // ── Company Dossiers: Brand Marks & Tickers ───────────────────────────────
  if (id === "intel") {
    return (
      <Frame spine="#0068B5" ticker="INTC">
        <g transform="translate(0, 2)">
          <text
            x="45"
            y="50"
            textAnchor="middle"
            fill="#0068B5"
            fontFamily="var(--font-ui), -apple-system, sans-serif"
            fontSize="21"
            fontWeight="700"
            letterSpacing="-0.04em"
          >
            intel
          </text>
          <rect x="67" y="45" width="4.5" height="4.5" rx="0.8" fill="#00C7FD" />
        </g>
      </Frame>
    );
  }

  if (id === "apple") {
    return (
      <Frame spine="#1d1d1f" ticker="AAPL">
        {/* Iconic Apple silhouette */}
        <g transform="translate(27, 20) scale(0.95)">
          <path
            d="M25.5 23.2c0-4.4 3.6-6.5 3.8-6.6-2.1-3-5.3-3.4-6.4-3.5-2.7-.3-5.3 1.6-6.7 1.6-1.4 0-3.5-1.6-5.8-1.5-3 0-5.7 1.7-7.2 4.4-3.1 5.4-.8 13.3 2.2 17.7 1.5 2.1 3.2 4.5 5.5 4.4 2.2-.1 3.1-1.4 5.8-1.4 2.7 0 3.5 1.4 5.8 1.4 2.4 0 3.9-2.1 5.3-4.3 1.7-2.5 2.4-4.9 2.4-5-.1-.1-4.7-1.8-4.7-7.2z"
            fill={coverInk}
          />
          <path
            d="M21 9.5c1.2-1.5 2-3.5 1.8-5.5-1.7.1-3.9 1.2-5.1 2.6-1.1 1.3-2.1 3.3-1.8 5.3 2 .2 3.9-1 5.1-2.4z"
            fill={coverInk}
          />
        </g>
      </Frame>
    );
  }

  if (id === "nvda") {
    return (
      <Frame spine="#76B900" ticker="NVDA">
        {/* NVIDIA iconic eye spiral */}
        <g transform="translate(0, 2)">
          <rect x="24" y="23" width="46" height="34" rx="5" fill="#76B900" />
          <path
            d="M31 40c4-7 10.5-10.5 17-10.5 6 0 11 3.2 15 9.2-3.2 5.4-8.2 8.8-14.5 8.8-5.5 0-9.8-2.8-12.5-7 2.8-4 6.5-6 11-6 4 0 7.2 1.8 9.2 5.2-2.2 2.4-4.8 3.6-7.8 3.6-3 0-5.4-1.4-7-3.8 1.8-1.8 4-2.6 6.4-2.6 1.8 0 3.4.6 4.6 1.8"
            fill="none"
            stroke="#ffffff"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="48" cy="40" r="2.2" fill="#ffffff" />
        </g>
      </Frame>
    );
  }

  if (id === "amd") {
    return (
      <Frame spine="#ED1C24" ticker="AMD">
        {/* Iconic AMD corner arrow emblem */}
        <g transform="translate(2, 2)">
          <polygon points="27,22 63,22 52,33 38,33" fill={coverInk} />
          <polygon points="63,22 63,58 52,47 52,33" fill="#ED1C24" />
          <polygon points="27,58 38,47 38,36 27,47" fill={coverInk} />
          <polygon points="27,58 49,58 38,47 27,47" fill={coverInk} />
        </g>
      </Frame>
    );
  }

  if (id === "microsoft") {
    return (
      <Frame spine="#00A4EF" ticker="MSFT">
        {/* Iconic Microsoft 4-pane window */}
        <g transform="translate(0, 2)">
          <rect x="29" y="23" width="17" height="17" rx="1" fill="#F25022" />
          <rect x="49" y="23" width="17" height="17" rx="1" fill="#7FBA00" />
          <rect x="29" y="43" width="17" height="17" rx="1" fill="#00A4EF" />
          <rect x="49" y="43" width="17" height="17" rx="1" fill="#FFB900" />
        </g>
      </Frame>
    );
  }

  if (id === "google") {
    return (
      <Frame spine="#4285F4" ticker="GOOGL">
        {/* Iconic 4-color Google G */}
        <g transform="translate(47, 43)">
          <path d="M17.5-3.2H0v7h10.2c-.8 4.4-4.5 7.4-10.2 7.4-6.3 0-11.4-5.1-11.4-11.4S-6.3-11.6 0-11.6c3 0 5.6 1.1 7.6 3l5.3-5.3C9.6-17 5.1-19 0-19c-10.5 0-19 8.5-19 19S-10.5 19 0 19c11 0 18.2-7.7 18.2-18.6 0-1.3-.2-2.4-.7-3.6z" fill="#4285F4" />
          <path d="M-16.5-9.2l5.8 4.3C-9.2-8.8-5-11.6 0-11.6c3 0 5.6 1.1 7.6 3l5.3-5.3C9.6-17 5.1-19 0-19c-7.3 0-13.6 4.1-16.5 9.8z" fill="#EA4335" />
          <path d="M0 19c5 0 9.5-1.7 12.7-4.7l-5.9-4.9c-1.8 1.2-4.1 2-6.8 2-5.6 0-10.4-3.7-12-8.8l-5.8 4.5C-14.9 14.3-8 19 0 19z" fill="#34A853" />
          <path d="M-19 0c0 2.5.6 4.9 1.7 7l5.8-4.5c-.4-1.1-.6-2.3-.6-3.5s.2-2.4.6-3.5l-5.8-4.5C-18.4-5-19-2.6-19 0z" fill="#FBBC05" />
        </g>
      </Frame>
    );
  }

  if (id === "amazon") {
    return (
      <Frame spine="#FF9900" ticker="AMZN">
        <g transform="translate(0, 2)">
          <text
            x="47"
            y="43"
            textAnchor="middle"
            fill={coverInk}
            fontFamily="var(--font-ui), -apple-system, sans-serif"
            fontSize="16"
            fontWeight="700"
            letterSpacing="-0.03em"
          >
            amazon
          </text>
          <path
            d="M25 51 Q47 62 68 50"
            fill="none"
            stroke="#FF9900"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          <path
            d="M62.5 48.2 L69 49.8 L65.5 55.5"
            fill="none"
            stroke="#FF9900"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      </Frame>
    );
  }

  if (id === "anthropic") {
    return (
      <Frame spine="#D97757" ticker="PRIVATE">
        {/* Iconic Anthropic A\ slanted mark */}
        <g transform="translate(1, 2)">
          <path d="M26 59 L39 24 L46 24 L59 59 L52.2 59 L49.4 51 L35.6 51 L32.8 59 Z M37.7 45 L47.3 45 L42.5 31.5 Z" fill={coverInk} />
          <path d="M55 24 L61.5 24 L74.5 59 L68 59 Z" fill="#D97757" />
        </g>
      </Frame>
    );
  }

  if (id === "spacex-tesla") {
    return (
      <Frame spine="#CC0000" ticker="TSLA">
        {/* Iconic Tesla T crest */}
        <g transform="translate(0, 2)">
          <path
            d="M25 26 Q47 21 69 26 L66 30 Q47 26.5 28 30 Z"
            fill="#CC0000"
          />
          <path
            d="M31 32 Q47 29.5 63 32 L54 36.5 L47 62 L40 36.5 Z"
            fill="#CC0000"
          />
        </g>
      </Frame>
    );
  }

  if (id === "tsmc") {
    return (
      <Frame spine="#C8102E" ticker="TSM">
        {/* Iconic TSMC red wafer mark */}
        <g transform="translate(0, 2)">
          <circle cx="47" cy="41" r="20" fill="none" stroke="#C8102E" strokeWidth="2.8" />
          <line x1="31" y1="34" x2="63" y2="34" stroke="#C8102E" strokeWidth="1.2" opacity="0.55" />
          <line x1="28" y1="41" x2="66" y2="41" stroke="#C8102E" strokeWidth="1.2" opacity="0.55" />
          <line x1="31" y1="48" x2="63" y2="48" stroke="#C8102E" strokeWidth="1.2" opacity="0.55" />
          <line x1="40" y1="22" x2="40" y2="60" stroke="#C8102E" strokeWidth="1.2" opacity="0.55" />
          <line x1="54" y1="22" x2="54" y2="60" stroke="#C8102E" strokeWidth="1.2" opacity="0.55" />
          <rect x="29" y="34" width="36" height="14" rx="2" fill={coverBg} />
          <text
            x="47"
            y="45"
            textAnchor="middle"
            fill="#C8102E"
            fontFamily="var(--font-ui), sans-serif"
            fontSize="12.5"
            fontWeight="800"
            letterSpacing="0.04em"
          >
            tsmc
          </text>
        </g>
      </Frame>
    );
  }

  if (id === "broadcom") {
    return (
      <Frame spine="#CC092F" ticker="AVGO">
        {/* Broadcom red circle + signal wave */}
        <g transform="translate(0, 2)">
          <circle cx="47" cy="41" r="20" fill="#CC092F" />
          <path
            d="M30 43 L37 43 L41 31 L46 51 L51 35 L55 43 L64 43"
            fill="none"
            stroke="#ffffff"
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      </Frame>
    );
  }

  if (id === "micron") {
    return (
      <Frame spine="#0077C8" ticker="MU">
        {/* Micron orbit + M */}
        <g transform="translate(0, 2)">
          <ellipse
            cx="47"
            cy="42"
            rx="24"
            ry="11"
            transform="rotate(-24 47 42)"
            fill="none"
            stroke="#0077C8"
            strokeWidth="2.4"
          />
          <text
            x="47"
            y="48"
            textAnchor="middle"
            fill={coverInk}
            fontFamily="var(--font-ui), sans-serif"
            fontSize="19"
            fontWeight="700"
            letterSpacing="-0.03em"
          >
            M
          </text>
        </g>
      </Frame>
    );
  }

  if (id === "hynix") {
    return (
      <Frame spine="#EA002C" ticker="000660">
        {/* SK hynix red/orange wing + wordmark */}
        <g transform="translate(0, 2)">
          <path d="M52 24 C59 20, 66 23, 63 30 C59 28, 54 29, 52 24 Z" fill="#F47725" />
          <text
            x="47"
            y="45"
            textAnchor="middle"
            fill="#EA002C"
            fontFamily="var(--font-ui), sans-serif"
            fontSize="18"
            fontWeight="800"
            letterSpacing="-0.03em"
          >
            SK
          </text>
          <text
            x="47"
            y="57"
            textAnchor="middle"
            fill={coverInk}
            fontFamily="var(--font-ui), sans-serif"
            fontSize="10.5"
            fontWeight="600"
            letterSpacing="0.02em"
          >
            hynix
          </text>
        </g>
      </Frame>
    );
  }

  if (id === "visa") {
    return (
      <Frame spine="#1A1F71" ticker="V">
        <g transform="translate(0, 2)">
          <text
            x="47"
            y="47"
            textAnchor="middle"
            fill="#1A1F71"
            fontFamily="var(--font-ui), sans-serif"
            fontSize="21"
            fontWeight="800"
            fontStyle="italic"
            letterSpacing="-0.03em"
          >
            VISA
          </text>
          <rect x="24" y="53" width="46" height="3.2" rx="1.5" fill="#F7B600" />
        </g>
      </Frame>
    );
  }

  if (id === "jpm") {
    return (
      <Frame spine="#117ACA" ticker="JPM">
        {/* Chase octagon emblem */}
        <g transform="translate(47, 42)">
          <polygon points="-7,-18 7,-18 18,-7 18,7 7,18 -7,18 -18,7 -18,-7" fill="none" stroke="#117ACA" strokeWidth="5.5" />
          <rect x="-6" y="-6" width="12" height="12" fill={coverBg} />
          <line x1="-18" y1="-6" x2="-6" y2="-6" stroke={coverBg} strokeWidth="2.4" />
          <line x1="6" y1="6" x2="18" y2="6" stroke={coverBg} strokeWidth="2.4" />
          <line x1="6" y1="-18" x2="6" y2="-6" stroke={coverBg} strokeWidth="2.4" />
          <line x1="-6" y1="6" x2="-6" y2="18" stroke={coverBg} strokeWidth="2.4" />
        </g>
      </Frame>
    );
  }

  if (id === "berkshire") {
    return (
      <Frame spine="#1D2C59" ticker="BRK.B">
        {/* Classic institutional Berkshire serif monogram */}
        <g transform="translate(0, 2)">
          <line x1="25" y1="25" x2="69" y2="25" stroke="#1D2C59" strokeWidth="1.5" />
          <text
            x="47"
            y="47"
            textAnchor="middle"
            fill="#1D2C59"
            fontFamily="var(--font-editorial), Georgia, serif"
            fontSize="21"
            fontWeight="700"
            letterSpacing="0.04em"
          >
            BRK
          </text>
          <text
            x="47"
            y="58"
            textAnchor="middle"
            fill="#9A7B3E"
            fontFamily="var(--font-data), monospace"
            fontSize="6.5"
            fontWeight="600"
            letterSpacing="0.16em"
          >
            OMAHA
          </text>
          <line x1="25" y1="63" x2="69" y2="63" stroke="#9A7B3E" strokeWidth="1.2" />
        </g>
      </Frame>
    );
  }

  if (id === "lilly") {
    return (
      <Frame spine="#D52B1E" ticker="LLY">
        <text
          x="47"
          y="49"
          textAnchor="middle"
          fill="#D52B1E"
          fontFamily="var(--font-editorial), Georgia, serif"
          fontSize="24"
          fontWeight="700"
          fontStyle="italic"
          letterSpacing="-0.02em"
        >
          Lilly
        </text>
      </Frame>
    );
  }

  if (id === "vrt") {
    return (
      <Frame spine="#F15A22" ticker="VRT">
        {/* Vertiv angular V emblem */}
        <g transform="translate(0, 2)">
          <path d="M27 25 L40 25 L47 47 L54 25 L67 25 L52 60 L42 60 Z" fill={coverInk} />
          <polygon points="44,25 50,25 47,36" fill="#F15A22" />
        </g>
      </Frame>
    );
  }

  if (id === "hkex") {
    return (
      <Frame spine="#003366" ticker="0388.HK">
        <g transform="translate(0, 2)">
          <polygon points="28,28 45,28 38,44 21,44" fill="#003366" />
          <polygon points="47,37 68,37 61,53 40,53" fill="#00A0DF" opacity="0.9" />
          <text
            x="47"
            y="66"
            textAnchor="middle"
            fill="#003366"
            fontFamily="var(--font-ui), sans-serif"
            fontSize="10"
            fontWeight="700"
            letterSpacing="0.08em"
          >
            HKEX
          </text>
        </g>
      </Frame>
    );
  }

  if (id === "tencent") {
    return (
      <Frame spine="#0052D9" ticker="0700.HK">
        <g transform="translate(0, 2)">
          <path d="M25 29 H69 L65 36 H51 L46 59 H38 L43 36 H25 Z" fill="#0052D9" />
          <circle cx="62" cy="54" r="4" fill="#00A4FF" />
        </g>
      </Frame>
    );
  }

  if (id === "alibaba") {
    return (
      <Frame spine="#FF6A00" ticker="9988.HK">
        {/* Alibaba signature orange 'a' smile mark */}
        <g transform="translate(0, 2)">
          <path
            d="M32 32 C40 24, 56 24, 62 34 C66 41, 64 54, 55 57 C47 59, 34 56, 30 49"
            fill="none"
            stroke="#FF6A00"
            strokeWidth="4.5"
            strokeLinecap="round"
          />
          <circle cx="46" cy="41" r="6" fill="none" stroke="#FF6A00" strokeWidth="3.8" />
          <path d="M28 48 Q46 60 66 48" fill="none" stroke="#FF6A00" strokeWidth="3" strokeLinecap="round" />
        </g>
      </Frame>
    );
  }

  if (id === "meituan") {
    return (
      <Frame spine="#FFC300" ticker="3690.HK">
        <g transform="translate(0, 2)">
          <rect x="27" y="23" width="40" height="40" rx="10" fill="#FFD000" />
          <text
            x="47"
            y="49"
            textAnchor="middle"
            fill="#141414"
            fontFamily="var(--font-ui), PingFang SC, sans-serif"
            fontSize="16"
            fontWeight="800"
          >
            美团
          </text>
        </g>
      </Frame>
    );
  }

  if (id === "moutai") {
    return (
      <Frame spine="#B81C22" ticker="600519">
        {/* Moutai crimson & gold emblem */}
        <g transform="translate(0, 2)">
          <circle cx="47" cy="42" r="19" fill="none" stroke="#B81C22" strokeWidth="2.8" />
          <circle cx="47" cy="42" r="14" fill="none" stroke="#C99A3B" strokeWidth="1.4" />
          <text
            x="47"
            y="48"
            textAnchor="middle"
            fill="#B81C22"
            fontFamily="var(--font-editorial), Songti SC, serif"
            fontSize="17"
            fontWeight="700"
          >
            茅台
          </text>
        </g>
      </Frame>
    );
  }

  if (id === "catl") {
    return (
      <Frame spine="#005BAC" ticker="300750">
        <g transform="translate(0, 2)">
          <text
            x="47"
            y="46"
            textAnchor="middle"
            fill="#005BAC"
            fontFamily="var(--font-ui), sans-serif"
            fontSize="18.5"
            fontWeight="800"
            letterSpacing="0.02em"
          >
            CATL
          </text>
          <rect x="25" y="52" width="44" height="3" rx="1.5" fill="#00A651" />
        </g>
      </Frame>
    );
  }

  if (id === "midea") {
    return (
      <Frame spine="#0092D8" ticker="000333">
        <text
          x="47"
          y="48"
          textAnchor="middle"
          fill="#0092D8"
          fontFamily="var(--font-ui), sans-serif"
          fontSize="17.5"
          fontWeight="700"
          fontStyle="italic"
          letterSpacing="-0.02em"
        >
          Midea
        </text>
      </Frame>
    );
  }

  if (id === "cnooc") {
    return (
      <Frame spine="#004B87" ticker="0883.HK">
        <g transform="translate(0, 2)">
          <circle cx="47" cy="40" r="18" fill="none" stroke="#004B87" strokeWidth="2.4" />
          <path d="M31 46 Q47 38 63 46" fill="none" stroke="#D91E2A" strokeWidth="2.6" strokeLinecap="round" />
          <text
            x="47"
            y="41"
            textAnchor="middle"
            fill="#004B87"
            fontFamily="var(--font-ui), sans-serif"
            fontSize="10.5"
            fontWeight="800"
            letterSpacing="0.04em"
          >
            CNOOC
          </text>
        </g>
      </Frame>
    );
  }

  if (id === "zijin") {
    return (
      <Frame spine="#C89B3C" ticker="601899">
        <g transform="translate(0, 2)">
          <polygon points="47,21 66,41 47,61 28,41" fill="none" stroke="#C89B3C" strokeWidth="2.8" />
          <polygon points="47,29 58,41 47,53 36,41" fill="#A61C24" />
          <circle cx="47" cy="41" r="3.5" fill="#F4D37B" />
        </g>
      </Frame>
    );
  }

  if (id === "wuxi") {
    return (
      <Frame spine="#0066B3" ticker="2359.HK">
        <g transform="translate(0, 2)">
          <text
            x="47"
            y="45"
            textAnchor="middle"
            fill="#0066B3"
            fontFamily="var(--font-ui), sans-serif"
            fontSize="17"
            fontWeight="800"
            letterSpacing="-0.02em"
          >
            WuXi
          </text>
          <path d="M27 53 Q37 48 47 53 T67 53" fill="none" stroke="#00A651" strokeWidth="2.2" strokeLinecap="round" />
        </g>
      </Frame>
    );
  }

  if (id === "luxshare") {
    return (
      <Frame spine="#005BAC" ticker="002475">
        <g transform="translate(0, 2)">
          <text
            x="47"
            y="46"
            textAnchor="middle"
            fill="#005BAC"
            fontFamily="var(--font-ui), sans-serif"
            fontSize="17"
            fontWeight="800"
            letterSpacing="0.04em"
          >
            LUX
          </text>
          <line x1="27" y1="53" x2="67" y2="53" stroke="#E60012" strokeWidth="2.6" strokeLinecap="round" />
        </g>
      </Frame>
    );
  }

  if (id === "fuyao") {
    return (
      <Frame spine="#004B97" ticker="600660">
        <g transform="translate(0, 2)">
          <polygon points="47,22 69,41 47,60 25,41" fill="none" stroke="#004B97" strokeWidth="2.6" />
          <text
            x="47"
            y="46"
            textAnchor="middle"
            fill="#004B97"
            fontFamily="var(--font-ui), sans-serif"
            fontSize="15"
            fontWeight="800"
            letterSpacing="0.05em"
          >
            FY
          </text>
        </g>
      </Frame>
    );
  }

  if (id === "yangtze") {
    return (
      <Frame spine="#0066B3" ticker="600900">
        <g transform="translate(0, 2)">
          <text
            x="47"
            y="43"
            textAnchor="middle"
            fill="#0066B3"
            fontFamily="var(--font-ui), sans-serif"
            fontSize="14.5"
            fontWeight="800"
            letterSpacing="0.04em"
          >
            CYPC
          </text>
          <path d="M25 51 Q36 46 47 51 T69 51" fill="none" stroke="#009FE3" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M28 57 Q38 53 47 57 T66 57" fill="none" stroke="#0066B3" strokeWidth="1.8" strokeLinecap="round" opacity="0.7" />
        </g>
      </Frame>
    );
  }

  if (id === "hog") {
    return (
      <Frame spine="#C8102E" ticker="002714">
        {/* Muyuan Foods institutional crest */}
        <g transform="translate(0, 2)">
          <rect x="27" y="24" width="40" height="36" rx="5" fill="#C8102E" />
          <text
            x="47"
            y="47"
            textAnchor="middle"
            fill="#ffffff"
            fontFamily="var(--font-editorial), Songti SC, serif"
            fontSize="16"
            fontWeight="700"
            letterSpacing="0.04em"
          >
            牧原
          </text>
        </g>
      </Frame>
    );
  }

  if (id === "shosha") {
    return (
      <Frame spine="#1D2C59" ticker="JP·5">
        <g transform="translate(0, 2)">
          {[0, 1, 2, 3, 4].map((i) => (
            <rect
              key={i}
              x={24 + i * 10}
              y={26 + (i % 2) * 8}
              width="7"
              height={32 - (i % 2) * 8}
              rx="1.5"
              fill={i === 2 ? "#C8102E" : "#1D2C59"}
            />
          ))}
        </g>
      </Frame>
    );
  }

  if (id === "innolight") {
    return (
      <Frame spine="#0052D9" ticker="300308">
        <g transform="translate(0, 2)">
          <path d="M23 41 L43 41" stroke="#00A4FF" strokeWidth="2.8" strokeLinecap="round" />
          <polygon points="43,27 65,41 43,55" fill="none" stroke="#0052D9" strokeWidth="2.6" strokeLinejoin="round" />
          <circle cx="51" cy="41" r="4.5" fill="#00A4FF" />
          <line x1="57" y1="36" x2="70" y2="30" stroke="#0052D9" strokeWidth="1.8" strokeLinecap="round" />
          <line x1="57" y1="46" x2="70" y2="52" stroke="#00A4FF" strokeWidth="1.8" strokeLinecap="round" />
        </g>
      </Frame>
    );
  }

  if (id === "cmb") {
    return (
      <Frame spine="#C8102E" ticker="600036">
        <g transform="translate(0, 2)">
          <circle cx="47" cy="41" r="18" fill="none" stroke="#C8102E" strokeWidth="2.8" />
          <text
            x="47"
            y="46"
            textAnchor="middle"
            fill="#C8102E"
            fontFamily="var(--font-ui), sans-serif"
            fontSize="14.5"
            fontWeight="800"
            letterSpacing="0.04em"
          >
            CMB
          </text>
          <path d="M35 52 H59" stroke="#D97706" strokeWidth="2" strokeLinecap="round" />
        </g>
      </Frame>
    );
  }

  if (id === "mindray") {
    return (
      <Frame spine="#E60012" ticker="300760">
        <g transform="translate(0, 2)">
          <path
            d="M23 44 H34 L39 28 L46 54 L53 35 L58 44 H71"
            fill="none"
            stroke="#E60012"
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="47" cy="41" r="20" fill="none" stroke="#E60012" strokeWidth="1.4" opacity="0.35" />
        </g>
      </Frame>
    );
  }

  if (id === "naura") {
    return (
      <Frame spine="#004B97" ticker="002371">
        <g transform="translate(0, 2)">
          <rect x="27" y="25" width="40" height="32" rx="4" fill="none" stroke="#004B97" strokeWidth="2.6" />
          <text
            x="47"
            y="46"
            textAnchor="middle"
            fill="#004B97"
            fontFamily="var(--font-ui), sans-serif"
            fontSize="12"
            fontWeight="800"
            letterSpacing="0.06em"
          >
            NAURA
          </text>
        </g>
      </Frame>
    );
  }

  if (id === "nongfu") {
    return (
      <Frame spine="#D91E2A" ticker="9633.HK">
        <g transform="translate(0, 2)">
          <path
            d="M47 21 C47 21, 62 38, 62 47 A15 15 0 0 1 32 47 C32 38, 47 21, 47 21 Z"
            fill="#D91E2A"
          />
          <path d="M40 48 Q47 41 54 48" fill="none" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" />
        </g>
      </Frame>
    );
  }

  if (id === "shenhua") {
    return (
      <Frame spine="#B91C1C" ticker="1088.HK">
        <g transform="translate(0, 2)">
          <polygon points="47,21 65,33 65,51 47,61 29,51 29,33" fill="none" stroke="#B91C1C" strokeWidth="2.6" />
          <path d="M35 46 L47 30 L59 46 Z" fill="#B91C1C" />
        </g>
      </Frame>
    );
  }

  if (id === "trip") {
    return (
      <Frame spine="#2563EB" ticker="9961.HK">
        <g transform="translate(0, 2)">
          <circle cx="47" cy="41" r="18" fill="none" stroke="#2563EB" strokeWidth="2.4" />
          <path d="M34 45 L58 33 L49 52 L45 43 Z" fill="#2563EB" />
        </g>
      </Frame>
    );
  }

  if (id === "keyence") {
    return (
      <Frame spine="#CC0000" ticker="6861.T">
        <g transform="translate(0, 2)">
          <rect x="25" y="29" width="44" height="24" rx="3" fill="#CC0000" />
          <text
            x="47"
            y="45"
            textAnchor="middle"
            fill="#ffffff"
            fontFamily="var(--font-ui), sans-serif"
            fontSize="10.5"
            fontWeight="800"
            letterSpacing="0.04em"
          >
            KEYENCE
          </text>
        </g>
      </Frame>
    );
  }

  if (id === "nintendo") {
    return (
      <Frame spine="#E60012" ticker="7974.T">
        <g transform="translate(0, 2)">
          <rect x="24" y="29" width="46" height="24" rx="12" fill="none" stroke="#E60012" strokeWidth="2.8" />
          <circle cx="37" cy="41" r="4.5" fill="#E60012" />
          <circle cx="57" cy="41" r="4.5" fill="#2563EB" />
        </g>
      </Frame>
    );
  }

  if (id === "shinetsu") {
    return (
      <Frame spine="#004B97" ticker="4063.T">
        <g transform="translate(0, 2)">
          <circle cx="41" cy="41" r="14" fill="none" stroke="#004B97" strokeWidth="2.4" />
          <circle cx="55" cy="41" r="11" fill="none" stroke="#0F766E" strokeWidth="2.2" />
          <circle cx="41" cy="41" r="4" fill="#004B97" />
        </g>
      </Frame>
    );
  }

  if (id === "sambio") {
    return (
      <Frame spine="#1428A0" ticker="207940">
        <g transform="translate(0, 2)">
          <rect x="28" y="28" width="10" height="28" rx="3" fill="#1428A0" />
          <rect x="42" y="22" width="10" height="34" rx="3" fill="#0EA5E9" />
          <rect x="56" y="26" width="10" height="30" rx="3" fill="#0F766E" />
        </g>
      </Frame>
    );
  }

  if (id === "ge") {
    return (
      <Frame spine="#0038A8" ticker="GE">
        <g transform="translate(0, 2)">
          <circle cx="47" cy="41" r="19" fill="none" stroke="#0038A8" strokeWidth="2.6" />
          <text
            x="47"
            y="47"
            textAnchor="middle"
            fill="#0038A8"
            fontFamily="var(--font-editorial), Georgia, serif"
            fontSize="17"
            fontWeight="700"
            fontStyle="italic"
          >
            GE
          </text>
        </g>
      </Frame>
    );
  }

  if (id === "linde") {
    return (
      <Frame spine="#005596" ticker="LIN">
        <g transform="translate(0, 2)">
          <text
            x="47"
            y="46"
            textAnchor="middle"
            fill="#005596"
            fontFamily="var(--font-ui), sans-serif"
            fontSize="16"
            fontWeight="800"
            letterSpacing="0.02em"
          >
            Linde
          </text>
          <path d="M27 53 H67" stroke="#00A0DF" strokeWidth="2.6" strokeLinecap="round" />
        </g>
      </Frame>
    );
  }

  if (id === "synopsys") {
    return (
      <Frame spine="#5B21B6" ticker="SNPS">
        <g transform="translate(0, 2)">
          <rect x="27" y="26" width="40" height="30" rx="5" fill="#5B21B6" />
          <text
            x="47"
            y="46"
            textAnchor="middle"
            fill="#ffffff"
            fontFamily="var(--font-ui), sans-serif"
            fontSize="13.5"
            fontWeight="800"
            letterSpacing="0.04em"
          >
            SNPS
          </text>
        </g>
      </Frame>
    );
  }

  if (id === "isrg") {
    return (
      <Frame spine="#0369A1" ticker="ISRG">
        <g transform="translate(0, 2)">
          <circle cx="47" cy="41" r="18" fill="none" stroke="#0369A1" strokeWidth="2.4" />
          <path d="M37 41 H57 M47 31 V51" stroke="#0EA5E9" strokeWidth="2.8" strokeLinecap="round" />
          <circle cx="47" cy="41" r="4" fill="#0369A1" />
        </g>
      </Frame>
    );
  }

  if (id === "spgi") {
    return (
      <Frame spine="#CC0000" ticker="SPGI">
        <g transform="translate(0, 2)">
          <rect x="26" y="25" width="42" height="4" rx="1.5" fill="#CC0000" />
          <text
            x="47"
            y="47"
            textAnchor="middle"
            fill={coverInk}
            fontFamily="var(--font-ui), sans-serif"
            fontSize="16"
            fontWeight="800"
            letterSpacing="0.02em"
          >
            S&amp;P
          </text>
          <text
            x="47"
            y="58"
            textAnchor="middle"
            fill="#CC0000"
            fontFamily="var(--font-data), monospace"
            fontSize="7"
            fontWeight="700"
            letterSpacing="0.14em"
          >
            GLOBAL
          </text>
        </g>
      </Frame>
    );
  }

  if (id === "costco") {
    return (
      <Frame spine="#E31837" ticker="COST">
        <g transform="translate(0, 2)">
          <text
            x="47"
            y="44"
            textAnchor="middle"
            fill="#E31837"
            fontFamily="var(--font-ui), sans-serif"
            fontSize="14"
            fontWeight="900"
            fontStyle="italic"
            letterSpacing="0.02em"
          >
            COSTCO
          </text>
          <rect x="24" y="49" width="46" height="3.2" rx="1.2" fill="#005DAA" />
          <rect x="24" y="54" width="46" height="2" rx="1" fill="#E31837" />
        </g>
      </Frame>
    );
  }

  if (id === "booking") {
    return (
      <Frame spine="#003580" ticker="BKNG">
        <g transform="translate(0, 2)">
          <rect x="27" y="24" width="40" height="34" rx="6" fill="#003580" />
          <text
            x="47"
            y="47"
            textAnchor="middle"
            fill="#ffffff"
            fontFamily="var(--font-ui), sans-serif"
            fontSize="19"
            fontWeight="800"
          >
            B.
          </text>
          <circle cx="57" cy="46" r="2.6" fill="#00AEEF" />
        </g>
      </Frame>
    );
  }

  if (id === "asml") {
    return (
      <Frame spine="#00A3E0" ticker="ASML">
        <g transform="translate(0, 2)">
          <circle cx="47" cy="41" r="18" fill="none" stroke="#00A3E0" strokeWidth="2.4" />
          <text
            x="47"
            y="46"
            textAnchor="middle"
            fill="#00338D"
            fontFamily="var(--font-ui), sans-serif"
            fontSize="13.5"
            fontWeight="800"
            letterSpacing="0.04em"
          >
            ASML
          </text>
        </g>
      </Frame>
    );
  }

  if (id === "gev") {
    return (
      <Frame spine="#006B5B" ticker="GEV">
        <g transform="translate(0, 2)">
          <polygon points="47,21 66,41 47,61 28,41" fill="none" stroke="#006B5B" strokeWidth="2.4" />
          <path d="M49 29 L40 43 H48 L45 53 L54 39 H46 Z" fill="#006B5B" />
        </g>
      </Frame>
    );
  }

  if (id === "amphenol") {
    return (
      <Frame spine="#00529B" ticker="APH">
        <g transform="translate(0, 2)">
          <rect x="26" y="28" width="42" height="26" rx="4" fill="#00529B" />
          <text
            x="47"
            y="46"
            textAnchor="middle"
            fill="#ffffff"
            fontFamily="var(--font-ui), sans-serif"
            fontSize="14.5"
            fontWeight="800"
            letterSpacing="0.06em"
          >
            APH
          </text>
        </g>
      </Frame>
    );
  }

  if (id === "advantest") {
    return (
      <Frame spine="#8C1D40" ticker="6857.T">
        <g transform="translate(0, 2)">
          <path d="M27 54 L47 24 L67 54 Z" fill="none" stroke="#8C1D40" strokeWidth="2.8" strokeLinejoin="round" />
          <circle cx="47" cy="44" r="4.5" fill="#8C1D40" />
        </g>
      </Frame>
    );
  }

  if (id === "crowdstrike") {
    return (
      <Frame spine="#E01F3D" ticker="CRWD">
        <g transform="translate(0, 2)">
          <path d="M26 30 L47 22 L68 30 V45 C68 54, 47 62, 47 62 C47 62, 26 54, 26 45 Z" fill="none" stroke="#E01F3D" strokeWidth="2.6" />
          <text
            x="47"
            y="46"
            textAnchor="middle"
            fill="#E01F3D"
            fontFamily="var(--font-ui), sans-serif"
            fontSize="11.5"
            fontWeight="800"
            letterSpacing="0.03em"
          >
            CRWD
          </text>
        </g>
      </Frame>
    );
  }

  if (id === "meta") {
    return (
      <Frame spine="#0668E1" ticker="META">
        <g transform="translate(0, 2)">
          <path
            d="M32 45 C26 45, 26 35, 34 35 C40 35, 44 45, 50 45 C56 45, 60 35, 64 35 C69 35, 69 45, 62 45 C56 45, 52 35, 46 35 C40 35, 37 45, 32 45 Z"
            fill="none"
            stroke="#0668E1"
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      </Frame>
    );
  }

  if (id === "csu") {
    return (
      <Frame spine="#1B365D" ticker="CSU.TO">
        <g transform="translate(0, 2)">
          <line x1="31" y1="30" x2="63" y2="30" stroke="#1B365D" strokeWidth="1.8" />
          <text
            x="47"
            y="46"
            textAnchor="middle"
            fill="#1B365D"
            fontFamily="var(--font-editorial), Georgia, serif"
            fontSize="17"
            fontWeight="700"
            letterSpacing="0.06em"
          >
            CSU
          </text>
          <line x1="31" y1="53" x2="63" y2="53" stroke="#9A7B3E" strokeWidth="1.5" />
        </g>
      </Frame>
    );
  }

  if (id === "wanhua") {
    return (
      <Frame spine="#004B87" ticker="600309">
        <g transform="translate(0, 2)">
          <polygon points="47,21 64,31 64,51 47,61 30,51 30,31" fill="none" stroke="#004B87" strokeWidth="2.5" />
          <text
            x="47"
            y="46"
            textAnchor="middle"
            fill="#004B87"
            fontFamily="var(--font-ui), sans-serif"
            fontSize="13.5"
            fontWeight="800"
          >
            WH
          </text>
        </g>
      </Frame>
    );
  }

  if (id === "sailun") {
    return (
      <Frame spine="#D91E2A" ticker="601058">
        <g transform="translate(0, 2)">
          <circle cx="47" cy="41" r="18" fill="none" stroke={coverInk} strokeWidth="4.5" />
          <circle cx="47" cy="41" r="8" fill="none" stroke="#D91E2A" strokeWidth="2.4" />
          <circle cx="47" cy="41" r="3" fill="#D91E2A" />
        </g>
      </Frame>
    );
  }

  if (id === "yangnong") {
    return (
      <Frame spine="#15803D" ticker="600486">
        <g transform="translate(0, 2)">
          <path d="M31 54 C31 34, 49 23, 64 25 C62 43, 50 56, 31 54 Z" fill="#DCFCE7" stroke="#15803D" strokeWidth="2.4" />
          <path d="M31 54 L54 33" stroke="#15803D" strokeWidth="2" strokeLinecap="round" />
        </g>
      </Frame>
    );
  }

  if (id === "boe") {
    return (
      <Frame spine="#0052A5" ticker="000725">
        <g transform="translate(0, 2)">
          <rect x="25" y="26" width="44" height="30" rx="3" fill="none" stroke="#0052A5" strokeWidth="2.6" />
          <text
            x="47"
            y="46"
            textAnchor="middle"
            fill="#0052A5"
            fontFamily="var(--font-ui), sans-serif"
            fontSize="15"
            fontWeight="800"
            letterSpacing="0.06em"
          >
            BOE
          </text>
        </g>
      </Frame>
    );
  }

  if (id === "hikvision") {
    return (
      <Frame spine="#C8102E" ticker="002415">
        <g transform="translate(0, 2)">
          <circle cx="47" cy="41" r="18" fill="none" stroke="#C8102E" strokeWidth="2.4" />
          <circle cx="47" cy="41" r="9" fill="#C8102E" />
          <circle cx="47" cy="41" r="3.5" fill="#ffffff" />
        </g>
      </Frame>
    );
  }

  if (id === "sany") {
    return (
      <Frame spine="#D6000F" ticker="600031">
        <g transform="translate(0, 2)">
          <circle cx="47" cy="41" r="18" fill="none" stroke="#D6000F" strokeWidth="2.6" />
          <text
            x="47"
            y="46"
            textAnchor="middle"
            fill="#D6000F"
            fontFamily="var(--font-ui), sans-serif"
            fontSize="12.5"
            fontWeight="800"
            letterSpacing="0.04em"
          >
            SANY
          </text>
        </g>
      </Frame>
    );
  }

  // ── Industry & Allocation Reports (Crisp Editorial Industry Icons) ────────
  if (id === "mining") {
    return (
      <Frame spine="#B45309" ticker="MINING">
        {/* Faceted mineral crystal / ore cluster */}
        <g transform="translate(0, 2)" strokeLinecap="round" strokeLinejoin="round">
          <polygon
            points="47,20 62,33 57,57 37,57 32,33"
            fill="#FEF3C7"
            stroke="#B45309"
            strokeWidth="2.2"
          />
          <polygon points="47,20 55,35 47,57 39,35" fill="#D97706" opacity="0.28" />
          <line x1="32" y1="33" x2="62" y2="33" stroke="#B45309" strokeWidth="1.6" />
          <line x1="47" y1="20" x2="47" y2="57" stroke="#B45309" strokeWidth="1.6" />
          <line x1="39" y1="33" x2="37" y2="57" stroke="#B45309" strokeWidth="1.3" opacity="0.7" />
          <line x1="55" y1="33" x2="57" y2="57" stroke="#B45309" strokeWidth="1.3" opacity="0.7" />
          <path d="M26 62 H68" stroke="#92400E" strokeWidth="2" opacity="0.5" />
        </g>
      </Frame>
    );
  }
  if (id === "metals") {
    return (
      <Frame spine="#B45309" ticker="METALS">
        {/* Stacked metal ingots */}
        <g transform="translate(0, 2)" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="34,27 60,27 64,38 30,38" fill="#FDE68A" stroke="#B45309" strokeWidth="2" />
          <polygon points="24,45 48,45 51,56 21,56" fill="#FDBA74" stroke="#C2410C" strokeWidth="2" />
          <polygon points="46,45 70,45 73,56 43,56" fill="#E5E7EB" stroke="#475569" strokeWidth="2" />
        </g>
      </Frame>
    );
  }
  if (id === "pharma") {
    return (
      <Frame spine="#0E7490" ticker="PHARMA">
        {/* Clean medical capsule + precision cross */}
        <g transform="translate(0, 2)" strokeLinecap="round" strokeLinejoin="round">
          <g transform="rotate(-38 47 42)">
            <rect x="30" y="32" width="34" height="20" rx="10" fill="#ECFEFF" stroke="#0E7490" strokeWidth="2.2" />
            <path d="M47 32 H54 A10 10 0 0 1 54 52 H47 Z" fill="#0E7490" />
            <line x1="36" y1="38" x2="43" y2="38" stroke="#0E7490" strokeWidth="1.6" opacity="0.5" />
          </g>
          {/* Medical cross accent */}
          <circle cx="62" cy="55" r="7.5" fill={coverBg} stroke="#DC2626" strokeWidth="1.6" />
          <path d="M62 51.5 V58.5 M58.5 55 H65.5" stroke="#DC2626" strokeWidth="2" />
        </g>
      </Frame>
    );
  }
  if (id === "solar") {
    return (
      <Frame spine="#D97706" ticker="SOLAR">
        {/* Sun + tilted photovoltaic solar panel grid */}
        <g transform="translate(0, 2)" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="58" cy="26" r="6" fill="#FDE68A" stroke="#D97706" strokeWidth="2" />
          <path d="M58 16 V17.5 M66 26 H67.5 M64 20 L65.2 18.8 M52 20 L50.8 18.8" stroke="#D97706" strokeWidth="1.7" />
          <polygon points="27,37 61,37 67,58 21,58" fill="#E0F2FE" stroke="#0369A1" strokeWidth="2.2" />
          <line x1="24" y1="47.5" x2="64" y2="47.5" stroke="#0369A1" strokeWidth="1.5" />
          <line x1="38" y1="37" x2="35" y2="58" stroke="#0369A1" strokeWidth="1.5" />
          <line x1="50" y1="37" x2="53" y2="58" stroke="#0369A1" strokeWidth="1.5" />
          <path d="M44 58 V64 M36 64 H52" stroke="#0369A1" strokeWidth="2" />
        </g>
      </Frame>
    );
  }
  if (id === "robots") {
    return (
      <Frame spine="#334155" ticker="ROBOTS">
        {/* Clean modern humanoid robot head + visor */}
        <g transform="translate(0, 2)" strokeLinecap="round" strokeLinejoin="round">
          <line x1="47" y1="20" x2="47" y2="26" stroke="#334155" strokeWidth="2.2" />
          <circle cx="47" cy="18.5" r="2.2" fill="#0F6349" />
          <rect x="28" y="26" width="38" height="28" rx="8" fill="#F1F5F9" stroke="#334155" strokeWidth="2.2" />
          <rect x="34" y="34" width="26" height="10" rx="4" fill="#1E293B" />
          <circle cx="41" cy="39" r="2.3" fill="#38BDF8" />
          <circle cx="53" cy="39" r="2.3" fill="#38BDF8" />
          <line x1="24" y1="37" x2="28" y2="37" stroke="#334155" strokeWidth="2.4" />
          <line x1="66" y1="37" x2="70" y2="37" stroke="#334155" strokeWidth="2.4" />
          <path d="M36 61 C36 56, 58 56, 58 61" fill="none" stroke="#334155" strokeWidth="2.2" />
        </g>
      </Frame>
    );
  }
  if (id === "semiconductor") {
    return (
      <Frame spine="#0F6349" ticker="SEMI">
        {/* Precision silicon microchip / IC die */}
        <g transform="translate(0, 2)" strokeLinecap="round" strokeLinejoin="round">
          {[37, 47, 57].map((pos) => (
            <g key={pos} stroke="#0F6349" strokeWidth="2">
              <line x1={pos} y1="20" x2={pos} y2="26" />
              <line x1={pos} y1="56" x2={pos} y2="62" />
              <line x1="26" y1={pos - 6} x2="32" y2={pos - 6} />
              <line x1="62" y1={pos - 6} x2="68" y2={pos - 6} />
            </g>
          ))}
          <rect x="32" y="26" width="30" height="30" rx="4" fill="#ECFDF5" stroke="#0F6349" strokeWidth="2.2" />
          <rect x="39" y="33" width="16" height="16" rx="2" fill="#0F6349" />
          <rect x="44" y="38" width="6" height="6" rx="1" fill="#D97706" />
        </g>
      </Frame>
    );
  }
  if (id === "baijiu") {
    return (
      <Frame spine="#B81C22" ticker="BAIJIU">
        {/* Classic porcelain baijiu bottle + small tasting cup */}
        <g transform="translate(0, 2)" strokeLinecap="round" strokeLinejoin="round">
          {/* Bottle */}
          <rect x="37" y="19" width="10" height="5" rx="1.5" fill="#B81C22" />
          <path
            d="M38 24 V29 C38 31, 31 33, 31 38 V57 C31 60, 33 61, 36 61 H48 C51 61, 53 60, 53 57 V38 C53 33, 46 31, 46 29 V24 Z"
            fill="#FFF7ED"
            stroke="#B81C22"
            strokeWidth="2.2"
          />
          <rect x="35" y="40" width="14" height="12" rx="1.5" fill="#B81C22" />
          <line x1="38.5" y1="44" x2="45.5" y2="44" stroke="#FDE68A" strokeWidth="1.6" />
          <line x1="39.5" y1="48" x2="44.5" y2="48" stroke="#FDE68A" strokeWidth="1.4" />
          {/* Small tasting cup beside bottle */}
          <path d="M58 49 H68 L66.5 59 C66.2 60.5, 65 61, 63 61 C61 61, 59.8 60.5, 59.5 59 Z" fill="#FEF3C7" stroke="#9A7B3E" strokeWidth="1.8" />
        </g>
      </Frame>
    );
  }
  if (id === "roadmap2027") {
    return (
      <Frame spine="#0F6349" ticker="2027">
        {/* Strategic rising trend + milestone nodes */}
        <g transform="translate(0, 2)" strokeLinecap="round" strokeLinejoin="round">
          <path d="M25 60 H69" stroke={coverLine} strokeWidth="1.6" />
          <path d="M27 54 L40 45 L51 48 L65 26" fill="none" stroke="#0F6349" strokeWidth="2.6" />
          <path d="M58 26 H65 V33" fill="none" stroke="#0F6349" strokeWidth="2.4" />
          <circle cx="27" cy="54" r="3" fill={coverBg} stroke="#0F6349" strokeWidth="2" />
          <circle cx="40" cy="45" r="3" fill={coverBg} stroke="#0F6349" strokeWidth="2" />
          <circle cx="51" cy="48" r="3" fill={coverBg} stroke="#D97706" strokeWidth="2" />
        </g>
      </Frame>
    );
  }
  if (id === "us-h2") {
    return (
      <Frame spine="#1E40AF" ticker="US·H2">
        {/* Market candlestick bars */}
        <g transform="translate(0, 2)" strokeLinecap="round">
          <line x1="31" y1="26" x2="31" y2="58" stroke="#DC2626" strokeWidth="1.8" />
          <rect x="27" y="34" width="8" height="16" rx="1.5" fill="#DC2626" />
          <line x1="47" y1="30" x2="47" y2="60" stroke="#0F6349" strokeWidth="1.8" />
          <rect x="43" y="36" width="8" height="15" rx="1.5" fill="#0F6349" />
          <line x1="63" y1="20" x2="63" y2="52" stroke="#1E40AF" strokeWidth="1.8" />
          <rect x="59" y="26" width="8" height="18" rx="1.5" fill="#1E40AF" />
        </g>
      </Frame>
    );
  }
  if (id === "h1") {
    return (
      <Frame spine="#0F6349" ticker="H1">
        {/* Asset allocation donut chart */}
        <g transform="translate(47, 42)">
          <circle cx="0" cy="0" r="17" fill="none" stroke="#E2E8F0" strokeWidth="7" />
          <circle
            cx="0"
            cy="0"
            r="17"
            fill="none"
            stroke="#0F6349"
            strokeWidth="7"
            strokeDasharray="48 107"
            transform="rotate(-90)"
          />
          <circle
            cx="0"
            cy="0"
            r="17"
            fill="none"
            stroke="#D97706"
            strokeWidth="7"
            strokeDasharray="28 107"
            strokeDashoffset="-52"
            transform="rotate(-90)"
          />
        </g>
      </Frame>
    );
  }
  return (
    <Frame spine={green} ticker="MACRO">
      {/* Global macro compass / globe */}
      <g transform="translate(47, 42)" fill="none" stroke={green} strokeWidth="2">
        <circle cx="0" cy="0" r="18" />
        <ellipse cx="0" cy="0" rx="8.5" ry="18" />
        <line x1="-18" y1="0" x2="18" y2="0" />
        <path d="M-14 -9 Q0 -5 14 -9" />
        <path d="M-14 9 Q0 5 14 9" />
      </g>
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
