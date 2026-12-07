import LinedHeading from "./ui/LinedHeading";
import CategoryGrid from "./CategoryGrid";

/* Faint Islamic arch outlines at the section edges */
function Arches({ side }) {
  return (
    <svg
      viewBox="0 0 120 220"
      aria-hidden="true"
      className={`pointer-events-none absolute bottom-0 hidden h-full max-h-96 w-36 text-gold-500/25 lg:block ${
        side === "left" ? "left-0" : "right-0 -scale-x-100"
      }`}
    >
      <g fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M10 220V90C10 50 40 25 60 8c20 17 50 42 50 82v130" />
        <path d="M26 220V96c0-30 20-52 34-64 14 12 34 34 34 64v124" />
        <path d="M42 220V104c0-18 10-32 18-40 8 8 18 22 18 40v116" strokeOpacity="0.7" />
      </g>
    </svg>
  );
}

export default function Categories() {
  return (
    <section className="relative overflow-hidden bg-linear-to-b from-cream-50 to-cream-100 py-20 sm:py-24">
      <div className="pattern-geo pointer-events-none absolute inset-0 opacity-40" aria-hidden="true" />
      <Arches side="left" />
      <Arches side="right" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <LinedHeading title="Explore Our Product Categories" flourish />

        <div className="mt-12">
          <CategoryGrid />
        </div>
      </div>
    </section>
  );
}
