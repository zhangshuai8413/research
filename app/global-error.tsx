"use client";

import { useEffect } from "react";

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

  return (
    <html lang="zh">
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
            "-apple-system, BlinkMacSystemFont, 'PingFang SC', 'Helvetica Neue', sans-serif",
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
          <h1 style={{ margin: "0 0 10px", fontSize: 20 }}>
            页面已更新或加载中断
          </h1>
          <p
            style={{
              margin: "0 0 22px",
              fontSize: 14,
              lineHeight: 1.65,
              color: "#5f584e",
            }}
          >
            网站可能刚刚发布了新版本，或网络短暂中断。点击下方按钮刷新即可恢复。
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
              刷新页面
            </button>
            <a
              href="/zh"
              style={{
                padding: "10px 20px",
                borderRadius: 999,
                border: "1px solid #d5ccbd",
                color: "#1c1917",
                fontSize: 14,
                textDecoration: "none",
              }}
            >
              回首页
            </a>
          </div>
        </div>
      </body>
    </html>
  );
}
