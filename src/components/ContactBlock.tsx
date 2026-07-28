import type { Dictionary } from "@/lib/dictionaries";
import type { Locale } from "@/lib/i18n";
import { SITE } from "@/lib/contact";

type Props = {
  dict: Dictionary;
  locale: Locale;
};

export function ContactBlock({ dict, locale }: Props) {
  return (
    <section id="contact" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
      <div className="arabesque-panel relative overflow-hidden rounded-[1.25rem] border border-brass/30 bg-gradient-to-br from-teal-deep via-teal to-[#0a332b] p-5 text-white sm:p-12">
        <div
          className="pointer-events-none absolute -end-10 -top-10 h-48 w-48 rounded-full bg-brass/25 blur-3xl"
          aria-hidden="true"
        />

        <div className="ornament max-w-xs" aria-hidden="true">
          <span className="ornament-diamond" />
        </div>

        <h2 className="section-title relative mt-2 text-2xl sm:text-4xl">
          {dict.contactSection.title}
        </h2>
        <p className="relative mt-3 max-w-xl text-sm text-white/75 sm:text-base">
          {dict.contactSection.subtitle}
        </p>

        <div className="relative mt-6 rounded-[0.85rem] border border-brass/40 bg-black/20 p-4 text-center sm:mt-8 sm:p-8">
          <p className="text-sm font-semibold tracking-wide text-brass-bright">
            {dict.contactSection.phone}
          </p>
          <a
            href={SITE.phoneTel}
            className="phone-mega mt-2 inline-block text-white hover:text-brass-bright"
            itemProp="telephone"
          >
            {SITE.phoneDisplay}
          </a>
          <p className="mt-2 text-sm text-white/60" dir="ltr">
            {SITE.phoneIntlDisplay}
          </p>
          <div className="mobile-cta-row mt-5 flex flex-wrap justify-center gap-3 sm:flex-row">
            <a href={SITE.phoneTel} className="btn-primary">
              {dict.nav.call}
            </a>
            <a
              href={SITE.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-[0.55rem] border border-white/30 bg-white/10 px-5 py-3 font-semibold text-white transition hover:bg-white/20"
            >
              {dict.contactSection.whatsapp}
            </a>
          </div>
        </div>

        <div className="relative mt-6 grid gap-4 sm:grid-cols-3">
          <ContactCard
            label={dict.contactSection.whatsapp}
            value="WhatsApp"
            href={SITE.whatsapp}
            external
          />
          <ContactCard
            label={dict.contactSection.email}
            value={SITE.email}
            href={SITE.emailMailto}
          />
          <div className="rounded-[0.75rem] border border-white/15 bg-white/8 p-4">
            <p className="text-xs uppercase tracking-wide text-white/60">
              {dict.contactSection.address}
            </p>
            <p className="mt-1 text-base font-semibold text-white">
              {locale === "ar" ? SITE.addressAr : SITE.address}
            </p>
          </div>
        </div>

        <div className="relative mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-white/70">
            <span className="font-semibold text-brass">
              {dict.contactSection.hours}:
            </span>{" "}
            {dict.contactSection.hoursValue}
          </p>
          <a
            href={SITE.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex text-sm font-semibold text-brass hover:underline"
          >
            {dict.contactSection.mapCta}
          </a>
        </div>
      </div>
    </section>
  );
}

function ContactCard({
  label,
  value,
  href,
  external,
  dir,
}: {
  label: string;
  value: string;
  href: string;
  external?: boolean;
  dir?: "ltr" | "rtl";
}) {
  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className="rounded-[0.75rem] border border-white/15 bg-white/8 p-4 transition hover:border-brass/50 hover:bg-white/12"
    >
      <p className="text-xs uppercase tracking-wide text-white/60">{label}</p>
      <p className="mt-1 text-lg font-semibold text-white" dir={dir}>
        {value}
      </p>
    </a>
  );
}
