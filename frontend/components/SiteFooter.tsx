import Link from "next/link";
import type { Locale } from "../lib/i18n";

export default function SiteFooter({
  locale,
  labels
}: {
  locale: Locale;
  labels: {
    privacy: string;
    terms: string;
  };
}) {
  return (
    <footer className="footer">
      <div className="container">
        <div className="nav-links">
          <Link href={`/${locale}/privacy`}>{labels.privacy}</Link>
          <Link href={`/${locale}/terms`}>{labels.terms}</Link>
        </div>
        <p>© {new Date().getFullYear()} RITAVA</p>
      </div>
    </footer>
  );
}
