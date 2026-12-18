"use client";

import { useEffect, useState } from "react";

export function EnvTestBanner({ initialShow }: { initialShow: boolean }) {
  const [show, setShow] = useState(initialShow);
  const [isZh, setIsZh] = useState(true);

  useEffect(() => {
    const host = window.location.hostname.toLowerCase();
    if (host.startsWith("test.")) {
      setShow(true);
    }
    const match = window.location.pathname.match(/^\/(zh|en|ja|ko)(?:\/|$)/);
    setIsZh(!match || match[1] === "zh");
  }, []);

  if (!show) return null;

  return (
    <div className="env-test-banner" role="status">
      {isZh
        ? "测试环境 · 仅用于内部预览（已启用 noindex，请勿对外分享此链接）"
        : "Staging Environment · Internal preview only (noindex enabled)"}
    </div>
  );
}
