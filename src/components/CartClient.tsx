"use client";

import Image from "next/image";
import Link from "next/link";
import { Trash2 } from "lucide-react";
import { Button } from "@/src/components/ui/Button";
import { useShop } from "@/src/store/shop";
import { formatMoney } from "@/src/lib/i18n";

export function CartClient({ locale, dict }: { locale: "ar" | "en"; dict: Record<string, string> }) {
  const { cart, currency, setQty, removeFromCart } = useShop();
  const totalIls = cart.reduce((s, i) => s + i.price_ils * i.qty, 0);

  if (!cart.length) {
    return (
      <div className="mt-6 rounded-2xl border border-sand-200 bg-white p-8 text-center text-ink-700">
        {dict["cart.empty"]}{" "}
        <Link className="underline font-semibold" href={`/${locale}/shop`}>
          {dict["nav.shop_all"]}
        </Link>
      </div>
    );
  }

  return (
    <div className="mt-6 grid lg:grid-cols-3 gap-4">
      <div className="lg:col-span-2 rounded-2xl bg-white border border-sand-200 shadow-card overflow-hidden">
        {cart.map((item) => (
          <div key={item.id} className="p-4 border-b border-sand-200 last:border-b-0 flex gap-3">
            <div className="relative h-24 w-20 rounded-2xl overflow-hidden bg-sand-100 border border-sand-200">
              <Image src={item.image} alt={item.name} fill className="object-cover" />
            </div>

            <div className="flex-1">
              <div className="font-semibold text-ink-900">{item.name}</div>
              <div className="text-sm text-ink-700 mt-1">{formatMoney(item.price_ils, currency)}</div>

              <div className="mt-3 flex items-center justify-between">
                <div className="flex items-center rounded-xl2 border border-sand-300 overflow-hidden">
                  <button className="h-10 w-10 hover:bg-sand-50" onClick={() => setQty(item.id, item.qty - 1)}>-</button>
                  <div className="h-10 w-12 inline-flex items-center justify-center text-sm">{item.qty}</div>
                  <button className="h-10 w-10 hover:bg-sand-50" onClick={() => setQty(item.id, item.qty + 1)}>+</button>
                </div>

                <button className="h-10 w-10 rounded-xl2 hover:bg-sand-50 inline-flex items-center justify-center" onClick={() => removeFromCart(item.id)} aria-label="Remove">
                  <Trash2 className="h-5 w-5" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="rounded-2xl bg-white border border-sand-200 shadow-card p-4 h-fit">
        <div className="font-semibold text-ink-900">{dict["checkout.summary"]}</div>
        <div className="mt-3 text-sm text-ink-700 flex items-center justify-between">
          <span>{locale === "ar" ? "الإجمالي" : "Total"}</span>
          <span className="font-semibold text-ink-900">{formatMoney(totalIls, currency)}</span>
        </div>
        <div className="mt-2 text-xs text-ink-700/70">
          {locale === "ar" ? "الدفع تجريبي (Placeholder)." : "Payment is demo placeholder."}
        </div>

        <Link href={`/${locale}/checkout`} className="block mt-4">
          <Button className="w-full">{dict["cart.checkout"]}</Button>
        </Link>
      </div>
    </div>
  );
}
