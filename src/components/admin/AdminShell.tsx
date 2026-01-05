import Link from "next/link";
import { getSettings } from "@/src/lib/data";

export function AdminShell({
  locale,
  title,
  children,
  active,
}: {
  locale: "ar" | "en";
  title: string;
  active: "dashboard" | "products" | "categories" | "orders" | "settings";
  children: React.ReactNode;
}) {
  const settings = getSettings();
  const tabs = [
    { key: "dashboard", href: `/${locale}/admin`, label: locale === "ar" ? "لوحة التحكم" : "Dashboard" },
    { key: "products", href: `/${locale}/admin/products`, label: locale === "ar" ? "المنتجات" : "Products" },
    { key: "categories", href: `/${locale}/admin/categories`, label: locale === "ar" ? "الفئات" : "Categories" },
    { key: "orders", href: `/${locale}/admin/orders`, label: locale === "ar" ? "الطلبات" : "Orders" },
    { key: "settings", href: `/${locale}/admin/settings`, label: locale === "ar" ? "الإعدادات" : "Settings" },
  ] as const;

  return (
    <div className="py-6 sm:py-10">
      <div className="rounded-3xl bg-white border border-sand-200 shadow-soft overflow-hidden">
        <div className="px-5 sm:px-7 py-5 border-b border-sand-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="text-xs text-ink-700/70">{locale === "ar" ? "لوحة الإدارة" : "Admin Panel"}</div>
            <div className="text-2xl font-extrabold text-ink-900">{title}</div>
            <div className="text-xs text-ink-700/70 mt-1">{settings.store_name} • JSON Storage • MVP</div>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={`/${locale}`}
              className="h-10 px-4 rounded-xl2 border border-sand-300 hover:bg-sand-50 text-sm inline-flex items-center"
            >
              {locale === "ar" ? "عرض المتجر" : "View Store"}
            </a>
            <form action={`/${locale}/admin/logout`} method="post">
              <button className="h-10 px-4 rounded-xl2 bg-ink-900 text-white hover:bg-ink-800 text-sm">
                {locale === "ar" ? "تسجيل خروج" : "Logout"}
              </button>
            </form>
          </div>
        </div>

        <div className="px-5 sm:px-7 py-4 border-b border-sand-200 bg-sand-50">
          <div className="flex flex-wrap gap-2">
            {tabs.map((t) => (
              <Link
                key={t.key}
                href={t.href}
                className={`px-3 py-2 rounded-xl2 text-sm border ${
                  active === (t.key as any) ? "border-ink-900 bg-ink-900 text-white" : "border-sand-300 hover:bg-white"
                }`}
              >
                {t.label}
              </Link>
            ))}
          </div>
        </div>

        <div className="p-5 sm:p-7">{children}</div>
      </div>
    </div>
  );
}
