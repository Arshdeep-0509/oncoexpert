import Link from "next/link";
import { ArrowRight, FlaskConical } from "lucide-react";
import { prefetchFor } from "@/lib/nav";
import { cn, focusRing } from "@/lib/utils";
import type { Insight } from "@/content/pages/breast-cancer-advancements";
import { Reveal } from "@/components/ui/Reveal";
import { RichText } from "@/components/ui/RichText";
import { diagrams } from "@/components/pages/breast-cancer-advancements/diagrams";
import { advText } from "@/components/pages/breast-cancer-advancements/layout-styles";

/**
 * One sub-point of an advancement: the H3, a short line in the section's accent, the CLIENT text
 * (drug names as pills, gene names in italics), and its diagram(s). Side by side from xl, stacked
 * before that; text and diagrams rise in with Reveal separately.
 */
export function InsightBlock({ insight }: { insight: Insight }) {
  return (
    <article
      id={insight.id}
      aria-labelledby={`${insight.id}-title`}
      className="mt-14 border-t border-line pt-12 md:mt-16 md:pt-16"
    >
      <div className="grid gap-8 xl:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] xl:items-start xl:gap-12">
        <Reveal className={advText}>
          {insight.status ? (
            <p className="mb-4">
              <span className="inline-flex min-h-8 items-center gap-2 rounded-pill border border-dashed border-(--sec-accent) bg-(--sec-accent-soft) px-3 text-xs font-semibold tracking-[0.06em] text-(--sec-accent) uppercase">
                <FlaskConical className="size-4" strokeWidth={1.75} aria-hidden="true" />
                {insight.status}
              </span>
            </p>
          ) : null}
          <h3 id={`${insight.id}-title`} className="font-display text-[1.4rem] leading-snug text-ink md:text-[1.65rem]">
            {insight.title}
          </h3>
          <span aria-hidden="true" className="mt-4 mb-5 block h-0.5 w-10 rounded-full bg-(--sec-accent)" />
          <p className="text-base leading-[1.75] text-text">
            <RichText text={insight.text} />
          </p>
          {insight.link ? (
            <Link
              href={insight.link.href}
              prefetch={prefetchFor(insight.link.href)}
              data-cta={insight.link.cta}
              className={cn(
                "group/link mt-6 inline-flex min-h-12 items-center gap-2 rounded-pill border border-(--sec-accent)/30 bg-surface px-5 font-semibold text-(--sec-accent) shadow-soft-sm transition-[border-color,box-shadow] duration-300 hover:border-(--sec-accent) hover:shadow-soft",
                focusRing,
              )}
            >
              {insight.link.label}
              <ArrowRight
                className="size-4 shrink-0 transition-transform duration-300 group-hover/link:translate-x-1"
                strokeWidth={1.75}
                aria-hidden="true"
              />
            </Link>
          ) : null}
        </Reveal>
        <Reveal delay={0.1} className="space-y-5">
          {insight.diagrams.map((d) => {
            const Diagram = diagrams[d];
            return <Diagram key={d} />;
          })}
        </Reveal>
      </div>
    </article>
  );
}
