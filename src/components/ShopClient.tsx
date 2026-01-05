"use client";

import { useMemo, useState } from "react";
import type { CategoryNode, Product } from "@/src/types";
import { ProductGrid } from "@/src/components/ProductGrid";
import { Input } from "@/src/components/ui/Input";
import { Button } from "@/src/components/ui/Button";
import { Modal } from "@/src/components/ui/Modal";

type Sort = "popular" | "new" | "price_asc" | "price_desc";

function parseNumber(v: any, fallback: number) {
  const n = Number(v);
  return Number.isFinite(n) ? n : fallback;
}

export function ShopClient({
  locale,
  dict,
  categories,
  initialProducts,
  searchParams,
}: {
  locale: "ar" | "en";
  dict: Record<string, string>;
  categories: CategoryNode[];
  initialProducts: Product[];
  searchParams: Record<string, string | string[] | undefined>;
}) {
  const [filterOpen, setFilterOpen] = useState(false);

  const q0 = typeof searchParams.q === "string" ? searchParams.q : "";
  const cat0 = typeof searchParams.category === "string" ? searchParams.category : "";
  const sub0 = typeof searchParams.subcategory === "string" ? searchParams.subcategory : "";
  const sort0 = (typeof searchParams.sort === "string" ? searchParams.sort : "popular") as Sort;
  const min0 = parseNumber(searchParams.minPrice, 0);
  const max0 = parseNumber(searchParams.maxPrice, 9999);

  const [q, setQ] = useState(q0);
  const [category, setCategory] = useState(cat0);
  const [subcategory, setSubcategory] = useState(sub0);
  const [sort, setSort] = useState<Sort>(sort0);
  const [minPrice, setMinPrice] = useState(min0);
  const [maxPrice, setMaxPrice] = useState(max0);

  const filtered = useMemo(() => {
    const s = q.trim().toLowerCase();
    let list = initialProducts.filter((p) => {
      if (category && p.category !== category) return false;
      if (subcategory && p.subcategory !== subcategory) return false;
      if (p.price_ils < minPrice) return false;
      if (p.price_ils > maxPrice) return false;
      if (!s) return true;
      const name = (locale === "ar" ? p.name_ar : p.name_en).toLowerCase();
      return name.includes(s);
    });

    if (sort === "new") {
      list = [...list].sort((a, b) => b.created_at.localeCompare(a.created_at));
    } else if (sort === "price_asc") {
      list = [...list].sort((a, b) => a.price_ils - b.price_ils);
    } else if (sort === "price_desc") {
      list = [...list].sort((a, b) => b.price_ils - a.price_ils);
    } else {
      // popular mock: rating then reviews
      list = [...list].sort((a, b) => (b.rating * b.reviews) - (a.rating * a.reviews));
    }

    return list;
  }, [initialProducts, q, category, subcategory, minPrice, maxPrice, sort, locale]);

  const breadcrumbs = useMemo(() => {
    const cat = categories.find((c) => c.id === category);
    const sub = cat?.children?.find((s) => s.id === subcategory);
    const segs = [
      { label: dict["nav.shop_all"], href: `/${locale}/shop` },
      ...(cat ? [{ label: locale === "ar" ? cat.name_ar : cat.name_en, href: `/${locale}/shop?category=${cat.id}` }] : []),
      ...(sub ? [{ label: locale === "ar" ? sub.name_ar : sub.name_en, href: `/${locale}/shop?category=${cat?.id}&subcategory=${sub.id}` }] : []),
    ];
    return segs;
  }, [categories, category, subcategory, dict, locale]);

  function applyToUrl() {
    const params = new URLSearchParams();
    if (q.trim()) params.set("q", q.trim());
    if (category) params.set("category", category);
    if (subcategory) params.set("subcategory", subcategory);
    if (sort) params.set("sort", sort);
    if (minPrice > 0) params.set("minPrice", String(minPrice));
    if (maxPrice < 9999) params.set("maxPrice", String(maxPrice));
    window.history.replaceState(null, "", `/${locale}/shop?${params.toString()}`);
  }

  return (
    <div className="mt-5">
      {/* Breadcrumbs */}
      <div className="text-xs text-ink-700/70 flex flex-wrap items-center gap-2">
        {breadcrumbs.map((b, i) => (
          <span key={i} className="flex items-center gap-2">
            <a className="hover:underline" href={b.href}>{b.label}</a>
            {i < breadcrumbs.length - 1 ? <span>/</span> : null}
          </span>
        ))}
      </div>

      {/* Toolbar */}
      <div className="mt-4 flex flex-col lg:flex-row gap-3 lg:items-end lg:justify-between">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 flex-1">
          <div>
            <div className="text-xs text-ink-700 mb-1">{dict["shop.search"]}</div>
            <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder={dict["search.placeholder"]} />
          </div>

          <div>
            <div className="text-xs text-ink-700 mb-1">{dict["shop.sort"]}</div>
            <select
              className="h-11 w-full rounded-xl2 border border-sand-300 bg-white px-4 text-sm outline-none focus:ring-2 focus:ring-blush-200"
              value={sort}
              onChange={(e) => setSort(e.target.value as Sort)}
            >
              <option value="popular">{locale === "ar" ? "الأكثر شعبية" : "Popular"}</option>
              <option value="new">{locale === "ar" ? "الأحدث" : "Newest"}</option>
              <option value="price_asc">{locale === "ar" ? "السعر: من الأقل" : "Price: Low"}</option>
              <option value="price_desc">{locale === "ar" ? "السعر: من الأعلى" : "Price: High"}</option>
            </select>
          </div>

          <div className="hidden lg:block">
            <div className="text-xs text-ink-700 mb-1">{locale === "ar" ? "الفئة" : "Category"}</div>
            <select
              className="h-11 w-full rounded-xl2 border border-sand-300 bg-white px-4 text-sm outline-none focus:ring-2 focus:ring-blush-200"
              value={subcategory || category}
              onChange={(e) => {
                const v = e.target.value;
                const found = categories.find((c) => c.id === v);
                if (found) {
                  setCategory(found.id);
                  setSubcategory("");
                  return;
                }
                // find sub
                for (const c of categories) {
                  const s = c.children?.find((x) => x.id === v);
                  if (s) {
                    setCategory(c.id);
                    setSubcategory(s.id);
                    break;
                  }
                }
              }}
            >
              <option value="">{locale === "ar" ? "الكل" : "All"}</option>
              {categories.map((c) => (
                <optgroup key={c.id} label={locale === "ar" ? c.name_ar : c.name_en}>
                  <option value={c.id}>{locale === "ar" ? `${c.name_ar} (الكل)` : `${c.name_en} (All)`}</option>
                  {(c.children ?? []).map((s) => (
                    <option key={s.id} value={s.id}>
                      {locale === "ar" ? s.name_ar : s.name_en}
                    </option>
                  ))}
                </optgroup>
              ))}
            </select>
          </div>
        </div>

        <div className="flex gap-2">
          <Button variant="outline" className="lg:hidden" onClick={() => setFilterOpen(true)}>
            {dict["shop.filter"]}
          </Button>
          <Button
            onClick={() => {
              applyToUrl();
            }}
          >
            {locale === "ar" ? "تطبيق" : "Apply"}
          </Button>
        </div>
      </div>

      {/* Desktop filters */}
      <div className="hidden lg:grid grid-cols-2 gap-3 mt-4 p-4 rounded-2xl bg-white border border-sand-200 shadow-card">
        <div>
          <div className="text-xs text-ink-700 mb-2">{dict["shop.price"]} (₪)</div>
          <div className="flex items-center gap-3">
            <input type="range" min={0} max={400} value={minPrice} onChange={(e) => setMinPrice(Number(e.target.value))} className="w-full" />
            <div className="text-xs w-16 text-center">{minPrice}</div>
          </div>
          <div className="flex items-center gap-3 mt-2">
            <input type="range" min={0} max={400} value={maxPrice} onChange={(e) => setMaxPrice(Number(e.target.value))} className="w-full" />
            <div className="text-xs w-16 text-center">{maxPrice}</div>
          </div>
          <div className="text-[11px] text-ink-700/70 mt-2">
            {locale === "ar" ? "ملاحظة: فلتر سعر تجريبي على الداتا الحالية." : "Note: Demo price filter on seeded data."}
          </div>
        </div>

        <div>
          <div className="text-xs text-ink-700 mb-2">{locale === "ar" ? "فئات فرعية" : "Subcategories"}</div>
          <div className="flex flex-wrap gap-2">
            {categories.flatMap((c) => (c.children ?? []).map((s) => ({ c, s }))).slice(0, 12).map(({ c, s }) => {
              const active = subcategory === s.id;
              return (
                <button
                  key={s.id}
                  className={`px-3 py-2 rounded-xl2 text-xs border ${active ? "border-ink-900 bg-ink-900 text-white" : "border-sand-300 hover:bg-sand-50"}`}
                  onClick={() => {
                    setCategory(c.id);
                    setSubcategory(active ? "" : s.id);
                  }}
                >
                  {locale === "ar" ? s.name_ar : s.name_en}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Results */}
      <div className="mt-6">
        {filtered.length ? (
          <ProductGrid locale={locale} dict={dict} products={filtered} />
        ) : (
          <div className="rounded-2xl border border-sand-200 bg-white p-8 text-center text-ink-700">
            {dict["shop.no_results"]}
          </div>
        )}
      </div>

      {/* Mobile filter modal */}
      <Modal open={filterOpen} onClose={() => setFilterOpen(false)} title={dict["shop.filter"]} className="sm:hidden">
        <div className="grid gap-4">
          <div>
            <div className="text-xs text-ink-700 mb-2">{locale === "ar" ? "الفئة" : "Category"}</div>
            <select
              className="h-11 w-full rounded-xl2 border border-sand-300 bg-white px-4 text-sm outline-none focus:ring-2 focus:ring-blush-200"
              value={subcategory || category}
              onChange={(e) => {
                const v = e.target.value;
                const found = categories.find((c) => c.id === v);
                if (found) { setCategory(found.id); setSubcategory(""); return; }
                for (const c of categories) {
                  const s = c.children?.find((x) => x.id === v);
                  if (s) { setCategory(c.id); setSubcategory(s.id); break; }
                }
              }}
            >
              <option value="">{locale === "ar" ? "الكل" : "All"}</option>
              {categories.map((c) => (
                <optgroup key={c.id} label={locale === "ar" ? c.name_ar : c.name_en}>
                  <option value={c.id}>{locale === "ar" ? `${c.name_ar} (الكل)` : `${c.name_en} (All)`}</option>
                  {(c.children ?? []).map((s) => (
                    <option key={s.id} value={s.id}>{locale === "ar" ? s.name_ar : s.name_en}</option>
                  ))}
                </optgroup>
              ))}
            </select>
          </div>

          <div>
            <div className="text-xs text-ink-700 mb-2">{dict["shop.price"]} (₪)</div>
            <div className="flex items-center gap-3">
              <input type="range" min={0} max={400} value={minPrice} onChange={(e) => setMinPrice(Number(e.target.value))} className="w-full" />
              <div className="text-xs w-16 text-center">{minPrice}</div>
            </div>
            <div className="flex items-center gap-3 mt-2">
              <input type="range" min={0} max={400} value={maxPrice} onChange={(e) => setMaxPrice(Number(e.target.value))} className="w-full" />
              <div className="text-xs w-16 text-center">{maxPrice}</div>
            </div>
          </div>

          <Button
            onClick={() => {
              setFilterOpen(false);
              applyToUrl();
            }}
          >
            {locale === "ar" ? "تطبيق" : "Apply"}
          </Button>
        </div>
      </Modal>
    </div>
  );
}
