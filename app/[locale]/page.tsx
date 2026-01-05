import Image from "next/image";
import Link from "next/link";
import { getDictionary, type Locale } from "@/src/lib/i18n";
import { getCategories, getProducts, getSettings } from "@/src/lib/data";
import { Badge } from "@/src/components/ui/Badge";
import { Button } from "@/src/components/ui/Button";
import { ProductGrid } from "@/src/components/ProductGrid";

export default async function Home({ params }: { params: { locale: Locale } }) {
  const locale = params.locale;
  const dict = await getDictionary(locale);
  const categories = getCategories();
  const products = getProducts();
  const settings = getSettings();
  const best = products.slice(0, 8);
  const latest = [...products].sort((a, b) => b.created_at.localeCompare(a.created_at)).slice(0, 8);

  return (
    <div className="py-6 sm:py-10">
      {/* Hero */}
      <section className="rounded-3xl bg-white border border-sand-200 shadow-soft overflow-hidden">
        <div className="grid lg:grid-cols-2 gap-0">
          <div className="p-6 sm:p-10 flex flex-col justify-center gap-4">
            <Badge className="w-fit bg-blush-100 text-ink-900">Premium • Fast • Clean</Badge>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-ink-900 leading-tight">
              {dict["hero.title"]}
            </h1>
            <p className="text-sm sm:text-base text-ink-700 leading-relaxed max-w-xl">
              {dict["hero.subtitle"]}
            </p>
            <div className="flex flex-wrap gap-2 pt-2">
              <div className="px-4 py-2 rounded-xl2 bg-sand-100 text-sm">{dict["benefits.ship"]}</div>
              <div className="px-4 py-2 rounded-xl2 bg-sand-100 text-sm">{dict["benefits.exchange"]}</div>
              <div className="px-4 py-2 rounded-xl2 bg-sand-100 text-sm">{dict["benefits.whatsapp"]}</div>
            </div>
            <div className="pt-4 flex gap-2">
              <Link href={`/${locale}/shop`}>
                <Button size="lg">{dict["hero.cta"]}</Button>
              </Link>
              <Link href={`/${locale}/contact`}>
                <Button size="lg" variant="outline">{dict["nav.contact"]}</Button>
              </Link>
            </div>
          </div>

          <div className="relative min-h-[280px] sm:min-h-[420px]">
            <Image
              src={settings.hero_image}
              alt="Hero"
              fill
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink-900/30 to-transparent" />
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="mt-10">
        <div className="flex items-end justify-between gap-3 mb-4">
          <h2 className="text-xl sm:text-2xl font-extrabold text-ink-900">{dict["section.categories"]}</h2>
          <Link href={`/${locale}/shop`} className="text-sm font-semibold underline">{dict["nav.shop_all"]}</Link>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {categories.map((c, idx) => (
            <Link
              key={c.id}
              href={`/${locale}/shop?category=${c.id}`}
              className="group rounded-2xl bg-white border border-sand-200 shadow-card overflow-hidden"
            >
              <div className="p-5 flex items-center justify-between">
                <div>
                  <div className="text-lg font-semibold text-ink-900">
                    {locale === "ar" ? c.name_ar : c.name_en}
                  </div>
                  <div className="text-sm text-ink-700 mt-1 line-clamp-1">
                    {(c.children ?? []).slice(0, 3).map(s => locale === "ar" ? s.name_ar : s.name_en).join(" • ")}
                  </div>
                </div>
                <div className="h-12 w-12 rounded-2xl bg-sand-100 group-hover:bg-blush-100 transition" />
              </div>
              <div className="relative h-40">
                <Image
                  src={`https://picsum.photos/seed/cat${idx}/1200/700`}
                  alt="Category"
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Best sellers */}
      <section className="mt-12">
        <div className="flex items-end justify-between gap-3 mb-4">
          <h2 className="text-xl sm:text-2xl font-extrabold text-ink-900">{dict["section.best"]}</h2>
        </div>
        <ProductGrid locale={locale} dict={dict} products={best} />
      </section>

      {/* Deals */}
      <section className="mt-12">
        <div className="rounded-3xl bg-gradient-to-br from-sand-100 to-blush-50 border border-sand-200 p-6 sm:p-10 overflow-hidden">
          <div className="grid lg:grid-cols-2 gap-6 items-center">
            <div className="space-y-3">
              <Badge className="bg-white text-ink-900 w-fit">{dict["section.deal"]}</Badge>
              <div className="text-2xl sm:text-3xl font-extrabold text-ink-900">
                {locale === "ar" ? "خصومات حتى 35% على مختارات الأسبوع" : "Up to 35% off weekly picks"}
              </div>
              <p className="text-sm text-ink-700 leading-relaxed">
                {locale === "ar"
                  ? "اخترنا لك منتجات عملية وخامات فخمة بسعر أخف — لفترة محدودة."
                  : "Curated premium essentials at a lighter price — limited time."}
              </p>
              <Link href={`/${locale}/shop`}>
                <Button size="lg">{dict["nav.shop_all"]}</Button>
              </Link>
            </div>
            <div className="relative h-56 sm:h-72 rounded-3xl overflow-hidden shadow-soft">
              <Image
                src={settings.deal_image}
                alt="Deal"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* New arrivals */}
      <section className="mt-12">
        <div className="flex items-end justify-between gap-3 mb-4">
          <h2 className="text-xl sm:text-2xl font-extrabold text-ink-900">{dict["section.new"]}</h2>
        </div>
        <ProductGrid locale={locale} dict={dict} products={latest} />
      </section>

      {/* Testimonials */}
      <section className="mt-12 mb-4">
        <div className="grid lg:grid-cols-3 gap-4">
          {[
            { t: locale === "ar" ? "تجربة مرتبة وسريعة، والمنتج طلع أجمل من الصور." : "Fast, clean experience. Product looks even better than photos." },
            { t: locale === "ar" ? "خدمة واتساب ممتازة، ساعدوني بسرعة." : "WhatsApp support was amazing and quick." },
            { t: locale === "ar" ? "التغليف فخم… مناسب للهدايا." : "Premium packaging — perfect for gifts." },
          ].map((x, i) => (
            <div key={i} className="rounded-2xl bg-white border border-sand-200 shadow-card p-5">
              <div className="text-sm text-ink-700 leading-relaxed">“{x.t}”</div>
              <div className="mt-3 text-xs text-ink-700/70">{locale === "ar" ? "عميلة" : "Customer"} • ★★★★★</div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
