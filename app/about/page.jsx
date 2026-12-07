import AboutHero from "@/components/AboutHero";
import { AtAGlance, ServiceDirectory } from "@/components/AboutDetails";
import Categories from "@/components/Categories";
import MissionPillars from "@/components/MissionPillars";
import WhyUs from "@/components/WhyUs";
import ImageSlot from "@/components/ui/ImageSlot";
import RingIcon from "@/components/ui/RingIcon";
import LinedHeading, { Flourish } from "@/components/ui/LinedHeading";
import { about, aboutPage, pillars } from "@/lib/content";

export const metadata = {
  title: "About Us | Al-Tawheed Foundation",
  description: "Our story, mission and vision: serving society through healthcare, education and humanitarian welfare in Hyderabad.",
};

/* Faint Islamic arch outlines at the section edges */
function Arches({ side }) {
  return (
    <svg
      viewBox="0 0 120 220"
      aria-hidden="true"
      className={`pointer-events-none absolute bottom-0 hidden h-full max-h-96 w-36 text-gold-500/25 lg:block ${
        side === "left" ? "left-0" : "right-0 -scale-x-100"
      }`}
    >
      <g fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M10 220V90C10 50 40 25 60 8c20 17 50 42 50 82v130" />
        <path d="M26 220V96c0-30 20-52 34-64 14 12 34 34 34 64v124" />
        <path d="M42 220V104c0-18 10-32 18-40 8 8 18 22 18 40v116" strokeOpacity="0.7" />
      </g>
    </svg>
  );
}

export default function AboutPage() {
  return (
    <>
      <AboutHero />

      {/* Story */}
      <section className="relative overflow-hidden bg-cream-50 py-20 sm:py-24">
        <div className="pattern-geo pointer-events-none absolute inset-0 opacity-30" aria-hidden="true" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          <div className="reveal-left relative">
            <div
              className="absolute -bottom-4 -left-4 right-6 top-6 rounded-3xl border-2 border-gold-500/40 sm:-bottom-5 sm:-left-5"
              aria-hidden="true"
            />
            <ImageSlot
              src={aboutPage.image ?? about.image}
              alt="The Al-Tawheed Foundation centre building"
              label="About image"
              sizes="(max-width: 1024px) 100vw, 45vw"
              className="aspect-4/3 w-full rounded-3xl shadow-soft ring-1 ring-gold-500/30"
            />
          </div>

          <div className="reveal-right">
            <span className="inline-flex items-center gap-2 rounded-full border border-gold-500/40 bg-white/70 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.25em] text-gold-700">
              <span className="size-1.5 rotate-45 bg-gold-500" aria-hidden="true" />
              Our Story
              <span className="size-1.5 rotate-45 bg-gold-500" aria-hidden="true" />
            </span>
            <h2 className="mt-5 font-serif text-3xl font-extrabold leading-tight tracking-tight text-navy-900 sm:text-4xl lg:text-5xl">
              Rooted in faith, <span className="text-gold-gradient">driven by service</span>
            </h2>
            <Flourish className="mt-3" />
            {aboutPage.story.map((p) => (
              <p key={p} className="mt-5 text-lg leading-relaxed text-navy-900/80">
                {p}
              </p>
            ))}

            <ul className="mt-8 flex flex-wrap gap-3">
              {pillars.map(({ icon: Icon, title }) => (
                <li
                  key={title}
                  className="flex items-center gap-2.5 rounded-xl border border-gold-500/30 bg-linear-to-br from-white to-cream-100 px-4 py-2.5 font-bold text-navy-900 shadow-soft"
                >
                  <Icon className="size-5 text-gold-600" strokeWidth={1.6} aria-hidden="true" />
                  {title}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <AtAGlance />

      {/* Mission & Vision */}
      <section className="relative overflow-hidden bg-linear-to-b from-cream-100 to-cream-50 py-20 sm:py-24">
        <div className="pattern-geo pointer-events-none absolute inset-0 opacity-40" aria-hidden="true" />
        <Arches side="left" />
        <Arches side="right" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
          <LinedHeading eyebrow="Our Purpose" title="Mission &" highlight="Vision" flourish />

          <div className="mx-auto mt-14 grid max-w-5xl gap-6 md:grid-cols-2 lg:gap-8">
            {[aboutPage.mission, aboutPage.vision].map((m, i) => (
              <article
                key={m.title}
                style={{ "--reveal-i": i }}
                className="reveal group relative rounded-[1.75rem] bg-linear-to-br from-gold-400/60 via-gold-500/10 to-gold-400/60 p-px shadow-soft transition duration-500 hover:-translate-y-2 hover:shadow-gold"
              >
                <div className="relative h-full overflow-hidden rounded-[calc(1.75rem-1px)] bg-white p-8 transition-colors duration-500 group-hover:bg-navy-900 sm:p-10">
                  <div
                    className="pattern-geo-light absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                    aria-hidden="true"
                  />
                  <span
                    className="absolute right-6 top-4 font-serif text-7xl font-extrabold text-transparent opacity-40 transition-opacity duration-500 [-webkit-text-stroke:1.5px_var(--color-gold-500)] group-hover:opacity-70"
                    aria-hidden="true"
                  >
                    0{i + 1}
                  </span>
                  <RingIcon icon={m.icon} />
                  <h3 className="relative mt-7 font-serif text-2xl font-bold text-navy-900 transition-colors duration-500 group-hover:text-white sm:text-3xl">
                    {m.title}
                  </h3>
                  <span
                    className="relative mt-3 block h-0.5 w-12 rounded-full bg-gold-500 transition-all duration-500 group-hover:w-24 group-hover:bg-gold-400"
                    aria-hidden="true"
                  />
                  <p className="relative mt-4 text-lg leading-relaxed text-navy-900/80 transition-colors duration-500 group-hover:text-cream-200/85">
                    {m.text}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Pillars (same cards as the home page) */}
      <MissionPillars eyebrow="What We Do" title="Three Pillars of" highlight="Service" id="pillars" />

      <ServiceDirectory />

      <Categories />

      {/* Values */}
      <section className="relative overflow-hidden bg-cream-100 py-20 sm:py-24">
        <div className="pattern-geo pointer-events-none absolute inset-0 opacity-40" aria-hidden="true" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
          <LinedHeading eyebrow="What Guides Us" title="Our" highlight="Values" flourish />

          <dl className="mx-auto mt-14 grid max-w-5xl gap-6 sm:grid-cols-3">
            {about.values.map(({ icon, title, text }, i) => (
              <div
                key={title}
                style={{ "--reveal-i": i }}
                className="reveal group relative flex flex-col items-center overflow-hidden rounded-3xl border border-gold-500/30 bg-linear-to-b from-white to-cream-50 p-8 text-center shadow-soft transition duration-500 hover:-translate-y-2 hover:border-gold-500/70 hover:shadow-gold"
              >
                <span
                  className="absolute inset-x-0 top-0 h-1 origin-center scale-x-0 bg-linear-to-r from-gold-600 via-gold-400 to-gold-600 transition-transform duration-500 group-hover:scale-x-100"
                  aria-hidden="true"
                />
                <span
                  className="absolute right-5 top-3 font-serif text-4xl font-extrabold text-transparent opacity-40 [-webkit-text-stroke:1.2px_var(--color-gold-500)]"
                  aria-hidden="true"
                >
                  0{i + 1}
                </span>
                <RingIcon icon={icon} />
                <dt className="mt-6 font-serif text-xl font-bold text-navy-900">{title}</dt>
                <span className="mt-3 block h-0.5 w-10 rounded-full bg-gold-500 transition-all duration-500 group-hover:w-20" aria-hidden="true" />
                <dd className="mt-3 font-semibold leading-relaxed text-navy-900/75">{text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <WhyUs dark />
    </>
  );
}
