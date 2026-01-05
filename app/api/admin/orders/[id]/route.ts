import { NextResponse } from "next/server";
import { requireAdmin } from "@/src/lib/adminGuard";
import { readJson, writeJson } from "@/src/lib/jsondb";

const FILE = "orders.json";

export async function PUT(req: Request, ctx: { params: { id: string } }) {
  const guard = requireAdmin();
  if (!guard.ok) return NextResponse.json({ ok: false, error: guard.error }, { status: 401 });

  const id = ctx.params.id;
  const body = await req.json().catch(() => ({}));

  const orders = readJson<any[]>(FILE, []);
  const idx = orders.findIndex((o) => o.id === id);
  if (idx < 0) return NextResponse.json({ ok: false, error: "not_found" }, { status: 404 });

  orders[idx] = { ...orders[idx], status: String((body as any).status || orders[idx].status) };
  writeJson(FILE, orders);
  return NextResponse.json({ ok: true, order: orders[idx] });
}
