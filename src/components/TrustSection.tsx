import type { Dictionary } from "@/lib/dictionaries";

type Props = {
  dict: Dictionary;
};

export function TrustSection({ dict }: Props) {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
      <div className="max-w-2xl">
        <h2 className="section-title text-2xl text-ink sm:text-4xl">
          {dict.trust.title}
        </h2>
        <p className="mt-3 text-muted">{dict.trust.subtitle}</p>
      </div>

      <ul className="mt-10 grid gap-8 sm:grid-cols-2">
        {dict.trust.items.map((item, i) => (
          <li key={item.title} className="border-s-2 border-brass/50 ps-4">
            <p className="text-xs font-semibold tracking-wide text-brass-soft">
              {String(i + 1).padStart(2, "0")}
            </p>
            <h3 className="mt-2 text-xl font-semibold text-ink">{item.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">{item.body}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
