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
