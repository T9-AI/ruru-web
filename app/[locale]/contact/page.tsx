import { getDictionary, type Locale } from "@/src/lib/i18n";
import { ContactClient } from "@/src/components/ContactClient";

export default async function ContactPage({ params }: { params: { locale: Locale } }) {
  const locale = params.locale;
  const dict = await getDictionary(locale);

  return (
    <div className="py-6 sm:py-10">
      <h1 className="text-2xl sm:text-3xl font-extrabold text-ink-900">{dict["nav.contact"]}</h1>
      <ContactClient locale={locale} dict={dict} />
    </div>
  );
}
