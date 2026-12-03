import { ArrowRight } from "lucide-react";
import { earlyDetection } from "@/content/pages/breast-cancer-faq";
import { cn } from "@/lib/utils";
import { InView } from "@/components/ui/InView";
import { AppointmentButton } from "@/components/shared/AppointmentButton";
import { SignIcon } from "@/components/pages/breast-cancer-faq/understanding/SignIcon";
import { at, diagramCard, fx } from "@/components/pages/breast-cancer-faq/diagram-fx";
import "@/components/pages/breast-cancer-faq/diagram-fx.css";

const heading = "text-[11px] font-semibold tracking-[0.14em] text-muted uppercase";

/**
 * Q3 "Signs to watch + earlier is better": four sign cards whose line icons draw in; a detection
 * timeline where a "Treatment options" wedge grows fuller on the early side and a rose marker slides
 * toward "Earlier stage"; a three-step flow; then the booking button. The labels, caption and steps
 * are real text (the drawings are aria-hidden), so they are the text alternative.
 */
export function EarlyDetection() {
  const e = earlyDetection;
  return (
    <div className="space-y-5">
      <div className={cn(diagramCard, "@container space-y-7")}>
        {/* Signs */}
        <InView className={fx.stage} threshold={0.3}>
          <p className={heading}>{e.signsTitle}</p>
          <ul className="mt-3 grid grid-cols-2 gap-2.5">
            {e.signs.map((s, i) => (
              <li
                key={s.key}
                className={cn(
                  "flex min-h-[104px] flex-col items-start gap-2 rounded-lg bg-surface p-3.5 ring-1 shadow-soft-sm ring-line",
                  fx.rise,
                )}
                style={at(i * 0.12)}
              >
                <SignIcon icon={s.key} d={0.25 + i * 0.12} />
                <span className="text-sm leading-snug font-semibold text-ink">{s.label}</span>
              </li>
            ))}
          </ul>
        </InView>

        {/* Detection timeline */}
        <InView className={fx.stage} threshold={0.5}>
          <div aria-hidden="true">
            <p className={heading}>{e.timeline.meter}</p>
            {/* The wedge: tall at the early end, low at the late end */}
            <svg
              viewBox="0 0 300 56"
              preserveAspectRatio="none"
              className={cn("mt-2 block h-14 w-full", fx.growY)}
              style={at(0.2)}
            >
              <defs>
                <linearGradient id="bfu-meter" x1="0" x2="1" y1="0" y2="0">
                  <stop offset="0" style={{ stopColor: "var(--accent)", stopOpacity: 0.85 }} />
                  <stop offset="1" style={{ stopColor: "var(--petal)", stopOpacity: 0.6 }} />
                </linearGradient>
              </defs>
              <path d="M0 4 C120 10 220 34 300 46 L300 56 L0 56 Z" fill="url(#bfu-meter)" />
            </svg>
            {/* The track and the marker */}
            <div className="relative mt-2 h-2 rounded-pill bg-line">
              <div className="absolute inset-0 overflow-visible">
                <div className={cn("absolute inset-0", fx.slide)} style={at(0.5)}>
                  <span className="absolute top-1/2 left-[10%] size-5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent ring-4 shadow-soft ring-surface" />
                </div>
              </div>
            </div>
            <div className="mt-2.5 flex justify-between text-xs font-semibold">
              <span className="text-accent">{e.timeline.early}</span>
              <span className="text-muted">{e.timeline.late}</span>
            </div>
          </div>
          <p className={cn("mt-3 text-sm leading-snug text-ink", fx.fade)} style={at(1.6)}>
            {e.timeline.caption}
          </p>
        </InView>

        {/* What to do */}
        <InView className={fx.stage} threshold={0.5}>
          <p className={heading}>{e.flowTitle}</p>
          <ol className="mt-3 flex flex-col gap-2 @lg:flex-row @lg:items-stretch">
            {e.flow.map((step, i) => (
              <li key={step} className={cn("flex items-center gap-2 @lg:flex-1", fx.rise)} style={at(0.1 + i * 0.18)}>
                <span className="flex min-h-14 flex-1 items-center gap-3 rounded-lg bg-surface p-3 text-sm leading-snug font-semibold text-ink ring-1 ring-line">
                  <span
                    aria-hidden="true"
                    data-n={i + 1}
                    className="grid size-7 shrink-0 place-items-center rounded-full bg-accent-soft text-xs text-accent before:content-[attr(data-n)]"
                  />
                  {step}
                </span>
                {i < e.flow.length - 1 ? (
                  <ArrowRight
                    className="hidden size-4 shrink-0 text-accent/60 @lg:block"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                ) : null}
              </li>
            ))}
          </ol>
        </InView>
      </div>

      <AppointmentButton label={e.cta.label} cta={e.cta.cta} arrow fullWidthOnMobile />
    </div>
  );
}
