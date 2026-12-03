import type * as React from "react";
import { targetedLock } from "@/content/pages/breast-cancer-faq";
import { cn } from "@/lib/utils";
import { InView } from "@/components/ui/InView";
import { at, diagramCard, fx } from "@/components/pages/breast-cancer-faq/diagram-fx";

/* Scene on 320 × 220: the cancer cell on the right, two healthy cells on the left. */
const W = 320;
const H = 220;
const CELL = { x: 214, y: 112, r: 60 };
const rad = (deg: number) => (deg * Math.PI) / 180;
const onCell = (deg: number, r: number) => ({
  x: CELL.x + Math.cos(rad(deg)) * r,
  y: CELL.y + Math.sin(rad(deg)) * r,
});

/** A HER2 receptor: a short stem out of the membrane, opening into a Y. */
function receptor(deg: number) {
  const base = onCell(deg, CELL.r);
  const fork = onCell(deg, CELL.r + 9);
  const armL = onCell(deg - 6, CELL.r + 16);
  const armR = onCell(deg + 6, CELL.r + 16);
  const f = (p: { x: number; y: number }) => `${p.x.toFixed(1)} ${p.y.toFixed(1)}`;
  return `M${f(base)} L${f(fork)} M${f(armL)} L${f(fork)} L${f(armR)}`;
}
const RECEPTORS = [120, 150, 180, 210, 240, 300, 0, 60];
const TARGET = 180; // the receptor the medicine docks on (facing the medicine)

const pctX = (n: number) => `${((n / W) * 100).toFixed(2)}%`;
const pctY = (n: number) => `${((n / H) * 100).toFixed(2)}%`;
const tag =
  "absolute rounded-pill bg-surface px-2 py-0.5 text-[11px] leading-snug font-semibold whitespace-nowrap shadow-soft-sm ring-1 ring-line";

/**
 * Q7 "Lock and key": a cancer cell with HER2 receptors (small Ys) and pulsing growth signals. The
 * medicine, trastuzumab, glides in past two healthy cells (no receptors: left untouched), docks on
 * a receptor, and the growth signal fades. Then the three steps and the other routes. The scene is
 * aria-hidden; three sentences carry it for screen readers.
 */
export function TargetedLock() {
  const t = targetedLock;
  const dock = 1.9; // when the medicine arrives
  const tip = onCell(TARGET, CELL.r + 16);

  return (
    <InView className={cn(fx.stage, diagramCard, "space-y-5")} threshold={0.35}>
      <div aria-hidden="true" className="relative mx-auto w-full max-w-[380px]">
        <svg viewBox={`0 0 ${W} ${H}`} className="block w-full overflow-visible">
          {/* Healthy cells: calm, no receptors */}
          {[
            { x: 52, y: 46, r: 22 },
            { x: 66, y: 180, r: 19 },
          ].map((c) => (
            <g key={c.x}>
              <circle
                cx={c.x}
                cy={c.y}
                r={c.r}
                strokeWidth={1.25}
                style={{ fill: "var(--surface)", stroke: "var(--line)" }}
              />
              <circle cx={c.x + 3} cy={c.y - 2} r={c.r * 0.32} style={{ fill: "var(--line)" }} />
            </g>
          ))}

          {/* The cancer cell */}
          <circle
            cx={CELL.x}
            cy={CELL.y}
            r={CELL.r}
            strokeWidth={1.5}
            style={{ fill: "var(--accent-soft)", stroke: "var(--accent)", strokeOpacity: 0.6 }}
          />
          <circle cx={CELL.x + 10} cy={CELL.y - 6} r={17} style={{ fill: "var(--petal)" }} />

          {/* Growth signal: rings pulsing out of the nucleus, fading once the medicine docks */}
          <g className={fx.dim} style={{ ...at(dock + 0.3), ["--to" as string]: 0.12 } as React.CSSProperties}>
            {[24, 33, 42].map((r) => (
              <circle
                key={r}
                cx={CELL.x + 10}
                cy={CELL.y - 6}
                r={r}
                fill="none"
                strokeWidth={1}
                strokeDasharray="3 4"
                style={{ stroke: "var(--accent)", strokeOpacity: 0.55 }}
              />
            ))}
            <circle
              cx={CELL.x + 10}
              cy={CELL.y - 6}
              r={17}
              className={cn(fx.halo, fx.box)}
              style={{ fill: "var(--accent)", ...at(0.1) }}
            />
          </g>

          {/* HER2 receptors */}
          <g
            fill="none"
            strokeWidth={2.5}
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{ stroke: "var(--accent)" }}
          >
            {RECEPTORS.map((deg) => (
              <path key={deg} d={receptor(deg)} />
            ))}
          </g>

          {/* The medicine: glides in and docks on the target receptor's open arms */}
          <g className={fx.dock} style={{ ...at(0.6), ["--from-x" as string]: "-150px" } as React.CSSProperties}>
            <rect x={tip.x - 26} y={tip.y - 7} width={24} height={14} rx={7} style={{ fill: "var(--ink)" }} />
            <path
              d={`M${tip.x - 2} ${tip.y - 5} L${tip.x + 3} ${tip.y - 9} M${tip.x - 2} ${tip.y + 5} L${tip.x + 3} ${tip.y + 9}`}
              strokeWidth={2.5}
              strokeLinecap="round"
              style={{ stroke: "var(--ink)" }}
            />
          </g>
          {/* The bond lights up as it docks */}
          <circle
            cx={tip.x + 1}
            cy={tip.y}
            r={5}
            className={cn(fx.pop, fx.box)}
            style={{ fill: "var(--gold)", fillOpacity: 0.85, ...at(dock) }}
          />
        </svg>

        {/* Labels */}
        <span className={cn(tag, "text-ink", fx.fade)} style={{ left: pctX(232), top: pctY(14), ...at(0.2) }}>
          {t.cancerCell}
        </span>
        <span className={cn(tag, "text-accent", fx.fade)} style={{ left: pctX(124), top: pctY(16), ...at(0.4) }}>
          {t.receptor}
        </span>
        <span className={cn(tag, "text-muted", fx.fade)} style={{ left: pctX(4), top: pctY(76), ...at(0.3) }}>
          {t.healthy}
        </span>
        <span
          className={cn(tag, "bg-ink text-white ring-0", fx.fade)}
          style={{ left: pctX(96), top: pctY(126), ...at(dock + 0.1) }}
        >
          {t.medicine}
        </span>
        <span className={cn(tag, "text-muted", fx.fade)} style={{ left: pctX(196), top: pctY(186), ...at(0.5) }}>
          {t.signal}
        </span>
      </div>

      <div className="sr-only">
        {t.a11y.map((s) => (
          <p key={s}>{s}</p>
        ))}
      </div>

      {/* The steps */}
      <ol className="grid gap-2">
        {t.steps.map((s, i) => (
          <li
            key={s}
            className={cn(
              "flex min-h-12 items-center gap-3 rounded-lg bg-surface p-2.5 text-sm leading-snug font-semibold text-ink ring-1 ring-line in-data-[tone=alt]:bg-surface-alt",
              fx.rise,
            )}
            style={at(dock + 0.4 + i * 0.15)}
          >
            <span
              aria-hidden="true"
              data-n={i + 1}
              className="grid size-7 shrink-0 place-items-center rounded-full bg-accent-soft text-xs text-accent before:content-[attr(data-n)]"
            />
            {s}
          </li>
        ))}
      </ol>
      <p className="text-center text-xs text-muted">{t.otherRoutes}</p>
    </InView>
  );
}
