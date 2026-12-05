import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { ctdnaDecision } from "@/content/pages/breast-cancer-advancements";
import { cn } from "@/lib/utils";
import { InView } from "@/components/ui/InView";
import { at, diagramCard, diagramHeading, fx } from "@/components/shared/diagram-fx/diagram-fx";

/* On a 200 × 90 box: a pulse line from the left that forks at x 120 to the two outcomes. */
const PULSE = "M2 45 H34 L40 30 L46 60 L52 22 L58 52 L62 45 H120";
const UP = "M120 45 C140 45 146 16 172 16 H198";
const DOWN = "M120 45 C140 45 146 74 172 74 H198";
const outcome = "inline-flex items-center gap-1.5 rounded-pill px-3 py-1.5 text-[12px] leading-tight font-semibold";

/**
 * #ctdna-liquid-biopsy diagram 3: "Guiding decisions". A "monitor treatment response in real time"
 * pulse line draws in and forks: up to "Needs intensified therapy", down to "Can safely avoid extra
 * chemo". The drawing is aria-hidden; the labels are text and a list says the same.
 */
export function CtdnaDecision() {
  const d = ctdnaDecision;
  return (
    <figure className={diagramCard}>
      <InView className={fx.stage} threshold={0.5}>
        <p className={diagramHeading}>{d.title}</p>
        <div aria-hidden="true" className="mt-3 grid grid-cols-[minmax(0,1fr)_minmax(0,0.85fr)] items-center gap-3">
          <div>
            <svg viewBox="0 0 200 90" className="block aspect-[200/90] w-full overflow-visible">
              <path
                d={PULSE}
                pathLength={1}
                fill="none"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
                className={fx.draw}
                style={{ stroke: "var(--sec-accent)", ...at(0.2, 1.1) }}
              />
              {[UP, DOWN].map((p, i) => (
                <path
                  key={p}
                  d={p}
                  pathLength={1}
                  fill="none"
                  strokeWidth={2}
                  strokeLinecap="round"
                  className={fx.draw}
                  style={{ stroke: i === 0 ? "var(--ink)" : "var(--sec-accent)", ...at(1.3 + i * 0.15, 0.7) }}
                />
              ))}
              <circle
                cx="120"
                cy="45"
                r="4"
                className={cn(fx.pop, fx.box)}
                style={{ fill: "var(--ink)", ...at(1.2) }}
              />
            </svg>
            <p className="mt-1 text-[11px] leading-snug text-muted">{d.monitor}</p>
          </div>
          <div className="flex flex-col gap-10">
            <span className={cn(outcome, "self-start bg-ink text-white", fx.rise)} style={at(1.9)}>
              <ArrowUpRight className="size-4 shrink-0" strokeWidth={1.75} />
              {d.up}
            </span>
            <span
              className={cn(outcome, "self-start bg-(--sec-accent-soft) text-(--sec-accent)", fx.rise)}
              style={at(2.05)}
            >
              <ArrowDownRight className="size-4 shrink-0" strokeWidth={1.75} />
              {d.down}
            </span>
          </div>
        </div>
      </InView>

      <figcaption className="sr-only">
        <ol>
          {d.steps.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ol>
      </figcaption>
    </figure>
  );
}
