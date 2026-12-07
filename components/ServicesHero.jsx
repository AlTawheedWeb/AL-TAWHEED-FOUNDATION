import Image from "next/image";
import Link from "next/link";
import { GraduationCap, HandHeart, Landmark, Users } from "lucide-react";

const panels = [
  { src: "/images/welfare.png", alt: "A doctor checking an elderly man's blood pressure", shift: "lg:ml-10", position: "object-[50%_35%]" },
  { src: "/images/academic.png", alt: "A student writing in class", shift: "lg:ml-0", position: "object-[60%_30%]" },
  { src: "/images/welfare-wide.png", alt: "A volunteer handing out food", shift: "lg:ml-6", position: "object-center" },
];

const features = [
  { icon: Users, lines: ["Health", "Support"] },
  { icon: GraduationCap, lines: ["Education", "For All"] },
  { icon: HandHeart, lines: ["Human", "Welfare"] },
];

// Curved left edge of the building photo (same curve for the clip and the gold line)
const CURVE = "M0.16 0C0.04 0.22 -0.01 0.5 0.02 0.72C0.04 0.88 0.07 0.95 0.11 1";

/** Services page banner: headline on the left, building and three curved photos on the right. */
export default function ServicesHero() {
  return (
    <section className="relative overflow-hidden bg-linear-to-r from-cream-50 via-cream-50 to-cream-100">
      <div className="pattern-geo pointer-events-none absolute inset-0 opacity-30" aria-hidden="true" />

      <svg width="0" height="0" className="absolute" aria-hidden="true">
        <defs>
          <clipPath id="services-hero-curve" clipPathUnits="objectBoundingBox">
            <path d={`${CURVE}L1 1L1 0Z`} />
          </clipPath>
        </defs>
      </svg>

      <div className="relative flex flex-col lg:grid lg:min-h-[34rem] lg:grid-cols-[43%_57%] xl:min-h-[38rem]">
        {/* Pictures (on top on phones, right side on lg) */}
        <div className="relative lg:order-2">
          {/* Navy edge behind the photo panels */}
          <div className="absolute inset-y-0 right-0 hidden w-[22%] bg-linear-to-b from-navy-800 to-navy-950 lg:block" aria-hidden="true">
            <div className="pattern-geo-light absolute inset-0" />
          </div>

          <div className="relative aspect-4/3 w-full sm:aspect-[2/1] lg:absolute lg:inset-y-0 lg:left-0 lg:right-[17%] lg:aspect-auto lg:w-auto">
            <div className="absolute inset-0 [mask-image:linear-gradient(to_bottom,black_78%,transparent)] lg:[clip-path:url(#services-hero-curve)] lg:[mask-image:none]">
              <Image
                src="/images/building.png"
                alt="A cream stone building with tall arches and a garden"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 48vw"
                className="animate-hero-zoom object-cover object-[55%_45%]"
              />
            </div>
            <svg viewBox="0 0 1 1" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 hidden size-full overflow-visible lg:block" aria-hidden="true">
              <path d={CURVE} fill="none" stroke="var(--color-gold-500)" strokeWidth="8" vectorEffect="non-scaling-stroke" />
            </svg>
          </div>

          <ul className="relative grid grid-cols-3 gap-2.5 px-4 pt-1 sm:gap-4 sm:px-6 lg:absolute lg:inset-y-0 lg:right-3 lg:flex lg:w-[36%] lg:flex-col lg:gap-3.5 lg:px-0 lg:py-4">
            {panels.map(({ src, alt, shift, position }, i) => (
              <li
                key={src}
                style={{ animationDelay: `${200 + i * 150}ms` }}
                className={`group relative aspect-square animate-hero-in overflow-hidden rounded-bl-lg rounded-br-[2.25rem] rounded-tl-[2.25rem] rounded-tr-lg border-[3px] border-gold-400 shadow-soft ring-4 ring-cream-50 lg:aspect-auto lg:flex-1 lg:rounded-br-[4rem] lg:rounded-tl-[4rem] ${shift}`}
              >
                <Image src={src} alt={alt} fill priority sizes="(max-width: 1024px) 33vw, 21vw" className={`object-cover transition-transform duration-700 group-hover:scale-105 ${position}`} />
              </li>
            ))}
          </ul>
        </div>

        {/* Text */}
        <div className="relative px-4 pb-12 pt-8 sm:px-6 lg:order-1 lg:self-center lg:py-10 lg:pl-[max(1.5rem,calc((100vw-80rem)/2+1.5rem))] lg:pr-4">
          <span className="inline-flex animate-hero-in items-center gap-2 rounded-full border border-gold-500/40 bg-white/80 px-4 py-1.5 text-xs font-bold text-navy-900 shadow-soft sm:text-sm">
            <Landmark className="size-4 text-gold-600" aria-hidden="true" />
            For Health, Education &amp; Human Welfare
          </span>

          <h1 className="mt-5 animate-hero-in font-serif text-[2.1rem] font-extrabold leading-[1.12] tracking-tight text-navy-900 [animation-delay:120ms] sm:text-5xl lg:text-4xl xl:text-5xl">
            Serving Humanity
            <br />
            Through <span className="text-gold-gradient">Health,</span>
            <br />
            <span className="text-gold-gradient">Education &amp; Welfare</span>
          </h1>
          <svg viewBox="0 0 300 14" className="mt-1 h-3.5 w-64 animate-hero-in text-gold-500 [animation-delay:220ms] sm:w-80" aria-hidden="true">
            <path d="M3 11C70 3 190 1 297 6" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
          </svg>

          <p className="mt-4 max-w-lg animate-hero-in text-base leading-relaxed text-navy-900/80 [animation-delay:300ms] sm:text-lg">
            Modern healthcare, quality education and welfare initiatives for a healthier, educated and empowered society.
          </p>

          <div className="mt-7 grid animate-hero-in gap-3 [animation-delay:420ms] sm:flex sm:flex-wrap">
            <a
              href="#our-services"
              className="inline-flex items-center justify-center rounded-full bg-navy-900 px-7 py-3.5 font-semibold text-white shadow-soft transition hover:-translate-y-0.5 hover:bg-navy-800 hover:shadow-gold"
            >
              Explore Our Services
            </a>
            <Link
              href="/welfare"
              className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-gold-500 bg-white/70 px-7 py-3 font-semibold text-navy-900 transition hover:-translate-y-0.5 hover:bg-gold-500 hover:text-navy-950"
            >
              <HandHeart className="size-5" aria-hidden="true" /> See Our Work
            </Link>
          </div>

          <ul className="mt-8 flex animate-hero-in divide-x divide-gold-500/40 [animation-delay:520ms]">
            {features.map(({ icon: Icon, lines }) => (
              <li key={lines[0]} className="flex flex-1 flex-col items-center gap-1.5 px-2 text-center first:pl-0 sm:flex-none sm:flex-row sm:gap-3 sm:px-5 sm:text-left">
                <Icon className="size-8 shrink-0 text-gold-600" strokeWidth={1.6} aria-hidden="true" />
                <span className="text-sm font-bold leading-tight text-navy-900">
                  {lines[0]}
                  <br />
                  {lines[1]}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="relative h-1 bg-linear-to-r from-gold-700 via-gold-400 to-gold-700" aria-hidden="true" />
    </section>
  );
}
