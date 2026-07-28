"use client";

import type { Locale } from "@/lib/i18n";
import Link from "next/link";
import { usePathname } from "next/navigation";

type Props = {
  locale: Locale;
  labels: { ar: string; en: string };
};

export function LanguageSwitcher({ locale, labels }: Props) {
  const pathname = usePathname();

  function hrefFor(target: Locale) {
    const segments = pathname.split("/");
    segments[1] = target;
    return segments.join("/") || `/${target}`;
  }

  return (
    <div
      role="group"
      aria-label="Language"
      dir="ltr"
      className="inline-flex items-center rounded-full border border-[var(--line)] bg-white p-0.5 text-[0.65rem] font-semibold sm:text-xs"
    >
      {(["ar", "en"] as const).map((code) => {
        const active = locale === code;
        const short = code === "ar" ? "ع" : "EN";
        return (
          <Link
            key={code}
            href={hrefFor(code)}
            hrefLang={code}
            lang={code}
            aria-label={labels[code]}
            title={labels[code]}
            aria-current={active ? "true" : undefined}
            className={
              active
                ? "rounded-full bg-[linear-gradient(135deg,var(--brass),#a8842f)] px-2 py-1 text-[#1a1406] shadow-[0_4px_12px_rgba(168,132,47,0.22)] sm:px-3 sm:py-1.5"
                : "rounded-full px-2 py-1 text-teal transition hover:bg-teal/5 sm:px-3 sm:py-1.5"
            }
          >
            <span className="sm:hidden">{short}</span>
            <span className="hidden sm:inline">{labels[code]}</span>
          </Link>
        );
      })}
    </div>
  );
}
