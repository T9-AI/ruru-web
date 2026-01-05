import type { Locale } from "@/src/lib/i18n";
import { AdminShell } from "@/src/components/admin/AdminShell";
import { AdminOrdersClient } from "@/src/components/admin/AdminOrdersClient";
import { getOrders } from "@/src/lib/data";

export default async function AdminOrders({ params }: { params: { locale: Locale } }) {
  const locale = params.locale;
  const orders = getOrders();
  return (
    <AdminShell locale={locale as any} title={locale === "ar" ? "إدارة الطلبات" : "Manage Orders"} active="orders">
      <AdminOrdersClient locale={locale as any} initialOrders={orders as any} />
    </AdminShell>
  );
}
