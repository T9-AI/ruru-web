import type { Locale } from "@/src/lib/i18n";
import { getCategories, getProducts, getOrders, getSettings } from "@/src/lib/data";
import { AdminShell } from "@/src/components/admin/AdminShell";
import { AdminStat } from "@/src/components/admin/AdminStat";

export default async function AdminHome({ params }: { params: { locale: Locale } }) {
  const locale = params.locale;
  const categories = getCategories();
  const products = getProducts();
  const orders = getOrders();
  const settings = getSettings();

  const totalOrders = orders.length;
  const newOrders = (orders as any).filter((o: any) => o.status === "new").length;
  const totalIls = (orders as any).reduce((s: number, o: any) => s + (o.total_ils || 0), 0);

  return (
    <AdminShell locale={locale as any} title={locale === "ar" ? "لوحة التحكم" : "Dashboard"} active="dashboard">
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <AdminStat label={locale === "ar" ? "عدد المنتجات" : "Products"} value={String(products.length)} />
        <AdminStat label={locale === "ar" ? "عدد الفئات" : "Categories"} value={String(categories.length)} hint={locale === "ar" ? "مع فروعها" : "with subcategories"} />
        <AdminStat label={locale === "ar" ? "الطلبات" : "Orders"} value={String(totalOrders)} hint={locale === "ar" ? `جديدة: ${newOrders}` : `new: ${newOrders}`} />
        <AdminStat label={locale === "ar" ? "إجمالي مبيعات تجريبي" : "Demo revenue"} value={`₪${totalIls}`} hint={"seed data"} />
      </div>

      <div className="mt-6 grid lg:grid-cols-2 gap-4">
        <div className="rounded-2xl bg-white border border-sand-200 shadow-card p-5">
          <div className="font-semibold text-ink-900">{locale === "ar" ? "حالة النظام" : "System status"}</div>
          <ul className="mt-3 text-sm text-ink-700 list-disc ps-5 space-y-2">
            <li>{locale === "ar" ? "المتجر جاهز: Home/Shop/Product/Cart/Checkout." : "Store ready: Home/Shop/Product/Cart/Checkout."}</li>
            <li>{locale === "ar" ? "اللغات AR/EN + RTL/LTR شغّال." : "AR/EN + RTL/LTR enabled."}</li>
            <li>{locale === "ar" ? "Dashboard كاملة: Products/Categories/Orders/Settings." : "Dashboard complete: Products/Categories/Orders/Settings."}</li>
            <li>{locale === "ar" ? "التخزين: JSON داخل src/data." : "Storage: JSON in src/data."}</li>
          </ul>
        </div>

        <div className="rounded-2xl bg-white border border-sand-200 shadow-card p-5">
          <div className="font-semibold text-ink-900">{locale === "ar" ? "إعدادات سريعة" : "Quick settings"}</div>
          <div className="mt-3 text-sm text-ink-700 grid gap-2">
            <div><span className="text-ink-700/70">{locale === "ar" ? "اسم المتجر:" : "Store name:"}</span> <b className="text-ink-900">{settings.store_name}</b></div>
            <div><span className="text-ink-700/70">{locale === "ar" ? "واتساب:" : "WhatsApp:"}</span> <b className="text-ink-900">{settings.whatsapp_phone}</b></div>
            <div><span className="text-ink-700/70">{locale === "ar" ? "إيميل:" : "Email:"}</span> <b className="text-ink-900">{settings.support_email}</b></div>
          </div>
          <a href={`/${locale}/admin/settings`} className="mt-4 inline-block underline text-sm font-semibold">
            {locale === "ar" ? "تعديل الإعدادات" : "Edit settings"}
          </a>
        </div>
      </div>
    </AdminShell>
  );
}
