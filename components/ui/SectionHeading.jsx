import Ornament from "./Ornament";

export default function SectionHeading({
  eyebrow,
  title,
  text,
  align = "center",
  light = false,
}) {
  const centered = align === "center";
  return (
    <div className={`${centered ? "mx-auto text-center" : ""} max-w-2xl`}>
      {eyebrow && (
        <p
          className={`mb-3 text-xs font-semibold uppercase tracking-[0.25em] ${
            light ? "text-gold-300" : "text-gold-600"
          }`}
        >
          {eyebrow}
        </p>
      )}
      <h2
        className={`font-serif text-3xl font-semibold leading-tight sm:text-4xl ${
          light ? "text-white" : "text-navy-900"
        }`}
      >
        {title}
      </h2>
      <Ornament light={light} className={`mt-4 ${centered ? "mx-auto" : ""}`} />
      {text && (
        <p
          className={`mt-4 text-base leading-relaxed ${
            light ? "text-cream-200/80" : "text-navy-900/70"
          }`}
        >
          {text}
        </p>
      )}
    </div>
  );
}
