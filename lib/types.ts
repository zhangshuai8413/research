export type Locale = "zh" | "en";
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
  | "sheet";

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

export type SheetKpi = {
  label: string;
  value: string;
  note?: string;
  tone?: "good" | "warn" | "bad" | "neutral";
};

export type SheetRow = {
  label: string;
  sublabel?: string;
  badge?: string;
  tone?: "good" | "warn" | "bad" | "neutral" | "info";
  cells: string[];
};

export type SheetData = {
  caption?: string;
  kpis?: SheetKpi[];
  headers: string[];
  rows: SheetRow[];
  callout?: CalloutBox;
};

/** Visual for chart layout — pick what fits the numbers. */
export type ChartKind = "bar" | "pie" | "line";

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
};

export type BookFrame = {
  title: string;
  points: string[];
};

export type Book = {
  id: string;
  shelf: Shelf;
  updated: string;
  /** Highlight on the hall page as a gentle first read for beginners. */
  beginnerPick?: boolean;
  /** Industry-specific reading frame shown above the TOC. */
  frame?: { zh: BookFrame; en: BookFrame };
  zh: { title: string; stance: string; blurb: string };
  en: { title: string; stance: string; blurb: string };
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
