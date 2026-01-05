import type { Metadata } from "next";
import type { Locale } from "@/src/lib/i18n";

export const metadata: Metadata = {
  title: "Admin",
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: { children: React.ReactNode; params: { locale: Locale } }) {
  return <>{children}</>;
}
