import { Star } from "lucide-react";

export function Rating({ value, reviews }: { value: number; reviews: number }) {
  const full = Math.floor(value);
  return (
    <div className="flex items-center gap-2 text-xs text-ink-700">
      <div className="flex items-center">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star key={i} className={`h-4 w-4 ${i < full ? "fill-ink-900" : ""}`} />
        ))}
      </div>
      <span>{value.toFixed(1)}</span>
      <span className="text-ink-700/70">({reviews})</span>
    </div>
  );
}
