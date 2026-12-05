import type { TocIcon } from "@/content/types";

/** What the TOC needs of a section (no answers: keeps the island's props small). */
export type TocTopic = {
  id: string;
  title: string;
  icon: TocIcon;
  /** The section's H3s (questions or sub-headings), listed under it. */
  questions: readonly { id: string; question: string }[];
};

/** The TOC's labels, from the page's content file. */
export type TocLabels = {
  title: string;
  nav: string;
  open: string;
  close: string;
  /** Shown in the phone bar before the reader reaches the first section. */
  start: string;
};

/** The section and question in view (null before the first section). */
export type TocActive = { section: string | null; question: string | null };
