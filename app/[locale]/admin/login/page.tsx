import type { Locale } from "@/src/lib/i18n";
import { AdminLoginClient } from "@/src/components/admin/AdminLoginClient";

export default async function AdminLogin({ params }: { params: { locale: Locale } }) {
  const locale = params.locale;
  return (
    <div className="py-10">
      <div className="mx-auto max-w-md rounded-3xl bg-white border border-sand-200 shadow-soft overflow-hidden">
        <div className="p-6 border-b border-sand-200">
          <div className="text-xs text-ink-700/70">{locale === "ar" ? "لوحة الإدارة" : "Admin Dashboard"}</div>
          <h1 className="mt-1 text-2xl font-extrabold text-ink-900">{locale === "ar" ? "تسجيل دخول الأدمن" : "Admin Login"}</h1>
          <p className="mt-2 text-sm text-ink-700 leading-relaxed">
            {locale === "ar"
              ? "دخول سريع لإدارة المنتجات والفئات والطلبات والإعدادات."
              : "Quick access to manage products, categories, orders, and settings."}
          </p>
        </div>
        <div className="p-6">
          <AdminLoginClient locale={locale as any} />
        </div>
      </div>
    </div>
  );
}
