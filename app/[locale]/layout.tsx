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
            <img
              src="/icon-64.png"
              alt=""
              width={24}
              height={24}
              className="brand-mark"
              aria-hidden="true"
            />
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
        <footer className="site-credit-foot">
          <span>{copy.site}</span>
          <span aria-hidden="true">·</span>
          <span>
            Designed by{" "}
            <a
              href={locale === "zh" ? "https://home.alan-design.win/" : "https://home.alan-design.win/en"}
              target="_blank"
              rel="noopener"
            >
              Alan Design
            </a>
          </span>
        </footer>
      </div>
    </>
  );
}
