import { getDictionary, type Locale } from "../../../lib/i18n";
import { products } from "../../../lib/products";
import SubscriptionPlans from "../../../components/SubscriptionPlans";

export default async function SubscriptionPage({
  params
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  const dict = await getDictionary(locale);
  const dictProducts = dict.products as Record<string, { name: string }> | undefined;
  const subscriptionLabels = (dict as unknown as { subscriptionPlans: any }).subscriptionPlans;
  const localizedProducts = products.map((product) => ({
    slug: product.slug,
    name: dictProducts?.[product.slug]?.name || product.name,
    priceMYR: product.priceMYR,
    priceSGD: product.priceSGD
  }));
  return (
    <section className="container">
      <h1>{dict.subscription.title}</h1>
      <p>{dict.subscription.description}</p>
      <SubscriptionPlans locale={locale} products={localizedProducts} labels={subscriptionLabels} />
    </section>
  );
}
