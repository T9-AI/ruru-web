"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { Heart, Menu, Search, ShoppingBag, User } from "lucide-react";
import type { CategoryNode } from "@/src/types";
import { cn } from "@/src/lib/utils";
import { useShop } from "@/src/store/shop";
import { AuthModal } from "@/src/components/AuthModal";
import { MobileDrawer } from "@/src/components/MobileDrawer";
import { Input } from "@/src/components/ui/Input";

export function Header({
  locale,
  dict,
  categories,
}: {
  locale: "ar" | "en";
  dict: Record<string, string>;
  categories: CategoryNode[];
}) {
  const { cart, wishlist, currency, setCurrency } = useShop();
  const [authOpen, setAuthOpen] = useState(false);
  const [hasAdmin, setHasAdmin] = useState(false);
  const [drawer, setDrawer] = useState(false);
  const pathname = usePathname();
  const sp = useSearchParams();
  const [q, setQ] = useState(sp.get("q") ?? "");

  useEffect(() => {
    setHasAdmin(document.cookie.includes("admin_session="));
  }, []);

  useEffect(() => {
    // keep input synced
    setQ(sp.get("q") ?? "");
  }, [sp]);

  const otherLocale = locale === "ar" ? "en" : "ar";
  const switchedPath = useMemo(() => {
    // Replace /ar or /en at start
    const parts = (pathname ?? `/${locale}`).split("/");
    if (parts[1] === "ar" || parts[1] === "en") parts[1] = otherLocale;
    const newPath = parts.join("/") || `/${otherLocale}`;
    const qs = sp.toString();
    return qs ? `${newPath}?${qs}` : newPath;
  }, [pathname, sp, otherLocale]);

  const cartCount = cart.reduce((a, b) => a + b.qty, 0);

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-sand-200 bg-white/85 backdrop-blur">
        <div className="mx-auto max-w-6xl px-3 sm:px-6">
          <div className="h-16 flex items-center gap-3">
            <button
              className="sm:hidden h-10 w-10 rounded-xl2 border border-sand-200 inline-flex items-center justify-center hover:bg-sand-50"
              onClick={() => setDrawer(true)}
              aria-label="Menu"
            >
              <Menu className="h-5 w-5" />
            </button>

            <Link href={`/${locale}`} className="font-extrabold tracking-tight text-ink-900 text-lg">
              {dict["brand"]}
            </Link>

            <nav className="hidden sm:flex items-center gap-1 ms-2">
              <div className="relative group">
                <Link href={`/${locale}/shop`} className="px-3 py-2 rounded-xl2 hover:bg-sand-50 text-sm font-medium">
                  {dict["nav.shop_all"]}
                </Link>

                <div className={cn(
                  "absolute top-full start-0 mt-2 w-[720px] rounded-2xl bg-white shadow-soft border border-sand-200 p-4 opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto transition"
                )}>
                  <div className="grid grid-cols-3 gap-4">
                    {categories.map((c) => (
                      <div key={c.id}>
                        <div className="font-semibold text-ink-900 mb-2">{locale === "ar" ? c.name_ar : c.name_en}</div>
                        <div className="grid gap-1">
                          {(c.children ?? []).map((s) => (
                            <Link
                              key={s.id}
                              href={`/${locale}/shop?category=${c.id}&subcategory=${s.id}`}
                              className="text-sm text-ink-700 hover:text-ink-900 hover:underline"
                            >
                              {locale === "ar" ? s.name_ar : s.name_en}
                            </Link>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="pt-4 border-t border-sand-200 mt-4 flex items-center justify-between">
                    <div className="text-xs text-ink-700/70">
                      Premium • Fast • Clean
                    </div>
                    <Link href={`/${locale}/shop`} className="text-sm font-semibold underline">
                      {dict["nav.shop_all"]}
                    </Link>
                  </div>
                </div>
              </div>

              <Link href={`/${locale}/about`} className="px-3 py-2 rounded-xl2 hover:bg-sand-50 text-sm font-medium">
                {dict["nav.about"]}
              </Link>
              <Link href={`/${locale}/contact`} className="px-3 py-2 rounded-xl2 hover:bg-sand-50 text-sm font-medium">
                {dict["nav.contact"]}
              </Link>
              <Link href={`/${locale}/policies`} className="px-3 py-2 rounded-xl2 hover:bg-sand-50 text-sm font-medium">
                {dict["nav.policies"]}
              
              </Link>
            </nav>

            <div className="flex-1" />

            <div className="hidden md:flex items-center gap-2 w-[360px]">
              <div className="relative w-full">
                <Search className="h-4 w-4 absolute top-1/2 -translate-y-1/2 start-3 text-ink-700/70" />
                <Input
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  placeholder={dict["search.placeholder"]}
                  className="ps-9"
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      const params = new URLSearchParams(sp.toString());
                      if (q.trim()) params.set("q", q.trim());
                      else params.delete("q");
                      window.location.href = `/${locale}/shop?${params.toString()}`;
                    }
                  }}
                />
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                className="h-10 px-3 rounded-xl2 border border-sand-200 hover:bg-sand-50 text-sm"
                onClick={() => setCurrency(currency === "ILS" ? "USD" : "ILS")}
                aria-label="Currency"
                title="Currency"
              >
                {currency}
              </button>

              <Link
                className="h-10 px-3 rounded-xl2 border border-sand-200 hover:bg-sand-50 text-sm inline-flex items-center"
                href={switchedPath}
                aria-label="Language"
                title="Language"
              >
                {otherLocale.toUpperCase()}
              </Link>

              <button
                className="h-10 w-10 rounded-xl2 border border-sand-200 inline-flex items-center justify-center hover:bg-sand-50"
                onClick={() => setAuthOpen(true)}
                aria-label="Account"
              >
                <User className="h-5 w-5" />
              </button>

              <Link
                href={`/${locale}/wishlist`}
                className="relative h-10 w-10 rounded-xl2 border border-sand-200 inline-flex items-center justify-center hover:bg-sand-50"
                aria-label="Wishlist"
              >
                <Heart className="h-5 w-5" />
                {wishlist.length ? (
                  <span className="absolute -top-1 -end-1 h-5 min-w-5 px-1 rounded-full bg-blush-500 text-white text-[11px] flex items-center justify-center">
                    {wishlist.length}
                  </span>
                ) : null}
              </Link>

              <Link
                href={`/${locale}/cart`}
                className="relative h-10 w-10 rounded-xl2 border border-sand-200 inline-flex items-center justify-center hover:bg-sand-50"
                aria-label="Cart"
              >
                <ShoppingBag className="h-5 w-5" />
                {cartCount ? (
                  <span className="absolute -top-1 -end-1 h-5 min-w-5 px-1 rounded-full bg-ink-900 text-white text-[11px] flex items-center justify-center">
                    {cartCount}
                  </span>
                ) : null}
              </Link>

              {hasAdmin ? (
                <Link href={`/${locale}/admin`} className="px-3 py-2 rounded-xl2 hover:bg-sand-50 text-sm font-medium">
                  Admin
                </Link>
              ) : null}

            </div>
          </div>
        </div>
      </header>

      <AuthModal open={authOpen} onClose={() => setAuthOpen(false)} dict={dict} />
      <MobileDrawer open={drawer} onClose={() => setDrawer(false)} locale={locale} dict={dict} categories={categories} />
    </>
  );
}
