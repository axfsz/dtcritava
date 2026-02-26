import type { Locale } from "../../../lib/i18n";
import PurchaseTracker from "../../../components/PurchaseTracker";

export default async function SuccessPage({
  params
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  return (
    <section className="container">
      <PurchaseTracker />
      <h1>Payment Successful</h1>
      <p>Your ritual is confirmed. A receipt will arrive by email.</p>
      <p>Thank you for choosing RITAVA.</p>
    </section>
  );
}
