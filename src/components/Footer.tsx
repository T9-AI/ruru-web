import { getSettings } from '@/src/lib/data';
import Link from "next/link";
import { Input } from "@/src/components/ui/Input";
import { Button } from "@/src/components/ui/Button";

export function Footer({ locale, dict }: { locale: "ar" | "en"; dict: Record<string, string> }) {
  const settings = getSettings();
  return (
    <footer className="mt-14 border-t border-sand-200 bg-white">
      <div className="mx-auto max-w-6xl px-3 sm:px-6 py-10 grid md:grid-cols-4 gap-8">
        <div className="space-y-3">
          <div className="font-extrabold text-ink-900 text-lg">{dict["brand"]}</div>
          <p className="text-sm text-ink-700 leading-relaxed">
            {dict["footer.about"]}: تجربة متجر أنيقة وخفيفة وسريعة — مع دعم واتساب.
          </p>
          <div className="text-sm text-ink-700">
            WhatsApp: <span className="font-semibold">{settings.whatsapp_phone}</span>
          </div>
          <div className="text-sm text-ink-700">Email: {settings.support_email}</div>
        </div>

        <div className="space-y-3">
          <div className="font-semibold text-ink-900">{dict["footer.links"]}</div>
          <div className="grid gap-2 text-sm">
            <Link className="hover:underline" href={`/${locale}/about`}>{dict["nav.about"]}</Link>
            <Link className="hover:underline" href={`/${locale}/contact`}>{dict["nav.contact"]}</Link>
            <Link className="hover:underline" href={`/${locale}/policies`}>{dict["nav.policies"]}</Link>
            <Link className="hover:underline" href={`/${locale}/account`}>{dict["account.title"]}</Link>
          </div>
        </div>

        <div className="space-y-3">
          <div className="font-semibold text-ink-900">{dict["section.deal"]}</div>
          <p className="text-sm text-ink-700 leading-relaxed">
            خصومات حقيقية على منتجات مختارة، مع تحديث أسبوعي.
          </p>
          <Link href={`/${locale}/shop`} className="text-sm font-semibold underline">
            {dict["nav.shop_all"]}
          </Link>
        </div>

        <div className="space-y-3">
          <div className="font-semibold text-ink-900">{dict["footer.newsletter"]}</div>
          <p className="text-sm text-ink-700 leading-relaxed">
            اشترك لتوصلك العروض الجديدة قبل الجميع.
          </p>
          <div className="flex gap-2">
            <Input placeholder={dict["footer.email_placeholder"]} />
            <Button>{dict["footer.subscribe"]}</Button>
          </div>
        </div>
      </div>

      <div className="border-t border-sand-200 py-5">
        <div className="mx-auto max-w-6xl px-3 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-ink-700/70">
          <div>© {new Date().getFullYear()} {dict["brand"]}. All rights reserved.</div>
          <div className="flex items-center gap-3">
            <span className="px-2 py-1 rounded-full bg-sand-100">SEO-ready</span>
            <span className="px-2 py-1 rounded-full bg-sand-100">RTL/LTR</span>
            <span className="px-2 py-1 rounded-full bg-sand-100">Fast UI</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
