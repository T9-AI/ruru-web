import { NextResponse } from "next/server";
import { requireAdmin } from "@/src/lib/adminGuard";
import { readJson, writeJson } from "@/src/lib/jsondb";
import type { Product } from "@/src/types";

const FILE = "products.json";

export async function PUT(req: Request, ctx: { params: { id: string } }) {
  const guard = requireAdmin();
  if (!guard.ok) return NextResponse.json({ ok: false, error: guard.error }, { status: 401 });

  const id = ctx.params.id;
  const body = (await req.json().catch(() => ({}))) as Partial<Product>;

  const products = readJson<Product[]>(FILE, []);
  const idx = products.findIndex((p) => p.id === id);
  if (idx < 0) return NextResponse.json({ ok: false, error: "not_found" }, { status: 404 });

  const updated: Product = {
    ...products[idx],
    ...body,
    id,
    price_ils: Number((body as any).price_ils ?? products[idx].price_ils),
    old_price_ils: Number((body as any).old_price_ils ?? (products[idx] as any).old_price_ils ?? 0),
    images: Array.isArray(body.images) && body.images.length ? body.images.map(String) : products[idx].images,
  };

  products[idx] = updated;
  writeJson(FILE, products);
  return NextResponse.json({ ok: true, product: updated });
}

export async function DELETE(_req: Request, ctx: { params: { id: string } }) {
  const guard = requireAdmin();
  if (!guard.ok) return NextResponse.json({ ok: false, error: guard.error }, { status: 401 });

  const id = ctx.params.id;
  const products = readJson<Product[]>(FILE, []);
  const next = products.filter((p) => p.id !== id);
  writeJson(FILE, next);
  return NextResponse.json({ ok: true });
}
