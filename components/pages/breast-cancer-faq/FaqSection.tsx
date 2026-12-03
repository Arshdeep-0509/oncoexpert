import type * as React from "react";
import type { FaqTopic } from "@/content/pages/breast-cancer-faq";
import type { SectionTone } from "@/content/types";
import { cn } from "@/lib/utils";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { QuestionBlock } from "@/components/pages/breast-cancer-faq/QuestionBlock";
import { topicIcons } from "@/components/pages/breast-cancer-faq/topic-icons";
import { faqGrid, faqMain } from "@/components/pages/breast-cancer-faq/layout-styles";

/** Drawn under the H2 once revealed (Reveal sets data-revealed); reduced motion: drawn at once. */
const lineDraw =
  "origin-left scale-x-0 transition-transform delay-300 duration-700 ease-out-expo group-data-revealed/reveal:scale-x-100 motion-reduce:scale-x-100 motion-reduce:transition-none";

/**
 * One H2 topic in the reading column: icon badge and number, the H2, a thin rose line, then its
 * H3 questions (each an anchor, `#<question id>`). Steps 2–5 fill the questions and may replace
 * this body with richer layouts; the heading block and anchors stay.
 */
export function FaqSection({
  topic,
  index,
  tone,
  children,
}: {
  topic: FaqTopic;
  index: number;
  tone: SectionTone;
  /** A section's own body after its questions (#oncoxpert). */
  children?: React.ReactNode;
}) {
  const Icon = topicIcons[topic.icon];
  return (
    <Section id={topic.id} tone={tone} aria-labelledby={`${topic.id}-title`}>
      <div className={faqGrid}>
        <div className={faqMain}>
          <Reveal className="group/reveal">
            <div className="flex items-center gap-3">
              <span className="grid size-11 place-items-center rounded-[14px] bg-accent-soft text-accent">
                <Icon className="size-5" strokeWidth={1.75} aria-hidden="true" />
              </span>
              {/* Decorative number, drawn by CSS so it is not read as text */}
              <span
                aria-hidden="true"
                data-n={String(index + 1).padStart(2, "0")}
                className="font-display text-lg text-accent/45 tabular-nums before:content-[attr(data-n)]"
              />
            </div>
            <h2 id={`${topic.id}-title`} className="mt-5 heading-2 text-ink">
              {topic.title}
            </h2>
            <span
              aria-hidden="true"
              className={cn(lineDraw, "mt-5 block h-0.5 w-16 rounded-full bg-(image:--grad-accent)")}
            />
          </Reveal>

          {topic.questions.length ? (
            <div className="mt-10 space-y-12 md:mt-14 md:space-y-16">
              {topic.questions.map((q, i) => (
                <QuestionBlock key={q.id} question={q} first={i === 0} />
              ))}
            </div>
          ) : null}
          {children}
        </div>
      </div>
    </Section>
  );
}
