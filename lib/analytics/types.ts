import type { ParsedDeviceProfile } from "./device";

export type AnalyticsEventType = "pageview" | "heartbeat" | "leave" | "event";

export type AnalyticsEvent = {
  appId: string;
  type: AnalyticsEventType;
  sessionId: string;
  visitorId?: string;
  path: string;
  title?: string;
  referrer?: string;
  /** Visible time on this page, in milliseconds. */
  ms?: number;
  ts: number;
  ua?: string;
  ip?: string;
  ipHash?: string;
  location?: string;
  eventName?: string;
  meta?: Record<string, unknown>;
};

export type PathStat = {
  path: string;
  title?: string;
  views: number;
  avgStaySec: number;
};

export type BookStat = {
  bookId: string;
  views: number;
  sessions: number;
  avgStaySec: number;
  chapterViews: number;
  tocViews: number;
};

export type WorkStat = {
  workId: string;
  title?: string;
  path: string;
  views: number;
  sessions: number;
  avgStaySec: number;
  locations?: Array<{ name: string; sessions: number }>;
};

export type DaySummary = {
  date: string;
  appId: string;
  pageviews: number;
  sessions: number;
  avgStaySec: number;
  totalStaySec: number;
  topPaths: PathStat[];
};

export type RecentVisitPage = {
  path: string;
  title?: string;
  ts: number;
  staySec: number;
  scrollPct?: number;
};

export type VisitorIpRecord = {
  ip: string;
  location: string;
  isp?: string;
  isProxy?: boolean;
  lastTs: number;
};

export type VisitorActionItem = {
  ts: number;
  kind: string;
  path: string;
  detail?: string;
};

export type VisitorAccountInfo = {
  userId: string;
  /** Login provider when known (e.g. "google", "facebook", "email"); unification always uses canonical userId. */
  provider?: string;
  email?: string;
  name?: string;
};

export type VisitorDeviceRecord = {
  deviceLabel: string;
  osLabel: string;
  browser: string;
  appHost?: string;
  deviceFp?: string;
  screen?: string;
  ip: string;
  location: string;
  isp?: string;
  isProxy?: boolean;
  sessionCount: number;
  viewCount: number;
  firstTs: number;
  lastTs: number;
  ips?: string[];
};

export type RecentVisit = {
  ts: number;
  path: string;
  title?: string;
  location: string;
  ip: string;
  device: string;
  source: string;
  staySec: number;
  scrollPct?: number;
  /** Total pageviews for this unique visitor/IP in the selected range. */
  visitCount?: number;
  /** Distinct entry sessions for this unique visitor/IP in the selected range. */
  sessionCount?: number;
  /** Distinct entry sessions within 24 hours of this visitor's latest activity. */
  last24hSessions?: number;
  /** Total pageviews within 24 hours of this visitor's latest activity. */
  last24hViews?: number;
  /** Most recently opened unique paths (latest first, up to 6). */
  recentPaths?: string[];
  /** Detailed list of recently opened pages (latest first, up to 15) with Chinese titles & metrics. */
  recentPages?: RecentVisitPage[];
  /** Full parsed hardware, OS, host app, ISP, proxy, screen, and locale telemetry. */
  tech?: ParsedDeviceProfile;
  /** Raw User-Agent string for deep inspection. */
  rawUa?: string;
  /** All distinct IPs / network nodes seen for this visitor across IP switches. */
  ipHistory?: VisitorIpRecord[];
  /** Number of distinct browser/app storage identities automatically unified into this single device user. */
  unifiedIdentities?: number;
  /** Authenticated Google account info when this visitor signed in (merges iPad/iPhone/Mac into one user). */
  account?: VisitorAccountInfo;
  /** Per-device login & network breakdown for this user (especially useful for multi-device Google logins). */
  deviceLogins?: VisitorDeviceRecord[];
  /** Interactive events performed by this visitor (copied snippets, glossary clicks, votes, deep dives). */
  actions?: VisitorActionItem[];
};

export type CopySnippetStat = {
  snippet: string;
  length: number;
  path: string;
  title?: string;
  ts: number;
  count: number;
};

export type DimensionStat = {
  name: string;
  views: number;
  sessions: number;
};

export type TechEnvironmentInsights = {
  vendors: DimensionStat[];
  models: DimensionStat[];
  osList: DimensionStat[];
  browsersAndApps: DimensionStat[];
  isps: DimensionStat[];
  screens: DimensionStat[];
  languages: DimensionStat[];
  timezones?: DimensionStat[];
  themes: DimensionStat[];
  proxySessions: number;
  totalGeoSessions: number;
  avgTtfbMs?: number;
  avgDomMs?: number;
};

export type EventInsights = {
  scrollCompletionRate: number;
  votes: { up: number; down: number };
  topGlossaryTerms: Array<{ term: string; count: number }>;
  eventCounts: Array<{ name: string; count: number }>;
  copySnippets?: CopySnippetStat[];
  jsErrors: number;
};

export type RangeSummary = {
  appId: string;
  profile: "research" | "logoDesign" | "generic";
  from: string;
  to: string;
  pageviews: number;
  sessions: number;
  uniqueVisitors: number;
  uniqueIps: number;
  returningRate: number;
  avgStaySec: number;
  /** Share of page stays shorter than 5 seconds. */
  bounceRate: number;
  locales: Array<{ locale: string; views: number; sessions: number }>;
  funnel: {
    hall: number;
    book: number;
    chapter: number;
  };
  /** logoDesign: home / about / work detail */
  siteFunnel: {
    home: number;
    about: number;
    work: number;
    other: number;
  };
  books: BookStat[];
  topChapters: Array<{
    bookId: string;
    chapterId: string;
    path: string;
    views: number;
    avgStaySec: number;
  }>;
  works: WorkStat[];
  days: DaySummary[];
  topPaths: PathStat[];
  locations?: Array<{ name: string; count: number; sessions: number }>;
  sources: Array<{ name: string; views: number; sessions: number }>;
  devices: Array<{ name: string; views: number; sessions: number }>;
  techInsights?: TechEnvironmentInsights;
  events: EventInsights;
  recentVisits: RecentVisit[];
};

export type FeedbackStatus = "new" | "accepted" | "ignored" | "shipped";
export type FeedbackEnv = "development" | "test" | "production";
export type FeedbackKind = "question" | "vote" | "feedback";

export type FeedbackAttachmentMeta = {
  id: string;
  feedbackId: string;
  filename: string;
  mimeType: string;
  sizeBytes: number;
  kind: "image" | "file";
  createdAt: string;
};

export type FeedbackItem = {
  id: string;
  appId?: string;
  createdAt: string;
  locale: string;
  bookId: string;
  chapterId: string;
  kind?: FeedbackKind;
  body: string;
  pagePath?: string;
  contact?: string;
  status: FeedbackStatus;
  env: FeedbackEnv;
  ip?: string;
  location?: string;
  sessionId?: string;
  visitorId?: string;
  attachments?: FeedbackAttachmentMeta[];
};
