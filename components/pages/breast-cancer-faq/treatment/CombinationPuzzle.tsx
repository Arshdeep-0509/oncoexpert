"use client";

import * as React from "react";
import { combinationPuzzle, type PuzzleMode } from "@/content/pages/breast-cancer-faq";
import { cn, focusRing } from "@/lib/utils";
import { InView } from "@/components/ui/InView";
import { at, diagramCard, diagramHeading, fx } from "@/components/pages/breast-cancer-faq/diagram-fx";

/*
 * The four pieces around "Surgery": where each sits in the 3 × 3 grid, where it clicks in from,
 * where its knob points (towards the centre) and where it slides when the puzzle merges.
 */
const SLOTS = [
  {
    area: "col-start-2 row-start-1",
    from: ["0px", "-28px"],
    knob: "-bottom-2 left-1/2 -translate-x-1/2",
    merge: "translate-y-[70%]",
  },
  {
    area: "col-start-3 row-start-2",
    from: ["28px", "0px"],
    knob: "top-1/2 -left-2 -translate-y-1/2",
    merge: "-translate-x-[70%]",
  },
  {
    area: "col-start-2 row-start-3",
    from: ["0px", "28px"],
    knob: "-top-2 left-1/2 -translate-x-1/2",
    merge: "-translate-y-[70%]",
  },
  {
    area: "col-start-1 row-start-2",
    from: ["-28px", "0px"],
    knob: "top-1/2 -right-2 -translate-y-1/2",
    merge: "translate-x-[70%]",
  },
] as const;

const piece =
  "relative flex h-full min-h-[76px] items-center justify-center rounded-lg p-2 text-center text-[12px] leading-tight font-semibold ring-1 md:text-[13px]";
const swap = "transition-[opacity,scale,translate] duration-700 ease-out-expo motion-reduce:transition-none";

/**
 * Q8 "Better together": in early stage, "Surgery" sits at the centre and chemotherapy, radiation,
 * hormone and targeted therapy click in around it (once, in view). "Advanced or metastatic" merges
 * them into one piece, "Systemic treatments: control disease, manage symptoms". Tabs switch the two;
 * every label is real text (the hidden arrangement is inert). Footer: what the cure depends on.
 */
export function CombinationPuzzle() {
  const p = combinationPuzzle;
  const [mode, setMode] = React.useState<PuzzleMode>("early");
  const baseId = React.useId();
  const tabId = (m: PuzzleMode) => `${baseId}-tab-${m}`;
  const advanced = mode === "advanced";

  // The ARIA tabs pattern: only the selected tab is in the tab order; arrow keys, Home and End move
  // the selection (and focus) between the two.
  const onKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    const keys = p.tabs.map((t) => t.key);
    const at = keys.indexOf(mode);
    const next =
      e.key === "ArrowRight"
        ? keys[(at + 1) % keys.length]
        : e.key === "ArrowLeft"
          ? keys[(at - 1 + keys.length) % keys.length]
          : e.key === "Home"
            ? keys[0]
            : e.key === "End"
              ? keys.at(-1)
              : undefined;
    if (!next) return;
    e.preventDefault();
    setMode(next);
    document.getElementById(tabId(next))?.focus();
  };

  return (
    <InView className={cn(fx.stage, diagramCard, "space-y-6")} threshold={0.35}>
      <div role="tablist" aria-label={p.label} className="flex rounded-pill bg-surface p-1 ring-1 ring-line">
        {p.tabs.map((t) => (
          <button
            key={t.key}
            id={tabId(t.key)}
            type="button"
            role="tab"
            aria-selected={mode === t.key}
            aria-controls={`${baseId}-panel`}
            tabIndex={mode === t.key ? 0 : -1}
            onKeyDown={onKeyDown}
            onClick={() => setMode(t.key)}
            className={cn(
              "relative isolate min-h-11 flex-1 rounded-pill px-3 text-[13px] leading-tight font-semibold",
              mode === t.key ? "text-white" : "text-ink hover:text-accent",
              focusRing,
            )}
          >
            <span
              aria-hidden="true"
              className={cn(
                "absolute inset-0 -z-10 rounded-pill bg-accent opacity-0 transition-opacity duration-300",
                mode === t.key && "opacity-100",
              )}
            />
            {t.label}
          </button>
        ))}
      </div>

      <div
        id={`${baseId}-panel`}
        role="tabpanel"
        tabIndex={0}
        aria-labelledby={tabId(mode)}
        className={cn("relative mx-auto grid w-full max-w-[380px] rounded-lg", focusRing)}
      >
        {/* Early stage: the cross of pieces */}
        <ul
          aria-hidden={advanced}
          inert={advanced}
          className="col-start-1 row-start-1 grid grid-cols-[1fr_1.35fr_1fr] grid-rows-3 gap-3"
        >
          <li className={cn("col-start-2 row-start-2", fx.pop)} style={at(0.1)}>
            <span
              className={cn(
                piece,
                swap,
                "bg-accent text-white shadow-soft ring-transparent",
                advanced && "scale-75 opacity-0",
              )}
            >
              {p.center}
            </span>
          </li>
          {p.pieces.map((label, i) => {
            const s = SLOTS[i]!;
            return (
              <li
                key={label}
                className={cn(s.area, fx.dock)}
                style={{ ...at(0.5 + i * 0.22), ["--from-x" as string]: s.from[0], ["--from-y" as string]: s.from[1] }}
              >
                <span
                  className={cn(
                    piece,
                    swap,
                    "bg-surface text-ink ring-line in-data-[tone=alt]:bg-surface-alt",
                    advanced && cn(s.merge, "opacity-0"),
                  )}
                >
                  <span
                    aria-hidden="true"
                    className={cn("absolute size-4 rounded-full bg-inherit ring-1 ring-line", s.knob)}
                  />
                  <span className="relative">{label}</span>
                </span>
              </li>
            );
          })}
        </ul>

        {/* Advanced or metastatic: one merged piece */}
        <div
          aria-hidden={!advanced}
          inert={!advanced}
          className={cn(
            "col-start-1 row-start-1 grid place-items-center",
            swap,
            advanced ? "scale-100 opacity-100 delay-200" : "pointer-events-none scale-90 opacity-0",
          )}
        >
          <div className="w-[86%] rounded-xl bg-accent p-6 text-center text-white shadow-soft">
            <p className="font-display text-xl leading-snug">{p.systemic.title}</p>
            <p className="mt-1.5 text-sm text-white/90">{p.systemic.body}</p>
          </div>
        </div>
      </div>

      <div className={cn("text-center", fx.fade)} style={at(1.6)}>
        <p className={diagramHeading}>{p.factorsLabel}</p>
        <ul className="mt-2.5 flex flex-wrap justify-center gap-2">
          {p.factors.map((f) => (
            <li key={f} className="rounded-pill bg-surface px-3 py-1.5 text-xs font-semibold text-ink ring-1 ring-line">
              {f}
            </li>
          ))}
        </ul>
      </div>
    </InView>
  );
}
