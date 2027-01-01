"use client";

import { useEffect, useState } from "react";
import type { Locale } from "@/lib/types";

const NOT_FOUND_COPY: Record<
  Locale,
  {
    code: string;
    title: string;
    body: string;
    home: string;
    compare: string;
    updates: string;
  }
> = {
  zh: {
    code: "404 · 页面未找到",
    title: "没有找到这一页",
    body: "链接可能已失效，或该专题章节尚未上线。你可以先回到书架大厅，或试试公司横向对比。",
    home: "回到大厅",
    compare: "公司横向对比",
    updates: "最近更新",
  },
  en: {
    code: "404 · NOT FOUND",
    title: "Page not found",
    body: "This link may have moved or the chapter isn't published yet. Head back to the library or compare companies side by side.",
    home: "Back to library",
    compare: "Peer Compare",
    updates: "Updates",
  },
  ja: {
    code: "404 · ページが見つかりません",
    title: "お探しのページが見つかりません",
    body: "URL が変更されたか、まだ公開されていない可能性があります。本棚へ戻るか、企業比較ページをご覧ください。",
    home: "本棚へ戻る",
    compare: "企業比較",
    updates: "更新履歴",
  },
  ko: {
    code: "404 · 페이지를 찾을 수 없음",
    title: "요청하신 페이지를 찾을 수 없습니다",
    body: "주소가 변경되었거나 아직 공개되지 않은 챕터일 수 있습니다. 서가로 돌아가거나 기업 비교 기능을 이용해 보세요.",
    home: "서가로 돌아가기",
    compare: "기업 비교",
    updates: "업데이트 내역",
  },
};

export default function NotFound() {
  const [locale, setLocale] = useState<Locale>("zh");

  useEffect(() => {
    const match = window.location.pathname.match(/^\/(zh|en|ja|ko)(?:\/|$)/);
    if (match?.[1]) {
      setLocale(match[1] as Locale);
    }
  }, []);

  const copy = NOT_FOUND_COPY[locale];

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
          maxWidth: 460,
          width: "100%",
          padding: "32px 28px",
          borderRadius: 16,
          background: "var(--paper, #ffffff)",
          border: "1px solid var(--line, #dce2df)",
          textAlign: "center",
        }}
      >
        <div
          style={{
            fontSize: 12,
            fontWeight: 600,
            letterSpacing: "0.08em",
            color: "var(--accent, #0f6349)",
            marginBottom: 10,
          }}
        >
          {copy.code}
        </div>
        <h1 style={{ margin: "0 0 10px", fontSize: 22, color: "var(--ink, #111615)" }}>
          {copy.title}
        </h1>
        <p style={{ margin: "0 0 24px", fontSize: 14, lineHeight: 1.65, color: "var(--muted, #5f584e)" }}>
          {copy.body}
        </p>
        <div style={{ display: "flex", gap: 10, justifyContent: "center", flexWrap: "wrap" }}>
          <a
            href={`/${locale}`}
            style={{
              padding: "10px 18px",
              borderRadius: 999,
              background: "var(--accent, #0f6349)",
              color: "var(--on-accent, #ffffff)",
              fontSize: 14,
              fontWeight: 600,
              textDecoration: "none",
            }}
          >
            {copy.home}
          </a>
          <a
            href={`/${locale}/compare`}
            style={{
              padding: "10px 16px",
              borderRadius: 999,
              border: "1px solid var(--line, #dce2df)",
              color: "var(--ink, #111615)",
              fontSize: 14,
              textDecoration: "none",
            }}
          >
            {copy.compare}
          </a>
          <a
            href={`/${locale}/updates`}
            style={{
              padding: "10px 16px",
              borderRadius: 999,
              border: "1px solid var(--line, #dce2df)",
              color: "var(--ink, #111615)",
              fontSize: 14,
              textDecoration: "none",
            }}
          >
            {copy.updates}
          </a>
        </div>
      </div>
    </main>
  );
}
