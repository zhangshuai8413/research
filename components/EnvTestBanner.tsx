"use client";

import { useEffect, useState } from "react";
import type { Locale } from "@/lib/types";

const BANNER_COPY: Record<Locale, string> = {
  zh: "测试环境 · 仅用于内部预览（已启用 noindex，请勿对外分享此链接）",
  en: "Staging Environment · Internal preview only (noindex enabled)",
  ja: "テスト環境 · 内部プレビュー専用（noindex 有効・外部共有禁止）",
  ko: "테스트 환경 · 내부 미리보기 전용 (noindex 활성화 · 외부 공유 금지)",
};

export function EnvTestBanner({ initialShow }: { initialShow: boolean }) {
  const [show, setShow] = useState(initialShow);
  const [locale, setLocale] = useState<Locale>("zh");

  useEffect(() => {
    const host = window.location.hostname.toLowerCase();
    if (host.startsWith("test.")) {
      setShow(true);
    }
    const match = window.location.pathname.match(/^\/(zh|en|ja|ko)(?:\/|$)/);
    setLocale((match?.[1] as Locale | undefined) ?? "zh");
  }, []);

  if (!show) return null;

  return (
    <div className="env-test-banner" role="status">
      {BANNER_COPY[locale]}
    </div>
  );
}
