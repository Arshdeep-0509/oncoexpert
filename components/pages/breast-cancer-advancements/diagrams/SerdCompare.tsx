import type * as React from "react";
import { Hospital, Pill, Syringe } from "lucide-react";
import { serdCompare } from "@/content/pages/breast-cancer-advancements";
import { cn } from "@/lib/utils";
import { InView } from "@/components/ui/InView";
import { at, diagramHeading, fx } from "@/components/shared/diagram-fx/diagram-fx";

const card =
  "flex flex-col gap-3 rounded-xl border border-line bg-surface p-5 shadow-soft-sm in-data-[tone=alt]:bg-surface md:p-6";
const drug =
  "self-start rounded-[0.5em] bg-(--sec-accent-soft) px-2.5 py-1 text-sm font-semibold text-ink ring-1 ring-(--sec-accent)/20";

/** Six months, one mark in each (one injection a month). */
function MonthlyCalendar({ label }: { label: string }) {
  return (
    <div role="img" aria-label={label} className="grid grid-cols-6 gap-1.5">
      {Array.from({ length: 6 }, (_, i) => (
        <span key={i} className="grid aspect-square place-items-center rounded-md bg-surface-alt ring-1 ring-line">
          <span className={cn("size-2 rounded-full bg-muted", fx.pop)} style={at(0.5 + i * 0.12)} />
        </span>
      ))}
    </div>
  );
}

/** Four weeks of days, a small dot on every one (one pill a day). */
function DailyCalendar({ label }: { label: string }) {
  return (
    <div role="img" aria-label={label} className={cn("grid grid-cols-7 gap-1", fx.fade)} style={at(0.8)}>
      {Array.from({ length: 28 }, (_, i) => (
        <span key={i} className="grid aspect-square place-items-center rounded-[4px] bg-(--sec-accent-soft)/60">
          <span className="size-1.5 rounded-full bg-(--sec-accent)" />
        </span>
      ))}
    </div>
  );
}

/**
 * #oral-serds diagram 1: "Then vs now". Two cards that slide in from opposite sides: previously,
 * fulvestrant as monthly intramuscular injections (one mark a month); now, elacestrant (Orserdu) and
 * the emerging agents as a daily pill (a dot every day). A third, muted card: rather than switching
 * immediately to IV chemotherapy. Words are real text; the calendars are labelled images.
 */
export function SerdCompare() {
  const s = serdCompare;
  return (
    <InView className={cn(fx.stage, "space-y-3")} threshold={0.3}>
      <div className="grid gap-3 md:grid-cols-2">
        <div className={cn(card, fx.dock)} style={{ ...at(0.1), "--from-x": "-36px" } as React.CSSProperties}>
          <div className="flex items-center justify-between gap-2">
            <p className={diagramHeading}>{s.before.title}</p>
            <Syringe className="size-5 text-muted" strokeWidth={1.75} aria-hidden="true" />
          </div>
          <p className={drug}>{s.before.drug}</p>
          <p className="text-sm text-text">{s.before.route}</p>
          <MonthlyCalendar label={s.calendar.monthly} />
        </div>

        <div className={cn(card, fx.dock)} style={{ ...at(0.3), "--from-x": "36px" } as React.CSSProperties}>
          <div className="flex items-center justify-between gap-2">
            <p className={cn(diagramHeading, "text-(--sec-accent)")}>{s.after.title}</p>
            <Pill className="size-5 text-(--sec-accent)" strokeWidth={1.75} aria-hidden="true" />
          </div>
          <p className={drug}>{s.after.drug}</p>
          <p className="text-[13px] text-muted">{s.after.emerging}</p>
          <p className="text-sm font-semibold text-text">{s.after.route}</p>
          <DailyCalendar label={s.calendar.daily} />
        </div>
      </div>

      <p
        className={cn(
          "flex items-center gap-3 rounded-lg bg-surface-alt/70 px-4 py-3 text-sm text-muted ring-1 ring-line",
          fx.rise,
        )}
        style={at(1.2)}
      >
        <Hospital className="size-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
        {s.instead}
      </p>
    </InView>
  );
}
