"use client";

import Link from "next/link";
import { useMemo } from "react";
import { useShop } from "@/src/store/shop";
import products from "@/src/data/products.json";
import type { Product } from "@/src/types";
import { ProductGrid } from "@/src/components/ProductGrid";

export function WishlistClient({ locale, dict }: { locale: "ar" | "en"; dict: Record<string, string> }) {
  const { wishlist } = useShop();
  const all = products as unknown as Product[];
  const list = useMemo(() => all.filter((p) => wishlist.includes(p.id)), [all, wishlist]);

  if (!list.length) {
    return (
      <div className="mt-6 rounded-2xl border border-sand-200 bg-white p-8 text-center text-ink-700">
        {locale === "ar" ? "ما عندك منتجات مفضلة لسه." : "No wishlist items yet."}{" "}
        <Link className="underline font-semibold" href={`/${locale}/shop`}>
          {dict["nav.shop_all"]}
        </Link>
      </div>
    );
  }

  return <div className="mt-6"><ProductGrid locale={locale} dict={dict} products={list} /></div>;
}
