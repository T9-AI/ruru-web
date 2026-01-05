import { cn } from "@/src/lib/utils";

export function Badge({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span className={cn("inline-flex items-center rounded-full px-2.5 py-1 text-xs bg-sand-100 text-ink-800", className)}>
      {children}
    </span>
  );
}
