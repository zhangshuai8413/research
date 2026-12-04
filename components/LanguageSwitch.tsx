"use client";

import { usePathname } from "next/navigation";

export function LanguageSwitch({ locale }: { locale: "zh" | "en" }) {
  const pathname = usePathname() || `/${locale}`;
  const zhHref = pathname.replace(/^\/(zh|en)(?=\/|$)/, "/zh");
  const enHref = pathname.replace(/^\/(zh|en)(?=\/|$)/, "/en");

  function choose(nextLocale: "zh" | "en") {
    const livePath = typeof window !== "undefined" ? window.location.pathname : pathname;
    const nextHref = livePath.replace(/^\/(zh|en)(?=\/|$)/, `/${nextLocale}`);
    document.cookie = `locale=${nextLocale}; path=/; max-age=31536000`;
    window.location.href = nextHref;
  }

  return (
    <nav className="langs" aria-label="Language">
      <span className="langs-icon-wrap" aria-hidden="true">
        <svg className="langs-icon" viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="9.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
          <ellipse cx="12" cy="12" rx="4.2" ry="9.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
          <path d="M2.8 12h18.4M4.2 8.2h15.6M4.2 15.8h15.6" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      </span>
      <a
        aria-current={locale === "zh" ? "page" : undefined}
        href={zhHref}
        onClick={(event) => {
          event.preventDefault();
          choose("zh");
        }}
      >
        中文
      </a>
      <a
        aria-current={locale === "en" ? "page" : undefined}
        href={enHref}
        onClick={(event) => {
          event.preventDefault();
          choose("en");
        }}
      >
        English
      </a>
    </nav>
  );
}
