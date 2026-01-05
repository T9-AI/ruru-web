"use client";

import { useState } from "react";
import { Input } from "@/src/components/ui/Input";
import { Button } from "@/src/components/ui/Button";

type Settings = {
  store_name: string;
  whatsapp_phone: string;
  support_email: string;
  currency_default: "ILS" | "USD";
  hero_image: string;
  deal_image: string;
};

export function AdminSettingsClient({ locale, initialSettings }: { locale: "ar" | "en"; initialSettings: Settings }) {
  const [s, setS] = useState<Settings>(initialSettings);
  const [msg, setMsg] = useState("");

  return (
    <div className="grid gap-4 max-w-2xl">
      <div className="grid sm:grid-cols-2 gap-3">
        <div className="grid gap-2">
          <label className="text-xs text-ink-700">{locale === "ar" ? "اسم المتجر" : "Store name"}</label>
          <Input value={s.store_name} onChange={(e) => setS({ ...s, store_name: e.target.value })} />
        </div>
        <div className="grid gap-2">
          <label className="text-xs text-ink-700">{locale === "ar" ? "واتساب" : "WhatsApp"}</label>
          <Input value={s.whatsapp_phone} onChange={(e) => setS({ ...s, whatsapp_phone: e.target.value })} placeholder="+970..." />
        </div>
        <div className="grid gap-2 sm:col-span-2">
          <label className="text-xs text-ink-700">{locale === "ar" ? "إيميل الدعم" : "Support email"}</label>
          <Input value={s.support_email} onChange={(e) => setS({ ...s, support_email: e.target.value })} />
        </div>

        <div className="grid gap-2">
          <label className="text-xs text-ink-700">{locale === "ar" ? "عملة افتراضية" : "Default currency"}</label>
          <select
            className="h-11 w-full rounded-xl2 border border-sand-300 bg-white px-4 text-sm outline-none focus:ring-2 focus:ring-blush-200"
            value={s.currency_default}
            onChange={(e) => setS({ ...s, currency_default: e.target.value as any })}
          >
            <option value="ILS">ILS</option>
            <option value="USD">USD</option>
          </select>
        </div>

        <div className="grid gap-2 sm:col-span-2">
          <label className="text-xs text-ink-700">{locale === "ar" ? "Hero Image URL" : "Hero image URL"}</label>
          <Input value={s.hero_image} onChange={(e) => setS({ ...s, hero_image: e.target.value })} />
        </div>

        <div className="grid gap-2 sm:col-span-2">
          <label className="text-xs text-ink-700">{locale === "ar" ? "Deal Banner Image URL" : "Deal banner image URL"}</label>
          <Input value={s.deal_image} onChange={(e) => setS({ ...s, deal_image: e.target.value })} />
        </div>
      </div>

      <div className="flex gap-2">
        <Button
          onClick={async () => {
            setMsg("");
            const res = await fetch("/api/admin/settings", {
              method: "PUT",
              headers: { "content-type": "application/json" },
              body: JSON.stringify(s),
            });
            const data = await res.json();
            if (data.ok) setMsg(locale === "ar" ? "تم الحفظ ✅" : "Saved ✅");
            else setMsg(locale === "ar" ? "فشل الحفظ" : "Save failed");
            setTimeout(() => setMsg(""), 2500);
          }}
        >
          {locale === "ar" ? "حفظ" : "Save"}
        </Button>
        <Button
          variant="outline"
          onClick={async () => {
            const res = await fetch("/api/admin/settings", { cache: "no-store" });
            const data = await res.json();
            if (data.ok) setS(data.settings);
          }}
        >
          {locale === "ar" ? "إعادة تحميل" : "Reload"}
        </Button>
      </div>

      {msg ? <div className="text-sm text-mint-500">{msg}</div> : null}

      <div className="rounded-2xl border border-sand-200 bg-sand-50 p-4 text-xs text-ink-700/70">
        {locale === "ar"
          ? "ملاحظة: هذه النسخة تخزن الإعدادات في src/data/settings.json (لـ MVP)."
          : "Note: Settings are stored in src/data/settings.json (MVP)."}
      </div>
    </div>
  );
}
