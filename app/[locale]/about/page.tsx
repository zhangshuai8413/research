import { ACTIVE_LOCALES } from "@/lib/locales";
import { brandNameOf, buildHreflangMap, formatMetaDescription, ogLocaleOf, toAbsoluteUrl } from "@/lib/seo";
import type { Locale } from "@/lib/types";
import { copyOf, isLocale } from "@/lib/ui";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

export const revalidate = 3600;

const CONTACT_EMAIL = "alanzhangshuai11@gmail.com";

const ABOUT_COPY: Record<
  Locale,
  {
    metaTitle: (brand: string) => string;
    metaDesc: string;
    kicker: string;
    title: string;
    lead: string;
    wish: string;
    pillarsAria: string;
    pillars: Array<{ num: string; title: string; body: string }>;
    contactKicker: string;
    contactTitle: string;
    contactBody: string;
    emailLabel: string;
    emailCta: string;
  }
> = {
  zh: {
    metaTitle: (brand) => `关于 Alan 手撕财报：让普通人也能看懂公开财报与行业研报 | ${brand}`,
    metaDesc:
      "Alan 手撕财报（Alan Research）持续拆解全球头部公司财报、招股书与核心产业链，剔除晦涩行话与一次性噪音，用一手数据与可视化图表帮你手撕财报、看清商业本质。",
    kicker: "关于本站 · 投资分享",
    title: "让小白也能看明白财报",
    lead: "财报不该只是专业机构的暗号。这里持续分享行业与公司的深度拆解，把百页年报、招股书与行业数据翻译成大白话和直观图表——帮你看清钱是怎么赚的、水分藏在哪、风险是什么。",
    wish: "投资是一场比耐心、比认知的长跑——祝福每一位读到这里的朋友，早日实现财富自由！",
    pillarsAria: "本站初心",
    pillars: [
      {
        num: "01",
        title: "投资分享 · 讲人话",
        body: "去掉晦涩研报套话，先给 30 秒大白话名片和鲜明判断，再用图表和生活例子把商业逻辑讲透。遇到不熟的财经词，点一下即可看解释。",
      },
      {
        num: "02",
        title: "公开口径 · 剥壳见真",
        body: "所有核心数字均核对公开财报、招股书与权威机构数据，标注来源与口径，剔除一次性噪音，只把真实的生意账本摊在桌面上。",
      },
      {
        num: "03",
        title: "持续迭代 · 一起精进",
        body: "每篇专题都会随着最新季报与读者反馈不断修订。有没看懂的地方、想看的新公司，随时告诉我，下一版就为你补上。",
      },
    ],
    contactKicker: "联系与反馈",
    contactTitle: "有问题欢迎随时发邮件反馈",
    contactBody:
      "无论是财报数据纠错、想看的行业/公司选题，还是投资交流与站点建议，都可以直接发邮件给我；也可以点右上角「设置 → 提交用户反馈」，支持上传文字、截图和文件。",
    emailLabel: "联系邮箱",
    emailCta: "发邮件反馈 →",
  },
  en: {
    metaTitle: (brand) => `About Alan Research: Making Public Filings & Equity Research Clear | ${brand}`,
    metaDesc:
      "Alan Research unpacks public filings, prospectuses, and industry chains into plain-language visual books—stripping one-off noise with sourced primary figures.",
    kicker: "ABOUT · INVESTMENT SHARING",
    title: "Making Financial Reports Clear for Everyone",
    lead: "Financial filings shouldn't be locked behind Wall Street jargon. Here we share plain-language deep dives into industries and companies—turning dense filings into clear charts and honest takeaways so anyone can understand how a business really makes money.",
    wish: "Investing is a marathon of patience and clarity—wishing everyone who reads here an early path to financial freedom!",
    pillarsAria: "Core Principles",
    pillars: [
      {
        num: "01",
        title: "Plain-Language Investing",
        body: "No filler or jargon. Every book opens with a 30-second plain card and a clear stance, backed by clean charts and everyday analogies.",
      },
      {
        num: "02",
        title: "Verified Numbers Only",
        body: "Every key figure is checked against public filings and primary industry sources, stripping out one-off noise to show the real underlying economics.",
      },
      {
        num: "03",
        title: "Built with Readers",
        body: "Every deep dive evolves with new earnings and reader feedback. Tell us what is still unclear or which company you want next.",
      },
    ],
    contactKicker: "CONTACT & FEEDBACK",
    contactTitle: "Questions or feedback? Drop an email",
    contactBody:
      "Whether it's a data correction, a company request, or product feedback, feel free to email me directly—or use Settings → Send User Feedback in the top-right to send notes, screenshots, or files.",
    emailLabel: "Email",
    emailCta: "Send email →",
  },
  ja: {
    metaTitle: (brand) => `Alan Research について：一次決算資料と業界レポートを図解でわかりやすく | ${brand}`,
    metaDesc:
      "Alan Research は世界主要企業の決算書・目論見書・産業チェーンを一次データと図解で丁寧に解きほぐし、一過性ノイズを除いた本質的なビジネス構造をわかりやすく届けます。",
    kicker: "このサイトについて · 投資リサーチ共有",
    title: "決算書を、誰でも読める言葉と図解に",
    lead: "決算書は専門家だけの暗号ではありません。百ページに及ぶ年次報告書や業界データを、わかりやすい言葉と構造図に翻訳し、どう稼ぎ、どこにノイズやリスクがあるのかを明快にお伝えします。",
    wish: "投資は忍耐と理解を積み重ねる長距離走です。ここを訪れた皆さまの資産形成と自由な未来を心から応援しています。",
    pillarsAria: "基本方針",
    pillars: [
      {
        num: "01",
        title: "専門用語をかみ砕く",
        body: "難解なアナリスト用語を排し、まず30秒で掴める要約カードと明確な視点を提示。図解と身近な例でビジネスの仕組みを腑に落ちる形に整理します。",
      },
      {
        num: "02",
        title: "一次資料ベースで検証",
        body: "すべての主要数値は公式決算・有価証券報告書・信頼できる業界統計と照合し、出典と定義を明記。一過性要因を取り除いた実力値を示します。",
      },
      {
        num: "03",
        title: "読者とともに継続更新",
        body: "新しい四半期決算や読者からの声に合わせて各特集を随時アップデートします。わかりにくい点や取り上げてほしい企業があれば、いつでもお知らせください。",
      },
    ],
    contactKicker: "お問い合わせ・フィードバック",
    contactTitle: "ご質問・ご要望はメールでお気軽に",
    contactBody:
      "数値のご指摘、取り上げてほしい企業・業界のリクエスト、サイトの改善提案などは下記メールまでお送りください。右上の「設定 → フィードバック送信」からテキスト・画像・ファイル添付も可能です。",
    emailLabel: "連絡先メール",
    emailCta: "メールを送る →",
  },
  ko: {
    metaTitle: (brand) => `Alan Research 소개: 누구나 이해하는 공시·재무제표 및 산업 도해 리포트 | ${brand}`,
    metaDesc:
      "Alan Research는 글로벌 주요 기업의 사업보고서·공시·산업 밸류체인을 1차 데이터와 직관적인 차트로 풀어내어, 일회성 노이즈를 걷어낸 비즈니스 본질을 전달합니다.",
    kicker: "사이트 소개 · 투자 리서치 공유",
    title: "재무제표를 누구나 이해할 수 있게",
    lead: "재무제표가 전문가만의 암호여서는 안 됩니다. 수백 페이지의 사업보고서와 산업 데이터를 쉬운 언어와 직관적인 차트로 풀어내어, 기업이 어떻게 돈을 벌고 어디에 착시와 리스크가 있는지 명확히 보여드립니다.",
    wish: "투자는 인내와 이해를 쌓아가는 긴 여정입니다. 이곳을 찾은 모든 분들이 더 단단한 투자 안목과 경제적 자유에 한 걸음 더 가까워지길 응원합니다.",
    pillarsAria: "핵심 원칙",
    pillars: [
      {
        num: "01",
        title: "어려운 용어는 쉽게",
        body: "난해한 금융 은어를 걷어내고 30초 요약 카드와 분명한 핵심 관점을 먼저 제시합니다. 차트와 일상적인 비유로 비즈니스 로직을 직관적으로 설명합니다.",
      },
      {
        num: "02",
        title: "1차 공시 기준 검증",
        body: "모든 핵심 수치는 공식 사업보고서와 공신력 있는 산업 통계를 대조하고 출처를 명시합니다. 일회성 요인을 제거해 실제 체력을 투명하게 드러냅니다.",
      },
      {
        num: "03",
        title: "독자와 함께 지속 업데이트",
        body: "새 분기 실적과 독자 피드백을 반영해 각 리포트를 꾸준히 개정합니다. 이해하기 어려운 부분이나 보고 싶은 기업이 있다면 언제든 알려주세요.",
      },
    ],
    contactKicker: "문의 및 피드백",
    contactTitle: "궁금한 점이나 제안은 언제든 메일로 보내주세요",
    contactBody:
      "데이터 오류 제보, 다루어 주었으면 하는 기업·산업 주제, 사이트 개선 의견 모두 이메일로 편하게 보내실 수 있습니다. 우측 상단 「설정 → 피드백 보내기」에서 텍스트·이미지·파일 첨부도 지원합니다.",
    emailLabel: "문의 이메일",
    emailCta: "이메일 보내기 →",
  },
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const about = ABOUT_COPY[locale];
  const brand = brandNameOf(locale);
  const title = about.metaTitle(brand);
  const description = formatMetaDescription(about.metaDesc, locale);
  const canonicalUrl = toAbsoluteUrl(`/${locale}/about`);
  return {
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
      languages: buildHreflangMap(ACTIVE_LOCALES, (loc) => `/${loc}/about`),
    },
    openGraph: {
      title,
      description,
      siteName: brand,
      url: canonicalUrl,
      locale: ogLocaleOf(locale),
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
  const about = ABOUT_COPY[locale];
  const copy = copyOf(locale);

  return (
    <main className="about-main">
      <div className="about-back-row">
        <a className="crumb" href={`/${locale}`}>
          ← {copy.backLibrary}
        </a>
      </div>

      <section className="about-hero">
        <span className="hero-kicker">{about.kicker}</span>
        <h1 className="about-title">{about.title}</h1>
        <p className="about-lead">{about.lead}</p>
        <div className="about-wish">
          <span className="about-wish-badge" aria-hidden="true">✦</span>
          <span>{about.wish}</span>
        </div>
      </section>

      <section className="about-pillars" aria-label={about.pillarsAria}>
        {about.pillars.map((pillar) => (
          <article className="about-card" key={pillar.num}>
            <span className="about-card-num">{pillar.num}</span>
            <h2>{pillar.title}</h2>
            <p>{pillar.body}</p>
          </article>
        ))}
      </section>

      <section className="about-contact">
        <div className="about-contact-body">
          <span className="about-contact-kicker">{about.contactKicker}</span>
          <h2>{about.contactTitle}</h2>
          <p>{about.contactBody}</p>
        </div>

        <div className="about-contact-actions">
          <a className="about-email-card" href={`mailto:${CONTACT_EMAIL}`}>
            <span className="about-email-label">{about.emailLabel}</span>
            <span className="about-email-value">{CONTACT_EMAIL}</span>
            <span className="about-email-cta">{about.emailCta}</span>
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
