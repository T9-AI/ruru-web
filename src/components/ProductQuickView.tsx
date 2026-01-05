"use client";

import Image from "next/image";
import { Modal } from "@/src/components/ui/Modal";
import { Button } from "@/src/components/ui/Button";
import { Rating } from "@/src/components/Rating";
import type { Product } from "@/src/types";
import { useShop } from "@/src/store/shop";
import { formatMoney } from "@/src/lib/i18n";

export function ProductQuickView({
  open,
  onClose,
  product,
  labels,
  locale,
}: {
  open: boolean;
  onClose: () => void;
  product: Product | null;
  labels: { add_cart: string; buy_now: string };
  locale: "ar" | "en";
}) {
  const { currency, addToCart } = useShop();

  if (!product) return null;
  const name = locale === "ar" ? product.name_ar : product.name_en;

  return (
    <Modal open={open} onClose={onClose} title={name} className="sm:max-w-3xl">
      <div className="grid sm:grid-cols-2 gap-4">
        <div className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-sand-100">
          <Image src={product.images[0]} alt={name} fill className="object-cover" />
        </div>
        <div className="flex flex-col gap-3">
          <Rating value={product.rating} reviews={product.reviews} />
          <div className="text-2xl font-semibold text-ink-900">{formatMoney(product.price_ils, currency)}</div>
          <p className="text-sm text-ink-700 leading-relaxed">
            {locale === "ar" ? product.description_ar : product.description_en}
          </p>
          <div className="flex gap-2 pt-2">
            <Button
              className="flex-1"
              onClick={() => addToCart({ id: product.id, name, price_ils: product.price_ils, image: product.images[0] }, 1)}
            >
              {labels.add_cart}
            </Button>
            <Button
              variant="outline"
              className="flex-1"
              onClick={() => {
                addToCart({ id: product.id, name, price_ils: product.price_ils, image: product.images[0] }, 1);
                window.location.href = `/${locale}/checkout`;
              }}
            >
              {labels.buy_now}
            </Button>
          </div>
        </div>
      </div>
    </Modal>
  );
}
