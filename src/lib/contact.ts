export const SITE = {
  name: "Abha Harej Market",
  nameAr: "سوق أبها حارج",
  address: "Harej Market, Khamis Mushait, Abha Region, Saudi Arabia",
  addressAr: "سوق حارج، خميس مشيط، منطقة أبها، المملكة العربية السعودية",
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
    "https://www.google.com/maps/search/?api=1&query=Harej+Market+Khamis+Mushait",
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
