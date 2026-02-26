import type { Locale } from "../../../lib/i18n";

export default async function CancelPage({
  params
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  return (
    <section className="container">
      <h1>Payment Canceled</h1>
      <p>Your checkout was canceled. You can resume anytime.</p>
    </section>
  );
}
