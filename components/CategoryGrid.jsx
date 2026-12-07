import Link from "next/link";
import { categories } from "@/lib/content";

/** Icon tiles for all categories, or one group when `group` is given. */
export default function CategoryGrid({ group }) {
  return (
    <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 xl:grid-cols-5">
      {categories
        .filter((c) => !group || c.group === group)
        .map(({ icon: Icon, label, href, filled }, i) => (
          <li key={label} className="reveal-zoom" style={{ "--reveal-i": i % 5 }}>
            <Link
              href={href}
              className="group flex h-full min-h-[5.5rem] flex-col items-center justify-center gap-2.5 rounded-xl border border-gold-500/30 bg-linear-to-br from-white to-cream-100 px-3 py-4 text-center shadow-soft transition duration-300 hover:-translate-y-1 hover:border-gold-500/70 hover:shadow-gold sm:flex-row sm:justify-start sm:gap-4 sm:px-5 sm:py-3 sm:text-left"
            >
              <Icon
                className={`size-8 shrink-0 text-gold-600 transition-transform duration-300 group-hover:scale-110 sm:size-9 ${
                  filled ? "fill-gold-600" : ""
                }`}
                strokeWidth={1.5}
                aria-hidden="true"
              />
              <span className="text-sm font-bold leading-snug text-balance text-navy-900">{label}</span>
            </Link>
          </li>
        ))}
    </ul>
  );
}
