"use client";

import { useMemo, useState } from "react";
import type { CategoryNode, Product } from "@/src/types";
import { Input } from "@/src/components/ui/Input";
import { Button } from "@/src/components/ui/Button";
import { Modal } from "@/src/components/ui/Modal";

function emptyProduct(): Partial<Product> {
  return {
    name_ar: "",
    name_en: "",
    category: "",
    subcategory: "",
    price_ils: 99,
    old_price_ils: 0,
    rating: 4.7,
    reviews: 12,
    badge: "",
    images: ["https://picsum.photos/seed/newp/900/1100"],
    colors: ["Cream"],
    sizes: ["M"],
    description_ar: "وصف تجريبي…",
    description_en: "Demo description…",
    created_at: new Date().toISOString().slice(0, 10),
  };
}

export function AdminProductsClient({
  locale,
  categories,
  initialProducts,
}: {
  locale: "ar" | "en";
  categories: CategoryNode[];
  initialProducts: Product[];
}) {
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Partial<Product> | null>(null);
  const [busy, setBusy] = useState(false);

  const filtered = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return products;
    return products.filter(
      (p) => (p.name_ar + " " + p.name_en).toLowerCase().includes(s) || p.id.toLowerCase().includes(s)
    );
  }, [products, q]);

  async function refreshFromServer() {
    const res = await fetch("/api/admin/products", { cache: "no-store" });
    const data = await res.json();
    if (data.ok) setProducts(data.products);
  }

  return (
    <div className="grid gap-4">
      <div className="flex flex-col sm:flex-row gap-2 sm:items-center justify-between">
        <div className="max-w-md w-full">
          <div className="text-xs text-ink-700 mb-1">{locale === "ar" ? "بحث" : "Search"}</div>
          <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder={locale === "ar" ? "اسم/ID…" : "Name/ID…"} />
        </div>

        <div className="flex gap-2">
          <Button variant="outline" onClick={refreshFromServer}>
            {locale === "ar" ? "تحديث" : "Refresh"}
          </Button>
          <Button
            onClick={() => {
              setEditing(emptyProduct());
              setOpen(true);
            }}
          >
            {locale === "ar" ? "إضافة منتج" : "Add product"}
          </Button>
        </div>
      </div>

      <div className="rounded-2xl border border-sand-200 overflow-hidden bg-white">
        <div className="overflow-auto">
          <table className="min-w-[920px] w-full text-sm">
            <thead className="bg-sand-50 border-b border-sand-200">
              <tr className="text-xs text-ink-700/80">
                <th className="p-3 text-start">ID</th>
                <th className="p-3 text-start">{locale === "ar" ? "الاسم" : "Name"}</th>
                <th className="p-3 text-start">{locale === "ar" ? "السعر" : "Price"}</th>
                <th className="p-3 text-start">{locale === "ar" ? "الفئة" : "Category"}</th>
                <th className="p-3 text-start">{locale === "ar" ? "تاريخ" : "Date"}</th>
                <th className="p-3 text-end">{locale === "ar" ? "إجراءات" : "Actions"}</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((p) => (
                <tr key={p.id} className="border-b border-sand-200 last:border-b-0">
                  <td className="p-3 font-mono text-xs">{p.id}</td>
                  <td className="p-3">
                    <div className="font-semibold text-ink-900">{locale === "ar" ? p.name_ar : p.name_en}</div>
                    <div className="text-xs text-ink-700/70 line-clamp-1">{locale === "ar" ? p.name_en : p.name_ar}</div>
                  </td>
                  <td className="p-3">₪{p.price_ils}</td>
                  <td className="p-3">
                    <div className="text-xs text-ink-700">
                      {p.category} / {p.subcategory}
                    </div>
                  </td>
                  <td className="p-3 text-xs">{p.created_at}</td>
                  <td className="p-3 text-end">
                    <div className="flex justify-end gap-2">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => {
                          setEditing(p);
                          setOpen(true);
                        }}
                      >
                        {locale === "ar" ? "تعديل" : "Edit"}
                      </Button>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={async () => {
                          if (!confirm(locale === "ar" ? "حذف المنتج؟" : "Delete product?")) return;
                          setBusy(true);
                          try {
                            const res = await fetch(`/api/admin/products/${p.id}`, { method: "DELETE" });
                            const data = await res.json();
                            if (data.ok) await refreshFromServer();
                          } finally {
                            setBusy(false);
                          }
                        }}
                      >
                        {locale === "ar" ? "حذف" : "Delete"}
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
              {!filtered.length ? (
                <tr>
                  <td className="p-6 text-center text-ink-700" colSpan={6}>
                    {locale === "ar" ? "لا يوجد نتائج" : "No results"}
                  </td>
                </tr>
              ) : null}
            </tbody>
          </table>
        </div>
      </div>

      <Modal
        open={open}
        onClose={() => {
          setOpen(false);
          setEditing(null);
        }}
        title={locale === "ar" ? "المنتج" : "Product"}
        className="sm:max-w-3xl"
      >
        {editing ? (
          <div className="grid gap-3">
            <div className="grid sm:grid-cols-2 gap-3">
              <div className="grid gap-2">
                <label className="text-xs text-ink-700">{locale === "ar" ? "الاسم عربي" : "Arabic name"}</label>
                <Input value={String(editing.name_ar ?? "")} onChange={(e) => setEditing({ ...editing, name_ar: e.target.value })} />
              </div>
              <div className="grid gap-2">
                <label className="text-xs text-ink-700">{locale === "ar" ? "الاسم English" : "English name"}</label>
                <Input value={String(editing.name_en ?? "")} onChange={(e) => setEditing({ ...editing, name_en: e.target.value })} />
              </div>

              <div className="grid gap-2">
                <label className="text-xs text-ink-700">{locale === "ar" ? "السعر (ILS)" : "Price (ILS)"}</label>
                <Input value={String(editing.price_ils ?? 0)} onChange={(e) => setEditing({ ...editing, price_ils: Number(e.target.value || 0) })} />
              </div>
              <div className="grid gap-2">
                <label className="text-xs text-ink-700">{locale === "ar" ? "سعر قبل" : "Old price"}</label>
                <Input value={String(editing.old_price_ils ?? 0)} onChange={(e) => setEditing({ ...editing, old_price_ils: Number(e.target.value || 0) })} />
              </div>

              <div className="grid gap-2">
                <label className="text-xs text-ink-700">{locale === "ar" ? "الفئة" : "Category"}</label>
                <select
                  className="h-11 w-full rounded-xl2 border border-sand-300 bg-white px-4 text-sm outline-none focus:ring-2 focus:ring-blush-200"
                  value={String(editing.category ?? "")}
                  onChange={(e) => setEditing({ ...editing, category: e.target.value, subcategory: "" })}
                >
                  <option value="">{locale === "ar" ? "اختر" : "Select"}</option>
                  {categories.map((c) => (
                    <option key={c.id} value={c.id}>
                      {locale === "ar" ? c.name_ar : c.name_en}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid gap-2">
                <label className="text-xs text-ink-700">{locale === "ar" ? "الفرعي" : "Subcategory"}</label>
                <select
                  className="h-11 w-full rounded-xl2 border border-sand-300 bg-white px-4 text-sm outline-none focus:ring-2 focus:ring-blush-200"
                  value={String(editing.subcategory ?? "")}
                  onChange={(e) => setEditing({ ...editing, subcategory: e.target.value })}
                >
                  <option value="">{locale === "ar" ? "اختر" : "Select"}</option>
                  {categories
                    .find((c) => c.id === editing.category)
                    ?.children?.map((s) => (
                      <option key={s.id} value={s.id}>
                        {locale === "ar" ? s.name_ar : s.name_en}
                      </option>
                    ))}
                </select>
              </div>

              <div className="grid gap-2 sm:col-span-2">
                <label className="text-xs text-ink-700">{locale === "ar" ? "رابط الصورة" : "Image URL"}</label>
                <Input value={String(editing.images?.[0] ?? "")} onChange={(e) => setEditing({ ...editing, images: [e.target.value] })} />
              </div>

              <div className="grid gap-2 sm:col-span-2">
                <label className="text-xs text-ink-700">{locale === "ar" ? "وصف عربي" : "Arabic description"}</label>
                <textarea
                  className="min-h-[90px] w-full rounded-xl2 border border-sand-300 bg-white px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-blush-200"
                  value={String(editing.description_ar ?? "")}
                  onChange={(e) => setEditing({ ...editing, description_ar: e.target.value })}
                />
              </div>
              <div className="grid gap-2 sm:col-span-2">
                <label className="text-xs text-ink-700">{locale === "ar" ? "وصف English" : "English description"}</label>
                <textarea
                  className="min-h-[90px] w-full rounded-xl2 border border-sand-300 bg-white px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-blush-200"
                  value={String(editing.description_en ?? "")}
                  onChange={(e) => setEditing({ ...editing, description_en: e.target.value })}
                />
              </div>
            </div>

            <div className="pt-2 flex gap-2">
              <Button
                disabled={busy}
                onClick={async () => {
                  setBusy(true);
                  try {
                    const isEdit = !!(editing as any).id;
                    const url = isEdit ? `/api/admin/products/${(editing as any).id}` : `/api/admin/products`;
                    const method = isEdit ? "PUT" : "POST";
                    const res = await fetch(url, {
                      method,
                      headers: { "content-type": "application/json" },
                      body: JSON.stringify(editing),
                    });
                    const data = await res.json();
                    if (data.ok) {
                      await refreshFromServer();
                      setOpen(false);
                      setEditing(null);
                    } else {
                      alert(locale === "ar" ? "فشل الحفظ" : "Save failed");
                    }
                  } finally {
                    setBusy(false);
                  }
                }}
              >
                {locale === "ar" ? "حفظ" : "Save"}
              </Button>
              <Button variant="outline" onClick={() => { setOpen(false); setEditing(null); }}>
                {locale === "ar" ? "إلغاء" : "Cancel"}
              </Button>
            </div>
          </div>
        ) : null}
      </Modal>
    </div>
  );
}
