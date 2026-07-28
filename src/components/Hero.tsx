import type { Dictionary } from "@/lib/dictionaries";
import { SITE } from "@/lib/contact";
import Image from "next/image";

type Props = {
  dict: Dictionary;
};

export function Hero({ dict }: Props) {
  return (
    <section className="relative min-h-[min(68vh,560px)] overflow-hidden sm:min-h-[min(78vh,720px)]">
      <div className="hero-plane">
        <Image
          src="/products/showcases-display-khamis-mushait.jpg"
          alt={`${dict.hero.brand} — ${dict.hero.headline}`}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      </div>
      <div className="hero-glow" aria-hidden="true" />

      <div className="relative z-10 mx-auto flex min-h-[min(68vh,560px)] max-w-6xl flex-col justify-end px-4 pb-24 pt-8 sm:min-h-[min(78vh,720px)] sm:px-6 sm:pb-16 sm:pt-16">
        <div className="hero-copy w-full">
          <p className="animate-rise brand-title hero-brand text-[1.85rem] leading-tight sm:text-5xl md:text-6xl">
            {dict.hero.brand}
          </p>

          <div className="animate-rise ornament mt-2 max-w-[7rem]" aria-hidden="true">
            <span className="ornament-diamond" />
          </div>

          <h1 className="animate-rise-delay-1 hero-headline mt-3 max-w-2xl text-base font-semibold leading-snug sm:text-2xl md:text-3xl">
            {dict.hero.headline}
          </h1>
          <p className="animate-rise-delay-1 hero-sub mt-3 max-w-xl text-sm leading-relaxed sm:text-base md:text-lg">
            {dict.hero.sub}
          </p>

          <a
            href={SITE.phoneTel}
            className="animate-rise-delay-2 btn-call-strong mt-5 sm:max-w-fit"
            itemProp="telephone"
          >
            <span className="phone-label">{dict.hero.phoneLabel}</span>
            <span className="phone-digits">{SITE.phoneDisplay}</span>
          </a>

          <div className="animate-rise-delay-2 mobile-cta-row mt-3 flex flex-wrap gap-3 sm:flex-row">
            <a href={SITE.phoneTel} className="btn-primary">
              <PhoneIcon />
              {dict.hero.ctaCall}
            </a>
            <a
              href={SITE.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost"
            >
              <WhatsAppIcon />
              {dict.hero.ctaWhatsapp}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function PhoneIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M6.6 10.8c1.5 3 3.6 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1.1-.2 1.2.4 2.5.6 3.8.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.6.6 3.8.1.4 0 .8-.2 1.1L6.6 10.8Z"
        fill="currentColor"
      />
    </svg>
  );
}

function WhatsAppIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.5 0 .16 5.34.16 11.9c0 2.1.55 4.15 1.6 5.96L0 24l6.3-1.65a11.87 11.87 0 0 0 5.76 1.47h.01c6.55 0 11.9-5.34 11.9-11.9 0-3.18-1.24-6.17-3.45-8.44ZM12.07 21.15h-.01a9.27 9.27 0 0 1-4.72-1.3l-.34-.2-3.74.98 1-3.64-.22-.37a9.25 9.25 0 0 1-1.42-4.92c0-5.11 4.16-9.27 9.28-9.27a9.22 9.22 0 0 1 6.56 2.72 9.22 9.22 0 0 1 2.71 6.56c0 5.12-4.16 9.28-9.28 9.28Zm5.09-6.95c-.28-.14-1.65-.81-1.9-.9-.26-.1-.44-.14-.63.14-.19.28-.72.9-.88 1.08-.16.19-.33.21-.6.07-.28-.14-1.17-.43-2.23-1.37-.82-.73-1.38-1.64-1.54-1.91-.16-.28-.02-.43.12-.57.13-.12.28-.33.42-.5.14-.16.19-.28.28-.47.1-.19.05-.35-.02-.5-.07-.14-.63-1.52-.86-2.08-.23-.55-.46-.47-.63-.48h-.54c-.19 0-.5.07-.76.35-.26.28-1 1-1 2.43s1.02 2.82 1.16 3.01c.14.19 2.01 3.07 4.87 4.3.68.29 1.21.47 1.62.6.68.22 1.3.19 1.79.11.55-.08 1.65-.67 1.88-1.32.23-.65.23-1.2.16-1.32-.07-.11-.26-.18-.54-.32Z" />
    </svg>
  );
}
