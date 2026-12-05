import type * as React from "react";
import { Scissors } from "lucide-react";
import { deEscalation } from "@/content/pages/breast-cancer-advancements";
import { cn } from "@/lib/utils";
import { InView } from "@/components/ui/InView";
import { at, diagramCard, diagramHeading, fx } from "@/components/shared/diagram-fx/diagram-fx";
import { motion } from "@/components/pages/breast-cancer-advancements/diagrams/diagram-motion";

const panel = "rounded-lg bg-surface p-4 ring-1 ring-line in-data-[tone=alt]:bg-surface";

/** A cluster of nine lymph nodes; `removed` of them shown as taken out (dashed, faint). */
function NodeCluster({ removed, d }: { removed: number; d: number }) {
  const nodes = [
    [14, 12],
    [28, 8],
    [42, 14],
    [10, 26],
    [24, 24],
    [38, 28],
    [18, 38],
    [32, 40],
    [46, 36],
  ] as const;
  return (
    <svg viewBox="0 0 56 48" aria-hidden="true" className="h-12 w-14">
      {nodes.map(([x, y], i) => {
        const out = i < removed;
        return (
          <circle
            key={`${x}-${y}`}
            cx={x}
            cy={y}
            r={5}
            strokeWidth={1.2}
            strokeDasharray={out ? "2 2" : undefined}
            className={cn(fx.pop, fx.box)}
            style={{
              fill: out ? "transparent" : "var(--sec-accent)",
              fillOpacity: out ? 0 : 0.75,
              stroke: out ? "var(--muted)" : "var(--sec-accent)",
              ...at(d + i * 0.05),
            }}
          />
        );
      })}
    </svg>
  );
}

const P1 = 0.2;
const P2 = 1.6;
const P3 = 2.8;

/**
 * #less-invasive-surgery-radiation: "Doing less, safely", three panels in sequence. 1: a tumour
 * shrinks to nothing before the surgery marker (neoadjuvant therapy). 2: a lymph-node cluster,
 * before (most taken out) and now (only a few), lower lymphedema risk. 3: a long radiation-schedule
 * bar shrinks into a short hypofractionated one, then a dashed bar: omitted in select low-risk, older
 * patients. Bars are illustrative, unnumbered. Labels are text; a list says the rest.
 */
export function DeEscalation() {
  const e = deEscalation;
  return (
    <figure className={diagramCard}>
      <InView className={cn(fx.stage, "space-y-3")} threshold={0.3}>
        <p className={diagramHeading}>{e.title}</p>

        {/* 1 · Neoadjuvant therapy */}
        <div className={cn(panel, fx.rise)} style={at(P1)}>
          <p className="text-[13px] font-semibold text-ink">{e.panels[0]}</p>
          <div aria-hidden="true" className="mt-3 flex items-center gap-3">
            <svg viewBox="0 0 40 40" className="size-10 shrink-0">
              <circle
                cx="20"
                cy="20"
                r="15"
                fill="none"
                strokeWidth={1.2}
                strokeDasharray="2.5 2.5"
                style={{ stroke: "var(--muted)" }}
              />
              <circle
                cx="20"
                cy="20"
                r="15"
                className={fx.shrink}
                style={
                  {
                    fill: "var(--sec-accent)",
                    fillOpacity: 0.8,
                    ...at(P1 + 0.4),
                    "--to": "0.04",
                  } as React.CSSProperties
                }
              />
            </svg>
            <span
              className={cn("h-0.5 flex-1 origin-left rounded-full bg-(--sec-accent)", fx.growX)}
              style={at(P1 + 0.6)}
            />
            <span className="inline-flex shrink-0 items-center gap-1.5 rounded-pill bg-ink px-2.5 py-1 text-[11px] font-semibold text-white">
              <Scissors className="size-3.5" strokeWidth={1.75} />
              {e.surgery}
            </span>
          </div>
        </div>

        {/* 2 · Fewer full axillary dissections */}
        <div className={cn(panel, fx.rise)} style={at(P2)}>
          <p className="text-[13px] font-semibold text-ink">{e.panels[1]}</p>
          <div aria-hidden="true" className="mt-3 grid grid-cols-2 gap-3">
            <div className="flex items-center gap-2">
              <NodeCluster removed={7} d={P2 + 0.3} />
              <span className="text-xs text-muted">{e.before}</span>
            </div>
            <div className="flex items-center gap-2">
              <NodeCluster removed={2} d={P2 + 0.7} />
              <span className="text-xs font-semibold text-(--sec-accent)">{e.now}</span>
            </div>
          </div>
          <p className={cn("mt-2 text-[12px] font-semibold text-(--sec-accent)", fx.fade)} style={at(P2 + 1.1)}>
            {e.lymphedema}
          </p>
        </div>

        {/* 3 · Radiation schedules */}
        <div className={cn(panel, fx.rise)} style={at(P3)}>
          <p className="text-[13px] font-semibold text-ink">{e.panels[2]}</p>
          <div className="mt-3 space-y-2.5">
            {/* A week strip behind the bar (illustrative; no numbers) */}
            <div className="relative h-6 rounded-md bg-[repeating-linear-gradient(90deg,var(--line)_0_1px,transparent_1px_14.28%)]">
              <span
                aria-hidden="true"
                className={cn("absolute inset-y-1 left-0 w-full rounded-sm bg-(--sec-accent)", motion.shrinkX)}
                style={{ ...at(P3 + 0.5), "--to": "0.32" } as React.CSSProperties}
              />
            </div>
            <div className="flex flex-wrap justify-between gap-x-3 text-[11px] leading-snug">
              <span className="text-muted">{e.schedules.long}</span>
              <span className="font-semibold text-(--sec-accent)">{e.schedules.short}</span>
            </div>
            <div
              className={cn(
                "grid min-h-8 place-items-center rounded-md border-2 border-dashed border-line px-2 text-center text-[11px] leading-snug text-muted",
                fx.fade,
              )}
              style={at(P3 + 1.9)}
            >
              {e.schedules.omitted}
            </div>
          </div>
        </div>
      </InView>

      <figcaption className="sr-only">
        <ol>
          {e.steps.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ol>
      </figcaption>
    </figure>
  );
}
