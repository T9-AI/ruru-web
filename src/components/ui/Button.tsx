"use client";

import React from "react";
import { cn } from "@/src/lib/utils";

type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "ghost" | "outline";
  size?: "sm" | "md" | "lg";
};

export function Button({ className, variant = "primary", size = "md", ...props }: Props) {
  const v =
    variant === "primary"
      ? "bg-ink-900 text-white hover:bg-ink-800"
      : variant === "outline"
      ? "border border-sand-300 hover:bg-sand-50"
      : "hover:bg-sand-100";
  const s = size === "sm" ? "h-9 px-3 text-sm" : size === "lg" ? "h-12 px-5 text-base" : "h-10 px-4 text-sm";
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center rounded-xl2 transition active:scale-[0.99] focus:outline-none focus:ring-2 focus:ring-blush-200 disabled:opacity-50 disabled:pointer-events-none",
        v,
        s,
        className
      )}
      {...props}
    />
  );
}
