"use client";

import { useMemo, useState } from "react";
import type { CategoryNode } from "@/src/types";
import { Input } from "@/src/components/ui/Input";
import { Button } from "@/src/components/ui/Button";
import { Modal } from "@/src/components/ui/Modal";

type Draft = {
  id?: string;
  name_ar: string;
  name_en: string;
  children: { id: string; name_ar: string; name_en: string }[];
};

function emptyCat(): Draft {
  return { name_ar: "", name_en: "", children: [{ id: "", name_ar: "", name_en: "" }] };
}

export function AdminCategoriesClient({
  locale,
  initialCategories,
}: {
  locale: "ar" | "en";
  initialCategories: CategoryNode[];
}) {
  const [cats, setCats] = useState<CategoryNode[]>(initialCategories);
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState<Draft | null>(null);

  const filtered = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return cats;
    return cats.filter((c) => (c.name_ar + " " + c.name_en + " " + c.id).toLowerCase().includes(s));
  }, [cats, q]);

  async function refreshFromServer() {
    const res = await fetch("/api/admin/categories", { cache: "no-store" });
    const data = await res.json();
    if (data.ok) setCats(data.categories);
  }

  function fromNode(c: CategoryNode): Draft {
    return {
      id: c.id,
      name_ar: c.name_ar,
      name_en: c.name_en,
      children: (c.children ?? []).map((s) => ({ id: s.id, name_ar: s.name_ar, name_en: s.name_en })),
    };
  }

  return (
    <div className="grid gap-4">
      <div className="flex flex-col sm:flex-row gap-2 sm:items-center justify-between">
        <div className="max-w-md w-full">
          <div className="text-xs text-ink-700 mb-1">{locale === "ar" ? "بحث" : "Search"}</div>
          <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder={locale === "ar" ? "فئة/ID…" : "Category/ID…"} />
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={refreshFromServer}>
            {locale === "ar" ? "تحديث" : "Refresh"}
          </Button>
          <Button onClick={() => { setDraft(emptyCat()); setOpen(true); }}>
            {locale === "ar" ? "إضافة فئة" : "Add category"}
          </Button>
        </div>
      </div>

      <div className="rounded-2xl border border-sand-200 overflow-hidden bg-white">
        <div className="overflow-auto">
          <table className="min-w-[880px] w-full text-sm">
            <thead className="bg-sand-50 border-b border-sand-200">
              <tr className="text-xs text-ink-700/80">
                <th className="p-3 text-start">ID</th>
                <th className="p-3 text-start">{locale === "ar" ? "الاسم" : "Name"}</th>
                <th className="p-3 text-start">{locale === "ar" ? "فروع" : "Subcats"}</th>
                <th className="p-3 text-end">{locale === "ar" ? "إجراءات" : "Actions"}</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((c) => (
                <tr key={c.id} className="border-b border-sand-200 last:border-b-0">
                  <td className="p-3 font-mono text-xs">{c.id}</td>
                  <td className="p-3">
                    <div className="font-semibold text-ink-900">{locale === "ar" ? c.name_ar : c.name_en}</div>
                    <div className="text-xs text-ink-700/70">{locale === "ar" ? c.name_en : c.name_ar}</div>
                  </td>
                  <td className="p-3 text-xs text-ink-700">
                    {(c.children ?? []).map((s) => s.id).join(", ") || "—"}
                  </td>
                  <td className="p-3 text-end">
                    <div className="flex justify-end gap-2">
                      <Button size="sm" variant="outline" onClick={() => { setDraft(fromNode(c)); setOpen(true); }}>
                        {locale === "ar" ? "تعديل" : "Edit"}
                      </Button>
                      <Button size="sm" variant="ghost" onClick={async () => {
                        if (!confirm(locale === "ar" ? "حذف الفئة؟" : "Delete category?")) return;
                        const res = await fetch(`/api/admin/categories/${c.id}`, { method: "DELETE" });
                        const data = await res.json();
                        if (data.ok) await refreshFromServer();
                      }}>
                        {locale === "ar" ? "حذف" : "Delete"}
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
              {!filtered.length ? (
                <tr>
                  <td className="p-6 text-center text-ink-700" colSpan={4}>
                    {locale === "ar" ? "لا يوجد نتائج" : "No results"}
                  </td>
                </tr>
              ) : null}
            </tbody>
          </table>
        </div>
      </div>

      <Modal open={open} onClose={() => { setOpen(false); setDraft(null); }} title={locale === "ar" ? "الفئة" : "Category"} className="sm:max-w-3xl">
        {draft ? (
          <div className="grid gap-3">
            <div className="grid sm:grid-cols-2 gap-3">
              <div className="grid gap-2">
                <label className="text-xs text-ink-700">{locale === "ar" ? "اسم عربي" : "Arabic name"}</label>
                <Input value={draft.name_ar} onChange={(e) => setDraft({ ...draft, name_ar: e.target.value })} />
              </div>
              <div className="grid gap-2">
                <label className="text-xs text-ink-700">{locale === "ar" ? "اسم English" : "English name"}</label>
                <Input value={draft.name_en} onChange={(e) => setDraft({ ...draft, name_en: e.target.value })} />
              </div>
            </div>

            <div className="rounded-2xl border border-sand-200 p-4">
              <div className="font-semibold text-ink-900">{locale === "ar" ? "الفئات الفرعية" : "Subcategories"}</div>
              <div className="mt-3 grid gap-2">
                {draft.children.map((s, idx) => (
                  <div key={idx} className="grid sm:grid-cols-3 gap-2">
                    <Input value={s.id} onChange={(e) => {
                      const children = [...draft.children];
                      children[idx] = { ...children[idx], id: e.target.value };
                      setDraft({ ...draft, children });
                    }} placeholder="id-like: silk-scarves" />
                    <Input value={s.name_ar} onChange={(e) => {
                      const children = [...draft.children];
                      children[idx] = { ...children[idx], name_ar: e.target.value };
                      setDraft({ ...draft, children });
                    }} placeholder={locale === "ar" ? "اسم عربي" : "Arabic"} />
                    <Input value={s.name_en} onChange={(e) => {
                      const children = [...draft.children];
                      children[idx] = { ...children[idx], name_en: e.target.value };
                      setDraft({ ...draft, children });
                    }} placeholder="English" />
                  </div>
                ))}
              </div>

              <div className="mt-3 flex gap-2">
                <Button variant="outline" onClick={() => setDraft({ ...draft, children: [...draft.children, { id: "", name_ar: "", name_en: "" }] })}>
                  {locale === "ar" ? "إضافة فرع" : "Add subcat"}
                </Button>
                <Button variant="ghost" onClick={() => setDraft({ ...draft, children: draft.children.length > 1 ? draft.children.slice(0, -1) : draft.children })}>
                  {locale === "ar" ? "حذف آخر فرع" : "Remove last"}
                </Button>
              </div>
            </div>

            <div className="pt-2 flex gap-2">
              <Button onClick={async () => {
                const isEdit = !!draft.id;
                const url = isEdit ? `/api/admin/categories/${draft.id}` : `/api/admin/categories`;
                const method = isEdit ? "PUT" : "POST";
                const res = await fetch(url, {
                  method,
                  headers: { "content-type": "application/json" },
                  body: JSON.stringify(draft),
                });
                const data = await res.json();
                if (data.ok) {
                  await refreshFromServer();
                  setOpen(false); setDraft(null);
                } else {
                  alert(locale === "ar" ? "فشل الحفظ" : "Save failed");
                }
              }}>
                {locale === "ar" ? "حفظ" : "Save"}
              </Button>
              <Button variant="outline" onClick={() => { setOpen(false); setDraft(null); }}>
                {locale === "ar" ? "إلغاء" : "Cancel"}
              </Button>
            </div>
          </div>
        ) : null}
      </Modal>
    </div>
  );
}
