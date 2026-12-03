"use client";

import * as React from "react";
import type { TocActive, TocTopic } from "@/components/pages/breast-cancer-faq/faq-toc/toc-types";

/** The reading line: a thin band 35% down the screen. Whatever crosses it is "in view". */
const BAND = "-35% 0px -64% 0px";

/**
 * The section (H2) and question (H3) the reader is at, from one IntersectionObserver on every
 * anchor in `topics`. Before the first section: { section: null }. After the last one the last
 * section stays active.
 */
export function useActiveAnchor(topics: readonly TocTopic[]): TocActive {
  const [active, setActive] = React.useState<TocActive>({ section: null, question: null });

  React.useEffect(() => {
    const sectionIds = new Set(topics.map((t) => t.id));
    const sectionOf = new Map(topics.flatMap((t) => t.questions.map((q) => [q.id, t.id] as const)));
    const first = document.getElementById(topics[0]?.id ?? "");
    const crossing = new Set<string>();

    const io = new IntersectionObserver(
      (entries) => {
        let question: string | null = null;
        for (const e of entries) {
          const id = e.target.id;
          if (sectionIds.has(id)) {
            if (e.isIntersecting) crossing.add(id);
            else crossing.delete(id);
          } else if (e.isIntersecting) {
            question = id;
          }
        }
        setActive((prev) => {
          let section = [...crossing].at(-1) ?? prev.section;
          // Back above the first section (in the hero): nothing is active.
          if (!crossing.size && first && first.getBoundingClientRect().top > window.innerHeight * 0.35) {
            section = null;
          }
          const q = question ?? prev.question;
          const next = { section, question: q && sectionOf.get(q) === section ? q : null };
          return next.section === prev.section && next.question === prev.question ? prev : next;
        });
      },
      { rootMargin: BAND },
    );

    for (const id of [...sectionIds, ...sectionOf.keys()]) {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    }
    return () => io.disconnect();
  }, [topics]);

  return active;
}
