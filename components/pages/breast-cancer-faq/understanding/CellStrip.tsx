import { riskOrbit } from "@/content/pages/breast-cancer-faq";
import { cn } from "@/lib/utils";
import { at, fx } from "@/components/pages/breast-cancer-faq/diagram-fx";

/** A smooth closed blob through `n` points around (cx, cy), radius r × (1 + wobble). Deterministic. */
function blob(cx: number, cy: number, r: number, wobble: readonly number[]) {
  const pts = wobble.map((w, i) => {
    const a = (i / wobble.length) * Math.PI * 2;
    return [cx + Math.cos(a) * r * (1 + w), cy + Math.sin(a) * r * (1 + w)] as const;
  });
  const mid = (p: readonly number[], q: readonly number[]) => [(p[0]! + q[0]!) / 2, (p[1]! + q[1]!) / 2];
  const f = (n: number) => n.toFixed(1);
  const start = mid(pts.at(-1)!, pts[0]!);
  let d = `M${f(start[0]!)} ${f(start[1]!)}`;
  pts.forEach((p, i) => {
    const m = mid(p, pts[(i + 1) % pts.length]!);
    d += ` Q${f(p[0])} ${f(p[1])} ${f(m[0]!)} ${f(m[1]!)}`;
  });
  return `${d}Z`;
}

// Stage centres on a 320 × 84 strip: one per quarter, so the HTML labels below line up.
const X = [40, 120, 200, 280];
const Y = 36;

const normal = [
  [X[0]!, Y, 15],
  [X[1]! - 11, Y, 10.5],
  [X[1]! + 11, Y, 10.5],
  [X[2]! - 9, Y - 9, 8],
  [X[2]! + 9, Y - 9, 8],
  [X[2]! - 9, Y + 9, 8],
  [X[2]! + 9, Y + 9, 8],
] as const;
const stageOf = [0, 1, 1, 2, 2, 2, 2];

// The abnormal cluster: irregular, overlapping, rose.
const WOBBLES = [
  [0.12, -0.1, 0.18, -0.06, 0.1, -0.16, 0.08],
  [-0.12, 0.16, -0.04, 0.14, -0.18, 0.06, 0.1],
  [0.16, 0.02, -0.16, 0.12, -0.06, 0.18, -0.1],
] as const;
const cluster = [
  [280, 36, 9],
  [266, 26, 7],
  [294, 25, 7.5],
  [268, 48, 7.5],
  [293, 48, 8],
  [281, 15, 6],
  [255, 37, 6],
  [306, 37, 6.5],
  [281, 59, 6],
].map(([cx, cy, r], i) => blob(cx!, cy!, r!, WOBBLES[i % WOBBLES.length]!));

const arrows = [80, 160, 240];

/**
 * Q1, part 1: one normal cell divides into 2, then 4, then a cluster of irregular rose cells keeps
 * multiplying (the answer's first sentence). Plays once in view. The picture is aria-hidden; an
 * ordered list carries the same steps for screen readers.
 */
export function CellStrip() {
  const t = riskOrbit;
  return (
    <div>
      <svg viewBox="0 0 320 72" aria-hidden="true" className="w-full overflow-visible">
        {arrows.map((x, i) => (
          <g key={x} className={fx.fade} style={at(0.35 + i * 0.5)}>
            <path
              d={`M${x - 9} ${Y}h16m-4 -4 4 4 -4 4`}
              fill="none"
              strokeWidth={1.5}
              strokeLinecap="round"
              strokeLinejoin="round"
              style={{ stroke: "var(--muted)", strokeOpacity: 0.45 }}
            />
          </g>
        ))}
        {normal.map(([cx, cy, r], i) => (
          <g key={`${cx}-${cy}`} className={cn(fx.pop, fx.box)} style={at(stageOf[i]! * 0.5 + (i % 2) * 0.06)}>
            <circle
              cx={cx}
              cy={cy}
              r={r}
              strokeWidth={1.25}
              style={{ fill: "var(--surface)", stroke: "var(--petal)" }}
            />
            <circle cx={cx} cy={cy} r={r * 0.3} style={{ fill: "var(--petal)" }} />
          </g>
        ))}
        {cluster.map((d, i) => (
          <g key={d} className={cn(fx.pop, fx.box)} style={at(1.5 + i * 0.12)}>
            <path
              d={d}
              strokeWidth={1.25}
              style={{ fill: "var(--accent-soft)", stroke: "var(--accent)", strokeOpacity: 0.75 }}
            />
          </g>
        ))}
      </svg>
      <div aria-hidden="true" className="mt-2 grid grid-cols-4 text-center text-[11px] leading-tight text-muted">
        {t.stages.map((label, i) => (
          <span key={label} className={cn(fx.fade, i === 3 && "font-semibold text-accent")} style={at(i * 0.5 + 0.1)}>
            {label}
          </span>
        ))}
      </div>
      <div className="sr-only">
        <p>{t.a11y.strip}</p>
        <ol>
          {t.a11y.stripSteps.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ol>
      </div>
    </div>
  );
}
