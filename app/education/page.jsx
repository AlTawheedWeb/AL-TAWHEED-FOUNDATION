import { BadgeCheck, Briefcase, Laptop, Users } from "lucide-react";
import EducationHero from "@/components/EducationHero";
import ProgramCard from "@/components/ProgramCard";
import CategoryGrid from "@/components/CategoryGrid";
import Academy from "@/components/Academy";
import CTABanner from "@/components/CTABanner";
import ProcessSteps from "@/components/ProcessSteps";
import LinedHeading from "@/components/ui/LinedHeading";
import { programsIn } from "@/lib/programs";

export const metadata = {
  title: "Education | Al-Tawheed Foundation",
  description: "Professional courses in cosmetology, paramedical, PMU and Hijamah; academic programmes; and skill development with placement support.",
};

const highlights = [
  { icon: BadgeCheck, title: "Certification", text: "Professional diploma and certificate courses" },
  { icon: Users, title: "Practical Training", text: "Job-oriented, hands-on learning" },
  { icon: Briefcase, title: "Placement Support", text: "Career guidance and placement assistance" },
  { icon: Laptop, title: "Online & Offline", text: "Flexible ways to learn as per your convenience" },
];

export default function EducationPage() {
  const list = programsIn("education");
  // Admission steps come from the professional courses program (shared by all courses).
  const steps = list.find((p) => p.slug === "professional-courses")?.process ?? [];

  return (
    <>
      <EducationHero />

      {/* Highlights */}
      <section className="relative bg-cream-50 pt-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {highlights.map(({ icon: Icon, title, text }, i) => (
              <li
                key={title}
                style={{ "--reveal-i": i }}
                className="reveal group flex items-center gap-4 rounded-2xl border border-gold-500/25 bg-linear-to-br from-white to-cream-100 p-5 shadow-soft transition duration-300 hover:-translate-y-1 hover:border-gold-500/70 hover:shadow-gold"
              >
                <span className="grid size-16 shrink-0 place-items-center rounded-2xl bg-linear-to-br from-gold-300/60 to-gold-400/60 text-navy-900 transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110">
                  <Icon className="size-8" strokeWidth={1.6} />
                </span>
                <span>
                  <span className="block font-bold text-navy-900">{title}</span>
                  <span className="block text-sm font-semibold leading-snug text-navy-900/65">{text}</span>
                  <span className="mt-2 block h-0.5 w-8 rounded-full bg-gold-500 transition-all duration-300 group-hover:w-14" aria-hidden="true" />
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Programs */}
      <section id="our-programs" className="relative overflow-hidden bg-cream-50 py-20 sm:py-24">
        <div className="pattern-geo pointer-events-none absolute inset-0 opacity-30" aria-hidden="true" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
          <LinedHeading
            eyebrow="Choose Your Path"
            title="Our Education"
            highlight="Programs"
            text="From professional certifications to academic support and job-ready skills, find the course that fits your goals."
            flourish
          />
          <div className="mt-14 space-y-10">
            {list.map((p, i) => (
              <ProgramCard key={p.slug} program={p} index={i} reverse={i % 2 === 1} />
            ))}
          </div>
        </div>
      </section>

      <Academy />

      <ProcessSteps steps={steps} eyebrow="Simple & Guided" title="How Admission" highlight="Works" />

      {/* Categories */}
      <section className="relative overflow-hidden bg-linear-to-b from-cream-100 to-cream-50 py-20 sm:py-24">
        <div className="pattern-geo pointer-events-none absolute inset-0 opacity-40" aria-hidden="true" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
          <LinedHeading eyebrow="Browse" title="Education" highlight="Categories" flourish />
          <div className="mt-12">
            <CategoryGrid group="Education" />
          </div>
        </div>
      </section>

      <CTABanner
        title="Admissions are open"
        text="Talk to our counsellor about eligibility, fees and upcoming batches."
        primary={{ label: "Enquire Now", href: "/contact" }}
      />
    </>
  );
}
