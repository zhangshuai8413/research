"use client";

import { useEffect } from "react";
import { ACTIVE_LOCALES, isActiveLocale, matchLocaleTag } from "@/lib/locales";
import type { Locale } from "@/lib/types";

const LOCALE_PREFIX_RE = new RegExp(`^\\/(${ACTIVE_LOCALES.join("|")})(?=\\/|$)`);
const CHECKED_COOKIE = "locale_client_checked";

function readCookie(name: string): string {
  const prefix = `${name}=`;
  for (const part of document.cookie.split(";")) {
    const trimmed = part.trim();
    if (trimmed.startsWith(prefix)) {
      const raw = trimmed.slice(prefix.length);
      try {
        return decodeURIComponent(raw);
      } catch {
        return raw;
      }
    }
  }
  return "";
}

/**
 * Safety net for in-app browsers (e.g. X / WeChat WebViews) that strip or mask
 * HTTP Accept-Language headers: checks the device's real navigator.languages once
 * when no manual locale cookie or Accept-Language auto-match has been recorded.
 */
const HTML_LANG_MAP: Record<Locale, string> = {
  zh: "zh-Hans",
  en: "en",
  ja: "ja",
  ko: "ko",
};

export function LocaleAutoDetect({ locale }: { locale: Locale }) {
  useEffect(() => {
    const targetLang = HTML_LANG_MAP[locale] ?? "zh-Hans";
    if (document.documentElement.lang !== targetLang) {
      document.documentElement.lang = targetLang;
    }
  }, [locale]);

  useEffect(() => {
    const saved = readCookie("locale");
    if (isActiveLocale(saved)) return;
    if (readCookie("locale_auto") === "header") return;
    if (readCookie(CHECKED_COOKIE) === "1") return;

    document.cookie = `${CHECKED_COOKIE}=1; path=/; max-age=2592000; SameSite=Lax`;

    const candidates =
      Array.isArray(navigator.languages) && navigator.languages.length > 0
        ? navigator.languages
        : navigator.language
          ? [navigator.language]
          : [];

    let detected: Locale | null = null;
    for (const tag of candidates) {
      const matched = matchLocaleTag(tag);
      if (matched) {
        detected = matched;
        break;
      }
    }

    if (!detected || detected === locale) return;

    document.cookie = `locale_auto=header; path=/; max-age=2592000; SameSite=Lax`;
    const pathname = window.location.pathname;
    const nextPath = LOCALE_PREFIX_RE.test(pathname)
      ? pathname.replace(LOCALE_PREFIX_RE, `/${detected}`)
      : `/${detected}${pathname.startsWith("/") ? pathname : `/${pathname}`}`;
    const suffix = `${window.location.search}${window.location.hash}`;
    window.location.replace(`${nextPath}${suffix}`);
  }, [locale]);

  return null;
}
