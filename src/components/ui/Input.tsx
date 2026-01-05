"use client";

import React from "react";
import { cn } from "@/src/lib/utils";

export function Input({ className, ...props }: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className={cn(
        "h-11 w-full rounded-xl2 border border-sand-300 bg-white px-4 text-sm outline-none focus:ring-2 focus:ring-blush-200",
        className
      )}
      {...props}
    />
  );
}
