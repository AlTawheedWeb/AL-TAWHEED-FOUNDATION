/* Gold line ending in a small diamond, shown on both sides of the title (sm+). */
function SideLine({ flip = false }) {
  return (
    <span className={`hidden shrink-0 items-center sm:flex ${flip ? "flex-row-reverse" : ""}`} aria-hidden="true">
      <span className={`h-px w-16 lg:w-24 ${flip ? "bg-linear-to-l" : "bg-linear-to-r"} from-transparent to-gold-500`} />
      <span className="size-2 rotate-45 bg-gold-500" />
    </span>
  );
}

/* Small gold flourish under the title */
export function Flourish({ className = "mx-auto mt-2" }) {
  return (
    <svg viewBox="0 0 120 16" className={`h-4 w-28 text-gold-500 ${className}`} aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round">
        <path d="M30 8c6-5 12-5 16 0s10 5 14 0c4 5 10 5 14 0s10-5 16 0" />
        <path d="M2 8h22M96 8h22" strokeOpacity="0.6" />
      </g>
      <path d="M60 3l3 5-3 5-3-5z" fill="currentColor" />
    </svg>
  );
}

/**
 * Centered section title with gold side lines, an optional eyebrow pill, flourish and intro text.
 * `highlight` is appended to the title in gold. `light` is for dark backgrounds.
 */
export default function LinedHeading({ eyebrow, title, highlight, text, flourish = false, light = false }) {
  return (
    <div className="reveal mx-auto max-w-3xl text-center">
      {eyebrow && (
        <span
          className={`mb-5 inline-flex items-center gap-2 rounded-full border border-gold-500/40 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.25em] backdrop-blur ${
            light ? "bg-white/5 text-gold-300" : "bg-white/70 text-gold-700"
          }`}
        >
          <span className="size-1.5 rotate-45 bg-gold-500" aria-hidden="true" />
          {eyebrow}
          <span className="size-1.5 rotate-45 bg-gold-500" aria-hidden="true" />
        </span>
      )}
      <div className="flex items-center justify-center gap-4 sm:gap-5">
        <SideLine />
        <h2
          className={`font-serif text-[1.75rem] font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-5xl ${
            light ? "text-white" : "text-navy-900"
          }`}
        >
          {title}
          {highlight && <span className="text-gold-gradient"> {highlight}</span>}
        </h2>
        <SideLine flip />
      </div>
      {flourish && <Flourish />}
      {text && (
        <p className={`mt-4 text-base leading-relaxed sm:mt-5 sm:text-lg ${light ? "text-cream-200/80" : "text-navy-900/70"}`}>{text}</p>
      )}
    </div>
  );
}
