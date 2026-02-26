import { getDictionary, type Locale } from "../../../lib/i18n";
import SubscriptionPlans from "../../../components/SubscriptionPlans";

export default async function SubscriptionPage({
  params
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  const dict = await getDictionary(locale);
  return (
    <section className="container">
      <h1>{dict.subscription.title}</h1>
      <p>{dict.subscription.description}</p>
      <SubscriptionPlans locale={locale} />
    </section>
  );
}
