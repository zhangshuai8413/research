"use client";

import { useEffect, useState } from "react";

const GLOBAL_ERROR_COPY = {
  zh: {
    lang: "zh-Hans",
    title: "页面已更新或加载中断",
    body: "网站可能刚刚发布了新版本，或网络短暂中断。点击下方按钮刷新即可恢复。",
    reload: "刷新页面",
    home: "回首页",
  },
  en: {
    lang: "en",
    title: "Page updated or failed to load",
    body: "A new version may have just been deployed, or the connection was interrupted. Reload to restore.",
    reload: "Reload page",
    home: "Home",
  },
  ja: {
    lang: "ja",
    title: "ページが更新されたか読み込みに失敗しました",
    body: "新しいバージョンが公開されたか、通信が一時的に途切れた可能性があります。下のボタンから再読み込みしてください。",
    reload: "ページを再読み込み",
    home: "ホームへ",
  },
  ko: {
    lang: "ko",
    title: "페이지가 업데이트되었거나 불러오지 못했습니다",
    body: "새 버전이 방금 배포되었거나 네트워크 연결이 잠시 끊겼을 수 있습니다. 아래 버튼으로 새로고침해 주세요.",
    reload: "새로고침",
    home: "홈으로",
  },
} as const;

export default function GlobalError({
  error,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    const text = `${error?.name ?? ""} ${error?.message ?? ""}`;
    if (
      !/ChunkLoadError|Loading chunk|Loading CSS chunk|Failed to fetch dynamically imported module|Importing a module script failed/i.test(
        text,
      )
    ) {
      return;
    }
    try {
      const key = `pl_chunk_reload:${window.location.pathname}`;
      const now = Date.now();
      const prev = Number(sessionStorage.getItem(key) || "0");
      if (!prev || now - prev >= 30000) {
        sessionStorage.setItem(key, String(now));
        window.location.reload();
      }
    } catch {
      // ignore
    }
  }, [error]);

  const [locale, setLocale] = useState<keyof typeof GLOBAL_ERROR_COPY>("zh");

  useEffect(() => {
    const match = window.location.pathname.match(/^\/(zh|en|ja|ko)(?:\/|$)/);
    if (match?.[1]) {
      setLocale(match[1] as keyof typeof GLOBAL_ERROR_COPY);
    }
  }, []);

  const copy = GLOBAL_ERROR_COPY[locale];

  return (
    <html lang={copy.lang}>
      <body
        style={{
          margin: 0,
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#f4f1ea",
          color: "#1c1917",
          fontFamily:
            "-apple-system, BlinkMacSystemFont, 'PingFang SC', 'Hiragino Sans', 'Apple SD Gothic Neo', 'Helvetica Neue', sans-serif",
          padding: 20,
        }}
      >
        <div
          style={{
            maxWidth: 420,
            width: "100%",
            padding: "28px 24px",
            borderRadius: 16,
            background: "#fffdf9",
            border: "1px solid #e3dcd0",
            textAlign: "center",
          }}
        >
          <h1 style={{ margin: "0 0 10px", fontSize: 20 }}>{copy.title}</h1>
          <p
            style={{
              margin: "0 0 22px",
              fontSize: 14,
              lineHeight: 1.65,
              color: "#5f584e",
            }}
          >
            {copy.body}
          </p>
          <div style={{ display: "flex", gap: 10, justifyContent: "center" }}>
            <button
              type="button"
              onClick={() => window.location.reload()}
              style={{
                padding: "10px 20px",
                borderRadius: 999,
                border: "none",
                background: "#1e4d3a",
                color: "#f7f3eb",
                fontSize: 14,
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              {copy.reload}
            </button>
            <a
              href={`/${locale}`}
              style={{
                padding: "10px 20px",
                borderRadius: 999,
                border: "1px solid #d5ccbd",
                color: "#1c1917",
                fontSize: 14,
                textDecoration: "none",
              }}
            >
              {copy.home}
            </a>
          </div>
        </div>
      </body>
    </html>
  );
}
