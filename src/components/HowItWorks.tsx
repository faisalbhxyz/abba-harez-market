import type { Dictionary } from "@/lib/dictionaries";
import { SITE } from "@/lib/contact";
import type { Locale } from "@/lib/i18n";

type Props = {
  dict: Dictionary;
  locale?: Locale;
};

export function HowItWorks({ dict, locale = "ar" }: Props) {
  const howToSchema = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: dict.how.title,
    description: dict.how.subtitle,
    inLanguage: locale === "ar" ? "ar-SA" : "en-US",
    totalTime: "PT30M",
    supply: dict.products.items.map((item) => ({
      "@type": "HowToSupply",
      name: item.name,
    })),
    tool: [
      {
        "@type": "HowToTool",
        name: locale === "ar" ? "هاتف أو واتساب" : "Phone or WhatsApp",
      },
    ],
    step: dict.how.steps.map((step, index) => ({
      "@type": "HowToStep",
      position: index + 1,
      name: step.title,
      text: step.body,
      url: `${SITE.url}/${locale}#how-it-works`,
    })),
  };

  return (
    <section
      id="how-it-works"
      className="border-y border-[var(--line)] bg-bg-soft"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }}
      />
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <div className="max-w-2xl">
          <h2 className="section-title text-2xl text-ink sm:text-4xl">
            {dict.how.title}
          </h2>
          <p className="mt-3 text-muted">{dict.how.subtitle}</p>
        </div>

        <ol className="mt-10 grid gap-6 md:grid-cols-3">
          {dict.how.steps.map((step, i) => (
            <li key={step.title} className="relative pe-4">
              <span className="brand-title text-4xl text-brass/35 sm:text-5xl">{`0${i + 1}`}</span>
              <h3 className="mt-2 text-lg font-semibold text-ink sm:text-xl">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{step.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
