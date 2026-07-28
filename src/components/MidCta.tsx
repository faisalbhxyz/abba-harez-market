import type { Dictionary } from "@/lib/dictionaries";
import { SITE } from "@/lib/contact";

type Props = {
  dict: Dictionary;
};

export function MidCta({ dict }: Props) {
  return (
    <section className="arabesque-panel border-y border-[var(--line)] bg-gradient-to-br from-teal-deep via-teal to-teal-mid">
      <div className="relative mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 px-4 py-12 sm:flex-row sm:items-center sm:px-6 sm:py-14">
        <div className="max-w-xl text-white">
          <h2 className="section-title text-xl sm:text-3xl">{dict.midCta.title}</h2>
          <p className="mt-3 text-sm text-white/80 sm:text-base">{dict.midCta.body}</p>
          <a
            href={SITE.phoneTel}
            className="mt-5 inline-block phone-mega text-brass-bright hover:text-white"
          >
            {SITE.phoneDisplay}
          </a>
          <p className="mt-1 text-sm text-white/65" dir="ltr">
            {SITE.phoneIntlDisplay}
          </p>
        </div>
        <div className="mobile-cta-row flex w-full flex-wrap gap-3 sm:w-auto sm:flex-row">
          <a href={SITE.phoneTel} className="btn-primary">
            {dict.midCta.ctaCall}
          </a>
          <a
            href={SITE.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-[0.55rem] border border-white/30 bg-white/10 px-5 py-3 font-semibold text-white backdrop-blur-sm transition hover:bg-white/20"
          >
            {dict.midCta.ctaWhatsapp}
          </a>
        </div>
      </div>
    </section>
  );
}
