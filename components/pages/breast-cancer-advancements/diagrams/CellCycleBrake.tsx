import type * as React from "react";
import { cellCycleBrake } from "@/content/pages/breast-cancer-advancements";
import { cn } from "@/lib/utils";
import { InView } from "@/components/ui/InView";
import { at, diagramCard, diagramHeading, fx } from "@/components/shared/diagram-fx/diagram-fx";
import { motion } from "@/components/pages/breast-cancer-advancements/diagrams/diagram-motion";

/* The wheel on a 160 × 150 box, centre (80, 80), radius 48. Angles in SVG degrees (0 = right, clockwise). */
const C = { x: 80, y: 80, r: 48 };
const PHASES: readonly { from: number; to: number }[] = [
  { from: 135, to: 270 }, // G1
  { from: 270, to: 360 }, // S
  { from: 0, to: 60 }, // G2
  { from: 60, to: 135 }, // M
];
const rad = (d: number) => (d * Math.PI) / 180;
const pt = (d: number, r = C.r) => ({ x: C.x + Math.cos(rad(d)) * r, y: C.y + Math.sin(rad(d)) * r });
const arc = (from: number, to: number) => {
  const a = pt(from + 2);
  const b = pt(to - 2);
  return `M${a.x.toFixed(1)} ${a.y.toFixed(1)} A${C.r} ${C.r} 0 ${to - from > 180 ? 1 : 0} 1 ${b.x.toFixed(1)} ${b.y.toFixed(1)}`;
};
/** The CDK4/6 gear sits on the G1 → S step (the top of the wheel). */
const GEAR = pt(270);
const TEETH = Array.from({ length: 8 }, (_, i) => i * 45);

/** Rotations (deg): the marker goes round steadily, then brakes and stops just before S. */
const MARKER = { from: "-285deg", mid: "135deg", rest: "255deg" };
const GEAR_TURN = { from: "0deg", mid: "840deg", rest: "960deg" };
const SPIN_AT = 0.2;
const BRAKE_AT = 1.7;

/**
 * #cdk46-early-stage diagram 1: "Putting the brakes on division". The cell-cycle wheel (G1 → S → G2
 * → M): a marker runs round it steadily and the CDK4/6 gear on the G1 → S step turns; the two drugs
 * slide in as a brake on the gear and the wheel slows to a stop just before S. Plays once in view;
 * reduced motion shows it stopped. The drawing is aria-hidden; a list says the same.
 */
export function CellCycleBrake() {
  const b = cellCycleBrake;
  return (
    <figure className={diagramCard}>
      <InView className={fx.stage} threshold={0.4}>
        <p className={diagramHeading}>{b.title}</p>
        <div aria-hidden="true" className="mt-3 grid items-center gap-4 sm:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)]">
          <svg viewBox="0 0 160 150" className="mx-auto block aspect-[160/150] w-full max-w-[260px]">
            {PHASES.map((p, i) => (
              <path
                key={b.phases[i]}
                d={arc(p.from, p.to)}
                fill="none"
                strokeWidth={9}
                strokeLinecap="round"
                style={{ stroke: "var(--sec-accent)", strokeOpacity: i === 0 ? 0.85 : 0.28 + i * 0.1 }}
              />
            ))}
            {PHASES.map((p, i) => {
              const l = pt((p.from + p.to) / 2, C.r - 19);
              return (
                <text
                  key={`l-${b.phases[i]}`}
                  x={l.x}
                  y={l.y + 4}
                  textAnchor="middle"
                  fontSize="11"
                  fontWeight="600"
                  style={{ fill: "var(--ink)", fontFamily: "var(--font-sans)" }}
                >
                  {b.phases[i]}
                </text>
              );
            })}

            {/* The marker: round and round, then stopped */}
            <g
              className={motion.spin}
              style={
                {
                  ...at(SPIN_AT),
                  "--origin": `${C.x}px ${C.y}px`,
                  "--from": MARKER.from,
                  "--mid": MARKER.mid,
                  "--rest": MARKER.rest,
                } as React.CSSProperties
              }
            >
              <circle
                cx={C.x + C.r}
                cy={C.y}
                r={6}
                strokeWidth={2}
                style={{ fill: "var(--ink)", stroke: "var(--surface)" }}
              />
            </g>

            {/* The CDK4/6 gear */}
            <g
              className={motion.spin}
              style={
                {
                  ...at(SPIN_AT),
                  "--origin": `${GEAR.x}px ${GEAR.y}px`,
                  "--from": GEAR_TURN.from,
                  "--mid": GEAR_TURN.mid,
                  "--rest": GEAR_TURN.rest,
                } as React.CSSProperties
              }
            >
              {TEETH.map((d) => {
                const a = { x: GEAR.x + Math.cos(rad(d)) * 13, y: GEAR.y + Math.sin(rad(d)) * 13 };
                return <circle key={d} cx={a.x} cy={a.y} r={3} style={{ fill: "var(--ink)" }} />;
              })}
              <circle cx={GEAR.x} cy={GEAR.y} r={11} style={{ fill: "var(--ink)" }} />
              <circle cx={GEAR.x} cy={GEAR.y} r={4} style={{ fill: "var(--surface)" }} />
            </g>
            {/* The brake pad pressing on the gear */}
            <rect
              x={GEAR.x + 15}
              y={GEAR.y - 9}
              width={6}
              height={18}
              rx={3}
              className={cn(fx.pop, fx.box)}
              style={{ fill: "var(--sec-accent)", ...at(BRAKE_AT + 0.9) }}
            />
          </svg>

          <div className="space-y-2">
            <p className="text-center text-xs font-semibold text-ink sm:text-left">
              <span className="rounded-pill bg-ink px-2 py-0.5 text-white">{b.gear}</span>
            </p>
            {b.drugs.map((d, i) => (
              <p
                key={d}
                className={cn(
                  "rounded-[0.6em] bg-(--sec-accent-soft) px-3 py-2 text-center text-[13px] leading-snug font-semibold text-ink ring-1 ring-(--sec-accent)/20",
                  fx.dock,
                )}
                style={{ ...at(BRAKE_AT + i * 0.15), "--from-x": "40px" } as React.CSSProperties}
              >
                {d}
              </p>
            ))}
          </div>
        </div>
      </InView>

      <figcaption className="sr-only">
        <ol>
          {b.steps.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ol>
      </figcaption>
    </figure>
  );
}
