import type { Metadata } from "next";
import { Cairo, Inter } from "next/font/google";
import { getDictionary, getDir, type Locale } from "@/src/lib/i18n";
import { Header } from "@/src/components/Header";
import { Footer } from "@/src/components/Footer";
import { getCategories, getSettings } from "@/src/lib/data";
import { WhatsAppFloat } from "@/src/components/WhatsAppFloat";

const cairo = Cairo({ subsets: ["arabic"], variable: "--font-ar", display: "swap" });
const inter = Inter({ subsets: ["latin"], variable: "--font-en", display: "swap" });

export async function generateMetadata({ params }: { params: { locale: Locale } }): Promise<Metadata> {
  const dict = await getDictionary(params.locale);
  return {
    title: `${dict["brand"]} — Premium Store`,
    description: params.locale === "ar"
      ? "متجر أنيق سريع مع دعم واتساب وتجربة مستخدم ممتازة."
      : "A premium, fast store with WhatsApp support and excellent UX.",
    openGraph: {
      title: `${dict["brand"]} — Premium Store`,
      description: params.locale === "ar"
        ? "متجر أنيق سريع مع دعم واتساب وتجربة مستخدم ممتازة."
        : "A premium, fast store with WhatsApp support and excellent UX.",
      type: "website",
    },
    metadataBase: new URL("http://localhost:3000"),
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: { locale: Locale };
}) {
  const locale = params.locale;
  const dict = await getDictionary(locale);
  const dir = getDir(locale);
  const categories = getCategories();
  const settings = getSettings();

  return (
    <div
      lang={locale}
      dir={dir}
      className={`${cairo.variable} ${inter.variable} ${locale === "ar" ? "font-[var(--font-ar)]" : "font-[var(--font-en)]"}`}
    >
      <Header locale={locale} dict={dict} categories={categories} />
      <main className="mx-auto max-w-6xl px-3 sm:px-6">{children}</main>
      <Footer locale={locale} dict={dict} />
      <WhatsAppFloat text={dict["wa.text"]} phone={settings.whatsapp_phone} />
    </div>
  );
}
