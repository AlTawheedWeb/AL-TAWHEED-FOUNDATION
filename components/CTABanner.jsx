import Link from "next/link";
import { Phone, Send } from "lucide-react";
import MosqueSkyline from "./ui/MosqueSkyline";
import { site } from "@/lib/content";

export default function CTABanner({
  title = "Ready to take the next step?",
  text = "Talk to our team about treatments, courses or how you can support our welfare work.",
  primary = { label: "Contact Us", href: "/contact" },
}) {
  return (
    <section className="bg-cream-50 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="relative overflow-hidden rounded-4xl bg-linear-to-br from-navy-800 via-navy-900 to-navy-950 px-6 py-12 text-center shadow-soft ring-1 ring-gold-500/30 sm:px-12 sm:py-14 md:text-left">
          <div className="pattern-geo-light pointer-events-none absolute inset-0" aria-hidden="true" />
          <div className="pointer-events-none absolute -right-20 -top-20 size-72 rounded-full bg-gold-500/20 blur-3xl" aria-hidden="true" />
          <MosqueSkyline className="pointer-events-none absolute -bottom-1 right-0 w-96 text-gold-500 opacity-15" />

          <div className="relative flex flex-col items-center gap-8 md:flex-row md:justify-between">
            <div className="max-w-2xl">
              <h2 className="font-serif text-3xl font-extrabold tracking-tight text-white sm:text-4xl">{title}</h2>
              <span className="mx-auto mt-4 block h-0.5 w-16 rounded-full bg-gold-400 md:mx-0" aria-hidden="true" />
              <p className="mt-4 text-cream-200/85">{text}</p>
            </div>
            <div className="flex shrink-0 flex-wrap justify-center gap-3">
              <Link
                href={primary.href}
                className="inline-flex items-center gap-2 rounded-lg bg-linear-to-r from-gold-500 to-gold-400 px-7 py-3.5 font-semibold text-navy-950 shadow-gold transition hover:-translate-y-0.5 hover:from-gold-400 hover:to-gold-300"
              >
                <Send className="size-4" /> {primary.label}
              </Link>
              <a
                href={`tel:+91${site.phones[0]}`}
                className="inline-flex items-center gap-2 rounded-lg border-2 border-gold-500/70 px-7 py-3 font-semibold text-white transition hover:-translate-y-0.5 hover:bg-white/10"
              >
                <Phone className="size-4 text-gold-400" /> Call Now
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
