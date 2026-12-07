"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, ChevronRight, Phone } from "lucide-react";
import { site } from "@/lib/content";
import { programHref, programs } from "@/lib/programs";
import ImageSlot from "./ui/ImageSlot";
import LinedHeading from "./ui/LinedHeading";
import WhatsAppIcon from "./ui/WhatsAppIcon";

/*
  Detail panel image: 16:9 banner (recommended upload: 1600 x 900).
  Uses `wideImage` when a program has one, otherwise its 4:3 `image` (cropped).
  The title sits on the image, so keep the bottom-left area of the photo calm.
*/
function Detail({ program }) {
  const Icon = program.icon;
  const msg = encodeURIComponent(`Assalamu Alaikum, I would like to know more about: ${program.title}`);
  return (
    <div className="animate-fade-up rounded-4xl bg-linear-to-br from-gold-400/60 via-gold-500/10 to-gold-400/60 p-px shadow-soft">
      <div className="overflow-hidden rounded-[calc(2rem-1px)] bg-white">
        {/* Banner: 4:3 photo on phones (shows the whole regular image), 16:9 wide photo from sm up */}
        <div className="group/banner relative aspect-4/3 overflow-hidden sm:aspect-video">
          <ImageSlot
            src={program.image}
            alt={program.title}
            label={program.title}
            sizes="100vw"
            className="absolute! inset-0 sm:hidden"
          />
          <ImageSlot
            src={program.wideImage ?? program.image}
            alt={program.title}
            label={program.title}
            sizes="(max-width: 1024px) 100vw, 55vw"
            className="absolute! inset-0 hidden sm:block [&_img]:transition-transform [&_img]:duration-700 group-hover/banner:[&_img]:scale-105"
          />
          <div className="absolute inset-0 bg-linear-to-t from-navy-950/90 via-navy-950/20 via-30% to-transparent to-50% sm:via-navy-950/25 sm:via-40% sm:to-65%" aria-hidden="true" />
          <div className="absolute inset-x-0 top-0 h-16 bg-linear-to-b from-navy-950/30 to-transparent sm:h-20" aria-hidden="true" />
          <span className="absolute left-3.5 top-3.5 inline-flex items-center gap-1.5 rounded-full border border-gold-400/50 bg-navy-950/75 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-gold-300 shadow-soft backdrop-blur-md sm:left-7 sm:top-6 sm:gap-2 sm:px-3.5 sm:py-1.5 sm:text-xs">
            <Icon className="size-3.5 sm:size-4" strokeWidth={1.8} aria-hidden="true" />
            {program.category}
          </span>
          <span className="absolute right-3.5 top-3.5 rounded-full bg-linear-to-r from-gold-500 to-gold-400 px-2.5 py-1 text-[11px] font-bold text-navy-950 shadow-gold sm:right-7 sm:top-6 sm:px-3.5 sm:py-1.5 sm:text-xs">
            {program.offerings.length} offerings
          </span>
          <div className="absolute inset-x-4 bottom-4 sm:inset-x-7 sm:bottom-6">
            <h3 className="font-serif text-xl font-extrabold leading-tight tracking-tight text-white [text-shadow:0_2px_14px_rgb(7_15_43/0.55)] sm:text-4xl">{program.title}</h3>
            <span className="mt-2 block h-0.5 w-10 rounded-full bg-gold-400 sm:mt-3 sm:w-14" aria-hidden="true" />
          </div>
        </div>

        {/* Offerings + actions */}
        <div className="p-5 sm:p-6">
          <ul className="grid gap-2 sm:grid-cols-2">
            {program.offerings.map(({ name }) => (
              <li
                key={name}
                className="flex items-center gap-3 rounded-lg border border-gold-500/20 bg-cream-50 px-3 py-2 text-sm font-semibold leading-snug text-navy-900 transition-colors hover:border-gold-500/60 hover:bg-cream-100"
              >
                <span className="grid size-5 shrink-0 place-items-center rounded-full bg-linear-to-br from-gold-400 to-gold-600 text-navy-950">
                  <Check className="size-3" strokeWidth={3} aria-hidden="true" />
                </span>
                {name}
              </li>
            ))}
          </ul>

          <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-gold-500/20 pt-5">
            <a
              href={`https://wa.me/${site.whatsapp}?text=${msg}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 rounded-lg bg-navy-900 px-5 py-3 font-semibold text-white shadow-soft transition hover:-translate-y-0.5 hover:bg-navy-800 hover:shadow-gold"
            >
              <WhatsAppIcon className="size-5 text-[#25D366]" /> Enquire on WhatsApp
            </a>
            <a
              href={`tel:+91${site.phones[0]}`}
              className="inline-flex items-center gap-2 rounded-lg border-2 border-gold-500 px-5 py-2.5 font-semibold text-navy-900 transition hover:-translate-y-0.5 hover:bg-gold-500 hover:text-navy-950"
            >
              <Phone className="size-4" /> Call Now
            </a>
            <Link
              href={programHref(program)}
              className="group inline-flex items-center gap-1 px-2 py-3 font-bold text-gold-700 transition-colors hover:text-gold-600"
            >
              Full Details
              <ChevronRight className="size-4 transition-transform group-hover:translate-x-0.5" strokeWidth={2.5} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Programs() {
  const [active, setActive] = useState(0);

  return (
    <section id="programs" className="relative overflow-hidden bg-cream-50 py-20 sm:py-24">
      <div className="pattern-geo pointer-events-none absolute inset-0 opacity-30" aria-hidden="true" />
      <div className="pointer-events-none absolute -left-40 top-1/3 size-[32rem] rounded-full bg-gold-300/25 blur-3xl" aria-hidden="true" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <LinedHeading
          eyebrow="Detailed Offerings"
          title="Our Programs &"
          highlight="Offerings"
          text="Choose a program to see everything it includes."
          flourish
        />

        <div className="mt-14 grid gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-10">
          <ul className="space-y-3" role="tablist" aria-label="Programs">
            {programs.map((p, i) => {
              const Icon = p.icon;
              const isActive = i === active;
              return (
                <li key={p.title} className="reveal" style={{ "--reveal-i": i % 3 }}>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActive(i)}
                    className={`group relative flex w-full items-center gap-4 overflow-hidden rounded-2xl border px-5 py-4 text-left transition duration-300 ${
                      isActive
                        ? "border-gold-500/60 bg-linear-to-br from-navy-800 to-navy-950 text-white shadow-gold"
                        : "border-gold-500/30 bg-linear-to-br from-white to-cream-100 text-navy-900 shadow-soft hover:-translate-y-0.5 hover:border-gold-500/70"
                    }`}
                  >
                    {/* Gold bar on the active tab */}
                    <span
                      className={`absolute inset-y-3 left-0 w-1 rounded-r-full bg-linear-to-b from-gold-400 to-gold-600 transition-opacity ${
                        isActive ? "opacity-100" : "opacity-0"
                      }`}
                      aria-hidden="true"
                    />
                    <span
                      className={`grid size-12 shrink-0 place-items-center rounded-xl transition duration-300 ${
                        isActive
                          ? "bg-linear-to-br from-gold-400 to-gold-600 text-navy-950 shadow-gold"
                          : "bg-cream-200 text-gold-700 group-hover:bg-linear-to-br group-hover:from-gold-400 group-hover:to-gold-600 group-hover:text-navy-950"
                      }`}
                    >
                      <Icon className="size-6" strokeWidth={1.7} />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block font-serif text-lg font-bold leading-snug">{p.title}</span>
                      <span className={`text-xs font-semibold ${isActive ? "text-gold-300" : "text-navy-900/55"}`}>
                        {p.offerings.length} offerings · {p.category}
                      </span>
                    </span>
                    <span
                      className={`hidden font-serif text-2xl font-extrabold text-transparent [-webkit-text-stroke:1.2px_var(--color-gold-500)] sm:block ${
                        isActive ? "opacity-90" : "opacity-40"
                      }`}
                      aria-hidden="true"
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <ChevronRight
                      className={`size-5 shrink-0 transition-transform ${
                        isActive ? "rotate-90 text-gold-400 lg:rotate-0" : "text-gold-600 group-hover:translate-x-0.5"
                      }`}
                    />
                  </button>
                  {isActive && (
                    <div className="mt-3 lg:hidden">
                      <Detail program={p} />
                    </div>
                  )}
                </li>
              );
            })}
          </ul>

          <div className="reveal-right hidden lg:block">
            <div className="sticky top-32">
              <Detail key={programs[active].slug} program={programs[active]} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
