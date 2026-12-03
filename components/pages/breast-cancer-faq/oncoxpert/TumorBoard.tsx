import { User } from "lucide-react";
import { oncoxpertSection } from "@/content/pages/breast-cancer-faq";
import { cn } from "@/lib/utils";
import { InView } from "@/components/ui/InView";
import { at, diagramCard, fx } from "@/components/pages/breast-cancer-faq/diagram-fx";

/** Node i on a circle of radius R (% of the square box), starting top-left, clockwise. */
const R = 36;
const pos = (i: number, n: number) => {
  const a = -Math.PI * 0.75 + (i / n) * Math.PI * 2;
  return { x: 50 + Math.cos(a) * R, y: 50 + Math.sin(a) * R };
};

/**
 * "Treatment approach": the tumor board as a hub and spokes. The patient in the centre, and around
 * them only the roles the breast page names (its lead surgeon, radiologists, pathologists,
 * oncologists). The spokes draw in one by one, each role pops in after its spoke, then a faint ring
 * joins them (one team). The labels are real text in a list; the drawing is aria-hidden. The box
 * is square at every width, so nothing shifts while it plays.
 */
export function TumorBoard() {
  const { roles } = oncoxpertSection.approach;
  const a11y = oncoxpertSection.a11y;
  const n = roles.length;

  return (
    <InView className={cn(fx.stage, diagramCard)} threshold={0.35}>
      <div className="relative mx-auto aspect-square w-full max-w-[340px]">
        <svg viewBox="0 0 100 100" aria-hidden="true" className="absolute inset-0 size-full overflow-visible">
          <circle
            cx="50"
            cy="50"
            r={R}
            fill="none"
            strokeWidth={0.4}
            strokeDasharray="1.2 1.6"
            className={fx.fade}
            style={{ stroke: "var(--accent)", strokeOpacity: 0.45, ...at(0.4 + n * 0.3) }}
          />
          {roles.map((r, i) => {
            const p = pos(i, n);
            return (
              <line
                key={r}
                x1="50"
                y1="50"
                x2={p.x}
                y2={p.y}
                pathLength={1}
                strokeWidth={0.5}
                strokeLinecap="round"
                className={fx.draw}
                style={{ stroke: "var(--accent)", strokeOpacity: 0.6, ...at(0.2 + i * 0.3, 0.5) }}
              />
            );
          })}
        </svg>

        {/* The patient */}
        <div
          className={cn("absolute top-1/2 left-1/2 grid size-[26%] -translate-1/2 place-items-center", fx.pop)}
          style={at(0)}
        >
          <span className="absolute inset-[-20%] rounded-full bg-[radial-gradient(closest-side,var(--petal),transparent)]" />
          <span className="relative grid size-full place-items-center rounded-full bg-(image:--grad-accent) text-white shadow-soft">
            <User className="size-[40%]" strokeWidth={1.75} aria-hidden="true" />
            <span className="sr-only">{a11y.patient}</span>
          </span>
        </div>

        {/* The roles */}
        <ul aria-label={a11y.board}>
          {roles.map((r, i) => {
            const p = pos(i, n);
            return (
              <li key={r} className="absolute -translate-1/2" style={{ left: `${p.x}%`, top: `${p.y}%` }}>
                <span
                  className={cn(
                    "block max-w-[8.5rem] rounded-pill bg-surface px-3 py-1.5 text-center text-xs leading-tight font-semibold text-ink ring-1 shadow-soft-sm ring-line",
                    i === 0 && "bg-ink text-white ring-ink",
                    fx.pop,
                  )}
                  style={at(0.5 + i * 0.3)}
                >
                  {r}
                </span>
              </li>
            );
          })}
        </ul>
      </div>
    </InView>
  );
}
