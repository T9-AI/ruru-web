import { getDictionary, type Locale } from "@/src/lib/i18n";
import { Badge } from "@/src/components/ui/Badge";

export default async function AboutPage({ params }: { params: { locale: Locale } }) {
  const locale = params.locale;
  const dict = await getDictionary(locale);

  return (
    <div className="py-6 sm:py-10">
      <h1 className="text-2xl sm:text-3xl font-extrabold text-ink-900">{dict["nav.about"]}</h1>

      <div className="mt-6 rounded-3xl border border-sand-200 bg-white p-6 sm:p-8 shadow-card">
        <Badge className="bg-blush-100 w-fit">Premium • UX • Speed</Badge>
        <p className="mt-4 text-sm sm:text-base text-ink-700 leading-relaxed">
          {locale === "ar"
            ? "Lara+ متجر إلكتروني حديث مبني على تجربة مستخدم ممتازة، تصميم نظيف، وسرعة عالية. هدفنا نخلي التسوق بسيط وفخم بنفس الوقت."
            : "Lara+ is a modern e-commerce experience focused on clean design, speed, and premium UX."}
        </p>
        <p className="mt-3 text-sm text-ink-700 leading-relaxed">
          {locale === "ar"
            ? "هذا مشروع Demo جاهز للتطوير وربطه بدفع حقيقي ومخزون وشحن."
            : "This is a demo project ready to be extended with real payments, inventory, and shipping."}
        </p>
      </div>
    </div>
  );
}
