"use client";

import { useState } from "react";
import { Input } from "@/src/components/ui/Input";
import { Button } from "@/src/components/ui/Button";

export function AdminLoginClient({ locale }: { locale: "ar" | "en" }) {
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");

  return (
    <div className="grid gap-3">
      <div className="grid gap-2">
        <label className="text-xs text-ink-700">{locale === "ar" ? "كلمة مرور الأدمن" : "Admin password"}</label>
        <Input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" />
        <div className="text-xs text-ink-700/60">
          {locale === "ar" ? "الافتراضي: admin123 (غيّرها من .env)" : "Default: admin123 (change via .env)"}
        </div>
      </div>

      {err ? <div className="text-sm text-red-600">{err}</div> : null}

      <Button
        disabled={busy}
        onClick={async () => {
          setErr("");
          setBusy(true);
          try {
            const res = await fetch("/api/admin/login", {
              method: "POST",
              headers: { "content-type": "application/json" },
              body: JSON.stringify({ password }),
            });
            const data = await res.json();
            if (!data.ok) {
              setErr(locale === "ar" ? "كلمة المرور غير صحيحة" : "Invalid password");
              return;
            }
            window.location.href = `/${locale}/admin`;
          } catch {
            setErr(locale === "ar" ? "حصل خطأ" : "Something went wrong");
          } finally {
            setBusy(false);
          }
        }}
      >
        {locale === "ar" ? "دخول" : "Login"}
      </Button>

      <a className="text-xs underline text-ink-800" href={`/${locale}`}>
        {locale === "ar" ? "رجوع للمتجر" : "Back to store"}
      </a>
    </div>
  );
}
