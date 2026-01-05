import { NextResponse } from "next/server";
import { readJson, writeJson, safeId } from "@/src/lib/jsondb";

const FILE = "orders.json";

export async function POST(req: Request) {
  const body = await req.json().catch(() => ({}));
  const orders = readJson<any[]>(FILE, []);

  const id = (body as any).order_id || `ORD-${safeId("")}`;
  const order = {
    id,
    created_at: new Date().toISOString(),
    status: "new",
    customer: (body as any).customer || {},
    items: (body as any).items || [],
    total_ils: Number((body as any).total_ils || 0),
    note: (body as any).note || "",
  };

  orders.unshift(order);
  writeJson(FILE, orders);

  return NextResponse.json({ ok: true, order_id: id, order });
}
