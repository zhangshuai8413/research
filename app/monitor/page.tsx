"use client";

import { FormEvent, useCallback, useEffect, useMemo, useState } from "react";
import { isAnalyticsIgnored, setAnalyticsIgnored } from "@/lib/analytics/client";
import type { ParsedDeviceProfile } from "@/lib/analytics/device";
import { resolveBookTitle } from "@/lib/analytics/labels";
import type {
  CopySnippetStat,
  DimensionStat,
  TechEnvironmentInsights,
  VisitorAccountInfo,
  VisitorActionItem,
  VisitorDeviceRecord,
  VisitorIpRecord,
} from "@/lib/analytics/types";

type PathStat = { path: string; title?: string; views: number; avgStaySec: number };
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
type RecentVisitPage = {
  path: string;
  title?: string;
  ts: number;
  staySec: number;
  scrollPct?: number;
};
type RecentVisit = {
  ts: number;
  path: string;
  title?: string;
  location: string;
  ip: string;
  device: string;
  source: string;
  staySec: number;
  scrollPct?: number;
  visitCount?: number;
  sessionCount?: number;
  last24hSessions?: number;
  last24hViews?: number;
  recentPaths?: string[];
  recentPages?: RecentVisitPage[];
  tech?: ParsedDeviceProfile;
  rawUa?: string;
  ipHistory?: VisitorIpRecord[];
  unifiedIdentities?: number;
  account?: VisitorAccountInfo;
  deviceLogins?: VisitorDeviceRecord[];
  actions?: VisitorActionItem[];
  mergedCount?: number;
};
type EventInsights = {
  scrollCompletionRate: number;
  votes: { up: number; down: number };
  topGlossaryTerms: Array<{ term: string; count: number }>;
  eventCounts: Array<{ name: string; count: number }>;
  copySnippets?: CopySnippetStat[];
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
  techInsights?: TechEnvironmentInsights;
  events?: EventInsights;
  recentVisits?: RecentVisit[];
  libraryStats?: {
    totalFavorites: number;
    totalLikes: number;
    totalDislikes: number;
    totalBookmarks: number;
    activeSubscribers: number;
    topBooks: Array<{
      bookId: string;
      title?: string;
      favorites: number;
      likes: number;
      dislikes: number;
      bookmarks: number;
    }>;
  };
};

type FeedbackStatus = "new" | "accepted" | "shipped" | "ignored";
type SubscriberRow = {
  email: string;
  locale: string;
  sourceBookId: string | null;
  sourceBookTitle: string | null;
  createdAt: number;
};
type SubscribersData = {
  total: number;
  byLocale: Record<string, number>;
  subscribers: SubscriberRow[];
};
type FeedbackAttachment = {
  id: string;
  feedbackId: string;
  filename: string;
  mimeType: string;
  sizeBytes: number;
  kind: "image" | "file";
  createdAt: string;
};
type FeedbackItem = {
  id: string;
  createdAt: string;
  locale: string;
  bookId: string;
  bookTitle?: string;
  chapterId: string;
  kind?: "question" | "vote" | "feedback";
  body: string;
  pagePath?: string;
  contact?: string;
  status: FeedbackStatus;
  ip?: string;
  location?: string;
  attachments?: FeedbackAttachment[];
};

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

const APP_LABELS: Record<string, string> = {
  research: "Alan 手撕财报",
  logoDesign: "设计站",
};

const EVENT_LABELS: Record<string, string> = {
  scroll_depth: "阅读滚动深度",
  glossary_click: "术语解释点击",
  deep_dive_open: "按需深挖展开",
  deep_dive_more_open: "继续深挖账本弹窗",
  deep_dive_toggle_all: "按需深挖全部展开/收起",
  chapter_vote: "章末看懂了赞/踩",
  feedback_submit: "提问反馈提交",
  copy_text: "划词复制金句",
  hall_filter: "大厅市场/赛道/进度筛选",
  compare_preset: "对比页预设组合切换",
  compare_select: "对比页自定义选股/互换",
  global_search_select: "⌘K 全局搜索点击",
  table_sort: "研报数据表列头排序",
  geo_locate: "主动定位项目城市",
  search_empty: "无结果搜索词",
  inquiry_abandon: "咨询表单未提交离开",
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

function resolveVisitUrl(path: string, appId: string): string {
  if (/^https?:\/\//i.test(path)) return path;
  const normalized = path.startsWith("/") ? path : `/${path}`;
  if (appId === "logoDesign") return `https://home.alan-design.win${normalized}`;
  if (appId === "research") return `https://research.alan-design.win${normalized}`;
  return normalized;
}

const DESIGN_TYPE_LABELS: Record<string, string> = {
  logo: "Logo 设计",
  interior: "室内设计",
  vi: "VI 品牌",
  brand: "品牌设计",
  branding: "品牌设计",
  web: "网页设计",
  ui: "UI 设计",
  packaging: "包装设计",
  poster: "海报设计",
  illustration: "插画设计",
  all: "全部作品",
};

function resolveVisitLabel(
  path: string,
  title: string | undefined,
  appId: string,
  workTitleByPath: Map<string, string>,
): string {
  const [rawClean, queryString = ""] = path.split("?");
  const cleanPath = rawClean || "/";
  if (appId === "logoDesign" && cleanPath === "/" && queryString) {
    const params = new URLSearchParams(queryString);
    const type = params.get("type")?.trim().toLowerCase();
    if (type) {
      return `首页 · ${DESIGN_TYPE_LABELS[type] ?? type}`;
    }
  }
  if (title && title.trim()) return title.trim();
  const mappedWork = workTitleByPath.get(cleanPath);
  if (mappedWork) return mappedWork;
  if (cleanPath === "/" || cleanPath === "/zh" || cleanPath === "/en") return "首页";
  if (cleanPath === "/about" || cleanPath === "/zh/about" || cleanPath === "/en/about") return "关于本站";
  if (appId === "research") {
    const parts = cleanPath.split("/").filter(Boolean);
    const offset = parts[0] === "zh" || parts[0] === "en" || parts[0] === "ja" || parts[0] === "ko" ? 1 : 0;
    const bookId = parts[offset];
    const chapterId = parts[offset + 1];
    if (bookId) {
      const bookTitle = resolveBookTitle(bookId);
      const shortBook = bookTitle.split("：")[0];
      return chapterId ? `${shortBook} · ${chapterId}` : shortBook;
    }
  }
  return cleanPath;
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
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [authed, setAuthed] = useState(false);
  const [authChecked, setAuthChecked] = useState(false);
  const [currentUser, setCurrentUser] = useState("");
  const [maskedEmail, setMaskedEmail] = useState("");
  const [isDefaultPassword, setIsDefaultPassword] = useState(false);

  // Password change panel state
  const [showPwdPanel, setShowPwdPanel] = useState(false);
  const [currentPwd, setCurrentPwd] = useState("");
  const [newPwd, setNewPwd] = useState("");
  const [confirmPwd, setConfirmPwd] = useState("");
  const [emailCode, setEmailCode] = useState("");
  const [codeCooldown, setCodeCooldown] = useState(0);
  const [codeSending, setCodeSending] = useState(false);
  const [pwdSubmitting, setPwdSubmitting] = useState(false);
  const [pwdMessage, setPwdMessage] = useState("");
  const [pwdError, setPwdError] = useState("");

  const [apps, setApps] = useState<string[]>(["research", "logoDesign"]);
  const [appId, setAppId] = useState("research");
  const [from, setFrom] = useState(daysAgo(6));
  const [to, setTo] = useState(today());
  const [data, setData] = useState<Summary | null>(null);
  const [subscribersData, setSubscribersData] = useState<SubscribersData | null>(null);
  const [feedback, setFeedback] = useState<FeedbackItem[]>([]);
  const [previewAttachment, setPreviewAttachment] = useState<FeedbackAttachment | null>(null);
  const [tab, setTab] = useState<"overview" | "visits" | "feedback">("overview");
  const [visitPage, setVisitPage] = useState(1);
  const [visitQuery, setVisitQuery] = useState("");
  const [filterVendor, setFilterVendor] = useState("all");
  const [filterOs, setFilterOs] = useState("all");
  const [filterHost, setFilterHost] = useState("all");
  const [filterTz, setFilterTz] = useState("all");
  const [filterSpecial, setFilterSpecial] = useState<
    | "all"
    | "auth_account"
    | "multi_device"
    | "overseas_direct"
    | "overseas_chinese"
    | "proxy"
    | "datacenter"
    | "spoof"
    | "multi_ip"
    | "same_fp"
  >("all");
  const [mergeByDeviceFp, setMergeByDeviceFp] = useState(false);
  const [activeVisitor, setActiveVisitor] = useState<RecentVisit | null>(null);
  const [ignoreSelf, setIgnoreSelf] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setIgnoreSelf(isAnalyticsIgnored());
    void (async () => {
      try {
        const res = await fetch("/api/auth/session", { credentials: "same-origin" });
        if (res.ok) {
          const json = (await res.json()) as {
            ok: boolean;
            username?: string;
            maskedEmail?: string;
            isDefaultPassword?: boolean;
          };
          if (json.ok && json.username) {
            setAuthed(true);
            setCurrentUser(json.username);
            setMaskedEmail(json.maskedEmail ?? "");
            setIsDefaultPassword(Boolean(json.isDefaultPassword));
          }
        }
      } catch {
        // ignore
      } finally {
        setAuthChecked(true);
      }
    })();
  }, []);

  useEffect(() => {
    if (codeCooldown <= 0) return;
    const timer = window.setTimeout(() => setCodeCooldown((c) => Math.max(0, c - 1)), 1000);
    return () => window.clearTimeout(timer);
  }, [codeCooldown]);

  const loadSubscribers = useCallback(async () => {
    try {
      const res = await fetch("/api/analytics/subscribers", { credentials: "same-origin" });
      if (!res.ok) return;
      const json = (await res.json()) as SubscribersData;
      setSubscribersData(json);
    } catch {
      // ignore
    }
  }, []);

  const loadFeedback = useCallback(async () => {
    try {
      const res = await fetch("/api/analytics/feedback", { credentials: "same-origin" });
      if (!res.ok) return;
      const json = (await res.json()) as { items?: FeedbackItem[] };
      setFeedback(json.items ?? []);
    } catch {
      // ignore
    }
  }, []);

  const load = useCallback(
    async (nextAppId?: string) => {
      setLoading(true);
      setError("");
      const targetApp = nextAppId || appId || "research";
      const params = new URLSearchParams({ from, to, appId: targetApp });
      if (targetApp === "research") {
        void loadSubscribers();
      } else {
        setSubscribersData(null);
      }
      const res = await fetch(`/api/analytics/summary?${params}`, {
        credentials: "same-origin",
      });
      setLoading(false);
      if (res.status === 401) {
        setAuthed(false);
        setCurrentUser("");
        setData(null);
        setError("登录状态已过期，请重新登录");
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
      setVisitPage(1);
      setFilterVendor("all");
      setFilterOs("all");
      setFilterHost("all");
      setFilterTz("all");
      void loadFeedback();
    },
    [appId, from, to, loadFeedback, loadSubscribers],
  );

  useEffect(() => {
    if (!authed) return;
    void load();
  }, [authed, from, to, load]);

  async function onLogin(event: FormEvent) {
    event.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        credentials: "same-origin",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username: username.trim(), password }),
      });
      const json = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        username?: string;
        maskedEmail?: string;
        isDefaultPassword?: boolean;
        error?: string;
      };
      if (!res.ok || !json.ok) {
        setError(json.error || "账号或密码不对");
        return;
      }
      setPassword("");
      setCurrentUser(json.username ?? username.trim());
      setMaskedEmail(json.maskedEmail ?? "");
      setIsDefaultPassword(Boolean(json.isDefaultPassword));
      setAuthed(true);
    } catch {
      setError("网络异常，请重试");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (!previewAttachment && !activeVisitor) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        if (previewAttachment) setPreviewAttachment(null);
        else if (activeVisitor) setActiveVisitor(null);
      }
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [previewAttachment, activeVisitor]);

  async function onLogout() {
    await fetch("/api/auth/logout", { method: "POST", credentials: "same-origin" }).catch(() => {});
    setAuthed(false);
    setCurrentUser("");
    setMaskedEmail("");
    setData(null);
    setSubscribersData(null);
    setFeedback([]);
    setPreviewAttachment(null);
    setShowPwdPanel(false);
  }

  async function onSendPasswordCode() {
    setPwdError("");
    setPwdMessage("");
    setCodeSending(true);
    try {
      const res = await fetch("/api/auth/password-code", {
        method: "POST",
        credentials: "same-origin",
      });
      const json = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        maskedEmail?: string;
        devCode?: string;
        error?: string;
      };
      if (!res.ok || !json.ok) {
        setPwdError(json.error || "验证码发送失败");
        return;
      }
      setCodeCooldown(60);
      setPwdMessage(
        json.devCode
          ? `开发模式验证码：${json.devCode}（线上将发送至 ${json.maskedEmail || maskedEmail}）`
          : `6 位验证码已发送至 ${json.maskedEmail || maskedEmail}，10 分钟内有效。`,
      );
    } catch {
      setPwdError("网络异常，请稍后重试");
    } finally {
      setCodeSending(false);
    }
  }

  async function onChangePassword(event: FormEvent) {
    event.preventDefault();
    setPwdError("");
    setPwdMessage("");
    if (newPwd.length < 6) {
      setPwdError("新密码至少需要 6 位");
      return;
    }
    if (newPwd !== confirmPwd) {
      setPwdError("两次输入的新密码不一致");
      return;
    }
    if (!/^\d{6}$/.test(emailCode.trim())) {
      setPwdError("请输入 6 位数字邮箱验证码");
      return;
    }
    setPwdSubmitting(true);
    try {
      const res = await fetch("/api/auth/password", {
        method: "POST",
        credentials: "same-origin",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          currentPassword: currentPwd,
          newPassword: newPwd,
          code: emailCode.trim(),
        }),
      });
      const json = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
      if (!res.ok || !json.ok) {
        setPwdError(json.error || "密码修改失败");
        return;
      }
      setCurrentPwd("");
      setNewPwd("");
      setConfirmPwd("");
      setEmailCode("");
      setIsDefaultPassword(false);
      setPwdMessage("密码已更新，admin 与 monitor 两端均已生效。");
    } catch {
      setPwdError("网络异常，请重试");
    } finally {
      setPwdSubmitting(false);
    }
  }

  async function onStatusChange(id: string, status: FeedbackStatus) {
    setFeedback((prev) => prev.map((item) => (item.id === id ? { ...item, status } : item)));
    await fetch("/api/analytics/feedback", {
      method: "PATCH",
      credentials: "same-origin",
      headers: { "Content-Type": "application/json" },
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
  const title = profile === "logoDesign" ? "设计站访问监控" : profile === "research" ? "Alan 手撕财报访问监控" : "访问监控";
  const lead =
    profile === "logoDesign"
      ? "看首页、关于我们、作品详情的客源地域、来源与停留。"
      : "看人数、IP 地域、来源渠道、完读深度与读者反馈。";

  if (!authChecked) {
    return (
      <main className="admin">
        <h1>访问监控</h1>
        <p className="muted">正在检查登录状态…</p>
      </main>
    );
  }

  if (!authed) {
    return (
      <main className="admin">
        <h1>访问监控</h1>
        <p className="muted">Alan 手撕财报（Alan Research）与设计站共用管理员账号，进门后按项目切换视图。</p>
        <form className="admin-login" onSubmit={onLogin} style={{ flexWrap: "wrap" }}>
          <input
            type="text"
            value={username}
            onChange={(event) => setUsername(event.target.value)}
            placeholder="管理员账号（zhangshuai / zhangqingyan）"
            autoComplete="username"
            required
          />
          <input
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder="管理密码"
            autoComplete="current-password"
            required
          />
          <button className="text-button" type="submit" disabled={loading}>
            {loading ? "登录中…" : "进入"}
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
          <span className="muted" style={{ fontSize: "13px" }}>
            当前账号：<strong>{currentUser}</strong>
          </span>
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
              setShowPwdPanel((prev) => !prev);
              setPwdError("");
              setPwdMessage("");
            }}
          >
            {showPwdPanel ? "收起改密" : "修改密码"}
          </button>
          <button className="text-button" type="button" onClick={() => void onLogout()}>
            退出
          </button>
        </div>
      </header>

      {isDefaultPassword && !showPwdPanel ? (
        <div
          style={{
            marginBottom: "16px",
            padding: "10px 14px",
            borderRadius: "8px",
            border: "1px solid var(--border, #e2dfd7)",
            background: "var(--surface, #f8f6f0)",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: "12px",
            flexWrap: "wrap",
            fontSize: "14px",
          }}
        >
          <span>当前仍在使用初始密码，建议通过绑定邮箱验证码修改为个人专属密码。</span>
          <button className="text-button" type="button" onClick={() => setShowPwdPanel(true)}>
            立即修改密码
          </button>
        </div>
      ) : null}

      {showPwdPanel ? (
        <section
          style={{
            marginBottom: "20px",
            padding: "16px",
            borderRadius: "10px",
            border: "1px solid var(--border, #e2dfd7)",
            background: "var(--surface, #faf9f5)",
          }}
        >
          <h2 style={{ marginTop: 0 }}>修改登录密码（{currentUser}）</h2>
          <p className="muted" style={{ marginBottom: "12px", fontSize: "13px" }}>
            修改后将同步生效于 design 后台与 monitor 监控台。验证码将发送至绑定邮箱：
            <strong>{maskedEmail || "已绑定邮箱"}</strong>
          </p>
          <form onSubmit={onChangePassword} style={{ display: "grid", gap: "10px", maxWidth: "460px" }}>
            <input
              type="password"
              value={currentPwd}
              onChange={(e) => setCurrentPwd(e.target.value)}
              placeholder="当前密码"
              autoComplete="current-password"
              required
            />
            <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
              <input
                type="text"
                inputMode="numeric"
                maxLength={6}
                value={emailCode}
                onChange={(e) => setEmailCode(e.target.value.replace(/\D/g, "").slice(0, 6))}
                placeholder="6 位邮箱验证码"
                style={{ flex: 1 }}
                required
              />
              <button
                type="button"
                className="text-button"
                disabled={codeSending || codeCooldown > 0}
                onClick={() => void onSendPasswordCode()}
                style={{ whiteSpace: "nowrap" }}
              >
                {codeSending ? "发送中…" : codeCooldown > 0 ? `${codeCooldown}s 后重发` : "发送验证码"}
              </button>
            </div>
            <input
              type="password"
              value={newPwd}
              onChange={(e) => setNewPwd(e.target.value)}
              placeholder="新密码（至少 6 位）"
              autoComplete="new-password"
              minLength={6}
              required
            />
            <input
              type="password"
              value={confirmPwd}
              onChange={(e) => setConfirmPwd(e.target.value)}
              placeholder="再次输入新密码"
              autoComplete="new-password"
              minLength={6}
              required
            />
            <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
              <button className="text-button" type="submit" disabled={pwdSubmitting}>
                {pwdSubmitting ? "提交中…" : "确认修改密码"}
              </button>
              <button
                className="text-button"
                type="button"
                onClick={() => {
                  setShowPwdPanel(false);
                  setPwdError("");
                  setPwdMessage("");
                }}
              >
                取消
              </button>
            </div>
            {pwdError ? <p className="error" style={{ margin: 0 }}>{pwdError}</p> : null}
            {pwdMessage ? <p style={{ margin: 0, color: "#1f6f43", fontSize: "13px" }}>{pwdMessage}</p> : null}
          </form>
        </section>
      ) : null}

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
          独立访客 ({data?.recentVisits?.length ?? 0})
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
                void load(next);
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
          <button className="text-button" type="button" disabled={loading} onClick={() => void load()}>
            {loading ? "加载中…" : "刷新"}
          </button>
        </div>
      ) : null}

      {error ? <p className="error">{error}</p> : null}

      {tab === "feedback" ? (
        <section>
          <h2>读者提问与用户反馈收件箱</h2>
          <p className="muted" style={{ marginBottom: "12px" }}>
            数据与附件已持久化至 Cloudflare D1（本地开发回退本地文件）；支持图片预览、文件下载与一键标记跟进状态。
          </p>
          <div className="sheet-table-scroll">
            <table className="matrix">
              <thead>
                <tr>
                  <th>时间</th>
                  <th>来源 / 页面</th>
                  <th>归属地 · IP</th>
                  <th>反馈内容与附件</th>
                  <th>状态</th>
                </tr>
              </thead>
              <tbody>
                {feedback.map((item) => {
                  const isGeneral = item.kind === "feedback";
                  const images = (item.attachments ?? []).filter((a) => a.kind === "image");
                  const files = (item.attachments ?? []).filter((a) => a.kind !== "image");
                  return (
                    <tr key={item.id}>
                      <td style={{ whiteSpace: "nowrap" }}>{formatTime(item.createdAt)}</td>
                      <td>
                        <div style={{ display: "flex", alignItems: "center", gap: "6px", flexWrap: "wrap" }}>
                          <span className={isGeneral ? "admin-kind-tag is-feedback" : "admin-kind-tag"}>
                            {isGeneral ? "设置反馈" : "章末提问"}
                          </span>
                          <span style={{ fontWeight: 600 }}>
                            {isGeneral ? item.pagePath || `/${item.locale}` : item.bookTitle || item.bookId}
                          </span>
                        </div>
                        {!isGeneral ? (
                          <div className="muted" style={{ fontSize: "12px", marginTop: "2px" }}>
                            /{item.locale}/{item.bookId}/{item.chapterId}
                          </div>
                        ) : null}
                        {item.contact ? (
                          <div className="muted" style={{ fontSize: "12px", marginTop: "4px" }}>
                            联系：{item.contact}
                          </div>
                        ) : null}
                      </td>
                      <td style={{ whiteSpace: "nowrap" }}>
                        <div>{item.location || "未知地域"}</div>
                        <div className="muted" style={{ fontSize: "12px" }}>
                          {item.ip || "—"}
                        </div>
                      </td>
                      <td style={{ maxWidth: "420px", lineHeight: 1.55 }}>
                        {item.body ? (
                          <div style={{ whiteSpace: "pre-wrap", wordBreak: "break-word" }}>{item.body}</div>
                        ) : (
                          <div className="muted" style={{ fontSize: "12px" }}>（仅附件）</div>
                        )}
                        {images.length > 0 ? (
                          <div className="admin-attach-images">
                            {images.map((img) => (
                              <button
                                key={img.id}
                                type="button"
                                className="admin-attach-thumb-btn"
                                title={`点击预览：${img.filename} (${formatFileSize(img.sizeBytes)})`}
                                onClick={() => setPreviewAttachment(img)}
                              >
                                <img
                                  src={`/api/analytics/feedback/attachment?id=${encodeURIComponent(img.id)}`}
                                  alt={img.filename}
                                  className="admin-attach-thumb"
                                  loading="lazy"
                                />
                              </button>
                            ))}
                          </div>
                        ) : null}
                        {files.length > 0 ? (
                          <div className="admin-attach-files">
                            {files.map((file) => (
                              <a
                                key={file.id}
                                href={`/api/analytics/feedback/attachment?id=${encodeURIComponent(file.id)}&download=1`}
                                className="admin-attach-file-chip"
                                title={`下载 ${file.filename}`}
                              >
                                <span aria-hidden="true">📎</span>
                                <span className="admin-attach-file-name">{file.filename}</span>
                                <span className="muted">({formatFileSize(file.sizeBytes)})</span>
                              </a>
                            ))}
                          </div>
                        ) : null}
                      </td>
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
                  );
                })}
                {!feedback.length ? (
                  <tr>
                    <td colSpan={5}>还没有读者留言或反馈</td>
                  </tr>
                ) : null}
              </tbody>
            </table>
          </div>

          {previewAttachment ? (
            <div
              className="admin-lightbox"
              role="dialog"
              aria-modal="true"
              aria-label={previewAttachment.filename}
              onClick={(event) => {
                if (event.target === event.currentTarget) setPreviewAttachment(null);
              }}
            >
              <div className="admin-lightbox-card">
                <div className="admin-lightbox-head">
                  <span style={{ fontWeight: 600, fontSize: "13px" }}>
                    {previewAttachment.filename} ({formatFileSize(previewAttachment.sizeBytes)})
                  </span>
                  <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
                    <a
                      href={`/api/analytics/feedback/attachment?id=${encodeURIComponent(previewAttachment.id)}&download=1`}
                      className="admin-preset-btn"
                      style={{ textDecoration: "none" }}
                    >
                      下载原图
                    </a>
                    <button
                      type="button"
                      className="admin-preset-btn"
                      onClick={() => setPreviewAttachment(null)}
                    >
                      关闭
                    </button>
                  </div>
                </div>
                <img
                  src={`/api/analytics/feedback/attachment?id=${encodeURIComponent(previewAttachment.id)}`}
                  alt={previewAttachment.filename}
                  className="admin-lightbox-img"
                />
              </div>
            </div>
          ) : null}
        </section>
      ) : null}

      {tab === "visits" && data ? (() => {
        const VISIT_PAGE_SIZE = 40;
        const rawVisits = data.recentVisits ?? [];

        // Count how many distinct visitor rows share the same medium/high-confidence deviceFp
        const fpCounts = new Map<string, number>();
        for (const v of rawVisits) {
          const fp = v.tech?.deviceFp;
          const conf = v.tech?.fpConfidence;
          if (fp && conf && conf !== "low") {
            fpCounts.set(fp, (fpCounts.get(fp) ?? 0) + 1);
          }
        }

        // Optional physical-device deduplication across IP switches / browser jumps
        const baseVisits: RecentVisit[] = mergeByDeviceFp
          ? (() => {
              const mergedMap = new Map<string, RecentVisit>();
              const out: RecentVisit[] = [];
              for (const v of rawVisits) {
                // Authenticated Google users are already canonically merged server-side by UID;
                // never collapse two distinct Google accounts that share a hardware fingerprint.
                if (v.account) {
                  out.push(v);
                  continue;
                }
                const fp = v.tech?.deviceFp;
                const conf = v.tech?.fpConfidence;
                if (!fp || !conf || conf === "low") {
                  out.push(v);
                  continue;
                }
                const existing = mergedMap.get(fp);
                if (!existing) {
                  const clone: RecentVisit = {
                    ...v,
                    recentPages: [...(v.recentPages ?? [])],
                    recentPaths: [...(v.recentPaths ?? [])],
                    ipHistory: [...(v.ipHistory ?? [])],
                    deviceLogins: v.deviceLogins ? [...v.deviceLogins] : undefined,
                    actions: v.actions ? [...v.actions] : undefined,
                    mergedCount: 1,
                  };
                  mergedMap.set(fp, clone);
                  out.push(clone);
                } else {
                  existing.mergedCount = (existing.mergedCount ?? 1) + 1;
                  if (!existing.account && v.account) existing.account = v.account;
                  existing.staySec += v.staySec;
                  existing.visitCount = (existing.visitCount ?? 0) + (v.visitCount ?? 0);
                  existing.sessionCount = (existing.sessionCount ?? 0) + (v.sessionCount ?? 0);
                  existing.last24hSessions = (existing.last24hSessions ?? 0) + (v.last24hSessions ?? 0);
                  existing.last24hViews = (existing.last24hViews ?? 0) + (v.last24hViews ?? 0);
                  if (typeof v.scrollPct === "number") {
                    existing.scrollPct =
                      typeof existing.scrollPct === "number"
                        ? Math.max(existing.scrollPct, v.scrollPct)
                        : v.scrollPct;
                  }
                  const seenIps = new Set((existing.ipHistory ?? []).map((r) => `${r.ip}::${r.location}`));
                  for (const rec of v.ipHistory ?? [{ ip: v.ip, location: v.location, isp: v.tech?.isp, isProxy: v.tech?.isProxySuspected, lastTs: v.ts }]) {
                    const k = `${rec.ip}::${rec.location}`;
                    if (!seenIps.has(k)) {
                      seenIps.add(k);
                      existing.ipHistory = [...(existing.ipHistory ?? []), rec];
                    }
                  }
                  if (v.deviceLogins?.length) {
                    const existingDevs = existing.deviceLogins ?? [];
                    const seenDevs = new Set(
                      existingDevs.map((d) => d.deviceFp || `${d.deviceLabel}::${d.osLabel}::${d.browser}`),
                    );
                    for (const dev of v.deviceLogins) {
                      const dk = dev.deviceFp || `${dev.deviceLabel}::${dev.osLabel}::${dev.browser}`;
                      if (!seenDevs.has(dk)) {
                        seenDevs.add(dk);
                        existingDevs.push(dev);
                      }
                    }
                    existing.deviceLogins = existingDevs.sort((a, b) => b.lastTs - a.lastTs);
                  }
                  existing.recentPages = [...(existing.recentPages ?? []), ...(v.recentPages ?? [])]
                    .sort((a, b) => b.ts - a.ts)
                    .slice(0, 20);
                  if (v.actions?.length) {
                    existing.actions = [...(existing.actions ?? []), ...v.actions]
                      .sort((a, b) => b.ts - a.ts)
                      .slice(0, 25);
                  }
                }
              }
              return out;
            })()
          : rawVisits;

        const vendorOptions = Array.from(
          new Set(baseVisits.map((v) => v.tech?.vendor).filter((x): x is string => Boolean(x && x !== "未知品牌"))),
        );
        const osOptions = Array.from(
          new Set(baseVisits.map((v) => v.tech?.os).filter((x): x is string => Boolean(x && x !== "未知系统"))),
        );
        const hostOptions = Array.from(
          new Set(
            baseVisits
              .map((v) => v.tech?.appHost || v.tech?.browser.split(" ")[0])
              .filter((x): x is string => Boolean(x)),
          ),
        );
        const tzOptions = Array.from(
          new Set(
            baseVisits
              .map((v) => v.tech?.tz || (v.tech?.cfTz ? `${v.tech.cfTz} (IP)` : undefined))
              .filter((x): x is string => Boolean(x)),
          ),
        );

        const q = visitQuery.trim().toLowerCase().replace(/^#/, "");
        const allVisits = baseVisits.filter((v) => {
          const t = v.tech;
          if (filterVendor !== "all" && t?.vendor !== filterVendor) return false;
          if (filterOs !== "all" && t?.os !== filterOs) return false;
          if (filterHost !== "all") {
            const h = t?.appHost || t?.browser.split(" ")[0];
            if (h !== filterHost) return false;
          }
          if (filterTz !== "all") {
            const tzVal = t?.tz || (t?.cfTz ? `${t.cfTz} (IP)` : "");
            if (filterTz === "__missing__") {
              if (tzVal) return false;
            } else if (tzVal !== filterTz) {
              return false;
            }
          }
          if (filterSpecial === "auth_account" && !v.account) return false;
          if (filterSpecial === "multi_device" && (v.deviceLogins?.length ?? 0) <= 1) return false;
          if (filterSpecial === "overseas_direct" && t?.audienceTier !== "overseas_direct") return false;
          if (filterSpecial === "overseas_chinese" && t?.audienceTier !== "overseas_chinese") return false;
          if (filterSpecial === "proxy" && !t?.isProxySuspected) return false;
          if (filterSpecial === "datacenter" && !t?.isDatacenter) return false;
          if (filterSpecial === "spoof" && !t?.isSpoofedOrAutomated) return false;
          if (filterSpecial === "multi_ip" && (v.ipHistory?.length ?? 0) <= 1) return false;
          if (filterSpecial === "same_fp") {
            const fp = t?.deviceFp;
            if (!fp || (fpCounts.get(fp) ?? 0) <= 1) return false;
          }
          if (q) {
            const hay = [
              v.location,
              v.ip,
              v.device,
              v.source,
              v.path,
              v.title,
              v.account?.email,
              v.account?.name,
              v.account?.userId,
              t?.hardwareLabel,
              t?.rawModel,
              t?.osLabel,
              t?.appHost,
              t?.browser,
              t?.isp,
              t?.screen,
              t?.tz,
              t?.cfTz,
              t?.lang,
              t?.deviceFp,
              ...(v.ipHistory ?? []).map((r) => `${r.location} ${r.ip} ${r.isp ?? ""}`),
              ...(v.deviceLogins ?? []).map((d) => `${d.deviceLabel} ${d.osLabel} ${d.browser} ${d.ip} ${d.location}`),
            ]
              .filter(Boolean)
              .join(" ")
              .toLowerCase();
            if (!hay.includes(q)) return false;
          }
          return true;
        });

        const hasActiveFilter =
          Boolean(q) ||
          filterVendor !== "all" ||
          filterOs !== "all" ||
          filterHost !== "all" ||
          filterTz !== "all" ||
          filterSpecial !== "all";

        const totalVisits = allVisits.length;
        const totalPages = Math.max(1, Math.ceil(totalVisits / VISIT_PAGE_SIZE));
        const safePage = Math.min(Math.max(1, visitPage), totalPages);
        const startIdx = (safePage - 1) * VISIT_PAGE_SIZE;
        const pagedVisits = allVisits.slice(startIdx, startIdx + VISIT_PAGE_SIZE);
        const rangeEnd = Math.min(startIdx + VISIT_PAGE_SIZE, totalVisits);
        const workTitleByPath = new Map<string, string>();
        for (const w of data.works ?? []) {
          if (w.title) {
            workTitleByPath.set(w.path, w.title);
            workTitleByPath.set(`/works/${w.workId}`, w.title);
          }
        }

        return (
          <section>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "12px",
                marginBottom: "10px",
              }}
            >
              <h2 style={{ margin: 0 }}>
                {hasActiveFilter || mergeByDeviceFp
                  ? `筛选出 ${totalVisits} 台设备 / 访客（原始记录 ${rawVisits.length} 条）`
                  : `最近 ${totalVisits} 位独立访客（最多拉取 100 位，每页 40 位）`}
              </h2>
              {totalVisits > 0 ? (
                <div style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "13px" }}>
                  <span className="muted">
                    第 {startIdx + 1}–{rangeEnd} 位 / 共 {totalVisits} 位
                  </span>
                  {totalPages > 1 ? (
                    <>
                      <button
                        type="button"
                        className="admin-tab"
                        disabled={safePage <= 1}
                        onClick={() => setVisitPage((p) => Math.max(1, p - 1))}
                      >
                        上一页
                      </button>
                      <span className="muted">
                        {safePage} / {totalPages}
                      </span>
                      <button
                        type="button"
                        className="admin-tab"
                        disabled={safePage >= totalPages}
                        onClick={() => setVisitPage((p) => Math.min(totalPages, p + 1))}
                      >
                        下一页
                      </button>
                    </>
                  ) : null}
                </div>
              ) : null}
            </div>

            <div className="admin-visit-filter-bar">
              <input
                type="search"
                value={visitQuery}
                onChange={(e) => {
                  setVisitQuery(e.target.value);
                  setVisitPage(1);
                }}
                placeholder="搜机型 / 城市 / 时区 / 运营商 / IP / 设备码 #xxxx…"
                aria-label="搜索访客设备或地域特征"
              />
              <select
                value={filterVendor}
                onChange={(e) => {
                  setFilterVendor(e.target.value);
                  setVisitPage(1);
                }}
                aria-label="按手机或电脑品牌筛选"
              >
                <option value="all">全部品牌</option>
                {vendorOptions.map((v) => (
                  <option key={v} value={v}>
                    {v}
                  </option>
                ))}
              </select>
              <select
                value={filterOs}
                onChange={(e) => {
                  setFilterOs(e.target.value);
                  setVisitPage(1);
                }}
                aria-label="按操作系统筛选"
              >
                <option value="all">全部系统</option>
                {osOptions.map((o) => (
                  <option key={o} value={o}>
                    {o}
                  </option>
                ))}
              </select>
              <select
                value={filterHost}
                onChange={(e) => {
                  setFilterHost(e.target.value);
                  setVisitPage(1);
                }}
                aria-label="按宿主 App 或浏览器筛选"
              >
                <option value="all">全部宿主 / 浏览器</option>
                {hostOptions.map((h) => (
                  <option key={h} value={h}>
                    {h}
                  </option>
                ))}
              </select>
              <select
                value={filterTz}
                onChange={(e) => {
                  setFilterTz(e.target.value);
                  setVisitPage(1);
                }}
                aria-label="按用户时区筛选"
              >
                <option value="all">全部时区</option>
                {tzOptions.map((tz) => (
                  <option key={tz} value={tz}>
                    {tz}
                  </option>
                ))}
                <option value="__missing__">历史未采集时区</option>
              </select>
              <select
                value={filterSpecial}
                onChange={(e) => {
                  setFilterSpecial(
                    e.target.value as
                      | "all"
                      | "auth_account"
                      | "multi_device"
                      | "overseas_direct"
                      | "overseas_chinese"
                      | "proxy"
                      | "datacenter"
                      | "spoof"
                      | "multi_ip"
                      | "same_fp",
                  );
                  setVisitPage(1);
                }}
                aria-label="按账号、多端设备、跨 IP 或代理特征筛选"
              >
                <option value="all">全部账号与网络特征</option>
                <option value="auth_account">已登录真实用户</option>
                <option value="multi_device">多端设备登录（已合并）</option>
                <option value="overseas_direct">真·海外直连（非代理）</option>
                <option value="overseas_chinese">海外华人 / 港澳台直连</option>
                <option value="proxy">疑似国内挂代理</option>
                <option value="datacenter">全部云机房 / VPN 节点</option>
                <option value="spoof">疑似伪装 UA / 自动化</option>
                <option value="multi_ip">曾切换多个 IP</option>
                <option value="same_fp">同设备指纹跨记录关联</option>
              </select>
              <label className="admin-ignore-toggle" style={{ whiteSpace: "nowrap" }}>
                <input
                  type="checkbox"
                  checked={mergeByDeviceFp}
                  onChange={(e) => {
                    setMergeByDeviceFp(e.target.checked);
                    setVisitPage(1);
                  }}
                />
                <span>强制合并全部同型号指纹</span>
              </label>
              {hasActiveFilter ? (
                <button
                  type="button"
                  className="admin-preset-btn"
                  onClick={() => {
                    setVisitQuery("");
                    setFilterVendor("all");
                    setFilterOs("all");
                    setFilterHost("all");
                    setFilterTz("all");
                    setFilterSpecial("all");
                    setVisitPage(1);
                  }}
                >
                  重置筛选
                </button>
              ) : null}
            </div>
            <div className="sheet-table-scroll" tabIndex={0} role="region" aria-label="最近独立访客全维明细表">
              <table className="matrix">
                <thead>
                  <tr>
                    <th>最近活跃</th>
                    <th>地域 · 时区 · 运营商 · IP</th>
                    <th>品牌机型 · 系统 · 宿主渠道</th>
                    <th>近 24h / 时段频次</th>
                    <th>最近打开的作品 / 页面</th>
                    <th>总停留</th>
                    <th>最大滚动</th>
                  </tr>
                </thead>
                <tbody>
                  {pagedVisits.map((visit, idx) => {
                    const pages = visit.recentPages?.length
                      ? visit.recentPages
                      : (visit.recentPaths?.length ? visit.recentPaths : [visit.path]).map((p) => ({
                          path: p,
                          title: p === visit.path ? visit.title : undefined,
                          ts: visit.ts,
                          staySec: visit.staySec,
                          scrollPct: visit.scrollPct,
                        }));
                    const latestPage = pages[0];
                    const latestLabel = resolveVisitLabel(
                      latestPage.path,
                      latestPage.title,
                      data.appId,
                      workTitleByPath,
                    );
                    const latestUrl = resolveVisitUrl(latestPage.path, data.appId);
                    const sessions24h = visit.last24hSessions ?? 0;
                    const views24h = visit.last24hViews ?? 0;
                    const totalViews = visit.visitCount ?? views24h;
                    const totalSessions = visit.sessionCount ?? sessions24h;
                    const tech = visit.tech;
                    const hostText = tech
                      ? tech.appHost
                        ? `${tech.appHost}${tech.appNetType ? ` (${tech.appNetType})` : ""}`
                        : tech.browser
                      : undefined;
                    return (
                      <tr key={`${visit.ts}-${visit.ip}-${startIdx + idx}`}>
                        <td style={{ whiteSpace: "nowrap" }}>{formatTime(visit.ts)}</td>
                        <td style={{ whiteSpace: "nowrap" }}>
                          <div>
                            <span>{visit.location}</span>
                            {tech?.isSpoofedOrAutomated ? (
                              <span
                                className="admin-proxy-tag"
                                title={tech.spoofReason || "疑似自动化脚本或伪装移动 UA"}
                              >
                                疑似伪装/脚本
                              </span>
                            ) : tech?.isProxySuspected ? (
                              <span
                                className="admin-proxy-tag"
                                title={tech.proxyReason || "疑似国内读者通过境外代理访问"}
                              >
                                疑似代理
                              </span>
                            ) : tech?.isDatacenter ? (
                              <span
                                className="admin-proxy-tag"
                                title={`云主机或商业 VPN 机房网络 (${tech.isp || tech.rawIsp || "机房"})`}
                              >
                                机房/VPN
                              </span>
                            ) : tech?.audienceTier === "overseas_direct" ? (
                              <span
                                className="admin-proxy-tag"
                                style={{
                                  background: "rgba(15, 118, 110, 0.12)",
                                  color: "#0f766e",
                                  borderColor: "rgba(15, 118, 110, 0.28)",
                                }}
                                title={tech.networkVerifyLabel}
                              >
                                真·海外
                              </span>
                            ) : tech?.audienceTier === "overseas_chinese" ? (
                              <span
                                className="admin-proxy-tag"
                                style={{
                                  background: "rgba(3, 105, 161, 0.12)",
                                  color: "#0369a1",
                                  borderColor: "rgba(3, 105, 161, 0.28)",
                                }}
                                title={tech.networkVerifyLabel}
                              >
                                海外华人
                              </span>
                            ) : null}
                          </div>
                          <div style={{ fontSize: "12px", marginTop: "2px" }}>
                            {tech?.tz ? (
                              <span title={tech.cfTz ? `设备时区 ${tech.tz} / IP归属时区 ${tech.cfTz}` : `设备时区 ${tech.tz}`}>
                                时区 <strong>{tech.tz}</strong>
                                {tech.cfTz && tech.cfTz !== tech.tz ? (
                                  <span style={{ color: "#b45309", marginLeft: "4px" }}>
                                    (IP {tech.cfTz})
                                  </span>
                                ) : null}
                              </span>
                            ) : tech?.cfTz ? (
                              <span className="muted" title="未上报设备时区，仅服务端 IP 时区">
                                IP时区 {tech.cfTz}
                              </span>
                            ) : (
                              <span className="muted" title="升级前历史记录未采集时区">
                                历史未采集时区
                              </span>
                            )}
                          </div>
                          <div className="muted" style={{ fontSize: "12px" }}>
                            {tech?.isp ? `${tech.isp} · ` : ""}
                            {visit.ip}
                          </div>
                          {(visit.ipHistory?.length ?? 0) > 1 ? (
                            <span
                              className="admin-ip-switch-tag"
                              title={visit.ipHistory!
                                .map((r) => `${r.location} (${r.isp ? `${r.isp} · ` : ""}${r.ip})`)
                                .join(" → ")}
                            >
                              切换 {visit.ipHistory!.length} 个 IP
                            </span>
                          ) : null}
                        </td>
                        <td style={{ minWidth: "220px" }}>
                          {visit.account ? (
                            <div style={{ display: "flex", alignItems: "center", gap: "6px", flexWrap: "wrap", marginBottom: "3px" }}>
                              <button
                                type="button"
                                className="admin-google-badge"
                                style={{ cursor: "pointer" }}
                                title={`已登录用户：${visit.account.name || "未设置用户名"}${visit.account.email ? ` · 邮箱：${visit.account.email}` : ""} · UID: ${visit.account.userId}（点击筛选该用户）`}
                                onClick={() => {
                                  const key = (visit.account?.name || visit.account?.email || visit.account?.userId || "").trim();
                                  if (!key) return;
                                  setVisitQuery(q === key.toLowerCase() ? "" : key);
                                  setVisitPage(1);
                                }}
                              >
                                用户 · {visit.account.name || visit.account.email || visit.account.userId.slice(0, 8)}
                              </button>
                              {visit.account.name && visit.account.email ? (
                                <span className="muted" style={{ fontSize: "11.5px" }}>
                                  {visit.account.email}
                                </span>
                              ) : null}
                              {(visit.deviceLogins?.length ?? 0) > 1 ? (
                                <span
                                  className="admin-multidevice-badge"
                                  title={visit.deviceLogins!
                                    .map((d) => `${d.deviceLabel} (${d.osLabel}) · ${d.location} (${d.ip})`)
                                    .join("\n")}
                                >
                                  多端 · {visit.deviceLogins!.length} 台设备
                                </span>
                              ) : null}
                            </div>
                          ) : (visit.deviceLogins?.length ?? 0) > 1 ? (
                            <div style={{ marginBottom: "3px" }}>
                              <span
                                className="admin-multidevice-badge"
                                title={visit.deviceLogins!
                                  .map((d) => `${d.deviceLabel} (${d.osLabel}) · ${d.location} (${d.ip})`)
                                  .join("\n")}
                              >
                                多端 · {visit.deviceLogins!.length} 台设备
                              </span>
                            </div>
                          ) : null}
                          <div style={{ display: "flex", alignItems: "center", gap: "6px", flexWrap: "wrap" }}>
                            <span style={{ fontWeight: 600 }}>
                              {tech ? tech.hardwareLabel : visit.device}
                            </span>
                            {tech?.deviceFp && tech.fpConfidence !== "low" ? (() => {
                              const sameCount = fpCounts.get(tech.deviceFp) ?? 1;
                              const isFilteredFp = q === tech.deviceFp.toLowerCase();
                              return (
                                <button
                                  type="button"
                                  className={`admin-fp-btn${sameCount > 1 ? " is-linked" : ""}`}
                                  title={
                                    sameCount > 1
                                      ? `检测到 ${sameCount} 条记录拥有相同硬件设备指纹 (#${tech.deviceFp})，点击一键筛选该设备`
                                      : `硬件设备特征码 #${tech.deviceFp}（点击筛选同设备）`
                                  }
                                  onClick={() => {
                                    setVisitQuery(isFilteredFp ? "" : `#${tech.deviceFp}`);
                                    setVisitPage(1);
                                  }}
                                >
                                  #{tech.deviceFp}
                                  {(visit.unifiedIdentities ?? 1) > 1
                                    ? ` · 已归一${visit.unifiedIdentities}端`
                                    : ""}
                                  {!mergeByDeviceFp && sameCount > 1 ? ` · 同型号${sameCount}` : ""}
                                  {mergeByDeviceFp && (visit.mergedCount ?? 1) > 1 ? ` · 合并${visit.mergedCount}` : ""}
                                </button>
                              );
                            })() : null}
                          </div>
                          <div className="muted" style={{ fontSize: "12px" }}>
                            {tech ? `${tech.osLabel} · ${hostText}` : ""}
                            {tech ? " · " : ""}
                            {visit.source}
                          </div>
                          {tech && (tech.screen || tech.lang || tech.theme) ? (
                            <div className="muted" style={{ fontSize: "11.5px", marginTop: "1px" }}>
                              {[tech.screen, tech.lang, tech.theme].filter(Boolean).join(" · ")}
                            </div>
                          ) : null}
                        </td>
                        <td style={{ whiteSpace: "nowrap" }}>
                          {views24h > 0 ? (
                            <>
                              <div>
                                <strong>近 24h {sessions24h} 次</strong> · {views24h} 页
                              </div>
                              {totalViews > views24h || totalSessions > sessions24h ? (
                                <div className="muted" style={{ fontSize: "12px" }}>
                                  时段共 {totalSessions} 次 · {totalViews} 页
                                </div>
                              ) : null}
                            </>
                          ) : (
                            <div>
                              <strong>时段 {totalSessions} 次</strong> · {totalViews} 页
                            </div>
                          )}
                        </td>
                        <td>
                          <div style={{ display: "flex", alignItems: "center", flexWrap: "wrap", gap: "8px" }}>
                            <a
                              href={latestUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              style={{
                                fontWeight: 600,
                                color: "var(--ink)",
                                textDecoration: "underline",
                                textUnderlineOffset: "3px",
                              }}
                              title={`打开页面：${latestPage.path}`}
                            >
                              {latestLabel}
                            </a>
                            <button
                              type="button"
                              className="deep-dive-toggle-all"
                              onClick={() => setActiveVisitor(visit)}
                            >
                              轨迹详情 ({pages.length} 页) ▸
                            </button>
                          </div>
                          {latestLabel !== latestPage.path ? (
                            <div className="muted" style={{ fontSize: "12px", marginTop: "3px" }}>
                              {latestPage.path}
                            </div>
                          ) : null}
                        </td>
                        <td style={{ whiteSpace: "nowrap" }}>{formatStay(visit.staySec)}</td>
                        <td style={{ whiteSpace: "nowrap" }}>
                          {typeof visit.scrollPct === "number" ? `${visit.scrollPct}%` : "—"}
                        </td>
                      </tr>
                    );
                  })}
                  {!totalVisits ? (
                    <tr>
                      <td colSpan={7}>该时段暂无独立访客记录</td>
                    </tr>
                  ) : null}
                </tbody>
              </table>
            </div>
            {totalPages > 1 ? (
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "flex-end",
                  gap: "8px",
                  marginTop: "12px",
                  fontSize: "13px",
                }}
              >
                <span className="muted">
                  第 {startIdx + 1}–{rangeEnd} 位 / 共 {totalVisits} 位
                </span>
                <button
                  type="button"
                  className="admin-tab"
                  disabled={safePage <= 1}
                  onClick={() => setVisitPage((p) => Math.max(1, p - 1))}
                >
                  上一页
                </button>
                <span className="muted">
                  {safePage} / {totalPages}
                </span>
                <button
                  type="button"
                  className="admin-tab"
                  disabled={safePage >= totalPages}
                  onClick={() => setVisitPage((p) => Math.min(totalPages, p + 1))}
                >
                  下一页
                </button>
              </div>
            ) : null}

            {activeVisitor ? (() => {
              const detailPages = activeVisitor.recentPages?.length
                ? activeVisitor.recentPages
                : (activeVisitor.recentPaths?.length ? activeVisitor.recentPaths : [activeVisitor.path]).map((p) => ({
                    path: p,
                    title: p === activeVisitor.path ? activeVisitor.title : undefined,
                    ts: activeVisitor.ts,
                    staySec: activeVisitor.staySec,
                    scrollPct: activeVisitor.scrollPct,
                  }));
              const d24s = activeVisitor.last24hSessions ?? 0;
              const d24v = activeVisitor.last24hViews ?? 0;
              return (
                <div
                  role="dialog"
                  aria-modal="true"
                  aria-label="访客最近阅读轨迹详情"
                  onClick={(e) => {
                    if (e.target === e.currentTarget) setActiveVisitor(null);
                  }}
                  style={{
                    position: "fixed",
                    inset: 0,
                    zIndex: 1000,
                    background: "rgba(15, 23, 42, 0.52)",
                    backdropFilter: "blur(3px)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    padding: "16px",
                  }}
                >
                  <div
                    className="deep-dive-dialog"
                    style={{
                      display: "block",
                      position: "static",
                      margin: 0,
                    }}
                  >
                    <div className="deep-dive-dialog-shell">
                      <div className="deep-dive-dialog-head">
                        <h3 className="deep-dive-dialog-title">
                          {activeVisitor.account
                            ? `已登录用户 · ${activeVisitor.account.name || activeVisitor.account.email || activeVisitor.account.userId.slice(0, 8)}`
                            : `访客轨迹 · ${activeVisitor.location}（${activeVisitor.ip}）`}
                        </h3>
                        <button
                          type="button"
                          className="deep-dive-dialog-close"
                          onClick={() => setActiveVisitor(null)}
                        >
                          关闭
                        </button>
                      </div>
                      <div className="deep-dive-dialog-body">
                        {activeVisitor.account ? (
                          <div className="admin-account-banner">
                            <span className="admin-google-badge">真实账号已归一</span>
                            <span>
                              {activeVisitor.account.name ? <strong>{activeVisitor.account.name}</strong> : null}
                              {activeVisitor.account.email ? (
                                <span style={{ marginLeft: activeVisitor.account.name ? "6px" : 0 }}>
                                  {activeVisitor.account.email}
                                </span>
                              ) : null}
                            </span>
                            <span className="muted" style={{ fontSize: "12px" }}>
                              UID: <code>{activeVisitor.account.userId.slice(0, 8)}…</code>
                            </span>
                            {(activeVisitor.deviceLogins?.length ?? 0) > 1 ? (
                              <span className="admin-multidevice-badge">
                                共 {activeVisitor.deviceLogins!.length} 台登录设备
                              </span>
                            ) : null}
                          </div>
                        ) : null}

                        <p className="deep-dive-dialog-intro">
                          最近活跃：{activeVisitor.device} · {activeVisitor.location}（{activeVisitor.ip}） · 来源：{activeVisitor.source} ·{" "}
                          {d24v > 0
                            ? `近 24h ${d24s} 次（${d24v} 页）`
                            : `时段 ${activeVisitor.sessionCount ?? 1} 次（${activeVisitor.visitCount ?? detailPages.length} 页）`}{" "}
                          · 总停留 {formatStay(activeVisitor.staySec)}
                        </p>

                        {activeVisitor.deviceLogins &&
                        (activeVisitor.deviceLogins.length > 1 || activeVisitor.account) ? (
                          <div className="admin-device-logins-box">
                            <h4 style={{ margin: "0 0 8px", fontSize: "13.5px" }}>
                              多端设备登录详情（共 {activeVisitor.deviceLogins.length} 台设备）
                            </h4>
                            <div className="admin-device-logins-list">
                              {activeVisitor.deviceLogins.map((dev, idx) => (
                                <div
                                  key={`${dev.deviceFp || dev.deviceLabel}-${dev.osLabel}-${idx}`}
                                  className="admin-device-login-card"
                                >
                                  <div className="admin-device-login-top">
                                    <div style={{ display: "flex", alignItems: "center", gap: "6px", flexWrap: "wrap" }}>
                                      <strong>{dev.deviceLabel}</strong>
                                      <span className="muted" style={{ fontSize: "12px" }}>
                                        {dev.osLabel} · {dev.appHost ? `${dev.appHost} (${dev.browser})` : dev.browser}
                                      </span>
                                      {dev.deviceFp ? (
                                        <span className="admin-kind-tag">#{dev.deviceFp}</span>
                                      ) : null}
                                      {dev.screen ? (
                                        <span className="muted" style={{ fontSize: "11.5px" }}>{dev.screen}</span>
                                      ) : null}
                                    </div>
                                    <span className="muted" style={{ fontSize: "12px", whiteSpace: "nowrap" }}>
                                      最近 {formatTime(dev.lastTs)}
                                    </span>
                                  </div>
                                  <div className="admin-device-login-meta">
                                    <span>
                                      {dev.location}
                                      {dev.isp ? ` · ${dev.isp}` : ""} · IP: <code>{dev.ip}</code>
                                    </span>
                                    {dev.isProxy ? (
                                      <span className="sheet-pill is-warn">疑似代理</span>
                                    ) : null}
                                    <span className="muted">
                                      {dev.sessionCount} 次会话 · {dev.viewCount} 页
                                    </span>
                                  </div>
                                  {dev.ips && dev.ips.length > 1 ? (
                                    <div className="muted" style={{ fontSize: "11.5px", marginTop: "4px" }}>
                                      该设备曾用 IP：{dev.ips.join(" / ")}
                                    </div>
                                  ) : null}
                                </div>
                              ))}
                            </div>
                          </div>
                        ) : null}

                        {activeVisitor.tech ? (() => {
                          const t = activeVisitor.tech;
                          return (
                            <>
                              <div className="admin-dossier-grid">
                                <div className="admin-dossier-item">
                                  <span className="admin-dossier-label">设备品牌 / 形态</span>
                                  <span className="admin-dossier-val">
                                    {t.vendor} · {t.deviceType}
                                  </span>
                                </div>
                                <div className="admin-dossier-item">
                                  <span className="admin-dossier-label">具体型号 / 入网代号</span>
                                  <span className="admin-dossier-val">
                                    {t.model}
                                    {t.rawModel && t.rawModel !== t.model ? ` (${t.rawModel})` : ""}
                                  </span>
                                </div>
                                <div className="admin-dossier-item">
                                  <span className="admin-dossier-label">操作系统 &amp; 架构</span>
                                  <span className="admin-dossier-val">
                                    {t.osLabel}
                                    {t.arch ? ` (${t.arch})` : ""}
                                  </span>
                                </div>
                                <div className="admin-dossier-item">
                                  <span className="admin-dossier-label">宿主 App / 浏览器</span>
                                  <span className="admin-dossier-val">
                                    {t.appHost
                                      ? `${t.appHost} (${t.browser}${t.appNetType ? ` · ${t.appNetType}` : ""})`
                                      : t.browser}
                                  </span>
                                </div>
                                <div className="admin-dossier-item">
                                  <span className="admin-dossier-label">屏幕分辨率 / 阅读视口</span>
                                  <span className="admin-dossier-val">
                                    {t.screen
                                      ? `屏幕 ${t.screen}`
                                      : t.isp || t.tz
                                        ? "未上报屏幕"
                                        : "升级前历史记录"}
                                    {t.viewport ? ` · 窗口 ${t.viewport}` : ""}
                                    {t.displayCaps ? ` · ${t.displayCaps}` : ""}
                                  </span>
                                </div>
                                <div className="admin-dossier-item">
                                  <span className="admin-dossier-label">芯片 / GPU / 硬件档位</span>
                                  <span className="admin-dossier-val">
                                    {[
                                      t.gpu,
                                      t.cores ? `${t.cores} 核 CPU` : undefined,
                                      t.memoryGb ? `${t.memoryGb}GB 内存档` : undefined,
                                    ]
                                      .filter(Boolean)
                                      .join(" · ") ||
                                      (t.isp || t.tz ? "浏览器隐私隐藏" : "升级前历史记录")}
                                  </span>
                                </div>
                                <div className="admin-dossier-item">
                                  <span className="admin-dossier-label">网络运营商 / ASN / 边缘机房</span>
                                  <span className="admin-dossier-val">
                                    {[
                                      t.isp,
                                      t.asn ? `AS${t.asn}` : undefined,
                                      t.rawIsp && t.rawIsp !== t.isp ? t.rawIsp : undefined,
                                      t.colo ? `CF-${t.colo}` : undefined,
                                      t.cfPostal ? `邮编 ${t.cfPostal}` : undefined,
                                      t.cfCoords ? `IP坐标 (${t.cfCoords})` : undefined,
                                      t.protocol,
                                    ]
                                      .filter(Boolean)
                                      .join(" · ") || "升级前历史记录（未采集运营商）"}
                                  </span>
                                </div>
                                <div className="admin-dossier-item">
                                  <span className="admin-dossier-label">代理判断 / 时区与语言</span>
                                  <span className="admin-dossier-val">
                                    {t.networkVerifyLabel}
                                    {t.tz ? ` · ${t.tz}` : ""}
                                    {t.cfTz && t.tz && t.cfTz !== t.tz ? ` (IP时区 ${t.cfTz})` : ""}
                                    {(() => {
                                      const tzZone = t.tz || t.cfTz;
                                      if (!tzZone) return null;
                                      try {
                                        const parts = new Intl.DateTimeFormat("zh-CN", {
                                          timeZone: tzZone,
                                          weekday: "short",
                                          hour: "2-digit",
                                          minute: "2-digit",
                                          hour12: false,
                                        }).formatToParts(new Date(activeVisitor.ts));
                                        const wd = parts.find((p) => p.type === "weekday")?.value || "";
                                        const hr = Number(parts.find((p) => p.type === "hour")?.value ?? -1);
                                        const mn = parts.find((p) => p.type === "minute")?.value || "00";
                                        if (hr < 0) return null;
                                        const isWeekend = wd.includes("六") || wd.includes("日");
                                        const slot =
                                          hr >= 9 && hr < 18
                                            ? isWeekend
                                              ? "周末白天"
                                              : "工作日白天"
                                            : hr >= 18 && hr < 23
                                              ? "晚间"
                                              : "深夜/凌晨";
                                        return ` · 当地 ${wd} ${String(hr).padStart(2, "0")}:${mn} (${slot})`;
                                      } catch {
                                        return null;
                                      }
                                    })()}
                                    {t.langs || t.lang ? ` · ${t.langs || t.lang}` : ""}
                                    {typeof t.hasCnFont === "boolean"
                                      ? t.hasCnFont
                                        ? " · 含中文字体"
                                        : " · 无中文字体"
                                      : ""}
                                  </span>
                                </div>
                                {(t.theme || t.netInfo || t.perfInfo || t.firstTouch) ? (
                                  <div className="admin-dossier-item" style={{ gridColumn: "1 / -1" }}>
                                    <span className="admin-dossier-label">首次归因 · 主题偏好 · 连接质量 · 首屏耗时</span>
                                    <span className="admin-dossier-val">
                                      {[
                                        t.firstTouch ? `首次来源：${t.firstTouch}` : undefined,
                                        t.theme ? `主题：${t.theme}` : undefined,
                                        t.netInfo ? `网络：${t.netInfo}` : undefined,
                                        t.perfInfo ? `加载：${t.perfInfo}` : undefined,
                                      ]
                                        .filter(Boolean)
                                        .join(" ｜ ")}
                                    </span>
                                  </div>
                                ) : null}
                              </div>

                              {activeVisitor.ipHistory && activeVisitor.ipHistory.length > 1 ? (
                                <div style={{ marginBottom: "14px" }}>
                                  <h4 style={{ margin: "0 0 6px", fontSize: "13px" }}>
                                    该设备切换过的网络 / IP 轨迹（共 {activeVisitor.ipHistory.length} 个节点）
                                  </h4>
                                  <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                                    {activeVisitor.ipHistory.map((rec, i) => (
                                      <span
                                        key={`${rec.ip}-${rec.location}-${i}`}
                                        className={`sheet-pill ${rec.isProxy ? "is-warn" : "is-info"}`}
                                      >
                                        {rec.location}
                                        {rec.isp ? ` · ${rec.isp}` : ""} ({rec.ip})
                                      </span>
                                    ))}
                                  </div>
                                </div>
                              ) : null}

                              {activeVisitor.rawUa ? (
                                <details className="admin-ua-details">
                                  <summary>查看原始 User-Agent 字符串</summary>
                                  <div className="admin-ua-code">{activeVisitor.rawUa}</div>
                                </details>
                              ) : null}
                            </>
                          );
                        })() : null}

                        {activeVisitor.actions && activeVisitor.actions.length > 0 ? (
                          <div style={{ marginBottom: "16px" }}>
                            <h4 style={{ margin: "0 0 8px", fontSize: "13.5px" }}>
                              该访客互动记录（{activeVisitor.actions.length} 条）
                            </h4>
                            <dl className="deep-dive-dialog-list">
                              {activeVisitor.actions.map((act, i) => (
                                <div key={`${act.ts}-${act.kind}-${i}`} className="deep-dive-dialog-row">
                                  <dt>
                                    {formatTime(act.ts)} · {EVENT_LABELS[act.kind] ?? act.kind}
                                  </dt>
                                  <dd>
                                    <span style={{ fontWeight: 600 }}>{act.detail}</span>
                                    <span className="deep-dive-dialog-note">{act.path}</span>
                                  </dd>
                                </div>
                              ))}
                            </dl>
                          </div>
                        ) : null}

                        <h4 style={{ margin: "0 0 8px", fontSize: "13.5px" }}>
                          页面浏览轨迹（{detailPages.length} 页）
                        </h4>
                        <dl className="deep-dive-dialog-list">
                          {detailPages.map((pg, i) => {
                            const label = resolveVisitLabel(pg.path, pg.title, data.appId, workTitleByPath);
                            const url = resolveVisitUrl(pg.path, data.appId);
                            return (
                              <div key={`${pg.ts}-${pg.path}-${i}`} className="deep-dive-dialog-row">
                                <dt>
                                  {formatTime(pg.ts)} · 停留 {formatStay(pg.staySec)}
                                  {typeof pg.scrollPct === "number" ? ` · 滚动 ${pg.scrollPct}%` : ""}
                                </dt>
                                <dd>
                                  <a
                                    href={url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    style={{
                                      fontWeight: 700,
                                      color: "var(--accent)",
                                      textDecoration: "underline",
                                      textUnderlineOffset: "3px",
                                    }}
                                  >
                                    {label} ↗
                                  </a>
                                  <span className="deep-dive-dialog-note">{pg.path}</span>
                                </dd>
                              </div>
                            );
                          })}
                        </dl>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })() : null}
          </section>
        );
      })() : null}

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

          {data.techInsights ? (() => {
            const ti = data.techInsights;
            const proxyPct =
              ti.totalGeoSessions > 0
                ? Math.round((ti.proxySessions / ti.totalGeoSessions) * 100)
                : 0;
            const renderDimBars = (list: DimensionStat[], limit = 8) =>
              list.length ? (
                <FunnelBars
                  total={Math.max(...list.map((d) => d.sessions), 1)}
                  items={list
                    .slice(0, limit)
                    .map((d) => [`${d.name} · ${d.sessions} 会话 (${d.views} PV)`, d.sessions])}
                />
              ) : (
                <p className="muted" style={{ fontSize: "13px", margin: 0 }}>
                  等待新访问上报中
                </p>
              );

            return (
              <section>
                <div
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: "10px",
                  }}
                >
                  <h2 style={{ margin: 0 }}>终端品牌 · 具体型号 · 系统版本 · 宿主与运营商全维画像</h2>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                    <span className="sheet-pill is-warn" title="客户端为东八区/简体中文但 IP 位于境外或云机房">
                      疑似国内挂代理：{ti.proxySessions} 会话 ({proxyPct}%)
                    </span>
                    {typeof ti.avgTtfbMs === "number" ? (
                      <span className="sheet-pill is-good">
                        平均首字节 TTFB：{ti.avgTtfbMs}ms
                        {typeof ti.avgDomMs === "number" ? ` · DOM ${ti.avgDomMs}ms` : ""}
                      </span>
                    ) : null}
                    {ti.themes.map((th) => (
                      <span key={th.name} className="sheet-pill is-info">
                        {th.name}：{th.sessions}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="admin-tech-grid">
                  <div className="admin-tech-card">
                    <h3>设备品牌 / 厂家</h3>
                    {renderDimBars(ti.vendors, 8)}
                  </div>
                  <div className="admin-tech-card">
                    <h3>热门具体机型 Top 8</h3>
                    {renderDimBars(ti.models, 8)}
                  </div>
                  <div className="admin-tech-card">
                    <h3>操作系统 &amp; 版本</h3>
                    {renderDimBars(ti.osList, 8)}
                  </div>
                  <div className="admin-tech-card">
                    <h3>宿主 App &amp; 浏览器内核</h3>
                    {renderDimBars(ti.browsersAndApps, 8)}
                  </div>
                  <div className="admin-tech-card">
                    <h3>网络运营商 &amp; 云机房 (ASN)</h3>
                    {renderDimBars(ti.isps, 8)}
                  </div>
                  <div className="admin-tech-card">
                    <h3>时区分布 · 屏幕规格 &amp; 系统语言</h3>
                    {ti.timezones && ti.timezones.length ? (
                      <div style={{ display: "flex", flexWrap: "wrap", gap: "6px", marginBottom: "10px" }}>
                        {ti.timezones.slice(0, 8).map((tz) => (
                          <span key={tz.name} className="sheet-pill is-good">
                            {tz.name} ({tz.sessions})
                          </span>
                        ))}
                      </div>
                    ) : (
                      <p className="muted" style={{ fontSize: "13px", marginTop: 0 }}>
                        等待客户端时区数据上报（历史记录未采集）
                      </p>
                    )}
                    {ti.screens.length ? (
                      <div style={{ display: "flex", flexWrap: "wrap", gap: "6px", marginBottom: "10px" }}>
                        {ti.screens.slice(0, 8).map((sc) => (
                          <span key={sc.name} className="sheet-pill is-info">
                            {sc.name} ({sc.sessions})
                          </span>
                        ))}
                      </div>
                    ) : null}
                    {ti.languages.length ? (
                      <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                        {ti.languages.map((lg) => (
                          <span key={lg.name} className="sheet-pill">
                            {lg.name} ({lg.sessions})
                          </span>
                        ))}
                      </div>
                    ) : null}
                  </div>
                </div>
              </section>
            );
          })() : null}

          {data.events?.copySnippets && data.events.copySnippets.length > 0 ? (
            <section>
              <h2>读者划词复制金句（被直接复制引用的段落摘要）</h2>
              <div style={{ display: "grid", gap: "10px" }}>
                {data.events.copySnippets.map((item, idx) => {
                  const workTitleByPath = new Map<string, string>();
                  for (const w of data.works ?? []) {
                    if (w.title) {
                      workTitleByPath.set(w.path, w.title);
                      workTitleByPath.set(`/works/${w.workId}`, w.title);
                    }
                  }
                  const label = resolveVisitLabel(item.path, item.title, data.appId, workTitleByPath);
                  const url = resolveVisitUrl(item.path, data.appId);
                  return (
                    <div key={`${item.path}-${idx}`} className="admin-quote-box">
                      <div style={{ fontWeight: 550 }}>「{item.snippet}{item.length > item.snippet.length ? "…" : ""}」</div>
                      <div className="muted" style={{ fontSize: "12px", marginTop: "4px" }}>
                        共 {item.length} 字 · 被复制 {item.count} 次 · 最近 {formatTime(item.ts)} · 来源：
                        <a
                          href={url}
                          target="_blank"
                          rel="noopener noreferrer"
                          style={{ color: "var(--accent)", textDecoration: "underline" }}
                        >
                          {label} ↗
                        </a>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          ) : null}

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

              {data.libraryStats ? (
                <section>
                  <h2>读者互动与邮箱订阅（收藏 · 点赞 · 段落书签）</h2>
                  <div className="admin-cards admin-cards-6" style={{ marginBottom: 14 }}>
                    <div className="admin-card">
                      <span>邮箱订阅（活跃）</span>
                      <strong>{data.libraryStats.activeSubscribers}</strong>
                    </div>
                    <div className="admin-card">
                      <span>累计收藏</span>
                      <strong>{data.libraryStats.totalFavorites}</strong>
                    </div>
                    <div className="admin-card">
                      <span>段落书签</span>
                      <strong>{data.libraryStats.totalBookmarks}</strong>
                    </div>
                    <div className="admin-card">
                      <span>累计喜欢</span>
                      <strong>{data.libraryStats.totalLikes}</strong>
                    </div>
                    <div className="admin-card">
                      <span>累计不喜欢</span>
                      <strong>{data.libraryStats.totalDislikes}</strong>
                    </div>
                  </div>
                  <table className="matrix">
                    <thead>
                      <tr>
                        <th>作品</th>
                        <th>收藏</th>
                        <th>段落书签</th>
                        <th>喜欢</th>
                        <th>不喜欢</th>
                      </tr>
                    </thead>
                    <tbody>
                      {data.libraryStats.topBooks.map((item) => (
                        <tr key={item.bookId}>
                          <td>{item.title || resolveBookTitle(item.bookId)}</td>
                          <td>{item.favorites}</td>
                          <td>{item.bookmarks}</td>
                          <td>{item.likes}</td>
                          <td>{item.dislikes}</td>
                        </tr>
                      ))}
                      {!data.libraryStats.topBooks.length ? (
                        <tr>
                          <td colSpan={5}>暂无互动记录</td>
                        </tr>
                      ) : null}
                    </tbody>
                  </table>

                  {subscribersData ? (
                    <div style={{ marginTop: 20 }}>
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          gap: 12,
                          flexWrap: "wrap",
                          marginBottom: 10,
                        }}
                      >
                        <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
                          <strong>邮箱订阅明细（共 {subscribersData.total}）</strong>
                          {Object.entries(subscribersData.byLocale).map(([loc, cnt]) => (
                            <span
                              key={loc}
                              style={{
                                fontSize: 12,
                                padding: "2px 8px",
                                borderRadius: 999,
                                background: "rgba(30,77,58,0.1)",
                                color: "#1e4d3a",
                              }}
                            >
                              {loc}: {cnt}
                            </span>
                          ))}
                        </div>
                        <a
                          href="/api/analytics/subscribers?format=csv"
                          download
                          className="admin-tab"
                          style={{ textDecoration: "none" }}
                        >
                          导出 CSV ↓
                        </a>
                      </div>
                      <table className="matrix">
                        <thead>
                          <tr>
                            <th>邮箱</th>
                            <th>语种</th>
                            <th>来源专题</th>
                            <th>订阅时间</th>
                          </tr>
                        </thead>
                        <tbody>
                          {subscribersData.subscribers.map((sub) => (
                            <tr key={sub.email}>
                              <td>{sub.email}</td>
                              <td>{sub.locale}</td>
                              <td>{sub.sourceBookTitle || sub.sourceBookId || "大厅"}</td>
                              <td>
                                {sub.createdAt
                                  ? new Date(sub.createdAt).toLocaleString("zh-CN")
                                  : "-"}
                              </td>
                            </tr>
                          ))}
                          {!subscribersData.subscribers.length ? (
                            <tr>
                              <td colSpan={4}>暂无订阅者</td>
                            </tr>
                          ) : null}
                        </tbody>
                      </table>
                    </div>
                  ) : null}
                </section>
              ) : null}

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
            <h2>热门页面明细</h2>
            <div className="sheet-table-scroll">
              <table className="matrix">
                <thead>
                  <tr>
                    <th>作品 / 页面</th>
                    <th>PV</th>
                    <th>平均停留</th>
                  </tr>
                </thead>
                <tbody>
                  {(() => {
                    const workTitleByPath = new Map<string, string>();
                    for (const w of data.works ?? []) {
                      if (w.title) {
                        workTitleByPath.set(w.path, w.title);
                        workTitleByPath.set(`/works/${w.workId}`, w.title);
                      }
                    }
                    return data.topPaths.map((row) => {
                      const label = resolveVisitLabel(row.path, row.title, data.appId, workTitleByPath);
                      const url = resolveVisitUrl(row.path, data.appId);
                      return (
                        <tr key={row.path}>
                          <td>
                            <a
                              href={url}
                              target="_blank"
                              rel="noopener noreferrer"
                              style={{
                                fontWeight: 600,
                                color: "inherit",
                                textDecoration: "underline",
                                textUnderlineOffset: "3px",
                              }}
                              title={`打开页面：${row.path}`}
                            >
                              {label} ↗
                            </a>
                            {label !== row.path ? (
                              <div className="muted" style={{ fontSize: "12px", marginTop: "2px" }}>
                                {row.path}
                              </div>
                            ) : null}
                          </td>
                          <td style={{ whiteSpace: "nowrap" }}>{row.views}</td>
                          <td style={{ whiteSpace: "nowrap" }}>{formatStay(row.avgStaySec)}</td>
                        </tr>
                      );
                    });
                  })()}
                </tbody>
              </table>
            </div>
          </section>
        </>
      ) : null}
    </main>
  );
}
