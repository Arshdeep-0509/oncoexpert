"use client";

import * as React from "react";
import { useScroll } from "motion/react";
import { cn } from "@/lib/utils";
import { Container } from "@/components/ui/Container";
import { TocBar } from "@/components/shared/page-toc/TocBar";
import { TocRail } from "@/components/shared/page-toc/TocRail";
import { useActiveAnchor } from "@/components/shared/page-toc/use-active-anchor";
import type { TocLabels, TocTopic } from "@/components/shared/page-toc/toc-types";

type PageTocProps = {
  topics: readonly TocTopic[];
  labels: TocLabels;
  /** The page's lg+ grid (the same classes its sections use), so the rail lines up with their first column. */
  gridClassName: string;
  /** The rail's column in that grid. */
  railClassName: string;
};

/**
 * A long page's table of contents (client island; Breast Cancer FAQs, Breast Cancer Advancements).
 * Render it as the FIRST child of the `relative` wrapper around the sections: it fills that wrapper
 * (absolute layers), so
 * - under lg the "On this page" bar sticks under the header while the sections scroll (a sheet
 *   lists every section and H3), and
 * - from lg the rail sits in the grid's first column, sticky beside the reading column.
 * Both share one IntersectionObserver (section in view) and one scroll progress (0 at the top of
 * the wrapper, 1 at its end). Give the wrapper scroll-margin for its anchors (header + bar).
 */
export function PageToc({ topics, labels, gridClassName, railClassName }: PageTocProps) {
  const box = React.useRef<HTMLDivElement>(null);
  const active = useActiveAnchor(topics);
  const { scrollYProgress } = useScroll({ target: box, offset: ["start start", "end end"] });

  return (
    <>
      {/* Measures the wrapper for the progress line */}
      <div ref={box} aria-hidden="true" className="pointer-events-none invisible absolute inset-0" />

      <TocBar topics={topics} labels={labels} active={active} progress={scrollYProgress} />

      <div className="pointer-events-none absolute inset-0 z-10 hidden lg:block">
        <Container className={cn("h-full", gridClassName)}>
          <div className={cn("h-full pt-(--section-y)", railClassName)}>
            {/* Scrolls on its own only on short screens */}
            <div className="pointer-events-auto sticky top-28 max-h-[calc(100svh-8rem)] overflow-y-auto pb-6">
              <TocRail topics={topics} labels={labels} active={active} progress={scrollYProgress} />
            </div>
          </div>
        </Container>
      </div>
    </>
  );
}
