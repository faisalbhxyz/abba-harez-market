import { getBlogSlugs, BLOG_POSTS } from "@/lib/blog";
import { PRODUCT_IDS, SITE } from "@/lib/contact";
import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const locales = ["ar", "en"] as const;
  const staticPaths = ["", "/about", "/products", "/blog", "/faq", "/contact"];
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
            : path === "/blog"
              ? 0.88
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

  const blogEntries = locales.flatMap((locale) =>
    getBlogSlugs().map((slug) => {
      const post = BLOG_POSTS.find((item) => item.slug === slug);
      return {
        url: `${SITE.url}/${locale}/blog/${slug}`,
        lastModified: post ? new Date(post.updatedAt) : lastModified,
        changeFrequency: "weekly" as const,
        priority: 0.9,
        alternates: {
          languages: {
            ar: `${SITE.url}/ar/blog/${slug}`,
            en: `${SITE.url}/en/blog/${slug}`,
          },
        },
        images: [`${SITE.url}/logo.png`],
      };
    }),
  );

  return [...staticEntries, ...productEntries, ...blogEntries];
}
