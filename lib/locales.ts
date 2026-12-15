import type { Locale } from "./types";

/**
 * 多语言配置清单。
 *
 * 当前启用 ACTIVE_LOCALES（zh / en / ja / ko），顶栏采用下拉菜单切换。
 * 书籍与章节若尚未完成 ja / ko 翻译，渲染层会自动按 fallbackOrder 优雅回退
 * （ja / ko → en → zh），不会出现空白页或 404。
 */
export const ACTIVE_LOCALES = ["zh", "en", "ja", "ko"] as const;

export const PLANNED_LOCALES = ["fr", "de", "es", "ar"] as const;

export const ALL_LOCALES = [...ACTIVE_LOCALES, ...PLANNED_LOCALES] as const;

export type PlannedLocale = (typeof PLANNED_LOCALES)[number];

export type LocaleMeta = {
  code: string;
  /** Label in the language itself */
  native: string;
  /** Short English name for accessibility */
  english: string;
  dir: "ltr" | "rtl";
  /** Accept-Language prefixes, strongest first */
  accept: string[];
};

export const LOCALE_META: Record<(typeof ALL_LOCALES)[number], LocaleMeta> = {
  zh: { code: "zh", native: "中文", english: "Chinese", dir: "ltr", accept: ["zh"] },
  en: { code: "en", native: "English", english: "English", dir: "ltr", accept: ["en"] },
  ja: { code: "ja", native: "日本語", english: "Japanese", dir: "ltr", accept: ["ja"] },
  ko: { code: "ko", native: "한국어", english: "Korean", dir: "ltr", accept: ["ko"] },
  fr: { code: "fr", native: "Français", english: "French", dir: "ltr", accept: ["fr"] },
  de: { code: "de", native: "Deutsch", english: "German", dir: "ltr", accept: ["de"] },
  es: { code: "es", native: "Español", english: "Spanish", dir: "ltr", accept: ["es"] },
  ar: { code: "ar", native: "العربية", english: "Arabic", dir: "rtl", accept: ["ar"] },
};

export function isActiveLocale(value: string): value is Locale {
  return (ACTIVE_LOCALES as readonly string[]).includes(value);
}

export function localeMeta(code: (typeof ALL_LOCALES)[number]): LocaleMeta {
  return LOCALE_META[code];
}

export function localeFallbackOrder(locale: Locale): readonly Locale[] {
  if (locale === "zh") return ["zh", "en"];
  if (locale === "en") return ["en", "zh"];
  return [locale, "en", "zh"];
}

const COUNTRY_TO_LOCALE: Record<string, Locale> = {
  CN: "zh",
  TW: "zh",
  HK: "zh",
  MO: "zh",
  JP: "ja",
  KR: "ko",
  US: "en",
  GB: "en",
  CA: "en",
  AU: "en",
  NZ: "en",
  IE: "en",
  SG: "en",
};

export function matchLocaleTag(tag: string): Locale | null {
  const normalized = tag.trim().toLowerCase();
  if (!normalized || normalized === "*") return null;
  for (const code of ACTIVE_LOCALES) {
    if (LOCALE_META[code].accept.some((prefix) => normalized === prefix || normalized.startsWith(`${prefix}-`))) {
      return code;
    }
  }
  return null;
}

export function parseAcceptLanguage(header: string): Locale | null {
  if (!header) return null;
  const entries = header
    .split(",")
    .map((part, order) => {
      const [rawTag, ...params] = part.trim().split(";");
      const tag = (rawTag ?? "").trim();
      let q = 1;
      for (const param of params) {
        const [k, v] = param.trim().split("=");
        if (k?.trim().toLowerCase() === "q" && v !== undefined) {
          const parsed = Number.parseFloat(v.trim());
          if (!Number.isNaN(parsed)) q = parsed;
        }
      }
      return { tag, q, order };
    })
    .filter((entry) => entry.tag && entry.q > 0)
    .sort((a, b) => (b.q !== a.q ? b.q - a.q : a.order - b.order));

  for (const entry of entries) {
    const matched = matchLocaleTag(entry.tag);
    if (matched) return matched;
  }
  return null;
}

export function detectLocaleFromCountry(country: string | null | undefined): Locale | null {
  if (!country) return null;
  const code = country.trim().toUpperCase();
  return COUNTRY_TO_LOCALE[code] ?? null;
}

export function detectLocaleFromAcceptLanguage(header: string): Locale {
  return parseAcceptLanguage(header) ?? "en";
}

export function detectPreferredLocale({
  acceptLanguage,
  country,
}: {
  acceptLanguage?: string | null;
  country?: string | null;
}): { locale: Locale; source: "accept-language" | "country" | "default" } {
  const fromHeader = parseAcceptLanguage(acceptLanguage ?? "");
  if (fromHeader) {
    return { locale: fromHeader, source: "accept-language" };
  }
  const fromCountry = detectLocaleFromCountry(country);
  if (fromCountry) {
    return { locale: fromCountry, source: "country" };
  }
  return { locale: "en", source: "default" };
}
