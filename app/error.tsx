"use client";

import { useEffect } from "react";

function isChunkLoadError(error: Error & { digest?: string }): boolean {
  const text = `${error?.name ?? ""} ${error?.message ?? ""}`;
  return /ChunkLoadError|Loading chunk|Loading CSS chunk|Failed to fetch dynamically imported module|Importing a module script failed/i.test(
    text,
  );
}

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

  const isEn =
    typeof window !== "undefined" &&
    /^\/(en|ja|ko)(\/|$)/.test(window.location.pathname);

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
          {isEn ? "Page updated or failed to load" : "页面已更新或加载中断"}
        </h1>
        <p
          style={{
            margin: "0 0 22px",
            fontSize: 14,
            lineHeight: 1.65,
            color: "var(--muted, #5f584e)",
          }}
        >
          {isEn
            ? "A new version may have just been deployed, or the connection was interrupted. Reload to get the latest page."
            : "网站可能刚刚发布了新版本，或网络短暂中断。刷新即可加载最新页面。"}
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
            {isEn ? "Reload page" : "刷新页面"}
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
            {isEn ? "Try again" : "重试"}
          </button>
          <a
            href="/zh"
            style={{
              padding: "10px 18px",
              borderRadius: 999,
              border: "1px solid var(--line-strong, #d5ccbd)",
              color: "var(--ink, #1c1917)",
              fontSize: 14,
              textDecoration: "none",
            }}
          >
            {isEn ? "Home" : "回首页"}
          </a>
        </div>
      </div>
    </main>
  );
}
