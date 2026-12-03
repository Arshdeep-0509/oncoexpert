import { HeartHandshake, Syringe } from "lucide-react";
import { chemoComfort } from "@/content/pages/breast-cancer-faq";
import { cn } from "@/lib/utils";
import { InView } from "@/components/ui/InView";
import { at, diagramCard, diagramHeading, fx } from "@/components/pages/breast-cancer-faq/diagram-fx";

const panel = "rounded-lg bg-surface p-4 ring-1 ring-line in-data-[tone=alt]:bg-surface-alt md:p-5";

/**
 * Q6 "During vs. after": two calm panels. During administration, a soft meter whose marker comes
 * to rest low, with the IV / injection note; possible side effects as chips floating in, with an
 * "intensity varies" bar (a wide soft range, not a point). A banner then draws across both:
 * supportive medications and care. Soft rose and sage only, never an alarm red. All text is real
 * text; the meter and bar are aria-hidden pictures of what their labels say.
 */
export function ChemoComfort() {
  const c = chemoComfort;
  return (
    <InView className={cn(fx.stage, diagramCard, "@container space-y-4")} threshold={0.3}>
      <div className="grid gap-4 @xl:grid-cols-2">
        {/* During administration */}
        <section className={cn(panel, fx.rise)} style={at(0.1)}>
          <h4 className={diagramHeading}>{c.during.title}</h4>
          <div aria-hidden="true" className="mt-5">
            <p className="text-xs font-semibold text-ink">{c.during.meter}</p>
            <div className="relative mt-2 h-2.5 rounded-pill bg-linear-to-r from-(--reassure-soft) to-accent-soft">
              <div className={cn("absolute inset-0", fx.slide)} style={at(0.5)}>
                <span className="absolute top-1/2 left-[14%] size-4 -translate-1/2 rounded-full bg-(--reassure) ring-4 ring-surface" />
              </div>
            </div>
            <div className="mt-1.5 flex justify-between text-[11px] text-muted">
              <span>{c.during.low}</span>
              <span>{c.during.high}</span>
            </div>
          </div>
          <p className={cn("mt-4 flex items-center gap-2 text-sm text-text", fx.fade)} style={at(1.4)}>
            <Syringe className="size-4 shrink-0 text-muted" strokeWidth={1.75} aria-hidden="true" />
            {c.during.note}
          </p>
        </section>

        {/* Possible side effects */}
        <section className={cn(panel, fx.rise)} style={at(0.25)}>
          <h4 className={diagramHeading}>{c.after.title}</h4>
          <ul className="mt-4 flex flex-wrap gap-2">
            {c.after.effects.map((e, i) => (
              <li
                key={e}
                className={cn(
                  "rounded-pill bg-accent-soft/60 px-3 py-1.5 text-xs font-semibold text-ink ring-1 ring-accent/10",
                  fx.rise,
                )}
                style={at(0.6 + i * 0.12)}
              >
                {e}
              </li>
            ))}
          </ul>
          <div className="mt-5">
            <p className="text-xs font-semibold text-ink">
              {c.after.intensity}: <span className="font-normal text-muted">{c.after.varies}</span>
            </p>
            <div aria-hidden="true" className="relative mt-2 h-2.5 overflow-hidden rounded-pill bg-line/60">
              <span
                className={cn(
                  "absolute inset-y-0 left-[12%] w-[70%] rounded-pill bg-linear-to-r from-petal/40 via-petal to-petal/40",
                  fx.growX,
                )}
                style={at(1.4)}
              />
            </div>
          </div>
        </section>
      </div>

      {/* The bridge: supportive care across both */}
      <div className="relative">
        <span
          aria-hidden="true"
          className={cn("absolute inset-0 rounded-lg bg-(--reassure-soft)", fx.growX)}
          style={at(1.9)}
        />
        <p
          className={cn("relative flex items-center gap-3 p-4 text-[15px] font-semibold text-(--reassure)", fx.fade)}
          style={at(2.5)}
        >
          <HeartHandshake className="size-5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
          {c.support}
        </p>
      </div>
    </InView>
  );
}
