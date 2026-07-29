import { PRODUCT_IDS, isProductId, SITE } from "@/lib/contact";
import { getPostsByProduct, getBlogContent } from "@/lib/blog";
import { getDictionary, getProductItem } from "@/lib/dictionaries";
import { isLocale, locales } from "@/lib/i18n";
import { PRODUCT_IMAGES } from "@/lib/product-images";
import {
  hreflangAlternates,
  indexFollowRobots,
  localSeoExtra,
} from "@/lib/seo";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

export function generateStaticParams() {
  return locales.flatMap((locale) =>
    PRODUCT_IDS.map((slug) => ({ locale, slug })),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale: raw, slug } = await params;
  if (!isLocale(raw) || !isProductId(slug)) return {};
  const item = getProductItem(raw, slug);
  if (!item) return {};
  const image = PRODUCT_IMAGES[slug];

  return {
    title: {
      absolute: item.seoTitle,
    },
    description: item.seoDescription,
    robots: indexFollowRobots,
    alternates: {
      canonical: `/${raw}/products/${slug}`,
      languages: hreflangAlternates(`/products/${slug}`),
    },
    openGraph: {
      title: item.seoTitle,
      description: item.seoDescription,
      url: `${SITE.url}/${raw}/products/${slug}`,
      images: image
        ? [{ url: image.src, alt: raw === "ar" ? image.altAr : image.altEn }]
        : undefined,
    },
    other: localSeoExtra(raw),
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: raw, slug } = await params;
  if (!isLocale(raw) || !isProductId(slug)) notFound();
  const dict = getDictionary(raw);
  const item = getProductItem(raw, slug);
  if (!item) notFound();
  const image = PRODUCT_IMAGES[slug];
  const relatedGuides = getPostsByProduct(slug, 2);

  const productSchema = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: item.name,
    description: item.seoDescription,
    image: image ? `${SITE.url}${image.src}` : `${SITE.url}/logo.png`,
    brand: {
      "@type": "Brand",
      name: raw === "ar" ? SITE.nameAr : SITE.name,
    },
    offers: {
      "@type": "Offer",
      url: `${SITE.url}/${raw}/products/${slug}`,
      availability: "https://schema.org/InStock",
      priceCurrency: "SAR",
      priceSpecification: {
        "@type": "PriceSpecification",
        priceCurrency: "SAR",
        valueAddedTaxIncluded: true,
      },
      seller: {
        "@id": `${SITE.url}/#business`,
        "@type": "LocalBusiness",
        name: raw === "ar" ? SITE.nameAr : SITE.name,
        telephone: SITE.phoneIntl,
      },
      areaServed: [
        { "@type": "City", name: raw === "ar" ? "خميس مشيط" : "Khamis Mushait" },
        { "@type": "City", name: raw === "ar" ? "أبها" : "Abha" },
        { "@type": "AdministrativeArea", name: raw === "ar" ? "عسير" : "Asir" },
      ],
    },
    category: item.name,
    audience: {
      "@type": "Audience",
      geographicArea: {
        "@type": "AdministrativeArea",
        name: raw === "ar" ? "عسير" : "Asir",
      },
    },
    subjectOf: relatedGuides.map((post) => ({
      "@type": "BlogPosting",
      headline: getBlogContent(post, raw).title,
      url: `${SITE.url}/${raw}/blog/${post.slug}`,
    })),
  };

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
        name: dict.breadcrumb.products,
        item: `${SITE.url}/${raw}/products`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: item.name,
        item: `${SITE.url}/${raw}/products/${slug}`,
      },
    ],
  };

  const related = dict.products.items.filter((p) => p.id !== slug).slice(0, 3);

  return (
    <article className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <nav aria-label="Breadcrumb" className="mb-6 text-sm text-muted">
        <ol className="flex flex-wrap items-center gap-2">
          <li>
            <Link href={`/${raw}`} className="hover:text-teal">
              {dict.breadcrumb.home}
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <Link href={`/${raw}/products`} className="hover:text-teal">
              {dict.breadcrumb.products}
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li className="text-ink">{item.name}</li>
        </ol>
      </nav>

      <div className="grid gap-10 lg:grid-cols-2 lg:items-start">
        {image ? (
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-bg-soft">
            <Image
              src={image.src}
              alt={raw === "ar" ? image.altAr : image.altEn}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        ) : null}

        <div>
          <h1 className="section-title text-3xl text-ink sm:text-5xl">
            {item.name}
          </h1>
          <p className="mt-4 text-base text-muted sm:text-lg">{item.description}</p>

          <div className="mt-6 space-y-4">
            {item.longBody.map((paragraph) => (
              <p key={paragraph} className="leading-relaxed text-muted">
                {paragraph}
              </p>
            ))}
          </div>

          <div className="mobile-cta-row mt-8 flex flex-wrap gap-3 sm:flex-row">
            <a
              href={`${SITE.whatsapp}?text=${encodeURIComponent(item.name)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              {dict.products.cta}
            </a>
            <a href={SITE.phoneTel} className="btn-ghost">
              {dict.nav.call}
            </a>
          </div>
        </div>
      </div>

      {relatedGuides.length > 0 ? (
        <section className="mt-16 border-t border-[var(--line)] pt-12">
          <h2 className="section-title text-2xl text-ink sm:text-3xl">
            {dict.blogPage.relatedPosts}
          </h2>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2">
            {relatedGuides.map((post) => {
              const guide = getBlogContent(post, raw);
              return (
                <li key={post.slug}>
                  <Link
                    href={`/${raw}/blog/${post.slug}`}
                    className="block border-s-2 border-brass/50 ps-4 transition hover:border-brass"
                  >
                    <h3 className="font-semibold text-ink">{guide.title}</h3>
                    <p className="mt-1 text-sm text-muted">{guide.excerpt}</p>
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>
      ) : null}

      {related.length > 0 ? (
        <section className="mt-16 border-t border-[var(--line)] pt-12">
          <h2 className="section-title text-2xl text-ink sm:text-3xl">
            {dict.products.title}
          </h2>
          <ul className="mt-6 grid gap-4 sm:grid-cols-3">
            {related.map((rel) => (
              <li key={rel.id}>
                <Link
                  href={`/${raw}/products/${rel.id}`}
                  className="block border-s-2 border-brass/50 ps-4 transition hover:border-brass"
                >
                  <h3 className="font-semibold text-ink">{rel.name}</h3>
                  <p className="mt-1 text-sm text-muted">{rel.description}</p>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </article>
  );
}
