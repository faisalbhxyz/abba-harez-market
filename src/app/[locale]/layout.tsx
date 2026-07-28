import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { JsonLd } from "@/components/JsonLd";
import { StickyCallBar } from "@/components/StickyCallBar";
import { FloatActions } from "@/components/FloatActions";
import { getDictionary } from "@/lib/dictionaries";
import { getDirection, isLocale, locales, type Locale } from "@/lib/i18n";
import { SITE } from "@/lib/contact";
import type { Metadata } from "next";
import { Amiri, Cairo, Fraunces, Manrope } from "next/font/google";
import { notFound } from "next/navigation";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  variable: "--font-arabic",
  display: "swap",
});

const amiri = Amiri({
  subsets: ["arabic", "latin"],
  weight: ["400", "700"],
  variable: "--font-arabic-display",
  display: "swap",
});

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: raw } = await params;
  if (!isLocale(raw)) return {};
  const locale = raw;
  const dict = getDictionary(locale);

  return {
    title: {
      absolute: dict.meta.title,
    },
    description: dict.meta.description,
    keywords: dict.meta.keywords,
    alternates: {
      canonical: `/${locale}`,
      languages: {
        ar: "/ar",
        en: "/en",
        "x-default": "/ar",
      },
    },
    openGraph: {
      type: "website",
      locale: dict.meta.ogLocale,
      url: `${SITE.url}/${locale}`,
      siteName: SITE.name,
      title: dict.meta.title,
      description: dict.meta.description,
      phoneNumbers: [SITE.phoneIntl, SITE.phone],
    },
    twitter: {
      card: "summary_large_image",
      title: dict.meta.title,
      description: dict.meta.description,
    },
    other: {
      "contact:phone_number": SITE.phoneIntl,
      "og:phone_number": SITE.phoneIntl,
      "business:contact_data:phone_number": SITE.phoneIntl,
      "business:contact_data:country_name": "Saudi Arabia",
    },
    category: "business",
    robots: {
      index: true,
      follow: true,
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale: Locale = raw;
  const dict = getDictionary(locale);
  const dir = getDirection(locale);

  return (
    <html
      lang={locale}
      dir={dir}
      className={`${manrope.variable} ${fraunces.variable} ${cairo.variable} ${amiri.variable} h-full antialiased`}
    >
      <body className="site-bg flex min-h-full flex-col">
        <JsonLd locale={locale} />
        <Header locale={locale} dict={dict} />
        <main className="flex-1">{children}</main>
        <Footer locale={locale} dict={dict} />
        <FloatActions callLabel={dict.nav.call} whatsappLabel={dict.nav.whatsapp} />
        <StickyCallBar
          callLabel={dict.nav.call}
          whatsappLabel={dict.nav.whatsapp}
          phoneHint={dict.nav.callHint}
        />
      </body>
    </html>
  );
}
