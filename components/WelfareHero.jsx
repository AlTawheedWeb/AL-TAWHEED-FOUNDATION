import Image from "next/image";
import Link from "next/link";
import { GraduationCap, HandHeart, Heart, Stethoscope, Users } from "lucide-react";
import MosqueSkyline from "./ui/MosqueSkyline";

const features = [
  { icon: Stethoscope, title: "Healthcare Support", text: "Medical care & wellness services" },
  { icon: GraduationCap, title: "Education Assistance", text: "Learning opportunities for all" },
  { icon: Users, title: "Family Support", text: "Essential help for needy families" },
  { icon: HandHeart, title: "Community Upliftment", text: "Long-term welfare initiatives" },
];

const WAVE = "M0 20C220 120 480 160 720 160C960 160 1220 120 1440 20";

/** Welfare page banner: headline, photo collage, feature strip and a navy wave behind it. */
export default function WelfareHero() {
  return (
    <section className="relative overflow-hidden bg-linear-to-b from-cream-100 via-cream-50 to-cream-50">
      <div className="pattern-geo pointer-events-none absolute inset-0 opacity-30" aria-hidden="true" />

      {/* Navy wave behind the feature strip */}
      <svg viewBox="0 0 1440 200" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 -bottom-px h-56 w-full sm:h-48 lg:h-52" aria-hidden="true">
        <path d={`${WAVE}V200H0Z`} fill="var(--color-navy-900)" />
        <path d={WAVE} fill="none" stroke="var(--color-gold-400)" strokeWidth="8" vectorEffect="non-scaling-stroke" />
      </svg>

      <div className="relative mx-auto grid max-w-7xl items-center gap-6 px-4 pt-6 sm:px-6 lg:grid-cols-[1fr_1.25fr] lg:gap-8 lg:pt-12">
        {/* Collage: on top on phones, right side on lg */}
        <div className="relative aspect-[1650/919] w-full animate-hero-in lg:order-2">
          <Image
            src="/images/welfare-collage-hd.webp"
            alt="Food support, health check-ups and education for families"
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 55vw"
            className="object-contain drop-shadow-xl"
          />
        </div>

        {/* Text */}
        <div className="relative text-center lg:order-1 lg:pb-6 lg:text-left">
          <MosqueSkyline className="pointer-events-none absolute -bottom-6 left-0 hidden w-96 text-gold-500 opacity-15 lg:block" />
          <span className="inline-flex animate-hero-in items-center gap-2 rounded-full border border-gold-500/40 bg-white/85 px-4 py-2 text-sm font-bold text-navy-900 shadow-soft">
            <Users className="size-4 fill-gold-500 text-gold-600" aria-hidden="true" />
            Our Welfare Initiatives
          </span>

          <h1 className="relative mt-5 animate-hero-in font-serif text-[2.3rem] font-extrabold leading-[1.1] tracking-tight text-navy-900 [animation-delay:120ms] sm:text-5xl xl:text-6xl">
            Community Care
            <br />
            &amp; Social <span className="text-gold-gradient">Welfare</span>
          </h1>
          <svg viewBox="0 0 400 14" className="mt-2 h-3.5 w-72 animate-hero-in text-gold-500 [animation-delay:220ms] max-lg:mx-auto sm:w-96" aria-hidden="true">
            <path d="M4 11C90 3 250 1 396 7" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
          </svg>

          <p className="relative mt-4 max-w-md animate-hero-in text-base leading-relaxed text-navy-900/80 [animation-delay:300ms] max-lg:mx-auto sm:text-lg">
            Healthcare, education and basic support for families who need it most.
          </p>

          <div className="relative mt-6 grid animate-hero-in gap-3 [animation-delay:420ms] sm:flex sm:flex-wrap sm:justify-center lg:justify-start">
            <a
              href="#initiatives"
              className="inline-flex items-center justify-center gap-2.5 rounded-full border border-gold-500 bg-navy-900 px-7 py-3.5 font-bold text-white shadow-soft transition hover:-translate-y-0.5 hover:bg-navy-800 hover:shadow-gold"
            >
              <Heart className="size-5 text-gold-400" aria-hidden="true" /> Explore Our Initiatives
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2.5 rounded-full border-2 border-gold-500 bg-white/85 px-7 py-3 font-bold text-navy-900 transition hover:-translate-y-0.5 hover:bg-gold-500 hover:text-navy-950"
            >
              <HandHeart className="size-5" aria-hidden="true" /> Support a Cause
            </Link>
          </div>
        </div>
      </div>

      {/* Feature strip */}
      <div className="relative mx-auto max-w-7xl px-4 pb-10 pt-8 sm:px-6 lg:pb-14 lg:pt-10">
        <ul className="grid animate-hero-in gap-y-5 rounded-3xl bg-white p-5 shadow-soft ring-1 ring-gold-500/25 [animation-delay:500ms] sm:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-gold-500/25">
          {features.map(({ icon: Icon, title, text }) => (
            <li key={title} className="group flex items-center gap-4 lg:px-4">
              <span className="grid size-14 shrink-0 place-items-center rounded-full bg-linear-to-br from-cream-100 to-gold-300/60 text-gold-700 transition duration-300 group-hover:scale-110 group-hover:from-gold-400 group-hover:to-gold-600 group-hover:text-navy-950">
                <Icon className="size-7" strokeWidth={1.7} aria-hidden="true" />
              </span>
              <span>
                <span className="block font-bold text-navy-900">{title}</span>
                <span className="block text-sm font-semibold leading-snug text-navy-900/65">{text}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
