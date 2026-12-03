import type { FaqQuestion } from "@/content/pages/breast-cancer-faq";
import { RiskBullets } from "@/components/pages/breast-cancer-faq/understanding/RiskBullets";

/** The text column of a question block: paragraphs and bullet lists. `note` blocks go under the diagram. */
export function AnswerText({ question }: { question: FaqQuestion }) {
  return (
    <div className="space-y-4 text-base leading-relaxed text-text">
      {question.answer.map((block) => {
        if (typeof block === "string") return <p key={block}>{block}</p>;
        if ("note" in block || "steps" in block || "prices" in block) return null;
        if (block.linked === "risk-factors") {
          return <RiskBullets key={block.list[0]} items={block.list} questionId={question.id} />;
        }
        return (
          <ul key={block.list[0]} className="space-y-2">
            {block.list.map((item) => (
              <li key={item} className="flex gap-3">
                <span aria-hidden="true" className="mt-[0.6em] size-1.5 shrink-0 rounded-full bg-accent" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        );
      })}
    </div>
  );
}

/** The answer's `note` paragraphs (set in the diagram's footnote card). */
export const answerNotes = (question: FaqQuestion) =>
  question.answer.flatMap((block) => (typeof block === "object" && "note" in block ? [block.note] : []));

/** The answer's numbered steps (rendered by its diagram). */
export const answerSteps = (question: FaqQuestion) =>
  question.answer.flatMap((block) => (typeof block === "object" && "steps" in block ? block.steps : []));

/** The answer's `note` of one kind (the cost explorer's disclaimer and closing paragraph). */
export const answerNote = (question: FaqQuestion, kind: "disclaimer" | "closing") =>
  question.answer.find(
    (block): block is { note: string; kind: typeof kind } =>
      typeof block === "object" && "note" in block && "kind" in block && block.kind === kind,
  )?.note;
