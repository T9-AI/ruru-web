export function AdminStat({ label, value, hint }: { label: string; value: string; hint?: string }) {
  return (
    <div className="rounded-2xl bg-white border border-sand-200 shadow-card p-4">
      <div className="text-xs text-ink-700/70">{label}</div>
      <div className="mt-1 text-2xl font-extrabold text-ink-900">{value}</div>
      {hint ? <div className="mt-1 text-xs text-ink-700/60">{hint}</div> : null}
    </div>
  );
}
