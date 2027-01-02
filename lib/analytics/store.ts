import { promises as fs } from "fs";
import path from "path";
import { parseDetailedDevice, type ParsedDeviceProfile } from "./device";
import { parseDevice, parseSource } from "./geo";
import type {
  AnalyticsEvent,
  BookStat,
  CopySnippetStat,
  DaySummary,
  DimensionStat,
  EventInsights,
  PathStat,
  RangeSummary,
  RecentVisit,
  RecentVisitPage,
  TechEnvironmentInsights,
  VisitorAccountInfo,
  VisitorActionItem,
  VisitorDeviceRecord,
  VisitorIpRecord,
} from "./types";

type AnalyticsDatabase = {
  prepare(query: string): {
    bind(...values: unknown[]): {
      run(): Promise<unknown>;
      all<T>(): Promise<{ results?: T[] }>;
    };
  };
};

type StoredEvent = {
  type: AnalyticsEvent["type"];
  session_id: string;
  visitor_id?: string | null;
  path: string;
  title: string | null;
  referrer: string | null;
  ms: number | null;
  ts: number;
  ua: string | null;
  ip?: string | null;
  ip_hash?: string | null;
  location?: string | null;
  event_name?: string | null;
  meta?: string | null;
};

async function analyticsDatabase(): Promise<AnalyticsDatabase | null> {
  try {
    const { getCloudflareContext } = await import("@opennextjs/cloudflare");
    const { env } = await getCloudflareContext({ async: true });
    const database = (env as { ANALYTICS_DB?: AnalyticsDatabase }).ANALYTICS_DB;
    return database ?? null;
  } catch {
    return null;
  }
}

const ROOT = path.join(process.cwd(), "data", "analytics");

function dayKey(ts: number) {
  return new Date(ts).toISOString().slice(0, 10);
}

function fileFor(appId: string, date: string) {
  return path.join(ROOT, appId, `${date}.jsonl`);
}

export function allowedAppIds(): string[] {
  const raw = process.env.ANALYTICS_APP_IDS ?? "research,logoDesign";
  return raw
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
}

export function isAllowedAppId(appId: string) {
  return allowedAppIds().includes(appId);
}

function rowToEvent(appId: string, row: StoredEvent): AnalyticsEvent {
  let meta: Record<string, unknown> | undefined;
  if (row.meta) {
    try {
      const parsed = JSON.parse(row.meta);
      if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
        meta = parsed as Record<string, unknown>;
      }
    } catch {
      // ignore malformed meta
    }
  }
  return {
    appId,
    type: row.type,
    sessionId: row.session_id,
    visitorId: row.visitor_id || undefined,
    path: row.path,
    title: row.title || undefined,
    referrer: row.referrer || undefined,
    ms: typeof row.ms === "number" ? row.ms : undefined,
    ts: row.ts,
    ua: row.ua || undefined,
    ip: row.ip || undefined,
    ipHash: row.ip_hash || undefined,
    location: row.location || undefined,
    eventName: row.event_name || undefined,
    meta,
  };
}

export async function appendEvent(event: AnalyticsEvent) {
  const database = await analyticsDatabase();
  if (database) {
    const metaJson = event.meta ? JSON.stringify(event.meta) : null;
    try {
      await database
        .prepare(
          `INSERT INTO analytics_events
           (app_id, day, type, session_id, visitor_id, path, title, referrer, ms, ts, ua, ip, ip_hash, location, event_name, meta)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        )
        .bind(
          event.appId,
          dayKey(event.ts),
          event.type,
          event.sessionId,
          event.visitorId ?? null,
          event.path,
          event.title ?? null,
          event.referrer ?? null,
          event.ms ?? null,
          event.ts,
          event.ua ?? null,
          event.ip ?? null,
          event.ipHash ?? null,
          event.location ?? null,
          event.eventName ?? null,
          metaJson,
        )
        .run();
      return;
    } catch (error) {
      console.error("[analytics] appendEvent insert failed", {
        appId: event.appId,
        type: event.type,
        eventName: event.eventName,
        error: error instanceof Error ? error.message : String(error),
      });
      throw error;
    }
  }
  if (process.env.APP_ENV === "production" || process.env.APP_ENV === "test") {
    throw new Error("analytics database is not bound");
  }
  const file = fileFor(event.appId, dayKey(event.ts));
  await fs.mkdir(path.dirname(file), { recursive: true });
  await fs.appendFile(file, `${JSON.stringify(event)}\n`, "utf8");
}

async function readDayEvents(appId: string, date: string): Promise<AnalyticsEvent[]> {
  const database = await analyticsDatabase();
  if (database) {
    try {
      const result = await database
        .prepare(
          `SELECT type, session_id, visitor_id, path, title, referrer, ms, ts, ua, ip, ip_hash, location, event_name, meta
           FROM analytics_events
           WHERE app_id = ? AND day = ?
           ORDER BY ts ASC`,
        )
        .bind(appId, date)
        .all<StoredEvent>();
      return (result.results ?? []).map((row) => rowToEvent(appId, row));
    } catch {
      const result = await database
        .prepare(
          `SELECT type, session_id, path, title, referrer, ms, ts, ua, ip, location
           FROM analytics_events
           WHERE app_id = ? AND day = ?
           ORDER BY ts ASC`,
        )
        .bind(appId, date)
        .all<StoredEvent>();
      return (result.results ?? []).map((row) => rowToEvent(appId, row));
    }
  }
  if (process.env.APP_ENV === "production" || process.env.APP_ENV === "test") {
    throw new Error("analytics database is not bound");
  }
  try {
    const text = await fs.readFile(fileFor(appId, date), "utf8");
    const events: AnalyticsEvent[] = [];
    for (const raw of text.split("\n")) {
      const line = raw.trim();
      if (!line) continue;
      try {
        events.push(JSON.parse(line) as AnalyticsEvent);
      } catch {
        // skip corrupt lines
      }
    }
    return events;
  } catch {
    return [];
  }
}

type RouteInfo = {
  locale?: string;
  kind: "hall" | "book" | "chapter" | "other";
  bookId?: string;
  chapterId?: string;
};

type SiteRoute = {
  kind: "home" | "about" | "work" | "other";
  workId?: string;
};

function profileOf(appId: string): RangeSummary["profile"] {
  if (appId === "research") return "research";
  if (appId === "logoDesign") return "logoDesign";
  return "generic";
}

function parseRoute(pathname: string): RouteInfo {
  const parts = pathname.split("?")[0].split("/").filter(Boolean);
  if (parts.length === 0) return { kind: "other" };
  const locale =
    parts[0] === "zh" || parts[0] === "en" || parts[0] === "ja" || parts[0] === "ko"
      ? parts[0]
      : undefined;
  if (!locale) return { kind: "other" };
  if (parts.length === 1) return { locale, kind: "hall" };
  if (parts.length === 2) return { locale, kind: "book", bookId: parts[1] };
  if (parts.length >= 3) {
    return { locale, kind: "chapter", bookId: parts[1], chapterId: parts[2] };
  }
  return { locale, kind: "other" };
}

function parseSiteRoute(fullPath: string): SiteRoute {
  const pathname = fullPath.split("?")[0] || "/";
  if (pathname === "/" || pathname === "") return { kind: "home" };
  if (pathname === "/about" || pathname === "/about/") return { kind: "about" };
  const work = pathname.match(/^\/works\/([a-zA-Z0-9_-]+)\/?$/);
  if (work) return { kind: "work", workId: work[1] };
  return { kind: "other" };
}

function stayMap(events: AnalyticsEvent[]) {
  const stayByKey = new Map<string, number>();
  for (const event of events) {
    if ((event.type === "leave" || event.type === "heartbeat") && typeof event.ms === "number" && event.ms >= 0) {
      const key = `${event.sessionId}::${event.path}`;
      stayByKey.set(key, Math.max(stayByKey.get(key) ?? 0, event.ms));
    }
  }
  return stayByKey;
}

function avg(list: number[]) {
  if (!list.length) return 0;
  return Math.round(list.reduce((a, b) => a + b, 0) / list.length);
}

function summarizeDay(appId: string, date: string, events: AnalyticsEvent[]): DaySummary {
  const pageviews = events.filter((event) => event.type === "pageview").length;
  const sessions = new Set(events.map((event) => event.sessionId)).size;
  const stayByKey = stayMap(events);
  const stays = [...stayByKey.values()];
  const totalStaySec = Math.round(stays.reduce((sum, ms) => sum + ms, 0) / 1000);
  const avgStaySec = stays.length ? Math.round(totalStaySec / stays.length) : 0;

  const pathViews = new Map<string, number>();
  const pathStay = new Map<string, number[]>();
  for (const event of events) {
    if (event.type === "pageview") pathViews.set(event.path, (pathViews.get(event.path) ?? 0) + 1);
  }
  for (const [key, ms] of stayByKey) {
    const pathName = key.split("::").slice(1).join("::");
    const list = pathStay.get(pathName) ?? [];
    list.push(ms);
    pathStay.set(pathName, list);
  }

  const topPaths: PathStat[] = [...pathViews.entries()]
    .map(([pathName, views]) => ({
      path: pathName,
      views,
      avgStaySec: Math.round(avg(pathStay.get(pathName) ?? []) / 1000),
    }))
    .sort((a, b) => b.views - a.views)
    .slice(0, 20);

  return { date, appId, pageviews, sessions, avgStaySec, totalStaySec, topPaths };
}

function eachDate(from: string, to: string) {
  const out: string[] = [];
  const cursor = new Date(`${from}T00:00:00.000Z`);
  const end = new Date(`${to}T00:00:00.000Z`);
  while (cursor <= end) {
    out.push(cursor.toISOString().slice(0, 10));
    cursor.setUTCDate(cursor.getUTCDate() + 1);
  }
  return out;
}

function cleanWorkTitle(raw?: string | null): string | undefined {
  if (!raw) return undefined;
  const parts = raw.split(" · ");
  return parts[0].trim() || raw;
}

export async function summarizeRange(appId: string, from: string, to: string): Promise<RangeSummary> {
  const days: DaySummary[] = [];
  const allEvents: AnalyticsEvent[] = [];

  for (const date of eachDate(from, to)) {
    const events = await readDayEvents(appId, date);
    allEvents.push(...events);
    if (!events.length) {
      days.push({
        date,
        appId,
        pageviews: 0,
        sessions: 0,
        avgStaySec: 0,
        totalStaySec: 0,
        topPaths: [],
      });
      continue;
    }
    days.push(summarizeDay(appId, date, events));
  }

  const pageviews = allEvents.filter((event) => event.type === "pageview").length;
  const sessions = new Set(allEvents.map((event) => event.sessionId)).size;
  const stayByKey = stayMap(allEvents);
  const stays = [...stayByKey.values()];
  const avgStaySec = stays.length ? Math.round(avg(stays) / 1000) : 0;
  const bounceRate = stays.length
    ? Math.round((stays.filter((ms) => ms < 5000).length / stays.length) * 100)
    : 0;

  const localeMap = new Map<string, { views: number; sessions: Set<string> }>();
  const funnel = { hall: 0, book: 0, chapter: 0 };
  const siteFunnel = { home: 0, about: 0, work: 0, other: 0 };
  const bookMap = new Map<string, { views: number; sessions: Set<string>; stays: number[]; chapterViews: number; tocViews: number }>();
  const chapterMap = new Map<string, { bookId: string; chapterId: string; path: string; views: number; stays: number[] }>();
  const workMap = new Map<
    string,
    {
      path: string;
      title?: string;
      views: number;
      sessions: Set<string>;
      stays: number[];
      locations: Map<string, Set<string>>;
    }
  >();
  const locationMap = new Map<string, { count: number; sessions: Set<string> }>();
  const pathViews = new Map<string, number>();
  const pathStay = new Map<string, number[]>();

  for (const event of allEvents) {
    if (event.type !== "pageview") continue;

    if (event.location && event.location !== "未知地域") {
      const loc = locationMap.get(event.location) ?? { count: 0, sessions: new Set<string>() };
      loc.count += 1;
      loc.sessions.add(event.sessionId);
      locationMap.set(event.location, loc);
    }

    pathViews.set(event.path, (pathViews.get(event.path) ?? 0) + 1);

    const site = parseSiteRoute(event.path);
    siteFunnel[site.kind] += 1;
    if (site.kind === "work" && site.workId) {
      const work = workMap.get(site.workId) ?? {
        path: event.path.split("?")[0],
        title: cleanWorkTitle(event.title),
        views: 0,
        sessions: new Set<string>(),
        stays: [],
        locations: new Map<string, Set<string>>(),
      };
      if (!work.title && event.title) {
        work.title = cleanWorkTitle(event.title);
      }
      work.views += 1;
      work.sessions.add(event.sessionId);
      if (event.location && event.location !== "未知地域") {
        const locSet = work.locations.get(event.location) ?? new Set<string>();
        locSet.add(event.sessionId);
        work.locations.set(event.location, locSet);
      }
      workMap.set(site.workId, work);
    }

    const route = parseRoute(event.path);
    const locale = route.locale ?? "other";
    const localeRow = localeMap.get(locale) ?? { views: 0, sessions: new Set<string>() };
    localeRow.views += 1;
    localeRow.sessions.add(event.sessionId);
    localeMap.set(locale, localeRow);

    if (route.kind === "hall") funnel.hall += 1;
    if (route.kind === "book") funnel.book += 1;
    if (route.kind === "chapter") funnel.chapter += 1;

    if (route.bookId) {
      const book = bookMap.get(route.bookId) ?? {
        views: 0,
        sessions: new Set<string>(),
        stays: [],
        chapterViews: 0,
        tocViews: 0,
      };
      book.views += 1;
      book.sessions.add(event.sessionId);
      if (route.kind === "book") book.tocViews += 1;
      if (route.kind === "chapter") book.chapterViews += 1;
      bookMap.set(route.bookId, book);
    }

    if (route.kind === "chapter" && route.bookId && route.chapterId) {
      const key = `${route.bookId}/${route.chapterId}`;
      const chapter = chapterMap.get(key) ?? {
        bookId: route.bookId,
        chapterId: route.chapterId,
        path: event.path,
        views: 0,
        stays: [],
      };
      chapter.views += 1;
      chapterMap.set(key, chapter);
    }
  }

  for (const [key, ms] of stayByKey) {
    const pathName = key.split("::").slice(1).join("::");
    const list = pathStay.get(pathName) ?? [];
    list.push(ms);
    pathStay.set(pathName, list);
    const route = parseRoute(pathName);
    if (route.bookId) {
      const book = bookMap.get(route.bookId);
      if (book) book.stays.push(ms);
    }
    if (route.kind === "chapter" && route.bookId && route.chapterId) {
      const chapter = chapterMap.get(`${route.bookId}/${route.chapterId}`);
      if (chapter) chapter.stays.push(ms);
    }
    const site = parseSiteRoute(pathName);
    if (site.kind === "work" && site.workId) {
      const work = workMap.get(site.workId);
      if (work) work.stays.push(ms);
    }
  }

  const topPaths: PathStat[] = [...pathViews.entries()]
    .map(([pathName, views]) => {
      const cleanPath = pathName.split("?")[0] || "/";
      const site = parseSiteRoute(cleanPath);
      const workTitle = site.kind === "work" && site.workId ? workMap.get(site.workId)?.title : undefined;
      return {
        path: pathName,
        title: workTitle,
        views,
        avgStaySec: Math.round(avg(pathStay.get(pathName) ?? []) / 1000),
      };
    })
    .sort((a, b) => b.views - a.views)
    .slice(0, 20);

  const books: BookStat[] = [...bookMap.entries()]
    .map(([bookId, value]) => ({
      bookId,
      views: value.views,
      sessions: value.sessions.size,
      avgStaySec: Math.round(avg(value.stays) / 1000),
      chapterViews: value.chapterViews,
      tocViews: value.tocViews,
    }))
    .sort((a, b) => b.views - a.views);

  const topChapters = [...chapterMap.values()]
    .map((row) => ({
      bookId: row.bookId,
      chapterId: row.chapterId,
      path: row.path,
      views: row.views,
      avgStaySec: Math.round(avg(row.stays) / 1000),
    }))
    .sort((a, b) => b.views - a.views)
    .slice(0, 15);

  const works = [...workMap.entries()]
    .map(([workId, value]) => ({
      workId,
      title: value.title,
      path: value.path,
      views: value.views,
      sessions: value.sessions.size,
      avgStaySec: Math.round(avg(value.stays) / 1000),
      locations: [...value.locations.entries()]
        .map(([name, set]) => ({ name, sessions: set.size }))
        .sort((a, b) => b.sessions - a.sessions),
    }))
    .sort((a, b) => b.views - a.views)
    .slice(0, 20);

  const locales = [...localeMap.entries()]
    .map(([locale, value]) => ({
      locale,
      views: value.views,
      sessions: value.sessions.size,
    }))
    .sort((a, b) => b.views - a.views);

  const locations = [...locationMap.entries()]
    .map(([name, val]) => ({
      name,
      count: val.count,
      sessions: val.sessions.size,
    }))
    .sort((a, b) => b.sessions - a.sessions || b.count - a.count);

  // Visitor / IP / Returning rate
  const visitorSessions = new Map<string, Set<string>>();
  const visitorDays = new Map<string, Set<string>>();
  const uniqueIpSet = new Set<string>();
  const sourceMap = new Map<string, { views: number; sessions: Set<string> }>();
  const deviceMap = new Map<string, { views: number; sessions: Set<string> }>();
  const vendorMap = new Map<string, { views: number; sessions: Set<string> }>();
  const modelMap = new Map<string, { views: number; sessions: Set<string> }>();
  const osMap = new Map<string, { views: number; sessions: Set<string> }>();
  const appBrowserMap = new Map<string, { views: number; sessions: Set<string> }>();
  const ispMap = new Map<string, { views: number; sessions: Set<string> }>();
  const screenMap = new Map<string, { views: number; sessions: Set<string> }>();
  const langMap = new Map<string, { views: number; sessions: Set<string> }>();
  const tzMap = new Map<string, { views: number; sessions: Set<string> }>();
  const themeMap = new Map<string, { views: number; sessions: Set<string> }>();
  const proxySessionSet = new Set<string>();
  const geoSessionSet = new Set<string>();
  const ttfbSamples: number[] = [];
  const domSamples: number[] = [];

  const scrollByKey = new Map<string, number>();
  const glossaryMap = new Map<string, number>();
  const eventCountMap = new Map<string, number>();
  const copySnippetMap = new Map<string, CopySnippetStat>();
  const votes = { up: 0, down: 0 };
  let jsErrors = 0;

  const bumpDim = (
    map: Map<string, { views: number; sessions: Set<string> }>,
    key: string | undefined,
    sessionId: string,
  ) => {
    if (!key || key === "未知品牌" || key === "未知型号" || key === "未知系统") return;
    const row = map.get(key) ?? { views: 0, sessions: new Set<string>() };
    row.views += 1;
    row.sessions.add(sessionId);
    map.set(key, row);
  };

  const toDimList = (
    map: Map<string, { views: number; sessions: Set<string> }>,
    limit = 14,
  ): DimensionStat[] =>
    [...map.entries()]
      .map(([name, val]) => ({ name, views: val.views, sessions: val.sessions.size }))
      .sort((a, b) => b.sessions - a.sessions || b.views - a.views)
      .slice(0, limit);

  const resolveRawActor = (event: AnalyticsEvent): string => {
    const v = event.visitorId?.trim();
    if (v && !v.startsWith("vtmp_")) return `vid:${v}`;
    return `sess:${event.sessionId}`;
  };

  // Pre-pass: Smart Device Identity Resolution (Union-Find)
  // Unifies the same physical device across IP switches (Wi-Fi / 5G / VPN),
  // WeChat-to-Safari/Chrome jumps, and legacy/private sessions without persistent visitorId,
  // while avoiding false merges of unrelated users with identical iPhone models in different cities.
  const parentActor = new Map<string, string>();
  const findActor = (x: string): string => {
    let root = x;
    while (parentActor.has(root) && parentActor.get(root) !== root) {
      root = parentActor.get(root)!;
    }
    let curr = x;
    while (curr !== root) {
      const next = parentActor.get(curr) || root;
      parentActor.set(curr, root);
      curr = next;
    }
    if (!parentActor.has(root)) parentActor.set(root, root);
    return root;
  };
  const actorPriority = (id: string): number => {
    if (id.startsWith("uid:")) return 3;
    if (id.startsWith("vid:")) return 2;
    return 1;
  };
  const unionActors = (a: string, b: string) => {
    const ra = findActor(a);
    const rb = findActor(b);
    if (ra === rb) return;
    // Never merge two distinct authenticated Google accounts even if they share a device or IP
    if (ra.startsWith("uid:") && rb.startsWith("uid:")) return;
    // Prefer canonical authenticated account uid:* > persistent vid:* > sess:*
    if (actorPriority(rb) > actorPriority(ra)) {
      parentActor.set(ra, rb);
    } else {
      parentActor.set(rb, ra);
    }
  };

  const sessionActorMap = new Map<string, string>();
  const accountByUidActor = new Map<string, VisitorAccountInfo>();
  const ipFpAnchor = new Map<string, string>();
  const cityFpAnchor = new Map<string, { actor: string; ts: number }>();
  const proxyBridgeFpAnchor = new Map<string, { actor: string; ts: number; isProxy: boolean }>();
  const specificHwFpAnchor = new Map<string, { actor: string; ts: number; region?: string }>();
  const parsedPageviewCache = new WeakMap<AnalyticsEvent, ParsedDeviceProfile>();

  for (const event of allEvents) {
    const actor = resolveRawActor(event);
    findActor(actor);

    const authUserId =
      typeof event.meta?.authUserId === "string" && event.meta.authUserId.trim()
        ? event.meta.authUserId.trim()
        : undefined;
    if (authUserId) {
      const uidActor = `uid:${authUserId}`;
      findActor(uidActor);
      unionActors(uidActor, actor);
      const email =
        typeof event.meta?.authUserEmail === "string" && event.meta.authUserEmail.trim()
          ? event.meta.authUserEmail.trim()
          : undefined;
      const name =
        typeof event.meta?.authUserName === "string" && event.meta.authUserName.trim()
          ? event.meta.authUserName.trim()
          : undefined;
      const provider =
        typeof event.meta?.authProvider === "string" && event.meta.authProvider.trim()
          ? event.meta.authProvider.trim()
          : undefined;
      const prevAcc = accountByUidActor.get(uidActor);
      accountByUidActor.set(uidActor, {
        userId: authUserId,
        provider: provider || prevAcc?.provider,
        email: email || prevAcc?.email,
        name: name || prevAcc?.name,
      });
    }

    const prevSessActor = sessionActorMap.get(event.sessionId);
    if (prevSessActor) {
      unionActors(prevSessActor, actor);
    } else {
      sessionActorMap.set(event.sessionId, actor);
    }

    if (event.type !== "pageview") continue;
    const detailed = parseDetailedDevice(event.ua, event.meta, event.location);
    parsedPageviewCache.set(event, detailed);

    const fp = detailed.deviceFp;
    const conf = detailed.fpConfidence;
    if (!fp || !conf || conf === "low") continue;

    // Rule B: Exact same IP (ipHash) + same hardware fingerprint (e.g. WeChat -> Safari on same Wi-Fi/5G).
    // If only /16 masked IP is available (no ANALYTICS_IP_SALT), require high confidence + <=2h window.
    if (event.ipHash) {
      const k = `hash:${event.ipHash}::${fp}`;
      const prev = ipFpAnchor.get(k);
      if (prev) unionActors(prev, actor);
      else ipFpAnchor.set(k, actor);
    } else if (conf === "high" && event.ip && event.ip !== "—" && event.ip !== "本地开发") {
      const maskedKey = `mask:${event.ip}::${fp}::${detailed.osLabel}`;
      const prevMasked = cityFpAnchor.get(maskedKey);
      if (prevMasked && Math.abs(event.ts - prevMasked.ts) <= 2 * 3600 * 1000) {
        unionActors(prevMasked.actor, actor);
      }
      cityFpAnchor.set(maskedKey, { actor, ts: event.ts });
    }

    if (conf === "high") {
      const exactKey = `${fp}::${detailed.osLabel}`;

      // Rule C1: Same specific city + same high-confidence hardware fingerprint within 12 hours (Wi-Fi <-> 5G switch across apps/private mode)
      const loc = event.location;
      if (loc && loc !== "未知地域" && loc !== "本地开发" && loc !== "中国大陆") {
        const cityKey = `${loc}::${exactKey}`;
        const prevCity = cityFpAnchor.get(cityKey);
        if (prevCity && Math.abs(event.ts - prevCity.ts) <= 12 * 3600 * 1000) {
          unionActors(prevCity.actor, actor);
        }
        cityFpAnchor.set(cityKey, { actor, ts: event.ts });
      }

      // Rule C2: Direct domestic <-> Suspected domestic VPN switch on same high-confidence device within 6 hours
      const isProxy = Boolean(detailed.isProxySuspected);
      const prevBridge = proxyBridgeFpAnchor.get(exactKey);
      if (
        prevBridge &&
        prevBridge.isProxy !== isProxy &&
        Math.abs(event.ts - prevBridge.ts) <= 6 * 3600 * 1000
      ) {
        unionActors(prevBridge.actor, actor);
      }
      proxyBridgeFpAnchor.set(exactKey, { actor, ts: event.ts, isProxy });

      // Rule C3: Specific non-generic hardware build (exact Android rawModel or desktop unmasked GPU + screen) within 24 hours.
      // Guard against false merges of two distinct persistent visitors in different regions sharing a popular phone model.
      const hasSpecificBuild =
        Boolean(detailed.rawModel) ||
        Boolean(detailed.gpu && !/^Apple GPU$/i.test(detailed.gpu) && detailed.screen);
      if (hasSpecificBuild) {
        const region =
          loc && loc !== "未知地域" && loc !== "本地开发" && loc !== "中国大陆"
            ? loc.split(" · ")[0]
            : undefined;
        const prevHw = specificHwFpAnchor.get(exactKey);
        const sameRegion = Boolean(region && prevHw?.region && region === prevHw.region);
        const hasEphemeralActor =
          !actor.startsWith("vid:") || Boolean(prevHw && !prevHw.actor.startsWith("vid:"));
        if (
          prevHw &&
          (sameRegion || hasEphemeralActor) &&
          Math.abs(event.ts - prevHw.ts) <= 24 * 3600 * 1000
        ) {
          unionActors(prevHw.actor, actor);
        }
        specificHwFpAnchor.set(exactKey, { actor, ts: event.ts, region });
      }
    }
  }

  const resolveVisitorKey = (event: AnalyticsEvent): string => {
    const sessActor = sessionActorMap.get(event.sessionId);
    return findActor(sessActor || resolveRawActor(event));
  };

  const actionsByVisitor = new Map<string, VisitorActionItem[]>();
  const pushVisitorAction = (vKey: string, item: VisitorActionItem) => {
    const list = actionsByVisitor.get(vKey) ?? [];
    list.push(item);
    actionsByVisitor.set(vKey, list);
  };

  for (const event of allEvents) {
    const vid = resolveVisitorKey(event);
    const vs = visitorSessions.get(vid) ?? new Set<string>();
    vs.add(event.sessionId);
    visitorSessions.set(vid, vs);
    const vd = visitorDays.get(vid) ?? new Set<string>();
    vd.add(dayKey(event.ts));
    visitorDays.set(vid, vd);

    if (event.ipHash) {
      uniqueIpSet.add(event.ipHash);
    } else if (event.ip && event.ip !== "本地开发") {
      uniqueIpSet.add(event.ip);
    }

    if (event.type === "pageview") {
      const src = parseSource(event.referrer, event.path, event.ua, appId, event.meta);
      const srcRow = sourceMap.get(src) ?? { views: 0, sessions: new Set<string>() };
      srcRow.views += 1;
      srcRow.sessions.add(event.sessionId);
      sourceMap.set(src, srcRow);

      const dev = parseDevice(event.ua);
      const devRow = deviceMap.get(dev) ?? { views: 0, sessions: new Set<string>() };
      devRow.views += 1;
      devRow.sessions.add(event.sessionId);
      deviceMap.set(dev, devRow);

      const detailed =
        parsedPageviewCache.get(event) ?? parseDetailedDevice(event.ua, event.meta, event.location);
      bumpDim(vendorMap, detailed.vendor, event.sessionId);
      bumpDim(modelMap, detailed.hardwareLabel, event.sessionId);
      bumpDim(osMap, detailed.osLabel, event.sessionId);
      bumpDim(
        appBrowserMap,
        detailed.appHost ? `${detailed.appHost} (App 内置)` : detailed.browser,
        event.sessionId,
      );
      bumpDim(ispMap, detailed.isp, event.sessionId);
      bumpDim(screenMap, detailed.screen, event.sessionId);
      bumpDim(langMap, detailed.lang, event.sessionId);
      bumpDim(
        tzMap,
        detailed.tz || (detailed.cfTz ? `${detailed.cfTz} (IP)` : undefined),
        event.sessionId,
      );
      bumpDim(themeMap, detailed.theme, event.sessionId);

      if (event.location && event.location !== "未知地域" && event.location !== "本地开发") {
        geoSessionSet.add(event.sessionId);
      }
      if (detailed.isProxySuspected) {
        proxySessionSet.add(event.sessionId);
      }

      const ttfb = Number(event.meta?.ttfb);
      if (Number.isFinite(ttfb) && ttfb > 0 && ttfb < 30000) {
        ttfbSamples.push(ttfb);
      }
      const domMs = Number(event.meta?.domMs);
      if (Number.isFinite(domMs) && domMs > 0 && domMs < 60000) {
        domSamples.push(domMs);
      }
    }

    if (event.type === "event" && event.eventName) {
      eventCountMap.set(event.eventName, (eventCountMap.get(event.eventName) ?? 0) + 1);
      const vKey = resolveVisitorKey(event);

      if (event.eventName === "scroll_depth") {
        const depth = Number(event.meta?.depth ?? 0);
        if (Number.isFinite(depth) && depth > 0) {
          const key = `${event.sessionId}::${event.path}`;
          scrollByKey.set(key, Math.max(scrollByKey.get(key) ?? 0, depth));
        }
      } else if (event.eventName === "glossary_click") {
        const term = String(event.meta?.term ?? "").trim();
        if (term) {
          glossaryMap.set(term, (glossaryMap.get(term) ?? 0) + 1);
          pushVisitorAction(vKey, {
            ts: event.ts,
            kind: "glossary_click",
            path: event.path,
            detail: `点击术语「${term}」`,
          });
        }
      } else if (event.eventName === "chapter_vote") {
        const v = String(event.meta?.vote ?? "");
        if (v === "up") votes.up += 1;
        else if (v === "down") votes.down += 1;
        pushVisitorAction(vKey, {
          ts: event.ts,
          kind: "chapter_vote",
          path: event.path,
          detail: v === "up" ? "投票：👍 看懂了" : "投票：🤔 没太懂",
        });
      } else if (event.eventName === "copy_text") {
        const len = Number(event.meta?.length ?? 0);
        const snippet = String(event.meta?.snippet ?? "").trim();
        if (snippet) {
          const normKey = `${event.path.split("?")[0]}::${snippet.slice(0, 48)}`;
          const existing = copySnippetMap.get(normKey);
          if (existing) {
            existing.count += 1;
            if (event.ts > existing.ts) existing.ts = event.ts;
          } else {
            copySnippetMap.set(normKey, {
              snippet,
              length: Number.isFinite(len) && len > 0 ? len : snippet.length,
              path: event.path,
              ts: event.ts,
              count: 1,
            });
          }
          pushVisitorAction(vKey, {
            ts: event.ts,
            kind: "copy_text",
            path: event.path,
            detail: `复制文本 (${len || snippet.length}字)：「${snippet}」`,
          });
        } else if (len > 0) {
          pushVisitorAction(vKey, {
            ts: event.ts,
            kind: "copy_text",
            path: event.path,
            detail: `划词复制 (${len}字)`,
          });
        }
      } else if (
        event.eventName === "deep_dive_open" ||
        event.eventName === "deep_dive_more_open" ||
        event.eventName === "deep_dive_toggle_all"
      ) {
        const ddTitle = String(event.meta?.title ?? event.meta?.id ?? "").trim();
        pushVisitorAction(vKey, {
          ts: event.ts,
          kind: event.eventName,
          path: event.path,
          detail: ddTitle ? `展开深挖「${ddTitle}」` : "展开按需深挖卡片",
        });
      } else if (event.eventName === "feedback_submit") {
        pushVisitorAction(vKey, {
          ts: event.ts,
          kind: "feedback_submit",
          path: event.path,
          detail: "提交了读者提问 / 反馈",
        });
      } else if (event.eventName === "geo_locate") {
        const meta = (event.meta || {}) as Record<string, unknown>;
        const label =
          typeof meta.label === "string" && meta.label.trim()
            ? meta.label.trim()
            : [meta.city, meta.district]
                .filter((part): part is string => typeof part === "string" && Boolean(part.trim()))
                .join(" · ");
        const hasCoords =
          typeof meta.lat === "number" &&
          Number.isFinite(meta.lat) &&
          typeof meta.lng === "number" &&
          Number.isFinite(meta.lng);
        const coords = hasCoords ? ` (${meta.lat}, ${meta.lng})` : "";
        pushVisitorAction(vKey, {
          ts: event.ts,
          kind: "geo_locate",
          path: event.path,
          detail: label ? `主动定位：${label}${coords}` : `主动定位${coords}`,
        });
      } else if (event.eventName === "search_empty") {
        const query = String(event.meta?.query ?? "").trim().slice(0, 40);
        if (query) {
          pushVisitorAction(vKey, {
            ts: event.ts,
            kind: "search_empty",
            path: event.path,
            detail: `无结果搜索：「${query}」`,
          });
        }
      } else if (event.eventName === "inquiry_abandon") {
        const meta = (event.meta || {}) as Record<string, unknown>;
        const parts = [
          typeof meta.services === "string" && meta.services ? `需求：${meta.services}` : "",
          typeof meta.budget === "string" && meta.budget ? `预算：${meta.budget}` : "",
          typeof meta.timeline === "string" && meta.timeline ? `周期：${meta.timeline}` : "",
          typeof meta.filled === "string" && meta.filled ? `已填：${meta.filled}` : "",
        ].filter(Boolean);
        pushVisitorAction(vKey, {
          ts: event.ts,
          kind: "inquiry_abandon",
          path: event.path,
          detail: parts.length ? `咨询未提交离开（${parts.join(" · ")}）` : "咨询表单填写后未提交离开",
        });
      } else if (event.eventName === "js_error") {
        jsErrors += 1;
        const msg = String(event.meta?.message ?? "").trim();
        if (msg) {
          pushVisitorAction(vKey, {
            ts: event.ts,
            kind: "js_error",
            path: event.path,
            detail: `前端报错：${msg}`,
          });
        }
      }
    }
  }

  const uniqueVisitors = visitorSessions.size;
  const returningVisitors = [...visitorSessions.keys()].filter(
    (vid) => (visitorSessions.get(vid)?.size ?? 0) > 1 || (visitorDays.get(vid)?.size ?? 0) > 1,
  ).length;
  const returningRate = uniqueVisitors ? Math.round((returningVisitors / uniqueVisitors) * 100) : 0;

  // Scroll completion rate across chapter pageviews (or all pageviews with scroll data)
  const chapterKeys = new Set<string>();
  for (const event of allEvents) {
    if (event.type === "pageview" && parseRoute(event.path).kind === "chapter") {
      chapterKeys.add(`${event.sessionId}::${event.path}`);
    }
  }
  const scrollDenominator = chapterKeys.size || scrollByKey.size;
  const completedCount = chapterKeys.size
    ? [...chapterKeys].filter((k) => (scrollByKey.get(k) ?? 0) >= 75).length
    : [...scrollByKey.values()].filter((d) => d >= 75).length;
  const scrollCompletionRate = scrollDenominator ? Math.round((completedCount / scrollDenominator) * 100) : 0;

  const sources = [...sourceMap.entries()]
    .map(([name, val]) => ({ name, views: val.views, sessions: val.sessions.size }))
    .sort((a, b) => b.sessions - a.sessions || b.views - a.views)
    .slice(0, 12);

  const devices = [...deviceMap.entries()]
    .map(([name, val]) => ({ name, views: val.views, sessions: val.sessions.size }))
    .sort((a, b) => b.sessions - a.sessions || b.views - a.views);

  const techInsights: TechEnvironmentInsights = {
    vendors: toDimList(vendorMap, 12),
    models: toDimList(modelMap, 16),
    osList: toDimList(osMap, 12),
    browsersAndApps: toDimList(appBrowserMap, 14),
    isps: toDimList(ispMap, 12),
    screens: toDimList(screenMap, 10),
    languages: toDimList(langMap, 8),
    timezones: toDimList(tzMap, 10),
    themes: toDimList(themeMap, 6),
    proxySessions: proxySessionSet.size,
    totalGeoSessions: geoSessionSet.size,
    avgTtfbMs: ttfbSamples.length ? avg(ttfbSamples) : undefined,
    avgDomMs: domSamples.length ? avg(domSamples) : undefined,
  };

  const events: EventInsights = {
    scrollCompletionRate,
    votes,
    topGlossaryTerms: [...glossaryMap.entries()]
      .map(([term, count]) => ({ term, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 10),
    eventCounts: [...eventCountMap.entries()]
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 10),
    copySnippets: [...copySnippetMap.values()]
      .sort((a, b) => b.count - a.count || b.ts - a.ts)
      .slice(0, 15),
    jsErrors,
  };

  // Aggregate recent visits by unique visitor / IP (1 row = 1 distinct user/IP)
  const sortedPageviews = allEvents
    .filter((event) => event.type === "pageview")
    .sort((a, b) => b.ts - a.ts);

  const nowMs = Date.now();
  const last24hCutoff = nowMs - 24 * 60 * 60 * 1000;

  // Build path -> latest known clean title map (including resolved work titles)
  const titleByPath = new Map<string, string>();
  for (const [workId, work] of workMap.entries()) {
    if (work.title) {
      titleByPath.set(work.path, work.title);
      titleByPath.set(`/works/${workId}`, work.title);
    }
  }
  for (const event of sortedPageviews) {
    const cleanPath = event.path.split("?")[0] || "/";
    if (!titleByPath.has(cleanPath)) {
      const cleaned = cleanWorkTitle(event.title);
      if (cleaned) titleByPath.set(cleanPath, cleaned);
    }
  }

  const resolveEventTitle = (event: AnalyticsEvent): string | undefined => {
    const direct = cleanWorkTitle(event.title);
    if (direct) return direct;
    const cleanPath = event.path.split("?")[0] || "/";
    return titleByPath.get(cleanPath);
  };

  // Backfill resolved page titles on copySnippets
  if (events.copySnippets) {
    for (const item of events.copySnippets) {
      const cleanPath = item.path.split("?")[0] || "/";
      item.title = titleByPath.get(cleanPath);
    }
  }

  type DeviceBucket = {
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
    sessions: Set<string>;
    viewCount: number;
    firstTs: number;
    lastTs: number;
    ips: Set<string>;
  };

  const resolveDeviceBucketKey = (event: AnalyticsEvent, tech: ParsedDeviceProfile): string => {
    if (tech.deviceFp && tech.fpConfidence && tech.fpConfidence !== "low") {
      return `fp:${tech.deviceFp}`;
    }
    const label = tech.hardwareLabel || parseDevice(event.ua);
    const host = tech.appHost || tech.browser;
    return `dev:${label}::${tech.osLabel}::${host}`;
  };

  const visitorBuckets = new Map<
    string,
    {
      visitorKey: string;
      latest: AnalyticsEvent;
      latestDeviceKey: string;
      richestMetaEvent?: AnalyticsEvent;
      events: AnalyticsEvent[];
      sessions: Set<string>;
      last24hSessions: Set<string>;
      last24hViews: number;
      recentPaths: string[];
      pathSet: Set<string>;
      recentPages: RecentVisitPage[];
      totalStayMs: number;
      stayKeys: Set<string>;
      maxScrollPct?: number;
      externalSource?: string;
      nonInternalSource?: string;
      ipMap: Map<string, VisitorIpRecord>;
      deviceMap: Map<string, DeviceBucket>;
      rawActors: Set<string>;
    }
  >();

  for (const event of sortedPageviews) {
    const visitorKey = resolveVisitorKey(event);
    const evTech =
      parsedPageviewCache.get(event) ?? parseDetailedDevice(event.ua, event.meta, event.location);
    const devKey = resolveDeviceBucketKey(event, evTech);

    let bucket = visitorBuckets.get(visitorKey);
    if (!bucket) {
      bucket = {
        visitorKey,
        latest: event,
        latestDeviceKey: devKey,
        richestMetaEvent: event.meta ? event : undefined,
        events: [],
        sessions: new Set<string>(),
        last24hSessions: new Set<string>(),
        last24hViews: 0,
        recentPaths: [],
        pathSet: new Set<string>(),
        recentPages: [],
        totalStayMs: 0,
        stayKeys: new Set<string>(),
        ipMap: new Map<string, VisitorIpRecord>(),
        deviceMap: new Map<string, DeviceBucket>(),
        rawActors: new Set<string>(),
      };
      visitorBuckets.set(visitorKey, bucket);
    } else if (
      devKey === bucket.latestDeviceKey &&
      event.meta &&
      (!bucket.richestMetaEvent?.meta ||
        Object.keys(event.meta).length > Object.keys(bucket.richestMetaEvent.meta).length)
    ) {
      bucket.richestMetaEvent = event;
    }

    bucket.rawActors.add(resolveRawActor(event));
    const ipVal = event.ip || "—";
    const locVal = event.location || "未知地域";
    const ipRecordKey = `${event.ipHash || ipVal}::${locVal}`;
    if (!bucket.ipMap.has(ipRecordKey) && bucket.ipMap.size < 12) {
      bucket.ipMap.set(ipRecordKey, {
        ip: ipVal,
        location: locVal,
        isp: evTech.isp,
        isProxy: evTech.isProxySuspected,
        lastTs: event.ts,
      });
    }

    let devBucket = bucket.deviceMap.get(devKey);
    if (!devBucket) {
      devBucket = {
        deviceLabel: evTech.hardwareLabel || parseDevice(event.ua),
        osLabel: evTech.osLabel,
        browser: evTech.browser,
        appHost: evTech.appHost,
        deviceFp: evTech.deviceFp,
        screen: evTech.screen,
        ip: ipVal,
        location: locVal,
        isp: evTech.isp,
        isProxy: evTech.isProxySuspected,
        sessions: new Set<string>([event.sessionId]),
        viewCount: 1,
        firstTs: event.ts,
        lastTs: event.ts,
        ips: new Set<string>(ipVal !== "—" ? [ipVal] : []),
      };
      bucket.deviceMap.set(devKey, devBucket);
    } else {
      devBucket.sessions.add(event.sessionId);
      devBucket.viewCount += 1;
      if (event.ts < devBucket.firstTs) devBucket.firstTs = event.ts;
      if (event.ts > devBucket.lastTs) {
        devBucket.lastTs = event.ts;
        devBucket.ip = ipVal;
        devBucket.location = locVal;
        if (evTech.isp) devBucket.isp = evTech.isp;
        devBucket.isProxy = evTech.isProxySuspected;
      }
      if (!devBucket.screen && evTech.screen) devBucket.screen = evTech.screen;
      if (!devBucket.isp && evTech.isp) devBucket.isp = evTech.isp;
      if (ipVal !== "—" && devBucket.ips.size < 6) devBucket.ips.add(ipVal);
    }

    bucket.events.push(event);
    bucket.sessions.add(event.sessionId);

    if (event.ts >= last24hCutoff) {
      bucket.last24hViews += 1;
      bucket.last24hSessions.add(event.sessionId);
    }

    if (!bucket.pathSet.has(event.path) && bucket.recentPaths.length < 6) {
      bucket.pathSet.add(event.path);
      bucket.recentPaths.push(event.path);
    }

    const key = `${event.sessionId}::${event.path}`;
    const pageStaySec = Math.round((stayByKey.get(key) ?? 0) / 1000);
    const pageScroll = scrollByKey.get(key);

    if (bucket.recentPages.length < 15) {
      bucket.recentPages.push({
        path: event.path,
        title: resolveEventTitle(event),
        ts: event.ts,
        staySec: pageStaySec,
        scrollPct: pageScroll,
      });
    }

    if (!bucket.stayKeys.has(key)) {
      bucket.stayKeys.add(key);
      bucket.totalStayMs += stayByKey.get(key) ?? 0;
    }

    if (typeof pageScroll === "number") {
      bucket.maxScrollPct =
        typeof bucket.maxScrollPct === "number"
          ? Math.max(bucket.maxScrollPct, pageScroll)
          : pageScroll;
    }

    const src = parseSource(event.referrer, event.path, event.ua, appId, event.meta);
    if (!bucket.externalSource && src !== "站内跳转" && src !== "直接访问") {
      bucket.externalSource = src;
    }
    if (!bucket.nonInternalSource && src !== "站内跳转") {
      bucket.nonInternalSource = src;
    }
  }

  const recentVisits: RecentVisit[] = Array.from(visitorBuckets.values())
    .sort((a, b) => b.latest.ts - a.latest.ts)
    .slice(0, 100)
    .map((bucket) => {
      const event = bucket.latest;
      const metaSource = bucket.richestMetaEvent ?? event;
      const mergedMeta =
        metaSource !== event
          ? { ...(metaSource.meta ?? {}), ...(event.meta ?? {}) }
          : event.meta;
      const tech: ParsedDeviceProfile = parseDetailedDevice(
        event.ua || metaSource.ua,
        mergedMeta,
        event.location,
      );
      const visitorActions = (actionsByVisitor.get(bucket.visitorKey) ?? [])
        .sort((a, b) => b.ts - a.ts)
        .slice(0, 20);
      const ipHistory = Array.from(bucket.ipMap.values()).sort((a, b) => b.lastTs - a.lastTs);
      const account = accountByUidActor.get(bucket.visitorKey);
      const deviceLogins: VisitorDeviceRecord[] = Array.from(bucket.deviceMap.values())
        .sort((a, b) => b.lastTs - a.lastTs)
        .slice(0, 10)
        .map((d) => ({
          deviceLabel: d.deviceLabel,
          osLabel: d.osLabel,
          browser: d.browser,
          appHost: d.appHost,
          deviceFp: d.deviceFp,
          screen: d.screen,
          ip: d.ip,
          location: d.location,
          isp: d.isp,
          isProxy: d.isProxy,
          sessionCount: d.sessions.size,
          viewCount: d.viewCount,
          firstTs: d.firstTs,
          lastTs: d.lastTs,
          ips: d.ips.size > 1 ? Array.from(d.ips) : undefined,
        }));
      return {
        ts: event.ts,
        path: event.path,
        title: resolveEventTitle(event),
        location: event.location || "未知地域",
        ip: event.ip || "—",
        device: tech.summaryLabel || parseDevice(event.ua),
        source:
          bucket.externalSource ||
          bucket.nonInternalSource ||
          parseSource(event.referrer, event.path, event.ua, appId, event.meta),
        staySec: Math.round(bucket.totalStayMs / 1000),
        scrollPct: bucket.maxScrollPct,
        visitCount: bucket.events.length,
        sessionCount: bucket.sessions.size,
        last24hSessions: bucket.last24hSessions.size,
        last24hViews: bucket.last24hViews,
        recentPaths: bucket.recentPaths,
        recentPages: bucket.recentPages,
        tech,
        rawUa: event.ua || metaSource.ua,
        ipHistory,
        unifiedIdentities: bucket.rawActors.size > 1 ? bucket.rawActors.size : undefined,
        account,
        deviceLogins: deviceLogins.length ? deviceLogins : undefined,
        actions: visitorActions.length ? visitorActions : undefined,
      };
    });

  return {
    appId,
    profile: profileOf(appId),
    from,
    to,
    pageviews,
    sessions,
    uniqueVisitors,
    uniqueIps: uniqueIpSet.size,
    returningRate,
    avgStaySec,
    bounceRate,
    locales,
    funnel,
    siteFunnel,
    books,
    topChapters,
    works,
    days,
    topPaths,
    locations,
    sources,
    devices,
    techInsights,
    events,
    recentVisits,
  };
}
