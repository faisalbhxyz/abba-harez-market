import { AboutSection } from "@/components/AboutSection";
import { BlogTeaser } from "@/components/BlogTeaser";
import { ContactBlock } from "@/components/ContactBlock";
import { FaqSection } from "@/components/FaqSection";
import { Hero } from "@/components/Hero";
import { HowItWorks } from "@/components/HowItWorks";
import { LocationsSection } from "@/components/LocationsSection";
import { MidCta } from "@/components/MidCta";
import { ProductGrid } from "@/components/ProductGrid";
import { TrustSection } from "@/components/TrustSection";
import { getDictionary } from "@/lib/dictionaries";
import { isLocale } from "@/lib/i18n";
import { SITE } from "@/lib/contact";
import { indexFollowRobots, localSeoExtra } from "@/lib/seo";
import type { Metadata } from "next";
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
      absolute: dict.meta.title,
    },
    description: dict.meta.description,
    keywords: dict.meta.keywords,
    robots: indexFollowRobots,
    alternates: {
      canonical: `/${raw}`,
      languages: {
        ar: "/ar",
        en: "/en",
        "x-default": "/ar",
      },
    },
    openGraph: {
      type: "website",
      locale: dict.meta.ogLocale,
      url: `${SITE.url}/${raw}`,
      siteName: SITE.name,
      title: dict.meta.title,
      description: dict.meta.description,
      images: [{ url: `${SITE.url}/logo.png`, alt: dict.meta.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: dict.meta.title,
      description: dict.meta.description,
    },
    other: localSeoExtra(raw),
  };
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const dict = getDictionary(raw);
  const name = raw === "ar" ? SITE.nameAr : SITE.name;

  const webPageSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${SITE.url}/${raw}/#webpage`,
    url: `${SITE.url}/${raw}`,
    name: dict.meta.title,
    description: dict.meta.description,
    inLanguage: raw === "ar" ? "ar-SA" : "en-US",
    isPartOf: { "@id": `${SITE.url}/#website` },
    about: { "@id": `${SITE.url}/#business` },
    primaryImageOfPage: {
      "@type": "ImageObject",
      url: `${SITE.url}/products/showcases-display-khamis-mushait.jpg`,
    },
    speakable: {
      "@type": "SpeakableSpecification",
      cssSelector: [".hero-brand", ".hero-headline", ".hero-sub", ".aeo-about"],
    },
    mainEntity: {
      "@type": "LocalBusiness",
      name,
      telephone: SITE.phoneIntl,
      url: `${SITE.url}/${raw}`,
    },
    significantLink: [
      `${SITE.url}/${raw}/products`,
      `${SITE.url}/${raw}/blog`,
      `${SITE.url}/${raw}/contact`,
      `${SITE.url}/${raw}/faq`,
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }}
      />
      <Hero dict={dict} />
      <AboutSection dict={dict} />
      <TrustSection dict={dict} />
      <LocationsSection dict={dict} locale={raw} />
      <ProductGrid dict={dict} locale={raw} />
      <MidCta dict={dict} />
      <HowItWorks dict={dict} locale={raw} />
      <BlogTeaser dict={dict} locale={raw} />
      <FaqSection dict={dict} locale={raw} />
      <ContactBlock dict={dict} locale={raw} />
    </>
  );
}
