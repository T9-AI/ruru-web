import { clsx } from "clsx";

export function cn(...args: any[]) {
  return clsx(args);
}

export function clamp(n: number, min: number, max: number) {
  return Math.max(min, Math.min(max, n));
}
