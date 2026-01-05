import { getDictionary, type Locale } from "@/src/lib/i18n";
import { Badge } from "@/src/components/ui/Badge";

export default async function PoliciesPage({ params }: { params: { locale: Locale } }) {
  const locale = params.locale;
  const dict = await getDictionary(locale);

  return (
    <div className="py-6 sm:py-10">
      <h1 className="text-2xl sm:text-3xl font-extrabold text-ink-900">{dict["nav.policies"]}</h1>

      <div className="mt-6 grid lg:grid-cols-2 gap-4">
        <div className="rounded-3xl border border-sand-200 bg-white p-6 shadow-card">
          <Badge className="bg-sand-100 w-fit">{locale === "ar" ? "الخصوصية" : "Privacy"}</Badge>
          <p className="mt-4 text-sm text-ink-700 leading-relaxed">
            {locale === "ar"
              ? "هذا نموذج سياسات تجريبي. عند الإطلاق الحقيقي يجب إضافة نص قانوني كامل."
              : "This is a demo policy. Add full legal text before launch."}
          </p>
          <ul className="mt-4 text-sm text-ink-700 list-disc ps-5 space-y-2">
            <li>{locale === "ar" ? "لا نشارك بياناتك مع أطراف خارجية (في النسخة النهائية)." : "We don't share your data with third parties (final version)."}</li>
            <li>{locale === "ar" ? "نستخدم كوكيز لتحسين التجربة." : "We use cookies to improve UX."}</li>
            <li>{locale === "ar" ? "يمكنك حذف حسابك عند الطلب." : "You can request account deletion."}</li>
          </ul>
        </div>

        <div className="rounded-3xl border border-sand-200 bg-white p-6 shadow-card">
          <Badge className="bg-sand-100 w-fit">{locale === "ar" ? "الشحن والإرجاع" : "Shipping & Returns"}</Badge>
          <p className="mt-4 text-sm text-ink-700 leading-relaxed">
            {locale === "ar"
              ? "الشحن خلال 2–5 أيام عمل (تجريبي). الاستبدال خلال 7 أيام."
              : "Shipping in 2–5 business days (demo). Exchange within 7 days."}
          </p>
          <ul className="mt-4 text-sm text-ink-700 list-disc ps-5 space-y-2">
            <li>{locale === "ar" ? "القطعة يجب أن تكون بحالتها الأصلية." : "Item must be in original condition."}</li>
            <li>{locale === "ar" ? "الهدايا تُستبدل بقيمة مماثلة." : "Gifts can be exchanged for equal value."}</li>
            <li>{locale === "ar" ? "التواصل للتأكيد عبر واتساب." : "Confirmations via WhatsApp."}</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
