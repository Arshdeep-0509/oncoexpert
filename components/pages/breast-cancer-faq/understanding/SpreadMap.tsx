import * as React from "react";
import { HeartPulse } from "lucide-react";
import { spreadMap, type SpreadOrgan } from "@/content/pages/breast-cancer-faq";
import { cn } from "@/lib/utils";
import { InView } from "@/components/ui/InView";
import { at, diagramCard, fx } from "@/components/pages/breast-cancer-faq/diagram-fx";
import "@/components/pages/breast-cancer-faq/diagram-fx.css";

/* Geometry on a 300 × 340 box: an abstract, front-view upper body in thin line art. */
const W = 300;
const H = 340;
const ORIGIN = { x: 186, y: 190 };
const NODES = { x: 222, y: 150 };
const ORGANS: Record<SpreadOrgan, { x: number; y: number; route: "blood" | "lymph"; d: string }> = {
  bones: { x: 150, y: 298, route: "lymph", d: "M222 150 C248 232 204 288 156 297" },
  lungs: { x: 124, y: 170, route: "blood", d: "M222 150 C190 150 152 158 130 168" },
  liver: { x: 118, y: 240, route: "lymph", d: "M222 150 C236 202 172 228 124 239" },
  brain: { x: 150, y: 50, route: "blood", d: "M222 150 C214 108 182 82 154 56" },
};
const TO_NODES = "M186 190 C200 178 212 166 222 150";

// Timeline (seconds after the map comes into view)
const T = { pulse: 0, toNodes: 0.4, nodes: 1.1, routes: 1.3, organ: 2.1, organStep: 0.3, term: 3.4 };
const LABEL_IN = 0.35;

/** HTML label over the map, positioned in % of the box (pinned by its left or right edge). */
type Place = { top: number; left?: number; right?: number };
const pct = (n: number, of: number) => `${((n / of) * 100).toFixed(2)}%`;
const place = ({ top, left, right }: Place): React.CSSProperties => ({
  top: pct(top, H),
  ...(left !== undefined ? { left: pct(left, W) } : {}),
  ...(right !== undefined ? { right: pct(W - right, W) } : {}),
});

const organLabel: Record<SpreadOrgan, Place> = {
  brain: { top: 36, right: 112 },
  lungs: { top: 162, right: 112 },
  liver: { top: 232, right: 106 },
  bones: { top: 290, left: 164 },
};

const chip =
  "absolute inline-flex items-center gap-1.5 rounded-pill bg-surface px-2.5 py-1 text-[11px] leading-none font-semibold shadow-soft-sm ring-1 ring-line whitespace-nowrap";

/**
 * Q2 "Metastasis map": a rose dot at the breast pulses three times, a path travels to the underarm
 * lymph nodes, then splits into a solid "Blood" route and a dotted "Lymphatic system" route that
 * reach the bones, lungs, liver and brain, which light up in turn; then the "Metastasis" chip, the
 * three risk factors and the reassurance card. The map is aria-hidden; an ordered list carries
 * the route for screen readers (the factors and the card repeat the answer's own words).
 */
export function SpreadMap() {
  const m = spreadMap;
  const organAt = (i: number) => T.organ + i * T.organStep;
  const routeDraw = (d: string, route: "blood" | "lymph", key: string) => {
    const style = { stroke: "var(--accent)" } as const;
    if (route === "blood") {
      return (
        <path
          key={key}
          d={d}
          pathLength={1}
          fill="none"
          strokeWidth={1.75}
          strokeLinecap="round"
          className={fx.draw}
          style={{ ...style, ...at(T.routes, 1) }}
        />
      );
    }
    // Dotted: a mask stroke draws in (dashoffset) and reveals the dotted line under it
    return (
      <g key={key}>
        <mask id={`bfu-lymph-${key}`} maskUnits="userSpaceOnUse" x="0" y="0" width={W} height={H}>
          <path
            d={d}
            pathLength={1}
            fill="none"
            stroke="white"
            strokeWidth={6}
            className={fx.draw}
            style={at(T.routes, 1)}
          />
        </mask>
        <path
          d={d}
          mask={`url(#bfu-lymph-${key})`}
          fill="none"
          strokeWidth={2}
          strokeDasharray="0.1 5"
          strokeLinecap="round"
          style={style}
        />
      </g>
    );
  };

  return (
    <div className="space-y-4">
      <InView className={cn(fx.stage, "space-y-5", diagramCard)} threshold={0.3}>
        <div aria-hidden="true" className="relative mx-auto w-full max-w-[340px]">
          <svg viewBox={`0 0 ${W} ${H}`} className="block w-full overflow-visible">
            {/* Silhouette */}
            <g
              fill="none"
              strokeLinecap="round"
              strokeWidth={1.25}
              style={{ stroke: "var(--ink)", strokeOpacity: 0.28 }}
            >
              <ellipse cx="150" cy="56" rx="30" ry="36" />
              <path d="M136 92 C136 104 130 110 118 113 L84 122 C62 128 52 144 50 168 L46 330" />
              <path d="M164 92 C164 104 170 110 182 113 L216 122 C238 128 248 144 250 168 L254 330" />
              <path d="M118 120 Q150 130 182 120" strokeOpacity={0.5} />
            </g>

            {/* Routes */}
            <path
              d={TO_NODES}
              pathLength={1}
              fill="none"
              strokeWidth={1.75}
              strokeLinecap="round"
              className={fx.draw}
              style={{ stroke: "var(--accent)", ...at(T.toNodes, 0.7) }}
            />
            {m.organs.map((o) => routeDraw(ORGANS[o.key].d, ORGANS[o.key].route, o.key))}

            {/* Lymph nodes: three small rings */}
            <g className={cn(fx.pop, fx.box)} style={at(T.nodes)}>
              {[
                [NODES.x, NODES.y, 5],
                [NODES.x + 9, NODES.y - 7, 3.5],
                [NODES.x - 3, NODES.y - 11, 3],
              ].map(([cx, cy, r]) => (
                <circle
                  key={`${cx}-${cy}`}
                  cx={cx}
                  cy={cy}
                  r={r}
                  strokeWidth={1.5}
                  style={{ fill: "var(--accent-soft)", stroke: "var(--accent)" }}
                />
              ))}
            </g>

            {/* Organ markers: a ring, then lit */}
            {m.organs.map((o, i) => {
              const p = ORGANS[o.key];
              return (
                <g key={o.key}>
                  <circle cx={p.x} cy={p.y} r={8} fill="none" strokeWidth={1.25} style={{ stroke: "var(--line)" }} />
                  <g className={cn(fx.pop, fx.box)} style={at(organAt(i))}>
                    <circle cx={p.x} cy={p.y} r={9} style={{ fill: "var(--petal)", fillOpacity: 0.7 }} />
                    <circle cx={p.x} cy={p.y} r={4.5} style={{ fill: "var(--accent)" }} />
                  </g>
                </g>
              );
            })}

            {/* The origin: a rose dot that pulses three times */}
            <circle
              cx={ORIGIN.x}
              cy={ORIGIN.y}
              r={7}
              className={cn(fx.halo, fx.box)}
              style={{ fill: "var(--accent)", ...at(T.pulse) }}
            />
            <circle
              cx={ORIGIN.x}
              cy={ORIGIN.y}
              r={6}
              strokeWidth={2}
              style={{ fill: "var(--accent)", stroke: "var(--surface)" }}
            />
          </svg>

          {/* Labels */}
          <span className={cn(chip, "text-ink", fx.fade)} style={{ ...place({ top: 198, right: 178 }), ...at(0.2) }}>
            {m.origin}
          </span>
          <span
            className={cn(chip, "text-ink", fx.fade)}
            style={{ ...place({ top: 104, right: 300 }), ...at(T.nodes + 0.1) }}
          >
            {m.nodes}
          </span>
          <span
            className={cn(chip, "text-ink", fx.fade)}
            style={{ ...place({ top: 76, left: 212 }), ...at(T.routes + 0.5) }}
          >
            <span aria-hidden="true" className="h-0.5 w-4 rounded-full bg-accent" />
            {m.routes.blood}
          </span>
          <span
            className={cn(chip, "text-ink", fx.fade)}
            style={{ ...place({ top: 226, right: 300 }), ...at(T.routes + 0.7) }}
          >
            <span aria-hidden="true" className="w-4 border-t-2 border-dotted border-accent" />
            {m.routes.lymph}
          </span>
          {m.organs.map((o, i) => (
            <span
              key={o.key}
              className={cn("absolute text-xs font-semibold text-accent", fx.fade)}
              style={{ ...place(organLabel[o.key]), ...at(organAt(i) + LABEL_IN) }}
            >
              {o.label}
            </span>
          ))}
          <span
            className={cn(chip, "top-0 left-0 bg-accent px-3 py-1.5 text-xs text-white ring-0", fx.pop)}
            style={at(T.term)}
          >
            {m.term}
          </span>
        </div>

        {/* The factors the risk depends on */}
        <ul aria-hidden="true" className="flex flex-wrap justify-center gap-2">
          {m.factors.map((f, i) => (
            <li
              key={f}
              className={cn(
                "inline-flex min-h-8 items-center rounded-pill bg-surface px-3 text-xs font-semibold text-ink ring-1 ring-line",
                fx.rise,
              )}
              style={at(T.term + 0.3 + i * 0.12)}
            >
              {f}
            </li>
          ))}
        </ul>

        {/* Text alternative */}
        <div className="sr-only">
          <p>{m.a11y.title}</p>
          <ol>
            {m.a11y.steps.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ol>
        </div>
      </InView>

      {/* Reassurance: the answer's last sentence (the same constant), so aria-hidden */}
      <InView className={fx.stage} threshold={0.5}>
        <div
          aria-hidden="true"
          className={cn(
            "flex gap-3 rounded-lg bg-(--reassure-soft) p-5 text-[15px] leading-relaxed text-(--reassure) md:p-6",
            fx.rise,
          )}
          style={at(0.1)}
        >
          <HeartPulse className="mt-0.5 size-5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
          <p>{m.reassurance}</p>
        </div>
      </InView>
    </div>
  );
}
