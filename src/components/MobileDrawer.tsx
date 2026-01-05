"use client";

import Link from "next/link";
import { Modal } from "@/src/components/ui/Modal";
import type { CategoryNode } from "@/src/types";

export function MobileDrawer({
  open,
  onClose,
  locale,
  dict,
  categories,
}: {
  open: boolean;
  onClose: () => void;
  locale: "ar" | "en";
  dict: Record<string, string>;
  categories: CategoryNode[];
}) {
  return (
    <Modal open={open} onClose={onClose} title={dict["nav.shop_all"]} className="sm:hidden">
      <div className="flex flex-col gap-3">
        <Link className="rounded-xl2 border border-sand-200 px-4 py-3 hover:bg-sand-50" href={`/${locale}/shop`} onClick={onClose}>
          {dict["nav.shop_all"]}
        </Link>
        {categories.map((c) => (
          <div key={c.id} className="rounded-xl2 border border-sand-200 overflow-hidden">
            <div className="px-4 py-3 font-semibold bg-sand-50">
              {locale === "ar" ? c.name_ar : c.name_en}
            </div>
            <div className="p-2 grid gap-1">
              {(c.children ?? []).map((s) => (
                <Link
                  key={s.id}
                  href={`/${locale}/shop?category=${c.id}&subcategory=${s.id}`}
                  onClick={onClose}
                  className="px-3 py-2 rounded-xl hover:bg-sand-50 text-sm"
                >
                  {locale === "ar" ? s.name_ar : s.name_en}
                </Link>
              ))}
            </div>
          </div>
        ))}
        <div className="grid grid-cols-2 gap-2 pt-2">
          <Link className="rounded-xl2 border border-sand-200 px-4 py-3 hover:bg-sand-50 text-center" href={`/${locale}/about`} onClick={onClose}>
            {dict["nav.about"]}
          </Link>
          <Link className="rounded-xl2 border border-sand-200 px-4 py-3 hover:bg-sand-50 text-center" href={`/${locale}/contact`} onClick={onClose}>
            {dict["nav.contact"]}
          </Link>
        </div>
      </div>
    </Modal>
  );
}
