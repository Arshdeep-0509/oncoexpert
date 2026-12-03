"use client";

import * as React from "react";
import { useScroll } from "motion/react";
import { cn } from "@/lib/utils";
import { Container } from "@/components/ui/Container";
import { faqGrid, faqRail } from "@/components/pages/breast-cancer-faq/layout-styles";
import { TocBar } from "@/components/pages/breast-cancer-faq/faq-toc/TocBar";
import { TocRail } from "@/components/pages/breast-cancer-faq/faq-toc/TocRail";
import { useActiveAnchor } from "@/components/pages/breast-cancer-faq/faq-toc/use-active-anchor";
import type { TocLabels, TocTopic } from "@/components/pages/breast-cancer-faq/faq-toc/toc-types";

/**
 * The table of contents (client island). Render it as the FIRST child of the `relative` wrapper
 * around the five sections: it fills that wrapper (absolute layers), so
 * - under lg the "On this page" bar sticks under the header while the sections scroll, and
 * - from lg the rail sits in the grid's first column, sticky beside the reading column.
 * Both share one IntersectionObserver (section in view) and one scroll progress (0 at the top of
 * the wrapper, 1 at its end).
 */
export function FaqToc({ topics, labels }: { topics: readonly TocTopic[]; labels: TocLabels }) {
  const box = React.useRef<HTMLDivElement>(null);
  const active = useActiveAnchor(topics);
  const { scrollYProgress } = useScroll({ target: box, offset: ["start start", "end end"] });

  return (
    <>
      {/* Measures the wrapper for the progress line */}
      <div ref={box} aria-hidden="true" className="pointer-events-none invisible absolute inset-0" />

      <TocBar topics={topics} labels={labels} active={active} progress={scrollYProgress} />

      <div className="pointer-events-none absolute inset-0 z-10 hidden lg:block">
        <Container className={cn("h-full", faqGrid)}>
          <div className={cn("h-full pt-(--section-y)", faqRail)}>
            {/* Fits a 1440 × 900 screen with all 12 questions; scrolls on its own only on short screens */}
            <div className="pointer-events-auto sticky top-28 max-h-[calc(100svh-8rem)] overflow-y-auto pb-6">
              <TocRail topics={topics} labels={labels} active={active} progress={scrollYProgress} />
            </div>
          </div>
        </Container>
      </div>
    </>
  );
}
