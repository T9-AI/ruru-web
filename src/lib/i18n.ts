export type Locale = "ar" | "en";

export const LOCALES: Locale[] = ["ar", "en"];

export function getDir(locale: Locale) {
  return locale === "ar" ? "rtl" : "ltr";
}

export async function getDictionary(locale: Locale) {
  // Dynamic import keeps bundles lean
  if (locale === "ar") return (await import("../i18n/ar.json")).default;
  return (await import("../i18n/en.json")).default;
}

export function t(dict: Record<string, string>, key: string, fallback?: string) {
  return dict[key] ?? fallback ?? key;
}

export type Currency = "ILS" | "USD";

export function formatMoney(amountIls: number, currency: Currency) {
  // Mock rate
  const rate = 0.27; // ILS -> USD approx (visual only)
  if (currency === "USD") {
    const usd = Math.round(amountIls * rate * 100) / 100;
    return `$${usd.toFixed(2)}`;
  }
  return `₪${amountIls}`;
}
