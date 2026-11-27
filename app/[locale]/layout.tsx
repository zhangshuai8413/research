import { FontSizeToggle } from "@/components/FontSizeToggle";
import { LanguageSwitch } from "@/components/LanguageSwitch";
import { copyOf, isLocale } from "@/lib/ui";
import { notFound } from "next/navigation";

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

  return (
    <>
      <div className="wrap">
        <header className="top">
          <a className="brand" href={`/${locale}`}>{copy.site}</a>
          <div className="top-controls">
            <FontSizeToggle locale={locale} />
            <LanguageSwitch locale={locale} />
          </div>
        </header>
        {children}
      </div>
    </>
  );
}
