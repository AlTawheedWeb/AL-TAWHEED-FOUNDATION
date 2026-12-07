/** Navy icon circle with a dashed gold ring that turns on hover (the parent card needs `group`). */
export default function RingIcon({ icon: Icon }) {
  return (
    <span className="relative grid size-20 shrink-0 place-items-center">
      <span
        className="absolute inset-0 rounded-full border border-dashed border-gold-500/60 transition-transform duration-[1.5s] ease-out group-hover:rotate-180"
        aria-hidden="true"
      />
      <span className="grid size-16 place-items-center rounded-full bg-linear-to-br from-navy-800 to-navy-950 text-gold-400 shadow-soft transition-colors duration-500 group-hover:from-gold-400 group-hover:to-gold-600 group-hover:text-navy-950">
        <Icon className="size-8" strokeWidth={1.6} />
      </span>
    </span>
  );
}
