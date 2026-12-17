import { Crosshair, Crown, Sword } from "@phosphor-icons/react/dist/ssr";

const titles = [
  { label: "Valorant", icon: Crosshair },
  { label: "Mobile Legends", icon: Sword },
  { label: "League of Legends", icon: Crown },
];

export default function Marquee() {
  return (
    <div className="border-y border-bone-100/8 bg-ink-900/60">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-12 gap-y-3 px-5 py-4 md:px-8">
        {titles.map(({ label, icon: Icon }) => (
          <span
            key={label}
            className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.24em] text-bone-100/50"
          >
            <Icon className="h-3.5 w-3.5 text-gold-500/80" weight="duotone" aria-hidden />
            {label}
          </span>
        ))}
      </div>
    </div>
  );
}
