"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Mail, MapPin, Phone, Send } from "lucide-react";
import Instagram from "./ui/InstagramIcon";
import MosqueSkyline from "./ui/MosqueSkyline";
import { site } from "@/lib/content";

const Divider = () => (
  <span
    className="hidden h-32 w-px bg-linear-to-b from-transparent via-gold-500/60 to-transparent lg:block"
    aria-hidden="true"
  />
);

/** Contact strip shown above the footer on every page except /contact (which has the full form). */
export default function GetInTouch() {
  const pathname = usePathname();
  if (pathname === "/contact") return null;

  return (
    <section
      aria-labelledby="get-in-touch"
      className="relative overflow-hidden border-t border-gold-500/30 bg-linear-to-r from-cream-100 via-cream-50 to-cream-100"
    >
      <MosqueSkyline className="pointer-events-none absolute -bottom-1 -left-10 hidden w-80 text-gold-500 opacity-20 md:block" />
      <MosqueSkyline className="pointer-events-none absolute -bottom-1 -right-10 hidden w-80 -scale-x-100 text-gold-500 opacity-20 md:block" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1fr_auto_1.1fr_auto_auto] lg:gap-10 lg:py-14">
        {/* Heading */}
        <div className="reveal">
          <h2 id="get-in-touch" className="font-serif text-3xl font-extrabold tracking-tight text-navy-900 sm:text-4xl">
            Get in Touch
          </h2>
          <p className="mt-3 max-w-md leading-relaxed text-navy-900/80">
            We are here to answer your questions, guide you about our programs and help you get the care, education or
            support you need.
          </p>
        </div>

        <Divider />

        {/* Contact details */}
        <ul className="reveal space-y-3.5 font-semibold text-navy-900" style={{ "--reveal-i": 1 }}>
          <li className="flex gap-3.5">
            <MapPin className="mt-0.5 size-5 shrink-0 text-gold-600" aria-hidden="true" />
            <span>
              {site.address.map((l) => (
                <span key={l} className="block">
                  {l}
                </span>
              ))}
            </span>
          </li>
          <li className="flex items-center gap-3.5">
            <Phone className="size-5 shrink-0 text-gold-600" aria-hidden="true" />
            <span>
              {site.phones.map((p, i) => (
                <span key={p}>
                  {i > 0 && <span className="mx-2 text-gold-600">|</span>}
                  <a href={`tel:+91${p}`} className="transition-colors hover:text-gold-700">
                    {p}
                  </a>
                </span>
              ))}
            </span>
          </li>
          <li className="flex items-center gap-3.5">
            <Mail className="size-5 shrink-0 text-gold-600" aria-hidden="true" />
            <a href={`mailto:${site.email}`} className="break-all transition-colors hover:text-gold-700">
              {site.email}
            </a>
          </li>
          <li className="flex items-center gap-3.5">
            <Instagram className="size-5 shrink-0 text-gold-600" />
            <a
              href={`https://instagram.com/${site.instagram}`}
              target="_blank"
              rel="noopener noreferrer"
              className="break-all transition-colors hover:text-gold-700"
            >
              @{site.instagram}
            </a>
          </li>
        </ul>

        <Divider />

        {/* CTA */}
        <Link
          href="/contact"
          style={{ "--reveal-i": 2 }}
          className="reveal group inline-flex w-fit items-center gap-2.5 rounded-lg bg-navy-900 px-6 py-3.5 font-semibold text-white shadow-soft transition hover:-translate-y-0.5 hover:bg-navy-800 hover:shadow-gold"
        >
          <Send className="size-4 text-gold-400" />
          Contact Our Team
        </Link>
      </div>
    </section>
  );
}
