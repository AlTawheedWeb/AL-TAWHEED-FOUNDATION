export default function IconBadge({ icon: Icon, size = "md", dark = false }) {
  const box = size === "lg" ? "size-16" : size === "sm" ? "size-10" : "size-12";
  const ico = size === "lg" ? "size-7" : size === "sm" ? "size-5" : "size-6";
  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center rounded-full ring-1 ${box} ${
        dark
          ? "bg-navy-800 text-gold-400 ring-gold-500/40"
          : "bg-gradient-to-br from-cream-100 to-gold-300/50 text-gold-700 ring-gold-500/30"
      }`}
    >
      <Icon className={ico} strokeWidth={1.6} />
    </span>
  );
}
