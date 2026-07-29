import { getBlogContent, getLatestPosts } from "@/lib/blog";
import type { Dictionary } from "@/lib/dictionaries";
import type { Locale } from "@/lib/i18n";
import { SITE } from "@/lib/contact";
import Image from "next/image";
import Link from "next/link";

type Props = {
  locale: Locale;
  dict: Dictionary;
};

export function Footer({ locale, dict }: Props) {
  const year = new Date().getFullYear();
  const latestPosts = getLatestPosts(4);

  return (
    <footer className="mt-auto border-t border-[var(--line)] bg-bg-soft">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-2 lg:grid-cols-[1.2fr_1fr_1fr_1fr_1.1fr]">
        <div>
          <Image
            src="/logo-header.png"
            alt={locale === "ar" ? SITE.nameAr : SITE.name}
            width={900}
            height={243}
            className="h-10 w-auto max-w-[12rem] object-contain sm:h-12 sm:max-w-none"
          />
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted">
            {dict.footer.tagline}
          </p>
        </div>

        <div>
          <p className="mb-3 text-sm font-semibold text-teal">
            {dict.footer.quickLinks}
          </p>
          <ul className="space-y-2 text-sm text-mist">
            <li>
              <Link href={`/${locale}`} className="hover:text-teal">
                {dict.nav.home}
              </Link>
            </li>
            <li>
              <Link href={`/${locale}/about`} className="hover:text-teal">
                {dict.nav.about}
              </Link>
            </li>
            <li>
              <Link href={`/${locale}/products`} className="hover:text-teal">
                {dict.nav.products}
              </Link>
            </li>
            <li>
              <Link href={`/${locale}/blog`} className="hover:text-teal">
                {dict.nav.blog}
              </Link>
            </li>
            <li>
              <Link href={`/${locale}/faq`} className="hover:text-teal">
                {dict.nav.faq}
              </Link>
            </li>
            <li>
              <Link href={`/${locale}/contact`} className="hover:text-teal">
                {dict.nav.contact}
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="mb-3 text-sm font-semibold text-teal">
            {dict.nav.products}
          </p>
          <ul className="space-y-2 text-sm text-mist">
            {dict.products.items.map((item) => (
              <li key={item.id}>
                <Link
                  href={`/${locale}/products/${item.id}`}
                  className="hover:text-teal"
                >
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="mb-3 text-sm font-semibold text-teal">
            {dict.nav.blog}
          </p>
          <ul className="space-y-2 text-sm text-mist">
            {latestPosts.map((post) => {
              const content = getBlogContent(post, locale);
              return (
                <li key={post.slug}>
                  <Link
                    href={`/${locale}/blog/${post.slug}`}
                    className="line-clamp-2 hover:text-teal"
                  >
                    {content.title}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>

        <div>
          <p className="mb-3 text-sm font-semibold text-teal">
            {dict.nav.contact}
          </p>
          <ul className="space-y-2 text-sm text-mist">
            <li>{locale === "ar" ? SITE.addressAr : SITE.address}</li>
            <li>
              <a
                href={SITE.phoneTel}
                className="text-base font-bold text-teal hover:text-brass-soft"
                dir="ltr"
              >
                {SITE.phoneDisplay}
              </a>
            </li>
            <li className="text-xs text-muted" dir="ltr">
              {SITE.phoneIntlDisplay}
            </li>
            <li>
              <a href={SITE.emailMailto} className="hover:text-teal">
                {SITE.email}
              </a>
            </li>
            <li>
              <a
                href={SITE.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-teal"
              >
                WhatsApp
              </a>
            </li>
            <li>
              <a
                href={SITE.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-teal"
              >
                {dict.contactSection.mapCta}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-[var(--line)]">
        <div
          className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-2 px-4 py-4 text-xs text-muted sm:flex-row sm:items-center sm:gap-4 sm:px-6"
          dir="ltr"
        >
          <p className="leading-relaxed">
            © {year} {locale === "ar" ? SITE.nameAr : SITE.name}.{" "}
            {dict.footer.rights}
          </p>
          <a
            href="https://wa.me/8801310790697"
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 hover:text-teal"
          >
            Developed By Adstryker
          </a>
        </div>
      </div>
    </footer>
  );
}
