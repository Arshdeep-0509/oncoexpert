import { Flag } from "lucide-react";
import { ctdnaTimeline } from "@/content/pages/breast-cancer-advancements";
import { cn } from "@/lib/utils";
import { InView } from "@/components/ui/InView";
import { at, diagramCard, diagramHeading, fx } from "@/components/shared/diagram-fx/diagram-fx";

/** Where each row's flag sits along its line (no time scale: just early vs much later). */
const FLAG_AT = [22, 82];

/**
 * #ctdna-liquid-biopsy diagram 2: "Earlier warning". Two parallel lines: the ctDNA blood test shows
 * its signal flag early, the scan much later; a bracket between them reads "months or years earlier".
 * No ticks or dates. The drawing is aria-hidden; a list says the same.
 */
export function CtdnaTimeline() {
  const t = ctdnaTimeline;
  return (
    <figure className={diagramCard}>
      <InView className={fx.stage} threshold={0.5}>
        <p className={diagramHeading}>{t.title}</p>
        <div aria-hidden="true" className="mt-4 grid grid-cols-[auto_minmax(0,1fr)] items-center gap-x-4 gap-y-0">
          {t.rows.map((row, i) => (
            <div key={row} className="contents">
              <span className="text-xs font-semibold text-ink">{row}</span>
              <div className="relative h-10">
                <span className="absolute inset-x-0 top-1/2 h-0.5 -translate-y-1/2 rounded-full bg-line" />
                <span
                  className={cn(
                    "absolute top-1/2 grid size-8 -translate-1/2 place-items-center rounded-full shadow-soft-sm",
                    i === 0 ? "bg-(--sec-accent) text-white" : "bg-surface text-muted ring-1 ring-line",
                    fx.pop,
                  )}
                  style={{ left: `${FLAG_AT[i]}%`, ...at(0.3 + i * 0.9) }}
                >
                  <Flag className="size-4" strokeWidth={1.75} />
                </span>
              </div>
              {i === 0 ? (
                <>
                  <span />
                  {/* The gap between the two signals */}
                  <div className="relative h-9">
                    <span
                      className={cn(
                        "absolute top-1 h-2 rounded-b-md border-x-2 border-b-2 border-(--sec-accent)",
                        fx.growX,
                      )}
                      style={{ left: `${FLAG_AT[0]}%`, right: `${100 - FLAG_AT[1]!}%`, ...at(1.6) }}
                    />
                    <span
                      className={cn(
                        "absolute top-4 -translate-x-1/2 text-[12px] font-semibold whitespace-nowrap text-(--sec-accent)",
                        fx.fade,
                      )}
                      style={{ left: `${(FLAG_AT[0]! + FLAG_AT[1]!) / 2}%`, ...at(2.1) }}
                    >
                      {t.gap}
                    </span>
                  </div>
                </>
              ) : null}
            </div>
          ))}
        </div>
      </InView>

      <figcaption className="sr-only">
        <ol>
          {t.steps.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ol>
      </figcaption>
    </figure>
  );
}
