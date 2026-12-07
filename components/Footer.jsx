import Image from "next/image";
import Link from "next/link";
import { ChevronUp, Mail, MapPin, Phone } from "lucide-react";
import Instagram from "./ui/InstagramIcon";
import WhatsAppIcon from "./ui/WhatsAppIcon";
import MosqueSkyline from "./ui/MosqueSkyline";
import GetInTouch from "./GetInTouch";
import { site } from "@/lib/content";
import { programHref, programs } from "@/lib/programs";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Our Services", href: "/services" },
  { label: "Education", href: "/education" },
  { label: "Welfare", href: "/welfare" },
  { label: "Contact", href: "/contact" },
];

const programLinks = programs.map((p) => ({ label: p.title, href: programHref(p) }));

const socials = [
  { label: "Instagram", href: `https://instagram.com/${site.instagram}`, icon: Instagram, external: true },
  { label: "WhatsApp", href: `https://wa.me/${site.whatsapp}`, icon: WhatsAppIcon, external: true },
  { label: "Call us", href: `tel:+91${site.phones[0]}`, icon: Phone },
  { label: "Email us", href: `mailto:${site.email}`, icon: Mail },
];

const external = (on) => (on ? { target: "_blank", rel: "noopener noreferrer" } : {});

function Column({ title, links, index }) {
  return (
    <nav aria-label={title} className="reveal" style={{ "--reveal-i": index }}>
      <h3 className="font-serif text-lg font-extrabold text-white">{title}</h3>
      <span className="mt-2.5 block h-0.5 w-10 rounded-full bg-gold-500" aria-hidden="true" />
      <ul className="mt-5 space-y-3">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="group flex items-start gap-2.5 text-sm font-semibold leading-snug text-cream-200/80 transition-colors hover:text-gold-300">
              <span className="mt-[0.4rem] size-1.5 shrink-0 rotate-45 bg-gold-500/70 transition group-hover:scale-150 group-hover:bg-gold-400" aria-hidden="true" />
              <span className="transition-transform group-hover:translate-x-1">{l.label}</span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default function Footer() {
  return (
    <>
      <GetInTouch />

      <footer className="relative overflow-hidden bg-linear-to-b from-navy-900 to-navy-950 text-cream-200">
        <div className="h-1 bg-linear-to-r from-gold-700 via-gold-300 to-gold-700" aria-hidden="true" />
        <div className="pattern-geo-light pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
        <div className="pointer-events-none absolute -left-40 -top-40 size-[30rem] rounded-full bg-gold-500/10 blur-3xl" aria-hidden="true" />
        <MosqueSkyline className="pointer-events-none absolute bottom-16 right-0 w-[34rem] max-w-full text-gold-500 opacity-[0.07]" />

        <div className="relative mx-auto grid max-w-7xl grid-cols-2 gap-x-6 gap-y-10 px-4 py-14 sm:px-6 lg:grid-cols-[1.35fr_0.75fr_1.15fr_1.1fr] lg:gap-10">
          {/* Brand */}
          <div className="reveal col-span-2 text-center lg:col-span-1 lg:text-left">
            <Link href="/" className="group inline-flex items-center gap-4 text-left" aria-label={`${site.name} home`}>
              <Image
                src="/logo.png"
                alt=""
                width={96}
                height={96}
                className="size-20 shrink-0 rounded-full ring-2 ring-gold-500/60 ring-offset-4 ring-offset-navy-900 transition duration-500 group-hover:rotate-6 group-hover:ring-gold-300"
              />
              <span className="leading-tight">
                <span className="block font-serif text-2xl font-extrabold tracking-wide text-white">AL-TAWHEED</span>
                <span className="text-gold-gradient block font-serif text-2xl font-extrabold tracking-wide">FOUNDATION</span>
              </span>
            </Link>
            <p className="mx-auto mt-5 max-w-sm text-sm leading-relaxed text-cream-200/70 lg:mx-0">
              {site.tagline}. Serving society through quality healthcare, meaningful education and compassionate welfare.
            </p>
            <ul className="mt-5 flex justify-center gap-3 lg:justify-start">
              {socials.map(({ label, href, icon: Icon, external: ext }) => (
                <li key={label}>
                  <a
                    href={href}
                    {...external(ext)}
                    aria-label={label}
                    className="grid size-11 place-items-center rounded-xl border border-gold-500/40 bg-white/5 text-gold-400 transition duration-300 hover:-translate-y-1 hover:border-gold-300 hover:bg-gold-500 hover:text-navy-950 hover:shadow-gold"
                  >
                    <Icon className="size-5" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <Column title="Quick Links" links={quickLinks} index={1} />
          <Column title="Our Programs" links={programLinks} index={2} />

          {/* Visit card */}
          <div className="reveal col-span-2 rounded-3xl border border-gold-500/30 bg-white/5 p-6 backdrop-blur lg:col-span-1" style={{ "--reveal-i": 3 }}>
            <h3 className="font-serif text-lg font-extrabold text-white">Follow Us</h3>
            <p className="mt-2 text-sm leading-snug text-gold-300">{site.socialName}</p>
            <a href={`https://instagram.com/${site.instagram}`} {...external(true)} className="mt-3 flex items-center gap-2.5 text-sm font-semibold text-cream-100 transition-colors hover:text-gold-300">
              <Instagram className="size-5 shrink-0 text-gold-400" />
              <span className="break-all">@{site.instagram}</span>
            </a>
            <p className="mt-4 flex gap-2.5 border-t border-gold-500/25 pt-4 text-sm leading-snug text-cream-200/80">
              <MapPin className="mt-0.5 size-5 shrink-0 text-gold-400" aria-hidden="true" />
              {site.address.join(" ")}
            </p>
          </div>
        </div>

        <div className="relative border-t border-gold-500/20 bg-navy-950/60">
          <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-4 text-center sm:flex-row sm:px-6">
            <p className="text-xs text-cream-200/60">
              © {new Date().getFullYear()} {site.name}. All rights reserved.
            </p>
            <a href="#top" className="inline-flex items-center gap-2 rounded-full border border-gold-500/40 px-4 py-2 text-xs font-bold text-gold-300 transition hover:bg-gold-500 hover:text-navy-950">
              <ChevronUp className="size-4" aria-hidden="true" /> Back to Top
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
