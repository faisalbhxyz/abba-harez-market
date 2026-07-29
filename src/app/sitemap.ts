import { BLOG_POSTS } from "@/lib/blog";
import { PRODUCT_IDS, type ProductId } from "@/lib/contact";
import { locales } from "@/lib/i18n";
import { PRODUCT_IMAGES } from "@/lib/product-images";
import { absoluteUrl, sitemapLanguageAlternates } from "@/lib/seo";
import type { MetadataRoute } from "next";

type SitemapEntry = MetadataRoute.Sitemap[number];

const STATIC_ROUTES: {
  path: string;
  changeFrequency: NonNullable<SitemapEntry["changeFrequency"]>;
  priority: number;
}[] = [
  { path: "", changeFrequency: "daily", priority: 1 },
  { path: "/products", changeFrequency: "weekly", priority: 0.9 },
  { path: "/blog", changeFrequency: "weekly", priority: 0.88 },
  { path: "/faq", changeFrequency: "monthly", priority: 0.8 },
  { path: "/about", changeFrequency: "monthly", priority: 0.75 },
  { path: "/contact", changeFrequency: "monthly", priority: 0.75 },
];

function localePath(locale: string, path: string): string {
  return `/${locale}${path}`;
}

function productImageUrl(productId: ProductId): string | undefined {
  const image = PRODUCT_IMAGES[productId];
  return image ? absoluteUrl(image.src) : undefined;
}

function entry(
  locale: string,
  path: string,
  options: {
    lastModified?: string | Date;
    changeFrequency: NonNullable<SitemapEntry["changeFrequency"]>;
    priority: number;
    images?: string[];
  },
): SitemapEntry {
  const images = options.images?.filter(Boolean);
  return {
    url: absoluteUrl(localePath(locale, path)),
    lastModified: options.lastModified ?? new Date(),
    changeFrequency: options.changeFrequency,
    priority: options.priority,
    alternates: {
      languages: sitemapLanguageAlternates(path),
    },
    ...(images && images.length > 0 ? { images } : {}),
  };
}

export default function sitemap(): MetadataRoute.Sitemap {
  const staticEntries = locales.flatMap((locale) =>
    STATIC_ROUTES.map((route) =>
      entry(locale, route.path, {
        changeFrequency: route.changeFrequency,
        priority: route.priority,
      }),
    ),
  );

  const productEntries = locales.flatMap((locale) =>
    PRODUCT_IDS.map((slug) => {
      const image = productImageUrl(slug);
      return entry(locale, `/products/${slug}`, {
        changeFrequency: "weekly",
        priority: 0.85,
        images: image ? [image] : undefined,
      });
    }),
  );

  const blogEntries = locales.flatMap((locale) =>
    BLOG_POSTS.map((post) => {
      const image = post.relatedProduct
        ? productImageUrl(post.relatedProduct)
        : undefined;
      return entry(locale, `/blog/${post.slug}`, {
        lastModified: new Date(post.updatedAt),
        changeFrequency: "weekly",
        priority: 0.86,
        images: image ? [image] : undefined,
      });
    }),
  );

  return [...staticEntries, ...productEntries, ...blogEntries];
}
