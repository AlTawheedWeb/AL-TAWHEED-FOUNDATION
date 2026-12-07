import LinedHeading from "./ui/LinedHeading";

/** Light "how it works" section: numbered steps joined by a dashed gold line (lg). */
export default function ProcessSteps({ steps, eyebrow = "Step by Step", title, highlight }) {
  if (!steps?.length) return null;
  return (
    <section className="relative overflow-hidden bg-linear-to-b from-cream-100 via-cream-50 to-cream-100 py-20 sm:py-24">
      <div className="pattern-geo pointer-events-none absolute inset-0 opacity-50" aria-hidden="true" />
      <div className="pointer-events-none absolute -left-40 -top-40 size-[32rem] rounded-full bg-gold-300/35 blur-3xl" aria-hidden="true" />
      <div className="pointer-events-none absolute -bottom-48 -right-40 size-[32rem] rounded-full bg-gold-300/25 blur-3xl" aria-hidden="true" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <LinedHeading eyebrow={eyebrow} title={title} highlight={highlight} flourish />

        <ol className="relative mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          <span
            className="absolute left-[12.5%] right-[12.5%] top-10 hidden border-t-2 border-dashed border-gold-500/50 lg:block"
            aria-hidden="true"
          />
          {steps.map((s, i) => (
            <li key={s.title} className="reveal group relative text-center" style={{ "--reveal-i": i % 4 }}>
              <span className="relative mx-auto grid size-20 place-items-center">
                <span
                  className="absolute inset-0 rounded-full border border-dashed border-gold-600/70 bg-cream-50 transition-transform duration-[1.5s] ease-out group-hover:rotate-180"
                  aria-hidden="true"
                />
                <span className="relative grid size-16 place-items-center rounded-full bg-linear-to-br from-gold-400 to-gold-600 font-serif text-2xl font-extrabold text-navy-950 shadow-gold transition-transform duration-300 group-hover:scale-110">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </span>
              <h3 className="mt-6 font-serif text-xl font-bold capitalize text-navy-900">{s.title}</h3>
              <span className="mx-auto mt-3 block h-0.5 w-10 rounded-full bg-gold-500 transition-all duration-500 group-hover:w-20" aria-hidden="true" />
              <p className="mx-auto mt-3 max-w-60 leading-relaxed text-navy-900/75">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
