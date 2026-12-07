import Image from "next/image";
import Link from "next/link";
import { BookOpen, ChevronRight, GraduationCap, Home } from "lucide-react";

// Gold and navy ribbon along the bottom; it stays high on the right to cover the photo's lower edge.
const RIBBON = "M0 30C150 22 260 66 480 66C620 66 700 30 860 24C1050 18 1250 40 1440 26";
// Curved left edge of the photo (same curve for the clip and the gold line)
const CURVE = "M0.265 0C0.13 0.17 0.005 0.46 0.003 1";

/** Education page banner: headline on the left, graduation artwork on the right. */
export default function EducationHero() {
  return (
    <section className="relative overflow-hidden bg-linear-to-r from-cream-100 via-cream-50 to-cream-50">
      <svg width="0" height="0" className="absolute" aria-hidden="true">
        <defs>
          <clipPath id="education-hero-curve" clipPathUnits="objectBoundingBox">
            <path d={`${CURVE}L1 1L1 0Z`} />
          </clipPath>
        </defs>
      </svg>

      <div className="relative flex flex-col lg:block lg:h-[max(33rem,29.5vw)]">
        {/* Artwork: on top on phones; on lg the right side, curved left edge, ending just above the ribbon */}
        <div className="relative aspect-[1671/941] w-full lg:absolute lg:bottom-[7%] lg:right-0 lg:top-0 lg:aspect-auto lg:w-[56%]">
          <div className="absolute inset-0 lg:[clip-path:url(#education-hero-curve)]">
            <Image
              src="/images/education-books.webp"
              alt="A graduation cap on a stack of books with a diploma and a globe"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 56vw"
              className="animate-hero-zoom object-cover object-[45%_bottom]"
            />
          </div>
          <svg viewBox="0 0 1 1" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 hidden size-full overflow-visible lg:block" aria-hidden="true">
            <path d={CURVE} fill="none" stroke="var(--color-gold-400)" strokeWidth="9" vectorEffect="non-scaling-stroke" />
          </svg>
        </div>

        {/* Text */}
        <div className="relative px-4 pb-14 pt-6 text-center sm:px-6 sm:pb-20 lg:w-[46%] lg:pb-0 lg:pl-[max(1.5rem,calc((100vw-80rem)/2+1.5rem))] lg:pr-2 lg:pt-10 lg:text-left">
          <nav aria-label="Breadcrumb" className="flex animate-hero-in justify-center lg:justify-start">
            <ol className="flex items-center gap-1.5 rounded-full border border-gold-500/30 bg-white/90 px-4 py-2 text-sm font-bold text-navy-900 shadow-soft">
              <li>
                <Link href="/" className="flex items-center gap-1.5 transition-colors hover:text-gold-700">
                  <Home className="size-4 text-gold-600" aria-hidden="true" /> Home
                </Link>
              </li>
              <li className="flex items-center gap-1.5">
                <ChevronRight className="size-3.5 text-gold-600" aria-hidden="true" />
                <span aria-current="page" className="text-gold-700">
                  Education
                </span>
              </li>
            </ol>
          </nav>

          <h1 className="mt-5 animate-hero-in font-serif text-[2.4rem] font-extrabold leading-[1.08] tracking-tight text-navy-900 [animation-delay:120ms] sm:text-6xl lg:text-[clamp(2.75rem,3.8vw,4.5rem)]">
            Education &amp;
            <GraduationCap className="ml-2 inline size-10 -translate-y-3 rotate-12 fill-gold-400 text-gold-600 sm:size-14" strokeWidth={1.5} aria-hidden="true" />
            <br />
            <span className="text-gold-gradient">Training</span>
          </h1>

          <div className="mt-3 flex max-w-sm animate-hero-in items-center gap-3 text-gold-600 [animation-delay:200ms] max-lg:mx-auto" aria-hidden="true">
            <span className="h-px flex-1 bg-linear-to-r from-transparent to-gold-500" />
            <BookOpen className="size-6" strokeWidth={1.6} />
            <span className="h-px flex-1 bg-linear-to-l from-transparent to-gold-500" />
          </div>

          <p className="mt-3 max-w-lg animate-hero-in text-base leading-relaxed text-navy-900 [animation-delay:300ms] max-lg:mx-auto sm:text-lg">
            Professional courses, academic support and vocational skills that open doors to meaningful careers.
          </p>

          <div className="mt-6 grid animate-hero-in gap-3 [animation-delay:420ms] sm:flex sm:flex-wrap sm:justify-center lg:justify-start">
            <Link
              href="/education/professional-courses"
              className="inline-flex items-center justify-center gap-2.5 rounded-full border-b-4 border-gold-500 bg-navy-900 px-8 py-3 font-bold text-white shadow-soft transition hover:-translate-y-0.5 hover:bg-navy-800"
            >
              <GraduationCap className="size-5 text-gold-400" aria-hidden="true" /> Explore Courses
            </Link>
            <a
              href="#our-programs"
              className="inline-flex items-center justify-center gap-2.5 rounded-full border border-gold-500/60 bg-white px-8 py-3.5 font-bold text-navy-900 shadow-soft transition hover:-translate-y-0.5 hover:bg-cream-200"
            >
              <BookOpen className="size-5 text-gold-600" aria-hidden="true" /> Our Programs
            </a>
          </div>
        </div>
      </div>

      <svg viewBox="0 0 1440 90" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 -bottom-px h-9 w-full sm:h-14 lg:h-[15%]" aria-hidden="true">
        <path d={`${RIBBON}V90H0Z`} fill="var(--color-navy-900)" />
        <path d="M0 52C150 44 260 88 480 88C620 88 700 52 860 46C1050 40 1250 62 1440 48V90H0Z" fill="var(--color-cream-50)" />
        <path d={RIBBON} fill="none" stroke="var(--color-gold-400)" strokeWidth="7" vectorEffect="non-scaling-stroke" />
      </svg>
    </section>
  );
}
