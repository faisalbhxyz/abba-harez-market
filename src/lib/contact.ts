export const SITE = {
  name: "Abha Haraj Market",
  nameAr: "سوق أبها حراج",
  /** Spelling variants for JSON-LD / local SEO catch-all */
  alternateNames: [
    "Abha Haraj Market",
    "سوق أبها حراج",
    "Haraj Market",
    "سوق حراج",
    "Abha Harej Market",
    "سوق أبها حارج",
    "Harej Market",
    "سوق حارج",
    "Abha Harez Market",
  ],
  address: "Haraj Market, Khamis Mushait, Abha Region, Saudi Arabia",
  addressAr: "سوق حراج، خميس مشيط، منطقة أبها، المملكة العربية السعودية",
  /** Local digits as customers dial in KSA */
  phone: "0576273356",
  /** Spaced for on-page display & SEO readability */
  phoneDisplay: "057 627 3356",
  phoneIntl: "+966576273356",
  phoneIntlDisplay: "+966 57 627 3356",
  phoneTel: "tel:+966576273356",
  whatsapp: "https://wa.me/966576273356",
  email: "harejmarket@gmail.com",
  emailMailto: "mailto:harejmarket@gmail.com",
  url: "https://abbaharezmarket.com",
  geo: {
    latitude: 18.3061,
    longitude: 42.7294,
  },
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Haraj+Market+Khamis+Mushait+Abha",
  openingHours: ["Mo-Su 09:00-22:00"],
  priceRange: "$$",
} as const;

export const PRODUCT_IDS = [
  "wardrobes",
  "showcases",
  "cabinets",
  "ac",
  "fridge",
  "kitchen",
  "aluminum",
] as const;

export type ProductId = (typeof PRODUCT_IDS)[number];

export function isProductId(value: string): value is ProductId {
  return (PRODUCT_IDS as readonly string[]).includes(value);
}

/** Alternate names excluding the active locale primary name. */
export function brandAlternateNames(primary: string): string[] {
  return SITE.alternateNames.filter((n) => n !== primary);
}
