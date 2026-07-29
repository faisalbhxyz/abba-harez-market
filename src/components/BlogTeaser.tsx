import { getBlogContent, getLatestPosts } from "@/lib/blog";
import type { Dictionary } from "@/lib/dictionaries";
import type { Locale } from "@/lib/i18n";
import Link from "next/link";

type Props = {
  dict: Dictionary;
  locale: Locale;
};

export function BlogTeaser({ dict, locale }: Props) {
  const posts = getLatestPosts(3);

  return (
    <section
      id="blog"
      className="border-y border-[var(--line)] bg-bg-soft/70"
      aria-labelledby="blog-teaser-title"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <h2
              id="blog-teaser-title"
              className="section-title text-2xl text-ink sm:text-4xl"
            >
              {dict.blogTeaser.title}
            </h2>
            <p className="mt-3 text-muted">{dict.blogTeaser.subtitle}</p>
          </div>
          <Link
            href={`/${locale}/blog`}
            className="shrink-0 text-sm font-semibold text-teal hover:text-brass-soft"
          >
            {dict.blogTeaser.viewAll}
          </Link>
        </div>

        <ul className="mt-10 grid gap-5 sm:grid-cols-3">
          {posts.map((post) => {
            const content = getBlogContent(post, locale);
            return (
              <li key={post.slug}>
                <article className="h-full border-s-2 border-brass/50 ps-4 transition hover:border-brass">
                  <time
                    dateTime={post.publishedAt}
                    className="text-xs font-medium text-brass-soft"
                  >
                    {post.publishedAt}
                  </time>
                  <h3 className="mt-2 text-base font-semibold text-ink sm:text-lg">
                    <Link
                      href={`/${locale}/blog/${post.slug}`}
                      className="hover:text-teal"
                    >
                      {content.title}
                    </Link>
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {content.excerpt}
                  </p>
                </article>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
