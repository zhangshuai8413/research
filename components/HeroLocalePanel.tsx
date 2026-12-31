"use client";

import type { Locale } from "@/lib/types";

interface LocaleStripItem {
  code: Locale;
  label: string;
}

const LOCALE_STRIP_ITEMS: LocaleStripItem[] = [
  { code: "zh", label: "中文" },
  { code: "en", label: "EN" },
  { code: "ja", label: "日本語" },
  { code: "ko", label: "한국어" },
];

export function HeroLocalePanel({
  locale,
  ariaLabel,
}: {
  locale: Locale;
  ariaLabel: string;
}) {
  function handleSwitch(event: React.MouseEvent<HTMLAnchorElement>, nextLocale: Locale) {
    if (nextLocale === locale) {
      event.preventDefault();
      return;
    }
    if (
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }
    event.preventDefault();
    const suffix =
      typeof window !== "undefined" ? `${window.location.search}${window.location.hash}` : "";
    document.cookie = `locale=${nextLocale}; path=/; max-age=31536000; SameSite=Lax`;
    document.cookie = "lang_chosen=1; path=/; max-age=31536000; SameSite=Lax";
    try {
      localStorage.setItem("lang_chosen", "1");
    } catch {
      // ignore storage errors
    }
    document.documentElement.dataset.langChosen = "1";
    window.location.href = `/${nextLocale}${suffix}`;
  }

  return (
    <nav className="hero-lang-strip" aria-label={ariaLabel}>
      <svg className="hero-lang-icon" viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="9.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
        <ellipse cx="12" cy="12" rx="4.2" ry="9.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
        <path
          d="M2.8 12h18.4M4.2 8.2h15.6M4.2 15.8h15.6"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
      <div className="hero-lang-strip-list">
        {LOCALE_STRIP_ITEMS.map((item) => {
          const active = item.code === locale;
          return (
            <a
              key={item.code}
              href={`/${item.code}`}
              lang={item.code}
              aria-current={active ? "page" : undefined}
              className={active ? "hero-lang-chip is-active" : "hero-lang-chip"}
              onClick={(event) => handleSwitch(event, item.code)}
            >
              {item.label}
            </a>
          );
        })}
      </div>
      <svg className="hero-switch-arrow" viewBox="0 0 28 22" fill="none" aria-hidden="true">
        <path
          d="M2 19 C11 18, 19 12, 21 3"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
        />
        <path
          d="M16.2 7.2 L21.2 2.4 L25 8"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </nav>
  );
}
