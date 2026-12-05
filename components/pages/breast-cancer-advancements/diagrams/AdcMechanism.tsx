"use client";

import * as React from "react";
import { RotateCcw } from "lucide-react";
import { adcMechanism } from "@/content/pages/breast-cancer-advancements";
import { cn, focusRing } from "@/lib/utils";
import { InView } from "@/components/ui/InView";
import { at, diagramCard, diagramHeading, fx } from "@/components/shared/diagram-fx/diagram-fx";

/* Every frame draws on a 160 × 120 box: a cancer cell (rose) with target proteins, healthy cells (grey). */
const CANCER = { x: 104, y: 60, r: 27 };
const HEALTHY = [
  { x: 26, y: 26, r: 11 },
  { x: 30, y: 96, r: 13 },
  { x: 140, y: 104, r: 10 },
] as const;
/** Target proteins on the cancer cell's left side (small knobs). */
const TARGETS = [160, 180, 200].map((deg) => ({
  x: CANCER.x + Math.cos((deg * Math.PI) / 180) * (CANCER.r + 2),
  y: CANCER.y + Math.sin((deg * Math.PI) / 180) * (CANCER.r + 2),
}));
const DOCK = { x: CANCER.x - CANCER.r - 13, y: CANCER.y };

/** The antibody: a Y whose arms point right (to the target), its payload capsule glowing at the stem. */
function Antibody({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path
        d="M-10 0 H0 M0 0 L7 -6 M0 0 L7 6"
        fill="none"
        strokeWidth={2.4}
        strokeLinecap="round"
        strokeLinejoin="round"
        style={{ stroke: "var(--ink)" }}
      />
      <circle cx="-13" cy="0" r="5.5" style={{ fill: "var(--gold)", fillOpacity: 0.35 }} />
      <circle cx="-13" cy="0" r="3.2" style={{ fill: "var(--gold)" }} />
    </g>
  );
}

function Healthy() {
  return (
    <>
      {HEALTHY.map((c) => (
        <g key={c.x}>
          <circle
            cx={c.x}
            cy={c.y}
            r={c.r}
            strokeWidth={1.2}
            style={{ fill: "var(--surface)", stroke: "var(--line)" }}
          />
          <circle cx={c.x + 2} cy={c.y - 1} r={c.r * 0.32} style={{ fill: "var(--line)" }} />
        </g>
      ))}
    </>
  );
}

function CancerCell({ dim, d = 0 }: { dim?: boolean; d?: number }) {
  return (
    <g
      className={dim ? fx.dim : undefined}
      style={dim ? ({ ...at(d), "--to": "0.22" } as React.CSSProperties) : undefined}
    >
      <circle
        cx={CANCER.x}
        cy={CANCER.y}
        r={CANCER.r}
        strokeWidth={1.4}
        style={{ fill: "var(--accent-soft)", stroke: "var(--accent)", strokeOpacity: 0.7 }}
      />
      <circle cx={CANCER.x + 6} cy={CANCER.y - 4} r={9} style={{ fill: "var(--petal)" }} />
      {TARGETS.map((t) => (
        <circle key={t.y} cx={t.x} cy={t.y} r={3} style={{ fill: "var(--accent)" }} />
      ))}
    </g>
  );
}

/** Beat i starts at this time (seconds after the strip comes into view). */
const beatAt = (i: number) => 0.3 + i * 1.3;

const frames: readonly ((d: number) => React.ReactNode)[] = [
  // 1 · Seeks the target protein: the antibody travels in among the cells
  (d) => (
    <>
      <Healthy />
      <CancerCell />
      <g className={fx.dock} style={{ ...at(d), "--from-x": "-34px" } as React.CSSProperties}>
        <Antibody x={52} y={58} />
      </g>
    </>
  ),
  // 2 · Binds the cancer cell: it locks onto a target protein (a soft glow where they meet)
  (d) => (
    <>
      <Healthy />
      <CancerCell />
      <circle
        cx={DOCK.x + 8}
        cy={DOCK.y}
        r={9}
        className={cn(fx.pop, fx.box)}
        style={{ fill: "var(--accent)", fillOpacity: 0.18, ...at(d + 0.3) }}
      />
      <g className={fx.dock} style={{ ...at(d), "--from-x": "-18px" } as React.CSSProperties}>
        <Antibody x={DOCK.x} y={DOCK.y} />
      </g>
    </>
  ),
  // 3 · Delivers the payload inside: the membrane folds round it and draws it in
  (d) => (
    <>
      <Healthy />
      <CancerCell />
      <circle
        cx={CANCER.x - 8}
        cy={CANCER.y}
        r={11}
        fill="none"
        strokeWidth={1.2}
        strokeDasharray="2 2"
        className={cn(fx.pop, fx.box)}
        style={{ stroke: "var(--accent)", ...at(d + 0.4) }}
      />
      <g className={fx.dock} style={{ ...at(d), "--from-x": "-26px" } as React.CSSProperties}>
        <Antibody x={CANCER.x - 4} y={CANCER.y} />
      </g>
    </>
  ),
  // 4 · Spares most healthy tissue: the payload bursts inside, the cancer cell fades, healthy cells stay
  (d) => (
    <>
      <Healthy />
      <CancerCell dim d={d + 0.5} />
      {[0, 60, 120, 180, 240, 300].map((deg) => {
        const tx = Math.cos((deg * Math.PI) / 180) * 14;
        const ty = Math.sin((deg * Math.PI) / 180) * 14;
        return (
          <circle
            key={deg}
            cx={CANCER.x}
            cy={CANCER.y}
            r={2.6}
            className={fx.scatter}
            style={
              {
                fill: "var(--gold)",
                ...at(d),
                "--tx": `${tx.toFixed(1)}px`,
                "--ty": `${ty.toFixed(1)}px`,
                "--to": "0.5",
              } as React.CSSProperties
            }
          />
        );
      })}
    </>
  ),
];

/**
 * #adcs lead: "How an ADC works". Four frames in a strip (2 × 2 on phones) that play in turn when
 * the strip comes into view: the antibody with its payload seeks the target protein, binds the
 * cancer cell, is drawn inside, and the payload destroys the cell while the healthy cells stay
 * intact. "Replay" plays it again. At rest (reduced motion) all four frames show their final
 * state. The drawings are aria-hidden; an ordered list carries the four steps.
 */
export function AdcMechanism() {
  const a = adcMechanism;
  const [run, setRun] = React.useState(0);

  return (
    <figure className={cn(diagramCard, "space-y-4")}>
      <div className="flex items-center justify-between gap-3">
        <p className={diagramHeading}>{a.title}</p>
        <button
          type="button"
          onClick={() => setRun((r) => r + 1)}
          className={cn(
            "inline-flex min-h-10 items-center gap-2 rounded-pill bg-surface px-3.5 text-[13px] font-semibold text-ink ring-1 ring-line hover:text-accent motion-reduce:hidden",
            focusRing,
          )}
        >
          <RotateCcw className="size-4" strokeWidth={1.75} aria-hidden="true" />
          {a.replay}
        </button>
      </div>

      <InView key={run} className={fx.stage} threshold={0.3}>
        <ol aria-hidden="true" className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {frames.map((frame, i) => (
            <li key={a.beats[i]} className="flex flex-col">
              <div className="relative overflow-hidden rounded-lg bg-surface ring-1 ring-line in-data-[tone=alt]:bg-surface-alt">
                <svg viewBox="0 0 160 120" className="block aspect-[4/3] w-full">
                  {frame(beatAt(i))}
                </svg>
                {i === 0 ? (
                  <>
                    <span className="absolute top-1.5 left-1.5 rounded-pill bg-surface/90 px-1.5 text-[10px] font-semibold text-ink">
                      {a.antibody}
                    </span>
                    <span className="absolute bottom-1.5 left-1.5 rounded-pill bg-surface/90 px-1.5 text-[10px] font-semibold text-ink">
                      {a.payload}
                    </span>
                  </>
                ) : null}
              </div>
              <p
                className={cn("mt-2 flex gap-2 text-[13px] leading-snug font-semibold text-ink", fx.fade)}
                style={at(beatAt(i))}
              >
                <span
                  data-n={i + 1}
                  className="grid size-5 shrink-0 place-items-center rounded-full bg-(--sec-accent-soft) text-[11px] text-(--sec-accent) before:content-[attr(data-n)]"
                />
                {a.beats[i]}
              </p>
            </li>
          ))}
        </ol>
      </InView>

      <figcaption className="sr-only">
        {a.title}
        <ol>
          {a.steps.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ol>
      </figcaption>
    </figure>
  );
}
