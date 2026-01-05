"use client";

import { Button } from "@/src/components/ui/Button";
import { useShop } from "@/src/store/shop";

export function AccountClient({ locale, dict }: { locale: "ar" | "en"; dict: Record<string, string> }) {
  const { auth, logout } = useShop();

  return (
    <div className="mt-6 rounded-3xl border border-sand-200 bg-white p-6 shadow-card">
      {auth.isAuthed ? (
        <div className="space-y-3">
          <div className="text-sm text-ink-700">{locale === "ar" ? "مسجل دخول كـ" : "Logged in as"}:</div>
          <div className="text-xl font-extrabold text-ink-900">{auth.phone}</div>
          <Button variant="outline" onClick={logout}>{locale === "ar" ? "تسجيل خروج" : "Logout"}</Button>
        </div>
      ) : (
        <div className="text-sm text-ink-700">
          {locale === "ar"
            ? "التسجيل يتم من أيقونة الحساب بالأعلى (مودال) — OTP تجريبي."
            : "Login is available from the header account icon (modal) — demo OTP flow."}
        </div>
      )}
    </div>
  );
}
