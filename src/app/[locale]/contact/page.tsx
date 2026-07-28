import { ContactBlock } from "@/components/ContactBlock";
import { InquiryForm } from "@/components/InquiryForm";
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
      absolute: dict.contactPage.seoTitle,
    },
    description: dict.contactPage.seoDescription,
    alternates: {
      canonical: `/${raw}/contact`,
      languages: {
        ar: "/ar/contact",
        en: "/en/contact",
        "x-default": "/ar/contact",
      },
    },
    openGraph: {
      title: dict.contactPage.seoTitle,
      description: dict.contactPage.seoDescription,
      url: `${SITE.url}/${raw}/contact`,
    },
  };
}

export default async function ContactPage({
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
            <li className="text-ink">{dict.nav.contact}</li>
          </ol>
        </nav>

        <h1 className="section-title text-3xl text-ink sm:text-5xl">
          {dict.contactPage.title}
        </h1>
        <p className="mt-4 max-w-2xl text-base text-muted sm:text-lg">
          {dict.contactPage.subtitle}
        </p>

        <a href={SITE.phoneTel} className="btn-call-strong mt-6 sm:max-w-fit">
          <span className="phone-label">{dict.contactSection.phone}</span>
          <span className="phone-digits">{SITE.phoneDisplay}</span>
        </a>
        <p className="mt-2 text-sm text-muted" dir="ltr">
          {SITE.phoneIntlDisplay}
        </p>

        <p className="mt-3 text-sm text-brass-soft">{dict.contactPage.formNote}</p>

        <div className="mt-8 grid gap-3 sm:grid-cols-3 sm:gap-4">
          <a href={SITE.phoneTel} className="btn-primary justify-center text-center">
            <span className="sm:hidden">{dict.nav.call}</span>
            <span className="hidden sm:inline">
              {dict.nav.call} — {SITE.phoneDisplay}
            </span>
          </a>
          <a
            href={SITE.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ghost justify-center"
          >
            {dict.nav.whatsapp}
          </a>
          <a
            href={SITE.emailMailto}
            className="btn-ghost justify-center break-all text-sm sm:text-base"
          >
            {SITE.email}
          </a>
        </div>
      </div>

      <InquiryForm dict={dict} />
      <ContactBlock dict={dict} locale={raw} />
    </div>
  );
}
