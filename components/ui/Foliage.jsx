/*
  Soft leafy hedge used as a faint decoration (neutral, not tied to any community).
  Colour comes from `currentColor`: set colour, size and position with `className`.
*/
const LEAF = "M0 0C7-10 21-10 30 0C21 10 7 10 0 0Z";

// One sprig: a curved stem from the ground with leaves on both sides.
function Sprig({ x, height, lean, leaves = 7 }) {
  const x0 = x, y0 = 196;
  const x1 = x + lean, y1 = y0 - height;
  const cx = x + lean * 0.1, cy = y0 - height * 0.55; // control point
  const at = (t) => {
    const u = 1 - t;
    return {
      x: u * u * x0 + 2 * u * t * cx + t * t * x1,
      y: u * u * y0 + 2 * u * t * cy + t * t * y1,
      a: (Math.atan2(2 * u * (cy - y0) + 2 * t * (y1 - cy), 2 * u * (cx - x0) + 2 * t * (x1 - cx)) * 180) / Math.PI,
    };
  };
  return (
    <g>
      <path d={`M${x0} ${y0}Q${cx} ${cy} ${x1} ${y1}`} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
      {Array.from({ length: leaves }, (_, i) => {
        const t = 0.22 + (i / leaves) * 0.78;
        const p = at(t);
        const s = 1.1 - t * 0.45;
        const side = i % 2 === 0 ? -48 : 48;
        return <path key={i} d={LEAF} transform={`translate(${p.x} ${p.y}) rotate(${p.a + side}) scale(${s})`} />;
      })}
      <path d={LEAF} transform={`translate(${x1} ${y1}) rotate(${at(1).a}) scale(0.7)`} />
    </g>
  );
}

export default function Foliage({ className = "" }) {
  return (
    <svg viewBox="0 0 640 200" className={className} aria-hidden="true" focusable="false">
      <g fill="currentColor">
        <path d="M0 200V158C70 138 150 160 230 146C320 130 390 156 470 144C540 134 596 146 640 140V200Z" />
        <Sprig x={34} height={104} lean={16} />
        <Sprig x={118} height={150} lean={-18} leaves={8} />
        <Sprig x={206} height={96} lean={22} leaves={6} />
        <Sprig x={298} height={168} lean={-12} leaves={9} />
        <Sprig x={388} height={112} lean={20} />
        <Sprig x={474} height={154} lean={-16} leaves={8} />
        <Sprig x={560} height={118} lean={18} />
        <Sprig x={612} height={84} lean={-10} leaves={5} />
      </g>
    </svg>
  );
}
