import { BookOpen, HeartPulse, Users } from "lucide-react";

const items = [
  { icon: HeartPulse, label: "Health" },
  { icon: BookOpen, label: "Education" },
  { icon: Users, label: "Human Welfare", filled: true },
];

/* Gold four-point sparkle used between the items */
function Sparkle() {
  return (
    <svg viewBox="0 0 24 24" className="hidden size-3.5 shrink-0 text-gold-400 sm:block" aria-hidden="true">
      <path d="M12 0c.8 5.6 3.2 9.2 12 12-8.8 2.8-11.2 6.4-12 12-.8-5.6-3.2-9.2-12-12 8.8-2.8 11.2-6.4 12-12Z" fill="currentColor" />
    </svg>
  );
}

/* Gold lattice that fades from the edge towards the centre */
function EdgeLattice({ side }) {
  return (
    <div
      aria-hidden="true"
      className={`pattern-geo-light pointer-events-none absolute inset-y-0 w-1/3 opacity-90 ${
        side === "left"
          ? "left-0 [mask-image:linear-gradient(to_right,black,transparent)]"
          : "right-0 [mask-image:linear-gradient(to_left,black,transparent)]"
      }`}
    />
  );
}

export default function PillarBand() {
  return (
    <div className="relative overflow-hidden bg-navy-950 bg-[radial-gradient(ellipse_at_center,var(--color-navy-700),var(--color-navy-950)_70%)]">
      {/* Double gold lines top and bottom */}
      <span className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-gold-400 to-transparent" aria-hidden="true" />
      <span className="absolute inset-x-0 top-1 h-px bg-linear-to-r from-transparent via-gold-500/40 to-transparent" aria-hidden="true" />
      <span className="absolute inset-x-0 bottom-1 h-px bg-linear-to-r from-transparent via-gold-500/40 to-transparent" aria-hidden="true" />
      <span className="absolute inset-x-0 bottom-0 h-px bg-linear-to-r from-transparent via-gold-400 to-transparent" aria-hidden="true" />

      <EdgeLattice side="left" />
      <EdgeLattice side="right" />

      {/* Soft light sweeping across the band */}
      <span
        className="pointer-events-none absolute inset-y-0 left-0 w-1/4 animate-band-shine motion-reduce:hidden bg-linear-to-r from-transparent via-gold-300/15 to-transparent"
        aria-hidden="true"
      />

      {/* Phones: items scroll sideways in a loop (two identical copies make it seamless) */}
      <div className="relative py-4 sm:hidden">
        <div className="flex w-max animate-marquee motion-reduce:animate-none">
          {[0, 1].map((copy) => (
            <ul key={copy} className="flex shrink-0 items-center" aria-hidden={copy === 1 ? "true" : undefined}>
              {[...items, ...items].map(({ icon: Icon, label, filled }, i) => (
                <li key={`${label}-${i}`} className="flex items-center gap-3 px-5">
                  <span className="grid size-9 place-items-center rounded-full border border-gold-500/60 bg-gold-500/10 text-gold-400 shadow-[0_0_18px_-4px_rgb(201_162_74/0.6)]">
                    <Icon className={`size-[18px] ${filled ? "fill-current" : ""}`} strokeWidth={1.7} />
                  </span>
                  <span className="whitespace-nowrap text-sm font-bold uppercase tracking-[0.2em] text-white">{label}</span>
                  <svg viewBox="0 0 24 24" className="ml-5 size-3 shrink-0 text-gold-400" aria-hidden="true">
                    <path d="M12 0c.8 5.6 3.2 9.2 12 12-8.8 2.8-11.2 6.4-12 12-.8-5.6-3.2-9.2-12-12 8.8-2.8 11.2-6.4 12-12Z" fill="currentColor" />
                  </svg>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>

      {/* Tablet and up: static row */}
      <ul className="relative mx-auto hidden max-w-5xl flex-wrap items-center justify-center gap-x-10 gap-y-3 px-4 py-6 sm:flex">
        {items.map(({ icon: Icon, label, filled }, i) => (
          <li key={label} className="reveal-zoom flex items-center gap-6 sm:gap-10" style={{ "--reveal-i": i }}>
            {i > 0 && <Sparkle />}
            <span className="group flex items-center gap-3">
              <span className="grid size-10 place-items-center rounded-full border border-gold-500/60 bg-gold-500/10 text-gold-400 shadow-[0_0_18px_-4px_rgb(201_162_74/0.6)] transition duration-300 group-hover:bg-gold-500 group-hover:text-navy-950 sm:size-11">
                <Icon className={`size-5 ${filled ? "fill-current" : ""}`} strokeWidth={1.7} />
              </span>
              <span className="text-sm font-bold uppercase tracking-[0.2em] text-white transition-colors group-hover:text-gold-300 sm:text-base">
                {label}
              </span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
