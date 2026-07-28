import { ProductGrid } from "@/components/ProductGrid";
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
      absolute: dict.productsPage.seoTitle,
    },
    description: dict.productsPage.seoDescription,
    alternates: {
      canonical: `/${raw}/products`,
      languages: {
        ar: "/ar/products",
        en: "/en/products",
        "x-default": "/ar/products",
      },
    },
    openGraph: {
      title: dict.productsPage.seoTitle,
      description: dict.productsPage.seoDescription,
      url: `${SITE.url}/${raw}/products`,
      images: [
        {
          url: "/products/wardrobes-closets-khamis-mushait.jpg",
          alt: dict.products.title,
        },
      ],
    },
  };
}

export default async function ProductsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const dict = getDictionary(raw);

  return (
    <div>
      <div className="mx-auto max-w-6xl px-4 pt-14 sm:px-6 sm:pt-20">
        <nav aria-label="Breadcrumb" className="mb-6 text-sm text-muted">
          <ol className="flex flex-wrap items-center gap-2">
            <li>
              <Link href={`/${raw}`} className="hover:text-teal">
                {dict.breadcrumb.home}
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li className="text-ink">{dict.nav.products}</li>
          </ol>
        </nav>

        <h1 className="section-title text-3xl text-ink sm:text-5xl">
          {dict.productsPage.title}
        </h1>
        <p className="mt-4 max-w-2xl text-base text-muted sm:text-lg">
          {dict.productsPage.subtitle}
        </p>
        <div className="mobile-cta-row mt-6 flex flex-wrap gap-3 sm:flex-row">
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
        </div>
      </div>
      <ProductGrid dict={dict} locale={raw} />
    </div>
  );
}
