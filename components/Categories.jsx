import LinedHeading from "./ui/LinedHeading";
import CategoryGrid from "./CategoryGrid";

export default function Categories() {
  return (
    <section className="relative overflow-hidden bg-linear-to-b from-cream-50 to-cream-100 py-20 sm:py-24">
      <div className="pattern-geo pointer-events-none absolute inset-0 opacity-40" aria-hidden="true" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <LinedHeading title="Explore Our Product Categories" flourish />

        <div className="mt-12">
          <CategoryGrid />
        </div>
      </div>
    </section>
  );
}
