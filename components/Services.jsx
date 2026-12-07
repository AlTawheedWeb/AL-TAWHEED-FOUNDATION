import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { services } from "@/lib/content";
import ImageSlot from "./ui/ImageSlot";
import LinedHeading from "./ui/LinedHeading";

export default function Services() {
  return (
    <section id="services" className="relative overflow-hidden bg-linear-to-b from-cream-100 to-cream-50 py-20 sm:py-24">
      <div className="pattern-geo pointer-events-none absolute inset-0 opacity-40" aria-hidden="true" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <LinedHeading
          title="Our Core Services"
          text="Holistic care, professional learning and community support, delivered by a trusted team."
        />

        <div className="mt-12 grid gap-5 lg:grid-cols-2 lg:gap-6">
          {services.map(({ icon: Icon, ...s }, i) => (
            <Link
              key={s.title}
              href={s.href}
              style={{ "--reveal-i": i % 2 }}
              className="reveal group relative flex flex-col overflow-hidden rounded-2xl border border-gold-500/25 bg-white/90 shadow-soft transition duration-300 hover:-translate-y-1.5 hover:border-gold-500/70 hover:bg-white hover:shadow-gold sm:grid sm:grid-cols-[45%_1fr] sm:items-center"
            >
              {/* Photo: always 3:2 */}
              <div className="relative aspect-3/2 shrink-0 overflow-hidden sm:m-3 sm:rounded-xl">
                <ImageSlot
                  src={s.image}
                  alt={s.title}
                  label={s.title}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 45vw, 22vw"
                  className="absolute! inset-0 transition-transform duration-700 ease-out group-hover:scale-110"
                />
              </div>

              {/* Text */}
              <div className="relative flex flex-1 flex-col p-5 pb-14 sm:h-full sm:py-5 sm:pl-2 sm:pr-5">
                <Icon
                  className="size-8 text-gold-600 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:scale-110"
                  strokeWidth={1.5}
                />
                <h3 className="mt-2.5 font-serif text-lg font-extrabold leading-tight text-navy-900 sm:text-xl">
                  {s.title}
                </h3>
                <span
                  className="mt-2 block h-0.5 w-8 rounded-full bg-gold-500 transition-all duration-300 group-hover:w-14"
                  aria-hidden="true"
                />
                <p className="mt-2 flex-1 pr-6 text-base leading-relaxed text-navy-900/75">{s.text}</p>

                {/* Arrow button */}
                <span className="absolute bottom-4 right-4 grid size-8 place-items-center rounded-full bg-linear-to-br from-gold-400 to-gold-600 text-navy-950 shadow-gold transition duration-300 group-hover:translate-x-0.5 group-hover:scale-110">
                  <ChevronRight className="size-4" strokeWidth={2.5} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
