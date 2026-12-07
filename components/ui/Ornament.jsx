export default function Ornament({ className = "", light = false }) {
  const c = light ? "#dfbf6a" : "#c9a24a";
  return (
    <svg
      viewBox="0 0 160 16"
      className={`h-4 w-40 ${className}`}
      fill="none"
      aria-hidden="true"
    >
      <path d="M0 8h58" stroke={c} strokeWidth="1" />
      <path d="M102 8h58" stroke={c} strokeWidth="1" />
      <path d="M80 1l7 7-7 7-7-7z" fill={c} />
      <path d="M66 8l5-4 5 4-5 4z" fill={c} opacity=".6" />
      <path d="M84 8l5-4 5 4-5 4z" fill={c} opacity=".6" />
      <circle cx="60" cy="8" r="1.6" fill={c} />
      <circle cx="100" cy="8" r="1.6" fill={c} />
    </svg>
  );
}
