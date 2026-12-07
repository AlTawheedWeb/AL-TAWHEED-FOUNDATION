import Image from "next/image";
import Link from "next/link";
import { ChevronRight, Home, Phone, Send } from "lucide-react";
import { site } from "@/lib/content";

// Curved left edge of the photo (same curve for the clip and the gold line)
const CURVE = "M0.23 0C0.12 0.2 0.02 0.55 0.003 1";

/** Contact page banner: headline on the left, building photo with a curved gold edge on the right. */
export default function ContactHero() {
  return (
    <section className="relative overflow-hidden bg-linear-to-r from-cream-100 via-cream-50 to-cream-50">
      <div className="pattern-geo pointer-events-none absolute inset-0 opacity-30" aria-hidden="true" />
      <svg width="0" height="0" className="absolute" aria-hidden="true">
        <defs>
          <clipPath id="contact-hero-curve" clipPathUnits="objectBoundingBox">
            <path d={`${CURVE}L1 1L1 0Z`} />
          </clipPath>
        </defs>
      </svg>

      <div className="relative flex flex-col lg:block lg:h-[max(28rem,25vw)]">
        {/* Photo: on top on phones, right side on lg */}
        <div className="relative aspect-[2/1] w-full lg:absolute lg:inset-y-0 lg:right-0 lg:aspect-auto lg:w-[57%]">
          <div className="absolute inset-0 lg:[clip-path:url(#contact-hero-curve)]">
            <Image
              src="/images/contact-building.webp"
              alt="Al-Tawheed Foundation building entrance"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 57vw"
              className="animate-hero-zoom object-cover object-[52%_20%]"
            />
          </div>
          <svg viewBox="0 0 1 1" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 hidden size-full overflow-visible lg:block" aria-hidden="true">
            <path d={CURVE} fill="none" stroke="var(--color-gold-500)" strokeWidth="10" vectorEffect="non-scaling-stroke" />
          </svg>
        </div>

        {/* Text */}
        <div className="relative px-4 pb-12 pt-6 text-center sm:px-6 lg:flex lg:h-full lg:w-[45%] lg:flex-col lg:justify-center lg:py-0 lg:pl-[max(1.5rem,calc((100vw-80rem)/2+1.5rem))] lg:pr-2 lg:text-left">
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
                  Contact
                </span>
              </li>
            </ol>
          </nav>

          <h1 className="mt-4 animate-hero-in font-serif text-[2.6rem] font-extrabold leading-tight tracking-tight text-navy-900 [animation-delay:120ms] sm:text-6xl lg:text-[clamp(3rem,3.8vw,4.5rem)]">
            Contact <span className="text-gold-gradient">Us</span>
          </h1>
          <span className="mt-1 block h-1 w-24 animate-hero-in rounded-full bg-gold-500 [animation-delay:200ms] max-lg:mx-auto" aria-hidden="true" />

          <p className="mt-4 max-w-lg animate-hero-in text-base leading-relaxed text-navy-900 [animation-delay:300ms] max-lg:mx-auto sm:text-lg">
            Questions about a treatment, a course or our welfare work? Reach out and we will guide you.
          </p>

          <div className="mt-6 grid animate-hero-in gap-3 [animation-delay:420ms] sm:flex sm:flex-wrap sm:justify-center lg:justify-start">
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2.5 rounded-full bg-navy-900 px-8 py-3.5 font-bold text-white shadow-soft transition hover:-translate-y-0.5 hover:bg-navy-800 hover:shadow-gold"
            >
              <Send className="size-5 text-gold-400" aria-hidden="true" /> Send an Enquiry
            </a>
            <a
              href={`tel:+91${site.phones[0]}`}
              className="inline-flex items-center justify-center gap-2.5 rounded-full border-2 border-gold-500 bg-white/80 px-8 py-3 font-bold text-navy-900 transition hover:-translate-y-0.5 hover:bg-gold-500 hover:text-navy-950"
            >
              <Phone className="size-5" aria-hidden="true" /> Call Now
            </a>
          </div>
        </div>
      </div>

      <div className="relative h-1 bg-linear-to-r from-gold-700 via-gold-400 to-gold-700" aria-hidden="true" />
    </section>
  );
}
