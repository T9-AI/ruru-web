"use client";

import Image from "next/image";
import Link from "next/link";
import { Heart, ShoppingBag, Eye } from "lucide-react";
import { Badge } from "@/src/components/ui/Badge";
import { Button } from "@/src/components/ui/Button";
import type { Product } from "@/src/types";
import { useShop } from "@/src/store/shop";
import { formatMoney } from "@/src/lib/i18n";
import { cn } from "@/src/lib/utils";

export function ProductCard({
  product,
  locale,
  dict,
  onQuickView,
}: {
  product: Product;
  locale: "ar" | "en";
  dict: Record<string, string>;
  onQuickView: (p: Product) => void;
}) {
  const { currency, wishlist, toggleWishlist, addToCart } = useShop();
  const name = locale === "ar" ? product.name_ar : product.name_en;
  const inWish = wishlist.includes(product.id);

  return (
    <div className="group rounded-2xl bg-white shadow-card border border-sand-200 overflow-hidden">
      <div className="relative">
        <div className="relative aspect-[4/5] bg-sand-100">
          <Image src={product.images[0]} alt={name} fill className="object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
        </div>

        <div className="absolute top-3 start-3 flex gap-2">
          {product.badge ? <Badge className="bg-blush-100 text-ink-900">{product.badge}</Badge> : null}
          {product.old_price_ils && product.old_price_ils > product.price_ils ? (
            <Badge className="bg-mint-100 text-ink-900">
              -{Math.round(((product.old_price_ils - product.price_ils) / product.old_price_ils) * 100)}%
            </Badge>
          ) : null}
        </div>

        <div className="absolute top-3 end-3 flex flex-col gap-2 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition">
          <button
            className={cn("h-10 w-10 rounded-xl2 bg-white/90 backdrop-blur border border-sand-200 inline-flex items-center justify-center hover:bg-white", inWish && "ring-2 ring-blush-200")}
            onClick={() => toggleWishlist(product.id)}
            aria-label="Wishlist"
          >
            <Heart className={cn("h-5 w-5", inWish ? "fill-blush-500 text-blush-500" : "text-ink-800")} />
          </button>

          <button
            className="h-10 w-10 rounded-xl2 bg-white/90 backdrop-blur border border-sand-200 inline-flex items-center justify-center hover:bg-white"
            onClick={() => onQuickView(product)}
            aria-label="Quick view"
          >
            <Eye className="h-5 w-5 text-ink-800" />
          </button>
        </div>
      </div>

      <div className="p-3 sm:p-4 flex flex-col gap-2">
        <Link href={`/${locale}/product/${product.id}`} className="font-medium text-ink-900 line-clamp-2 hover:underline">
          {name}
        </Link>

        <div className="flex items-baseline gap-2">
          <div className="text-lg font-semibold text-ink-900">{formatMoney(product.price_ils, currency)}</div>
          {product.old_price_ils && product.old_price_ils > product.price_ils ? (
            <div className="text-sm line-through text-ink-700/60">{formatMoney(product.old_price_ils, currency)}</div>
          ) : null}
        </div>

        <div className="pt-1 grid grid-cols-2 gap-2">
          <Button
            size="sm"
            onClick={() => addToCart({ id: product.id, name, price_ils: product.price_ils, image: product.images[0] }, 1)}
            className="gap-2"
          >
            <ShoppingBag className="h-4 w-4" />
            {dict["product.add_cart"] ?? "Add"}
          </Button>
          <Button size="sm" variant="outline" className="gap-2" onClick={() => onQuickView(product)}>
            <Eye className="h-4 w-4" />
            Quick
          </Button>
        </div>
      </div>
    </div>
  );
}
