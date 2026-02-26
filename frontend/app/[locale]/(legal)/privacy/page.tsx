import { getDictionary, type Locale } from "../../../../lib/i18n";

export default async function PrivacyPage({
  params
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  const dict = await getDictionary(locale);
  const legal = dict.legal as { privacy: string; privacyPoints?: string[] };
  const points = legal.privacyPoints || [
    "We collect only the data required to fulfill your orders.",
    "Payment data is processed securely by Stripe.",
    "You can request data deletion by contacting support."
  ];
  return (
    <section className="container">
      <h1>{legal.privacy}</h1>
      <div className="card">
        {points.map((item) => (
          <p key={item}>{item}</p>
        ))}
      </div>
    </section>
  );
}
