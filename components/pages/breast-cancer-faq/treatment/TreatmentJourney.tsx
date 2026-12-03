"use client";

import * as React from "react";
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from "motion/react";
import { CalendarCheck, ClipboardList, HeartPulse, Info, Microscope, Stethoscope, type LucideIcon } from "lucide-react";
import type { JourneyIcon } from "@/content/pages/breast-cancer-faq";
import { cn } from "@/lib/utils";

const icons: Record<JourneyIcon, LucideIcon> = {
  stethoscope: Stethoscope,
  microscope: Microscope,
  "clipboard-list": ClipboardList,
  "heart-pulse": HeartPulse,
  "calendar-check": CalendarCheck,
};

/** Progress at which stop i lights (the fill reaches it). */
const lightAt = (i: number, n: number) => (n === 1 ? 0 : (i / (n - 1)) * 0.94 + 0.03);

type Pt = { x: number; y: number };
/** A path down through the stops: straight when they share an x (phones), an S-bend between sides (md+). */
function pathThrough(pts: readonly Pt[]) {
  if (pts.length < 2) return "";
  let d = `M ${pts[0]!.x} ${pts[0]!.y}`;
  for (let i = 1; i < pts.length; i++) {
    const a = pts[i - 1]!;
    const b = pts[i]!;
    const dy = b.y - a.y;
    d += ` C ${a.x} ${a.y + dy * 0.55}, ${b.x} ${b.y - dy * 0.55}, ${b.x} ${b.y}`;
  }
  return d;
}

/**
 * Q9 "Treatment journey", the page's signature visual: a semantic <ol> of the five steps, joined by
 * a path that fills with rose as the reader scrolls (stroke-dashoffset, from the measured stop
 * centres, as the breast page's JourneyPath). Each numbered stop and its card light up as the fill
 * reaches them. Phones: one column, stops on a straight line at the left. md+: a zig-zag, the cards
 * alternating sides and the stops on their inner ends, so the path winds down the middle. The closing note sits under it as a quiet callout. Reduced
 * motion: filled and lit at once. The cards are always visible (lighting adds the accent only).
 */
export function TreatmentJourney({
  steps,
  icons: iconKeys,
  label,
  note,
}: {
  steps: readonly { title: string; body: string }[];
  icons: readonly JourneyIcon[];
  label: string;
  note: string | undefined;
}) {
  const rootRef = React.useRef<HTMLDivElement>(null);
  const stopRefs = React.useRef<(HTMLSpanElement | null)[]>([]);
  const reduce = useReducedMotion();
  const [geo, setGeo] = React.useState<{ w: number; h: number; d: string } | null>(null);
  const [lit, setLit] = React.useState(0);

  React.useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const measure = () => {
      const box = root.getBoundingClientRect();
      const pts = stopRefs.current.flatMap((el) => {
        if (!el) return [];
        const r = el.getBoundingClientRect();
        return [{ x: r.left - box.left + r.width / 2, y: r.top - box.top + r.height / 2 }];
      });
      setGeo({ w: box.width, h: box.height, d: pathThrough(pts) });
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(root);
    return () => ro.disconnect();
  }, []);

  const { scrollYProgress } = useScroll({ target: rootRef, offset: ["start 70%", "end 60%"] });
  const progress = useTransform(scrollYProgress, (v) => (reduce ? 1 : v));
  const dashOffset = useTransform(progress, (v) => 1 - v);
  useMotionValueEvent(progress, "change", (v) => {
    setLit(steps.filter((_, i) => v >= lightAt(i, steps.length)).length);
  });
  React.useEffect(() => {
    if (!reduce) return;
    const id = requestAnimationFrame(() => setLit(steps.length));
    return () => cancelAnimationFrame(id);
  }, [reduce, steps.length]);

  return (
    <div className="space-y-6">
      <div ref={rootRef} className="relative">
        {geo ? (
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 overflow-visible"
            width={geo.w}
            height={geo.h}
            viewBox={`0 0 ${geo.w} ${geo.h}`}
          >
            <path d={geo.d} fill="none" strokeWidth={2} strokeDasharray="5 7" style={{ stroke: "var(--line)" }} />
            <motion.path
              d={geo.d}
              fill="none"
              strokeWidth={3}
              strokeLinecap="round"
              pathLength={1}
              strokeDasharray="1"
              style={{ stroke: "var(--accent)", strokeDashoffset: dashOffset }}
            />
          </svg>
        ) : null}

        <ol aria-label={label} className="relative space-y-5 md:space-y-8">
          {steps.map((step, i) => {
            const Icon = icons[iconKeys[i] ?? "stethoscope"];
            const on = i < lit;
            const right = i % 2 === 1;
            return (
              <li
                key={step.title}
                className={cn(
                  "flex items-start gap-4 md:w-[64%] md:items-center md:gap-5",
                  right ? "md:ml-auto" : "md:flex-row-reverse",
                )}
              >
                {/* The stop */}
                <span
                  ref={(el) => {
                    stopRefs.current[i] = el;
                  }}
                  aria-hidden="true"
                  className={cn(
                    "relative z-10 grid size-14 shrink-0 place-items-center rounded-full bg-surface ring-1 ring-line transition-transform duration-500 ease-out-expo",
                    on ? "scale-100" : "scale-90",
                  )}
                >
                  <span
                    className={cn(
                      "absolute inset-0 rounded-full bg-(image:--grad-accent) shadow-soft transition-opacity duration-500",
                      on ? "opacity-100" : "opacity-0",
                    )}
                  />
                  <Icon
                    className={cn("relative size-6 transition-colors duration-500", on ? "text-white" : "text-muted")}
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <span
                    data-n={i + 1}
                    className={cn(
                      "absolute -top-1 -right-1 grid size-6 place-items-center rounded-full bg-ink text-[11px] font-semibold text-white tabular-nums ring-2 ring-surface before:content-[attr(data-n)]",
                    )}
                  />
                </span>

                {/* The card */}
                <div className="relative isolate flex-1 rounded-lg bg-surface p-4 ring-1 shadow-soft-sm ring-line md:p-5">
                  <span
                    aria-hidden="true"
                    className={cn(
                      "absolute inset-0 -z-10 rounded-lg ring-2 ring-accent/35 transition-opacity duration-700",
                      on ? "opacity-100" : "opacity-0",
                    )}
                  />
                  <h4 className="font-display text-[1.15rem] leading-snug text-ink">{step.title}</h4>
                  <p className="mt-1 text-[15px] leading-relaxed text-text">{step.body}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>

      {note ? (
        <p className="flex gap-3 rounded-lg border border-dashed border-line p-4 text-[15px] leading-relaxed text-muted md:px-5">
          <Info className="mt-0.5 size-5 shrink-0 text-accent/70" strokeWidth={1.75} aria-hidden="true" />
          {note}
        </p>
      ) : null}
    </div>
  );
}
