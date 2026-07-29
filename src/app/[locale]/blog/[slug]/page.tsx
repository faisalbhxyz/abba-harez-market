import {
  estimateWordCount,
  getBlogContent,
  getBlogPlainText,
  getBlogPost,
  getBlogSlugs,
  getRelatedPosts,
  keywordTags,
} from "@/lib/blog";
import { SITE } from "@/lib/contact";
import { getDictionary, getProductItem } from "@/lib/dictionaries";
import { isLocale, locales } from "@/lib/i18n";
import {
  hreflangAlternates,
  indexFollowRobots,
  localSeoExtra,
} from "@/lib/seo";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

function sectionId(heading: string, index: number): string {
  return `section-${index + 1}`;
}

export function generateStaticParams() {
  return locales.flatMap((locale) =>
    getBlogSlugs().map((slug) => ({ locale, slug })),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale: raw, slug } = await params;
  if (!isLocale(raw)) return {};
  const post = getBlogPost(slug);
  if (!post) return {};
  const content = getBlogContent(post, raw);
  const tags = keywordTags(content.keywords);

  return {
    title: {
      absolute: content.seoTitle,
    },
    description: content.seoDescription,
    keywords: content.keywords,
    authors: [{ name: raw === "ar" ? SITE.nameAr : SITE.name }],
    creator: raw === "ar" ? SITE.nameAr : SITE.name,
    publisher: raw === "ar" ? SITE.nameAr : SITE.name,
    category: "business",
    robots: indexFollowRobots,
    alternates: {
      canonical: `/${raw}/blog/${slug}`,
      languages: hreflangAlternates(`/blog/${slug}`),
    },
    openGraph: {
      type: "article",
      locale: raw === "ar" ? "ar_SA" : "en_US",
      title: content.seoTitle,
      description: content.seoDescription,
      url: `${SITE.url}/${raw}/blog/${slug}`,
      siteName: SITE.name,
      publishedTime: `${post.publishedAt}T09:00:00+03:00`,
      modifiedTime: `${post.updatedAt}T12:00:00+03:00`,
      authors: [raw === "ar" ? SITE.nameAr : SITE.name],
      section: raw === "ar" ? "أدلة الشراء والبيع" : "Buy & sell guides",
      tags,
      images: [
        {
          url: `${SITE.url}/logo.png`,
          alt: content.title,
          width: 1200,
          height: 630,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: content.seoTitle,
      description: content.seoDescription,
      images: [`${SITE.url}/logo.png`],
    },
    other: localSeoExtra(raw),
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: raw, slug } = await params;
  if (!isLocale(raw)) notFound();
  const post = getBlogPost(slug);
  if (!post) notFound();

  const dict = getDictionary(raw);
  const content = getBlogContent(post, raw);
  const related = getRelatedPosts(slug, 3);
  const relatedProduct = post.relatedProduct
    ? getProductItem(raw, post.relatedProduct)
    : undefined;
  const businessName = raw === "ar" ? SITE.nameAr : SITE.name;
  const pageUrl = `${SITE.url}/${raw}/blog/${slug}`;
  const wordCount = estimateWordCount(content);
  const articleBody = getBlogPlainText(content);
  const tags = keywordTags(content.keywords);
  const isAr = raw === "ar";

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${pageUrl}#article`,
    headline: content.title,
    alternativeHeadline: content.excerpt,
    description: content.seoDescription,
    keywords: tags,
    articleSection: isAr ? "أدلة الشراء والبيع" : "Buy & sell guides",
    wordCount,
    articleBody,
    datePublished: `${post.publishedAt}T09:00:00+03:00`,
    dateModified: `${post.updatedAt}T12:00:00+03:00`,
    inLanguage: isAr ? "ar-SA" : "en-US",
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": pageUrl,
      url: pageUrl,
    },
    image: [
      {
        "@type": "ImageObject",
        url: `${SITE.url}/logo.png`,
        width: 1200,
        height: 630,
      },
    ],
    thumbnailUrl: `${SITE.url}/logo.png`,
    author: {
      "@type": "Organization",
      "@id": `${SITE.url}/#organization`,
      name: businessName,
      telephone: SITE.phoneIntl,
      url: SITE.url,
    },
    publisher: {
      "@type": "Organization",
      "@id": `${SITE.url}/#organization`,
      name: businessName,
      logo: {
        "@type": "ImageObject",
        url: `${SITE.url}/logo-header.png`,
      },
    },
    isPartOf: [
      { "@id": `${SITE.url}/#website` },
      { "@id": `${SITE.url}/${raw}/blog#blog` },
    ],
    about: [
      { "@id": `${SITE.url}/#business` },
      {
        "@type": "Place",
        name: isAr ? "خميس مشيط" : "Khamis Mushait",
      },
      {
        "@type": "Place",
        name: isAr ? "أبها" : "Abha",
      },
      {
        "@type": "AdministrativeArea",
        name: isAr ? "عسير" : "Asir",
      },
    ],
    spatialCoverage: [
      {
        "@type": "City",
        name: isAr ? "خميس مشيط" : "Khamis Mushait",
      },
      {
        "@type": "City",
        name: isAr ? "أبها" : "Abha",
      },
      {
        "@type": "AdministrativeArea",
        name: isAr ? "عسير" : "Asir",
      },
    ],
    mentions: {
      "@type": "LocalBusiness",
      "@id": `${SITE.url}/#business`,
      name: businessName,
      telephone: SITE.phoneIntl,
    },
    potentialAction: [
      {
        "@type": "CommunicateAction",
        name: isAr ? "اتصل الآن" : "Call now",
        target: SITE.phoneTel,
      },
      {
        "@type": "CommunicateAction",
        name: "WhatsApp",
        target: SITE.whatsapp,
      },
    ],
    speakable: {
      "@type": "SpeakableSpecification",
      cssSelector: [".blog-title", ".blog-intro", ".blog-cta-heading"],
    },
  };

  const faqSchema =
    content.faq.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "@id": `${pageUrl}#faq`,
          mainEntity: content.faq.map((item) => ({
            "@type": "Question",
            name: item.q,
            acceptedAnswer: {
              "@type": "Answer",
              text: item.a,
            },
          })),
        }
      : null;

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: dict.breadcrumb.home,
        item: `${SITE.url}/${raw}`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: dict.nav.blog,
        item: `${SITE.url}/${raw}/blog`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: content.title,
        item: pageUrl,
      },
    ],
  };

  const howToSchema =
    slug === "how-to-buy-from-abha-haraj-market"
      ? {
          "@context": "https://schema.org",
          "@type": "HowTo",
          name: content.title,
          description: content.seoDescription,
          totalTime: "PT10M",
          estimatedCost: {
            "@type": "MonetaryAmount",
            currency: "SAR",
            value: "0",
          },
          step: content.sections.map((section, index) => ({
            "@type": "HowToStep",
            position: index + 1,
            name: section.heading,
            text: section.paragraphs.join(" "),
            url: `${pageUrl}#${sectionId(section.heading, index)}`,
          })),
          tool: [
            {
              "@type": "HowToTool",
              name: isAr ? "هاتف أو واتساب" : "Phone or WhatsApp",
            },
          ],
        }
      : null;

  const whatsappHref = `${SITE.whatsapp}?text=${encodeURIComponent(content.title)}`;

  return (
    <article
      className="mx-auto max-w-3xl px-4 py-14 sm:px-6 sm:py-20"
      itemScope
      itemType="https://schema.org/BlogPosting"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      {faqSchema ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      ) : null}
      {howToSchema ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }}
        />
      ) : null}

      <nav aria-label="Breadcrumb" className="mb-6 text-sm text-muted">
        <ol className="flex flex-wrap items-center gap-2">
          <li>
            <Link href={`/${raw}`} className="hover:text-teal">
              {dict.breadcrumb.home}
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <Link href={`/${raw}/blog`} className="hover:text-teal">
              {dict.nav.blog}
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li className="line-clamp-1 text-ink">{content.title}</li>
        </ol>
      </nav>

      <header>
        <time
          dateTime={post.updatedAt}
          className="text-xs font-medium text-brass-soft"
          itemProp="dateModified"
        >
          {dict.blogPage.updated}: {post.updatedAt}
        </time>
        <meta itemProp="datePublished" content={post.publishedAt} />
        <h1
          className="blog-title section-title mt-3 text-3xl text-ink sm:text-4xl"
          itemProp="headline"
        >
          {content.title}
        </h1>
        <p className="mt-4 text-base text-muted sm:text-lg" itemProp="description">
          {content.excerpt}
        </p>

        <div className="mobile-cta-row mt-6 flex flex-wrap gap-3">
          <a href={SITE.phoneTel} className="btn-primary">
            {dict.nav.call}
          </a>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ghost"
          >
            {dict.nav.whatsapp}
          </a>
        </div>
      </header>

      <nav
        aria-label={dict.blogPage.tocHeading}
        className="mt-8 rounded-xl border border-[var(--line)] bg-bg-soft/80 px-4 py-4"
      >
        <p className="text-sm font-semibold text-teal">{dict.blogPage.tocHeading}</p>
        <ol className="mt-3 space-y-2 text-sm text-mist">
          {content.sections.map((section, index) => (
            <li key={section.heading}>
              <a
                href={`#${sectionId(section.heading, index)}`}
                className="hover:text-teal"
              >
                {section.heading}
              </a>
            </li>
          ))}
          {content.faq.length > 0 ? (
            <li>
              <a href="#blog-faq" className="hover:text-teal">
                {dict.blogPage.faqHeading}
              </a>
            </li>
          ) : null}
        </ol>
      </nav>

      <div className="blog-intro mt-10 space-y-4" itemProp="articleBody">
        {content.intro.map((paragraph) => (
          <p key={paragraph} className="leading-relaxed text-muted">
            {paragraph}
          </p>
        ))}
      </div>

      {content.sections.map((section, index) => (
        <section
          key={section.heading}
          id={sectionId(section.heading, index)}
          className="mt-10 scroll-mt-28"
        >
          <h2 className="section-title text-2xl text-ink sm:text-3xl">
            {section.heading}
          </h2>
          <div className="mt-4 space-y-4">
            {section.paragraphs.map((paragraph) => (
              <p key={paragraph} className="leading-relaxed text-muted">
                {paragraph}
              </p>
            ))}
          </div>
          {section.bullets && section.bullets.length > 0 ? (
            <ul className="mt-4 list-disc space-y-2 ps-5 text-muted">
              {section.bullets.map((bullet) => (
                <li key={bullet} className="leading-relaxed">
                  {bullet}
                </li>
              ))}
            </ul>
          ) : null}
        </section>
      ))}

      <section className="mt-10 scroll-mt-28" id="service-area">
        <h2 className="section-title text-2xl text-ink sm:text-3xl">
          {dict.blogPage.serviceAreaHeading}
        </h2>
        <p className="mt-4 leading-relaxed text-muted">
          {dict.blogPage.serviceAreaBody}
        </p>
      </section>

      <nav
        aria-label={dict.blogPage.internalLinksHeading}
        className="mt-8 flex flex-wrap gap-3 text-sm"
      >
        <span className="w-full font-semibold text-teal">
          {dict.blogPage.internalLinksHeading}
        </span>
        <Link
          href={`/${raw}/contact`}
          className="rounded-md border border-[var(--line)] bg-white px-3 py-1.5 text-mist hover:border-brass hover:text-teal"
        >
          {dict.blogPage.contactLink}
        </Link>
        <Link
          href={`/${raw}/products`}
          className="rounded-md border border-[var(--line)] bg-white px-3 py-1.5 text-mist hover:border-brass hover:text-teal"
        >
          {dict.blogPage.productsLink}
        </Link>
        {relatedProduct ? (
          <Link
            href={`/${raw}/products/${relatedProduct.id}`}
            className="rounded-md border border-[var(--line)] bg-white px-3 py-1.5 text-mist hover:border-brass hover:text-teal"
          >
            {relatedProduct.name}
          </Link>
        ) : null}
        <Link
          href={`/${raw}/faq`}
          className="rounded-md border border-[var(--line)] bg-white px-3 py-1.5 text-mist hover:border-brass hover:text-teal"
        >
          {dict.nav.faq}
        </Link>
      </nav>

      {relatedProduct ? (
        <p className="mt-8 rounded-lg border border-[var(--line)] bg-bg-soft px-4 py-3 text-sm text-muted">
          {dict.blogPage.relatedProduct}:{" "}
          <Link
            href={`/${raw}/products/${relatedProduct.id}`}
            className="font-semibold text-teal hover:text-brass-soft"
          >
            {relatedProduct.name}
          </Link>
        </p>
      ) : null}

      {content.faq.length > 0 ? (
        <section id="blog-faq" className="mt-12 scroll-mt-28">
          <h2 className="section-title text-2xl text-ink sm:text-3xl">
            {dict.blogPage.faqHeading}
          </h2>
          <div className="mt-6 space-y-4">
            {content.faq.map((item) => (
              <div
                key={item.q}
                className="border-s-2 border-teal/40 bg-white/40 ps-4 py-2"
              >
                <h3 className="font-semibold text-ink">{item.q}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {item.a}
                </p>
              </div>
            ))}
          </div>
        </section>
      ) : null}

      <section className="arabesque-panel mt-12 rounded-2xl bg-gradient-to-br from-teal-deep via-teal to-teal-mid px-5 py-8 text-white sm:px-8">
        <h2 className="blog-cta-heading section-title text-xl sm:text-2xl">
          {content.ctaHeading}
        </h2>
        <p className="mt-3 text-sm text-white/85 sm:text-base">{content.ctaBody}</p>
        <a
          href={SITE.phoneTel}
          className="mt-4 inline-block text-2xl font-bold tracking-wide text-brass-bright hover:text-white"
          dir="ltr"
        >
          {SITE.phoneDisplay}
        </a>
        <div className="mobile-cta-row mt-5 flex flex-wrap gap-3">
          <a href={SITE.phoneTel} className="btn-primary">
            {dict.midCta.ctaCall}
          </a>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center justify-center rounded-[0.55rem] border border-white/30 bg-white/10 px-5 py-3 font-semibold text-white backdrop-blur-sm transition hover:bg-white/20"
          >
            {dict.midCta.ctaWhatsapp}
          </a>
        </div>
      </section>

      {related.length > 0 ? (
        <section className="mt-14 border-t border-[var(--line)] pt-10">
          <h2 className="section-title text-2xl text-ink">
            {dict.blogPage.relatedPosts}
          </h2>
          <ul className="mt-5 space-y-4">
            {related.map((item) => {
              const relatedContent = getBlogContent(item, raw);
              return (
                <li key={item.slug}>
                  <Link
                    href={`/${raw}/blog/${item.slug}`}
                    className="block border-s-2 border-brass/40 ps-4 transition hover:border-brass"
                  >
                    <h3 className="font-semibold text-ink hover:text-teal">
                      {relatedContent.title}
                    </h3>
                    <p className="mt-1 text-sm text-muted">
                      {relatedContent.excerpt}
                    </p>
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>
      ) : null}
    </article>
  );
}
