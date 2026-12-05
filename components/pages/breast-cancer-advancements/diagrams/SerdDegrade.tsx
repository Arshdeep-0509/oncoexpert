import type * as React from "react";
import { serdDegrade } from "@/content/pages/breast-cancer-advancements";
import { cn } from "@/lib/utils";
import { InView } from "@/components/ui/InView";
import { at, diagramCard, fx } from "@/components/shared/diagram-fx/diagram-fx";
import { LOCK_PARTS } from "@/components/pages/breast-cancer-advancements/diagrams/ReceptorLock";

/* On a 220 × 110 box: the mutated receptor in the membrane; the SERD comes in from the left. */
const RECEPTOR = { x: 128, y: 62 };
const BIND_AT = 0.3;
const DEGRADE_AT = 1.7;

/** Where each part of the receptor drifts as it is degraded. */
const SCATTER: Record<keyof (typeof LOCK_PARTS)["mutated"], [number, number]> = {
  shackleL: [-16, -18],
  shackleR: [18, -16],
  bodyL: [-20, 14],
  bodyR: [22, 12],
};

/** The oral SERD: a small hexagonal molecule. */
const HEX = "M0 -9 L8 -4.5 L8 4.5 L0 9 L-8 4.5 L-8 -4.5 Z";

/**
 * #oral-serds diagram 2: "Bind and degrade". The mutated receptor from the lead diagram; an oral
 * SERD glides in and binds it ("Binds"), then the receptor breaks into four fragments that drift
 * apart and fade ("Degrades"). Reduced motion shows the end: the fragments faded. The drawing is
 * aria-hidden; an ordered list carries the two steps.
 */
export function SerdDegrade() {
  const s = serdDegrade;
  const parts = LOCK_PARTS.mutated;
  return (
    <figure className={diagramCard}>
      <InView className={fx.stage} threshold={0.4}>
        <div aria-hidden="true">
          <svg viewBox="0 0 220 110" className="block aspect-[2/1] w-full">
            <path
              d="M0 76 Q110 64 220 76 L220 110 L0 110 Z"
              strokeWidth={1.2}
              style={{ fill: "var(--sec-accent-soft)", fillOpacity: 0.55, stroke: "var(--line)" }}
            />
            {/* The receptor, in four parts that scatter */}
            <g
              transform={`translate(${RECEPTOR.x} ${RECEPTOR.y})`}
              strokeWidth={2}
              strokeLinejoin="round"
              strokeLinecap="round"
            >
              {(Object.keys(parts) as (keyof typeof parts)[]).map((k) => {
                const [tx, ty] = SCATTER[k];
                const isShackle = k.startsWith("shackle");
                return (
                  <path
                    key={k}
                    d={parts[k]}
                    className={fx.scatter}
                    style={
                      {
                        fill: isShackle ? "none" : "var(--sec-accent-soft)",
                        stroke: "var(--sec-accent)",
                        ...at(DEGRADE_AT + (isShackle ? 0 : 0.1)),
                        "--tx": `${tx}px`,
                        "--ty": `${ty}px`,
                        "--to": "0.14",
                      } as React.CSSProperties
                    }
                  />
                );
              })}
            </g>
            {/* The SERD: glides in, binds, then fades with the receptor */}
            <g transform={`translate(${RECEPTOR.x - 24} ${RECEPTOR.y + 2})`}>
              <g className={fx.dock} style={{ ...at(BIND_AT), "--from-x": "-70px" } as React.CSSProperties}>
                <g className={fx.dim} style={{ ...at(DEGRADE_AT + 0.2), "--to": "0.35" } as React.CSSProperties}>
                  <path d={HEX} strokeWidth={1.6} style={{ fill: "var(--surface)", stroke: "var(--ink)" }} />
                  <circle r={2.6} style={{ fill: "var(--ink)" }} />
                </g>
              </g>
            </g>
          </svg>

          {/* Binds → Degrades */}
          <div className="mt-3 flex items-center justify-center gap-3 text-sm font-semibold">
            <span
              className={cn("rounded-pill bg-surface px-3 py-1 text-ink ring-1 ring-line", fx.fade)}
              style={at(BIND_AT + 0.9)}
            >
              {s.captions[0]}
            </span>
            <span className={cn("h-px w-8 origin-left bg-(--sec-accent)", fx.growX)} style={at(BIND_AT + 1.2)} />
            <span
              className={cn("rounded-pill bg-(--sec-accent) px-3 py-1 text-white", fx.fade)}
              style={at(DEGRADE_AT + 0.6)}
            >
              {s.captions[1]}
            </span>
          </div>
          <p className="mt-3 flex justify-center gap-4 text-[11px] text-muted">
            <span>{s.molecule}</span>
            <span aria-hidden="true">·</span>
            <span>{s.receptor}</span>
          </p>
        </div>
      </InView>

      <figcaption className="sr-only">
        <ol>
          {s.steps.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ol>
      </figcaption>
    </figure>
  );
}
