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

type UserMenuCopy = {
  errNotConfigured: string;
  errCancelled: string;
  errInvalidState: string;
  errGoogleFailed: string;
  errGoogleFailedCode: (code: string) => string;
  errGuestFailed: string;
  errNetwork: string;
  errSignOutFailed: string;
  guest: string;
  signedInFallback: string;
  signIn: string;
  triggerAria: string;
  accountLoading: string;
  popoverAria: string;
  guestAccountTitle: string;
  readerAccountTitle: string;
  signInTitle: string;
  closeAria: string;
  checkingStatus: string;
  signInHint: string;
  continueGoogle: string;
  continueGuest: string;
  googleConfigNote: string;
  visitorUuid: string;
  copied: string;
  guestModeActive: string;
  guestUpgradeHint: string;
  linkGoogle: string;
  signOutGuest: string;
  freePlan: string;
  signOut: string;
};

const USER_MENU_COPY: Record<Locale, UserMenuCopy> = {
  zh: {
    errNotConfigured: "服务端尚未配置 GOOGLE_CLIENT_ID / GOOGLE_CLIENT_SECRET",
    errCancelled: "已取消 Google 登录",
    errInvalidState: "登录校验已过期，请重试",
    errGoogleFailed: "Google 登录失败，请稍后重试",
    errGoogleFailedCode: (code) => `Google 登录失败，请稍后重试（${code}）`,
    errGuestFailed: "游客登录失败，请稍后重试",
    errNetwork: "网络异常，请稍后重试",
    errSignOutFailed: "退出失败，请重试",
    guest: "游客",
    signedInFallback: "已登录",
    signIn: "登录",
    triggerAria: "账号与登录",
    accountLoading: "账号",
    popoverAria: "读者账号",
    guestAccountTitle: "游客账号",
    readerAccountTitle: "读者账号",
    signInTitle: "登录 Alan 手撕财报",
    closeAria: "关闭",
    checkingStatus: "正在检查登录状态…",
    signInHint:
      "支持 Google 邮箱一键登录，或先以游客身份使用（自动分配唯一 UUID，后续可无缝绑定 Google 升级）。",
    continueGoogle: "使用 Google 邮箱登录",
    continueGuest: "以游客身份继续",
    googleConfigNote:
      "提示：配置环境变量 GOOGLE_CLIENT_ID 与 GOOGLE_CLIENT_SECRET 后即可启用 Google 登录。",
    visitorUuid: "访客 UUID",
    copied: "已复制",
    guestModeActive: "游客模式 · 已激活",
    guestUpgradeHint:
      "绑定 Google 邮箱后将保留当前 UUID 与全部记录，方便跨设备同步与后续会员权益。",
    linkGoogle: "绑定 Google 邮箱升级",
    signOutGuest: "退出游客状态",
    freePlan: "免费版 · Free",
    signOut: "退出登录",
  },
  en: {
    errNotConfigured: "Google OAuth is not configured on the server yet.",
    errCancelled: "Google sign-in was cancelled.",
    errInvalidState: "Sign-in state expired. Please try again.",
    errGoogleFailed: "Google sign-in failed. Please try again.",
    errGoogleFailedCode: (code) => `Google sign-in failed (${code}). Please try again.`,
    errGuestFailed: "Guest sign-in failed. Please try again.",
    errNetwork: "Network error. Please try again.",
    errSignOutFailed: "Sign-out failed. Please try again.",
    guest: "Guest",
    signedInFallback: "Account",
    signIn: "Sign in",
    triggerAria: "Account and sign in",
    accountLoading: "Account",
    popoverAria: "Reader account",
    guestAccountTitle: "Guest Account",
    readerAccountTitle: "Reader Account",
    signInTitle: "Sign in to Alan Research",
    closeAria: "Close",
    checkingStatus: "Checking account status…",
    signInHint:
      "Sign in with Google, or continue as a guest with an assigned UUID that can be linked to Google anytime.",
    continueGoogle: "Continue with Google",
    continueGuest: "Continue as Guest",
    googleConfigNote:
      "Note: Set GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET to enable Google sign-in.",
    visitorUuid: "Visitor UUID",
    copied: "Copied",
    guestModeActive: "Guest Mode · Active",
    guestUpgradeHint:
      "Link a Google account to upgrade in place while keeping your current UUID and data.",
    linkGoogle: "Link Google Account",
    signOutGuest: "Sign out",
    freePlan: "Free Plan",
    signOut: "Sign out",
  },
  ja: {
    errNotConfigured: "サーバー側で Google OAuth がまだ設定されていません。",
    errCancelled: "Google ログインがキャンセルされました。",
    errInvalidState: "ログイン認証の有効期限が切れました。もう一度お試しください。",
    errGoogleFailed: "Google ログインに失敗しました。しばらくしてからお試しください。",
    errGoogleFailedCode: (code) => `Google ログインに失敗しました（${code}）。もう一度お試しください。`,
    errGuestFailed: "ゲストログインに失敗しました。もう一度お試しください。",
    errNetwork: "ネットワークエラーが発生しました。もう一度お試しください。",
    errSignOutFailed: "ログアウトに失敗しました。もう一度お試しください。",
    guest: "ゲスト",
    signedInFallback: "アカウント",
    signIn: "ログイン",
    triggerAria: "アカウントとログイン",
    accountLoading: "アカウント",
    popoverAria: "読者アカウント",
    guestAccountTitle: "ゲストアカウント",
    readerAccountTitle: "読者アカウント",
    signInTitle: "Alan Research にログイン",
    closeAria: "閉じる",
    checkingStatus: "ログイン状態を確認中…",
    signInHint:
      "Google アカウントでワンクリックログイン、またはゲストとして利用できます（固有の UUID が発行され、後から Google 連携で引き継げます）。",
    continueGoogle: "Google でログイン",
    continueGuest: "ゲストとして続ける",
    googleConfigNote:
      "注：環境変数 GOOGLE_CLIENT_ID と GOOGLE_CLIENT_SECRET を設定すると Google ログインが有効になります。",
    visitorUuid: "ゲスト UUID",
    copied: "コピー済",
    guestModeActive: "ゲストモード · 有効",
    guestUpgradeHint:
      "Google アカウントを連携すると、現在の UUID とブックマーク・履歴をそのまま引き継げます。",
    linkGoogle: "Google アカウントを連携",
    signOutGuest: "ゲストを終了",
    freePlan: "無料プラン",
    signOut: "ログアウト",
  },
  ko: {
    errNotConfigured: "서버에 Google OAuth가 아직 설정되지 않았습니다.",
    errCancelled: "Google 로그인이 취소되었습니다.",
    errInvalidState: "로그인 인증이 만료되었습니다. 다시 시도해 주세요.",
    errGoogleFailed: "Google 로그인에 실패했습니다. 잠시 후 다시 시도해 주세요.",
    errGoogleFailedCode: (code) => `Google 로그인에 실패했습니다 (${code}). 다시 시도해 주세요.`,
    errGuestFailed: "게스트 로그인에 실패했습니다. 다시 시도해 주세요.",
    errNetwork: "네트워크 오류가 발생했습니다. 다시 시도해 주세요.",
    errSignOutFailed: "로그아웃에 실패했습니다. 다시 시도해 주세요.",
    guest: "게스트",
    signedInFallback: "계정",
    signIn: "로그인",
    triggerAria: "계정 및 로그인",
    accountLoading: "계정",
    popoverAria: "독자 계정",
    guestAccountTitle: "게스트 계정",
    readerAccountTitle: "독자 계정",
    signInTitle: "Alan Research 로그인",
    closeAria: "닫기",
    checkingStatus: "로그인 상태 확인 중…",
    signInHint:
      "Google 계정으로 간편 로그인하거나 게스트로 바로 이용할 수 있습니다(고유 UUID가 부여되며 나중에 Google 계정을 연동해 기록을 그대로 유지할 수 있습니다).",
    continueGoogle: "Google 계정으로 계속",
    continueGuest: "게스트로 계속하기",
    googleConfigNote:
      "참고: 환경 변수 GOOGLE_CLIENT_ID 및 GOOGLE_CLIENT_SECRET을 설정하면 Google 로그인이 활성화됩니다.",
    visitorUuid: "방문자 UUID",
    copied: "복사됨",
    guestModeActive: "게스트 모드 · 활성화됨",
    guestUpgradeHint:
      "Google 계정을 연동하면 현재 UUID와 저장된 북마크·기록을 그대로 유지하며 기기 간 동기화할 수 있습니다.",
    linkGoogle: "Google 계정 연동",
    signOutGuest: "게스트 종료",
    freePlan: "무료 플랜",
    signOut: "로그아웃",
  },
};

function authErrorMessage(code: string, copy: UserMenuCopy): string {
  switch (code) {
    case "google_not_configured":
      return copy.errNotConfigured;
    case "cancelled":
      return copy.errCancelled;
    case "invalid_state":
      return copy.errInvalidState;
    case "google_login_failed":
      return copy.errGoogleFailed;
    default:
      return copy.errGoogleFailedCode(code);
  }
}

export function UserMenu({
  locale,
  bookTitles,
}: {
  locale: Locale;
  bookTitles?: Record<string, string>;
}) {
  const copy = USER_MENU_COPY[locale];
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
        setError(authErrorMessage(errCode, copy));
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
  }, [copy]);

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
      setError(authErrorMessage("google_not_configured", copy));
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
        setError(copy.errGuestFailed);
        return;
      }
      setUser(data.user);
      setGuestUuid(data.user.id);
      void refreshBookInteractions();
    } catch {
      setError(copy.errNetwork);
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
      setError(copy.errSignOutFailed);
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
      ? copy.guest
      : user.name || user.email?.split("@")[0] || copy.signedInFallback
    : copy.signIn;

  const initial = (user?.name || user?.email || "U").slice(0, 1).toUpperCase();
  const activeUuid = user?.id || guestUuid;

  return (
    <div className="user-menu-wrap" ref={wrapRef}>
      <button
        type="button"
        className={open ? "settings-trigger user-trigger is-open" : "settings-trigger user-trigger"}
        aria-expanded={open}
        aria-haspopup="dialog"
        aria-label={copy.triggerAria}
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
        <span className="user-trigger-label">{loading ? copy.accountLoading : displayName}</span>
        {user?.isGuest ? <span className="user-guest-dot" aria-hidden="true" /> : null}
      </button>

      {open ? (
        <div
          className="settings-popover user-popover"
          role="dialog"
          aria-label={copy.popoverAria}
        >
          <div className="settings-head">
            <span className="settings-title">
              {user
                ? user.isGuest
                  ? copy.guestAccountTitle
                  : copy.readerAccountTitle
                : copy.signInTitle}
            </span>
            <button
              type="button"
              className="settings-close"
              aria-label={copy.closeAria}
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
              <p className="user-hint">{copy.checkingStatus}</p>
            ) : !user ? (
              <>
                <p className="user-hint">{copy.signInHint}</p>

                <button
                  type="button"
                  className="user-btn user-btn-google"
                  disabled={busy}
                  onClick={startGoogleLogin}
                >
                  <GoogleIcon />
                  <span>{copy.continueGoogle}</span>
                </button>

                <button
                  type="button"
                  className="user-btn user-btn-secondary"
                  disabled={busy}
                  onClick={handleGuestLogin}
                >
                  <span>{copy.continueGuest}</span>
                </button>

                {!googleEnabled ? (
                  <p className="user-config-note">{copy.googleConfigNote}</p>
                ) : null}

                {activeUuid ? (
                  <div className="user-uuid-row">
                    <span className="user-uuid-label">{copy.visitorUuid}</span>
                    <button
                      type="button"
                      className="user-uuid-val"
                      title={activeUuid}
                      onClick={() => copyUuid(activeUuid)}
                    >
                      {copied ? copy.copied : shortUuid(activeUuid)}
                    </button>
                  </div>
                ) : null}
              </>
            ) : user.isGuest ? (
              <>
                <div className="user-profile-card">
                  <div className="user-profile-badge is-guest">{copy.guestModeActive}</div>
                  <p className="user-hint">{copy.guestUpgradeHint}</p>
                </div>

                <div className="user-uuid-row">
                  <span className="user-uuid-label">UUID</span>
                  <button
                    type="button"
                    className="user-uuid-val"
                    title={user.id}
                    onClick={() => copyUuid(user.id)}
                  >
                    {copied ? copy.copied : shortUuid(user.id)}
                  </button>
                </div>

                <button
                  type="button"
                  className="user-btn user-btn-google"
                  disabled={busy}
                  onClick={startGoogleLogin}
                >
                  <GoogleIcon />
                  <span>{copy.linkGoogle}</span>
                </button>

                <button
                  type="button"
                  className="user-btn user-btn-ghost"
                  disabled={busy}
                  onClick={handleLogout}
                >
                  <span>{copy.signOutGuest}</span>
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
                    <div className="user-profile-badge">{copy.freePlan}</div>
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
                    {copied ? copy.copied : shortUuid(user.id)}
                  </button>
                </div>

                <button
                  type="button"
                  className="user-btn user-btn-ghost"
                  disabled={busy}
                  onClick={handleLogout}
                >
                  <span>{copy.signOut}</span>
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
