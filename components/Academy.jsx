import Link from "next/link";
import { academy } from "@/lib/content";
import ImageSlot from "./ui/ImageSlot";

/*
  The photo keeps its own 2:1 ratio everywhere, so the whole image is visible (no cropping).
  lg+: photo left, text and course cards right. Below lg: photo on top.
*/
export default function Academy() {
  return (
    <section id="academy" className="relative overflow-hidden bg-cream-50 py-16 sm:py-20 lg:py-24">
      <div className="pattern-geo pointer-events-none absolute inset-0 opacity-40" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -left-40 top-1/2 size-[32rem] -translate-y-1/2 rounded-full bg-gold-300/30 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1.1fr_1fr] lg:gap-14">
        {/* Photo: full image at 2:1, with a gold offset frame behind it */}
        <div className="reveal-left relative">
          <div
            className="absolute -bottom-4 -left-4 right-6 top-6 rounded-3xl border-2 border-gold-500/40 sm:-bottom-5 sm:-left-5"
            aria-hidden="true"
          />
          <ImageSlot
            src={academy.image}
            alt="Students in practical cosmetology training at Al-Tawheed Academy"
            label="Academy image"
            sizes="(max-width: 1024px) 100vw, 55vw"
            className="aspect-2/1 w-full rounded-3xl shadow-soft ring-1 ring-gold-500/30"
          />
        </div>

        {/* Content */}
        <div className="reveal-right">
          <h2 className="font-serif text-3xl font-extrabold leading-tight tracking-tight text-navy-900 sm:text-4xl xl:text-[2.75rem]">
            {academy.title}
          </h2>
          <p className="mt-4 max-w-xl text-lg leading-relaxed text-navy-900/80">{academy.text}</p>

          <ul className="mt-8 grid gap-3.5 sm:grid-cols-2">
            {academy.courses.map(({ icon: Icon, label }, i) => (
              <li
                key={label}
                style={{ "--reveal-i": i % 2 }}
                className="reveal group flex min-h-[4.5rem] items-center gap-4 rounded-xl border border-gold-500/30 bg-linear-to-br from-white to-cream-100 px-5 py-3 shadow-soft transition duration-300 hover:-translate-y-1 hover:border-gold-500/70 hover:shadow-gold"
              >
                <Icon
                  className="size-8 shrink-0 text-gold-600 transition-transform duration-300 group-hover:scale-110"
                  strokeWidth={1.5}
                />
                <span className="font-bold leading-snug text-navy-900">{label}</span>
              </li>
            ))}
          </ul>

          <Link
            href="/contact"
            className="group mt-9 inline-flex items-center gap-2 rounded-lg bg-navy-900 px-6 py-3.5 font-semibold text-white shadow-soft transition hover:-translate-y-0.5 hover:bg-navy-800"
          >
            Enquire About Admissions
          </Link>
        </div>
      </div>
    </section>
  );
}
