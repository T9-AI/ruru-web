import type { Locale } from "@/src/lib/i18n";
import { AdminShell } from "@/src/components/admin/AdminShell";
import { AdminCategoriesClient } from "@/src/components/admin/AdminCategoriesClient";
import { getCategories } from "@/src/lib/data";

export default async function AdminCategories({ params }: { params: { locale: Locale } }) {
  const locale = params.locale;
  const categories = getCategories();
  return (
    <AdminShell locale={locale as any} title={locale === "ar" ? "إدارة الفئات" : "Manage Categories"} active="categories">
      <AdminCategoriesClient locale={locale as any} initialCategories={categories} />
    </AdminShell>
  );
}
