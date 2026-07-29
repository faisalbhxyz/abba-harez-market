import { SITE } from "@/lib/contact";
import { getDictionary } from "@/lib/dictionaries";
import type { Locale } from "@/lib/i18n";
import { ALL_SERVICE_PLACES } from "@/lib/locations";
import { PRODUCT_IMAGES } from "@/lib/product-images";

type Props = {
  locale: Locale;
};

export function JsonLd({ locale }: Props) {
  const dict = getDictionary(locale);
  const name = locale === "ar" ? SITE.nameAr : SITE.name;
  const description = dict.meta.description;
  const isAr = locale === "ar";
  const pageUrl = `${SITE.url}/${locale}`;

  const organization = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${SITE.url}/#organization`,
    name,
    alternateName: [locale === "ar" ? SITE.name : SITE.nameAr, "سوق حارج", "Harej Market"],
    url: SITE.url,
    logo: {
      "@type": "ImageObject",
      url: `${SITE.url}/logo-header.png`,
    },
    image: `${SITE.url}/logo.png`,
    email: SITE.email,
    telephone: SITE.phoneIntl,
    sameAs: [SITE.whatsapp],
    contactPoint: {
      "@type": "ContactPoint",
      telephone: SITE.phoneIntl,
      contactType: "customer service",
      availableLanguage: ["Arabic", "English"],
      areaServed: "SA",
    },
  };

  const localBusiness = {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "HomeAndConstructionBusiness", "Store"],
    "@id": `${SITE.url}/#business`,
    name,
    alternateName: [locale === "ar" ? SITE.name : SITE.nameAr, "سوق حارج", "Harej Market"],
    description,
    url: pageUrl,
    image: [
      `${SITE.url}/logo.png`,
      `${SITE.url}/products/showcases-display-khamis-mushait.jpg`,
      `${SITE.url}/icon-192.png`,
    ],
    logo: `${SITE.url}/logo-header.png`,
    telephone: [SITE.phoneIntl, SITE.phone],
    email: SITE.email,
    priceRange: SITE.priceRange,
    currenciesAccepted: "SAR",
    paymentAccepted: "Cash, Bank Transfer",
    parentOrganization: { "@id": `${SITE.url}/#organization` },
    address: {
      "@type": "PostalAddress",
      streetAddress: locale === "ar" ? "سوق حارج" : "Harej Market",
      addressLocality: isAr ? "خميس مشيط" : "Khamis Mushait",
      addressRegion: isAr ? "عسير" : "Asir",
      addressCountry: "SA",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: SITE.geo.latitude,
      longitude: SITE.geo.longitude,
    },
    hasMap: SITE.mapsUrl,
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      opens: "09:00",
      closes: "22:00",
    },
    areaServed: [
      { "@type": "City", name: isAr ? "خميس مشيط" : "Khamis Mushait" },
      { "@type": "City", name: isAr ? "أبها" : "Abha" },
      { "@type": "AdministrativeArea", name: isAr ? "عسير" : "Asir" },
      { "@type": "Country", name: "SA" },
      ...ALL_SERVICE_PLACES.map((place) => ({
        "@type": "Place" as const,
        name: isAr ? place.ar : place.en,
      })),
    ],
    knowsLanguage: ["ar", "en"],
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: SITE.phoneIntl,
        contactType: "customer service",
        availableLanguage: ["Arabic", "English"],
        areaServed: "SA",
      },
      {
        "@type": "ContactPoint",
        telephone: SITE.phoneIntl,
        contactType: "sales",
        availableLanguage: ["Arabic", "English"],
        areaServed: ["Khamis Mushait", "Abha", "SA"],
      },
    ],
    sameAs: [SITE.whatsapp],
    makesOffer: dict.products.items.map((item) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Product",
        name: item.name,
        description: item.description,
        url: `${SITE.url}/${locale}/products/${item.id}`,
        image: `${SITE.url}${PRODUCT_IMAGES[item.id]?.src ?? "/logo.png"}`,
      },
    })),
  };

  const website = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE.url}/#website`,
    url: SITE.url,
    name,
    alternateName: locale === "ar" ? SITE.name : SITE.nameAr,
    inLanguage: ["ar-SA", "en-US"],
    publisher: { "@id": `${SITE.url}/#organization` },
    about: { "@id": `${SITE.url}/#business` },
    hasPart: [
      {
        "@type": "Blog",
        "@id": `${SITE.url}/${locale}/blog#blog`,
        name: dict.nav.blog,
        url: `${SITE.url}/${locale}/blog`,
      },
      {
        "@type": "CollectionPage",
        name: dict.products.title,
        url: `${SITE.url}/${locale}/products`,
      },
    ],
    potentialAction: {
      "@type": "CommunicateAction",
      name: locale === "ar" ? "اتصل الآن" : "Call now",
      target: SITE.phoneTel,
    },
  };

  const itemList = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: dict.products.title,
    itemListElement: dict.products.items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      url: `${SITE.url}/${locale}/products/${item.id}`,
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusiness) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(website) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemList) }}
      />
    </>
  );
}
