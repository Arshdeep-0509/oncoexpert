import type * as React from "react";
import type { FaqQuestion } from "@/content/pages/breast-cancer-faq";
import { cn } from "@/lib/utils";
import { Reveal } from "@/components/ui/Reveal";
import { AnswerText } from "@/components/pages/breast-cancer-faq/AnswerText";
import { HeadingLink } from "@/components/pages/breast-cancer-faq/HeadingLink";
import { diagrams } from "@/components/pages/breast-cancer-faq/diagrams";
import "@/components/pages/breast-cancer-faq/diagram-fx.css";

/**
 * One H3 question: the H3 across the top, then the answer text with its diagram beside it from
 * xl (the reading column is ~760px there) and below it before that. Text and diagram each rise in
 * with Reveal (separately, so a tall block on a phone never waits for 15% of its whole height).
 */
export function QuestionBlock({ question, first }: { question: FaqQuestion; first: boolean }) {
  const entry = question.diagram ? diagrams[question.diagram] : null;
  const Wrapper = entry?.Wrapper ?? Passthrough;
  const wide = question.layout === "wide";

  return (
    <article
      id={question.id}
      aria-labelledby={`${question.id}-title`}
      className={cn(!first && "border-t border-line pt-12 md:pt-16")}
    >
      <Wrapper>
        <div className={cn("grid gap-8", entry && !wide && "xl:grid-cols-2 xl:items-start xl:gap-10")}>
          <Reveal>
            <div className="group/h flex items-start gap-1">
              <h3
                id={`${question.id}-title`}
                className="font-display text-[1.4rem] leading-snug text-ink md:text-[1.65rem]"
              >
                {question.question}
              </h3>
              <HeadingLink id={question.id} className="mt-0.5" />
            </div>
            <span aria-hidden="true" className="mt-4 mb-5 block h-0.5 w-10 rounded-full bg-(image:--grad-accent)" />
            <div className={cn(wide && "measure")}>
              <AnswerText question={question} />
            </div>
          </Reveal>
          {entry ? <Reveal delay={0.1}>{entry.render(question)}</Reveal> : null}
        </div>
      </Wrapper>
    </article>
  );
}

function Passthrough({ children }: { children: React.ReactNode }) {
  return children;
}
