"use client";

import { useState } from "react";
import type { Product } from "@/src/types";
import { ProductCard } from "@/src/components/ProductCard";
import { ProductQuickView } from "@/src/components/ProductQuickView";

export function ProductGrid({
  products,
  locale,
  dict,
}: {
  products: Product[];
  locale: "ar" | "en";
  dict: Record<string, string>;
}) {
  const [qv, setQv] = useState<{ open: boolean; product: Product | null }>({ open: false, product: null });

  return (
    <>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} locale={locale} dict={dict} onQuickView={(prod) => setQv({ open: true, product: prod })} />
        ))}
      </div>

      <ProductQuickView
        open={qv.open}
        onClose={() => setQv({ open: false, product: null })}
        product={qv.product}
        locale={locale}
        labels={{ add_cart: dict["product.add_cart"], buy_now: dict["product.buy_now"] }}
      />
    </>
  );
}
