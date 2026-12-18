import { GlobalSearchTrigger } from "@/components/GlobalSearchModal";
import { LanguageSwitch } from "@/components/LanguageSwitch";
import { LocaleAutoDetect } from "@/components/LocaleAutoDetect";
import { SettingsMenu } from "@/components/SettingsMenu";
import { UserMenu } from "@/components/UserMenu";
import { bookCopy, books } from "@/lib/content";
import { ACTIVE_LOCALES } from "@/lib/locales";
import { copyOf, isLocale } from "@/lib/ui";
import { notFound } from "next/navigation";

export function generateStaticParams() {
  return ACTIVE_LOCALES.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const copy = copyOf(locale);
  const bookTitles = Object.fromEntries(
    books.map((b) => [b.id, bookCopy(b, locale).title]),
  );

  return (
    <>
      <LocaleAutoDetect locale={locale} />
      <div className="wrap">
        <header className="top">
          <a className="brand" href={`/${locale}`}>
            <svg className="brand-mark" viewBox="0 0 20 20" aria-hidden="true">
              <rect x="2" y="2" width="16" height="16" rx="3.5" fill="var(--featured-bg-1)" />
              <rect x="5" y="5.5" width="6.5" height="2" rx="1" fill="var(--featured-ink)" />
              <rect x="5" y="9.2" width="10" height="2" rx="1" fill="var(--featured-muted)" />
              <rect x="5" y="12.9" width="7.5" height="2" rx="1" fill="var(--featured-accent)" />
            </svg>
            <span>{copy.site}</span>
            {copy.siteSub ? <span className="brand-sub">{copy.siteSub}</span> : null}
          </a>
          <div className="top-controls">
            <GlobalSearchTrigger locale={locale} />
            <UserMenu locale={locale} bookTitles={bookTitles} />
            <SettingsMenu locale={locale} />
            <LanguageSwitch locale={locale} />
          </div>
        </header>
        {children}
      </div>
    </>
  );
}
