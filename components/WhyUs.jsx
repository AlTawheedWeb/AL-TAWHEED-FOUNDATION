import { aboutPage } from "@/lib/content";
import LinedHeading from "./ui/LinedHeading";

/** "Why People Choose Us" cards. `dark` = navy section, otherwise cream. */
export default function WhyUs({ dark = false }) {
  return (
    <section className={`relative overflow-hidden py-20 sm:py-24 ${dark ? "bg-navy-950" : "bg-cream-50"}`}>
      <div
        className={`pointer-events-none absolute inset-0 ${dark ? "pattern-geo-light" : "pattern-geo opacity-40"}`}
        aria-hidden="true"
      />
      {dark && (
        <>
          <div className="pointer-events-none absolute -left-40 -top-40 size-[32rem] rounded-full bg-gold-500/15 blur-3xl" aria-hidden="true" />
          <div className="pointer-events-none absolute -bottom-48 -right-40 size-[32rem] rounded-full bg-navy-600/40 blur-3xl" aria-hidden="true" />
        </>
      )}

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <LinedHeading eyebrow="Why Al-Tawheed" title="Why People" highlight="Choose Us" flourish light={dark} />

        <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {aboutPage.whyUs.map(({ icon: Icon, title, text }, i) => (
            <li
              key={title}
              style={{ "--reveal-i": i % 4 }}
              className={`reveal group relative overflow-hidden rounded-3xl p-7 transition duration-500 hover:-translate-y-2 hover:shadow-gold ${
                dark
                  ? "border border-gold-500/25 bg-white/5 backdrop-blur hover:border-gold-400/70 hover:bg-white/10"
                  : "border border-gold-500/25 bg-white shadow-soft hover:border-gold-500/60"
              }`}
            >
              {/* Gold top bar on hover */}
              <span
                className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-linear-to-r from-gold-600 via-gold-400 to-gold-600 transition-transform duration-500 group-hover:scale-x-100"
                aria-hidden="true"
              />
              <span
                className="absolute right-5 top-3 font-serif text-5xl font-extrabold text-transparent opacity-40 transition-opacity duration-500 [-webkit-text-stroke:1.5px_var(--color-gold-500)] group-hover:opacity-80"
                aria-hidden="true"
              >
                0{i + 1}
              </span>

              <span className="grid size-14 place-items-center rounded-2xl bg-linear-to-br from-gold-400 to-gold-600 text-navy-950 shadow-gold transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110">
                <Icon className="size-7" strokeWidth={1.7} />
              </span>
              <h3 className={`mt-6 font-serif text-xl font-bold ${dark ? "text-white" : "text-navy-900"}`}>{title}</h3>
              <span
                className="mt-3 block h-0.5 w-10 rounded-full bg-gold-500 transition-all duration-500 group-hover:w-20"
                aria-hidden="true"
              />
              <p className={`mt-3 leading-relaxed ${dark ? "text-cream-200/80" : "text-navy-900/75"}`}>{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
