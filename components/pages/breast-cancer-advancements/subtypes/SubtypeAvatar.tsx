import type { ReceptorPattern } from "@/content/pages/breast-cancer-advancements";

/** Receptors round the top of the cell: hormone receptors as small cups, HER2 as small Ys. */
const ANGLES = [-150, -120, -90, -60, -30];

/**
 * A subtype's cell, showing its receptor pattern: hormone receptors (HR+), HER2 receptors, or none
 * (triple-negative). Decorative; the tab's name and the hidden label say which.
 */
export function SubtypeAvatar({ pattern, className }: { pattern: ReceptorPattern; className?: string }) {
  return (
    <svg viewBox="0 0 48 44" aria-hidden="true" className={className}>
      <circle
        cx="24"
        cy="27"
        r="14"
        strokeWidth={1.4}
        style={{ fill: "var(--surface)", stroke: "currentColor", strokeOpacity: 0.5 }}
      />
      <circle cx="27" cy="25" r="4.5" style={{ fill: "currentColor", fillOpacity: 0.25 }} />
      {pattern === "none"
        ? null
        : ANGLES.map((deg) => {
            const r = (deg * Math.PI) / 180;
            const bx = 24 + Math.cos(r) * 14;
            const by = 27 + Math.sin(r) * 14;
            const tx = 24 + Math.cos(r) * 20;
            const ty = 27 + Math.sin(r) * 20;
            const d =
              pattern === "her2"
                ? `M${bx} ${by} L${tx} ${ty} M${24 + Math.cos(r - 0.2) * 23} ${27 + Math.sin(r - 0.2) * 23} L${tx} ${ty} L${24 + Math.cos(r + 0.2) * 23} ${27 + Math.sin(r + 0.2) * 23}`
                : `M${24 + Math.cos(r - 0.18) * 15} ${27 + Math.sin(r - 0.18) * 15} L${24 + Math.cos(r - 0.18) * 20} ${27 + Math.sin(r - 0.18) * 20} M${24 + Math.cos(r + 0.18) * 15} ${27 + Math.sin(r + 0.18) * 15} L${24 + Math.cos(r + 0.18) * 20} ${27 + Math.sin(r + 0.18) * 20}`;
            return (
              <path
                key={deg}
                d={d}
                fill="none"
                strokeWidth={1.8}
                strokeLinecap="round"
                style={{ stroke: "currentColor" }}
              />
            );
          })}
    </svg>
  );
}
