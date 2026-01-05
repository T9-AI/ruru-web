"use client";

import { useState } from "react";
import { getSettings } from "@/src/lib/data";
import { Button } from "@/src/components/ui/Button";
import { Input } from "@/src/components/ui/Input";

export function ContactClient({ locale, dict }: { locale: "ar" | "en"; dict: Record<string, string> }) {
  const settings = getSettings();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [msg, setMsg] = useState("");
  const [sent, setSent] = useState(false);

  return (
    <div className="mt-6 grid lg:grid-cols-2 gap-4">
      <div className="rounded-3xl border border-sand-200 bg-white p-6 shadow-card">
        <div className="font-semibold text-ink-900">{locale === "ar" ? "راسلنا" : "Message us"}</div>
        <div className="mt-4 grid gap-3">
          <Input value={name} onChange={(e) => setName(e.target.value)} placeholder={locale === "ar" ? "الاسم" : "Name"} />
          <Input value={email} onChange={(e) => setEmail(e.target.value)} placeholder={locale === "ar" ? "الإيميل" : "Email"} />
          <Input value={msg} onChange={(e) => setMsg(e.target.value)} placeholder={locale === "ar" ? "رسالتك" : "Your message"} />
          <Button
            onClick={() => {
              if (!name.trim() || !email.trim() || !msg.trim()) return;
              setSent(true);
              setTimeout(() => setSent(false), 2500);
              setName(""); setEmail(""); setMsg("");
            }}
          >
            {locale === "ar" ? "إرسال" : "Send"}
          </Button>
          {sent ? (
            <div className="text-sm text-mint-500">{locale === "ar" ? "تم الإرسال ✅ (تجريبي)" : "Sent ✅ (demo)"}</div>
          ) : null}
        </div>
      </div>

      <div className="rounded-3xl border border-sand-200 bg-white p-6 shadow-card">
        <div className="font-semibold text-ink-900">{locale === "ar" ? "واتساب" : "WhatsApp"}</div>
        <p className="mt-3 text-sm text-ink-700 leading-relaxed">
          {locale === "ar"
            ? "اضغط الزر لتتواصل معنا مباشرة."
            : "Tap the button to chat with us instantly."}
        </p>

        <a href={`https://wa.me/${settings.whatsapp_phone.replace("+","")}`} target="_blank" rel="noreferrer" className="mt-4 inline-block">
          <Button variant="outline">{dict["wa.text"]}</Button>
        </a>

        <div className="mt-6 text-sm text-ink-700">
          Email: <span className="font-semibold">hello@laraplus.store</span>
        </div>
      </div>
    </div>
  );
}
