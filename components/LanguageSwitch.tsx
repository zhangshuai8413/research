"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { ACTIVE_LOCALES, LOCALE_META } from "@/lib/locales";
import type { Locale } from "@/lib/types";

const LOCALE_PREFIX_RE = new RegExp(`^\\/(${ACTIVE_LOCALES.join("|")})(?=\\/|$)`);

function buildLocaleHref(pathname: string, nextLocale: Locale): string {
  if (LOCALE_PREFIX_RE.test(pathname)) {
    return pathname.replace(LOCALE_PREFIX_RE, `/${nextLocale}`);
  }
  return `/${nextLocale}${pathname.startsWith("/") ? pathname : `/${pathname}`}`;
}

export function LanguageSwitch({ locale }: { locale: Locale }) {
  const pathname = usePathname() || `/${locale}`;
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!open) return;
    function handleClickOutside(event: MouseEvent) {
      if (wrapRef.current && !wrapRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    }
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  function choose(nextLocale: Locale) {
    setOpen(false);
    if (nextLocale === locale) return;
    const livePath = typeof window !== "undefined" ? window.location.pathname : pathname;
    const suffix = typeof window !== "undefined" ? `${window.location.search}${window.location.hash}` : "";
    const nextHref = `${buildLocaleHref(livePath, nextLocale)}${suffix}`;
    document.cookie = `locale=${nextLocale}; path=/; max-age=31536000; SameSite=Lax`;
    document.cookie = "lang_chosen=1; path=/; max-age=31536000; SameSite=Lax";
    try {
      localStorage.setItem("lang_chosen", "1");
    } catch {
      // ignore storage errors
    }
    document.documentElement.dataset.langChosen = "1";
    window.location.href = nextHref;
  }

  const normalizedPath = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
  const isHome = normalizedPath === "/" || normalizedPath === `/${locale}`;
  const current = LOCALE_META[locale];

  return (
    <div className={isHome ? "langs-wrap is-home-deferred" : "langs-wrap"} ref={wrapRef}>
      <button
        type="button"
        className={open ? "langs-trigger is-open" : "langs-trigger"}
        aria-expanded={open}
        aria-haspopup="menu"
        aria-label={`Language: ${current.native}`}
        onClick={() => setOpen((prev) => !prev)}
      >
        <svg className="langs-icon" viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
          <ellipse cx="12" cy="12" rx="4.2" ry="9.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
          <path d="M2.8 12h18.4M4.2 8.2h15.6M4.2 15.8h15.6" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
        <span className="langs-current">{current.native}</span>
        <svg className="langs-chevron" viewBox="0 0 16 16" aria-hidden="true">
          <path d="M4.2 6.2 8 10l3.8-3.8" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      {open ? (
        <div className="langs-menu" role="menu" aria-label="Language">
          {ACTIVE_LOCALES.map((code) => {
            const meta = LOCALE_META[code];
            const active = code === locale;
            const href = buildLocaleHref(pathname, code);
            return (
              <a
                key={code}
                href={href}
                role="menuitemradio"
                aria-checked={active}
                className={active ? "langs-option is-active" : "langs-option"}
                onClick={(event) => {
                  event.preventDefault();
                  choose(code);
                }}
              >
                <span className="langs-option-label">
                  <span className="langs-option-native">{meta.native}</span>
                  <span className="langs-option-code">{code.toUpperCase()}</span>
                </span>
                {active ? (
                  <svg className="langs-check" viewBox="0 0 16 16" aria-hidden="true">
                    <path d="M3.5 8.5 6.5 11.5 12.5 4.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                ) : null}
              </a>
            );
          })}
        </div>
      ) : null}
    </div>
  );
}
