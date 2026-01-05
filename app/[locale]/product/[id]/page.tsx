import Image from "next/image";
import { notFound } from "next/navigation";
import { getDictionary, type Locale } from "@/src/lib/i18n";
import { getProductById } from "@/src/lib/data";
import { ProductDetailsClient } from "@/src/components/ProductDetailsClient";

export default async function ProductPage({ params }: { params: { locale: Locale; id: string } }) {
  const locale = params.locale;
  const dict = await getDictionary(locale);
  const product = getProductById(params.id);
  if (!product) return notFound();

  const name = locale === "ar" ? product.name_ar : product.name_en;

  return (
    <div className="py-6 sm:py-10">
      <div className="text-xs text-ink-700/70 mb-3">
        <a className="hover:underline" href={`/${locale}/shop`}>{dict["nav.shop_all"]}</a> / <span>{name}</span>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="grid gap-3">
          <div className="relative aspect-[4/5] rounded-3xl overflow-hidden bg-sand-100 border border-sand-200">
            <Image src={product.images[0]} alt={name} fill className="object-cover" priority />
          </div>
          <div className="grid grid-cols-3 gap-3">
            {product.images.slice(0, 3).map((img, i) => (
              <div key={i} className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-sand-100 border border-sand-200">
                <Image src={img} alt={`${name}-${i}`} fill className="object-cover" />
              </div>
            ))}
          </div>
        </div>

        <ProductDetailsClient locale={locale} dict={dict} product={product} />
      </div>
    </div>
  );
}
