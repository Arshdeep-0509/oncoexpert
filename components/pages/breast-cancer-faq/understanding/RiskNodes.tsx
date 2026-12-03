"use client";

import * as React from "react";
import type { riskOrbit } from "@/content/pages/breast-cancer-faq";
import { cn, focusRing } from "@/lib/utils";
import { riskIcons } from "@/components/pages/breast-cancer-faq/understanding/risk-icons";
import { riskBulletId, useRiskHighlight } from "@/components/pages/breast-cancer-faq/understanding/RiskHighlight";
import { at, fx } from "@/components/pages/breast-cancer-faq/diagram-fx";

type Factor = (typeof riskOrbit.factors)[number];

/** Node i sits on a circle of radius R (% of the box), starting at the top, clockwise. */
const R = 37;
const pos = (i: number, n: number) => {
  const a = -Math.PI / 2 + (i / n) * Math.PI * 2;
  return { x: 50 + Math.cos(a) * R, y: 50 + Math.sin(a) * R };
};

/** When node i's line starts drawing, and when the node pops in. */
const lineAt = (i: number) => `calc(var(--orbit-at) + ${(i * 0.28).toFixed(2)}s)`;
const nodeAt = (i: number) => `calc(var(--orbit-at) + ${(i * 0.28 + 0.4).toFixed(2)}s)`;

function useNode(i: number, questionId: string) {
  const { shown, pinned, preview, toggle } = useRiskHighlight();
  return {
    on: shown === i,
    props: {
      type: "button" as const,
      "aria-pressed": pinned === i,
      "aria-describedby": riskBulletId(questionId, i),
      onPointerEnter: (e: React.PointerEvent) => e.pointerType === "mouse" && preview(i),
      onPointerLeave: (e: React.PointerEvent) => e.pointerType === "mouse" && preview(null),
      onFocus: () => preview(i),
      onBlur: () => preview(null),
      onClick: () => toggle(i),
    },
  };
}

/** The icon disc; lit: the rose fill fades in over it (opacity) and it grows (scale). */
function Disc({ factor, on, size }: { factor: Factor; on: boolean; size: "md" | "sm" }) {
  const Icon = riskIcons[factor.icon];
  return (
    <span
      className={cn(
        "relative isolate grid shrink-0 place-items-center rounded-full bg-surface ring-1 shadow-soft-sm ring-line transition-transform duration-300 ease-out-expo",
        size === "md" ? "size-12" : "size-11",
        on && "scale-110",
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          "absolute inset-0 -z-10 rounded-full bg-(image:--grad-accent) opacity-0 transition-opacity duration-300",
          on && "opacity-100",
        )}
      />
      <Icon className={cn("size-5", on ? "text-white" : "text-accent")} strokeWidth={1.75} aria-hidden="true" />
    </span>
  );
}

function OrbitNode({ factor, i, n, questionId }: { factor: Factor; i: number; n: number; questionId: string }) {
  const { on, props } = useNode(i, questionId);
  const p = pos(i, n);
  return (
    <li className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `${p.x}%`, top: `${p.y}%` }}>
      <div className={fx.pop} style={at(nodeAt(i))}>
        <button
          {...props}
          className={cn("flex w-24 flex-col items-center gap-1.5 rounded-lg py-1 text-center", focusRing)}
        >
          <Disc factor={factor} on={on} size="md" />
          <span className={cn("text-xs leading-tight font-semibold", on ? "text-accent" : "text-ink")}>
            {factor.label}
          </span>
        </button>
      </div>
    </li>
  );
}

function GridTile({ factor, i, questionId }: { factor: Factor; i: number; questionId: string }) {
  const { on, props } = useNode(i, questionId);
  return (
    <li className={fx.pop} style={at(0.15 + i * 0.12)}>
      <button
        {...props}
        className={cn(
          "relative isolate flex min-h-16 w-full items-center gap-3 rounded-lg bg-surface p-2.5 text-left ring-1 shadow-soft-sm ring-line",
          focusRing,
        )}
      >
        <span
          aria-hidden="true"
          className={cn(
            "absolute inset-0 -z-10 rounded-lg opacity-0 ring-2 ring-accent/50 transition-opacity duration-300",
            on && "opacity-100",
          )}
        />
        <Disc factor={factor} on={on} size="sm" />
        <span className={cn("text-sm leading-tight font-semibold", on ? "text-accent" : "text-ink")}>
          {factor.label}
        </span>
      </button>
    </li>
  );
}

/**
 * Q1, part 2: the six risk factors. From md, icon nodes around a breast-cell glyph, each joined to
 * it by a dashed line that draws in (a mask stroke's dashoffset reveals the dashed line); on phones,
 * a 2 × 3 grid of tiles popping in one after another. Each node is a button paired with its bullet
 * (RiskHighlight) and described by it, so the labels and the bullets are the text alternative.
 */
export function RiskNodes({
  factors,
  label,
  questionId,
}: {
  factors: typeof riskOrbit.factors;
  label: string;
  questionId: string;
}) {
  const n = factors.length;
  // useId's characters are not all safe inside url(#…)
  const maskId = `bfu-line${React.useId().replace(/[^a-zA-Z0-9]/g, "")}`;

  return (
    <div role="group" aria-label={label}>
      {/* Phones: grid */}
      <ul className="grid grid-cols-2 gap-2.5 md:hidden">
        {factors.map((f, i) => (
          <GridTile key={f.key} factor={f} i={i} questionId={questionId} />
        ))}
      </ul>

      {/* md+: orbit */}
      <div className="relative mx-auto hidden aspect-square w-full max-w-[400px] md:block">
        <svg viewBox="0 0 100 100" aria-hidden="true" className="absolute inset-0 size-full overflow-visible">
          {/* Faint orbit ring */}
          <circle
            cx="50"
            cy="50"
            r={R}
            fill="none"
            strokeWidth={0.3}
            className={fx.fade}
            style={{ ...at("var(--orbit-at)"), stroke: "var(--line)" }}
          />
          {factors.map((f, i) => {
            const p = pos(i, n);
            const d = `M50 50 L${p.x.toFixed(2)} ${p.y.toFixed(2)}`;
            return (
              <g key={f.key}>
                <mask id={`${maskId}-${i}`} maskUnits="userSpaceOnUse" x="0" y="0" width="100" height="100">
                  <path
                    d={d}
                    pathLength={1}
                    stroke="white"
                    strokeWidth={2}
                    className={fx.draw}
                    style={at(lineAt(i), 0.5)}
                  />
                </mask>
                <path
                  d={d}
                  mask={`url(#${maskId}-${i})`}
                  fill="none"
                  strokeWidth={0.35}
                  strokeDasharray="1.4 1.2"
                  strokeLinecap="round"
                  style={{ stroke: "var(--accent)", strokeOpacity: 0.55 }}
                />
              </g>
            );
          })}
        </svg>

        {/* The breast-cell glyph */}
        <div
          aria-hidden="true"
          className={cn(fx.pop, "absolute top-1/2 left-1/2 -mt-12 -ml-12 grid size-24 place-items-center")}
          style={at("calc(var(--orbit-at) - 0.1s)")}
        >
          <span className="absolute inset-0 rounded-full bg-[radial-gradient(closest-side,var(--petal),transparent)] opacity-80" />
          <span className="relative grid size-16 place-items-center rounded-full bg-surface ring-2 ring-petal">
            <span className="size-6 rounded-full bg-accent-soft ring-1 ring-accent/40" />
          </span>
        </div>

        <ul>
          {factors.map((f, i) => (
            <OrbitNode key={f.key} factor={f} i={i} n={n} questionId={questionId} />
          ))}
        </ul>
      </div>
    </div>
  );
}
