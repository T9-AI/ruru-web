import { NextResponse } from "next/server";
import { requireAdmin } from "@/src/lib/adminGuard";
import { readJson, writeJson, safeId } from "@/src/lib/jsondb";
import type { Product } from "@/src/types";

const FILE = "products.json";

export async function GET() {
  const guard = requireAdmin();
  if (!guard.ok) return NextResponse.json({ ok: false, error: guard.error }, { status: 401 });

  const products = readJson<Product[]>(FILE, []);
  return NextResponse.json({ ok: true, products });
}

export async function POST(req: Request) {
  const guard = requireAdmin();
  if (!guard.ok) return NextResponse.json({ ok: false, error: guard.error }, { status: 401 });

  const body = (await req.json().catch(() => ({}))) as Partial<Product>;
  const products = readJson<Product[]>(FILE, []);
  const id = body.id && String(body.id).startsWith("p") ? String(body.id) : `p${safeId("")}`;

  const p: Product = {
    id,
    category: String(body.category || ""),
    subcategory: String(body.subcategory || ""),
    name_ar: String(body.name_ar || ""),
    name_en: String(body.name_en || ""),
    price_ils: Number(body.price_ils || 0),
    old_price_ils: Number(body.old_price_ils || 0),
    rating: Number(body.rating || 4.8),
    reviews: Number(body.reviews || 10),
    badge: String(body.badge || ""),
    images: Array.isArray(body.images) && body.images.length ? body.images.map(String) : ["https://picsum.photos/seed/newp/900/1100"],
    colors: Array.isArray(body.colors) ? body.colors.map(String) : ["Cream"],
    sizes: Array.isArray(body.sizes) ? body.sizes.map(String) : ["M"],
    description_ar: String(body.description_ar || ""),
    description_en: String(body.description_en || ""),
    created_at: String(body.created_at || new Date().toISOString().slice(0, 10)),
  };

  products.unshift(p);
  writeJson(FILE, products);
  return NextResponse.json({ ok: true, product: p });
}
