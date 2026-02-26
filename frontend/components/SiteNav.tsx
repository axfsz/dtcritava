import Link from "next/link";
import type { Locale } from "../lib/i18n";
import LocaleSwitcher from "./LocaleSwitcher";

export default function SiteNav({
  locale,
  labels
}: {
  locale: Locale;
  labels: {
    brand: string;
    home: string;
    product: string;
    subscription: string;
    faq: string;
  };
}) {
  return (
    <header className="nav">
      <div className="nav-inner">
        <Link href={`/${locale}`}>{labels.brand}</Link>
        <nav className="nav-links">
          <Link href={`/${locale}`}>{labels.home}</Link>
          <Link href={`/${locale}/product/daily-ritual`}>{labels.product}</Link>
          <Link href={`/${locale}/subscription`}>{labels.subscription}</Link>
          <Link href={`/${locale}/faq`}>{labels.faq}</Link>
        </nav>
        <LocaleSwitcher locale={locale} />
      </div>
    </header>
  );
}
