import { PRODUCT_IDS, SITE } from "@/lib/contact";
import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const locales = ["ar", "en"] as const;
  const staticPaths = ["", "/about", "/products", "/faq", "/contact"];
  const lastModified = new Date();

  const staticEntries = locales.flatMap((locale) =>
    staticPaths.map((path) => ({
      url: `${SITE.url}/${locale}${path}`,
      lastModified,
      changeFrequency: "weekly" as const,
      priority:
        path === ""
          ? 1
          : path === "/products"
            ? 0.9
            : path === "/faq"
              ? 0.85
              : 0.8,
      alternates: {
        languages: {
          ar: `${SITE.url}/ar${path}`,
          en: `${SITE.url}/en${path}`,
        },
      },
    })),
  );

  const productEntries = locales.flatMap((locale) =>
    PRODUCT_IDS.map((slug) => ({
      url: `${SITE.url}/${locale}/products/${slug}`,
      lastModified,
      changeFrequency: "weekly" as const,
      priority: 0.85,
      alternates: {
        languages: {
          ar: `${SITE.url}/ar/products/${slug}`,
          en: `${SITE.url}/en/products/${slug}`,
        },
      },
    })),
  );

  return [...staticEntries, ...productEntries];
}
