import type { Dictionary } from "@/lib/dictionaries";

type Props = {
  dict: Dictionary;
};

export function AboutSection({ dict }: Props) {
  return (
    <section id="about" className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
      <div className="max-w-3xl border-s-2 border-brass/60 ps-5 sm:ps-6">
        <div className="ornament mb-3 max-w-[8rem]" aria-hidden="true">
          <span className="ornament-diamond" />
        </div>
        <h2 className="section-title text-2xl text-ink sm:text-3xl">
          {dict.about.title}
        </h2>
        <p className="aeo-about mt-3 text-base leading-relaxed text-muted sm:text-lg">
          {dict.about.body}
        </p>
      </div>
    </section>
  );
}
