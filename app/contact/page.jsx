import { Building2, MapPin, Navigation, Phone } from "lucide-react";
import ContactHero from "@/components/ContactHero";
import Contact from "@/components/Contact";
import LinedHeading from "@/components/ui/LinedHeading";
import MosqueSkyline from "@/components/ui/MosqueSkyline";
import { site } from "@/lib/content";

export const metadata = {
  title: "Contact Us | Al-Tawheed Foundation",
  description: "Visit Al-Tawheed Foundation at Paramount Hills, Tolichowki, Hyderabad, or call, email or WhatsApp our team.",
};

const mapQuery = encodeURIComponent(`Paramount Hills Gate No 3, Tolichowki, Hyderabad, Telangana`);

export default function ContactPage() {
  return (
    <>
      <ContactHero />

      <Contact showHeading={false} />

      {/* Map + office details */}
      <section className="relative overflow-hidden bg-linear-to-b from-cream-100 to-cream-50 py-20 sm:py-24">
        <div className="pattern-geo pointer-events-none absolute inset-0 opacity-40" aria-hidden="true" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
          <LinedHeading eyebrow="Find Us" title="Visit Our" highlight="Centre" flourish />

          <div className="mt-14 grid gap-10 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] lg:gap-8">
            {/* Map with gold offset frame: fills the row height so the frame always matches the map */}
            <div className="reveal-left relative h-full">
              <div
                className="absolute -bottom-4 -left-4 right-6 top-6 rounded-3xl border-2 border-gold-500/40 sm:-bottom-5 sm:-left-5"
                aria-hidden="true"
              />
              <div className="relative h-full overflow-hidden rounded-3xl shadow-soft ring-1 ring-gold-500/30">
                <iframe
                  title={`Map to ${site.name}`}
                  src={`https://www.google.com/maps?q=${mapQuery}&output=embed`}
                  className="block h-full min-h-80 w-full sm:min-h-[26rem]"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>

            {/* Office details */}
            <aside className="reveal-right relative flex flex-col overflow-hidden rounded-3xl bg-linear-to-br from-navy-800 via-navy-900 to-navy-950 p-8 text-white shadow-soft ring-1 ring-gold-500/30">
              <div className="pattern-geo-light pointer-events-none absolute inset-0" aria-hidden="true" />
              <MosqueSkyline className="pointer-events-none absolute -bottom-1 right-0 w-72 text-gold-500 opacity-15" />

              <div className="relative">
                <span className="grid size-14 place-items-center rounded-2xl bg-linear-to-br from-gold-400 to-gold-600 text-navy-950 shadow-gold">
                  <Building2 className="size-7" strokeWidth={1.7} />
                </span>
                <h3 className="mt-5 font-serif text-2xl font-extrabold tracking-tight">Visit Our Office</h3>
                <span className="mt-3 block h-0.5 w-12 rounded-full bg-gold-400" aria-hidden="true" />

                <p className="mt-6 flex gap-2.5 text-cream-100">
                  <MapPin className="mt-1 size-4 shrink-0 text-gold-400" aria-hidden="true" />
                  {site.address.join(" ")}
                </p>
                <ul className="mt-4 space-y-2 font-semibold text-cream-100">
                  {site.phones.map((p) => (
                    <li key={p}>
                      <a href={`tel:+91${p}`} className="flex items-center gap-2.5 hover:text-gold-300">
                        <Phone className="size-4 shrink-0 text-gold-400" aria-hidden="true" /> +91 {p}
                      </a>
                    </li>
                  ))}
                </ul>
                <p className="mt-4 text-sm text-cream-200/60">Please call before you visit to book an appointment.</p>

                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${mapQuery}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-7 inline-flex items-center gap-2 rounded-lg bg-linear-to-r from-gold-500 to-gold-400 px-6 py-3 font-semibold text-navy-950 shadow-gold transition hover:-translate-y-0.5 hover:from-gold-400 hover:to-gold-300"
                >
                  <Navigation className="size-4" /> Get Directions
                </a>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
