import categories from "@/src/data/categories.json";
import products from "@/src/data/products.json";
import settings from "@/src/data/settings.json";
import orders from "@/src/data/orders.json";
import type { CategoryNode, Product } from "@/src/types";

export type StoreSettings = typeof settings;
export type Order = (typeof orders)[number];

export function getCategories(): CategoryNode[] {
  return categories as unknown as CategoryNode[];
}

export function getProducts(): Product[] {
  return products as unknown as Product[];
}

export function getProductById(id: string): Product | undefined {
  return getProducts().find((p) => p.id === id);
}

export function getSettings(): StoreSettings {
  return settings as unknown as StoreSettings;
}

export function getOrders(): Order[] {
  return orders as unknown as Order[];
}
