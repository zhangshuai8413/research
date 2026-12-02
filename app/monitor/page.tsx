"use client";

import { FormEvent, useCallback, useEffect, useMemo, useState } from "react";
import { isAnalyticsIgnored, setAnalyticsIgnored } from "@/lib/analytics/client";

type PathStat = { path: string; views: number; avgStaySec: number };
type BookStat = {
  bookId: string;
  title?: string;
  views: number;
  sessions: number;
  avgStaySec: number;
  chapterViews: number;
  tocViews: number;
};
type ChapterStat = {
  bookId: string;
  bookTitle?: string;
  chapterId: string;
  path: string;
  views: number;
  avgStaySec: number;
};
type WorkStat = {
  workId: string;
  title?: string;
  path: string;
  views: number;
  sessions: number;
  avgStaySec: number;
  locations?: Array<{ name: string; sessions: number }>;
};
type DaySummary = {
  date: string;
  pageviews: number;
  sessions: number;
  avgStaySec: number;
};
type RecentVisit = {
  ts: number;
  path: string;
  location: string;
  ip: string;
  device: string;
  source: string;
  staySec: number;
  scrollPct?: number;
};
type EventInsights = {
  scrollCompletionRate: number;
  votes: { up: number; down: number };
  topGlossaryTerms: Array<{ term: string; count: number }>;
  eventCounts: Array<{ name: string; count: number }>;
  jsErrors: number;
};
type Summary = {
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
  bounceRate: number;
  locales: Array<{ locale: string; views: number; sessions: number }>;
  funnel: { hall: number; book: number; chapter: number };
  siteFunnel: { home: number; about: number; work: number; other: number };
  books: BookStat[];
  topChapters: ChapterStat[];
  works: WorkStat[];
  days: DaySummary[];
  topPaths: PathStat[];
  locations?: Array<{ name: string; count: number; sessions: number }>;
  sources?: Array<{ name: string; views: number; sessions: number }>;
  devices?: Array<{ name: string; views: number; sessions: number }>;
  events?: EventInsights;
  recentVisits?: RecentVisit[];
};

type FeedbackStatus = "new" | "accepted" | "shipped" | "ignored";
type FeedbackItem = {
  id: string;
  createdAt: string;
  locale: string;
  bookId: string;
  bookTitle?: string;
  chapterId: string;
  body: string;
  status: FeedbackStatus;
  ip?: string;
  location?: string;
};

const APP_LABELS: Record<string, string> = {
  research: "明账",
  logoDesign: "设计站",
};

const EVENT_LABELS: Record<string, string> = {
  scroll_depth: "阅读滚动深度",
  glossary_click: "术语解释点击",
  chapter_vote: "章末看懂了赞/踩",
  feedback_submit: "提问反馈提交",
  copy_text: "划词复制金句",
  js_error: "前端 JS 异常",
};

const STATUS_LABELS: Record<FeedbackStatus, string> = {
  new: "待处理",
  accepted: "已采纳",
  shipped: "已更新",
  ignored: "已忽略",
};

function today() {
  return new Date().toISOString().slice(0, 10);
}

function daysAgo(n: number) {
  const date = new Date();
  date.setUTCDate(date.getUTCDate() - n);
  return date.toISOString().slice(0, 10);
}

function formatStay(sec: number) {
  if (sec < 60) return `${sec}s`;
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${m}m ${s}s`;
}

function formatTime(tsOrIso: number | string) {
  const d = new Date(tsOrIso);
  if (Number.isNaN(d.getTime())) return String(tsOrIso);
  return d.toLocaleString("zh-CN", {
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });
}

function FunnelBars({ items, total }: { items: Array<[string, number]>; total: number }) {
  const max = Math.max(total, 1);
  return (
    <ul className="admin-funnel">
      {items.map(([label, value]) => (
        <li key={label}>
          <div className="day-meta">
            <span>{label}</span>
            <span className="muted">{value}</span>
          </div>
          <div className="track" aria-hidden="true">
            <div className="bar" style={{ width: `${(value / max) * 100}%` }} />
          </div>
        </li>
      ))}
    </ul>
  );
}

export default function AdminAnalyticsPage() {
  const [password, setPassword] = useState("");
  const [authed, setAuthed] = useState(false);
  const [apps, setApps] = useState<string[]>(["research", "logoDesign"]);
  const [appId, setAppId] = useState("research");
  const [from, setFrom] = useState(daysAgo(6));
  const [to, setTo] = useState(today());
  const [data, setData] = useState<Summary | null>(null);
  const [feedback, setFeedback] = useState<FeedbackItem[]>([]);
  const [tab, setTab] = useState<"overview" | "visits" | "feedback">("overview");
  const [ignoreSelf, setIgnoreSelf] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setIgnoreSelf(isAnalyticsIgnored());
    const saved = sessionStorage.getItem("analytics_admin_password");
    if (saved) {
      setPassword(saved);
      setAuthed(true);
    }
  }, []);

  const loadFeedback = useCallback(async (pwd: string) => {
    try {
      const res = await fetch("/api/questions", {
        headers: { "x-admin-password": pwd },
      });
      if (!res.ok) return;
      const json = (await res.json()) as { items?: FeedbackItem[] };
      setFeedback(json.items ?? []);
    } catch {
      // ignore
    }
  }, []);

  const load = useCallback(
    async (pwd: string, nextAppId?: string) => {
      setLoading(true);
      setError("");
      const params = new URLSearchParams({ from, to, appId: nextAppId || appId || "research" });
      const res = await fetch(`/api/analytics/summary?${params}`, {
        headers: { "x-admin-password": pwd },
      });
      setLoading(false);
      if (res.status === 401) {
        setAuthed(false);
        setError("密码不对");
        sessionStorage.removeItem("analytics_admin_password");
        return;
      }
      if (!res.ok) {
        setError("加载失败");
        return;
      }
      const json = (await res.json()) as { apps: string[]; summary: Summary };
      setApps(json.apps);
      setAppId(json.summary.appId);
      setData(json.summary);
      setAuthed(true);
      sessionStorage.setItem("analytics_admin_password", pwd);
      void loadFeedback(pwd);
    },
    [appId, from, to, loadFeedback],
  );

  useEffect(() => {
    if (!authed || !password) return;
    void load(password);
  }, [authed, password, from, to, load]);

  function onLogin(event: FormEvent) {
    event.preventDefault();
    void load(password);
  }

  async function onStatusChange(id: string, status: FeedbackStatus) {
    setFeedback((prev) => prev.map((item) => (item.id === id ? { ...item, status } : item)));
    await fetch("/api/questions", {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        "x-admin-password": password,
      },
      body: JSON.stringify({ id, status }),
    });
  }

  const maxViews = useMemo(() => Math.max(...(data?.days.map((day) => day.pageviews) ?? [1]), 1), [data]);
  const newFeedbackCount = useMemo(() => feedback.filter((item) => item.status === "new").length, [feedback]);
  const feedbackInRangeCount = useMemo(
    () =>
      feedback.filter((item) => {
        const day = (item.createdAt || "").slice(0, 10);
        return day >= from && day <= to;
      }).length,
    [feedback, from, to],
  );
  const profile = data?.profile ?? (appId === "logoDesign" ? "logoDesign" : "research");
  const title = profile === "logoDesign" ? "设计站访问监控" : profile === "research" ? "明账访问监控" : "访问监控";
  const lead =
    profile === "logoDesign"
      ? "看首页、关于我们、作品详情的客源地域、来源与停留。"
      : "看人数、IP 地域、来源渠道、完读深度与读者反馈。";

  if (!authed) {
    return (
      <main className="admin">
        <h1>访问监控</h1>
        <p className="muted">明账（Clear Ledger）与设计站共用后台，进门后按项目切换视图。</p>
        <form className="admin-login" onSubmit={onLogin}>
          <input
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder="管理密码"
            autoComplete="current-password"
          />
          <button className="text-button" type="submit">
            进入
          </button>
        </form>
        {error ? <p className="error">{error}</p> : null}
      </main>
    );
  }

  return (
    <main className="admin">
      <header className="admin-top">
        <div>
          <h1>{title}</h1>
          <p className="muted">{lead}</p>
        </div>
        <div style={{ display: "flex", gap: "10px", alignItems: "center", flexWrap: "wrap" }}>
          <label className="admin-ignore-toggle">
            <input
              type="checkbox"
              checked={ignoreSelf}
              onChange={(event) => {
                const next = event.target.checked;
                setIgnoreSelf(next);
                setAnalyticsIgnored(next);
              }}
            />
            <span>忽略本机浏览</span>
          </label>
          <button
            className="text-button"
            type="button"
            onClick={() => {
              sessionStorage.removeItem("analytics_admin_password");
              setAuthed(false);
              setData(null);
            }}
          >
            退出
          </button>
        </div>
      </header>

      <div className="admin-tabs">
        <button
          type="button"
          className={`admin-tab${tab === "overview" ? " is-active" : ""}`}
          onClick={() => setTab("overview")}
        >
          数据总览
        </button>
        <button
          type="button"
          className={`admin-tab${tab === "visits" ? " is-active" : ""}`}
          onClick={() => setTab("visits")}
        >
          访客流水 ({data?.recentVisits?.length ?? 0})
        </button>
        <button
          type="button"
          className={`admin-tab${tab === "feedback" ? " is-active" : ""}`}
          onClick={() => setTab("feedback")}
        >
          用户反馈 ({feedback.length})
          {newFeedbackCount > 0 ? <span className="admin-badge">{newFeedbackCount}</span> : null}
        </button>
      </div>

      {tab !== "feedback" ? (
        <div className="admin-filters">
          <label>
            项目
            <select
              value={appId}
              onChange={(event) => {
                const next = event.target.value;
                setAppId(next);
                void load(password, next);
              }}
            >
              {apps.map((id) => (
                <option key={id} value={id}>
                  {APP_LABELS[id] ?? id}
                </option>
              ))}
            </select>
          </label>
          <div className="admin-presets">
            <button type="button" className="admin-preset-btn" onClick={() => { setFrom(today()); setTo(today()); }}>
              今天
            </button>
            <button type="button" className="admin-preset-btn" onClick={() => { setFrom(daysAgo(1)); setTo(daysAgo(1)); }}>
              昨天
            </button>
            <button type="button" className="admin-preset-btn" onClick={() => { setFrom(daysAgo(6)); setTo(today()); }}>
              近 7 天
            </button>
            <button type="button" className="admin-preset-btn" onClick={() => { setFrom(daysAgo(29)); setTo(today()); }}>
              近 30 天
            </button>
          </div>
          <label>
            从
            <input type="date" value={from} onChange={(event) => setFrom(event.target.value)} />
          </label>
          <label>
            到
            <input type="date" value={to} onChange={(event) => setTo(event.target.value)} />
          </label>
          <button className="text-button" type="button" disabled={loading} onClick={() => void load(password)}>
            {loading ? "加载中…" : "刷新"}
          </button>
        </div>
      ) : null}

      {error ? <p className="error">{error}</p> : null}

      {tab === "feedback" ? (
        <section>
          <h2>读者提问与反馈收件箱</h2>
          <p className="muted" style={{ marginBottom: "12px" }}>
            数据已持久化至 Cloudflare D1（本地开发回退 JSON）；支持一键标记跟进状态。
          </p>
          <div className="sheet-table-scroll">
            <table className="matrix">
              <thead>
                <tr>
                  <th>时间</th>
                  <th>书 / 章节</th>
                  <th>归属地 · IP</th>
                  <th>反馈内容</th>
                  <th>状态</th>
                </tr>
              </thead>
              <tbody>
                {feedback.map((item) => (
                  <tr key={item.id}>
                    <td style={{ whiteSpace: "nowrap" }}>{formatTime(item.createdAt)}</td>
                    <td>
                      <div style={{ fontWeight: 600 }}>{item.bookTitle || item.bookId}</div>
                      <div className="muted" style={{ fontSize: "12px" }}>
                        /{item.locale}/{item.bookId}/{item.chapterId}
                      </div>
                    </td>
                    <td style={{ whiteSpace: "nowrap" }}>
                      <div>{item.location || "未知地域"}</div>
                      <div className="muted" style={{ fontSize: "12px" }}>
                        {item.ip || "—"}
                      </div>
                    </td>
                    <td style={{ maxWidth: "360px", lineHeight: 1.5 }}>{item.body}</td>
                    <td>
                      <select
                        value={item.status}
                        onChange={(event) => void onStatusChange(item.id, event.target.value as FeedbackStatus)}
                        className="admin-status-select"
                      >
                        {(Object.keys(STATUS_LABELS) as FeedbackStatus[]).map((st) => (
                          <option key={st} value={st}>
                            {STATUS_LABELS[st]}
                          </option>
                        ))}
                      </select>
                    </td>
                  </tr>
                ))}
                {!feedback.length ? (
                  <tr>
                    <td colSpan={5}>还没有读者留言</td>
                  </tr>
                ) : null}
              </tbody>
            </table>
          </div>
        </section>
      ) : null}

      {tab === "visits" && data ? (
        <section>
          <h2>最近 40 条访客流水（含 IP 归属、设备、来源与滚动深度）</h2>
          <div className="sheet-table-scroll">
            <table className="matrix">
              <thead>
                <tr>
                  <th>时间</th>
                  <th>地域 · 脱敏 IP</th>
                  <th>设备</th>
                  <th>来源渠道</th>
                  <th>访问路径</th>
                  <th>停留</th>
                  <th>滚动</th>
                </tr>
              </thead>
              <tbody>
                {(data.recentVisits ?? []).map((visit, idx) => (
                  <tr key={`${visit.ts}-${visit.path}-${idx}`}>
                    <td style={{ whiteSpace: "nowrap" }}>{formatTime(visit.ts)}</td>
                    <td style={{ whiteSpace: "nowrap" }}>
                      <div>{visit.location}</div>
                      <div className="muted" style={{ fontSize: "12px" }}>
                        {visit.ip}
                      </div>
                    </td>
                    <td style={{ whiteSpace: "nowrap" }}>{visit.device}</td>
                    <td style={{ whiteSpace: "nowrap" }}>{visit.source}</td>
                    <td>{visit.path}</td>
                    <td style={{ whiteSpace: "nowrap" }}>{formatStay(visit.staySec)}</td>
                    <td style={{ whiteSpace: "nowrap" }}>
                      {typeof visit.scrollPct === "number" ? `${visit.scrollPct}%` : "—"}
                    </td>
                  </tr>
                ))}
                {!(data.recentVisits?.length) ? (
                  <tr>
                    <td colSpan={7}>该时段暂无访问流水</td>
                  </tr>
                ) : null}
              </tbody>
            </table>
          </div>
        </section>
      ) : null}

      {tab === "overview" && data ? (
        <>
          <section className="admin-cards admin-cards-6">
            <div className="admin-card">
              <div className="kicker">浏览量 (PV)</div>
              <div className="admin-num">{data.pageviews}</div>
            </div>
            <div className="admin-card">
              <div className="kicker">独立访客 (UV)</div>
              <div className="admin-num">{data.uniqueVisitors ?? data.sessions}</div>
              <div className="muted" style={{ fontSize: "12px", marginTop: "2px" }}>
                会话 {data.sessions} · 回访率 {data.returningRate ?? 0}%
              </div>
            </div>
            <div className="admin-card">
              <div className="kicker">独立 IP</div>
              <div className="admin-num">{data.uniqueIps ?? 0}</div>
              <div className="muted" style={{ fontSize: "12px", marginTop: "2px" }}>
                已过滤爬虫 Bot
              </div>
            </div>
            <div className="admin-card">
              <div className="kicker">平均停留</div>
              <div className="admin-num">{formatStay(data.avgStaySec)}</div>
            </div>
            <div className="admin-card">
              <div className="kicker">短停跳出 &lt;5s</div>
              <div className="admin-num">{data.bounceRate}%</div>
            </div>
            <div className="admin-card">
              <div className="kicker">完读率 (≥75%)</div>
              <div className="admin-num">{data.events?.scrollCompletionRate ?? 0}%</div>
              <div className="muted" style={{ fontSize: "12px", marginTop: "2px" }}>
                JS 报错 {data.events?.jsErrors ?? 0} 次
              </div>
            </div>
          </section>

          <section className="admin-split">
            <div>
              <h2>访问地域分布（IP 归属）</h2>
              {data.locations && data.locations.length ? (
                <FunnelBars
                  total={Math.max(...data.locations.map((loc) => loc.sessions), 1)}
                  items={data.locations.slice(0, 8).map((loc) => [
                    `${loc.name} · ${loc.sessions} 会话 (${loc.count} 浏览)`,
                    loc.sessions,
                  ])}
                />
              ) : (
                <p className="muted">暂无地域数据</p>
              )}
            </div>
            <div>
              <h2>来源渠道 &amp; 终端设备</h2>
              {data.sources && data.sources.length ? (
                <FunnelBars
                  total={Math.max(...data.sources.map((s) => s.sessions), 1)}
                  items={data.sources.slice(0, 5).map((s) => [`${s.name} (${s.views} PV)`, s.sessions])}
                />
              ) : (
                <p className="muted">暂无来源数据</p>
              )}
              {data.devices && data.devices.length ? (
                <div style={{ display: "flex", flexWrap: "wrap", gap: "6px", marginTop: "12px" }}>
                  {data.devices.map((dev) => (
                    <span key={dev.name} className="sheet-pill is-info">
                      {dev.name} · {dev.sessions}
                    </span>
                  ))}
                </div>
              ) : null}
            </div>
          </section>

          {data.events ? (
            profile === "research" ? (
              <section className="admin-split">
                <div>
                  <h2>关键互动事件 &amp; 轻反馈</h2>
                  <div style={{ display: "flex", gap: "10px", marginBottom: "10px", flexWrap: "wrap" }}>
                    <span className="sheet-pill is-good">👍 看懂了：{data.events.votes.up}</span>
                    <span className="sheet-pill is-warn">🤔 没太懂：{data.events.votes.down}</span>
                    <span className="sheet-pill is-info">💬 区间留言：{feedbackInRangeCount}</span>
                  </div>
                  {data.events.eventCounts.length ? (
                    <FunnelBars
                      total={Math.max(...data.events.eventCounts.map((e) => e.count), 1)}
                      items={data.events.eventCounts.map((e) => [EVENT_LABELS[e.name] ?? e.name, e.count])}
                    />
                  ) : (
                    <p className="muted">等待新埋点事件上报中</p>
                  )}
                </div>
                <div>
                  <h2>最常点击术语（科普痛点 Top 10）</h2>
                  {data.events.topGlossaryTerms.length ? (
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                      {data.events.topGlossaryTerms.map((item) => (
                        <span key={item.term} className="sheet-pill is-warn">
                          {item.term} ({item.count})
                        </span>
                      ))}
                    </div>
                  ) : (
                    <p className="muted">暂无术语点击记录</p>
                  )}
                </div>
              </section>
            ) : data.events.eventCounts.length ? (
              <section>
                <h2>关键互动事件</h2>
                <FunnelBars
                  total={Math.max(...data.events.eventCounts.map((e) => e.count), 1)}
                  items={data.events.eventCounts.map((e) => [EVENT_LABELS[e.name] ?? e.name, e.count])}
                />
              </section>
            ) : null
          ) : null}

          {profile === "logoDesign" ? (
            <>
              <section>
                <h2>站点漏斗</h2>
                <FunnelBars
                  total={data.siteFunnel.home + data.siteFunnel.about + data.siteFunnel.work + data.siteFunnel.other}
                  items={[
                    ["首页", data.siteFunnel.home],
                    ["关于我们", data.siteFunnel.about],
                    ["作品详情", data.siteFunnel.work],
                    ["其他", data.siteFunnel.other],
                  ]}
                />
              </section>

              <section>
                <h2>热门作品</h2>
                <table className="matrix">
                  <thead>
                    <tr>
                      <th>作品</th>
                      <th>客户归属地</th>
                      <th>会话</th>
                      <th>PV</th>
                      <th>平均停留</th>
                    </tr>
                  </thead>
                  <tbody>
                    {data.works.map((work) => {
                      const displayTitle = work.title || work.workId;
                      const targetUrl = `https://home.alan-design.win${work.path}`;
                      return (
                        <tr key={work.workId}>
                          <td>
                            <a
                              href={targetUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              style={{
                                fontWeight: 600,
                                color: "inherit",
                                textDecoration: "underline",
                                textUnderlineOffset: "3px",
                              }}
                              title={`在设计站打开：${displayTitle}`}
                            >
                              {displayTitle}
                            </a>
                            <div className="muted" style={{ fontSize: "12px", marginTop: "2px" }}>
                              <code>{work.workId}</code>
                            </div>
                          </td>
                          <td>
                            {work.locations && work.locations.length ? (
                              <div style={{ display: "flex", flexWrap: "wrap", gap: "4px" }}>
                                {work.locations.slice(0, 3).map((loc) => (
                                  <span key={loc.name} className="sheet-pill is-info">
                                    {loc.name} ({loc.sessions}人)
                                  </span>
                                ))}
                              </div>
                            ) : (
                              <span className="muted">—</span>
                            )}
                          </td>
                          <td>{work.sessions}</td>
                          <td>{work.views}</td>
                          <td>{formatStay(work.avgStaySec)}</td>
                        </tr>
                      );
                    })}
                    {!data.works.length ? (
                      <tr>
                        <td colSpan={5}>还没有作品详情访问</td>
                      </tr>
                    ) : null}
                  </tbody>
                </table>
              </section>
            </>
          ) : (
            <>
              <section className="admin-split">
                <div>
                  <h2>阅读漏斗</h2>
                  <FunnelBars
                    total={data.funnel.hall + data.funnel.book + data.funnel.chapter}
                    items={[
                      ["大厅", data.funnel.hall],
                      ["书目录", data.funnel.book],
                      ["章节", data.funnel.chapter],
                    ]}
                  />
                </div>
                <div>
                  <h2>语言</h2>
                  <table className="matrix">
                    <thead>
                      <tr>
                        <th>语言</th>
                        <th>PV</th>
                        <th>会话</th>
                      </tr>
                    </thead>
                    <tbody>
                      {data.locales.map((row) => (
                        <tr key={row.locale}>
                          <td>{row.locale}</td>
                          <td>{row.views}</td>
                          <td>{row.sessions}</td>
                        </tr>
                      ))}
                      {!data.locales.length ? (
                        <tr>
                          <td colSpan={3}>暂无</td>
                        </tr>
                      ) : null}
                    </tbody>
                  </table>
                </div>
              </section>

              <section>
                <h2>书</h2>
                <table className="matrix">
                  <thead>
                    <tr>
                      <th>书</th>
                      <th>会话</th>
                      <th>PV</th>
                      <th>目录</th>
                      <th>章节</th>
                      <th>平均停留</th>
                    </tr>
                  </thead>
                  <tbody>
                    {data.books.map((book) => (
                      <tr key={book.bookId}>
                        <td>{book.title ?? book.bookId}</td>
                        <td>{book.sessions}</td>
                        <td>{book.views}</td>
                        <td>{book.tocViews}</td>
                        <td>{book.chapterViews}</td>
                        <td>{formatStay(book.avgStaySec)}</td>
                      </tr>
                    ))}
                    {!data.books.length ? (
                      <tr>
                        <td colSpan={6}>这段时间还没有书页访问</td>
                      </tr>
                    ) : null}
                  </tbody>
                </table>
              </section>

              <section>
                <h2>热门章节</h2>
                <table className="matrix">
                  <thead>
                    <tr>
                      <th>书</th>
                      <th>章节</th>
                      <th>PV</th>
                      <th>平均停留</th>
                    </tr>
                  </thead>
                  <tbody>
                    {data.topChapters.map((row) => (
                      <tr key={row.path}>
                        <td>{row.bookTitle ?? row.bookId}</td>
                        <td>{row.chapterId}</td>
                        <td>{row.views}</td>
                        <td>{formatStay(row.avgStaySec)}</td>
                      </tr>
                    ))}
                    {!data.topChapters.length ? (
                      <tr>
                        <td colSpan={4}>还没有章节阅读</td>
                      </tr>
                    ) : null}
                  </tbody>
                </table>
              </section>
            </>
          )}

          <section>
            <h2>每日趋势</h2>
            <ul className="admin-days">
              {data.days.map((day) => (
                <li key={day.date}>
                  <div className="day-meta">
                    <span>{day.date}</span>
                    <span className="muted">
                      PV {day.pageviews} · 会话 {day.sessions} · 停留 {formatStay(day.avgStaySec)}
                    </span>
                  </div>
                  <div className="track" aria-hidden="true">
                    <div className="bar" style={{ width: `${(day.pageviews / maxViews) * 100}%` }} />
                  </div>
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2>路径明细</h2>
            <table className="matrix">
              <thead>
                <tr>
                  <th>路径</th>
                  <th>PV</th>
                  <th>平均停留</th>
                </tr>
              </thead>
              <tbody>
                {data.topPaths.map((row) => (
                  <tr key={row.path}>
                    <td>
                      {profile === "logoDesign" ? (
                        <a
                          href={`https://home.alan-design.win${row.path}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          style={{ color: "inherit", textDecoration: "underline", textUnderlineOffset: "2px" }}
                          title={`在设计站打开：${row.path}`}
                        >
                          {row.path}
                        </a>
                      ) : (
                        row.path
                      )}
                    </td>
                    <td>{row.views}</td>
                    <td>{formatStay(row.avgStaySec)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
        </>
      ) : null}
    </main>
  );
}
