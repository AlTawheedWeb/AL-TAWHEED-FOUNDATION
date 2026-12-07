import Link from "next/link";
import { Check, Send } from "lucide-react";
import { programHref } from "@/lib/programs";
import ImageSlot from "./ui/ImageSlot";

/** Large listing card for a program (used on /services and /education). */
export default function ProgramCard({ program, reverse = false, index }) {
  const Icon = program.icon;
  return (
    <article className="reveal group relative overflow-hidden rounded-4xl border border-gold-500/30 bg-linear-to-br from-white to-cream-50 p-4 shadow-soft transition duration-500 hover:border-gold-500/60 hover:shadow-gold sm:p-6">
      {/* Gold top bar on hover */}
      <span
        className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-linear-to-r from-gold-600 via-gold-400 to-gold-600 transition-transform duration-700 group-hover:scale-x-100"
        aria-hidden="true"
      />

      <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
        {/* Photo: full 4:3 image */}
        <div className={`relative ${reverse ? "lg:order-2" : ""}`}>
          <ImageSlot
            src={program.image}
            alt={program.title}
            label={program.title}
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="aspect-4/3 w-full rounded-3xl ring-1 ring-gold-500/30 [&_img]:transition-transform [&_img]:duration-700 group-hover:[&_img]:scale-105"
          />
          <span className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full border border-white/30 bg-navy-950/70 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-gold-300 backdrop-blur-md">
            <Icon className="size-4" strokeWidth={1.8} aria-hidden="true" />
            {program.category}
          </span>
        </div>

        {/* Text */}
        <div className="relative px-2 pb-4 sm:px-4 lg:py-6">
          {index !== undefined && (
            <span
              className="absolute right-2 top-0 font-serif text-7xl font-extrabold text-transparent opacity-30 [-webkit-text-stroke:1.5px_var(--color-gold-500)] sm:right-4"
              aria-hidden="true"
            >
              {String(index + 1).padStart(2, "0")}
            </span>
          )}

          <span className="grid size-14 place-items-center rounded-2xl bg-linear-to-br from-gold-400 to-gold-600 text-navy-950 shadow-gold transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110">
            <Icon className="size-7" strokeWidth={1.7} />
          </span>
          <h3 className="mt-5 font-serif text-3xl font-extrabold tracking-tight text-navy-900 sm:text-4xl">{program.title}</h3>
          <span className="mt-3 block h-0.5 w-12 rounded-full bg-gold-500 transition-all duration-500 group-hover:w-24" aria-hidden="true" />
          <p className="mt-4 leading-relaxed text-navy-900/80">{program.intro}</p>

          <ul className="mt-6 grid gap-x-5 gap-y-2.5 sm:grid-cols-2">
            {program.offerings.map((o) => (
              <li key={o.name} className="flex items-center gap-2.5 text-sm font-semibold text-navy-900">
                <span className="grid size-5 shrink-0 place-items-center rounded-full bg-gold-500/15 text-gold-700">
                  <Check className="size-3" strokeWidth={3} aria-hidden="true" />
                </span>
                {o.name}
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href={programHref(program)}
              className="inline-flex items-center gap-2 rounded-lg bg-navy-900 px-6 py-3.5 font-semibold text-white shadow-soft transition hover:-translate-y-0.5 hover:bg-navy-800"
            >
              View Details
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-lg border-2 border-gold-500 bg-white/70 px-6 py-3 font-semibold text-navy-900 transition hover:-translate-y-0.5 hover:bg-gold-500 hover:text-navy-950"
            >
              <Send className="size-4" /> Enquire Now
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
