"use client";

const toneMap: Record<string, string> = {
  active: "border-emerald-500/30 text-emerald-400",
  inactive: "border-bone-100/20 text-bone-100/45",
  pending: "border-champagne-400/30 text-champagne-400",
  paid: "border-gold-500/30 text-gold-400",
  fulfilled: "border-emerald-500/30 text-emerald-400",
  cancelled: "border-crimson-500/30 text-crimson-400",
  upcoming: "border-gold-500/30 text-gold-400",
  completed: "border-emerald-500/30 text-emerald-400",
  present: "border-emerald-500/30 text-emerald-400",
  late: "border-champagne-400/30 text-champagne-400",
  absent: "border-crimson-500/30 text-crimson-400",
  member: "border-bone-100/20 text-bone-100/60",
  officer: "border-gold-500/30 text-gold-400",
  admin: "border-crimson-500/30 text-crimson-400",
  common: "border-bone-100/20 text-bone-100/55",
  rare: "border-sky-400/30 text-sky-300",
  epic: "border-violet-400/30 text-violet-300",
  legendary: "border-gold-500/40 text-champagne-400",
};

export default function StatusBadge({ value }: { value: string }) {
  const key = value.toLowerCase();
  const tone = toneMap[key] ?? "border-bone-100/20 text-bone-100/55";

  return (
    <span
      className={`inline-flex rounded-full border px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.14em] ${tone}`}
    >
      {value}
    </span>
  );
}
