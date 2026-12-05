import type * as React from "react";
import { Pill, Zap } from "lucide-react";
import { esr1Resistance } from "@/content/pages/breast-cancer-advancements";
import { cn } from "@/lib/utils";
import { InView } from "@/components/ui/InView";
import { RichText } from "@/components/ui/RichText";
import { at, diagramCard, fx } from "@/components/shared/diagram-fx/diagram-fx";
import { ReceptorLock } from "@/components/pages/breast-cancer-advancements/diagrams/ReceptorLock";

/* Both panels draw on a 200 × 130 box: the cell below a curved membrane, the receptor in it. */
const MEMBRANE = "M0 92 Q100 76 200 92 L200 130 L0 130 Z";
const RECEPTOR = { x: 100, y: 80 };
const ESTROGEN = [
  [70, 30],
  [92, 22],
  [118, 34],
  [136, 20],
  [80, 50],
  [128, 52],
] as const;

function Cell() {
  return (
    <path
      d={MEMBRANE}
      strokeWidth={1.2}
      style={{ fill: "var(--sec-accent-soft)", fillOpacity: 0.55, stroke: "var(--line)" }}
    />
  );
}

const panel = "relative overflow-hidden rounded-lg bg-surface ring-1 ring-line in-data-[tone=alt]:bg-surface-alt";
const tag =
  "absolute rounded-pill bg-surface/95 px-2 py-0.5 text-[11px] leading-snug font-semibold shadow-soft-sm ring-1 ring-line";

/**
 * #serds lead: "How resistance develops". Two panels. 1: an aromatase inhibitor lowers the estrogen
 * supply (most of the estrogen fades) and the receptor, drawn as a lock, goes quiet (grey). 2: an
 * ESR1 mutation sparks, the receptor's shape changes, it switches itself on with no estrogen at all,
 * and the growth signal pulses again (three pulses). Badge: the subtype; label: resistant. The
 * drawings are aria-hidden; an ordered list carries the steps.
 */
export function Esr1Resistance() {
  const e = esr1Resistance;
  return (
    <figure className={cn(diagramCard, "space-y-4")}>
      <InView className={cn(fx.stage, "space-y-4")} threshold={0.35}>
        <div aria-hidden="true" className="space-y-4">
          <p>
            <span className="inline-flex min-h-7 items-center rounded-pill bg-(--sec-accent) px-3 text-xs font-semibold text-white">
              {e.badge}
            </span>
          </p>

          <div className="grid gap-3 md:grid-cols-2">
            {/* 1 · Quiet */}
            <div>
              <div className={panel}>
                <svg viewBox="0 0 200 130" className="block aspect-[200/130] w-full">
                  <Cell />
                  {ESTROGEN.map(([x, y], i) => (
                    <circle
                      key={`${x}-${y}`}
                      cx={x}
                      cy={y}
                      r={4}
                      className={i < 4 ? fx.dim : undefined}
                      style={{ fill: "var(--gold)", ...at(0.6 + i * 0.1), "--to": "0" } as React.CSSProperties}
                    />
                  ))}
                  <g transform={`translate(${RECEPTOR.x} ${RECEPTOR.y})`}>
                    <ReceptorLock shape="normal" on={false} />
                  </g>
                </svg>
                <span className={cn(tag, "top-2 left-2 inline-flex items-center gap-1 text-ink")}>
                  <Pill className="size-3.5 text-(--sec-accent)" strokeWidth={1.75} />
                  {e.ai}
                </span>
                <span className={cn(tag, "top-2 right-2 text-ink")}>{e.estrogen}</span>
              </div>
              <p className="mt-2 text-[13px] leading-snug font-semibold text-ink">{e.quiet}</p>
            </div>

            {/* 2 · Mutated: switched on with no estrogen */}
            <div>
              <div className={panel}>
                <svg viewBox="0 0 200 130" className="block aspect-[200/130] w-full">
                  <Cell />
                  {/* The growth signal, pulsing again inside the cell */}
                  {[0, 1].map((i) => (
                    <ellipse
                      key={i}
                      cx={RECEPTOR.x}
                      cy={RECEPTOR.y + 26}
                      rx={16}
                      ry={7}
                      className={cn(fx.halo, fx.box)}
                      style={{ fill: "var(--sec-accent)", ...at(2 + i * 0.6) }}
                    />
                  ))}
                  <ellipse
                    cx={RECEPTOR.x}
                    cy={RECEPTOR.y + 26}
                    rx={8}
                    ry={3.5}
                    className={fx.fade}
                    style={{ fill: "var(--sec-accent)", ...at(1.9) }}
                  />
                  <g transform={`translate(${RECEPTOR.x} ${RECEPTOR.y})`}>
                    <ReceptorLock shape="mutated" on />
                  </g>
                </svg>
                <span
                  className={cn(tag, "top-2 left-2 inline-flex items-center gap-1 text-ink", fx.pop)}
                  style={at(1.5)}
                >
                  <Zap className="size-3.5 text-(--sec-accent)" strokeWidth={1.75} />
                  <RichText text={e.mutation} />
                </span>
              </div>
              <p className="mt-2 text-[13px] leading-snug font-semibold text-ink">
                <RichText text={e.active} />
              </p>
            </div>
          </div>

          <p className={cn("text-center text-sm font-semibold text-(--sec-accent)", fx.fade)} style={at(2.6)}>
            {e.resistant}
          </p>
        </div>
      </InView>

      <figcaption className="sr-only">
        <ol>
          {e.steps.map((s, i) => (
            <li key={i}>
              <RichText text={s} />
            </li>
          ))}
        </ol>
      </figcaption>
    </figure>
  );
}
