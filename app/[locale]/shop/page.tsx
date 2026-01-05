import { getDictionary, type Locale } from "@/src/lib/i18n";
import { ShopClient } from "@/src/components/ShopClient";
import { getCategories, getProducts } from "@/src/lib/data";

export default async function ShopPage({
  params,
  searchParams,
}: {
  params: { locale: Locale };
  searchParams: Record<string, string | string[] | undefined>;
}) {
  const locale = params.locale;
  const dict = await getDictionary(locale);
  const categories = getCategories();
  const products = getProducts();

  return (
    <div className="py-6 sm:py-10">
      <h1 className="text-2xl sm:text-3xl font-extrabold text-ink-900">{dict["shop.title"]}</h1>
      <ShopClient locale={locale} dict={dict} categories={categories} initialProducts={products} searchParams={searchParams} />
    </div>
  );
}
