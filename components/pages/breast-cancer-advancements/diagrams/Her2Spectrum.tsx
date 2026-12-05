import type * as React from "react";
import { her2Spectrum } from "@/content/pages/breast-cancer-advancements";
import { cn } from "@/lib/utils";
import { InView } from "@/components/ui/InView";
import { at, diagramCard, diagramHeading, fx } from "@/components/shared/diagram-fx/diagram-fx";

/** A cell with `n` HER2 receptors (small Ys) round its top: fewer and fewer along the spectrum. */
function ReceptorCell({ n }: { n: number }) {
  const ys = Array.from({ length: n }, (_, i) => -160 + ((i + 0.5) / n) * 140);
  return (
    <svg viewBox="0 0 48 44" aria-hidden="true" className="h-11 w-12">
      <circle cx="24" cy="26" r="13" strokeWidth={1.2} style={{ fill: "var(--surface)", stroke: "var(--line)" }} />
      {ys.map((deg) => {
        const r = (deg * Math.PI) / 180;
        const bx = 24 + Math.cos(r) * 13;
        const by = 26 + Math.sin(r) * 13;
        const fx2 = 24 + Math.cos(r) * 18;
        const fy2 = 26 + Math.sin(r) * 18;
        const l = { x: 24 + Math.cos(r - 0.22) * 22, y: 26 + Math.sin(r - 0.22) * 22 };
        const rr = { x: 24 + Math.cos(r + 0.22) * 22, y: 26 + Math.sin(r + 0.22) * 22 };
        return (
          <path
            key={deg}
            d={`M${bx} ${by} L${fx2} ${fy2} M${l.x} ${l.y} L${fx2} ${fy2} L${rr.x} ${rr.y}`}
            fill="none"
            strokeWidth={1.6}
            strokeLinecap="round"
            style={{ stroke: "var(--sec-accent)" }}
          />
        );
      })}
    </svg>
  );
}

const box = "grid min-h-12 place-items-center rounded-md px-2 text-center text-sm font-semibold";

/**
 * #her2-low-ultralow: "The HER2 spectrum". Historically a hard switch, two boxes split by a wall;
 * in view the wall dissolves, and the "Now" row grows as one continuous bar in which the old
 * negative side splits into HER2-low and HER2-ultralow (cells with fewer and fewer receptors). A
 * trastuzumab deruxtecan (Enhertu) bracket slides over the low and ultralow zones, and a line strikes
 * through "Previously labeled HER2-negative". The drawing is aria-hidden; a list says the same.
 */
export function Her2Spectrum() {
  const h = her2Spectrum;
  return (
    <figure className={diagramCard}>
      <InView className={cn(fx.stage, "space-y-6")} threshold={0.35}>
        <div aria-hidden="true" className="space-y-6">
          {/* Historically: the switch */}
          <div>
            <p className={diagramHeading}>{h.historically}</p>
            <div className="relative mt-2.5 grid grid-cols-2 gap-1">
              <span className={cn(box, "bg-(--sec-accent) text-white")}>{h.positive}</span>
              <span className={cn(box, "bg-surface text-muted ring-1 ring-line")}>{h.negative}</span>
              {/* The wall between them: it dissolves */}
              <span
                className={cn("absolute inset-y-[-6px] left-1/2 w-1 -translate-x-1/2 rounded-full bg-ink", fx.dim)}
                style={{ ...at(0.5), "--to": "0" } as React.CSSProperties}
              />
            </div>
          </div>

          {/* Now: the spectrum */}
          <div>
            <p className={diagramHeading}>{h.now}</p>

            {/* The medicine's bracket over the low and ultralow zones */}
            <div className="relative mt-3 h-9">
              <div className={cn("absolute inset-0", fx.slide)} style={at(1.9)}>
                <div className="absolute right-0 left-1/3 flex flex-col items-center">
                  <span className="rounded-pill bg-ink px-2.5 py-1 text-[11px] leading-none font-semibold whitespace-nowrap text-white">
                    {h.drug}
                  </span>
                  <span className="mt-1 h-2 w-full rounded-t-md border-x-2 border-t-2 border-ink" />
                </div>
              </div>
            </div>

            <div
              className={cn(
                "h-3 rounded-pill bg-linear-to-r from-(--sec-accent) via-(--sec-accent-soft) to-surface ring-1 ring-line",
                fx.growX,
              )}
              style={at(0.9)}
            />
            <div className="mt-2 grid grid-cols-3 text-center">
              {[
                { label: h.positive, n: 7 },
                { label: h.low, n: 3 },
                { label: h.ultralow, n: 1 },
              ].map((s, i) => (
                <div
                  key={s.label}
                  className={cn("flex flex-col items-center gap-1", fx.rise)}
                  style={at(1.2 + i * 0.2)}
                >
                  <ReceptorCell n={s.n} />
                  <span className="text-xs leading-tight font-semibold text-ink">{s.label}</span>
                </div>
              ))}
            </div>

            {/* "Previously labeled HER2-negative", struck through, under the low and ultralow zones */}
            <div className="mt-3 ml-[33.333%] flex justify-center">
              <span className="relative text-xs text-muted">
                {h.previously}
                <span className={cn("absolute inset-x-0 top-1/2 h-px bg-ink", fx.growX)} style={at(2.6)} />
              </span>
            </div>
          </div>
        </div>
      </InView>

      <figcaption className="sr-only">
        <ol>
          {h.steps.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ol>
      </figcaption>
    </figure>
  );
}
