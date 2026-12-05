import { shift, type AdvancementAccent } from "@/content/pages/breast-cancer-advancements";
import { cn } from "@/lib/utils";
import { at, styles } from "@/components/pages/breast-cancer-advancements/hero-styles";

/* Both panels draw on a 200 × 140 box. */
const COLS = 10;
const ROWS = 6;
const uniform = Array.from({ length: COLS * ROWS }, (_, i) => ({
  x: 19 + (i % COLS) * 18,
  y: 25 + Math.floor(i / COLS) * 18,
}));

/** Distinct clusters (molecular profiles), each in its advancement's accent, each with its own beam. */
const CLUSTERS: readonly { cx: number; cy: number; accent: AdvancementAccent; beamX: number }[] = [
  { cx: 46, cy: 52, accent: "rose", beamX: 30 },
  { cx: 132, cy: 44, accent: "plum", beamX: 150 },
  { cx: 70, cy: 108, accent: "coral", beamX: 84 },
  { cx: 156, cy: 104, accent: "violet", beamX: 176 },
];
/** The dots of a cluster around its centre (a loose, irregular rosette). */
const OFFSETS = [
  [0, 0],
  [-9, -4],
  [8, -6],
  [10, 5],
  [-7, 8],
  [2, 11],
  [-12, 4],
] as const;

const panel = "relative overflow-hidden rounded-xl bg-surface/80 ring-1 ring-line shadow-soft-sm";

/**
 * "The shift" (the intro's first sentence), plays once after the intro. Left: a uniform field of
 * grey cells under one wide wash, every cell treated alike ("One-size-fits-all chemotherapy").
 * A rose arrow draws itself across. Right: the cells regroup into four coloured clusters (different
 * molecular profiles), each reached by its own thin beam ending in a small target ring ("Hyper-
 * targeted therapies, tailored to a tumor's exact molecular and genetic profile"). Phones: stacked
 * top to bottom, the arrow pointing down. Both panels keep a fixed aspect ratio (no shift). The
 * drawing is aria-hidden; a hidden list says the same.
 */
export function ShiftDiagram() {
  const s = shift;
  return (
    <figure className="w-full">
      <div
        aria-hidden="true"
        className="grid items-center gap-3 md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] md:gap-5"
      >
        {/* Before */}
        <div>
          <div className={cn(panel, styles.step, styles.fadeUp)} style={at(0.5)}>
            <svg viewBox="0 0 200 140" className="block aspect-[200/140] w-full">
              {uniform.map((d) => (
                <circle
                  key={`${d.x}-${d.y}`}
                  cx={d.x}
                  cy={d.y}
                  r={4.2}
                  style={{ fill: "var(--muted)", fillOpacity: 0.32 }}
                />
              ))}
              {/* The wash: one broad, even sweep over every cell */}
              <g className={cn(styles.step, styles.wash)} style={at(0.9)}>
                <rect x="0" y="0" width="200" height="140" style={{ fill: "url(#bta-wash-grad)" }} />
              </g>
              <defs>
                <linearGradient id="bta-wash-grad" x1="0" x2="1" y1="0" y2="0">
                  <stop offset="0" style={{ stopColor: "var(--muted)", stopOpacity: 0.16 }} />
                  <stop offset="1" style={{ stopColor: "var(--muted)", stopOpacity: 0.1 }} />
                </linearGradient>
              </defs>
            </svg>
          </div>
          <p
            className={cn("mt-2.5 text-center text-sm font-semibold text-muted", styles.step, styles.fade)}
            style={at(0.9)}
          >
            {s.before}
          </p>
        </div>

        {/* The arrow (points down when stacked) */}
        <div className="flex justify-center md:-mt-8">
          <svg viewBox="0 0 64 24" className="h-6 w-16 overflow-visible max-md:rotate-90">
            <path
              d="M2 12 H58 M50 4 L60 12 L50 20"
              fill="none"
              strokeWidth={2.5}
              strokeLinecap="round"
              strokeLinejoin="round"
              pathLength={1}
              className={cn(styles.draw, styles.step)}
              style={{ stroke: "var(--accent)", ...at(1.9, 0.8) }}
            />
          </svg>
        </div>

        {/* After */}
        <div>
          <div className={cn(panel, styles.step, styles.fadeUp)} style={at(0.7)}>
            <svg viewBox="0 0 200 140" className="block aspect-[200/140] w-full">
              {CLUSTERS.map((c, i) => (
                <g key={c.accent}>
                  {/* Its own beam, from the top edge to the cluster */}
                  <line
                    x1={c.beamX}
                    y1="0"
                    x2={c.cx}
                    y2={c.cy}
                    strokeWidth={0.9}
                    strokeLinecap="round"
                    pathLength={1}
                    className={cn(styles.draw, styles.step)}
                    style={{ stroke: `var(--adv-${c.accent})`, strokeOpacity: 0.7, ...at(3 + i * 0.18, 0.6) }}
                  />
                  <g className={cn(styles.box, styles.step, styles.pop)} style={at(2.3 + i * 0.15)}>
                    {OFFSETS.map(([dx, dy]) => (
                      <circle
                        key={`${dx}-${dy}`}
                        cx={c.cx + dx}
                        cy={c.cy + dy}
                        r={4}
                        style={{ fill: `var(--adv-${c.accent})`, fillOpacity: 0.78 }}
                      />
                    ))}
                  </g>
                  {/* The target ring where the beam lands */}
                  <circle
                    cx={c.cx}
                    cy={c.cy}
                    r={17}
                    fill="none"
                    strokeWidth={0.8}
                    strokeDasharray="2 2.5"
                    className={cn(styles.box, styles.step, styles.pop)}
                    style={{ stroke: `var(--adv-${c.accent})`, ...at(3.5 + i * 0.18) }}
                  />
                </g>
              ))}
            </svg>
          </div>
          <p className={cn("mt-2.5 text-center text-sm leading-snug", styles.step, styles.fade)} style={at(3.3)}>
            <span className="block font-semibold text-accent">{s.after}</span>
            <span className="block text-muted">{s.afterNote}</span>
          </p>
        </div>
      </div>

      <figcaption className="sr-only">
        {s.a11y.title}
        <ol>
          {s.a11y.steps.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ol>
      </figcaption>
    </figure>
  );
}
