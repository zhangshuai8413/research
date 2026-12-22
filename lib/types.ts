export type Locale = "zh" | "en" | "ja" | "ko";
export type Shelf = "industry" | "company" | "allocation";

/** Page composition for a chapter. */
export type ChapterLayout =
  | "chart"
  | "thesis"
  | "timeline"
  | "compare"
  | "matrix"
  | "bridge"
  | "flow"
  | "scenarios"
  | "horizons"
  | "diagram"
  | "sheet"
  | "sankey"
  | "mermaid";

export type CalloutBox = {
  title: string;
  body: string;
  tone?: "tip" | "warn" | "info";
};

export type DiagramNode = {
  title: string;
  badge?: string;
  metric?: string;
  note: string;
};

export type DiagramGroup = {
  title: string;
  subtitle?: string;
  tone?: "core" | "growth" | "risk" | "capital";
  nodes: DiagramNode[];
};

export type DiagramRelation = {
  from: string;
  to: string;
  label: string;
  tone?: "good" | "warn" | "neutral";
};

export type DiagramTrackStep = {
  step: string;
  title: string;
  badge?: string;
  metric?: string;
  note: string;
};

export type DiagramTrack = {
  title: string;
  subtitle?: string;
  tone?: "core" | "risk" | "neutral";
  steps: DiagramTrackStep[];
};

export type DiagramData = {
  mode: "architecture" | "flowchart";
  caption?: string;
  groups?: DiagramGroup[];
  relations?: DiagramRelation[];
  tracks?: DiagramTrack[];
  callout?: CalloutBox;
};

export type MermaidData = {
  /** Mermaid diagram definition (flowchart, sequenceDiagram, stateDiagram-v2, erDiagram, mindmap, etc.). */
  code: string;
  title?: string;
  caption?: string;
  callout?: CalloutBox;
};

export type SheetKpi = {
  label: string;
  value: string;
  note?: string;
  tone?: "good" | "warn" | "bad" | "neutral";
};

export type SheetCellTone = "good" | "warn" | "bad" | "neutral" | "highlight";

export type SheetCellObject = {
  text: string;
  /** Optional cell-level heatmap or status highlight. */
  tone?: SheetCellTone;
  /** Optional status traffic-light dot (green / amber / red / neutral). */
  status?: "good" | "warn" | "bad" | "neutral";
  /** Optional Beat/Miss or YoY/QoQ delta pill rendered beneath or beside text. */
  delta?: string;
  deltaTone?: "good" | "bad" | "neutral";
  /** Optional inline mini trend line (e.g. 6–12 quarters). */
  sparkline?: number[];
  /** Optional inline 0–100 progress bar (e.g. utilization, OBM share, completion). */
  progress?: number;
  /** Optional alignment override (numbers right-aligned). */
  align?: "left" | "right" | "center";
};

export type SheetCellValue = string | SheetCellObject;

export type SheetRow = {
  label: string;
  sublabel?: string;
  badge?: string;
  tone?: "good" | "warn" | "bad" | "neutral" | "info";
  /** Optional financial statement hierarchy indentation (0 = root, 1 = sub-item, 2 = leaf). */
  indent?: 0 | 1 | 2;
  /** Optional accounting row styling (subtotal line, double-underline total, or section divider). */
  rowKind?: "normal" | "subtotal" | "total" | "section";
  cells: SheetCellValue[];
};

export type SheetData = {
  caption?: string;
  kpis?: SheetKpi[];
  headers: string[];
  rows: SheetRow[];
  callout?: CalloutBox;
};

/** Visual for chart layout — pick what fits the numbers. */
export type ChartKind = "bar" | "pie" | "line" | "combo" | "stacked" | "scatter";

export type ComboChartData = {
  caption?: string;
  categories: string[];
  barName: string;
  barValues: number[];
  barSuffix: string;
  lineName: string;
  lineValues: number[];
  lineSuffix: string;
};

export type StackedSeries = {
  name: string;
  values: number[];
};

export type StackedChartData = {
  caption?: string;
  categories: string[];
  series: StackedSeries[];
  suffix: string;
  /** Normalize each column to 100% share instead of raw totals. */
  asPercent?: boolean;
};

export type ScatterPoint = {
  label: string;
  x: number;
  y: number;
  /** Optional relative weight (e.g. market cap) for bubble radius. */
  size?: number;
  /** Highlight the focus company. */
  highlight?: boolean;
  note?: string;
};

export type ScatterChartData = {
  caption?: string;
  xLabel: string;
  xSuffix?: string;
  yLabel: string;
  ySuffix?: string;
  /** Optional crosshair baselines (e.g. peer median or industry average). */
  xMid?: number;
  yMid?: number;
  /** Optional quadrant labels: [topRight, topLeft, bottomLeft, bottomRight]. */
  quadrants?: [string, string, string, string];
  points: ScatterPoint[];
};

export type SankeyNode = {
  id: string;
  label: string;
  value: number;
  display: string;
  /** Left-to-right column stage (0, 1, 2, ...). */
  column: number;
  tone?: "core" | "profit" | "cost" | "neutral";
  sublabel?: string;
};

export type SankeyLink = {
  from: string;
  to: string;
  value: number;
  tone?: "core" | "profit" | "cost" | "neutral";
};

export type SankeyData = {
  caption?: string;
  nodes: SankeyNode[];
  links: SankeyLink[];
  callout?: CalloutBox;
};

export type ChapterAppendix = {
  title: string;
  intro?: string;
  items?: Array<{ label: string; value: string; note?: string }>;
  body?: string;
};

export type ChapterFormula = {
  title?: string;
  /** Readable mathematical/valuation expression (e.g. EV = Σ FCFₜ / (1 + WACC)ᵗ + TV). */
  expression: string;
  variables?: Array<{ symbol: string; meaning: string; value?: string }>;
  note?: string;
};

export type ChapterFootnote = {
  id: string;
  text: string;
};

export type BridgeStep = {
  label: string;
  value: number;
  kind: "base" | "add" | "sub" | "total";
  display: string;
  note: string;
};

export type FlowStage = {
  title: string;
  badge: string;
  tone?: "fast" | "mid" | "long" | "warn";
  bottleneck: string;
  catalyst: string;
  result: string;
  metric: string;
};

export type ScenarioCard = {
  tag: string;
  title: string;
  headline: string;
  tone?: "bull" | "base" | "bear";
  split?: {
    leftPct: number;
    leftLabel: string;
    rightPct: number;
    rightLabel: string;
  };
  range?: {
    min: number;
    max: number;
    scaleMax: number;
    baseline?: number;
    baselineLabel?: string;
    unit: string;
  };
  metrics: Array<{ label: string; value: string }>;
  premise: string;
  verdict: string;
};

export type WatchGauge = {
  index: string;
  label: string;
  signal: string;
};

export type HorizonTier = {
  horizon: string;
  altitude: string;
  title: string;
  vision: string;
  milestones: string[];
  unlock: string;
  tone?: "near" | "mid" | "far";
};

export type ThesisPoint = {
  judge: string;
  anchor: string;
  so: string;
  /** Optional vivid A-vs-B contrast shown above the anchor. */
  contrast?: {
    left: string;
    leftLabel: string;
    right: string;
    rightLabel: string;
  };
};

export type TimelineEvent = {
  when: string;
  what: string;
};

export type CompareSide = {
  name: string;
  lines: string[];
};

export type MatrixRow = {
  label: string;
  cells: string[];
};

export type DeepDivePoint = {
  label: string;
  value?: string;
  text: string;
};

export type DeepDiveMore = {
  buttonLabel: string;
  title: string;
  intro?: string;
  items?: { label: string; value: string; note?: string }[];
  body?: string;
};

export type DeepDiveItem = {
  /** Hook question shown on the collapsed disclosure pill (Layer 1 -> Layer 2). */
  prompt: string;
  /** Optional short badge next to the hook question (e.g. "深度拆解", "风险账本"). */
  tag?: string;
  /** Optional 1-line lead summary shown at top of Layer 2. */
  summary?: string;
  /** Structured plain-language breakdown items inside Layer 2. */
  points: DeepDivePoint[];
  /** Optional Layer 3 modal/bottom-sheet drawer with raw numbers & schedules. */
  more?: DeepDiveMore;
};

export type ChapterCopy = {
  title: string;
  stance?: string;
  summary?: string;
  categories?: string[];
  seriesName?: string;
  suffix?: string;
  points?: ThesisPoint[];
  timeline?: TimelineEvent[];
  compare?: { left: CompareSide; right: CompareSide };
  matrix?: { headers: string[]; rows: MatrixRow[] };
  bridge?: { caption: string; steps: BridgeStep[] };
  flow?: { caption?: string; kickers?: [string, string, string]; stages: FlowStage[] };
  scenarios?: { caption?: string; cards: ScenarioCard[]; gauges?: { title: string; items: WatchGauge[] } };
  horizons?: { caption?: string; tiers: HorizonTier[] };
  diagram?: DiagramData;
  sheet?: SheetData;
  comboChart?: ComboChartData;
  stackedChart?: StackedChartData;
  scatterChart?: ScatterChartData;
  sankey?: SankeyData;
  /** Optional Mermaid diagram (used as primary visual when layout === "mermaid", or supplementary visual on any other layout). */
  mermaid?: MermaidData;
  /** Optional valuation / financial formula card with variable definitions. */
  formula?: ChapterFormula;
  /** Optional progressive disclosure cards: Layer 1 hook -> Layer 2 breakdown -> Layer 3 bottom-sheet raw schedule. */
  deepDives?: DeepDiveItem[];
  /** Optional collapsible accounting reconciliation / raw schedule drawer at bottom of chapter. */
  appendix?: ChapterAppendix;
  /** Optional numbered editorial footnotes (matching Markdown [^1] references). */
  footnotes?: ChapterFootnote[];
  /** Optional dedicated ear-first spoken commentary paragraphs for listen-while-reading mode (skips dense tables/charts). */
  audioScript?: string[];
};

export type Chapter = {
  id: string;
  released: boolean;
  layout?: ChapterLayout;
  chart?: ChartKind;
  values?: number[];
  source?: string;
  zh: ChapterCopy;
  en?: ChapterCopy;
  ja?: ChapterCopy;
  ko?: ChapterCopy;
};

export type BookFrame = {
  title: string;
  points: string[];
};

export type BookCopy = {
  title: string;
  stance: string;
  blurb: string;
};

export type Book = {
  id: string;
  shelf: Shelf;
  updated: string;
  /** Highlight on the hall page as a gentle first read for beginners. */
  beginnerPick?: boolean;
  /** Industry-specific reading frame shown above the TOC. */
  frame?: { zh: BookFrame; en?: BookFrame; ja?: BookFrame; ko?: BookFrame };
  zh: BookCopy;
  en?: BookCopy;
  ja?: BookCopy;
  ko?: BookCopy;
  chapters: Chapter[];
};

export type QuestionStatus = "new" | "accepted" | "ignored" | "shipped";

export type Question = {
  id: string;
  createdAt: string;
  locale: Locale;
  bookId: string;
  chapterId: string;
  body: string;
  status: QuestionStatus;
  env: "development" | "test" | "production";
};
