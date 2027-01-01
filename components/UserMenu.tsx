"use client";

import { useEffect, useRef, useState } from "react";
import {
  downloadBookmarksMarkdown,
  refreshBookInteractions,
  useBookInteractions,
} from "@/lib/book-interactions";
import type { Locale } from "@/lib/types";
import { copyOf } from "@/lib/ui";
import type { PublicUser } from "@/lib/user-auth";

type UserMeResponse = {
  authenticated: boolean;
  user: PublicUser | null;
  guestUuid: string;
  googleEnabled: boolean;
};

function shortUuid(uuid: string): string {
  if (uuid.length <= 13) return uuid;
  return `${uuid.slice(0, 8)}…${uuid.slice(-4)}`;
}

function authErrorMessage(code: string, isZh: boolean): string {
  switch (code) {
    case "google_not_configured":
      return isZh
        ? "服务端尚未配置 GOOGLE_CLIENT_ID / GOOGLE_CLIENT_SECRET"
        : "Google OAuth is not configured on the server yet.";
    case "cancelled":
      return isZh ? "已取消 Google 登录" : "Google sign-in was cancelled.";
    case "invalid_state":
      return isZh ? "登录校验已过期，请重试" : "Sign-in state expired. Please try again.";
    case "google_login_failed":
      return isZh ? "Google 登录失败，请稍后重试" : "Google sign-in failed. Please try again.";
    default:
      return isZh
        ? `Google 登录失败，请稍后重试（${code}）`
        : `Google sign-in failed (${code}). Please try again.`;
  }
}

export function UserMenu({
  locale,
  bookTitles,
}: {
  locale: Locale;
  bookTitles?: Record<string, string>;
}) {
  const isZh = locale === "zh";
  const ui = copyOf(locale);
  const { favorites, history, bookmarks } = useBookInteractions();
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [user, setUser] = useState<PublicUser | null>(null);
  const [guestUuid, setGuestUuid] = useState<string>("");
  const [googleEnabled, setGoogleEnabled] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const loadMeStartedRef = useRef(false);
  const flushLoadMeRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    let active = true;
    loadMeStartedRef.current = false;
    const w = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    let idleId: number | null = null;
    let timerId: number | null = null;

    function cancelScheduled() {
      if (idleId !== null && typeof w.cancelIdleCallback === "function") {
        w.cancelIdleCallback(idleId);
      }
      if (timerId !== null) {
        window.clearTimeout(timerId);
      }
      idleId = null;
      timerId = null;
    }

    async function loadMe() {
      if (loadMeStartedRef.current) return;
      loadMeStartedRef.current = true;
      cancelScheduled();
      try {
        const res = await fetch("/api/user/me", { credentials: "same-origin", cache: "no-store" });
        if (!res.ok) return;
        const data = (await res.json()) as UserMeResponse;
        if (!active) return;
        setUser(data.user ?? null);
        setGuestUuid(data.guestUuid || "");
        setGoogleEnabled(Boolean(data.googleEnabled));
      } catch {
        // ignore transient network errors
      } finally {
        if (active) setLoading(false);
      }
    }

    flushLoadMeRef.current = () => {
      void loadMe();
    };

    if (typeof w.requestIdleCallback === "function") {
      idleId = w.requestIdleCallback(() => {
        void loadMe();
      }, { timeout: 1200 });
    } else {
      timerId = window.setTimeout(() => {
        void loadMe();
      }, 300);
    }

    // Surface OAuth redirect errors if any and clean up the URL
    try {
      const url = new URL(window.location.href);
      const errCode = url.searchParams.get("auth_error");
      if (errCode) {
        setError(authErrorMessage(errCode, isZh));
        setOpen(true);
        void loadMe();
        url.searchParams.delete("auth_error");
        window.history.replaceState({}, "", url.pathname + url.search + url.hash);
      }
    } catch {
      // ignore URL errors
    }

    return () => {
      active = false;
      flushLoadMeRef.current = null;
      cancelScheduled();
    };
  }, [isZh]);

  useEffect(() => {
    if (open && loading) {
      flushLoadMeRef.current?.();
    }
  }, [open, loading]);

  useEffect(() => {
    if (!open) return;
    function handleClickOutside(event: MouseEvent) {
      if (wrapRef.current && !wrapRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    }
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  function startGoogleLogin() {
    if (!googleEnabled) {
      setError(authErrorMessage("google_not_configured", isZh));
      return;
    }
    const returnTo = `${window.location.pathname}${window.location.search}`;
    window.location.href = `/api/user/google/start?returnTo=${encodeURIComponent(returnTo)}`;
  }

  async function handleGuestLogin() {
    setBusy(true);
    setError(null);
    try {
      const res = await fetch("/api/user/guest", {
        method: "POST",
        credentials: "same-origin",
      });
      const data = (await res.json()) as { user?: PublicUser; error?: string };
      if (!res.ok || !data.user) {
        setError(isZh ? "游客登录失败，请稍后重试" : "Guest sign-in failed. Please try again.");
        return;
      }
      setUser(data.user);
      setGuestUuid(data.user.id);
      void refreshBookInteractions();
    } catch {
      setError(isZh ? "网络异常，请稍后重试" : "Network error. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  async function handleLogout() {
    setBusy(true);
    setError(null);
    try {
      await fetch("/api/user/logout", {
        method: "POST",
        credentials: "same-origin",
      });
      setUser(null);
      setOpen(false);
      void refreshBookInteractions();
    } catch {
      setError(isZh ? "退出失败，请重试" : "Sign-out failed. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  async function copyUuid(value: string) {
    if (!value) return;
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore clipboard errors
    }
  }

  const displayName = user
    ? user.isGuest
      ? isZh
        ? "游客"
        : "Guest"
      : user.name || user.email?.split("@")[0] || (isZh ? "已登录" : "Account")
    : isZh
      ? "登录"
      : "Sign in";

  const initial = (user?.name || user?.email || "U").slice(0, 1).toUpperCase();
  const activeUuid = user?.id || guestUuid;

  return (
    <div className="user-menu-wrap" ref={wrapRef}>
      <button
        type="button"
        className={open ? "settings-trigger user-trigger is-open" : "settings-trigger user-trigger"}
        aria-expanded={open}
        aria-haspopup="dialog"
        aria-label={isZh ? "账号与登录" : "Account and sign in"}
        onClick={() => {
          setError(null);
          setOpen((prev) => !prev);
        }}
      >
        {user && !user.isGuest ? (
          user.avatarUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={user.avatarUrl}
              alt=""
              className="user-avatar-img"
              referrerPolicy="no-referrer"
            />
          ) : (
            <span className="user-avatar-fallback" aria-hidden="true">
              {initial}
            </span>
          )
        ) : (
          <svg className="settings-icon" viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="12" cy="8.5" r="3.75" fill="none" stroke="currentColor" strokeWidth="1.8" />
            <path
              d="M5 19.5a7 7 0 0 1 14 0"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          </svg>
        )}
        <span className="user-trigger-label">{loading ? (isZh ? "账号" : "Account") : displayName}</span>
        {user?.isGuest ? <span className="user-guest-dot" aria-hidden="true" /> : null}
      </button>

      {open ? (
        <div
          className="settings-popover user-popover"
          role="dialog"
          aria-label={isZh ? "读者账号" : "Reader account"}
        >
          <div className="settings-head">
            <span className="settings-title">
              {user
                ? user.isGuest
                  ? isZh
                    ? "游客账号"
                    : "Guest Account"
                  : isZh
                    ? "读者账号"
                    : "Reader Account"
                : isZh
                  ? "登录 Alan 手撕财报"
                  : "Sign in to Alan Research"}
            </span>
            <button
              type="button"
              className="settings-close"
              aria-label={isZh ? "关闭" : "Close"}
              onClick={() => setOpen(false)}
            >
              ×
            </button>
          </div>

          <div className="user-popover-body">
            {error ? <div className="user-error-banner">{error}</div> : null}

            <div className="user-shelf-box">
              <div className="user-shelf-head">
                <span className="user-shelf-title">{ui.myShelfHeading}</span>
                {bookmarks.length > 0 ? (
                  <button
                    type="button"
                    className="user-shelf-export"
                    onClick={() => downloadBookmarksMarkdown(bookmarks, bookTitles)}
                  >
                    {ui.bookmarkExportMd}
                  </button>
                ) : null}
              </div>
              <div className="user-shelf-grid">
                <a
                  className="user-shelf-stat"
                  href={`/${locale}?tab=favorites#library-shelves`}
                  onClick={() => setOpen(false)}
                >
                  <strong>{favorites.length}</strong>
                  <span>{ui.filterFavorites}</span>
                </a>
                <a
                  className="user-shelf-stat"
                  href={`/${locale}?tab=bookmarks#library-shelves`}
                  onClick={() => setOpen(false)}
                >
                  <strong>{bookmarks.length}</strong>
                  <span>{ui.filterBookmarks}</span>
                </a>
                <a
                  className="user-shelf-stat"
                  href={`/${locale}?tab=history#library-shelves`}
                  onClick={() => setOpen(false)}
                >
                  <strong>{history.length}</strong>
                  <span>{ui.filterHistory}</span>
                </a>
              </div>
            </div>

            {loading && !user ? (
              <p className="user-hint">
                {isZh ? "正在检查登录状态…" : "Checking account status…"}
              </p>
            ) : !user ? (
              <>
                <p className="user-hint">
                  {isZh
                    ? "支持 Google 邮箱一键登录，或先以游客身份使用（自动分配唯一 UUID，后续可无缝绑定 Google 升级）。"
                    : "Sign in with Google, or continue as a guest with an assigned UUID that can be linked to Google anytime."}
                </p>

                <button
                  type="button"
                  className="user-btn user-btn-google"
                  disabled={busy}
                  onClick={startGoogleLogin}
                >
                  <GoogleIcon />
                  <span>{isZh ? "使用 Google 邮箱登录" : "Continue with Google"}</span>
                </button>

                <button
                  type="button"
                  className="user-btn user-btn-secondary"
                  disabled={busy}
                  onClick={handleGuestLogin}
                >
                  <span>{isZh ? "以游客身份继续" : "Continue as Guest"}</span>
                </button>

                {!googleEnabled ? (
                  <p className="user-config-note">
                    {isZh
                      ? "提示：配置环境变量 GOOGLE_CLIENT_ID 与 GOOGLE_CLIENT_SECRET 后即可启用 Google 登录。"
                      : "Note: Set GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET to enable Google sign-in."}
                  </p>
                ) : null}

                {activeUuid ? (
                  <div className="user-uuid-row">
                    <span className="user-uuid-label">{isZh ? "访客 UUID" : "Visitor UUID"}</span>
                    <button
                      type="button"
                      className="user-uuid-val"
                      title={activeUuid}
                      onClick={() => copyUuid(activeUuid)}
                    >
                      {copied ? (isZh ? "已复制" : "Copied") : shortUuid(activeUuid)}
                    </button>
                  </div>
                ) : null}
              </>
            ) : user.isGuest ? (
              <>
                <div className="user-profile-card">
                  <div className="user-profile-badge is-guest">
                    {isZh ? "游客模式 · 已激活" : "Guest Mode · Active"}
                  </div>
                  <p className="user-hint">
                    {isZh
                      ? "绑定 Google 邮箱后将保留当前 UUID 与全部记录，方便跨设备同步与后续会员权益。"
                      : "Link a Google account to upgrade in place while keeping your current UUID and data."}
                  </p>
                </div>

                <div className="user-uuid-row">
                  <span className="user-uuid-label">UUID</span>
                  <button
                    type="button"
                    className="user-uuid-val"
                    title={user.id}
                    onClick={() => copyUuid(user.id)}
                  >
                    {copied ? (isZh ? "已复制" : "Copied") : shortUuid(user.id)}
                  </button>
                </div>

                <button
                  type="button"
                  className="user-btn user-btn-google"
                  disabled={busy}
                  onClick={startGoogleLogin}
                >
                  <GoogleIcon />
                  <span>{isZh ? "绑定 Google 邮箱升级" : "Link Google Account"}</span>
                </button>

                <button
                  type="button"
                  className="user-btn user-btn-ghost"
                  disabled={busy}
                  onClick={handleLogout}
                >
                  <span>{isZh ? "退出游客状态" : "Sign out"}</span>
                </button>
              </>
            ) : (
              <>
                <div className="user-profile-row">
                  {user.avatarUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={user.avatarUrl}
                      alt=""
                      className="user-profile-avatar"
                      referrerPolicy="no-referrer"
                    />
                  ) : (
                    <span className="user-profile-avatar is-fallback">{initial}</span>
                  )}
                  <div className="user-profile-meta">
                    <div className="user-profile-name">{user.name || displayName}</div>
                    {user.email ? <div className="user-profile-email">{user.email}</div> : null}
                    <div className="user-profile-badge">{isZh ? "免费版 · Free" : "Free Plan"}</div>
                  </div>
                </div>

                <div className="user-uuid-row">
                  <span className="user-uuid-label">UUID</span>
                  <button
                    type="button"
                    className="user-uuid-val"
                    title={user.id}
                    onClick={() => copyUuid(user.id)}
                  >
                    {copied ? (isZh ? "已复制" : "Copied") : shortUuid(user.id)}
                  </button>
                </div>

                <button
                  type="button"
                  className="user-btn user-btn-ghost"
                  disabled={busy}
                  onClick={handleLogout}
                >
                  <span>{isZh ? "退出登录" : "Sign out"}</span>
                </button>
              </>
            )}
          </div>
        </div>
      ) : null}
    </div>
  );
}

function GoogleIcon() {
  return (
    <svg className="user-google-icon" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
      />
      <path
        fill="#34A853"
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
      />
      <path
        fill="#FBBC05"
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
      />
      <path
        fill="#EA4335"
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
      />
    </svg>
  );
}
