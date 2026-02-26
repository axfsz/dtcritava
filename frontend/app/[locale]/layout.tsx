import type { Metadata } from "next";
import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import Tracking from "../../components/Tracking";
import SiteNav from "../../components/SiteNav";
import SiteFooter from "../../components/SiteFooter";
import { getDictionary, locales, type Locale } from "../../lib/i18n";

export async function generateMetadata({
  params
}: {
  params: Promise<{ locale: Locale }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!locales.includes(locale)) {
    return {};
  }
  const dict = await getDictionary(locale);
  return {
    title: `${dict.brand} | ${dict.tagline}`,
    description: dict.hero.subtitle,
    metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
    openGraph: {
      title: `${dict.brand} | ${dict.tagline}`,
      description: dict.hero.subtitle,
      url: `/${locale}`
    }
  };
}

export default async function LocaleLayout({
  children,
  params
}: {
  children: ReactNode;
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  if (!locales.includes(locale)) {
    notFound();
  }
  const dict = await getDictionary(locale);
  return (
    <>
      <Tracking />
      <SiteNav
        locale={locale}
        labels={{
          brand: dict.brand,
          home: dict.nav.home,
          product: dict.nav.product,
          subscription: dict.nav.subscription,
          faq: dict.nav.faq
        }}
      />
      <main>
        <div className="container">{children}</div>
      </main>
      <SiteFooter
        locale={locale}
        labels={{
          privacy: dict.nav.privacy,
          terms: dict.nav.terms
        }}
      />
    </>
  );
}
