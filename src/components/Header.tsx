import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import type { Dictionary } from "@/lib/dictionaries";
import type { Locale } from "@/lib/i18n";
import { SITE } from "@/lib/contact";
import Image from "next/image";
import Link from "next/link";

type Props = {
  locale: Locale;
  dict: Dictionary;
};

export function Header({ locale, dict }: Props) {
  return (
    <header className="sticky top-0 z-40 border-b border-[var(--line)] bg-white/90 backdrop-blur-md">
      <div className="border-b border-brass/20 bg-gradient-to-l from-teal-deep to-teal px-3 py-1 text-center text-[0.7rem] font-semibold leading-snug text-white sm:px-6 sm:py-1.5 sm:text-sm">
        <a
          href={SITE.phoneTel}
          className="inline-flex max-w-full flex-wrap items-center justify-center gap-x-2 gap-y-0.5 hover:text-brass-bright"
        >
          <span className="min-w-0">{dict.nav.topBar}</span>
          <span className="shrink-0 tracking-wide" dir="ltr">
            {SITE.phoneDisplay}
          </span>
        </a>
      </div>

      <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-3 py-2 sm:gap-3 sm:px-6 sm:py-2.5">
        <Link href={`/${locale}`} className="min-w-0 shrink">
          <Image
            src="/logo-header.png"
            alt={locale === "ar" ? SITE.nameAr : SITE.name}
            width={900}
            height={243}
            className="h-8 w-auto max-w-[min(42vw,9.5rem)] object-contain object-start sm:h-12 sm:max-w-none"
            priority
          />
        </Link>

        <nav
          aria-label="Main"
          className="hidden items-center gap-5 text-sm text-mist lg:flex"
        >
          <Link href={`/${locale}`} className="hover:text-teal">
            {dict.nav.home}
          </Link>
          <Link href={`/${locale}/about`} className="hover:text-teal">
            {dict.nav.about}
          </Link>
          <Link href={`/${locale}/products`} className="hover:text-teal">
            {dict.nav.products}
          </Link>
          <Link href={`/${locale}/blog`} className="hover:text-teal">
            {dict.nav.blog}
          </Link>
          <Link href={`/${locale}/faq`} className="hover:text-teal">
            {dict.nav.faq}
          </Link>
          <Link href={`/${locale}/contact`} className="hover:text-teal">
            {dict.nav.contact}
          </Link>
        </nav>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <LanguageSwitcher
            locale={locale}
            labels={{ ar: dict.lang.ar, en: dict.lang.en }}
          />
          <a
            href={SITE.phoneTel}
            className="header-phone hidden md:inline-flex"
            aria-label={dict.nav.call}
          >
            <PhoneIcon />
            {SITE.phoneDisplay}
          </a>
          <a
            href={SITE.phoneTel}
            className="btn-primary !min-h-0 !px-2.5 !py-1.5 text-xs sm:!px-3 sm:!py-2 md:hidden"
          >
            {dict.nav.call}
          </a>
        </div>
      </div>

      <nav
        aria-label="Mobile"
        className="mobile-nav-scroll flex gap-4 overflow-x-auto border-t border-[var(--line)] px-3 py-2 text-sm text-mist sm:px-4 lg:hidden"
      >
        <Link href={`/${locale}`} className="shrink-0 whitespace-nowrap hover:text-teal">
          {dict.nav.home}
        </Link>
        <Link
          href={`/${locale}/about`}
          className="shrink-0 whitespace-nowrap hover:text-teal"
        >
          {dict.nav.about}
        </Link>
        <Link
          href={`/${locale}/products`}
          className="shrink-0 whitespace-nowrap hover:text-teal"
        >
          {dict.nav.products}
        </Link>
        <Link
          href={`/${locale}/blog`}
          className="shrink-0 whitespace-nowrap hover:text-teal"
        >
          {dict.nav.blog}
        </Link>
        <Link
          href={`/${locale}/faq`}
          className="shrink-0 whitespace-nowrap hover:text-teal"
        >
          {dict.nav.faq}
        </Link>
        <Link
          href={`/${locale}/contact`}
          className="shrink-0 whitespace-nowrap hover:text-teal"
        >
          {dict.nav.contact}
        </Link>
      </nav>
    </header>
  );
}

function PhoneIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M6.6 10.8c1.5 3 3.6 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1.1-.2 1.2.4 2.5.6 3.8.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.6.6 3.8.1.4 0 .8-.2 1.1L6.6 10.8Z" />
    </svg>
  );
}
