import { Plus } from "lucide-react";

export default function FAQ({ items }) {
  return (
    <div className="space-y-3.5">
      {items.map((f, i) => (
        <details
          key={f.q}
          className="group overflow-hidden rounded-2xl border border-gold-500/30 bg-linear-to-br from-white to-cream-50 shadow-soft transition open:border-gold-500/70 open:shadow-gold"
        >
          <summary className="flex cursor-pointer list-none items-center gap-4 p-5 font-bold text-navy-900 transition-colors hover:text-gold-700 [&::-webkit-details-marker]:hidden">
            <span className="font-serif text-sm font-extrabold text-gold-600">{String(i + 1).padStart(2, "0")}</span>
            <span className="flex-1">{f.q}</span>
            <span className="grid size-9 shrink-0 place-items-center rounded-full bg-cream-200 text-gold-700 transition duration-300 group-open:rotate-45 group-open:bg-linear-to-br group-open:from-gold-400 group-open:to-gold-600 group-open:text-navy-950">
              <Plus className="size-4" strokeWidth={2.5} />
            </span>
          </summary>
          <div className="border-t border-gold-500/20 px-5 pb-5 pl-14 pt-4">
            <p className="leading-relaxed text-navy-900/75">{f.a}</p>
          </div>
        </details>
      ))}
    </div>
  );
}
