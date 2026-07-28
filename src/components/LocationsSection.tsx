import type { Dictionary } from "@/lib/dictionaries";
import type { Locale } from "@/lib/i18n";
import { ABHA_NEIGHBORHOODS, SERVICE_HUBS } from "@/lib/locations";

type Props = {
  dict: Dictionary;
  locale: Locale;
};

export function LocationsSection({ dict, locale }: Props) {
  const isAr = locale === "ar";

  return (
    <section
      id="locations"
      className="border-y border-[var(--line)] bg-bg-soft"
      aria-labelledby="locations-heading"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <div className="max-w-3xl">
          <h2
            id="locations-heading"
            className="section-title text-2xl text-ink sm:text-4xl"
          >
            {dict.locations.title}
          </h2>
          <p className="mt-3 text-base text-muted sm:text-lg">{dict.locations.subtitle}</p>
          <p className="mt-4 text-base leading-relaxed text-muted">
            {dict.locations.body}
          </p>
        </div>

        <div className="mt-10">
          <h3 className="text-sm font-semibold uppercase tracking-wide text-teal">
            {dict.locations.hubsLabel}
          </h3>
          <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
            {SERVICE_HUBS.map((place) => (
              <li
                key={place.en}
                className="text-base font-semibold text-ink"
              >
                {isAr ? place.ar : place.en}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-10">
          <h3 className="text-sm font-semibold uppercase tracking-wide text-teal">
            {dict.locations.neighborhoodsLabel}
          </h3>
          <ul className="mt-4 grid grid-cols-2 gap-x-3 gap-y-2.5 xs:gap-x-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
            {ABHA_NEIGHBORHOODS.map((place) => (
              <li
                key={place.en}
                className="break-words border-s border-brass/40 ps-2.5 text-[0.8125rem] leading-snug text-ink sm:ps-3 sm:text-[0.95rem]"
              >
                {isAr ? place.ar : place.en}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
