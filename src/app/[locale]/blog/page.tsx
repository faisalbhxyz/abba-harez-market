import { BLOG_POSTS, getBlogContent } from "@/lib/blog";
import { SITE } from "@/lib/contact";
import { getDictionary } from "@/lib/dictionaries";
import { isLocale, locales } from "@/lib/i18n";
import {
  hreflangAlternates,
  indexFollowRobots,
  localSeoExtra,
} from "@/lib/seo";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: raw } = await params;
  if (!isLocale(raw)) return {};
  const dict = getDictionary(raw);

  return {
    title: {
      absolute: dict.blogPage.seoTitle,
    },
    description: dict.blogPage.seoDescription,
    keywords: dict.blogPage.keywords,
    category: "business",
    robots: indexFollowRobots,
    alternates: {
      canonical: `/${raw}/blog`,
      languages: hreflangAlternates("/blog"),
    },
    openGraph: {
      title: dict.blogPage.seoTitle,
      description: dict.blogPage.seoDescription,
      url: `${SITE.url}/${raw}/blog`,
      type: "website",
      siteName: SITE.name,
      locale: raw === "ar" ? "ar_SA" : "en_US",
      images: [{ url: `${SITE.url}/logo.png`, alt: dict.blogPage.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: dict.blogPage.seoTitle,
      description: dict.blogPage.seoDescription,
    },
    other: localSeoExtra(raw),
  };
}

export default async function BlogIndexPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const dict = getDictionary(raw);
  const posts = [...BLOG_POSTS].sort((a, b) =>
    b.publishedAt.localeCompare(a.publishedAt),
  );
  const isAr = raw === "ar";
  const businessName = isAr ? SITE.nameAr : SITE.name;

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
    ],
  };

  const blogSchema = {
    "@context": "https://schema.org",
    "@type": "Blog",
    "@id": `${SITE.url}/${raw}/blog#blog`,
    name: dict.blogPage.title,
    description: dict.blogPage.seoDescription,
    url: `${SITE.url}/${raw}/blog`,
    inLanguage: isAr ? "ar-SA" : "en-US",
    isPartOf: { "@id": `${SITE.url}/#website` },
    about: { "@id": `${SITE.url}/#business` },
    publisher: {
      "@type": "Organization",
      "@id": `${SITE.url}/#organization`,
      name: businessName,
    },
    blogPost: posts.map((post) => {
      const content = getBlogContent(post, raw);
      return {
        "@type": "BlogPosting",
        "@id": `${SITE.url}/${raw}/blog/${post.slug}#article`,
        headline: content.title,
        url: `${SITE.url}/${raw}/blog/${post.slug}`,
        datePublished: post.publishedAt,
        dateModified: post.updatedAt,
      };
    }),
  };

  const collectionSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${SITE.url}/${raw}/blog#collection`,
    name: dict.blogPage.title,
    description: dict.blogPage.seoDescription,
    url: `${SITE.url}/${raw}/blog`,
    isPartOf: { "@id": `${SITE.url}/#website` },
    about: { "@id": `${SITE.url}/#business` },
    inLanguage: isAr ? "ar-SA" : "en-US",
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: posts.length,
      itemListElement: posts.map((post, index) => {
        const content = getBlogContent(post, raw);
        return {
          "@type": "ListItem",
          position: index + 1,
          name: content.title,
          url: `${SITE.url}/${raw}/blog/${post.slug}`,
        };
      }),
    },
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema) }}
      />

      <nav aria-label="Breadcrumb" className="mb-6 text-sm text-muted">
        <ol className="flex flex-wrap items-center gap-2">
          <li>
            <Link href={`/${raw}`} className="hover:text-teal">
              {dict.breadcrumb.home}
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li className="text-ink">{dict.nav.blog}</li>
        </ol>
      </nav>

      <h1 className="section-title text-3xl text-ink sm:text-5xl">
        {dict.blogPage.title}
      </h1>
      <p className="mt-4 max-w-2xl text-base text-muted sm:text-lg">
        {dict.blogPage.subtitle}
      </p>

      <p className="mt-4 max-w-2xl text-sm leading-relaxed text-mist">
        {dict.blogPage.serviceAreaBody}
      </p>

      <ul className="mt-10 grid gap-6 sm:grid-cols-2">
        {posts.map((post) => {
          const content = getBlogContent(post, raw);
          return (
            <li key={post.slug}>
              <article className="h-full border-s-2 border-brass/50 bg-white/50 ps-5 pe-2 py-4 transition hover:border-brass">
                <time
                  dateTime={post.publishedAt}
                  className="text-xs font-medium text-brass-soft"
                >
                  {post.publishedAt}
                </time>
                <h2 className="mt-2 text-lg font-semibold text-ink sm:text-xl">
                  <Link
                    href={`/${raw}/blog/${post.slug}`}
                    className="hover:text-teal"
                  >
                    {content.title}
                  </Link>
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {content.excerpt}
                </p>
                <Link
                  href={`/${raw}/blog/${post.slug}`}
                  className="mt-3 inline-block text-sm font-semibold text-teal hover:text-brass-soft"
                >
                  {dict.blogPage.readMore}
                </Link>
              </article>
            </li>
          );
        })}
      </ul>

      <div className="mobile-cta-row mt-12 flex flex-wrap gap-3 border-t border-[var(--line)] pt-10">
        <a href={SITE.phoneTel} className="btn-primary">
          {dict.midCta.ctaCall}
        </a>
        <a
          href={SITE.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-ghost"
        >
          {dict.midCta.ctaWhatsapp}
        </a>
        <Link href={`/${raw}/contact`} className="btn-ghost">
          {dict.blogPage.contactLink}
        </Link>
      </div>
    </div>
  );
}
