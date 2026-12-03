"use client";

import * as React from "react";
import { ArrowRight } from "lucide-react";
import { therapyWheel, type TherapyKey } from "@/content/pages/breast-cancer-faq";
import { cn, focusRing } from "@/lib/utils";
import { InView } from "@/components/ui/InView";
import { at, diagramCard, diagramHeading, fx } from "@/components/pages/breast-cancer-faq/diagram-fx";
import { therapyIcons } from "@/components/pages/breast-cancer-faq/treatment/therapy-icons";
import { WheelRing } from "@/components/pages/breast-cancer-faq/treatment/WheelRing";

type Mode = "combination" | "selected";

/**
 * Q4 "Therapy wheel". md+: the ring (WheelRing) with the deciding factors around it; phones: a
 * vertical list of the six therapy pills and a chip cloud of the factors. On both, the pills select
 * a therapy (its one-line description shows below, with a link to its question where there is one)
 * and the "Combination or selected" switch lights several segments, then just one.
 */
export function TherapyWheel() {
  const w = therapyWheel;
  const [selected, setSelected] = React.useState<TherapyKey | null>(null);
  const [mode, setMode] = React.useState<Mode | null>(null);

  const lit: readonly TherapyKey[] | null = mode ? w.modes[mode].lit : selected ? [selected] : null;
  const isOn = (k: TherapyKey) => (lit ? lit.includes(k) : true);
  const select = (k: TherapyKey) => {
    setMode(null);
    setSelected((s) => (s === k ? null : k));
  };
  const current = w.therapies.find((t) => t.key === selected);

  return (
    <InView className={cn(fx.stage, diagramCard, "space-y-6")} threshold={0.3}>
      <div className="hidden md:block">
        <WheelRing
          therapies={w.therapies}
          factors={w.factors}
          center={w.center}
          isOn={isOn}
          selected={selected}
          onSelect={select}
        />
      </div>

      {/* The pills: the accessible controls (a vertical list on phones) */}
      <ul aria-label={w.a11y.therapies} className="flex flex-col gap-2 md:flex-row md:flex-wrap md:justify-center">
        {w.therapies.map((t, i) => {
          const Icon = therapyIcons[t.key];
          const on = isOn(t.key) && lit !== null;
          return (
            <li key={t.key} className={fx.rise} style={at(0.1 + i * 0.08)}>
              <button
                type="button"
                aria-pressed={selected === t.key}
                onClick={() => select(t.key)}
                className={cn(
                  "relative isolate flex min-h-12 w-full items-center gap-3 rounded-pill bg-surface px-4 text-sm font-semibold ring-1 ring-line md:min-h-10 md:w-auto md:px-3.5 md:text-[13px]",
                  on ? "text-white" : "text-ink",
                  focusRing,
                )}
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute inset-0 -z-10 rounded-pill bg-accent opacity-0 transition-opacity duration-300",
                    on && "opacity-100",
                  )}
                />
                <Icon
                  className={cn("size-[18px] shrink-0", on ? "text-white" : "text-accent")}
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                {t.label}
              </button>
            </li>
          );
        })}
      </ul>

      {/* What the selected therapy does */}
      <div
        aria-live="polite"
        className="min-h-[4.5rem] rounded-lg bg-surface p-4 text-[15px] leading-relaxed ring-1 ring-line"
      >
        {current ? (
          <p>
            <strong className="font-semibold text-ink">{current.label}: </strong>
            <span className="text-text">{current.body}</span>
            {"href" in current ? (
              <a
                href={current.href}
                className="ml-1 inline-flex min-h-8 items-center gap-1 font-semibold whitespace-nowrap text-accent hover:text-accent-hover"
              >
                {w.more}
                <ArrowRight className="size-3.5" strokeWidth={1.75} aria-hidden="true" />
              </a>
            ) : null}
          </p>
        ) : (
          <p className="text-muted">{w.hint}</p>
        )}
      </div>

      {/* Combination or selected */}
      <div role="group" aria-label={w.modes.label} className="flex flex-col items-center gap-2">
        <span className={diagramHeading}>{w.modes.label}</span>
        <div className="inline-flex rounded-pill bg-surface p-1 ring-1 ring-line">
          {(["combination", "selected"] as const).map((m) => (
            <button
              key={m}
              type="button"
              aria-pressed={mode === m}
              onClick={() => {
                setSelected(null);
                setMode((cur) => (cur === m ? null : m));
              }}
              className={cn(
                "relative isolate min-h-10 rounded-pill px-4 text-[13px] font-semibold",
                mode === m ? "text-white" : "text-ink hover:text-accent",
                focusRing,
              )}
            >
              <span
                aria-hidden="true"
                className={cn(
                  "absolute inset-0 -z-10 rounded-pill bg-accent opacity-0 transition-opacity duration-300",
                  mode === m && "opacity-100",
                )}
              />
              {w.modes[m].label}
            </button>
          ))}
        </div>
      </div>

      {/* Phones: the deciding factors as a chip cloud (md+: around the ring) */}
      <div className="md:hidden">
        <p className={diagramHeading}>{w.a11y.factors}</p>
        <ul className="mt-2.5 flex flex-wrap gap-2">
          {w.factors.map((f, i) => (
            <li
              key={f}
              className={cn(
                "rounded-pill bg-surface px-3 py-1.5 text-xs font-semibold text-ink ring-1 ring-line",
                fx.pop,
              )}
              style={at(0.6 + i * 0.07)}
            >
              {f}
            </li>
          ))}
        </ul>
      </div>
      {/* md+: the same factors for screen readers (the ring's tags are aria-hidden) */}
      <div className="hidden md:sr-only md:block">
        <p>{w.a11y.factors}</p>
        <ul>
          {w.factors.map((f) => (
            <li key={f}>{f}</li>
          ))}
        </ul>
      </div>
    </InView>
  );
}
