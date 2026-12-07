import Link from "next/link";
import { BookOpen, ChevronRight, HandHeart } from "lucide-react";
import ServicesHero from "@/components/ServicesHero";
import ProgramCard from "@/components/ProgramCard";
import CategoryGrid from "@/components/CategoryGrid";
import WhyUs from "@/components/WhyUs";
import CTABanner from "@/components/CTABanner";
import ImageSlot from "@/components/ui/ImageSlot";
import LinedHeading from "@/components/ui/LinedHeading";
import { programsIn } from "@/lib/programs";

export const metadata = {
  title: "Services | Al-Tawheed Foundation",
  description: "Aesthetic treatments, Hijamah, acupuncture and holistic wellness therapies at Al-Tawheed Foundation, Hyderabad.",
};

const beyond = [
  {
    icon: BookOpen,
    title: "Education & Courses",
    text: "Professional, academic and skill development programmes.",
    href: "/education",
    image: "/images/courses.png",
  },
  {
    icon: HandHeart,
    title: "Community Welfare",
    text: "Medical camps, scholarships and relief work for those in need.",
    href: "/welfare",
    image: "/images/welfare.png",
  },
];

export default function ServicesPage() {
  const health = programsIn("services");
  return (
    <>
      <ServicesHero />

      {/* Programs */}
      <section id="our-services" className="relative overflow-hidden bg-cream-50 py-20 sm:py-24">
        <div className="pattern-geo pointer-events-none absolute inset-0 opacity-30" aria-hidden="true" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
          <LinedHeading
            eyebrow="Health & Wellness"
            title="Care That"
            highlight="Heals"
            text="Every treatment starts with a consultation, so your plan fits your needs, goals and comfort."
            flourish
          />
          <div className="mt-14 space-y-10">
            {health.map((p, i) => (
              <ProgramCard key={p.slug} program={p} index={i} reverse={i % 2 === 1} />
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="relative overflow-hidden bg-linear-to-b from-cream-100 to-cream-50 py-20 sm:py-24">
        <div className="pattern-geo pointer-events-none absolute inset-0 opacity-40" aria-hidden="true" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
          <LinedHeading eyebrow="Browse" title="Health" highlight="Categories" flourish />
          <div className="mt-12">
            <CategoryGrid group="Health" />
          </div>
        </div>
      </section>

      <WhyUs dark />

      {/* Beyond healthcare */}
      <section className="relative overflow-hidden bg-cream-50 pt-20 sm:pt-24">
        <div className="pattern-geo pointer-events-none absolute inset-0 opacity-30" aria-hidden="true" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
          <LinedHeading eyebrow="More From Al-Tawheed" title="Beyond" highlight="Healthcare" flourish />
          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {beyond.map(({ icon: Icon, ...b }, i) => (
              <Link
                key={b.title}
                href={b.href}
                style={{ "--reveal-i": i }}
                className="reveal group relative flex flex-col overflow-hidden rounded-2xl border border-gold-500/25 bg-white/90 shadow-soft transition duration-300 hover:-translate-y-1.5 hover:border-gold-500/70 hover:bg-white hover:shadow-gold sm:grid sm:grid-cols-[45%_1fr] sm:items-center"
              >
                <div className="relative aspect-3/2 shrink-0 overflow-hidden sm:m-3 sm:rounded-xl">
                  <ImageSlot
                    src={b.image}
                    alt={b.title}
                    label={b.title}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 45vw, 22vw"
                    className="absolute! inset-0 transition-transform duration-700 ease-out group-hover:scale-110"
                  />
                </div>
                <div className="relative flex flex-1 flex-col p-5 pb-14 sm:h-full sm:py-5 sm:pl-2 sm:pr-5">
                  <Icon
                    className="size-8 text-gold-600 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:scale-110"
                    strokeWidth={1.5}
                  />
                  <h3 className="mt-2.5 font-serif text-xl font-extrabold leading-tight text-navy-900 sm:text-2xl">{b.title}</h3>
                  <span className="mt-2 block h-0.5 w-8 rounded-full bg-gold-500 transition-all duration-300 group-hover:w-14" aria-hidden="true" />
                  <p className="mt-2 flex-1 pr-6 leading-relaxed text-navy-900/75">{b.text}</p>
                  <span className="absolute bottom-4 right-4 grid size-8 place-items-center rounded-full bg-linear-to-br from-gold-400 to-gold-600 text-navy-950 shadow-gold transition duration-300 group-hover:translate-x-0.5 group-hover:scale-110">
                    <ChevronRight className="size-4" strokeWidth={2.5} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTABanner title="Book a consultation" text="Not sure which treatment you need? Our practitioners will guide you." />
    </>
  );
}
