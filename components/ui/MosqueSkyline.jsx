/* Crescent moon on a finial, centred at (x, y) */
function Crescent({ x, y, r = 6 }) {
  return (
    <path
      d={`M${x + r * 0.35} ${y - r} A${r} ${r} 0 1 0 ${x + r * 0.35} ${y + r} A${r * 0.78} ${r * 0.78} 0 1 1 ${x + r * 0.35} ${y - r}Z`}
    />
  );
}

/* Minaret: shaft, balcony, small window band and pointed top */
function Minaret({ x, top, w, base = 190 }) {
  const cx = x + w / 2;
  return (
    <g>
      <rect x={x} y={top} width={w} height={base - top} />
      <rect x={x - 3} y={top + 28} width={w + 6} height={5} rx="1" />
      <rect x={x - 2} y={top + 60} width={w + 4} height={4} rx="1" />
      <path d={`M${x} ${top} Q${cx} ${top - 8} ${cx} ${top - 26} Q${cx} ${top - 8} ${x + w} ${top}Z`} />
      <rect x={cx - 0.75} y={top - 34} width="1.5" height="9" />
    </g>
  );
}

/* Onion dome on a base block */
function Dome({ x, w, top, base = 190, block = 28, crescent = false }) {
  const cx = x + w / 2;
  const domeBase = base - block;
  const finial = top - 10;
  return (
    <g>
      <rect x={x} y={domeBase} width={w} height={block} />
      <path
        d={`M${x + w * 0.04} ${domeBase} C${x + w * 0.02} ${domeBase - (domeBase - top) * 0.65} ${cx - w * 0.18} ${top + (domeBase - top) * 0.2} ${cx} ${top} C${cx + w * 0.18} ${top + (domeBase - top) * 0.2} ${x + w * 0.98} ${domeBase - (domeBase - top) * 0.65} ${x + w * 0.96} ${domeBase}Z`}
      />
      <rect x={cx - 1} y={finial} width="2" height={top - finial + 2} />
      {crescent && <Crescent x={cx} y={finial - 6} />}
    </g>
  );
}

/* Arched windows, drawn in the background colour so they read as openings */
function Windows({ x, y, count, gap = 12, w = 5, h = 10 }) {
  return Array.from({ length: count }, (_, i) => {
    const wx = x + i * gap;
    return (
      <path
        key={i}
        d={`M${wx} ${y + h}V${y + w / 2}A${w / 2} ${w / 2} 0 0 1 ${wx + w} ${y + w / 2}V${y + h}Z`}
        fill="var(--color-cream-50)"
        fillOpacity="0.9"
      />
    );
  });
}

/**
 * Decorative mosque skyline (original SVG). Purely visual, hidden from screen readers.
 * Uses `currentColor`: set colour, size and position with `className` (e.g. "text-gold-500 w-96").
 */
export default function MosqueSkyline({ className = "" }) {
  return (
    <svg viewBox="0 0 640 200" className={className} aria-hidden="true" focusable="false">
      <g fill="currentColor">
        <Dome x={10} w={70} top={128} block={22} crescent />
        <Minaret x={92} top={96} w={14} />
        <Dome x={118} w={70} top={140} block={24} />
        <Dome x={176} w={118} top={86} block={40} crescent />
        <Minaret x={304} top={44} w={20} />
        <Dome x={336} w={60} top={124} block={34} />
        <Dome x={384} w={150} top={60} block={52} crescent />
        <Dome x={526} w={72} top={120} block={30} />
        <Minaret x={606} top={76} w={14} />
        <rect x="0" y="188" width="640" height="12" />
      </g>
      <Windows x={196} y={168} count={7} gap={12} />
      <Windows x={406} y={160} count={9} gap={12} w={6} h={12} />
      <Windows x={540} y={170} count={3} gap={16} />
    </svg>
  );
}
