import { getDictionary, type Locale } from "../../../../lib/i18n";

export default async function PrivacyPage({
  params
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  const dict = await getDictionary(locale);
  return (
    <section className="container">
      <h1>{dict.legal.privacy}</h1>
      <div className="card">
        <p>We collect only the data required to fulfill your orders.</p>
        <p>Payment data is processed securely by Stripe.</p>
        <p>You can request data deletion by contacting support.</p>
      </div>
    </section>
  );
}
