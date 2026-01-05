import { NextResponse } from "next/server";
import { getProducts } from "@/src/lib/data";

export async function GET(req: Request) {
  const url = new URL(req.url);
  const category = url.searchParams.get("category") || "";
  const q = (url.searchParams.get("q") || "").toLowerCase();
  const sort = url.searchParams.get("sort") || "popular";
  const minPrice = Number(url.searchParams.get("minPrice") || "0");
  const maxPrice = Number(url.searchParams.get("maxPrice") || "999999");

  let list = getProducts().filter((p) => {
    if (category && p.category !== category && p.subcategory !== category) return false;
    if (p.price_ils < minPrice || p.price_ils > maxPrice) return false;
    if (!q) return true;
    return (p.name_en + " " + p.name_ar).toLowerCase().includes(q);
  });

  if (sort === "new") list = [...list].sort((a, b) => b.created_at.localeCompare(a.created_at));
  else if (sort === "price_asc") list = [...list].sort((a, b) => a.price_ils - b.price_ils);
  else if (sort === "price_desc") list = [...list].sort((a, b) => b.price_ils - a.price_ils);
  else list = [...list].sort((a, b) => (b.rating * b.reviews) - (a.rating * a.reviews));

  return NextResponse.json({ ok: true, products: list });
}
