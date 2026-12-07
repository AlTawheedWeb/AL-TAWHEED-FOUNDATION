"use client";

import { useState } from "react";
import { Mail, MapPin, Phone, Send } from "lucide-react";
import Instagram from "./ui/InstagramIcon";
import WhatsAppIcon from "./ui/WhatsAppIcon";
import LinedHeading from "./ui/LinedHeading";
import { site } from "@/lib/content";

const interests = ["Aesthetic Treatment", "Hijamah & Wellness", "Courses / Admission", "Academic Programs", "Welfare / Volunteering", "Other"];

const LIMITS = { name: 80, phone: 15, message: 600 };

export default function Contact({ showHeading = true }) {
  const [form, setForm] = useState({ name: "", phone: "", interest: interests[0], message: "" });
  const [error, setError] = useState("");

  const update = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value.slice(0, LIMITS[k] ?? 100) }));

  // No backend: the enquiry opens in WhatsApp with the text prefilled.
  const onSubmit = (e) => {
    e.preventDefault();
    const name = form.name.trim();
    const phone = form.phone.replace(/[^\d+]/g, "");
    if (name.length < 2) return setError("Please enter your name.");
    if (!/^\+?\d{10,13}$/.test(phone)) return setError("Please enter a valid phone number.");
    if (!interests.includes(form.interest)) return setError("Please choose a valid option.");
    setError("");
    const text = [
      "Assalamu Alaikum, Al-Tawheed Foundation.",
      `Name: ${name}`,
      `Phone: ${phone}`,
      `Interested in: ${form.interest}`,
      form.message.trim() && `Message: ${form.message.trim()}`,
    ]
      .filter(Boolean)
      .join("\n");
    window.open(`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
  };

  const linkClass = "transition-colors hover:text-gold-700";
  const info = [
    { icon: MapPin, label: "Visit Us", lines: site.address },
    {
      icon: Phone,
      label: "Call Us",
      lines: site.phones.map((p) => (
        <a key={p} href={`tel:+91${p}`} className={linkClass}>
          +91 {p}
        </a>
      )),
    },
    {
      icon: Mail,
      label: "Email Us",
      lines: [
        <a key="e" href={`mailto:${site.email}`} className={`break-all ${linkClass}`}>
          {site.email}
        </a>,
      ],
    },
    {
      icon: Instagram,
      label: "Follow Us",
      lines: [
        <span key="n" className="text-sm font-semibold text-navy-900/65">{site.socialName}</span>,
        <a key="i" href={`https://instagram.com/${site.instagram}`} target="_blank" rel="noopener noreferrer" className={`break-all ${linkClass}`}>
          @{site.instagram}
        </a>,
      ],
    },
  ];

  const field =
    "w-full rounded-lg border border-gold-500/30 bg-cream-50 px-4 py-3 text-navy-900 placeholder:text-navy-900/40 outline-none transition focus:border-gold-500 focus:bg-white focus:ring-4 focus:ring-gold-500/15";
  const labelText = "mb-1.5 block text-sm font-bold text-navy-900";

  return (
    <section id="contact" className="relative overflow-hidden bg-cream-50 py-20 sm:py-24">
      <div className="pattern-geo pointer-events-none absolute inset-0 opacity-30" aria-hidden="true" />
      <div className="pointer-events-none absolute -right-40 top-20 size-[32rem] rounded-full bg-gold-300/25 blur-3xl" aria-hidden="true" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        {showHeading && (
          <LinedHeading
            eyebrow="We Are Here For You"
            title="Get in"
            highlight="Touch"
            text="Questions about a treatment, a course or our welfare work? Reach out and we will guide you."
            flourish
          />
        )}

        <div className={`${showHeading ? "mt-14" : ""} grid gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-10`}>
          {/* Contact details */}
          <div className="flex flex-col gap-4">
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
              {info.map(({ icon: Icon, label, lines }, i) => (
                <li
                  key={label}
                  style={{ "--reveal-i": i % 2 }}
                  className="reveal-left group flex gap-4 rounded-2xl border border-gold-500/30 bg-linear-to-br from-white to-cream-100 p-5 shadow-soft transition duration-300 hover:-translate-y-1 hover:border-gold-500/70 hover:shadow-gold"
                >
                  <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-linear-to-br from-gold-400 to-gold-600 text-navy-950 shadow-gold transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110">
                    <Icon className="size-5" strokeWidth={1.8} />
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-gold-700">{label}</h3>
                    <div className="mt-1 flex flex-col font-semibold text-navy-900">
                      {lines.map((l, i) => (
                        <span key={i}>{l}</span>
                      ))}
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            {/* WhatsApp quick chat */}
            <a
              href={`https://wa.me/${site.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="reveal-left group relative flex items-center gap-4 overflow-hidden rounded-2xl bg-linear-to-br from-navy-800 to-navy-950 p-5 text-white shadow-soft ring-1 ring-gold-500/30 transition duration-300 hover:-translate-y-1 hover:shadow-gold"
            >
              <span className="pattern-geo-light pointer-events-none absolute inset-0" aria-hidden="true" />
              <span className="relative grid size-12 shrink-0 place-items-center rounded-xl bg-[#25D366] text-white shadow-soft">
                <WhatsAppIcon className="size-7" />
              </span>
              <span className="relative">
                <span className="block font-serif text-lg font-bold">Chat on WhatsApp</span>
                <span className="block text-sm font-semibold text-cream-200/75">Quick replies from our team</span>
              </span>
            </a>
          </div>

          {/* Form */}
          <div className="reveal-right rounded-4xl bg-linear-to-br from-gold-400/60 via-gold-500/10 to-gold-400/60 p-px shadow-soft">
            <form onSubmit={onSubmit} noValidate className="h-full rounded-[calc(2rem-1px)] bg-white p-6 sm:p-10">
              <h3 className="font-serif text-2xl font-extrabold tracking-tight text-navy-900 sm:text-3xl">Send Us an Enquiry</h3>
              <span className="mt-3 block h-0.5 w-12 rounded-full bg-gold-500" aria-hidden="true" />
              <p className="mt-3 text-navy-900/70">Your message opens in WhatsApp so our team can reply quickly.</p>

              <div className="mt-7 grid gap-5 sm:grid-cols-2">
                <label className="block">
                  <span className={labelText}>Full name</span>
                  <input className={field} value={form.name} onChange={update("name")} maxLength={LIMITS.name} autoComplete="name" placeholder="Your name" required />
                </label>
                <label className="block">
                  <span className={labelText}>Phone</span>
                  <input className={field} value={form.phone} onChange={update("phone")} maxLength={LIMITS.phone} inputMode="tel" autoComplete="tel" placeholder="+91 98765 43210" required />
                </label>
                <label className="block sm:col-span-2">
                  <span className={labelText}>I am interested in</span>
                  <select className={`${field} themed-select`} value={form.interest} onChange={update("interest")}>
                    {interests.map((i) => (
                      <option key={i}>{i}</option>
                    ))}
                  </select>
                </label>
                <label className="block sm:col-span-2">
                  <span className={labelText}>
                    Message <span className="font-semibold text-navy-900/50">(optional)</span>
                  </span>
                  <textarea className={`${field} min-h-32 resize-y`} value={form.message} onChange={update("message")} maxLength={LIMITS.message} placeholder="How can we help?" />
                </label>
              </div>

              {error && (
                <p role="alert" className="mt-5 rounded-lg border border-red-200 bg-red-50 px-4 py-2.5 text-base text-red-700">
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-navy-900 px-7 py-4 font-semibold text-white shadow-soft transition hover:-translate-y-0.5 hover:bg-navy-800 hover:shadow-gold sm:w-auto"
              >
                <Send className="size-4 text-gold-400" /> Contact Our Team
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
