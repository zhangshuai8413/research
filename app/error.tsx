"use client";

import { useEffect, useState } from "react";

function isChunkLoadError(error: Error & { digest?: string }): boolean {
  const text = `${error?.name ?? ""} ${error?.message ?? ""}`;
  return /ChunkLoadError|Loading chunk|Loading CSS chunk|Failed to fetch dynamically imported module|Importing a module script failed/i.test(
    text,
  );
}

const ERROR_COPY = {
  zh: {
    title: "页面已更新或加载中断",
    body: "网站可能刚刚发布了新版本，或网络短暂中断。刷新即可加载最新页面。",
    reload: "刷新页面",
    retry: "重试",
    home: "回首页",
  },
  en: {
    title: "Page updated or failed to load",
    body: "A new version may have just been deployed, or the connection was interrupted. Reload to get the latest page.",
    reload: "Reload page",
    retry: "Try again",
    home: "Home",
  },
  ja: {
    title: "ページが更新されたか読み込みに失敗しました",
    body: "新しいバージョンが公開されたか、通信が一時的に途切れた可能性があります。再読み込みしてください。",
    reload: "ページを再読み込み",
    retry: "再試行",
    home: "ホームへ",
  },
  ko: {
    title: "페이지가 업데이트되었거나 불러오지 못했습니다",
    body: "새 버전이 방금 배포되었거나 네트워크 연결이 잠시 끊겼을 수 있습니다. 새로고침하면 최신 페이지를 불러옵니다.",
    reload: "새로고침",
    retry: "다시 시도",
    home: "홈으로",
  },
} as const;

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    if (!isChunkLoadError(error)) return;
    try {
      const key = `pl_chunk_reload:${window.location.pathname}`;
      const now = Date.now();
      const prev = Number(sessionStorage.getItem(key) || "0");
      if (!prev || now - prev >= 30000) {
        sessionStorage.setItem(key, String(now));
        window.location.reload();
      }
    } catch {
      // ignore storage errors
    }
  }, [error]);

  const [locale, setLocale] = useState<keyof typeof ERROR_COPY>("zh");

  useEffect(() => {
    const match = window.location.pathname.match(/^\/(zh|en|ja|ko)(?:\/|$)/);
    if (match?.[1]) {
      setLocale(match[1] as keyof typeof ERROR_COPY);
    }
  }, []);

  const copy = ERROR_COPY[locale];

  return (
    <main
      style={{
        minHeight: "65vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "32px 20px",
      }}
    >
      <div
        style={{
          maxWidth: 440,
          width: "100%",
          padding: "28px 24px",
          borderRadius: 16,
          background: "var(--surface, #fffdf9)",
          border: "1px solid var(--line, #e3dcd0)",
          textAlign: "center",
        }}
      >
        <h1
          style={{
            margin: "0 0 10px",
            fontSize: 20,
            color: "var(--ink, #1c1917)",
          }}
        >
          {copy.title}
        </h1>
        <p
          style={{
            margin: "0 0 22px",
            fontSize: 14,
            lineHeight: 1.65,
            color: "var(--muted, #5f584e)",
          }}
        >
          {copy.body}
        </p>
        <div
          style={{
            display: "flex",
            gap: 10,
            justifyContent: "center",
            flexWrap: "wrap",
          }}
        >
          <button
            type="button"
            onClick={() => window.location.reload()}
            style={{
              padding: "10px 18px",
              borderRadius: 999,
              border: "none",
              background: "var(--accent, #1e4d3a)",
              color: "var(--on-accent, #f7f3eb)",
              fontSize: 14,
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            {copy.reload}
          </button>
          <button
            type="button"
            onClick={() => reset()}
            style={{
              padding: "10px 18px",
              borderRadius: 999,
              border: "1px solid var(--line-strong, #d5ccbd)",
              background: "transparent",
              color: "var(--ink, #1c1917)",
              fontSize: 14,
              cursor: "pointer",
            }}
          >
            {copy.retry}
          </button>
          <a
            href={`/${locale}`}
            style={{
              padding: "10px 18px",
              borderRadius: 999,
              border: "1px solid var(--line-strong, #d5ccbd)",
              color: "var(--ink, #1c1917)",
              fontSize: 14,
              textDecoration: "none",
            }}
          >
            {copy.home}
          </a>
        </div>
      </div>
    </main>
  );
}
