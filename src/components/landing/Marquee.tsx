import {
  Broadcast,
  Crosshair,
  Crown,
  ShieldStar,
  Sword,
} from "@phosphor-icons/react/dist/ssr";

const disciplines = [
  { label: "Valorant", icon: Crosshair },
  { label: "Mobile Legends", icon: Sword },
  { label: "League of Legends", icon: Crown },
  { label: "On-Campus LANs", icon: Broadcast },
  { label: "Varsity Roster", icon: ShieldStar },
];

export default function Marquee() {
  return (
    <div className="border-y border-bone-100/8 bg-ink-900/70">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-3 px-5 py-4 md:px-8">
        {disciplines.map(({ label, icon: Icon }) => (
          <span
            key={label}
            className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-bone-100/55"
          >
            <Icon className="h-3.5 w-3.5 text-gold-500/80" weight="duotone" aria-hidden />
            {label}
          </span>
        ))}
      </div>
    </div>
  );
}
