"use client";

import { MessageCircle } from "lucide-react";

export function WhatsAppFloat({ text, phone = "+970000000000" }: { text: string; phone?: string }) {
  const href = `https://wa.me/${phone.replace("+", "")}`;
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="fixed z-[70] bottom-5 end-5 rounded-full shadow-soft bg-ink-900 text-white h-12 px-4 inline-flex items-center gap-2 hover:bg-ink-800"
      aria-label="WhatsApp"
    >
      <MessageCircle className="h-5 w-5" />
      <span className="text-sm">{text}</span>
    </a>
  );
}
