import type * as React from "react";
import { checkpointUnlock } from "@/content/pages/breast-cancer-advancements";
import { cn } from "@/lib/utils";
import { InView } from "@/components/ui/InView";
import { at, diagramCard, diagramHeading, fx } from "@/components/shared/diagram-fx/diagram-fx";
import { motion } from "@/components/pages/breast-cancer-advancements/diagrams/diagram-motion";

/* On a 240 × 130 box: the T cell (left), the checkpoint handshake (middle), the cancer cell (right). */
const T = { x: 52, y: 70, r: 24 };
const K = { x: 190, y: 70, r: 26 };
const MID = { x: 118, y: 70 };
const DRUG_AT = 0.6;
const OPEN_AT = 1.6;
const ATTACK_AT = 2.2;

/**
 * #checkpoint-inhibitors-tnbc diagram 1: "Releasing the brake on immunity". A T cell (soft teal)
 * meets a cancer cell; the checkpoint "handshake" between them holds it back, a small padlock.
 * Pembrolizumab (Keytruda) slips in between, the padlock opens, the T cell moves in and attacks,
 * and the cancer cell fades. Plays once in view; reduced motion shows the end. The drawing is
 * aria-hidden; a list says the same.
 */
export function CheckpointUnlock() {
  const c = checkpointUnlock;
  return (
    <figure className={diagramCard}>
      <InView className={fx.stage} threshold={0.4}>
        <p className={diagramHeading}>{c.title}</p>
        <div aria-hidden="true" className="relative mt-3">
          <svg viewBox="0 0 240 130" className="block aspect-[240/130] w-full">
            {/* The cancer cell: fades once attacked */}
            <g className={fx.dim} style={{ ...at(ATTACK_AT + 0.6), "--to": "0.25" } as React.CSSProperties}>
              <circle
                cx={K.x}
                cy={K.y}
                r={K.r}
                strokeWidth={1.4}
                style={{ fill: "var(--accent-soft)", stroke: "var(--accent)", strokeOpacity: 0.7 }}
              />
              <circle cx={K.x + 6} cy={K.y - 4} r={9} style={{ fill: "var(--petal)" }} />
              {/* Its half of the handshake */}
              <rect
                x={MID.x + 2}
                y={MID.y - 4}
                width={K.x - K.r - MID.x - 2}
                height={8}
                rx={4}
                style={{ fill: "var(--accent)" }}
              />
            </g>

            {/* The T cell: moves in once the lock opens */}
            <g className={motion.approach} style={{ ...at(ATTACK_AT), "--tx": "26px" } as React.CSSProperties}>
              <circle
                cx={T.x}
                cy={T.y}
                r={T.r}
                strokeWidth={1.4}
                style={{ fill: "var(--tcell-soft)", stroke: "var(--tcell)" }}
              />
              <circle cx={T.x - 5} cy={T.y - 3} r={8} style={{ fill: "var(--tcell)", fillOpacity: 0.35 }} />
              {/* Its half of the handshake */}
              <rect
                x={T.x + T.r}
                y={MID.y - 4}
                width={MID.x - 2 - T.x - T.r}
                height={8}
                rx={4}
                style={{ fill: "var(--tcell)" }}
              />
            </g>

            {/* The padlock over the handshake: its shackle swings open */}
            <g transform={`translate(${MID.x} ${MID.y - 26})`}>
              <rect x={-9} y={0} width={18} height={14} rx={3} style={{ fill: "var(--ink)" }} />
              <g
                className={fx.settle}
                style={
                  {
                    transformBox: "view-box",
                    transformOrigin: "6px 0px",
                    ...at(OPEN_AT),
                    "--from": "0deg",
                    "--rest": "40deg",
                  } as React.CSSProperties
                }
              >
                <path d="M-6 0 V-5 a6 6 0 0 1 12 0 V0" fill="none" strokeWidth={2.4} style={{ stroke: "var(--ink)" }} />
              </g>
            </g>

            {/* Pembrolizumab: slips down between them */}
            <g
              className={fx.dock}
              style={{ ...at(DRUG_AT), "--from-x": "0px", "--from-y": "-30px" } as React.CSSProperties}
            >
              <path
                d={`M${MID.x} ${MID.y + 2} V${MID.y - 8} M${MID.x} ${MID.y - 8} L${MID.x - 6} ${MID.y - 15} M${MID.x} ${MID.y - 8} L${MID.x + 6} ${MID.y - 15}`}
                fill="none"
                strokeWidth={2.6}
                strokeLinecap="round"
                style={{ stroke: "var(--sec-accent)" }}
              />
            </g>

            {/* The attack: a burst towards the cancer cell */}
            {[-18, 0, 18].map((dy) => (
              <circle
                key={dy}
                cx={T.x + T.r + 30}
                cy={T.y}
                r={3}
                className={fx.scatter}
                style={
                  {
                    fill: "var(--tcell)",
                    ...at(ATTACK_AT + 0.4),
                    "--tx": "52px",
                    "--ty": `${dy}px`,
                    "--to": "0",
                  } as React.CSSProperties
                }
              />
            ))}
          </svg>

          {/* Labels */}
          <span className="absolute bottom-0 left-[22%] -translate-x-1/2 text-[11px] font-semibold text-ink">
            {c.tCell}
          </span>
          <span className="absolute bottom-0 left-[79%] -translate-x-1/2 text-[11px] font-semibold text-ink">
            {c.cancer}
          </span>
          <span className="absolute top-[64%] left-[55%] -translate-x-1/2 text-[10px] text-muted">{c.checkpoint}</span>
          <span
            className={cn(
              "absolute top-0 left-1/2 -translate-x-1/2 rounded-pill bg-(--sec-accent-soft) px-2.5 py-1 text-[11px] font-semibold whitespace-nowrap text-ink ring-1 ring-(--sec-accent)/25",
              fx.fade,
            )}
            style={at(DRUG_AT + 0.4)}
          >
            {c.drug}
          </span>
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
