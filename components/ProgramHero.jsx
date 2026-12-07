import Image from "next/image";
import Link from "next/link";
import { CalendarDays, ChevronRight, Flower2 } from "lucide-react";

const WAVE = "M0 28C150 56 310 104 540 112H880C1090 106 1290 26 1440 6";

/**
 * Picture banner for a program that has `banner` data: photo on each side (lg+),
 * title and feature icons in the middle, navy and gold wave along the bottom.
 */
export default function ProgramHero({ program, crumbs, bookHref, bookLabel }) {
  const { banner } = program;
  const [first, ...rest] = program.title.split(" ");
  return (
    <section className="relative overflow-hidden bg-linear-to-b from-cream-50 to-cream-100">
      {/* Side photos (lg+) */}
      <div className="absolute inset-y-0 left-0 hidden w-[27%] animate-hero-in [mask-image:linear-gradient(to_right,black_82%,transparent)] lg:block xl:w-[29%]">
        <Image src={banner.left} alt={banner.leftAlt} fill priority sizes="29vw" className="object-cover object-left-bottom" />
      </div>
      <div className="absolute inset-y-0 right-0 hidden w-[25%] animate-hero-in [animation-delay:150ms] [mask-image:linear-gradient(to_left,black_70%,transparent)] lg:block xl:w-[28%]">
        <Image src={banner.right} alt="" fill priority sizes="28vw" className="object-cover object-right-bottom" />
      </div>

      {/* Phones/tablets: same artwork as the desktop left side, on top */}
      <div className="relative mx-auto aspect-square w-full max-w-xl [mask-image:linear-gradient(to_bottom,black_80%,transparent)] lg:hidden">
        <Image src={banner.left} alt={banner.leftAlt} fill priority sizes="(max-width: 640px) 100vw, 576px" className="animate-hero-zoom object-cover object-bottom" />
      </div>

      <div className="relative mx-auto -mt-12 max-w-2xl px-4 pb-6 text-center sm:-mt-16 lg:mt-0 lg:max-w-[40rem] lg:px-0 lg:pb-32 lg:pt-10">
        <nav aria-label="Breadcrumb" className="flex animate-hero-in justify-center">
          <ol className="flex flex-wrap items-center justify-center gap-1.5 rounded-full border border-gold-500/30 bg-white/90 px-4 py-2 text-xs font-bold text-navy-900 shadow-soft sm:px-5 sm:text-sm">
            <li>
              <Link href="/" className="transition-colors hover:text-gold-700">
                Home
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

        <h1 className="mt-5 animate-hero-in font-serif text-[2.1rem] font-extrabold leading-tight tracking-tight text-navy-900 [animation-delay:120ms] sm:text-5xl xl:text-6xl">
          {first} <span className="text-gold-gradient">{rest.join(" ")}</span>
        </h1>

        <div className="mt-2 flex animate-hero-in items-center justify-center gap-3 text-gold-600 [animation-delay:200ms]" aria-hidden="true">
          <span className="h-px w-24 bg-linear-to-r from-transparent to-gold-500 sm:w-36" />
          <Flower2 className="size-7" strokeWidth={1.4} />
          <span className="h-px w-24 bg-linear-to-l from-transparent to-gold-500 sm:w-36" />
        </div>

        <p className="mx-auto mt-3 max-w-xl animate-hero-in text-[15px] leading-relaxed text-navy-900 [animation-delay:300ms] sm:text-lg">
          {program.short}
        </p>

        <ul className="mt-6 grid animate-hero-in grid-cols-4 divide-x divide-gold-500/40 [animation-delay:400ms]">
          {banner.features.map(({ icon: Icon, label }) => (
            <li key={label} className="group flex flex-col items-center gap-2 px-1 sm:px-3">
              <span className="grid size-14 place-items-center rounded-2xl border border-gold-500/35 bg-white/90 text-navy-900 shadow-soft transition duration-300 group-hover:-translate-y-1 group-hover:bg-navy-900 group-hover:text-gold-400 sm:size-18">
                <Icon className="size-7 sm:size-9" strokeWidth={1.4} aria-hidden="true" />
              </span>
              <span className="text-xs font-bold leading-tight text-navy-900 sm:text-sm">{label}</span>
            </li>
          ))}
        </ul>

        <a
          href={bookHref}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-7 inline-flex animate-hero-in items-center gap-3 rounded-full border-2 border-gold-500 bg-navy-900 px-8 py-3.5 font-bold text-white shadow-gold transition [animation-delay:500ms] hover:-translate-y-0.5 hover:bg-navy-800"
        >
          <CalendarDays className="size-5" aria-hidden="true" />
          {bookLabel}
        </a>
      </div>

      {/* Phones/tablets: the second photo below the text (bottom padding keeps the wave off it) */}
      <div className="relative mx-auto max-w-xl pb-8 sm:pb-14 lg:hidden">
        <div className="reveal relative aspect-4/3 w-full [mask-image:linear-gradient(to_bottom,transparent,black_22%)]">
          <Image src={banner.right} alt="" fill sizes="(max-width: 640px) 100vw, 576px" className="object-cover object-bottom" />
        </div>
      </div>

      <svg viewBox="0 0 1440 112" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 -bottom-px h-12 w-full sm:h-20 lg:h-28" aria-hidden="true">
        <path d={`${WAVE}V112H0Z`} fill="var(--color-navy-900)" />
        <path d={WAVE} fill="none" stroke="var(--color-gold-400)" strokeWidth="7" />
      </svg>
    </section>
  );
}
