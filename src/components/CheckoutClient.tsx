"use client";

import { useMemo, useState } from "react";
import { getSettings } from "@/src/lib/data";
import Link from "next/link";
import { Button } from "@/src/components/ui/Button";
import { Input } from "@/src/components/ui/Input";
import { useShop } from "@/src/store/shop";
import { formatMoney } from "@/src/lib/i18n";

export function CheckoutClient({ locale, dict }: { locale: "ar" | "en"; dict: Record<string, string> }) {
  const settings = getSettings();
  const { cart, currency, clearCart } = useShop();
  const totalIls = useMemo(() => cart.reduce((s, i) => s + i.price_ils * i.qty, 0), [cart]);
  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");
  const [note, setNote] = useState("");
  const [done, setDone] = useState(false);

  if (!cart.length && !done) {
    return (
      <div className="mt-6 rounded-2xl border border-sand-200 bg-white p-8 text-center text-ink-700">
        {dict["cart.empty"]}{" "}
        <Link className="underline font-semibold" href={`/${locale}/shop`}>
          {dict["nav.shop_all"]}
        </Link>
      </div>
    );
  }

  if (done) {
    return (
      <div className="mt-6 rounded-3xl border border-sand-200 bg-white p-8 shadow-card">
        <div className="text-2xl font-extrabold text-ink-900">{locale === "ar" ? "تم استلام الطلب ✅" : "Order received ✅"}</div>
        <div className="mt-2 text-sm text-ink-700">
          {locale === "ar"
            ? "هذا تدفق تجريبي. عادةً سيتم إرسال تأكيد عبر واتساب."
            : "This is a demo flow. Normally we would confirm via WhatsApp."}
        </div>
        <div className="mt-5">
          <Link href={`/${locale}/shop`}>
            <Button>{dict["nav.shop_all"]}</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mt-6 grid lg:grid-cols-3 gap-4">
      <div className="lg:col-span-2 rounded-2xl bg-white border border-sand-200 shadow-card p-5">
        <div className="font-semibold text-ink-900 mb-4">{locale === "ar" ? "بيانات الشحن" : "Shipping details"}</div>
        <div className="grid sm:grid-cols-2 gap-3">
          <div className="grid gap-2">
            <label className="text-xs text-ink-700">{locale === "ar" ? "الاسم" : "Name"}</label>
            <Input value={name} onChange={(e) => setName(e.target.value)} placeholder={locale === "ar" ? "اسمك" : "Your name"} />
          </div>
          <div className="grid gap-2">
            <label className="text-xs text-ink-700">{locale === "ar" ? "الهاتف" : "Phone"}</label>
            <Input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+970 59..." />
          </div>
          <div className="grid gap-2 sm:col-span-2">
            <label className="text-xs text-ink-700">{locale === "ar" ? "العنوان" : "Address"}</label>
            <Input value={address} onChange={(e) => setAddress(e.target.value)} placeholder={locale === "ar" ? "المدينة، الشارع..." : "City, street..."} />
          </div>
          <div className="grid gap-2 sm:col-span-2">
            <label className="text-xs text-ink-700">{locale === "ar" ? "ملاحظة" : "Note"}</label>
            <Input value={note} onChange={(e) => setNote(e.target.value)} placeholder={locale === "ar" ? "أي تفاصيل إضافية..." : "Any extra details..."} />
          </div>
        </div>

        <div className="mt-5 rounded-2xl bg-sand-50 border border-sand-200 p-4">
          <div className="text-sm font-semibold text-ink-900">{locale === "ar" ? "الدفع" : "Payment"}</div>
          <div className="text-sm text-ink-700 mt-1">
            {locale === "ar"
              ? "Placeholder: الدفع غير مفعل. سيتم تأكيد الطلب عبر واتساب."
              : "Placeholder: payment not enabled. Order will be confirmed via WhatsApp."}
          </div>
        </div>

        <div className="mt-5">
          <Button
            className="w-full"
            onClick={async () => {
              if (!name.trim() || !address.trim() || !phone.trim()) return;
              // Mock submit
await fetch("/api/orders", {
  method: "POST",
  headers: { "content-type": "application/json" },
  body: JSON.stringify({
    customer: { name, phone, address },
    items: cart.map((i) => ({ id: i.id, name: i.name, qty: i.qty, price_ils: i.price_ils })),
    total_ils: totalIls,
    note,
  }),
});

clearCart();
setDone(true);
            }}
          >
            {locale === "ar" ? "تأكيد الطلب" : "Place order"}
          </Button>
        </div>
      </div>

      <div className="rounded-2xl bg-white border border-sand-200 shadow-card p-5 h-fit">
        <div className="font-semibold text-ink-900">{dict["checkout.summary"]}</div>
        <div className="mt-3 grid gap-2">
          {cart.map((i) => (
            <div key={i.id} className="flex items-start justify-between gap-2 text-sm">
              <div className="text-ink-900">{i.name} <span className="text-ink-700/70">×{i.qty}</span></div>
              <div className="font-semibold text-ink-900">{formatMoney(i.price_ils * i.qty, currency)}</div>
            </div>
          ))}
        </div>
        <div className="mt-4 pt-4 border-t border-sand-200 flex items-center justify-between">
          <div className="text-sm text-ink-700">{locale === "ar" ? "الإجمالي" : "Total"}</div>
          <div className="text-lg font-extrabold text-ink-900">{formatMoney(totalIls, currency)}</div>
        </div>

        <a
          href={`https://wa.me/${settings.whatsapp_phone.replace("+","")}`}
          target="_blank"
          rel="noreferrer"
          className="mt-4 block"
        >
          <Button variant="outline" className="w-full">
            {locale === "ar" ? "تأكيد عبر واتساب" : "Confirm via WhatsApp"}
          </Button>
        </a>
      </div>
    </div>
  );
}
