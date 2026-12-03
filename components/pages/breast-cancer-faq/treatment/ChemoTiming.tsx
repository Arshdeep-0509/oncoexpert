import type * as React from "react";
import { Pill, Scissors, ShieldCheck } from "lucide-react";
import { chemoTiming } from "@/content/pages/breast-cancer-faq";
import { cn } from "@/lib/utils";
import { InView } from "@/components/ui/InView";
import { at, diagramCard, diagramHeading, fx } from "@/components/pages/breast-cancer-faq/diagram-fx";

type MarkerKey = (typeof chemoTiming.markers)[number]["key"];

const disc = "relative z-10 grid size-14 shrink-0 place-items-center rounded-full ring-1";

/** Before surgery: the tumour (rose) shrinks inside the dashed outline of its first size. */
function Shrink() {
  return (
    <svg viewBox="0 0 56 56" aria-hidden="true" className="size-14">
      <circle
        cx="28"
        cy="28"
        r="15"
        fill="none"
        strokeWidth={1.25}
        strokeDasharray="2.5 2.5"
        style={{ stroke: "var(--accent)", strokeOpacity: 0.5 }}
      />
      <circle
        cx="28"
        cy="28"
        r="15"
        className={fx.shrink}
        style={{ fill: "var(--accent)", fillOpacity: 0.8, ...at(0.6), ["--to" as string]: 0.5 }}
      />
    </svg>
  );
}

/** Advanced cancer: a gauge whose needle swings in and settles low ("control"). */
function Gauge() {
  return (
    <svg viewBox="0 0 56 56" aria-hidden="true" className="size-14">
      <path
        d="M12 36 A16 16 0 0 1 44 36"
        fill="none"
        strokeWidth={4}
        strokeLinecap="round"
        style={{ stroke: "var(--accent-soft)" }}
      />
      <path
        d="M12 36 A16 16 0 0 1 22 21.2"
        fill="none"
        strokeWidth={4}
        strokeLinecap="round"
        style={{ stroke: "var(--accent)" }}
      />
      <g
        className={fx.settle}
        style={{
          transformBox: "view-box",
          transformOrigin: "28px 36px",
          ...at(2),
          ["--from" as string]: "70deg",
          ["--rest" as string]: "-38deg",
        }}
      >
        <path d="M28 36 L28 22" strokeWidth={2} strokeLinecap="round" style={{ stroke: "var(--ink)" }} />
      </g>
      <circle cx="28" cy="36" r="2.5" style={{ fill: "var(--ink)" }} />
    </svg>
  );
}

const visuals: Record<MarkerKey, () => React.ReactNode> = {
  before: () => (
    <span className={cn(disc, "bg-surface ring-line")}>
      <Shrink />
    </span>
  ),
  after: () => (
    <span className={cn(disc, "bg-accent-soft ring-accent/20")}>
      <span className={cn(fx.pop, "grid place-items-center")} style={at(1.4)}>
        <ShieldCheck className="size-6 text-accent" strokeWidth={1.75} aria-hidden="true" />
      </span>
    </span>
  ),
  advanced: () => (
    <span className={cn(disc, "bg-surface ring-line")}>
      <Gauge />
    </span>
  ),
};

/** Intravenous infusion: a drip bag whose drop falls a few times, then rests. */
function DripIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="size-6 overflow-visible">
      <g fill="none" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" style={{ stroke: "currentColor" }}>
        <path d="M8 3h8v7a4 4 0 0 1-8 0z" />
        <path d="M12 14v2" />
      </g>
      <path
        d="M12 18.2c-1 1.4-1 2.6 0 2.6s1-1.2 0-2.6z"
        className={fx.drip}
        style={{ fill: "currentColor", ...at(1) }}
      />
    </svg>
  );
}

/**
 * Q5 "When chemo is used": a timeline with "Surgery" in the middle; before it a tumour shrinks,
 * after it a shield appears, and for advanced cancer a gauge settles. Phones: vertical; from a
 * ~670px card: horizontal. Below, the two ways it is given. All labels are real text.
 */
export function ChemoTiming() {
  const c = chemoTiming;
  const [before, after, advanced] = c.markers;
  const stops = [
    { key: "before", node: visuals.before(), title: before.title, body: before.body, d: 0.1 },
    {
      key: "surgery",
      node: (
        <span className={cn(disc, "bg-ink text-white ring-ink")}>
          <Scissors className="size-6" strokeWidth={1.75} aria-hidden="true" />
        </span>
      ),
      title: c.surgery,
      body: null,
      d: 0.35,
    },
    { key: "after", node: visuals.after(), title: after.title, body: after.body, d: 0.9 },
    { key: "advanced", node: visuals.advanced(), title: advanced.title, body: advanced.body, d: 1.5 },
  ];

  return (
    <InView className={cn(fx.stage, diagramCard, "@container space-y-7")} threshold={0.3}>
      <div>
        <p className={diagramHeading}>{c.title}</p>
        <ol className="relative mt-5 grid gap-5 @2xl:grid-cols-4 @2xl:gap-4">
          {/* The track: vertical on phones, horizontal in a wide card */}
          <span
            aria-hidden="true"
            className={cn(
              "absolute top-7 bottom-7 left-7 w-px bg-line @2xl:top-7 @2xl:right-[12.5%] @2xl:bottom-auto @2xl:left-[12.5%] @2xl:h-px @2xl:w-auto",
              fx.fade,
            )}
          />
          {stops.map((s) => (
            <li
              key={s.key}
              className={cn("relative flex items-center gap-4 @2xl:flex-col @2xl:gap-3 @2xl:text-center", fx.rise)}
              style={at(s.d)}
            >
              {s.node}
              <span className="text-sm leading-snug">
                <span className={cn("block font-semibold", s.key === "surgery" ? "text-ink" : "text-accent")}>
                  {s.title}
                </span>
                {s.body ? <span className="block text-text">{s.body}</span> : null}
              </span>
            </li>
          ))}
        </ol>
      </div>

      <div>
        <p className={diagramHeading}>{c.routesTitle}</p>
        <ul className="mt-3 grid grid-cols-2 gap-2.5">
          {c.routes.map((r, i) => (
            <li
              key={r.key}
              className={cn(
                "flex min-h-16 items-center gap-3 rounded-lg bg-surface p-3 text-sm leading-snug font-semibold text-ink ring-1 ring-line in-data-[tone=alt]:bg-surface-alt",
                fx.rise,
              )}
              style={at(2 + i * 0.12)}
            >
              <span className="grid size-10 shrink-0 place-items-center rounded-full bg-accent-soft text-accent">
                {r.key === "iv" ? <DripIcon /> : <Pill className="size-5" strokeWidth={1.75} aria-hidden="true" />}
              </span>
              {r.label}
            </li>
          ))}
        </ul>
      </div>
    </InView>
  );
}
