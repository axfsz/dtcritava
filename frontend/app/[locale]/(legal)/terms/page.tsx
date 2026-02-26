import { getDictionary, type Locale } from "../../../../lib/i18n";

export default async function TermsPage({
  params
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  const dict = await getDictionary(locale);
  const legal = dict.legal as { terms: string; termsPoints?: string[] };
  const points = legal.termsPoints || [
    "All purchases are subject to our refund and subscription policies.",
    "Subscriptions renew automatically unless canceled before renewal.",
    "Use of the site implies acceptance of these terms."
  ];
  return (
    <section className="container">
      <h1>{legal.terms}</h1>
      <div className="card">
        {points.map((item) => (
          <p key={item}>{item}</p>
        ))}
      </div>
    </section>
  );
}
