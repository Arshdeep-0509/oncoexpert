import type * as React from "react";
import { estrogenFactors } from "@/content/pages/breast-cancer-faq";
import { cn } from "@/lib/utils";
import { InView } from "@/components/ui/InView";
import { AppointmentButton } from "@/components/shared/AppointmentButton";
import { at, diagramCard, diagramHeading, fx } from "@/components/pages/breast-cancer-faq/diagram-fx";

/** Where each dial's needle comes to rest (decorative: no scale, no figures). */
const RESTS = ["-35deg", "20deg", "-5deg"];

/** A small dial whose needle swings in and settles. No ticks or numbers, by design. */
function Dial({ i }: { i: number }) {
  return (
    <svg viewBox="0 0 48 30" aria-hidden="true" className="h-[30px] w-12 shrink-0">
      <path
        d="M6 26 A18 18 0 0 1 42 26"
        fill="none"
        strokeWidth={4}
        strokeLinecap="round"
        style={{ stroke: "var(--accent-soft)" }}
      />
      <g
        className={fx.settle}
        style={
          {
            transformBox: "view-box",
            transformOrigin: "24px 26px",
            ...at(0.3 + i * 0.6),
            "--from": "-80deg",
            "--rest": RESTS[i],
          } as React.CSSProperties
        }
      >
        <path d="M24 26 L24 11" strokeWidth={2} strokeLinecap="round" style={{ stroke: "var(--accent)" }} />
      </g>
      <circle cx="24" cy="26" r="2.6" style={{ fill: "var(--ink)" }} />
    </svg>
  );
}

/* Two deliberately different, illustrative shapes (no axes, no scale). */
const WAVES = [
  "M4 40 C20 40 26 30 40 30 S62 34 76 26 S96 22 116 20",
  "M4 40 C16 38 24 18 40 20 S58 30 72 14 S98 10 116 8",
];

/**
 * Q11 "What changes the risk": three dials that settle in turn (alone or with progestogen,
 * duration, history), then two profile cards whose shapes differ on purpose: "Not identical risk
 * profiles". No numbers anywhere: the answer has none. The labels are real text; the shapes are
 * flagged illustrative for screen readers. Ends with the booking button.
 */
export function EstrogenFactors() {
  const e = estrogenFactors;
  return (
    <div className="space-y-5">
      <InView className={cn(fx.stage, diagramCard, "space-y-6")} threshold={0.3}>
        <div>
          <p className={diagramHeading}>{e.dialsTitle}</p>
          <ul className="mt-3 space-y-2">
            {e.dials.map((d, i) => (
              <li
                key={d}
                className={cn(
                  "flex min-h-14 items-center gap-3 rounded-lg bg-surface p-3 text-sm leading-snug font-semibold text-ink ring-1 ring-line in-data-[tone=alt]:bg-surface-alt",
                  fx.rise,
                )}
                style={at(0.1 + i * 0.6)}
              >
                <Dial i={i} />
                {d}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <ul className="grid grid-cols-2 gap-2.5">
            {e.profiles.map((p, i) => (
              <li
                key={p}
                className={cn("rounded-lg bg-surface p-3 ring-1 ring-line in-data-[tone=alt]:bg-surface-alt", fx.rise)}
                style={at(2 + i * 0.15)}
              >
                <svg viewBox="0 0 120 48" aria-hidden="true" className="h-12 w-full">
                  <path
                    d={WAVES[i]}
                    fill="none"
                    strokeWidth={2.5}
                    strokeLinecap="round"
                    pathLength={1}
                    className={fx.draw}
                    style={{ stroke: i === 0 ? "var(--accent)" : "var(--ink)", ...at(2.3 + i * 0.2, 1.1) }}
                  />
                </svg>
                <p className="mt-2 text-[13px] leading-snug font-semibold text-ink">{p}</p>
              </li>
            ))}
          </ul>
          <p className={cn("mt-3 text-center text-sm font-semibold text-accent", fx.fade)} style={at(3.2)}>
            {e.caption}
          </p>
          <p className="sr-only">{e.illustrative}</p>
        </div>
      </InView>

      <AppointmentButton label={e.cta.label} cta={e.cta.cta} arrow fullWidthOnMobile />
    </div>
  );
}
