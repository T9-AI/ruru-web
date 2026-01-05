"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Currency, Locale } from "@/src/lib/i18n";

export type CartItem = {
  id: string;
  name: string;
  price_ils: number;
  qty: number;
  image: string;
};

type AuthState = {
  isAuthed: boolean;
  phone?: string;
};

type ShopState = {
  locale: Locale;
  currency: Currency;
  wishlist: string[];
  cart: CartItem[];
  auth: AuthState;

  setLocale: (l: Locale) => void;
  setCurrency: (c: Currency) => void;

  toggleWishlist: (id: string) => void;

  addToCart: (item: Omit<CartItem, "qty">, qty?: number) => void;
  removeFromCart: (id: string) => void;
  setQty: (id: string, qty: number) => void;
  clearCart: () => void;

  login: (phone: string) => void;
  logout: () => void;
};

export const useShop = create<ShopState>()(
  persist(
    (set, get) => ({
      locale: "ar",
      currency: "ILS",
      wishlist: [],
      cart: [],
      auth: { isAuthed: false },

      setLocale: (l) => set({ locale: l }),
      setCurrency: (c) => set({ currency: c }),

      toggleWishlist: (id) => {
        const w = new Set(get().wishlist);
        if (w.has(id)) w.delete(id);
        else w.add(id);
        set({ wishlist: Array.from(w) });
      },

      addToCart: (item, qty = 1) => {
        const cart = [...get().cart];
        const idx = cart.findIndex((c) => c.id === item.id);
        if (idx >= 0) {
          cart[idx] = { ...cart[idx], qty: cart[idx].qty + qty };
        } else {
          cart.push({ ...item, qty });
        }
        set({ cart });
      },

      removeFromCart: (id) => set({ cart: get().cart.filter((c) => c.id !== id) }),

      setQty: (id, qty) => {
        const q = Math.max(1, qty);
        set({ cart: get().cart.map((c) => (c.id === id ? { ...c, qty: q } : c)) });
      },

      clearCart: () => set({ cart: [] }),

      login: (phone) => set({ auth: { isAuthed: true, phone } }),
      logout: () => set({ auth: { isAuthed: false }, cart: [], wishlist: [] }),
    }),
    {
      name: "laraplus_shop",
      version: 1,
      partialize: (s) => ({
        locale: s.locale,
        currency: s.currency,
        wishlist: s.wishlist,
        cart: s.cart,
        auth: s.auth,
      }),
    }
  )
);
