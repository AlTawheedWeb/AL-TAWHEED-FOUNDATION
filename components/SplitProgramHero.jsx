import Image from "next/image";
import Link from "next/link";
import { CalendarDays, ChevronRight, Home, Landmark } from "lucide-react";

// One wave across the whole banner. Under the photo it stays high enough to cover the photo's lower edge.
const WAVE = "M0 20C180 50 320 122 540 122C700 122 760 40 900 18C1040 -2 1180 16 1440 16";

// Soft curved left edge of the photo (same curve for the clip and the gold line)
const CURVE = "M0.22 0C0.1 0.2 0 0.5 0.005 1";

/**
 * Banner for programs whose `banner.layout` is "split": text on the left, a photo with a curved
 * gold edge on the right and a navy-gold wave along the bottom.
 */
export default function SplitProgramHero({ program, crumbs, bookHref, bookLabel }) {
  const { banner } = program;
  const [line1, line2] = banner.titleLines;
  return (
    <section className="relative overflow-hidden bg-linear-to-r from-cream-100 via-cream-50 to-cream-50">
      <svg width="0" height="0" className="absolute" aria-hidden="true">
        <defs>
          <clipPath id="split-hero-curve" clipPathUnits="objectBoundingBox">
            <path d={`${CURVE}L1 1L1 0Z`} />
          </clipPath>
        </defs>
      </svg>

      <div className="relative flex flex-col lg:block lg:h-[max(36rem,35.2vw)]">
        {/* Photo */}
        <div className="relative aspect-4/3 w-full [mask-image:linear-gradient(to_bottom,black_78%,transparent)] lg:absolute lg:inset-y-0 lg:right-0 lg:aspect-auto lg:w-[46%] lg:[mask-image:none]">
          <div className="absolute inset-0 lg:[clip-path:url(#split-hero-curve)]">
            <Image src={banner.art} alt={banner.artAlt} fill priority sizes="(max-width: 1024px) 100vw, 46vw" className="animate-hero-zoom object-cover object-center" />
          </div>
          <svg viewBox="0 0 1 1" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 hidden size-full overflow-visible lg:block" aria-hidden="true">
            <path d={CURVE} fill="none" stroke="var(--color-gold-500)" strokeWidth="10" vectorEffect="non-scaling-stroke" />
          </svg>
        </div>

        {/* Bottom wave (lg+), above the photo */}
        <svg viewBox="0 0 1440 140" preserveAspectRatio="none" className="pointer-events-none absolute -bottom-px left-0 hidden h-[21%] w-full lg:block" aria-hidden="true">
          <path d={`${WAVE}V140H0Z`} fill="#01245c" />
          <path d={WAVE} fill="none" stroke="var(--color-gold-400)" strokeWidth="9" vectorEffect="non-scaling-stroke" />
        </svg>

        {/* Text */}
        <div className="relative -mt-8 px-4 pb-16 text-center sm:px-6 sm:pb-24 lg:mt-0 lg:w-[54%] lg:px-0 lg:pb-0 lg:pl-[5%] lg:pt-8 lg:text-left xl:pl-[13%]">
          <nav aria-label="Breadcrumb" className="flex animate-hero-in justify-center lg:justify-start">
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

          <h1 className="mt-4 animate-hero-in font-serif text-[2rem] font-extrabold leading-[1.1] tracking-tight text-navy-900 [animation-delay:120ms] sm:text-5xl lg:text-[clamp(2.25rem,3.4vw,4rem)]">
            {line1}
            <br />
            <span className="text-gold-gradient">{line2}</span>
          </h1>

          <div className="mt-3 flex max-w-md animate-hero-in items-center gap-3 text-gold-600 [animation-delay:200ms] max-lg:mx-auto" aria-hidden="true">
            <span className="h-px flex-1 bg-linear-to-r from-transparent to-gold-500" />
            <Landmark className="size-6" strokeWidth={1.5} />
            <span className="h-px flex-1 bg-linear-to-l from-transparent to-gold-500" />
          </div>

          <p className="mt-3 max-w-xl animate-hero-in text-[15px] leading-relaxed text-navy-900 [animation-delay:300ms] max-lg:mx-auto sm:text-lg">
            {program.short}
          </p>

          <ul className="mt-5 grid max-w-xl animate-hero-in grid-cols-4 divide-x divide-gold-500/40 [animation-delay:400ms] max-lg:mx-auto">
            {banner.features.map(({ icon: Icon, label }) => (
              <li key={label} className="group flex flex-col items-center gap-2 px-1 text-center sm:px-2">
                <span className="grid size-14 place-items-center rounded-2xl border border-gold-500/30 bg-linear-to-br from-white to-cream-200 text-navy-900 shadow-soft transition duration-300 group-hover:-translate-y-1 group-hover:from-navy-800 group-hover:to-navy-950 group-hover:text-gold-400 sm:size-16">
                  <Icon className="size-7 sm:size-8" strokeWidth={1.4} aria-hidden="true" />
                </span>
                <span className="text-xs font-bold leading-tight text-balance text-navy-900 sm:text-sm">{label}</span>
              </li>
            ))}
          </ul>

          <a
            href={bookHref}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex animate-hero-in items-center gap-3 rounded-full border-b-4 border-gold-500 bg-navy-900 px-8 py-3.5 font-bold text-white shadow-gold transition [animation-delay:500ms] hover:-translate-y-0.5 hover:bg-navy-800 lg:ml-[8%]"
          >
            <CalendarDays className="size-5 text-gold-400" aria-hidden="true" />
            {bookLabel}
          </a>
        </div>
      </div>

      {/* Simple wave on phones/tablets */}
      <svg viewBox="0 0 1440 80" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 -bottom-px h-10 w-full sm:h-16 lg:hidden" aria-hidden="true">
        <path d="M0 14C230 52 440 70 660 62 920 52 1160 6 1440 26V80H0Z" fill="var(--color-navy-900)" />
        <path d="M0 14C230 52 440 70 660 62 920 52 1160 6 1440 26" fill="none" stroke="var(--color-gold-400)" strokeWidth="7" />
      </svg>
    </section>
  );
}
