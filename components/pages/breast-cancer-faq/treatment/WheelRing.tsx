"use client";

import type { TherapyKey, therapyWheel } from "@/content/pages/breast-cancer-faq";
import { cn } from "@/lib/utils";
import { at, fx } from "@/components/pages/breast-cancer-faq/diagram-fx";
import { therapyIcons } from "@/components/pages/breast-cancer-faq/treatment/therapy-icons";

type Therapy = (typeof therapyWheel.therapies)[number];

/* On a 200 × 200 box: the ring (radius 50, 22 wide), the centre disc, the factor tags at 84. */
const R = 50;
const TAG_R = 84;
const rad = (deg: number) => (deg * Math.PI) / 180;
const point = (deg: number, r: number) => ({ x: 100 + Math.cos(rad(deg)) * r, y: 100 + Math.sin(rad(deg)) * r });
/** Segment i is centred at -60° + i × 60° (so a tag sits between every two segments). */
const segMid = (i: number) => -60 + i * 60;
const tagAngle = (i: number) => -90 + i * 60;

function arc(i: number) {
  const a = point(segMid(i) - 27, R);
  const b = point(segMid(i) + 27, R);
  return `M${a.x.toFixed(2)} ${a.y.toFixed(2)} A${R} ${R} 0 0 1 ${b.x.toFixed(2)} ${b.y.toFixed(2)}`;
}
const pct = (n: number) => `${(n / 2).toFixed(2)}%`;

/**
 * md+: the six therapies as ring segments that draw in one after another, "Your plan" in the
 * centre, and the six deciding factors around it, joined to the centre by fine lines. The
 * segments' icons are mouse / touch shortcuts for the pills below (the accessible controls), so
 * they are hidden from screen readers and the tab order.
 */
export function WheelRing({
  therapies,
  factors,
  center,
  isOn,
  selected,
  onSelect,
}: {
  therapies: readonly Therapy[];
  factors: readonly string[];
  center: string;
  isOn: (k: TherapyKey) => boolean;
  selected: TherapyKey | null;
  onSelect: (k: TherapyKey) => void;
}) {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[400px]">
      <svg viewBox="0 0 200 200" aria-hidden="true" className="absolute inset-0 size-full overflow-visible">
        {factors.map((f, i) => {
          const p = point(tagAngle(i), TAG_R - 10);
          return (
            <line
              key={f}
              x1="100"
              y1="100"
              x2={p.x}
              y2={p.y}
              pathLength={1}
              strokeWidth={0.4}
              className={fx.draw}
              style={{ stroke: "var(--muted)", strokeOpacity: 0.4, ...at(1.6 + i * 0.1, 0.6) }}
            />
          );
        })}
        {therapies.map((t, i) => (
          <g key={t.key}>
            <path
              d={arc(i)}
              fill="none"
              strokeWidth={22}
              pathLength={1}
              className={fx.draw}
              style={{ stroke: "var(--accent-soft)", ...at(i * 0.18, 0.5) }}
            />
            <path
              d={arc(i)}
              fill="none"
              strokeWidth={22}
              pathLength={1}
              className={cn(fx.draw, "transition-opacity duration-500", isOn(t.key) ? "opacity-100" : "opacity-0")}
              style={{ stroke: "url(#bfu-wheel-grad)", ...at(i * 0.18, 0.5) }}
            />
          </g>
        ))}
        <defs>
          <linearGradient id="bfu-wheel-grad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" style={{ stopColor: "var(--accent)" }} />
            <stop offset="1" style={{ stopColor: "var(--accent-bright)" }} />
          </linearGradient>
        </defs>
        <circle cx="100" cy="100" r="33" style={{ fill: "var(--surface)", stroke: "var(--line)" }} strokeWidth={0.6} />
      </svg>

      {/* Centre */}
      <span
        aria-hidden="true"
        className={cn(
          "absolute top-1/2 left-1/2 -translate-1/2 text-center font-display text-lg leading-tight text-ink",
          fx.fade,
        )}
        style={at(1.2)}
      >
        {center}
      </span>

      {/* Segment icons */}
      {therapies.map((t, i) => {
        const p = point(segMid(i), R);
        const Icon = therapyIcons[t.key];
        const on = isOn(t.key);
        return (
          <button
            key={t.key}
            type="button"
            tabIndex={-1}
            aria-hidden="true"
            onClick={() => onSelect(t.key)}
            className={cn(
              "absolute grid size-10 -translate-1/2 place-items-center rounded-full transition-transform duration-300 ease-out-expo hover:scale-110",
              selected === t.key && "scale-110 ring-2 ring-surface",
            )}
            style={{ left: pct(p.x), top: pct(p.y) }}
          >
            <span className={cn(fx.pop, "grid place-items-center")} style={at(0.3 + i * 0.18)}>
              <Icon
                className={cn("size-5 transition-colors", on ? "text-white" : "text-accent")}
                strokeWidth={1.75}
                aria-hidden="true"
              />
            </span>
          </button>
        );
      })}

      {/* Deciding factors */}
      {factors.map((f, i) => {
        const p = point(tagAngle(i), TAG_R);
        return (
          <span
            key={f}
            aria-hidden="true"
            className={cn(
              "absolute -translate-1/2 rounded-pill bg-surface px-2.5 py-1 text-[11px] leading-none font-semibold whitespace-nowrap text-ink ring-1 shadow-soft-sm ring-line",
              fx.fade,
            )}
            style={{ left: pct(p.x), top: pct(p.y), ...at(1.8 + i * 0.1) }}
          >
            {f}
          </span>
        );
      })}
    </div>
  );
}
