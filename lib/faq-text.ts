import type { FaqQuestion } from "@/content/pages/breast-cancer-faq";

/**
 * One FAQ answer as plain text, from the same content blocks the page renders: paragraphs, bullets,
 * the notes set under diagrams, the price lines and the numbered steps, in order. Used by the
 * FAQPage JSON-LD and /llms-full.txt, so they always say exactly what the page shows.
 */
export function faqAnswerText(q: FaqQuestion): string {
  return q.answer
    .map((block) => {
      if (typeof block === "string") return block;
      if ("list" in block) return block.list.join(" ");
      if ("note" in block) return block.note;
      if ("prices" in block) return `${block.prices.join("; ")}.`;
      return block.steps.map((s) => `${s.title}: ${s.body}`).join(" ");
    })
    .join(" ");
}
