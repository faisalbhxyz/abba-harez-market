import type { Dictionary } from "@/lib/dictionaries";
import type { Locale } from "@/lib/i18n";
import { PRODUCT_IMAGES } from "@/lib/product-images";
import { SITE } from "@/lib/contact";
import Image from "next/image";
import Link from "next/link";

type Props = {
  dict: Dictionary;
  locale: Locale;
};

export function ProductGrid({ dict, locale }: Props) {
  return (
    <section id="products" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
      <div className="max-w-2xl">
        <h2 className="section-title text-2xl text-ink sm:text-4xl">
          {dict.products.title}
        </h2>
        <p className="mt-3 text-muted">{dict.products.subtitle}</p>
      </div>

      <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {dict.products.items.map((item) => {
          const image = PRODUCT_IMAGES[item.id];

          return (
            <li
              key={item.id}
              className="group overflow-hidden rounded-2xl border border-[var(--line)] bg-white shadow-[0_8px_24px_rgba(12,36,31,0.06)] transition duration-300 hover:-translate-y-1 hover:border-brass/40 hover:shadow-[0_14px_32px_rgba(12,36,31,0.1)]"
            >
              <Link href={`/${locale}/products/${item.id}`} className="block">
                {image ? (
                  <div className="relative aspect-[4/3] overflow-hidden bg-bg-soft">
                    <Image
                      src={image.src}
                      alt={locale === "ar" ? image.altAr : image.altEn}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition duration-500 group-hover:scale-[1.04]"
                    />
                  </div>
                ) : null}

                <div className="p-5 pb-0">
                  <div
                    className="mb-3 h-1.5 w-12 rounded-full bg-gradient-to-r from-brass to-teal-mid transition-all duration-300 group-hover:w-20"
                    aria-hidden="true"
                  />
                  <h3 className="text-lg font-semibold text-ink">{item.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {item.description}
                  </p>
                </div>
              </Link>

              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 p-5 pt-3">
                <Link
                  href={`/${locale}/products/${item.id}`}
                  className="text-sm font-semibold text-teal hover:underline"
                >
                  {dict.products.viewDetails}
                </Link>
                <a
                  href={`${SITE.whatsapp}?text=${encodeURIComponent(item.name)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-semibold text-brass-soft hover:underline"
                >
                  {dict.products.cta}
                </a>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
