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

export type RecentVisit = {
  ts: number;
  path: string;
  location: string;
  ip: string;
  device: string;
  source: string;
  staySec: number;
  scrollPct?: number;
};

export type EventInsights = {
  scrollCompletionRate: number;
  votes: { up: number; down: number };
  topGlossaryTerms: Array<{ term: string; count: number }>;
  eventCounts: Array<{ name: string; count: number }>;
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
  events: EventInsights;
  recentVisits: RecentVisit[];
};
