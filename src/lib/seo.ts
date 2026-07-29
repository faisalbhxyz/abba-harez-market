import { SITE } from "./contact";
import type { Locale } from "./i18n";
import type { Metadata } from "next";

/** Shared local-SEO / geo signals for Khamis Mushait & Abha. */
export function localSeoExtra(locale: Locale): Metadata["other"] {
  const isAr = locale === "ar";
  return {
    "geo.region": "SA-14",
    "geo.placename": isAr ? "خميس مشيط، أبها، عسير" : "Khamis Mushait, Abha, Asir",
    "geo.position": `${SITE.geo.latitude};${SITE.geo.longitude}`,
    ICBM: `${SITE.geo.latitude}, ${SITE.geo.longitude}`,
    "business:contact_data:street_address": isAr ? "سوق حراج" : "Haraj Market",
    "business:contact_data:locality": isAr ? "خميس مشيط" : "Khamis Mushait",
    "business:contact_data:region": isAr ? "عسير" : "Asir",
    "business:contact_data:country_name": "Saudi Arabia",
    "business:contact_data:phone_number": SITE.phoneIntl,
    "og:phone_number": SITE.phoneIntl,
    "contact:phone_number": SITE.phoneIntl,
  };
}

export const indexFollowRobots: Metadata["robots"] = {
  index: true,
  follow: true,
  googleBot: {
    index: true,
    follow: true,
    "max-image-preview": "large",
    "max-snippet": -1,
    "max-video-preview": -1,
  },
};

export function absoluteUrl(path: string): string {
  if (path.startsWith("http")) return path;
  return `${SITE.url}${path.startsWith("/") ? path : `/${path}`}`;
}

export function hreflangAlternates(pathWithoutLocale: string) {
  const path =
    pathWithoutLocale === "" || pathWithoutLocale === "/"
      ? ""
      : pathWithoutLocale.startsWith("/")
        ? pathWithoutLocale
        : `/${pathWithoutLocale}`;

  return {
    ar: `/ar${path}`,
    en: `/en${path}`,
    "x-default": `/ar${path}`,
  };
}

/** Absolute hreflang URLs for sitemap.xml (includes x-default → Arabic). */
export function sitemapLanguageAlternates(pathWithoutLocale: string) {
  const alts = hreflangAlternates(pathWithoutLocale);
  return {
    ar: absoluteUrl(alts.ar),
    en: absoluteUrl(alts.en),
    "x-default": absoluteUrl(alts["x-default"]),
  };
}
