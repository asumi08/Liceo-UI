const words = [
  "Liceo Esports Cavite",
  "Valorant",
  "Mobile Legends",
  "League of Legends",
  "LAN Tournaments",
  "Varsity Roster",
];

export default function Marquee() {
  const row = [...words, ...words];
  return (
    <div className="relative overflow-hidden border-y border-ink-900/20 bg-gold-500 py-3">
      <div className="flex w-max animate-marquee items-center gap-10">
        {[0, 1].map((half) => (
          <div key={half} className="flex items-center gap-10" aria-hidden={half === 1}>
            {row.map((word, i) => (
              <span
                key={`${half}-${i}`}
                className="flex items-center gap-10 whitespace-nowrap font-display text-lg tracking-[0.2em] text-ink-900"
              >
                {word}
                <span className="h-2 w-2 rotate-45 bg-crimson-600" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
