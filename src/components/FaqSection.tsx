import type { Dictionary } from "@/lib/dictionaries";
import type { Locale } from "@/lib/i18n";
import { SITE } from "@/lib/contact";
import Link from "next/link";

type Props = {
  dict: Dictionary;
  locale: Locale;
  /** When true, omit the page-level heading (FAQ route supplies its own h1). */
  embedded?: boolean;
};

export function FaqSection({ dict, locale, embedded = false }: Props) {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${SITE.url}/${locale}/faq#faqpage`,
    url: `${SITE.url}/${locale}/faq`,
    inLanguage: locale === "ar" ? "ar-SA" : "en-US",
    mainEntity: dict.faq.items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
    speakable: {
      "@type": "SpeakableSpecification",
      cssSelector: [".aeo-faq-answer", ".aeo-faq-question"],
    },
  };

  return (
    <section id="faq" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
      {embedded && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}
      {!embedded && (
        <div className="max-w-2xl">
          <h2 className="section-title text-3xl text-ink sm:text-4xl">
            {dict.faq.title}
          </h2>
          <p className="mt-3 text-muted">{dict.faq.subtitle}</p>
        </div>
      )}

      <div
        className={`divide-y divide-[var(--line)] border-y border-[var(--line)] ${embedded ? "" : "mt-10"}`}
      >
        {dict.faq.items.map((item) => (
          <details key={item.q} className="group py-5" open={embedded}>
            <summary className="cursor-pointer list-none text-lg font-semibold text-ink marker:content-none [&::-webkit-details-marker]:hidden">
              <span className="flex items-start justify-between gap-4">
                <span className="aeo-faq-question">{item.q}</span>
                <span
                  className="mt-1 shrink-0 text-brass transition group-open:rotate-45"
                  aria-hidden="true"
                >
                  +
                </span>
              </span>
            </summary>
            <p className="aeo-faq-answer mt-3 max-w-3xl text-base leading-relaxed text-muted">
              {item.a}
            </p>
          </details>
        ))}
      </div>

      <div className="mt-8 flex flex-wrap items-center gap-3">
        <a href={SITE.phoneTel} className="btn-call-strong">
          <span className="phone-label">{dict.nav.callHint}</span>
          <span className="phone-digits">{SITE.phoneDisplay}</span>
        </a>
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
        {!embedded && (
          <Link
            href={`/${locale}/faq`}
            className="self-center text-sm font-semibold text-teal underline-offset-4 hover:underline"
          >
            {dict.faq.viewAll}
          </Link>
        )}
        <Link
          href={`/${locale}/contact`}
          className="self-center text-sm font-semibold text-teal underline-offset-4 hover:underline"
        >
          {dict.nav.contact}
        </Link>
      </div>
    </section>
  );
}
