import { getDictionary, type Locale } from "@/src/lib/i18n";
import { AccountClient } from "@/src/components/AccountClient";

export default async function AccountPage({ params }: { params: { locale: Locale } }) {
  const locale = params.locale;
  const dict = await getDictionary(locale);

  return (
    <div className="py-6 sm:py-10">
      <h1 className="text-2xl sm:text-3xl font-extrabold text-ink-900">{dict["account.title"]}</h1>
      <AccountClient locale={locale} dict={dict} />
    </div>
  );
}
