import type { MetadataRoute } from "next";
import { getProducts } from "@/src/lib/data";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "http://localhost:3000";
  const locales = ["ar", "en"] as const;

  const core = locales.flatMap((l) => ([
    { url: `${base}/${l}`, lastModified: new Date() },
    { url: `${base}/${l}/shop`, lastModified: new Date() },
    { url: `${base}/${l}/cart`, lastModified: new Date() },
    { url: `${base}/${l}/checkout`, lastModified: new Date() },
    { url: `${base}/${l}/about`, lastModified: new Date() },
    { url: `${base}/${l}/contact`, lastModified: new Date() },
    { url: `${base}/${l}/policies`, lastModified: new Date() },
    { url: `${base}/${l}/wishlist`, lastModified: new Date() },
  ]));

  const products = getProducts().slice(0, 80).flatMap((p) =>
    locales.map((l) => ({ url: `${base}/${l}/product/${p.id}`, lastModified: new Date(p.created_at) }))
  );

  return [...core, ...products];
}
