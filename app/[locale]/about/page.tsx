import { brandNameOf, buildHreflangMap, formatMetaDescription, ogLocaleOf, toAbsoluteUrl } from "@/lib/seo";
import { copyOf, isLocale } from "@/lib/ui";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

export const revalidate = 3600;

const CONTACT_EMAIL = "alanzhangshuai11@gmail.com";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const contentLocale = locale === "zh" ? "zh" : "en";
  const brand = brandNameOf(contentLocale);
  const title =
    contentLocale === "zh"
      ? `关于 Alan 手撕财报：让普通人也能看懂公开财报与行业研报 | ${brand}`
      : `About Alan Research: Making Public Filings & Equity Research Clear | ${brand}`;
  const description = formatMetaDescription(
    contentLocale === "zh"
      ? "Alan 手撕财报（Alan Research）持续拆解全球头部公司财报、招股书与核心产业链，剔除晦涩行话与一次性噪音，用一手数据与可视化图表帮你手撕财报、看清商业本质。"
      : "Alan Research unpacks public filings, prospectuses, and industry chains into plain-language visual books—stripping one-off noise with sourced primary figures.",
    contentLocale,
  );
  const canonicalUrl = toAbsoluteUrl(`/${contentLocale}/about`);
  return {
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
      languages: buildHreflangMap(["zh", "en"], (loc) => `/${loc}/about`),
    },
    openGraph: {
      title,
      description,
      siteName: brand,
      url: canonicalUrl,
      locale: ogLocaleOf(contentLocale),
      type: "website",
      images: [{ url: toAbsoluteUrl("/og-cover.png"), width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [toAbsoluteUrl("/og-cover.png")],
    },
  };
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const isZh = locale === "zh";
  const copy = copyOf(locale);

  return (
    <main className="about-main">
      <div className="about-back-row">
        <a className="crumb" href={`/${locale}`}>
          ← {copy.backLibrary}
        </a>
      </div>

      <section className="about-hero">
        <span className="hero-kicker">
          {isZh ? "关于本站 · 投资分享" : "ABOUT · INVESTMENT SHARING"}
        </span>
        <h1 className="about-title">
          {isZh ? "让小白也能看明白财报" : "Making Financial Reports Clear for Everyone"}
        </h1>
        <p className="about-lead">
          {isZh
            ? "财报不该只是专业机构的暗号。这里持续分享行业与公司的深度拆解，把百页年报、招股书与行业数据翻译成大白话和直观图表——帮你看清钱是怎么赚的、水分藏在哪、风险是什么。"
            : "Financial filings shouldn't be locked behind Wall Street jargon. Here we share plain-language deep dives into industries and companies—turning dense filings into clear charts and honest takeaways so anyone can understand how a business really makes money."}
        </p>
        <div className="about-wish">
          <span className="about-wish-badge" aria-hidden="true">✦</span>
          <span>
            {isZh
              ? "投资是一场比耐心、比认知的长跑——祝福每一位读到这里的朋友，早日实现财富自由！"
              : "Investing is a marathon of patience and clarity—wishing everyone who reads here an early path to financial freedom!"}
          </span>
        </div>
      </section>

      <section className="about-pillars" aria-label={isZh ? "本站初心" : "Core Principles"}>
        <article className="about-card">
          <span className="about-card-num">01</span>
          <h2>{isZh ? "投资分享 · 讲人话" : "Plain-Language Investing"}</h2>
          <p>
            {isZh
              ? "去掉晦涩研报套话，先给 30 秒大白话名片和鲜明判断，再用图表和生活例子把商业逻辑讲透。遇到不熟的财经词，点一下即可看解释。"
              : "No filler or jargon. Every book opens with a 30-second plain card and a clear stance, backed by clean charts and everyday analogies."}
          </p>
        </article>

        <article className="about-card">
          <span className="about-card-num">02</span>
          <h2>{isZh ? "公开口径 · 剥壳见真" : "Verified Numbers Only"}</h2>
          <p>
            {isZh
              ? "所有核心数字均核对公开财报、招股书与权威机构数据，标注来源与口径，剔除一次性噪音，只把真实的生意账本摊在桌面上。"
              : "Every key figure is checked against public filings and primary industry sources, stripping out one-off noise to show the real underlying economics."}
          </p>
        </article>

        <article className="about-card">
          <span className="about-card-num">03</span>
          <h2>{isZh ? "持续迭代 · 一起精进" : "Built with Readers"}</h2>
          <p>
            {isZh
              ? "每篇专题都会随着最新季报与读者反馈不断修订。有没看懂的地方、想看的新公司，随时告诉我，下一版就为你补上。"
              : "Every deep dive evolves with new earnings and reader feedback. Tell us what is still unclear or which company you want next."}
          </p>
        </article>
      </section>

      <section className="about-contact">
        <div className="about-contact-body">
          <span className="about-contact-kicker">
            {isZh ? "联系与反馈" : "CONTACT & FEEDBACK"}
          </span>
          <h2>{isZh ? "有问题欢迎随时发邮件反馈" : "Questions or feedback? Drop an email"}</h2>
          <p>
            {isZh
              ? "无论是财报数据纠错、想看的行业/公司选题，还是投资交流与站点建议，都可以直接发邮件给我；也可以点右上角「设置 → 提交用户反馈」，支持上传文字、截图和文件。"
              : "Whether it's a data correction, a company request, or product feedback, feel free to email me directly—or use Settings → Send User Feedback in the top-right to send notes, screenshots, or files."}
          </p>
        </div>

        <div className="about-contact-actions">
          <a className="about-email-card" href={`mailto:${CONTACT_EMAIL}`}>
            <span className="about-email-label">{isZh ? "联系邮箱" : "Email"}</span>
            <span className="about-email-value">{CONTACT_EMAIL}</span>
            <span className="about-email-cta">{isZh ? "发邮件反馈 →" : "Send email →"}</span>
          </a>
          <a className="primary-cta" href={`/${locale}`}>
            {copy.backLibraryCta} →
          </a>
        </div>
      </section>

      <footer className="about-footer">
        <p className="muted">{copy.disclaimer}</p>
      </footer>
    </main>
  );
}
