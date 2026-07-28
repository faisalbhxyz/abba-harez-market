import { getDictionary } from "@/lib/dictionaries";
import { isLocale } from "@/lib/i18n";
import { SITE } from "@/lib/contact";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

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
      absolute: dict.aboutPage.seoTitle,
    },
    description: dict.aboutPage.seoDescription,
    alternates: {
      canonical: `/${raw}/about`,
      languages: {
        ar: "/ar/about",
        en: "/en/about",
        "x-default": "/ar/about",
      },
    },
    openGraph: {
      title: dict.aboutPage.seoTitle,
      description: dict.aboutPage.seoDescription,
      url: `${SITE.url}/${raw}/about`,
      images: [
        {
          url: "/products/showcases-display-khamis-mushait.jpg",
          alt: dict.hero.brand,
        },
      ],
    },
  };
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const dict = getDictionary(raw);

  const aboutSchema = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: dict.aboutPage.title,
    description: dict.aboutPage.seoDescription,
    url: `${SITE.url}/${raw}/about`,
    mainEntity: {
      "@id": `${SITE.url}/#business`,
    },
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutSchema) }}
      />

      <nav aria-label="Breadcrumb" className="mb-6 text-sm text-muted">
        <ol className="flex flex-wrap items-center gap-2">
          <li>
            <Link href={`/${raw}`} className="hover:text-teal">
              {dict.breadcrumb.home}
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li className="text-ink">{dict.nav.about}</li>
        </ol>
      </nav>

        <h1 className="section-title text-3xl text-ink sm:text-5xl">
          {dict.aboutPage.title}
        </h1>
        <p className="mt-4 max-w-2xl text-base text-muted sm:text-lg">
          {dict.aboutPage.subtitle}
        </p>

      <div className="mt-10 max-w-3xl space-y-5">
        {dict.aboutPage.body.map((paragraph) => (
          <p key={paragraph} className="text-base leading-relaxed text-muted sm:text-lg">
            {paragraph}
          </p>
        ))}
      </div>

      <div className="mobile-cta-row mt-10 flex flex-wrap gap-3 sm:flex-row">
        <a href={SITE.phoneTel} className="btn-primary">
          {dict.nav.call}
        </a>
        <a
          href={SITE.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-ghost"
        >
          {dict.nav.whatsapp}
        </a>
        <Link href={`/${raw}/products`} className="btn-ghost">
          {dict.nav.products}
        </Link>
      </div>
    </div>
  );
}
