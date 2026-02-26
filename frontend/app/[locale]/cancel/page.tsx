import { getDictionary, type Locale } from "../../../lib/i18n";

export default async function CancelPage({
  params
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  const dict = await getDictionary(locale);
  const statusPages = (dict as { statusPages: { cancelTitle: string; cancelBody: string } }).statusPages;
  return (
    <section className="container">
      <h1>{statusPages.cancelTitle}</h1>
      <p>{statusPages.cancelBody}</p>
    </section>
  );
}
