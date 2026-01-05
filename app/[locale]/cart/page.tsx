import { getDictionary, type Locale } from "@/src/lib/i18n";
import { CartClient } from "@/src/components/CartClient";

export default async function CartPage({ params }: { params: { locale: Locale } }) {
  const locale = params.locale;
  const dict = await getDictionary(locale);

  return (
    <div className="py-6 sm:py-10">
      <h1 className="text-2xl sm:text-3xl font-extrabold text-ink-900">{dict["cart.title"]}</h1>
      <CartClient locale={locale} dict={dict} />
    </div>
  );
}
