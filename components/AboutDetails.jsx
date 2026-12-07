import Link from "next/link";
import { Building2, ChevronRight, MapPin, Phone, Share2 } from "lucide-react";
import { site } from "@/lib/content";
import { programHref, programs } from "@/lib/programs";
import Instagram from "./ui/InstagramIcon";
import LinedHeading from "./ui/LinedHeading";

const linkClass = "break-all transition-colors hover:text-gold-700";

/** Official name, social brand, address and contact details. */
export function AtAGlance() {
  const cards = [
    { icon: Building2, label: "Official Name", body: "Al-Tawheed Foundation for Health, Education & Human Welfare" },
    {
      icon: Share2,
      label: "Social Media Brand",
      body: (
        <>
          {site.socialName}
          <a href={`https://instagram.com/${site.instagram}`} target="_blank" rel="noopener noreferrer" className="mt-2 flex items-center gap-1.5 text-sm text-gold-700">
            <Instagram className="size-4 shrink-0" />
            <span className="break-all">@{site.instagram}</span>
          </a>
        </>
      ),
    },
    { icon: MapPin, label: "Office Address", body: site.address.join(" ") },
    {
      icon: Phone,
      label: "Phone & Email",
      body: (
        <>
          {site.phones.map((p) => (
            <a key={p} href={`tel:+91${p}`} className={`block ${linkClass}`}>
              +91 {p}
            </a>
          ))}
          <a href={`mailto:${site.email}`} className={`mt-1 block text-sm ${linkClass}`}>
            {site.email}
          </a>
        </>
      ),
    },
  ];

  return (
    <section className="relative overflow-hidden bg-cream-100 py-16 sm:py-20">
      <div className="pattern-geo pointer-events-none absolute inset-0 opacity-40" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <LinedHeading eyebrow="Who We Are" title="Foundation" highlight="at a Glance" flourish />
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map(({ icon: Icon, label, body }, i) => (
            <li
              key={label}
              style={{ "--reveal-i": i }}
              className="reveal group rounded-3xl border border-gold-500/30 bg-linear-to-br from-white to-cream-50 p-6 shadow-soft transition duration-300 hover:-translate-y-1 hover:border-gold-500/70 hover:shadow-gold"
            >
              <span className="grid size-12 place-items-center rounded-xl bg-linear-to-br from-gold-400 to-gold-600 text-navy-950 shadow-gold transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110">
                <Icon className="size-6" strokeWidth={1.7} />
              </span>
              <h3 className="mt-4 text-xs font-bold uppercase tracking-[0.18em] text-gold-700">{label}</h3>
              <div className="mt-2 font-bold leading-snug text-navy-900">{body}</div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Every service group with its full list. */
export function ServiceDirectory() {
  return (
    <section className="relative overflow-hidden bg-cream-50 py-20 sm:py-24">
      <div className="pattern-geo pointer-events-none absolute inset-0 opacity-30" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <LinedHeading
          eyebrow="Everything We Offer"
          title="Our"
          highlight="Services"
          text="Health, wellness, education, skills and community welfare, all under one roof."
          flourish
        />
        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {programs.map((p, i) => {
            const Icon = p.icon;
            return (
              <article
                key={p.slug}
                style={{ "--reveal-i": i % 3 }}
                className="reveal group relative flex flex-col overflow-hidden rounded-3xl border border-gold-500/30 bg-white p-6 shadow-soft transition duration-500 hover:-translate-y-1.5 hover:border-gold-500/70 hover:shadow-gold sm:p-7"
              >
                <span
                  className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-linear-to-r from-gold-600 via-gold-400 to-gold-600 transition-transform duration-500 group-hover:scale-x-100"
                  aria-hidden="true"
                />
                <div className="flex items-center gap-4">
                  <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-linear-to-br from-navy-800 to-navy-950 text-gold-400 shadow-soft">
                    <Icon className="size-6" strokeWidth={1.7} />
                  </span>
                  <h3 className="font-serif text-lg font-extrabold leading-snug text-navy-900">{p.title}</h3>
                </div>
                <ul className="mt-5 flex flex-1 flex-wrap content-start gap-2">
                  {p.offerings.map(({ name }) => (
                    <li key={name} className="flex items-center gap-1.5 rounded-lg border border-gold-500/25 bg-cream-50 px-2.5 py-1.5 text-[13px] font-semibold leading-snug text-navy-900">
                      <span className="size-1.5 shrink-0 rotate-45 bg-gold-500" aria-hidden="true" />
                      {name}
                    </li>
                  ))}
                </ul>
                <Link
                  href={programHref(p)}
                  className="mt-6 inline-flex items-center gap-1 self-start text-sm font-bold text-gold-700 transition-colors hover:text-gold-600"
                  aria-label={`View details: ${p.title}`}
                >
                  View Details
                  <ChevronRight className="size-4" strokeWidth={2.5} />
                </Link>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
