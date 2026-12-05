"use client";

import * as React from "react";
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from "motion/react";
import { Scissors, TrendingUp } from "lucide-react";
import { perioperativeTimeline } from "@/content/pages/breast-cancer-advancements";
import { cn } from "@/lib/utils";
import { diagramCard, diagramHeading } from "@/components/shared/diagram-fx/diagram-fx";

/** Progress at which each stop lights (the fill reaches it): before, surgery, after. */
const STOPS = [0.04, 0.5, 0.96];

/**
 * #checkpoint-inhibitors-tnbc diagram 2: "Before and after surgery". A timeline whose rose fill
 * grows as the reader scrolls (scaleX): before surgery (pembrolizumab + chemotherapy), the surgery
 * milestone, after surgery (pembrolizumab); each stop lights as the fill reaches it, then the two
 * outcome badges ease in. Tagged "Standard of care · high-risk early-stage TNBC". Reduced motion:
 * filled and lit at once. Every label is real text.
 */
export function PerioperativeTimeline() {
  const t = perioperativeTimeline;
  const ref = React.useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 55%"] });
  const progress = useTransform(scrollYProgress, (v) => (reduce ? 1 : v));
  const [lit, setLit] = React.useState(0);
  useMotionValueEvent(progress, "change", (v) => setLit(STOPS.filter((s) => v >= s).length));
  React.useEffect(() => {
    if (!reduce) return;
    const id = requestAnimationFrame(() => setLit(STOPS.length));
    return () => cancelAnimationFrame(id);
  }, [reduce]);
  const done = lit === STOPS.length;

  const stops = [
    { label: t.before.label, body: t.before.body, icon: null },
    { label: t.surgery, body: null, icon: Scissors },
    { label: t.after.label, body: t.after.body, icon: null },
  ];

  return (
    <figure ref={ref} className={cn(diagramCard, "space-y-5")}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className={diagramHeading}>{t.title}</p>
        <span className="rounded-pill bg-surface px-2.5 py-1 text-[11px] font-semibold text-ink ring-1 ring-line">
          {t.tag}
        </span>
      </div>

      <div>
        {/* The track and its fill */}
        <div className="relative mx-[16.66%] h-1.5 rounded-pill bg-line">
          <motion.span
            aria-hidden="true"
            className="absolute inset-0 origin-left rounded-pill bg-(--sec-accent)"
            style={{ scaleX: progress }}
          />
          {stops.map((s, i) => (
            <span
              key={s.label}
              aria-hidden="true"
              className={cn(
                "absolute top-1/2 grid size-7 -translate-1/2 place-items-center rounded-full ring-2 transition-[scale] duration-500",
                i < lit
                  ? "scale-100 bg-(--sec-accent) text-white ring-(--sec-accent)"
                  : "scale-90 bg-surface text-muted ring-line",
              )}
              style={{ left: `${i * 50}%` }}
            >
              {s.icon ? <s.icon className="size-3.5" strokeWidth={1.75} /> : null}
            </span>
          ))}
        </div>

        <ol className="mt-6 grid grid-cols-3 gap-2 text-center">
          {stops.map((s) => (
            <li key={s.label} className="text-[13px] leading-snug">
              <span className="block font-semibold text-ink">{s.label}</span>
              {s.body ? <span className="mt-0.5 block text-muted">{s.body}</span> : null}
            </li>
          ))}
        </ol>
      </div>

      <ul className="flex flex-wrap justify-center gap-2">
        {t.outcomes.map((o, i) => (
          <li
            key={o}
            className={cn(
              "inline-flex items-center gap-1.5 rounded-pill bg-(--sec-accent-soft) px-3 py-1.5 text-[13px] font-semibold text-(--sec-accent) transition-[opacity,translate] duration-700 ease-out-expo",
              done ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0",
            )}
            style={{ transitionDelay: done ? `${i * 0.15}s` : "0s" }}
          >
            <TrendingUp className="size-4" strokeWidth={1.75} aria-hidden="true" />
            {o}
          </li>
        ))}
      </ul>
    </figure>
  );
}
