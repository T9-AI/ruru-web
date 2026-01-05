import type { Locale } from "@/src/lib/i18n";
import { AdminShell } from "@/src/components/admin/AdminShell";
import { AdminProductsClient } from "@/src/components/admin/AdminProductsClient";
import { getCategories, getProducts } from "@/src/lib/data";

export default async function AdminProducts({ params }: { params: { locale: Locale } }) {
  const locale = params.locale;
  const categories = getCategories();
  const products = getProducts();
  return (
    <AdminShell locale={locale as any} title={locale === "ar" ? "إدارة المنتجات" : "Manage Products"} active="products">
      <AdminProductsClient locale={locale as any} categories={categories} initialProducts={products} />
    </AdminShell>
  );
}
