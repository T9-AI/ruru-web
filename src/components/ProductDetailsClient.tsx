"use client";

import { useMemo, useState } from "react";
import type { Product } from "@/src/types";
import { Button } from "@/src/components/ui/Button";
import { Badge } from "@/src/components/ui/Badge";
import { useShop } from "@/src/store/shop";
import { formatMoney } from "@/src/lib/i18n";
import { Rating } from "@/src/components/Rating";

export function ProductDetailsClient({
  locale,
  dict,
  product,
}: {
  locale: "ar" | "en";
  dict: Record<string, string>;
  product: Product;
}) {
  const { currency, addToCart } = useShop();
  const name = locale === "ar" ? product.name_ar : product.name_en;
  const [qty, setQty] = useState(1);
  const [tab, setTab] = useState<"details" | "shipping" | "returns">("details");

  const content = useMemo(() => {
    if (tab === "shipping") {
      return locale === "ar"
        ? "الشحن خلال 2–5 أيام عمل (تجريبي). يتم التواصل عبر واتساب لتأكيد التفاصيل."
        : "Shipping in 2–5 business days (demo). We confirm details via WhatsApp.";
    }
    if (tab === "returns") {
      return locale === "ar"
        ? "يمكن الاستبدال خلال 7 أيام إذا كانت القطعة بحالتها الأصلية (تجريبي)."
        : "Exchange within 7 days if item is in original condition (demo).";
    }
    return locale === "ar" ? product.description_ar : product.description_en;
  }, [tab, locale, product]);

  return (
    <div className="rounded-3xl bg-white border border-sand-200 shadow-card p-5 sm:p-7">
      <div className="flex flex-wrap items-center gap-2">
        {product.badge ? <Badge className="bg-blush-100">{product.badge}</Badge> : null}
        <Rating value={product.rating} reviews={product.reviews} />
      </div>

      <h1 className="mt-2 text-2xl sm:text-3xl font-extrabold text-ink-900">{name}</h1>

      <div className="mt-3 flex items-baseline gap-2">
        <div className="text-2xl font-semibold text-ink-900">{formatMoney(product.price_ils, currency)}</div>
        {product.old_price_ils && product.old_price_ils > product.price_ils ? (
          <div className="text-sm line-through text-ink-700/60">{formatMoney(product.old_price_ils, currency)}</div>
        ) : null}
      </div>

      <div className="mt-5 grid sm:grid-cols-2 gap-3">
        <div>
          <div className="text-xs text-ink-700 mb-2">{locale === "ar" ? "الألوان" : "Colors"}</div>
          <div className="flex flex-wrap gap-2">
            {product.colors.map((c) => (
              <span key={c} className="px-3 py-2 rounded-xl2 border border-sand-300 text-xs">{c}</span>
            ))}
          </div>
        </div>
        <div>
          <div className="text-xs text-ink-700 mb-2">{locale === "ar" ? "المقاسات" : "Sizes"}</div>
          <div className="flex flex-wrap gap-2">
            {product.sizes.map((s) => (
              <span key={s} className="px-3 py-2 rounded-xl2 border border-sand-300 text-xs">{s}</span>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-5 flex items-center gap-3">
        <div className="flex items-center rounded-xl2 border border-sand-300 overflow-hidden">
          <button className="h-11 w-11 hover:bg-sand-50" onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Minus">-</button>
          <div className="h-11 w-12 inline-flex items-center justify-center text-sm">{qty}</div>
          <button className="h-11 w-11 hover:bg-sand-50" onClick={() => setQty((q) => q + 1)} aria-label="Plus">+</button>
        </div>

        <Button
          className="flex-1"
          onClick={() => addToCart({ id: product.id, name, price_ils: product.price_ils, image: product.images[0] }, qty)}
        >
          {dict["product.add_cart"]}
        </Button>

        <Button
          variant="outline"
          className="flex-1"
          onClick={() => {
            addToCart({ id: product.id, name, price_ils: product.price_ils, image: product.images[0] }, qty);
            window.location.href = `/${locale}/checkout`;
          }}
        >
          {dict["product.buy_now"]}
        </Button>
      </div>

      <div className="mt-6 border-t border-sand-200 pt-4">
        <div className="flex gap-2">
          <button
            className={`px-3 py-2 rounded-xl2 text-sm border ${tab === "details" ? "border-ink-900 bg-ink-900 text-white" : "border-sand-300 hover:bg-sand-50"}`}
            onClick={() => setTab("details")}
          >
            {dict["product.details"]}
          </button>
          <button
            className={`px-3 py-2 rounded-xl2 text-sm border ${tab === "shipping" ? "border-ink-900 bg-ink-900 text-white" : "border-sand-300 hover:bg-sand-50"}`}
            onClick={() => setTab("shipping")}
          >
            {dict["product.shipping"]}
          </button>
          <button
            className={`px-3 py-2 rounded-xl2 text-sm border ${tab === "returns" ? "border-ink-900 bg-ink-900 text-white" : "border-sand-300 hover:bg-sand-50"}`}
            onClick={() => setTab("returns")}
          >
            {dict["product.returns"]}
          </button>
        </div>

        <p className="mt-4 text-sm text-ink-700 leading-relaxed">{content}</p>
      </div>
    </div>
  );
}
