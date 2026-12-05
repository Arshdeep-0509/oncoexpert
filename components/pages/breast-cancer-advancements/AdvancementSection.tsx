import type * as React from "react";
import type { AdvancementAccent, AdvancementBody, TocEntry } from "@/content/pages/breast-cancer-advancements";
import type { SectionTone } from "@/content/types";
import { cn } from "@/lib/utils";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { InView } from "@/components/ui/InView";
import { RichText } from "@/components/ui/RichText";
import { tocIcons } from "@/components/shared/page-toc/toc-icons";
import { InsightBlock } from "@/components/pages/breast-cancer-advancements/InsightBlock";
import { diagrams } from "@/components/pages/breast-cancer-advancements/diagrams";
import { advGrid, advMain, advText, advWide } from "@/components/pages/breast-cancer-advancements/layout-styles";
import "@/components/shared/diagram-fx/diagram-fx.css";
import "@/components/pages/breast-cancer-advancements/section.css";
import "@/components/pages/breast-cancer-advancements/diagrams.css";

/** Drawn under the H2 once revealed (Reveal sets data-revealed); reduced motion: drawn at once. */
const lineDraw =
  "origin-left scale-x-0 transition-transform delay-300 duration-700 ease-out-expo group-data-revealed/reveal:scale-x-100 motion-reduce:scale-x-100 motion-reduce:transition-none";

/** The accent's strong and soft colours as CSS variables, for everything in this section. */
const accentVars = (a: AdvancementAccent | undefined) =>
  ({
    "--sec-accent": a ? `var(--adv-${a})` : "var(--accent)",
    "--sec-accent-soft": a ? `var(--adv-${a}-soft)` : "var(--accent-soft)",
  }) as React.CSSProperties;

/** "01"… as a big outlined numeral in the section's accent, drawing itself in view. Decorative. */
function BigNumber({ n }: { n: number }) {
  return (
    <InView className="bts-stage" threshold={0.6}>
      <svg viewBox="0 0 150 104" aria-hidden="true" className="h-16 w-auto overflow-visible md:h-24">
        <text x="2" y="92" fontSize="108" className="bts-num">
          {String(n).padStart(2, "0")}
        </text>
      </svg>
    </InView>
  );
}

/**
 * One section of the main column. Advancements (they have an accent): the big outlined number that
 * draws in, the H2, a thin line, the optional lead with its diagram (the full main column, up to
 * ~960px), then each insight block (InsightBlock: H3, text, diagram). The two closing sections
 * (subtypes, links) have an icon badge instead of the number; their bodies come in `children`.
 */
export function AdvancementSection({
  entry,
  index,
  tone,
  body,
  children,
}: {
  entry: TocEntry;
  index: number;
  tone: SectionTone;
  body?: AdvancementBody;
  children?: React.ReactNode;
}) {
  const Icon = tocIcons[entry.icon];
  const LeadDiagram = body?.leadDiagram ? diagrams[body.leadDiagram] : null;

  return (
    <Section id={entry.id} tone={tone} aria-labelledby={`${entry.id}-title`} style={accentVars(entry.accent)}>
      <div className={advGrid}>
        <div className={advMain}>
          <Reveal className={cn("group/reveal", advText)}>
            {entry.accent ? (
              <BigNumber n={index + 1} />
            ) : (
              <span className="grid size-11 place-items-center rounded-[14px] bg-(--sec-accent-soft) text-(--sec-accent)">
                <Icon className="size-5" strokeWidth={1.75} aria-hidden="true" />
              </span>
            )}
            <h2 id={`${entry.id}-title`} className="mt-4 heading-2 text-ink md:mt-5">
              {entry.title}
            </h2>
            <span aria-hidden="true" className={cn(lineDraw, "mt-5 block h-0.5 w-16 rounded-full bg-(--sec-accent)")} />
            {body?.lead ? (
              <p className="mt-6 text-lg leading-relaxed text-text md:text-xl md:leading-relaxed">
                <RichText text={body.lead} />
              </p>
            ) : null}
          </Reveal>

          {LeadDiagram ? (
            <Reveal delay={0.1} className={cn("mt-10 md:mt-12", advWide)}>
              <LeadDiagram />
            </Reveal>
          ) : null}

          {body?.insights.map((insight) => (
            <InsightBlock key={insight.id} insight={insight} />
          ))}
          {children}
        </div>
      </div>
    </Section>
  );
}
