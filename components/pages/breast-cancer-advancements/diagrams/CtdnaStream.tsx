import type * as React from "react";
import { ctdnaStream } from "@/content/pages/breast-cancer-advancements";
import { cn } from "@/lib/utils";
import { InView } from "@/components/ui/InView";
import { at, diagramCard, diagramHeading, fx } from "@/components/shared/diagram-fx/diagram-fx";
import { motion } from "@/components/pages/breast-cancer-advancements/diagrams/diagram-motion";

/* On a 240 × 120 box: the vessel between y 34 and 82; the tumour on its lower wall; the tube right. */
const WALL = { top: 34, bottom: 82 };
const TUMOUR = { x: 62, y: 86 };
/** Red cells, 40 apart so the flow loops seamlessly (it drifts by one spacing, a few times). */
const CELLS = [-10, 30, 70, 110, 150, 190].map((x, i) => ({ x, y: i % 2 ? 50 : 66 }));
/** Where the shed DNA fragments come to rest in the flow. */
const FRAGMENTS = [
  { x: 92, y: 56 },
  { x: 120, y: 66 },
  { x: 146, y: 52 },
];

/** A tiny DNA helix: two crossing strands, centred on (0, 0). */
function Helix({ scale = 1 }: { scale?: number }) {
  return (
    <g
      transform={`scale(${scale})`}
      fill="none"
      strokeWidth={1.4}
      strokeLinecap="round"
      style={{ stroke: "var(--accent)" }}
    >
      <path d="M-7 -3 C-3.5 -3 -3.5 3 0 3 C3.5 3 3.5 -3 7 -3" />
      <path d="M-7 3 C-3.5 3 -3.5 -3 0 -3 C3.5 -3 3.5 3 7 3" />
    </g>
  );
}

const SHED_AT = 0.6;
const TEST_AT = 2;

/**
 * #ctdna-liquid-biopsy diagram 1: "DNA in the bloodstream". Red cells drift along a vessel (a few
 * slow passes, then still); a tumour at the wall sheds tiny rose DNA fragments into the flow; a
 * blood tube fills and a magnifier shows the fragments. The drawing is aria-hidden; a list says the
 * same.
 */
export function CtdnaStream() {
  const c = ctdnaStream;
  return (
    <figure className={diagramCard}>
      <InView className={fx.stage} threshold={0.4}>
        <p className={diagramHeading}>{c.title}</p>
        <div aria-hidden="true" className="mt-3">
          <svg viewBox="0 0 240 120" className="block aspect-[2/1] w-full">
            <defs>
              <clipPath id="btd-vessel">
                <rect x="0" y={WALL.top} width="178" height={WALL.bottom - WALL.top} />
              </clipPath>
            </defs>
            {/* The vessel */}
            <rect
              x="0"
              y={WALL.top}
              width="178"
              height={WALL.bottom - WALL.top}
              style={{ fill: "var(--accent-soft)", fillOpacity: 0.45 }}
            />
            <path
              d={`M0 ${WALL.top} H178 M0 ${WALL.bottom} H178`}
              strokeWidth={1.6}
              style={{ stroke: "var(--accent)", strokeOpacity: 0.4 }}
            />

            {/* Red cells, drifting along */}
            <g clipPath="url(#btd-vessel)">
              <g className={motion.flow} style={{ ...at(0), "--run": "40px", "--n": "4" } as React.CSSProperties}>
                {CELLS.map((r) => (
                  <ellipse
                    key={r.x}
                    cx={r.x}
                    cy={r.y}
                    rx={9}
                    ry={5.5}
                    style={{ fill: "var(--accent)", fillOpacity: 0.28 }}
                  />
                ))}
              </g>
            </g>

            {/* The tumour at the wall */}
            <path
              d={`M${TUMOUR.x - 18} ${WALL.bottom} C${TUMOUR.x - 16} ${WALL.bottom - 16} ${TUMOUR.x + 16} ${WALL.bottom - 16} ${TUMOUR.x + 18} ${WALL.bottom} Z`}
              strokeWidth={1.4}
              style={{ fill: "var(--petal)", stroke: "var(--accent)" }}
            />

            {/* DNA fragments shed into the flow */}
            {FRAGMENTS.map((f, i) => (
              <g key={f.x} transform={`translate(${f.x} ${f.y})`}>
                <g
                  className={fx.dock}
                  style={
                    {
                      ...at(SHED_AT + i * 0.35),
                      "--from-x": `${TUMOUR.x - f.x}px`,
                      "--from-y": `${WALL.bottom - 8 - f.y}px`,
                    } as React.CSSProperties
                  }
                >
                  <Helix />
                </g>
              </g>
            ))}

            {/* The blood tube, filling */}
            <rect
              x="196"
              y="22"
              width="22"
              height="76"
              rx="9"
              strokeWidth={1.4}
              style={{ fill: "var(--surface)", stroke: "var(--line)" }}
            />
            <rect x="192" y="16" width="30" height="8" rx="3" style={{ fill: "var(--ink)" }} />
            <rect
              x="199"
              y="46"
              width="16"
              height="49"
              rx="6"
              className={fx.growY}
              style={{ fill: "var(--accent)", fillOpacity: 0.55, transformBox: "fill-box", ...at(TEST_AT) }}
            />

            {/* The magnifier on the tube: the fragments it finds */}
            <g className={cn(fx.pop, fx.box)} style={at(TEST_AT + 1)}>
              <circle
                cx="188"
                cy="74"
                r="17"
                strokeWidth={2}
                style={{ fill: "var(--surface)", stroke: "var(--ink)" }}
              />
              <path d="M200 86 L210 96" strokeWidth={3} strokeLinecap="round" style={{ stroke: "var(--ink)" }} />
              <g transform="translate(188 70)">
                <Helix scale={0.9} />
              </g>
              <g transform="translate(188 80)">
                <Helix scale={0.7} />
              </g>
            </g>
          </svg>

          <div className="mt-2 flex justify-between gap-4 text-[11px] leading-snug font-semibold text-ink">
            <span className={cn("max-w-[60%]", fx.fade)} style={at(SHED_AT + 0.6)}>
              {c.shed}
            </span>
            <span className={cn("max-w-[40%] text-right", fx.fade)} style={at(TEST_AT + 1.2)}>
              {c.test}
            </span>
          </div>
        </div>
      </InView>

      <figcaption className="sr-only">
        <ol>
          {c.steps.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ol>
      </figcaption>
    </figure>
  );
}
