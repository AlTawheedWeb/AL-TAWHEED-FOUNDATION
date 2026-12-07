import Link from "next/link";
import { Check, ChevronRight, Phone } from "lucide-react";
import { site } from "@/lib/content";
import { programHref, programsIn } from "@/lib/programs";
import PageHero from "./PageHero";
import ProgramHero from "./ProgramHero";
import CoursesProgramHero from "./CoursesProgramHero";
import SplitProgramHero from "./SplitProgramHero";
import CTABanner from "./CTABanner";
import FAQ from "./FAQ";
import ProcessSteps from "./ProcessSteps";
import ImageSlot from "./ui/ImageSlot";
import LinedHeading, { Flourish } from "./ui/LinedHeading";
import MosqueSkyline from "./ui/MosqueSkyline";
import WhatsAppIcon from "./ui/WhatsAppIcon";

const sectionMeta = {
  services: { label: "Services", href: "/services" },
  education: { label: "Education", href: "/education" },
};

/* Small diamond pill used above left-aligned headings */
function Pill({ children }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-gold-500/40 bg-white/70 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.25em] text-gold-700">
      <span className="size-1.5 rotate-45 bg-gold-500" aria-hidden="true" />
      {children}
      <span className="size-1.5 rotate-45 bg-gold-500" aria-hidden="true" />
    </span>
  );
}

export default function ProgramDetail({ program }) {
  const Icon = program.icon;
  const meta = sectionMeta[program.section];
  const others = programsIn(program.section).filter((p) => p.slug !== program.slug);
  const wa = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(
    `Assalamu Alaikum, I would like to know more about: ${program.title}`
  )}`;
  const isCourse = program.section === "education";
  const heroLayouts = { split: SplitProgramHero, courses: CoursesProgramHero };
  const Hero = heroLayouts[program.banner?.layout] ?? ProgramHero;

  return (
    <>
      {program.banner ? (
        <Hero
          program={program}
          crumbs={[meta, { label: program.title }]}
          bookHref={wa}
          bookLabel={isCourse ? "Enquire About Admission" : "Book a Consultation"}
        />
      ) : (
        <PageHero title={program.title} text={program.short} crumbs={[meta, { label: program.title }]} />
      )}

      {/* Overview */}
      <section className="relative overflow-hidden bg-cream-50 py-20 sm:py-24">
        <div className="pattern-geo pointer-events-none absolute inset-0 opacity-30" aria-hidden="true" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          {/* Photo: full 4:3 image, gold frame, floating icon */}
          <div className="reveal-left relative">
            <div
              className="absolute -bottom-4 -left-4 right-6 top-6 rounded-3xl border-2 border-gold-500/40 sm:-bottom-5 sm:-left-5"
              aria-hidden="true"
            />
            <ImageSlot
              src={program.image}
              alt={program.title}
              label={program.title}
              sizes="(max-width: 1024px) 100vw, 45vw"
              className="aspect-4/3 w-full rounded-3xl shadow-soft ring-1 ring-gold-500/30"
            />
            <span className="absolute -bottom-7 right-8 grid size-16 place-items-center rounded-2xl border-4 border-cream-50 bg-linear-to-br from-gold-400 to-gold-600 text-navy-950 shadow-gold">
              <Icon className="size-7" strokeWidth={1.7} />
            </span>
          </div>

          <div className="reveal-right">
            <Pill>Overview</Pill>
            <h2 className="mt-5 font-serif text-3xl font-extrabold leading-tight tracking-tight text-navy-900 sm:text-4xl lg:text-5xl">
              {isCourse ? "Learn with" : "Care you can"}{" "}
              <span className="text-gold-gradient">{isCourse ? "confidence" : "trust"}</span>
            </h2>
            <Flourish className="mt-3" />
            <p className="mt-5 text-lg leading-relaxed text-navy-900/80">{program.intro}</p>

            <ul className="mt-7 grid gap-3 sm:grid-cols-2">
              {program.benefits.map((b) => (
                <li
                  key={b}
                  className="flex items-center gap-3 rounded-xl border border-gold-500/30 bg-linear-to-br from-white to-cream-100 px-4 py-3 text-sm font-bold text-navy-900 shadow-soft"
                >
                  <span className="grid size-6 shrink-0 place-items-center rounded-full bg-linear-to-br from-gold-400 to-gold-600 text-navy-950">
                    <Check className="size-3.5" strokeWidth={3} aria-hidden="true" />
                  </span>
                  {b}
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={wa}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 rounded-lg bg-navy-900 px-6 py-3.5 font-semibold text-white shadow-soft transition hover:-translate-y-0.5 hover:bg-navy-800 hover:shadow-gold"
              >
                <WhatsAppIcon className="size-5 text-[#25D366]" />
                {isCourse ? "Enquire About Admission" : "Book a Consultation"}
              </a>
              <a
                href={`tel:+91${site.phones[0]}`}
                className="inline-flex items-center gap-2 rounded-lg border-2 border-gold-500 bg-white/70 px-6 py-3 font-semibold text-navy-900 transition hover:-translate-y-0.5 hover:bg-gold-500 hover:text-navy-950"
              >
                <Phone className="size-4" /> +91 {site.phones[0]}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Offerings */}
      <section id="offerings" className="relative overflow-hidden bg-linear-to-b from-cream-100 to-cream-50 py-20 sm:py-24">
        <div className="pattern-geo pointer-events-none absolute inset-0 opacity-40" aria-hidden="true" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
          <LinedHeading
            eyebrow={isCourse ? "What You Can Study" : "What We Offer"}
            title={isCourse ? "Courses &" : "Treatments &"}
            highlight={isCourse ? "Tracks" : "Therapies"}
            flourish
          />

          {/* Flex-wrap so an uneven last row stays centred */}
          <ul className="mt-14 flex flex-wrap justify-center gap-5 lg:gap-6">
            {program.offerings.map((o, i) => (
              <li
                key={o.name}
                style={{ "--reveal-i": i % 3 }}
                className="reveal group relative w-full overflow-hidden rounded-3xl border border-gold-500/30 bg-linear-to-br from-white to-cream-50 p-7 shadow-soft transition duration-500 hover:-translate-y-2 hover:border-gold-500/70 hover:shadow-gold sm:w-[calc(50%-0.625rem)] lg:w-[calc((100%-3rem)/3)]"
              >
                <span
                  className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-linear-to-r from-gold-600 via-gold-400 to-gold-600 transition-transform duration-500 group-hover:scale-x-100"
                  aria-hidden="true"
                />
                <span
                  className="absolute right-5 top-3 font-serif text-5xl font-extrabold text-transparent opacity-35 transition-opacity duration-500 [-webkit-text-stroke:1.5px_var(--color-gold-500)] group-hover:opacity-80"
                  aria-hidden="true"
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="grid size-11 place-items-center rounded-xl bg-linear-to-br from-gold-400 to-gold-600 text-navy-950 shadow-gold transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110">
                  <Check className="size-5" strokeWidth={2.5} aria-hidden="true" />
                </span>
                <h3 className="mt-5 pr-12 font-serif text-xl font-bold leading-snug text-navy-900">{o.name}</h3>
                <span className="mt-3 block h-0.5 w-10 rounded-full bg-gold-500 transition-all duration-500 group-hover:w-20" aria-hidden="true" />
                {o.text && <p className="mt-3 leading-relaxed text-navy-900/75">{o.text}</p>}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ProcessSteps
        steps={program.process}
        title={isCourse ? "How to" : "How It"}
        highlight={isCourse ? "Enrol" : "Works"}
      />

      {/* FAQ + sidebar */}
      <section className="relative overflow-hidden bg-cream-50 py-20 sm:py-24">
        <div className="pattern-geo pointer-events-none absolute inset-0 opacity-30" aria-hidden="true" />
        <div className="relative mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] lg:gap-12">
          <div className="reveal">
            <Pill>Have Questions?</Pill>
            <h2 className="mt-5 font-serif text-3xl font-extrabold tracking-tight text-navy-900 sm:text-4xl">
              Frequently Asked <span className="text-gold-gradient">Questions</span>
            </h2>
            <Flourish className="mt-3" />
            <div className="mt-8">
              <FAQ items={program.faqs} />
            </div>
          </div>

          <aside className="reveal-right space-y-6 lg:pt-2">
            {/* Help card */}
            <div className="relative overflow-hidden rounded-3xl bg-linear-to-br from-navy-800 via-navy-900 to-navy-950 p-7 text-white shadow-soft ring-1 ring-gold-500/30">
              <div className="pattern-geo-light pointer-events-none absolute inset-0" aria-hidden="true" />
              <MosqueSkyline className="pointer-events-none absolute -bottom-1 right-0 w-64 text-gold-500 opacity-15" />
              <div className="relative">
                <h3 className="font-serif text-2xl font-extrabold tracking-tight">Need help choosing?</h3>
                <span className="mt-3 block h-0.5 w-12 rounded-full bg-gold-400" aria-hidden="true" />
                <p className="mt-3 text-cream-200/80">Our team will guide you to the right option.</p>
                <a
                  href={wa}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 flex items-center justify-center gap-2.5 rounded-lg bg-[#25D366] px-5 py-3 font-semibold text-white shadow-soft transition hover:-translate-y-0.5 hover:brightness-110"
                >
                  <WhatsAppIcon className="size-5" /> Chat on WhatsApp
                </a>
                <div className="mt-5 space-y-2">
                  {site.phones.map((p) => (
                    <a
                      key={p}
                      href={`tel:+91${p}`}
                      className="flex items-center justify-center gap-2 rounded-lg border border-gold-500/40 py-2.5 font-semibold text-cream-100 transition hover:border-gold-400 hover:bg-white/10"
                    >
                      <Phone className="size-4 text-gold-400" /> +91 {p}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Other programs */}
            {others.length > 0 && (
              <div className="rounded-3xl border border-gold-500/30 bg-linear-to-br from-white to-cream-50 p-6 shadow-soft">
                <h3 className="font-serif text-xl font-extrabold text-navy-900">Other {meta.label}</h3>
                <span className="mt-3 block h-0.5 w-10 rounded-full bg-gold-500" aria-hidden="true" />
                <ul className="mt-4 space-y-3">
                  {others.map((o) => (
                    <li key={o.slug}>
                      <Link
                        href={programHref(o)}
                        className="group flex items-center gap-3 rounded-2xl border border-transparent p-2 transition hover:border-gold-500/40 hover:bg-cream-100"
                      >
                        <ImageSlot
                          src={o.image}
                          alt=""
                          label=""
                          sizes="80px"
                          className="aspect-4/3 w-20 shrink-0 rounded-xl ring-1 ring-gold-500/30"
                        />
                        <span className="flex-1 font-bold leading-snug text-navy-900 transition-colors group-hover:text-gold-700">
                          {o.title}
                        </span>
                        <span className="grid size-7 shrink-0 place-items-center rounded-full bg-linear-to-br from-gold-400 to-gold-600 text-navy-950 transition group-hover:translate-x-0.5">
                          <ChevronRight className="size-4" strokeWidth={2.5} />
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
                <Link
                  href={meta.href}
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-gold-700 transition-colors hover:text-gold-600"
                >
                  View all {meta.label.toLowerCase()}
                </Link>
              </div>
            )}
          </aside>
        </div>
      </section>

      <CTABanner
        title={isCourse ? "Start your career with us" : "Book your visit today"}
        text={
          isCourse
            ? "Seats are limited in every batch. Talk to our counsellor about eligibility, fees and timings."
            : "Speak to our team to book a consultation at our Tolichowki centre."
        }
      />
    </>
  );
}
