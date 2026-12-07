import Image from "next/image";
import Link from "next/link";
import { BookOpen, ChevronRight, GraduationCap, Home } from "lucide-react";
import MosqueSkyline from "./ui/MosqueSkyline";

// Photo frame shapes (same path for the clip and the gold line)
const SHAPES = {
  // mosque-arch left edge, photo flush with the right side of the screen
  side: {
    line: "M0.37 0C0.28 0.04 0.175 0.09 0.155 0.24C0.06 0.28 0 0.4 0 0.56V1",
    close: "H1V0Z",
    box: "lg:inset-y-0 lg:right-0 lg:w-[49%]",
    clip: "lg:[clip-path:url(#program-hero-side)]",
  },
  // ready-made transparent collage: shown whole, no clip or gold line
  collage: {
    box: "lg:bottom-0 lg:right-[4%] lg:top-5 lg:w-[49%]",
    clip: "",
    mobile: "aspect-[1608/964] mt-5 lg:mt-0",
    fit: "object-contain",
  },
  // full pointed dome
  dome: {
    line: "M0 1V0.47C0.03 0.36 0.09 0.29 0.17 0.265C0.22 0.13 0.42 0.12 0.5 0C0.58 0.12 0.78 0.13 0.83 0.265C0.91 0.29 0.97 0.36 1 0.47V1",
    close: "Z",
    box: "lg:bottom-0 lg:right-[4%] lg:top-3 lg:w-[45%]",
    clip: "lg:[clip-path:url(#program-hero-dome)]",
  },
};
const WAVE = "M0 10C220 110 480 160 720 160C960 160 1220 110 1440 10";

/** Banner for programs whose `banner.layout` is "courses": text, arch photo, feature strip and a stats pill. */
export default function CoursesProgramHero({ program, crumbs, bookHref }) {
  const { banner } = program;
  const [line1, line2] = banner.titleLines;
  const shape = SHAPES[banner.shape ?? "side"];
  const clipId = `program-hero-${banner.shape ?? "side"}`;
  const exploreLabel = banner.exploreLabel ?? "Explore Courses";
  const askLabel = banner.askLabel ?? "Get Course Details";
  return (
    <section className="relative overflow-hidden bg-linear-to-b from-cream-100 via-cream-50 to-cream-50">
      <div className="pattern-geo pointer-events-none absolute inset-0 opacity-30" aria-hidden="true" />
      {shape.line && (
        <svg width="0" height="0" className="absolute" aria-hidden="true">
          <defs>
            <clipPath id={clipId} clipPathUnits="objectBoundingBox">
              <path d={`${shape.line}${shape.close}`} />
            </clipPath>
          </defs>
        </svg>
      )}

      {/* Navy wave behind the two strips */}
      <svg viewBox="0 0 1440 200" preserveAspectRatio="none" className={`pointer-events-none absolute inset-x-0 -bottom-px w-full ${banner.stats ? "h-80 sm:h-64" : "h-40"}`} aria-hidden="true">
        <path d={`${WAVE}V200H0Z`} fill="var(--color-navy-900)" />
        <path d={WAVE} fill="none" stroke="var(--color-gold-400)" strokeWidth="9" vectorEffect="non-scaling-stroke" />
      </svg>

      <div className="relative flex flex-col lg:block lg:h-[max(31rem,29vw)]">
        {/* Photo: on top on phones, arch on the right on lg */}
        <div className={`relative w-full lg:absolute lg:aspect-auto ${shape.mobile ?? "aspect-[1671/941]"} ${shape.box}`}>
          <div className={`absolute inset-0 ${shape.clip}`}>
            <Image src={banner.art} alt={banner.artAlt} fill priority sizes="(max-width: 1024px) 100vw, 49vw" className={shape.fit ? `animate-hero-in ${shape.fit}` : "animate-hero-zoom object-cover object-[48%_bottom]"} />
          </div>
          {shape.line && (
            <svg viewBox="0 0 1 1" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 hidden size-full overflow-visible lg:block" aria-hidden="true">
              <path d={shape.line} fill="none" stroke="var(--color-gold-400)" strokeWidth="10" vectorEffect="non-scaling-stroke" />
            </svg>
          )}
        </div>

        {/* Text */}
        <div className="relative px-4 pt-6 text-center sm:px-6 lg:flex lg:h-full lg:w-[52%] lg:flex-col lg:justify-center lg:pl-[max(1.5rem,calc((100vw-80rem)/2+1.5rem))] lg:pr-0 lg:pt-0 lg:text-left">
          <MosqueSkyline className="pointer-events-none absolute -bottom-2 right-0 hidden w-[30rem] text-gold-500 opacity-15 lg:block" />

          <nav aria-label="Breadcrumb" className="relative flex animate-hero-in justify-center lg:justify-start">
            <ol className="flex flex-wrap items-center justify-center gap-1.5 rounded-full border border-gold-500/30 bg-white/90 px-4 py-2 text-xs font-bold text-navy-900 shadow-soft sm:text-sm">
              <li>
                <Link href="/" className="flex items-center gap-1.5 transition-colors hover:text-gold-700">
                  <Home className="size-4 text-gold-600" aria-hidden="true" /> Home
                </Link>
              </li>
              {crumbs.map((c) => (
                <li key={c.label} className="flex items-center gap-1.5">
                  <ChevronRight className="size-3.5 text-gold-600" aria-hidden="true" />
                  {c.href ? (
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

          {banner.badge && (
            <span className="relative mt-4 inline-flex animate-hero-in items-center gap-2 self-center rounded-full border border-gold-500/50 bg-white/90 px-4 py-2 text-sm font-bold text-navy-900 shadow-soft lg:self-start">
              <GraduationCap className="size-5 text-gold-600" aria-hidden="true" /> {banner.badge}
            </span>
          )}

          <h1 className="relative mt-4 animate-hero-in font-serif text-[2rem] font-extrabold leading-[1.12] tracking-tight text-navy-900 [animation-delay:120ms] sm:text-5xl lg:text-[clamp(2.25rem,3.3vw,3.9rem)]">
            {line1}
            <br />
            <span className="text-gold-gradient">{line2}</span>
          </h1>
          <span className="mt-3 block h-1 w-24 animate-hero-in rounded-full bg-gold-500 [animation-delay:200ms] max-lg:mx-auto" aria-hidden="true" />

          <p className="relative mt-4 max-w-lg animate-hero-in text-base leading-relaxed text-navy-900 [animation-delay:300ms] max-lg:mx-auto sm:text-lg">
            {program.short}
          </p>

          <div className="relative mt-6 grid animate-hero-in gap-3 [animation-delay:420ms] sm:flex sm:flex-wrap sm:justify-center lg:justify-start">
            <a
              href="#offerings"
              className="inline-flex items-center justify-center gap-2.5 rounded-full bg-navy-900 px-8 py-3.5 font-bold text-white shadow-soft transition hover:-translate-y-0.5 hover:bg-navy-800 hover:shadow-gold"
            >
              <GraduationCap className="size-5 text-gold-400" aria-hidden="true" /> {exploreLabel}
            </a>
            <a
              href={bookHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 rounded-full border-2 border-gold-500 bg-white/85 px-8 py-3 font-bold text-navy-900 transition hover:-translate-y-0.5 hover:bg-gold-500 hover:text-navy-950"
            >
              <BookOpen className="size-5" aria-hidden="true" /> {askLabel}
            </a>
          </div>
        </div>
      </div>

      <div className="relative mx-auto max-w-7xl px-4 pb-10 pt-6 sm:px-6">
        {/* Feature strip */}
        <ul className={`grid animate-hero-in grid-cols-2 gap-y-4 rounded-3xl bg-white p-4 shadow-soft ring-1 ring-gold-500/25 [animation-delay:500ms] sm:p-5 lg:divide-x lg:divide-gold-500/25 ${
          banner.features.length === 4 ? "lg:grid-cols-4" : "sm:grid-cols-3 lg:grid-cols-5"
        }`}>
          {banner.features.map(({ icon: Icon, label, text }) => (
            <li key={label} className="group flex items-center gap-3 lg:justify-center lg:px-3">
              <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-linear-to-br from-cream-100 to-gold-300/60 text-gold-700 transition duration-300 group-hover:-translate-y-1 group-hover:from-gold-400 group-hover:to-gold-600 group-hover:text-navy-950">
                <Icon className="size-6" strokeWidth={1.7} aria-hidden="true" />
              </span>
              <span>
                <span className="block text-sm font-bold leading-snug text-balance text-navy-900">{label}</span>
                {text && <span className="mt-0.5 hidden text-sm font-semibold leading-snug text-navy-900/65 sm:block">{text}</span>}
              </span>
            </li>
          ))}
        </ul>

        {/* Navy stats pill */}
        {banner.stats && (
        <ul className="mx-auto mt-6 grid max-w-6xl grid-cols-2 gap-y-5 rounded-3xl border-2 border-gold-400 bg-navy-950 px-4 py-5 text-white shadow-soft lg:grid-cols-4 lg:divide-x lg:divide-gold-500/40 lg:rounded-full">
          {banner.stats.map(({ icon: Icon, value, label }) => (
            <li key={label} className="flex items-center justify-center gap-3 px-2">
              <Icon className="size-8 shrink-0 text-gold-400" strokeWidth={1.5} aria-hidden="true" />
              <span>
                <span className="block font-serif text-lg font-extrabold leading-tight sm:text-2xl">{value}</span>
                <span className="block text-xs font-semibold text-cream-200/80 sm:text-sm">{label}</span>
              </span>
            </li>
          ))}
        </ul>
        )}
      </div>
    </section>
  );
}
