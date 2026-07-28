import { FaqSection } from "@/components/FaqSection";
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
      absolute: dict.faqPage.seoTitle,
    },
    description: dict.faqPage.seoDescription,
    alternates: {
      canonical: `/${raw}/faq`,
      languages: {
        ar: "/ar/faq",
        en: "/en/faq",
        "x-default": "/ar/faq",
      },
    },
    openGraph: {
      title: dict.faqPage.seoTitle,
      description: dict.faqPage.seoDescription,
      url: `${SITE.url}/${raw}/faq`,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: dict.faqPage.seoTitle,
      description: dict.faqPage.seoDescription,
    },
  };
}

export default async function FaqPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const dict = getDictionary(raw);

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
        name: dict.nav.faq,
        item: `${SITE.url}/${raw}/faq`,
      },
    ],
  };

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <div className="mx-auto max-w-6xl px-4 pt-14 sm:px-6 sm:pt-20">
        <nav aria-label="Breadcrumb" className="mb-6 text-sm text-muted">
          <ol className="flex flex-wrap items-center gap-2">
            <li>
              <Link href={`/${raw}`} className="hover:text-teal">
                {dict.breadcrumb.home}
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li className="text-ink">{dict.nav.faq}</li>
          </ol>
        </nav>

        <h1 className="section-title aeo-faq-title text-4xl text-ink sm:text-5xl">
          {dict.faqPage.title}
        </h1>
        <p className="aeo-faq-lead mt-4 max-w-2xl text-lg text-muted">
          {dict.faqPage.subtitle}
        </p>
      </div>

      <FaqSection dict={dict} locale={raw} embedded />
    </div>
  );
}
