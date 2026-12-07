import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { pillars } from "@/lib/content";

/* Gold line + flourish under the heading */
function Flourish() {
  return (
    <svg viewBox="0 0 240 20" className="mx-auto mt-4 h-5 w-56 text-gold-500 sm:w-64" aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round">
        <path d="M4 10H92" />
        <path d="M148 10H236" />
        <path d="M92 10c6-6 12-6 16 0s10 6 12 0c2 6 8 6 12 0s10-6 16 0" />
        <path d="M100 10c4 4 8 4 10 0M130 10c2 4 6 4 10 0" strokeOpacity="0.7" />
      </g>
      <path d="M120 4l3.5 6-3.5 6-3.5-6z" fill="currentColor" />
      <circle cx="4" cy="10" r="1.6" fill="currentColor" />
      <circle cx="236" cy="10" r="1.6" fill="currentColor" />
    </svg>
  );
}

/* Faint Islamic arch outlines at the section edges */
function Arches({ side }) {
  return (
    <svg
      viewBox="0 0 120 220"
      aria-hidden="true"
      className={`pointer-events-none absolute bottom-0 hidden h-full max-h-96 w-36 text-gold-500/25 lg:block ${
        side === "left" ? "left-0" : "right-0 -scale-x-100"
      }`}
    >
      <g fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M10 220V90C10 50 40 25 60 8c20 17 50 42 50 82v130" />
        <path d="M26 220V96c0-30 20-52 34-64 14 12 34 34 34 64v124" />
        <path d="M42 220V104c0-18 10-32 18-40 8 8 18 22 18 40v116" strokeOpacity="0.7" />
      </g>
    </svg>
  );
}

export default function MissionPillars({
  eyebrow = "What We Stand For",
  title = "Our Mission,",
  highlight = "Your Wellbeing",
  id = "welfare",
}) {
  return (
    <section id={id} className="relative overflow-hidden bg-cream-50 py-20 sm:py-28">
      {/* Background: geometric pattern + soft gold glow */}
      <div className="pattern-geo absolute inset-0 opacity-60" aria-hidden="true" />
      <div
        className="absolute left-1/2 top-1/2 size-[42rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold-300/25 blur-3xl"
        aria-hidden="true"
      />
      <Arches side="left" />
      <Arches side="right" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <div className="reveal text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-gold-500/40 bg-white/70 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.25em] text-gold-700 backdrop-blur">
            <span className="size-1.5 rotate-45 bg-gold-500" aria-hidden="true" />
            {eyebrow}
            <span className="size-1.5 rotate-45 bg-gold-500" aria-hidden="true" />
          </span>
          <h2 className="mt-5 font-serif text-4xl font-extrabold tracking-tight text-navy-900 sm:text-5xl">
            {title} <span className="text-gold-gradient">{highlight}</span>
          </h2>
          <Flourish />
        </div>

        <div className="mx-auto mt-14 grid max-w-xl gap-6 md:max-w-none md:grid-cols-3 lg:gap-8">
          {pillars.map(({ icon: Icon, title, text, href }, i) => (
            <Link
              key={title}
              href={href}
              style={{ "--reveal-i": i }}
              className="reveal group relative rounded-[1.75rem] bg-linear-to-br from-gold-400/60 via-gold-500/10 to-gold-400/60 p-px shadow-soft transition duration-500 hover:-translate-y-2 hover:shadow-gold"
            >
              <article className="relative flex h-full flex-col overflow-hidden rounded-[calc(1.75rem-1px)] bg-white p-8 transition-colors duration-500 group-hover:bg-navy-900">
                {/* Pattern revealed on hover */}
                <div
                  className="pattern-geo-light absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  aria-hidden="true"
                />

                {/* Big outlined number */}
                <span
                  className="absolute right-6 top-4 font-serif text-7xl font-extrabold text-transparent opacity-40 transition-opacity duration-500 [-webkit-text-stroke:1.5px_var(--color-gold-500)] group-hover:opacity-70"
                  aria-hidden="true"
                >
                  0{i + 1}
                </span>

                {/* Icon */}
                <span className="relative grid size-20 place-items-center">
                  <span
                    className="absolute inset-0 rounded-full border border-dashed border-gold-500/60 transition-transform duration-[1.5s] ease-out group-hover:rotate-180"
                    aria-hidden="true"
                  />
                  <span className="grid size-16 place-items-center rounded-full bg-linear-to-br from-navy-800 to-navy-950 text-gold-400 shadow-soft transition-colors duration-500 group-hover:from-gold-400 group-hover:to-gold-600 group-hover:text-navy-950">
                    <Icon className="size-8" strokeWidth={1.6} />
                  </span>
                </span>

                <h3 className="relative mt-7 font-serif text-2xl font-bold text-navy-900 transition-colors duration-500 group-hover:text-white">
                  {title}
                </h3>
                <span
                  className="relative mt-3 block h-0.5 w-12 rounded-full bg-gold-500 transition-all duration-500 group-hover:w-24 group-hover:bg-gold-400"
                  aria-hidden="true"
                />
                <p className="relative mt-4 flex-1 leading-relaxed text-navy-900/75 transition-colors duration-500 group-hover:text-cream-200/85">
                  {text}
                </p>

                <span className="relative mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-gold-700 transition-colors duration-500 group-hover:text-gold-300">
                  Learn more
                  <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </span>
              </article>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
