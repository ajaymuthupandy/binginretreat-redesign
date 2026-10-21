/*
  Decorative palm fronds drawn in SVG, styled after the logo: fine line-art in the
  blush-brown tone. No fills or blurs, so nothing reads as a layer over the page.
  Server components — geometry is computed once at render.
*/

type Shape = {
  leaflets?: number;
  bend?: number; // sideways curve of the stem (viewBox units)
  spread?: number; // longest leaflet
  droop?: number; // leaflet angle from the stem, degrees
};

const W = 240;
const H = 420;

function geometry({ leaflets = 24, bend = 60, spread = 80, droop = 50 }: Shape) {
  const p0 = { x: W / 2, y: H };
  const c = { x: W / 2 + bend, y: H * 0.45 };
  const p1 = { x: W / 2 + bend * 0.4, y: 6 };
  const pt = (t: number) => ({
    x: (1 - t) ** 2 * p0.x + 2 * (1 - t) * t * c.x + t ** 2 * p1.x,
    y: (1 - t) ** 2 * p0.y + 2 * (1 - t) * t * c.y + t ** 2 * p1.y,
  });
  const tan = (t: number) => ({
    x: 2 * (1 - t) * (c.x - p0.x) + 2 * t * (p1.x - c.x),
    y: 2 * (1 - t) * (c.y - p0.y) + 2 * t * (p1.y - c.y),
  });
  const stem = `M${p0.x},${p0.y} Q${c.x},${c.y} ${p1.x},${p1.y}`;
  const blades: { base: { x: number; y: number }; tip: { x: number; y: number }; n: { x: number; y: number } }[] = [];
  for (let i = 0; i < leaflets; i++) {
    const t = 0.14 + (i / leaflets) * 0.84;
    const base = pt(t);
    const g = tan(t);
    const ang = Math.atan2(g.y, g.x);
    const len = spread * Math.pow(Math.sin(Math.PI * Math.min(1, t * 1.05)), 0.7) + 8;
    for (const side of [-1, 1]) {
      const a = ang + side * ((droop * Math.PI) / 180);
      const tip = { x: base.x + Math.cos(a) * len, y: base.y + Math.sin(a) * len + len * 0.22 };
      const w = 2 + len * 0.04;
      blades.push({ base, tip, n: { x: -Math.sin(a) * w, y: Math.cos(a) * w } });
    }
  }
  return { stem, blades };
}

const f = (n: number) => n.toFixed(1);

/** Fine line-art frond: stem and leaflet midribs as single strokes. */
export function Frond({ className = "", ...shape }: Shape & { className?: string }) {
  const { stem, blades } = geometry(shape);
  const d =
    stem +
    blades
      .map(({ base, tip, n }) => {
        const m = { x: (base.x + tip.x) / 2 + n.x * 0.6, y: (base.y + tip.y) / 2 + n.y * 0.6 };
        return ` M${f(base.x)},${f(base.y)} Q${f(m.x)},${f(m.y)} ${f(tip.x)},${f(tip.y)}`;
      })
      .join("");
  return (
    <svg viewBox={`0 0 ${W} ${H}`} aria-hidden className={className} fill="none" stroke="currentColor" strokeLinecap="round">
      <path d={d} strokeWidth="1.1" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

/*
  Leaves for the empty page margin beside the 87rem content column. Width comes from
  the section width so they never reach the content; shown only where that margin exists.
*/
export function MarginLeaves({ side = "left", align = "top" }: { side?: "left" | "right"; align?: "top" | "bottom" | "center" }) {
  const justify = align === "top" ? "justify-start pt-4" : align === "bottom" ? "justify-end" : "justify-center";
  return (
    <div
      aria-hidden
      className={`bleed-full pointer-events-none absolute inset-y-0 hidden w-[calc((100%-87rem)/2-2rem)] max-w-72 flex-col overflow-hidden min-[1700px]:flex ${justify} ${side === "left" ? "left-0" : "right-0"}`}
    >
      <div className={`relative h-80 max-h-full shrink-0 ${side === "left" ? "" : "-scale-x-100"}`}>
        <Frond className="absolute -left-8 top-0 h-full rotate-[28deg] text-blush-deep" bend={70} />
        <Frond className="absolute left-8 top-12 h-[78%] rotate-[6deg] text-blush-deep/60" bend={-40} spread={62} leaflets={20} />
      </div>
    </div>
  );
}
