"use client";

import { motion, useReducedMotion, type MotionValue } from "motion/react";
import { cn } from "@/lib/utils";
import { topicIcons } from "@/components/pages/breast-cancer-faq/topic-icons";
import type { TocActive, TocLabels, TocTopic } from "@/components/pages/breast-cancer-faq/faq-toc/toc-types";

type TocRailProps = {
  topics: readonly TocTopic[];
  labels: TocLabels;
  active: TocActive;
  /** 0–1: how far the reader is through the sections. */
  progress: MotionValue<number>;
};

/**
 * Desktop (lg+) rail: each H2; the section in view also lists its H3 questions under it (all twelve no
 * longer fit a laptop screen; the phone sheet lists them all). A thin line fills with the scroll
 * (scaleY) and a rose bar slides to the section in view (a shared-layout transform); reduced
 * motion moves it at once. Links are plain anchors: Lenis scrolls to them.
 */
export function TocRail({ topics, labels, active, progress }: TocRailProps) {
  const reduce = useReducedMotion();

  return (
    <nav aria-label={labels.nav}>
      <p className="text-xs font-semibold tracking-[0.14em] text-muted uppercase">{labels.title}</p>

      <div className="relative mt-5 pl-5">
        {/* The track and its fill */}
        <span aria-hidden="true" className="absolute inset-y-0 left-0 w-px bg-line" />
        <motion.span
          aria-hidden="true"
          style={{ scaleY: progress }}
          className="absolute inset-y-0 left-0 w-px origin-top bg-(image:--grad-accent)"
        />

        <ol className="space-y-1">
          {topics.map((t) => {
            const Icon = topicIcons[t.icon];
            const isActive = active.section === t.id;
            return (
              <li key={t.id}>
                <a
                  href={`#${t.id}`}
                  aria-current={isActive ? "location" : undefined}
                  className={cn(
                    "relative flex items-start gap-2.5 rounded-md py-2 text-[15px] leading-snug font-semibold transition-colors duration-300",
                    isActive ? "text-ink" : "text-muted hover:text-accent",
                  )}
                >
                  {isActive ? (
                    <motion.span
                      layoutId="bfaq-toc-indicator"
                      aria-hidden="true"
                      transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 38 }}
                      className="absolute inset-y-1.5 -left-5 w-[3px] -translate-x-px rounded-full bg-accent"
                    />
                  ) : null}
                  <Icon
                    className={cn("mt-0.5 size-4 shrink-0", isActive ? "text-accent" : "text-accent/60")}
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  {t.title}
                </a>
                {isActive && t.questions.length ? (
                  <ol className="mb-2 ml-[26px] space-y-0.5">
                    {t.questions.map((q) => (
                      <li key={q.id}>
                        <a
                          href={`#${q.id}`}
                          aria-current={active.question === q.id ? "location" : undefined}
                          className={cn(
                            "block rounded-md py-1.5 text-sm leading-snug transition-colors duration-300",
                            active.question === q.id ? "text-accent" : "text-muted hover:text-ink",
                          )}
                        >
                          {q.question}
                        </a>
                      </li>
                    ))}
                  </ol>
                ) : null}
              </li>
            );
          })}
        </ol>
      </div>
    </nav>
  );
}
