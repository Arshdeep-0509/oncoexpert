import type * as React from "react";
import { vaccineTraining } from "@/content/pages/breast-cancer-advancements";
import { cn } from "@/lib/utils";
import { InView } from "@/components/ui/InView";
import { at, diagramCard, diagramHeading, fx } from "@/components/shared/diagram-fx/diagram-fx";
import { motion } from "@/components/pages/breast-cancer-advancements/diagrams/diagram-motion";

/** The tumour's own markers as a fingerprint-like pattern: three wavy rings, centred on (0, 0). */
const PRINT = [
  "M-9 0 C-9 -6 -4 -10 1 -9 C6 -8 9 -4 8 1 C7 6 3 9 -2 8",
  "M-5 1 C-5 -3 -2 -5 1 -5 C4 -4 5 -1 4 2 C3 4 0 5 -2 4",
  "M-13 2 C-14 -8 -6 -14 2 -13 C10 -12 14 -5 12 3 C10 10 4 14 -3 12",
];

function Print({ x, y, scale = 1, d, color }: { x: number; y: number; scale?: number; d: number; color: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      {PRINT.map((p, i) => (
        <path
          key={p}
          d={p}
          pathLength={1}
          fill="none"
          strokeWidth={1.4 / scale}
          strokeLinecap="round"
          className={fx.draw}
          style={{ stroke: color, ...at(d + i * 0.15, 0.6) }}
        />
      ))}
    </g>
  );
}

/** Microscopic residual cells scattered in the field (step 3). */
const RESIDUAL = [
  [14, 18],
  [40, 12],
  [58, 30],
  [24, 44],
  [48, 52],
  [66, 58],
] as const;

const S1 = 0.2;
const S2 = 1.2;
const S3 = 2.2;

/**
 * #personalized-vaccines: "Training the immune system", three steps. 1: a vial whose pattern is
 * drawn from the tumour's own markers (unique, like a fingerprint). 2: immune cells take on that
 * pattern. 3: trained cells sweep a field and pick out the tiny scattered rose dots (microscopic
 * residual cancer cells), which fade. Footer: the aim. The section's "In clinical trials" badge sits
 * above the H3. Step labels are real text; the drawings are aria-hidden, and a list says the rest.
 */
export function VaccineTraining() {
  const v = vaccineTraining;
  const drawings: readonly React.ReactNode[] = [
    // 1 · The vial with its unique pattern
    <>
      <rect x={30} y={10} width={20} height={6} rx={2} style={{ fill: "var(--ink)" }} />
      <rect
        x={26}
        y={16}
        width={28}
        height={50}
        rx={7}
        strokeWidth={1.4}
        style={{ fill: "var(--surface)", stroke: "var(--line)" }}
      />
      <Print x={40} y={42} d={S1} color="var(--sec-accent)" />
    </>,
    // 2 · Immune cells take on the pattern
    <>
      {[
        [26, 38],
        [56, 46],
      ].map(([cx, cy], i) => (
        <g key={cx}>
          <circle
            cx={cx}
            cy={cy}
            r={16}
            strokeWidth={1.4}
            style={{ fill: "var(--tcell-soft)", stroke: "var(--tcell)" }}
          />
          <Print x={cx!} y={cy!} scale={0.7} d={S2 + 0.3 + i * 0.3} color="var(--sec-accent)" />
        </g>
      ))}
    </>,
    // 3 · Trained cells sweep the field; the residual cells fade
    <>
      <rect
        x={6}
        y={6}
        width={68}
        height={62}
        rx={8}
        strokeWidth={1.2}
        style={{ fill: "var(--surface)", stroke: "var(--line)" }}
      />
      {RESIDUAL.map(([cx, cy], i) => (
        <circle
          key={`${cx}-${cy}`}
          cx={cx + 4}
          cy={cy + 4}
          r={2.6}
          className={fx.dim}
          style={{ fill: "var(--accent)", ...at(S3 + 0.4 + i * 0.12), "--to": "0.12" } as React.CSSProperties}
        />
      ))}
      <g className={motion.approach} style={{ ...at(S3), "--tx": "56px" } as React.CSSProperties}>
        <line
          x1={12}
          y1={10}
          x2={12}
          y2={64}
          strokeWidth={1.4}
          strokeDasharray="3 3"
          style={{ stroke: "var(--tcell)" }}
        />
        <circle cx={12} cy={37} r={6} style={{ fill: "var(--tcell)" }} />
      </g>
    </>,
  ];
  const stepAt = [S1, S2, S3];

  return (
    <figure className={cn(diagramCard, "space-y-4")}>
      <p className={diagramHeading}>{v.title}</p>
      <InView className={fx.stage} threshold={0.3}>
        <ol className="space-y-3">
          {v.steps.map((s, i) => (
            <li
              key={s}
              className={cn(
                "grid grid-cols-[84px_1fr] items-center gap-4 rounded-lg bg-surface p-3 ring-1 ring-line in-data-[tone=alt]:bg-surface",
                fx.rise,
              )}
              style={at(stepAt[i]!)}
            >
              <svg viewBox="0 0 80 74" aria-hidden="true" className="block aspect-[80/74] w-[84px]">
                {drawings[i]}
              </svg>
              <span className="text-sm leading-snug">
                <span
                  aria-hidden="true"
                  data-n={i + 1}
                  className="mb-1 grid size-6 place-items-center rounded-full bg-(--sec-accent-soft) text-[11px] font-semibold text-(--sec-accent) before:content-[attr(data-n)]"
                />
                <span className="block font-semibold text-ink">{s}</span>
                {i === 2 ? <span className="block text-[12px] text-muted">{v.residual}</span> : null}
              </span>
            </li>
          ))}
        </ol>
      </InView>
      <p className="text-center text-sm font-semibold text-(--sec-accent)">{v.aim}</p>

      <figcaption className="sr-only">
        <ol>
          {v.alt.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ol>
      </figcaption>
    </figure>
  );
}
