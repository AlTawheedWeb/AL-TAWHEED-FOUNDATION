import { about } from "@/lib/content";
import ImageSlot from "./ui/ImageSlot";
import MosqueSkyline from "./ui/MosqueSkyline";

/* Gold flourish under the title, left-aligned */
function Flourish() {
  return (
    <svg viewBox="0 0 180 16" className="mt-3 h-4 w-44 text-gold-500" aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round">
        <path d="M2 8h56M122 8h56" strokeOpacity="0.7" />
        <path d="M60 8c6-5 12-5 15 0s9 5 15 0c6 5 12 5 15 0s9-5 15 0" />
      </g>
      <path d="M90 3l3 5-3 5-3-5z" fill="currentColor" />
    </svg>
  );
}

export default function About() {
  return (
    <section id="about" className="relative overflow-hidden bg-linear-to-r from-cream-50 to-cream-100 py-16 sm:py-20">
      <div className="pattern-geo pointer-events-none absolute inset-0 opacity-30" aria-hidden="true" />
      <MosqueSkyline className="pointer-events-none absolute -bottom-1 right-0 w-72 text-gold-500 opacity-30 sm:w-[26rem] lg:w-[34rem]" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
        {/* Photo: full 4:3 image with a gold offset frame */}
        <div className="reveal-left relative">
          <div
            className="absolute -bottom-4 -left-4 right-6 top-6 rounded-3xl border-2 border-gold-500/40 sm:-bottom-5 sm:-left-5"
            aria-hidden="true"
          />
          <ImageSlot
            src={about.image}
            alt="The Al-Tawheed Foundation centre building"
            label="Building image"
            sizes="(max-width: 1024px) 100vw, 45vw"
            className="aspect-4/3 w-full rounded-3xl shadow-soft ring-1 ring-gold-500/30"
          />
        </div>

        {/* Text */}
        <div className="reveal-right pb-24 sm:pb-28 lg:pb-0">
          <h2 className="font-serif text-4xl font-extrabold tracking-tight text-navy-900 sm:text-5xl">{about.title}</h2>
          <Flourish />
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-navy-900/85 sm:text-xl sm:leading-relaxed">
            {about.text}
          </p>
        </div>
      </div>
    </section>
  );
}
