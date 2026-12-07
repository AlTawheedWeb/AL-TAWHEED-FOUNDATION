import Link from "next/link";
import { ChevronRight } from "lucide-react";
import MosqueSkyline from "./ui/MosqueSkyline";
import { Flourish } from "./ui/LinedHeading";

/** Banner at the top of inner pages. `crumbs`: [{ label, href? }] (last one is the current page). */
export default function PageHero({ eyebrow, title, text, crumbs = [] }) {
  return (
    <section className="relative overflow-hidden bg-linear-to-b from-cream-100 via-cream-50 to-cream-100 text-navy-900">
      {/* Background: pattern, glows and a gold skyline along the bottom */}
      <div className="pattern-geo pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
      <div className="pointer-events-none absolute -right-24 -top-24 size-96 rounded-full bg-gold-300/40 blur-3xl" aria-hidden="true" />
      <div className="pointer-events-none absolute -bottom-32 -left-24 size-96 rounded-full bg-gold-300/30 blur-3xl" aria-hidden="true" />
      <MosqueSkyline className="pointer-events-none absolute -bottom-1 left-1/2 w-[46rem] max-w-none -translate-x-1/2 text-gold-500 opacity-20 sm:w-[60rem]" />

      <div className="relative mx-auto max-w-7xl px-4 pb-24 pt-14 text-center sm:px-6 sm:pb-28 sm:pt-16">
        {crumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="mb-6 flex animate-hero-in justify-center">
            <ol className="flex flex-wrap items-center justify-center gap-1.5 rounded-full border border-gold-500/40 bg-white/70 px-4 py-1.5 text-xs font-semibold text-navy-900/70 shadow-soft backdrop-blur">
              <li>
                <Link href="/" className="transition-colors hover:text-gold-700">
                  Home
                </Link>
              </li>
              {crumbs.map((c, i) => (
                <li key={c.label} className="flex items-center gap-1.5">
                  <ChevronRight className="size-3 text-gold-500" aria-hidden="true" />
                  {c.href && i < crumbs.length - 1 ? (
                    <Link href={c.href} className="transition-colors hover:text-gold-700">
                      {c.label}
                    </Link>
                  ) : (
                    <span aria-current="page" className="text-gold-700">
                      {c.label}
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        )}
        {eyebrow && (
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-gold-700">{eyebrow}</p>
        )}
        <h1 className="animate-hero-in font-serif text-4xl font-extrabold [animation-delay:120ms] leading-tight tracking-tight text-navy-900 sm:text-5xl lg:text-6xl">{title}</h1>
        <Flourish className="mx-auto mt-4 animate-hero-in [animation-delay:240ms]" />
        {text && <p className="mx-auto mt-5 max-w-2xl animate-hero-in [animation-delay:320ms] text-lg leading-relaxed text-navy-900/75">{text}</p>}
      </div>
      <div className="relative h-1 bg-linear-to-r from-gold-700 via-gold-400 to-gold-700" aria-hidden="true" />
    </section>
  );
}
