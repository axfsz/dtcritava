"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { locales, type Locale } from "../lib/i18n";

export default function LocaleSwitcher({
  locale
}: {
  locale: Locale;
}) {
  const pathname = usePathname() || "/";
  const searchParams = useSearchParams();
  const query = searchParams?.toString();
  const segments = pathname.split("/");
  const currentLocale = locales.includes(segments[1] as Locale) ? segments[1] : null;
  const restPath = currentLocale ? segments.slice(2).join("/") : segments.slice(1).join("/");
  const buildHref = (nextLocale: Locale) => {
    const base = restPath ? `/${nextLocale}/${restPath}` : `/${nextLocale}`;
    return query ? `${base}?${query}` : base;
  };

  return (
    <div className="nav-links">
      {locales.map((item) => (
        <Link key={item} href={buildHref(item)} aria-current={item === locale}>
          {item.toUpperCase()}
        </Link>
      ))}
    </div>
  );
}
