import type { FaqTopicIcon, tocLabels } from "@/content/pages/breast-cancer-faq";

/** What the TOC needs of a topic (no answers: keeps the island's props small). */
export type TocTopic = {
  id: string;
  title: string;
  icon: FaqTopicIcon;
  questions: readonly { id: string; question: string }[];
};

export type TocLabels = typeof tocLabels;

/** The section and question in view (null before the first section). */
export type TocActive = { section: string | null; question: string | null };
