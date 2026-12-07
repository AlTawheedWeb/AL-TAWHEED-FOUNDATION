"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, ChevronRight, GraduationCap, HandHeart, HeartPulse, House, Info, Mail, MapPin, Menu, Phone, PhoneCall, Send, X } from "lucide-react";
import Instagram from "./ui/InstagramIcon";
import WhatsAppIcon from "./ui/WhatsAppIcon";
import MosqueSkyline from "./ui/MosqueSkyline";
import { nav, site } from "@/lib/content";

// Icons for the mobile menu rows
const menuIcons = { Home: House, About: Info, Services: HeartPulse, Education: GraduationCap, Welfare: HandHeart, Contact: PhoneCall };

function Logo() {
  return (
    <Link href="/" className="group flex min-w-0 items-center gap-2.5 sm:gap-3" aria-label={`${site.name} home`}>
      <Image
        src="/logo.png"
        alt=""
        width={80}
        height={80}
        priority
        className="size-14 shrink-0 rounded-full shadow-soft ring-2 ring-gold-500/30 transition duration-300 group-hover:ring-gold-500/60 sm:size-18"
      />
      <span className="min-w-0 leading-tight">
        <span className="block font-serif text-[15px] font-bold leading-tight tracking-wide text-navy-900 sm:text-lg xl:text-xl">
          AL-TAWHEED <br className="sm:hidden" />
          <span className="text-gold-gradient">FOUNDATION</span>
        </span>
        <span className="mt-0.5 hidden items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-gold-700 sm:flex">
          <span className="h-px w-4 bg-gold-500/60" />
          {site.tagline}
        </span>
      </span>
    </Link>
  );
}

function isActive(pathname, href) {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [expanded, setExpanded] = useState(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  // Close the mobile menu after navigating (state adjusted during render, no effect needed).
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
    setExpanded(null);
  }

  const close = () => {
    setOpen(false);
    setExpanded(null);
  };

  return (
    <header className="sticky top-0 z-50">
      {/* Top info bar, phones/small tablets: contact details scroll sideways in a loop */}
      <div className="pattern-geo-light overflow-hidden bg-navy-900 text-cream-200 md:hidden">
        <div className="flex w-max animate-marquee py-2 text-xs font-semibold [animation-duration:22s] motion-reduce:animate-none">
          {[0, 1].map((copy) => (
            <ul key={copy} className="flex shrink-0 items-center" aria-hidden={copy === 1 ? "true" : undefined}>
              {[
                { icon: Phone, text: `+91 ${site.phones[0]}`, href: `tel:+91${site.phones[0]}` },
                { icon: Phone, text: `+91 ${site.phones[1]}`, href: `tel:+91${site.phones[1]}` },
                { icon: Mail, text: site.email, href: `mailto:${site.email}` },
                { icon: Instagram, text: `@${site.instagram}`, href: `https://instagram.com/${site.instagram}`, external: true },
                { icon: MapPin, text: "Tolichowki, Hyderabad" },
              ].map(({ icon: Icon, text, href, external }) => {
                const inner = (
                  <>
                    <Icon className="size-3.5 text-gold-400" /> {text}
                  </>
                );
                return (
                  <li key={text} className="flex items-center gap-4 pl-4">
                    {href ? (
                      <a
                        href={href}
                        tabIndex={copy === 1 ? -1 : undefined}
                        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                        className="flex items-center gap-1.5 whitespace-nowrap"
                      >
                        {inner}
                      </a>
                    ) : (
                      <span className="flex items-center gap-1.5 whitespace-nowrap">{inner}</span>
                    )}
                    <span className="size-1 rotate-45 bg-gold-500" aria-hidden="true" />
                  </li>
                );
              })}
            </ul>
          ))}
        </div>
      </div>

      {/* Top info bar, md+: static row */}
      <div className="pattern-geo-light hidden bg-navy-900 text-cream-200 md:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2 text-xs font-semibold sm:px-6">
          <div className="flex items-center divide-x divide-gold-500/25">
            <a
              href={`tel:+91${site.phones[0]}`}
              className="flex items-center gap-1.5 pr-5 transition-colors hover:text-gold-300"
            >
              <Phone className="size-3.5 text-gold-400" /> +91 {site.phones[0]}
            </a>
            <a
              href={`mailto:${site.email}`}
              className="flex items-center gap-1.5 px-5 transition-colors hover:text-gold-300"
            >
              <Mail className="size-3.5 text-gold-400" /> {site.email}
            </a>
            <span className="hidden items-center gap-1.5 pl-5 lg:flex">
              <MapPin className="size-3.5 text-gold-400" /> Tolichowki, Hyderabad
            </span>
          </div>
          <a
            href={`https://instagram.com/${site.instagram}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 rounded-full border border-gold-500/25 px-3 py-0.5 transition-colors hover:border-gold-400 hover:text-gold-300"
          >
            <Instagram className="size-3.5 text-gold-400" /> @{site.instagram}
          </a>
        </div>
      </div>

      {/* Main nav */}
      <div
        className={`relative transition-all duration-300 ${
          scrolled ? "bg-cream-50/85 shadow-soft backdrop-blur-lg" : "bg-cream-50"
        }`}
      >
        <nav className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-2 sm:px-6 sm:py-1">
          <Logo />

          <ul className="hidden items-center lg:flex">
            {nav.map((item) => {
              const active = isActive(pathname, item.href);
              return (
                <li key={item.label} className="group relative">
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`relative flex items-center gap-1 px-3 py-2 text-sm font-semibold transition-colors after:absolute after:inset-x-3 after:bottom-0 after:h-0.5 after:origin-center after:rounded-full after:bg-gold-500 after:transition-transform after:duration-300 hover:text-gold-700 group-hover:after:scale-x-100 xl:px-4 xl:after:inset-x-4 ${
                      active ? "text-gold-700 after:scale-x-100" : "text-navy-900 after:scale-x-0"
                    }`}
                  >
                    {item.label}
                    {item.children && (
                      <ChevronDown className="size-3.5 opacity-70 transition-transform duration-300 group-focus-within:rotate-180 group-hover:rotate-180" />
                    )}
                  </Link>
                  {item.children && (
                    <div className="invisible absolute left-1/2 top-full z-10 w-64 -translate-x-1/2 translate-y-2 pt-3 opacity-0 transition-all duration-200 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                      <div className="relative">
                        <ul className="relative overflow-hidden rounded-2xl border border-gold-500/40 bg-white p-2 shadow-soft">
                          {item.children.map((c) => {
                            const current = pathname === c.href;
                            return (
                              <li key={c.label}>
                                <Link
                                  href={c.href}
                                  aria-current={current ? "page" : undefined}
                                  className={`group/item flex items-center justify-between rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors hover:bg-cream-100 hover:text-gold-700 ${
                                    current ? "bg-cream-100 text-gold-700" : "text-navy-900/80"
                                  }`}
                                >
                                  {c.label}
                                  <ChevronRight className="size-4 -translate-x-1 text-gold-500 opacity-0 transition-all group-hover/item:translate-x-0 group-hover/item:opacity-100" />
                                </Link>
                              </li>
                            );
                          })}
                        </ul>
                        <span
                          className="absolute -top-1.5 left-1/2 size-3 -translate-x-1/2 rotate-45 border-l border-t border-gold-500/40 bg-white"
                          aria-hidden="true"
                        />
                      </div>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>

          <Link
            href="/contact"
            className="group hidden shrink-0 items-center gap-2.5 rounded-full bg-navy-900 py-1.5 pl-1.5 pr-5 text-sm font-semibold text-white shadow-soft transition duration-300 hover:-translate-y-0.5 hover:bg-navy-800 hover:shadow-gold xl:inline-flex"
          >
            <span className="grid size-8 place-items-center rounded-full bg-gold-500 text-navy-950 transition-transform duration-300 group-hover:rotate-12">
              <Send className="size-4" />
            </span>
            Get in Touch
          </Link>

          <button
            type="button"
            onClick={() => setOpen(true)}
            className="inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-navy-900 text-gold-300 shadow-soft transition hover:bg-navy-800 lg:hidden"
            aria-label="Open menu"
            aria-expanded={open}
          >
            <Menu className="size-5" />
          </button>
        </nav>

        {/* Gold hairline */}
        <div
          className={`absolute inset-x-0 bottom-0 h-px bg-linear-to-r from-transparent via-gold-500/60 to-transparent transition-opacity duration-300 ${
            scrolled ? "opacity-100" : "opacity-40"
          }`}
        />
      </div>

      {/* Mobile drawer */}
      <div className={`fixed inset-0 z-50 lg:hidden ${open ? "" : "pointer-events-none"}`} inert={!open}>
        <div
          onClick={close}
          className={`absolute inset-0 bg-navy-950/60 backdrop-blur-sm transition-opacity duration-300 ${open ? "opacity-100" : "opacity-0"}`}
        />
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          className={`absolute right-0 top-0 flex h-full w-[86%] max-w-sm flex-col overflow-hidden rounded-l-4xl bg-cream-50 shadow-2xl transition-transform duration-300 ease-out ${
            open ? "translate-x-0" : "translate-x-full"
          }`}
        >
          {/* Header */}
          <div className="relative shrink-0 overflow-hidden bg-linear-to-br from-navy-800 to-navy-950 px-5 pb-6 pt-5">
            <div className="pattern-geo-light pointer-events-none absolute inset-0" aria-hidden="true" />
            <MosqueSkyline className="pointer-events-none absolute -bottom-1 right-0 w-56 text-gold-500 opacity-20" />
            <div className="relative flex items-center justify-between gap-3">
              <Link href="/" onClick={close} className="flex min-w-0 items-center gap-3">
                <Image src="/logo.png" alt="" width={64} height={64} className="size-14 shrink-0 rounded-full ring-2 ring-gold-400" />
                <span className="min-w-0 leading-tight">
                  <span className="block font-serif text-lg font-extrabold tracking-wide text-white">AL-TAWHEED</span>
                  <span className="block text-[11px] font-bold uppercase tracking-[0.32em] text-gold-400">Foundation</span>
                </span>
              </Link>
              <button
                type="button"
                onClick={close}
                className="inline-flex size-10 shrink-0 items-center justify-center rounded-full border border-gold-400/50 bg-white/5 text-gold-300 transition hover:rotate-90 hover:bg-white/15"
                aria-label="Close menu"
              >
                <X className="size-5" />
              </button>
            </div>
          </div>
          <div className="h-1 shrink-0 bg-linear-to-r from-gold-700 via-gold-400 to-gold-700" aria-hidden="true" />

          {/* Links */}
          <ul className="pattern-geo flex-1 space-y-2 overflow-y-auto overscroll-contain px-4 py-4">
            {nav.map((item, i) => {
              const active = isActive(pathname, item.href);
              const isOpen = expanded === item.label;
              const Icon = menuIcons[item.label] ?? ChevronRight;
              const rowClass = `group flex w-full items-center gap-3 rounded-2xl border p-2.5 text-left font-bold transition ${
                active
                  ? "border-gold-500/60 bg-linear-to-r from-navy-800 to-navy-950 text-white shadow-gold"
                  : "border-gold-500/20 bg-white/90 text-navy-900 shadow-soft active:bg-cream-200"
              }`;
              const rowIcon = (
                <span
                  className={`grid size-10 shrink-0 place-items-center rounded-xl ${
                    active ? "bg-linear-to-br from-gold-400 to-gold-600 text-navy-950" : "bg-cream-200 text-gold-700"
                  }`}
                >
                  <Icon className="size-5" strokeWidth={1.8} />
                </span>
              );
              return (
                <li
                  key={item.label}
                  style={{ transitionDelay: open ? `${80 + i * 50}ms` : "0ms" }}
                  className={`transition duration-300 ${open ? "translate-x-0 opacity-100" : "translate-x-8 opacity-0"}`}
                >
                  {item.children ? (
                    <>
                      <button type="button" onClick={() => setExpanded(isOpen ? null : item.label)} className={rowClass} aria-expanded={isOpen}>
                        {rowIcon}
                        <span className="flex-1">{item.label}</span>
                        <ChevronDown className={`mr-1 size-5 transition-transform ${active ? "text-gold-300" : "text-gold-600"} ${isOpen ? "rotate-180" : ""}`} />
                      </button>
                      {/* Grid rows animate the submenu open and closed */}
                      <div className={`grid transition-[grid-template-rows] duration-300 ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`} inert={!isOpen}>
                        <ul className="min-h-0 overflow-hidden">
                          {item.children.map((c) => (
                            <li key={c.label} className="ml-7 border-l-2 border-gold-500/40 pl-3 first:mt-2">
                              <Link
                                href={c.href}
                                onClick={close}
                                className={`flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-semibold ${
                                  pathname === c.href ? "bg-cream-200 text-gold-700" : "text-navy-900/80 active:bg-cream-200"
                                }`}
                              >
                                <span className="size-1.5 shrink-0 rotate-45 bg-gold-500" aria-hidden="true" />
                                {c.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </>
                  ) : (
                    <Link href={item.href} onClick={close} aria-current={active ? "page" : undefined} className={rowClass}>
                      {rowIcon}
                      <span className="flex-1">{item.label}</span>
                      <ChevronRight className={`mr-1 size-5 ${active ? "text-gold-300" : "text-gold-600"}`} />
                    </Link>
                  )}
                </li>
              );
            })}
          </ul>

          {/* Quick contact */}
          <div className="shrink-0 border-t border-gold-500/30 bg-white px-4 pb-4 pt-3">
            <div className="grid grid-cols-4 gap-2 text-center text-[11px] font-bold text-navy-900">
              {[
                { label: "Call", href: `tel:+91${site.phones[0]}`, icon: Phone, style: "bg-navy-900 text-gold-400" },
                { label: "WhatsApp", href: `https://wa.me/${site.whatsapp}`, icon: WhatsAppIcon, style: "bg-[#25D366] text-white", external: true },
                { label: "Email", href: `mailto:${site.email}`, icon: Mail, style: "bg-cream-200 text-gold-700" },
                { label: "Instagram", href: `https://instagram.com/${site.instagram}`, icon: Instagram, style: "bg-cream-200 text-gold-700", external: true },
              ].map(({ label, href, icon: Icon, style, external }) => (
                <a key={label} href={href} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="flex flex-col items-center gap-1.5">
                  <span className={`grid size-12 place-items-center rounded-2xl shadow-soft ${style}`}>
                    <Icon className="size-5" />
                  </span>
                  {label}
                </a>
              ))}
            </div>
            <Link
              href="/contact"
              onClick={close}
              className="mt-3 flex items-center justify-center gap-2 rounded-full bg-linear-to-r from-gold-500 to-gold-400 px-5 py-3.5 font-bold text-navy-950 shadow-gold"
            >
              <Send className="size-4" /> Get in Touch
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
