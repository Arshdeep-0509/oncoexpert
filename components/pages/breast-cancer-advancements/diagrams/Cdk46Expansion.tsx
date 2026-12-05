import type * as React from "react";
import { ArrowDown } from "lucide-react";
import { cdk46Expansion } from "@/content/pages/breast-cancer-advancements";
import { cn } from "@/lib/utils";
import { InView } from "@/components/ui/InView";
import { at, diagramCard, diagramHeading, fx } from "@/components/shared/diagram-fx/diagram-fx";
import { motion } from "@/components/pages/breast-cancer-advancements/diagrams/diagram-motion";

const GROW_AT = 1.2;

/**
 * #cdk46-early-stage diagram 2: "Moving earlier". A disease-stage track (Early-stage → Surgery →
 * Metastatic). A band first covers only the metastatic end ("long established in metastatic care"),
 * then grows left to cover "after surgery (adjuvant)" for high-risk, early-stage HR+/HER2-, ending on
 * "Lower recurrence rates". No numbers: the brief gives none. The drawing is aria-hidden; a list
 * says the same.
 */
export function Cdk46Expansion() {
  const c = cdk46Expansion;
  return (
    <figure className={diagramCard}>
      <InView className={fx.stage} threshold={0.5}>
        <p className={diagramHeading}>{c.title}</p>
        <div aria-hidden="true" className="mt-4">
          {/* Labels over the band: first the metastatic end, then the adjuvant zone */}
          <div className="relative h-16 text-[12px] leading-tight">
            <span className={cn("absolute top-0 right-0 max-w-[60%] text-right text-muted", fx.fade)} style={at(0.3)}>
              {c.established}
            </span>
            <span
              className={cn("absolute bottom-1 left-[44%] max-w-[56%] font-semibold text-(--sec-accent)", fx.fade)}
              style={at(GROW_AT + 1)}
            >
              {c.adjuvant}
            </span>
          </div>

          {/* The track, its stops and the band */}
          <div className="relative h-3">
            <span className="absolute inset-x-0 top-1/2 h-0.5 -translate-y-1/2 rounded-full bg-line" />
            <span
              className={cn(
                "absolute inset-y-0 right-0 w-[56%] rounded-pill bg-(--sec-accent) opacity-80",
                motion.growLeft,
              )}
              style={{ ...at(GROW_AT), "--from-scale": "0.42" } as React.CSSProperties}
            />
            {[0, 50, 100].map((x) => (
              <span
                key={x}
                className="absolute top-1/2 size-3.5 -translate-1/2 rounded-full bg-surface ring-2 ring-ink"
                style={{ left: `${x}%` }}
              />
            ))}
          </div>
          <div className="mt-2.5 flex justify-between text-xs font-semibold text-ink">
            {c.stops.map((s) => (
              <span key={s}>{s}</span>
            ))}
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
            <span className={cn("text-[12px] text-muted", fx.fade)} style={at(GROW_AT + 1.2)}>
              {c.who}
            </span>
            <span
              className={cn(
                "inline-flex items-center gap-1.5 rounded-pill bg-(--sec-accent-soft) px-3 py-1.5 text-[13px] font-semibold text-(--sec-accent)",
                fx.rise,
              )}
              style={at(GROW_AT + 1.6)}
            >
              <ArrowDown className="size-4" strokeWidth={1.75} />
              {c.outcome}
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
