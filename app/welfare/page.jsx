import { Quote } from "lucide-react";
import WelfareHero from "@/components/WelfareHero";
import CTABanner from "@/components/CTABanner";
import ImageSlot from "@/components/ui/ImageSlot";
import LinedHeading, { Flourish } from "@/components/ui/LinedHeading";
import MosqueSkyline from "@/components/ui/MosqueSkyline";
import RingIcon from "@/components/ui/RingIcon";
import { welfare } from "@/lib/content";

export const metadata = {
  title: "Community & Human Welfare | Al-Tawheed Foundation",
  description: "Free medical camps, health awareness, blood donation, scholarships, food distribution and patient support.",
};

export default function WelfarePage() {
  return (
    <>
      <WelfareHero />

      {/* Intro */}
      <section className="relative overflow-hidden bg-cream-50 py-20 sm:py-24">
        <div className="pattern-geo pointer-events-none absolute inset-0 opacity-30" aria-hidden="true" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
          <div className="reveal-left">
            <span className="inline-flex items-center gap-2 rounded-full border border-gold-500/40 bg-white/70 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.25em] text-gold-700">
              <span className="size-1.5 rotate-45 bg-gold-500" aria-hidden="true" />
              Serving Humanity
              <span className="size-1.5 rotate-45 bg-gold-500" aria-hidden="true" />
            </span>
            <h2 className="mt-5 font-serif text-3xl font-extrabold leading-tight tracking-tight text-navy-900 sm:text-4xl lg:text-5xl">
              Care that reaches <span className="text-gold-gradient">every doorstep</span>
            </h2>
            <Flourish className="mt-3" />
            <p className="mt-5 text-lg leading-relaxed text-navy-900/80">{welfare.intro}</p>

            <blockquote className="relative mt-8 overflow-hidden rounded-2xl bg-linear-to-br from-navy-800 to-navy-950 p-6 pl-16 shadow-soft ring-1 ring-gold-500/30 sm:p-7 sm:pl-20">
              <span className="pattern-geo-light pointer-events-none absolute inset-0" aria-hidden="true" />
              <Quote className="absolute left-5 top-6 size-8 text-gold-400 sm:left-6 sm:size-10" aria-hidden="true" />
              <p className="relative text-lg leading-relaxed text-cream-100 sm:text-xl">
                &ldquo;The best of people are those who are most beneficial to people.&rdquo;
              </p>
            </blockquote>
          </div>

          <div className="reveal-right relative">
            <div
              className="absolute -bottom-4 -right-4 left-6 top-6 rounded-3xl border-2 border-gold-500/40 sm:-bottom-5 sm:-right-5"
              aria-hidden="true"
            />
            <ImageSlot
              src={welfare.image}
              alt="Al-Tawheed volunteers supporting the community"
              label="Welfare image"
              sizes="(max-width: 1024px) 100vw, 45vw"
              className="aspect-4/3 w-full rounded-3xl shadow-soft ring-1 ring-gold-500/30"
            />
          </div>
        </div>
      </section>

      {/* Initiatives */}
      <section id="initiatives" className="relative overflow-hidden bg-linear-to-b from-cream-100 to-cream-50 py-20 sm:py-24">
        <div className="pattern-geo pointer-events-none absolute inset-0 opacity-40" aria-hidden="true" />
        <MosqueSkyline className="pointer-events-none absolute -bottom-1 right-0 hidden w-[34rem] text-gold-500 opacity-15 lg:block" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
          <LinedHeading eyebrow="Our Initiatives" title="How We" highlight="Serve" flourish />

          {/* Flex-wrap so an uneven last row stays centred */}
          <ul className="mt-14 flex flex-wrap justify-center gap-6">
            {welfare.initiatives.map(({ icon, title, text }, i) => (
              <li
                key={title}
                style={{ "--reveal-i": i % 3 }}
                className="reveal group relative w-full rounded-[1.75rem] bg-linear-to-br from-gold-400/60 via-gold-500/10 to-gold-400/60 p-px shadow-soft transition duration-500 hover:-translate-y-2 hover:shadow-gold sm:w-[calc(50%-0.75rem)] lg:w-[calc((100%-3rem)/3)]"
              >
                <div className="relative h-full overflow-hidden rounded-[calc(1.75rem-1px)] bg-white p-7 transition-colors duration-500 group-hover:bg-navy-900 sm:p-8">
                  <div
                    className="pattern-geo-light absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                    aria-hidden="true"
                  />
                  <span
                    className="absolute right-6 top-4 font-serif text-6xl font-extrabold text-transparent opacity-40 transition-opacity duration-500 [-webkit-text-stroke:1.5px_var(--color-gold-500)] group-hover:opacity-70"
                    aria-hidden="true"
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <RingIcon icon={icon} />
                  <h3 className="relative mt-6 font-serif text-xl font-bold text-navy-900 transition-colors duration-500 group-hover:text-white sm:text-2xl">
                    {title}
                  </h3>
                  <span
                    className="relative mt-3 block h-0.5 w-10 rounded-full bg-gold-500 transition-all duration-500 group-hover:w-20 group-hover:bg-gold-400"
                    aria-hidden="true"
                  />
                  <p className="relative mt-3 leading-relaxed text-navy-900/75 transition-colors duration-500 group-hover:text-cream-200/85">
                    {text}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Ways to help */}
      <section className="relative overflow-hidden bg-navy-950 py-20 sm:py-24">
        <div className="pattern-geo-light pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="pointer-events-none absolute -left-40 -top-40 size-[32rem] rounded-full bg-gold-500/15 blur-3xl" aria-hidden="true" />
        <div className="pointer-events-none absolute -bottom-48 -right-40 size-[32rem] rounded-full bg-navy-600/40 blur-3xl" aria-hidden="true" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
          <LinedHeading
            eyebrow="Get Involved"
            title="Ways You Can"
            highlight="Help"
            text="Every hour and every rupee makes a difference."
            flourish
            light
          />

          <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {welfare.ways.map(({ icon: Icon, title, text }, i) => (
              <li
                key={title}
                style={{ "--reveal-i": i }}
                className="reveal group relative overflow-hidden rounded-3xl border border-gold-500/25 bg-white/5 p-7 text-center backdrop-blur transition duration-500 hover:-translate-y-2 hover:border-gold-400/70 hover:bg-white/10 hover:shadow-gold"
              >
                <span
                  className="absolute inset-x-0 top-0 h-1 origin-center scale-x-0 bg-linear-to-r from-gold-600 via-gold-400 to-gold-600 transition-transform duration-500 group-hover:scale-x-100"
                  aria-hidden="true"
                />
                <span className="mx-auto grid size-16 place-items-center rounded-2xl bg-linear-to-br from-gold-400 to-gold-600 text-navy-950 shadow-gold transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110">
                  <Icon className="size-8" strokeWidth={1.7} />
                </span>
                <h3 className="mt-6 font-serif text-xl font-bold text-white">{title}</h3>
                <span className="mx-auto mt-3 block h-0.5 w-10 rounded-full bg-gold-400 transition-all duration-500 group-hover:w-20" aria-hidden="true" />
                <p className="mt-3 leading-relaxed text-cream-200/80">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CTABanner
        title="Join our mission"
        text="Volunteer, donate or partner with us. Reach out and our team will guide you."
        primary={{ label: "Get Involved", href: "/contact" }}
      />
    </>
  );
}
