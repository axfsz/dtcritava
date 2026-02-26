import { getDictionary, type Locale } from "../../../../lib/i18n";

export default async function TermsPage({
  params
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  const dict = await getDictionary(locale);
  return (
    <section className="container">
      <h1>{dict.legal.terms}</h1>
      <div className="card">
        <p>All purchases are subject to our refund and subscription policies.</p>
        <p>Subscriptions renew automatically unless canceled before renewal.</p>
        <p>Use of the site implies acceptance of these terms.</p>
      </div>
    </section>
  );
}
