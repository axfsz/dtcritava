import type { Locale } from "../../../lib/i18n";
import AdminMetrics from "../../../components/AdminMetrics";

export default async function AdminPage({
  params
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  return (
    <section className="container">
      <h1>Admin Dashboard</h1>
      <AdminMetrics />
    </section>
  );
}
