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
            <svg className="brand-mark" viewBox="0 0 24 24" aria-hidden="true">
              <rect x="1.5" y="1.5" width="21" height="21" rx="5" fill="#1E4D3A" />
              {/* Left pistachio shell */}
              <path
                d="M11.6 18.2 C7.2 18.7 4.4 15.2 4.9 10.6 C5.2 8.2 6.6 6.4 7.7 6.2 C8.5 6.0 9.6 7.8 10.5 10.4 C11.1 12.1 11.4 15.0 11.6 18.2 Z"
                fill="#F4F1EA"
              />
              <path
                d="M7.8 7.3 C7.2 9.4 8.2 13.4 10.6 17.0 C10.8 14.4 10.4 11.5 9.6 9.5 C9.0 8.1 8.3 7.3 7.8 7.3 Z"
                fill="#1E4D3A"
              />
              {/* Right pistachio shell */}
              <path
                d="M12.4 18.2 C16.8 18.7 19.6 15.2 19.1 10.6 C18.8 8.2 17.4 6.4 16.3 6.2 C15.5 6.0 14.4 7.8 13.5 10.4 C12.9 12.1 12.6 15.0 12.4 18.2 Z"
                fill="#F4F1EA"
              />
              <path
                d="M16.2 7.3 C16.8 9.4 15.8 13.4 13.4 17.0 C13.2 14.4 13.6 11.5 14.4 9.5 C15.0 8.1 15.7 7.3 16.2 7.3 Z"
                fill="#1E4D3A"
              />
              {/* Golden inner kernel */}
              <path
                d="M12 7.6 C13.7 8.4 14.5 10.4 14.3 12.5 C14.1 14.7 13.1 16.7 12 17.4 C10.9 16.7 9.9 14.7 9.7 12.5 C9.5 10.4 10.3 8.4 12 7.6 Z"
                fill="#E0A84B"
              />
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
