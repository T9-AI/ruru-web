import type { Locale } from "@/src/lib/i18n";
import { AdminShell } from "@/src/components/admin/AdminShell";
import { AdminSettingsClient } from "@/src/components/admin/AdminSettingsClient";
import { getSettings } from "@/src/lib/data";

export default async function AdminSettings({ params }: { params: { locale: Locale } }) {
  const locale = params.locale;
  const settings = getSettings();
  return (
    <AdminShell locale={locale as any} title={locale === "ar" ? "إعدادات المتجر" : "Store Settings"} active="settings">
      <AdminSettingsClient locale={locale as any} initialSettings={settings as any} />
    </AdminShell>
  );
}
