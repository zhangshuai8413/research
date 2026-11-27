"use client";

import { useEffect, useState } from "react";
import type { Locale } from "@/lib/types";

const STORAGE_KEY = "research-text-size";

export function FontSizeToggle({ locale }: { locale: Locale }) {
  const [large, setLarge] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === "large") {
        setLarge(true);
        document.documentElement.dataset.textSize = "large";
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  function toggle() {
    const next = !large;
    setLarge(next);
    if (next) {
      document.documentElement.dataset.textSize = "large";
    } else {
      delete document.documentElement.dataset.textSize;
    }
    try {
      window.localStorage.setItem(STORAGE_KEY, next ? "large" : "normal");
    } catch {
      // ignore storage errors
    }
  }

  const label =
    locale === "zh"
      ? large
        ? "标准字"
        : "大字版"
      : large
        ? "Normal text"
        : "Large text";

  return (
    <button
      type="button"
      className={large ? "font-toggle is-active" : "font-toggle"}
      aria-pressed={large}
      onClick={toggle}
    >
      {label}
    </button>
  );
}
