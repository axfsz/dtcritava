import { getDictionary, type Locale } from "../../../lib/i18n";
import PurchaseTracker from "../../../components/PurchaseTracker";

export default async function SuccessPage({
  params
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  const dict = await getDictionary(locale);
  const statusPages = (dict as { statusPages: { successTitle: string; successBody1: string; successBody2: string } }).statusPages;
  return (
    <section className="container">
      <PurchaseTracker />
      <h1>{statusPages.successTitle}</h1>
      <p>{statusPages.successBody1}</p>
      <p>{statusPages.successBody2}</p>
    </section>
  );
}
