"use client";

import { useMemo, useState } from "react";
import { Button } from "@/src/components/ui/Button";
import { Modal } from "@/src/components/ui/Modal";
import { Badge } from "@/src/components/ui/Badge";
import { Input } from "@/src/components/ui/Input";

type Order = {
  id: string;
  created_at: string;
  status: "new" | "processing" | "done" | "cancelled";
  customer: { name: string; phone: string; address: string };
  items: { id: string; name: string; qty: number; price_ils: number }[];
  total_ils: number;
  note?: string;
};

function statusLabel(locale: "ar" | "en", s: Order["status"]) {
  const map: any = {
    new: locale === "ar" ? "جديد" : "New",
    processing: locale === "ar" ? "قيد المعالجة" : "Processing",
    done: locale === "ar" ? "مكتمل" : "Done",
    cancelled: locale === "ar" ? "ملغي" : "Cancelled",
  };
  return map[s] ?? s;
}

export function AdminOrdersClient({ locale, initialOrders }: { locale: "ar" | "en"; initialOrders: Order[] }) {
  const [orders, setOrders] = useState<Order[]>(initialOrders);
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<Order | null>(null);

  const filtered = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return orders;
    return orders.filter((o) => (o.id + " " + o.customer.name + " " + o.customer.phone).toLowerCase().includes(s));
  }, [orders, q]);

  async function refresh() {
    const res = await fetch("/api/admin/orders", { cache: "no-store" });
    const data = await res.json();
    if (data.ok) setOrders(data.orders);
  }

  async function setStatus(id: string, status: Order["status"]) {
    const res = await fetch(`/api/admin/orders/${id}`, {
      method: "PUT",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ status }),
    });
    const data = await res.json();
    if (data.ok) await refresh();
  }

  return (
    <div className="grid gap-4">
      <div className="flex flex-col sm:flex-row gap-2 sm:items-center justify-between">
        <div className="max-w-md w-full">
          <div className="text-xs text-ink-700 mb-1">{locale === "ar" ? "بحث" : "Search"}</div>
          <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder={locale === "ar" ? "رقم طلب/عميل/هاتف…" : "Order/customer/phone…"} />
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={refresh}>{locale === "ar" ? "تحديث" : "Refresh"}</Button>
        </div>
      </div>

      <div className="rounded-2xl border border-sand-200 overflow-hidden bg-white">
        <div className="overflow-auto">
          <table className="min-w-[920px] w-full text-sm">
            <thead className="bg-sand-50 border-b border-sand-200">
              <tr className="text-xs text-ink-700/80">
                <th className="p-3 text-start">{locale === "ar" ? "رقم الطلب" : "Order"}</th>
                <th className="p-3 text-start">{locale === "ar" ? "العميل" : "Customer"}</th>
                <th className="p-3 text-start">{locale === "ar" ? "الإجمالي" : "Total"}</th>
                <th className="p-3 text-start">{locale === "ar" ? "الحالة" : "Status"}</th>
                <th className="p-3 text-end">{locale === "ar" ? "إجراءات" : "Actions"}</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((o) => (
                <tr key={o.id} className="border-b border-sand-200 last:border-b-0">
                  <td className="p-3 font-mono text-xs">
                    {o.id}
                    <div className="text-[11px] text-ink-700/60">{new Date(o.created_at).toLocaleString()}</div>
                  </td>
                  <td className="p-3">
                    <div className="font-semibold text-ink-900">{o.customer.name}</div>
                    <div className="text-xs text-ink-700/70">{o.customer.phone}</div>
                  </td>
                  <td className="p-3">₪{o.total_ils}</td>
                  <td className="p-3">
                    <Badge className={o.status === "new" ? "bg-blush-100" : o.status === "processing" ? "bg-sand-100" : o.status === "done" ? "bg-mint-100" : "bg-sand-200"}>
                      {statusLabel(locale, o.status)}
                    </Badge>
                  </td>
                  <td className="p-3 text-end">
                    <div className="flex justify-end gap-2">
                      <Button size="sm" variant="outline" onClick={() => { setActive(o); setOpen(true); }}>
                        {locale === "ar" ? "عرض" : "View"}
                      </Button>
                      <select
                        className="h-9 rounded-xl2 border border-sand-300 bg-white px-3 text-xs outline-none"
                        value={o.status}
                        onChange={(e) => setStatus(o.id, e.target.value as any)}
                      >
                        <option value="new">{statusLabel(locale, "new")}</option>
                        <option value="processing">{statusLabel(locale, "processing")}</option>
                        <option value="done">{statusLabel(locale, "done")}</option>
                        <option value="cancelled">{statusLabel(locale, "cancelled")}</option>
                      </select>
                    </div>
                  </td>
                </tr>
              ))}
              {!filtered.length ? (
                <tr>
                  <td className="p-6 text-center text-ink-700" colSpan={5}>
                    {locale === "ar" ? "لا يوجد نتائج" : "No results"}
                  </td>
                </tr>
              ) : null}
            </tbody>
          </table>
        </div>
      </div>

      <Modal open={open} onClose={() => { setOpen(false); setActive(null); }} title={locale === "ar" ? "تفاصيل الطلب" : "Order details"} className="sm:max-w-3xl">
        {active ? (
          <div className="grid gap-3 text-sm">
            <div className="rounded-2xl border border-sand-200 p-4">
              <div className="font-semibold text-ink-900">{locale === "ar" ? "عميل" : "Customer"}</div>
              <div className="mt-2 text-ink-700">
                <div><b className="text-ink-900">{active.customer.name}</b></div>
                <div>{active.customer.phone}</div>
                <div className="text-xs text-ink-700/70">{active.customer.address}</div>
              </div>
            </div>

            <div className="rounded-2xl border border-sand-200 p-4">
              <div className="font-semibold text-ink-900">{locale === "ar" ? "المنتجات" : "Items"}</div>
              <div className="mt-2 grid gap-2">
                {active.items.map((i, idx) => (
                  <div key={idx} className="flex items-center justify-between gap-2">
                    <div className="text-ink-900">
                      {i.name} <span className="text-ink-700/70">×{i.qty}</span>
                    </div>
                    <div className="font-semibold text-ink-900">₪{i.price_ils * i.qty}</div>
                  </div>
                ))}
                <div className="pt-3 mt-3 border-t border-sand-200 flex items-center justify-between">
                  <div className="text-ink-700">{locale === "ar" ? "الإجمالي" : "Total"}</div>
                  <div className="text-lg font-extrabold text-ink-900">₪{active.total_ils}</div>
                </div>
              </div>
            </div>

            {active.note ? (
              <div className="rounded-2xl border border-sand-200 p-4">
                <div className="font-semibold text-ink-900">{locale === "ar" ? "ملاحظة" : "Note"}</div>
                <div className="mt-2 text-ink-700">{active.note}</div>
              </div>
            ) : null}

            <div className="flex gap-2">
              <Button variant="outline" onClick={() => setOpen(false)}>{locale === "ar" ? "إغلاق" : "Close"}</Button>
              <a href={`https://wa.me/${active.customer.phone.replace("+","")}`} target="_blank" rel="noreferrer">
                <Button>{locale === "ar" ? "تواصل واتساب" : "WhatsApp"}</Button>
              </a>
            </div>
          </div>
        ) : null}
      </Modal>
    </div>
  );
}
