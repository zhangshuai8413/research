"use client";

import { useEffect, useState } from "react";
import type { Locale } from "@/lib/types";

const LABELS: Record<Locale, string> = {
  zh: "回到顶部",
  en: "Back to top",
  ja: "トップへ戻る",
  ko: "맨 위로",
};

export function BackToTopButton({ locale }: { locale: Locale }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        ticking = false;
        setVisible(window.scrollY > 720);
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;

  const label = LABELS[locale];

  return (
    <button
      type="button"
      className="back-to-top-btn"
      aria-label={label}
      title={label}
      onClick={() => {
        const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
        window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
      }}
    >
      <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true">
        <path
          d="M10 15.5V4.5M5.25 9.25 10 4.5l4.75 4.75"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  );
}
